(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Aa="160",tl=0,Ja=1,el=2,Ra=1,nl=2,mn=3,vn=0,Ie=1,an=2,In=0,Li=1,tr=2,Za=3,Qa=4,il=5,Kn=100,sl=101,rl=102,to=103,eo=104,al=200,ol=201,cl=202,hl=203,ua=204,da=205,ll=206,fl=207,ul=208,dl=209,pl=210,ml=211,gl=212,xl=213,_l=214,vl=0,Ml=1,yl=2,er=3,bl=4,Sl=5,El=6,Tl=7,or=0,wl=1,Al=2,Un=0,Rl=1,Cl=2,Ll=3,Qc=4,Pl=5,Nl=6,th=300,Ui=301,zi=302,pa=303,ma=304,cr=306,cs=1e3,tn=1001,ga=1002,De=1003,no=1004,vr=1005,He=1006,Dl=1007,Oi=1008,xn=1009,Il=1010,Ul=1011,Ca=1012,eh=1013,Nn=1014,Dn=1015,hs=1016,nh=1017,ih=1018,ti=1020,zl=1021,je=1023,Ol=1024,Fl=1025,ei=1026,Fi=1027,kl=1028,sh=1029,Bl=1030,rh=1031,ah=1033,Mr=33776,yr=33777,br=33778,Sr=33779,io=35840,so=35841,ro=35842,ao=35843,oh=36196,oo=37492,co=37496,ho=37808,lo=37809,fo=37810,uo=37811,po=37812,mo=37813,go=37814,xo=37815,_o=37816,vo=37817,Mo=37818,yo=37819,bo=37820,So=37821,Er=36492,Eo=36494,To=36495,Hl=36283,wo=36284,Ao=36285,Ro=36286,ch=3e3,ni=3001,Gl=3200,hh=3201,hr=0,Vl=1,Ge="",me="srgb",Mn="srgb-linear",La="display-p3",lr="display-p3-linear",nr="linear",oe="srgb",ir="rec709",sr="p3",li=7680,Co=519,Wl=512,Xl=513,ql=514,lh=515,Yl=516,jl=517,Kl=518,$l=519,Lo=35044,Po=35048,No="300 es",xa=1035,gn=2e3,rr=2001;class Gi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const Re=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Tr=Math.PI/180,_a=180/Math.PI;function Vi(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Re[s&255]+Re[s>>8&255]+Re[s>>16&255]+Re[s>>24&255]+"-"+Re[t&255]+Re[t>>8&255]+"-"+Re[t>>16&15|64]+Re[t>>24&255]+"-"+Re[e&63|128]+Re[e>>8&255]+"-"+Re[e>>16&255]+Re[e>>24&255]+Re[n&255]+Re[n>>8&255]+Re[n>>16&255]+Re[n>>24&255]).toLowerCase()}function we(s,t,e){return Math.max(t,Math.min(e,s))}function Jl(s,t){return(s%t+t)%t}function wr(s,t,e){return(1-e)*s+e*t}function Do(s){return(s&s-1)===0&&s!==0}function va(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Yi(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ue(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class lt{constructor(t=0,e=0){lt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Yt{constructor(t,e,n,i,r,a,o,c,h){Yt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,h)}set(t,e,n,i,r,a,o,c,h){const l=this.elements;return l[0]=t,l[1]=i,l[2]=o,l[3]=e,l[4]=r,l[5]=c,l[6]=n,l[7]=a,l[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],h=n[1],l=n[4],u=n[7],f=n[2],d=n[5],x=n[8],g=i[0],m=i[3],p=i[6],v=i[1],_=i[4],M=i[7],b=i[2],S=i[5],T=i[8];return r[0]=a*g+o*v+c*b,r[3]=a*m+o*_+c*S,r[6]=a*p+o*M+c*T,r[1]=h*g+l*v+u*b,r[4]=h*m+l*_+u*S,r[7]=h*p+l*M+u*T,r[2]=f*g+d*v+x*b,r[5]=f*m+d*_+x*S,r[8]=f*p+d*M+x*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],l=t[8];return e*a*l-e*o*h-n*r*l+n*o*c+i*r*h-i*a*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],l=t[8],u=l*a-o*h,f=o*c-l*r,d=h*r-a*c,x=e*u+n*f+i*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/x;return t[0]=u*g,t[1]=(i*h-l*n)*g,t[2]=(o*n-i*a)*g,t[3]=f*g,t[4]=(l*e-i*c)*g,t[5]=(i*r-o*e)*g,t[6]=d*g,t[7]=(n*c-h*e)*g,t[8]=(a*e-n*r)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*a+h*o)+a+t,-i*h,i*c,-i*(-h*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ar.makeScale(t,e)),this}rotate(t){return this.premultiply(Ar.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ar.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ar=new Yt;function fh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function ar(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Zl(){const s=ar("canvas");return s.style.display="block",s}const Io={};function rs(s){s in Io||(Io[s]=!0,console.warn(s))}const Uo=new Yt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),zo=new Yt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),_s={[Mn]:{transfer:nr,primaries:ir,toReference:s=>s,fromReference:s=>s},[me]:{transfer:oe,primaries:ir,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[lr]:{transfer:nr,primaries:sr,toReference:s=>s.applyMatrix3(zo),fromReference:s=>s.applyMatrix3(Uo)},[La]:{transfer:oe,primaries:sr,toReference:s=>s.convertSRGBToLinear().applyMatrix3(zo),fromReference:s=>s.applyMatrix3(Uo).convertLinearToSRGB()}},Ql=new Set([Mn,lr]),ne={enabled:!0,_workingColorSpace:Mn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!Ql.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;const n=_s[t].toReference,i=_s[e].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return _s[s].primaries},getTransfer:function(s){return s===Ge?nr:_s[s].transfer}};function Pi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Rr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let fi;class uh{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{fi===void 0&&(fi=ar("canvas")),fi.width=t.width,fi.height=t.height;const n=fi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=fi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ar("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Pi(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Pi(e[n]/255)*255):e[n]=Pi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let tf=0;class dh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=Vi(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Cr(i[a].image)):r.push(Cr(i[a]))}else r=Cr(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Cr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?uh.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ef=0;class ze extends Gi{constructor(t=ze.DEFAULT_IMAGE,e=ze.DEFAULT_MAPPING,n=tn,i=tn,r=He,a=Oi,o=je,c=xn,h=ze.DEFAULT_ANISOTROPY,l=Ge){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=Vi(),this.name="",this.source=new dh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=c,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof l=="string"?this.colorSpace=l:(rs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=l===ni?me:Ge),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==th)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case cs:t.x=t.x-Math.floor(t.x);break;case tn:t.x=t.x<0?0:1;break;case ga:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case cs:t.y=t.y-Math.floor(t.y);break;case tn:t.y=t.y<0?0:1;break;case ga:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return rs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===me?ni:ch}set encoding(t){rs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===ni?me:Ge}}ze.DEFAULT_IMAGE=null;ze.DEFAULT_MAPPING=th;ze.DEFAULT_ANISOTROPY=1;class Te{constructor(t=0,e=0,n=0,i=1){Te.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const c=t.elements,h=c[0],l=c[4],u=c[8],f=c[1],d=c[5],x=c[9],g=c[2],m=c[6],p=c[10];if(Math.abs(l-f)<.01&&Math.abs(u-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(l+f)<.1&&Math.abs(u+g)<.1&&Math.abs(x+m)<.1&&Math.abs(h+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(h+1)/2,M=(d+1)/2,b=(p+1)/2,S=(l+f)/4,T=(u+g)/4,P=(x+m)/4;return _>M&&_>b?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=S/n,r=T/n):M>b?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=S/i,r=P/i):b<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(b),n=T/r,i=P/r),this.set(n,i,r,e),this}let v=Math.sqrt((m-x)*(m-x)+(u-g)*(u-g)+(f-l)*(f-l));return Math.abs(v)<.001&&(v=1),this.x=(m-x)/v,this.y=(u-g)/v,this.z=(f-l)/v,this.w=Math.acos((h+d+p-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class nf extends Gi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e);const i={width:t,height:e,depth:1};n.encoding!==void 0&&(rs("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===ni?me:Ge),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:He,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new ze(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new dh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ii extends nf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Pa extends ze{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=De,this.minFilter=De,this.wrapR=tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class sf extends ze{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=De,this.minFilter=De,this.wrapR=tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class yn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let c=n[i+0],h=n[i+1],l=n[i+2],u=n[i+3];const f=r[a+0],d=r[a+1],x=r[a+2],g=r[a+3];if(o===0){t[e+0]=c,t[e+1]=h,t[e+2]=l,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=x,t[e+3]=g;return}if(u!==g||c!==f||h!==d||l!==x){let m=1-o;const p=c*f+h*d+l*x+u*g,v=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){const b=Math.sqrt(_),S=Math.atan2(b,p*v);m=Math.sin(m*S)/b,o=Math.sin(o*S)/b}const M=o*v;if(c=c*m+f*M,h=h*m+d*M,l=l*m+x*M,u=u*m+g*M,m===1-o){const b=1/Math.sqrt(c*c+h*h+l*l+u*u);c*=b,h*=b,l*=b,u*=b}}t[e]=c,t[e+1]=h,t[e+2]=l,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],c=n[i+1],h=n[i+2],l=n[i+3],u=r[a],f=r[a+1],d=r[a+2],x=r[a+3];return t[e]=o*x+l*u+c*d-h*f,t[e+1]=c*x+l*f+h*u-o*d,t[e+2]=h*x+l*d+o*f-c*u,t[e+3]=l*x-o*u-c*f-h*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,h=o(n/2),l=o(i/2),u=o(r/2),f=c(n/2),d=c(i/2),x=c(r/2);switch(a){case"XYZ":this._x=f*l*u+h*d*x,this._y=h*d*u-f*l*x,this._z=h*l*x+f*d*u,this._w=h*l*u-f*d*x;break;case"YXZ":this._x=f*l*u+h*d*x,this._y=h*d*u-f*l*x,this._z=h*l*x-f*d*u,this._w=h*l*u+f*d*x;break;case"ZXY":this._x=f*l*u-h*d*x,this._y=h*d*u+f*l*x,this._z=h*l*x+f*d*u,this._w=h*l*u-f*d*x;break;case"ZYX":this._x=f*l*u-h*d*x,this._y=h*d*u+f*l*x,this._z=h*l*x-f*d*u,this._w=h*l*u+f*d*x;break;case"YZX":this._x=f*l*u+h*d*x,this._y=h*d*u+f*l*x,this._z=h*l*x-f*d*u,this._w=h*l*u-f*d*x;break;case"XZY":this._x=f*l*u-h*d*x,this._y=h*d*u-f*l*x,this._z=h*l*x+f*d*u,this._w=h*l*u+f*d*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],c=e[9],h=e[2],l=e[6],u=e[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(l-c)*d,this._y=(r-h)*d,this._z=(a-i)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(l-c)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+h)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-h)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(c+l)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(r+h)/d,this._y=(c+l)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(we(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,c=e._y,h=e._z,l=e._w;return this._x=n*l+a*o+i*h-r*c,this._y=i*l+a*c+r*o-n*h,this._z=r*l+a*h+n*c-i*o,this._w=a*l-n*o-i*c-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const h=Math.sqrt(c),l=Math.atan2(h,o),u=Math.sin((1-e)*l)/h,f=Math.sin(e*l)/h;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(i),n*Math.sin(r),n*Math.cos(r),e*Math.sin(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Oo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Oo.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,c=t.w,h=2*(a*i-o*n),l=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+c*h+a*u-o*l,this.y=n+c*l+o*h-r*u,this.z=i+c*u+r*l-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Lr.copy(this).projectOnVector(t),this.sub(Lr)}reflect(t){return this.sub(Lr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Lr=new I,Oo=new yn;class oi{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ke.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ke.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Ke.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ke):Ke.fromBufferAttribute(r,a),Ke.applyMatrix4(t.matrixWorld),this.expandByPoint(Ke);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),vs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vs.copy(n.boundingBox)),vs.applyMatrix4(t.matrixWorld),this.union(vs)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Ke),Ke.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ji),Ms.subVectors(this.max,ji),ui.subVectors(t.a,ji),di.subVectors(t.b,ji),pi.subVectors(t.c,ji),En.subVectors(di,ui),Tn.subVectors(pi,di),Vn.subVectors(ui,pi);let e=[0,-En.z,En.y,0,-Tn.z,Tn.y,0,-Vn.z,Vn.y,En.z,0,-En.x,Tn.z,0,-Tn.x,Vn.z,0,-Vn.x,-En.y,En.x,0,-Tn.y,Tn.x,0,-Vn.y,Vn.x,0];return!Pr(e,ui,di,pi,Ms)||(e=[1,0,0,0,1,0,0,0,1],!Pr(e,ui,di,pi,Ms))?!1:(ys.crossVectors(En,Tn),e=[ys.x,ys.y,ys.z],Pr(e,ui,di,pi,Ms))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ke).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ke).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const hn=[new I,new I,new I,new I,new I,new I,new I,new I],Ke=new I,vs=new oi,ui=new I,di=new I,pi=new I,En=new I,Tn=new I,Vn=new I,ji=new I,Ms=new I,ys=new I,Wn=new I;function Pr(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Wn.fromArray(s,r);const o=i.x*Math.abs(Wn.x)+i.y*Math.abs(Wn.y)+i.z*Math.abs(Wn.z),c=t.dot(Wn),h=e.dot(Wn),l=n.dot(Wn);if(Math.max(-Math.max(c,h,l),Math.min(c,h,l))>o)return!1}return!0}const rf=new oi,Ki=new I,Nr=new I;class ci{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):rf.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ki.subVectors(t,this.center);const e=Ki.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ki,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Nr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ki.copy(t.center).add(Nr)),this.expandByPoint(Ki.copy(t.center).sub(Nr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ln=new I,Dr=new I,bs=new I,wn=new I,Ir=new I,Ss=new I,Ur=new I;class Na{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ln)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ln.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ln.copy(this.origin).addScaledVector(this.direction,e),ln.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Dr.copy(t).add(e).multiplyScalar(.5),bs.copy(e).sub(t).normalize(),wn.copy(this.origin).sub(Dr);const r=t.distanceTo(e)*.5,a=-this.direction.dot(bs),o=wn.dot(this.direction),c=-wn.dot(bs),h=wn.lengthSq(),l=Math.abs(1-a*a);let u,f,d,x;if(l>0)if(u=a*c-o,f=a*o-c,x=r*l,u>=0)if(f>=-x)if(f<=x){const g=1/l;u*=g,f*=g,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+h}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+h;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+h;else f<=-x?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+h):f<=x?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+h):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+h);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Dr).addScaledVector(bs,f),d}intersectSphere(t,e){ln.subVectors(t.center,this.origin);const n=ln.dot(this.direction),i=ln.dot(ln)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,c;const h=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,f=this.origin;return h>=0?(n=(t.min.x-f.x)*h,i=(t.max.x-f.x)*h):(n=(t.max.x-f.x)*h,i=(t.min.x-f.x)*h),l>=0?(r=(t.min.y-f.y)*l,a=(t.max.y-f.y)*l):(r=(t.max.y-f.y)*l,a=(t.min.y-f.y)*l),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ln)!==null}intersectTriangle(t,e,n,i,r){Ir.subVectors(e,t),Ss.subVectors(n,t),Ur.crossVectors(Ir,Ss);let a=this.direction.dot(Ur),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;wn.subVectors(this.origin,t);const c=o*this.direction.dot(Ss.crossVectors(wn,Ss));if(c<0)return null;const h=o*this.direction.dot(Ir.cross(wn));if(h<0||c+h>a)return null;const l=-o*wn.dot(Ur);return l<0?null:this.at(l/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class te{constructor(t,e,n,i,r,a,o,c,h,l,u,f,d,x,g,m){te.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,h,l,u,f,d,x,g,m)}set(t,e,n,i,r,a,o,c,h,l,u,f,d,x,g,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=h,p[6]=l,p[10]=u,p[14]=f,p[3]=d,p[7]=x,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new te().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/mi.setFromMatrixColumn(t,0).length(),r=1/mi.setFromMatrixColumn(t,1).length(),a=1/mi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),h=Math.sin(i),l=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*l,d=a*u,x=o*l,g=o*u;e[0]=c*l,e[4]=-c*u,e[8]=h,e[1]=d+x*h,e[5]=f-g*h,e[9]=-o*c,e[2]=g-f*h,e[6]=x+d*h,e[10]=a*c}else if(t.order==="YXZ"){const f=c*l,d=c*u,x=h*l,g=h*u;e[0]=f+g*o,e[4]=x*o-d,e[8]=a*h,e[1]=a*u,e[5]=a*l,e[9]=-o,e[2]=d*o-x,e[6]=g+f*o,e[10]=a*c}else if(t.order==="ZXY"){const f=c*l,d=c*u,x=h*l,g=h*u;e[0]=f-g*o,e[4]=-a*u,e[8]=x+d*o,e[1]=d+x*o,e[5]=a*l,e[9]=g-f*o,e[2]=-a*h,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const f=a*l,d=a*u,x=o*l,g=o*u;e[0]=c*l,e[4]=x*h-d,e[8]=f*h+g,e[1]=c*u,e[5]=g*h+f,e[9]=d*h-x,e[2]=-h,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const f=a*c,d=a*h,x=o*c,g=o*h;e[0]=c*l,e[4]=g-f*u,e[8]=x*u+d,e[1]=u,e[5]=a*l,e[9]=-o*l,e[2]=-h*l,e[6]=d*u+x,e[10]=f-g*u}else if(t.order==="XZY"){const f=a*c,d=a*h,x=o*c,g=o*h;e[0]=c*l,e[4]=-u,e[8]=h*l,e[1]=f*u+g,e[5]=a*l,e[9]=d*u-x,e[2]=x*u-d,e[6]=o*l,e[10]=g*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(af,t,of)}lookAt(t,e,n){const i=this.elements;return ke.subVectors(t,e),ke.lengthSq()===0&&(ke.z=1),ke.normalize(),An.crossVectors(n,ke),An.lengthSq()===0&&(Math.abs(n.z)===1?ke.x+=1e-4:ke.z+=1e-4,ke.normalize(),An.crossVectors(n,ke)),An.normalize(),Es.crossVectors(ke,An),i[0]=An.x,i[4]=Es.x,i[8]=ke.x,i[1]=An.y,i[5]=Es.y,i[9]=ke.y,i[2]=An.z,i[6]=Es.z,i[10]=ke.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],h=n[12],l=n[1],u=n[5],f=n[9],d=n[13],x=n[2],g=n[6],m=n[10],p=n[14],v=n[3],_=n[7],M=n[11],b=n[15],S=i[0],T=i[4],P=i[8],E=i[12],y=i[1],L=i[5],U=i[9],O=i[13],A=i[2],N=i[6],B=i[10],q=i[14],H=i[3],k=i[7],W=i[11],j=i[15];return r[0]=a*S+o*y+c*A+h*H,r[4]=a*T+o*L+c*N+h*k,r[8]=a*P+o*U+c*B+h*W,r[12]=a*E+o*O+c*q+h*j,r[1]=l*S+u*y+f*A+d*H,r[5]=l*T+u*L+f*N+d*k,r[9]=l*P+u*U+f*B+d*W,r[13]=l*E+u*O+f*q+d*j,r[2]=x*S+g*y+m*A+p*H,r[6]=x*T+g*L+m*N+p*k,r[10]=x*P+g*U+m*B+p*W,r[14]=x*E+g*O+m*q+p*j,r[3]=v*S+_*y+M*A+b*H,r[7]=v*T+_*L+M*N+b*k,r[11]=v*P+_*U+M*B+b*W,r[15]=v*E+_*O+M*q+b*j,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],c=t[9],h=t[13],l=t[2],u=t[6],f=t[10],d=t[14],x=t[3],g=t[7],m=t[11],p=t[15];return x*(+r*c*u-i*h*u-r*o*f+n*h*f+i*o*d-n*c*d)+g*(+e*c*d-e*h*f+r*a*f-i*a*d+i*h*l-r*c*l)+m*(+e*h*u-e*o*d-r*a*u+n*a*d+r*o*l-n*h*l)+p*(-i*o*l-e*c*u+e*o*f+i*a*u-n*a*f+n*c*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],l=t[8],u=t[9],f=t[10],d=t[11],x=t[12],g=t[13],m=t[14],p=t[15],v=u*m*h-g*f*h+g*c*d-o*m*d-u*c*p+o*f*p,_=x*f*h-l*m*h-x*c*d+a*m*d+l*c*p-a*f*p,M=l*g*h-x*u*h+x*o*d-a*g*d-l*o*p+a*u*p,b=x*u*c-l*g*c-x*o*f+a*g*f+l*o*m-a*u*m,S=e*v+n*_+i*M+r*b;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/S;return t[0]=v*T,t[1]=(g*f*r-u*m*r-g*i*d+n*m*d+u*i*p-n*f*p)*T,t[2]=(o*m*r-g*c*r+g*i*h-n*m*h-o*i*p+n*c*p)*T,t[3]=(u*c*r-o*f*r-u*i*h+n*f*h+o*i*d-n*c*d)*T,t[4]=_*T,t[5]=(l*m*r-x*f*r+x*i*d-e*m*d-l*i*p+e*f*p)*T,t[6]=(x*c*r-a*m*r-x*i*h+e*m*h+a*i*p-e*c*p)*T,t[7]=(a*f*r-l*c*r+l*i*h-e*f*h-a*i*d+e*c*d)*T,t[8]=M*T,t[9]=(x*u*r-l*g*r-x*n*d+e*g*d+l*n*p-e*u*p)*T,t[10]=(a*g*r-x*o*r+x*n*h-e*g*h-a*n*p+e*o*p)*T,t[11]=(l*o*r-a*u*r-l*n*h+e*u*h+a*n*d-e*o*d)*T,t[12]=b*T,t[13]=(l*g*i-x*u*i+x*n*f-e*g*f-l*n*m+e*u*m)*T,t[14]=(x*o*i-a*g*i-x*n*c+e*g*c+a*n*m-e*o*m)*T,t[15]=(a*u*i-l*o*i+l*n*c-e*u*c-a*n*f+e*o*f)*T,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,h=r*a,l=r*o;return this.set(h*a+n,h*o-i*c,h*c+i*o,0,h*o+i*c,l*o+n,l*c-i*a,0,h*c-i*o,l*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,h=r+r,l=a+a,u=o+o,f=r*h,d=r*l,x=r*u,g=a*l,m=a*u,p=o*u,v=c*h,_=c*l,M=c*u,b=n.x,S=n.y,T=n.z;return i[0]=(1-(g+p))*b,i[1]=(d+M)*b,i[2]=(x-_)*b,i[3]=0,i[4]=(d-M)*S,i[5]=(1-(f+p))*S,i[6]=(m+v)*S,i[7]=0,i[8]=(x+_)*T,i[9]=(m-v)*T,i[10]=(1-(f+g))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=mi.set(i[0],i[1],i[2]).length();const a=mi.set(i[4],i[5],i[6]).length(),o=mi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],$e.copy(this);const h=1/r,l=1/a,u=1/o;return $e.elements[0]*=h,$e.elements[1]*=h,$e.elements[2]*=h,$e.elements[4]*=l,$e.elements[5]*=l,$e.elements[6]*=l,$e.elements[8]*=u,$e.elements[9]*=u,$e.elements[10]*=u,e.setFromRotationMatrix($e),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=gn){const c=this.elements,h=2*r/(e-t),l=2*r/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i);let d,x;if(o===gn)d=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===rr)d=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=l,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=gn){const c=this.elements,h=1/(e-t),l=1/(n-i),u=1/(a-r),f=(e+t)*h,d=(n+i)*l;let x,g;if(o===gn)x=(a+r)*u,g=-2*u;else if(o===rr)x=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*l,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=g,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const mi=new I,$e=new te,af=new I(0,0,0),of=new I(1,1,1),An=new I,Es=new I,ke=new I,Fo=new te,ko=new yn;class hi{constructor(t=0,e=0,n=0,i=hi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],c=i[1],h=i[5],l=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(we(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-we(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(we(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-we(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(we(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-we(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-l,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Fo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fo,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ko.setFromEuler(this),this.setFromQuaternion(ko,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}hi.DEFAULT_ORDER="XYZ";class ph{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let cf=0;const Bo=new I,gi=new yn,fn=new te,Ts=new I,$i=new I,hf=new I,lf=new yn,Ho=new I(1,0,0),Go=new I(0,1,0),Vo=new I(0,0,1),ff={type:"added"},uf={type:"removed"};class xe extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=Vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xe.DEFAULT_UP.clone();const t=new I,e=new hi,n=new yn,i=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new te},normalMatrix:{value:new Yt}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=xe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ph,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gi.setFromAxisAngle(t,e),this.quaternion.multiply(gi),this}rotateOnWorldAxis(t,e){return gi.setFromAxisAngle(t,e),this.quaternion.premultiply(gi),this}rotateX(t){return this.rotateOnAxis(Ho,t)}rotateY(t){return this.rotateOnAxis(Go,t)}rotateZ(t){return this.rotateOnAxis(Vo,t)}translateOnAxis(t,e){return Bo.copy(t).applyQuaternion(this.quaternion),this.position.add(Bo.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ho,t)}translateY(t){return this.translateOnAxis(Go,t)}translateZ(t){return this.translateOnAxis(Vo,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ts.copy(t):Ts.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),$i.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fn.lookAt($i,Ts,this.up):fn.lookAt(Ts,$i,this.up),this.quaternion.setFromRotationMatrix(fn),i&&(fn.extractRotation(i.matrixWorld),gi.setFromRotationMatrix(fn),this.quaternion.premultiply(gi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(ff)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(uf)),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fn.multiply(t.parent.matrixWorld)),t.applyMatrix4(fn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($i,t,hf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($i,lf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++){const r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++){const o=i[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let h=0,l=c.length;h<l;h++){const u=c[h];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,h=this.material.length;c<h;c++)o.push(r(t.materials,this.material[c]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];i.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),h=a(t.textures),l=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),l.length>0&&(n.images=l),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),x.length>0&&(n.nodes=x)}return n.object=i,n;function a(o){const c=[];for(const h in o){const l=o[h];delete l.metadata,c.push(l)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}xe.DEFAULT_UP=new I(0,1,0);xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Je=new I,un=new I,zr=new I,dn=new I,xi=new I,_i=new I,Wo=new I,Or=new I,Fr=new I,kr=new I;let ws=!1;class Qe{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Je.subVectors(t,e),i.cross(Je);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Je.subVectors(i,e),un.subVectors(n,e),zr.subVectors(t,e);const a=Je.dot(Je),o=Je.dot(un),c=Je.dot(zr),h=un.dot(un),l=un.dot(zr),u=a*h-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(h*c-o*l)*f,x=(a*l-o*c)*f;return r.set(1-d-x,x,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,dn)===null?!1:dn.x>=0&&dn.y>=0&&dn.x+dn.y<=1}static getUV(t,e,n,i,r,a,o,c){return ws===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ws=!0),this.getInterpolation(t,e,n,i,r,a,o,c)}static getInterpolation(t,e,n,i,r,a,o,c){return this.getBarycoord(t,e,n,i,dn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,dn.x),c.addScaledVector(a,dn.y),c.addScaledVector(o,dn.z),c)}static isFrontFacing(t,e,n,i){return Je.subVectors(n,e),un.subVectors(t,e),Je.cross(un).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Je.subVectors(this.c,this.b),un.subVectors(this.a,this.b),Je.cross(un).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Qe.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Qe.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,i,r){return ws===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ws=!0),Qe.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}getInterpolation(t,e,n,i,r){return Qe.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return Qe.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Qe.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;xi.subVectors(i,n),_i.subVectors(r,n),Or.subVectors(t,n);const c=xi.dot(Or),h=_i.dot(Or);if(c<=0&&h<=0)return e.copy(n);Fr.subVectors(t,i);const l=xi.dot(Fr),u=_i.dot(Fr);if(l>=0&&u<=l)return e.copy(i);const f=c*u-l*h;if(f<=0&&c>=0&&l<=0)return a=c/(c-l),e.copy(n).addScaledVector(xi,a);kr.subVectors(t,r);const d=xi.dot(kr),x=_i.dot(kr);if(x>=0&&d<=x)return e.copy(r);const g=d*h-c*x;if(g<=0&&h>=0&&x<=0)return o=h/(h-x),e.copy(n).addScaledVector(_i,o);const m=l*x-d*u;if(m<=0&&u-l>=0&&d-x>=0)return Wo.subVectors(r,i),o=(u-l)/(u-l+(d-x)),e.copy(i).addScaledVector(Wo,o);const p=1/(m+g+f);return a=g*p,o=f*p,e.copy(n).addScaledVector(xi,a).addScaledVector(_i,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const mh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rn={h:0,s:0,l:0},As={h:0,s:0,l:0};function Br(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Nt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=me){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ne.workingColorSpace){if(t=Jl(t,1),e=we(e,0,1),n=we(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Br(a,r,t+1/3),this.g=Br(a,r,t),this.b=Br(a,r,t-1/3)}return ne.toWorkingColorSpace(this,i),this}setStyle(t,e=me){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=me){const n=mh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pi(t.r),this.g=Pi(t.g),this.b=Pi(t.b),this}copyLinearToSRGB(t){return this.r=Rr(t.r),this.g=Rr(t.g),this.b=Rr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=me){return ne.fromWorkingColorSpace(Ce.copy(this),t),Math.round(we(Ce.r*255,0,255))*65536+Math.round(we(Ce.g*255,0,255))*256+Math.round(we(Ce.b*255,0,255))}getHexString(t=me){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(Ce.copy(this),e);const n=Ce.r,i=Ce.g,r=Ce.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let c,h;const l=(o+a)/2;if(o===a)c=0,h=0;else{const u=a-o;switch(h=l<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=h,t.l=l,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(Ce.copy(this),e),t.r=Ce.r,t.g=Ce.g,t.b=Ce.b,t}getStyle(t=me){ne.fromWorkingColorSpace(Ce.copy(this),t);const e=Ce.r,n=Ce.g,i=Ce.b;return t!==me?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Rn),this.setHSL(Rn.h+t,Rn.s+e,Rn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Rn),t.getHSL(As);const n=wr(Rn.h,As.h,e),i=wr(Rn.s,As.s,e),r=wr(Rn.l,As.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ce=new Nt;Nt.NAMES=mh;let df=0;class Sn extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=Vi(),this.name="",this.type="Material",this.blending=Li,this.side=vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ua,this.blendDst=da,this.blendEquation=Kn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Co,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=li,this.stencilZFail=li,this.stencilZPass=li,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Li&&(n.blending=this.blending),this.side!==vn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ua&&(n.blendSrc=this.blendSrc),this.blendDst!==da&&(n.blendDst=this.blendDst),this.blendEquation!==Kn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==er&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Co&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==li&&(n.stencilFail=this.stencilFail),this.stencilZFail!==li&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==li&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class ki extends Sn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=or,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ge=new I,Rs=new lt;class _e{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Lo,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Dn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Rs.fromBufferAttribute(this,e),Rs.applyMatrix3(t),this.setXY(e,Rs.x,Rs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix3(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix4(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyNormalMatrix(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.transformDirection(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Yi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ue(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Yi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Yi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Yi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Yi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),i=Ue(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),i=Ue(i,this.array),r=Ue(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Lo&&(t.usage=this.usage),t}}class gh extends _e{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class xh extends _e{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Jt extends _e{constructor(t,e,n){super(new Float32Array(t),e,n)}}let pf=0;const We=new te,Hr=new xe,vi=new I,Be=new oi,Ji=new oi,Ee=new I;class de extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=Vi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(fh(t)?xh:gh)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return We.makeRotationFromQuaternion(t),this.applyMatrix4(We),this}rotateX(t){return We.makeRotationX(t),this.applyMatrix4(We),this}rotateY(t){return We.makeRotationY(t),this.applyMatrix4(We),this}rotateZ(t){return We.makeRotationZ(t),this.applyMatrix4(We),this}translate(t,e,n){return We.makeTranslation(t,e,n),this.applyMatrix4(We),this}scale(t,e,n){return We.makeScale(t,e,n),this.applyMatrix4(We),this}lookAt(t){return Hr.lookAt(t),Hr.updateMatrix(),this.applyMatrix4(Hr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vi).negate(),this.translate(vi.x,vi.y,vi.z),this}setFromPoints(t){const e=[];for(let n=0,i=t.length;n<i;n++){const r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Jt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];Be.setFromBufferAttribute(r),this.morphTargetsRelative?(Ee.addVectors(this.boundingBox.min,Be.min),this.boundingBox.expandByPoint(Ee),Ee.addVectors(this.boundingBox.max,Be.max),this.boundingBox.expandByPoint(Ee)):(this.boundingBox.expandByPoint(Be.min),this.boundingBox.expandByPoint(Be.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ci);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(Be.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Ji.setFromBufferAttribute(o),this.morphTargetsRelative?(Ee.addVectors(Be.min,Ji.min),Be.expandByPoint(Ee),Ee.addVectors(Be.max,Ji.max),Be.expandByPoint(Ee)):(Be.expandByPoint(Ji.min),Be.expandByPoint(Ji.max))}Be.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Ee.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ee));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let h=0,l=o.count;h<l;h++)Ee.fromBufferAttribute(o,h),c&&(vi.fromBufferAttribute(t,h),Ee.add(vi)),i=Math.max(i,n.distanceToSquared(Ee))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.array,i=e.position.array,r=e.normal.array,a=e.uv.array,o=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _e(new Float32Array(4*o),4));const c=this.getAttribute("tangent").array,h=[],l=[];for(let y=0;y<o;y++)h[y]=new I,l[y]=new I;const u=new I,f=new I,d=new I,x=new lt,g=new lt,m=new lt,p=new I,v=new I;function _(y,L,U){u.fromArray(i,y*3),f.fromArray(i,L*3),d.fromArray(i,U*3),x.fromArray(a,y*2),g.fromArray(a,L*2),m.fromArray(a,U*2),f.sub(u),d.sub(u),g.sub(x),m.sub(x);const O=1/(g.x*m.y-m.x*g.y);isFinite(O)&&(p.copy(f).multiplyScalar(m.y).addScaledVector(d,-g.y).multiplyScalar(O),v.copy(d).multiplyScalar(g.x).addScaledVector(f,-m.x).multiplyScalar(O),h[y].add(p),h[L].add(p),h[U].add(p),l[y].add(v),l[L].add(v),l[U].add(v))}let M=this.groups;M.length===0&&(M=[{start:0,count:n.length}]);for(let y=0,L=M.length;y<L;++y){const U=M[y],O=U.start,A=U.count;for(let N=O,B=O+A;N<B;N+=3)_(n[N+0],n[N+1],n[N+2])}const b=new I,S=new I,T=new I,P=new I;function E(y){T.fromArray(r,y*3),P.copy(T);const L=h[y];b.copy(L),b.sub(T.multiplyScalar(T.dot(L))).normalize(),S.crossVectors(P,L);const O=S.dot(l[y])<0?-1:1;c[y*4]=b.x,c[y*4+1]=b.y,c[y*4+2]=b.z,c[y*4+3]=O}for(let y=0,L=M.length;y<L;++y){const U=M[y],O=U.start,A=U.count;for(let N=O,B=O+A;N<B;N+=3)E(n[N+0]),E(n[N+1]),E(n[N+2])}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new _e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new I,r=new I,a=new I,o=new I,c=new I,h=new I,l=new I,u=new I;if(t)for(let f=0,d=t.count;f<d;f+=3){const x=t.getX(f+0),g=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,x),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,m),l.subVectors(a,r),u.subVectors(i,r),l.cross(u),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),h.fromBufferAttribute(n,m),o.add(l),c.add(l),h.add(l),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),l.subVectors(a,r),u.subVectors(i,r),l.cross(u),n.setXYZ(f+0,l.x,l.y,l.z),n.setXYZ(f+1,l.x,l.y,l.z),n.setXYZ(f+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ee.fromBufferAttribute(t,e),Ee.normalize(),t.setXYZ(e,Ee.x,Ee.y,Ee.z)}toNonIndexed(){function t(o,c){const h=o.array,l=o.itemSize,u=o.normalized,f=new h.constructor(c.length*l);let d=0,x=0;for(let g=0,m=c.length;g<m;g++){o.isInterleavedBufferAttribute?d=c[g]*o.data.stride+o.offset:d=c[g]*l;for(let p=0;p<l;p++)f[x++]=h[d++]}return new _e(f,l,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new de,n=this.index.array,i=this.attributes;for(const o in i){const c=i[o],h=t(c,n);e.setAttribute(o,h)}const r=this.morphAttributes;for(const o in r){const c=[],h=r[o];for(let l=0,u=h.length;l<u;l++){const f=h[l],d=t(f,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const h=n[c];t.data.attributes[c]=h.toJSON(t.data)}const i={};let r=!1;for(const c in this.morphAttributes){const h=this.morphAttributes[c],l=[];for(let u=0,f=h.length;u<f;u++){const d=h[u];l.push(d.toJSON(t.data))}l.length>0&&(i[c]=l,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const h in i){const l=i[h];this.setAttribute(h,l.clone(e))}const r=t.morphAttributes;for(const h in r){const l=[],u=r[h];for(let f=0,d=u.length;f<d;f++)l.push(u[f].clone(e));this.morphAttributes[h]=l}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let h=0,l=a.length;h<l;h++){const u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Xo=new te,Xn=new Na,Cs=new ci,qo=new I,Mi=new I,yi=new I,bi=new I,Gr=new I,Ls=new I,Ps=new lt,Ns=new lt,Ds=new lt,Yo=new I,jo=new I,Ko=new I,Is=new I,Us=new I;class ve extends xe{constructor(t=new de,e=new ki){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(r&&o){Ls.set(0,0,0);for(let c=0,h=r.length;c<h;c++){const l=o[c],u=r[c];l!==0&&(Gr.fromBufferAttribute(u,t),a?Ls.addScaledVector(Gr,l):Ls.addScaledVector(Gr.sub(e),l))}e.add(Ls)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Cs.copy(n.boundingSphere),Cs.applyMatrix4(r),Xn.copy(t.ray).recast(t.near),!(Cs.containsPoint(Xn.origin)===!1&&(Xn.intersectSphere(Cs,qo)===null||Xn.origin.distanceToSquared(qo)>(t.far-t.near)**2))&&(Xo.copy(r).invert(),Xn.copy(t.ray).applyMatrix4(Xo),!(n.boundingBox!==null&&Xn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Xn)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,h=r.attributes.uv,l=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,g=f.length;x<g;x++){const m=f[x],p=a[m.materialIndex],v=Math.max(m.start,d.start),_=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,b=_;M<b;M+=3){const S=o.getX(M),T=o.getX(M+1),P=o.getX(M+2);i=zs(this,p,t,n,h,l,u,S,T,P),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const x=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let m=x,p=g;m<p;m+=3){const v=o.getX(m),_=o.getX(m+1),M=o.getX(m+2);i=zs(this,a,t,n,h,l,u,v,_,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,g=f.length;x<g;x++){const m=f[x],p=a[m.materialIndex],v=Math.max(m.start,d.start),_=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,b=_;M<b;M+=3){const S=M,T=M+1,P=M+2;i=zs(this,p,t,n,h,l,u,S,T,P),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const x=Math.max(0,d.start),g=Math.min(c.count,d.start+d.count);for(let m=x,p=g;m<p;m+=3){const v=m,_=m+1,M=m+2;i=zs(this,a,t,n,h,l,u,v,_,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function mf(s,t,e,n,i,r,a,o){let c;if(t.side===Ie?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,t.side===vn,o),c===null)return null;Us.copy(o),Us.applyMatrix4(s.matrixWorld);const h=e.ray.origin.distanceTo(Us);return h<e.near||h>e.far?null:{distance:h,point:Us.clone(),object:s}}function zs(s,t,e,n,i,r,a,o,c,h){s.getVertexPosition(o,Mi),s.getVertexPosition(c,yi),s.getVertexPosition(h,bi);const l=mf(s,t,e,n,Mi,yi,bi,Is);if(l){i&&(Ps.fromBufferAttribute(i,o),Ns.fromBufferAttribute(i,c),Ds.fromBufferAttribute(i,h),l.uv=Qe.getInterpolation(Is,Mi,yi,bi,Ps,Ns,Ds,new lt)),r&&(Ps.fromBufferAttribute(r,o),Ns.fromBufferAttribute(r,c),Ds.fromBufferAttribute(r,h),l.uv1=Qe.getInterpolation(Is,Mi,yi,bi,Ps,Ns,Ds,new lt),l.uv2=l.uv1),a&&(Yo.fromBufferAttribute(a,o),jo.fromBufferAttribute(a,c),Ko.fromBufferAttribute(a,h),l.normal=Qe.getInterpolation(Is,Mi,yi,bi,Yo,jo,Ko,new I),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));const u={a:o,b:c,c:h,normal:new I,materialIndex:0};Qe.getNormal(Mi,yi,bi,u.normal),l.face=u}return l}class Fn extends de{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const c=[],h=[],l=[],u=[];let f=0,d=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,i,a,2),x("x","z","y",1,-1,t,n,-e,i,a,3),x("x","y","z",1,-1,t,e,n,i,r,4),x("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Jt(h,3)),this.setAttribute("normal",new Jt(l,3)),this.setAttribute("uv",new Jt(u,2));function x(g,m,p,v,_,M,b,S,T,P,E){const y=M/T,L=b/P,U=M/2,O=b/2,A=S/2,N=T+1,B=P+1;let q=0,H=0;const k=new I;for(let W=0;W<B;W++){const j=W*L-O;for(let et=0;et<N;et++){const G=et*y-U;k[g]=G*v,k[m]=j*_,k[p]=A,h.push(k.x,k.y,k.z),k[g]=0,k[m]=0,k[p]=S>0?1:-1,l.push(k.x,k.y,k.z),u.push(et/T),u.push(1-W/P),q+=1}}for(let W=0;W<P;W++)for(let j=0;j<T;j++){const et=f+j+N*W,G=f+j+N*(W+1),Z=f+(j+1)+N*(W+1),at=f+(j+1)+N*W;c.push(et,G,at),c.push(G,Z,at),H+=6}o.addGroup(d,H,E),d+=H,f+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Bi(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ne(s){const t={};for(let e=0;e<s.length;e++){const n=Bi(s[e]);for(const i in n)t[i]=n[i]}return t}function gf(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function _h(s){return s.getRenderTarget()===null?s.outputColorSpace:ne.workingColorSpace}const xf={clone:Bi,merge:Ne};var _f=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class kn extends Sn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_f,this.fragmentShader=vf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Bi(t.uniforms),this.uniformsGroups=gf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}let vh=class extends xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=gn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}};class Ye extends vh{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=_a*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Tr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _a*2*Math.atan(Math.tan(Tr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Tr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,h=a.fullHeight;r+=a.offsetX*i/c,e-=a.offsetY*n/h,i*=a.width/c,n*=a.height/h}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Si=-90,Ei=1;class Mf extends xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ye(Si,Ei,t,e);i.layers=this.layers,this.add(i);const r=new Ye(Si,Ei,t,e);r.layers=this.layers,this.add(r);const a=new Ye(Si,Ei,t,e);a.layers=this.layers,this.add(a);const o=new Ye(Si,Ei,t,e);o.layers=this.layers,this.add(o);const c=new Ye(Si,Ei,t,e);c.layers=this.layers,this.add(c);const h=new Ye(Si,Ei,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,c]=e;for(const h of e)this.remove(h);if(t===gn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===rr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,h,l]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,h),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,i),t.render(e,l),t.setRenderTarget(u,f,d),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class Mh extends ze{constructor(t,e,n,i,r,a,o,c,h,l){t=t!==void 0?t:[],e=e!==void 0?e:Ui,super(t,e,n,i,r,a,o,c,h,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class yf extends ii{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];e.encoding!==void 0&&(rs("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===ni?me:Ge),this.texture=new Mh(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:He}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Fn(5,5,5),r=new kn({name:"CubemapFromEquirect",uniforms:Bi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ie,blending:In});r.uniforms.tEquirect.value=e;const a=new ve(i,r),o=e.minFilter;return e.minFilter===Oi&&(e.minFilter=He),new Mf(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}const Vr=new I,bf=new I,Sf=new Yt;class Yn{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Vr.subVectors(n,e).cross(bf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Vr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Sf.getNormalMatrix(t),i=this.coplanarPoint(Vr).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const qn=new ci,Os=new I;class Da{constructor(t=new Yn,e=new Yn,n=new Yn,i=new Yn,r=new Yn,a=new Yn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=gn){const n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],c=i[3],h=i[4],l=i[5],u=i[6],f=i[7],d=i[8],x=i[9],g=i[10],m=i[11],p=i[12],v=i[13],_=i[14],M=i[15];if(n[0].setComponents(c-r,f-h,m-d,M-p).normalize(),n[1].setComponents(c+r,f+h,m+d,M+p).normalize(),n[2].setComponents(c+a,f+l,m+x,M+v).normalize(),n[3].setComponents(c-a,f-l,m-x,M-v).normalize(),n[4].setComponents(c-o,f-u,m-g,M-_).normalize(),e===gn)n[5].setComponents(c+o,f+u,m+g,M+_).normalize();else if(e===rr)n[5].setComponents(o,u,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qn)}intersectsSprite(t){return qn.center.set(0,0,0),qn.radius=.7071067811865476,qn.applyMatrix4(t.matrixWorld),this.intersectsSphere(qn)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Os.x=i.normal.x>0?t.max.x:t.min.x,Os.y=i.normal.y>0?t.max.y:t.min.y,Os.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Os)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function yh(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Ef(s,t){const e=t.isWebGL2,n=new WeakMap;function i(h,l){const u=h.array,f=h.usage,d=u.byteLength,x=s.createBuffer();s.bindBuffer(l,x),s.bufferData(l,u,f),h.onUploadCallback();let g;if(u instanceof Float32Array)g=s.FLOAT;else if(u instanceof Uint16Array)if(h.isFloat16BufferAttribute)if(e)g=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else g=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=s.SHORT;else if(u instanceof Uint32Array)g=s.UNSIGNED_INT;else if(u instanceof Int32Array)g=s.INT;else if(u instanceof Int8Array)g=s.BYTE;else if(u instanceof Uint8Array)g=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:x,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:h.version,size:d}}function r(h,l,u){const f=l.array,d=l._updateRange,x=l.updateRanges;if(s.bindBuffer(u,h),d.count===-1&&x.length===0&&s.bufferSubData(u,0,f),x.length!==0){for(let g=0,m=x.length;g<m;g++){const p=x[g];e?s.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count):s.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f.subarray(p.start,p.start+p.count))}l.clearUpdateRanges()}d.count!==-1&&(e?s.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f,d.offset,d.count):s.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f.subarray(d.offset,d.offset+d.count)),d.count=-1),l.onUploadCallback()}function a(h){return h.isInterleavedBufferAttribute&&(h=h.data),n.get(h)}function o(h){h.isInterleavedBufferAttribute&&(h=h.data);const l=n.get(h);l&&(s.deleteBuffer(l.buffer),n.delete(h))}function c(h,l){if(h.isGLBufferAttribute){const f=n.get(h);(!f||f.version<h.version)&&n.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}h.isInterleavedBufferAttribute&&(h=h.data);const u=n.get(h);if(u===void 0)n.set(h,i(h,l));else if(u.version<h.version){if(u.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,h,l),u.version=h.version}}return{get:a,remove:o,update:c}}class ms extends de{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(i),h=o+1,l=c+1,u=t/o,f=e/c,d=[],x=[],g=[],m=[];for(let p=0;p<l;p++){const v=p*f-a;for(let _=0;_<h;_++){const M=_*u-r;x.push(M,-v,0),g.push(0,0,1),m.push(_/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<o;v++){const _=v+h*p,M=v+h*(p+1),b=v+1+h*(p+1),S=v+1+h*p;d.push(_,M,S),d.push(M,b,S)}this.setIndex(d),this.setAttribute("position",new Jt(x,3)),this.setAttribute("normal",new Jt(g,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ms(t.width,t.height,t.widthSegments,t.heightSegments)}}var Tf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wf=`#ifdef USE_ALPHAHASH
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
#endif`,Af=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cf=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Lf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pf=`#ifdef USE_AOMAP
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
#endif`,Nf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Df=`#ifdef USE_BATCHING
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
#endif`,If=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Uf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Of=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ff=`#ifdef USE_IRIDESCENCE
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
#endif`,kf=`#ifdef USE_BUMPMAP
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
#endif`,Bf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Yf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,jf=`#define PI 3.141592653589793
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
} // validated`,Kf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$f=`vec3 transformedNormal = objectNormal;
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
#endif`,Jf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,eu="gl_FragColor = linearToOutputTexel( gl_FragColor );",nu=`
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
}`,iu=`#ifdef USE_ENVMAP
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
#endif`,su=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ru=`#ifdef USE_ENVMAP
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
#endif`,au=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ou=`#ifdef USE_ENVMAP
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
#endif`,cu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,uu=`#ifdef USE_GRADIENTMAP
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
}`,du=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,pu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xu=`uniform bool receiveShadow;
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
#endif`,_u=`#ifdef USE_ENVMAP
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
#endif`,vu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Su=`PhysicalMaterial material;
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
#endif`,Eu=`struct PhysicalMaterial {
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
}`,Tu=`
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
#endif`,wu=`#if defined( RE_IndirectDiffuse )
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
#endif`,Au=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ru=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cu=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lu=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Pu=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Nu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Du=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Iu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Uu=`#if defined( USE_POINTS_UV )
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
#endif`,zu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ou=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fu=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ku=`#ifdef USE_MORPHNORMALS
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
#endif`,Bu=`#ifdef USE_MORPHTARGETS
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
#endif`,Hu=`#ifdef USE_MORPHTARGETS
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
#endif`,Gu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Yu=`#ifdef USE_NORMALMAP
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
#endif`,ju=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ku=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$u=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ju=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,td=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ed=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,id=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ad=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,od=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hd=`float getShadowMask() {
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
}`,ld=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fd=`#ifdef USE_SKINNING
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
#endif`,ud=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dd=`#ifdef USE_SKINNING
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
#endif`,pd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,md=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_d=`#ifdef USE_TRANSMISSION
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
#endif`,vd=`#ifdef USE_TRANSMISSION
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
#endif`,Md=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ed=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Td=`uniform sampler2D t2D;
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
}`,wd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ad=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Rd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ld=`#include <common>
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
}`,Pd=`#if DEPTH_PACKING == 3200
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
}`,Nd=`#define DISTANCE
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
}`,Dd=`#define DISTANCE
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
}`,Id=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ud=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zd=`uniform float scale;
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
}`,Od=`uniform vec3 diffuse;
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
}`,Fd=`#include <common>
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
}`,kd=`uniform vec3 diffuse;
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
}`,Bd=`#define LAMBERT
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
}`,Hd=`#define LAMBERT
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
}`,Gd=`#define MATCAP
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
}`,Vd=`#define MATCAP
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
}`,Wd=`#define NORMAL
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
}`,Xd=`#define NORMAL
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
}`,qd=`#define PHONG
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
}`,Yd=`#define PHONG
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
}`,jd=`#define STANDARD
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
}`,Kd=`#define STANDARD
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
}`,$d=`#define TOON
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
}`,Jd=`#define TOON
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
}`,Zd=`uniform float size;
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
}`,Qd=`uniform vec3 diffuse;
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
}`,t0=`#include <common>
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
}`,e0=`uniform vec3 color;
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
}`,n0=`uniform float rotation;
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
}`,i0=`uniform vec3 diffuse;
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
}`,Ht={alphahash_fragment:Tf,alphahash_pars_fragment:wf,alphamap_fragment:Af,alphamap_pars_fragment:Rf,alphatest_fragment:Cf,alphatest_pars_fragment:Lf,aomap_fragment:Pf,aomap_pars_fragment:Nf,batching_pars_vertex:Df,batching_vertex:If,begin_vertex:Uf,beginnormal_vertex:zf,bsdfs:Of,iridescence_fragment:Ff,bumpmap_pars_fragment:kf,clipping_planes_fragment:Bf,clipping_planes_pars_fragment:Hf,clipping_planes_pars_vertex:Gf,clipping_planes_vertex:Vf,color_fragment:Wf,color_pars_fragment:Xf,color_pars_vertex:qf,color_vertex:Yf,common:jf,cube_uv_reflection_fragment:Kf,defaultnormal_vertex:$f,displacementmap_pars_vertex:Jf,displacementmap_vertex:Zf,emissivemap_fragment:Qf,emissivemap_pars_fragment:tu,colorspace_fragment:eu,colorspace_pars_fragment:nu,envmap_fragment:iu,envmap_common_pars_fragment:su,envmap_pars_fragment:ru,envmap_pars_vertex:au,envmap_physical_pars_fragment:_u,envmap_vertex:ou,fog_vertex:cu,fog_pars_vertex:hu,fog_fragment:lu,fog_pars_fragment:fu,gradientmap_pars_fragment:uu,lightmap_fragment:du,lightmap_pars_fragment:pu,lights_lambert_fragment:mu,lights_lambert_pars_fragment:gu,lights_pars_begin:xu,lights_toon_fragment:vu,lights_toon_pars_fragment:Mu,lights_phong_fragment:yu,lights_phong_pars_fragment:bu,lights_physical_fragment:Su,lights_physical_pars_fragment:Eu,lights_fragment_begin:Tu,lights_fragment_maps:wu,lights_fragment_end:Au,logdepthbuf_fragment:Ru,logdepthbuf_pars_fragment:Cu,logdepthbuf_pars_vertex:Lu,logdepthbuf_vertex:Pu,map_fragment:Nu,map_pars_fragment:Du,map_particle_fragment:Iu,map_particle_pars_fragment:Uu,metalnessmap_fragment:zu,metalnessmap_pars_fragment:Ou,morphcolor_vertex:Fu,morphnormal_vertex:ku,morphtarget_pars_vertex:Bu,morphtarget_vertex:Hu,normal_fragment_begin:Gu,normal_fragment_maps:Vu,normal_pars_fragment:Wu,normal_pars_vertex:Xu,normal_vertex:qu,normalmap_pars_fragment:Yu,clearcoat_normal_fragment_begin:ju,clearcoat_normal_fragment_maps:Ku,clearcoat_pars_fragment:$u,iridescence_pars_fragment:Ju,opaque_fragment:Zu,packing:Qu,premultiplied_alpha_fragment:td,project_vertex:ed,dithering_fragment:nd,dithering_pars_fragment:id,roughnessmap_fragment:sd,roughnessmap_pars_fragment:rd,shadowmap_pars_fragment:ad,shadowmap_pars_vertex:od,shadowmap_vertex:cd,shadowmask_pars_fragment:hd,skinbase_vertex:ld,skinning_pars_vertex:fd,skinning_vertex:ud,skinnormal_vertex:dd,specularmap_fragment:pd,specularmap_pars_fragment:md,tonemapping_fragment:gd,tonemapping_pars_fragment:xd,transmission_fragment:_d,transmission_pars_fragment:vd,uv_pars_fragment:Md,uv_pars_vertex:yd,uv_vertex:bd,worldpos_vertex:Sd,background_vert:Ed,background_frag:Td,backgroundCube_vert:wd,backgroundCube_frag:Ad,cube_vert:Rd,cube_frag:Cd,depth_vert:Ld,depth_frag:Pd,distanceRGBA_vert:Nd,distanceRGBA_frag:Dd,equirect_vert:Id,equirect_frag:Ud,linedashed_vert:zd,linedashed_frag:Od,meshbasic_vert:Fd,meshbasic_frag:kd,meshlambert_vert:Bd,meshlambert_frag:Hd,meshmatcap_vert:Gd,meshmatcap_frag:Vd,meshnormal_vert:Wd,meshnormal_frag:Xd,meshphong_vert:qd,meshphong_frag:Yd,meshphysical_vert:jd,meshphysical_frag:Kd,meshtoon_vert:$d,meshtoon_frag:Jd,points_vert:Zd,points_frag:Qd,shadow_vert:t0,shadow_frag:e0,sprite_vert:n0,sprite_frag:i0},ut={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},rn={basic:{uniforms:Ne([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:Ne([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Nt(0)}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:Ne([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:Ne([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:Ne([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new Nt(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:Ne([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:Ne([ut.points,ut.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:Ne([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:Ne([ut.common,ut.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:Ne([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:Ne([ut.sprite,ut.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distanceRGBA:{uniforms:Ne([ut.common,ut.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distanceRGBA_vert,fragmentShader:Ht.distanceRGBA_frag},shadow:{uniforms:Ne([ut.lights,ut.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};rn.physical={uniforms:Ne([rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};const Fs={r:0,b:0,g:0};function s0(s,t,e,n,i,r,a){const o=new Nt(0);let c=r===!0?0:1,h,l,u=null,f=0,d=null;function x(m,p){let v=!1,_=p.isScene===!0?p.background:null;_&&_.isTexture&&(_=(p.backgroundBlurriness>0?e:t).get(_)),_===null?g(o,c):_&&_.isColor&&(g(_,1),v=!0);const M=s.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||v)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),_&&(_.isCubeTexture||_.mapping===cr)?(l===void 0&&(l=new ve(new Fn(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:Bi(rn.backgroundCube.uniforms),vertexShader:rn.backgroundCube.vertexShader,fragmentShader:rn.backgroundCube.fragmentShader,side:Ie,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,l.material.toneMapped=ne.getTransfer(_.colorSpace)!==oe,(u!==_||f!==_.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=_,f=_.version,d=s.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(h===void 0&&(h=new ve(new ms(2,2),new kn({name:"BackgroundMaterial",uniforms:Bi(rn.background.uniforms),vertexShader:rn.background.vertexShader,fragmentShader:rn.background.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(h)),h.material.uniforms.t2D.value=_,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=ne.getTransfer(_.colorSpace)!==oe,_.matrixAutoUpdate===!0&&_.updateMatrix(),h.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=s.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null))}function g(m,p){m.getRGB(Fs,_h(s)),n.buffers.color.setClear(Fs.r,Fs.g,Fs.b,p,a)}return{getClearColor:function(){return o},setClearColor:function(m,p=1){o.set(m),c=p,g(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,g(o,c)},render:x}}function r0(s,t,e,n){const i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},c=m(null);let h=c,l=!1;function u(A,N,B,q,H){let k=!1;if(a){const W=g(q,B,N);h!==W&&(h=W,d(h.object)),k=p(A,q,B,H),k&&v(A,q,B,H)}else{const W=N.wireframe===!0;(h.geometry!==q.id||h.program!==B.id||h.wireframe!==W)&&(h.geometry=q.id,h.program=B.id,h.wireframe=W,k=!0)}H!==null&&e.update(H,s.ELEMENT_ARRAY_BUFFER),(k||l)&&(l=!1,P(A,N,B,q),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function f(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function d(A){return n.isWebGL2?s.bindVertexArray(A):r.bindVertexArrayOES(A)}function x(A){return n.isWebGL2?s.deleteVertexArray(A):r.deleteVertexArrayOES(A)}function g(A,N,B){const q=B.wireframe===!0;let H=o[A.id];H===void 0&&(H={},o[A.id]=H);let k=H[N.id];k===void 0&&(k={},H[N.id]=k);let W=k[q];return W===void 0&&(W=m(f()),k[q]=W),W}function m(A){const N=[],B=[],q=[];for(let H=0;H<i;H++)N[H]=0,B[H]=0,q[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:B,attributeDivisors:q,object:A,attributes:{},index:null}}function p(A,N,B,q){const H=h.attributes,k=N.attributes;let W=0;const j=B.getAttributes();for(const et in j)if(j[et].location>=0){const Z=H[et];let at=k[et];if(at===void 0&&(et==="instanceMatrix"&&A.instanceMatrix&&(at=A.instanceMatrix),et==="instanceColor"&&A.instanceColor&&(at=A.instanceColor)),Z===void 0||Z.attribute!==at||at&&Z.data!==at.data)return!0;W++}return h.attributesNum!==W||h.index!==q}function v(A,N,B,q){const H={},k=N.attributes;let W=0;const j=B.getAttributes();for(const et in j)if(j[et].location>=0){let Z=k[et];Z===void 0&&(et==="instanceMatrix"&&A.instanceMatrix&&(Z=A.instanceMatrix),et==="instanceColor"&&A.instanceColor&&(Z=A.instanceColor));const at={};at.attribute=Z,Z&&Z.data&&(at.data=Z.data),H[et]=at,W++}h.attributes=H,h.attributesNum=W,h.index=q}function _(){const A=h.newAttributes;for(let N=0,B=A.length;N<B;N++)A[N]=0}function M(A){b(A,0)}function b(A,N){const B=h.newAttributes,q=h.enabledAttributes,H=h.attributeDivisors;B[A]=1,q[A]===0&&(s.enableVertexAttribArray(A),q[A]=1),H[A]!==N&&((n.isWebGL2?s:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](A,N),H[A]=N)}function S(){const A=h.newAttributes,N=h.enabledAttributes;for(let B=0,q=N.length;B<q;B++)N[B]!==A[B]&&(s.disableVertexAttribArray(B),N[B]=0)}function T(A,N,B,q,H,k,W){W===!0?s.vertexAttribIPointer(A,N,B,H,k):s.vertexAttribPointer(A,N,B,q,H,k)}function P(A,N,B,q){if(n.isWebGL2===!1&&(A.isInstancedMesh||q.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;_();const H=q.attributes,k=B.getAttributes(),W=N.defaultAttributeValues;for(const j in k){const et=k[j];if(et.location>=0){let G=H[j];if(G===void 0&&(j==="instanceMatrix"&&A.instanceMatrix&&(G=A.instanceMatrix),j==="instanceColor"&&A.instanceColor&&(G=A.instanceColor)),G!==void 0){const Z=G.normalized,at=G.itemSize,dt=e.get(G);if(dt===void 0)continue;const ot=dt.buffer,Et=dt.type,At=dt.bytesPerElement,xt=n.isWebGL2===!0&&(Et===s.INT||Et===s.UNSIGNED_INT||G.gpuType===eh);if(G.isInterleavedBufferAttribute){const Dt=G.data,z=Dt.stride,ht=G.offset;if(Dt.isInstancedInterleavedBuffer){for(let tt=0;tt<et.locationSize;tt++)b(et.location+tt,Dt.meshPerAttribute);A.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Dt.meshPerAttribute*Dt.count)}else for(let tt=0;tt<et.locationSize;tt++)M(et.location+tt);s.bindBuffer(s.ARRAY_BUFFER,ot);for(let tt=0;tt<et.locationSize;tt++)T(et.location+tt,at/et.locationSize,Et,Z,z*At,(ht+at/et.locationSize*tt)*At,xt)}else{if(G.isInstancedBufferAttribute){for(let Dt=0;Dt<et.locationSize;Dt++)b(et.location+Dt,G.meshPerAttribute);A.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let Dt=0;Dt<et.locationSize;Dt++)M(et.location+Dt);s.bindBuffer(s.ARRAY_BUFFER,ot);for(let Dt=0;Dt<et.locationSize;Dt++)T(et.location+Dt,at/et.locationSize,Et,Z,at*At,at/et.locationSize*Dt*At,xt)}}else if(W!==void 0){const Z=W[j];if(Z!==void 0)switch(Z.length){case 2:s.vertexAttrib2fv(et.location,Z);break;case 3:s.vertexAttrib3fv(et.location,Z);break;case 4:s.vertexAttrib4fv(et.location,Z);break;default:s.vertexAttrib1fv(et.location,Z)}}}}S()}function E(){U();for(const A in o){const N=o[A];for(const B in N){const q=N[B];for(const H in q)x(q[H].object),delete q[H];delete N[B]}delete o[A]}}function y(A){if(o[A.id]===void 0)return;const N=o[A.id];for(const B in N){const q=N[B];for(const H in q)x(q[H].object),delete q[H];delete N[B]}delete o[A.id]}function L(A){for(const N in o){const B=o[N];if(B[A.id]===void 0)continue;const q=B[A.id];for(const H in q)x(q[H].object),delete q[H];delete B[A.id]}}function U(){O(),l=!0,h!==c&&(h=c,d(h.object))}function O(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:U,resetDefaultState:O,dispose:E,releaseStatesOfGeometry:y,releaseStatesOfProgram:L,initAttributes:_,enableAttribute:M,disableUnusedAttributes:S}}function a0(s,t,e,n){const i=n.isWebGL2;let r;function a(l){r=l}function o(l,u){s.drawArrays(r,l,u),e.update(u,r,1)}function c(l,u,f){if(f===0)return;let d,x;if(i)d=s,x="drawArraysInstanced";else if(d=t.get("ANGLE_instanced_arrays"),x="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[x](r,l,u,f),e.update(u,r,f)}function h(l,u,f){if(f===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let x=0;x<f;x++)this.render(l[x],u[x]);else{d.multiDrawArraysWEBGL(r,l,0,u,0,f);let x=0;for(let g=0;g<f;g++)x+=u[g];e.update(x,r,1)}}this.setMode=a,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function o0(s,t,e){let n;function i(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const a=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext";let o=e.precision!==void 0?e.precision:"highp";const c=r(o);c!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);const h=a||t.has("WEBGL_draw_buffers"),l=e.logarithmicDepthBuffer===!0,u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_TEXTURE_SIZE),x=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),m=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),p=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),_=f>0,M=a||t.has("OES_texture_float"),b=_&&M,S=a?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:h,getMaxAnisotropy:i,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:l,maxTextures:u,maxVertexTextures:f,maxTextureSize:d,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:v,vertexTextures:_,floatFragmentTextures:M,floatVertexTextures:b,maxSamples:S}}function c0(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new Yn,o=new Yt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=l(u,f,0)},this.setState=function(u,f,d){const x=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||x===null||x.length===0||r&&!m)r?l(null):h();else{const v=r?0:n,_=v*4;let M=p.clippingState||null;c.value=M,M=l(x,f,_,d);for(let b=0;b!==_;++b)M[b]=e[b];p.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function l(u,f,d,x){const g=u!==null?u.length:0;let m=null;if(g!==0){if(m=c.value,x!==!0||m===null){const p=d+g*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,M=d;_!==g;++_,M+=4)a.copy(u[_]).applyMatrix4(v,o),a.normal.toArray(m,M),m[M+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function h0(s){let t=new WeakMap;function e(a,o){return o===pa?a.mapping=Ui:o===ma&&(a.mapping=zi),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===pa||o===ma)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const h=new yf(c.height/2);return h.fromEquirectangularTexture(s,a),t.set(a,h),a.addEventListener("dispose",i),e(h.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class bh extends vh{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=l*this.view.offsetY,c=o-l*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Ai=4,$o=[.125,.215,.35,.446,.526,.582],$n=20,Wr=new bh,Jo=new Nt;let Xr=null,qr=0,Yr=0;const jn=(1+Math.sqrt(5))/2,Ti=1/jn,Zo=[new I(1,1,1),new I(-1,1,1),new I(1,1,-1),new I(-1,1,-1),new I(0,jn,Ti),new I(0,jn,-Ti),new I(Ti,0,jn),new I(-Ti,0,jn),new I(jn,Ti,0),new I(-jn,Ti,0)];class Qo{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Xr=this._renderer.getRenderTarget(),qr=this._renderer.getActiveCubeFace(),Yr=this._renderer.getActiveMipmapLevel(),this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ec(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Xr,qr,Yr),t.scissorTest=!1,ks(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ui||t.mapping===zi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Xr=this._renderer.getRenderTarget(),qr=this._renderer.getActiveCubeFace(),Yr=this._renderer.getActiveMipmapLevel();const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:He,minFilter:He,generateMipmaps:!1,type:hs,format:je,colorSpace:Mn,depthBuffer:!1},i=tc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=l0(r)),this._blurMaterial=f0(r,t,e)}return i}_compileMaterial(t){const e=new ve(this._lodPlanes[0],t);this._renderer.compile(e,Wr)}_sceneToCubeUV(t,e,n,i){const o=new Ye(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],l=this._renderer,u=l.autoClear,f=l.toneMapping;l.getClearColor(Jo),l.toneMapping=Un,l.autoClear=!1;const d=new ki({name:"PMREM.Background",side:Ie,depthWrite:!1,depthTest:!1}),x=new ve(new Fn,d);let g=!1;const m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,g=!0):(d.color.copy(Jo),g=!0);for(let p=0;p<6;p++){const v=p%3;v===0?(o.up.set(0,c[p],0),o.lookAt(h[p],0,0)):v===1?(o.up.set(0,0,c[p]),o.lookAt(0,h[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,h[p]));const _=this._cubeSize;ks(i,v*_,p>2?_:0,_,_),l.setRenderTarget(i),g&&l.render(x,o),l.render(t,o)}x.geometry.dispose(),x.material.dispose(),l.toneMapping=f,l.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Ui||t.mapping===zi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=nc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ec());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new ve(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;ks(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Wr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){const r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),a=Zo[(i-1)%Zo.length];this._blur(t,i-1,i,r,a)}e.autoClear=n}_blur(t,e,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){const c=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const l=3,u=new ve(this._lodPlanes[i],h),f=h.uniforms,d=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*$n-1),g=r/x,m=isFinite(r)?1+Math.floor(l*g):$n;m>$n&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${$n}`);const p=[];let v=0;for(let T=0;T<$n;++T){const P=T/g,E=Math.exp(-P*P/2);p.push(E),T===0?v+=E:T<m&&(v+=2*E)}for(let T=0;T<p.length;T++)p[T]=p[T]/v;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:_}=this;f.dTheta.value=x,f.mipInt.value=_-n;const M=this._sizeLods[i],b=3*M*(i>_-Ai?i-_+Ai:0),S=4*(this._cubeSize-M);ks(e,b,S,3*M,2*M),c.setRenderTarget(e),c.render(u,Wr)}}function l0(s){const t=[],e=[],n=[];let i=s;const r=s-Ai+1+$o.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);e.push(o);let c=1/o;a>s-Ai?c=$o[a-s+Ai-1]:a===0&&(c=0),n.push(c);const h=1/(o-2),l=-h,u=1+h,f=[l,l,u,l,u,u,l,l,u,u,l,u],d=6,x=6,g=3,m=2,p=1,v=new Float32Array(g*x*d),_=new Float32Array(m*x*d),M=new Float32Array(p*x*d);for(let S=0;S<d;S++){const T=S%3*2/3-1,P=S>2?0:-1,E=[T,P,0,T+2/3,P,0,T+2/3,P+1,0,T,P,0,T+2/3,P+1,0,T,P+1,0];v.set(E,g*x*S),_.set(f,m*x*S);const y=[S,S,S,S,S,S];M.set(y,p*x*S)}const b=new de;b.setAttribute("position",new _e(v,g)),b.setAttribute("uv",new _e(_,m)),b.setAttribute("faceIndex",new _e(M,p)),t.push(b),i>Ai&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function tc(s,t,e){const n=new ii(s,t,e);return n.texture.mapping=cr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ks(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function f0(s,t,e){const n=new Float32Array($n),i=new I(0,1,0);return new kn({name:"SphericalGaussianBlur",defines:{n:$n,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ia(),fragmentShader:`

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
		`,blending:In,depthTest:!1,depthWrite:!1})}function ec(){return new kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ia(),fragmentShader:`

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
		`,blending:In,depthTest:!1,depthWrite:!1})}function nc(){return new kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ia(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:In,depthTest:!1,depthWrite:!1})}function Ia(){return`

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
	`}function u0(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,h=c===pa||c===ma,l=c===Ui||c===zi;if(h||l)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=t.get(o);return e===null&&(e=new Qo(s)),u=h?e.fromEquirectangular(o,u):e.fromCubemap(o,u),t.set(o,u),u.texture}else{if(t.has(o))return t.get(o).texture;{const u=o.image;if(h&&u&&u.height>0||l&&u&&i(u)){e===null&&(e=new Qo(s));const f=h?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,f),o.addEventListener("dispose",r),f.texture}else return null}}}return o}function i(o){let c=0;const h=6;for(let l=0;l<h;l++)o[l]!==void 0&&c++;return c===h}function r(o){const c=o.target;c.removeEventListener("dispose",r);const h=t.get(c);h!==void 0&&(t.delete(c),h.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function d0(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){const i=e(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function p0(s,t,e,n){const i={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const x in f.attributes)t.remove(f.attributes[x]);for(const x in f.morphAttributes){const g=f.morphAttributes[x];for(let m=0,p=g.length;m<p;m++)t.remove(g[m])}f.removeEventListener("dispose",a),delete i[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const x in f)t.update(f[x],s.ARRAY_BUFFER);const d=u.morphAttributes;for(const x in d){const g=d[x];for(let m=0,p=g.length;m<p;m++)t.update(g[m],s.ARRAY_BUFFER)}}function h(u){const f=[],d=u.index,x=u.attributes.position;let g=0;if(d!==null){const v=d.array;g=d.version;for(let _=0,M=v.length;_<M;_+=3){const b=v[_+0],S=v[_+1],T=v[_+2];f.push(b,S,S,T,T,b)}}else if(x!==void 0){const v=x.array;g=x.version;for(let _=0,M=v.length/3-1;_<M;_+=3){const b=_+0,S=_+1,T=_+2;f.push(b,S,S,T,T,b)}}else return;const m=new(fh(f)?xh:gh)(f,1);m.version=g;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function l(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&h(u)}else h(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:l}}function m0(s,t,e,n){const i=n.isWebGL2;let r;function a(d){r=d}let o,c;function h(d){o=d.type,c=d.bytesPerElement}function l(d,x){s.drawElements(r,x,o,d*c),e.update(x,r,1)}function u(d,x,g){if(g===0)return;let m,p;if(i)m=s,p="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,x,o,d*c,g),e.update(x,r,g)}function f(d,x,g){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<g;p++)this.render(d[p]/c,x[p]);else{m.multiDrawElementsWEBGL(r,x,0,o,d,0,g);let p=0;for(let v=0;v<g;v++)p+=x[v];e.update(p,r,1)}}this.setMode=a,this.setIndex=h,this.render=l,this.renderInstances=u,this.renderMultiDraw=f}function g0(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function x0(s,t){return s[0]-t[0]}function _0(s,t){return Math.abs(t[1])-Math.abs(s[1])}function v0(s,t,e){const n={},i=new Float32Array(8),r=new WeakMap,a=new Te,o=[];for(let h=0;h<8;h++)o[h]=[h,0];function c(h,l,u){const f=h.morphTargetInfluences;if(t.isWebGL2===!0){const d=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,x=d!==void 0?d.length:0;let g=r.get(l);if(g===void 0||g.count!==x){let A=function(){U.dispose(),r.delete(l),l.removeEventListener("dispose",A)};g!==void 0&&g.texture.dispose();const v=l.morphAttributes.position!==void 0,_=l.morphAttributes.normal!==void 0,M=l.morphAttributes.color!==void 0,b=l.morphAttributes.position||[],S=l.morphAttributes.normal||[],T=l.morphAttributes.color||[];let P=0;v===!0&&(P=1),_===!0&&(P=2),M===!0&&(P=3);let E=l.attributes.position.count*P,y=1;E>t.maxTextureSize&&(y=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const L=new Float32Array(E*y*4*x),U=new Pa(L,E,y,x);U.type=Dn,U.needsUpdate=!0;const O=P*4;for(let N=0;N<x;N++){const B=b[N],q=S[N],H=T[N],k=E*y*4*N;for(let W=0;W<B.count;W++){const j=W*O;v===!0&&(a.fromBufferAttribute(B,W),L[k+j+0]=a.x,L[k+j+1]=a.y,L[k+j+2]=a.z,L[k+j+3]=0),_===!0&&(a.fromBufferAttribute(q,W),L[k+j+4]=a.x,L[k+j+5]=a.y,L[k+j+6]=a.z,L[k+j+7]=0),M===!0&&(a.fromBufferAttribute(H,W),L[k+j+8]=a.x,L[k+j+9]=a.y,L[k+j+10]=a.z,L[k+j+11]=H.itemSize===4?a.w:1)}}g={count:x,texture:U,size:new lt(E,y)},r.set(l,g),l.addEventListener("dispose",A)}let m=0;for(let v=0;v<f.length;v++)m+=f[v];const p=l.morphTargetsRelative?1:1-m;u.getUniforms().setValue(s,"morphTargetBaseInfluence",p),u.getUniforms().setValue(s,"morphTargetInfluences",f),u.getUniforms().setValue(s,"morphTargetsTexture",g.texture,e),u.getUniforms().setValue(s,"morphTargetsTextureSize",g.size)}else{const d=f===void 0?0:f.length;let x=n[l.id];if(x===void 0||x.length!==d){x=[];for(let _=0;_<d;_++)x[_]=[_,0];n[l.id]=x}for(let _=0;_<d;_++){const M=x[_];M[0]=_,M[1]=f[_]}x.sort(_0);for(let _=0;_<8;_++)_<d&&x[_][1]?(o[_][0]=x[_][0],o[_][1]=x[_][1]):(o[_][0]=Number.MAX_SAFE_INTEGER,o[_][1]=0);o.sort(x0);const g=l.morphAttributes.position,m=l.morphAttributes.normal;let p=0;for(let _=0;_<8;_++){const M=o[_],b=M[0],S=M[1];b!==Number.MAX_SAFE_INTEGER&&S?(g&&l.getAttribute("morphTarget"+_)!==g[b]&&l.setAttribute("morphTarget"+_,g[b]),m&&l.getAttribute("morphNormal"+_)!==m[b]&&l.setAttribute("morphNormal"+_,m[b]),i[_]=S,p+=S):(g&&l.hasAttribute("morphTarget"+_)===!0&&l.deleteAttribute("morphTarget"+_),m&&l.hasAttribute("morphNormal"+_)===!0&&l.deleteAttribute("morphNormal"+_),i[_]=0)}const v=l.morphTargetsRelative?1:1-p;u.getUniforms().setValue(s,"morphTargetBaseInfluence",v),u.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:c}}function M0(s,t,e,n){let i=new WeakMap;function r(c){const h=n.render.frame,l=c.geometry,u=t.get(c,l);if(i.get(u)!==h&&(t.update(u),i.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;i.get(f)!==h&&(f.update(),i.set(f,h))}return u}function a(){i=new WeakMap}function o(c){const h=c.target;h.removeEventListener("dispose",o),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:a}}class Sh extends ze{constructor(t,e,n,i,r,a,o,c,h,l){if(l=l!==void 0?l:ei,l!==ei&&l!==Fi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&l===ei&&(n=Nn),n===void 0&&l===Fi&&(n=ti),super(null,i,r,a,o,c,l,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:De,this.minFilter=c!==void 0?c:De,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Eh=new ze,Th=new Sh(1,1);Th.compareFunction=lh;const wh=new Pa,Ah=new sf,Rh=new Mh,ic=[],sc=[],rc=new Float32Array(16),ac=new Float32Array(9),oc=new Float32Array(4);function Wi(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=ic[i];if(r===void 0&&(r=new Float32Array(i),ic[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Me(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function ye(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function fr(s,t){let e=sc[t];e===void 0&&(e=new Int32Array(t),sc[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function y0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function b0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;s.uniform2fv(this.addr,t),ye(e,t)}}function S0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Me(e,t))return;s.uniform3fv(this.addr,t),ye(e,t)}}function E0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;s.uniform4fv(this.addr,t),ye(e,t)}}function T0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ye(e,t)}else{if(Me(e,n))return;oc.set(n),s.uniformMatrix2fv(this.addr,!1,oc),ye(e,n)}}function w0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ye(e,t)}else{if(Me(e,n))return;ac.set(n),s.uniformMatrix3fv(this.addr,!1,ac),ye(e,n)}}function A0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ye(e,t)}else{if(Me(e,n))return;rc.set(n),s.uniformMatrix4fv(this.addr,!1,rc),ye(e,n)}}function R0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function C0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;s.uniform2iv(this.addr,t),ye(e,t)}}function L0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;s.uniform3iv(this.addr,t),ye(e,t)}}function P0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;s.uniform4iv(this.addr,t),ye(e,t)}}function N0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function D0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;s.uniform2uiv(this.addr,t),ye(e,t)}}function I0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;s.uniform3uiv(this.addr,t),ye(e,t)}}function U0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;s.uniform4uiv(this.addr,t),ye(e,t)}}function z0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);const r=this.type===s.SAMPLER_2D_SHADOW?Th:Eh;e.setTexture2D(t||r,i)}function O0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Ah,i)}function F0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Rh,i)}function k0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||wh,i)}function B0(s){switch(s){case 5126:return y0;case 35664:return b0;case 35665:return S0;case 35666:return E0;case 35674:return T0;case 35675:return w0;case 35676:return A0;case 5124:case 35670:return R0;case 35667:case 35671:return C0;case 35668:case 35672:return L0;case 35669:case 35673:return P0;case 5125:return N0;case 36294:return D0;case 36295:return I0;case 36296:return U0;case 35678:case 36198:case 36298:case 36306:case 35682:return z0;case 35679:case 36299:case 36307:return O0;case 35680:case 36300:case 36308:case 36293:return F0;case 36289:case 36303:case 36311:case 36292:return k0}}function H0(s,t){s.uniform1fv(this.addr,t)}function G0(s,t){const e=Wi(t,this.size,2);s.uniform2fv(this.addr,e)}function V0(s,t){const e=Wi(t,this.size,3);s.uniform3fv(this.addr,e)}function W0(s,t){const e=Wi(t,this.size,4);s.uniform4fv(this.addr,e)}function X0(s,t){const e=Wi(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function q0(s,t){const e=Wi(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Y0(s,t){const e=Wi(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function j0(s,t){s.uniform1iv(this.addr,t)}function K0(s,t){s.uniform2iv(this.addr,t)}function $0(s,t){s.uniform3iv(this.addr,t)}function J0(s,t){s.uniform4iv(this.addr,t)}function Z0(s,t){s.uniform1uiv(this.addr,t)}function Q0(s,t){s.uniform2uiv(this.addr,t)}function tp(s,t){s.uniform3uiv(this.addr,t)}function ep(s,t){s.uniform4uiv(this.addr,t)}function np(s,t,e){const n=this.cache,i=t.length,r=fr(e,i);Me(n,r)||(s.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||Eh,r[a])}function ip(s,t,e){const n=this.cache,i=t.length,r=fr(e,i);Me(n,r)||(s.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Ah,r[a])}function sp(s,t,e){const n=this.cache,i=t.length,r=fr(e,i);Me(n,r)||(s.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||Rh,r[a])}function rp(s,t,e){const n=this.cache,i=t.length,r=fr(e,i);Me(n,r)||(s.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||wh,r[a])}function ap(s){switch(s){case 5126:return H0;case 35664:return G0;case 35665:return V0;case 35666:return W0;case 35674:return X0;case 35675:return q0;case 35676:return Y0;case 5124:case 35670:return j0;case 35667:case 35671:return K0;case 35668:case 35672:return $0;case 35669:case 35673:return J0;case 5125:return Z0;case 36294:return Q0;case 36295:return tp;case 36296:return ep;case 35678:case 36198:case 36298:case 36306:case 35682:return np;case 35679:case 36299:case 36307:return ip;case 35680:case 36300:case 36308:case 36293:return sp;case 36289:case 36303:case 36311:case 36292:return rp}}class op{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=B0(e.type)}}class cp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ap(e.type)}}class hp{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const jr=/(\w+)(\])?(\[|\.)?/g;function cc(s,t){s.seq.push(t),s.map[t.id]=t}function lp(s,t,e){const n=s.name,i=n.length;for(jr.lastIndex=0;;){const r=jr.exec(n),a=jr.lastIndex;let o=r[1];const c=r[2]==="]",h=r[3];if(c&&(o=o|0),h===void 0||h==="["&&a+2===i){cc(e,h===void 0?new op(o,s,t):new cp(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new hp(o),cc(e,u)),e=u}}}class $s{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);lp(r,a,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function hc(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const fp=37297;let up=0;function dp(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function pp(s){const t=ne.getPrimaries(ne.workingColorSpace),e=ne.getPrimaries(s);let n;switch(t===e?n="":t===sr&&e===ir?n="LinearDisplayP3ToLinearSRGB":t===ir&&e===sr&&(n="LinearSRGBToLinearDisplayP3"),s){case Mn:case lr:return[n,"LinearTransferOETF"];case me:case La:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function lc(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+dp(s.getShaderSource(t),a)}else return i}function mp(s,t){const e=pp(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function gp(s,t){let e;switch(t){case Rl:e="Linear";break;case Cl:e="Reinhard";break;case Ll:e="OptimizedCineon";break;case Qc:e="ACESFilmic";break;case Nl:e="AgX";break;case Pl:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function xp(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ri).join(`
`)}function _p(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ri).join(`
`)}function vp(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Mp(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Ri(s){return s!==""}function fc(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function uc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const yp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ma(s){return s.replace(yp,Sp)}const bp=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Sp(s,t){let e=Ht[t];if(e===void 0){const n=bp.get(t);if(n!==void 0)e=Ht[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ma(e)}const Ep=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dc(s){return s.replace(Ep,Tp)}function Tp(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function pc(s){let t="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function wp(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Ra?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===nl?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===mn&&(t="SHADOWMAP_TYPE_VSM"),t}function Ap(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ui:case zi:t="ENVMAP_TYPE_CUBE";break;case cr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Rp(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case zi:t="ENVMAP_MODE_REFRACTION";break}return t}function Cp(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case or:t="ENVMAP_BLENDING_MULTIPLY";break;case wl:t="ENVMAP_BLENDING_MIX";break;case Al:t="ENVMAP_BLENDING_ADD";break}return t}function Lp(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Pp(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=wp(e),h=Ap(e),l=Rp(e),u=Cp(e),f=Lp(e),d=e.isWebGL2?"":xp(e),x=_p(e),g=vp(r),m=i.createProgram();let p,v,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ri).join(`
`),p.length>0&&(p+=`
`),v=[d,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ri).join(`
`),v.length>0&&(v+=`
`)):(p=[pc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ri).join(`
`),v=[d,pc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Un?"#define TONE_MAPPING":"",e.toneMapping!==Un?Ht.tonemapping_pars_fragment:"",e.toneMapping!==Un?gp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,mp("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ri).join(`
`)),a=Ma(a),a=fc(a,e),a=uc(a,e),o=Ma(o),o=fc(o,e),o=uc(o,e),a=dc(a),o=dc(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[x,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,v=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===No?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===No?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const M=_+p+a,b=_+v+o,S=hc(i,i.VERTEX_SHADER,M),T=hc(i,i.FRAGMENT_SHADER,b);i.attachShader(m,S),i.attachShader(m,T),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function P(U){if(s.debug.checkShaderErrors){const O=i.getProgramInfoLog(m).trim(),A=i.getShaderInfoLog(S).trim(),N=i.getShaderInfoLog(T).trim();let B=!0,q=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,S,T);else{const H=lc(i,S,"vertex"),k=lc(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Program Info Log: `+O+`
`+H+`
`+k)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(A===""||N==="")&&(q=!1);q&&(U.diagnostics={runnable:B,programLog:O,vertexShader:{log:A,prefix:p},fragmentShader:{log:N,prefix:v}})}i.deleteShader(S),i.deleteShader(T),E=new $s(i,m),y=Mp(i,m)}let E;this.getUniforms=function(){return E===void 0&&P(this),E};let y;this.getAttributes=function(){return y===void 0&&P(this),y};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=i.getProgramParameter(m,fp)),L},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=up++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=T,this}let Np=0;class Dp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Ip(t),e.set(t,n)),n}}class Ip{constructor(t){this.id=Np++,this.code=t,this.usedTimes=0}}function Up(s,t,e,n,i,r,a){const o=new ph,c=new Dp,h=[],l=i.isWebGL2,u=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(E){return E===0?"uv":`uv${E}`}function m(E,y,L,U,O){const A=U.fog,N=O.geometry,B=E.isMeshStandardMaterial?U.environment:null,q=(E.isMeshStandardMaterial?e:t).get(E.envMap||B),H=q&&q.mapping===cr?q.image.height:null,k=x[E.type];E.precision!==null&&(d=i.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));const W=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,j=W!==void 0?W.length:0;let et=0;N.morphAttributes.position!==void 0&&(et=1),N.morphAttributes.normal!==void 0&&(et=2),N.morphAttributes.color!==void 0&&(et=3);let G,Z,at,dt;if(k){const Le=rn[k];G=Le.vertexShader,Z=Le.fragmentShader}else G=E.vertexShader,Z=E.fragmentShader,c.update(E),at=c.getVertexShaderID(E),dt=c.getFragmentShaderID(E);const ot=s.getRenderTarget(),Et=O.isInstancedMesh===!0,At=O.isBatchedMesh===!0,xt=!!E.map,Dt=!!E.matcap,z=!!q,ht=!!E.aoMap,tt=!!E.lightMap,ct=!!E.bumpMap,Q=!!E.normalMap,wt=!!E.displacementMap,_t=!!E.emissiveMap,R=!!E.metalnessMap,w=!!E.roughnessMap,X=E.anisotropy>0,rt=E.clearcoat>0,it=E.iridescence>0,nt=E.sheen>0,bt=E.transmission>0,pt=X&&!!E.anisotropyMap,Mt=rt&&!!E.clearcoatMap,Lt=rt&&!!E.clearcoatNormalMap,Gt=rt&&!!E.clearcoatRoughnessMap,st=it&&!!E.iridescenceMap,Zt=it&&!!E.iridescenceThicknessMap,$t=nt&&!!E.sheenColorMap,Ft=nt&&!!E.sheenRoughnessMap,Rt=!!E.specularMap,yt=!!E.specularColorMap,Xt=!!E.specularIntensityMap,ee=bt&&!!E.transmissionMap,le=bt&&!!E.thicknessMap,jt=!!E.gradientMap,ft=!!E.alphaMap,F=E.alphaTest>0,mt=!!E.alphaHash,gt=!!E.extensions,zt=!!N.attributes.uv1,Pt=!!N.attributes.uv2,se=!!N.attributes.uv3;let re=Un;return E.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(re=s.toneMapping),{isWebGL2:l,shaderID:k,shaderType:E.type,shaderName:E.name,vertexShader:G,fragmentShader:Z,defines:E.defines,customVertexShaderID:at,customFragmentShaderID:dt,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:At,instancing:Et,instancingColor:Et&&O.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:ot===null?s.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Mn,map:xt,matcap:Dt,envMap:z,envMapMode:z&&q.mapping,envMapCubeUVHeight:H,aoMap:ht,lightMap:tt,bumpMap:ct,normalMap:Q,displacementMap:f&&wt,emissiveMap:_t,normalMapObjectSpace:Q&&E.normalMapType===Vl,normalMapTangentSpace:Q&&E.normalMapType===hr,metalnessMap:R,roughnessMap:w,anisotropy:X,anisotropyMap:pt,clearcoat:rt,clearcoatMap:Mt,clearcoatNormalMap:Lt,clearcoatRoughnessMap:Gt,iridescence:it,iridescenceMap:st,iridescenceThicknessMap:Zt,sheen:nt,sheenColorMap:$t,sheenRoughnessMap:Ft,specularMap:Rt,specularColorMap:yt,specularIntensityMap:Xt,transmission:bt,transmissionMap:ee,thicknessMap:le,gradientMap:jt,opaque:E.transparent===!1&&E.blending===Li,alphaMap:ft,alphaTest:F,alphaHash:mt,combine:E.combine,mapUv:xt&&g(E.map.channel),aoMapUv:ht&&g(E.aoMap.channel),lightMapUv:tt&&g(E.lightMap.channel),bumpMapUv:ct&&g(E.bumpMap.channel),normalMapUv:Q&&g(E.normalMap.channel),displacementMapUv:wt&&g(E.displacementMap.channel),emissiveMapUv:_t&&g(E.emissiveMap.channel),metalnessMapUv:R&&g(E.metalnessMap.channel),roughnessMapUv:w&&g(E.roughnessMap.channel),anisotropyMapUv:pt&&g(E.anisotropyMap.channel),clearcoatMapUv:Mt&&g(E.clearcoatMap.channel),clearcoatNormalMapUv:Lt&&g(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Gt&&g(E.clearcoatRoughnessMap.channel),iridescenceMapUv:st&&g(E.iridescenceMap.channel),iridescenceThicknessMapUv:Zt&&g(E.iridescenceThicknessMap.channel),sheenColorMapUv:$t&&g(E.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&g(E.sheenRoughnessMap.channel),specularMapUv:Rt&&g(E.specularMap.channel),specularColorMapUv:yt&&g(E.specularColorMap.channel),specularIntensityMapUv:Xt&&g(E.specularIntensityMap.channel),transmissionMapUv:ee&&g(E.transmissionMap.channel),thicknessMapUv:le&&g(E.thicknessMap.channel),alphaMapUv:ft&&g(E.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Q||X),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,vertexUv1s:zt,vertexUv2s:Pt,vertexUv3s:se,pointsUvs:O.isPoints===!0&&!!N.attributes.uv&&(xt||ft),fog:!!A,useFog:E.fog===!0,fogExp2:A&&A.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:O.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:et,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:re,useLegacyLights:s._useLegacyLights,decodeVideoTexture:xt&&E.map.isVideoTexture===!0&&ne.getTransfer(E.map.colorSpace)===oe,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===an,flipSided:E.side===Ie,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionDerivatives:gt&&E.extensions.derivatives===!0,extensionFragDepth:gt&&E.extensions.fragDepth===!0,extensionDrawBuffers:gt&&E.extensions.drawBuffers===!0,extensionShaderTextureLOD:gt&&E.extensions.shaderTextureLOD===!0,extensionClipCullDistance:gt&&E.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:l||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:l||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:l||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()}}function p(E){const y=[];if(E.shaderID?y.push(E.shaderID):(y.push(E.customVertexShaderID),y.push(E.customFragmentShaderID)),E.defines!==void 0)for(const L in E.defines)y.push(L),y.push(E.defines[L]);return E.isRawShaderMaterial===!1&&(v(y,E),_(y,E),y.push(s.outputColorSpace)),y.push(E.customProgramCacheKey),y.join()}function v(E,y){E.push(y.precision),E.push(y.outputColorSpace),E.push(y.envMapMode),E.push(y.envMapCubeUVHeight),E.push(y.mapUv),E.push(y.alphaMapUv),E.push(y.lightMapUv),E.push(y.aoMapUv),E.push(y.bumpMapUv),E.push(y.normalMapUv),E.push(y.displacementMapUv),E.push(y.emissiveMapUv),E.push(y.metalnessMapUv),E.push(y.roughnessMapUv),E.push(y.anisotropyMapUv),E.push(y.clearcoatMapUv),E.push(y.clearcoatNormalMapUv),E.push(y.clearcoatRoughnessMapUv),E.push(y.iridescenceMapUv),E.push(y.iridescenceThicknessMapUv),E.push(y.sheenColorMapUv),E.push(y.sheenRoughnessMapUv),E.push(y.specularMapUv),E.push(y.specularColorMapUv),E.push(y.specularIntensityMapUv),E.push(y.transmissionMapUv),E.push(y.thicknessMapUv),E.push(y.combine),E.push(y.fogExp2),E.push(y.sizeAttenuation),E.push(y.morphTargetsCount),E.push(y.morphAttributeCount),E.push(y.numDirLights),E.push(y.numPointLights),E.push(y.numSpotLights),E.push(y.numSpotLightMaps),E.push(y.numHemiLights),E.push(y.numRectAreaLights),E.push(y.numDirLightShadows),E.push(y.numPointLightShadows),E.push(y.numSpotLightShadows),E.push(y.numSpotLightShadowsWithMaps),E.push(y.numLightProbes),E.push(y.shadowMapType),E.push(y.toneMapping),E.push(y.numClippingPlanes),E.push(y.numClipIntersection),E.push(y.depthPacking)}function _(E,y){o.disableAll(),y.isWebGL2&&o.enable(0),y.supportsVertexTextures&&o.enable(1),y.instancing&&o.enable(2),y.instancingColor&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),E.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.skinning&&o.enable(4),y.morphTargets&&o.enable(5),y.morphNormals&&o.enable(6),y.morphColors&&o.enable(7),y.premultipliedAlpha&&o.enable(8),y.shadowMapEnabled&&o.enable(9),y.useLegacyLights&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),E.push(o.mask)}function M(E){const y=x[E.type];let L;if(y){const U=rn[y];L=xf.clone(U.uniforms)}else L=E.uniforms;return L}function b(E,y){let L;for(let U=0,O=h.length;U<O;U++){const A=h[U];if(A.cacheKey===y){L=A,++L.usedTimes;break}}return L===void 0&&(L=new Pp(s,y,E,r),h.push(L)),L}function S(E){if(--E.usedTimes===0){const y=h.indexOf(E);h[y]=h[h.length-1],h.pop(),E.destroy()}}function T(E){c.remove(E)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:b,releaseProgram:S,releaseShaderCache:T,programs:h,dispose:P}}function zp(){let s=new WeakMap;function t(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function e(r){s.delete(r)}function n(r,a,o){s.get(r)[a]=o}function i(){s=new WeakMap}return{get:t,remove:e,update:n,dispose:i}}function Op(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function mc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function gc(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u,f,d,x,g,m){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},s[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=x,p.renderOrder=u.renderOrder,p.z=g,p.group=m),t++,p}function o(u,f,d,x,g,m){const p=a(u,f,d,x,g,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):e.push(p)}function c(u,f,d,x,g,m){const p=a(u,f,d,x,g,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):e.unshift(p)}function h(u,f){e.length>1&&e.sort(u||Op),n.length>1&&n.sort(f||mc),i.length>1&&i.sort(f||mc)}function l(){for(let u=t,f=s.length;u<f;u++){const d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:l,sort:h}}function Fp(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new gc,s.set(n,[a])):i>=r.length?(a=new gc,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function kp(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Nt};break;case"SpotLight":e={position:new I,direction:new I,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new I,halfWidth:new I,halfHeight:new I};break}return s[t.id]=e,e}}}function Bp(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Hp=0;function Gp(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Vp(s,t){const e=new kp,n=Bp(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new I);const r=new I,a=new te,o=new te;function c(l,u){let f=0,d=0,x=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let g=0,m=0,p=0,v=0,_=0,M=0,b=0,S=0,T=0,P=0,E=0;l.sort(Gp);const y=u===!0?Math.PI:1;for(let U=0,O=l.length;U<O;U++){const A=l[U],N=A.color,B=A.intensity,q=A.distance,H=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)f+=N.r*B*y,d+=N.g*B*y,x+=N.b*B*y;else if(A.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(A.sh.coefficients[k],B);E++}else if(A.isDirectionalLight){const k=e.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity*y),A.castShadow){const W=A.shadow,j=n.get(A);j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,i.directionalShadow[g]=j,i.directionalShadowMap[g]=H,i.directionalShadowMatrix[g]=A.shadow.matrix,M++}i.directional[g]=k,g++}else if(A.isSpotLight){const k=e.get(A);k.position.setFromMatrixPosition(A.matrixWorld),k.color.copy(N).multiplyScalar(B*y),k.distance=q,k.coneCos=Math.cos(A.angle),k.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),k.decay=A.decay,i.spot[p]=k;const W=A.shadow;if(A.map&&(i.spotLightMap[T]=A.map,T++,W.updateMatrices(A),A.castShadow&&P++),i.spotLightMatrix[p]=W.matrix,A.castShadow){const j=n.get(A);j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,i.spotShadow[p]=j,i.spotShadowMap[p]=H,S++}p++}else if(A.isRectAreaLight){const k=e.get(A);k.color.copy(N).multiplyScalar(B),k.halfWidth.set(A.width*.5,0,0),k.halfHeight.set(0,A.height*.5,0),i.rectArea[v]=k,v++}else if(A.isPointLight){const k=e.get(A);if(k.color.copy(A.color).multiplyScalar(A.intensity*y),k.distance=A.distance,k.decay=A.decay,A.castShadow){const W=A.shadow,j=n.get(A);j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,j.shadowCameraNear=W.camera.near,j.shadowCameraFar=W.camera.far,i.pointShadow[m]=j,i.pointShadowMap[m]=H,i.pointShadowMatrix[m]=A.shadow.matrix,b++}i.point[m]=k,m++}else if(A.isHemisphereLight){const k=e.get(A);k.skyColor.copy(A.color).multiplyScalar(B*y),k.groundColor.copy(A.groundColor).multiplyScalar(B*y),i.hemi[_]=k,_++}}v>0&&(t.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ut.LTC_FLOAT_1,i.rectAreaLTC2=ut.LTC_FLOAT_2):(i.rectAreaLTC1=ut.LTC_HALF_1,i.rectAreaLTC2=ut.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ut.LTC_FLOAT_1,i.rectAreaLTC2=ut.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=ut.LTC_HALF_1,i.rectAreaLTC2=ut.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=x;const L=i.hash;(L.directionalLength!==g||L.pointLength!==m||L.spotLength!==p||L.rectAreaLength!==v||L.hemiLength!==_||L.numDirectionalShadows!==M||L.numPointShadows!==b||L.numSpotShadows!==S||L.numSpotMaps!==T||L.numLightProbes!==E)&&(i.directional.length=g,i.spot.length=p,i.rectArea.length=v,i.point.length=m,i.hemi.length=_,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=S+T-P,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=E,L.directionalLength=g,L.pointLength=m,L.spotLength=p,L.rectAreaLength=v,L.hemiLength=_,L.numDirectionalShadows=M,L.numPointShadows=b,L.numSpotShadows=S,L.numSpotMaps=T,L.numLightProbes=E,i.version=Hp++)}function h(l,u){let f=0,d=0,x=0,g=0,m=0;const p=u.matrixWorldInverse;for(let v=0,_=l.length;v<_;v++){const M=l[v];if(M.isDirectionalLight){const b=i.directional[f];b.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(p),f++}else if(M.isSpotLight){const b=i.spot[x];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(p),x++}else if(M.isRectAreaLight){const b=i.rectArea[g];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(p),o.identity(),a.copy(M.matrixWorld),a.premultiply(p),o.extractRotation(a),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){const b=i.point[d];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(p),d++}else if(M.isHemisphereLight){const b=i.hemi[m];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(p),m++}}}return{setup:c,setupView:h,state:i}}function xc(s,t){const e=new Vp(s,t),n=[],i=[];function r(){n.length=0,i.length=0}function a(u){n.push(u)}function o(u){i.push(u)}function c(u){e.setup(n,u)}function h(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:e},setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o}}function Wp(s,t){let e=new WeakMap;function n(r,a=0){const o=e.get(r);let c;return o===void 0?(c=new xc(s,t),e.set(r,[c])):a>=o.length?(c=new xc(s,t),o.push(c)):c=o[a],c}function i(){e=new WeakMap}return{get:n,dispose:i}}class Ch extends Sn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Xp extends Sn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const qp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yp=`uniform sampler2D shadow_pass;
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
}`;function jp(s,t,e){let n=new Da;const i=new lt,r=new lt,a=new Te,o=new Ch({depthPacking:hh}),c=new Xp,h={},l=e.maxTextureSize,u={[vn]:Ie,[Ie]:vn,[an]:an},f=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:qp,fragmentShader:Yp}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const x=new de;x.setAttribute("position",new _e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new ve(x,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ra;let p=this.type;this.render=function(S,T,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;const E=s.getRenderTarget(),y=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),U=s.state;U.setBlending(In),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const O=p!==mn&&this.type===mn,A=p===mn&&this.type!==mn;for(let N=0,B=S.length;N<B;N++){const q=S[N],H=q.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);const k=H.getFrameExtents();if(i.multiply(k),r.copy(H.mapSize),(i.x>l||i.y>l)&&(i.x>l&&(r.x=Math.floor(l/k.x),i.x=r.x*k.x,H.mapSize.x=r.x),i.y>l&&(r.y=Math.floor(l/k.y),i.y=r.y*k.y,H.mapSize.y=r.y)),H.map===null||O===!0||A===!0){const j=this.type!==mn?{minFilter:De,magFilter:De}:{};H.map!==null&&H.map.dispose(),H.map=new ii(i.x,i.y,j),H.map.texture.name=q.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();const W=H.getViewportCount();for(let j=0;j<W;j++){const et=H.getViewport(j);a.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),U.viewport(a),H.updateMatrices(q,j),n=H.getFrustum(),M(T,P,H.camera,q,this.type)}H.isPointLightShadow!==!0&&this.type===mn&&v(H,P),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(E,y,L)};function v(S,T){const P=t.update(g);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new ii(i.x,i.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(T,null,P,f,g,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(T,null,P,d,g,null)}function _(S,T,P,E){let y=null;const L=P.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)y=L;else if(y=P.isPointLight===!0?c:o,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const U=y.uuid,O=T.uuid;let A=h[U];A===void 0&&(A={},h[U]=A);let N=A[O];N===void 0&&(N=y.clone(),A[O]=N,T.addEventListener("dispose",b)),y=N}if(y.visible=T.visible,y.wireframe=T.wireframe,E===mn?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:u[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,P.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const U=s.properties.get(y);U.light=P}return y}function M(S,T,P,E,y){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&y===mn)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,S.matrixWorld);const O=t.update(S),A=S.material;if(Array.isArray(A)){const N=O.groups;for(let B=0,q=N.length;B<q;B++){const H=N[B],k=A[H.materialIndex];if(k&&k.visible){const W=_(S,k,E,y);S.onBeforeShadow(s,S,T,P,O,W,H),s.renderBufferDirect(P,null,O,W,S,H),S.onAfterShadow(s,S,T,P,O,W,H)}}}else if(A.visible){const N=_(S,A,E,y);S.onBeforeShadow(s,S,T,P,O,N,null),s.renderBufferDirect(P,null,O,N,S,null),S.onAfterShadow(s,S,T,P,O,N,null)}}const U=S.children;for(let O=0,A=U.length;O<A;O++)M(U[O],T,P,E,y)}function b(S){S.target.removeEventListener("dispose",b);for(const P in h){const E=h[P],y=S.target.uuid;y in E&&(E[y].dispose(),delete E[y])}}}function Kp(s,t,e){const n=e.isWebGL2;function i(){let F=!1;const mt=new Te;let gt=null;const zt=new Te(0,0,0,0);return{setMask:function(Pt){gt!==Pt&&!F&&(s.colorMask(Pt,Pt,Pt,Pt),gt=Pt)},setLocked:function(Pt){F=Pt},setClear:function(Pt,se,re,be,Le){Le===!0&&(Pt*=be,se*=be,re*=be),mt.set(Pt,se,re,be),zt.equals(mt)===!1&&(s.clearColor(Pt,se,re,be),zt.copy(mt))},reset:function(){F=!1,gt=null,zt.set(-1,0,0,0)}}}function r(){let F=!1,mt=null,gt=null,zt=null;return{setTest:function(Pt){Pt?At(s.DEPTH_TEST):xt(s.DEPTH_TEST)},setMask:function(Pt){mt!==Pt&&!F&&(s.depthMask(Pt),mt=Pt)},setFunc:function(Pt){if(gt!==Pt){switch(Pt){case vl:s.depthFunc(s.NEVER);break;case Ml:s.depthFunc(s.ALWAYS);break;case yl:s.depthFunc(s.LESS);break;case er:s.depthFunc(s.LEQUAL);break;case bl:s.depthFunc(s.EQUAL);break;case Sl:s.depthFunc(s.GEQUAL);break;case El:s.depthFunc(s.GREATER);break;case Tl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}gt=Pt}},setLocked:function(Pt){F=Pt},setClear:function(Pt){zt!==Pt&&(s.clearDepth(Pt),zt=Pt)},reset:function(){F=!1,mt=null,gt=null,zt=null}}}function a(){let F=!1,mt=null,gt=null,zt=null,Pt=null,se=null,re=null,be=null,Le=null;return{setTest:function(ae){F||(ae?At(s.STENCIL_TEST):xt(s.STENCIL_TEST))},setMask:function(ae){mt!==ae&&!F&&(s.stencilMask(ae),mt=ae)},setFunc:function(ae,Pe,nn){(gt!==ae||zt!==Pe||Pt!==nn)&&(s.stencilFunc(ae,Pe,nn),gt=ae,zt=Pe,Pt=nn)},setOp:function(ae,Pe,nn){(se!==ae||re!==Pe||be!==nn)&&(s.stencilOp(ae,Pe,nn),se=ae,re=Pe,be=nn)},setLocked:function(ae){F=ae},setClear:function(ae){Le!==ae&&(s.clearStencil(ae),Le=ae)},reset:function(){F=!1,mt=null,gt=null,zt=null,Pt=null,se=null,re=null,be=null,Le=null}}}const o=new i,c=new r,h=new a,l=new WeakMap,u=new WeakMap;let f={},d={},x=new WeakMap,g=[],m=null,p=!1,v=null,_=null,M=null,b=null,S=null,T=null,P=null,E=new Nt(0,0,0),y=0,L=!1,U=null,O=null,A=null,N=null,B=null;const q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,k=0;const W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(W)[1]),H=k>=1):W.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),H=k>=2);let j=null,et={};const G=s.getParameter(s.SCISSOR_BOX),Z=s.getParameter(s.VIEWPORT),at=new Te().fromArray(G),dt=new Te().fromArray(Z);function ot(F,mt,gt,zt){const Pt=new Uint8Array(4),se=s.createTexture();s.bindTexture(F,se),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let re=0;re<gt;re++)n&&(F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY)?s.texImage3D(mt,0,s.RGBA,1,1,zt,0,s.RGBA,s.UNSIGNED_BYTE,Pt):s.texImage2D(mt+re,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Pt);return se}const Et={};Et[s.TEXTURE_2D]=ot(s.TEXTURE_2D,s.TEXTURE_2D,1),Et[s.TEXTURE_CUBE_MAP]=ot(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Et[s.TEXTURE_2D_ARRAY]=ot(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Et[s.TEXTURE_3D]=ot(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),c.setClear(1),h.setClear(0),At(s.DEPTH_TEST),c.setFunc(er),_t(!1),R(Ja),At(s.CULL_FACE),Q(In);function At(F){f[F]!==!0&&(s.enable(F),f[F]=!0)}function xt(F){f[F]!==!1&&(s.disable(F),f[F]=!1)}function Dt(F,mt){return d[F]!==mt?(s.bindFramebuffer(F,mt),d[F]=mt,n&&(F===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=mt),F===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=mt)),!0):!1}function z(F,mt){let gt=g,zt=!1;if(F)if(gt=x.get(mt),gt===void 0&&(gt=[],x.set(mt,gt)),F.isWebGLMultipleRenderTargets){const Pt=F.texture;if(gt.length!==Pt.length||gt[0]!==s.COLOR_ATTACHMENT0){for(let se=0,re=Pt.length;se<re;se++)gt[se]=s.COLOR_ATTACHMENT0+se;gt.length=Pt.length,zt=!0}}else gt[0]!==s.COLOR_ATTACHMENT0&&(gt[0]=s.COLOR_ATTACHMENT0,zt=!0);else gt[0]!==s.BACK&&(gt[0]=s.BACK,zt=!0);zt&&(e.isWebGL2?s.drawBuffers(gt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(gt))}function ht(F){return m!==F?(s.useProgram(F),m=F,!0):!1}const tt={[Kn]:s.FUNC_ADD,[sl]:s.FUNC_SUBTRACT,[rl]:s.FUNC_REVERSE_SUBTRACT};if(n)tt[to]=s.MIN,tt[eo]=s.MAX;else{const F=t.get("EXT_blend_minmax");F!==null&&(tt[to]=F.MIN_EXT,tt[eo]=F.MAX_EXT)}const ct={[al]:s.ZERO,[ol]:s.ONE,[cl]:s.SRC_COLOR,[ua]:s.SRC_ALPHA,[pl]:s.SRC_ALPHA_SATURATE,[ul]:s.DST_COLOR,[ll]:s.DST_ALPHA,[hl]:s.ONE_MINUS_SRC_COLOR,[da]:s.ONE_MINUS_SRC_ALPHA,[dl]:s.ONE_MINUS_DST_COLOR,[fl]:s.ONE_MINUS_DST_ALPHA,[ml]:s.CONSTANT_COLOR,[gl]:s.ONE_MINUS_CONSTANT_COLOR,[xl]:s.CONSTANT_ALPHA,[_l]:s.ONE_MINUS_CONSTANT_ALPHA};function Q(F,mt,gt,zt,Pt,se,re,be,Le,ae){if(F===In){p===!0&&(xt(s.BLEND),p=!1);return}if(p===!1&&(At(s.BLEND),p=!0),F!==il){if(F!==v||ae!==L){if((_!==Kn||S!==Kn)&&(s.blendEquation(s.FUNC_ADD),_=Kn,S=Kn),ae)switch(F){case Li:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case tr:s.blendFunc(s.ONE,s.ONE);break;case Za:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Qa:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Li:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case tr:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Za:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Qa:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}M=null,b=null,T=null,P=null,E.set(0,0,0),y=0,v=F,L=ae}return}Pt=Pt||mt,se=se||gt,re=re||zt,(mt!==_||Pt!==S)&&(s.blendEquationSeparate(tt[mt],tt[Pt]),_=mt,S=Pt),(gt!==M||zt!==b||se!==T||re!==P)&&(s.blendFuncSeparate(ct[gt],ct[zt],ct[se],ct[re]),M=gt,b=zt,T=se,P=re),(be.equals(E)===!1||Le!==y)&&(s.blendColor(be.r,be.g,be.b,Le),E.copy(be),y=Le),v=F,L=!1}function wt(F,mt){F.side===an?xt(s.CULL_FACE):At(s.CULL_FACE);let gt=F.side===Ie;mt&&(gt=!gt),_t(gt),F.blending===Li&&F.transparent===!1?Q(In):Q(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),c.setFunc(F.depthFunc),c.setTest(F.depthTest),c.setMask(F.depthWrite),o.setMask(F.colorWrite);const zt=F.stencilWrite;h.setTest(zt),zt&&(h.setMask(F.stencilWriteMask),h.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),h.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),X(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?At(s.SAMPLE_ALPHA_TO_COVERAGE):xt(s.SAMPLE_ALPHA_TO_COVERAGE)}function _t(F){U!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),U=F)}function R(F){F!==tl?(At(s.CULL_FACE),F!==O&&(F===Ja?s.cullFace(s.BACK):F===el?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):xt(s.CULL_FACE),O=F}function w(F){F!==A&&(H&&s.lineWidth(F),A=F)}function X(F,mt,gt){F?(At(s.POLYGON_OFFSET_FILL),(N!==mt||B!==gt)&&(s.polygonOffset(mt,gt),N=mt,B=gt)):xt(s.POLYGON_OFFSET_FILL)}function rt(F){F?At(s.SCISSOR_TEST):xt(s.SCISSOR_TEST)}function it(F){F===void 0&&(F=s.TEXTURE0+q-1),j!==F&&(s.activeTexture(F),j=F)}function nt(F,mt,gt){gt===void 0&&(j===null?gt=s.TEXTURE0+q-1:gt=j);let zt=et[gt];zt===void 0&&(zt={type:void 0,texture:void 0},et[gt]=zt),(zt.type!==F||zt.texture!==mt)&&(j!==gt&&(s.activeTexture(gt),j=gt),s.bindTexture(F,mt||Et[F]),zt.type=F,zt.texture=mt)}function bt(){const F=et[j];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function pt(){try{s.compressedTexImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Mt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Lt(){try{s.texSubImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Gt(){try{s.texSubImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function st(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Zt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function $t(){try{s.texStorage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ft(){try{s.texStorage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Rt(){try{s.texImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function yt(){try{s.texImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Xt(F){at.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),at.copy(F))}function ee(F){dt.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),dt.copy(F))}function le(F,mt){let gt=u.get(mt);gt===void 0&&(gt=new WeakMap,u.set(mt,gt));let zt=gt.get(F);zt===void 0&&(zt=s.getUniformBlockIndex(mt,F.name),gt.set(F,zt))}function jt(F,mt){const zt=u.get(mt).get(F);l.get(mt)!==zt&&(s.uniformBlockBinding(mt,zt,F.__bindingPointIndex),l.set(mt,zt))}function ft(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),f={},j=null,et={},d={},x=new WeakMap,g=[],m=null,p=!1,v=null,_=null,M=null,b=null,S=null,T=null,P=null,E=new Nt(0,0,0),y=0,L=!1,U=null,O=null,A=null,N=null,B=null,at.set(0,0,s.canvas.width,s.canvas.height),dt.set(0,0,s.canvas.width,s.canvas.height),o.reset(),c.reset(),h.reset()}return{buffers:{color:o,depth:c,stencil:h},enable:At,disable:xt,bindFramebuffer:Dt,drawBuffers:z,useProgram:ht,setBlending:Q,setMaterial:wt,setFlipSided:_t,setCullFace:R,setLineWidth:w,setPolygonOffset:X,setScissorTest:rt,activeTexture:it,bindTexture:nt,unbindTexture:bt,compressedTexImage2D:pt,compressedTexImage3D:Mt,texImage2D:Rt,texImage3D:yt,updateUBOMapping:le,uniformBlockBinding:jt,texStorage2D:$t,texStorage3D:Ft,texSubImage2D:Lt,texSubImage3D:Gt,compressedTexSubImage2D:st,compressedTexSubImage3D:Zt,scissor:Xt,viewport:ee,reset:ft}}function $p(s,t,e,n,i,r,a){const o=i.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(R,w){return d?new OffscreenCanvas(R,w):ar("canvas")}function g(R,w,X,rt){let it=1;if((R.width>rt||R.height>rt)&&(it=rt/Math.max(R.width,R.height)),it<1||w===!0)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap){const nt=w?va:Math.floor,bt=nt(it*R.width),pt=nt(it*R.height);u===void 0&&(u=x(bt,pt));const Mt=X?x(bt,pt):u;return Mt.width=bt,Mt.height=pt,Mt.getContext("2d").drawImage(R,0,0,bt,pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+R.width+"x"+R.height+") to ("+bt+"x"+pt+")."),Mt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+R.width+"x"+R.height+")."),R;return R}function m(R){return Do(R.width)&&Do(R.height)}function p(R){return o?!1:R.wrapS!==tn||R.wrapT!==tn||R.minFilter!==De&&R.minFilter!==He}function v(R,w){return R.generateMipmaps&&w&&R.minFilter!==De&&R.minFilter!==He}function _(R){s.generateMipmap(R)}function M(R,w,X,rt,it=!1){if(o===!1)return w;if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let nt=w;if(w===s.RED&&(X===s.FLOAT&&(nt=s.R32F),X===s.HALF_FLOAT&&(nt=s.R16F),X===s.UNSIGNED_BYTE&&(nt=s.R8)),w===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(nt=s.R8UI),X===s.UNSIGNED_SHORT&&(nt=s.R16UI),X===s.UNSIGNED_INT&&(nt=s.R32UI),X===s.BYTE&&(nt=s.R8I),X===s.SHORT&&(nt=s.R16I),X===s.INT&&(nt=s.R32I)),w===s.RG&&(X===s.FLOAT&&(nt=s.RG32F),X===s.HALF_FLOAT&&(nt=s.RG16F),X===s.UNSIGNED_BYTE&&(nt=s.RG8)),w===s.RGBA){const bt=it?nr:ne.getTransfer(rt);X===s.FLOAT&&(nt=s.RGBA32F),X===s.HALF_FLOAT&&(nt=s.RGBA16F),X===s.UNSIGNED_BYTE&&(nt=bt===oe?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT_4_4_4_4&&(nt=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(nt=s.RGB5_A1)}return(nt===s.R16F||nt===s.R32F||nt===s.RG16F||nt===s.RG32F||nt===s.RGBA16F||nt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function b(R,w,X){return v(R,X)===!0||R.isFramebufferTexture&&R.minFilter!==De&&R.minFilter!==He?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function S(R){return R===De||R===no||R===vr?s.NEAREST:s.LINEAR}function T(R){const w=R.target;w.removeEventListener("dispose",T),E(w),w.isVideoTexture&&l.delete(w)}function P(R){const w=R.target;w.removeEventListener("dispose",P),L(w)}function E(R){const w=n.get(R);if(w.__webglInit===void 0)return;const X=R.source,rt=f.get(X);if(rt){const it=rt[w.__cacheKey];it.usedTimes--,it.usedTimes===0&&y(R),Object.keys(rt).length===0&&f.delete(X)}n.remove(R)}function y(R){const w=n.get(R);s.deleteTexture(w.__webglTexture);const X=R.source,rt=f.get(X);delete rt[w.__cacheKey],a.memory.textures--}function L(R){const w=R.texture,X=n.get(R),rt=n.get(w);if(rt.__webglTexture!==void 0&&(s.deleteTexture(rt.__webglTexture),a.memory.textures--),R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(X.__webglFramebuffer[it]))for(let nt=0;nt<X.__webglFramebuffer[it].length;nt++)s.deleteFramebuffer(X.__webglFramebuffer[it][nt]);else s.deleteFramebuffer(X.__webglFramebuffer[it]);X.__webglDepthbuffer&&s.deleteRenderbuffer(X.__webglDepthbuffer[it])}else{if(Array.isArray(X.__webglFramebuffer))for(let it=0;it<X.__webglFramebuffer.length;it++)s.deleteFramebuffer(X.__webglFramebuffer[it]);else s.deleteFramebuffer(X.__webglFramebuffer);if(X.__webglDepthbuffer&&s.deleteRenderbuffer(X.__webglDepthbuffer),X.__webglMultisampledFramebuffer&&s.deleteFramebuffer(X.__webglMultisampledFramebuffer),X.__webglColorRenderbuffer)for(let it=0;it<X.__webglColorRenderbuffer.length;it++)X.__webglColorRenderbuffer[it]&&s.deleteRenderbuffer(X.__webglColorRenderbuffer[it]);X.__webglDepthRenderbuffer&&s.deleteRenderbuffer(X.__webglDepthRenderbuffer)}if(R.isWebGLMultipleRenderTargets)for(let it=0,nt=w.length;it<nt;it++){const bt=n.get(w[it]);bt.__webglTexture&&(s.deleteTexture(bt.__webglTexture),a.memory.textures--),n.remove(w[it])}n.remove(w),n.remove(R)}let U=0;function O(){U=0}function A(){const R=U;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),U+=1,R}function N(R){const w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function B(R,w){const X=n.get(R);if(R.isVideoTexture&&wt(R),R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){const rt=R.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{at(X,R,w);return}}e.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+w)}function q(R,w){const X=n.get(R);if(R.version>0&&X.__version!==R.version){at(X,R,w);return}e.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+w)}function H(R,w){const X=n.get(R);if(R.version>0&&X.__version!==R.version){at(X,R,w);return}e.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+w)}function k(R,w){const X=n.get(R);if(R.version>0&&X.__version!==R.version){dt(X,R,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+w)}const W={[cs]:s.REPEAT,[tn]:s.CLAMP_TO_EDGE,[ga]:s.MIRRORED_REPEAT},j={[De]:s.NEAREST,[no]:s.NEAREST_MIPMAP_NEAREST,[vr]:s.NEAREST_MIPMAP_LINEAR,[He]:s.LINEAR,[Dl]:s.LINEAR_MIPMAP_NEAREST,[Oi]:s.LINEAR_MIPMAP_LINEAR},et={[Wl]:s.NEVER,[$l]:s.ALWAYS,[Xl]:s.LESS,[lh]:s.LEQUAL,[ql]:s.EQUAL,[Kl]:s.GEQUAL,[Yl]:s.GREATER,[jl]:s.NOTEQUAL};function G(R,w,X){if(X?(s.texParameteri(R,s.TEXTURE_WRAP_S,W[w.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,W[w.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,W[w.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,j[w.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,j[w.minFilter])):(s.texParameteri(R,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(R,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(w.wrapS!==tn||w.wrapT!==tn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(R,s.TEXTURE_MAG_FILTER,S(w.magFilter)),s.texParameteri(R,s.TEXTURE_MIN_FILTER,S(w.minFilter)),w.minFilter!==De&&w.minFilter!==He&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),w.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,et[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){const rt=t.get("EXT_texture_filter_anisotropic");if(w.magFilter===De||w.minFilter!==vr&&w.minFilter!==Oi||w.type===Dn&&t.has("OES_texture_float_linear")===!1||o===!1&&w.type===hs&&t.has("OES_texture_half_float_linear")===!1)return;(w.anisotropy>1||n.get(w).__currentAnisotropy)&&(s.texParameterf(R,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy)}}function Z(R,w){let X=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",T));const rt=w.source;let it=f.get(rt);it===void 0&&(it={},f.set(rt,it));const nt=N(w);if(nt!==R.__cacheKey){it[nt]===void 0&&(it[nt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,X=!0),it[nt].usedTimes++;const bt=it[R.__cacheKey];bt!==void 0&&(it[R.__cacheKey].usedTimes--,bt.usedTimes===0&&y(w)),R.__cacheKey=nt,R.__webglTexture=it[nt].texture}return X}function at(R,w,X){let rt=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(rt=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(rt=s.TEXTURE_3D);const it=Z(R,w),nt=w.source;e.bindTexture(rt,R.__webglTexture,s.TEXTURE0+X);const bt=n.get(nt);if(nt.version!==bt.__version||it===!0){e.activeTexture(s.TEXTURE0+X);const pt=ne.getPrimaries(ne.workingColorSpace),Mt=w.colorSpace===Ge?null:ne.getPrimaries(w.colorSpace),Lt=w.colorSpace===Ge||pt===Mt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);const Gt=p(w)&&m(w.image)===!1;let st=g(w.image,Gt,!1,i.maxTextureSize);st=_t(w,st);const Zt=m(st)||o,$t=r.convert(w.format,w.colorSpace);let Ft=r.convert(w.type),Rt=M(w.internalFormat,$t,Ft,w.colorSpace,w.isVideoTexture);G(rt,w,Zt);let yt;const Xt=w.mipmaps,ee=o&&w.isVideoTexture!==!0&&Rt!==oh,le=bt.__version===void 0||it===!0,jt=b(w,st,Zt);if(w.isDepthTexture)Rt=s.DEPTH_COMPONENT,o?w.type===Dn?Rt=s.DEPTH_COMPONENT32F:w.type===Nn?Rt=s.DEPTH_COMPONENT24:w.type===ti?Rt=s.DEPTH24_STENCIL8:Rt=s.DEPTH_COMPONENT16:w.type===Dn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),w.format===ei&&Rt===s.DEPTH_COMPONENT&&w.type!==Ca&&w.type!==Nn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),w.type=Nn,Ft=r.convert(w.type)),w.format===Fi&&Rt===s.DEPTH_COMPONENT&&(Rt=s.DEPTH_STENCIL,w.type!==ti&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),w.type=ti,Ft=r.convert(w.type))),le&&(ee?e.texStorage2D(s.TEXTURE_2D,1,Rt,st.width,st.height):e.texImage2D(s.TEXTURE_2D,0,Rt,st.width,st.height,0,$t,Ft,null));else if(w.isDataTexture)if(Xt.length>0&&Zt){ee&&le&&e.texStorage2D(s.TEXTURE_2D,jt,Rt,Xt[0].width,Xt[0].height);for(let ft=0,F=Xt.length;ft<F;ft++)yt=Xt[ft],ee?e.texSubImage2D(s.TEXTURE_2D,ft,0,0,yt.width,yt.height,$t,Ft,yt.data):e.texImage2D(s.TEXTURE_2D,ft,Rt,yt.width,yt.height,0,$t,Ft,yt.data);w.generateMipmaps=!1}else ee?(le&&e.texStorage2D(s.TEXTURE_2D,jt,Rt,st.width,st.height),e.texSubImage2D(s.TEXTURE_2D,0,0,0,st.width,st.height,$t,Ft,st.data)):e.texImage2D(s.TEXTURE_2D,0,Rt,st.width,st.height,0,$t,Ft,st.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ee&&le&&e.texStorage3D(s.TEXTURE_2D_ARRAY,jt,Rt,Xt[0].width,Xt[0].height,st.depth);for(let ft=0,F=Xt.length;ft<F;ft++)yt=Xt[ft],w.format!==je?$t!==null?ee?e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ft,0,0,0,yt.width,yt.height,st.depth,$t,yt.data,0,0):e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ft,Rt,yt.width,yt.height,st.depth,0,yt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?e.texSubImage3D(s.TEXTURE_2D_ARRAY,ft,0,0,0,yt.width,yt.height,st.depth,$t,Ft,yt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ft,Rt,yt.width,yt.height,st.depth,0,$t,Ft,yt.data)}else{ee&&le&&e.texStorage2D(s.TEXTURE_2D,jt,Rt,Xt[0].width,Xt[0].height);for(let ft=0,F=Xt.length;ft<F;ft++)yt=Xt[ft],w.format!==je?$t!==null?ee?e.compressedTexSubImage2D(s.TEXTURE_2D,ft,0,0,yt.width,yt.height,$t,yt.data):e.compressedTexImage2D(s.TEXTURE_2D,ft,Rt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?e.texSubImage2D(s.TEXTURE_2D,ft,0,0,yt.width,yt.height,$t,Ft,yt.data):e.texImage2D(s.TEXTURE_2D,ft,Rt,yt.width,yt.height,0,$t,Ft,yt.data)}else if(w.isDataArrayTexture)ee?(le&&e.texStorage3D(s.TEXTURE_2D_ARRAY,jt,Rt,st.width,st.height,st.depth),e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,$t,Ft,st.data)):e.texImage3D(s.TEXTURE_2D_ARRAY,0,Rt,st.width,st.height,st.depth,0,$t,Ft,st.data);else if(w.isData3DTexture)ee?(le&&e.texStorage3D(s.TEXTURE_3D,jt,Rt,st.width,st.height,st.depth),e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,$t,Ft,st.data)):e.texImage3D(s.TEXTURE_3D,0,Rt,st.width,st.height,st.depth,0,$t,Ft,st.data);else if(w.isFramebufferTexture){if(le)if(ee)e.texStorage2D(s.TEXTURE_2D,jt,Rt,st.width,st.height);else{let ft=st.width,F=st.height;for(let mt=0;mt<jt;mt++)e.texImage2D(s.TEXTURE_2D,mt,Rt,ft,F,0,$t,Ft,null),ft>>=1,F>>=1}}else if(Xt.length>0&&Zt){ee&&le&&e.texStorage2D(s.TEXTURE_2D,jt,Rt,Xt[0].width,Xt[0].height);for(let ft=0,F=Xt.length;ft<F;ft++)yt=Xt[ft],ee?e.texSubImage2D(s.TEXTURE_2D,ft,0,0,$t,Ft,yt):e.texImage2D(s.TEXTURE_2D,ft,Rt,$t,Ft,yt);w.generateMipmaps=!1}else ee?(le&&e.texStorage2D(s.TEXTURE_2D,jt,Rt,st.width,st.height),e.texSubImage2D(s.TEXTURE_2D,0,0,0,$t,Ft,st)):e.texImage2D(s.TEXTURE_2D,0,Rt,$t,Ft,st);v(w,Zt)&&_(rt),bt.__version=nt.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function dt(R,w,X){if(w.image.length!==6)return;const rt=Z(R,w),it=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+X);const nt=n.get(it);if(it.version!==nt.__version||rt===!0){e.activeTexture(s.TEXTURE0+X);const bt=ne.getPrimaries(ne.workingColorSpace),pt=w.colorSpace===Ge?null:ne.getPrimaries(w.colorSpace),Mt=w.colorSpace===Ge||bt===pt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);const Lt=w.isCompressedTexture||w.image[0].isCompressedTexture,Gt=w.image[0]&&w.image[0].isDataTexture,st=[];for(let ft=0;ft<6;ft++)!Lt&&!Gt?st[ft]=g(w.image[ft],!1,!0,i.maxCubemapSize):st[ft]=Gt?w.image[ft].image:w.image[ft],st[ft]=_t(w,st[ft]);const Zt=st[0],$t=m(Zt)||o,Ft=r.convert(w.format,w.colorSpace),Rt=r.convert(w.type),yt=M(w.internalFormat,Ft,Rt,w.colorSpace),Xt=o&&w.isVideoTexture!==!0,ee=nt.__version===void 0||rt===!0;let le=b(w,Zt,$t);G(s.TEXTURE_CUBE_MAP,w,$t);let jt;if(Lt){Xt&&ee&&e.texStorage2D(s.TEXTURE_CUBE_MAP,le,yt,Zt.width,Zt.height);for(let ft=0;ft<6;ft++){jt=st[ft].mipmaps;for(let F=0;F<jt.length;F++){const mt=jt[F];w.format!==je?Ft!==null?Xt?e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,F,0,0,mt.width,mt.height,Ft,mt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,F,yt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,F,0,0,mt.width,mt.height,Ft,Rt,mt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,F,yt,mt.width,mt.height,0,Ft,Rt,mt.data)}}}else{jt=w.mipmaps,Xt&&ee&&(jt.length>0&&le++,e.texStorage2D(s.TEXTURE_CUBE_MAP,le,yt,st[0].width,st[0].height));for(let ft=0;ft<6;ft++)if(Gt){Xt?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,st[ft].width,st[ft].height,Ft,Rt,st[ft].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,yt,st[ft].width,st[ft].height,0,Ft,Rt,st[ft].data);for(let F=0;F<jt.length;F++){const gt=jt[F].image[ft].image;Xt?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,F+1,0,0,gt.width,gt.height,Ft,Rt,gt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,F+1,yt,gt.width,gt.height,0,Ft,Rt,gt.data)}}else{Xt?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,Ft,Rt,st[ft]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,yt,Ft,Rt,st[ft]);for(let F=0;F<jt.length;F++){const mt=jt[F];Xt?e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,F+1,0,0,Ft,Rt,mt.image[ft]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ft,F+1,yt,Ft,Rt,mt.image[ft])}}}v(w,$t)&&_(s.TEXTURE_CUBE_MAP),nt.__version=it.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function ot(R,w,X,rt,it,nt){const bt=r.convert(X.format,X.colorSpace),pt=r.convert(X.type),Mt=M(X.internalFormat,bt,pt,X.colorSpace);if(!n.get(w).__hasExternalTextures){const Gt=Math.max(1,w.width>>nt),st=Math.max(1,w.height>>nt);it===s.TEXTURE_3D||it===s.TEXTURE_2D_ARRAY?e.texImage3D(it,nt,Mt,Gt,st,w.depth,0,bt,pt,null):e.texImage2D(it,nt,Mt,Gt,st,0,bt,pt,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),Q(w)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,rt,it,n.get(X).__webglTexture,0,ct(w)):(it===s.TEXTURE_2D||it>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,rt,it,n.get(X).__webglTexture,nt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Et(R,w,X){if(s.bindRenderbuffer(s.RENDERBUFFER,R),w.depthBuffer&&!w.stencilBuffer){let rt=o===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(X||Q(w)){const it=w.depthTexture;it&&it.isDepthTexture&&(it.type===Dn?rt=s.DEPTH_COMPONENT32F:it.type===Nn&&(rt=s.DEPTH_COMPONENT24));const nt=ct(w);Q(w)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,nt,rt,w.width,w.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,nt,rt,w.width,w.height)}else s.renderbufferStorage(s.RENDERBUFFER,rt,w.width,w.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,R)}else if(w.depthBuffer&&w.stencilBuffer){const rt=ct(w);X&&Q(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,rt,s.DEPTH24_STENCIL8,w.width,w.height):Q(w)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,rt,s.DEPTH24_STENCIL8,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,R)}else{const rt=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let it=0;it<rt.length;it++){const nt=rt[it],bt=r.convert(nt.format,nt.colorSpace),pt=r.convert(nt.type),Mt=M(nt.internalFormat,bt,pt,nt.colorSpace),Lt=ct(w);X&&Q(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Lt,Mt,w.width,w.height):Q(w)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Lt,Mt,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Mt,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function At(R,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(w.depthTexture).__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),B(w.depthTexture,0);const rt=n.get(w.depthTexture).__webglTexture,it=ct(w);if(w.depthTexture.format===ei)Q(w)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,rt,0,it):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,rt,0);else if(w.depthTexture.format===Fi)Q(w)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,rt,0,it):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function xt(R){const w=n.get(R),X=R.isWebGLCubeRenderTarget===!0;if(R.depthTexture&&!w.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");At(w.__webglFramebuffer,R)}else if(X){w.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[rt]),w.__webglDepthbuffer[rt]=s.createRenderbuffer(),Et(w.__webglDepthbuffer[rt],R,!1)}else e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer=s.createRenderbuffer(),Et(w.__webglDepthbuffer,R,!1);e.bindFramebuffer(s.FRAMEBUFFER,null)}function Dt(R,w,X){const rt=n.get(R);w!==void 0&&ot(rt.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&xt(R)}function z(R){const w=R.texture,X=n.get(R),rt=n.get(w);R.addEventListener("dispose",P),R.isWebGLMultipleRenderTargets!==!0&&(rt.__webglTexture===void 0&&(rt.__webglTexture=s.createTexture()),rt.__version=w.version,a.memory.textures++);const it=R.isWebGLCubeRenderTarget===!0,nt=R.isWebGLMultipleRenderTargets===!0,bt=m(R)||o;if(it){X.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(o&&w.mipmaps&&w.mipmaps.length>0){X.__webglFramebuffer[pt]=[];for(let Mt=0;Mt<w.mipmaps.length;Mt++)X.__webglFramebuffer[pt][Mt]=s.createFramebuffer()}else X.__webglFramebuffer[pt]=s.createFramebuffer()}else{if(o&&w.mipmaps&&w.mipmaps.length>0){X.__webglFramebuffer=[];for(let pt=0;pt<w.mipmaps.length;pt++)X.__webglFramebuffer[pt]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(nt)if(i.drawBuffers){const pt=R.texture;for(let Mt=0,Lt=pt.length;Mt<Lt;Mt++){const Gt=n.get(pt[Mt]);Gt.__webglTexture===void 0&&(Gt.__webglTexture=s.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&R.samples>0&&Q(R)===!1){const pt=nt?w:[w];X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Mt=0;Mt<pt.length;Mt++){const Lt=pt[Mt];X.__webglColorRenderbuffer[Mt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[Mt]);const Gt=r.convert(Lt.format,Lt.colorSpace),st=r.convert(Lt.type),Zt=M(Lt.internalFormat,Gt,st,Lt.colorSpace,R.isXRRenderTarget===!0),$t=ct(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,$t,Zt,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.RENDERBUFFER,X.__webglColorRenderbuffer[Mt])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),Et(X.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(it){e.bindTexture(s.TEXTURE_CUBE_MAP,rt.__webglTexture),G(s.TEXTURE_CUBE_MAP,w,bt);for(let pt=0;pt<6;pt++)if(o&&w.mipmaps&&w.mipmaps.length>0)for(let Mt=0;Mt<w.mipmaps.length;Mt++)ot(X.__webglFramebuffer[pt][Mt],R,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Mt);else ot(X.__webglFramebuffer[pt],R,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);v(w,bt)&&_(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(nt){const pt=R.texture;for(let Mt=0,Lt=pt.length;Mt<Lt;Mt++){const Gt=pt[Mt],st=n.get(Gt);e.bindTexture(s.TEXTURE_2D,st.__webglTexture),G(s.TEXTURE_2D,Gt,bt),ot(X.__webglFramebuffer,R,Gt,s.COLOR_ATTACHMENT0+Mt,s.TEXTURE_2D,0),v(Gt,bt)&&_(s.TEXTURE_2D)}e.unbindTexture()}else{let pt=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(o?pt=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(pt,rt.__webglTexture),G(pt,w,bt),o&&w.mipmaps&&w.mipmaps.length>0)for(let Mt=0;Mt<w.mipmaps.length;Mt++)ot(X.__webglFramebuffer[Mt],R,w,s.COLOR_ATTACHMENT0,pt,Mt);else ot(X.__webglFramebuffer,R,w,s.COLOR_ATTACHMENT0,pt,0);v(w,bt)&&_(pt),e.unbindTexture()}R.depthBuffer&&xt(R)}function ht(R){const w=m(R)||o,X=R.isWebGLMultipleRenderTargets===!0?R.texture:[R.texture];for(let rt=0,it=X.length;rt<it;rt++){const nt=X[rt];if(v(nt,w)){const bt=R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,pt=n.get(nt).__webglTexture;e.bindTexture(bt,pt),_(bt),e.unbindTexture()}}}function tt(R){if(o&&R.samples>0&&Q(R)===!1){const w=R.isWebGLMultipleRenderTargets?R.texture:[R.texture],X=R.width,rt=R.height;let it=s.COLOR_BUFFER_BIT;const nt=[],bt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pt=n.get(R),Mt=R.isWebGLMultipleRenderTargets===!0;if(Mt)for(let Lt=0;Lt<w.length;Lt++)e.bindFramebuffer(s.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Lt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,pt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Lt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let Lt=0;Lt<w.length;Lt++){nt.push(s.COLOR_ATTACHMENT0+Lt),R.depthBuffer&&nt.push(bt);const Gt=pt.__ignoreDepthValues!==void 0?pt.__ignoreDepthValues:!1;if(Gt===!1&&(R.depthBuffer&&(it|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&(it|=s.STENCIL_BUFFER_BIT)),Mt&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,pt.__webglColorRenderbuffer[Lt]),Gt===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[bt]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[bt])),Mt){const st=n.get(w[Lt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,st,0)}s.blitFramebuffer(0,0,X,rt,0,0,X,rt,it,s.NEAREST),h&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,nt)}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Mt)for(let Lt=0;Lt<w.length;Lt++){e.bindFramebuffer(s.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Lt,s.RENDERBUFFER,pt.__webglColorRenderbuffer[Lt]);const Gt=n.get(w[Lt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,pt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Lt,s.TEXTURE_2D,Gt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}}function ct(R){return Math.min(i.maxSamples,R.samples)}function Q(R){const w=n.get(R);return o&&R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function wt(R){const w=a.render.frame;l.get(R)!==w&&(l.set(R,w),R.update())}function _t(R,w){const X=R.colorSpace,rt=R.format,it=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||R.format===xa||X!==Mn&&X!==Ge&&(ne.getTransfer(X)===oe?o===!1?t.has("EXT_sRGB")===!0&&rt===je?(R.format=xa,R.minFilter=He,R.generateMipmaps=!1):w=uh.sRGBToLinear(w):(rt!==je||it!==xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),w}this.allocateTextureUnit=A,this.resetTextureUnits=O,this.setTexture2D=B,this.setTexture2DArray=q,this.setTexture3D=H,this.setTextureCube=k,this.rebindTextures=Dt,this.setupRenderTarget=z,this.updateRenderTargetMipmap=ht,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=Q}function Jp(s,t,e){const n=e.isWebGL2;function i(r,a=Ge){let o;const c=ne.getTransfer(a);if(r===xn)return s.UNSIGNED_BYTE;if(r===nh)return s.UNSIGNED_SHORT_4_4_4_4;if(r===ih)return s.UNSIGNED_SHORT_5_5_5_1;if(r===Il)return s.BYTE;if(r===Ul)return s.SHORT;if(r===Ca)return s.UNSIGNED_SHORT;if(r===eh)return s.INT;if(r===Nn)return s.UNSIGNED_INT;if(r===Dn)return s.FLOAT;if(r===hs)return n?s.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===zl)return s.ALPHA;if(r===je)return s.RGBA;if(r===Ol)return s.LUMINANCE;if(r===Fl)return s.LUMINANCE_ALPHA;if(r===ei)return s.DEPTH_COMPONENT;if(r===Fi)return s.DEPTH_STENCIL;if(r===xa)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===kl)return s.RED;if(r===sh)return s.RED_INTEGER;if(r===Bl)return s.RG;if(r===rh)return s.RG_INTEGER;if(r===ah)return s.RGBA_INTEGER;if(r===Mr||r===yr||r===br||r===Sr)if(c===oe)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Mr)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===yr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===br)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Sr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Mr)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===yr)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===br)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Sr)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===io||r===so||r===ro||r===ao)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===io)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===so)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===ro)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===ao)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===oh)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===oo||r===co)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===oo)return c===oe?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===co)return c===oe?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===ho||r===lo||r===fo||r===uo||r===po||r===mo||r===go||r===xo||r===_o||r===vo||r===Mo||r===yo||r===bo||r===So)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===ho)return c===oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===lo)return c===oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===fo)return c===oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===uo)return c===oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===po)return c===oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===mo)return c===oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===go)return c===oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===xo)return c===oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===_o)return c===oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===vo)return c===oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Mo)return c===oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===yo)return c===oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===bo)return c===oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===So)return c===oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Er||r===Eo||r===To)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===Er)return c===oe?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Eo)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===To)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Hl||r===wo||r===Ao||r===Ro)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===Er)return o.COMPRESSED_RED_RGTC1_EXT;if(r===wo)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Ao)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Ro)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ti?n?s.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}class Zp extends Ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Jn extends xe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Qp={type:"move"};class Kr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(const g of t.hand.values()){const m=e.getJointPose(g,n),p=this._getHandJoint(h,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const l=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],f=l.position.distanceTo(u.position),d=.02,x=.005;h.inputState.pinching&&f>d+x?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&f<=d-x&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Qp)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Jn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class tm extends Gi{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",c=1,h=null,l=null,u=null,f=null,d=null,x=null;const g=e.getContextAttributes();let m=null,p=null;const v=[],_=[],M=new lt;let b=null;const S=new Ye;S.layers.enable(1),S.viewport=new Te;const T=new Ye;T.layers.enable(2),T.viewport=new Te;const P=[S,T],E=new Zp;E.layers.enable(1),E.layers.enable(2);let y=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let Z=v[G];return Z===void 0&&(Z=new Kr,v[G]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(G){let Z=v[G];return Z===void 0&&(Z=new Kr,v[G]=Z),Z.getGripSpace()},this.getHand=function(G){let Z=v[G];return Z===void 0&&(Z=new Kr,v[G]=Z),Z.getHandSpace()};function U(G){const Z=_.indexOf(G.inputSource);if(Z===-1)return;const at=v[Z];at!==void 0&&(at.update(G.inputSource,G.frame,h||a),at.dispatchEvent({type:G.type,data:G.inputSource}))}function O(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",A);for(let G=0;G<v.length;G++){const Z=_[G];Z!==null&&(_[G]=null,v[G].disconnect(Z))}y=null,L=null,t.setRenderTarget(m),d=null,f=null,u=null,i=null,p=null,et.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(G){h=G},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function(G){if(i=G,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",O),i.addEventListener("inputsourceschange",A),g.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(M),i.renderState.layers===void 0||t.capabilities.isWebGL2===!1){const Z={antialias:i.renderState.layers===void 0?g.antialias:!0,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,Z),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),p=new ii(d.framebufferWidth,d.framebufferHeight,{format:je,type:xn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let Z=null,at=null,dt=null;g.depth&&(dt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Z=g.stencil?Fi:ei,at=g.stencil?ti:Nn);const ot={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};u=new XRWebGLBinding(i,e),f=u.createProjectionLayer(ot),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),p=new ii(f.textureWidth,f.textureHeight,{format:je,type:xn,depthTexture:new Sh(f.textureWidth,f.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0});const Et=t.properties.get(p);Et.__ignoreDepthValues=f.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await i.requestReferenceSpace(o),et.setContext(i),et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function A(G){for(let Z=0;Z<G.removed.length;Z++){const at=G.removed[Z],dt=_.indexOf(at);dt>=0&&(_[dt]=null,v[dt].disconnect(at))}for(let Z=0;Z<G.added.length;Z++){const at=G.added[Z];let dt=_.indexOf(at);if(dt===-1){for(let Et=0;Et<v.length;Et++)if(Et>=_.length){_.push(at),dt=Et;break}else if(_[Et]===null){_[Et]=at,dt=Et;break}if(dt===-1)break}const ot=v[dt];ot&&ot.connect(at)}}const N=new I,B=new I;function q(G,Z,at){N.setFromMatrixPosition(Z.matrixWorld),B.setFromMatrixPosition(at.matrixWorld);const dt=N.distanceTo(B),ot=Z.projectionMatrix.elements,Et=at.projectionMatrix.elements,At=ot[14]/(ot[10]-1),xt=ot[14]/(ot[10]+1),Dt=(ot[9]+1)/ot[5],z=(ot[9]-1)/ot[5],ht=(ot[8]-1)/ot[0],tt=(Et[8]+1)/Et[0],ct=At*ht,Q=At*tt,wt=dt/(-ht+tt),_t=wt*-ht;Z.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(_t),G.translateZ(wt),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert();const R=At+wt,w=xt+wt,X=ct-_t,rt=Q+(dt-_t),it=Dt*xt/w*R,nt=z*xt/w*R;G.projectionMatrix.makePerspective(X,rt,it,nt,R,w),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}function H(G,Z){Z===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(Z.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(i===null)return;E.near=T.near=S.near=G.near,E.far=T.far=S.far=G.far,(y!==E.near||L!==E.far)&&(i.updateRenderState({depthNear:E.near,depthFar:E.far}),y=E.near,L=E.far);const Z=G.parent,at=E.cameras;H(E,Z);for(let dt=0;dt<at.length;dt++)H(at[dt],Z);at.length===2?q(E,S,T):E.projectionMatrix.copy(S.projectionMatrix),k(G,E,Z)};function k(G,Z,at){at===null?G.matrix.copy(Z.matrixWorld):(G.matrix.copy(at.matrixWorld),G.matrix.invert(),G.matrix.multiply(Z.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(Z.projectionMatrix),G.projectionMatrixInverse.copy(Z.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=_a*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(G){c=G,f!==null&&(f.fixedFoveation=G),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=G)};let W=null;function j(G,Z){if(l=Z.getViewerPose(h||a),x=Z,l!==null){const at=l.views;d!==null&&(t.setRenderTargetFramebuffer(p,d.framebuffer),t.setRenderTarget(p));let dt=!1;at.length!==E.cameras.length&&(E.cameras.length=0,dt=!0);for(let ot=0;ot<at.length;ot++){const Et=at[ot];let At=null;if(d!==null)At=d.getViewport(Et);else{const Dt=u.getViewSubImage(f,Et);At=Dt.viewport,ot===0&&(t.setRenderTargetTextures(p,Dt.colorTexture,f.ignoreDepthValues?void 0:Dt.depthStencilTexture),t.setRenderTarget(p))}let xt=P[ot];xt===void 0&&(xt=new Ye,xt.layers.enable(ot),xt.viewport=new Te,P[ot]=xt),xt.matrix.fromArray(Et.transform.matrix),xt.matrix.decompose(xt.position,xt.quaternion,xt.scale),xt.projectionMatrix.fromArray(Et.projectionMatrix),xt.projectionMatrixInverse.copy(xt.projectionMatrix).invert(),xt.viewport.set(At.x,At.y,At.width,At.height),ot===0&&(E.matrix.copy(xt.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),dt===!0&&E.cameras.push(xt)}}for(let at=0;at<v.length;at++){const dt=_[at],ot=v[at];dt!==null&&ot!==void 0&&ot.update(dt,Z,h||a)}W&&W(G,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),x=null}const et=new yh;et.setAnimationLoop(j),this.setAnimationLoop=function(G){W=G},this.dispose=function(){}}}function em(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,_h(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,v,_,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),l(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,v,_):p.isSpriteMaterial?h(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ie&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ie&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const v=t.get(p).envMap;if(v&&(m.envMap.value=v,m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;const _=s._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*_,e(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),t.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ie&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){const v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function nm(s,t,e,n){let i={},r={},a=[];const o=e.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(v,_){const M=_.program;n.uniformBlockBinding(v,M)}function h(v,_){let M=i[v.id];M===void 0&&(x(v),M=l(v),i[v.id]=M,v.addEventListener("dispose",m));const b=_.program;n.updateUBOMapping(v,b);const S=t.render.frame;r[v.id]!==S&&(f(v),r[v.id]=S)}function l(v){const _=u();v.__bindingPointIndex=_;const M=s.createBuffer(),b=v.__size,S=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,b,S),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,M),M}function u(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){const _=i[v.id],M=v.uniforms,b=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let S=0,T=M.length;S<T;S++){const P=Array.isArray(M[S])?M[S]:[M[S]];for(let E=0,y=P.length;E<y;E++){const L=P[E];if(d(L,S,E,b)===!0){const U=L.__offset,O=Array.isArray(L.value)?L.value:[L.value];let A=0;for(let N=0;N<O.length;N++){const B=O[N],q=g(B);typeof B=="number"||typeof B=="boolean"?(L.__data[0]=B,s.bufferSubData(s.UNIFORM_BUFFER,U+A,L.__data)):B.isMatrix3?(L.__data[0]=B.elements[0],L.__data[1]=B.elements[1],L.__data[2]=B.elements[2],L.__data[3]=0,L.__data[4]=B.elements[3],L.__data[5]=B.elements[4],L.__data[6]=B.elements[5],L.__data[7]=0,L.__data[8]=B.elements[6],L.__data[9]=B.elements[7],L.__data[10]=B.elements[8],L.__data[11]=0):(B.toArray(L.__data,A),A+=q.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,U,L.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(v,_,M,b){const S=v.value,T=_+"_"+M;if(b[T]===void 0)return typeof S=="number"||typeof S=="boolean"?b[T]=S:b[T]=S.clone(),!0;{const P=b[T];if(typeof S=="number"||typeof S=="boolean"){if(P!==S)return b[T]=S,!0}else if(P.equals(S)===!1)return P.copy(S),!0}return!1}function x(v){const _=v.uniforms;let M=0;const b=16;for(let T=0,P=_.length;T<P;T++){const E=Array.isArray(_[T])?_[T]:[_[T]];for(let y=0,L=E.length;y<L;y++){const U=E[y],O=Array.isArray(U.value)?U.value:[U.value];for(let A=0,N=O.length;A<N;A++){const B=O[A],q=g(B),H=M%b;H!==0&&b-H<q.boundary&&(M+=b-H),U.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=M,M+=q.storage}}}const S=M%b;return S>0&&(M+=b-S),v.__size=M,v.__cache={},this}function g(v){const _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function m(v){const _=v.target;_.removeEventListener("dispose",m);const M=a.indexOf(_.__bindingPointIndex);a.splice(M,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function p(){for(const v in i)s.deleteBuffer(i[v]);a=[],i={},r={}}return{bind:c,update:h,dispose:p}}class Lh{constructor(t={}){const{canvas:e=Zl(),context:n=null,depth:i=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=a;const d=new Uint32Array(4),x=new Int32Array(4);let g=null,m=null;const p=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=me,this._useLegacyLights=!1,this.toneMapping=Un,this.toneMappingExposure=1;const _=this;let M=!1,b=0,S=0,T=null,P=-1,E=null;const y=new Te,L=new Te;let U=null;const O=new Nt(0);let A=0,N=e.width,B=e.height,q=1,H=null,k=null;const W=new Te(0,0,N,B),j=new Te(0,0,N,B);let et=!1;const G=new Da;let Z=!1,at=!1,dt=null;const ot=new te,Et=new lt,At=new I,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Dt(){return T===null?q:1}let z=n;function ht(C,V){for(let K=0;K<C.length;K++){const $=C[K],Y=e.getContext($,V);if(Y!==null)return Y}return null}try{const C={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:l,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Aa}`),e.addEventListener("webglcontextlost",ft,!1),e.addEventListener("webglcontextrestored",F,!1),e.addEventListener("webglcontextcreationerror",mt,!1),z===null){const V=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&V.shift(),z=ht(V,C),z===null)throw ht(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&z instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),z.getShaderPrecisionFormat===void 0&&(z.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let tt,ct,Q,wt,_t,R,w,X,rt,it,nt,bt,pt,Mt,Lt,Gt,st,Zt,$t,Ft,Rt,yt,Xt,ee;function le(){tt=new d0(z),ct=new o0(z,tt,t),tt.init(ct),yt=new Jp(z,tt,ct),Q=new Kp(z,tt,ct),wt=new g0(z),_t=new zp,R=new $p(z,tt,Q,_t,ct,yt,wt),w=new h0(_),X=new u0(_),rt=new Ef(z,ct),Xt=new r0(z,tt,rt,ct),it=new p0(z,rt,wt,Xt),nt=new M0(z,it,rt,wt),$t=new v0(z,ct,R),Gt=new c0(_t),bt=new Up(_,w,X,tt,ct,Xt,Gt),pt=new em(_,_t),Mt=new Fp,Lt=new Wp(tt,ct),Zt=new s0(_,w,X,Q,nt,f,c),st=new jp(_,nt,ct),ee=new nm(z,wt,ct,Q),Ft=new a0(z,tt,wt,ct),Rt=new m0(z,tt,wt,ct),wt.programs=bt.programs,_.capabilities=ct,_.extensions=tt,_.properties=_t,_.renderLists=Mt,_.shadowMap=st,_.state=Q,_.info=wt}le();const jt=new tm(_,z);this.xr=jt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const C=tt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=tt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(C){C!==void 0&&(q=C,this.setSize(N,B,!1))},this.getSize=function(C){return C.set(N,B)},this.setSize=function(C,V,K=!0){if(jt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=C,B=V,e.width=Math.floor(C*q),e.height=Math.floor(V*q),K===!0&&(e.style.width=C+"px",e.style.height=V+"px"),this.setViewport(0,0,C,V)},this.getDrawingBufferSize=function(C){return C.set(N*q,B*q).floor()},this.setDrawingBufferSize=function(C,V,K){N=C,B=V,q=K,e.width=Math.floor(C*K),e.height=Math.floor(V*K),this.setViewport(0,0,C,V)},this.getCurrentViewport=function(C){return C.copy(y)},this.getViewport=function(C){return C.copy(W)},this.setViewport=function(C,V,K,$){C.isVector4?W.set(C.x,C.y,C.z,C.w):W.set(C,V,K,$),Q.viewport(y.copy(W).multiplyScalar(q).floor())},this.getScissor=function(C){return C.copy(j)},this.setScissor=function(C,V,K,$){C.isVector4?j.set(C.x,C.y,C.z,C.w):j.set(C,V,K,$),Q.scissor(L.copy(j).multiplyScalar(q).floor())},this.getScissorTest=function(){return et},this.setScissorTest=function(C){Q.setScissorTest(et=C)},this.setOpaqueSort=function(C){H=C},this.setTransparentSort=function(C){k=C},this.getClearColor=function(C){return C.copy(Zt.getClearColor())},this.setClearColor=function(){Zt.setClearColor.apply(Zt,arguments)},this.getClearAlpha=function(){return Zt.getClearAlpha()},this.setClearAlpha=function(){Zt.setClearAlpha.apply(Zt,arguments)},this.clear=function(C=!0,V=!0,K=!0){let $=0;if(C){let Y=!1;if(T!==null){const vt=T.texture.format;Y=vt===ah||vt===rh||vt===sh}if(Y){const vt=T.texture.type,Tt=vt===xn||vt===Nn||vt===Ca||vt===ti||vt===nh||vt===ih,It=Zt.getClearColor(),Ot=Zt.getClearAlpha(),qt=It.r,Bt=It.g,Vt=It.b;Tt?(d[0]=qt,d[1]=Bt,d[2]=Vt,d[3]=Ot,z.clearBufferuiv(z.COLOR,0,d)):(x[0]=qt,x[1]=Bt,x[2]=Vt,x[3]=Ot,z.clearBufferiv(z.COLOR,0,x))}else $|=z.COLOR_BUFFER_BIT}V&&($|=z.DEPTH_BUFFER_BIT),K&&($|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ft,!1),e.removeEventListener("webglcontextrestored",F,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),Mt.dispose(),Lt.dispose(),_t.dispose(),w.dispose(),X.dispose(),nt.dispose(),Xt.dispose(),ee.dispose(),bt.dispose(),jt.dispose(),jt.removeEventListener("sessionstart",Le),jt.removeEventListener("sessionend",ae),dt&&(dt.dispose(),dt=null),Pe.stop()};function ft(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function F(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const C=wt.autoReset,V=st.enabled,K=st.autoUpdate,$=st.needsUpdate,Y=st.type;le(),wt.autoReset=C,st.enabled=V,st.autoUpdate=K,st.needsUpdate=$,st.type=Y}function mt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function gt(C){const V=C.target;V.removeEventListener("dispose",gt),zt(V)}function zt(C){Pt(C),_t.remove(C)}function Pt(C){const V=_t.get(C).programs;V!==void 0&&(V.forEach(function(K){bt.releaseProgram(K)}),C.isShaderMaterial&&bt.releaseShaderCache(C))}this.renderBufferDirect=function(C,V,K,$,Y,vt){V===null&&(V=xt);const Tt=Y.isMesh&&Y.matrixWorld.determinant()<0,It=$h(C,V,K,$,Y);Q.setMaterial($,Tt);let Ot=K.index,qt=1;if($.wireframe===!0){if(Ot=it.getWireframeAttribute(K),Ot===void 0)return;qt=2}const Bt=K.drawRange,Vt=K.attributes.position;let pe=Bt.start*qt,Fe=(Bt.start+Bt.count)*qt;vt!==null&&(pe=Math.max(pe,vt.start*qt),Fe=Math.min(Fe,(vt.start+vt.count)*qt)),Ot!==null?(pe=Math.max(pe,0),Fe=Math.min(Fe,Ot.count)):Vt!=null&&(pe=Math.max(pe,0),Fe=Math.min(Fe,Vt.count));const Se=Fe-pe;if(Se<0||Se===1/0)return;Xt.setup(Y,$,It,K,Ot);let cn,ce=Ft;if(Ot!==null&&(cn=rt.get(Ot),ce=Rt,ce.setIndex(cn)),Y.isMesh)$.wireframe===!0?(Q.setLineWidth($.wireframeLinewidth*Dt()),ce.setMode(z.LINES)):ce.setMode(z.TRIANGLES);else if(Y.isLine){let Kt=$.linewidth;Kt===void 0&&(Kt=1),Q.setLineWidth(Kt*Dt()),Y.isLineSegments?ce.setMode(z.LINES):Y.isLineLoop?ce.setMode(z.LINE_LOOP):ce.setMode(z.LINE_STRIP)}else Y.isPoints?ce.setMode(z.POINTS):Y.isSprite&&ce.setMode(z.TRIANGLES);if(Y.isBatchedMesh)ce.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else if(Y.isInstancedMesh)ce.renderInstances(pe,Se,Y.count);else if(K.isInstancedBufferGeometry){const Kt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,mr=Math.min(K.instanceCount,Kt);ce.renderInstances(pe,Se,mr)}else ce.render(pe,Se)};function se(C,V,K){C.transparent===!0&&C.side===an&&C.forceSinglePass===!1?(C.side=Ie,C.needsUpdate=!0,xs(C,V,K),C.side=vn,C.needsUpdate=!0,xs(C,V,K),C.side=an):xs(C,V,K)}this.compile=function(C,V,K=null){K===null&&(K=C),m=Lt.get(K),m.init(),v.push(m),K.traverseVisible(function(Y){Y.isLight&&Y.layers.test(V.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),C!==K&&C.traverseVisible(function(Y){Y.isLight&&Y.layers.test(V.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),m.setupLights(_._useLegacyLights);const $=new Set;return C.traverse(function(Y){const vt=Y.material;if(vt)if(Array.isArray(vt))for(let Tt=0;Tt<vt.length;Tt++){const It=vt[Tt];se(It,K,Y),$.add(It)}else se(vt,K,Y),$.add(vt)}),v.pop(),m=null,$},this.compileAsync=function(C,V,K=null){const $=this.compile(C,V,K);return new Promise(Y=>{function vt(){if($.forEach(function(Tt){_t.get(Tt).currentProgram.isReady()&&$.delete(Tt)}),$.size===0){Y(C);return}setTimeout(vt,10)}tt.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let re=null;function be(C){re&&re(C)}function Le(){Pe.stop()}function ae(){Pe.start()}const Pe=new yh;Pe.setAnimationLoop(be),typeof self<"u"&&Pe.setContext(self),this.setAnimationLoop=function(C){re=C,jt.setAnimationLoop(C),C===null?Pe.stop():Pe.start()},jt.addEventListener("sessionstart",Le),jt.addEventListener("sessionend",ae),this.render=function(C,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),jt.enabled===!0&&jt.isPresenting===!0&&(jt.cameraAutoUpdate===!0&&jt.updateCamera(V),V=jt.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,V,T),m=Lt.get(C,v.length),m.init(),v.push(m),ot.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),G.setFromProjectionMatrix(ot),at=this.localClippingEnabled,Z=Gt.init(this.clippingPlanes,at),g=Mt.get(C,p.length),g.init(),p.push(g),nn(C,V,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(H,k),this.info.render.frame++,Z===!0&&Gt.beginShadows();const K=m.state.shadowsArray;if(st.render(K,C,V),Z===!0&&Gt.endShadows(),this.info.autoReset===!0&&this.info.reset(),Zt.render(g,C),m.setupLights(_._useLegacyLights),V.isArrayCamera){const $=V.cameras;for(let Y=0,vt=$.length;Y<vt;Y++){const Tt=$[Y];Xa(g,C,Tt,Tt.viewport)}}else Xa(g,C,V);T!==null&&(R.updateMultisampleRenderTarget(T),R.updateRenderTargetMipmap(T)),C.isScene===!0&&C.onAfterRender(_,C,V),Xt.resetDefaultState(),P=-1,E=null,v.pop(),v.length>0?m=v[v.length-1]:m=null,p.pop(),p.length>0?g=p[p.length-1]:g=null};function nn(C,V,K,$){if(C.visible===!1)return;if(C.layers.test(V.layers)){if(C.isGroup)K=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(V);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||G.intersectsSprite(C)){$&&At.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ot);const Tt=nt.update(C),It=C.material;It.visible&&g.push(C,Tt,It,K,At.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||G.intersectsObject(C))){const Tt=nt.update(C),It=C.material;if($&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),At.copy(C.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),At.copy(Tt.boundingSphere.center)),At.applyMatrix4(C.matrixWorld).applyMatrix4(ot)),Array.isArray(It)){const Ot=Tt.groups;for(let qt=0,Bt=Ot.length;qt<Bt;qt++){const Vt=Ot[qt],pe=It[Vt.materialIndex];pe&&pe.visible&&g.push(C,Tt,pe,K,At.z,Vt)}}else It.visible&&g.push(C,Tt,It,K,At.z,null)}}const vt=C.children;for(let Tt=0,It=vt.length;Tt<It;Tt++)nn(vt[Tt],V,K,$)}function Xa(C,V,K,$){const Y=C.opaque,vt=C.transmissive,Tt=C.transparent;m.setupLightsView(K),Z===!0&&Gt.setGlobalState(_.clippingPlanes,K),vt.length>0&&Kh(Y,vt,V,K),$&&Q.viewport(y.copy($)),Y.length>0&&gs(Y,V,K),vt.length>0&&gs(vt,V,K),Tt.length>0&&gs(Tt,V,K),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function Kh(C,V,K,$){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;const vt=ct.isWebGL2;dt===null&&(dt=new ii(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")?hs:xn,minFilter:Oi,samples:vt?4:0})),_.getDrawingBufferSize(Et),vt?dt.setSize(Et.x,Et.y):dt.setSize(va(Et.x),va(Et.y));const Tt=_.getRenderTarget();_.setRenderTarget(dt),_.getClearColor(O),A=_.getClearAlpha(),A<1&&_.setClearColor(16777215,.5),_.clear();const It=_.toneMapping;_.toneMapping=Un,gs(C,K,$),R.updateMultisampleRenderTarget(dt),R.updateRenderTargetMipmap(dt);let Ot=!1;for(let qt=0,Bt=V.length;qt<Bt;qt++){const Vt=V[qt],pe=Vt.object,Fe=Vt.geometry,Se=Vt.material,cn=Vt.group;if(Se.side===an&&pe.layers.test($.layers)){const ce=Se.side;Se.side=Ie,Se.needsUpdate=!0,qa(pe,K,$,Fe,Se,cn),Se.side=ce,Se.needsUpdate=!0,Ot=!0}}Ot===!0&&(R.updateMultisampleRenderTarget(dt),R.updateRenderTargetMipmap(dt)),_.setRenderTarget(Tt),_.setClearColor(O,A),_.toneMapping=It}function gs(C,V,K){const $=V.isScene===!0?V.overrideMaterial:null;for(let Y=0,vt=C.length;Y<vt;Y++){const Tt=C[Y],It=Tt.object,Ot=Tt.geometry,qt=$===null?Tt.material:$,Bt=Tt.group;It.layers.test(K.layers)&&qa(It,V,K,Ot,qt,Bt)}}function qa(C,V,K,$,Y,vt){C.onBeforeRender(_,V,K,$,Y,vt),C.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Y.onBeforeRender(_,V,K,$,C,vt),Y.transparent===!0&&Y.side===an&&Y.forceSinglePass===!1?(Y.side=Ie,Y.needsUpdate=!0,_.renderBufferDirect(K,V,$,Y,C,vt),Y.side=vn,Y.needsUpdate=!0,_.renderBufferDirect(K,V,$,Y,C,vt),Y.side=an):_.renderBufferDirect(K,V,$,Y,C,vt),C.onAfterRender(_,V,K,$,Y,vt)}function xs(C,V,K){V.isScene!==!0&&(V=xt);const $=_t.get(C),Y=m.state.lights,vt=m.state.shadowsArray,Tt=Y.state.version,It=bt.getParameters(C,Y.state,vt,V,K),Ot=bt.getProgramCacheKey(It);let qt=$.programs;$.environment=C.isMeshStandardMaterial?V.environment:null,$.fog=V.fog,$.envMap=(C.isMeshStandardMaterial?X:w).get(C.envMap||$.environment),qt===void 0&&(C.addEventListener("dispose",gt),qt=new Map,$.programs=qt);let Bt=qt.get(Ot);if(Bt!==void 0){if($.currentProgram===Bt&&$.lightsStateVersion===Tt)return ja(C,It),Bt}else It.uniforms=bt.getUniforms(C),C.onBuild(K,It,_),C.onBeforeCompile(It,_),Bt=bt.acquireProgram(It,Ot),qt.set(Ot,Bt),$.uniforms=It.uniforms;const Vt=$.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Vt.clippingPlanes=Gt.uniform),ja(C,It),$.needsLights=Zh(C),$.lightsStateVersion=Tt,$.needsLights&&(Vt.ambientLightColor.value=Y.state.ambient,Vt.lightProbe.value=Y.state.probe,Vt.directionalLights.value=Y.state.directional,Vt.directionalLightShadows.value=Y.state.directionalShadow,Vt.spotLights.value=Y.state.spot,Vt.spotLightShadows.value=Y.state.spotShadow,Vt.rectAreaLights.value=Y.state.rectArea,Vt.ltc_1.value=Y.state.rectAreaLTC1,Vt.ltc_2.value=Y.state.rectAreaLTC2,Vt.pointLights.value=Y.state.point,Vt.pointLightShadows.value=Y.state.pointShadow,Vt.hemisphereLights.value=Y.state.hemi,Vt.directionalShadowMap.value=Y.state.directionalShadowMap,Vt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Vt.spotShadowMap.value=Y.state.spotShadowMap,Vt.spotLightMatrix.value=Y.state.spotLightMatrix,Vt.spotLightMap.value=Y.state.spotLightMap,Vt.pointShadowMap.value=Y.state.pointShadowMap,Vt.pointShadowMatrix.value=Y.state.pointShadowMatrix),$.currentProgram=Bt,$.uniformsList=null,Bt}function Ya(C){if(C.uniformsList===null){const V=C.currentProgram.getUniforms();C.uniformsList=$s.seqWithValue(V.seq,C.uniforms)}return C.uniformsList}function ja(C,V){const K=_t.get(C);K.outputColorSpace=V.outputColorSpace,K.batching=V.batching,K.instancing=V.instancing,K.instancingColor=V.instancingColor,K.skinning=V.skinning,K.morphTargets=V.morphTargets,K.morphNormals=V.morphNormals,K.morphColors=V.morphColors,K.morphTargetsCount=V.morphTargetsCount,K.numClippingPlanes=V.numClippingPlanes,K.numIntersection=V.numClipIntersection,K.vertexAlphas=V.vertexAlphas,K.vertexTangents=V.vertexTangents,K.toneMapping=V.toneMapping}function $h(C,V,K,$,Y){V.isScene!==!0&&(V=xt),R.resetTextureUnits();const vt=V.fog,Tt=$.isMeshStandardMaterial?V.environment:null,It=T===null?_.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Mn,Ot=($.isMeshStandardMaterial?X:w).get($.envMap||Tt),qt=$.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Bt=!!K.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Vt=!!K.morphAttributes.position,pe=!!K.morphAttributes.normal,Fe=!!K.morphAttributes.color;let Se=Un;$.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Se=_.toneMapping);const cn=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ce=cn!==void 0?cn.length:0,Kt=_t.get($),mr=m.state.lights;if(Z===!0&&(at===!0||C!==E)){const Ve=C===E&&$.id===P;Gt.setState($,C,Ve)}let fe=!1;$.version===Kt.__version?(Kt.needsLights&&Kt.lightsStateVersion!==mr.state.version||Kt.outputColorSpace!==It||Y.isBatchedMesh&&Kt.batching===!1||!Y.isBatchedMesh&&Kt.batching===!0||Y.isInstancedMesh&&Kt.instancing===!1||!Y.isInstancedMesh&&Kt.instancing===!0||Y.isSkinnedMesh&&Kt.skinning===!1||!Y.isSkinnedMesh&&Kt.skinning===!0||Y.isInstancedMesh&&Kt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Kt.instancingColor===!1&&Y.instanceColor!==null||Kt.envMap!==Ot||$.fog===!0&&Kt.fog!==vt||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==Gt.numPlanes||Kt.numIntersection!==Gt.numIntersection)||Kt.vertexAlphas!==qt||Kt.vertexTangents!==Bt||Kt.morphTargets!==Vt||Kt.morphNormals!==pe||Kt.morphColors!==Fe||Kt.toneMapping!==Se||ct.isWebGL2===!0&&Kt.morphTargetsCount!==ce)&&(fe=!0):(fe=!0,Kt.__version=$.version);let Hn=Kt.currentProgram;fe===!0&&(Hn=xs($,V,Y));let Ka=!1,qi=!1,gr=!1;const Ae=Hn.getUniforms(),Gn=Kt.uniforms;if(Q.useProgram(Hn.program)&&(Ka=!0,qi=!0,gr=!0),$.id!==P&&(P=$.id,qi=!0),Ka||E!==C){Ae.setValue(z,"projectionMatrix",C.projectionMatrix),Ae.setValue(z,"viewMatrix",C.matrixWorldInverse);const Ve=Ae.map.cameraPosition;Ve!==void 0&&Ve.setValue(z,At.setFromMatrixPosition(C.matrixWorld)),ct.logarithmicDepthBuffer&&Ae.setValue(z,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Ae.setValue(z,"isOrthographic",C.isOrthographicCamera===!0),E!==C&&(E=C,qi=!0,gr=!0)}if(Y.isSkinnedMesh){Ae.setOptional(z,Y,"bindMatrix"),Ae.setOptional(z,Y,"bindMatrixInverse");const Ve=Y.skeleton;Ve&&(ct.floatVertexTextures?(Ve.boneTexture===null&&Ve.computeBoneTexture(),Ae.setValue(z,"boneTexture",Ve.boneTexture,R)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Y.isBatchedMesh&&(Ae.setOptional(z,Y,"batchingTexture"),Ae.setValue(z,"batchingTexture",Y._matricesTexture,R));const xr=K.morphAttributes;if((xr.position!==void 0||xr.normal!==void 0||xr.color!==void 0&&ct.isWebGL2===!0)&&$t.update(Y,K,Hn),(qi||Kt.receiveShadow!==Y.receiveShadow)&&(Kt.receiveShadow=Y.receiveShadow,Ae.setValue(z,"receiveShadow",Y.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Gn.envMap.value=Ot,Gn.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),qi&&(Ae.setValue(z,"toneMappingExposure",_.toneMappingExposure),Kt.needsLights&&Jh(Gn,gr),vt&&$.fog===!0&&pt.refreshFogUniforms(Gn,vt),pt.refreshMaterialUniforms(Gn,$,q,B,dt),$s.upload(z,Ya(Kt),Gn,R)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&($s.upload(z,Ya(Kt),Gn,R),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Ae.setValue(z,"center",Y.center),Ae.setValue(z,"modelViewMatrix",Y.modelViewMatrix),Ae.setValue(z,"normalMatrix",Y.normalMatrix),Ae.setValue(z,"modelMatrix",Y.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const Ve=$.uniformsGroups;for(let _r=0,Qh=Ve.length;_r<Qh;_r++)if(ct.isWebGL2){const $a=Ve[_r];ee.update($a,Hn),ee.bind($a,Hn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Hn}function Jh(C,V){C.ambientLightColor.needsUpdate=V,C.lightProbe.needsUpdate=V,C.directionalLights.needsUpdate=V,C.directionalLightShadows.needsUpdate=V,C.pointLights.needsUpdate=V,C.pointLightShadows.needsUpdate=V,C.spotLights.needsUpdate=V,C.spotLightShadows.needsUpdate=V,C.rectAreaLights.needsUpdate=V,C.hemisphereLights.needsUpdate=V}function Zh(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(C,V,K){_t.get(C.texture).__webglTexture=V,_t.get(C.depthTexture).__webglTexture=K;const $=_t.get(C);$.__hasExternalTextures=!0,$.__hasExternalTextures&&($.__autoAllocateDepthBuffer=K===void 0,$.__autoAllocateDepthBuffer||tt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(C,V){const K=_t.get(C);K.__webglFramebuffer=V,K.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(C,V=0,K=0){T=C,b=V,S=K;let $=!0,Y=null,vt=!1,Tt=!1;if(C){const Ot=_t.get(C);Ot.__useDefaultFramebuffer!==void 0?(Q.bindFramebuffer(z.FRAMEBUFFER,null),$=!1):Ot.__webglFramebuffer===void 0?R.setupRenderTarget(C):Ot.__hasExternalTextures&&R.rebindTextures(C,_t.get(C.texture).__webglTexture,_t.get(C.depthTexture).__webglTexture);const qt=C.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Tt=!0);const Bt=_t.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Bt[V])?Y=Bt[V][K]:Y=Bt[V],vt=!0):ct.isWebGL2&&C.samples>0&&R.useMultisampledRTT(C)===!1?Y=_t.get(C).__webglMultisampledFramebuffer:Array.isArray(Bt)?Y=Bt[K]:Y=Bt,y.copy(C.viewport),L.copy(C.scissor),U=C.scissorTest}else y.copy(W).multiplyScalar(q).floor(),L.copy(j).multiplyScalar(q).floor(),U=et;if(Q.bindFramebuffer(z.FRAMEBUFFER,Y)&&ct.drawBuffers&&$&&Q.drawBuffers(C,Y),Q.viewport(y),Q.scissor(L),Q.setScissorTest(U),vt){const Ot=_t.get(C.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ot.__webglTexture,K)}else if(Tt){const Ot=_t.get(C.texture),qt=V||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ot.__webglTexture,K||0,qt)}P=-1},this.readRenderTargetPixels=function(C,V,K,$,Y,vt,Tt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=_t.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Tt!==void 0&&(It=It[Tt]),It){Q.bindFramebuffer(z.FRAMEBUFFER,It);try{const Ot=C.texture,qt=Ot.format,Bt=Ot.type;if(qt!==je&&yt.convert(qt)!==z.getParameter(z.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const Vt=Bt===hs&&(tt.has("EXT_color_buffer_half_float")||ct.isWebGL2&&tt.has("EXT_color_buffer_float"));if(Bt!==xn&&yt.convert(Bt)!==z.getParameter(z.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Bt===Dn&&(ct.isWebGL2||tt.has("OES_texture_float")||tt.has("WEBGL_color_buffer_float")))&&!Vt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=C.width-$&&K>=0&&K<=C.height-Y&&z.readPixels(V,K,$,Y,yt.convert(qt),yt.convert(Bt),vt)}finally{const Ot=T!==null?_t.get(T).__webglFramebuffer:null;Q.bindFramebuffer(z.FRAMEBUFFER,Ot)}}},this.copyFramebufferToTexture=function(C,V,K=0){const $=Math.pow(2,-K),Y=Math.floor(V.image.width*$),vt=Math.floor(V.image.height*$);R.setTexture2D(V,0),z.copyTexSubImage2D(z.TEXTURE_2D,K,0,0,C.x,C.y,Y,vt),Q.unbindTexture()},this.copyTextureToTexture=function(C,V,K,$=0){const Y=V.image.width,vt=V.image.height,Tt=yt.convert(K.format),It=yt.convert(K.type);R.setTexture2D(K,0),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,K.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,K.unpackAlignment),V.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,$,C.x,C.y,Y,vt,Tt,It,V.image.data):V.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,$,C.x,C.y,V.mipmaps[0].width,V.mipmaps[0].height,Tt,V.mipmaps[0].data):z.texSubImage2D(z.TEXTURE_2D,$,C.x,C.y,Tt,It,V.image),$===0&&K.generateMipmaps&&z.generateMipmap(z.TEXTURE_2D),Q.unbindTexture()},this.copyTextureToTexture3D=function(C,V,K,$,Y=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const vt=C.max.x-C.min.x+1,Tt=C.max.y-C.min.y+1,It=C.max.z-C.min.z+1,Ot=yt.convert($.format),qt=yt.convert($.type);let Bt;if($.isData3DTexture)R.setTexture3D($,0),Bt=z.TEXTURE_3D;else if($.isDataArrayTexture||$.isCompressedArrayTexture)R.setTexture2DArray($,0),Bt=z.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,$.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,$.unpackAlignment);const Vt=z.getParameter(z.UNPACK_ROW_LENGTH),pe=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Fe=z.getParameter(z.UNPACK_SKIP_PIXELS),Se=z.getParameter(z.UNPACK_SKIP_ROWS),cn=z.getParameter(z.UNPACK_SKIP_IMAGES),ce=K.isCompressedTexture?K.mipmaps[Y]:K.image;z.pixelStorei(z.UNPACK_ROW_LENGTH,ce.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ce.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,C.min.x),z.pixelStorei(z.UNPACK_SKIP_ROWS,C.min.y),z.pixelStorei(z.UNPACK_SKIP_IMAGES,C.min.z),K.isDataTexture||K.isData3DTexture?z.texSubImage3D(Bt,Y,V.x,V.y,V.z,vt,Tt,It,Ot,qt,ce.data):K.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),z.compressedTexSubImage3D(Bt,Y,V.x,V.y,V.z,vt,Tt,It,Ot,ce.data)):z.texSubImage3D(Bt,Y,V.x,V.y,V.z,vt,Tt,It,Ot,qt,ce),z.pixelStorei(z.UNPACK_ROW_LENGTH,Vt),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,pe),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Fe),z.pixelStorei(z.UNPACK_SKIP_ROWS,Se),z.pixelStorei(z.UNPACK_SKIP_IMAGES,cn),Y===0&&$.generateMipmaps&&z.generateMipmap(Bt),Q.unbindTexture()},this.initTexture=function(C){C.isCubeTexture?R.setTextureCube(C,0):C.isData3DTexture?R.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?R.setTexture2DArray(C,0):R.setTexture2D(C,0),Q.unbindTexture()},this.resetState=function(){b=0,S=0,T=null,Q.reset(),Xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===La?"display-p3":"srgb",e.unpackColorSpace=ne.workingColorSpace===lr?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===me?ni:ch}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===ni?me:Mn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}}class im extends Lh{}im.prototype.isWebGL1Renderer=!0;class Ua{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Nt(t),this.near=e,this.far=n}clone(){return new Ua(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class sm extends xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}}class ya extends _e{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const wi=new te,_c=new te,Bs=[],vc=new oi,rm=new te,Zi=new ve,Qi=new ci;class ur extends ve{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ya(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,rm)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new oi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,wi),vc.copy(t.boundingBox).applyMatrix4(wi),this.boundingBox.union(vc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ci),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,wi),Qi.copy(t.boundingSphere).applyMatrix4(wi),this.boundingSphere.union(Qi)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Zi.geometry=this.geometry,Zi.material=this.material,Zi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qi.copy(this.boundingSphere),Qi.applyMatrix4(n),t.ray.intersectsSphere(Qi)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,wi),_c.multiplyMatrices(n,wi),Zi.matrixWorld=_c,Zi.raycast(t,Bs);for(let a=0,o=Bs.length;a<o;a++){const c=Bs[a];c.instanceId=r,c.object=this,e.push(c)}Bs.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ya(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}}class Ph extends Sn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Mc=new I,yc=new I,bc=new te,$r=new Na,Hs=new ci;class am extends xe{constructor(t=new de,e=new Ph){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Mc.fromBufferAttribute(e,i-1),yc.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Mc.distanceTo(yc);t.setAttribute("lineDistance",new Jt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Hs.copy(n.boundingSphere),Hs.applyMatrix4(i),Hs.radius+=r,t.ray.intersectsSphere(Hs)===!1)return;bc.copy(i).invert(),$r.copy(t.ray).applyMatrix4(bc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,h=new I,l=new I,u=new I,f=new I,d=this.isLineSegments?2:1,x=n.index,m=n.attributes.position;if(x!==null){const p=Math.max(0,a.start),v=Math.min(x.count,a.start+a.count);for(let _=p,M=v-1;_<M;_+=d){const b=x.getX(_),S=x.getX(_+1);if(h.fromBufferAttribute(m,b),l.fromBufferAttribute(m,S),$r.distanceSqToSegment(h,l,f,u)>c)continue;f.applyMatrix4(this.matrixWorld);const P=t.ray.origin.distanceTo(f);P<t.near||P>t.far||e.push({distance:P,point:u.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}else{const p=Math.max(0,a.start),v=Math.min(m.count,a.start+a.count);for(let _=p,M=v-1;_<M;_+=d){if(h.fromBufferAttribute(m,_),l.fromBufferAttribute(m,_+1),$r.distanceSqToSegment(h,l,f,u)>c)continue;f.applyMatrix4(this.matrixWorld);const S=t.ray.origin.distanceTo(f);S<t.near||S>t.far||e.push({distance:S,point:u.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}const Sc=new I,Ec=new I;class om extends am{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Sc.fromBufferAttribute(e,i),Ec.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Sc.distanceTo(Ec);t.setAttribute("lineDistance",new Jt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Nh extends Sn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Tc=new te,ba=new Na,Gs=new ci,Vs=new I;class cm extends xe{constructor(t=new de,e=new Nh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Gs.copy(n.boundingSphere),Gs.applyMatrix4(i),Gs.radius+=r,t.ray.intersectsSphere(Gs)===!1)return;Tc.copy(i).invert(),ba.copy(t.ray).applyMatrix4(Tc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,h=n.index,u=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let x=f,g=d;x<g;x++){const m=h.getX(x);Vs.fromBufferAttribute(u,m),wc(Vs,m,c,i,t,e,this)}}else{const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let x=f,g=d;x<g;x++)Vs.fromBufferAttribute(u,x),wc(Vs,x,c,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function wc(s,t,e,n,i,r,a){const o=ba.distanceSqToPoint(s);if(o<e){const c=new I;ba.closestPointToPoint(s,c),c.applyMatrix4(n);const h=i.ray.origin.distanceTo(c);if(h<i.near||h>i.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,object:a})}}class za extends ze{constructor(t,e,n,i,r,a,o,c,h){super(t,e,n,i,r,a,o,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class on{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,c=r-1,h;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),h=n[i]-a,h<0)o=i+1;else if(h>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(r-1);const l=n[i],f=n[i+1]-l,d=(a-l)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),c=e||(a.isVector2?new lt:new I);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new I,i=[],r=[],a=[],o=new I,c=new te;for(let d=0;d<=t;d++){const x=d/t;i[d]=this.getTangentAt(x,new I)}r[0]=new I,a[0]=new I;let h=Number.MAX_VALUE;const l=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);l<=h&&(h=l,n.set(1,0,0)),u<=h&&(h=u,n.set(0,1,0)),f<=h&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();const x=Math.acos(we(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,x))}a[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(we(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(i[x],d*x)),a[x].crossVectors(i[x],r[x])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Oa extends on{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e){const n=e||new lt,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const l=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=h-this.aY;c=f*l-d*u+this.aX,h=f*u+d*l+this.aY}return n.set(c,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class hm extends Oa{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Fa(){let s=0,t=0,e=0,n=0;function i(r,a,o,c){s=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,h){i(a,o,h*(o-r),h*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,h,l,u){let f=(a-r)/h-(o-r)/(h+l)+(o-a)/l,d=(o-a)/l-(c-a)/(l+u)+(c-o)/u;f*=l,d*=l,i(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+n*o}}}const Ws=new I,Jr=new Fa,Zr=new Fa,Qr=new Fa;class lm extends on{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new I){const n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let h,l;this.closed||o>0?h=i[(o-1)%r]:(Ws.subVectors(i[0],i[1]).add(i[0]),h=Ws);const u=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?l=i[(o+2)%r]:(Ws.subVectors(i[r-1],i[r-2]).add(i[r-1]),l=Ws),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let x=Math.pow(h.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(l),d);g<1e-4&&(g=1),x<1e-4&&(x=g),m<1e-4&&(m=g),Jr.initNonuniformCatmullRom(h.x,u.x,f.x,l.x,x,g,m),Zr.initNonuniformCatmullRom(h.y,u.y,f.y,l.y,x,g,m),Qr.initNonuniformCatmullRom(h.z,u.z,f.z,l.z,x,g,m)}else this.curveType==="catmullrom"&&(Jr.initCatmullRom(h.x,u.x,f.x,l.x,this.tension),Zr.initCatmullRom(h.y,u.y,f.y,l.y,this.tension),Qr.initCatmullRom(h.z,u.z,f.z,l.z,this.tension));return n.set(Jr.calc(c),Zr.calc(c),Qr.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new I().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Ac(s,t,e,n,i){const r=(n-t)*.5,a=(i-e)*.5,o=s*s,c=s*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*s+e}function fm(s,t){const e=1-s;return e*e*t}function um(s,t){return 2*(1-s)*s*t}function dm(s,t){return s*s*t}function as(s,t,e,n){return fm(s,t)+um(s,e)+dm(s,n)}function pm(s,t){const e=1-s;return e*e*e*t}function mm(s,t){const e=1-s;return 3*e*e*s*t}function gm(s,t){return 3*(1-s)*s*s*t}function xm(s,t){return s*s*s*t}function os(s,t,e,n,i){return pm(s,t)+mm(s,e)+gm(s,n)+xm(s,i)}class Dh extends on{constructor(t=new lt,e=new lt,n=new lt,i=new lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new lt){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(os(t,i.x,r.x,a.x,o.x),os(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class _m extends on{constructor(t=new I,e=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new I){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(os(t,i.x,r.x,a.x,o.x),os(t,i.y,r.y,a.y,o.y),os(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ih extends on{constructor(t=new lt,e=new lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new lt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class vm extends on{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Uh extends on{constructor(t=new lt,e=new lt,n=new lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new lt){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(as(t,i.x,r.x,a.x),as(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Mm extends on{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(as(t,i.x,r.x,a.x),as(t,i.y,r.y,a.y),as(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class zh extends on{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new lt){const n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,c=i[a===0?a:a-1],h=i[a],l=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Ac(o,c.x,h.x,l.x,u.x),Ac(o,c.y,h.y,l.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new lt().fromArray(i))}return this}}var Sa=Object.freeze({__proto__:null,ArcCurve:hm,CatmullRomCurve3:lm,CubicBezierCurve:Dh,CubicBezierCurve3:_m,EllipseCurve:Oa,LineCurve:Ih,LineCurve3:vm,QuadraticBezierCurve:Uh,QuadraticBezierCurve3:Mm,SplineCurve:zh});class ym extends on{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sa[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const a=i[r]-n,o=this.curves[r],c=o.getLength(),h=c===0?0:1-a/c;return o.getPointAt(h,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let h=0;h<c.length;h++){const l=c[h];n&&n.equals(l)||(e.push(l),n=l)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Sa[i.type]().fromJSON(i))}return this}}class Ea extends ym{constructor(t){super(),this.type="Path",this.currentPoint=new lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Ih(this.currentPoint.clone(),new lt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new Uh(this.currentPoint.clone(),new lt(t,e),new lt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){const o=new Dh(this.currentPoint.clone(),new lt(t,e),new lt(n,i),new lt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new zh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,c){const h=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(t+h,e+l,n,i,r,a,o,c),this}absellipse(t,e,n,i,r,a,o,c){const h=new Oa(t,e,n,i,r,a,o,c);if(this.curves.length>0){const u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);const l=h.getPoint(1);return this.currentPoint.copy(l),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ka extends de{constructor(t=[new lt(0,-.5),new lt(.5,0),new lt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=we(i,0,Math.PI*2);const r=[],a=[],o=[],c=[],h=[],l=1/e,u=new I,f=new lt,d=new I,x=new I,g=new I;let m=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(g.x,g.y,g.z);break;default:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.x+=g.x,d.y+=g.y,d.z+=g.z,d.normalize(),c.push(d.x,d.y,d.z),g.copy(x)}for(let v=0;v<=e;v++){const _=n+v*l*i,M=Math.sin(_),b=Math.cos(_);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*M,u.y=t[S].y,u.z=t[S].x*b,a.push(u.x,u.y,u.z),f.x=v/e,f.y=S/(t.length-1),o.push(f.x,f.y);const T=c[3*S+0]*M,P=c[3*S+1],E=c[3*S+0]*b;h.push(T,P,E)}}for(let v=0;v<e;v++)for(let _=0;_<t.length-1;_++){const M=_+v*t.length,b=M,S=M+t.length,T=M+t.length+1,P=M+1;r.push(b,S,P),r.push(T,P,S)}this.setIndex(r),this.setAttribute("position",new Jt(a,3)),this.setAttribute("uv",new Jt(o,2)),this.setAttribute("normal",new Jt(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ka(t.points,t.segments,t.phiStart,t.phiLength)}}class ls extends ka{constructor(t=1,e=1,n=4,i=8){const r=new Ea;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new ls(t.radius,t.length,t.capSegments,t.radialSegments)}}class en extends de{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const h=this;i=Math.floor(i),r=Math.floor(r);const l=[],u=[],f=[],d=[];let x=0;const g=[],m=n/2;let p=0;v(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(l),this.setAttribute("position",new Jt(u,3)),this.setAttribute("normal",new Jt(f,3)),this.setAttribute("uv",new Jt(d,2));function v(){const M=new I,b=new I;let S=0;const T=(e-t)/n;for(let P=0;P<=r;P++){const E=[],y=P/r,L=y*(e-t)+t;for(let U=0;U<=i;U++){const O=U/i,A=O*c+o,N=Math.sin(A),B=Math.cos(A);b.x=L*N,b.y=-y*n+m,b.z=L*B,u.push(b.x,b.y,b.z),M.set(N,T,B).normalize(),f.push(M.x,M.y,M.z),d.push(O,1-y),E.push(x++)}g.push(E)}for(let P=0;P<i;P++)for(let E=0;E<r;E++){const y=g[E][P],L=g[E+1][P],U=g[E+1][P+1],O=g[E][P+1];l.push(y,L,O),l.push(L,U,O),S+=6}h.addGroup(p,S,0),p+=S}function _(M){const b=x,S=new lt,T=new I;let P=0;const E=M===!0?t:e,y=M===!0?1:-1;for(let U=1;U<=i;U++)u.push(0,m*y,0),f.push(0,y,0),d.push(.5,.5),x++;const L=x;for(let U=0;U<=i;U++){const A=U/i*c+o,N=Math.cos(A),B=Math.sin(A);T.x=E*B,T.y=m*y,T.z=E*N,u.push(T.x,T.y,T.z),f.push(0,y,0),S.x=N*.5+.5,S.y=B*.5*y+.5,d.push(S.x,S.y),x++}for(let U=0;U<i;U++){const O=b+U,A=L+U;M===!0?l.push(A,A+1,O):l.push(A+1,A,O),P+=3}h.addGroup(p,P,M===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new en(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class fs extends en{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new fs(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ba extends de{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],a=[];o(i),h(n),l(),this.setAttribute("position",new Jt(r,3)),this.setAttribute("normal",new Jt(r.slice(),3)),this.setAttribute("uv",new Jt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const _=new I,M=new I,b=new I;for(let S=0;S<e.length;S+=3)d(e[S+0],_),d(e[S+1],M),d(e[S+2],b),c(_,M,b,v)}function c(v,_,M,b){const S=b+1,T=[];for(let P=0;P<=S;P++){T[P]=[];const E=v.clone().lerp(M,P/S),y=_.clone().lerp(M,P/S),L=S-P;for(let U=0;U<=L;U++)U===0&&P===S?T[P][U]=E:T[P][U]=E.clone().lerp(y,U/L)}for(let P=0;P<S;P++)for(let E=0;E<2*(S-P)-1;E++){const y=Math.floor(E/2);E%2===0?(f(T[P][y+1]),f(T[P+1][y]),f(T[P][y])):(f(T[P][y+1]),f(T[P+1][y+1]),f(T[P+1][y]))}}function h(v){const _=new I;for(let M=0;M<r.length;M+=3)_.x=r[M+0],_.y=r[M+1],_.z=r[M+2],_.normalize().multiplyScalar(v),r[M+0]=_.x,r[M+1]=_.y,r[M+2]=_.z}function l(){const v=new I;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];const M=m(v)/2/Math.PI+.5,b=p(v)/Math.PI+.5;a.push(M,1-b)}x(),u()}function u(){for(let v=0;v<a.length;v+=6){const _=a[v+0],M=a[v+2],b=a[v+4],S=Math.max(_,M,b),T=Math.min(_,M,b);S>.9&&T<.1&&(_<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),b<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,_){const M=v*3;_.x=t[M+0],_.y=t[M+1],_.z=t[M+2]}function x(){const v=new I,_=new I,M=new I,b=new I,S=new lt,T=new lt,P=new lt;for(let E=0,y=0;E<r.length;E+=9,y+=6){v.set(r[E+0],r[E+1],r[E+2]),_.set(r[E+3],r[E+4],r[E+5]),M.set(r[E+6],r[E+7],r[E+8]),S.set(a[y+0],a[y+1]),T.set(a[y+2],a[y+3]),P.set(a[y+4],a[y+5]),b.copy(v).add(_).add(M).divideScalar(3);const L=m(b);g(S,y+0,v,L),g(T,y+2,_,L),g(P,y+4,M,L)}}function g(v,_,M,b){b<0&&v.x===1&&(a[_]=v.x-1),M.x===0&&M.z===0&&(a[_]=b/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ba(t.vertices,t.indices,t.radius,t.details)}}class Oh extends Ea{constructor(t){super(t),this.uuid=Vi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Ea().fromJSON(i))}return this}}const bm={triangulate:function(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=Fh(s,0,i,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,h,l,u,f,d;if(n&&(r=Am(s,t,r,e)),s.length>80*e){o=h=s[0],c=l=s[1];for(let x=e;x<i;x+=e)u=s[x],f=s[x+1],u<o&&(o=u),f<c&&(c=f),u>h&&(h=u),f>l&&(l=f);d=Math.max(h-o,l-c),d=d!==0?32767/d:0}return us(r,a,e,o,c,d,0),a}};function Fh(s,t,e,n,i){let r,a;if(i===Fm(s,t,e,n)>0)for(r=t;r<e;r+=n)a=Rc(r,s[r],s[r+1],a);else for(r=e-n;r>=t;r-=n)a=Rc(r,s[r],s[r+1],a);return a&&dr(a,a.next)&&(ps(a),a=a.next),a}function si(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(dr(e,e.next)||he(e.prev,e,e.next)===0)){if(ps(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function us(s,t,e,n,i,r,a){if(!s)return;!a&&r&&Nm(s,n,i,r);let o=s,c,h;for(;s.prev!==s.next;){if(c=s.prev,h=s.next,r?Em(s,n,i,r):Sm(s)){t.push(c.i/e|0),t.push(s.i/e|0),t.push(h.i/e|0),ps(s),s=h.next,o=h.next;continue}if(s=h,s===o){a?a===1?(s=Tm(si(s),t,e),us(s,t,e,n,i,r,2)):a===2&&wm(s,t,e,n,i,r):us(si(s),t,e,n,i,r,1);break}}}function Sm(s){const t=s.prev,e=s,n=s.next;if(he(t,e,n)>=0)return!1;const i=t.x,r=e.x,a=n.x,o=t.y,c=e.y,h=n.y,l=i<r?i<a?i:a:r<a?r:a,u=o<c?o<h?o:h:c<h?c:h,f=i>r?i>a?i:a:r>a?r:a,d=o>c?o>h?o:h:c>h?c:h;let x=n.next;for(;x!==t;){if(x.x>=l&&x.x<=f&&x.y>=u&&x.y<=d&&Ci(i,o,r,c,a,h,x.x,x.y)&&he(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Em(s,t,e,n){const i=s.prev,r=s,a=s.next;if(he(i,r,a)>=0)return!1;const o=i.x,c=r.x,h=a.x,l=i.y,u=r.y,f=a.y,d=o<c?o<h?o:h:c<h?c:h,x=l<u?l<f?l:f:u<f?u:f,g=o>c?o>h?o:h:c>h?c:h,m=l>u?l>f?l:f:u>f?u:f,p=Ta(d,x,t,e,n),v=Ta(g,m,t,e,n);let _=s.prevZ,M=s.nextZ;for(;_&&_.z>=p&&M&&M.z<=v;){if(_.x>=d&&_.x<=g&&_.y>=x&&_.y<=m&&_!==i&&_!==a&&Ci(o,l,c,u,h,f,_.x,_.y)&&he(_.prev,_,_.next)>=0||(_=_.prevZ,M.x>=d&&M.x<=g&&M.y>=x&&M.y<=m&&M!==i&&M!==a&&Ci(o,l,c,u,h,f,M.x,M.y)&&he(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=g&&_.y>=x&&_.y<=m&&_!==i&&_!==a&&Ci(o,l,c,u,h,f,_.x,_.y)&&he(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;M&&M.z<=v;){if(M.x>=d&&M.x<=g&&M.y>=x&&M.y<=m&&M!==i&&M!==a&&Ci(o,l,c,u,h,f,M.x,M.y)&&he(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Tm(s,t,e){let n=s;do{const i=n.prev,r=n.next.next;!dr(i,r)&&kh(i,n,n.next,r)&&ds(i,r)&&ds(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),ps(n),ps(n.next),n=s=r),n=n.next}while(n!==s);return si(n)}function wm(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Um(a,o)){let c=Bh(a,o);a=si(a,a.next),c=si(c,c.next),us(a,t,e,n,i,r,0),us(c,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function Am(s,t,e,n){const i=[];let r,a,o,c,h;for(r=0,a=t.length;r<a;r++)o=t[r]*n,c=r<a-1?t[r+1]*n:s.length,h=Fh(s,o,c,n,!1),h===h.next&&(h.steiner=!0),i.push(Im(h));for(i.sort(Rm),r=0;r<i.length;r++)e=Cm(i[r],e);return e}function Rm(s,t){return s.x-t.x}function Cm(s,t){const e=Lm(s,t);if(!e)return t;const n=Bh(e,s);return si(n,n.next),si(e,e.next)}function Lm(s,t){let e=t,n=-1/0,i;const r=s.x,a=s.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const f=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,i=e.x<e.next.x?e:e.next,f===r))return i}e=e.next}while(e!==t);if(!i)return null;const o=i,c=i.x,h=i.y;let l=1/0,u;e=i;do r>=e.x&&e.x>=c&&r!==e.x&&Ci(a<h?r:n,a,c,h,a<h?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),ds(e,s)&&(u<l||u===l&&(e.x>i.x||e.x===i.x&&Pm(i,e)))&&(i=e,l=u)),e=e.next;while(e!==o);return i}function Pm(s,t){return he(s.prev,s,t.prev)<0&&he(t.next,s,s.next)<0}function Nm(s,t,e,n){let i=s;do i.z===0&&(i.z=Ta(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Dm(i)}function Dm(s){let t,e,n,i,r,a,o,c,h=1;do{for(e=s,s=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<h&&(o++,n=n.nextZ,!!n);t++);for(c=h;o>0||c>0&&n;)o!==0&&(c===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,o--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,h*=2}while(a>1);return s}function Ta(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Im(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Ci(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function Um(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!zm(s,t)&&(ds(s,t)&&ds(t,s)&&Om(s,t)&&(he(s.prev,s,t.prev)||he(s,t.prev,t))||dr(s,t)&&he(s.prev,s,s.next)>0&&he(t.prev,t,t.next)>0)}function he(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function dr(s,t){return s.x===t.x&&s.y===t.y}function kh(s,t,e,n){const i=qs(he(s,t,e)),r=qs(he(s,t,n)),a=qs(he(e,n,s)),o=qs(he(e,n,t));return!!(i!==r&&a!==o||i===0&&Xs(s,e,t)||r===0&&Xs(s,n,t)||a===0&&Xs(e,s,n)||o===0&&Xs(e,t,n))}function Xs(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function qs(s){return s>0?1:s<0?-1:0}function zm(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&kh(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function ds(s,t){return he(s.prev,s,s.next)<0?he(s,t,s.next)>=0&&he(s,s.prev,t)>=0:he(s,t,s.prev)<0||he(s,s.next,t)<0}function Om(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Bh(s,t){const e=new wa(s.i,s.x,s.y),n=new wa(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Rc(s,t,e,n){const i=new wa(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ps(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function wa(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Fm(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}class Ni{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return Ni.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];Cc(t),Lc(n,t);let a=t.length;e.forEach(Cc);for(let c=0;c<e.length;c++)i.push(a),a+=e[c].length,Lc(n,e[c]);const o=bm.triangulate(n,i);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function Cc(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Lc(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class Ha extends de{constructor(t=new Oh([new lt(.5,.5),new lt(-.5,.5),new lt(-.5,-.5),new lt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let o=0,c=t.length;o<c;o++){const h=t[o];a(h)}this.setAttribute("position",new Jt(i,3)),this.setAttribute("uv",new Jt(r,2)),this.computeVertexNormals();function a(o){const c=[],h=e.curveSegments!==void 0?e.curveSegments:12,l=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:d-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:km;let _,M=!1,b,S,T,P;p&&(_=p.getSpacedPoints(l),M=!0,f=!1,b=p.computeFrenetFrames(l,!1),S=new I,T=new I,P=new I),f||(m=0,d=0,x=0,g=0);const E=o.extractPoints(h);let y=E.shape;const L=E.holes;if(!Ni.isClockWise(y)){y=y.reverse();for(let z=0,ht=L.length;z<ht;z++){const tt=L[z];Ni.isClockWise(tt)&&(L[z]=tt.reverse())}}const O=Ni.triangulateShape(y,L),A=y;for(let z=0,ht=L.length;z<ht;z++){const tt=L[z];y=y.concat(tt)}function N(z,ht,tt){return ht||console.error("THREE.ExtrudeGeometry: vec does not exist"),z.clone().addScaledVector(ht,tt)}const B=y.length,q=O.length;function H(z,ht,tt){let ct,Q,wt;const _t=z.x-ht.x,R=z.y-ht.y,w=tt.x-z.x,X=tt.y-z.y,rt=_t*_t+R*R,it=_t*X-R*w;if(Math.abs(it)>Number.EPSILON){const nt=Math.sqrt(rt),bt=Math.sqrt(w*w+X*X),pt=ht.x-R/nt,Mt=ht.y+_t/nt,Lt=tt.x-X/bt,Gt=tt.y+w/bt,st=((Lt-pt)*X-(Gt-Mt)*w)/(_t*X-R*w);ct=pt+_t*st-z.x,Q=Mt+R*st-z.y;const Zt=ct*ct+Q*Q;if(Zt<=2)return new lt(ct,Q);wt=Math.sqrt(Zt/2)}else{let nt=!1;_t>Number.EPSILON?w>Number.EPSILON&&(nt=!0):_t<-Number.EPSILON?w<-Number.EPSILON&&(nt=!0):Math.sign(R)===Math.sign(X)&&(nt=!0),nt?(ct=-R,Q=_t,wt=Math.sqrt(rt)):(ct=_t,Q=R,wt=Math.sqrt(rt/2))}return new lt(ct/wt,Q/wt)}const k=[];for(let z=0,ht=A.length,tt=ht-1,ct=z+1;z<ht;z++,tt++,ct++)tt===ht&&(tt=0),ct===ht&&(ct=0),k[z]=H(A[z],A[tt],A[ct]);const W=[];let j,et=k.concat();for(let z=0,ht=L.length;z<ht;z++){const tt=L[z];j=[];for(let ct=0,Q=tt.length,wt=Q-1,_t=ct+1;ct<Q;ct++,wt++,_t++)wt===Q&&(wt=0),_t===Q&&(_t=0),j[ct]=H(tt[ct],tt[wt],tt[_t]);W.push(j),et=et.concat(j)}for(let z=0;z<m;z++){const ht=z/m,tt=d*Math.cos(ht*Math.PI/2),ct=x*Math.sin(ht*Math.PI/2)+g;for(let Q=0,wt=A.length;Q<wt;Q++){const _t=N(A[Q],k[Q],ct);ot(_t.x,_t.y,-tt)}for(let Q=0,wt=L.length;Q<wt;Q++){const _t=L[Q];j=W[Q];for(let R=0,w=_t.length;R<w;R++){const X=N(_t[R],j[R],ct);ot(X.x,X.y,-tt)}}}const G=x+g;for(let z=0;z<B;z++){const ht=f?N(y[z],et[z],G):y[z];M?(T.copy(b.normals[0]).multiplyScalar(ht.x),S.copy(b.binormals[0]).multiplyScalar(ht.y),P.copy(_[0]).add(T).add(S),ot(P.x,P.y,P.z)):ot(ht.x,ht.y,0)}for(let z=1;z<=l;z++)for(let ht=0;ht<B;ht++){const tt=f?N(y[ht],et[ht],G):y[ht];M?(T.copy(b.normals[z]).multiplyScalar(tt.x),S.copy(b.binormals[z]).multiplyScalar(tt.y),P.copy(_[z]).add(T).add(S),ot(P.x,P.y,P.z)):ot(tt.x,tt.y,u/l*z)}for(let z=m-1;z>=0;z--){const ht=z/m,tt=d*Math.cos(ht*Math.PI/2),ct=x*Math.sin(ht*Math.PI/2)+g;for(let Q=0,wt=A.length;Q<wt;Q++){const _t=N(A[Q],k[Q],ct);ot(_t.x,_t.y,u+tt)}for(let Q=0,wt=L.length;Q<wt;Q++){const _t=L[Q];j=W[Q];for(let R=0,w=_t.length;R<w;R++){const X=N(_t[R],j[R],ct);M?ot(X.x,X.y+_[l-1].y,_[l-1].x+tt):ot(X.x,X.y,u+tt)}}}Z(),at();function Z(){const z=i.length/3;if(f){let ht=0,tt=B*ht;for(let ct=0;ct<q;ct++){const Q=O[ct];Et(Q[2]+tt,Q[1]+tt,Q[0]+tt)}ht=l+m*2,tt=B*ht;for(let ct=0;ct<q;ct++){const Q=O[ct];Et(Q[0]+tt,Q[1]+tt,Q[2]+tt)}}else{for(let ht=0;ht<q;ht++){const tt=O[ht];Et(tt[2],tt[1],tt[0])}for(let ht=0;ht<q;ht++){const tt=O[ht];Et(tt[0]+B*l,tt[1]+B*l,tt[2]+B*l)}}n.addGroup(z,i.length/3-z,0)}function at(){const z=i.length/3;let ht=0;dt(A,ht),ht+=A.length;for(let tt=0,ct=L.length;tt<ct;tt++){const Q=L[tt];dt(Q,ht),ht+=Q.length}n.addGroup(z,i.length/3-z,1)}function dt(z,ht){let tt=z.length;for(;--tt>=0;){const ct=tt;let Q=tt-1;Q<0&&(Q=z.length-1);for(let wt=0,_t=l+m*2;wt<_t;wt++){const R=B*wt,w=B*(wt+1),X=ht+ct+R,rt=ht+Q+R,it=ht+Q+w,nt=ht+ct+w;At(X,rt,it,nt)}}}function ot(z,ht,tt){c.push(z),c.push(ht),c.push(tt)}function Et(z,ht,tt){xt(z),xt(ht),xt(tt);const ct=i.length/3,Q=v.generateTopUV(n,i,ct-3,ct-2,ct-1);Dt(Q[0]),Dt(Q[1]),Dt(Q[2])}function At(z,ht,tt,ct){xt(z),xt(ht),xt(ct),xt(ht),xt(tt),xt(ct);const Q=i.length/3,wt=v.generateSideWallUV(n,i,Q-6,Q-3,Q-2,Q-1);Dt(wt[0]),Dt(wt[1]),Dt(wt[3]),Dt(wt[1]),Dt(wt[2]),Dt(wt[3])}function xt(z){i.push(c[z*3+0]),i.push(c[z*3+1]),i.push(c[z*3+2])}function Dt(z){r.push(z.x),r.push(z.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Bm(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Sa[i.type]().fromJSON(i)),new Ha(n,t.options)}}const km={generateTopUV:function(s,t,e,n,i){const r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],h=t[i*3],l=t[i*3+1];return[new lt(r,a),new lt(o,c),new lt(h,l)]},generateSideWallUV:function(s,t,e,n,i,r){const a=t[e*3],o=t[e*3+1],c=t[e*3+2],h=t[n*3],l=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],x=t[i*3+2],g=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-l)<Math.abs(a-h)?[new lt(a,1-c),new lt(h,1-u),new lt(f,1-x),new lt(g,1-p)]:[new lt(o,1-c),new lt(l,1-u),new lt(d,1-x),new lt(m,1-p)]}};function Bm(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ga extends Ba{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ga(t.radius,t.detail)}}class _n extends de{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let h=0;const l=[],u=new I,f=new I,d=[],x=[],g=[],m=[];for(let p=0;p<=n;p++){const v=[],_=p/n;let M=0;p===0&&a===0?M=.5/e:p===n&&c===Math.PI&&(M=-.5/e);for(let b=0;b<=e;b++){const S=b/e;u.x=-t*Math.cos(i+S*r)*Math.sin(a+_*o),u.y=t*Math.cos(a+_*o),u.z=t*Math.sin(i+S*r)*Math.sin(a+_*o),x.push(u.x,u.y,u.z),f.copy(u).normalize(),g.push(f.x,f.y,f.z),m.push(S+M,1-_),v.push(h++)}l.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){const _=l[p][v+1],M=l[p][v],b=l[p+1][v],S=l[p+1][v+1];(p!==0||a>0)&&d.push(_,M,S),(p!==n-1||c<Math.PI)&&d.push(M,b,S)}this.setIndex(d),this.setAttribute("position",new Jt(x,3)),this.setAttribute("normal",new Jt(g,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ri extends de{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],c=[],h=[],l=new I,u=new I,f=new I;for(let d=0;d<=n;d++)for(let x=0;x<=i;x++){const g=x/i*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(g),u.y=(t+e*Math.cos(m))*Math.sin(g),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),l.x=t*Math.cos(g),l.y=t*Math.sin(g),f.subVectors(u,l).normalize(),c.push(f.x,f.y,f.z),h.push(x/i),h.push(d/n)}for(let d=1;d<=n;d++)for(let x=1;x<=i;x++){const g=(i+1)*d+x-1,m=(i+1)*(d-1)+x-1,p=(i+1)*(d-1)+x,v=(i+1)*d+x;a.push(g,m,v),a.push(m,p,v)}this.setIndex(a),this.setAttribute("position",new Jt(o,3)),this.setAttribute("normal",new Jt(c,3)),this.setAttribute("uv",new Jt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ri(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Hm extends Sn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hr,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Hh extends Sn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Nt(16777215),this.specular=new Nt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hr,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=or,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Zn extends Sn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hr,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=or,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Gh extends xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}}class Gm extends Gh{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ta=new te,Pc=new I,Nc=new I;class Vm{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Da,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Pc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Pc),Nc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Nc),e.updateMatrixWorld(),ta.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ta),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ta)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Wm extends Vm{constructor(){super(new bh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Xm extends Gh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.target=new xe,this.shadow=new Wm}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Aa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Aa);const Ut=(s,t,e)=>s<t?t:s>e?e:s,Pn=(s,t,e)=>s+(t-s)*e,Qt=(s,t,e,n)=>s+(t-s)*(1-Math.exp(-e*n)),Di=(s,t,e)=>s<t?Math.min(t,s+e):Math.max(t,s-e),zn=(s,t)=>{let e=(t-s)%(Math.PI*2);return e>Math.PI?e-=Math.PI*2:e<-Math.PI&&(e+=Math.PI*2),e};function bn(s){let t=s>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const kt=(s,t)=>s[Math.floor(t()*s.length)%s.length];class ts{constructor(t){this.s=t,this.m=new Map,this.stamp=0}key(t,e){return(t+5e3)*2e4+(e+5e3)}add(t,e,n,i,r){const a=this.s;for(let o=Math.floor(e/a),c=Math.floor(i/a);o<=c;o++)for(let h=Math.floor(n/a),l=Math.floor(r/a);h<=l;h++){const u=this.key(o,h);let f=this.m.get(u);f||this.m.set(u,f=[]),f.push(t)}}each(t,e,n,i){const r=this.s,a=++this.stamp;for(let o=Math.floor((t-n)/r),c=Math.floor((t+n)/r);o<=c;o++)for(let h=Math.floor((e-n)/r),l=Math.floor((e+n)/r);h<=l;h++){const u=this.m.get(this.key(o,h));if(u){for(const f of u)if(!(f._st===a&&f._g===this)&&(f._st=a,f._g=this,i(f)))return}}}}const ue={night:{value:0},time:{value:0},tex:{value:null}},Ze=31,ea=new te,es=new I,Ys=new I,Dc=new Yt;class Js{constructor(){this.pos=[],this.nor=[],this.col=[],this.uvl=[],this.idx=[],this.seed=128,this.M=null}get count(){return this.pos.length/3}at(t,e,n,i=0,r=1){return this.M=i===null?null:new te().makeRotationY(i).scale(new I(r,r,r)).setPosition(t,e,n),this}world(){return this.M=null,this}vert(t,e,n,i,r,a,o,c,h,l){return this.M&&(es.set(t,e,n).applyMatrix4(this.M),t=es.x,e=es.y,n=es.z,Ys.set(i,r,a).transformDirection(this.M),i=Ys.x,r=Ys.y,a=Ys.z),this.pos.push(t,e,n),this.nor.push(i*127,r*127,a*127,0),this.col.push(o>>16&255,o>>8&255,o&255,this.seed),this.uvl.push(c,h,l),this.pos.length/3-1}quad(t,e,n,i,r,a=Ze,o=0,c=0,h=1,l=1){const u=e[0]-t[0],f=e[1]-t[1],d=e[2]-t[2],x=i[0]-t[0],g=i[1]-t[1],m=i[2]-t[2];let p=f*m-d*g,v=d*x-u*m,_=u*g-f*x;const M=Math.hypot(p,v,_)||1;p/=M,v/=M,_/=M;const b=this.vert(t[0],t[1],t[2],p,v,_,r,o,c,a);this.vert(e[0],e[1],e[2],p,v,_,r,h,c,a),this.vert(n[0],n[1],n[2],p,v,_,r,h,l,a),this.vert(i[0],i[1],i[2],p,v,_,r,o,l,a),this.idx.push(b,b+1,b+2,b,b+2,b+3)}tri(t,e,n,i,r=Ze,a=[0,0],o=[1,0],c=[.5,1]){const h=e[0]-t[0],l=e[1]-t[1],u=e[2]-t[2],f=n[0]-t[0],d=n[1]-t[1],x=n[2]-t[2];let g=l*x-u*d,m=u*f-h*x,p=h*d-l*f;const v=Math.hypot(g,m,p)||1;g/=v,m/=v,p/=v;const _=this.vert(...t,g,m,p,i,...a,r);this.vert(...e,g,m,p,i,...o,r),this.vert(...n,g,m,p,i,...c,r),this.idx.push(_,_+1,_+2)}box(t,e,n,i,r,a,o,{ang:c=0,tw:h=1,td:l=1,layer:u=Ze,ru:f=1,rv:d=1,top:x=Ze,topColor:g=o}={}){const m=Math.cos(c),p=Math.sin(c),v=(y,L,U)=>[t+y*m+U*p,e+L,n-y*p+U*m],_=i/2,M=a/2,b=_*h,S=M*l,T=Math.max(1,Math.round(f*a/i)),P=[v(-_,0,M),v(_,0,M),v(_,0,-M),v(-_,0,-M)],E=[v(-b,r,S),v(b,r,S),v(b,r,-S),v(-b,r,-S)];for(let y=0;y<4;y++){const L=(y+1)%4;this.quad(P[y],P[L],E[L],E[y],o,u,0,0,u===Ze?1:y%2?T:f,d)}this.quad(E[0],E[1],E[2],E[3],g,x,0,0,i/3,a/3),this.quad(P[3],P[2],P[1],P[0],o)}cyl(t,e,n,i,r,a,o,c,{layer:h=Ze,ru:l=1,rv:u=1,cap:f=!0,a0:d=0}={}){for(let x=0;x<o;x++){const g=d+x/o*6.28318,m=d+(x+1)/o*6.28318,p=Math.cos(g),v=Math.sin(g),_=Math.cos(m),M=Math.sin(m),b=(i-r)/Math.hypot(a,i-r),S=this.vert(t+p*i,e,n-v*i,p,b,-v,c,x/o*l,0,h);this.vert(t+_*i,e,n-M*i,_,b,-M,c,(x+1)/o*l,0,h),this.vert(t+_*r,e+a,n-M*r,_,b,-M,c,(x+1)/o*l,u,h),this.vert(t+p*r,e+a,n-v*r,p,b,-v,c,x/o*l,u,h),this.idx.push(S,S+1,S+2,S,S+2,S+3),f&&r>.01&&this.tri([t,e+a,n],[t+p*r,e+a,n-v*r],[t+_*r,e+a,n-M*r],c)}}beam(t,e,n,i,r=n){const a=e[0]-t[0],o=e[1]-t[1],c=e[2]-t[2],h=Math.hypot(a,o,c)||1;let l=-c,u=a;const f=Math.hypot(l,u);f<1e-4?(l=1,u=0):(l/=f,u/=f);const d=a/h,x=o/h,g=c/h,m=-u*x,p=u*d-l*g,v=l*x,_=n/2,M=r/2,b=p<0?-1:1,S=(P,E,y)=>[P[0]+l*_*E+m*M*y*b,P[1]+p*M*y*b,P[2]+u*_*E+v*M*y*b],T=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let P=0;P<4;P++){const E=T[P],y=T[(P+1)%4],L=S(t,...E),U=S(t,...y),O=S(e,...y),A=S(e,...E);b>0?this.quad(U,L,A,O,i):this.quad(L,U,O,A,i)}}geo(t,e,n=0,i=0,r=0,a=1,o=1,c=1,h=0){const l=t.attributes.position,u=t.attributes.normal,f=this.count;ea.makeRotationY(h).scale(es.set(a,o,c)).setPosition(n,i,r),Dc.getNormalMatrix(ea);const d=ea.clone(),x=Dc.clone(),g=new I,m=new I;for(let p=0;p<l.count;p++)g.fromBufferAttribute(l,p).applyMatrix4(d),m.fromBufferAttribute(u,p).applyMatrix3(x).normalize(),this.vert(g.x,g.y,g.z,m.x,m.y,m.z,e,0,0,Ze);if(t.index)for(let p=0;p<t.index.count;p++)this.idx.push(f+t.index.getX(p));else for(let p=0;p<l.count;p++)this.idx.push(f+p)}build(){const t=new de;return t.setAttribute("position",new _e(new Float32Array(this.pos),3)),t.setAttribute("normal",new _e(new Int8Array(this.nor),4,!0)),t.setAttribute("aCol",new _e(new Uint8Array(this.col),4,!0)),t.setAttribute("aUvl",new _e(new Float32Array(this.uvl),3)),t.setIndex(new _e(new Uint32Array(this.idx),1)),t.computeBoundingSphere(),this.pos=this.nor=this.col=this.uvl=this.idx=null,t}}function qm(){const s=new Zn({side:vn});return s.onBeforeCompile=t=>{t.uniforms.uTex=ue.tex,t.uniforms.uNight=ue.night,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aCol; attribute vec3 aUvl; varying vec4 vC; varying vec3 vT;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vC = aCol; vT = aUvl;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2DArray uTex; uniform float uNight; varying vec4 vC; varying vec3 vT; vec4 tx; float lit;`).replace("#include <map_fragment>",`tx = texture(uTex, vec3(vT.xy, floor(vT.z + 0.5)));
        float tint = 1.0 - abs(tx.a - 0.5) * 2.0; lit = smoothstep(0.72, 0.98, tx.a);
        diffuseColor.rgb = mix(tx.rgb, tx.rgb * pow(vC.rgb, vec3(2.2)), tint);`).replace("#include <emissivemap_fragment>",`vec2 cell = floor(vT.xy) + vC.a * 91.7;
        float on = step(0.42, fract(sin(dot(cell, vec2(12.9898, 78.233))) * 43758.5453));
        if ((vT.z > 11.5 && vT.z < 23.5) || vT.z > 31.5) on = 1.0;
        totalEmissiveRadiance += lit * on * uNight * (tx.rgb * 0.7 + vec3(0.62, 0.40, 0.17));`)},s}const J=256,D={SHUT:0,BALC:1,ALU:2,CAGE:3,GLASS:4,OLD:5,ARCH:6,LOGGIA:7,OFFICE:8,HOTEL:9,BLANK:10,VENT:11,CLOTHES:12,ROLL:13,CAFE:14,PHO:15,SOUVENIR:16,WOOD:17,BANK:18,HOME:19,METAL:20,LOBBY:21,COLON:22,OLDFRONT:23,TEMPLE:24,PLASTER:25,TILE:26,TON:27,CONCRETE:28,MURAL:29,STONE:30,LANTERN:32,LAMP:33};class Ym{constructor(t){this.r=bn(t),this.c=this.mk(),this.m=this.mk(),this.rect(0,0,J,J,"#fff",128)}mk(){const t=document.createElement("canvas");return t.width=t.height=J,t.getContext("2d",{willReadFrequently:!0})}rect(t,e,n,i,r,a=0){this.c.fillStyle=r,this.c.fillRect(t,e,n,i),this.m.fillStyle=`rgb(${a},${a},${a})`,this.m.fillRect(t,e,n,i)}shape(t,e,n=0){for(const[i,r]of[[this.c,e],[this.m,`rgb(${n},${n},${n})`]])i.fillStyle=r,i.beginPath(),t(i),i.fill()}shade(t,e,n,i,r,a="0,0,0"){this.c.fillStyle=`rgba(${a},${r})`,this.c.fillRect(t,e,n,i)}grad(t,e,n,i,r,a,o="0,0,0"){const c=this.c.createLinearGradient(0,e,0,e+i);c.addColorStop(0,`rgba(${o},${r})`),c.addColorStop(1,`rgba(${o},${a})`),this.c.fillStyle=c,this.c.fillRect(t,e,n,i)}stains(t=14,e=.09){for(let n=0;n<t;n++){const i=this.r()*J,r=3+this.r()*16,a=30+this.r()*170,o=this.r()<.6?0:this.r()*120;this.grad(i,o,r,a,e*(.5+this.r()),0,"58,48,38")}this.grain(700,.05)}grain(t,e){for(let n=0;n<t;n++)this.c.fillStyle=this.r()<.5?`rgba(0,0,0,${e})`:`rgba(255,255,255,${e})`,this.c.fillRect(this.r()*J,this.r()*J,1+this.r()*3,1+this.r()*3)}glass(t,e,n,i,r=255){this.rect(t,e,n,i,"#4a5a66",r),this.grad(t,e,n,i,.32,0,"190,215,230"),this.c.fillStyle="rgba(255,255,255,.10)",this.c.beginPath(),this.c.moveTo(t,e+i*.7),this.c.lineTo(t+n*.7,e),this.c.lineTo(t+n,e),this.c.lineTo(t,e+i),this.c.fill()}rail(t,e,n="#2c2f33",i=9){this.rect(0,t,J,4,n),this.rect(0,t+e-4,J,5,n);for(let r=3;r<J;r+=i)this.rect(r,t,2,e,n);for(let r=14;r<J;r+=i*4)this.c.strokeStyle=n,this.c.lineWidth=2,this.c.beginPath(),this.c.arc(r,t+e/2,7,0,7),this.c.stroke()}plants(t,e=9){for(let n=0;n<e*7;n++){const i=(n%e+.5)*(J/e)+(this.r()-.5)*26,r=4+this.r()*8,a=t-this.r()*24,o=kt(["#3f6b2f","#557f38","#2f5426","#6d9445"],this.r);this.shape(c=>c.ellipse(i,a,r,r*.6,this.r()*3,0,7),o)}}ac(t,e){this.rect(t,e,44,30,"#d9dad6"),this.shape(n=>n.arc(t+17,e+15,11,0,7),"#8d9190"),this.shape(n=>n.arc(t+17,e+15,4,0,7),"#5d6160"),this.shade(t,e+30,44,7,.25)}}const jm={[D.SHUT](s){for(const t of[36,148]){s.rect(t-8,44,88,168,"#f1ead8"),s.glass(t+18,54,36,146);for(const e of[t-4,t+38]){s.rect(e,52,38,150,"#4d6b52");for(let n=58;n<198;n+=7)s.shade(e+4,n,30,3,.3);s.shade(e+18,52,2,150,.35)}s.rect(t-12,212,96,9,"#e2d8c0")}s.rect(0,0,J,12,"#efe6d0"),s.shade(0,12,J,5,.18),s.stains()},[D.BALC](s){s.rect(60,26,136,206,"#efe7d6"),s.glass(70,36,116,196);for(const t of[70,126])s.rect(t,36,6,196,"#6a4327"),s.rect(t+54,36,6,196,"#6a4327"),s.rect(t,128,60,6,"#6a4327"),s.rect(t,36,60,6,"#6a4327");s.stains(),s.rail(162,84),s.rect(0,246,J,10,"#cfc6b4"),s.plants(168,7)},[D.ALU](s){s.rect(34,50,188,140,"#e9e9e4");for(const t of[40,104,168])s.glass(t,56,50,128);s.rect(26,190,204,8,"#d6d2c6"),s.shade(26,198,204,6,.2),s.ac(186,206),s.rect(0,0,J,8,"#ddd6c6"),s.stains(16,.12)},[D.CAGE](s){s.rect(0,40,J,206,"#4b4a48"),s.glass(26,60,90,180),s.rect(140,70,80,176,"#6b4a30");for(let t=0;t<9;t++){const e=kt(["#d64545","#e8e4da","#3f73b0","#e3b23c","#6aa07a","#d88aa8"],s.r);s.rect(16+t*26,66,20,34+s.r()*30,e)}s.rect(0,60,J,2,"#888");for(let t=0;t<J;t+=16)s.rect(t,40,3,206,"#c9cbc9");for(let t=40;t<250;t+=34)s.rect(0,t,J,3,"#b4b7b5");s.plants(238,8),s.rect(0,244,J,12,"#bfb7a7"),s.stains(8,.12)},[D.GLASS](s){s.rect(0,0,J,J,"#59666e",0);for(const t of[6,90,174])s.glass(t,14,76,150),s.glass(t,172,76,76,0);s.rect(0,0,J,10,"#c6cbcc")},[D.OLD](s){s.rect(82,66,92,118,"#7a5a3c"),s.glass(90,74,34,102),s.glass(132,74,34,102),s.rect(72,184,112,8,"#c9bfa8");for(let t=92;t<168;t+=12)s.rect(t,74,2,102,"#3b3a38");s.stains(26,.17)},[D.ARCH](s){for(const t of[30,146])s.shape(e=>{e.rect(t,84,80,140),e.arc(t+40,86,40,Math.PI,0)},"#efe6cf"),s.shape(e=>{e.rect(t+9,88,62,132),e.arc(t+40,88,31,Math.PI,0)},"#4a5a66",255),s.rect(t+38,58,4,164,"#5e7a5a"),s.rect(t+9,86,62,4,"#5e7a5a"),s.rect(t+9,150,62,4,"#5e7a5a");s.rect(0,0,J,16,"#efe6cf"),s.shade(0,16,J,5,.2),s.rect(0,236,J,10,"#efe6cf"),s.stains(10,.07)},[D.LOGGIA](s){s.rect(18,24,220,190,"#57504a"),s.glass(60,48,60,160),s.glass(136,48,60,160),s.rect(18,24,220,20,"#3d3833");for(let t=22;t<236;t+=17)s.shape(e=>e.ellipse(t+6,214,5,17,0,0,7),"#e8dfca",128);s.rect(12,192,232,8,"#f0e8d6",128),s.rect(12,230,232,12,"#f0e8d6",128),s.stains()},[D.OFFICE](s){s.rect(0,60,J,130,"#d5dadb");for(let t=0;t<4;t++)s.glass(4+t*64,66,58,118);s.rect(0,186,J,6,"#b8bcbc"),s.stains(5,.06)},[D.HOTEL](s){s.rect(30,24,196,208,"#f4f1ea"),s.glass(40,34,84,198),s.glass(132,34,84,198),s.rect(44,36,24,196,"#cdbb94",200),s.rect(190,36,24,196,"#cdbb94",200),s.rect(0,170,J,76,"rgba(150,185,190,.55)",0),s.rect(0,166,J,5,"#dfe3e2"),s.rect(0,246,J,10,"#e8e3d8"),s.stains(5,.05)},[D.BLANK](s){s.rect(0,0,J,J,"#e9e3d8",128),s.stains(18,.075);for(let t=0;t<J;t+=64)s.shade(0,t,J,1,.08)},[D.VENT](s){s.rect(0,0,J,J,"#e9e3d8",128),s.glass(104,92,48,56);for(let t=108;t<150;t+=10)s.rect(t,92,2,56,"#555");s.ac(30,60),s.stains(18,.08)},[D.CLOTHES](s){js(s,"#5d4a44");for(let t=0;t<2;t++)for(let e=14;e<236;e+=15){const n=kt(["#c8453b","#e9dfcf","#2f5d8a","#d9a63a","#3f7a5c","#8e4a7e","#1f1f28","#e58ea0"],s.r),i=46+s.r()*22;s.rect(e,74+t*80,13,i,n,150),s.shade(e,74+t*80,3,i,.25)}s.rect(10,70,236,3,"#ccc"),s.rect(10,150,236,3,"#ccc")},[D.ROLL](s){s.rect(0,0,J,J,"#fff",128),s.rect(12,48,232,208,"#9da4a6");for(let t=52;t<256;t+=9)s.shade(12,t,232,3,.25),s.shade(12,t+4,232,2,.18,"255,255,255");s.rect(112,236,32,6,"#555"),s.c.fillStyle="rgba(40,60,140,.55)",s.c.font="bold 17px Arial",s.c.fillText("KHOAN CẮT BÊ TÔNG",28,128),s.c.fillText("09xx.xxx.xxx",66,148),s.stains(12,.12)},[D.CAFE](s){s.rect(0,0,J,J,"#4a3526",0),s.glass(12,60,136,160),s.glass(162,60,82,190),s.rect(12,220,136,30,"#3a291d");for(const t of[40,84,124])s.shape(e=>e.arc(t,92,8,0,7),"#ffdf9a",255);s.shade(12,60,136,160,.1);for(let t=24;t<140;t+=34)s.rect(t,176,22,4,"#d9b98a"),s.rect(t+9,180,4,40,"#8b6b46");s.plants(226,6)},[D.PHO](s){js(s,"#d8d2bd"),s.rect(10,60,236,60,"#e5dfca",200),s.rect(20,66,90,40,"#b3382c"),s.c.fillStyle="#ffe28a",s.c.font="bold 22px Arial",s.c.fillText("PHỞ BÒ",24,94),s.rect(120,66,60,44,"#f4f0e2"),s.rect(10,150,120,106,"#c9cfd0"),s.shade(10,170,120,3,.25),s.glass(18,118,104,32,200),s.shape(t=>t.ellipse(70,148,30,10,0,0,7),"#aeb4b6");for(const t of[152,196])s.rect(t,176,40,8,"#8c6a42"),s.rect(t+4,184,4,60,"#6d5233"),s.rect(t+32,184,4,60,"#6d5233"),s.rect(t+8,210,18,34,"#c2342c")},[D.SOUVENIR](s){js(s,"#6a2f26");for(let t=0;t<26;t++){const e=18+s.r()*220,n=62+s.r()*66,i=8+s.r()*9;s.shape(r=>r.ellipse(e,n,i,i*1.2,0,0,7),kt(["#d8332b","#e9a52e","#c93f7d","#4f9a55","#3e74b8","#f0d24a"],s.r),255),s.rect(e-1,n+i,2,10,"#d4a02c")}for(let t=0;t<40;t++)s.rect(14+s.r()*220,150+s.r()*90,14,12,kt(["#c9a26b","#a13c30","#e4d6b2","#497a8c","#7a4a2c"],s.r),120)},[D.WOOD](s){s.rect(0,0,J,J,"#fff",128),s.rect(8,44,240,212,"#5a3821");for(let t=0;t<6;t++){const e=12+t*39;s.rect(e,50,36,206,"#744a2a"),s.shade(e+5,60,26,80,.22),s.shade(e+5,150,26,96,.16),s.shade(e+35,50,2,206,.5)}s.stains(8,.12)},[D.BANK](s){s.rect(0,0,J,J,"#2d4f7c",0);for(const t of[8,90,172])s.glass(t,56,76,200);s.rect(126,56,4,200,"#e2e6e8"),s.rect(0,46,J,8,"#e2e6e8")},[D.HOME](s){s.rect(0,0,J,J,"#fff",128),s.rect(26,66,100,190,"#54636b");for(let t=30;t<124;t+=10)s.rect(t,66,3,190,"#8d9a9f");s.rect(26,150,100,5,"#8d9a9f"),s.glass(152,86,76,86);for(let t=156;t<226;t+=11)s.rect(t,86,2,86,"#3f4142");s.rect(140,206,34,24,"#c0392b"),s.stains(20,.15)},[D.METAL](s){js(s,"#3c3a39");for(let t=0;t<90;t++){const e=12+s.r()*224,n=60+s.r()*180,i=8+s.r()*22,r=6+s.r()*26,a=120+s.r()*110|0;s.rect(e,n,i,r,`rgb(${a},${a+4},${a+8})`,110),s.shade(e,n,3,r,.3)}},[D.LOBBY](s){s.rect(0,0,J,J,"#cdb58a",0),s.glass(36,50,86,206),s.glass(134,50,86,206),s.rect(30,44,196,6,"#8a6a34");for(const t of[14,238])s.plants(240,3);s.rect(120,50,16,206,"#8a6a34")},[D.COLON](s){s.rect(0,0,J,J,"#fff",128),s.shape(t=>{t.rect(48,104,160,152),t.arc(128,104,80,Math.PI,0)},"#f0e6cf"),s.shape(t=>{t.rect(62,106,132,150),t.arc(128,106,66,Math.PI,0)},"#4a5a66",255);for(const t of[92,126,160])s.rect(t,44,4,212,"#58704f");s.rect(62,104,132,5,"#58704f");for(let t=0;t<J;t+=32)s.shade(0,t,48,2,.14),s.shade(208,t,48,2,.14);s.stains(8,.08)},[D.OLDFRONT](s){s.rect(0,0,J,J,"#fff",128),s.rect(16,80,224,176,"#4a3020");for(let t=0;t<4;t++)s.rect(20+t*55,84,50,172,t===1?"#241812":"#6b4527",t===1?200:0);s.rect(8,66,240,12,"#3a2618"),s.stains(26,.18)},[D.TEMPLE](s){s.rect(0,0,J,J,"#7b2a1c",0),s.rect(0,0,J,34,"#a8392a");for(let t=8;t<J;t+=24)s.shape(e=>e.arc(t+8,18,7,0,7),"#d9a441");for(let t=0;t<4;t++){const e=8+t*62;s.rect(e,48,54,208,"#5c2015");for(let n=0;n<5;n++)for(let i=0;i<8;i++)s.rect(e+6+n*9,56+i*12,6,9,"#241008",235);s.rect(e+6,164,42,80,"#6f2a1b"),s.shade(e+10,170,34,66,.2)}for(const t of[0,246])s.rect(t,0,10,J,"#8f2f20")},[D.PLASTER](s){s.rect(0,0,J,J,"#fff",128),s.stains(16,.1),s.rect(0,0,J,10,"#eee3c8",128),s.shade(0,10,J,4,.2)},[D.TILE](s){s.rect(0,0,J,J,"#a4553a",128);for(let t=0;t<J;t+=16)for(let e=t/16%2?-8:0;e<J;e+=16){const n=s.r();s.c.fillStyle=`rgb(${190+n*60},${180+n*60},${175+n*60})`,s.c.beginPath(),s.c.rect(e+1,t,14,9),s.c.arc(e+8,t+8,7,0,Math.PI),s.c.fill(),s.shade(e+1,t+13,14,2,.35)}s.stains(12,.14),s.m.fillStyle="rgb(128,128,128)",s.m.fillRect(0,0,J,J)},[D.TON](s){s.rect(0,0,J,J,"#fff",128);for(let t=0;t<J;t+=16)s.shade(t,0,5,J,.22),s.shade(t+7,0,3,J,.35,"255,255,255");for(let t=0;t<16;t++)s.shade(s.r()*J,s.r()*J,20+s.r()*50,8+s.r()*30,.14,"120,60,25")},[D.CONCRETE](s){s.rect(0,0,J,J,"#b9b4aa",128),s.grain(2500,.07);for(let t=0;t<14;t++)s.shape(e=>e.ellipse(s.r()*J,s.r()*J,12+s.r()*34,8+s.r()*24,0,0,7),"rgba(70,66,58,.12)",128)},[D.MURAL](s){s.rect(0,0,J,J,"#a79f90",0);for(let e=0;e<J;e+=22)for(let n=e/22%2?-20:0;n<J;n+=42){const i=140+s.r()*45|0;s.rect(n+1,e+1,40,20,`rgb(${i},${i-6},${i-18})`)}s.shape(e=>{e.rect(36,104,184,152),e.arc(128,104,92,Math.PI,0)},"#e6dcc2"),s.c.save(),s.c.beginPath(),s.c.rect(44,106,168,150),s.c.arc(128,106,84,Math.PI,0),s.c.clip();const t=s.c.createLinearGradient(0,20,0,256);t.addColorStop(0,"#8fb6c2"),t.addColorStop(1,"#f0d9a8"),s.c.fillStyle=t,s.c.fillRect(40,10,180,250);for(let e=0;e<6;e++){const n=44+e*30,i=60+s.r()*70;s.c.fillStyle=kt(["#d9a441","#b5533c","#e0c48a","#7f9b7a","#c98a5a"],s.r),s.c.fillRect(n,226-i,30,i),s.c.fillStyle="#7a3524",s.c.beginPath(),s.c.moveTo(n-2,226-i),s.c.lineTo(n+15,210-i),s.c.lineTo(n+32,226-i),s.c.fill(),s.c.fillStyle="#3b2c22",s.c.fillRect(n+6,200,18,26)}s.c.fillStyle="#8c7a62",s.c.fillRect(40,226,180,30);for(const[e,n]of[[80,"#c0392b"],[128,"#2f5d8a"],[172,"#e9e2d0"]])s.c.fillStyle=n,s.c.fillRect(e-6,206,12,26),s.c.fillStyle="#e8d3a0",s.c.beginPath(),s.c.moveTo(e-13,204),s.c.lineTo(e,192),s.c.lineTo(e+13,204),s.c.fill();s.c.restore()},[D.STONE](s){s.rect(0,0,J,J,"#fff",128);for(let t=0;t<J;t+=32)for(let e=t/32%2?-32:0;e<J;e+=64){const n=200+s.r()*45|0;s.rect(e+1,t+1,62,30,`rgb(${n},${n},${n-6})`,128),s.shade(e,t+30,64,2,.35),s.shade(e,t,2,32,.3)}s.stains(18,.15)},[Ze](s){s.rect(0,0,J,J,"#fff",128)},[D.LANTERN](s){s.rect(0,0,J,J,"#d62a22",255);for(let t=0;t<J;t+=32)s.rect(t,0,5,J,"#e8a23a",255);s.rect(0,0,J,26,"#d9a441"),s.rect(0,230,J,26,"#d9a441")},[D.LAMP](s){s.rect(0,0,J,J,"#fff3d6",255)}};function js(s,t){s.rect(0,0,J,J,"#fff",128),s.rect(8,50,240,206,t,215),s.grad(8,50,240,206,.1,.5),s.rect(8,50,240,6,"#ddd"),s.rect(8,240,240,16,"#8b8173")}function Km(){const t=new Uint8Array(J*J*4*34);for(let n=0;n<34;n++){const i=new Ym(n*31+5);jm[n](i);const r=i.c.getImageData(0,0,J,J).data,a=i.m.getImageData(0,0,J,J).data;for(let o=0;o<J;o++)for(let c=0;c<J;c++){const h=((J-1-o)*J+c)*4,l=(n*J*J+o*J+c)*4;t[l]=r[h],t[l+1]=r[h+1],t[l+2]=r[h+2],t[l+3]=a[h]}}const e=new Pa(t,J,J,34);return e.format=je,e.type=xn,e.colorSpace=me,e.wrapS=e.wrapT=cs,e.minFilter=Oi,e.magFilter=He,e.generateMipmaps=!0,e.anisotropy=4,e.needsUpdate=!0,e}function Xi(s,t,e,n=!0){const i=document.createElement("canvas");i.width=s,i.height=t,e(i.getContext("2d"),s,t);const r=new za(i);return r.colorSpace=me,r.anisotropy=8,n&&(r.wrapS=r.wrapT=cs),r}const Vh=(s,t,e,n,i,r,a=2)=>{for(let o=0;o<n;o++)s.fillStyle=kt(r,i),s.fillRect(i()*t,i()*e,1+i()*a,1+i()*a)},$m=()=>Xi(512,512,(s,t,e)=>{const n=bn(3);s.fillStyle="#6b6a69",s.fillRect(0,0,t,e),Vh(s,t,e,26e3,n,["#5f5e5d","#777674","#6a6967","#828180","#565554"]);for(let i=0;i<7;i++)s.fillStyle=`rgba(40,40,42,${.1+n()*.12})`,s.fillRect(n()*t,n()*e,40+n()*150,30+n()*90);s.strokeStyle="rgba(35,34,34,.4)";for(let i=0;i<9;i++){s.lineWidth=.6+n(),s.beginPath();let r=n()*t,a=n()*e;s.moveTo(r,a);for(let o=0;o<9;o++)s.lineTo(r+=(n()-.5)*60,a+=(n()-.4)*50);s.stroke()}}),Jm=()=>Xi(512,512,(s,t,e)=>{const n=bn(5);s.fillStyle="#7d7870",s.fillRect(0,0,t,e);for(let i=0;i<8;i++)for(let r=0;r<8;r++){const a=150+n()*34;s.fillStyle=`rgb(${a},${a-4},${a-13})`,s.fillRect(r*64+1.5,i*64+1.5,61,61)}Vh(s,t,e,9e3,n,["rgba(60,55,48,.18)","rgba(255,255,255,.12)"],3);for(let i=0;i<26;i++)s.fillStyle="rgba(50,44,36,.09)",s.beginPath(),s.ellipse(n()*t,n()*e,12+n()*40,8+n()*26,n()*3,0,7),s.fill()}),Zm=()=>Xi(512,512,(s,t,e)=>{const n=bn(9);s.fillStyle="#5d7a37",s.fillRect(0,0,t,e);for(let i=0;i<15e3;i++){s.strokeStyle=kt(["#6f8f42","#4e6b2e","#7e9b4c","#59752f","#8a9a55"],n),s.lineWidth=1+n();const r=n()*t,a=n()*e;s.beginPath(),s.moveTo(r,a),s.lineTo(r+(n()-.5)*6,a-3-n()*7),s.stroke()}}),Qm=()=>Xi(256,256,(s,t,e)=>{const n=bn(12);s.clearRect(0,0,t,e);for(let i=0;i<330;i++){const r=n()*6.28,a=Math.pow(n(),.65)*112,o=128+Math.cos(r)*a,c=128+Math.sin(r)*a,h=.62+n()*.5;s.fillStyle=`rgb(${88*h|0},${122*h|0},${50*h|0})`,s.beginPath(),s.ellipse(o,c,5+n()*6,11+n()*9,n()*6.28,0,7),s.fill()}},!1),tg=()=>{const s=Xi(256,256,(t,e,n)=>{const i=t.createImageData(e,n),r=(a,o)=>{let c=0;for(const[h,l,u]of[[1,2,1],[3,1,.6],[2,-3,.5],[5,4,.3],[-4,6,.25],[7,-5,.18]])c+=Math.sin((h*a+l*o)/256*6.28318+h*1.7)*u;return c};for(let a=0;a<n;a++)for(let o=0;o<e;o++){const c=(a*e+o)*4;i.data[c]=128+(r(o+1,a)-r(o-1,a))*160,i.data[c+1]=128+(r(o,a+1)-r(o,a-1))*160,i.data[c+2]=255,i.data[c+3]=255}t.putImageData(i,0,0)});return s.colorSpace=Ge,s},eg=()=>Xi(64,64,s=>{const t=s.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,.35)"),t.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=t,s.fillRect(0,0,64,64)},!1);class ng{constructor(){this.W=4096,this.H=6400,this.cols=16,this.rows=100,this.n=0,this.c=document.createElement("canvas"),this.c.width=this.W,this.c.height=this.H,this.g=this.c.getContext("2d"),this.cache=new Map}add(t,e,n,i){const r=e==="#174a9c"?t+"|phố":t;if(this.cache.has(r))return this.cache.get(r);if(this.n>=this.cols*this.rows)return this.cache.get([...this.cache.keys()][Math.abs(t.length*37)%this.cache.size]);const a=this.n++,o=a%this.cols*256,c=Math.floor(a/this.cols)*64,h=this.g;h.fillStyle=e,h.fillRect(o,c,256,64),i&&(h.strokeStyle=i,h.lineWidth=3,h.strokeRect(o+4,c+4,248,56)),h.fillStyle=n,h.textAlign="center",h.textBaseline="middle";let l=38;const u=p=>h.font=`bold ${p}px "Segoe UI",Arial,sans-serif`;u(l);const f=t.split(" ");let d=[t];if(h.measureText(t).width>330&&f.length>2){const p=Math.ceil(f.length/2);d=[f.slice(0,p).join(" "),f.slice(p).join(" ")],l=27}u(l);const x=Math.max(...d.map(p=>h.measureText(p).width));x>236&&u(l=Math.max(9,l*236/x)),d.forEach((p,v)=>h.fillText(p,o+128,c+34+(v-(d.length-1)/2)*27));const g=1.5,m=[(o+g)/this.W,1-(c+64-g)/this.H,(o+256-g)/this.W,1-(c+g)/this.H];return this.cache.set(r,m),m}flag(){if(this.flagUV)return this.flagUV;const t=this.n++,e=t%this.cols*256,n=Math.floor(t/this.cols)*64,i=this.g;i.fillStyle="#d8211d",i.fillRect(e,n,256,64),i.fillStyle="#ffdf2e",i.beginPath();for(let r=0;r<10;r++){const a=-Math.PI/2+r*Math.PI/5,o=r%2?7.5:19;i.lineTo(e+48+Math.cos(a)*o,n+32+Math.sin(a)*o)}return i.fill(),this.flagUV=[(e+1)/this.W,1-(n+63)/this.H,(e+95)/this.W,1-(n+1)/this.H]}texture(){const t=new za(this.c);return t.colorSpace=me,t.anisotropy=4,t}}const Wt=.16,Cn=128,ig=3.8,sg=3.3,rg=[15126420,14465375,15722192,15328474,13620932,12833752,14926760,14275267,15785902,13219740,15260115,12175792,14198880,16052196],ag=[3107663,10697264,2972300,13208109,8028034,9256799,3833210,14209990],og={"Hàng Bạc":[["VÀNG BẠC GIA TRUYỀN","KIM HOÀN","VÀNG BẠC ĐÁ QUÝ","NỮ TRANG BẠC"],D.BANK],"Hàng Mã":[["ĐỒ MÃ - TRANG TRÍ","ĐÈN LỒNG","HÀNG MÃ GIA TRUYỀN","HOA GIẤY"],D.SOUVENIR],"Hàng Gai":[["LỤA TƠ TẰM","SILK - TAILOR","LỤA VẠN PHÚC","QUÀ LƯU NIỆM"],D.SOUVENIR],"Hàng Đào":[["THỜI TRANG","QUẦN ÁO NAM NỮ","ĐỒNG HỒ","VẢI LỤA"],D.CLOTHES],"Hàng Ngang":[["THỜI TRANG","ÁO KHOÁC","QUẦN ÁO XUẤT KHẨU"],D.CLOTHES],"Hàng Đường":[["Ô MAI GIA TRUYỀN","BÁNH MỨT KẸO","Ô MAI HÀ NỘI"],D.SOUVENIR],"Hàng Thiếc":[["TÔN - INOX","GÒ HÀN","HÀNG THIẾC GIA TRUYỀN","ỐNG KHÓI - MÁNG"],D.METAL],"Lãn Ông":[["THUỐC NAM - THUỐC BẮC","ĐÔNG Y GIA TRUYỀN","DƯỢC LIỆU"],D.WOOD],"Hàng Quạt":[["ĐỒ THỜ - CÂU ĐỐI","CỜ PHƯỚN","KHẢM TRAI"],D.SOUVENIR],"Hàng Chiếu":[["CHIẾU CÓI","DÂY THỪNG - BẠT","BAO BÌ"],D.WOOD],"Hàng Buồm":[["RƯỢU - BÁNH KẸO","Ô MAI","TẠP HÓA"],D.SOUVENIR],"Hàng Trống":[["TRANH HÀNG TRỐNG","GALLERY","THỜI TRANG"],D.CAFE],"Tố Tịch":[["TIỆN GỖ","HOA QUẢ DẦM","ĐỒ GỖ MỸ NGHỆ"],D.WOOD],"Lò Rèn":[["RÈN - CƠ KHÍ","HÀN XÌ","DAO KÉO"],D.METAL],"Thuốc Bắc":[["KHÓA - KIM KHÍ","NGŨ KIM","BẢN LỀ - KHÓA"],D.METAL],"Hàng Da":[["ĐỒ DA","TÚI XÁCH"],D.CLOTHES],"Hàng Đồng":[["ĐỒ ĐỒNG","ĐỒ THỜ BẰNG ĐỒNG"],D.METAL],"Bát Đàn":[["PHỞ GIA TRUYỀN","BÁT ĐĨA"],D.PHO],"Hàng Dầu":[["GIÀY DÉP","GIÀY DA"],D.CLOTHES],"Tạ Hiện":[["BIA HƠI","BIA HƠI HÀ NỘI","NEM CHUA RÁN","BEER CORNER"],D.PHO],"Lương Ngọc Quyến":[["BIA HƠI","LẨU NƯỚNG","CÀ PHÊ TRỨNG"],D.PHO],"Mã Mây":[["TRAVEL - TOUR HẠ LONG","KHÁCH SẠN","SPA - MASSAGE"],D.LOBBY],"Chả Cá":[["CHẢ CÁ","QUÀ LƯU NIỆM"],D.PHO],"Lương Văn Can":[["ĐỒ CHƠI","XE ĐẠP TRẺ EM","KÍNH MẮT"],D.SOUVENIR],"Hàng Cân":[["VĂN PHÒNG PHẨM","IN ẤN - CARD"],D.BANK],"Hàng Khoai":[["GỐM SỨ - BÁT ĐĨA","ĐỒ GIA DỤNG"],D.METAL],"Hàng Nón":[["NÓN LÁ","QUÀ TẶNG"],D.SOUVENIR],"Hàng Lược":[["HOA TẾT","CHẢ CÁ"],D.HOME],"Hàng Điếu":[["BÁNH KẸO","CHÈ - XÔI","CHĂN GA GỐI"],D.PHO],"Cầu Gỗ":[["PHỤ KIỆN TÓC","CÀ PHÊ TRỨNG"],D.CLOTHES],"Đồng Xuân":[["VẢI SỢI","BÁN BUÔN","TẠP HÓA"],D.CLOTHES],"Hàng Giầy":[["XÔI CHÈ","BIA HƠI","HOSTEL"],D.PHO],"Hàng Bè":[["ĂN VẶT","GÀ LUỘC - XÔI"],D.PHO],"Hàng Than":[["BÁNH CỐM","MỨT SEN - CHÈ LAM"],D.SOUVENIR]},cg=[["CÀ PHÊ",D.CAFE],["PHỞ BÒ",D.PHO],["BÚN CHẢ",D.PHO],["TẠP HÓA",D.SOUVENIR],["THỜI TRANG",D.CLOTHES],["NHÀ THUỐC",D.BANK],["SỬA XE MÁY",D.METAL],["GỘI ĐẦU",D.CAFE],["BÁNH MÌ",D.PHO],["KHÁCH SẠN",D.LOBBY],["CƠM BÌNH DÂN",D.PHO],["ĐIỆN THOẠI",D.BANK],["BÚN RIÊU CUA",D.PHO],["CHO THUÊ XE MÁY",D.METAL],["TRÀ CHANH",D.CAFE]],Ic=[["#b3261e","#ffe9a8"],["#1f4f8f","#ffffff"],["#1f6b43","#fff3c4"],["#f3ead2","#8c1f17"],["#2a211c","#e9c46a"],["#e0a526","#5a1510"],["#ffffff","#1c3f77"],["#5b1f3a","#ffd9e6"],["#0f5f66","#ffffff"]],Zs=s=>{let t=0;for(let e=0;e<s.length;e++){const n=s[(e+1)%s.length];t+=s[e][0]*n[1]-n[0]*s[e][1]}return t/2},na=s=>{const t=[];for(let e=0;e<s.length;e+=2)t.push([s[e]/10,s[e+1]/10]);return t};function ia(s,t){const e=s.length,n=[];for(let i=0;i<e;i++){const r=s[(i+e-1)%e],a=s[i],o=s[(i+1)%e];let c=a[0]-r[0],h=a[1]-r[1],l=o[0]-a[0],u=o[1]-a[1];const f=Math.hypot(c,h)||1,d=Math.hypot(l,u)||1;c/=f,h/=f,l/=d,u/=d;const x=-h-u,g=c+l,m=x*x+g*g;if(m<.25)return null;const p=2*t/m;n.push([a[0]+x*p,a[1]+g*p])}for(let i=0;i<e;i++){const r=(i+1)%e;if((n[r][0]-n[i][0])*(s[r][0]-s[i][0])+(n[r][1]-n[i][1])*(s[r][1]-s[i][1])<0)return null}return Zs(n)>.5?n:null}class hg{constructor(t,e){this.map=t,this.scene=e,this.tiles=new Map,this.segs=new ts(10),this.circles=new ts(10),this.roadGrid=new ts(20),this.decks=new ts(20),this.atlas=new ng,this.lamps=[],this.vendors=[],this.wires=[],this.mat=qm()}tile(t,e){const n=Math.floor(t/Cn),i=Math.floor(e/Cn),r=n+","+i;let a=this.tiles.get(r);return a||this.tiles.set(r,a={i:n,j:i,cx:(n+.5)*Cn,cz:(i+.5)*Cn,base:new Js,detail:new Js,mark:new Js,sign:{p:[],n:[],u:[],i:[]},trees:[],parked:[],sitters:[],wires:[]}),a}addSeg(t,e,n,i,r,a=-9){this.segs.add({ax:t,az:e,bx:n,bz:i,h:r,y0:a},Math.min(t,n),Math.min(e,i),Math.max(t,n),Math.max(e,i))}addPoly(t,e){t.forEach((n,i)=>{const r=t[(i+1)%t.length];this.addSeg(n[0],n[1],r[0],r[1],e)})}addCircle(t,e,n,i=3){this.circles.add({x:t,z:e,r:n,h:i},t-n,e-n,t+n,e+n)}async build(t){ue.tex.value=Km(),await t(.12,"Kẻ đường, lát vỉa hè"),this.buildRoadIndex(),this.buildMask(),this.buildGround(),await t(.22,"Dựng 13.000 ngôi nhà");const e=this.map.buildings;for(let n=0;n<e.length;n++)this.building(e[n],n),n%2600===2599&&await t(.22+.38*n/e.length,"Dựng 13.000 ngôi nhà");await t(.62,"Trồng cây, kéo dây điện"),this.streetFurniture()}buildRoadIndex(){const{edges:t,names:e}=this.map;this.edges=t.map((n,i)=>{const r=na(n.p),a=[0];for(let c=1;c<r.length;c++)a.push(a[c-1]+Math.hypot(r[c][0]-r[c-1][0],r[c][1]-r[c-1][1]));const o={id:i,a:n.a,b:n.b,pts:r,cum:a,len:a.at(-1),w:n.w,r:n.r,one:n.o,name:n.n>=0?e[n.n]:"",lanes:n.l,cl:n.cl,cr:n.cr,h:n.h||null};for(let c=1;c<r.length;c++){const h={e:o,a:r[c-1],b:r[c],ha:n.h?n.h[c-1]:0,hb:n.h?n.h[c]:0},l=n.w/2+1;(n.h?this.decks:this.roadGrid).add(h,Math.min(h.a[0],h.b[0])-l,Math.min(h.a[1],h.b[1])-l,Math.max(h.a[0],h.b[0])+l,Math.max(h.a[1],h.b[1])+l)}return o}),this.nodes=this.map.nodes.map(([n,i,r,a])=>({x:n/10,z:i/10,h:r,sig:a,e:[]})),this.edges.forEach(n=>{this.nodes[n.a].e.push(n),n.b!==n.a&&this.nodes[n.b].e.push(n)})}buildMask(){const t=this.map.rect,e=t.x1-t.x0,n=t.z1-t.z0;this.R=t,this.W=e;const i=document.createElement("canvas");i.width=e,i.height=n;const r=i.getContext("2d",{willReadFrequently:!0});r.setTransform(.1,0,0,.1,-t.x0,-t.z0);const a=(f,d)=>{r.fillStyle=d,r.beginPath();for(const x of f){for(let g=0;g<x.length;g+=2)g?r.lineTo(x[g],x[g+1]):r.moveTo(x[0],x[1]);r.closePath()}r.fill("evenodd")};a(this.map.curb,"#0f0"),a(this.map.water,"#f00"),r.globalCompositeOperation="lighter";for(const f of this.map.buildings)a([f.p],"#00f");const o=r.getImageData(0,0,e,n).data;this.mask=new Uint8Array(e*n);for(let f=0;f<e*n;f++)this.mask[f]=(o[f*4]>127?1:0)|(o[f*4+1]>127?2:0)|(o[f*4+2]>127?4:0);const c=1.5,h=document.createElement("canvas");h.width=e*c,h.height=n*c;const l=h.getContext("2d");l.setTransform(c/10,0,0,c/10,-t.x0*c,-t.z0*c);const u=(f,d)=>{l.fillStyle=d,l.beginPath();for(const x of f){for(let g=0;g<x.length;g+=2)g?l.lineTo(x[g],x[g+1]):l.moveTo(x[0],x[1]);l.closePath()}l.fill("evenodd")};l.fillStyle="#d9d3c5",l.fillRect(-1e5,-1e5,3e5,3e5),u(this.map.grass,"#a9c98a"),u(this.map.water,"#7fb2d6"),u(this.map.curb,"#ffffff");for(const f of this.map.buildings)u([f.p],f.k===3?"#c4574a":f.k===1?"#d9b46b":"#c2b8a6");for(const f of Object.values(this.map.landmarks))u([f],"#d0472f");l.lineJoin="round";for(const f of this.map.edges)if(f.h){l.strokeStyle="#f7d9a0",l.lineWidth=f.w*10,l.beginPath();for(let d=0;d<f.p.length;d+=2)l.lineTo(f.p[d],f.p[d+1]);l.stroke()}l.strokeStyle="#444",l.lineWidth=14,l.setLineDash([60,40]),l.beginPath();for(let f=0;f<this.map.rail.length;f+=2)l.lineTo(this.map.rail[f],this.map.rail[f+1]);l.stroke(),l.setLineDash([]),this.mapCanvas=h,this.mapScale=c}bit(t,e){const n=Math.floor(t-this.R.x0),i=Math.floor(e-this.R.z0);return n<0||i<0||n>=this.W||i>=this.R.z1-this.R.z0?0:this.mask[i*this.W+n]}isWater(t,e){return(this.bit(t,e)&1)===1}onRoad(t,e){if(!(this.bit(t,e)&2)&&!(this.bit(t+1,e)&2)&&!(this.bit(t-1,e)&2)&&!(this.bit(t,e+1)&2)&&!(this.bit(t,e-1)&2))return!1;let n=!1;return this.roadGrid.each(t,e,1,i=>{if(this.segDist(t,e,i)<i.e.w/2)return n=!0}),n||(this.bit(t,e)&2)===2}segDist(t,e,n){const i=n.b[0]-n.a[0],r=n.b[1]-n.a[1],a=i*i+r*r,o=a?Ut(((t-n.a[0])*i+(e-n.a[1])*r)/a,0,1):0;return this._t=o,Math.hypot(t-n.a[0]-o*i,e-n.a[1]-o*r)}groundY(t,e,n=0){let i=-1;if(this.decks.each(t,e,1,o=>{if(this.segDist(t,e,o)<o.e.w/2+.7){const c=o.ha+(o.hb-o.ha)*this._t;c<=n+.9&&c>i&&(i=c)}}),this.extraDeck){const o=this.extraDeck(t,e,n);o>i&&o<=n+.9&&(i=o)}const r=this.onRoad(t,e),a=r?0:this.isWater(t,e)?null:Wt;return i>=0&&(a===null||i>a)?i:a}nearestRoad(t,e,n=14){let i=null,r=n;return this.roadGrid.each(t,e,n,a=>{const o=this.segDist(t,e,a)-a.e.w/2;o<r&&(r=o,i=a.e)}),i}buildGround(){const{tiles:t}=this.map,e={road:$m(),walk:Jm(),grass:Zm()},n={road:9,walk:3.6,grass:6},i={road:0,walk:Wt,grass:Wt+.02,water:-.55};this.gmat={};for(const r of["road","walk","grass"])this.gmat[r]=new Zn({map:e[r]});this.gmat.water=new Hh({color:4679770,specular:10465448,shininess:90,normalMap:tg(),normalScale:new lt(.35,.35)}),n.water=14;for(const[r,a]of Object.entries(t))for(const o of Object.keys(a)){const{v:c,i:h}=a[o],l=c.length/2,u=new Float32Array(l*3),f=new Float32Array(l*3),d=new Float32Array(l*2),[x,g]=r.split(",").map(Number);for(let v=0;v<l;v++){const _=c[v*2]/10,M=c[v*2+1]/10;u.set([_,i[o],M],v*3),f[v*3+1]=1,d.set([(_-x*Cn)/n[o]+x*Cn/n[o]%1,-(M-g*Cn)/n[o]-g*Cn/n[o]%1],v*2)}const m=new de;m.setAttribute("position",new _e(u,3)),m.setAttribute("normal",new _e(f,3)),m.setAttribute("uv",new _e(d,2)),m.setIndex(h);const p=new ve(m,this.gmat[o]);p.receiveShadow=o!=="water",p.matrixAutoUpdate=!1,this.scene.add(p)}for(const[r,a,o,c,h]of[[this.map.curb,-.02,Wt+.012,.22,12170410],[this.map.water,-.9,Wt+.05,.4,10656654]])for(const l of r){const u=na(l),f=u.length;Zs(u)>0;for(let d=0;d<f;d++){const x=u[d],g=u[(d+1)%f],m=g[0]-x[0],p=g[1]-x[1],v=Math.hypot(m,p);if(v<.04||Math.abs(x[0]-g[0])<.01&&(Math.abs(x[0]-this.R.x0)<1||Math.abs(x[0]-this.R.x1)<1))continue;const _=p/v,M=-m/v,b=this.tile((x[0]+g[0])/2,(x[1]+g[1])/2).base,S=[x[0]+_*c,x[1]+M*c],T=[g[0]+_*c,g[1]+M*c];b.quad([x[0],a,x[1]],[g[0],a,g[1]],[g[0],o,g[1]],[x[0],o,x[1]],h),b.quad([x[0],o,x[1]],[g[0],o,g[1]],[T[0],o,T[1]],[S[0],o,S[1]],h)}}this.markings()}along(t,e,n={}){const{pts:i,cum:r}=t;e=Ut(e,0,t.len);let a=1;for(;a<r.length-1&&r[a]<e;)a++;const o=r[a]-r[a-1]||1,c=(e-r[a-1])/o,h=i[a-1],l=i[a];return n.x=h[0]+(l[0]-h[0])*c,n.z=h[1]+(l[1]-h[1])*c,n.dx=(l[0]-h[0])/o,n.dz=(l[1]-h[1])/o,n.y=t.h?t.h[a-1]+(t.h[a]-t.h[a-1])*c:0,n}nodeRadius(t){let e=0;for(const n of this.nodes[t].e)e=Math.max(e,n.w/2);return this.nodes[t].e.length>2?e+.8:.5}markings(){const n={},i=(r,a,o,c,h,l)=>{for(let u=o;u<c-.01;){const f=Math.min(c,u+4),d=this.along(r,u,{}),x=this.along(r,f,{}),g=this.tile(d.x,d.z).mark,m=v=>v.y+.02,p=(v,_)=>[v.x-v.dz*_,m(v),v.z+v.dx*_];g.quad(p(d,a+h/2),p(x,a+h/2),p(x,a-h/2),p(d,a-h/2),l),u=f}};for(const r of this.edges){if(r.w<6.2||r.r<2)continue;const a=this.nodeRadius(r.a)+2.4,o=r.len-this.nodeRadius(r.b)-2.4;if(o-a<5)continue;const c=Math.max(r.one?Math.round(r.w/3.4):2,r.lanes||0);if(r.one)for(let h=1;h<c;h++)for(let l=a;l<o-2;l+=7)i(r,(h/c-.5)*r.w,l,Math.min(o,l+2.5),.12,15328988);else for(let h=a;h<o-2;h+=6)i(r,0,h,Math.min(o,h+3),.13,r.r>=4?14856762:15328988);if(r.r>=4&&!r.h)for(const h of[-1,1])i(r,h*(r.w/2-.25),a,o,.12,15328988);if(this.nodes[r.b].sig){const h=this.along(r,o+.6,n);r.one&&r.w/2-.3;const l=this.tile(h.x,h.z).mark,u=r.one?-r.w/2+.3:.1,f=r.w/2-.3,d=(x,g)=>[h.x-h.dz*x+h.dx*g,h.y+.021,h.z+h.dx*x+h.dz*g];l.quad(d(f,0),d(f,.35),d(u,.35),d(u,0),15328988)}}for(const[r,a,o,c]of this.map.cross){const h=r/10,l=a/10,u=Math.cos(o),f=Math.sin(o),d=this.tile(h,l).mark,x=Math.max(3,Math.floor(c/.9));for(let g=0;g<x;g++){const m=((g+.5)/x-.5)*(c-.3),p=(v,_)=>[h-f*(m+v)+u*_,.024,l+u*(m+v)+f*_];d.quad(p(.22,-1.4),p(.22,1.4),p(-.22,1.4),p(-.22,-1.4),15328988)}}}roofCap(t,e,n,i,r,a=4){const o=Ni.triangulateShape(e.map(h=>new lt(h[0],h[1])),[]),c=t.count;for(const h of e)t.vert(h[0],n,h[1],0,1,0,i,h[0]/a%64,h[1]/a%64,r);for(const[h,l,u]of o)(e[l][0]-e[h][0])*(e[u][1]-e[h][1])-(e[l][1]-e[h][1])*(e[u][0]-e[h][0])>0?t.idx.push(c+h,c+u,c+l):t.idx.push(c+h,c+l,c+u)}slope(t,e,n,i,r,a,o){const c=Math.hypot(e[0]-n[0],e[2]-n[2])/3,h=Math.hypot(e[0]-i[0],e[1]-i[1],e[2]-i[2])/3;t.quad(n,e,i,r,a,o,0,0,c,h)}hipRoof(t,e,n,{eave:i=.6,rise:r=0,color:a=11887946,curl:o=0,layer:c=D.TILE}={}){if(e.length===4){const g=k=>Math.hypot(e[(k+1)%4][0]-e[k][0],e[(k+1)%4][1]-e[k][1]),m=g(0)+g(2)>=g(1)+g(3)?0:1,p=ia(e,-i)||e,v=[0,1,2,3].map(k=>p[(k+m)%4]),_=(k,W,j)=>[k[0]+(W[0]-k[0])*j,k[1]+(W[1]-k[1])*j],M=(Math.hypot(v[1][0]-v[2][0],v[1][1]-v[2][1])+Math.hypot(v[0][0]-v[3][0],v[0][1]-v[3][1]))/2,b=Math.hypot(v[0][0]-v[1][0],v[0][1]-v[1][1]),S=r||Ut(M*.36,.9,5),T=Math.min(.46,M*(o?.28:.45)/b),P=_(v[0],v[3],.5),E=_(v[1],v[2],.5),y=_(P,E,T),L=_(P,E,1-T),U=n-.12,O=U+o,A=n+S,N=(k,W)=>[k[0],W,k[1]],B=o?4:1,q=(k,W,j,et)=>{for(let G=0;G<B;G++){const Z=G/B,at=(G+1)/B,dt=Dt=>U+o*Math.pow(Math.abs(2*Dt-1),3),ot=_(k,W,Z),Et=_(k,W,at),At=_(j,et,Z),xt=_(j,et,at);if(o){const Dt=_(ot,At,.5),z=_(Et,xt,.5),ht=n+S*.36;this.slope(t,N(ot,dt(Z)),N(Et,dt(at)),N(Dt,ht),N(z,ht),a,c),this.slope(t,N(Dt,ht),N(z,ht),N(At,A),N(xt,A),a,c)}else this.slope(t,N(ot,U),N(Et,U),N(At,A),N(xt,A),a,c)}};q(v[0],v[1],y,L),q(v[1],v[2],L,L),q(v[2],v[3],L,y),q(v[3],v[0],y,y),this.roofCap(t,p.slice().reverse(),U,7031352,Ze);const H=t.idx.length;for(let k=H-6;k<H;k+=3)[t.idx[k+1],t.idx[k+2]]=[t.idx[k+2],t.idx[k+1]];if(o){t.beam(N(y,A+.1),N(L,A+.1),.3,9194036,.36);for(const[k,W]of[[y,v[0]],[y,v[3]],[L,v[1]],[L,v[2]]]){const j=_(k,W,.5);t.beam(N(k,A),N(j,n+S*.36+.08),.2,9194036),t.beam(N(j,n+S*.36+.08),N(W,O+.08),.2,9194036)}for(const[k,W]of[[y,L],[L,y]]){const j=k[0]-W[0],et=k[1]-W[1],G=Math.hypot(j,et)||1;t.beam(N(k,A+.1),[k[0]+j/G*.3,A+.75,k[1]+et/G*.3],.18,9194036)}}return A}const h=e.reduce((g,m,p)=>{const v=e[(p+1)%e.length];return g+Math.hypot(v[0]-m[0],v[1]-m[1])},0),l=Ut(Zs(e)/h*1.2,.8,4),u=ia(e,-i)||e;let f=null,d=l;for(;d>.4&&!f;d*=.6)f=ia(e,d);if(!f)return this.roofCap(t,e,n,a,c,3),n;const x=n+d*1;return e.forEach((g,m)=>{const p=(m+1)%e.length;this.slope(t,[u[m][0],n-.1,u[m][1]],[u[p][0],n-.1,u[p][1]],[f[m][0],x,f[m][1]],[f[p][0],x,f[p][1]],a,c)}),this.roofCap(t,f,x,a,c,3),x}wall(t,e,n,i,r,a,o,c,h,l=0){t.quad([n[0],i,n[1]],[e[0],i,e[1]],[e[0],r,e[1]],[n[0],r,n[1]],a,o,l,0,l+c,h)}building(t,e){const n=na(t.p),i=n.length,r=bn(e*7919+13);let a=0,o=0;for(const H of n)a+=H[0]/i,o+=H[1]/i;const c=this.tile(a,o),h=c.base,l=c.detail;h.world().seed=l.seed=Math.floor(r()*255);const u=Math.abs(Zs(n)),f=new Map(t.f.map(H=>[H[0],H])),d=this.map.names,x=t.f.length?t.f.reduce((H,k)=>this.edgeLen(n,k[0])*(k[2]+1)>this.edgeLen(n,H[0])*(H[2]+1)?k:H):null;if(t.k===4){this.roofCap(h,n,3.4,10465461,D.TON);const k=h.idx.length;this.roofCap(h,n,3.4-.05,8226698,Ze);for(let W=k;W<h.idx.length;W+=3)[h.idx[W+1],h.idx[W+2]]=[h.idx[W+2],h.idx[W+1]];n.forEach((W,j)=>{j%Math.ceil(i/8)===0&&(h.box(W[0],0,W[1],.16,3.4,.16,7305082),this.addCircle(W[0],W[1],.12,3.4))});return}if(t.k===3){this.temple(h,n,t,f,r);return}const g=t.k===1?kt([14923607,14462542,15320953,15721149],r):t.k===2?kt([14277852,15262420,12897487,14208440],r):kt(rg,r),m=t.l,p=t.k===1?4.5:ig,v=t.k===1?4.1:sg,_=p+(m-1)*v+(t.k?0:(r()-.5)*.5),M=x&&x[1]>=0?d[x[1]].replace(/^(Phố|Đường|Ngõ) /,""):"",b=og[M],S=t.s===void 0?-1:t.t,T=S===2||S===6,P=t.k===0&&(m<=2||r()<.18),E=r();let y=t.k===1?kt([D.SHUT,D.ARCH,D.SHUT],r):t.k===2?kt([D.OFFICE,D.GLASS,D.OFFICE,D.HOTEL],r):kt(T?[D.HOTEL,D.BALC,D.GLASS]:P?[D.SHUT,D.OLD,D.OLD,D.LOGGIA]:[D.BALC,D.ALU,D.CAGE,D.OLD,D.LOGGIA,D.HOTEL,D.ARCH,D.ALU,D.BALC],r),L=r()<.3&&t.k===0?kt([D.CAGE,D.ALU,D.BALC,D.OLD],r):y;const U=kt(cg,r),O=[D.PHO,D.CAFE,D.LOBBY,D.PHO,D.BANK,D.PHO,D.LOBBY,D.BANK];let A=t.k===1?D.COLON:t.k===2?D.BANK:S>=100?kt([D.CLOTHES,D.SOUVENIR,D.CLOTHES,D.BANK],r):S>=0?O[S]:x&&x[2]>=2?E<.13?D.ROLL:E<.2?D.HOME:b?E<.75?b[1]:U[1]:E<.72?U[1]:P?D.WOOD:D.ROLL:E<.5?D.HOME:E<.75?D.ROLL:D.OLDFRONT;const N=P||r()<.7?D.BLANK:D.VENT,B=r()<.55?g:kt([11906464,13222580,11050898],r);n.forEach((H,k)=>{const W=n[(k+1)%i],j=Math.hypot(W[0]-H[0],W[1]-H[1]);if(this.addSeg(H[0],H[1],W[0],W[1],_),j<.05)return;const et=f.get(k);if(et||t.k===1||t.k===2){const G=Math.max(1,Math.round(j/(t.k===1?3.9:3.6))),Z=et?A:t.k===1?D.SHUT:N;this.wall(h,H,W,0,p,g,Z,G,1),m>1&&(L!==y&&m>2?(this.wall(h,H,W,p,p+v,g,L,G,1),this.wall(h,H,W,p+v,_,g,y,G,m-2)):this.wall(h,H,W,p,_,g,y,G,m-1))}else if(j>3&&m>1&&this.exposed(H,W,j)){const G=Math.max(1,Math.round(j/3.6)),Z=y===D.CAGE||y===D.LOGGIA?D.OLD:y;this.wall(h,H,W,0,p,g,D.PLASTER,G,1),this.wall(h,H,W,p,_,g,Z,G,m-1)}else this.wall(h,H,W,0,_,B,N,Math.max(1,Math.round(j/3.6)),Math.max(1,m),r()*.7)});const q=i===4&&x;if(t.k===1)u<4e3?this.hipRoof(h,n,_,{eave:.7,color:11561552,rise:0}):this.roofCap(h,n,_,12167310,D.CONCRETE);else if(q&&P&&u<260)this.shopRoof(h,n,x[0],_,r);else if(this.roofCap(h,n,_,t.k===2?13157563:kt([12893358,12103072,13682874],r),D.CONCRETE),u>18){n.forEach((at,dt)=>{if(!f.has(dt)&&t.k===0)return;const ot=n[(dt+1)%i];this.wall(h,at,ot,_,_+.9,g,D.PLASTER,1,.3),h.quad([at[0],_,at[1]],[ot[0],_,ot[1]],[ot[0],_+.9,ot[1]],[at[0],_+.9,at[1]],11577496)});const k=x?x[0]:0,W=n[k],j=n[(k+1)%i],et=Math.atan2(-(j[0]-W[0]),-(j[1]-W[1])),G=Ut(Math.sqrt(u)*.45,1.6,5),Z=r();if(Z<.55&&(h.box(a,_,o,G,2.5,G,B,{ang:et,layer:D.VENT}),h.box(a,_+2.5,o,G+.7,.12,G+.7,kt([10111544,5208680,7311270,11054510],r),{ang:et,top:D.TON})),r()<.6){const at=a+(r()-.5)*G*.6,dt=o+(r()-.5)*G*.6,ot=_+(Z<.55?2.65:0);l.world().box(at,ot,dt,.9,.5,.9,8225413),l.cyl(at,ot+.5,dt,.55,.55,1.3,10,13883610),l.cyl(at,ot+1.8,dt,.55,.12,.25,10,12831179)}}if(x)for(const H of t.f)this.front(l,c,n,H,{H:_,f0:p,fl:v,lv:m,col:g,up:L,grd:A,b:t,r,trade:b,gen:U,main:H===x,stype:S});t.n!==void 0&&x&&t.k&&this.sign(c,n,x[0],d[t.n].toUpperCase(),p+.1,1,Math.min(this.edgeLen(n,x[0])*.7,9),["#8c1f17","#ffe28a"])}exposed(t,e,n){const i=(t[0]+e[0])/2,r=(t[1]+e[1])/2,a=(e[1]-t[1])/n,o=-(e[0]-t[0])/n,c=this.R,h=l=>{const u=Math.floor(i+a*l-c.x0),f=Math.floor(r+o*l-c.z0);return u>=0&&f>=0&&u<this.W&&f<c.z1-c.z0&&!(this.mask[f*this.W+u]&4)};return h(2.5)&&h(5)||h(-2.5)&&h(-5)}edgeLen(t,e){const n=t[e],i=t[(e+1)%t.length];return Math.hypot(i[0]-n[0],i[1]-n[1])}shopRoof(t,e,n,i,r){const a=e[n],o=e[(n+1)%4],c=e[(n+2)%4],h=e[(n+3)%4],l=(Math.hypot(h[0]-a[0],h[1]-a[1])+Math.hypot(c[0]-o[0],c[1]-o[1]))/2,u=Math.min(l/2,4.2),f=u/l,d=(b,S,T)=>[b[0]+(S[0]-b[0])*T,b[1]+(S[1]-b[1])*T],x=-.55/l,g=[d(a,h,x),d(o,c,x)],m=[d(a,h,f),d(o,c,f)],p=[d(a,h,2*f),d(o,c,2*f)],v=i+u*.55,_=(b,S)=>[b[0],S,b[1]],M=kt([11887946,10115652,11037264,9392448],r);this.slope(t,_(g[0],i-.25),_(g[1],i-.25),_(m[0],v),_(m[1],v),M,D.TILE),this.slope(t,_(p[1],i),_(p[0],i),_(m[1],v),_(m[0],v),M,D.TILE),t.quad(_(g[0],i-.27),_(g[1],i-.27),_(o,i-.02),_(a,i-.02),5914672);for(const[b,S,T,P]of[[a,p[0],m[0],1],[o,p[1],m[1],-1]])P>0?t.tri(_(b,i),_(S,i),_(T,v),14208440):t.tri(_(S,i),_(b,i),_(T,v),14208440);if(t.beam(_(m[0],v+.06),_(m[1],v+.06),.28,9067080,.24),2*f<.99){const b=[p[0],p[1],c,h];this.roofCap(t,b,i,r()<.5?11031855:12169636,r()<.5?D.TON:D.CONCRETE)}}temple(t,e,n,i,r){const o=e.length,c=kt([14856266,14657599,15319146],r);if(e.forEach((h,l)=>{const u=e[(l+1)%o],f=this.edgeLen(e,l);this.addSeg(h[0],h[1],u[0],u[1],3.5+2),i.has(l)||o===4&&l===0?this.wall(t,h,u,0,3.5,16777215,D.TEMPLE,Math.max(1,Math.round(f/3.2)),1):this.wall(t,h,u,0,3.5,c,D.PLASTER,Math.max(1,Math.round(f/4)),1)}),this.hipRoof(t,e,3.5,{eave:.95,curl:.55,color:10638396}),n.n!==void 0&&n.f.length){const h=n.f.reduce((f,d)=>this.edgeLen(e,d[0])>this.edgeLen(e,f[0])?d:f),l=e[h[0]],u=e[(h[0]+1)%o];this.sign(this.tile(l[0],l[1]),e,h[0],this.map.names[n.n].toUpperCase(),2.65,.6,Math.min(3.4,this.edgeLen(e,h[0])*.6),["#7a1712","#f3c64c"],.2);for(const f of[l,u])for(const[d]of[[.35]]){const x=[f[0]+(f===l?1:-1)*(u[0]-l[0])*.06,f[1]+(f===l?1:-1)*(u[1]-l[1])*.06],g=this.edgeLen(e,h[0]),m=(u[1]-l[1])/g,p=-(u[0]-l[0])/g;t.cyl(x[0]+m*.55,2.2,x[1]+p*.55,d*.7,d*.7,.75,8,16777215,{layer:D.LANTERN})}}}sign(t,e,n,i,r,a,o,[c,h],l=.17,u=.5){const f=e[n],d=e[(n+1)%e.length],x=this.edgeLen(e,n),g=(d[0]-f[0])/x,m=(d[1]-f[1])/x,p=m,v=-g,_=f[0]+(d[0]-f[0])*u+p*l,M=f[1]+(d[1]-f[1])*u+v*l;this.panel(t,[_,r,M],[g,m],o,a,this.atlas.add(i,c,h,h)),t.detail.world().box(_-p*.06,r,M-v*.06,o+.06,a,.1,4867392,{ang:Math.atan2(-m,g)})}panel(t,e,n,i,r,a,o=!1){const c=t.sign,h=l=>{const u=c.p.length/3,f=n[0]*i*l/2,d=n[1]*i*l/2;c.p.push(e[0]+f,e[1],e[2]+d,e[0]-f,e[1],e[2]-d,e[0]-f,e[1]+r,e[2]-d,e[0]+f,e[1]+r,e[2]+d);for(let x=0;x<4;x++)c.n.push(n[1]*l,0,-n[0]*l);c.u.push(a[0],a[1],a[2],a[1],a[2],a[3],a[0],a[3]),c.i.push(u,u+1,u+2,u,u+2,u+3)};h(1),o&&h(-1)}front(t,e,n,i,r){const{f0:a,fl:o,lv:c,col:h,up:l,grd:u,b:f,r:d,trade:x,gen:g,main:m,stype:p}=r,v=i[0],_=n[v],M=n[(v+1)%n.length],b=this.edgeLen(n,v);if(t.world(),b<2||f.k){f.k===1&&b>6&&(t.beam([_[0],a,_[1]],[M[0],a,M[1]],.5,15787204,.3),t.beam([_[0],r.H-.2,_[1]],[M[0],r.H-.2,M[1]],.8,15787204,.4));return}const S=(M[0]-_[0])/b,T=(M[1]-_[1])/b,P=T,E=-S,y=(U,O,A)=>[_[0]+S*U+P*O,A,_[1]+T*U+E*O];if(u!==D.HOME&&u!==D.OLDFRONT&&i[2]>=1){const U=m&&f.s!==void 0,O=U?this.map.names[f.s]:x&&d()<.8?kt(x[0],d):g[0];if((U||d()<.82)&&this.sign(e,n,v,U?O:O.toUpperCase(),3.08,.72,Math.min(b*.94,4.6),kt(Ic,d)),d()<.6){const A=kt(ag,d),N=.9+d()*.6,B=3.02,q=.1,H=B-.45;t.quad(y(b-q,N,H),y(q,N,H),y(q,.05,B),y(b-q,.05,B),A,D.TON,0,0,b/2,.5),t.quad(y(q,N,H),y(b-q,N,H),y(b-q,.05,B),y(q,.05,B),A),t.quad(y(b-q,N,H-.18),y(q,N,H-.18),y(q,N,H),y(b-q,N,H),A)}if(U&&d()<.35&&c>2){const A=kt(Ic,d),N=d()<.5?.35:b-.35,B=this.atlas.add(O,A[0],A[1],A[1]);this.panel(e,y(N,.95,4.6+d()*1.5),[P,E],1.5,.55,B,!0)}}for(let U=1;U<c&&U<6;U++){const O=a+(U-1)*o;if(l!==D.BALC&&l!==D.CAGE&&l!==D.HOTEL&&d()<.6||d()<.25)continue;const A=.75+d()*.35,N=y(b/2,A/2,O-.08),B=Math.atan2(-T,S);t.box(N[0],N[1],N[2],b-.1,.14,A,13617080,{ang:B});const q=l===D.HOTEL?11122870:kt([2895923,4147780,7040880],d);t.beam(y(.06,A-.05,O+.95),y(b-.06,A-.05,O+.95),.05,q),t.beam(y(.06,A-.05,O+.95),y(.06,0,O+.95),.05,q),t.beam(y(b-.06,A-.05,O+.95),y(b-.06,0,O+.95),.05,q);const H=Math.max(3,Math.round(b/.42));for(let k=0;k<=H;k++){const W=.06+(b-.12)*k/H,j=y(W,A-.05,O+.05),et=y(W,A-.05,O+.95),G=.018;t.quad([j[0]-S*-G,j[1],j[2]-T*-G],[j[0]-S*G,j[1],j[2]-T*G],[et[0]-S*G,et[1],et[2]-T*G],[et[0]-S*-G,et[1],et[2]-T*-G],q)}if(d()<.55)for(let k=0;k<4;k++){const W=y(.4+d()*(b-.8),A-.2,O+.12);t.cyl(W[0],W[1],W[2],.12,.16,.24,6,10508860),t.cyl(W[0],W[1]+.24,W[2],.28,.05,.5+d()*.3,6,kt([4156207,5603128,7181381,3101734],d))}}if(d()<.2&&i[2]>=2){const U=d()*b,O=y(U,.05,3.9),A=y(U,1.25,4.9);t.beam(O,A,.035,14211280);const N=.95,B=y(U,.92,3.86);this.panel(e,B,[P,E],N*.95,.63,this.atlas.flag(),!0)}}freeSpot(t,e,n){let i=!0;return this.segs.each(t,e,n+.5,r=>{if(fg(t,e,r)<n)return i=!1,!0}),i&&this.circles.each(t,e,n+.5,r=>{if(Math.hypot(r.x-t,r.z-e)<r.r+n)return i=!1,!0}),i}addTree(t,e,n,i=0){this.tile(t,e).trees.push({x:t,z:e,s:n,kind:i,a:(t*13.7+e*7.1)%6.28}),this.addCircle(t,e,.24*n+.08,5)}streetFurniture(){const t=bn(77),e=new ts(12);this.streetLight=[];for(const[r,a]of this.map.trees){const o=r/10,c=a/10;if(this.onRoad(o,c)||this.isWater(o,c))continue;const h=o>-80&&o<230&&c>240&&c<960;this.addTree(o,c,.9+t()*.5,h&&t()<.35?1:0),e.add({X:o,Z:c},o,c,o,c)}const n=(r,a,o)=>{let c=!1;return e.each(r,a,o,h=>{if(Math.hypot(h.X-r,h.Z-a)<o)return c=!0}),c},i={};for(const r of this.edges){if(r.h||r.r<1)continue;const a=this.nodeRadius(r.a)+3.5,o=r.len-this.nodeRadius(r.b)-3.5;for(const c of[1,-1]){const h=(c>0?r.cr:r.cl)-r.w/2,l=(f,d)=>(this.along(r,f,i),[i.x-i.dz*c*(r.w/2+d),i.z+i.dx*c*(r.w/2+d)]),u=()=>Math.atan2(i.dz*c,-i.dx*c);if(r.r>=2&&h>1.9)for(let f=a+t()*6;f<o;f+=9+t()*7){const[d,x]=l(f,.75);t()<(h>3?.75:.4)&&!n(d,x,6)&&!this.onRoad(d,x)&&!this.isWater(d,x)&&this.freeSpot(d,x,.6)&&(this.addTree(d,x,h>3?.85+t()*.5:.6+t()*.3),e.add({X:d,Z:x},d,x,d,x))}if(r.r>=2&&h>1.7)for(let f=a+1;f<o;f+=3+t()*9){const d=2+Math.floor(t()*7);for(let x=0;x<d&&f<o;x++,f+=.78){const[g,m]=l(f,Math.min(1.25,h-.6));n(g,m,1.1)||!this.freeSpot(g,m,.45)||this.onRoad(g,m)||this.tile(g,m).parked.push({x:g,z:m,h:u()+(t()-.5)*.25+(t()<.15?Math.PI:0),t:t()<.5?"cub":"scooter",c:Math.floor(t()*1e6),y:Wt})}}if(r.r>=2&&h>2.3&&r.len>26&&t()<.62){const[f,d]=l(lg(a,o,t()),Math.min(h-.9,2.6));this.freeSpot(f,d,.9)&&!this.onRoad(f,d)&&this.stall(f,d,u(),t)}}if(r.r>=2&&r.len>14){const c=r.id*7%2?1:-1,h=(c>0?r.cr:r.cl)-r.w/2;let l=null;const u=r.r>=4?34:27,f=Math.max(1,Math.round((o-a)/u));for(let d=0;d<=f;d++){const x=a-2+(o-a+4)*d/f;this.along(r,x,i);const g=r.w/2+Math.min(.45,Math.max(.2,h*.4)),m=i.x-i.dz*c*g,p=i.z+i.dx*c*g;if(!this.freeSpot(m,p,.18)||this.isWater(m,p)){l=null;continue}const v=this.tile(m,p),_=v.detail.world(),M=i.dz*c,b=-i.dx*c,S=8.4;_.cyl(m,0,p,.19,.12,S,7,r.r>=4?8225928:11051671),this.addCircle(m,p,.17,S);const T=m+M*2,P=p+b*2;if(_.beam([m,S-.6,p],[T,S,P],.08,7173240),_.box(T,S-.08,P,.7,.12,.28,16777215,{ang:Math.atan2(-b,M),layer:D.LAMP}),this.lamps.push([T,S-.1,P]),_.beam([m-i.dx*.8,7,p-i.dz*.8],[m+i.dx*.8,7,p+i.dz*.8],.1,5593434),t()<.4&&_.box(m-M*.1+i.dx*.3,5.2,p-b*.1+i.dz*.3,.45,.6,.25,9409686,{ang:Math.atan2(-b,M)}),t()<.25&&r.r<4)for(let E=0;E<2;E++)_.cyl(m+(t()-.5)*.3,5.6+E*.4,p+(t()-.5)*.3,.32,.32,.1,8,1907999,{cap:!1});if(l)for(let E=0;E<(r.r>=4?4:8);E++){const y=E<3?7.1:5.4+t()*1.3,L=E<3?(E-1)*.6:(t()-.5)*.3,U=.35+t()*.9;v.wires.push([l[0],y,l[1],m,y,p,U,L])}l=[m,p]}}}this.streetSigns();for(const r of this.edges)if(/Tạ Hiện|Hàng Mã|Hàng Buồm|Hàng Lược|Mã Mây|Hàng Đào|Đào Duy Từ/.test(r.name)&&!r.h)for(let a=5;a<r.len-4;a+=11){this.along(r,a,i);const o=this.tile(i.x,i.z).detail.world(),c=r.w/2+1.5;let h=null;for(let l=0;l<=8;l++){const u=l/8-.5,f=5.6-1*(1-4*u*u),d=i.x-i.dz*c*2*u,x=i.z+i.dx*c*2*u;h&&o.beam(h,[d,f,x],.02,2236962),h=[d,f,x],l%2&&(o.cyl(d,f-.55,x,.13,.22,.22,8,16777215,{layer:D.LANTERN,cap:!1}),o.cyl(d,f-.33,x,.22,.13,.22,8,16777215,{layer:D.LANTERN}))}}}stall(t,e,n,i){const r=this.tile(t,e),a=r.detail,o=Wt,c=[["Trà đá vỉa hè",5e3],["Bún chả",45e3],["Phở bò",5e4],["Cà phê trứng",35e3],["Bánh mì",25e3],["Bún riêu",4e4],["Nước mía",15e3]],[h,l]=kt(c,i),u=kt([12727340,2977712,3115607],i);a.at(t,o,e,n),a.box(0,.4,0,.8,.05,.55,u);for(const[m,p]of[[-.33,-.2],[.33,-.2],[-.33,.2],[.33,.2]])a.box(m,0,p,.05,.4,.05,u);a.cyl(-.15,.45,.05,.05,.06,.2,7,15327944),a.cyl(.18,.45,-.08,.04,.045,.1,6,13214812),a.cyl(.05,.45,.15,.09,.12,.06,8,16052714);const f=[[-.85,0,Math.PI*1.5],[.85,0,Math.PI/2],[0,.8,0],[.2,-.8,Math.PI]],d=2+Math.floor(i()*3);i()<.6&&(a.cyl(.5,0,.5,.03,.03,2.4,5,10132122),a.cyl(.5,2.1,.5,1.35,.05,.45,8,kt([12597547,3108782,14197038,3115607],i)),a.cyl(.5,2.095,.5,.05,1.35,.01,8,9067082)),a.box(-1.35,0,-.35,.5,.55,.4,12173506),a.cyl(-1.35,.55,-.35,.17,.2,.26,9,13225680),f.forEach(([m,p],v)=>{a.cyl(m,0,p,.17,.13,.27,6,v%2?12727340:2977712)}),a.world();const x=Math.cos(n),g=Math.sin(n);f.slice(0,d).forEach(([m,p,v])=>r.sitters.push({x:t+m*x+p*g,z:e-m*g+p*x,h:n+v,y:o+.27,seed:Math.floor(i()*1e6),vendor:null})),r.sitters.push({x:t-1.35*x+.35*g,z:e+1.35*g+.35*x,h:n+Math.PI,y:o+.27,seed:Math.floor(i()*1e6),hat:!0}),this.addCircle(t,e,.5,.5),this.vendors.push({x:t,z:e,name:h,price:l,seller:!0,id:this.vendors.length+1})}streetSigns(){const t={};this.nodes.forEach((e,n)=>{if(e.h||e.e.length<3)return;const i=new Set;for(const r of e.e){if(!r.name||i.has(r.name)||r.h||i.size>1)continue;i.add(r.name);const a=Math.min(this.nodeRadius(n)+1.6,r.len/2);this.along(r,r.a===n?a:r.len-a,t);const o=t.x-t.dz*(r.w/2+.3),c=t.z+t.dx*(r.w/2+.3);if(!this.freeSpot(o,c,.1)||this.onRoad(o,c))continue;const h=this.tile(o,c);h.detail.world().cyl(o,0,c,.035,.035,2.75,6,10133925),this.addCircle(o,c,.06,2.6),this.panel(h,[o+t.dx*.5,2.3,c+t.dz*.5],[t.dx,t.dz],1.15,.4,this.atlas.add(r.name.toUpperCase(),"#174a9c","#ffffff","#ffffff"),!0)}})}async finish(t){const{scene:e}=this,n=new Ph({color:1513498,fog:!0}),i=this.mat.clone();i.onBeforeCompile=this.mat.onBeforeCompile,i.polygonOffset=!0,i.polygonOffsetFactor=-2,i.polygonOffsetUnits=-2;const r=this.atlas.texture();this.signMat=new Zn({map:r,emissiveMap:r,emissive:16777215,emissiveIntensity:0});const a=Qm(),o=new Zn({color:7035464});this.leafMat=new Zn({map:a,alphaTest:.45,side:an}),this.leafMat.onBeforeCompile=g=>{g.uniforms.uTime=ue.time,g.vertexShader=`uniform float uTime;
`+g.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 float sw = sin(uTime * 1.3 + instanceMatrix[3].x + position.x) * 0.012 * position.y; transformed.x += sw; transformed.z += sw * 0.6;`),g.fragmentShader=g.fragmentShader.replace("vec3 normal = normalize( vNormal );","vec3 normal = normalize( vNormal );").replace("#include <normal_fragment_begin>","vec3 normal = normalize( vNormal ); vec3 nonPerturbedNormal = normal;")};const[c,h]=Uc(0),[l,u]=Uc(1),f=new xe,d=new Nt;let x=0;for(const g of this.tiles.values()){const m=(p,v,_)=>{if(!p.idx.length)return null;const M=new ve(p.build(),v);return M.castShadow=_,M.receiveShadow=!0,M.matrixAutoUpdate=!1,e.add(M),M};if(g.mBase=m(g.base,this.mat,!0),g.mDetail=m(g.detail,this.mat,!0),g.mMark=m(g.mark,i,!1),g.base=g.detail=g.mark=null,g.sign.i.length){const p=new de;p.setAttribute("position",new Jt(g.sign.p,3)),p.setAttribute("normal",new Jt(g.sign.n,3)),p.setAttribute("uv",new Jt(g.sign.u,2)),p.setIndex(g.sign.i),g.mSign=new ve(p,this.signMat),g.mSign.matrixAutoUpdate=!1,e.add(g.mSign)}if(g.sign=null,g.wires.length){const p=[];for(const[_,M,b,S,T,P,E,y]of g.wires){const L=Math.hypot(S-_,P-b)||1,U=-(P-b)/L*y,O=(S-_)/L*y;let A=null;for(let N=0;N<=7;N++){const B=N/7,q=[_+(S-_)*B+U,M+(T-M)*B-E*4*B*(1-B),b+(P-b)*B+O];A&&p.push(...A,...q),A=q}}const v=new de;v.setAttribute("position",new Jt(p,3)),g.mWire=new om(v,n),g.mWire.matrixAutoUpdate=!1,e.add(g.mWire)}g.wires=null,g.mTree=[];for(const p of[0,1]){const v=g.trees.filter(_=>_.kind===p);if(v.length)for(const[_,M]of p?[[l,o],[u,this.leafMat]]:[[c,o],[h,this.leafMat]]){const b=new ur(_,M,v.length);v.forEach((S,T)=>{f.position.set(S.x,Wt-.05,S.z),f.rotation.y=S.a,f.scale.setScalar(S.s),f.updateMatrix(),b.setMatrixAt(T,f.matrix),M===this.leafMat&&b.setColorAt(T,d.setHSL(.24+S.a*37%1*.05,.25,.72+S.a*91%1*.22))}),b.castShadow=!0,b.receiveShadow=M===o,b.computeBoundingSphere(),e.add(b),g.mTree.push(b)}}++x%40===0&&await t(.75+.2*x/this.tiles.size,"Hoàn thiện phố xá")}}updateLOD(t,e,n=1){for(const i of this.tiles.values()){const r=Math.max(Math.abs(i.cx-t),Math.abs(i.cz-e)),a=r<150*n,o=r<460*n,c=r<100,h=Math.round(Math.hypot(i.cx-t,i.cz-e));for(const l of[i.mBase,i.mDetail,i.mMark,i.mSign,i.mWire,...i.mTree])l&&(l.renderOrder=h);i.mDetail&&(i.mDetail.visible=a,i.mDetail.castShadow=c),i.mSign&&(i.mSign.visible=a),i.mWire&&(i.mWire.visible=r<130*n),i.mMark&&(i.mMark.visible=r<260),i.mBase&&(i.mBase.visible=r<720*Math.sqrt(n),i.mBase.castShadow=r<150);for(const l of i.mTree)l.visible=o,l.castShadow=c}}collide(t,e,n=0,i=null){let r=!1;for(let a=0;a<2;a++){let o=!1;if(this.segs.each(t.x,t.z,e+.2,c=>{if(c.h<n+.3||c.y0>n+1.7)return;const h=c.bx-c.ax,l=c.bz-c.az,u=h*h+l*l,f=u?Ut(((t.x-c.ax)*h+(t.z-c.az)*l)/u,0,1):0,d=t.x-c.ax-f*h,x=t.z-c.az-f*l,g=Math.hypot(d,x);if(g<e){const m=g>1e-4?1/g:0,p=m?d*m:l/Math.sqrt(u||1),v=m?x*m:-h/Math.sqrt(u||1);t.x+=p*(e-g),t.z+=v*(e-g),o=r=!0,i&&(i.nx=p,i.nz=v)}}),this.circles.each(t.x,t.z,e+1.2,c=>{if(c.h<n+.2||(c.y0||-9)>n+1.8)return;const h=t.x-c.x,l=t.z-c.z,u=Math.hypot(h,l);if(u<e+c.r){const f=u>1e-4?1/u:1;t.x+=h*f*(e+c.r-u),t.z+=l*f*(e+c.r-u),o=r=!0,i&&(i.nx=h*f,i.nz=l*f)}}),!o)break}return r}ray(t,e,n){let i=n;const r=Math.hypot(e.x,e.z);if(r<.001)return n;const a=t.x+e.x*n/2,o=t.z+e.z*n/2;return this.segs.each(a,o,n*r/2+1,c=>{const h=c.bx-c.ax,l=c.bz-c.az,u=e.x*l-e.z*h;if(Math.abs(u)<1e-6)return;const f=c.ax-t.x,d=c.az-t.z,x=(f*l-d*h)/u,g=(f*e.z-d*e.x)/u;x>0&&x<i+.3&&g>=-.02&&g<=1.02&&t.y+e.y*x<c.h+.2&&t.y+e.y*x>c.y0&&(i=Math.max(.1,x-Math.min(x*.7,.3*r*Math.hypot(h,l)/Math.abs(u))))}),i}}const lg=(s,t,e)=>s+(t-s)*e,fg=(s,t,e)=>{const n=e.bx-e.ax,i=e.bz-e.az,r=n*n+i*i,a=r?Ut(((s-e.ax)*n+(t-e.az)*i)/r,0,1):0;return Math.hypot(s-e.ax-a*n,t-e.az-a*i)};function Uc(s){const t=bn(s+40),e={p:[],n:[],i:[]},n={p:[],n:[],u:[],i:[]},i=(l,u,f,d)=>{const x=new I(u[0]-l[0],u[1]-l[1],u[2]-l[2]),g=new en(d,f,x.length(),6,1,!0);g.applyQuaternion(new yn().setFromUnitVectors(new I(0,1,0),x.clone().normalize())),g.translate((l[0]+u[0])/2,(l[1]+u[1])/2,(l[2]+u[2])/2);const m=e.p.length/3;e.p.push(...g.attributes.position.array),e.n.push(...g.attributes.normal.array);for(const p of g.index.array)e.i.push(p+m)},r=s?[1.6,3.1,0]:[.15,3.9,0];i([0,0,0],[r[0]*.45,r[1]*.55,0],.27,.2),i([r[0]*.45,r[1]*.55,0],r,.2,.15);const a=[];for(let l=0;l<5;l++){const u=l*1.26+t(),f=s?1.6:1.9,d=[r[0]+Math.cos(u)*f,r[1]+(s?.9:1.6)+t()*.8,Math.sin(u)*f];i(r,d,.11,.04),a.push(d)}a.push([r[0],r[1]+(s?1.6:2.9),0]);const o=r[1]+(s?1.1:1.9),c=34;for(let l=0;l<c;l++){const u=a[l%a.length],f=[u[0]+(t()-.5)*2.2,u[1]+(t()-.5)*1.7,u[2]+(t()-.5)*2.2],d=(s?.85:1.05)+t()*.5,x=new yn().setFromEuler(new hi((t()-.5)*2.2,t()*6.28,(t()-.5)*1.4)),g=n.p.length/3;for(const[m,p]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const v=new I(m*d,p*d,0).applyQuaternion(x);v.x+=f[0],v.y+=f[1],v.z+=f[2],n.p.push(v.x,v.y,v.z);const _=new I(v.x-r[0],(v.y-o)*1.3+1.2,v.z).normalize();n.n.push(_.x,_.y,_.z),n.u.push((m+1)/2,(p+1)/2)}n.i.push(g,g+1,g+2,g,g+2,g+3)}const h=l=>{const u=new de;return u.setAttribute("position",new Jt(l.p,3)),u.setAttribute("normal",new Jt(l.n,3)),l.u&&u.setAttribute("uv",new Jt(l.u,2)),u.setIndex(l.i),u};return[h(e),h(n)]}const zc=s=>{const t=[];for(let e=0;e<s.length;e+=2)t.push([s[e]/10,s[e+1]/10]);return t};function Ln(s){let t=null;return s.forEach((e,n)=>{const i=s[(n+1)%s.length],r=Math.atan2(i[1]-e[1],i[0]-e[0]),a=Math.cos(r),o=Math.sin(r);let c=1e9,h=-1e9,l=1e9,u=-1e9;for(const[d,x]of s){const g=d*a+x*o,m=-d*o+x*a;c=Math.min(c,g),h=Math.max(h,g),l=Math.min(l,m),u=Math.max(u,m)}const f=(h-c)*(u-l);if(!t||f<t.A){const d=(c+h)/2,x=(l+u)/2;t={A:f,x:d*a-x*o,z:d*o+x*a,a:r,w:h-c,d:u-l}}}),t}function ns(s,t,e){const n=Ln(s),i=Math.cos(n.a),r=Math.sin(n.a),a=[[i,r,n.d,n.w],[-i,-r,n.d,n.w],[-r,i,n.w,n.d],[r,-i,n.w,n.d]];let o=null,c=-9;for(const[h,l,u,f]of a){const d=(h*t+l*e)/Math.hypot(t,e);d>c&&(c=d,o={x:n.x,z:n.z,h:Math.atan2(-h,-l),w:u,d:f})}return o}const Xe=(s,t,e)=>{const n=Math.cos(s.h),i=Math.sin(s.h);return[s.x+t*n+e*i,s.z-t*i+e*n]};function ug(s){const t=s.map,e=t.spots,n=Object.fromEntries(Object.entries(t.landmarks).map(([h,l])=>[h,zc(l)])),i=[],r=(h,l,u,f,d,x)=>i.push({id:h,name:l,x:u,z:f,r:d,desc:x}),a=(h,l)=>s.tile(h,l).base,o=(h,l,u,f,d=0,x=0)=>{const g=[[-l/2,-u/2],[l/2,-u/2],[l/2,u/2],[-l/2,u/2]].map(([m,p])=>Xe(h,m+d,p+x));g.forEach((m,p)=>{const v=g[(p+1)%4];s.addSeg(m[0],m[1],v[0],v[1],f)})},c=(h,l,u,f,d,x,g,m={})=>{const p=[[u-d/2,f-x/2],[u+d/2,f-x/2],[u+d/2,f+x/2],[u-d/2,f+x/2]].map(([_,M])=>Xe(l,_,M));h.world();const v=s.hipRoof(h,p,g,{curl:.5,eave:.8,color:10245440,...m});return h.at(l.x,0,l.z,l.h),v};{const h={...Ln(n.thaprua),h:0};h.h=-h.a;const l=a(h.x,h.z),u=12170144;l.at(h.x,0,h.z,h.h,1.25),l.seed=9;const f=(d,x,g,m,p,v)=>{l.box(0,d,0,x,m,g,u,{layer:D.PLASTER,ru:p});for(const[_,M,b]of[[x,p,0],[g,v,1]])for(const S of[-1,1])for(let T=0;T<M;T++){const P=((T+.5)/M-.5)*_*.92,E=A=>b?[S*(x/2+A),P]:[P,S*(g/2+A)],y=_/M*.52,[L,U]=E(.012),O=b?Math.PI/2:0;l.box(L,d+.12,U,y,m*.5,.05,2303007,{ang:O});for(let A=0;A<5;A++){const N=(A+.5)/5;l.box(L,d+.12+m*.5+y/2*(A/5),U,y*Math.sqrt(1-N*N),y/10+.02,.05,2303007,{ang:O})}}l.box(0,d+m,0,x+.35,.16,g+.35,10196612)};l.box(0,-.6,0,8.4,1.1,6.6,9275511,{layer:D.STONE,ru:4}),f(.5,6.3,4.6,2.3,3,2),f(3,4.9,3.5,1.9,3,2),f(5.1,3.5,2.5,1.5,1,1),l.box(0,6.8,0,2,.9,1.9,u,{layer:D.PLASTER}),c(l,{...h},0,0,3,2.9,7.7*1.25,{rise:1.2,color:8354406,eave:.4,curl:.4}),l.world(),r("thaprua","Tháp Rùa – Hồ Gươm",h.x+90,h.z,70,"Ngọn tháp ba tầng giữa hồ Hoàn Kiếm, biểu tượng của Hà Nội, gắn với truyền thuyết vua Lê Lợi trả gươm thần cho Rùa Vàng.")}{const[h,l,u,f]=t.thehuc.map(U=>U/10),d=Math.hypot(u-h,f-l),x=(u-h)/d,g=(f-l)/d,m=-2,p=d+2,v=1.35,_=U=>Wt+1.5*Math.pow(Math.sin(Math.PI*Math.min(1,Math.max(0,(U-m)/(p-m)))),.8),M=(U,O,A)=>[h+x*U-g*O,A,l+g*U+x*O],b=12855324,S=26,T=a(h,l).world();for(let U=0;U<S;U++){const O=m+(p-m)*U/S,A=m+(p-m)*(U+1)/S;T.quad(M(O,v,_(O)),M(A,v,_(A)),M(A,-v,_(A)),M(O,-v,_(O)),10115642,D.WOOD,0,0,1,.3);for(const N of[-v,v]){T.beam(M(O,N,_(O)-.14),M(A,N,_(A)-.14),.16,b,.3),T.beam(M(O,N,_(O)+.95),M(A,N,_(A)+.95),.1,b),T.beam(M(O,N,_(O)+.5),M(A,N,_(A)+.5),.06,b),T.beam(M(O,N,_(O)),M(O,N,_(O)+1.15),.12,b),U%2&&T.beam(M(O,N*.8,-.9),M(O,N*.8,_(O)),.22,10691867);const B=M(O,N,0),q=M(A,N,0);s.addSeg(B[0],B[2],q[0],q[2],3)}U%2&&T.beam(M(O,-v,_(O)-.4),M(O,v,_(O)-.4),.16,10691867)}s.extraDeck=(U,O)=>{const A=U-h,N=O-l,B=A*x+N*g,q=-A*g+N*x;return B>m&&B<p&&Math.abs(q)<v?_(B):-1},r("thehuc","Cầu Thê Húc",h,l,22,'"Nơi đậu ánh sáng ban mai" – cây cầu gỗ sơn son do Nguyễn Văn Siêu cho dựng năm 1865, dẫn vào đền Ngọc Sơn.');const P=u+x*4.5,E=f+g*4.5,y={x:P,z:E,h:Math.atan2(x,g)},L=a(P,E).at(P,Wt,E,y.h);for(const U of[-1,1])L.box(U*2.1,0,0,1.5,3.4,2.2,15260072,{layer:D.PLASTER});L.box(0,2.9,0,5.7,2.8,2.2,15260072,{layer:D.PLASTER}),L.cyl(0,3.6,-1.13,.55,.55,.05,12,5906453),L.box(0,3.5,-1.12,1.4,1.4,.05,8071708),c(L,y,0,0,5.8,2.4,Wt+5.7,{rise:1.5}),L.world(),o(y,1.5,2.2,6,-2.1),o(y,1.5,2.2,6,2.1)}{const h=ns(n.ngocson,0,1),l=a(h.x,h.z).at(h.x,Wt,h.z,h.h),u=9316892;l.box(0,-.1,0,h.w,.55,h.d,10722444,{layer:D.STONE,ru:6});let f=-h.d/2+1;const d=[.3,.3,.34],x=[3.3,3.7,4.2];d.forEach((v,_)=>{const M=h.d*v-.6;l.box(0,.45,f+M/2,h.w-2.4,x[_],M-1.4,14726743,{layer:_?D.PLASTER:D.TEMPLE,ru:5});for(let b=0;b<6;b++)l.cyl(-h.w/2+1+(h.w-2)*b/5,.45,f+.35,.17,.17,x[_],8,u);c(l,h,0,f+M/2,h.w-.6,M,Wt+.45+x[_],{rise:2.2}),l.at(h.x,Wt,h.z,h.h),f+=h.d*v}),l.box(0,2.9,-h.d/2+.2,3.2,.7,.12,8001298),l.world(),o(h,h.w-1,h.d-1.5,9),r("ngocson","Đền Ngọc Sơn",h.x+10,h.z+8,24,"Ngôi đền trên đảo Ngọc, thờ Văn Xương Đế Quân và Trần Hưng Đạo; trong đền lưu giữ tiêu bản rùa hồ Gươm.");const g=ns(n.tranba,0,1),m=a(g.x,g.z).at(g.x,Wt,g.z,g.h),p=Math.min(g.w,g.d)*.8;m.box(0,-.3,0,p+1,.6,p+1,10722444,{layer:D.STONE,ru:3});for(const v of[-1,1])for(const _ of[-1,1])m.box(v*p*.44,.3,_*p*.44,.4,3,.4,12104096),m.cyl(v*p*.24,.3,_*p*.24,.16,.16,4.4,8,u);c(m,g,0,0,p,p,Wt+3.3,{rise:1.3}),c(m,g,0,0,p*.6,p*.6,Wt+4.8,{rise:1.5}),m.world();for(const v of[-1,1])for(const _ of[-1,1]){const M=Xe(g,v*p*.44,_*p*.44);s.addCircle(M[0],M[1],.25,4)}}{const h=Ln(n.thapbut),l=a(h.x,h.z).at(h.x,Wt,h.z,0),u=10262408;l.cyl(0,-.2,0,5,2.6,2.6,11,7302492,{layer:D.STONE,ru:8});let f=2.3;for(let p=0;p<5;p++){const v=2.1-p*.24;l.box(0,f,0,v,1.6,v,u,{tw:.94,td:.94,layer:D.STONE}),l.box(0,f+1.6,0,v+.25,.16,v+.25,8814703),f+=1.76}l.cyl(0,f,0,.34,.42,.6,9,u),l.cyl(0,f+.6,0,.42,.02,1.3,9,7302492),l.box(0,5.2,-.96,.5,3,.05,9316892),l.world(),s.addCircle(h.x,h.z,4.2,12);const d=h.x-15,x=h.z-8,g={x:d,z:x,h:-Math.PI/2},m=a(d,x).at(d,Wt,x,g.h);for(const p of[-1,1]){m.box(p*2.6,0,0,1,4.4,1,14273958,{layer:D.PLASTER}),m.box(p*2.6,4.4,0,1.25,.25,1.25,10196612),m.cyl(p*2.6,4.65,0,.45,.05,.9,8,11577484),m.box(p*2,.8,-.52,.02,.01,.01,u),m.box(p*2.6,.8,-.52,.55,2.8,.04,9316892);const v=Xe(g,p*2.6,0);s.addCircle(v[0],v[1],.6,5)}m.world(),r("thapbut","Tháp Bút – Đài Nghiên",h.x,h.z,18,'Tháp đá năm tầng hình ngọn bút khắc ba chữ "Tả Thanh Thiên" – viết lên trời xanh, dựng năm 1865 cạnh hồ Gươm.')}{const h=ns(n.nhatholon,1,-.35),l=a(h.x,h.z).at(h.x,Wt,h.z,h.h),u=9276032,f=7170658,d=Math.min(h.w,21),x=h.d,g=-x/2;l.seed=200;const m=(_,M,b,S,T,P=0)=>{l.box(_,M,b,S+.5,T,.1,11052184,{ang:P}),l.box(_,M+.2,b,S,T-.4,.18,16777215,{ang:P,layer:D.GLASS}),l.box(_,M+T,b,(S+.5)*.7,S*.3,.1,11052184,{ang:P,tw:.2})};l.box(0,0,3,d*.62,15,x-6,u,{layer:D.PLASTER,ru:5,rv:3}),l.box(0,15,3,d*.66,6,x-5.4,9063225,{tw:.03,layer:D.TILE,ru:5,rv:2});for(const _ of[-1,1]){l.box(_*d*.4,0,4,d*.2,8,x-9,u,{layer:D.PLASTER,ru:2,rv:2}),l.box(_*d*.4,8,4,d*.22,2,x-8.6,9063225,{tw:.2,layer:D.TILE,ru:1});for(let M=0;M<7;M++){const b=g+11+M*((x-16)/7);l.box(_*(d*.5+.3),0,b,.8,8.6,.9,f,{tw:.7}),m(_*(d*.5+.06),2.4,b+(x-16)/14,1.3,3.8,Math.PI/2),m(_*(d*.31+.06),10.4,b+(x-16)/14,1.2,3,Math.PI/2)}}for(const _ of[-1,1]){const M=_*d*.34;let b=0;for(const[S,T]of[[6.6,9.5],[6.2,8],[5.9,9.5]]){l.box(M,b,g+3.6,S,T,S,u,{layer:D.PLASTER,ru:2,rv:2}),l.box(M,b+T-.3,g+3.6,S+.5,.45,S+.5,f);for(const P of[-1,1])for(const E of[-1,1])l.box(M+P*(S/2),b,g+3.6+E*(S/2),.95,T,.95,f);m(M,b+2,g+3.6-S/2-.06,1.4,T*.56),m(M+_*(S/2+.06),b+2,g+3.6,1.4,T*.56,Math.PI/2),b+=T}for(const S of[-1,1])for(const T of[-1,1])l.box(M+S*2.7,b,g+3.6+T*2.7,.8,1.9,.8,f,{tw:.3,td:.3});l.beam([M,b,g+3.6],[M,b+3.2,g+3.6],.2,5591884),l.beam([M-.8,b+2.2,g+3.6],[M+.8,b+2.2,g+3.6],.18,5591884)}l.box(0,0,g+3.2,d*.4,18,4.4,u,{layer:D.PLASTER,ru:2,rv:3}),l.box(0,18,g+3.2,d*.4,4,4.4,u,{tw:.05}),l.cyl(0,13.2,g+.98,.01,.01,.01,3,f);for(let _=0;_<12;_++){const M=_/12*6.283;l.box(Math.cos(M)*1.35,13+Math.sin(M)*1.35,g+.95,.62,.62,.2,_%2?4157352:11880506)}l.box(0,12.35,g+.93,1.5,1.5,.2,14861418),l.box(0,16.2,g+.95,1.5,1.5,.12,15789538);for(const[_,M,b]of[[0,2.6,5],[-d*.34,1.9,4],[d*.34,1.9,4]]){const S=_?g+.22:g+.9;l.box(_,0,S,M+.9,b+.6,.3,11052184),l.box(_,0,S-.1,M,b,.3,4860956,{layer:D.WOOD}),l.box(_,b+.6,S,M+.9,1.5,.3,11052184,{tw:.1})}l.box(0,0,g-.8,d*.9,.3,3,11183770),l.box(0,0,g-17,3.2,.8,3.2,11907234,{layer:D.STONE}),l.box(0,.8,g-17,1.5,1.8,1.5,13223094),l.cyl(0,2.6,g-17,.5,.2,1.7,9,14605266),l.cyl(0,4.25,g-17,.17,.14,.32,8,14605266),l.world();const p=Xe(h,0,g-17);s.addCircle(p[0],p[1],1.7,4),o(h,d,x-1,24);const v=Xe(h,0,g-12);r("nhatho","Nhà thờ Lớn Hà Nội",v[0],v[1],26,"Nhà thờ chính toà Thánh Giuse, khánh thành dịp Giáng sinh 1886, kiến trúc Gothic mô phỏng Nhà thờ Đức Bà Paris.")}{const h=ns(n.nhahatlon,-1,-.1),l=a(h.x,h.z).at(h.x,Wt,h.z,h.h),u=15255160,f=16182482,d=Math.min(h.w,36),x=h.d,g=-x/2,m=6976640;l.seed=230,l.box(0,0,4,d*.82,15,x-8,u,{layer:D.ARCH,ru:7,rv:3}),l.box(0,15,6,d*.8,5,x-16,m,{tw:.75,td:.8,layer:D.TON,ru:6}),l.box(0,0,g+8,d*.62,13.5,13,u,{layer:D.PLASTER,ru:6,rv:2});for(let _=0;_<6;_++)l.box(0,_*.17,g+.5+_*.35,d*.6-_*.6,.17,5-_*.7,13222318);const p=7;for(let _=0;_<p;_++){const M=(_/(p-1)-.5)*d*.56;l.box(M+d*.56/(p-1)/2,1,g+1.44,2.1,4,.12,4861727,{layer:_<p-1?D.COLON:Ze}),l.box(M,1,g+1.2,1.2,4.9,1.2,f),l.cyl(M,6.2,g+1.1,.46,.4,5.7,12,f),l.box(M,11.8,g+1.1,1.1,.4,1.1,f),_<p-1&&l.box(M+d*.56/(p-1)/2,6.7,g+1.42,1.9,4.6,.14,16777215,{layer:D.ARCH})}l.box(0,5.8,g+1.2,d*.62,.5,1.7,f),l.box(0,12.2,g+1.6,d*.64,1.1,2.4,f),l.box(0,13.3,g+2.2,d*.6,1.5,1.4,u,{layer:D.PLASTER,ru:4}),l.box(0,13.5,g+8,d*.6,4.2,11,m,{tw:.7,td:.6,layer:D.TON,ru:6});for(const _ of[-1,1]){const M=_*d*.38;l.box(M,0,g+6,d*.22,14.2,10,u,{layer:D.ARCH,ru:2,rv:3}),l.box(M,14.2,g+6,d*.24,.6,10.6,f),l.cyl(M,14.8,g+6,3.6,3.3,1.2,14,f);for(let b=0;b<6;b++){const S=b/6*1.5708,T=(b+1)/6*1.5708;l.cyl(M,16+Math.sin(S)*4.2,g+6,Math.cos(S)*3.4+.05,Math.cos(T)*3.4+.05,(Math.sin(T)-Math.sin(S))*4.2,14,m,{cap:b===5})}l.cyl(M,20.2,g+6,.35,.05,2,8,f)}l.world(),o(h,d*.86,x-3,18,0,1);const v=Xe(h,0,g-10);r("nhahat","Nhà hát Lớn Hà Nội",v[0],v[1],34,"Khánh thành năm 1911 theo hình mẫu Opéra Garnier Paris, nằm trên Quảng trường Cách mạng Tháng Tám.")}{const h=Ln(n.oquanchuong);let l=[1,0],u=1e9;s.roadGrid.each(h.x,h.z,14,v=>{const _=s.segDist(h.x,h.z,v);if(_<u){u=_;const M=Math.hypot(v.b[0]-v.a[0],v.b[1]-v.a[1]);l=[(v.b[0]-v.a[0])/M,(v.b[1]-v.a[1])/M]}});const f={x:h.x,z:h.z,h:Math.atan2(-l[0],-l[1])},d=a(f.x,f.z).at(f.x,0,f.z,f.h),x=10977898,g=15,m=7.5,p=(v,_,M,b=0)=>d.box(v,b,0,_,M,m,x,{layer:D.STONE,ru:Math.max(1,_/2.4),rv:M/2});p(-5,5,6.4),p(5,5,6.4),p(0,5.1,1.7,4.7);for(let v=0;v<6;v++){const _=(v+1)/6,M=2.5*(1-Math.sqrt(1-_*_));for(const b of[-1,1])d.box(b*(2.5-M/2),3+v*.3,0,M,.31,m-.02,x)}for(const v of[-1,1])d.box(v*5.6,0,.01,1.1,2.3,m+.03,3811874),d.box(v*5.6,2.3,.01,1.1,.5,m+.03,3811874,{tw:.3});d.box(0,6.4,0,g+.4,.35,m+.4,12101006);for(const v of[-1,1])for(let _=0;_<=14;_++)d.box((_/14-.5)*g,6.75,v*(m/2),.35,.8,.25,12101006);for(const v of[-1,1])for(let _=0;_<=6;_++)d.box(v*(g/2),6.75,(_/6-.5)*m,.25,.8,.35,12101006);d.box(0,6.7,0,5.4,2.8,3.8,14272418,{layer:D.PLASTER,ru:2}),d.box(0,6.9,-1.93,1.4,2,.05,5906453),d.box(0,6.9,1.93,1.4,2,.05,5906453),c(d,f,0,0,6.6,4.8,9.5,{rise:1.7}),d.world();for(const v of[-1,1])o(f,5,m,9,v*5.05);r("oquanchuong","Ô Quan Chưởng",f.x+l[0]*10,f.z+l[1]*10,20,"Cửa ô duy nhất còn lại của kinh thành Thăng Long, xây năm 1749 dưới triều Lê Hiển Tông.")}{const h=Ln(n.thapnuoc),l=Math.min(h.w,h.d)/2,u=a(h.x,h.z).at(h.x,Wt,h.z,0),f=12168855;u.cyl(0,0,0,l,l,9,28,f,{layer:D.STONE,ru:20,rv:4}),u.cyl(0,9,0,l+.4,l+.4,.5,28,10261375),u.cyl(0,9.5,0,l-.3,l-.3,8.5,28,f,{layer:D.STONE,ru:20,rv:4}),u.cyl(0,18,0,l+.35,l+.35,.6,28,10261375),u.cyl(0,18.6,0,l+.1,.6,3.6,28,8284760,{layer:D.TON,ru:20});for(let d=0;d<14;d++){const x=d/14*6.283,g=Math.cos(x),m=Math.sin(x),p=Math.PI/2-x;for(const[v,_,M]of[[.8,4.4,l],[10.6,4.6,l-.3]])u.box(g*(M+.03),v,m*(M+.03),1.3,_,.16,4932152,{ang:p}),u.box(g*(M+.03),v+_,m*(M+.03),1.3,.55,.16,4932152,{ang:p,tw:.3});u.box(g*(l+.15),0,m*(l+.15),.7,9,.5,10853254,{ang:Math.PI/2-x-.224})}u.world(),s.addCircle(h.x,h.z,l+.3,20),r("thapnuoc","Tháp nước Hàng Đậu",h.x+l+6,h.z,24,"Bốt Hàng Đậu – tháp nước đá xây năm 1894, một trong những công trình cấp nước đầu tiên của Hà Nội.")}{const h=ns(n.dongxuan,-1,.35),l=h.w,u=h.d,f=-u/2,d=a(h.x,h.z).at(h.x,Wt,h.z,h.h),x=15325092;d.box(0,0,3,l,10,u-6,x,{layer:D.OFFICE,ru:Math.round(l/4),rv:3,top:D.TON,topColor:9085090}),d.box(0,0,f+3,l,7.5,6,x,{layer:D.PLASTER,ru:12,rv:1});const g=5,m=l/g;for(let S=0;S<g;S++){const T=(S-(g-1)/2)*m,P=S===2?1.5:0;d.box(T,0,f+.6,m*.98,7.5+P,1.4,15786160,{layer:D.PLASTER,ru:3}),d.box(T,7.5+P,f+.6,m*.98,4.6,1.4,15786160,{tw:.08}),d.box(T,0,f-.12,m*.62,4.4,.1,16777215,{layer:S%2?D.SOUVENIR:D.CLOTHES,ru:3}),d.box(T,5.2,f-.12,m*.5,2,.1,16777215,{layer:D.ARCH,ru:4}),d.beam([T,12+P,f+.6],[T,14.4+P,f+.6],.12,13681820);for(const E of[-1,1])d.beam([T+E*m*.49,7.6+P,f-.15],[T,12.1+P,f-.15],.3,12011578)}d.world(),o(h,l,u,12);const p=Xe(h,0,f-.35),v=s.tile(p[0],p[1]),_=Math.cos(h.h),M=-Math.sin(h.h);s.panel(v,[p[0],Wt+8.2,p[1]],[-_,-M],13,1.9,s.atlas.add("CHỢ ĐỒNG XUÂN","#8c1f17","#ffe28a","#ffe28a"));const b=Xe(h,0,f-8);r("dongxuan","Chợ Đồng Xuân",b[0],b[1],30,"Khu chợ lớn nhất phố cổ, dựng năm 1889 với năm vòm cửa đặc trưng; nơi ghi dấu trận chiến mùa đông 1947.")}for(const[h,l,u]of[["camtu","camtu","Tượng đài Cảm Tử"],["quyettu","quyettu","Tượng đài Quyết Tử"]]){const f=Ln(n[h]),d=a(f.x,f.z).at(f.x,Wt,f.z,Math.PI/2),x=14999764;d.box(0,0,0,5,.5,4,11117204,{layer:D.STONE,ru:3}),d.box(0,.5,0,3,1.8,2.2,12235685);const g=(m,p,v,_)=>{d.cyl(m,2.3,p,.42*v,.3*v,1.1*v,7,x),d.cyl(m,2.3+1.1*v,p,.34*v,.26*v,.7*v,7,x),d.cyl(m,2.3+1.85*v,p,.16*v,.13*v,.34*v,8,x),d.beam([m,2.3+1.6*v,p],[m+_,2.3+2*v,p-.7],.18,x)};g(-.8,0,1.1,-.4),g(.1,-.3,1.3,.5),g(.9,.1,1.05,.5),d.beam([.2,2.3,-.9],[.7,7.2,-1.1],.12,x),d.world(),s.addCircle(f.x,f.z,2.3,6),l==="camtu"&&r(l,u,f.x,f.z,16,'"Quyết tử để Tổ quốc quyết sinh" – tưởng nhớ những chiến sĩ bảo vệ Thủ đô mùa đông 1946.')}{const u=a(312,720).at(312,Wt,720,Math.PI/2),f=7035450;for(let d=0;d<4;d++)u.box(0,d*.3,0,16-d*2.2,.3,16-d*2.2,12169635,{layer:D.STONE,ru:6,rv:.2});u.box(0,1.2,0,4.2,3.6,4.2,9394760,{tw:.92,td:.92,layer:D.STONE,ru:2,rv:2}),u.cyl(0,4.8,0,1.35,.85,3.2,12,f),u.cyl(0,8,0,.9,.62,1.7,12,f),u.cyl(0,9.75,0,.36,.33,.8,10,f),u.cyl(0,10.5,0,.44,.4,.45,10,f),u.box(0,10.95,0,1,.1,.7,f),u.beam([.7,9.3,0],[.9,8.1,-.8],.34,f),u.beam([-.7,9.3,0],[-.5,8.4,-.9],.34,f),u.box(-.4,8.3,-1,.25,.9,.25,9073738),u.world(),s.addCircle(312,720,4.8,12),r("lythaito","Tượng đài Lý Thái Tổ",300,720,24,"Vị vua dời đô từ Hoa Lư về Thăng Long năm 1010. Tượng đồng cao hơn 10 m nhìn ra hồ Gươm.")}{const u=a(-56,547).at(-56,Wt,547,-Math.PI/2);u.box(0,0,0,3.4,.6,3.4,11117204,{layer:D.STONE}),u.cyl(0,.6,0,.62,.5,5.2,10,12169632,{layer:D.STONE,ru:3,rv:2}),u.box(0,5.8,0,1.5,.3,1.5,11117204),u.cyl(0,6.1,0,.42,.26,1.3,9,5984568),u.cyl(0,7.4,0,.16,.14,.4,8,5984568),u.beam([.25,7.1,0],[.7,6.6,-.7],.12,5984568),u.beam([.7,7.4,-.75],[.7,5.9,-.6],.06,9079424),u.world(),s.addCircle(-56,547,1.8,8),r("vuale","Tượng đài vua Lê Thái Tổ",-56,547,16,"Vua Lê Lợi đứng trên cột đá, tay cầm gươm chỉ xuống hồ – nơi ông trả gươm báu cho Rùa Vàng.");const f=Ln(n.hoaphong),d=a(f.x,f.z).at(f.x,Wt,f.z,-f.a),x=10787976;let g=0;for(const[p,v]of[[4.4,3.6],[3.2,2.4],[2.3,1.9]]){for(const _ of[-1,1])for(const M of[-1,1])d.box(_*p*.36,g,M*p*.36,p*.28,v,p*.28,x,{layer:D.STONE});d.box(0,g+v*.68,0,p,v*.32,p,x,{layer:D.STONE,ru:2,rv:.4}),d.box(0,g+v,0,p+.5,.25,p+.5,9077617),g+=v+.25}c(d,{x:f.x,z:f.z,h:-f.a},0,0,2.3,2.3,Wt+g,{rise:1,color:9077617,curl:.3,eave:.4}),d.world();const m={x:f.x,z:f.z,h:-f.a};for(const p of[-1,1])for(const v of[-1,1]){const _=Xe(m,p*1.6,v*1.6);s.addCircle(_[0],_[1],.7,8)}r("hoaphong","Tháp Hòa Phong",f.x,f.z,16,"Di tích duy nhất còn lại của chùa Báo Ân (Quan Thượng) xưa bên hồ Gươm.")}{const[h,l]=e.buudien,u=a(h,l).at(h,0,l,Math.PI/2-.1);u.box(0,0,0,7,25,7,15130832,{layer:D.PLASTER,ru:1,rv:5});for(const[M,b,S]of[[0,-3.55,0],[0,3.55,0],[3.55,0,1.5708],[-3.55,0,1.5708]]){u.box(M,19.5,b,4.2,4.2,.2,16777215,{ang:S,layer:D.LAMP});const T=Math.cos(S),P=Math.sin(S),E=b<0||M<0?-.15:.15,y=S?E:0,L=S?0:E;u.beam([M+y,21.6,b+L],[M+y+T*.9,22.4,b+L-P*.9],.2,2236962),u.beam([M+y,21.6,b+L],[M+y-T*.2,23.2,b+L+P*.2],.14,2236962)}u.box(0,25,0,7.6,.6,7.6,13617334),u.world(),r("buudien","Bưu điện Hà Nội",h-24,l,30,"Toà nhà Bưu điện với tháp đồng hồ bên hồ Gươm – tiếng chuông giờ quen thuộc của người Hà Nội.");const f=Ln(n.mosque),d={x:f.x,z:f.z,h:-f.a},x=a(f.x,f.z).at(f.x,Wt,f.z,d.h),g=15855590;x.box(0,0,0,f.w,6,f.d,g,{layer:D.ARCH,ru:6,rv:1}),x.box(0,6,0,f.w+.4,.4,f.d+.4,4165498);for(let M=0;M<5;M++){const b=M/5*1.57,S=(M+1)/5*1.57;x.cyl(0,6.4+Math.sin(b)*2.8,0,Math.cos(b)*2.6+.03,Math.cos(S)*2.6+.03,(Math.sin(S)-Math.sin(b))*2.8,14,4165498)}for(const M of[-1,1])for(const b of[-1,1])x.cyl(M*f.w*.47,0,b*f.d*.47,.7,.55,9.5,8,g),x.cyl(M*f.w*.47,9.5,b*f.d*.47,.75,.05,1.3,8,4165498);x.world(),s.addPoly(n.mosque,7);const[m,p]=e.fountain,v=a(m,p).at(m,0,p,0);v.cyl(0,0,0,7.4,7.2,.75,26,11906720,{layer:D.STONE,ru:12,rv:.4,cap:!1}),v.cyl(0,.55,0,7,7,.02,26,7316400);for(let M=0;M<14;M++){const b=M/14*6.283;v.cyl(Math.cos(b)*4.6,.5,Math.sin(b)*4.6,.1,.2,2.1,6,15004148)}v.cyl(0,.5,0,.3,.6,4.2,9,15004148),v.world(),s.addCircle(m,p,7.5,1.4),r("dkng","Quảng trường Đông Kinh Nghĩa Thục",m+10,p+10,26,"Giao điểm sầm uất nhất phố cổ, cửa ngõ từ hồ Gươm vào 36 phố phường.");const _=(M,b,S,T,P,E,y,L)=>{let U=null,O=1e9;for(const j of t.buildings){if(j.n===void 0||!M.test(t.names[j.n]))continue;const et=zc(j.p);et.forEach((G,Z)=>{const at=et[(Z+1)%et.length],dt=Math.hypot(at[0]-G[0],at[1]-G[1]);if(dt<5)return;const ot=Math.hypot((G[0]+at[0])/2-b,(G[1]+at[1])/2-S)-dt*.3;ot<O&&(O=ot,U=[et,Z,dt])})}if(!U)return null;const[A,N,B]=U,q=A[N],H=A[(N+1)%A.length];s.sign(s.tile(q[0],q[1]),A,N,T,P,E,Math.min(y,B*.9),L,.35);const k=(H[1]-q[1])/B,W=-(H[0]-q[0])/B;return{x:(q[0]+H[0])/2,z:(q[1]+H[1])/2,h:Math.atan2(-k,-W)}};_(/Múa rối/,180,262,"NHÀ HÁT MÚA RỐI THĂNG LONG",4.6,1.9,11,["#8c1f17","#ffe28a"]);{const M=_(/Hỏa Lò/,-500,975,"MAISON CENTRALE",5.3,.9,6,["#3b4a3f","#f1ead8"]);if(M){const b=a(M.x,M.z).at(M.x,0,M.z,M.h);b.box(0,0,-.1,6.4,5.1,.5,9407096,{layer:D.STONE,ru:3,rv:3}),b.box(0,0,-.38,3.4,3.1,.12,2502698),b.cyl(0,3.1,-.38,1.7,1.7,.1,18,2502698);for(const S of[-1.1,-.4,.4,1.1])b.box(S,0,-.47,.08,3.1,.06,5858652);b.world()}}{const M={x:-666,z:1046,h:1.238},b=a(M.x,M.z).at(M.x,Wt,M.z,M.h),S=15122538;for(const[y,L,U]of[[-3.6,2.4,3.6],[0,3.4,5],[3.6,2.4,3.6]]){for(const O of[-1,1])b.box(y+O*L/2,0,0,.55,U,1.1,S,{layer:D.PLASTER});b.box(y,U-.9,0,L+.5,.9,1,S,{layer:D.PLASTER}),b.box(y,U,0,L+.9,.2,1.4,15918788)}c(b,M,0,0,4.4,1.8,Wt+5.2,{eave:.7}),c(b,M,-3.6,0,3,1.6,Wt+3.8,{eave:.5}),c(b,M,3.6,0,3,1.6,Wt+3.8,{eave:.5}),b.world();for(const y of[-4.8,-2.4,-1.7,1.7,2.4,4.8]){const L=Xe(M,y,0);s.addCircle(L[0],L[1],.4,4)}const T=Xe(M,0,-.56),P=Math.cos(M.h),E=-Math.sin(M.h);s.panel(s.tile(T[0],T[1]),[T[0],Wt+4.15,T[1]],[-P,-E],3.2,.72,s.atlas.add("CHÙA QUÁN SỨ","#7a1712","#f3c64c","#f3c64c"))}r("muaroi","Nhà hát Múa rối Thăng Long",e.muaroi[0]-16,e.muaroi[1]+6,22,"Sân khấu múa rối nước nổi tiếng, diễn tích trò dân gian đồng bằng Bắc Bộ quanh năm."),r("bachma","Đền Bạch Mã",e.bachma[0]+6,e.bachma[1]-26,24,"Trấn Đông của Thăng Long tứ trấn, thờ thần Long Đỗ – ngôi đền cổ nhất phố cổ (76 Hàng Buồm)."),r("hoalo","Di tích Nhà tù Hỏa Lò",e.hoalo[0]+28,e.hoalo[1]+12,45,'Nhà tù do Pháp xây năm 1896, từng giam giữ nhiều chiến sĩ cách mạng; phi công Mỹ gọi là "Hanoi Hilton".'),r("trangtien","Phố Tràng Tiền",e.trangtien[0],e.trangtien[1]-60,26,"Con phố kiểu Pháp nối hồ Gươm với Nhà hát Lớn, nổi tiếng với hiệu sách và kem Tràng Tiền."),r("quansu","Chùa Quán Sứ",e.quansu[0]-34,e.quansu[1]-16,45,"Ngôi chùa từ thế kỷ 15, nay là trụ sở Trung ương Giáo hội Phật giáo Việt Nam.")}return dg(s,r),i}function dg(s,t){const e=(u,f)=>s.tile(u,f).base.world();for(const u of s.edges){if(!u.h)continue;const f=/Long Biên/.test(u.name),d=f?7236198:8092280;let x=0;for(let g=1;g<u.pts.length;g++){const m=u.pts[g-1],p=u.pts[g],v=u.h[g-1],_=u.h[g],M=Math.hypot(p[0]-m[0],p[1]-m[1]);if(M<.05)continue;const b=(p[0]-m[0])/M,S=(p[1]-m[1])/M,T=u.w/2+.35,P=(O,A,N)=>[O[0]-S*A,N,O[1]+b*A],E=e(m[0],m[1]),y=.45;E.quad(P(m,T,v+.03),P(p,T,_+.03),P(p,-T,_+.03),P(m,-T,v+.03),d,D.CONCRETE,0,0,M/4,T/2),E.quad(P(m,-T,v-y),P(p,-T,_-y),P(p,T,_-y),P(m,T,v-y),6118232);const L=Math.min(v,_)<2.4,U=u.cum[g]<9||u.cum[g-1]>u.len-9;for(const O of[-1,1]){const A=P(m,O*T,0),N=P(p,O*T,0),B=L?0:v-y,q=L?0:_-y,H=.03,k=[A[0],B,A[2]],W=[N[0],q,N[2]],j=[A[0],v+H,A[2]],et=[N[0],_+H,N[2]];O>0?E.quad(W,k,j,et,9407363,D.CONCRETE,0,0,M/4,.3):E.quad(k,W,et,j,9407363,D.CONCRETE,0,0,M/4,.3),U||(f?(E.beam([A[0],v+1,A[2]],[N[0],_+1,N[2]],.08,7031354),E.beam([A[0],v+.5,A[2]],[N[0],_+.5,N[2]],.06,7031354),E.beam([A[0],v,A[2]],[A[0],v+1,A[2]],.09,7031354)):(E.quad(P(m,O*T-O*.1,v),P(p,O*T-O*.1,_),P(p,O*T-O*.1,_+.8),P(m,O*T-O*.1,v+.8),12038822),E.quad(P(p,O*T+O*.12,_),P(m,O*T+O*.12,v),P(m,O*T+O*.12,v+.8),P(p,O*T+O*.12,_+.8),12038822),E.quad(P(m,O*T+.12,v+.8),P(p,O*T+.12,_+.8),P(p,O*T-.12,_+.8),P(m,O*T-.12,v+.8),13223096)),s.addSeg(A[0],A[2],N[0],N[2],Math.min(v,_)+1.1,L?-9:Math.min(v,_)-.5))}u.cum[g]-x>22&&v>3.2&&!s.onRoad(m[0],m[1])&&!(f&&m[0]>40)&&(x=u.cum[g],E.cyl(m[0],-2,m[1],.7,.7,v-y+2,10,10722963),E.box(m[0],v-y-.7,m[1],T*1.7,.7,1.1,10722963,{ang:Math.atan2(-b,-S)}),s.addCircle(m[0],m[1],.8,v-1))}}const n=s.map.rail,i=[];for(let u=0;u<n.length;u+=2)i.push([n[u]/10,n[u+1]/10]);const r=[i[0]];for(let u=1;u<i.length;u++){const f=i[u-1],d=i[u],x=Math.max(1,Math.round(Math.hypot(d[0]-f[0],d[1]-f[1])/4));for(let g=1;g<=x;g++)r.push([f[0]+(d[0]-f[0])*g/x,f[1]+(d[1]-f[1])*g/x])}const a=[0];for(let u=1;u<r.length;u++)a.push(a[u-1]+Math.hypot(r[u][0]-r[u-1][0],r[u][1]-r[u-1][1]));let o=0;r.forEach((u,f)=>{!o&&u[0]>-84&&u[1]<-600&&(o=a[f])});const c=u=>(u=Math.min(1,Math.max(0,u)),u*u*(3-2*u)),h=r.map((u,f)=>a[f]>o?4.8+4.2*c((a[f]-o)/130):u[1]>130?Wt+.02:u[1]>-60?Wt+(4.8-Wt)*c((130-u[1])/190):4.8),l=7030840;for(let u=1;u<r.length;u++){const f=r[u-1],d=r[u],x=h[u-1],g=h[u],m=a[u]-a[u-1];if(m<.05||f[0]<s.R.x0||f[1]>s.R.z1)continue;const p=(d[0]-f[0])/m,v=(d[1]-f[1])/m,_=(y,L,U)=>[y[0]-v*L,U,y[1]+p*L],M=e(f[0],f[1]),b=a[u]>o,S=b?2.4:2.3;x>.35?M.quad(_(f,S,x),_(d,S,g),_(d,-S,g),_(f,-S,x),8222316,D.CONCRETE,0,0,1,1):s.onRoad(f[0],f[1])||M.quad(_(f,1.5,x+.02),_(d,1.5,g+.02),_(d,-1.5,g+.02),_(f,-1.5,x+.02),9077111,D.CONCRETE,0,0,1,1);const T=x<.35,P=T?.05:.1;if(!T||!s.onRoad(f[0],f[1]))for(let y=0;y<5;y++){const L=(y+.5)/5,U=[f[0]+p*m*L,f[1]+v*m*L],O=x+(g-x)*L;M.beam(_(U,-.95,O+P/2),_(U,.95,O+P/2),.22,5982780,.08)}const E=T&&s.onRoad(f[0],f[1])?0:P+.07;for(const y of[-.5,.5])M.beam(_(f,y,x+E),_(d,y,g+E),.07,9140845,.13);if(!b&&x>.35){let y=!1;for(const O of[0,.5,1])for(const A of[-1.8,0,1.8]){const N=_([f[0]+p*m*O,f[1]+v*m*O],A,0);s.onRoad(N[0],N[2])&&(y=!0)}const L=x>4.6&&f[1]<0&&f[1]>-540,U=u%2/2;for(const O of[-1,1]){const A=O*S,N=_(f,A,0),B=_(d,A,0),q=y?x-.9:0,H=[N[0],q,N[2]],k=[B[0],q,B[2]],W=[B[0],g+.35,B[2]],j=[N[0],x+.35,N[2]],et=y?[7300956,D.CONCRETE,0,0,1,.2]:L?[16777215,D.MURAL,O>0?1-U:U,0,O>0?.5-U:U+.5,1]:[11576978,D.STONE,0,0,2,x/2];O>0?M.quad(k,H,j,W,et[0],et[1],et[2],et[3],et[4],et[5]):M.quad(H,k,W,j,...et),y||s.addSeg(N[0],N[2],B[0],B[2],x+.3)}y&&M.quad(_(f,-S,x-.9),_(d,-S,g-.9),_(d,S,g-.9),_(f,S,x-.9),5854027)}if(b&&u%2===0){const y=r[u-2]||f,L=h[u-2]??x,U=a[u]-a[u-2],O=a[u]-o,A=H=>{if(H<95)return 0;const k=(H-95)%128/128;return 5.2+9.5*Math.pow(Math.abs(Math.cos(Math.PI*k)),2.2)},N=A(O-U),B=A(O);M.quad(_(y,-S,L-.7),_(d,-S,g-.7),_(d,S,g-.7),_(y,S,L-.7),4997176);for(const H of[-1,1]){const k=H*2.75;M.beam(_(y,k,L-.35),_(d,k,g-.35),.3,l,.7),N&&B&&(M.beam(_(y,k,L+N),_(d,k,g+B),.28,l,.36),M.beam(_(d,k,g),_(d,k,g+B),.2,l),u/2%2?M.beam(_(y,k,L),_(d,k,g+B),.16,l):M.beam(_(y,k,L+N),_(d,k,g),.16,l))}B&&M.beam(_(d,-2.75,g+B),_(d,2.75,g+B),.18,l);const q=((O-95)%128+128)%128;(O>60&&q<U||O<95&&u%12===0&&!s.onRoad(d[0],d[1]))&&(M.box(d[0],-3,d[1],9.5,g+2.2,2.6,10721926,{ang:Math.atan2(-p,-v),tw:.9,td:.8,layer:D.STONE,ru:4,rv:4}),s.addCircle(d[0],d[1],2,g-1))}}s.rail={pts:r,cum:a,h,len:a.at(-1)},t("longbien","Cầu Long Biên",-20,-712,45,"Cây cầu thép dài hơn 2 km do Daydé & Pillé xây 1899–1902, chứng nhân lịch sử bắc qua sông Hồng."),t("phunghung","Phố bích họa Phùng Hưng",-600,-170,40,"127 vòm cầu đá của đường tàu trên cao, được các họa sĩ Việt – Hàn vẽ lại ký ức Hà Nội xưa."),t("duongtau","Phố đường tàu",-655,215,45,"Đường ray chạy sát hiên nhà giữa Trần Phú và Phùng Hưng – hãy tránh ra khi nghe còi tàu!")}let Qn=!1;function pg(s,t,e,n){const i=s.parameters,r=(a,o)=>Math.max(o,Math.min(a,Math.ceil(a*.55)));if(s.computeBoundingSphere(),s.boundingSphere.radius*Math.max(t,e,n)<.035)return null;switch(s.type){case"CapsuleGeometry":return new ls(i.radius,i.length,1,5);case"SphereGeometry":return new _n(i.radius,r(i.widthSegments,6),r(i.heightSegments,3),i.phiStart,i.phiLength,i.thetaStart,i.thetaLength);case"CylinderGeometry":return new en(i.radiusTop,i.radiusBottom,i.height,r(i.radialSegments,5),1,i.openEnded||i.radiusTop<.05,i.thetaStart,i.thetaLength);case"ConeGeometry":return new fs(i.radius,i.height,8,1,i.openEnded);case"TorusGeometry":return new ri(i.radius,i.tube,4,r(i.tubularSegments,5),i.arc);default:return s}}class Bn{constructor(){this.p=[],this.n=[],this.c=[],this.s=[],this.v=[],this.part=0,this.slot=0,this.piv=[0,0,0]}set(t,e=0,n=this.piv){return this.part=t,this.slot=e,this.piv=n,this}add(t,e,n=0,i=0,r=0,a=0,o=0,c=0,h=1,l=1,u=1,f=this.slot){if(Qn&&!(t=pg(t,h,l,u)))return this;t.index&&(t=t.toNonIndexed());const d=new te().compose(new I(n,i,r),new yn().setFromEuler(new hi(a,o,c)),new I(h,l,u));t=t.clone().applyMatrix4(d);const x=new Nt(e),g=t.attributes.position.array,m=t.attributes.normal.array;for(let p=0;p<g.length;p+=3)this.p.push(g[p],g[p+1],g[p+2]),this.n.push(m[p],m[p+1],m[p+2]),this.c.push(x.r,x.g,x.b),this.s.push(this.part,f),this.v.push(...this.piv);return this}box(t,e,n,i,r,a,o,c,h,l,u){return this.add(new Fn(t,e,n),i,r,a,o,c,h,l,1,1,1,u)}cyl(t,e,n,i,r,a,o,c,h,l,u=8,f){return this.add(new en(e,t,n,u),i,r,a,o,c,h,l,1,1,1,f)}ball(t,e,n,i,r,a=1,o=1,c=1,h,l=9,u=7){return this.add(new _n(t,l,u),e,n,i,r,0,0,0,a,o,c,h)}tube(t,e,n,i,r,a=6){Qn&&(a=3);const o=new I(e[0]-t[0],e[1]-t[1],e[2]-t[2]),c=new en(n,n,o.length(),a);return c.applyQuaternion(new yn().setFromUnitVectors(new I(0,1,0),o.normalize())),c.type="tube",this.add(c,i,(t[0]+e[0])/2,(t[1]+e[1])/2,(t[2]+e[2])/2,0,0,0,1,1,1,r)}side(t,e,n,{top:i=1,bevel:r=.05,slot:a=this.slot,x:o=0}={}){const c=new Oh(t.map(([x,g])=>new lt(x,g))),h=new Ha(c,{depth:e-r*2,bevelEnabled:r>0,bevelSize:r,bevelThickness:r,bevelSegments:Qn?1:2,curveSegments:Qn?2:4});h.translate(0,0,-(e-r*2)/2),h.rotateY(-Math.PI/2);const l=t.map(x=>x[1]),u=Math.min(...l),f=Math.max(...l),d=h.attributes.position;if(i!==1){for(let x=0;x<d.count;x++)d.setX(x,d.getX(x)*(1+(i-1)*Ut((d.getY(x)-u)/(f-u),0,1)));h.computeVertexNormals()}return this.add(h,n,o,0,0,0,0,0,1,1,1,a)}build(){const t=new de,e=(n,i,r)=>t.setAttribute(n,new Jt(i,r));return e("position",this.p,3),e("normal",this.n,3),e("aCol",this.c,3),e("aPS",this.s,2),e("aPiv",this.v,3),t}}const Wh=`vec3 rX(vec3 p,float a){float c=cos(a),s=sin(a);return vec3(p.x,p.y*c-p.z*s,p.y*s+p.z*c);}
vec3 rY(vec3 p,float a){float c=cos(a),s=sin(a);return vec3(p.x*c+p.z*s,p.y,-p.x*s+p.z*c);}
vec3 rZ(vec3 p,float a){float c=cos(a),s=sin(a);return vec3(p.x*c-p.y*s,p.x*s+p.y*c,p.z);}
vec3 unp(float f){return pow(vec3(floor(f/65536.0),floor(mod(f,65536.0)/256.0),mod(f,256.0))/255.0,vec3(2.2));}
attribute vec2 aPS; attribute vec3 aCol; varying vec3 vTint; varying float vEm;`,mg=Wh+`
attribute vec4 iA,iB,iC,iD,iCol;
void poseIt(inout vec3 p, inout vec3 n){
  int q=int(aPS.x+0.5); float a;
  if(q>=20){ int k=q-20; if(((int(iD.z+0.5)>>k)&1)==0){p=vec3(0.0);return;} q = k<=3 ? 2 : (k==5 ? 0 : 1); }
  if(q==8||q==10){ a=q==8?iB.z:iB.w; p=rX(p,a); n=rX(n,a); p.y-=0.43; q-=1; }
  if(q==7||q==9){ float s=q==7?-1.0:1.0; a=q==7?iB.x:iB.y; p=rX(p,a); n=rX(n,a); p+=vec3(s*0.092,-0.02,0.0); q=0; }
  if(q==4||q==6){ a=q==4?iA.z:iA.w; p=rX(p,a); n=rX(n,a); p.y-=0.27; q-=1; }
  if(q==3||q==5){ float s=q==3?-1.0:1.0; a=q==3?iA.x:iA.y; p=rX(rZ(p,s*iC.w),a); n=rX(rZ(n,s*iC.w),a); p+=vec3(s*0.205,0.455,0.0); q=1; }
  if(q==2){ p=rY(rX(p,iD.y),iD.x); n=rY(rX(n,iD.y),iD.x); p.y+=0.53; q=1; }
  if(q==1){ p=rY(rX(p,iC.x),iC.y); n=rY(rX(n,iC.x),iC.y); }
  p.y+=iC.z; p*=iD.w;
}
void tintIt(){ vEm=0.0; int s=int(aPS.y+0.5); vTint = s==1?unp(iCol.x)*aCol : s==2?unp(iCol.y)*aCol : s==3?unp(iCol.z)*aCol : s==4?unp(iCol.w)*aCol : aCol; }`,gg=Wh+`
attribute vec3 aPiv; attribute vec4 iV; uniform float uNight;
void poseIt(inout vec3 p, inout vec3 n){ int q=int(aPS.x+0.5); if(q==0) return; p-=aPiv; if(q==1||q==2){ p=rX(p,iV.x); n=rX(n,iV.x); } if(q>=2){ p=rY(p,-iV.y); n=rY(n,-iV.y); } p+=aPiv; }
void tintIt(){ int s=int(aPS.y+0.5); vTint = s==1?unp(iV.z)*aCol : aCol; vEm = s==2 ? 0.15+uNight*1.6 : s==3 ? 0.1+uNight*0.7+iV.w*0.9 : 0.0; }`;function Oc(s,t,e){return s.onBeforeCompile=n=>{n.uniforms.uNight=ue.night,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+t),e?n.vertexShader=n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vec3 nn=vec3(0.0,1.0,0.0); poseIt(transformed, nn); tintIt();`):(n.vertexShader=n.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
vec3 posed = position; poseIt(posed, objectNormal); tintIt();`).replace("#include <begin_vertex>","vec3 transformed = posed;"),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vTint; varying float vEm;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb *= vTint;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += vTint * vEm;`))},s}const xg=new hi(0,0,0,"YXZ"),Fc=new te;class kc{constructor(t,e,n,i,r,a=!1){this.cap=r,this.attrs=i,this.n=0;const o=e;this.arr=i.map(h=>{const l=new ya(new Float32Array(r*4),4);return l.setUsage(Po),o.setAttribute(h,l),l});const c=Oc(a?new Hh({shininess:60,specular:5592405}):new Zn,n,!1);this.mesh=new ur(o,c,r),this.mesh.customDepthMaterial=Oc(new Ch({depthPacking:hh}),n,!0),this.mesh.instanceMatrix.setUsage(Po),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.receiveShadow=!1,t.add(this.mesh)}begin(){this.n=0}push(t,e,n,i,r,a,...o){if(this.n>=this.cap)return!1;const c=this.n++;Fc.makeRotationFromEuler(xg.set(r,i,a)).setPosition(t,e,n),Fc.toArray(this.mesh.instanceMatrix.array,c*16);for(let h=0;h<o.length;h++)this.arr[h].array.set(o[h],c*4);return!0}end(){var t,e;this.mesh.count=this.n,this.mesh.visible=this.n>0;for(const n of[this.mesh.instanceMatrix,...this.arr])(t=n.clearUpdateRanges)==null||t.call(n),(e=n.addUpdateRange)==null||e.call(n,0,this.n*n.itemSize),n.needsUpdate=!0}}const ie={NONLA:1,HELMET:2,LONGHAIR:4,CAP:8,BAG:16,DRESS:32,GANH:64};function _g(){const s=new Bn,t=16777215,e=(n,i)=>new ls(n,i,2,7);s.set(0,2).ball(.15,t,0,0,0,1.08,.75,.82),s.set(1,1).add(new en(.185,.145,.42,9),t,0,.25,0,0,0,0,1.05,1,.66).ball(.19,t,0,.43,0,1.12,.45,.66).box(.012,.36,.01,14540253,0,.26,-.126),s.set(1,4).cyl(.05,.05,.12,t,0,.53,0),s.set(2,4).ball(.105,t,0,.15,0,.92,1.18,1,4,10,8).ball(.018,t,0,.14,-.108,1,1.3,1).ball(.02,t,-.1,.15,0,.6,1.3,1).ball(.02,t,.1,.15,0,.6,1.3,1),s.set(2,0);for(const n of[-1,1])s.ball(.014,1511951,n*.037,.172,-.094,1.1,.75,.5).box(.036,.007,.01,1906194,n*.037,.196,-.097);s.box(.042,.009,.008,10243912,0,.088,-.095),s.set(2,3).add(new _n(.113,10,6,0,6.2832,0,1.75),t,0,.17,.014,.28,0,0,.97,1.1,1);for(const[n,i,r]of[[3,4,-1],[5,6,1]])s.set(n,1).add(e(.053,.12),t,0,-.07,0),s.set(n,4).add(e(.04,.2),t,0,-.14,0),s.set(i,4).add(e(.036,.19),t,0,-.115,0).ball(.044,t,0,-.27,-.005,.7,1.15,1);for(const[n,i]of[[7,8],[9,10]])s.set(n,2).add(e(.076,.32),t,0,-.2,0),s.set(i,2).add(e(.056,.3),t,0,-.18,0),s.set(i,0).box(.09,.07,.24,2893346,0,-.42,-.045).box(.094,.022,.25,15328730,0,-.455,-.045);s.set(20,0).add(new fs(.25,.17,14,1,!0),14929818,0,.29,0).add(new fs(.25,.165,14,1,!0),11770982,0,.288,0,Math.PI,0,0,1,-1,1).tube([.1,.22,-.02],[.02,.03,-.07],.006,12605034).tube([-.1,.22,-.02],[-.02,.03,-.07],.006,12605034),s.set(21,1).add(new _n(.142,11,6,0,6.2832,0,1.65),t,0,.165,.008,.08).box(.19,.02,.09,2236962,0,.2,-.145,.2,0,0,0),s.set(22,3).add(new ls(.085,.24,2,7),t,0,0,.078,0,0,0,1.12,1,.5),s.set(23,1).add(new _n(.12,10,4,0,6.2832,0,1.45),t,0,.18,.005).box(.15,.016,.11,t,0,.205,-.145),s.set(24,0).box(.26,.36,.14,3099235,0,.29,.19).box(.2,.14,.05,4022916,0,.2,.28),s.set(25,1).add(new en(.155,.25,.72,9,1,!0),t,0,-.3,0,0,0,0,1,1,.75),s.set(26,0).tube([.2,.55,-.85],[.2,.55,.85],.022,11569742);for(const n of[-1,1]){for(const[i,r]of[[-.2,0],[.2,0],[0,-.2],[0,.2]])s.tube([.2,.55,n*.8],[.2+i,-.42,n*.8+r],.006,9071418);s.cyl(.18,.27,.16,11109194,.2,-.46,n*.8,0,0,0,10);for(let i=0;i<7;i++)s.ball(.07,[14716972,6131516,14271036,13190714][(i+(n>0?1:0))%4],.2+Math.cos(i*.9)*.13,-.34+i%2*.05,n*.8+Math.sin(i*.9)*.13,1,1,1,0,6,5)}return s.build()}const vg=[14857356,14263676,13604976,15253404,12880994],Mg=[15781298,15319202,8015413],yg=[1511951,2037523,2760216,1183502],bg=[15921386,2899541,11680307,4876877,14266444,9414584,2040358,8014699,13222320,4947880,14252634,14927052,6053695,10134440,3964280,15850928],Sg=[2303531,3096408,4934213,6969928,3625070,1710878,8615520,5858155];class ai{constructor(t,e={}){const n=bn(t);this.seed=t,this.x=this.y=this.z=this.h=0,this.pitch=this.roll=0,this.A=new Float32Array(4),this.B=new Float32Array(4),this.C=new Float32Array([0,0,.92,.07]),this.D=new Float32Array([0,0,0,1]),this.female=e.female??n()<.48;const i=e.tourist??n()<.16;let r=0;if(this.female&&n()<.85&&(r|=ie.LONGHAIR),e.flags!==void 0)r|=e.flags;else{const o=n();i?(o<.7&&(r|=ie.BAG),o>.5&&(r|=ie.CAP)):o<.1?r|=ie.NONLA:o<.2?r|=ie.CAP:this.female&&o<.3&&(r|=ie.DRESS)}this.dress=!!(r&ie.DRESS),this.flags=r,this.west=i,this.D[2]=r,this.D[3]=(this.female?.93:.985)*(.96+n()*.09)*(i?1.05:1);const a=this.dress?kt([16052716,13777738,6003664,15047348,8369551,15188047],n):kt(bg,n);this.col=new Float32Array([e.shirt??a,e.pants??(this.dress?16052716:kt(Sg,n)),i&&n()<.6?kt([11569742,6964520,13676656],n):n()<.1?10130572:kt(yg,n),kt(i?Mg:vg,n)]),this.phase=n()*6.28,this.blend=0,this.run=0}flag(t,e){this.D[2]=e?this.D[2]|t:this.D[2]&~t}walk(t,e,n=0){const{A:i,B:r,C:a,D:o}=this;this.phase+=t*(e>.05?2.7+e*1.75:1.1),this.blend=Qt(this.blend,Ut(e/1.1,0,1),11,t),this.run=Qt(this.run,Ut((e-2.3)/2.6,0,1),9,t);const c=this.phase,h=this.blend,l=this.run,u=1-n,f=Math.sin(c),d=Math.cos(c),x=(.46+.5*l)*h*u,g=(.62+1.05*l)*h*u;r[0]=f*x+.12*l*h+n*.2,r[1]=-f*x+.12*l*h+n*.95,r[2]=-(Math.max(0,d)*g+.06)-n*.6,r[3]=-(Math.max(0,-d)*g+.06)-n*1.25,i[0]=-f*x*.85+n*.6,i[1]=f*x*.85+n*.4,i[2]=i[3]=.14+(.12+1.35*l)*h+n*.4,a[0]=-(.03+.17*l)*h,a[1]=f*.09*h,a[2]=.92+(Math.abs(d)-.6)*(.03+.05*l)*h*u,a[3]=.08+n*.6,o[0]=Qt(o[0],0,6,t),o[1]=.1*l*h,this.D[2]&ie.GANH&&(i[1]=1.9,i[3]=.9,i[0]*=.5)}sitStool(){this.B.set([1.42,1.5,-1.5,-1.45]),this.A.set([.55,.75,.75,.9]),this.C.set([-.1,0,.13,.1])}sitLive(t){const e=Math.sin(t*.7+this.phase),n=Math.max(0,Math.sin(t*.45+this.phase*2));this.sitStool(),this.A[1]=.6+n*.75,this.A[3]=.9+n*1.1,this.D[0]=e*.5,this.D[1]=-.05+.1*n}ride(t=0,e=0){this.B.set([1.12,1.12-e*.75,-1.25,-1.25+e*1]),this.A.set([1-t*.4,1+t*.4,.28,.28]),this.C.set([-.1,0,0,.13]),this.D[0]=-t*.4,this.D[1]=.08}pillion(){this.B.set([1.2,1.2,-1.3,-1.3]),this.A.set([.75,.75,.85,.85]),this.C.set([-.04,0,0,.12])}drive(t=0){this.B.set([1.45,1.45,-1,-1]),this.A.set([1-t*.5,1+t*.5,.35,.35]),this.C.set([.12,0,0,.08]),this.D[0]=-t*.3}pedal(t){const e=Math.sin(t),n=Math.cos(t);this.B.set([.95+e*.38,.95-e*.38,-1.05-n*.4,-1.05+n*.4]),this.A.set([.95,.95,.2,.2]),this.C.set([-.2,0,0,.12])}talk(t){this.A[0]=.5+Math.sin(t*3+this.phase)*.35,this.A[2]=1.1+Math.sin(t*4.1)*.35,this.A[1]=.25,this.A[3]=.9+Math.sin(t*2.7)*.3,this.D[1]=Math.sin(t*5)*.05}guard(){this.A[0]=.95,this.A[1]=.85,this.A[2]=1.85,this.A[3]=1.95,this.C[3]=.16}}const Eg=1513498,Bc=12172736;function Oe(s,t,e,n,i,r,a,o=5,c=!1){s.set(a,0,[t,e,n]);const h=c?.022:i*.24;if(s.add(new ri(i-h,h,6,16),Eg,t,e,n,0,Math.PI/2,0,1,1,c?1:Math.max(1,r/(2*h))),c)for(let l=0;l<6;l++)s.box(.006,(i-h)*2,.006,Bc,t,e,n,l*Math.PI/6);else{s.cyl(i*.6,i*.6,r*.8,5527644,t,e,n,0,0,Math.PI/2,12);for(let l=0;l<o;l++)s.box(r*.92,i*1.25,i*.16,Bc,t,e,n,l*Math.PI/o)}s.set(0,0,[0,0,0])}function Hc(s){const t=new Bn,e=16777215,n=s==="scooter",i=2303272,r=.285,a=-.63,o=.62,c=[0,.29,a];Oe(t,0,.29,a,r,.09,2,5),Oe(t,0,.29,o,r,.1,1,5),(l=>{t.set(3,0,c),l(),t.set(0,0,[0,0,0])})(()=>{for(const l of[-1,1])t.tube([l*.075,.29,a],[l*.075,.78,a+.2],.02,10396582),t.tube([0,1,a+.25],[l*.32,1.03,a+.34],.013,i),t.tube([l*.24,1.02,a+.31],[l*.35,1.03,a+.35],.02,i),t.tube([l*.2,1.02,a+.29],[l*.29,1.24,a+.22],.006,i),t.box(.12,.075,.015,3818312,l*.3,1.26,a+.22,.1);t.add(new ri(r+.03,.05,5,8,1.9),e,0,.29,a,0,Math.PI/2,0,1,1,1.2,1),t.ball(.12,e,0,.99,a+.2,1.25,.8,.9,1).ball(.075,16774876,0,.98,a+.105,1.25,.8,.5,2);for(const l of[-1,1])t.ball(.03,15768108,l*.14,.97,a+.13,1,.8,.7,0,6,4)}),n?(t.side([[-.5,.38],[-.38,.95],[-.3,.95],[-.26,.36],[.05,.3],[.08,.24],[-.4,.24]],.36,e,{slot:1,top:.7,bevel:.03}).side([[0,.28],[.03,.68],[.8,.8],[.88,.66],[.6,.45],[.3,.28]],.34,e,{slot:1,top:.8,bevel:.04}).box(.26,.045,.34,i,0,.32,-.12),t.side([[0,.69],[.06,.78],[.35,.79],[.78,.86],[.76,.79]],.27,i,{bevel:.03})):(t.side([[-.44,.5],[-.36,.9],[-.29,.88],[-.22,.52],[.1,.42],[.08,.3],[-.3,.32]],.3,e,{slot:1,top:.55,bevel:.03}).side([[0,.46],[.02,.66],[.8,.78],[.85,.68],[.45,.52]],.22,e,{slot:1,bevel:.03}).box(.2,.2,.3,7633019,0,.36,-.02).tube([.12,.27,0],[.12,.33,.85],.04,10857133),t.side([[-.02,.67],[.05,.77],[.75,.82],[.74,.75]],.25,i,{bevel:.03}),t.tube([-.28,.25,-.05],[.28,.25,-.05],.013,i));for(const l of[-1,1])t.tube([l*.1,.3,o],[l*.12,.64,o-.05],.022,9278101);return t.add(new ri(r+.03,.045,5,7,1.5),i,0,.29,o,0,Math.PI/2,0,1,1,1.3),t.box(.16,.07,.04,14165532,0,.75,.9,0,0,0,3).box(.17,.13,.012,16052970,0,.58,.92,.25).tube([-.12,.82,.7],[-.12,.82,.95],.012,10396582).tube([.12,.82,.7],[.12,.82,.95],.012,10396582),t.build()}function Tg(){const s=new Bn,t=16777215,e=-.52,n=.52,i=.33;Oe(s,0,i,e,i,.04,2,0,!0),Oe(s,0,i,n,i,.04,1,0,!0),s.set(0,1);for(const[r,a]of[[[0,.75,-.36],[0,.3,.05]],[[0,.72,-.35],[0,.72,.18]],[[0,.3,.05],[0,.86,.22]],[[0,.3,.05],[0,i,n]],[[0,.72,.18],[0,i,n]]])s.tube(r,a,.018,t);s.set(3,0,[0,i,e]).tube([0,i,e],[0,.95,-.34],.016,9278101).tube([-.27,.99,-.26],[.27,.99,-.26],.013,3356218).box(.32,.2,.24,9206364,0,.82,-.6),s.set(0,0).box(.15,.06,.24,2760988,0,.88,.22).tube([-.13,.3,.05],[.13,.3,.05],.02,3356218).box(.2,.03,.4,3356218,0,.72,.6);for(const r of[-1,1]){s.cyl(.22,.26,.4,11109194,r*.3,.6,.6,0,0,0,9);for(let a=0;a<16;a++)s.ball(.075,[15225706,16183522,15778620,13659312,15169068][a%5],r*.3+Math.cos(a*2.4)*.17*(.3+a%3*.35),.9+a%4*.06,.6+Math.sin(a*2.4)*.17*(.3+a%3*.35),1,1,1,0,5,4).tube([r*.3,.75,.6],[r*.3+Math.cos(a*2.4)*.14,.88,.6+Math.sin(a*2.4)*.14],.012,5143096)}return s.build()}function wg(){const s=new Bn,t=16777215,e=13225680;for(const n of[-1,1])Oe(s,n*.52,.33,-.75,.33,.04,2,0,!0);Oe(s,0,.33,.95,.33,.04,1,0,!0),s.set(0,0).tube([-.52,.33,-.75],[.52,.33,-.75],.02,e);for(const n of[-1,1])s.tube([n*.42,.4,-1.05],[n*.42,.42,-.3],.02,e).tube([n*.42,.42,-.3],[n*.45,1.15,-.2],.02,e).tube([n*.47,.72,-.9],[n*.47,.75,-.25],.025,e).tube([n*.45,1.15,-.2],[n*.45,1.75,-.32],.014,e).tube([n*.06,.33,.95],[0,.72,.6],.016,e);return s.box(.86,.12,.55,11740702,0,.48,-.52).box(.86,.62,.1,11740702,0,.82,-.2,.16).box(.7,.04,.32,8018488,0,.2,-1.12),s.add(new en(.72,.72,.96,10,1,!0,.5,2),t,0,1.15,-.35,0,0,Math.PI/2,1,1,1,1).add(new en(.71,.71,.96,10,1,!0,.5,2),9054754,0,1.15,-.35,0,0,Math.PI/2),s.set(0,0).tube([0,.45,-.2],[0,.4,.55],.024,e).tube([0,.4,.55],[0,.88,.68],.022,e).box(.17,.07,.26,2760988,0,.92,.7).tube([-.42,1.12,-.12],[.42,1.12,-.12],.022,e).tube([-.14,.38,.5],[.14,.38,.5],.02,3356218),s.build()}function Qs(s){const t=new Bn,e=16777215,n=1778473,i=s==="suv",r=s==="van",a=r?2.45:i?2.3:2.2,o=r?1.86:1.78,c=i||r?.35:.315,h=r?1.5:1.33;for(const x of[-1,1])Oe(t,x*(o/2-.11),c,-h,c,.21,2,5),Oe(t,x*(o/2-.11),c,h,c,.21,1,5);const l=x=>[[x+c+.07,.26],[x+c*.75,.3+c*.95],[x,c*2+.1],[x-c*.75,.3+c*.95],[x-c-.07,.26]],u=r?[[-a,.4],[-a,.85],[-a+.35,1.08],[a,1.08],[a,.3]]:i?[[-a,.36],[-a,.86],[-a+.25,1],[-.95,1.08],[a-.05,1.12],[a,.36]]:[[-a,.34],[-a,.66],[-a+.2,.78],[-.9,.92],[1.35,.98],[a-.05,.94],[a,.36]];t.side([...u,...l(h),...l(-h)],o,e,{slot:1,top:.94,bevel:.07}),t.box(o-.25,.24,a*2-.3,1382170,0,.36,0);const f=r?[[-a+.42,1.06],[-a+.95,1.92],[a-.08,1.94],[a-.02,1.06]]:i?[[-.98,1.05],[-.3,1.62],[a-.35,1.64],[a-.06,1.08]]:[[-.95,.9],[-.18,1.4],[.95,1.42],[1.65,.95]],d=f[1][1];t.side(f,o-.1,n,{slot:0,top:.8,bevel:.04}),t.side([[f[1][0]-.04,d-.03],[f[1][0]+.12,d+.055],[f[2][0]-.1,d+.06],[f[2][0]+.05,d-.03]],(o-.1)*.83,e,{slot:1,bevel:.03});for(const x of[-1,1]){const g=x*(o/2-.04),m=x*(o/2-.04)*.81;for(const[p,v]of r?[[-.6,-.55],[.7,.7],[f[3][0]-.05,f[2][0]]]:[[.32,.34],[f[3][0]-.1,f[2][0]-.03]])t.tube([g,f[0][1],p],[m,d,v],.045,e,1,4);t.tube([g,f[0][1],f[0][0]],[m,d,f[1][0]],.04,e,1,4),t.box(.14,.11,.09,e,x*(o/2+.05),f[0][1]+.1,f[0][0]+.3,0,0,0,1),t.box(.42,.13,.07,16775398,x*(o/2-.3),u[1][1]-.02,-a-.03,-.12,0,0,2).box(.36,.14,.06,13836826,x*(o/2-.27),u[1][1]+.05,a+.02,0,0,0,3);for(const p of[-.15,.95])t.box(.025,.03,.16,13620180,x*(o/2+.005),f[0][1]-.13,p)}return t.box(.9,.16,.05,1382170,0,u[1][1]-.12,-a-.05).box(.5,.12,.03,16052970,0,.42,-a-.06).box(.5,.13,.03,16052970,0,.6,a+.06).box(o-.1,.12,.1,2500908,0,.36,-a-.01).box(o-.1,.12,.1,2500908,0,.38,a),t}function Ag(){const s=Qs("sedan");return s.set(0,0).box(.62,.14,.2,16774348,0,1.55,.15,0,0,0,2).box(1.83,.1,1.6,2062917,0,.72,.2),s}function Rg(){const s=new Bn,t=2.35,e=4.6,n=15316268,i=12988194;for(const r of[-1,1])Oe(s,r*1.02,.46,-2.9,.46,.28,2,6),Oe(s,r*1.02,.46,2.6,.46,.28,1,6);s.side([[-e,.4],[-e,1.2],[-e+.12,2.75],[-e+.3,2.95],[e,2.95],[e,.4]],t,n,{slot:0,top:.95,bevel:.08}),s.box(t+.03,.55,e*2-.1,i,0,.75,0).box(t*.97+.03,.85,e*2-1.1,1778473,0,1.95,.2).box(t*.9,1.15,.05,1778473,0,1.95,-e-.03,-.08).box(t*.8,.8,.05,1778473,0,2.05,e+.07).box(1.5,.24,.06,16757308,0,2.7,-e-.03,0,0,0,2).box(1.9,.18,2.2,15000798,0,3.05,.6);for(let r=0;r<6;r++)s.box(t*.97+.05,.87,.07,n,0,1.95,-e+1.2+r*1.35);for(const r of[-1,1])s.box(.4,.16,.06,16775398,r*.85,.85,-e-.08,0,0,0,2).box(.22,.4,.06,13836826,r*.95,1,e+.07,0,0,0,3).box(.1,.35,.16,2236962,r*1.32,2.1,-e+.1);return s.box(t*.94,2.1,.9,2304816,-.09,1.45,-e+1.65).box(t+.1,.1,.3,1382170,0,.42,-e),s}function Cg(){const s=new Bn,t=1.5,e=16777215;for(const n of[-1,1])Oe(s,n*.64,.27,-1.55,.27,.17,2,5),Oe(s,n*.64,.27,1.35,.27,.17,1,5);s.side([[-2.2,.3],[-2.25,.75],[-1.95,1],[-1.7,1.02],[-1.6,.45],[2.15,.45],[2.15,.26],[-2.1,.26]],t,e,{slot:1,bevel:.04});for(const n of[-.75,.1,.95,1.8])s.box(t-.16,.12,.44,9071176,0,.72,n).box(t-.16,.5,.08,9071176,0,1,n+.24,.12).box(t-.3,.3,.3,3882561,0,.55,n);for(const n of[-1,1]){for(const[i,r]of[[-1.9,-1.5],[-.2,-.2],[2.1,2.1]])s.tube([n*.68,.7,i],[n*.68,1.95,r],.026,15329764);s.ball(.1,16775398,n*.52,.74,-2.24,1,1,.5,2).box(.16,.1,.05,13836826,n*.6,.5,2.2,0,0,0,3)}return s.side([[-1.85,1.94],[-1.7,2.06],[2.1,2.08],[2.25,1.94]],t+.1,e,{slot:1,bevel:.03}),s.set(3,0,[-.35,1,-1.45]).add(new ri(.17,.018,5,14),2236962,-.35,1.1,-1.42,-.6),s}function Lg(){const s=new Bn,t=16777215;for(const e of[-1,1])Oe(s,e*.78,.36,-1.55,.36,.22,2,5),Oe(s,e*.78,.36,1.45,.36,.24,1,5);s.side([[-2.45,.45],[-2.45,1.2],[-2.1,2.05],[-1.05,2.05],[-1.05,.45]],1.75,t,{slot:1,top:.92,bevel:.06}),s.box(1.5,.7,.05,1778473,0,1.62,-2.31,.4).box(1.72,.55,.65,1778473,0,1.6,-1.65).box(1.8,.16,3.4,3356218,0,.72,.75).box(1.85,1.6,3.3,14277850,0,1.6,.8).box(1.87,.12,3.32,3108782,0,1.2,.8);for(const e of[-1,1])s.box(.34,.16,.05,16775398,e*.62,.85,-2.52,0,0,0,2).box(.2,.14,.05,13836826,e*.75,.75,2.47,0,0,0,3);return s}const pr={cub:{name:"Xe số",len:.95,wid:.36,R:.285,seat:[0,.83,.2],pose:"ride",bike:1,max:19,acc:6.5,wb:1.25,cam:5.2},scooter:{name:"Xe tay ga",len:.95,wid:.36,R:.285,seat:[0,.86,.2],pose:"ride",bike:1,max:21,acc:7.5,wb:1.25,cam:5.2},bicycle:{name:"Xe đạp chở hoa",len:.9,wid:.45,R:.33,seat:[0,.96,.22],pose:"pedal",bike:1,max:7,acc:2.6,wb:1.04,cam:5},cyclo:{name:"Xích lô",len:1.3,wid:.6,R:.33,seat:[0,1,.7],pose:"pedal",max:6,acc:2.2,wb:1.7,cam:6.2},sedan:{name:"Ô tô",len:2.25,wid:.9,R:.315,seat:[-.36,.62,.05],pose:"drive",max:27,acc:8,wb:2.66,cam:7},taxi:{name:"Taxi",len:2.25,wid:.9,R:.315,seat:[-.36,.62,.05],pose:"drive",max:26,acc:7.5,wb:2.66,cam:7},suv:{name:"SUV",len:2.35,wid:.92,R:.35,seat:[-.36,.78,.05],pose:"drive",max:26,acc:7.5,wb:2.66,cam:7.4},van:{name:"Xe 16 chỗ",len:2.5,wid:.96,R:.35,seat:[-.4,1,-1.2],pose:"drive",max:23,acc:6,wb:3,cam:8},bus:{name:"Xe buýt",len:4.7,wid:1.2,R:.46,seat:[-.6,1.25,-3.8],pose:"drive",max:18,acc:4,wb:5.5,cam:11},tram:{name:"Xe điện phố cổ",len:2.3,wid:.78,R:.27,seat:[-.35,.8,-.78],pose:"drive",max:9,acc:3.5,wb:2.9,cam:7},truck:{name:"Xe tải nhỏ",len:2.55,wid:.95,R:.36,seat:[-.4,1.05,-1.6],pose:"drive",max:21,acc:5,wb:3,cam:8.5}},Gc={cub:[11740702,1847132,2106410,2054727,14277076,8003371],scooter:[15789800,11740702,2106410,2573935,9409688,14205850,7311238],bicycle:[3104138,8007464,2961203],cyclo:[11740702,2054796],sedan:[15790316,1776928,9409688,8003362,2572383,13093320],taxi:[15921902,15329764],suv:[15790316,1776928,5922659,3095859,9054754],van:[15658730,12567492],bus:[16777215],tram:[15855590,3111516],truck:[3108782,15790316,3111516]},Va=(s,t)=>Gc[s][Math.abs(t)%Gc[s].length],Pg={sedan:1.1,taxi:1.1,suv:1.2,van:1.3,bus:1.6,tram:1.3,truck:1.4};class Ng{constructor(t){this.scene=t,this.eye=new I,this.dir=new I(0,0,-1);const e=a=>{var o;return((o=a.build)==null?void 0:o.call(a))||a},n={cub:()=>Hc("cub"),scooter:()=>Hc("scooter"),bicycle:Tg,cyclo:wg,sedan:()=>Qs("sedan"),taxi:Ag,suv:()=>Qs("suv"),van:()=>Qs("van"),bus:Rg,tram:Cg,truck:Lg},i=["iA","iB","iC","iD","iCol"],r=(a,o,c,h,l)=>{Qn=!1;const u=new kc(t,e(a()),o,c,h,l);Qn=!0;const f=new kc(t,e(a()),o,c,h,l);return Qn=!1,[u,f]};this.people=r(_g,mg,i,420),this.pools={};for(const a in n)this.pools[a]=r(n[a],gg,["iV"],a==="cub"||a==="scooter"?260:40,!0);this.all=[this.people,...Object.values(this.pools)].flat()}begin(t){t&&(this.eye.copy(t.position),t.getWorldDirection(this.dir));for(const e of this.all)e.begin()}end(){for(const t of this.all)t.end()}lod(t,e,n,i){const r=t-this.eye.x,a=e-this.eye.y,o=n-this.eye.z;return r*this.dir.x+a*this.dir.y+o*this.dir.z<-14?-1:r*r+a*a+o*o>i*i?1:0}inEye(t,e,n,i){const r=this.eye;return r.y>e-.3&&r.y<e+2.1&&(t-r.x)**2+(n-r.z)**2<i*i}person(t){const e=this.lod(t.x,t.y,t.z,15);return e<0||this.inEye(t.x,t.y,t.z,.55)||this.people[e].push(t.x,t.y,t.z,t.h,t.pitch,t.roll,t.A,t.B,t.C,t.D,t.col)}vehicle(t,e,n,i,r,a,o,c,h,l,u){const f=this.lod(e,n,i,24);return f<0||this.inEye(e,n,i,Pg[t]||.8)?!0:(is[0]=c,is[1]=h,is[2]=l,is[3]=u,this.pools[t][f].push(e,n,i,r,a,o,is))}}const is=new Float32Array(4),St=Math.random,Ii=s=>Math.floor(St()*s);class Dg{constructor(t=8){this.s=t,this.m=new Map,this.free=[]}clear(){for(const t of this.m.values())t.length=0,this.free.push(t);this.m.clear()}add(t){const e=Math.floor(t.x/this.s)*65536+Math.floor(t.z/this.s);let n=this.m.get(e);n||this.m.set(e,n=this.free.pop()||[]),n.push(t)}each(t,e,n,i){const r=this.s;for(let a=Math.floor((t-n)/r),o=Math.floor((t+n)/r);a<=o;a++)for(let c=Math.floor((e-n)/r),h=Math.floor((e+n)/r);c<=h;c++){const l=this.m.get(a*65536+c);if(l){for(const u of l)if(i(u))return}}}}const sa=46;function Xh(s,t,e){const n=(ue.time.value+(Math.floor(s.x/70)*7+Math.floor(s.z/70)*13)%5*9+460)%sa,i=Math.abs(t)>Math.abs(e),r=i?n:(n+sa/2)%sa;return r<19?0:r<21.5?1:2}class Hi{constructor(t,e,n,i,r){this.life=t,this.type=e,this.sp=pr[e],this.id=++Hi.n,this.color=Va(e,Ii(99)),this.isVeh=!0,this.wid=this.sp.wid,this.len=this.sp.len,this.v=0,this.spin=0,this.steer=0,this.stuck=0,this.push=0,this.pitch=0,this.lean=0,this.brake=0,this.turn=null,this.want=.5,this.sh=0;const a=this.sp.bike;this.cruise=e==="cyclo"||e==="bicycle"?2.6+St():e==="tram"?3.6+St():a?5.5+St()*4:5.5+St()*3,this.lanePick=St(),this.bold=St()<.05,this.set(n,i,r),this.pos(),this.h=this.th,this.riders=[];const o=a&&e!=="bicycle",c=(h,l,u)=>{const f=new ai(Ii(1e6),h);return this.riders.push({h:f,seat:l,pose:u}),f};if(!["sedan","taxi","suv","van","bus","truck"].includes(e)){if(c({tourist:!1,female:e==="cyclo"||e==="tram"?!1:void 0,flags:e==="bicycle"?ie.NONLA:e==="cyclo"?ie.CAP:0},this.sp.seat,this.sp.pose).flag(ie.HELMET,o),o&&St()<.27&&c({flags:0},[0,this.sp.seat[1]+.05,.56],"pillion").flag(ie.HELMET,!0),e==="cyclo"){const h=St();h<.8&&c({tourist:!0,flags:0},[h<.4?-.2:0,.56,-.5],"seat"),h<.4&&c({tourist:!0,flags:0},[.2,.56,-.5],"seat")}if(e==="tram")for(const h of[.08,.93,1.78])for(const l of[-.36,.36])St()<.7&&c({tourist:St()<.7,flags:0},[l,.84,h],"seat")}this.parcel=e==="cub"&&this.riders.length===1&&St()<.25?1:0}set(t,e,n){this.e=t,this.dir=e,this.s=n;const i=this.sp.bike||this.type==="cyclo",r=t.w/2;if(t.one?(this.lo=-r+this.wid+.25,this.hi=r-this.wid-.3):(this.lo=i?Math.min(.5,r*.3):Math.min(this.wid+.12,r*.45),this.hi=Math.max(this.lo+.05,r-this.wid-.3)),i)this.off=Pn(this.lo,this.hi,this.lanePick);else if(t.one){const a=Math.max(1,Math.floor(t.w/3.1));this.off=a===1?0:Pn(this.lo,this.hi,(Math.floor(this.lanePick*a)+.5)/a)}else this.off=Ut(r*.5,this.lo,this.hi);this.off0=this.off}end(){return this.e.len-(this.dir>0?this.e.rb:this.e.ra)}pos(){const t=this.life.city,e=Ig;if(this.turn){const n=this.turn,i=Ut(n.s/n.len,0,1),r=1-i;this.x=r*r*n.x0+2*r*i*n.x1+i*i*n.x2,this.z=r*r*n.z0+2*r*i*n.z1+i*i*n.z2;const a=2*r*(n.x1-n.x0)+2*i*(n.x2-n.x1),o=2*r*(n.z1-n.z0)+2*i*(n.z2-n.z1);a*a+o*o>1e-6&&(this.th=Math.atan2(-a,-o)),this.y=Pn(n.y0,n.y2,i)}else{t.along(this.e,this.dir>0?this.s:this.e.len-this.s,e);const n=this.dir;this.dx=e.dx*n,this.dz=e.dz*n,this.x=e.x-this.dz*this.off,this.z=e.z+this.dx*this.off,this.y=e.y,this.th=Math.atan2(-this.dx,-this.dz)}}next(){const t=this.life.city,e=this.dir>0?this.e.b:this.e.a,n=t.nodes[e],i=this.sp.bike||this.type==="cyclo";let r=null,a=0;for(const b of n.e)for(const S of[1,-1]){if((S>0?b.a:b.b)!==e||S<0&&b.one||b===this.e&&S!==this.dir||b.w<(i?2.6:4.4)||!i&&b.r<2)continue;const T=t.along(b,S>0?.5:b.len-.5,sn),P=(T.dx*this.dx+T.dz*this.dz)*S;if(P<-.85)continue;const E=St()*b.r*b.r*(P>.7?3.5:1)*(b.len<8&&n.e.length>2?.8:1);E>a&&(a=E,r=[b,S])}if(!r){if(this.e.one||!i)return!1;r=[this.e,-this.dir]}const o=this.x,c=this.z,h=this.y,l=this.dx,u=this.dz;this.set(r[0],r[1],0),this.s=Math.min(this.dir>0?this.e.ra:this.e.rb,this.e.len*.45),this.pos();const f=this.x,d=this.z,x=this.dx,g=this.dz,m=Math.hypot(f-o,d-c);if(m<.4)return!0;const p=l*g-u*x;let v=(o+f)/2,_=(c+d)/2;if(Math.abs(p)>.12){const b=((f-o)*g-(d-c)*x)/p,S=((f-o)*u-(d-c)*l)/p;b>0&&b<m*1.6&&S<0&&S>-m*1.6&&(v=o+l*b,_=c+u*b)}else v=o+l*m*.5,_=c+u*m*.5;const M=(Math.hypot(v-o,_-c)+Math.hypot(f-v,d-_)+m)/2;return this.turn={x0:o,z0:c,x1:v,z1:_,x2:f,z2:d,y0:h,y2:this.y,s:0,len:Math.max(M,.5),bend:Math.acos(Ut(l*x+u*g,-1,1))},this.x=o,this.z=c,this.y=h,!0}update(t){const e=this.life,n=-Math.sin(this.th),i=-Math.cos(this.th),r=5+this.v*1.5+this.len;let a=99,o=0,c=0,h=null;e.dyn.each(this.x+n*r*.5,this.z+i*r*.5,r*.6+3,p=>{if(p===this||Math.abs((p.y||0)-this.y)>2.2)return;const v=p.x-this.x,_=p.z-this.z,M=v*n+_*i;if(M<=.05||M>r+3)return;const b=-v*i+_*n,S=p.isVeh?Math.abs(Math.cos((p.h||0)-this.th)):0,T=p.isVeh?Pn(p.len,p.wid,S):.32,P=p.isVeh?Pn(p.wid,p.len,S):.32,E=this.push>0&&p.isVeh&&!p.player?.45:1;if(Math.abs(b)>(this.wid+T)*E+.12||this.push>0&&p.isVeh&&!p.player&&p.id>this.id)return;const y=M-this.len-P;y<a&&(a=y,c=b,h=p,o=p.isVeh?Math.max(0,-(Math.sin(p.h)*n+Math.cos(p.h)*i))*p.v:0)});let l=this.turn?Math.min(this.cruise,this.turn.bend>.5?3.6:7):this.cruise;const u=this.turn?99:this.end()-this.s;u<12&&(l=Math.min(l,4.2+u*.35));let f=!1;if(!this.turn&&!this.bold&&u<26){const p=e.city.nodes[this.dir>0?this.e.b:this.e.a];if(p.sig){const v=Xh(p,this.dx,this.dz);(v===2||v===1&&u>6)&&(f=!0,l=Math.min(l,Math.sqrt(2*4*Math.max(0,u-this.len-.6))))}}a<60&&(l=Math.min(l,Math.sqrt(2*4.5*Math.max(0,a-.7))+o*.92)),h&&a<6&&!this.turn&&o<this.cruise-1&&(this.sp.bike||this.type==="cyclo")?this.off=Ut(this.off+(c>=0?-1:1)*1.7*t*Math.min(1,this.v+.4),this.lo,this.hi):this.turn||(this.off=Di(this.off,this.off0,.35*t)),this.halt&&(l=0),this.push>0&&(this.push-=t,l=Math.min(l,2.4)),this.brake=l<this.v-.4?1:0,this.v=Math.max(0,l<this.v?Di(this.v,l,(a<1?16:7)*t):Di(this.v,l,2.8*t)),this.v<.25&&!f?(this.stuck+=t,this.stuck>1.6+this.id%5*.5&&(this.push=2.2,this.stuck=0,h&&St()<.5&&e.game.sound.honk(this,.25),h&&h.player&&St()<.5&&e.game.sound.say(this,"honk"))):this.v>1&&(this.stuck=0);const d=this.v*t;if(this.turn)this.turn.s+=d,this.turn.s>=this.turn.len&&(this.turn=null);else if(this.s+=d,this.s>=this.end()&&(this.pos(),!this.next()))return!1;const x=this.h,g=this.y;this.pos(),this.h+=zn(this.h,this.th)*(1-Math.exp(-9*t));const m=zn(x,this.h)/Math.max(t,.001);return this.steer=Qt(this.steer,Ut(-m*this.sp.wb/Math.max(1.5,this.v),-.6,.6),9,t),this.lean=Qt(this.lean,this.sp.bike?Ut(m*this.v*.07,-.4,.4):0,7,t),this.spin-=d/this.sp.R,d>.01&&(this.pitch=Qt(this.pitch,Ut(Math.atan2(this.y-g,d),-.15,.15),6,t)),!0}draw(t,e){qh(t,this,e)}}Hi.n=0;const Ig={},sn={};function qh(s,t,e=!0){if(!s.vehicle(t.type,t.x,t.y,t.z,t.h,t.pitch,t.lean,t.spin%6.2832,t.steer,t.color,t.brake||0)||!e)return;const n=Math.cos(t.h),i=Math.sin(t.h),r=Math.cos(t.lean),a=Math.sin(t.lean);for(const o of t.riders||[]){const c=o.h,[h,l,u]=o.seat,f=h*r-l*a,d=h*a+l*r,x=u-0;c.x=t.x+f*n+x*i,c.z=t.z-f*i+x*n,c.y=t.y+d-u*Math.sin(t.pitch),c.h=t.h,c.roll=t.lean,c.pitch=t.pitch,o.pose==="ride"?c.ride(t.steer*1.5,t.v<.4?1:0):o.pose==="pillion"?c.pillion():o.pose==="pedal"?c.pedal(t.spin*.45):o.pose==="drive"?c.drive(t.steer):(c.sitStool(),c.C[2]=0,c.D[0]=Math.sin(ue.time.value*.5+c.phase)*.8),s.person(c)}}class Wa{constructor(t,e,n,i,r){this.life=t,this.hu=new ai(Ii(1e7)),this.id=++Hi.n,this.lane=e,this.dir=n,this.s=i,this.side=r,this.v=0,this.speed=.95+St()*.6,this.jit=St()-.5,this.state="walk",this.t=0,this.hp=100,this.kx=this.kz=0,this.tough=St()<.36&&!this.hu.west,this.atk=0,this.cd=0,this.fall=0,this.wait=0,this.pause=6+St()*40,!this.hu.dress&&!this.hu.west&&St()<.035&&(this.hu.flag(ie.GANH,!0),this.hu.flag(ie.NONLA,!0),this.hu.flag(ie.BAG,!1),this.speed=.9);const a=this.target(0);this.x=a.x,this.z=a.z,this.y=t.city.groundY(this.x,this.z,0)??Wt,this.h=Math.atan2(-a.dx,-a.dz)}target(t){const e=this.lane,n=this.life.city,i=this.s+t,r=n.along(e,this.dir>0?i:e.len-i,pn),a=r.dx*this.dir,o=r.dz*this.dir;let c=this.jit*.7;if(e.w!==void 0&&e.a!==void 0){const u=this.side*this.dir,f=(u>0?e.cr:e.cl)-e.w/2;c=this.side*(e.w/2+(f<.9?-.45:f<2.6?f*.5:Math.min(f-.55,2.7))+this.jit*Math.min(.8,Math.max(0,f*.3)))}this.pull>0&&(c*=.3);let h=r.x-o*c,l=r.z+a*c;for(let u=0;u<6&&n.bit(h,l)&4;u++)c*=.75,h=r.x-o*c,l=r.z+a*c;return{x:h,z:l,dx:a,dz:o}}next(){const t=this.life.city,e=this.lane;if(e.a===void 0){const h=this.dir>0?e.ib:e.ia,l=this.life.pathEnds.get(h).filter(u=>u!==e);if(l.length&&St()<.93){const u=kt(l,St);this.lane=u,this.dir=u.ia===h?1:-1}else{const u=this.life.city.nearestRoad(this.x,this.z,9);if(u&&St()<.4&&!u.h){this.lane=u,t.segDist.length,this.dir=St()<.5?1:-1;let f=0,d=1e9;for(let g=0;g<=u.len;g+=3){t.along(u,g,pn);const m=Math.hypot(pn.x-this.x,pn.z-this.z);m<d&&(d=m,f=g)}t.along(u,f,pn);const x=-(this.x-pn.x)*pn.dz+(this.z-pn.z)*pn.dx;this.side=Math.sign(x||1)*this.dir,this.s=this.dir>0?f:u.len-f;return}this.dir=-this.dir}this.s=0;return}const n=this.dir>0?e.b:e.a,i=t.nodes[n],r=Math.atan2(-this.dz0,-this.dx0);let a=null,o=1e9;const c=St()<.25?St()*3:0;for(const h of i.e){if(h===e||h.h)continue;const l=h.a===n?1:-1,u=t.along(h,l>0?.5:h.len-.5,sn);let f=(Math.atan2(u.dz*l,u.dx*l)-r)*this.side;f=-f,f=(f%6.2832+6.2832)%6.2832,c&&(f=St()*6),f<o&&(o=f,a=[h,l])}a?(this.lane=a[0],this.dir=a[1]):this.dir=-this.dir,this.s=Math.min(this.lane.len*.4,this.lane.w/2)}hit(t,e,n,i,r,a="ouch"){const o=this.life.game;this.hp-=t,this.kx=e*i,this.kz=n*i,this.fallDir=Math.atan2(e,n),!this.boss&&(a!=="ouch"||St()<.8)&&o.sound.say(this,a),this.hp<=0||i>5.5?(this.state="down",this.t=this.hp<=0?9:3.5,this.h=Math.atan2(e,n),this.hp<=0&&(this.ko=!0)):(this.state="stagger",this.t=.45),this.after=this.tough&&r&&this.hp>25?"fight":"flee",r&&!this.boss&&!this.role&&o.memes.fought(this),this.boss?o.memes.bossHit(this):this.tough&&r&&this.state==="down"&&o.memes.lost(this),this.after==="fight"&&St()<.6&&setTimeout(()=>this.state!=="down"&&o.sound.say(this,"angry",!0),600),this.life.panic(this.x,this.z,9,this)}scare(t,e,n=5){(!this.boss&&this.state==="walk"||this.state==="idle"||this.state==="talk")&&(this.state="flee",this.t=n+St()*2,this.fx=t,this.fz=e,St()<.18&&this.life.game.sound.say(this,"scared"))}talkTo(t){this.state="talk",this.t=4,this.h=Math.atan2(-(t.x-this.x),-(t.z-this.z)),this.life.game.sound.say(this,"talk")}update(t,e){const{city:n,game:i}=this.life,r=i.player,a=this.hu;let o=0,c=0,h=0;this.cd-=t,this.t-=t;const l=r.x-this.x,u=r.z-this.z,f=Math.hypot(l,u);if(this.script&&(this.state==="walk"||this.state==="idle"))this.pose=null,[o,c,h]=this.script(this,t);else if(this.state==="walk"){const m=this.target(1.4);this.dx0=m.dx,this.dz0=m.dz;let p=m.x-this.x,v=m.z-this.z;const _=Math.hypot(p,v)||1;p/=_,v/=_,h=this.speed;let M=!1;e&&this.life.dyn.each(this.x+p*.8,this.z+v*.8,2.2,b=>{if(b===this)return;const S=b.x-this.x,T=b.z-this.z,P=S*p+T*v,E=-S*v+T*p;if(b.isVeh)b.v>1&&P>0&&P<2.6+b.len&&Math.abs(E)<b.len+.4&&(n.onRoad(this.x,this.z)||(M=!0));else if(P>0&&P<1.1&&Math.abs(E)<.5){const y=E>0?1:-1;this.x+=v*y*.5*t,this.z-=p*y*.5*t,b.player&&P<.75&&(M=!0)}}),M?(h=0,this.wait+=t,this.wait>3&&(this.dir=-this.dir,this.s=this.lane.len-this.s,this.side=-this.side,this.wait=0)):this.wait=0,this.h+=zn(this.h,Math.atan2(-p,-v))*(1-Math.exp(-6*t)),o=p,c=v,_<5&&(this.s+=this.v*t),this.s>=this.lane.len-(this.lane.a!==void 0?Math.min(this.lane.len*.4,this.lane.w/2):.2)&&this.next(),(this.pause-=t)<0&&(this.pause=14+St()*50,this.state="idle",this.t=2+St()*7,this.idle=Ii(3))}else if(this.state==="idle"||this.state==="talk")this.t<0&&(this.state="walk");else if(this.state==="flee"){let m=this.x-this.fx,p=this.z-this.fz;const v=Math.hypot(m,p)||1;if(m/=v,p/=v,this.blocked){const _=m;m=this.id%2?p:-p,p=this.id%2?-_:_}o=m,c=p,h=4.6,this.h+=zn(this.h,Math.atan2(-m,-p))*(1-Math.exp(-9*t)),this.t<0&&(this.state="walk",this.reattach())}else this.state==="fight"?(this.h+=zn(this.h,Math.atan2(-l,-u))*(1-Math.exp(-10*t)),f>1.05?(o=l/f,c=u/f,h=f>3?4.4:2):this.cd<0&&!this.atk&&!r.vehicle&&r.state!=="down"&&(this.atk=.42,this.atkT=St()<.25?2:Ii(2),this.hitDone=!1,this.cd=.9+St()*.9),(f>16||this.t<-25||r.vehicle&&this.t<0||r.state==="down")&&(this.state="walk",this.reattach())):this.state==="stagger"?this.t<0&&(this.state=this.after,this.t=this.after==="flee"?6:0,this.fx=r.x,this.fz=r.z):this.state==="down"&&this.t<0&&(this.state="flee",this.t=7,this.fx=r.x,this.fz=r.z,this.hp=Math.max(this.hp,45));this.atk>0&&(this.atk-=t,this.atk<.22&&!this.hitDone&&(this.hitDone=!0,f<1.45&&r.hurt(this.atkT===2?11:7,l/f,u/f)),this.atk<=0&&(this.atk=0)),this.v=Qt(this.v,h,8,t),this.kx=Qt(this.kx,0,4.5,t),this.kz=Qt(this.kz,0,4.5,t);const d=this.x,x=this.z;this.x+=(o*this.v+this.kx)*t,this.z+=(c*this.v+this.kz)*t;const g=this.state!=="walk"&&this.state!=="idle";if(this.pull>0&&(this.pull-=t),this.state==="walk"&&n.bit(this.x,this.z)&4&&!(n.bit(d,x)&4)&&(this.x=d,this.z=x,this.pull=2.5,(this.wait+=t*4)>6&&(this.wait=0,this.dir=-this.dir,this.s=this.lane.len-this.s,this.side=-this.side)),e||g){this.blocked=n.collide(this,.27,this.y),n.isWater(this.x,this.z)&&n.groundY(this.x,this.z,this.y)===null&&(this.x=d,this.z=x,this.blocked=!0,this.state==="walk"&&(this.wait+=t*3,this.wait>1.5&&(this.reattach(),this.wait=0)));const m=n.groundY(this.x,this.z,this.y);m!==null&&(this.y=Qt(this.y,m,14,t))}this.fall=Qt(this.fall,this.state==="down"?1:0,this.state==="down"?11:4,t),a.x=this.x,a.y=this.y+this.fall*.13,a.z=this.z,a.h=this.h,a.pitch=this.fall*1.5,a.walk(t,this.v),this.fall>.4?(a.A.set([.4,.7,.5,.4]),a.B.set([.25,.05,-.4,-.1]),a.C[3]=.9):this.state==="talk"?a.talk(ue.time.value):this.state==="idle"?this.idle===0?(a.A[1]=.75,a.A[3]=1.55,a.D[1]=-.35):this.idle===1?a.D[0]=Math.sin(ue.time.value+a.phase)*.9:a.west&&(a.A[0]=a.A[1]=1.25,a.A[2]=a.A[3]=1.1):this.state==="fight"?(a.guard(),this.atk>0&&Yh(a,this.atkT,1-this.atk/.42)):this.state==="stagger"&&(a.C[0]=.35,a.D[1]=.4,a.A[0]=a.A[1]=.7),this.pose&&this.state==="walk"&&this.v<.3&&this.pose(a)}reattach(){this.life.attach(this)}}const pn={};function Yh(s,t,e){const n=Math.sin(Math.min(1,e*1.15)*Math.PI);if(t===2)s.B[1]=1.75*n,s.B[3]=-1.2*(1-n)-.05,s.C[0]=.28*n,s.A[0]=.8,s.A[1]=-.4*n;else if(t===3)s.A[1]=.6+1.6*n,s.A[3]=1.7,s.C[1]=.75*n,s.C[0]=.15*n,s.B[0]=.35*n;else{const i=t;s.A[i]=.9+.68*n,s.A[i+2]=1.95*(1-n)+.05,s.A[1-i]=.8,s.A[3-i]=2,s.C[1]=(i?1:-1)*.5*n,s.C[0]=-.1*n,s.B[i?0:1]=.3*n}}class jh{constructor(t,e,n){this.game=t,this.city=e,this.fleet=n,this.dyn=new Dg,this.agents=[],this.walkers=[],this.loose=[],this.sitCache=new Map,this.density=1,this.time=0;for(const i of e.edges)i.ra=Math.min(e.nodeRadius(i.a),i.len*.38),i.rb=Math.min(e.nodeRadius(i.b),i.len*.38);this.pathEnds=new Map,this.paths=e.map.paths.map(i=>{const r=[];for(let c=0;c<i.p.length;c+=2)r.push([i.p[c]/10,i.p[c+1]/10]);const a=[0];for(let c=1;c<r.length;c++)a.push(a[c-1]+Math.hypot(r[c][0]-r[c-1][0],r[c][1]-r[c-1][1]));const o={pts:r,cum:a,len:a.at(-1),ia:i.i[0],ib:i.i[1]};for(const c of i.i)(this.pathEnds.get(c)||this.pathEnds.set(c,[]).get(c)).push(o);return o}).filter(i=>i.len>3);for(const[i,r]of this.pathEnds)this.pathEnds.set(i,r.filter(a=>a.len>3));this.buildSignals(),this.buildTrain()}attach(t){const e=this.city;let n=null,i=30;for(const a of this.paths)if(!(Math.abs(a.pts[0][0]-t.x)>a.len+20||Math.abs(a.pts[0][1]-t.z)>a.len+20))for(let o=0;o<a.pts.length;o++){const c=Math.hypot(a.pts[o][0]-t.x,a.pts[o][1]-t.z);c<i&&(i=c,n=[a,a.cum[o]])}const r=e.nearestRoad(t.x,t.z,Math.min(i,14));if(r&&!r.h){let a=1e9,o=0;for(let c=0;c<=r.len;c+=2){e.along(r,c,sn);const h=Math.hypot(sn.x-t.x,sn.z-t.z);h<a&&(a=h,o=c)}n=[r,o],e.along(r,o,sn),t.dir=St()<.5?1:-1,t.side=(Math.sign(-(t.x-sn.x)*sn.dz+(t.z-sn.z)*sn.dx)||1)*t.dir}n&&(t.lane=n[0],t.s=t.dir>0?n[1]:n[0].len-n[1])}panic(t,e,n,i){for(const r of this.walkers)r!==i&&Math.hypot(r.x-t,r.z-e)<n&&(St()<.75?r.scare(t,e):r.state==="walk"&&(r.state="idle",r.t=4,r.idle=1,r.h=Math.atan2(-(t-r.x),-(e-r.z))))}visible(t,e){const n=this.game.camera,i=t-n.cam.position.x,r=e-n.cam.position.z,a=Math.hypot(i,r);return a<150&&(i*-Math.sin(n.yaw)+r*-Math.cos(n.yaw))/a>.35}spawnAgent(t){const e=this.game.focus,n=St()*6.28,i=t?14+St()*150:85+St()*90,r=e.x+Math.cos(n)*i,a=e.z+Math.sin(n)*i;if(!t&&this.visible(r,a))return;const o=[];if(this.city.roadGrid.each(r,a,16,g=>{g.e.r>=2&&g.e.w>=3&&g.e.len>9&&!o.includes(g.e)&&o.push(g.e)}),Math.random()<.1&&this.city.decks.each(r,a,16,g=>{!o.includes(g.e)&&g.e.len>20&&o.push(g.e)}),!o.length)return;const c=o.reduce((g,m)=>m.r*St()>g.r*St()?m:g),h=St(),l=a<330&&r>-620&&r<260;let u;c.w<5||/Long Biên/.test(c.name)?u=h<.86?0:h<.92?"bicycle":h<.97?"cyclo":"tram":u=h<.68?0:h<.77?"sedan":h<.84?"taxi":h<.885?"suv":h<.905?"van":h<.93?c.r>=3?"bus":"sedan":h<.945?"truck":h<.965?"bicycle":h<.985||!l?"cyclo":"tram",/Long Biên/.test(c.name)&&u!=="bicycle"&&(u=0),u||(u=St()<.5?"cub":"scooter");const f=c.ra+St()*Math.max(.1,c.len-c.ra-c.rb),d=new Hi(this,u,c,c.one||St()<.5?1:-1,f);let x=!0;for(const g of this.agents)Math.hypot(g.x-d.x,g.z-d.z)<g.len+d.len+1.2&&(x=!1);Math.hypot(this.game.player.x-d.x,this.game.player.z-d.z)<12&&(x=!1),x&&(d.v=d.cruise*.6,this.agents.push(d))}spawnWalker(t){const e=this.game.focus,n=St()*6.28,i=t?6+St()*95:60+St()*50,r=e.x+Math.cos(n)*i,a=e.z+Math.sin(n)*i;if(!t&&this.visible(r,a))return;const o=[];this.city.roadGrid.each(r,a,14,l=>{l.e.r>=1&&l.e.w>2.4&&l.e.len>8&&!o.includes(l.e)&&o.push(l.e)});for(const l of this.paths)Math.abs(l.pts[0][0]-r)<22&&Math.abs(l.pts[0][1]-a)<22&&o.push(l);if(!o.length)return;const c=kt(o,St),h=new Wa(this,c,St()<.5?1:-1,St()*c.len,St()<.5?1:-1);this.city.isWater(h.x,h.z)||this.city.bit(h.x,h.z)&4||this.walkers.push(h)}vendorBike(){const t=this.game.player,e=[];if(this.city.roadGrid.each(t.x,t.z,50,n=>{n.e.r>=2&&n.e.w>=3&&n.e.len>14&&!n.e.h&&!e.includes(n.e)&&e.push(n.e)}),!e.length)return null;for(let n=0;n<12;n++){const i=kt(e,St),r=new Hi(this,"bicycle",i,i.one||St()<.5?1:-1,St()*i.len),a=Math.hypot(r.x-t.x,r.z-t.z);if(a<12||a>60||this.agents.some(c=>Math.hypot(c.x-r.x,c.z-r.z)<3))continue;r.cruise=2.1,r.v=2,r.color=3104138;const o=new ai(Ii(1e6),{female:!0,tourist:!1,flags:ie.NONLA});return r.riders=[{h:o,seat:r.sp.seat,pose:r.sp.pose}],this.agents.push(r),r}return null}nearTiles(t){const e=this.game.focus,n=[];for(const i of this.city.tiles.values())Math.abs(i.cx-e.x)<64+t&&Math.abs(i.cz-e.z)<64+t&&n.push(i);return n}update(t){const e=this.game.focus,n=this.time<.5;this.time+=t;const i=Math.round(130*this.density),r=Math.round(110*this.density);for(let c=0;c<(n?400:5)&&this.agents.length<i;c++)this.spawnAgent(n);for(let c=0;c<(n?400:5)&&this.walkers.length<r;c++)this.spawnWalker(n);const a=this.dyn,o=this.game.player;a.clear();for(const c of this.agents)a.add(c);for(const c of this.walkers)a.add(c);for(const c of this.loose)a.add(c);o.vehicle||a.add(o);for(const c of this.trainObs)a.add(c);this.agents=this.agents.filter(c=>c.update(t)&&Math.hypot(c.x-e.x,c.z-e.z)<215),this.walkers=this.walkers.filter(c=>{const h=Math.hypot(c.x-e.x,c.z-e.z);return c.update(t,h<45),h<135}),this.loose=this.loose.filter(c=>c.driver||Math.hypot(c.x-e.x,c.z-e.z)<260),this.updateTrain(t),this.updateSignals()}draw(){const t=this.fleet,e=this.game.focus,n=this.game.camera,i=n.cam.position.x,r=n.cam.position.z,a=-Math.sin(n.yaw),o=-Math.cos(n.yaw),c=(h,l,u)=>{const f=h-i,d=l-r,x=f*f+d*d;return x<260||x<u*u&&f*a+d*o>-6&&f*a+d*o>Math.sqrt(x)*.25};for(const h of this.agents)c(h.x,h.z,200)&&h.draw(t,(h.x-i)**2+(h.z-r)**2<130*130);for(const h of this.loose)c(h.x,h.z,200)&&qh(t,h);for(const h of this.walkers)c(h.x,h.z,120)&&t.person(h.hu);for(const h of this.nearTiles(75)){for(const l of h.parked)(l.x-e.x)**2+(l.z-e.z)**2<5600&&c(l.x,l.z,80)&&t.vehicle(l.t,l.x,l.y,l.z,l.h,0,.09,0,.35,Va(l.t,l.c),0);for(const l of h.sitters)if((l.x-e.x)**2+(l.z-e.z)**2<3600&&c(l.x,l.z,65)){let u=this.sitCache.get(l);u||(u=new ai(l.seed,l.hat?{female:!0,tourist:!1,flags:ie.NONLA}:{flags:0}),u.x=l.x,u.y=l.y,u.z=l.z,u.h=l.h,this.sitCache.set(l,u)),u.sitLive(ue.time.value),t.person(u)}}}buildSignals(){const t=this.city,e=new _n(.13,8,6);this.sigs=[],t.nodes.forEach((i,r)=>{if(i.sig)for(const a of i.e){const o=a.b===r?1:a.one?0:-1;if(!o||a.h||a.len<10)continue;const c=t.along(a,o>0?a.len-a.rb-.3:a.ra+.3,{}),h=c.dx*o,l=c.dz*o,u=c.x-l*(a.w/2+.35),f=c.z+h*(a.w/2+.35);if(this.sigs.some(g=>Math.hypot(g.x-u,g.z-f)<5))continue;const d=t.tile(u,f).detail.world(),x=Math.atan2(-h,-l);d.cyl(u,0,f,.08,.07,4.2,7,7173240),d.at(u,0,f,x),d.box(0,3.2,.14,.38,1.12,.2,1842720),d.world(),t.addCircle(u,f,.12,4),this.sigs.push({n:i,dx:h,dz:l,x:u-h*.26,z:f-l*.26})}}),this.sigMesh=new ur(e,new ki({toneMapped:!1}),Math.max(1,this.sigs.length*3));const n=new te;this.sigs.forEach((i,r)=>{for(let a=0;a<3;a++)this.sigMesh.setMatrixAt(r*3+a,n.makeTranslation(i.x,4.1-a*.34,i.z)),this.sigMesh.setColorAt(r*3+a,Vc.set(2236962))}),this.sigMesh.frustumCulled=!1,this.game.scene.add(this.sigMesh),this.sigT=0}updateSignals(){(this.sigT-=1)>0||(this.sigT=12,this.sigs.forEach((t,e)=>{const n=Xh(t.n,t.dx,t.dz),i=[2,1,0];for(let r=0;r<3;r++)this.sigMesh.setColorAt(e*3+r,Vc.set(n===i[r]?[16722458,16758037,2285658][r]:[3804940,3811850,798486][r]))}),this.sigMesh.instanceColor.needsUpdate=!0)}buildTrain(){const t=e=>{const n=new Js,i=e?6.5:8.5,r=e?11741730:3101832;n.seed=40,n.box(0,.45,0,2.3,.5,i*2-.5,2237478),n.box(0,.95,0,2.6,e?2.4:2.6,i*2,r),n.box(0,1.25,0,2.64,.35,i*2+.02,e?15778620:15329764),n.box(0,e?3.35:3.55,0,2.6,.35,i*2,9146772,{tw:.7});for(const o of[-1,1])for(let c=0;c<(e?2:9);c++)n.box(o*1.3,2.1,e?-i+1+c*1.6:-i+1.5+c*1.75,.05,.8,1.05,16777215,{layer:D.GLASS});e&&(n.box(0,2.1,-i,2,.95,.08,1778473),n.cyl(0,3,-i+.02,.22,.22,.3,8,16777215,{layer:D.LAMP}));for(const o of[-i+1.6,i-1.6])for(const c of[-1,1])for(const h of[-.8,.8])n.box(c*.55,.1,o+h,.14,.7,.7,3816768);const a=new ve(n.build(),this.city.mat);return a.castShadow=!0,a.frustumCulled=!1,a.visible=!1,a.rotation.order="YXZ",this.game.scene.add(a),a};this.train=[t(!0),...Array.from({length:6},()=>t(!1))],this.trainS=330,this.trainWait=20,this.trainObs=[],this.trainHorn=0}railAt(t,e){const n=this.city.rail;t=Ut(t,0,n.len);let i=0,r=n.cum.length-1;for(;r-i>1;){const h=i+r>>1;n.cum[h]<=t?i=h:r=h}const a=(t-n.cum[i])/(n.cum[r]-n.cum[i]||1),o=n.pts[i],c=n.pts[r];return e.x=o[0]+(c[0]-o[0])*a,e.z=o[1]+(c[1]-o[1])*a,e.y=n.h[i]+(n.h[r]-n.h[i])*a,e}updateTrain(t){if(this.trainObs.length=0,this.trainWait>0){this.trainWait-=t;for(const a of this.train)a.visible=!1;this.trainWait<=0&&(this.trainS=330);return}if(this.trainS+=8.5*t,this.trainS>this.city.rail.len+20){this.trainWait=45;return}const e=this.game.player;let n=this.trainS;this.train.forEach((a,o)=>{const c=o?8.5:6.5,h=n-c;if(n-=c*2+.7,h<5||h>this.city.rail.len-5){a.visible=!1;return}a.visible=!0;const l=this.railAt(h+c*.65,Ug),u=this.railAt(h-c*.65,zg),f=l.x-u.x,d=l.z-u.z,x=Math.hypot(f,d)||1,g=Math.atan2(-f,-d),m=(l.x+u.x)/2,p=(l.z+u.z)/2,v=(l.y+u.y)/2+.05;a.position.set(m,v,p),a.rotation.set(Math.atan2(l.y-u.y,x),g,0),v<1&&this.trainObs.push({x:m,y:v,z:p,h:g,v:8.5,isVeh:!0,len:c,wid:1.4,id:-1,train:!0});const _=b=>{const S=b.x-m,T=b.z-p,P=(S*f+T*d)/x,E=(-S*d+T*f)/x;return Math.abs(P)<c+.3&&Math.abs(E)<1.65&&Math.abs(b.y-v)<2?Math.sign(E||1):0},M=_(e);M&&e.hurt(45,-d/x*M,f/x*M,9);for(const b of this.walkers)if(b.state!=="down"){const S=_(b);S&&b.hit(20,-d/x*S,f/x*S,6)}});const i=this.train[0].position,r=Math.hypot(i.x-e.x,i.z-e.z);if(this.train[0].visible&&r<28&&!e.vehicle&&this.game.memes.runaway(e.x,e.z),(this.trainHorn-=t)<0&&r<170&&(this.trainHorn=9,this.game.sound.trainHorn(Ut(1-r/190,.1,1)),r<90))for(const a of this.walkers)Math.hypot(a.x-i.x,a.z-i.z)<40&&this.nearRail(a)&&a.scare(i.x,i.z,3)}nearRail(t){const e=this.city.rail;for(let n=0;n<e.pts.length;n+=2)if(e.h[n]<1&&Math.hypot(e.pts[n][0]-t.x,e.pts[n][1]-t.z)<3)return!0;return!1}}const Vc=new Nt,Ug={},zg={};jh.prototype.eject=function(s,t,e){const n=Math.sin(t.h),i=Math.cos(t.h),r=e?1.3:-1.3,a=new Wa(this,t.e,t.dir,t.s,1);a.hu=s,s.flag(ie.HELMET,!1),s.roll=s.pitch=0,a.x=t.x+r*i,a.z=t.z-r*n,a.y=t.y,this.city.collide(a,.3,a.y),a.reattach(),a.tough=St()<.45,a.fx=t.x,a.fz=t.z,a.t=6,a.state=a.tough?"fight":"flee",a.tough&&(a.cd=1.2),this.walkers.push(a),this.game.sound.say(a,"eject")};class Wc{constructor(t,e,n,i,r,a,o){this.game=t,this.type=e,this.sp=pr[e],Object.assign(this,{x:n,y:i,z:r,h:a,color:o,vx:0,vz:0,vy:0,yawV:0,steer:0,spin:0,pitch:0,lean:.09,brake:0,v:0,isVeh:!0,id:-5,len:this.sp.len,wid:this.sp.wid,riders:[],driver:null}),this.circ=this.sp.bike?[-.5,.5]:[-1,-.33,.33,1].map(c=>c*(this.sp.len-this.sp.wid))}get fwd(){return-this.vx*Math.sin(this.h)-this.vz*Math.cos(this.h)}update(t,e){const n=Math.max(1,Math.ceil(t*90));for(let i=0;i<n;i++)this.step(t/n,e)}step(t,e){const{city:n,life:i,sound:r}=this.game,a=this.sp;let o=Math.sin(this.h),c=Math.cos(this.h),h=this.fwd,l=this.vx*c-this.vz*o;const u=e?e.y:0,f=e?e.x:0,d=e?e.jump:!1;this.brake=d||u<0&&h>.5?1:0,u>0?h+=(h<0?12:a.acc*(1-(h/a.max)**2))*t:u<0?h=h>.3?Math.max(0,h-13*t):Math.max(a.bike?-1.8:-6,h-4*t):h=Di(h,0,(e?1.4+Math.abs(h)*.12:6)*t),d&&(h=Di(h,0,9*t));const x=Pn(a.bike?.7:.58,a.bike?.09:.12,Ut(Math.abs(h)/20,0,1)**.6);this.steer=Di(this.steer,f*x,(f?2.2:3.4)*t),this.yawV=Qt(this.yawV,-h/a.wb*Math.tan(this.steer)*(d?1.5:1),d?6:13,t),this.vx=-o*h+c*l,this.vz=-c*h-o*l,this.h+=this.yawV*t,o=Math.sin(this.h),c=Math.cos(this.h);const g=-this.vx*o-this.vz*c,m=(this.vx*c-this.vz*o)*Math.exp(-(d&&!a.bike?2:9)*t);this.vx=-o*g+c*m,this.vz=-c*g-o*m;const p=this.x,v=this.z;this.x+=this.vx*t,this.z+=this.vz*t;let _=0;const M=(L,U,O=0)=>{const A=this.vx*L+this.vz*U-O;A<0&&(this.vx-=L*A*1.15,this.vz-=U*A*1.15,_=Math.max(_,-A))},b=a.wid;for(const L of this.circ){const U={x:this.x-o*L,z:this.z-c*L},O=U.x,A=U.z,N={};n.collide(U,b,this.y,N)&&(this.x+=U.x-O,this.z+=U.z-A,M(N.nx,N.nz))}n.isWater(this.x,this.z)&&n.groundY(this.x,this.z,this.y)===null&&(this.x=p,this.z=v,this.vx*=-.3,this.vz*=-.3,_=Math.max(_,3)),(e||this.v>.4)&&i.dyn.each(this.x,this.z,this.len+5,L=>{var N,B,q;if(L===this||Math.abs((L.y||0)-this.y)>1.8)return;const U=L.isVeh?(N=L.sp)!=null&&N.bike?[0]:[-.6,0,.6]:[0],O=Math.sin(L.h||0),A=Math.cos(L.h||0);for(const H of U)for(const k of this.circ){const W=this.x-o*k,j=this.z-c*k,et=L.x-O*H*(L.len||0),G=L.z-A*H*(L.len||0),Z=W-et,at=j-G,dt=b+(L.isVeh?(B=L.sp)!=null&&B.bike?.55:L.wid:.28),ot=Math.hypot(Z,at);if(ot>=dt||ot<1e-4)continue;const Et=Z/ot,At=at/ot;if(L.isVeh){this.x+=Et*(dt-ot),this.z+=At*(dt-ot);const xt=_;M(Et,At,-(O*Et+A*At)*(L.v||0)),_>xt&&_>1.5&&(L.v=Math.min(L.v||0,.3),L.stuck=0,e&&((q=L.riders)!=null&&q.length||L.cruise)&&r.say(L,["bump","crash"]))}else if(L.hit&&L.state!=="down"){const xt=Math.hypot(this.vx,this.vz);xt>3.2?(L.hit(xt*3,this.vx/xt,this.vz/xt,Math.min(9,4+xt*.4),!0,e?"run":"ouch"),this.vx*=.8,this.vz*=.8,r.thud(.7)):(L.x-=Et*(dt-ot),L.z-=At*(dt-ot),e&&xt>.7&&r.say(L,"bump"))}}});const S=n.groundY(this.x,this.z,this.y)??this.y;this.y>S+.6?(this.vy-=18*t,this.y=Math.max(S,this.y+this.vy*t)):(this.vy=0,this.y=Qt(this.y,S,18,t));const T=a.wb/2,P=n.groundY(this.x-o*T,this.z-c*T,this.y+.3)??S,E=n.groundY(this.x+o*T,this.z+c*T,this.y+.3)??S;this.pitch=Qt(this.pitch,Ut(Math.atan2(P-E,a.wb),-.3,.3),12,t);const y=this.fwd;this.v=Math.abs(y),this.spin-=y/a.R*t,this.lean=Qt(this.lean,a.bike?this.driver?Ut(this.yawV*y*.075,-.55,.55):.09:Ut(-this.yawV*y*.004,-.05,.05),8,t),_>2.2&&this.driver&&(r.thud(Ut(_/12,.2,1)),_>9&&this.game.player.damage((_-8)*3),_>7&&this.game.memes.crash())}}class Og{constructor(t){this.game=t,this.player=!0,this.hu=new ai(5,{female:!1,tourist:!1,flags:0,shirt:11874859,pants:2569807}),this.hu.D[3]=1,this.x=52,this.z=214,this.y=Wt,this.h=0,this.vx=this.vz=this.vy=0,this.v=0,this.ground=!0,this.air=0,this.hp=100,this.stam=100,this.money=5e5,this.state="free",this.atk=null,this.combo=0,this.comboT=0,this.vehicle=null,this.kx=this.kz=0,this.fall=0,this.t=0,this.calm=0}place(t,e){const n=this.game.city;let i=[t,e];for(let r=0;r<40;r+=1.5){let a=!1;for(let o=0;o<6.28;o+=.5){const c=t+Math.cos(o)*r,h=e+Math.sin(o)*r;if(!n.isWater(c,h)&&!n.onRoad(c,h)&&n.freeSpot(c,h,.6)&&!this.inside(c,h)){i=[c,h],a=!0;break}}if(a)break}[this.x,this.z]=i,this.y=n.groundY(this.x,this.z,.5)??Wt,this.vx=this.vz=this.vy=this.kx=this.kz=0}inside(t,e){return(this.game.city.bit(t,e)&4)!==0}damage(t){this.state!=="down"&&(this.hp-=t,this.calm=6,this.game.ui.flash(),this.hp<=0&&(this.hp=0,this.state="down",this.t=4,this.vehicle&&this.leave(!0),this.game.ui.toast("Bạn đã gục! Đang đưa vào Bệnh viện Việt Đức…")))}hurt(t,e,n,i=2.6){this.vehicle&&i<6||(this.kx=e*i,this.kz=n*i,this.game.sound.thud(.5),this.damage(t))}update(t,e){const n=this.game;if(this.calm-=t,this.calm<0&&this.state!=="down"&&(this.hp=Math.min(100,this.hp+4*t)),this.t-=t,this.fall=Qt(this.fall,this.state==="down"?1:0,8,t),this.state==="down"&&this.t<0){this.state="free",this.hp=100;const i=Math.min(this.money,1e5);this.money-=i;const[r,a]=n.city.map.spots.vietduc;this.place(r,a),n.resetFocus(),n.ui.toast(`Đã xuất viện. Viện phí: ${i.toLocaleString("vi-VN")}đ`)}if(e.hit("vehicle")&&(this.vehicle?this.leave():this.board()),e.hit("use")&&!this.vehicle&&this.interact(),this.vehicle){if(e.hit("horn")){n.memes.horn(),n.sound.honk(this,.7,this.vehicle.sp.bike?1.25:1);for(const i of n.life.agents)Math.hypot(i.x-this.x,i.z-this.z)<14&&(i.off0=i.hi)}return this.seated(t,e)}this.walk(t,e)}seated(t,e){const n=this.vehicle;n.update(t,e),this.x=n.x,this.y=n.y,this.z=n.z,this.h=n.h,this.v=n.v,this.vx=n.vx,this.vz=n.vz}walk(t,e){const{city:n,life:i,sound:r,camera:a}=this.game,o=this.state==="free";let c=o?e.x:0,h=o?e.y:0;const l=Math.hypot(c,h),u=Math.sin(a.yaw),f=Math.cos(a.yaw);let d=0,x=0;l>0&&(c/=l,h/=l,d=-u*h+f*c,x=-f*h-u*c);const g=e.run&&this.stam>1&&l>0;this.stam=Ut(this.stam+(g?-9:14)*t,0,100);let m=g?6.4:2.3;this.atk&&(m*=.25),l>0&&!this.atk&&(this.h+=zn(this.h,Math.atan2(-d,-x))*(1-Math.exp(-13*t)));const p=this.ground?11:2.5;this.vx=Qt(this.vx,l?d*m:0,p,t),this.vz=Qt(this.vz,l?x*m:0,p,t),this.kx=Qt(this.kx,0,5,t),this.kz=Qt(this.kz,0,5,t),e.hit("jump")&&this.ground&&o&&(this.vy=6.3,this.ground=!1,r.step(1));const v=this.x,_=this.z,M=Math.ceil(t*60);for(let E=0;E<M;E++){this.x+=(this.vx+this.kx)*t/M,this.z+=(this.vz+this.kz)*t/M,n.collide(this,.3,this.y);for(const y of i.walkers)if(y.state!=="down"&&Math.abs(y.x-this.x)<.6&&Math.abs(y.z-this.z)<.6){const L=this.x-y.x,U=this.z-y.z,O=Math.hypot(L,U);if(O<.5&&O>1e-4&&Math.abs(y.y-this.y)<1.2){const A=(.5-O)/O/2;this.x+=L*A,this.z+=U*A,y.x-=L*A,y.z-=U*A,g&&this.v>5&&y.state==="walk"&&y.hit(4,-L/O,-U/O,2.4,!1,"bump")}}this.pushOut()}n.groundY(this.x,this.z,this.y)===null&&(n.groundY(this.x,_,this.y)!==null?this.z=_:n.groundY(v,this.z,this.y)!==null?this.x=v:(this.x=v,this.z=_)),this.x=Ut(this.x,n.R.x0+12,n.R.x1-12),this.z=Ut(this.z,n.R.z0+12,n.R.z1-12);const b=Math.hypot(this.x-v,this.z-_)/Math.max(t,.001);this.v=Math.min(b,Math.hypot(this.vx,this.vz));const S=n.groundY(this.x,this.z,this.y+(this.ground?0:-.55))??this.y;this.vy-=17.5*t,this.y+=this.vy*t,this.vy<=0&&this.y<=S+(this.ground?.35:0)?(this.ground||(r.step(1),this.vy<-13&&this.damage((-this.vy-12)*7)),this.y=this.ground?Qt(this.y,S,25,t):S,this.y<S&&(this.y=Qt(this.y,S,25,t)),this.vy=0,this.ground=!0):this.ground=!1,this.air=Qt(this.air,this.ground?0:1,13,t),this.fight(t,e,o);const T=this.hu,P=Math.floor(T.phase/Math.PI);T.walk(t,this.v,this.air),this.ground&&this.v>.7&&Math.floor(T.phase/Math.PI)!==P&&r.step(this.v>4?.8:.4),this.atk?Yh(T,this.atk.type,this.atk.t/this.atk.dur):this.comboT>0&&T.guard(),this.busy>0&&(this.busy-=t,T.A[1]=1.2,T.A[3]=1.7),this.fall>.3&&(T.A.set([.5,.8,.4,.4]),T.B.set([.3,0,-.5,-.1]),T.C[3]=.9),T.x=this.x,T.y=this.y+this.fall*.13,T.z=this.z,T.h=this.h,T.pitch=this.fall*1.5,T.roll=0}pushOut(){this.game.life.dyn.each(this.x,this.z,7,t=>{if(!t.isVeh||t.train||Math.abs((t.y||0)-this.y)>1.3)return;const e=Math.sin(t.h),n=Math.cos(t.h),i=this.x-t.x,r=this.z-t.z,a=-i*e-r*n,o=i*n-r*e,c=t.len,h=t.wid,l=Ut(a,-c,c),u=Ut(o,-h,h),f=a-l,d=o-u,x=Math.hypot(f,d);if(x>=.3)return;let g,m,p;x>1e-4?(g=f/x,m=d/x,p=.3-x):(g=0,m=o<0?-1:1,p=h-Math.abs(o)+.3),this.x+=(-e*g+n*m)*p,this.z+=(-n*g-e*m)*p,t.v>4&&g>.3&&this.state!=="down"&&(this.game.sound.say(t,"bump"),this.hurt(t.v*1.6,-e,-n,4+t.v*.3))})}fight(t,e,n){const i=this.game;if(this.comboT-=t,this.atk){const c=this.atk;c.t+=t,!c.done&&c.t>c.dur*.42&&(c.done=!0,this.strikeHit(c)),c.t>=c.dur&&(this.atk=null)}if(!n||this.atk&&this.atk.t<this.atk.dur*.72)return;let r=-1;if(e.hit("kick")?r=2:e.hit("punch")&&(r=this.comboT>0?[0,1,3][this.combo%3]:0,this.comboT<=0&&(this.combo=0),this.combo++),r<0)return;let a=null,o=2.6;for(const c of i.life.walkers){if(c.state==="down")continue;const h=Math.hypot(c.x-this.x,c.z-this.z);h<o&&Math.abs(zn(i.camera.yaw,Math.atan2(-(c.x-this.x),-(c.z-this.z))))<1.5&&(o=h,a=c)}this.h=a?Math.atan2(-(a.x-this.x),-(a.z-this.z)):i.camera.yaw,a&&o>.9&&(this.vx=-Math.sin(this.h)*4,this.vz=-Math.cos(this.h)*4),this.atk={type:r,t:0,dur:[.32,.34,.52,.46][r],done:!1},this.comboT=1.1,i.sound.whoosh()}strikeHit(t){const e=this.game,n=-Math.sin(this.h),i=-Math.cos(this.h),r=[12,14,24,26][t.type],a=[2.4,2.8,5.8,6][t.type],o=t.type===2?1.65:1.4;let c=0;for(const h of e.life.walkers){const l=h.x-this.x,u=h.z-this.z,f=Math.hypot(l,u);h.state!=="down"&&f<o&&(l*n+u*i)/(f||1)>.45&&Math.abs(h.y-this.y)<1.2&&(h.hit(r,l/f,u/f,a,!0),c++)}c?(e.memes.sfx("dam",this)||e.sound.thud(.9),e.camera.shake=.12,e.stats.hits+=c):e.life.dyn.each(this.x+n,this.z+i,2,h=>{var l;if(h.isVeh&&h!==this.vehicle&&!c){const u=h.x-this.x,f=h.z-this.z;Math.hypot(u,f)<h.len+.9&&u*n+f*i>0&&(c=1,e.sound.thud(.6),((l=h.riders)!=null&&l.length||h.cruise)&&e.sound.say(h,"carhit"))}})}nearVehicle(){const t=this.game;let e=null,n=2.3;const i=(r,a,o,c,h,l=0)=>{const u=Math.sin(r.h),f=Math.cos(r.h),d=this.x-o,x=this.z-c,g=Ut(-d*u-x*f,-h,h),m=Math.hypot(d+u*g,x+f*g)-(pr[r.type||r.t].wid||.4)*.7+l;m<n&&Math.abs(this.y-r.y)<1.5&&(n=m,e={o:r,kind:a})};for(const r of t.life.loose)i(r,"loose",r.x,r.z,r.len);for(const r of t.life.agents)r.v<6.5&&i(r,"traffic",r.x,r.z,r.len,.5);for(const r of t.life.nearTiles(4))for(const a of r.parked)Math.abs(a.x-this.x)<3&&Math.abs(a.z-this.z)<3&&(i(a,"parked",a.x,a.z,.9,.2),e&&e.o===a&&(e.tile=r));return e}board(){if(this.state!=="free"||!this.ground)return;const t=this.nearVehicle(),{life:e,ui:n,sound:i}=this.game;if(!t)return;let r;if(t.kind==="loose")r=t.o;else if(t.kind==="parked"){const o=t.o;t.tile.parked.splice(t.tile.parked.indexOf(o),1),r=new Wc(this.game,o.t,o.x,o.y,o.z,o.h,Va(o.t,o.c)),e.loose.push(r)}else{const o=t.o;e.agents.splice(e.agents.indexOf(o),1),r=new Wc(this.game,o.type,o.x,o.y,o.z,o.h,o.color),r.pitch=o.pitch,e.loose.push(r);const c=o.riders.filter(h=>h.pose==="seat");o.riders.forEach((h,l)=>{h.pose!=="seat"&&e.eject(h.h,o,l)}),o.riders.length||e.eject(new ai(Math.floor(Math.random()*1e6)),o,0),r.riders.push(...c)}this.vehicle=r,r.driver=this;const a=r.sp;this.hu.flag(ie.HELMET,a.bike&&r.type!=="bicycle"),(a.bike||r.type==="cyclo"||r.type==="tram")&&r.riders.push({h:this.hu,seat:a.seat,pose:a.pose,me:!0}),this.atk=null,this.vx=this.vz=0,this.game.camera.idle=9,i.start&&i.door(),n.toast(a.name)}leave(t){const e=this.vehicle,{city:n,ui:i}=this.game;if(!t&&e.v>5)return i.toast("Giảm tốc độ rồi mới xuống xe");const r=Math.sin(e.h),a=Math.cos(e.h),o=e.wid+.45,c=e.len+.5;for(const[h,l]of[[-o,0],[o,0],[-o,1.2],[o,1.2],[-o,-1.2],[o,-1.2],[0,c],[0,-c]]){const u=e.x+h*a+l*r,f=e.z-h*r+l*a,d=n.groundY(u,f,e.y+.3);if(!(d===null||Math.abs(d-e.y)>.8||!n.freeSpot(u,f,.32))){this.x=u,this.z=f,this.y=d;break}}e.driver=null,e.riders=e.riders.filter(h=>!h.me),this.vehicle=null,this.vx=e.vx*.3,this.vz=e.vz*.3,this.vy=0,this.ground=!0,this.h=e.h,this.hu.flag(ie.HELMET,!1),this.hu.roll=this.hu.pitch=0,this.game.sound.door()}target(){const t=this.game,e=t.memes.target(this.x,this.z);if(e)return e;let n=null,i=2.6;for(const r of t.city.vendors){const a=Math.hypot(r.x-this.x,r.z-this.z);a<i&&(i=a,n={kind:"food",o:r})}if(n)return n;i=2;for(const r of t.life.walkers){const a=Math.hypot(r.x-this.x,r.z-this.z);a<i&&(r.state==="walk"||r.state==="idle")&&(i=a,n={kind:"talk",o:r})}return n}interact(){const t=this.target(),e=this.game;if(!t||this.state!=="free")return;if(t.kind==="lotto"){e.memes.lotto();return}if(t.kind==="gem"){e.memes.gems();return}if(t.kind==="talk"){t.o.talkTo(this),this.h=Math.atan2(-(t.o.x-this.x),-(t.o.z-this.z)),e.stats.talks++;return}const n=t.o;if(this.money<n.price)return e.sound.say(n,"poor"),e.ui.toast("Không đủ tiền!");this.money-=n.price,this.hp=Math.min(100,this.hp+35),this.stam=100,this.busy=1.6,this.h=Math.atan2(-(n.x-this.x),-(n.z-this.z)),e.sound.coin(),e.sound.say(n,"food"),e.ui.toast(`${n.name}: −${n.price.toLocaleString("vi-VN")}đ, hồi sức!`)}draw(t){!this.vehicle&&this.game.camera.dist>.9&&t.person(this.hu)}}const Fg={f:["f1","f2","f3"],m:["m1","m2","m3"],fw:["fw"],mw:["mw"]},kg={honk:"bump_w",bump:"bump_w",crash:"bump_w",run:"ouch_w",ouch:"ouch_w",angry:"bump_w",scared:"scared_w",eject:"scared_w",carhit:"bump_w",talk:"talk_w"},Bg=""+new URL("voices-BCWiS8LU.bin",import.meta.url).href,Hg={honk:["Tránh ra nào!","Đi đứng kiểu gì đấy hả?!","Nhanh lên bạn ơi!","Có đi không thì bảo?!"],bump:["Đi kiểu gì đấy hả?!","Mắt để đâu đấy hả?!","Đi kiểu gì thế hả?!","Này! Nhìn đường chứ!"],crash:["Có biết lái xe không đấy?!","Đền xe đây!","Ối giời ơi, xe của tôi!"],run:["Ối giời ơi!","Á! Đi kiểu gì đấy hả?!","Ối! Đâm vào người ta rồi!"],ouch:["Ối!","Á! Đau!","Làm cái gì đấy?!","Điên à?!","Ái da!"],angry:["Muốn đánh nhau à?!","Mày biết tao là ai không?!","Được, chơi luôn!","Đồ láo toét!"],scared:["Cứu với! Cứu với!","Có đánh nhau kìa!","Gọi công an đi!","Chạy thôi!"],eject:["Ơ! Trả xe đây!","Cướp! Cướp!","Xe của tôi mà!","Bắt lấy nó!"],carhit:["Này! Đừng có đập xe tôi!","Ơ hay! Sao lại đập xe tôi?!"],food:["Của bạn đây, ăn nóng cho ngon nhé!","Có ngay đây! Ngon thì lần sau lại ghé nhé!","Cảm ơn nhé! Ngồi đi cho đỡ mỏi chân."],poor:["Không đủ tiền rồi, bạn ơi."],talk:["Chào bạn! Lần đầu lên phố cổ à?","Bạn thử phở Bát Đàn chưa? Nhớ xếp hàng nhé!","Tối cuối tuần quanh Hồ Gươm vui lắm, cấm xe đấy.","Đi thẳng là ra Hồ Gươm, đi bộ vài phút thôi.","Hàng Mã dịp Trung thu đông không chen nổi chân!","Cà phê trứng ấm bụng lắm, uống thử đi.","Cẩn thận xe máy nhé, qua đường cứ đi từ từ.","Hà Nội mùa này đẹp thật đấy.","Bún chả phải ăn buổi trưa mới đúng điệu.","Ngày xưa mỗi phố làm một nghề, nên mới gọi là ba mươi sáu phố phường.","Tạ Hiện về đêm mới đông, bia hơi mát lạnh!","Cầu Long Biên hơn trăm tuổi rồi đấy."],bump_w:["Hey! Watch where you're going!","Whoa! Are you crazy?!"],ouch_w:["Ow! What was that for?!","Ouch! Stop it!"],scared_w:["Oh my God! Run!","Help! Somebody help!"],talk_w:["Hello! Do you know where the train street is?","Excuse me, how do you cross this road?!","The egg coffee here is amazing!","This old quarter is so lively!"]},Gg={"f1/angry.0":[0,5840,.77],"f1/angry.1":[5840,8360,1.15],"f1/angry.2":[14200,7604,1.03],"f1/angry.3":[21804,5084,.65],"f1/bump.0":[26888,7856,1.05],"f1/bump.1":[34744,8108,1.09],"f1/bump.2":[42852,7856,1.08],"f1/bump.3":[50708,6848,.93],"f1/carhit.0":[57556,11132,1.53],"f1/carhit.1":[68688,11132,1.54],"f1/crash.0":[79820,9620,1.3],"f1/crash.1":[89440,5336,.71],"f1/crash.2":[94776,10880,1.48],"f1/eject.0":[105656,9620,1.31],"f1/eject.1":[115276,5084,.65],"f1/eject.2":[120360,7604,1.02],"f1/eject.3":[127964,5588,.74],"f1/food.0":[133552,11384,1.55],"f1/food.1":[144936,14660,2.03],"f1/food.2":[159596,14660,2.03],"f1/honk.0":[174256,6344,.84],"f1/honk.1":[180600,8864,1.22],"f1/honk.2":[189464,7604,1.03],"f1/honk.3":[197068,7604,1.03],"f1/ouch.0":[204672,2564,.29],"f1/ouch.1":[207236,5588,.73],"f1/ouch.2":[212824,6596,.89],"f1/ouch.3":[219420,4580,.58],"f1/ouch.4":[224e3,4076,.53],"f1/poor.0":[228076,9872,1.35],"f1/run.0":[237948,5084,.68],"f1/run.1":[243032,11132,1.52],"f1/run.2":[254164,9620,1.32],"f1/scared.0":[263784,6596,.88],"f1/scared.1":[270380,7352,.99],"f1/scared.2":[277732,6344,.85],"f1/scared.3":[284076,5084,.68],"f1/talk.0":[289160,12896,1.79],"f1/talk.1":[302056,16172,2.23],"f1/talk.10":[318228,14912,2.07],"f1/talk.11":[333140,11384,1.57],"f1/talk.2":[344524,17180,2.4],"f1/talk.3":[361704,16928,2.38],"f1/talk.4":[378632,14660,2.03],"f1/talk.5":[393292,13904,1.92],"f1/talk.6":[407196,16676,2.31],"f1/talk.7":[423872,10124,1.38],"f1/talk.8":[433996,12392,1.7],"f1/talk.9":[446388,20960,2.92],"f2/angry.0":[467348,6596,.9],"f2/angry.1":[473944,8108,1.11],"f2/angry.2":[482052,9368,1.28],"f2/angry.3":[491420,5840,.77],"f2/bump.0":[497260,7604,1.01],"f2/bump.1":[504864,8108,1.09],"f2/bump.2":[512972,8108,1.09],"f2/bump.3":[521080,8864,1.2],"f2/carhit.0":[529944,12896,1.79],"f2/carhit.1":[542840,14912,2.06],"f2/crash.0":[557752,11384,1.56],"f2/crash.1":[569136,5840,.78],"f2/crash.2":[574976,14912,2.09],"f2/eject.0":[589888,10124,1.38],"f2/eject.1":[600012,5336,.71],"f2/eject.2":[605348,7100,.97],"f2/eject.3":[612448,6092,.8],"f2/food.0":[618540,14408,1.99],"f2/food.1":[632948,17684,2.45],"f2/food.2":[650632,15920,2.2],"f2/honk.0":[666552,5336,.72],"f2/honk.1":[671888,9116,1.23],"f2/honk.2":[681004,8360,1.14],"f2/honk.3":[689364,7352,1],"f2/ouch.0":[696716,3320,.43],"f2/ouch.1":[700036,6344,.85],"f2/ouch.2":[706380,6344,.83],"f2/ouch.3":[712724,4076,.54],"f2/ouch.4":[716800,4328,.57],"f2/poor.0":[721128,11636,1.6],"f2/run.0":[732764,6596,.89],"f2/run.1":[739360,11384,1.57],"f2/run.2":[750744,11132,1.53],"f2/scared.0":[761876,8360,1.12],"f2/scared.1":[770236,7352,.97],"f2/scared.2":[777588,7100,.94],"f2/scared.3":[784688,4832,.62],"f2/talk.0":[789520,14660,2.03],"f2/talk.1":[804180,18944,2.65],"f2/talk.10":[823124,17432,2.45],"f2/talk.11":[840556,12140,1.66],"f2/talk.2":[852696,19196,2.68],"f2/talk.3":[871892,21212,2.95],"f2/talk.4":[893104,16172,2.26],"f2/talk.5":[909276,17180,2.4],"f2/talk.6":[926456,18188,2.55],"f2/talk.7":[944644,11636,1.6],"f2/talk.8":[956280,13904,1.93],"f2/talk.9":[970184,26504,3.72],"f3/angry.0":[996688,6092,.79],"f3/angry.1":[1002780,8108,1.1],"f3/angry.2":[1010888,7604,1.03],"f3/angry.3":[1018492,4580,.61],"f3/bump.0":[1023072,6848,.93],"f3/bump.1":[1029920,7352,.98],"f3/bump.2":[1037272,7100,.94],"f3/bump.3":[1044372,9116,1.26],"f3/carhit.0":[1053488,12392,1.71],"f3/carhit.1":[1065880,11636,1.61],"f3/crash.0":[1077516,9368,1.28],"f3/crash.1":[1086884,5084,.65],"f3/crash.2":[1091968,11132,1.52],"f3/eject.0":[1103100,8108,1.09],"f3/eject.1":[1111208,8360,1.15],"f3/eject.2":[1119568,6344,.83],"f3/eject.3":[1125912,5336,.71],"f3/food.0":[1131248,12896,1.79],"f3/food.1":[1144144,15668,2.18],"f3/food.2":[1159812,15164,2.11],"f3/honk.0":[1174976,5336,.69],"f3/honk.1":[1180312,8108,1.09],"f3/honk.2":[1188420,6344,.84],"f3/honk.3":[1194764,6848,.92],"f3/ouch.0":[1201612,2816,.35],"f3/ouch.1":[1204428,6848,.9],"f3/ouch.2":[1211276,6092,.8],"f3/ouch.3":[1217368,3572,.44],"f3/ouch.4":[1220940,4076,.51],"f3/poor.0":[1225016,11132,1.54],"f3/run.0":[1236148,5084,.67],"f3/run.1":[1241232,10880,1.5],"f3/run.2":[1252112,11636,1.59],"f3/scared.0":[1263748,15164,2.09],"f3/scared.1":[1278912,6092,.8],"f3/scared.2":[1285004,5840,.79],"f3/scared.3":[1290844,4076,.52],"f3/talk.0":[1294920,14156,1.98],"f3/talk.1":[1309076,16928,2.34],"f3/talk.10":[1326004,15164,2.12],"f3/talk.11":[1341168,11384,1.56],"f3/talk.2":[1352552,17684,2.46],"f3/talk.3":[1370236,17936,2.51],"f3/talk.4":[1388172,14912,2.08],"f3/talk.5":[1403084,14408,2.01],"f3/talk.6":[1417492,16676,2.34],"f3/talk.7":[1434168,10880,1.49],"f3/talk.8":[1445048,12644,1.74],"f3/talk.9":[1457692,24992,3.53],"fw/bump_w.0":[1482684,13904,1.91],"fw/bump_w.1":[1496588,11384,1.57],"fw/ouch_w.0":[1507972,11888,1.62],"fw/ouch_w.1":[1519860,8360,1.14],"fw/scared_w.0":[1528220,9368,1.26],"fw/scared_w.1":[1537588,10628,1.45],"fw/talk_w.0":[1548216,19952,2.77],"fw/talk_w.1":[1568168,19952,2.8],"fw/talk_w.2":[1588120,15164,2.12],"fw/talk_w.3":[1603284,14408,1.99],"m1/angry.0":[1617692,6092,.81],"m1/angry.1":[1623784,9368,1.27],"m1/angry.2":[1633152,6848,.91],"m1/angry.3":[164e4,5084,.68],"m1/bump.0":[1645084,7352,.99],"m1/bump.1":[1652436,6848,.93],"m1/bump.2":[1659284,6344,.84],"m1/bump.3":[1665628,7856,1.06],"m1/carhit.0":[1673484,11384,1.55],"m1/carhit.1":[1684868,12644,1.75],"m1/crash.0":[1697512,10124,1.37],"m1/crash.1":[1707636,6344,.86],"m1/crash.2":[1713980,10376,1.42],"m1/eject.0":[1724356,7604,1.04],"m1/eject.1":[1731960,6344,.84],"m1/eject.2":[1738304,7604,1.03],"m1/eject.3":[1745908,5336,.7],"m1/honk.0":[1751244,5840,.77],"m1/honk.1":[1757084,8864,1.22],"m1/honk.2":[1765948,6344,.85],"m1/honk.3":[1772292,6848,.92],"m1/ouch.0":[1779140,3824,.48],"m1/ouch.1":[1782964,6848,.91],"m1/ouch.2":[1789812,6344,.85],"m1/ouch.3":[1796156,5084,.66],"m1/ouch.4":[1801240,4580,.59],"m1/run.0":[1805820,5084,.68],"m1/run.1":[1810904,8864,1.2],"m1/run.2":[1819768,9872,1.37],"m1/scared.0":[1829640,7856,1.07],"m1/scared.1":[1837496,7100,.96],"m1/scared.2":[1844596,6092,.82],"m1/scared.3":[1850688,4832,.64],"m1/talk.0":[1855520,13400,1.86],"m1/talk.1":[1868920,17936,2.51],"m1/talk.10":[1886856,13652,1.89],"m1/talk.11":[1900508,10628,1.45],"m1/talk.2":[1911136,18944,2.64],"m1/talk.3":[1930080,17684,2.48],"m1/talk.4":[1947764,15416,2.12],"m1/talk.5":[1963180,14408,1.99],"m1/talk.6":[1977588,15668,2.18],"m1/talk.7":[1993256,10124,1.37],"m1/talk.8":[2003380,12140,1.67],"m1/talk.9":[2015520,23732,3.34],"m2/angry.0":[2039252,7352,1],"m2/angry.1":[2046604,9872,1.34],"m2/angry.2":[2056476,7352,.98],"m2/angry.3":[2063828,6848,.92],"m2/bump.0":[2070676,7604,1.02],"m2/bump.1":[2078280,6848,.92],"m2/bump.2":[2085128,8864,1.2],"m2/bump.3":[2093992,8864,1.21],"m2/carhit.0":[2102856,12140,1.67],"m2/carhit.1":[2114996,11636,1.6],"m2/crash.0":[2126632,9368,1.29],"m2/crash.1":[2136e3,5840,.76],"m2/crash.2":[2141840,12644,1.74],"m2/eject.0":[2154484,9116,1.24],"m2/eject.1":[2163600,5084,.65],"m2/eject.2":[2168684,6596,.87],"m2/eject.3":[2175280,6344,.86],"m2/honk.0":[2181624,4832,.63],"m2/honk.1":[2186456,9116,1.24],"m2/honk.2":[2195572,7100,.96],"m2/honk.3":[2202672,7856,1.06],"m2/ouch.0":[2210528,3572,.45],"m2/ouch.1":[2214100,5840,.78],"m2/ouch.2":[2219940,7604,1.02],"m2/ouch.3":[2227544,4076,.54],"m2/ouch.4":[2231620,4076,.53],"m2/run.0":[2235696,6092,.8],"m2/run.1":[2241788,10628,1.45],"m2/run.2":[2252416,12392,1.72],"m2/scared.0":[2264808,9368,1.28],"m2/scared.1":[2274176,7352,1],"m2/scared.2":[2281528,7352,.98],"m2/scared.3":[2288880,4832,.64],"m2/talk.0":[2293712,13148,1.8],"m2/talk.1":[2306860,19700,2.75],"m2/talk.10":[2326560,13148,1.8],"m2/talk.11":[2339708,11888,1.64],"m2/talk.2":[2351596,18440,2.57],"m2/talk.3":[2370036,18692,2.62],"m2/talk.4":[2388728,17684,2.45],"m2/talk.5":[2406412,15668,2.18],"m2/talk.6":[2422080,18944,2.64],"m2/talk.7":[2441024,10628,1.45],"m2/talk.8":[2451652,13904,1.93],"m2/talk.9":[2465556,24992,3.5],"m3/angry.0":[2490548,6344,.84],"m3/angry.1":[2496892,8108,1.08],"m3/angry.2":[2505e3,7100,.94],"m3/angry.3":[2512100,4580,.61],"m3/bump.0":[2516680,7352,.97],"m3/bump.1":[2524032,8108,1.09],"m3/bump.2":[2532140,7352,1],"m3/bump.3":[2539492,8360,1.15],"m3/carhit.0":[2547852,11888,1.65],"m3/carhit.1":[2559740,11888,1.63],"m3/crash.0":[2571628,8864,1.2],"m3/crash.1":[2580492,7100,.96],"m3/crash.2":[2587592,10376,1.44],"m3/eject.0":[2597968,8612,1.16],"m3/eject.1":[2606580,6596,.9],"m3/eject.2":[2613176,6848,.92],"m3/eject.3":[2620024,5840,.77],"m3/honk.0":[2625864,7856,1.06],"m3/honk.1":[2633720,8864,1.19],"m3/honk.2":[2642584,6344,.84],"m3/honk.3":[2648928,6848,.91],"m3/ouch.0":[2655776,5084,.67],"m3/ouch.1":[2660860,6092,.8],"m3/ouch.2":[2666952,7352,.98],"m3/ouch.3":[2674304,4328,.54],"m3/ouch.4":[2678632,5084,.68],"m3/run.0":[2683716,5588,.73],"m3/run.1":[2689304,9872,1.34],"m3/run.2":[2699176,10628,1.48],"m3/scared.0":[2709804,7604,1.04],"m3/scared.1":[2717408,6344,.86],"m3/scared.2":[2723752,6596,.88],"m3/scared.3":[2730348,4328,.56],"m3/talk.0":[2734676,12644,1.74],"m3/talk.1":[2747320,18692,2.63],"m3/talk.10":[2766012,15920,2.22],"m3/talk.11":[2781932,10880,1.48],"m3/talk.2":[2792812,16928,2.36],"m3/talk.3":[2809740,16424,2.3],"m3/talk.4":[2826164,14156,1.97],"m3/talk.5":[2840320,14156,1.96],"m3/talk.6":[2854476,15416,2.13],"m3/talk.7":[2869892,9368,1.27],"m3/talk.8":[2879260,11132,1.54],"m3/talk.9":[2890392,24740,3.49],"mw/bump_w.0":[2915132,12392,1.69],"mw/bump_w.1":[2927524,10124,1.39],"mw/ouch_w.0":[2937648,11888,1.62],"mw/ouch_w.1":[2949536,7604,1.04],"mw/scared_w.0":[2957140,8864,1.21],"mw/scared_w.1":[2966004,9620,1.3],"mw/talk_w.0":[2975624,19700,2.77],"mw/talk_w.1":[2995324,17936,2.51],"mw/talk_w.2":[3013260,14660,2.02],"mw/talk_w.3":[3027920,12644,1.76]},Xc={lines:Hg,clips:Gg},qc=30,Vg=4,Wg=4,Yc=new Set(["scared","honk"]);class Xg{constructor(t){this.sound=t,this.on=[],this.cache=new Map,this.last={},this.data=fetch(Bg).then(e=>e.ok?e.arrayBuffer():Promise.reject(new Error(e.status))).catch(e=>(console.warn("Không tải được giọng nói",e),null))}who(t){var o,c;if(t._voice)return t._voice;const e=t.hu||((c=(o=t.riders)==null?void 0:o[0])==null?void 0:c.h),n=Math.abs(e?e.seed:(t.id|0)*7919),i=!!(e!=null&&e.west),r=t.seller||(e?e.female:n%4===0),a=Fg[(r?"f":"m")+(i?"w":"")];return t._voice={west:i,id:a[n%a.length],rate:.96+(n>>3)%9*.01}}say(t,e,n=!1){const i=this.sound.c,r=this.sound.game.player;if(!i||!this.sound.game.playing||Math.hypot(t.x-r.x,t.z-r.z)>qc*.8)return;const a=this.who(t),o=i.currentTime,c=[].concat(e),h=c[0],l=this.on.filter(v=>v.o===t),u=l[l.length-1];if(n&&l.some(v=>v.g===h)||c.includes("bump")&&o<(t._rest||0)||Yc.has(h)&&(u||this.on.length>2||this.on.some(v=>v.g===h&&o-v.t0<.45)))return;const f=[...new Set(c.map(v=>a.west&&kg[v]||v))].flatMap(v=>Xc.lines[v].map((_,M)=>`${v}.${M}`));let d=f.filter(v=>this.last[h]!==v);d.length||(d=f);const x=d[Math.floor(Math.random()*d.length)],g=Xc.clips[`${a.id}/${x}`];if(!g)return;this.last[h]=x,t._rest=o+Wg;let m=o;u&&(n?m=u.t1+.12:l.forEach(v=>this.stop(v))),this.on.length>=Vg&&this.stop(this.on.find(v=>Yc.has(v.g))||this.on[0]);const p={o:t,g:h,key:x,t0:o,t1:m+g[2]/a.rate};this.on.push(p),this.load(g).then(v=>{if(p.end)return;if(!v)return this.drop(p);const _=Math.max(i.currentTime,m);p.src=i.createBufferSource(),p.src.buffer=v,p.src.playbackRate.value=a.rate,p.lp=i.createBiquadFilter(),p.lp.type="lowpass",p.pan=i.createStereoPanner(),p.gain=i.createGain(),p.src.connect(p.lp).connect(p.pan).connect(p.gain).connect(this.sound.out),this.place(p,0),p.src.onended=()=>this.drop(p),p.t1=_+v.duration/a.rate,p.src.start(_)})}async load(t){const e=t[0];if(this.cache.has(e))return this.cache.get(e);const n=await this.data,i=n&&await this.sound.c.decodeAudioData(n.slice(t[0],t[0]+t[1])).catch(()=>null);return this.cache.size>60&&this.cache.delete(this.cache.keys().next().value),this.cache.set(e,i),i}place(t,e=.05){const{player:n,camera:i}=this.sound.game,r=this.sound.c.currentTime,a=t.o.x-n.x,o=t.o.z-n.z,c=Math.hypot(a,o),h=i.yaw,l=(u,f)=>e?u.setTargetAtTime(f,r,e):u.setValueAtTime(f,r);l(t.gain.gain,1.75*Ut(1-(c-3)/qc,0,1)**2),l(t.pan.pan,Ut((a*Math.cos(h)-o*Math.sin(h))/Math.max(c,4)*.75,-1,1)),l(t.lp.frequency,16e3*Ut(1-c/45,.15,1))}drop(t){t.end=!0;const e=this.on.indexOf(t);e>=0&&this.on.splice(e,1)}stop(t){if(this.drop(t),!t.src)return;const e=this.sound.c.currentTime;t.gain.gain.cancelScheduledValues(e),t.gain.gain.setTargetAtTime(0,e,.025);try{t.src.stop(e+.15)}catch{}}update(){for(const t of this.on)t.src&&this.place(t)}}class qg{constructor(t){this.game=t,this.muted=!1,this.next=2,this.last=0,this.voice=new Xg(this)}say(t,e,n){var i;(i=this.game.memes)!=null&&i.intercept(t,e)||this.voice.say(t,e,n)}start(){if(this.c)return this.c.resume();const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=this.c=new t;this.out=e.createGain(),this.out.gain.value=this.muted?0:.5,this.out.connect(e.destination);const n=this.noise=e.createBuffer(1,e.sampleRate*3,e.sampleRate),i=n.getChannelData(0);let r=0;for(let c=0;c<i.length;c++){const h=Math.random()*2-1;r=(r+.03*h)/1.03,i[c]=h*.35+r*5}const a=e.createBufferSource();a.buffer=n,a.loop=!0;const o=e.createBiquadFilter();o.type="lowpass",o.frequency.value=420,this.amb=e.createGain(),this.amb.gain.value=.05,a.connect(o).connect(this.amb).connect(this.out),a.start(),this.ef=e.createBiquadFilter(),this.ef.type="lowpass",this.eg=e.createGain(),this.eg.gain.value=0,this.osc=[["sawtooth",1],["square",.5],["triangle",2.01]].map(([c,h])=>{const l=e.createOscillator();return l.type=c,l.connect(this.ef),l.start(),{o:l,k:h}}),this.ef.connect(this.eg).connect(this.out)}suspend(){var t;(t=this.c)==null||t.suspend()}toggle(){return this.muted=!this.muted,this.c&&(this.out.gain.value=this.muted?0:.5),this.muted}update(t,e){if(!this.c)return;this.voice.update();const n=this.c.currentTime,{player:i,life:r}=this.game,a=i.vehicle,o=a&&!/bicycle|cyclo/.test(a.type),c=a?a.v:0,h=Ut(c%7/9+c/40,0,1.2),l=a!=null&&a.sp.bike?85:(a==null?void 0:a.type)==="tram"?160:45;for(const f of this.osc)f.o.frequency.setTargetAtTime((l+h*l*1.7)*f.k,n,.06);this.ef.frequency.setTargetAtTime(260+h*900,n,.08),this.eg.gain.setTargetAtTime(o?a.type==="tram"?.02:.055+(e.y?.06:0):0,n,.1);let u=0;for(const f of r.agents){const d=Math.hypot(f.x-i.x,f.z-i.z);d<40&&(u+=(1-d/40)*(.3+f.v*.1))}if(this.amb.gain.setTargetAtTime(Ut(.03+u*.012,0,.2),n,.4),(this.next-=t)<0){this.next=1.5+Math.random()*6;const f=r.agents[Math.floor(Math.random()*r.agents.length)];f&&this.honk(f,.22,f.sp.bike?1.25:1)}}env(t,e,n,i){const r=this.c.currentTime;t.gain.setValueAtTime(1e-4,r),t.gain.linearRampToValueAtTime(e,r+n),t.gain.exponentialRampToValueAtTime(1e-4,r+n+i)}tone(t,e,n,i,r,a=1){if(!this.c)return;const o=this.c.createGain(),c=this.c.currentTime;o.connect(this.out),this.env(o,n,i,r);for(const h of t){const l=this.c.createOscillator();l.type=e,l.frequency.setValueAtTime(h,c),a!==1&&l.frequency.exponentialRampToValueAtTime(h*a,c+r),l.connect(o),l.start(c),l.stop(c+i+r+.05)}}burst(t,e,n,i="lowpass"){if(!this.c)return;const r=this.c.currentTime,a=this.c.createBufferSource(),o=this.c.createBiquadFilter(),c=this.c.createGain();a.buffer=this.noise,o.type=i,o.frequency.value=n,a.connect(o).connect(c).connect(this.out),this.env(c,t,.005,e),a.start(r,Math.random()*2,e+.1)}honk(t,e,n=1){const i=this.game.player,r=Math.hypot(t.x-i.x,t.z-i.z),a=e*Ut(1-r/85,0,1)**1.5;a>.01&&this.tone([415*n,520*n],"triangle",a*.5,.02,.22+Math.random()*.15)}trainHorn(t){this.tone([277,330,415],"sawtooth",t*.12,.12,1.7)}thud(t){!this.c||this.c.currentTime-this.last<.07||(this.last=this.c.currentTime,this.burst(t*.9,.16,320),this.tone([110],"sine",t*.5,.004,.14,.45))}whoosh(){this.burst(.12,.14,1400,"bandpass")}step(t){this.burst(.09*t,.06,700)}door(){this.burst(.25,.09,500)}coin(){this.tone([880,1320],"sine",.12,.01,.25)}find(){this.tone([523,659,784],"triangle",.14,.02,.7)}}const Yg=""+new URL("banhbao-GcOOFV6X.mp3",import.meta.url).href,jg=""+new URL("biet-Dh-AH8or.mp3",import.meta.url).href,Kg=""+new URL("bocphet-LtpXPd8N.mp3",import.meta.url).href,$g=""+new URL("cammom-Bo_ZsYIO.mp3",import.meta.url).href,Jg=""+new URL("can-nQF0UUu_.mp3",import.meta.url).href,Zg=""+new URL("chay-BQUojGWL.mp3",import.meta.url).href,Qg=""+new URL("chui-CILTeafV.mp3",import.meta.url).href,t1=""+new URL("coi-_EYeRjDO.mp3",import.meta.url).href,e1=""+new URL("cut-DxXj2tah.mp3",import.meta.url).href,n1=""+new URL("dam-DxnEuNQa.mp3",import.meta.url).href,i1=""+new URL("gi-Buw-bXZF.mp3",import.meta.url).href,s1=""+new URL("gidien-B_Ynj9Aj.mp3",import.meta.url).href,r1=""+new URL("goi-oMLhzDum.mp3",import.meta.url).href,a1=""+new URL("kimcuong-D7P9zpDU.mp3",import.meta.url).href,o1=""+new URL("loa-uJpWLCoj.mp3",import.meta.url).href,c1=""+new URL("ngu-DaOzNlg0.mp3",import.meta.url).href,h1=""+new URL("oi-CGwFVMK5.mp3",import.meta.url).href,l1=""+new URL("rap-DtbmoRo1.mp3",import.meta.url).href,f1=""+new URL("thoat-_Oxk66Re.mp3",import.meta.url).href,u1=""+new URL("thua-DR1josO1.mp3",import.meta.url).href,d1=""+new URL("troioi-BSNZh2VB.mp3",import.meta.url).href,p1=""+new URL("trumchao-DmDdsS94.mp3",import.meta.url).href,m1=""+new URL("trumdoa-CMo404VT.mp3",import.meta.url).href,g1=""+new URL("trumga-CQJwvp23.mp3",import.meta.url).href,x1=""+new URL("votay-SkUBLwzz.mp3",import.meta.url).href,_1=""+new URL("xoso-LmyW3ZB3.mp3",import.meta.url).href,v1=""+new URL("yeu-DJrPUabW.mp3",import.meta.url).href,M1=Object.assign({"./assets/meme/banhbao.mp3":Yg,"./assets/meme/biet.mp3":jg,"./assets/meme/bocphet.mp3":Kg,"./assets/meme/cammom.mp3":$g,"./assets/meme/can.mp3":Jg,"./assets/meme/chay.mp3":Zg,"./assets/meme/chui.mp3":Qg,"./assets/meme/coi.mp3":t1,"./assets/meme/cut.mp3":e1,"./assets/meme/dam.mp3":n1,"./assets/meme/gi.mp3":i1,"./assets/meme/gidien.mp3":s1,"./assets/meme/goi.mp3":r1,"./assets/meme/kimcuong.mp3":a1,"./assets/meme/loa.mp3":o1,"./assets/meme/ngu.mp3":c1,"./assets/meme/oi.mp3":h1,"./assets/meme/rap.mp3":l1,"./assets/meme/thoat.mp3":f1,"./assets/meme/thua.mp3":u1,"./assets/meme/troioi.mp3":d1,"./assets/meme/trumchao.mp3":p1,"./assets/meme/trumdoa.mp3":m1,"./assets/meme/trumga.mp3":g1,"./assets/meme/votay.mp3":x1,"./assets/meme/xoso.mp3":_1,"./assets/meme/yeu.mp3":v1}),jc={banhbao:14,yeu:90,cut:90,xoso:0,loa:60,rap:90,cammom:30,coi:45,biet:45,chui:60,thua:40,can:90,trumdoa:20,trumchao:60,trumga:5,kimcuong:40,oi:7,gi:15,goi:30,ngu:20,troioi:35,chay:30,gidien:75,thoat:30,bocphet:60,votay:8,dam:0},Kc=new Set(["oi","gi","goi","ngu","troioi","chay"]),qe=Math.random;class y1{constructor(t){this.game=t,this.on=localStorage.getItem("hanoi36_meme")!=="0",this.buf=new Map,this.cur=null,this.cur2=null,this.until={},this.t=0,this.actors=new Map,this.props=null,this.nextYeu=40,this.nextCut=75,this.talks=new WeakMap,this.horns=[],this.follow=0;const e=document.getElementById("mmeme");if(e){const n=()=>e.textContent=`Âm thanh meme: ${this.on?"bật":"tắt"}`;e.addEventListener("click",()=>{this.on=!this.on,localStorage.setItem("hanoi36_meme",this.on?"1":"0"),this.on||(this.stop(),this.stop("cur2")),n()}),n()}}load(t){return this.buf.has(t)||this.buf.set(t,fetch(M1[`./assets/meme/${t}.mp3`]).then(e=>e.ok?e.arrayBuffer():Promise.reject(new Error(e.status))).then(e=>this.game.sound.c.decodeAudioData(e)).then(e=>this.level(e)).catch(e=>(console.warn("Không tải được",t,e),null))),this.buf.get(t)}level(t){const e=t.getChannelData(0),n=Math.floor(t.sampleRate/50),i=[];let r=.001;for(let f=0;f<e.length;f+=n){let d=0,x=0;for(let g=f;g<f+n&&g<e.length;g++)d+=e[g]*e[g],x++,r=Math.max(r,Math.abs(e[g]));i.push(Math.sqrt(d/x))}const a=Math.max(...i),o=i.map((f,d)=>f>a*.05?d:-1).filter(f=>f>=0),c=i.filter(f=>f>a*.2),h=Math.sqrt(c.reduce((f,d)=>f+d*d,0)/(c.length||1)),l=Math.max(0,(o[0]-1)*.02),u=Math.min(t.duration,(o[o.length-1]+4)*.02);return{b:t,from:l,dur:u-l,gain:Math.min(.17/(h||.17),1.2/r)}}play(t,e,{force:n=!1,range:i=34}={}){const r=this.game.sound,a=r.c,o=this.game.player;if(!this.on||!a||!this.game.playing||(this.until[t]||0)>this.t||this[Kc.has(t)?"cur2":"cur"]&&!n||Math.hypot(e.x-o.x,e.z-o.z)>i)return!1;const c=Kc.has(t)?"cur2":"cur";this.stop(c);const h=this[c]={name:t,o:e,range:i,slot:c,end:!1};this.until[t]=this.t+jc[t];for(const l of r.voice.on.filter(u=>u.o===e))r.voice.stop(l);return this.load(t).then(l=>{if(!h.end){if(!l)return this.done(h);h.src=a.createBufferSource(),h.src.buffer=l.b,h.base=l.gain,h.pan=a.createStereoPanner(),h.gain=a.createGain(),h.src.connect(h.pan).connect(h.gain).connect(r.out),this.place(h,0),h.src.onended=()=>{h.natural=!h.end,this.done(h)},h.src.start(a.currentTime,l.from,l.dur)}}),!0}place(t,e=.05){const{player:n,camera:i,sound:r}=this.game,a=r.c.currentTime,o=t.o.x-n.x,c=t.o.z-n.z,h=Math.hypot(o,c),l=i.yaw,u=(f,d)=>e?f.setTargetAtTime(d,a,e):f.setValueAtTime(d,a);u(t.gain.gain,t.base*1.5*Ut(1-(h-4)/t.range,0,1)**1.6),u(t.pan.pan,Ut((o*Math.cos(l)-c*Math.sin(l))/Math.max(h,4)*.75,-1,1))}done(t){var e;t.end=!0,this[t.slot]===t&&(this[t.slot]=null),(e=t.after)==null||e.call(t)}stop(t="cur"){var n,i;const e=this[t];if(e){this[t]=null,e.end=!0;try{(n=e.src)==null||n.stop()}catch{}(i=e.after)==null||i.call(e)}}sfx(t,e,n=1){var u;const i=this.game.sound,r=i.c,a=this.game.player,o=Math.hypot(e.x-a.x,e.z-a.z);if(!this.on||!r||o>40||(this.until[t]||0)>this.t)return!1;this.until[t]=this.t+jc[t];const c=(u=this.ready)==null?void 0:u[t];if(!c)return this.load(t).then(f=>(this.ready||(this.ready={}))[t]=f),!1;const h=r.createBufferSource(),l=r.createGain();return h.buffer=c.b,l.gain.value=c.gain*n*1.4*Ut(1-(o-4)/36,0,1),h.connect(l).connect(i.out),h.start(r.currentTime,c.from,c.dur),this.sfxLog=t,!0}intercept(t,e){var r,a,o,c,h;if(((r=this.cur)==null?void 0:r.o)===t||((a=this.cur2)==null?void 0:a.o)===t)return!0;if(!this.on)return!1;const n=[].concat(e)[0];if(t.boss)return!0;if(n==="talk"&&!t.role){const l=(this.talks.get(t)||0)+1;return this.talks.set(t,l),l>=3&&this.play("cammom",t)}const i=!((o=t.hu)!=null&&o.west);if(t.isVeh&&(n==="bump"||n==="crash")&&qe()<.5&&this.play("ngu",t)||(n==="ouch"||n==="run")&&i&&qe()<.35&&this.play("oi",t)||n==="bump"&&((c=t.hu)!=null&&c.female)&&i&&qe()<.5&&this.play("gi",t))return!0;if(n==="eject"&&t.hu&&!t.hu.female&&qe()<.6&&this.play("thoat",t))return t.tough=!0,t.state="fight",t.t=9,t.cd=1,!0;if(n==="bump"&&i&&!((h=t.hu)!=null&&h.female)&&qe()<.2)return this.play("chui",t);if(n==="angry"&&qe()<.6){const l=this.nearest(t.x,t.z,11,u=>u!==t&&!u.role&&!u.hu.female&&!u.hu.west);l&&(l.state="idle",l.t=12,l.idle=1,l.h=Math.atan2(-(t.x-l.x),-(t.z-l.z)),this.play("can",l))}return!1}horn(){const t=this.game.player;if(this.horns=this.horns.filter(e=>this.t-e<4),this.horns.push(this.t),this.horns.length>=2){const e=this.nearest(t.x,t.z,10);e&&this.play("coi",e)}}crash(){const t=this.game.player,e=this.nearest(t.x,t.z,18,n=>!n.role);e&&this.play("biet",e)}fought(t){t.beaten=!0;const e=this.nearest(t.x,t.z,12,n=>n!==t&&!n.role&&!n.hu.west&&n.state!=="flee"&&n.state!=="fight")||this.nearest(t.x,t.z,12,n=>n!==t&&!n.role);e&&this.play("goi",e)}runaway(t,e){const n=this.nearest(t,e,18,i=>!i.role&&i.hu.female&&!i.hu.west)||this.nearest(t,e,18,i=>!i.role);if(n&&this.play("chay",n))for(const i of this.game.life.walkers)!i.role&&Math.hypot(i.x-t,i.z-e)<12&&i.scare(t,e,4)}lost(t){var e;t.boss||this.play("thua",t,{force:((e=this.cur)==null?void 0:e.name)==="can"})}nearest(t,e,n,i){let r=null,a=n;for(const o of this.game.life.walkers){const c=Math.hypot(o.x-t,o.z-e);c<a&&o.state!=="down"&&(!i||i(o))&&(a=c,r=o)}return r}target(t,e){var a,o;const n=this.actors.get("banhbao");if(n&&Math.hypot(n.x-t,n.z-e)<3)return{kind:"food",o:{x:n.x,z:n.z,name:"Bánh bao",price:15e3,seller:!0,id:-20,bao:n}};const i=(a=this.spot)==null?void 0:a.kimcuong;if(i&&Math.hypot(i.x-t,i.z-e)<2.8)return{kind:"gem",o:i};const r=(o=this.spot)==null?void 0:o.veso;return r&&Math.hypot(r.x-t,r.z-e)<2.8?{kind:"lotto",o:r}:null}gems(){const t=this.actors.get("kimcuong");t&&(this.until.kimcuong=0,this.play("kimcuong",t,{force:!0}))}lotto(){var r;const t=this.game,e=t.player,n=this.spot.veso;if(((r=this.cur)==null?void 0:r.name)==="xoso")return;if(e.money<1e4)return t.ui.toast("Không đủ tiền mua vé số!");e.money-=1e4,t.sound.coin();const i=()=>{const a=qe(),o=a<.01?2e6:a<.08?2e5:a<.3?2e4:0;e.money+=o,o&&this.sfx("votay",n),t.ui.toast(o?`Trúng số! +${o.toLocaleString("vi-VN")}đ`:"Trượt rồi, mai mua tiếp nhé!"),o&&t.sound.find()};this.until.xoso=0,this.play("xoso",n,{force:!0})?(this.cur.after=i,t.ui.toast("Vé số: −10.000đ. Đang quay số…")):i()}sidewalk(t,e){const n=this.game.city,i=n.nearestRoad(t,e,60);if(!i)return null;const r={};let a=0,o=1e9;for(let c=0;c<=i.len;c+=2){n.along(i,c,r);const h=Math.hypot(r.x-t,r.z-e);h<o&&(o=h,a=c)}n.along(i,a,r);for(const c of[1.4,.8,.2,-.6])for(const h of[1,-1]){const l=h*(i.w/2+c),u=r.x-r.dz*l,f=r.z+r.dx*l;if(!(n.bit(u,f)&4)&&!n.isWater(u,f))return{x:u,z:f,y:n.groundY(u,f,1)??.15,h:Math.atan2(u-r.x,f-r.z),tx:r.dx,tz:r.dz}}return null}street(t){const e=this.game.city.edges.filter(i=>i.name===t&&!i.h).sort((i,r)=>r.len-i.len)[0];if(!e)return null;const n=this.game.city.along(e,e.len/2,{});return this.sidewalk(n.x,n.z)}build(){const t=this.game.player,e=(c,h)=>this.sidewalk(t.x+c,t.z+h);this.spot={tra:e(24,18),kimcuong:e(-12,-30),veso:e(14,-12),loa:this.street("Phố Tạ Hiện")||e(-40,-30),loa2:e(-34,26),trum:e(40,-55)||this.street("Phố Hàng Buồm")};for(const c of Object.values(this.spot))if(c)for(const h of this.game.city.tiles.values())h.parked=h.parked.filter(l=>Math.hypot(l.x-c.x,l.z-c.z)>3.6);this.props=new Jn,this.game.scene.add(this.props);const n=c=>new Zn({color:c}),i=(c,h,l,u,f,d,x,g)=>{const m=new ve(new Fn(h,l,u),n(f));return m.position.set(d,x,g),m.castShadow=!0,c.add(m),m},r=(c,h,l,u,f,d)=>{const x=document.createElement("canvas");x.width=256,x.height=64;const g=x.getContext("2d");g.fillStyle=d,g.fillRect(0,0,256,64),g.fillStyle="#fff6d8",g.font='700 40px "Barlow Condensed",Arial',g.textAlign="center",g.textBaseline="middle",g.fillText(h,128,34);const m=new za(x);m.colorSpace=me;const p=new ms(l,l/4),v=new ki({map:m});for(const[_,M]of[[0,.004],[Math.PI,-.004]]){const b=new ve(p,v);b.position.set(0,u,f+M),b.rotation.y=_,c.add(b)}},a=c=>{const h=new Jn;return h.position.set(c.x,c.y,c.z),h.rotation.y=c.h,this.props.add(h),h};if(this.spot.veso){const c=a(this.spot.veso);i(c,1.1,.75,.55,12727340,0,.375,0),i(c,.9,.05,.4,16052714,0,.78,0),r(c,"VÉ SỐ KIẾN THIẾT",1.3,1.95,0,"#c2342c");for(const h of[-.6,.6])i(c,.05,2.1,.05,9079434,h,1.05,0);this.game.city.addCircle(this.spot.veso.x,this.spot.veso.z,.5,1)}if(this.spot.kimcuong){const c=a(this.spot.kimcuong),h=new Ga(.055),l=new Hm({color:14677759,emissive:7325951,emissiveIntensity:.55,metalness:.2,roughness:.1,flatShading:!0});i(c,1.3,.5,.55,2825021,0,.25,0),i(c,1.2,.03,.48,8003402,0,.52,0);for(let f=0;f<12;f++){const d=new ve(h,l);d.position.set(-.45+f%6*.18,.6,f<6?-.12:.1),d.rotation.y=f,c.add(d)}const u=new ve(new Fn(1.22,.2,.5),new ki({color:12577023,transparent:!0,opacity:.18,depthWrite:!1}));u.position.set(0,.63,0),c.add(u),r(c,"KIM CƯƠNG",1.3,1.85,0,"#2b1b3d");for(const f of[-.7,.7])i(c,.05,2,.05,14200906,f,1,0);this.game.city.addCircle(this.spot.kimcuong.x,this.spot.kimcuong.z,.55,1)}if(this.spot.tra){const c=a(this.spot.tra);i(c,.5,.05,.5,2977712,0,.4,0),i(c,.08,.4,.08,2977712,0,.2,0);for(const h of[-.75,.75])i(c,.3,.27,.3,12727340,h,.135,0);for(const[h,l]of[[-.12,.05],[.12,-.06]])i(c,.07,.11,.07,13214812,h,.48,l);r(c,"TRÀ ĐÁ",.9,1.7,.5,"#2f8a57"),i(c,.04,1.6,.04,9079434,0,.8,.5)}for(const c of["dam","votay"])this.load(c).then(h=>(this.ready||(this.ready={}))[c]=h);for(const c of["loa","loa2"])if(this.spot[c]){const h=this.spot[c],l=a(h);i(l,.6,1.05,.45,1842720,0,.6,0);for(const u of[.45,.85])i(l,.4,.3,.03,5593952,0,u,-.23);r(l,"LOA KÉO",.6,1.28,-.23,"#2d6fb0")}const o=new Jn;i(o,.72,.7,.66,16052714,0,0,0),i(o,.76,.07,.7,12727340,0,.38,0),r(o,"BÁNH BAO",.72,.08,.335,"#c2342c"),r(o,"BÁNH BAO",.72,.08,-.335,"#c2342c"),o.visible=!1,this.props.add(o),this.baoBox=o}actor(t,e,n,i){const r=this.game.life;let a=this.actors.get(t);if(a&&r.walkers.includes(a))return a;const o=r.paths[0];return a=new Wa(r,o,1,0,1),a.hu=new ai(Math.floor(qe()*1e6),{tourist:!1,flags:0,...n}),a.x=e.x,a.z=e.z,a.y=e.y??this.game.city.groundY(e.x,e.z,1)??.15,a.h=e.h||0,a.role=t,a.tough=!1,a.pause=1e9,i==null||i(a),r.walkers.push(a),this.actors.set(t,a),a}stay(t,e=t.h,n){return i=>{const r=t.x-i.x,a=t.z-i.z,o=Math.hypot(r,a);return o>.35?(i.h=Math.atan2(-r,-a),[r/o,a/o,Math.min(1.4,o*2)]):(i.h=e,i.pose=n,[0,0,0])}}go(t,e,n,i){return r=>{const a=t(),o=a.x-r.x,c=a.z-r.z,h=Math.hypot(o,c)||1;return r.h=Math.atan2(-o,-c),h>e?[o/h,c/h,n]:(i==null||i(r),[0,0,0])}}ahead(t,e=0){const n=this.game.player,i=this.game.camera.yaw+e;for(let r=t;r>2;r-=1){const a=n.x-Math.sin(i)*r,o=n.z-Math.cos(i)*r;if(!(this.game.city.bit(a,o)&4)&&!this.game.city.isWater(a,o))return{x:a,z:o}}return null}leave(t){t.script=t.pose=null,t.role=null,t.state="walk",t.pause=30,t.reattach(),this.actors.forEach((e,n)=>e===t&&this.actors.delete(n))}confess(){const t=this.game.player,e=this.ahead(9,(qe()-.5)*1.2);if(!e)return!1;const n=this.actor("yeu",e,{female:!0,flags:ie.LONGHAIR|ie.DRESS});let i=!1,r=0,a=0;n.script=this.go(()=>t,1.5,2.6,c=>{var h;i?r+=this.dt:i=this.play("yeu",c,{force:((h=this.cur)==null?void 0:h.name)==="loa"}),r>4&&this.leave(c)});const o=n.script;return n.script=c=>(a+=this.dt)>18||t.vehicle?(this.leave(c),[0,0,0]):o(c),!0}quarrel(){const t=this.ahead(8,(qe()<.5?-1:1)*.5);if(!t)return!1;const e={x:t.x+1.2,z:t.z},n=this.actor("cut_nu",t,{female:!0,flags:ie.LONGHAIR}),i=this.actor("cut_nam",e,{female:!1});let r=0,a=!1;i.script=this.stay({...e},Math.atan2(1.2,0),c=>{c.D[0]=Math.sin(ue.time.value*2)*.5});const o=this.stay({...t},Math.atan2(-1.2,0),c=>{c.A[0]=c.A[1]=.9+Math.sin(ue.time.value*9)*.3,c.A[2]=c.A[3]=1.5});return n.script=c=>(r+=this.dt,!a&&r>.5&&(a=this.play("cut",c)),r>14&&(this.leave(n),this.actors.get("cut_nam")===i&&this.leave(i)),o(c)),!0}update(t){var f,d;const e=this.game,n=e.player;if(e.life,!e.playing)return;this.t+=t,this.dt=t,this.props||this.build(),(f=this.cur)!=null&&f.src&&this.place(this.cur),this.props.visible=!0;const i=(x,g)=>x&&Math.hypot(x.x-n.x,x.z-n.z)<g,r=!n.vehicle&&n.state==="free",a=this.spot;if(i(a.veso,90)){const x={x:a.veso.x+Math.sin(a.veso.h)*.75,z:a.veso.z+Math.cos(a.veso.h)*.75},g=this.actor("veso",x,{female:!0,flags:ie.NONLA});g.script||(g.script=this.stay(x,a.veso.h))}if(i(a.kimcuong,90)){const x=a.kimcuong,g={x:x.x+Math.sin(x.h)*.8,z:x.z+Math.cos(x.h)*.8},m=this.actor("kimcuong",g,{female:!1,flags:ie.CAP,shirt:16052716,pants:2106410});m.script||(m.script=this.stay(g,x.h,p=>{const v=ue.time.value;p.y=m.y+.27,p.sitStool(),p.A[1]=2.35,p.A[3]=.85+Math.sin(v*8)*.55,p.D[0]=Math.sin(v*1.3)*.25})),i(x,14)&&this.play("kimcuong",m,{range:26})}for(const x of["loa","loa2"])if(i(a[x],80)){const g=a[x],m=p=>v=>{const _=ue.time.value*6+p*2;v.A[0]=.9+Math.sin(_)*.7,v.A[1]=.9-Math.sin(_)*.7,v.A[2]=v.A[3]=1.4,v.C[1]=Math.sin(_/2)*.25,v.C[0]=Math.abs(Math.sin(_))*.08};if([0,1,2].forEach(p=>{const v=(p-1)*1.1,_={x:g.x+g.tx*v+g.tx*.2,z:g.z+g.tz*v+g.tz*.2},M=this.actor(`${x}_${p}`,_,{female:p===1});M.script||(M.script=this.stay(_,g.h,m(p)))}),i(g,26)&&this.play("loa",g,{range:30})){this.rapAt=this.t+8;const p=this.cur;p.after=()=>p.natural&&this.sfx("votay",g)}}if(this.rapAt&&this.t>this.rapAt){if(((d=this.cur)==null?void 0:d.name)==="loa"){const x=this.nearest(this.cur.o.x,this.cur.o.z,9,g=>!g.role&&!g.hu.west);x&&(this.until.rap||0)<this.t&&(this.pendingRap=x)}this.rapAt=0}if(this.pendingRap&&!this.cur&&(this.play("rap",this.pendingRap),this.pendingRap=null),i(a.trum,90)&&this.boss(a.trum),this.vendor(t),r&&!this.cur){this.t>this.nextYeu?this.nextYeu=this.t+(this.confess()?120+qe()*90:5):this.t>this.nextCut&&(this.nextCut=this.t+(this.quarrel()?110+qe()*90:5));const x=this.nearest(n.x,n.z,2.6,g=>!g.role&&g.hu.female&&g.state==="walk");this.follow=x&&n.v>.6?this.follow+t:Math.max(0,this.follow-t),this.follow>4.5&&this.play("cut",x)&&(this.follow=0,x.state="talk",x.t=3.5,x.h=Math.atan2(-(n.x-x.x),-(n.z-x.z)))}const o=e.city,c=n.vehicle;c&&Math.abs(c.v)>6&&n.y<1&&!o.onRoad(n.x,n.z)&&this.runaway(n.x,n.z);const h=this.nearest(n.x,n.z,20,x=>x.beaten&&x.state==="flee");h&&this.play("troioi",h);const l=e.life.walkers.filter(x=>!x.role&&(x.state==="fight"||x.state==="down"&&x.beaten)&&Math.hypot(x.x-n.x,x.z-n.z)<16);if(l.length>=2&&!this.cur&&(this.until.gidien||0)<this.t){const x=l[0],g=this.nearest(x.x,x.z,18,m=>!m.role&&!l.includes(m)&&!m.hu.west&&!m.hu.female&&m.state!=="flee");if(g&&this.play("gidien",g)){let m=0;g.role="xem",g.state="walk",g.script=this.go(()=>x,2.2,2.4,v=>{v.pose=_=>{_.A[0]=_.A[1]=1.3,_.A[2]=_.A[3]=.5}});const p=g.script;g.script=v=>(m+=this.dt)>9?(this.leave(v),[0,0,0]):p(v)}}this.tea(a);const u=n.state==="down";u&&!this.wasDown&&this.crash(),this.wasDown=u}boss(t){const e=this.game.player,n=this.stay(t,t.h),i=this.actor("trum",t,{female:!1,flags:ie.CAP,shirt:1315860,pants:3812124},a=>{a.boss=!0,a.tough=!0,a.hp=220,a.speed=1.2,a.mad=!1});if(i.hu.D[3]=1.14,i.script||(i.script=n),i.state==="down")return;const r=Math.hypot(e.x-i.x,e.z-i.z);(i.state==="walk"||i.state==="idle")&&(i.mad=!1,r<7&&!e.vehicle?(i.script=this.stay(t,Math.atan2(-(e.x-i.x),-(e.z-i.z))),this.play("trumchao",i)):i.script=n,(r<1.1||e.vehicle&&r<2.6)&&this.anger(i))}anger(t){t.mad||(t.mad=!0,this.play("trumdoa",t,{force:!0})),t.state="fight",t.t=6,t.cd=.8}bossHit(t){if(t.hp<=0){this.play("trumga",t,{force:!0}),this.sfx("votay",t,.8),t.hp=220,t.mad=!1;return}t.after="fight",t.mad||(t.mad=!0,this.play("trumdoa",t,{force:!0}))}tea(t){const e=this.game.player,n=t.tra;if(!n||Math.hypot(n.x-e.x,n.z-e.z)>90)return;const i=[-1,1].map(r=>{const a={x:n.x+n.tx*.75*r,z:n.z+n.tz*.75*r},o=Math.atan2(n.tx*r,n.tz*r),c=this.actor(`tra${r}`,a,{female:!1,flags:r<0?ie.CAP:0});return c.script||(c.script=this.stay(a,o,h=>{var f;const l=ue.time.value*5+(r<0?0:3),u=((f=this.cur)==null?void 0:f.name)==="bocphet";h.y=c.y+.27,h.sitStool(),u&&(h.A[0]=1.1+Math.sin(l)*.6,h.A[2]=1.2+Math.sin(l*1.3)*.5,h.D[0]=Math.sin(l*.6)*.3)})),c});Math.hypot(n.x-e.x,n.z-e.z)<13&&this.play("bocphet",i[0])}vendor(t){const e=this.game.life,n=this.game.player;let i=this.actors.get("banhbao");if(i&&!e.agents.includes(i)&&(this.actors.delete("banhbao"),i=null),!i&&this.t>(this.nextBao||3)&&(this.nextBao=this.t+6,i=e.vendorBike(),i&&this.actors.set("banhbao",i)),this.baoBox.visible=!!i,!i)return;const r=Math.hypot(i.x-n.x,i.z-n.z);i.halt=!n.vehicle&&r<3.2;const a=Math.sin(i.h),o=Math.cos(i.h);this.baoBox.position.set(i.x+a*.72,i.y+1.05,i.z+o*.72),this.baoBox.rotation.y=i.h,r<30&&this.play("banhbao",i,{range:30})}}const Ct=s=>document.getElementById(s),ra=["Bấm M để mở bản đồ, rồi chọn một điểm hồng để đến thẳng danh thắng đó.","Hết máu nhanh thì ghé quán vỉa hè: một bát phở hồi 35 máu.","Đấm liên tiếp ba lần để tung cú móc hạ gục.","Xe máy đỗ vỉa hè lên được ngay. Xe đang chạy chậm thì phải cướp.","Nghe còi tàu ở phố Phùng Hưng thì tránh khỏi đường ray.","Bấm T để đổi buổi: phố lên đèn lồng đẹp nhất vào buổi tối.","Không phải ai cũng bỏ chạy khi bị đánh. Có người đánh trả."],b1=1e4,$c=[["mkeys","keys"],["mabout","about"]];class S1{constructor(t){this.game=t,this.found=new Set;try{for(const n of JSON.parse(localStorage.getItem("hanoi36")||"[]"))this.found.add(n)}catch{}this.mm=Ct("minimap").getContext("2d"),this.bm=Ct("bigmap"),this.big={x:60,z:100,s:.7},this.mapOpen=!1,this.toastT=this.cardT=0,this.slow=0,Ct("start").addEventListener("click",()=>t.play()),this.nav(t);const e={on:!1};this.bm.addEventListener("pointerdown",n=>{e.on=!0,e.x=n.clientX,e.y=n.clientY,e.moved=0,this.bm.setPointerCapture(n.pointerId)}),this.bm.addEventListener("pointermove",n=>{if(!e.on)return;const i=n.clientX-e.x,r=n.clientY-e.y;e.x=n.clientX,e.y=n.clientY,e.moved+=Math.abs(i)+Math.abs(r),this.big.x-=i/this.big.s,this.big.z-=r/this.big.s,this.drawBig()}),this.bm.addEventListener("pointerup",n=>{if(e.on=!1,e.moved<6){const i=this.bm.getBoundingClientRect(),r=(n.clientX-i.left-i.width/2)/this.big.s+this.big.x,a=(n.clientY-i.top-i.height/2)/this.big.s+this.big.z;let o=null,c=18/this.big.s;for(const h of t.landmarks){const l=Math.hypot(h.x-r,h.z-a);l<c&&(c=l,o=h)}o&&t.travel(o)}}),this.bm.addEventListener("wheel",n=>{n.preventDefault(),this.big.s=Ut(this.big.s*Math.exp(-n.deltaY*.0012),.3,5),this.drawBig()},{passive:!1}),Ct("mapclose").addEventListener("click",()=>t.toggleMap()),addEventListener("resize",()=>this.mapOpen&&this.drawBig())}shut(){for(const[t,e]of $c)Ct(e).hidden=!0,Ct(t).setAttribute("aria-expanded",!1)}nav(t){const e=[...Ct("nav").children],n=r=>{for(const a of e)a.classList.toggle("sel",a===r)};for(const r of e)r.addEventListener("focus",()=>n(r)),r.addEventListener("mouseenter",()=>{r.disabled||r.focus({preventScroll:!0})});addEventListener("keydown",r=>{if(Ct("menu").hidden||Ct("load")||!/^(Arrow(Up|Down)|Key[WS])$/.test(r.code))return;r.preventDefault();const a=e.filter(h=>!h.hidden&&!h.disabled),o=a.findIndex(h=>h.classList.contains("sel")),c=/Up|KeyW/.test(r.code)?-1:1;a[(o+c+a.length)%a.length].focus()}),Ct("mmap").addEventListener("click",()=>t.mapFromMenu());for(const[r,a]of $c)Ct(r).addEventListener("click",()=>{const o=Ct(a).hidden;this.shut(),Ct(a).hidden=!o,Ct(r).setAttribute("aria-expanded",o)});const i=Ct("mfull");i.hidden=!document.fullscreenEnabled,i.addEventListener("click",()=>(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{})),document.addEventListener("fullscreenchange",()=>i.textContent=document.fullscreenElement?"Thoát toàn màn hình":"Toàn màn hình")}async ready(){this.steps.push([1,""]),await new Promise(i=>this.full=i);const t=Ct("start"),e=Ct("load");t.disabled=!1,t.textContent="Vào phố",Ct("bar").style.transform="scaleX(1)",e.classList.add("done"),Ct("lstate").textContent=document.documentElement.classList.contains("touch")?"Chạm để tiếp tục":"Nhấn phím bất kỳ để tiếp tục";const n=i=>{i.type==="keydown"&&(i.repeat||/^(Control|Shift|Alt|Meta|F\d+)/.test(i.key))||(i.preventDefault(),removeEventListener("keydown",n),e.removeEventListener("click",n),e.classList.add("out"),clearInterval(this.tipT),setTimeout(()=>{e.remove(),t.focus()},700))};addEventListener("keydown",n),e.addEventListener("click",n)}progress(t,e){if(!this.steps){this.steps=[];const n=performance.now();this.barT=setInterval(()=>{const i=this.steps[this.steps.length-1][0],r=Math.min(i,(performance.now()-n)/b1);Ct("bar").style.transform=`scaleX(${r})`;let a=this.steps[0];for(const o of this.steps)o[0]<=r&&o[1]&&(a=o);Ct("lstate").textContent=a[1],r>=1&&this.full&&(clearInterval(this.barT),this.full())},100)}if(this.steps.push([t,e]),!this.tipT){let n=Math.floor(Math.random()*ra.length);const i=()=>{Ct("tip").textContent=ra[n++%ra.length]};i(),this.tipT=setInterval(i,3300)}}fail(t){clearInterval(this.tipT),clearInterval(this.barT),Ct("tip").textContent="Không vào được game. Hãy tải lại trang.",Ct("lstate").textContent=t}menu(t,e){Ct("menu").hidden=!t,Ct("hud").hidden=t,e&&(Ct("menu").classList.replace("main","paused"),Ct("title").textContent="Tạm dừng",Ct("start").textContent="Chơi tiếp",Ct("mmap").hidden=!1,this.shut(),Ct("start").focus())}toast(t){Ct("toast").textContent=t,Ct("toast").classList.add("on"),this.toastT=2.6}flash(){const t=Ct("hurt");t.style.opacity=.55,clearTimeout(this._f),this._f=setTimeout(()=>t.style.opacity=0,130)}discover(t){this.found.add(t.id);try{localStorage.setItem("hanoi36",JSON.stringify([...this.found]))}catch{}Ct("cname").textContent=t.name,Ct("cdesc").textContent=t.desc,Ct("ccount").textContent=`Đã ghé ${this.found.size}/${this.game.landmarks.length} danh thắng`,Ct("card").classList.add("on"),this.cardT=9,this.game.sound.find()}update(t){const e=this.game,n=e.player;(this.toastT-=t)<0&&Ct("toast").classList.remove("on"),(this.cardT-=t)<0&&Ct("card").classList.remove("on"),Ct("hp").style.width=n.hp+"%",Ct("st").style.width=n.stam+"%";const i=n.vehicle;if(Ct("speed").hidden=!i,i&&(Ct("kmh").textContent=Math.round(i.v*3.6)),this.drawMini(),(this.slow-=t)<0){this.slow=.2,Ct("money").textContent=n.money.toLocaleString("vi-VN")+"đ";const r=e.city.nearestRoad(n.x,n.z,22);r&&r.name&&!(n.y>3)&&(this.street=r.name),n.y>3&&e.city.decks.each(n.x,n.z,3,o=>{o.e.name&&(this.street=o.e.name)}),Ct("street").textContent=this.street||"Hà Nội",Ct("clock").textContent=e.clockText;let a="";if(n.state==="free")if(i)a=i.v<1?"<kbd>F</kbd> Xuống xe":"";else{const o=n.nearVehicle(),c=n.target(),h=[];if(o){const{SPEC:l}=e;h.push(`<kbd>F</kbd> ${o.kind==="traffic"?"Cướp":"Lên"} ${l[o.o.type||o.o.t].name.toLowerCase()}`)}c&&h.push(c.kind==="gem"?"<kbd>E</kbd> Xem kim cương":c.kind==="lotto"?"<kbd>E</kbd> Mua vé số (10.000đ)":c.kind==="food"?`<kbd>E</kbd> ${c.o.name} (${c.o.price.toLocaleString("vi-VN")}đ)`:"<kbd>E</kbd> Nói chuyện"),a=h.join(" &nbsp; ")}if(a!==this.pr&&(this.pr=a,Ct("prompt").innerHTML=a,Ct("prompt").hidden=!a),e.time>2){for(const o of e.landmarks)if(!this.found.has(o.id)&&Math.hypot(o.x-n.x,o.z-n.z)<o.r){this.discover(o);break}}}}mapTo(t,e,n,i,r,a,o){const{mapCanvas:c,mapScale:h,R:l}=this.game.city;t.setTransform(1,0,0,1,0,0),t.fillStyle="#d9d3c5",t.fillRect(0,0,a,o),t.translate(a/2,o/2),t.rotate(r),t.scale(i,i),t.translate(-e,-n);const u=Math.hypot(a,o)/2/i,f=Math.max(l.x0,e-u),d=Math.max(l.z0,n-u),x=Math.min(l.x1,e+u),g=Math.min(l.z1,n+u);x>f&&g>d&&t.drawImage(c,(f-l.x0)*h,(d-l.z0)*h,(x-f)*h,(g-d)*h,f,d,x-f,g-d)}drawMini(){const t=this.game,e=t.player,n=this.mm,i=1.9,r=t.camera.yaw;this.mapTo(n,e.x,e.z,i,r,400,400);for(const c of t.life.agents){n.fillStyle=c.sp.bike?"#5b6b7a":"#22384e";const h=c.sp.bike?1.1:2;n.fillRect(c.x-h,c.z-h,h*2,h*2)}const a=(c,h)=>{let l=c-e.x,u=h-e.z;const f=Math.hypot(l,u),d=92;return f>d&&(l*=d/f,u*=d/f),[e.x+l,e.z+u]};for(const c of t.life.train)c.visible&&(n.fillStyle="#b3261e",n.beginPath(),n.arc(c.position.x,c.position.z,4,0,7),n.fill());const o=t.landmarks.map(c=>[Math.hypot(c.x-e.x,c.z-e.z),c]).sort((c,h)=>c[0]-h[0]).slice(0,6);for(const[,c]of o){const[h,l]=a(c.x,c.z);n.fillStyle=this.found.has(c.id)?"#8d8d84":"#e0287d",n.strokeStyle="#fff",n.lineWidth=1.2,n.beginPath(),n.arc(h,l,4.2,0,7),n.fill(),n.stroke()}n.translate(e.x,e.z),n.rotate(-e.h),n.beginPath(),n.moveTo(0,-8),n.lineTo(5.5,6),n.lineTo(0,3),n.lineTo(-5.5,6),n.closePath(),n.fillStyle="#5b35d5",n.strokeStyle="#fff",n.lineWidth=1.8,n.stroke(),n.fill()}toggleMap(t){if(this.mapOpen=t,Ct("mapview").hidden=!t,t){const e=this.game.player;this.big.x=e.x,this.big.z=e.z,this.big.s=.9,Ct("mapcount").textContent=`Đã ghé ${this.found.size}/${this.game.landmarks.length} danh thắng. Bấm vào một điểm hồng để đến đó.`,this.drawBig()}}drawBig(){const t=this.game,e=Math.min(devicePixelRatio||1,2),n=this.bm.width=this.bm.clientWidth*e,i=this.bm.height=this.bm.clientHeight*e,r=this.bm.getContext("2d"),a=this.big,o=a.s*e;this.mapTo(r,a.x,a.z,o,0,n,i),r.textAlign="center",r.lineJoin="round";const c=new Map;if(a.s>.75){r.font=`600 ${14/a.s}px "Barlow Condensed","Segoe UI",Arial,sans-serif`,r.fillStyle="#3d4852",r.strokeStyle="rgba(255,255,255,.9)",r.lineWidth=3/a.s;const l={};for(const u of t.city.edges){if(!u.name||u.len<40/a.s+20)continue;t.city.along(u,u.len/2,l);const f=c.get(u.name);if(f&&f.some(g=>Math.hypot(g[0]-l.x,g[1]-l.z)<260/a.s))continue;(c.get(u.name)||c.set(u.name,[]).get(u.name)).push([l.x,l.z]);let d=Math.atan2(l.dz,l.dx);Math.abs(d)>Math.PI/2&&(d+=Math.PI),r.save(),r.translate(l.x,l.z),r.rotate(d);const x=u.name.replace(/^Phố /,"");r.strokeText(x,0,3.6/a.s),r.fillText(x,0,3.6/a.s),r.restore()}}r.font=`700 ${17/a.s}px "Barlow Condensed","Segoe UI",Arial,sans-serif`;for(const l of t.landmarks)r.beginPath(),r.arc(l.x,l.z,7/a.s,0,7),r.fillStyle=this.found.has(l.id)?"#5c7a5a":"#e0287d",r.strokeStyle="#fff",r.lineWidth=2/a.s,r.fill(),r.stroke(),r.lineWidth=3.5/a.s,r.strokeText(l.name,l.x,l.z-11/a.s),r.fillText(l.name,l.x,l.z-11/a.s);const h=t.player;r.translate(h.x,h.z),r.rotate(-h.h),r.scale(1/a.s,1/a.s),r.beginPath(),r.moveTo(0,-13),r.lineTo(9,10),r.lineTo(0,5),r.lineTo(-9,10),r.closePath(),r.fillStyle="#5b35d5",r.strokeStyle="#fff",r.lineWidth=3,r.stroke(),r.fill()}}const E1="./music/ha_noi_vo_tinh.mp3",T1=.55,Ks=20,aa=["pointerdown","click","keydown"];class w1{constructor(){const t=this.a=new Audio(E1);t.preload="auto",t.currentTime=Ks,t.addEventListener("loadedmetadata",()=>{!this.ended&&t.currentTime<Ks&&(t.currentTime=Ks)}),t.addEventListener("ended",()=>{this.ended||(t.currentTime=Ks,t.play().catch(()=>{}))}),t.volume=0,this.ended=!1,this.wake=()=>this.play();for(const e of aa)addEventListener(e,this.wake,!0);this.vis=()=>{document.hidden?t.pause():this.on&&t.play().catch(()=>{})},document.addEventListener("visibilitychange",this.vis),this.ready=new Promise(e=>this.go=e),t.addEventListener("error",this.go),this.play()}play(){this.ended||this.on||this.a.play().then(()=>{var t;if(this.ended)return this.a.pause();this.on=!0;for(const e of aa)removeEventListener(e,this.wake,!0);this.fade(T1,1200),(t=document.getElementById("load"))==null||t.classList.remove("gate"),this.go()}).catch(t=>{if(t.name!=="NotAllowedError")return this.go();const e=document.getElementById("load");!this.on&&e&&!e.classList.contains("gate")&&(e.classList.add("gate"),document.getElementById("lstate").textContent="Nhấn phím bất kỳ để bắt đầu")})}fade(t,e,n){clearInterval(this.f);const i=this.a.volume,r=performance.now();this.f=setInterval(()=>{const a=Math.min(1,(performance.now()-r)/e);this.a.volume=i+(t-i)*a,a===1&&(clearInterval(this.f),n==null||n())},40)}stop(){if(!this.ended){this.ended=!0;for(const t of aa)removeEventListener(t,this.wake,!0);document.removeEventListener("visibilitychange",this.vis),this.fade(0,2200,()=>{this.a.pause(),this.a.removeAttribute("src"),this.a.load()})}}}const On=/[?&]touch\b/.test(location.search)||matchMedia("(pointer: coarse)").matches,ss=56,oa=[["punch","Đấm"],["kick","Đá"],["jump","Nhảy"],["use","Nói"],["vehicle","Lên xe"],["horn","Còi"]];class A1{constructor(t){if(this.game=t,this.x=this.y=0,this.run=this.jump=!1,this.stick=this.look=null,this.slow=0,!On)return;document.documentElement.classList.add("touch");const e=this.el=document.createElement("div");e.id="touch",e.hidden=!0,e.innerHTML=`<div id="tbase" hidden><i></i></div><button id="tpause">Menu</button><button id="tmap">Bản đồ</button>${oa.map(([o,c])=>`<button class="tbtn" id="t-${o}" data-n="${o}">${c}</button>`).join("")}`,document.body.append(e);const n=document.createElement("div");n.id="rotate",n.textContent="Xoay ngang điện thoại để chơi",document.body.append(n),this.base=e.querySelector("#tbase"),this.knob=this.base.firstChild,this.b=Object.fromEntries(oa.map(([o])=>[o,e.querySelector(`#t-${o}`)]));const i=o=>{o.preventDefault(),o.stopPropagation()};e.addEventListener("pointerdown",o=>{if(i(o),!o.target.closest("button")){try{e.setPointerCapture(o.pointerId)}catch{}if(o.clientX<innerWidth*.45){if(this.stick)return;this.stick={id:o.pointerId,x:o.clientX,y:o.clientY},this.base.hidden=!1,this.base.style.transform=`translate(${o.clientX}px,${o.clientY}px)`,this.knob.style.transform=""}else this.look||(this.look={id:o.pointerId,x:o.clientX,y:o.clientY})}}),e.addEventListener("pointermove",o=>{const c=this.stick,h=this.look;if(c&&o.pointerId===c.id){let l=o.clientX-c.x,u=o.clientY-c.y;const f=Math.hypot(l,u),d=f>ss?ss/f:1;l*=d,u*=d,this.knob.style.transform=`translate(${l}px,${u}px)`;const x=f/ss,g=m=>Math.abs(m)<.22?0:m;this.x=g(l/ss),this.y=g(-u/ss),this.run=x>1.15}else h&&o.pointerId===h.id&&(t.camera.look((o.clientX-h.x)*2.4,(o.clientY-h.y)*2.4),h.x=o.clientX,h.y=o.clientY)});const r=o=>{var c,h;((c=this.stick)==null?void 0:c.id)===o.pointerId&&this.release(),((h=this.look)==null?void 0:h.id)===o.pointerId&&(this.look=null)};e.addEventListener("pointerup",r),e.addEventListener("pointercancel",r);for(const[o]of oa){const c=this.b[o];c.addEventListener("pointerdown",l=>{i(l),t.playing&&(t.input.hits.add(o),o==="jump"&&(this.jump=!0))});const h=()=>{o==="jump"&&(this.jump=!1)};for(const l of["pointerup","pointercancel","pointerleave"])c.addEventListener(l,h)}e.querySelector("#tpause").addEventListener("click",()=>t.pause()),e.querySelector("#tmap").addEventListener("click",()=>t.toggleMap()),e.addEventListener("contextmenu",o=>o.preventDefault()),e.addEventListener("touchstart",o=>{o.target.closest("#tpause,#tmap")||o.preventDefault()},{passive:!1});const a=document.querySelector("#keys dl");a&&(a.innerHTML="<dt>Nửa trái</dt><dd>Kéo để đi, lái xe. Kéo quá vòng tròn để chạy</dd><dt>Nửa phải</dt><dd>Vuốt để xoay camera</dd><dt>Nút bấm</dt><dd>Đấm, đá, nhảy (phanh tay), nói chuyện, lên xe, còi</dd>"),addEventListener("visibilitychange",()=>{document.hidden&&t.playing&&t.pause()})}release(){this.stick=null,this.x=this.y=0,this.run=!1,this.base&&(this.base.hidden=!0)}clear(){this.release(),this.look=null,this.jump=!1}enter(){var t,e;!On||document.fullscreenElement||(e=(t=document.documentElement).requestFullscreen)==null||e.call(t).then(()=>{var n,i;return(i=(n=screen.orientation)==null?void 0:n.lock)==null?void 0:i.call(n,"landscape")}).catch(()=>{})}update(t){if(!On||(this.el.hidden=!this.game.playing,!this.game.playing||(this.slow-=t)>0))return;this.slow=.15;const e=this.game.player,n=e.vehicle,i=!n&&e.target(),r=!n&&e.nearVehicle(),a=(o,c,h)=>{const l=this.b[o];l.hidden=!c,h&&l.textContent!==h&&(l.textContent=h)};a("punch",!n),a("kick",!n),a("jump",!0,n?"Phanh":"Nhảy"),a("use",!!i,i&&(i.kind==="talk"?"Nói":i.kind==="food"?"Ăn":i.kind==="lotto"?"Vé số":"Xem")),a("vehicle",!!n||!!r,n?"Xuống":"Lên xe"),a("horn",!!n)}apply(t){if(!this.stick){t.jump||(t.jump=this.jump);return}const e=!!this.game.player.vehicle;t.x=Ut(e?this.x*1.1:this.x,-1,1),t.y=e?Math.abs(this.y)>.35?Math.sign(this.y):0:this.y,t.run||(t.run=this.run),t.jump||(t.jump=this.jump)}}Ht.shadowmap_pars_fragment=Ht.shadowmap_pars_fragment.replace(/#if defined\( SHADOWMAP_TYPE_PCF \)[\s\S]*?#elif defined\( SHADOWMAP_TYPE_PCF_SOFT \)/,`#if defined( SHADOWMAP_TYPE_PCF )
  vec2 sq = shadowCoord.xy * shadowMapSize - 0.5, sf = fract( sq ), st = 1.0 / shadowMapSize, su = ( floor( sq ) + 0.5 ) * st;
  shadow = mix( mix( texture2DCompare( shadowMap, su, shadowCoord.z ), texture2DCompare( shadowMap, su + vec2( st.x, 0.0 ), shadowCoord.z ), sf.x ), mix( texture2DCompare( shadowMap, su + vec2( 0.0, st.y ), shadowCoord.z ), texture2DCompare( shadowMap, su + st, shadowCoord.z ), sf.x ), sf.y );
#elif defined( SHADOWMAP_TYPE_PCF_SOFT )`);const ca=[{name:"Buổi sáng",h:8,top:6263748,mid:11127004,hor:14672600,sun:16773330,si:2.9,dir:[.62,.62,.35],sky:13623536,gnd:10128504,hi:1.75,night:0,fog:[160,900]},{name:"Xế chiều",h:16.2,top:6985149,mid:13225412,hor:15719608,sun:16767392,si:3.1,dir:[-.72,.5,.32],sky:13359332,gnd:10849648,hi:1.55,night:0,fog:[140,850]},{name:"Hoàng hôn",h:18,top:4274047,mid:13198732,hor:16754289,sun:16753765,si:2.9,dir:[-.85,.27,.12],sky:13677788,gnd:11566184,hi:2.35,night:.55,fog:[110,750]},{name:"Buổi tối",h:20.5,top:1054513,mid:2304848,hor:5326431,sun:11123942,si:.7,dir:[.4,.75,-.3],sky:8423608,gnd:12618328,hi:2.3,night:1,fog:[70,520]}];class R1{constructor(t){this.game=t,this.cam=new Ye(58,1,.12,2400),this.yaw=-.1,this.pitch=.2,this.dist=4,this.zoom=1,this.idle=9,this.t=new I,this.d=new I,this.y=.2,this.shake=0,this.ry=this.rp=0,this.x=this.z=this.lx=this.lz=this.sx=this.sz=0}look(t,e){this.ry-=t*.0023,this.rp+=e*.0019,this.idle=0}clear(t){const{city:e}=this.game,n=this.d,i=e.ray(this.t,n,t);let r=i;for(const a of[.12,.26,.42])for(const o of[-a,a]){const c=Math.cos(o),h=Math.sin(o);Zc.set(n.x*c-n.z*h,n.y,n.x*h+n.z*c);const l=e.ray(this.t,Zc,t);r=Math.min(r,l+(t-l)*(a/.5))}return[i,r]}follow(t){const e=this.game.player;Math.hypot(e.x-this.lx,e.z-this.lz)>3||t<=0?(this.x=e.x,this.z=e.z,this.sx=this.sz=0):(this.sx=Qt(this.sx,(e.x-this.lx)/t,14,t),this.sz=Qt(this.sz,(e.z-this.lz)/t,14,t),this.x=Qt(this.x+this.sx*t,e.x,16,t),this.z=Qt(this.z+this.sz*t,e.z,16,t)),this.lx=e.x,this.lz=e.z}update(t){const{player:e,city:n}=this.game,i=e.vehicle,r=1-Math.exp(-45*t),a=this.ry*r,o=this.rp*r;this.ry-=a,this.rp-=o,this.yaw+=a,this.pitch=Ut(this.pitch+o,-.5,1.3),this.follow(t),this.idle+=t,i&&this.idle>1.2&&i.fwd>1.5&&(this.yaw+=zn(this.yaw,i.h)*(1-Math.exp(-2.6*t)),this.pitch=Qt(this.pitch,.2,1.5,t)),this.y=Math.abs(e.y-this.y)>4?e.y:Qt(this.y,e.y,15,t),this.t.set(this.x,this.y+(i&&i.len>3?2.6:1.55),this.z);const c=Math.cos(this.pitch);this.d.set(Math.sin(this.yaw)*c,Math.sin(this.pitch),Math.cos(this.yaw)*c);const h=(i?i.sp.cam+Ut(i.v/25,0,1)*1.5:3.7)*this.zoom;let[l,u]=this.clear(h);if(this.d.y<-.01){const d=1.25/-this.d.y;l=Math.min(l,d),u=Math.min(u,d)}this.dist=Math.max(.15,Math.min(l,Qt(this.dist,u,u<this.dist?14:4,t))),this.cam.position.copy(this.t).addScaledVector(this.d,this.dist),this.cam.lookAt(this.t),this.shake>0&&(this.shake-=t,this.cam.position.y+=(Math.random()-.5)*this.shake*.5,this.cam.position.x+=(Math.random()-.5)*this.shake*.5);const f=58+(i?Ut(i.v/26,0,1)*13:0);Math.abs(f-this.cam.fov)>.05&&(this.cam.fov=Qt(this.cam.fov,f,5,t),this.cam.updateProjectionMatrix())}orbit(t){this.cam.position.set(20+Math.sin(t*.05)*14,15,262),this.cam.lookAt(70,3,520),this.yaw=Math.PI}}class C1{constructor(t){this.k=new Set,this.hits=new Set,this.x=this.y=0;const e=this.el=t.renderer.domElement,n={KeyF:"vehicle",KeyE:"use",KeyQ:"kick",KeyH:"horn",Space:"jump"};addEventListener("keydown",i=>{if(t.started){if(i.code==="KeyM"&&!i.repeat||i.code==="Escape"&&t.ui.mapOpen)return t.toggleMap();if(t.playing){if(/^(Space|Arrow|Tab)/.test(i.code)&&i.preventDefault(),i.code==="Escape"&&!this.locked)return t.pause();i.repeat||(this.k.add(i.code),n[i.code]&&this.hits.add(n[i.code]),i.code==="KeyT"&&t.nextTime(),i.code==="KeyN"&&t.ui.toast(t.sound.toggle()?"Đã tắt tiếng":"Đã bật tiếng"))}}}),addEventListener("keyup",i=>this.k.delete(i.code)),addEventListener("blur",()=>this.clear()),e.addEventListener("contextmenu",i=>i.preventDefault()),e.addEventListener("mousedown",i=>{this.drag=!0,t.playing&&(!this.locked&&(this.lock(),!this.noLock)||this.hits.add(i.button===2?"kick":"punch"))}),addEventListener("mouseup",()=>this.drag=!1),document.addEventListener("mousemove",i=>{t.playing&&(this.locked||this.drag)&&Math.abs(i.movementX)<350&&t.camera.look(i.movementX,i.movementY)}),e.addEventListener("wheel",i=>{t.camera.zoom=Ut(t.camera.zoom*(1+i.deltaY*8e-4),.55,2.6)},{passive:!0}),document.addEventListener("pointerlockchange",()=>{if(!this.locked){if(this.self){this.self=!1;return}t.playing&&!t.ui.mapOpen&&t.pause()}}),document.addEventListener("visibilitychange",()=>document.hidden&&t.playing&&t.pause())}get locked(){return document.pointerLockElement===this.el}release(){this.locked&&(this.self=!0,document.exitPointerLock())}lock(){var e;if(On)return;const t=()=>{this.noLock=!0};try{const n=this.el.requestPointerLock();(e=n==null?void 0:n.then)==null||e.call(n,()=>this.noLock=!1).catch(t)}catch{t()}}poll(){var e;const t=(...n)=>n.some(i=>this.k.has(i))?1:0;this.x=t("KeyD","ArrowRight")-t("KeyA","ArrowLeft"),this.y=t("KeyW","ArrowUp")-t("KeyS","ArrowDown"),this.run=!!t("ShiftLeft","ShiftRight"),this.jump=!!t("Space"),(e=this.touch)==null||e.apply(this)}hit(t){return this.hits.has(t)}clear(){var t;this.k.clear(),this.hits.clear(),this.drag=!1,(t=this.touch)==null||t.clear()}}const Jc="hanoi36_pr",ha=.6,la=On?1024:1536;class L1{constructor(){this.SPEC=pr;const t=this.renderer=new Lh({canvas:document.getElementById("view"),antialias:!0,powerPreference:"high-performance"});t.shadowMap.enabled=!0,t.shadowMap.type=Ra,t.toneMapping=Qc;const e=t.getContext(),n=e.getExtension("WEBGL_debug_renderer_info"),i=/Intel|UHD|Iris|Mali|Adreno|Vega/i.test(n?e.getParameter(n.UNMASKED_RENDERER_WEBGL):"");this.maxPr=Math.min(devicePixelRatio||1,On?1.1:i?1:1.5),this.pr=Ut(+localStorage.getItem(Jc)||(On?.8:i?.85:this.maxPr),ha,this.maxPr),this.scene=new sm,this.playing=this.started=!1,this.time=0,this.stats={hits:0,talks:0},this.landmarks=[],this.sound=new qg(this),this.memes=new y1(this),this.music=new w1,this.ui=new S1(this),this.camera=new R1(this),this.input=new C1(this),this.touch=this.input.touch=new A1(this),this.fps=60,this.q=1,this.dayI=0,this.focus={x:52,z:214},this.sky(),addEventListener("resize",()=>this.resize()),this.resize()}async load(){var i;const t=(r,a)=>(this.ui.progress(r,a),new Promise(o=>setTimeout(o,0)));for(const r of[600,700])(i=document.fonts)==null||i.load(`${r} 16px "Barlow Condensed"`,"Phố Đường ốệ").catch(()=>{});await t(.03,"Tải bản đồ");const e=await fetch("./map.json");if(!e.ok)throw new Error("Không tải được map.json");const n=await e.json();this.city=new hg(n,this.scene),await this.city.build(t),await t(.7,"Dựng danh thắng"),this.landmarks=ug(this.city),this.fleet=new Ng(this.scene),this.player=new Og(this),this.life=new jh(this,this.city,this.fleet),On&&(this.life.density=.6,this.q=Math.min(this.q??1,.75)),await this.city.finish(t),this.lampGlow(),await this.warm(t),this.player.place(52,214),this.resetFocus(),this.setDay(2,!0),this.city.updateLOD(this.player.x,this.player.z),this.last=performance.now(),this.frame(this.last),await this.ui.ready(),this.last=performance.now(),this.renderer.setAnimationLoop(r=>this.frame(r))}resetFocus(){this.focus.x=this.player.x,this.focus.z=this.player.z,this.life&&(this.life.time=0,this.life.agents.length=0,this.life.walkers.length=0),this.camera.y=this.player.y}sky(){const t=this.su={top:{value:new Nt},mid:{value:new Nt},hor:{value:new Nt},sun:{value:new Nt},dir:{value:new I},t:ue.time,n:ue.night};this.dome=new ve(new _n(1900,32,20),new kn({side:Ie,depthWrite:!1,fog:!1,toneMapped:!1,uniforms:t,vertexShader:"varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`varying vec3 d; uniform vec3 top,mid,hor,sun,dir; uniform float t,n;
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);} float fb(vec2 p){float s=0.0,a=0.5;for(int i=0;i<4;i++){s+=a*ns(p);p*=2.1;a*=0.5;}return s;}
      void main(){ vec3 v=normalize(d); float y=max(v.y,0.0); vec3 c=mix(hor,mid,smoothstep(0.0,0.22,y)); c=mix(c,top,smoothstep(0.16,0.75,y)); float s=max(dot(v,dir),0.0); c+=sun*(0.22*pow(s,12.0)+0.9*smoothstep(0.9993,0.9997,s))*(1.0-0.6*n); if(v.y>0.02){ vec2 p=v.xz/(v.y+0.12)*1.5+t*0.004; float k=smoothstep(0.48,0.78,fb(p))*smoothstep(0.02,0.25,v.y); c=mix(c,mix(hor*1.03,vec3(1.0),0.35*(1.0-n)),k*0.6*(1.0-0.75*n)); if(n>0.7) c+=vec3(0.6)*step(0.9975,h(floor(v.xz/(v.y+0.4)*220.0)))*(1.0-k); } gl_FragColor=vec4(c,1.0);
#include <colorspace_fragment>
}`})),this.dome.frustumCulled=!1,this.dome.renderOrder=1e5,this.scene.add(this.dome),this.scene.fog=new Ua(16777215,100,800),this.hemi=new Gm(16777215,8947848,1),this.sun=new Xm(16777215,3),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(la,la),this.SH=48,Object.assign(this.sun.shadow.camera,{left:-48,right:48,top:48,bottom:-48,near:1,far:260}),this.sun.shadow.normalBias=.06,this.sun.shadow.bias=-5e-4,this.scene.add(this.hemi,this.sun,this.sun.target),this.cur=null}setDay(t,e){this.dayI=t,this.dayT=e?1:0;const n=ca[t],i=r=>new Nt(r);this.from=this.cur,this.to={top:i(n.top),mid:i(n.mid),hor:i(n.hor),sun:i(n.sun),sky:i(n.sky),gnd:i(n.gnd),dir:new I(...n.dir).normalize(),si:n.si,hi:n.hi,night:n.night,f0:n.fog[0],f1:n.fog[1]},(e||!this.cur)&&this.apply(this.to),this.clock=n.h}nextTime(){this.setDay((this.dayI+1)%ca.length),this.ui.toast(ca[this.dayI].name)}get clockText(){const t=Math.floor(this.clock),e=Math.floor(this.clock%1*60);return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}`}apply(t){this.cur=t;const e=this.su;e.top.value.copy(t.top),e.mid.value.copy(t.mid),e.hor.value.copy(t.hor),e.sun.value.copy(t.sun),e.dir.value.copy(t.dir),this.scene.fog.color.copy(t.hor),this.scene.fog.near=t.f0,this.scene.fog.far=t.f1,this.hemi.color.copy(t.sky),this.hemi.groundColor.copy(t.gnd),this.hemi.intensity=t.hi,this.sun.color.copy(t.sun),this.sun.intensity=t.si,ue.night.value=t.night,this.renderer.toneMappingExposure=1;const n=this.city;n&&(n.signMat.emissiveIntensity=t.night*.85,n.gmat.water.color.set(4679770).lerp(new Nt(3361116),t.night),n.gmat.water.specular.copy(t.hor).multiplyScalar(.6),this.glowA.opacity=t.night*.42,this.glowB.opacity=t.night*.85,this.gA.visible=this.gB.visible=t.night>.05),this.right=new I().crossVectors(new I(0,1,0),t.dir).normalize(),this.up=new I().crossVectors(t.dir,this.right)}lampGlow(){const t=this.city.lamps,e=eg();this.glowA=new ki({map:e,color:16758886,transparent:!0,opacity:0,blending:tr,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),this.gA=new ur(new ms(17,17).rotateX(-Math.PI/2),this.glowA,t.length);const n=new te;t.forEach((r,a)=>this.gA.setMatrixAt(a,n.makeTranslation(r[0],.2,r[2]))),this.gA.frustumCulled=!1,this.glowB=new Nh({map:e,color:16764814,size:2.4,transparent:!0,opacity:0,blending:tr,depthWrite:!1,fog:!0});const i=new de;i.setAttribute("position",new Jt(t.flat(),3)),this.gB=new cm(i,this.glowB),this.gB.frustumCulled=!1,this.scene.add(this.gA,this.gB)}resize(){this.renderer.setPixelRatio(this.pr),this.renderer.setSize(innerWidth,innerHeight,!1),this.camera.cam.aspect=innerWidth/innerHeight,this.camera.cam.updateProjectionMatrix()}play(){this.playing=this.started=!0,this.time||(this.camera.yaw=Math.PI+.35),this.input.clear(),this.input.lock(),this.touch.enter(),this.music.stop(),this.sound.start(),this.ui.menu(!1)}pause(){this.playing=!1,this.input.clear(),this.sound.suspend(),this.ui.menu(!0,!0),this.input.release()}mapFromMenu(){this.sound.start(),this.ui.menu(!1),this.playing=!0,this.toggleMap()}toggleMap(){if(!this.started||!this.playing&&!this.ui.mapOpen)return;const t=!this.ui.mapOpen;this.ui.toggleMap(t),this.playing=!t,this.input.clear(),t?this.input.release():this.input.lock()}travel(t){const e=this.player;e.vehicle&&e.leave(!0),e.place(t.x,t.z),this.resetFocus(),this.city.updateLOD(e.x,e.z),this.camera.yaw=this.viewYaw(t),this.toggleMap(),this.ui.toast(t.name)}viewYaw(t){const e={thaprua:[82,678],thehuc:[110,355],ngocson:[91,362],nhatho:[-275,591],nhahat:[657,1085],dongxuan:[-215,-453],buudien:[226,846],lythaito:[312,720],longbien:[300,-850],phunghung:[-612,-170],duongtau:[-640,130],thapnuoc:[-424,-675],thapbut:[196,373],bachma:[-52,-212],muaroi:[203,254],quansu:[-660,1048],hoalo:[-528,962]}[t.id]||[t.x,t.z],n=this.player;return Math.atan2(-(e[0]-n.x),-(e[1]-n.z))}simulate(t){this.time+=t,this.input.poll(),this.life.update(t),this.player.update(t,this.input);for(const e of this.life.loose)!e.driver&&(e.v>.02||Math.abs(e.vx)+Math.abs(e.vz)>.02)&&e.update(t,null);this.input.hits.clear(),this.memes.update(t),this.focus.x=this.player.x,this.focus.z=this.player.z,this.clock=(this.clock+t/240)%24}frame(t){const e=(t-this.last)/1e3;this.last=t;const n=Ut(e,0,.05),i=this.playing||!this.started;if(ue.time.value+=i?n:0,this.dayT<1){this.dayT=Math.min(1,this.dayT+n/2);const r=this.from,a=this.to,o=this.dayT,c={};for(const h in a)c[h]=typeof a[h]=="number"?Pn(r[h],a[h],o):r[h].clone().lerp(a[h],o);c.dir.normalize(),this.apply(c)}if(i&&(this.simulate(n),this.playing?(this.camera.update(n),this.ui.update(n),this.sound.update(n,this.input)):this.camera.orbit(ue.time.value),(this.lodT=(this.lodT||0)-n)<0)){this.lodT=.4;const r=this.started?this.focus:this.camera.cam.position;this.city.updateLOD(r.x,r.z,this.q)}this.touch.update(n),this.playing&&this.adapt(e),this.stale&&(this.stale=!1,this.resize()),this.render()}render(){const t=this.fleet,e=this.camera.cam.position;this.camera.cam.updateMatrixWorld(),t.begin(this.camera.cam),this.life.draw(),this.player.draw(t),t.end(),this.dome.position.copy(e),this.city.gmat.water.normalMap.offset.set(ue.time.value*.008,ue.time.value*.005);const i=P1.set(this.started?this.player.x:e.x+15,0,this.started?this.player.z:e.z+30);this.started&&(i.x-=Math.sin(this.camera.yaw)*22,i.z-=Math.cos(this.camera.yaw)*22);const r=this.SH*2/la,a=Math.round(i.dot(this.right)/r)*r,o=Math.round(i.dot(this.up)/r)*r,c=this.cur.dir,h=this.sun.target.position;h.copy(this.right).multiplyScalar(a).addScaledVector(this.up,o).addScaledVector(c,i.dot(c)),this.sun.position.copy(h).addScaledVector(c,130);const l=this.renderer.shadowMap;l.autoUpdate=!1,l.needsUpdate=(this.fr=(this.fr||0)+1)%2===1||this.dayT<1,this.renderer.render(this.scene,this.camera.cam)}adapt(t){if(t<=0||t>.5)return;this.fps=Pn(this.fps,1/t,.04);const e=this.ad||(this.ad={t:-1,n:0,late:0,good:0,cap:this.maxPr});if(e.t+=t,e.t<0||(e.n++,t>.0225&&e.late++,e.t<1))return;const n=e.late/e.n;e.t=e.n=e.late=0,e.good=n<.03?e.good+1:0;const i=r=>{this.pr=Math.round(r*100)/100,this.stale=!0,e.t=-.4,localStorage.setItem(Jc,this.pr)};n>.1?this.pr>ha+.01?(e.cap=Math.min(e.cap,this.pr-.05),i(Math.max(ha,this.pr-(n>.35?.2:.1)))):this.q>.6&&(this.q-=.15,this.life.density=Math.max(.6,this.life.density-.12)):e.good>=15&&this.pr+.05<=e.cap&&this.player.v<.1&&this.camera.idle>1.5&&(e.good=0,i(Math.min(e.cap,this.pr+.1)))}async warm(t){const e=this.renderer,n=[...this.city.tiles.values()].map(a=>[a.mBase,a.mDetail,a.mMark,a.mSign,a.mWire,...a.mTree].filter(Boolean)),i=n.flat(),r=[];for(const a of i)a.visible=!1;this.scene.traverse(a=>{a.geometry&&a.visible&&a.frustumCulled&&(a.frustumCulled=!1,r.push(a))}),this.scene.updateMatrixWorld(),e.shadowMap.autoUpdate=!1,e.shadowMap.needsUpdate=!1,e.setScissorTest(!0),e.setScissor(0,0,8,8);for(let a=0;a<n.length;a+=24){const o=n.slice(a,a+24).flat();for(const c of o)c.visible=!0,c.frustumCulled=!1;e.render(this.scene,this.camera.cam);for(const c of o)c.visible=!1,c.frustumCulled=!0;await t(.96+.03*a/n.length,"Mở cửa hàng quán")}for(const a of r)a.frustumCulled=!0;e.setScissorTest(!1)}}const P1=new I,Zc=new I,fa=window.game=new L1;fa.music.ready.then(()=>fa.load()).catch(s=>{console.error(s),fa.ui.fail("Lỗi: "+s.message)});
