var K_=Object.defineProperty;var Z_=(i,e,t)=>e in i?K_(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var Ie=(i,e,t)=>Z_(i,typeof e!="symbol"?e+"":e,t);function lp(i,e){return function(){return i.apply(e,arguments)}}const{toString:J_}=Object.prototype,{getPrototypeOf:js}=Object,{iterator:ha,toStringTag:cp}=Symbol,wl=(({hasOwnProperty:i})=>(e,t)=>i.call(e,t))(Object.prototype),Jo=(i,e)=>{let t=i;const n=[];for(;t!=null&&t!==Object.prototype;){if(n.indexOf(t)!==-1)return!1;if(n.push(t),wl(t,e))return!0;t=js(t)}return!1},Q_=(i,e)=>i!=null&&Jo(i,e)?i[e]:void 0,df=(i=>e=>{const t=J_.call(e);return i[t]||(i[t]=t.slice(8,-1).toLowerCase())})(Object.create(null)),Ri=i=>(i=i.toLowerCase(),e=>df(e)===i),Jl=i=>e=>typeof e===i,{isArray:cs}=Array,eo=Jl("undefined");function fo(i){return i!==null&&!eo(i)&&i.constructor!==null&&!eo(i.constructor)&&Vn(i.constructor.isBuffer)&&i.constructor.isBuffer(i)}const up=Ri("ArrayBuffer");function j_(i){let e;return typeof ArrayBuffer<"u"&&ArrayBuffer.isView?e=ArrayBuffer.isView(i):e=i&&i.buffer&&up(i.buffer),e}const eg=Jl("string"),Vn=Jl("function"),fp=Jl("number"),ho=i=>i!==null&&typeof i=="object",tg=i=>i===!0||i===!1,al=i=>{if(!ho(i))return!1;const e=js(i);return(e===null||e===Object.prototype||js(e)===null)&&!Jo(i,cp)&&!Jo(i,ha)},ng=i=>{if(!ho(i)||fo(i))return!1;try{return Object.keys(i).length===0&&Object.getPrototypeOf(i)===Object.prototype}catch{return!1}},ig=Ri("Date"),rg=Ri("File"),sg=i=>!!(i&&typeof i.uri<"u"),og=i=>i&&typeof i.getParts<"u",ag=Ri("Blob"),lg=Ri("FileList"),cg=i=>ho(i)&&Vn(i.pipe);function ug(){return typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}}const cd=ug(),ud=typeof cd.FormData<"u"?cd.FormData:void 0,fg=i=>{if(!i)return!1;if(ud&&i instanceof ud)return!0;const e=js(i);if(!e||e===Object.prototype||!Vn(i.append))return!1;const t=df(i);return t==="formdata"||t==="object"&&Vn(i.toString)&&i.toString()==="[object FormData]"},dg=Ri("URLSearchParams"),[hg,pg,mg,_g]=["ReadableStream","Request","Response","Headers"].map(Ri),gg=i=>i.trim?i.trim():i.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,"");function pa(i,e,{allOwnKeys:t=!1}={}){if(i===null||typeof i>"u")return;let n,r;if(typeof i!="object"&&(i=[i]),cs(i))for(n=0,r=i.length;n<r;n++)e.call(null,i[n],n,i);else{if(fo(i))return;const s=t?Object.getOwnPropertyNames(i):Object.keys(i),o=s.length;let a;for(n=0;n<o;n++)a=s[n],e.call(null,i[a],a,i)}}function dp(i,e){if(fo(i))return null;e=e.toLowerCase();const t=Object.keys(i);let n=t.length,r;for(;n-- >0;)if(r=t[n],e===r.toLowerCase())return r;return null}const Jr=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:global,hp=i=>!eo(i)&&i!==Jr;function Qc(...i){const{caseless:e,skipUndefined:t}=hp(this)&&this||{},n={},r=(s,o)=>{if(o==="__proto__"||o==="constructor"||o==="prototype")return;const a=e&&typeof o=="string"&&dp(n,o)||o,l=wl(n,a)?n[a]:void 0;al(l)&&al(s)?n[a]=Qc(l,s):al(s)?n[a]=Qc({},s):cs(s)?n[a]=s.slice():(!t||!eo(s))&&(n[a]=s)};for(let s=0,o=i.length;s<o;s++){const a=i[s];if(!a||fo(a)||(pa(a,r),typeof a!="object"||cs(a)))continue;const l=Object.getOwnPropertySymbols(a);for(let c=0;c<l.length;c++){const u=l[c];Cg.call(a,u)&&r(a[u],u)}}return n}const vg=(i,e,t,{allOwnKeys:n}={})=>(pa(e,(r,s)=>{t&&Vn(r)?Object.defineProperty(i,s,{__proto__:null,value:lp(r,t),writable:!0,enumerable:!0,configurable:!0}):Object.defineProperty(i,s,{__proto__:null,value:r,writable:!0,enumerable:!0,configurable:!0})},{allOwnKeys:n}),i),xg=i=>(i.charCodeAt(0)===65279&&(i=i.slice(1)),i),Sg=(i,e,t,n)=>{i.prototype=Object.create(e.prototype,n),Object.defineProperty(i.prototype,"constructor",{__proto__:null,value:i,writable:!0,enumerable:!1,configurable:!0}),Object.defineProperty(i,"super",{__proto__:null,value:e.prototype}),t&&Object.assign(i.prototype,t)},Mg=(i,e,t,n)=>{let r,s,o;const a={};if(e=e||{},i==null)return e;do{for(r=Object.getOwnPropertyNames(i),s=r.length;s-- >0;)o=r[s],(!n||n(o,i,e))&&!a[o]&&(e[o]=i[o],a[o]=!0);i=t!==!1&&js(i)}while(i&&(!t||t(i,e))&&i!==Object.prototype);return e},yg=(i,e,t)=>{i=String(i),(t===void 0||t>i.length)&&(t=i.length),t-=e.length;const n=i.indexOf(e,t);return n!==-1&&n===t},Eg=i=>{if(!i)return null;if(cs(i))return i;let e=i.length;if(!fp(e))return null;const t=new Array(e);for(;e-- >0;)t[e]=i[e];return t},bg=(i=>e=>i&&e instanceof i)(typeof Uint8Array<"u"&&js(Uint8Array)),Tg=(i,e)=>{const n=(i&&i[ha]).call(i);let r;for(;(r=n.next())&&!r.done;){const s=r.value;e.call(i,s[0],s[1])}},wg=(i,e)=>{let t;const n=[];for(;(t=i.exec(e))!==null;)n.push(t);return n},Ag=Ri("HTMLFormElement"),Rg=i=>i.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g,function(t,n,r){return n.toUpperCase()+r}),{propertyIsEnumerable:Cg}=Object.prototype,Pg=Ri("RegExp"),pp=(i,e)=>{const t=Object.getOwnPropertyDescriptors(i),n={};pa(t,(r,s)=>{let o;(o=e(r,s,i))!==!1&&(n[s]=o||r)}),Object.defineProperties(i,n)},Lg=i=>{pp(i,(e,t)=>{if(Vn(i)&&["arguments","caller","callee"].includes(t))return!1;const n=i[t];if(Vn(n)){if(e.enumerable=!1,"writable"in e){e.writable=!1;return}e.set||(e.set=()=>{throw Error("Can not rewrite read-only method '"+t+"'")})}})},Dg=(i,e)=>{const t={},n=r=>{r.forEach(s=>{t[s]=!0})};return cs(i)?n(i):n(String(i).split(e)),t},Ig=()=>{},Ng=(i,e)=>i!=null&&Number.isFinite(i=+i)?i:e;function Og(i){return!!(i&&Vn(i.append)&&i[cp]==="FormData"&&i[ha])}const Ug=i=>{const e=new WeakSet,t=n=>{if(ho(n)){if(e.has(n))return;if(fo(n))return n;if(!("toJSON"in n)){e.add(n);const r=cs(n)?[]:{};return pa(n,(s,o)=>{const a=t(s);!eo(a)&&(r[o]=a)}),e.delete(n),r}}return n};return t(i)},Fg=Ri("AsyncFunction"),Bg=i=>i&&(ho(i)||Vn(i))&&Vn(i.then)&&Vn(i.catch),mp=((i,e)=>i?setImmediate:e?((t,n)=>(Jr.addEventListener("message",({source:r,data:s})=>{r===Jr&&s===t&&n.length&&n.shift()()},!1),r=>{n.push(r),Jr.postMessage(t,"*")}))(`axios@${Math.random()}`,[]):t=>setTimeout(t))(typeof setImmediate=="function",Vn(Jr.postMessage)),kg=typeof queueMicrotask<"u"?queueMicrotask.bind(Jr):typeof process<"u"&&process.nextTick||mp,_p=i=>i!=null&&Vn(i[ha]),zg=i=>i!=null&&Jo(i,ha)&&_p(i),B={isArray:cs,isArrayBuffer:up,isBuffer:fo,isFormData:fg,isArrayBufferView:j_,isString:eg,isNumber:fp,isBoolean:tg,isObject:ho,isPlainObject:al,isEmptyObject:ng,isReadableStream:hg,isRequest:pg,isResponse:mg,isHeaders:_g,isUndefined:eo,isDate:ig,isFile:rg,isReactNativeBlob:sg,isReactNative:og,isBlob:ag,isRegExp:Pg,isFunction:Vn,isStream:cg,isURLSearchParams:dg,isTypedArray:bg,isFileList:lg,forEach:pa,merge:Qc,extend:vg,trim:gg,stripBOM:xg,inherits:Sg,toFlatObject:Mg,kindOf:df,kindOfTest:Ri,endsWith:yg,toArray:Eg,forEachEntry:Tg,matchAll:wg,isHTMLForm:Ag,hasOwnProperty:wl,hasOwnProp:wl,hasOwnInPrototypeChain:Jo,getSafeProp:Q_,reduceDescriptors:pp,freezeMethods:Lg,toObjectSet:Dg,toCamelCase:Rg,noop:Ig,toFiniteNumber:Ng,findKey:dp,global:Jr,isContextDefined:hp,isSpecCompliantForm:Og,toJSONObject:Ug,isAsyncFn:Fg,isThenable:Bg,setImmediate:mp,asap:kg,isIterable:_p,isSafeIterable:zg},Hg=B.toObjectSet(["age","authorization","content-length","content-type","etag","expires","from","host","if-modified-since","if-unmodified-since","last-modified","location","max-forwards","proxy-authorization","referer","retry-after","user-agent"]),Gg=i=>{const e={};let t,n,r;return i&&i.split(`
`).forEach(function(o){r=o.indexOf(":"),t=o.substring(0,r).trim().toLowerCase(),n=o.substring(r+1).trim(),!(!t||e[t]&&Hg[t])&&(t==="set-cookie"?e[t]?e[t].push(n):e[t]=[n]:e[t]=e[t]?e[t]+", "+n:n)}),e};function Vg(i){let e=0,t=i.length;for(;e<t;){const n=i.charCodeAt(e);if(n!==9&&n!==32)break;e+=1}for(;t>e;){const n=i.charCodeAt(t-1);if(n!==9&&n!==32)break;t-=1}return e===0&&t===i.length?i:i.slice(e,t)}const Wg=new RegExp("[\\u0000-\\u0008\\u000a-\\u001f\\u007f]+","g"),Xg=new RegExp("[^\\u0009\\u0020-\\u007e\\u0080-\\u00ff]+","g");function hf(i,e){return B.isArray(i)?i.map(t=>hf(t,e)):Vg(String(i).replace(e,""))}const qg=i=>hf(i,Wg),Yg=i=>hf(i,Xg);function gp(i){const e=Object.create(null);return B.forEach(i.toJSON(),(t,n)=>{e[n]=Yg(t)}),e}const fd=Symbol("internals");function vo(i){return i&&String(i).trim().toLowerCase()}function ll(i){return i===!1||i==null?i:B.isArray(i)?i.map(ll):qg(String(i))}function $g(i){const e=Object.create(null),t=/([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;let n;for(;n=t.exec(i);)e[n[1]]=n[2];return e}const Kg=i=>/^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(i.trim());function lc(i,e,t,n,r){if(B.isFunction(n))return n.call(this,e,t);if(r&&(e=t),!!B.isString(e)){if(B.isString(n))return e.indexOf(n)!==-1;if(B.isRegExp(n))return n.test(e)}}function Zg(i){return i.trim().toLowerCase().replace(/([a-z\d])(\w*)/g,(e,t,n)=>t.toUpperCase()+n)}function Jg(i,e){const t=B.toCamelCase(" "+e);["get","set","has"].forEach(n=>{Object.defineProperty(i,n+t,{__proto__:null,value:function(r,s,o){return this[n].call(this,e,r,s,o)},configurable:!0})})}let Rn=class{constructor(e){e&&this.set(e)}set(e,t,n){const r=this;function s(a,l,c){const u=vo(l);if(!u)return;const h=B.findKey(r,u);(!h||r[h]===void 0||c===!0||c===void 0&&r[h]!==!1)&&(r[h||l]=ll(a))}const o=(a,l)=>B.forEach(a,(c,u)=>s(c,u,l));if(B.isPlainObject(e)||e instanceof this.constructor)o(e,t);else if(B.isString(e)&&(e=e.trim())&&!Kg(e))o(Gg(e),t);else if(B.isObject(e)&&B.isSafeIterable(e)){let a=Object.create(null),l,c;for(const u of e){if(!B.isArray(u))throw new TypeError("Object iterator must return a key-value pair");c=u[0],B.hasOwnProp(a,c)?(l=a[c],a[c]=B.isArray(l)?[...l,u[1]]:[l,u[1]]):a[c]=u[1]}o(a,t)}else e!=null&&s(t,e,n);return this}get(e,t){if(e=vo(e),e){const n=B.findKey(this,e);if(n){const r=this[n];if(!t)return r;if(t===!0)return $g(r);if(B.isFunction(t))return t.call(this,r,n);if(B.isRegExp(t))return t.exec(r);throw new TypeError("parser must be boolean|regexp|function")}}}has(e,t){if(e=vo(e),e){const n=B.findKey(this,e);return!!(n&&this[n]!==void 0&&(!t||lc(this,this[n],n,t)))}return!1}delete(e,t){const n=this;let r=!1;function s(o){if(o=vo(o),o){const a=B.findKey(n,o);a&&(!t||lc(n,n[a],a,t))&&(delete n[a],r=!0)}}return B.isArray(e)?e.forEach(s):s(e),r}clear(e){const t=Object.keys(this);let n=t.length,r=!1;for(;n--;){const s=t[n];(!e||lc(this,this[s],s,e,!0))&&(delete this[s],r=!0)}return r}normalize(e){const t=this,n={};return B.forEach(this,(r,s)=>{const o=B.findKey(n,s);if(o){t[o]=ll(r),delete t[s];return}const a=e?Zg(s):String(s).trim();a!==s&&delete t[s],t[a]=ll(r),n[a]=!0}),this}concat(...e){return this.constructor.concat(this,...e)}toJSON(e){const t=Object.create(null);return B.forEach(this,(n,r)=>{n!=null&&n!==!1&&(t[r]=e&&B.isArray(n)?n.join(", "):n)}),t}[Symbol.iterator](){return Object.entries(this.toJSON())[Symbol.iterator]()}toString(){return Object.entries(this.toJSON()).map(([e,t])=>e+": "+t).join(`
`)}getSetCookie(){return this.get("set-cookie")||[]}get[Symbol.toStringTag](){return"AxiosHeaders"}static from(e){return e instanceof this?e:new this(e)}static concat(e,...t){const n=new this(e);return t.forEach(r=>n.set(r)),n}static accessor(e){const n=(this[fd]=this[fd]={accessors:{}}).accessors,r=this.prototype;function s(o){const a=vo(o);n[a]||(Jg(r,o),n[a]=!0)}return B.isArray(e)?e.forEach(s):s(e),this}};Rn.accessor(["Content-Type","Content-Length","Accept","Accept-Encoding","User-Agent","Authorization"]);B.reduceDescriptors(Rn.prototype,({value:i},e)=>{let t=e[0].toUpperCase()+e.slice(1);return{get:()=>i,set(n){this[t]=n}}});B.freezeMethods(Rn);const Qg="[REDACTED ****]";function jg(i){if(B.hasOwnProp(i,"toJSON"))return!0;let e=Object.getPrototypeOf(i);for(;e&&e!==Object.prototype;){if(B.hasOwnProp(e,"toJSON"))return!0;e=Object.getPrototypeOf(e)}return!1}function e0(i,e){const t=new Set(e.map(s=>String(s).toLowerCase())),n=[],r=s=>{if(s===null||typeof s!="object"||B.isBuffer(s))return s;if(n.indexOf(s)!==-1)return;s instanceof Rn&&(s=s.toJSON()),n.push(s);let o;if(B.isArray(s))o=[],s.forEach((a,l)=>{const c=r(a);B.isUndefined(c)||(o[l]=c)});else{if(!B.isPlainObject(s)&&jg(s))return n.pop(),s;o=Object.create(null);for(const[a,l]of Object.entries(s)){const c=t.has(a.toLowerCase())?Qg:r(l);B.isUndefined(c)||(o[a]=c)}}return n.pop(),o};return r(i)}let Ae=class vp extends Error{static from(e,t,n,r,s,o){const a=new vp(e.message,t||e.code,n,r,s);return Object.defineProperty(a,"cause",{__proto__:null,value:e,writable:!0,enumerable:!1,configurable:!0}),a.name=e.name,e.status!=null&&a.status==null&&(a.status=e.status),o&&Object.assign(a,o),a}constructor(e,t,n,r,s){super(e),Object.defineProperty(this,"message",{__proto__:null,value:e,enumerable:!0,writable:!0,configurable:!0}),this.name="AxiosError",this.isAxiosError=!0,t&&(this.code=t),n&&(this.config=n),r&&(this.request=r),s&&(this.response=s,this.status=s.status)}toJSON(){const e=this.config,t=e&&B.hasOwnProp(e,"redact")?e.redact:void 0,n=B.isArray(t)&&t.length>0?e0(e,t):B.toJSONObject(e);return{message:this.message,name:this.name,description:this.description,number:this.number,fileName:this.fileName,lineNumber:this.lineNumber,columnNumber:this.columnNumber,stack:this.stack,config:n,code:this.code,status:this.status}}};Ae.ERR_BAD_OPTION_VALUE="ERR_BAD_OPTION_VALUE";Ae.ERR_BAD_OPTION="ERR_BAD_OPTION";Ae.ECONNABORTED="ECONNABORTED";Ae.ETIMEDOUT="ETIMEDOUT";Ae.ECONNREFUSED="ECONNREFUSED";Ae.ERR_NETWORK="ERR_NETWORK";Ae.ERR_FR_TOO_MANY_REDIRECTS="ERR_FR_TOO_MANY_REDIRECTS";Ae.ERR_DEPRECATED="ERR_DEPRECATED";Ae.ERR_BAD_RESPONSE="ERR_BAD_RESPONSE";Ae.ERR_BAD_REQUEST="ERR_BAD_REQUEST";Ae.ERR_CANCELED="ERR_CANCELED";Ae.ERR_NOT_SUPPORT="ERR_NOT_SUPPORT";Ae.ERR_INVALID_URL="ERR_INVALID_URL";Ae.ERR_FORM_DATA_DEPTH_EXCEEDED="ERR_FORM_DATA_DEPTH_EXCEEDED";const t0=null,xp=100;function jc(i){return B.isPlainObject(i)||B.isArray(i)}function Sp(i){return B.endsWith(i,"[]")?i.slice(0,-2):i}function cc(i,e,t){return i?i.concat(e).map(function(r,s){return r=Sp(r),!t&&s?"["+r+"]":r}).join(t?".":""):e}function n0(i){return B.isArray(i)&&!i.some(jc)}const i0=B.toFlatObject(B,{},null,function(e){return/^is[A-Z]/.test(e)});function Ql(i,e,t){if(!B.isObject(i))throw new TypeError("target must be an object");e=e||new FormData,t=B.toFlatObject(t,{metaTokens:!0,dots:!1,indexes:!1},!1,function(x,y){return!B.isUndefined(y[x])});const n=t.metaTokens,r=t.visitor||_,s=t.dots,o=t.indexes,a=t.Blob||typeof Blob<"u"&&Blob,l=t.maxDepth===void 0?xp:t.maxDepth,c=a&&B.isSpecCompliantForm(e),u=[];if(!B.isFunction(r))throw new TypeError("visitor must be a function");function h(p){if(p===null)return"";if(B.isDate(p))return p.toISOString();if(B.isBoolean(p))return p.toString();if(!c&&B.isBlob(p))throw new Ae("Blob is not supported. Use a Buffer instead.");if(B.isArrayBuffer(p)||B.isTypedArray(p)){if(c&&typeof a=="function")return new a([p]);if(typeof Buffer<"u")return Buffer.from(p);throw new Ae("Blob is not supported. Use a Buffer instead.",Ae.ERR_NOT_SUPPORT)}return p}function d(p){if(p>l)throw new Ae("Object is too deeply nested ("+p+" levels). Max depth: "+l,Ae.ERR_FORM_DATA_DEPTH_EXCEEDED)}function f(p,x){if(l===1/0)return JSON.stringify(p);const y=[];return JSON.stringify(p,function(w,T){if(!B.isObject(T))return T;for(;y.length&&y[y.length-1]!==this;)y.pop();return y.push(T),d(x+y.length-1),T})}function _(p,x,y){let S=p;if(B.isReactNative(e)&&B.isReactNativeBlob(p))return e.append(cc(y,x,s),h(p)),!1;if(p&&!y&&typeof p=="object"){if(B.endsWith(x,"{}"))x=n?x:x.slice(0,-2),p=f(p,1);else if(B.isArray(p)&&n0(p)||(B.isFileList(p)||B.endsWith(x,"[]"))&&(S=B.toArray(p)))return x=Sp(x),S.forEach(function(T,v){!(B.isUndefined(T)||T===null)&&e.append(o===!0?cc([x],v,s):o===null?x:x+"[]",h(T))}),!1}return jc(p)?!0:(e.append(cc(y,x,s),h(p)),!1)}const g=Object.assign(i0,{defaultVisitor:_,convertValue:h,isVisitable:jc});function m(p,x,y=0){if(!B.isUndefined(p)){if(d(y),u.indexOf(p)!==-1)throw new Error("Circular reference detected in "+x.join("."));u.push(p),B.forEach(p,function(w,T){(!(B.isUndefined(w)||w===null)&&r.call(e,w,B.isString(T)?T.trim():T,x,g))===!0&&m(w,x?x.concat(T):[T],y+1)}),u.pop()}}if(!B.isObject(i))throw new TypeError("data must be an object");return m(i),e}function dd(i){const e={"!":"%21","'":"%27","(":"%28",")":"%29","~":"%7E","%20":"+"};return encodeURIComponent(i).replace(/[!'()~]|%20/g,function(n){return e[n]})}function pf(i,e){this._pairs=[],i&&Ql(i,this,e)}const Mp=pf.prototype;Mp.append=function(e,t){this._pairs.push([e,t])};Mp.toString=function(e){const t=e?n=>e.call(this,n,dd):dd;return this._pairs.map(function(r){return t(r[0])+"="+t(r[1])},"").join("&")};function r0(i){return encodeURIComponent(i).replace(/%3A/gi,":").replace(/%24/g,"$").replace(/%2C/gi,",").replace(/%20/g,"+")}function yp(i,e,t){if(!e)return i;i=i||"";const n=B.isFunction(t)?{serialize:t}:t,r=B.getSafeProp(n,"encode")||r0,s=B.getSafeProp(n,"serialize");let o;if(s?o=s(e,n):o=B.isURLSearchParams(e)?e.toString():new pf(e,n).toString(r),o){const a=i.indexOf("#");a!==-1&&(i=i.slice(0,a)),i+=(i.indexOf("?")===-1?"?":"&")+o}return i}class hd{constructor(){this.handlers=[]}use(e,t,n){return this.handlers.push({fulfilled:e,rejected:t,synchronous:n?n.synchronous:!1,runWhen:n?n.runWhen:null}),this.handlers.length-1}eject(e){this.handlers[e]&&(this.handlers[e]=null)}clear(){this.handlers&&(this.handlers=[])}forEach(e){B.forEach(this.handlers,function(n){n!==null&&e(n)})}}const mf={silentJSONParsing:!0,forcedJSONParsing:!0,clarifyTimeoutError:!1,legacyInterceptorReqResOrdering:!0,advertiseZstdAcceptEncoding:!1,validateStatusUndefinedResolves:!0},s0=typeof URLSearchParams<"u"?URLSearchParams:pf,o0=typeof FormData<"u"?FormData:null,a0=typeof Blob<"u"?Blob:null,l0={isBrowser:!0,classes:{URLSearchParams:s0,FormData:o0,Blob:a0},protocols:["http","https","file","blob","url","data"]},_f=typeof window<"u"&&typeof document<"u",eu=typeof navigator=="object"&&navigator||void 0,c0=_f&&(!eu||["ReactNative","NativeScript","NS"].indexOf(eu.product)<0),u0=typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope&&typeof self.importScripts=="function",f0=_f&&window.location.href||"http://localhost",d0=Object.freeze(Object.defineProperty({__proto__:null,hasBrowserEnv:_f,hasStandardBrowserEnv:c0,hasStandardBrowserWebWorkerEnv:u0,navigator:eu,origin:f0},Symbol.toStringTag,{value:"Module"})),pn={...d0,...l0};function h0(i,e){return Ql(i,new pn.classes.URLSearchParams,{visitor:function(t,n,r,s){return pn.isNode&&B.isBuffer(t)?(this.append(n,t.toString("base64")),!1):s.defaultVisitor.apply(this,arguments)},...e})}const pd=xp;function Ep(i){if(i>pd)throw new Ae("FormData field is too deeply nested ("+i+" levels). Max depth: "+pd,Ae.ERR_FORM_DATA_DEPTH_EXCEEDED)}function p0(i){const e=[],t=/\w+|\[(\w*)]/g;let n;for(;(n=t.exec(i))!==null;)Ep(e.length),e.push(n[0]==="[]"?"":n[1]||n[0]);return e}function m0(i){const e={},t=Object.keys(i);let n;const r=t.length;let s;for(n=0;n<r;n++)s=t[n],e[s]=i[s];return e}function bp(i){function e(t,n,r,s){Ep(s);let o=t[s++];if(o==="__proto__")return!0;const a=Number.isFinite(+o),l=s>=t.length;return o=!o&&B.isArray(r)?r.length:o,l?(B.hasOwnProp(r,o)?r[o]=B.isArray(r[o])?r[o].concat(n):[r[o],n]:r[o]=n,!a):((!B.hasOwnProp(r,o)||!B.isObject(r[o]))&&(r[o]=[]),e(t,n,r[o],s)&&B.isArray(r[o])&&(r[o]=m0(r[o])),!a)}if(B.isFormData(i)&&B.isFunction(i.entries)){const t={};return B.forEachEntry(i,(n,r)=>{e(p0(n),r,t,0)}),t}return null}const Ms=(i,e)=>i!=null&&B.hasOwnProp(i,e)?i[e]:void 0;function _0(i,e,t){if(B.isString(i))try{return(e||JSON.parse)(i),B.trim(i)}catch(n){if(n.name!=="SyntaxError")throw n}return(t||JSON.stringify)(i)}const ma={transitional:mf,adapter:["xhr","http","fetch"],transformRequest:[function(e,t){const n=t.getContentType()||"",r=n.indexOf("application/json")>-1,s=B.isObject(e);if(s&&B.isHTMLForm(e)&&(e=new FormData(e)),B.isFormData(e))return r?JSON.stringify(bp(e)):e;if(B.isArrayBuffer(e)||B.isBuffer(e)||B.isStream(e)||B.isFile(e)||B.isBlob(e)||B.isReadableStream(e))return e;if(B.isArrayBufferView(e))return e.buffer;if(B.isURLSearchParams(e))return t.setContentType("application/x-www-form-urlencoded;charset=utf-8",!1),e.toString();let a;if(s){const l=Ms(this,"formSerializer");if(n.indexOf("application/x-www-form-urlencoded")>-1)return h0(e,l).toString();if((a=B.isFileList(e))||n.indexOf("multipart/form-data")>-1){const c=Ms(this,"env"),u=c&&c.FormData;return Ql(a?{"files[]":e}:e,u&&new u,l)}}return s||r?(t.setContentType("application/json",!1),_0(e)):e}],transformResponse:[function(e){const t=Ms(this,"transitional")||ma.transitional,n=t&&t.forcedJSONParsing,r=Ms(this,"responseType"),s=r==="json";if(B.isResponse(e)||B.isReadableStream(e))return e;if(e&&B.isString(e)&&(n&&!r||s)){const a=!(t&&t.silentJSONParsing)&&s;try{return JSON.parse(e,Ms(this,"parseReviver"))}catch(l){if(a)throw l.name==="SyntaxError"?Ae.from(l,Ae.ERR_BAD_RESPONSE,this,null,Ms(this,"response")):l}}return e}],timeout:0,xsrfCookieName:"XSRF-TOKEN",xsrfHeaderName:"X-XSRF-TOKEN",maxContentLength:-1,maxBodyLength:-1,env:{FormData:pn.classes.FormData,Blob:pn.classes.Blob},validateStatus:function(e){return e>=200&&e<300},headers:{common:{Accept:"application/json, text/plain, */*","Content-Type":void 0}}};B.forEach(["delete","get","head","post","put","patch","query"],i=>{ma.headers[i]={}});function uc(i,e){const t=this||ma,n=e||t,r=Rn.from(n.headers);let s=n.data;return B.forEach(i,function(a){s=a.call(t,s,r.normalize(),e?e.status:void 0)}),r.normalize(),s}function Tp(i){return!!(i&&i.__CANCEL__)}let _a=class extends Ae{constructor(e,t,n){super(e??"canceled",Ae.ERR_CANCELED,t,n),this.name="CanceledError",this.__CANCEL__=!0}};function wp(i,e,t){const n=t.config.validateStatus;!t.status||!n||n(t.status)?i(t):e(new Ae("Request failed with status code "+t.status,t.status>=400&&t.status<500?Ae.ERR_BAD_REQUEST:Ae.ERR_BAD_RESPONSE,t.config,t.request,t))}function g0(i){const e=/^([-+\w]{1,25}):(?:\/\/)?/.exec(i);return e&&e[1]||""}function v0(i,e){i=i||10;const t=new Array(i),n=new Array(i);let r=0,s=0,o;return e=e!==void 0?e:1e3,function(l){const c=Date.now(),u=n[s];o||(o=c),t[r]=l,n[r]=c;let h=s,d=0;for(;h!==r;)d+=t[h++],h=h%i;if(r=(r+1)%i,r===s&&(s=(s+1)%i),c-o<e)return;const f=u&&c-u;return f?Math.round(d*1e3/f):void 0}}function x0(i,e){let t=0,n=1e3/e,r,s;const o=(c,u=Date.now())=>{t=u,r=null,s&&(clearTimeout(s),s=null),i(...c)};return[(...c)=>{const u=Date.now(),h=u-t;h>=n?o(c,u):(r=c,s||(s=setTimeout(()=>{s=null,o(r)},n-h)))},()=>r&&o(r)]}const Al=(i,e,t=3)=>{let n=0;const r=v0(50,250);return x0(s=>{if(!s||typeof s.loaded!="number")return;const o=s.loaded,a=s.lengthComputable?s.total:void 0,l=a!=null?Math.min(o,a):o,c=Math.max(0,l-n),u=r(c);n=Math.max(n,l);const h={loaded:l,total:a,progress:a?l/a:void 0,bytes:c,rate:u||void 0,estimated:u&&a?(a-l)/u:void 0,event:s,lengthComputable:a!=null,[e?"download":"upload"]:!0};i(h)},t)},md=(i,e)=>{const t=i!=null;return[n=>e[0]({lengthComputable:t,total:i,loaded:n}),e[1]]},_d=i=>(...e)=>B.asap(()=>i(...e)),S0=pn.hasStandardBrowserEnv?((i,e)=>t=>(t=new URL(t,pn.origin),i.protocol===t.protocol&&i.host===t.host&&(e||i.port===t.port)))(new URL(pn.origin),pn.navigator&&/(msie|trident)/i.test(pn.navigator.userAgent)):()=>!0,M0=pn.hasStandardBrowserEnv?{write(i,e,t,n,r,s,o){if(typeof document>"u")return;const a=[`${i}=${encodeURIComponent(e)}`];B.isNumber(t)&&a.push(`expires=${new Date(t).toUTCString()}`),B.isString(n)&&a.push(`path=${n}`),B.isString(r)&&a.push(`domain=${r}`),s===!0&&a.push("secure"),B.isString(o)&&a.push(`SameSite=${o}`),document.cookie=a.join("; ")},read(i){if(typeof document>"u")return null;const e=document.cookie.split(";");for(let t=0;t<e.length;t++){const n=e[t].replace(/^\s+/,""),r=n.indexOf("=");if(r!==-1&&n.slice(0,r)===i)try{return decodeURIComponent(n.slice(r+1))}catch{return n.slice(r+1)}}return null},remove(i){this.write(i,"",Date.now()-864e5,"/")}}:{write(){},read(){return null},remove(){}};function y0(i){return typeof i!="string"?!1:/^([a-z][a-z\d+\-.]*:)?\/\//i.test(i)}function E0(i,e){return e?i.replace(/\/?\/$/,"")+"/"+e.replace(/^\/+/,""):i}const b0=/^https?:(?!\/\/)/i,T0=/[\t\n\r]/g;function w0(i){let e=0;for(;e<i.length&&i.charCodeAt(e)<=32;)e++;return i.slice(e)}function A0(i){return w0(i).replace(T0,"")}function gd(i,e){if(typeof i=="string"&&b0.test(A0(i)))throw new Ae('Invalid URL: missing "//" after protocol',Ae.ERR_INVALID_URL,e)}function Ap(i,e,t,n){gd(e,n);let r=!y0(e);return i&&(r||t===!1)?(gd(i,n),E0(i,e)):e}const vd=i=>i instanceof Rn?{...i}:i;function us(i,e){i=i||{},e=e||{};const t=Object.create(null);Object.defineProperty(t,"hasOwnProperty",{__proto__:null,value:Object.prototype.hasOwnProperty,enumerable:!1,writable:!0,configurable:!0});function n(u,h,d,f){return B.isPlainObject(u)&&B.isPlainObject(h)?B.merge.call({caseless:f},u,h):B.isPlainObject(h)?B.merge({},h):B.isArray(h)?h.slice():h}function r(u,h,d,f){if(B.isUndefined(h)){if(!B.isUndefined(u))return n(void 0,u,d,f)}else return n(u,h,d,f)}function s(u,h){if(!B.isUndefined(h))return n(void 0,h)}function o(u,h){if(B.isUndefined(h)){if(!B.isUndefined(u))return n(void 0,u)}else return n(void 0,h)}function a(u){const h=B.hasOwnProp(e,"transitional")?e.transitional:void 0;if(!B.isUndefined(h))if(B.isPlainObject(h)){if(B.hasOwnProp(h,u))return h[u]}else return;const d=B.hasOwnProp(i,"transitional")?i.transitional:void 0;if(B.isPlainObject(d)&&B.hasOwnProp(d,u))return d[u]}function l(u,h,d){if(B.hasOwnProp(e,d))return n(u,h);if(B.hasOwnProp(i,d))return n(void 0,u)}const c={url:s,method:s,data:s,baseURL:o,transformRequest:o,transformResponse:o,paramsSerializer:o,timeout:o,timeoutMessage:o,withCredentials:o,withXSRFToken:o,adapter:o,responseType:o,xsrfCookieName:o,xsrfHeaderName:o,onUploadProgress:o,onDownloadProgress:o,decompress:o,maxContentLength:o,maxBodyLength:o,beforeRedirect:o,transport:o,httpAgent:o,httpsAgent:o,cancelToken:o,socketPath:o,allowedSocketPaths:o,responseEncoding:o,validateStatus:l,headers:(u,h,d)=>r(vd(u),vd(h),d,!0)};return B.forEach(Object.keys({...i,...e}),function(h){if(h==="__proto__"||h==="constructor"||h==="prototype")return;const d=B.hasOwnProp(c,h)?c[h]:r,f=B.hasOwnProp(i,h)?i[h]:void 0,_=B.hasOwnProp(e,h)?e[h]:void 0,g=d(f,_,h);B.isUndefined(g)&&d!==l||(t[h]=g)}),B.hasOwnProp(e,"validateStatus")&&B.isUndefined(e.validateStatus)&&a("validateStatusUndefinedResolves")===!1&&(B.hasOwnProp(i,"validateStatus")?t.validateStatus=n(void 0,i.validateStatus):delete t.validateStatus),t}const R0=["content-type","content-length"];function C0(i,e,t){if(t!=="content-only"){i.set(e);return}Object.entries(e||{}).forEach(([n,r])=>{R0.includes(n.toLowerCase())&&i.set(n,r)})}const P0=i=>encodeURIComponent(i).replace(/%([0-9A-F]{2})/gi,(e,t)=>String.fromCharCode(parseInt(t,16)));function Rp(i){const e=us({},i),t=d=>B.hasOwnProp(e,d)?e[d]:void 0,n=t("data");let r=t("withXSRFToken");const s=t("xsrfHeaderName"),o=t("xsrfCookieName");let a=t("headers");const l=t("auth"),c=t("baseURL"),u=t("allowAbsoluteUrls"),h=t("url");if(e.headers=a=Rn.from(a),e.url=yp(Ap(c,h,u,e),t("params"),t("paramsSerializer")),l){const d=B.getSafeProp(l,"username")||"",f=B.getSafeProp(l,"password")||"";try{a.set("Authorization","Basic "+btoa(d+":"+(f?P0(f):"")))}catch(_){throw Ae.from(_,Ae.ERR_BAD_OPTION_VALUE,i)}}if(B.isFormData(n)&&(pn.hasStandardBrowserEnv||pn.hasStandardBrowserWebWorkerEnv||B.isReactNative(n)?a.setContentType(void 0):B.isFunction(n.getHeaders)&&C0(a,n.getHeaders(),t("formDataHeaderPolicy"))),pn.hasStandardBrowserEnv&&(B.isFunction(r)&&(r=r(e)),r===!0||r==null&&S0(e.url))){const f=s&&o&&M0.read(o);f&&a.set(s,f)}return e}const L0=typeof XMLHttpRequest<"u",D0=L0&&function(i){return new Promise(function(t,n){const r=Rp(i);let s=r.data;const o=Rn.from(r.headers).normalize();let{responseType:a,onUploadProgress:l,onDownloadProgress:c}=r,u,h,d,f,_;function g(){f&&f(),_&&_(),r.cancelToken&&r.cancelToken.unsubscribe(u),r.signal&&r.signal.removeEventListener("abort",u)}let m=new XMLHttpRequest;m.open(r.method.toUpperCase(),r.url,!0),m.timeout=r.timeout;function p(){if(!m)return;const y=Rn.from("getAllResponseHeaders"in m&&m.getAllResponseHeaders()),w={data:!a||a==="text"||a==="json"?m.responseText:m.response,status:m.status,statusText:m.statusText,headers:y,config:i,request:m};wp(function(v){t(v),g()},function(v){n(v),g()},w),m=null}"onloadend"in m?m.onloadend=p:m.onreadystatechange=function(){!m||m.readyState!==4||m.status===0&&!(m.responseURL&&m.responseURL.startsWith("file:"))||setTimeout(p)},m.onabort=function(){m&&(n(new Ae("Request aborted",Ae.ECONNABORTED,i,m)),g(),m=null)},m.onerror=function(S){const w=S&&S.message?S.message:"Network Error",T=new Ae(w,Ae.ERR_NETWORK,i,m);T.event=S||null,n(T),g(),m=null},m.ontimeout=function(){let S=r.timeout?"timeout of "+r.timeout+"ms exceeded":"timeout exceeded";const w=r.transitional||mf;r.timeoutErrorMessage&&(S=r.timeoutErrorMessage),n(new Ae(S,w.clarifyTimeoutError?Ae.ETIMEDOUT:Ae.ECONNABORTED,i,m)),g(),m=null},s===void 0&&o.setContentType(null),"setRequestHeader"in m&&B.forEach(gp(o),function(S,w){m.setRequestHeader(w,S)}),B.isUndefined(r.withCredentials)||(m.withCredentials=!!r.withCredentials),a&&a!=="json"&&(m.responseType=r.responseType),c&&([d,_]=Al(c,!0),m.addEventListener("progress",d)),l&&m.upload&&([h,f]=Al(l),m.upload.addEventListener("progress",h),m.upload.addEventListener("loadend",f)),(r.cancelToken||r.signal)&&(u=y=>{m&&(n(!y||y.type?new _a(null,i,m):y),m.abort(),g(),m=null)},r.cancelToken&&r.cancelToken.subscribe(u),r.signal&&(r.signal.aborted?u():r.signal.addEventListener("abort",u)));const x=g0(r.url);if(x&&!pn.protocols.includes(x)){n(new Ae("Unsupported protocol "+x+":",Ae.ERR_BAD_REQUEST,i)),g();return}m.send(s||null)})},I0=(i,e)=>{if(i=i?i.filter(Boolean):[],!e&&!i.length)return;const t=new AbortController;let n=!1;const r=function(l){if(!n){n=!0,o();const c=l instanceof Error?l:this.reason;t.abort(c instanceof Ae?c:new _a(c instanceof Error?c.message:c))}};let s=e&&setTimeout(()=>{s=null,r(new Ae(`timeout of ${e}ms exceeded`,Ae.ETIMEDOUT))},e);const o=()=>{i&&(s&&clearTimeout(s),s=null,i.forEach(l=>{l.unsubscribe?l.unsubscribe(r):l.removeEventListener("abort",r)}),i=null)};i.forEach(l=>l.addEventListener("abort",r,{once:!0}));const{signal:a}=t;return a.unsubscribe=()=>B.asap(o),a},N0=function*(i,e){let t=i.byteLength;if(t<e){yield i;return}let n=0,r;for(;n<t;)r=n+e,yield i.slice(n,r),n=r},O0=async function*(i,e){for await(const t of U0(i))yield*N0(t,e)},U0=async function*(i){if(i[Symbol.asyncIterator]){yield*i;return}const e=i.getReader();try{for(;;){const{done:t,value:n}=await e.read();if(t)break;yield n}}finally{await e.cancel()}},xd=(i,e,t,n)=>{const r=O0(i,e);let s=0,o,a=l=>{o||(o=!0,n&&n(l))};return new ReadableStream({async pull(l){try{const{done:c,value:u}=await r.next();if(c){a(),l.close();return}let h=u.byteLength;if(t){let d=s+=h;t(d)}l.enqueue(new Uint8Array(u))}catch(c){throw a(c),c}},cancel(l){return a(l),r.return()}},{highWaterMark:2})},Rl=i=>i>=48&&i<=57||i>=65&&i<=70||i>=97&&i<=102,F0=(i,e,t)=>e+2<t&&Rl(i.charCodeAt(e+1))&&Rl(i.charCodeAt(e+2));function B0(i){if(!i||typeof i!="string"||!i.startsWith("data:"))return 0;const e=i.indexOf(",");if(e<0)return 0;const t=i.slice(5,e),n=i.slice(e+1);if(/;base64/i.test(t)){let o=n.length;const a=n.length;for(let f=0;f<a;f++)if(n.charCodeAt(f)===37&&f+2<a){const _=n.charCodeAt(f+1),g=n.charCodeAt(f+2);Rl(_)&&Rl(g)&&(o-=2,f+=2)}let l=0,c=a-1;const u=f=>f>=2&&n.charCodeAt(f-2)===37&&n.charCodeAt(f-1)===51&&(n.charCodeAt(f)===68||n.charCodeAt(f)===100);c>=0&&(n.charCodeAt(c)===61?(l++,c--):u(c)&&(l++,c-=3)),l===1&&c>=0&&(n.charCodeAt(c)===61||u(c))&&l++;const d=Math.floor(o/4)*3-(l||0);return d>0?d:0}let s=0;for(let o=0,a=n.length;o<a;o++){const l=n.charCodeAt(o);if(l===37&&F0(n,o,a))s+=1,o+=2;else if(l<128)s+=1;else if(l<2048)s+=2;else if(l>=55296&&l<=56319&&o+1<a){const c=n.charCodeAt(o+1);c>=56320&&c<=57343?(s+=4,o++):s+=3}else s+=3}return s}const gf="1.18.1",Sd=64*1024,{isFunction:ba}=B,k0=i=>encodeURIComponent(i).replace(/%([0-9A-F]{2})/gi,(e,t)=>String.fromCharCode(parseInt(t,16))),Md=i=>{if(!B.isString(i))return i;try{return decodeURIComponent(i)}catch{return i}},yd=(i,...e)=>{try{return!!i(...e)}catch{return!1}},z0=i=>{const e=i.indexOf("://");let t=i;return e!==-1&&(t=t.slice(e+3)),t.includes("@")||t.includes(":")},H0=i=>{const e=B.global!==void 0&&B.global!==null?B.global:globalThis,{ReadableStream:t,TextEncoder:n}=e;i=B.merge.call({skipUndefined:!0},{Request:e.Request,Response:e.Response},i);const{fetch:r,Request:s,Response:o}=i,a=r?ba(r):typeof fetch=="function",l=ba(s),c=ba(o);if(!a)return!1;const u=a&&ba(t),h=a&&(typeof n=="function"?(p=>x=>p.encode(x))(new n):async p=>new Uint8Array(await new s(p).arrayBuffer())),d=l&&u&&yd(()=>{let p=!1;const x=new s(pn.origin,{body:new t,method:"POST",get duplex(){return p=!0,"half"}}),y=x.headers.has("Content-Type");return x.body!=null&&x.body.cancel(),p&&!y}),f=c&&u&&yd(()=>B.isReadableStream(new o("").body)),_={stream:f&&(p=>p.body)};a&&["text","arrayBuffer","blob","formData","stream"].forEach(p=>{!_[p]&&(_[p]=(x,y)=>{let S=x&&x[p];if(S)return S.call(x);throw new Ae(`Response type '${p}' is not supported`,Ae.ERR_NOT_SUPPORT,y)})});const g=async p=>{if(p==null)return 0;if(B.isBlob(p))return p.size;if(B.isSpecCompliantForm(p))return(await new s(pn.origin,{method:"POST",body:p}).arrayBuffer()).byteLength;if(B.isArrayBufferView(p)||B.isArrayBuffer(p))return p.byteLength;if(B.isURLSearchParams(p)&&(p=p+""),B.isString(p))return(await h(p)).byteLength},m=async(p,x)=>{const y=B.toFiniteNumber(p.getContentLength());return y??g(x)};return async p=>{let{url:x,method:y,data:S,signal:w,cancelToken:T,timeout:v,onDownloadProgress:E,onUploadProgress:P,responseType:R,headers:I,withCredentials:N="same-origin",fetchOptions:X,maxContentLength:L,maxBodyLength:H}=Rp(p);const k=B.isNumber(L)&&L>-1,U=B.isNumber(H)&&H>-1,ne=ae=>B.hasOwnProp(p,ae)?p[ae]:void 0;let V=r||fetch;R=R?(R+"").toLowerCase():"text";let C=I0([w,T&&T.toAbortSignal()],v),J=null;const _e=C&&C.unsubscribe&&(()=>{C.unsubscribe()});let Ne,$=null;const pe=()=>new Ae("Request body larger than maxBodyLength limit",Ae.ERR_BAD_REQUEST,p,J);try{let ae;const Me=ne("auth");if(Me){const Te=B.getSafeProp(Me,"username")||"",q=B.getSafeProp(Me,"password")||"";ae={username:Te,password:q}}if(z0(x)){const Te=new URL(x,pn.origin);if(!ae&&(Te.username||Te.password)){const q=Md(Te.username),Xe=Md(Te.password);ae={username:q,password:Xe}}(Te.username||Te.password)&&(Te.username="",Te.password="",x=Te.href)}if(ae&&(I.delete("authorization"),I.set("Authorization","Basic "+btoa(k0((ae.username||"")+":"+(ae.password||""))))),k&&typeof x=="string"&&x.startsWith("data:")&&B0(x)>L)throw new Ae("maxContentLength size of "+L+" exceeded",Ae.ERR_BAD_RESPONSE,p,J);if(U&&y!=="get"&&y!=="head"){const Te=await g(S);if(typeof Te=="number"&&isFinite(Te)&&(Ne=Te,Te>H))throw pe()}const fe=U&&(B.isReadableStream(S)||B.isStream(S)),Oe=(Te,q,Xe)=>xd(Te,Sd,pt=>{if(U&&pt>H)throw $=pe();q&&q(pt)},Xe);if(d&&y!=="get"&&y!=="head"&&(P||fe)){if(Ne=Ne??await m(I,S),Ne!==0||fe){let Te=new s(x,{method:"POST",body:S,duplex:"half"}),q;if(B.isFormData(S)&&(q=Te.headers.get("content-type"))&&I.setContentType(q),Te.body){const[Xe,pt]=P&&md(Ne,Al(_d(P)))||[];S=Oe(Te.body,Xe,pt)}}}else if(fe&&!l&&u&&y!=="get"&&y!=="head")S=Oe(S);else if(fe&&l&&!d&&y!=="get"&&y!=="head")throw new Ae("Stream request bodies are not supported by the current fetch implementation",Ae.ERR_NOT_SUPPORT,p,J);B.isString(N)||(N=N?"include":"omit");const it=l&&"credentials"in s.prototype;if(B.isFormData(S)){const Te=I.getContentType();Te&&/^multipart\/form-data/i.test(Te)&&!/boundary=/i.test(Te)&&I.delete("content-type")}I.set("User-Agent","axios/"+gf,!1);const Le={...X,signal:C,method:y.toUpperCase(),headers:gp(I.normalize()),body:S,duplex:"half",credentials:it?N:void 0};J=l&&new s(x,Le);let Ve=await(l?V(J,X):V(x,Le));const Ue=Rn.from(Ve.headers);if(k){const Te=B.toFiniteNumber(Ue.getContentLength());if(Te!=null&&Te>L)throw new Ae("maxContentLength size of "+L+" exceeded",Ae.ERR_BAD_RESPONSE,p,J)}const Re=f&&(R==="stream"||R==="response");if(f&&Ve.body&&(E||k||Re&&_e)){const Te={};["status","statusText","headers"].forEach(_t=>{Te[_t]=Ve[_t]});const q=B.toFiniteNumber(Ue.getContentLength()),[Xe,pt]=E&&md(q,Al(_d(E),!0))||[];let ht=0;const Qe=_t=>{if(k&&(ht=_t,ht>L))throw new Ae("maxContentLength size of "+L+" exceeded",Ae.ERR_BAD_RESPONSE,p,J);Xe&&Xe(_t)};Ve=new o(xd(Ve.body,Sd,Qe,()=>{pt&&pt(),_e&&_e()}),Te)}R=R||"text";let qe=await _[B.findKey(_,R)||"text"](Ve,p);if(k&&!f&&!Re){let Te;if(qe!=null&&(typeof qe.byteLength=="number"?Te=qe.byteLength:typeof qe.size=="number"?Te=qe.size:typeof qe=="string"&&(Te=typeof n=="function"?new n().encode(qe).byteLength:qe.length)),typeof Te=="number"&&Te>L)throw new Ae("maxContentLength size of "+L+" exceeded",Ae.ERR_BAD_RESPONSE,p,J)}return!Re&&_e&&_e(),await new Promise((Te,q)=>{wp(Te,q,{data:qe,headers:Rn.from(Ve.headers),status:Ve.status,statusText:Ve.statusText,config:p,request:J})})}catch(ae){if(_e&&_e(),C&&C.aborted&&C.reason instanceof Ae){const Me=C.reason;throw Me.config=p,J&&(Me.request=J),ae!==Me&&Object.defineProperty(Me,"cause",{__proto__:null,value:ae,writable:!0,enumerable:!1,configurable:!0}),Me}if($)throw J&&!$.request&&($.request=J),$;if(ae instanceof Ae)throw J&&!ae.request&&(ae.request=J),ae;if(ae&&ae.name==="TypeError"&&/Load failed|fetch/i.test(ae.message)){const Me=new Ae("Network Error",Ae.ERR_NETWORK,p,J,ae&&ae.response);throw Object.defineProperty(Me,"cause",{__proto__:null,value:ae.cause||ae,writable:!0,enumerable:!1,configurable:!0}),Me}throw Ae.from(ae,ae&&ae.code,p,J,ae&&ae.response)}}},G0=new Map,Cp=i=>{let e=i&&i.env||{};const{fetch:t,Request:n,Response:r}=e,s=[n,r,t];let o=s.length,a=o,l,c,u=G0;for(;a--;)l=s[a],c=u.get(l),c===void 0&&u.set(l,c=a?new Map:H0(e)),u=c;return c};Cp();const vf={http:t0,xhr:D0,fetch:{get:Cp}};B.forEach(vf,(i,e)=>{if(i){try{Object.defineProperty(i,"name",{__proto__:null,value:e})}catch{}Object.defineProperty(i,"adapterName",{__proto__:null,value:e})}});const Ed=i=>`- ${i}`,V0=i=>B.isFunction(i)||i===null||i===!1;function W0(i,e){i=B.isArray(i)?i:[i];const{length:t}=i;let n,r;const s={};for(let o=0;o<t;o++){n=i[o];let a;if(r=n,!V0(n)&&(r=vf[(a=String(n)).toLowerCase()],r===void 0))throw new Ae(`Unknown adapter '${a}'`);if(r&&(B.isFunction(r)||(r=r.get(e))))break;s[a||"#"+o]=r}if(!r){const o=Object.entries(s).map(([l,c])=>`adapter ${l} `+(c===!1?"is not supported by the environment":"is not available in the build"));let a=t?o.length>1?`since :
`+o.map(Ed).join(`
`):" "+Ed(o[0]):"as no adapter specified";throw new Ae("There is no suitable adapter to dispatch the request "+a,Ae.ERR_NOT_SUPPORT)}return r}const Pp={getAdapter:W0,adapters:vf};function fc(i){if(i.cancelToken&&i.cancelToken.throwIfRequested(),i.signal&&i.signal.aborted)throw new _a(null,i)}function bd(i){return fc(i),i.headers=Rn.from(i.headers),i.data=uc.call(i,i.transformRequest),["post","put","patch"].indexOf(i.method)!==-1&&i.headers.setContentType("application/x-www-form-urlencoded",!1),Pp.getAdapter(i.adapter||ma.adapter,i)(i).then(function(n){fc(i),i.response=n;try{n.data=uc.call(i,i.transformResponse,n)}finally{delete i.response}return n.headers=Rn.from(n.headers),n},function(n){if(!Tp(n)&&(fc(i),n&&n.response)){i.response=n.response;try{n.response.data=uc.call(i,i.transformResponse,n.response)}finally{delete i.response}n.response.headers=Rn.from(n.response.headers)}return Promise.reject(n)})}const jl={};["object","boolean","number","function","string","symbol"].forEach((i,e)=>{jl[i]=function(n){return typeof n===i||"a"+(e<1?"n ":" ")+i}});const Td={};jl.transitional=function(e,t,n){function r(s,o){return"[Axios v"+gf+"] Transitional option '"+s+"'"+o+(n?". "+n:"")}return(s,o,a)=>{if(e===!1)throw new Ae(r(o," has been removed"+(t?" in "+t:"")),Ae.ERR_DEPRECATED);return t&&!Td[o]&&(Td[o]=!0,console.warn(r(o," has been deprecated since v"+t+" and will be removed in the near future"))),e?e(s,o,a):!0}};jl.spelling=function(e){return(t,n)=>(console.warn(`${n} is likely a misspelling of ${e}`),!0)};function X0(i,e,t){if(typeof i!="object"||i===null)throw new Ae("options must be an object",Ae.ERR_BAD_OPTION_VALUE);const n=Object.keys(i);let r=n.length;for(;r-- >0;){const s=n[r],o=Object.prototype.hasOwnProperty.call(e,s)?e[s]:void 0;if(o){const a=i[s],l=a===void 0||o(a,s,i);if(l!==!0)throw new Ae("option "+s+" must be "+l,Ae.ERR_BAD_OPTION_VALUE);continue}if(t!==!0)throw new Ae("Unknown option "+s,Ae.ERR_BAD_OPTION)}}const cl={assertOptions:X0,validators:jl},Mn=cl.validators;let es=class{constructor(e){this.defaults=e||{},this.interceptors={request:new hd,response:new hd}}async request(e,t){try{return await this._request(e,t)}catch(n){if(n instanceof Error){let r={};Error.captureStackTrace?Error.captureStackTrace(r):r=new Error;const s=(()=>{if(!r.stack)return"";const o=r.stack.indexOf(`
`);return o===-1?"":r.stack.slice(o+1)})();try{if(!n.stack)n.stack=s;else if(s){const o=s.indexOf(`
`),a=o===-1?-1:s.indexOf(`
`,o+1),l=a===-1?"":s.slice(a+1);String(n.stack).endsWith(l)||(n.stack+=`
`+s)}}catch{}}throw n}}_request(e,t){typeof e=="string"?(t=t||{},t.url=e):t=e||{},t=us(this.defaults,t);const{transitional:n,paramsSerializer:r,headers:s}=t;n!==void 0&&cl.assertOptions(n,{silentJSONParsing:Mn.transitional(Mn.boolean),forcedJSONParsing:Mn.transitional(Mn.boolean),clarifyTimeoutError:Mn.transitional(Mn.boolean),legacyInterceptorReqResOrdering:Mn.transitional(Mn.boolean),advertiseZstdAcceptEncoding:Mn.transitional(Mn.boolean),validateStatusUndefinedResolves:Mn.transitional(Mn.boolean)},!1),r!=null&&(B.isFunction(r)?t.paramsSerializer={serialize:r}:cl.assertOptions(r,{encode:Mn.function,serialize:Mn.function},!0)),t.allowAbsoluteUrls!==void 0||(this.defaults.allowAbsoluteUrls!==void 0?t.allowAbsoluteUrls=this.defaults.allowAbsoluteUrls:t.allowAbsoluteUrls=!0),cl.assertOptions(t,{baseUrl:Mn.spelling("baseURL"),withXsrfToken:Mn.spelling("withXSRFToken")},!0),t.method=(t.method||this.defaults.method||"get").toLowerCase();let o=s&&B.merge(s.common,s[t.method]);s&&B.forEach(["delete","get","head","post","put","patch","query","common"],_=>{delete s[_]}),t.headers=Rn.concat(o,s);const a=[];let l=!0;this.interceptors.request.forEach(function(g){if(typeof g.runWhen=="function"&&g.runWhen(t)===!1)return;l=l&&g.synchronous;const m=t.transitional||mf;m&&m.legacyInterceptorReqResOrdering?a.unshift(g.fulfilled,g.rejected):a.push(g.fulfilled,g.rejected)});const c=[];this.interceptors.response.forEach(function(g){c.push(g.fulfilled,g.rejected)});let u,h=0,d;if(!l){const _=[bd.bind(this),void 0];for(_.unshift(...a),_.push(...c),d=_.length,u=Promise.resolve(t);h<d;)u=u.then(_[h++],_[h++]);return u}d=a.length;let f=t;for(;h<d;){const _=a[h++],g=a[h++];try{f=_(f)}catch(m){g.call(this,m);break}}try{u=bd.call(this,f)}catch(_){return Promise.reject(_)}for(h=0,d=c.length;h<d;)u=u.then(c[h++],c[h++]);return u}getUri(e){e=us(this.defaults,e);const t=Ap(e.baseURL,e.url,e.allowAbsoluteUrls,e);return yp(t,e.params,e.paramsSerializer)}};B.forEach(["delete","get","head","options"],function(e){es.prototype[e]=function(t,n){return this.request(us(n||{},{method:e,url:t,data:n&&B.hasOwnProp(n,"data")?n.data:void 0}))}});B.forEach(["post","put","patch","query"],function(e){function t(n){return function(s,o,a){return this.request(us(a||{},{method:e,headers:n?{"Content-Type":"multipart/form-data"}:{},url:s,data:o}))}}es.prototype[e]=t(),e!=="query"&&(es.prototype[e+"Form"]=t(!0))});let q0=class Lp{constructor(e){if(typeof e!="function")throw new TypeError("executor must be a function.");let t;this.promise=new Promise(function(s){t=s});const n=this;this.promise.then(r=>{if(!n._listeners)return;let s=n._listeners.length;for(;s-- >0;)n._listeners[s](r);n._listeners=null}),this.promise.then=r=>{let s;const o=new Promise(a=>{n.subscribe(a),s=a}).then(r);return o.cancel=function(){n.unsubscribe(s)},o},e(function(s,o,a){n.reason||(n.reason=new _a(s,o,a),t(n.reason))})}throwIfRequested(){if(this.reason)throw this.reason}subscribe(e){if(this.reason){e(this.reason);return}this._listeners?this._listeners.push(e):this._listeners=[e]}unsubscribe(e){if(!this._listeners)return;const t=this._listeners.indexOf(e);t!==-1&&this._listeners.splice(t,1)}toAbortSignal(){const e=new AbortController,t=n=>{e.abort(n)};return this.subscribe(t),e.signal.unsubscribe=()=>this.unsubscribe(t),e.signal}static source(){let e;return{token:new Lp(function(r){e=r}),cancel:e}}};function Y0(i){return function(t){return i.apply(null,t)}}function $0(i){return B.isObject(i)&&i.isAxiosError===!0}const tu={Continue:100,SwitchingProtocols:101,Processing:102,EarlyHints:103,Ok:200,Created:201,Accepted:202,NonAuthoritativeInformation:203,NoContent:204,ResetContent:205,PartialContent:206,MultiStatus:207,AlreadyReported:208,ImUsed:226,MultipleChoices:300,MovedPermanently:301,Found:302,SeeOther:303,NotModified:304,UseProxy:305,Unused:306,TemporaryRedirect:307,PermanentRedirect:308,BadRequest:400,Unauthorized:401,PaymentRequired:402,Forbidden:403,NotFound:404,MethodNotAllowed:405,NotAcceptable:406,ProxyAuthenticationRequired:407,RequestTimeout:408,Conflict:409,Gone:410,LengthRequired:411,PreconditionFailed:412,PayloadTooLarge:413,UriTooLong:414,UnsupportedMediaType:415,RangeNotSatisfiable:416,ExpectationFailed:417,ImATeapot:418,MisdirectedRequest:421,UnprocessableEntity:422,Locked:423,FailedDependency:424,TooEarly:425,UpgradeRequired:426,PreconditionRequired:428,TooManyRequests:429,RequestHeaderFieldsTooLarge:431,UnavailableForLegalReasons:451,InternalServerError:500,NotImplemented:501,BadGateway:502,ServiceUnavailable:503,GatewayTimeout:504,HttpVersionNotSupported:505,VariantAlsoNegotiates:506,InsufficientStorage:507,LoopDetected:508,NotExtended:510,NetworkAuthenticationRequired:511,WebServerIsDown:521,ConnectionTimedOut:522,OriginIsUnreachable:523,TimeoutOccurred:524,SslHandshakeFailed:525,InvalidSslCertificate:526};Object.entries(tu).forEach(([i,e])=>{tu[e]=i});function Dp(i){const e=new es(i),t=lp(es.prototype.request,e);return B.extend(t,es.prototype,e,{allOwnKeys:!0}),B.extend(t,e,null,{allOwnKeys:!0}),t.create=function(r){return Dp(us(i,r))},t}const qt=Dp(ma);qt.Axios=es;qt.CanceledError=_a;qt.CancelToken=q0;qt.isCancel=Tp;qt.VERSION=gf;qt.toFormData=Ql;qt.AxiosError=Ae;qt.Cancel=qt.CanceledError;qt.all=function(e){return Promise.all(e)};qt.spread=Y0;qt.isAxiosError=$0;qt.mergeConfig=us;qt.AxiosHeaders=Rn;qt.formToJSON=i=>bp(B.isHTMLForm(i)?new FormData(i):i);qt.getAdapter=Pp.getAdapter;qt.HttpStatusCode=tu;qt.default=qt;const{Axios:Hw,AxiosError:Gw,CanceledError:Vw,isCancel:Ww,CancelToken:Xw,VERSION:qw,all:Yw,Cancel:$w,isAxiosError:Kw,spread:Zw,toFormData:Jw,AxiosHeaders:Qw,HttpStatusCode:jw,formToJSON:eA,getAdapter:tA,mergeConfig:nA,create:iA}=qt;window.axios=qt;window.axios.defaults.headers.common["X-Requested-With"]="XMLHttpRequest";function K0(){const i=document.getElementById("roi-traffic"),e=document.getElementById("roi-conversion"),t=document.getElementById("roi-order-value"),n=document.getElementById("val-traffic"),r=document.getElementById("val-conversion"),s=document.getElementById("val-order-value"),o=document.getElementById("roi-current-revenue"),a=document.getElementById("roi-projected-revenue"),l=document.getElementById("roi-uplift");if(!i||!e||!t)return;function c(){const u=parseInt(i.value),h=parseFloat(e.value),d=parseInt(t.value);n&&(n.textContent=u.toLocaleString()),r&&(r.textContent=h.toFixed(1)+"%"),s&&(s.textContent="$"+d);const f=u*(h/100)*d,_=Math.min(10,h*1.45),g=u*(_/100)*d,m=g-f;o&&(o.textContent="$"+Math.round(f).toLocaleString()),a&&(a.textContent="$"+Math.round(g).toLocaleString()),l&&(l.textContent="+$"+Math.round(m).toLocaleString());const p=document.getElementById("chart-bar-current"),x=document.getElementById("chart-bar-projected");if(p&&x){const y=Math.max(f,g)||1,S=f/y*100,w=g/y*100;p.style.height=`${S}%`,x.style.height=`${w}%`}}i.addEventListener("input",c),e.addEventListener("input",c),t.addEventListener("input",c),c()}function Z0(){const i=document.getElementById("live-visits"),e=document.getElementById("live-load"),t=document.getElementById("live-conversions");!i&&!e&&!t||setInterval(()=>{if(i){let n=parseInt(i.textContent.replace(/,/g,""));n+=Math.floor(Math.random()*5)+1,i.textContent=n.toLocaleString()}if(t){let n=parseInt(t.textContent.replace(/,/g,""));n+=Math.random()>.7?1:0,t.textContent=n.toLocaleString()}if(e){let n=420+Math.floor(Math.random()*40)-20;e.textContent=n+"ms"}},2e3)}function J0(){const i=document.querySelectorAll(".eco-node"),e=document.getElementById("eco-details-title"),t=document.getElementById("eco-details-desc");!i.length||!e||!t||i.forEach(n=>{n.addEventListener("click",()=>{i.forEach(o=>{o.classList.remove("border-neon-cyan","shadow-neon-cyan"),o.classList.add("border-slate-800")}),n.classList.add("border-neon-cyan","shadow-neon-cyan"),n.classList.remove("border-slate-800");const r=n.getAttribute("data-name"),s=n.getAttribute("data-desc");e.textContent=r,t.textContent=s})})}document.addEventListener("DOMContentLoaded",()=>{K0(),Z0(),J0()});var wd="1.3.32";function Ip(i,e,t){return Math.max(i,Math.min(e,t))}function Q0(i,e,t){return(1-t)*i+t*e}function j0(i,e,t,n){return Q0(i,e,1-Math.exp(-t*n))}function Ad(i,e){return(i%e+e)%e}const ev=.05;var tv=class{constructor(){Ie(this,"isRunning",!1);Ie(this,"value",0);Ie(this,"from",0);Ie(this,"to",0);Ie(this,"currentTime",0);Ie(this,"lerp");Ie(this,"duration");Ie(this,"easing");Ie(this,"onUpdate")}advance(i){var t;if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=i;const n=Ip(0,this.currentTime/this.duration,1);e=n>=1;const r=e?1:this.easing(n);this.value=this.from+(this.to-this.from)*r}else this.lerp?(this.value=j0(this.value,this.to,this.lerp*60,i),Math.abs(this.to-this.value)<ev&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),(t=this.onUpdate)==null||t.call(this,this.value,e)}stop(){this.isRunning=!1}fromTo(i,e,{lerp:t,duration:n,easing:r,onStart:s,onUpdate:o}){this.from=this.value=i,this.to=e,this.lerp=t,this.duration=n,this.easing=r,this.currentTime=0,this.isRunning=!0,s==null||s(),this.onUpdate=o}};function nv(i,e){let t;return function(...n){clearTimeout(t),t=setTimeout(()=>{t=void 0,i.apply(this,n)},e)}}var iv=class{constructor(i,e,{autoResize:t=!0,debounce:n=250}={}){Ie(this,"wrapper");Ie(this,"content");Ie(this,"width",0);Ie(this,"height",0);Ie(this,"scrollHeight",0);Ie(this,"scrollWidth",0);Ie(this,"debouncedResize");Ie(this,"wrapperResizeObserver");Ie(this,"contentResizeObserver");Ie(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});Ie(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});Ie(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=i,this.content=e,t&&(this.debouncedResize=nv(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){var i,e;(i=this.wrapperResizeObserver)==null||i.disconnect(),(e=this.contentResizeObserver)==null||e.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},Np=class{constructor(){Ie(this,"events",{})}emit(i,...e){var n;const t=this.events[i]||[];for(let r=0,s=t.length;r<s;r++)(n=t[r])==null||n.call(t,...e)}on(i,e){return this.events[i]?this.events[i].push(e):this.events[i]=[e],()=>{var t;this.events[i]=(t=this.events[i])==null?void 0:t.filter(n=>e!==n)}}off(i,e){var t;this.events[i]=(t=this.events[i])==null?void 0:t.filter(n=>e!==n)}destroy(){this.events={}}};const Rd=40,rv=.875,sv=new Set(["button","checkbox","image","reset","submit"]);function ov(i,e){return i instanceof HTMLElement?i.matches("button, summary")||i instanceof HTMLInputElement&&sv.has(i.type)?e===" ":i.isContentEditable||i.matches("input, textarea, select, video, audio, embed, object")||i.localName.includes("-")&&!i.shadowRoot:!1}function av({key:i,shiftKey:e},t,n,r){if(e&&i!==" ")return;const s=t*rv;if(i==="ArrowUp")return{deltaX:0,deltaY:-40};if(i==="ArrowDown")return{deltaX:0,deltaY:Rd};if(i==="ArrowLeft")return{deltaX:-40,deltaY:0};if(i==="ArrowRight")return{deltaX:Rd,deltaY:0};if(i==="PageUp")return{deltaX:0,deltaY:-s};if(i==="PageDown")return{deltaX:0,deltaY:s};if(i===" ")return{deltaX:0,deltaY:e?-s:s};if(i==="Home")return{deltaX:0,deltaY:-n};if(i==="End")return{deltaX:0,deltaY:r-n}}const lv=100/6,dr={passive:!1};function Cd(i,e){return i===1?lv:i===2?e:1}var cv=class{constructor(i,e={wheelMultiplier:1,touchMultiplier:1}){Ie(this,"element");Ie(this,"options");Ie(this,"touchStart",{x:0,y:0});Ie(this,"lastDelta",{x:0,y:0});Ie(this,"window",{width:0,height:0});Ie(this,"emitter",new Np);Ie(this,"onTouchStart",i=>{const{clientX:e,clientY:t}=i.targetTouches?i.targetTouches[0]:i;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:i})});Ie(this,"onTouchMove",i=>{const{clientX:e,clientY:t}=i.targetTouches?i.targetTouches[0]:i,n=-(e-this.touchStart.x)*this.options.touchMultiplier,r=-(t-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:n,y:r},this.emitter.emit("scroll",{deltaX:n,deltaY:r,event:i})});Ie(this,"onTouchEnd",i=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:i})});Ie(this,"onWheel",i=>{const{deltaMode:e}=i;let{deltaX:t,deltaY:n}=i;const r=Cd(e,this.window.width),s=Cd(e,this.window.height);t*=r,n*=s,t*=this.options.wheelMultiplier,n*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:t,deltaY:n,event:i})});Ie(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=i,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,dr),this.element.addEventListener("touchstart",this.onTouchStart,dr),this.element.addEventListener("touchmove",this.onTouchMove,dr),this.element.addEventListener("touchend",this.onTouchEnd,dr)}on(i,e){return this.emitter.on(i,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,dr),this.element.removeEventListener("touchstart",this.onTouchStart,dr),this.element.removeEventListener("touchmove",this.onTouchMove,dr),this.element.removeEventListener("touchend",this.onTouchEnd,dr)}};const Pd=i=>Math.min(1,1.001-2**(-10*i)),xo=new WeakMap;var uv=class Op{constructor({wrapper:e=window,content:t=document.documentElement,eventsTarget:n=e,smoothWheel:r=!0,syncTouch:s=!1,syncTouchLerp:o=.075,touchInertiaExponent:a=1.7,duration:l,easing:c,lerp:u=.1,infinite:h=!1,orientation:d="vertical",gestureOrientation:f=d==="horizontal"?"both":"vertical",touchMultiplier:_=1,wheelMultiplier:g=1,autoResize:m=!0,prevent:p,virtualScroll:x,overscroll:y=!0,autoRaf:S=!1,anchors:w=!1,autoToggle:T=!1,allowNestedScroll:v=!1,__experimental__naiveDimensions:E=!1,naiveDimensions:P=E,stopInertiaOnNavigate:R=!1,respectReducedMotion:I=!0,smoothKeyboard:N=!1}={}){Ie(this,"_isScrolling",!1);Ie(this,"_isStopped",!1);Ie(this,"_isLocked",!1);Ie(this,"_isManuallyLocked",!1);Ie(this,"_preventNextNativeScrollEvent",!1);Ie(this,"_resetVelocityTimeout",null);Ie(this,"_rafId",null);Ie(this,"_isDraggingSelection",!1);Ie(this,"_pressedNode",null);Ie(this,"nestedInstances",new Set);Ie(this,"_nestedSweepFrame",0);Ie(this,"_adopter",null);Ie(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));Ie(this,"isTouching");Ie(this,"isIos");Ie(this,"time",0);Ie(this,"userData",{});Ie(this,"lastVelocity",0);Ie(this,"velocity",0);Ie(this,"direction",0);Ie(this,"options");Ie(this,"targetScroll");Ie(this,"animatedScroll");Ie(this,"animate",new tv);Ie(this,"emitter",new Np);Ie(this,"dimensions");Ie(this,"virtualScroll");Ie(this,"onScrollEnd",e=>{e instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&e.stopPropagation()});Ie(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});Ie(this,"onTransitionEnd",e=>{var t;(t=e.propertyName)!=null&&t.includes("overflow")&&e.target===this.rootElement&&this.checkOverflow()});Ie(this,"onClick",e=>{const t=e.composedPath().flatMap(r=>{if(!(r instanceof HTMLAnchorElement&&r.href))return[];try{return[new URL(r.href)]}catch{return[]}}),n=new URL(window.location.href);if(this.options.anchors){const r=t.find(s=>n.host===s.host&&n.pathname===s.pathname&&s.hash);if(r){const s=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:o}=r,a=document.getElementById(o.slice(1))?o:o.replace(/(?:%[\da-f]{2})+/gi,l=>{try{return decodeURIComponent(l)}catch{return l}});this.scrollTo(a,s);return}}if(this.options.stopInertiaOnNavigate&&t.some(r=>n.host===r.host&&n.pathname!==r.pathname)){this.internalReset();return}});Ie(this,"onPointerDown",e=>{e.button===1&&this.internalReset()});Ie(this,"onPress",e=>{e.target instanceof Node&&(this._pressedNode=new WeakRef(e.target))});Ie(this,"onKeyDownCapture",()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)});Ie(this,"onKeyDown",e=>{var s;if(e.defaultPrevented||e.isComposing||e.ctrlKey||e.altKey||e.metaKey)return;let t=e.composedPath();if(ov(t[0],e.key))return;const n=(s=this._pressedNode)==null?void 0:s.deref();if(t[0]===document.body&&(n!=null&&n.isConnected)){t=[];for(let o=n;o;o=o.parentNode??o.host??null)t.push(o)}if(!t.includes(this.rootElement)||this.prefersReducedMotion)return;const r=av(e,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?Ad(this.targetScroll,this.limit):this.targetScroll,this.limit);r&&this.onVirtualScroll({...r,event:e},t)});Ie(this,"onVirtualScroll",(e,t=e.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(e)===!1)return;const{deltaX:n,deltaY:r,event:s}=e;if(this.emitter.emit("virtual-scroll",{deltaX:n,deltaY:r,event:s}),s.ctrlKey||s.lenisStopPropagation)return;const o=s.type.includes("touch"),a=s.type.includes("wheel"),l=s.type==="keydown";if(o&&this.isIos&&(s.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(s)),this._isDraggingSelection)){s.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=s.type==="touchstart"||s.type==="touchmove";const c=n===0&&r===0;if(this.options.syncTouch&&o&&s.type==="touchstart"&&c&&!this.isStopped&&!this.isLocked){this.internalReset();return}const u=this.options.gestureOrientation==="vertical"&&r===0||this.options.gestureOrientation==="horizontal"&&n===0,h=this.options.allowNestedScroll==="smooth";if(c||u&&!h)return;const d=Math.abs(n)>=Math.abs(r)?"horizontal":"vertical";if(this._adopter&&d!==(this.isHorizontal?"horizontal":"vertical"))return;const f=t.slice(0,t.indexOf(this.rootElement)),_=this.options.prevent,g=T=>{var v,E,P,R,I,N;return typeof _=="function"&&(_==null?void 0:_(T))||((v=T.hasAttribute)==null?void 0:v.call(T,"data-lenis-prevent"))||d==="vertical"&&((E=T.hasAttribute)==null?void 0:E.call(T,"data-lenis-prevent-vertical"))||d==="horizontal"&&((P=T.hasAttribute)==null?void 0:P.call(T,"data-lenis-prevent-horizontal"))||o&&((R=T.hasAttribute)==null?void 0:R.call(T,"data-lenis-prevent-touch"))||a&&((I=T.hasAttribute)==null?void 0:I.call(T,"data-lenis-prevent-wheel"))||l&&((N=T.hasAttribute)==null?void 0:N.call(T,"data-lenis-prevent-keyboard"))},m=f.find(T=>T instanceof HTMLElement&&(g(T)||(this.options.allowNestedScroll||l)&&this.hasNestedScroll(T,{deltaX:n,deltaY:r})));if(m){h&&(a&&this.options.smoothWheel||o&&this.options.syncTouch)&&!f.slice(f.indexOf(m)).some(T=>T instanceof HTMLElement&&g(T))&&this.isNestedAdoptable(m)&&this.adoptNestedScroller(m,e);return}if(u)return;const p=this.options.syncTouch&&o||this.options.smoothWheel&&a||l,x=!p&&s.type==="touchmove"&&!s.cancelable;if(this.isStopped||this.isLocked&&!x){s.cancelable&&s.preventDefault();return}if(!p){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),s.lenisStopPropagation=!0;return}let y=r;this.options.gestureOrientation==="both"?y=Math.abs(r)>Math.abs(n)?r:n:this.options.gestureOrientation==="horizontal"&&(y=n),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?y:r)>0||this.animatedScroll===this.limit&&(this._adopter?y:r)<0))&&(s.lenisStopPropagation=!0),s.cancelable&&s.preventDefault();const S=o&&this.options.syncTouch,w=o&&s.type==="touchend";w&&(y=Math.sign(y)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+y,{programmatic:!1,...S?{lerp:w?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});Ie(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){const e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});Ie(this,"raf",e=>{const t=this.time||e;if(this.time=e,this.animate.advance((e-t)*.001),this.nestedInstances.size>0){for(const n of this.nestedInstances)n.time=t,n.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=wd,window.lenis||(window.lenis={}),window.lenis.version=wd,d==="horizontal"&&(window.lenis.horizontal=!0),s===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!e||e===document.documentElement)&&(e=window),typeof l=="number"&&typeof c!="function"?c=Pd:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:e,content:t,eventsTarget:n,smoothWheel:r,syncTouch:s,syncTouchLerp:o,touchInertiaExponent:a,duration:l,easing:c,lerp:u,infinite:h,gestureOrientation:f,orientation:d,touchMultiplier:_,wheelMultiplier:g,autoResize:m,prevent:p,virtualScroll:x,overscroll:y,autoRaf:S,anchors:w,autoToggle:T,allowNestedScroll:v,naiveDimensions:P,stopInertiaOnNavigate:R,respectReducedMotion:I,smoothKeyboard:N},this.dimensions=new iv(e,t,{autoResize:m}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new cv(n,{touchMultiplier:_,wheelMultiplier:g}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),xo.set(this.rootElement,this)}static get(e){return xo.get(e)}destroy(){for(const e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),xo.get(this.rootElement)===this&&xo.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}get overflow(){const e=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[e]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:"instant"}):this.options.wrapper.scrollTo({top:e,behavior:"instant"})}isTouchOnSelectionHandle(e){const t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;const n=e.targetTouches[0]??e.changedTouches[0];if(!n)return!1;const r=t.getRangeAt(0).getClientRects();if(r.length===0)return!1;const s=r[0],o=r[r.length-1],a=40,l=Math.hypot(n.clientX-s.left,n.clientY-s.top)<=a,c=Math.hypot(n.clientX-o.right,n.clientY-o.bottom)<=a;return l||c}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(const e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:t=0,immediate:n=!1,lock:r=!1,programmatic:s=!0,lerp:o=s?this.options.lerp:void 0,duration:a=s?this.options.duration:void 0,easing:l=s?this.options.easing:void 0,onStart:c,onComplete:u,force:h=!1,userData:d}={}){if(this.prefersReducedMotion&&(s?n=!0:(o=1,a=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!h)return;let f=e,_=t;if(typeof f=="string"&&["top","left","start","#"].includes(f))f=0;else if(typeof f=="string"&&["bottom","right","end"].includes(f))f=this.limit;else{let g=null;if(typeof f=="string"?(g=f.startsWith("#")?document.getElementById(f.slice(1)):document.querySelector(f),g||(f==="#top"?f=0:console.warn("Lenis: Target not found",f))):f instanceof Element&&(g=f),g){if(this.options.wrapper!==window){const w=this.rootElement.getBoundingClientRect();_-=this.isHorizontal?w.left:w.top}const m=g.getBoundingClientRect(),p=getComputedStyle(g),x=this.isHorizontal?Number.parseFloat(p.scrollMarginLeft):Number.parseFloat(p.scrollMarginTop),y=getComputedStyle(this.rootElement),S=this.isHorizontal?Number.parseFloat(y.scrollPaddingLeft):Number.parseFloat(y.scrollPaddingTop);f=(this.isHorizontal?m.left:m.top)+this.animatedScroll-(Number.isNaN(x)?0:x)-(Number.isNaN(S)?0:S)}}if(typeof f=="number"){if(f+=_,this.options.infinite){if(s){this.targetScroll=this.animatedScroll=this.scroll;const g=f-this.animatedScroll;g>this.limit/2?f-=this.limit:g<-this.limit/2&&(f+=this.limit)}}else f=Ip(0,f,this.limit);if(f===this.targetScroll){c==null||c(this),u==null||u(this);return}if(this.userData=d??{},n){this.animatedScroll=this.targetScroll=f,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),u==null||u(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}s||(this.targetScroll=f),typeof a=="number"&&typeof l!="function"?l=Pd:typeof l=="function"&&typeof a!="number"&&(a=1),this.animate.fromTo(this.animatedScroll,f,{duration:a,easing:l,lerp:o,onStart:()=>{r&&(this.isLocked=!0),this.isScrolling="smooth",c==null||c(this)},onUpdate:(g,m)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=g-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=g,this.setScroll(this.scroll),s&&(this.targetScroll=g),m||this.emit(),m&&(this.internalReset(),this.emit(),u==null||u(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(const e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(xo.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(e,t){var c;const n=getComputedStyle(e),r=["auto","overlay","scroll"].includes(n.overflowX)&&e.scrollWidth>e.clientWidth,s=["auto","overlay","scroll"].includes(n.overflowY)&&e.scrollHeight>e.clientHeight,o=r&&!s?"horizontal":"vertical",a=(c=window.lenis)==null?void 0:c.horizontal,l=new Op({wrapper:e,content:e.firstElementChild??e,eventsTarget:e,orientation:o,gestureOrientation:o,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=a),this.nestedInstances.add(l),t.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(t)}hasNestedScroll(e,{deltaX:t,deltaY:n}){const r=Date.now();e._lenis||(e._lenis={});const s=e._lenis;let o,a,l,c,u,h,d,f,_,g;if(r-(s.time??0)>2e3){s.time=Date.now();const v=window.getComputedStyle(e);if(s.computedStyle=v,o=["auto","overlay","scroll"].includes(v.overflowX),a=["auto","overlay","scroll"].includes(v.overflowY),u=["auto"].includes(v.overscrollBehaviorX),h=["auto"].includes(v.overscrollBehaviorY),s.hasOverflowX=o,s.hasOverflowY=a,!(o||a))return!1;d=e.scrollWidth,f=e.scrollHeight,_=e.clientWidth,g=e.clientHeight,l=d>_,c=f>g,s.isScrollableX=l,s.isScrollableY=c,s.scrollWidth=d,s.scrollHeight=f,s.clientWidth=_,s.clientHeight=g,s.hasOverscrollBehaviorX=u,s.hasOverscrollBehaviorY=h}else l=s.isScrollableX,c=s.isScrollableY,o=s.hasOverflowX,a=s.hasOverflowY,d=s.scrollWidth,f=s.scrollHeight,_=s.clientWidth,g=s.clientHeight,u=s.hasOverscrollBehaviorX,h=s.hasOverscrollBehaviorY;if(!(o&&l||a&&c))return!1;const m=Math.abs(t)>=Math.abs(n)?"horizontal":"vertical";let p,x,y,S,w,T;if(m==="horizontal")p=Math.round(e.scrollLeft),x=d-_,y=t,S=o,w=l,T=u;else if(m==="vertical")p=Math.round(e.scrollTop),x=f-g,y=n,S=a,w=c,T=h;else return!1;return!T&&(p>=x||p<=0)?!0:(y>0?p<x:p>0)&&S&&w}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){const e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?Ad(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e="lenis";return this.options.autoToggle&&(e+=" lenis-autoToggle"),this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),this.isScrolling==="smooth"&&(e+=" lenis-smooth"),e}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(const e of Array.from(this.rootElement.classList))(e==="lenis"||e.startsWith("lenis-"))&&this.rootElement.classList.remove(e)}};function Qi(i){if(i===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return i}function Up(i,e){i.prototype=Object.create(e.prototype),i.prototype.constructor=i,i.__proto__=e}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var ai={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Qo={duration:.5,overwrite:!1,delay:0},xf,gn,It,vi=1e8,bt=1/vi,nu=Math.PI*2,fv=nu/4,dv=0,Fp=Math.sqrt,hv=Math.cos,pv=Math.sin,dn=function(e){return typeof e=="string"},Gt=function(e){return typeof e=="function"},lr=function(e){return typeof e=="number"},Sf=function(e){return typeof e>"u"},Gi=function(e){return typeof e=="object"},Wn=function(e){return e!==!1},Mf=function(){return typeof window<"u"},Ta=function(e){return Gt(e)||dn(e)},Bp=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Cn=Array.isArray,mv=/random\([^)]+\)/g,_v=/,\s*/g,Ld=/(?:-?\.?\d|\.)+/gi,kp=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Hs=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,dc=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,zp=/[+-]=-?[.\d]+/,gv=/[^,'"\[\]\s]+/gi,vv=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Ft,Li,iu,yf,ci={},Cl={},Hp,Gp=function(e){return(Cl=to(e,ci))&&Kn},Ef=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},jo=function(e,t){return!t&&console.warn(e)},Vp=function(e,t){return e&&(ci[e]=t)&&Cl&&(Cl[e]=t)||ci},ea=function(){return 0},xv={suppressEvents:!0,isStart:!0,kill:!1},ul={suppressEvents:!0,kill:!1},Sv={suppressEvents:!0},bf={},Rr=[],ru={},Wp,ni={},hc={},Dd=30,fl=[],Tf="",wf=function(e){var t=e[0],n,r;if(Gi(t)||Gt(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(r=fl.length;r--&&!fl[r].targetTest(t););n=fl[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new dm(e[r],n)))||e.splice(r,1);return e},ts=function(e){return e._gsap||wf(xi(e))[0]._gsap},Xp=function(e,t,n){return(n=e[t])&&Gt(n)?e[t]():Sf(n)&&e.getAttribute&&e.getAttribute(t)||n},Xn=function(e,t){return(e=e.split(",")).forEach(t)||e},Vt=function(e){return Math.round(e*1e5)/1e5||0},Ut=function(e){return Math.round(e*1e7)/1e7||0},Ws=function(e,t){var n=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+r:n==="-"?e-r:n==="*"?e*r:e/r},Mv=function(e,t){for(var n=t.length,r=0;e.indexOf(t[r])<0&&++r<n;);return r<n},Pl=function(){var e=Rr.length,t=Rr.slice(0),n,r;for(ru={},Rr.length=0,n=0;n<e;n++)r=t[n],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},Af=function(e){return!!(e._initted||e._startAt||e.add)},qp=function(e,t,n,r){Rr.length&&!gn&&Pl(),e.render(t,n,!!(gn&&t<0&&Af(e))),Rr.length&&!gn&&Pl()},Yp=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(gv).length<2?t:dn(e)?e.trim():e},$p=function(e){return e},ui=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},yv=function(e){return function(t,n){for(var r in n)r in t||r==="duration"&&e||r==="ease"||(t[r]=n[r])}},to=function(e,t){for(var n in t)e[n]=t[n];return e},Id=function i(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=Gi(t[n])?i(e[n]||(e[n]={}),t[n]):t[n]);return e},Ll=function(e,t){var n={},r;for(r in e)r in t||(n[r]=e[r]);return n},Fo=function(e){var t=e.parent||Ft,n=e.keyframes?yv(Cn(e.keyframes)):ui;if(Wn(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},Ev=function(e,t){for(var n=e.length,r=n===t.length;r&&n--&&e[n]===t[n];);return n<0},Kp=function(e,t,n,r,s){var o=e[r],a;if(s)for(a=t[s];o&&o[s]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[r]=t,t._prev=o,t.parent=t._dp=e,t},ec=function(e,t,n,r){n===void 0&&(n="_first"),r===void 0&&(r="_last");var s=t._prev,o=t._next;s?s._next=o:e[n]===t&&(e[n]=o),o?o._prev=s:e[r]===t&&(e[r]=s),t._next=t._prev=t.parent=null},Dr=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},ns=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},bv=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},su=function(e,t,n,r){return e._startAt&&(gn?e._startAt.revert(ul):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},Tv=function i(e){return!e||e._ts&&i(e.parent)},Nd=function(e){return e._repeat?no(e._tTime,e=e.duration()+e._rDelay)*e:0},no=function(e,t){var n=Math.floor(e=Ut(e/t));return e&&n===e?n-1:n},Dl=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},tc=function(e){return e._end=Ut(e._start+(e._tDur/Math.abs(e._ts||e._rts||bt)||0))},nc=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=Ut(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),tc(e),n._dirty||ns(n,e)),e},Zp=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=Dl(e.rawTime(),t),(!t._dur||ga(0,t.totalDuration(),n)-t._tTime>bt)&&t.render(n,!0)),ns(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-bt}},Oi=function(e,t,n,r){return t.parent&&Dr(t),t._start=Ut((lr(n)?n:!n&&Il(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==Ft?hi(e,n,t):e._time)+t._delay),t._end=Ut(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),Kp(e,t,"_first","_last",e._sort?"_start":0),Il(t)||(e._recent=t),r||Zp(e,t),e._ts<0&&nc(e,e._tTime),e},Jp=function(e,t){return(ci.ScrollTrigger||Ef("scrollTrigger",t))&&ci.ScrollTrigger.create(t,e)},Qp=function(e,t,n,r,s){if(Cf(e,t,s),!e._initted)return 1;if(!n&&e._pt&&!gn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&Wp!==ri.frame)return Rr.push(e),e._lazy=[s,r],1},wv=function i(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||i(t))},Il=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},Av=function(e,t,n,r){var s=e.ratio,o=t<0||!t&&(!e._start&&wv(e)&&!(!e._initted&&Il(e))||(e._ts<0||e._dp._ts<0)&&!Il(e))?0:1,a=e._rDelay,l=0,c,u,h;if(a&&e._repeat&&(l=ga(0,e._tDur,t),u=no(l,a),e._yoyo&&u&1&&(o=1-o),u!==no(e._tTime,a)&&(s=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==s||gn||r||e._zTime===bt||!t&&e._zTime){if(!e._initted&&Qp(e,t,r,n,l))return;for(h=e._zTime,e._zTime=t||(n?bt:0),n||(n=t&&!h),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,c=e._pt;c;)c.r(o,c.d),c=c._next;t<0&&su(e,t,n,!0),e._onUpdate&&!n&&si(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&si(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&Dr(e,1),!n&&!gn&&(si(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},Rv=function(e,t,n){var r;if(n>t)for(r=e._first;r&&r._start<=n;){if(r.data==="isPause"&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=n;){if(r.data==="isPause"&&r._start<t)return r;r=r._prev}},io=function(e,t,n,r){var s=e._repeat,o=Ut(t)||0,a=e._tTime/e._tDur;return a&&!r&&(e._time*=o/e._dur),e._dur=o,e._tDur=s?s<0?1e10:Ut(o*(s+1)+e._rDelay*s):o,a>0&&!r&&nc(e,e._tTime=e._tDur*a),e.parent&&tc(e),n||ns(e.parent,e),e},Od=function(e){return e instanceof zn?ns(e):io(e,e._dur)},Cv={_start:0,endTime:ea,totalDuration:ea},hi=function i(e,t,n){var r=e.labels,s=e._recent||Cv,o=e.duration()>=vi?s.endTime(!1):e._dur,a,l,c;return dn(t)&&(isNaN(t)||t in r)?(l=t.charAt(0),c=t.substr(-1)==="%",a=t.indexOf("="),l==="<"||l===">"?(a>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(a<0?s:n).totalDuration()/100:1)):a<0?(t in r||(r[t]=o),r[t]):(l=parseFloat(t.charAt(a-1)+t.substr(a+1)),c&&n&&(l=l/100*(Cn(n)?n[0]:n).totalDuration()),a>1?i(e,t.substr(0,a-1),n)+l:o+l)):t==null?o:+t},Bo=function(e,t,n){var r=lr(t[1]),s=(r?2:1)+(e<2?0:1),o=t[s],a,l;if(r&&(o.duration=t[1]),o.parent=n,e){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=Wn(l.vars.inherit)&&l.parent;o.immediateRender=Wn(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[s-1]}return new Qt(t[0],o,t[s+1])},kr=function(e,t){return e||e===0?t(e):t},ga=function(e,t,n){return n<e?e:n>t?t:n},wn=function(e,t){return!dn(e)||!(t=vv.exec(e))?"":t[1]},Pv=function(e,t,n){return kr(n,function(r){return ga(e,t,r)})},ou=[].slice,jp=function(e,t){return e&&Gi(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&Gi(e[0]))&&!e.nodeType&&e!==Li},Lv=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(r){var s;return dn(r)&&!t||jp(r,1)?(s=n).push.apply(s,xi(r)):n.push(r)})||n},xi=function(e,t,n){return It&&!t&&It.selector?It.selector(e):dn(e)&&!n&&(iu||!ro())?ou.call((t||yf).querySelectorAll(e),0):Cn(e)?Lv(e,n):jp(e)?ou.call(e,0):e?[e]:[]},au=function(e){return e=xi(e)[0]||jo("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return xi(t,n.querySelectorAll?n:n===e?jo("Invalid scope")||yf.createElement("div"):e)}},em=function(e){return e.sort(function(){return .5-Math.random()})},tm=function(e){if(Gt(e))return e;var t=Gi(e)?e:{each:e},n=is(t.ease),r=t.from||0,s=parseFloat(t.base)||0,o={},a=r>0&&r<1,l=isNaN(r)||a,c=t.axis,u=r,h=r;return dn(r)?u=h={center:.5,edges:.5,end:1}[r]||0:!a&&l&&(u=r[0],h=r[1]),function(d,f,_){var g=(_||t).length,m=o[g],p,x,y,S,w,T,v,E,P;if(!m){if(P=t.grid==="auto"?0:(t.grid||[1,vi])[1],!P){for(v=-vi;v<(v=_[P++].getBoundingClientRect().left)&&P<g;);P<g&&P--}for(m=o[g]=[],p=l?Math.min(P,g)*u-.5:r%P,x=P===vi?0:l?g*h/P-.5:r/P|0,v=0,E=vi,T=0;T<g;T++)y=T%P-p,S=x-(T/P|0),m[T]=w=c?Math.abs(c==="y"?S:y):Fp(y*y+S*S),w>v&&(v=w),w<E&&(E=w);r==="random"&&em(m),m.max=v-E,m.min=E,m.v=g=(parseFloat(t.amount)||parseFloat(t.each)*(P>g?g-1:c?c==="y"?g/P:P:Math.max(P,g/P))||0)*(r==="edges"?-1:1),m.b=g<0?s-g:s,m.u=wn(t.amount||t.each)||0,n=n&&g<0?Wv(n):n}return g=(m[d]-m.min)/m.max||0,Ut(m.b+(n?n(g):g)*m.v)+m.u}},lu=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var r=Ut(Math.round(parseFloat(n)/e)*e*t);return(r-r%1)/t+(lr(n)?0:wn(n))}},nm=function(e,t){var n=Cn(e),r,s;return!n&&Gi(e)&&(r=n=e.radius||vi,e.values?(e=xi(e.values),(s=!lr(e[0]))&&(r*=r)):e=lu(e.increment)),kr(t,n?Gt(e)?function(o){return s=e(o),Math.abs(s-o)<=r?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=vi,u=0,h=e.length,d,f;h--;)s?(d=e[h].x-a,f=e[h].y-l,d=d*d+f*f):d=Math.abs(e[h]-a),d<c&&(c=d,u=h);return u=!r||c<=r?e[u]:o,s||u===o||lr(o)?u:u+wn(o)}:lu(e))},im=function(e,t,n,r){return kr(Cn(e)?!t:n===!0?!!(n=0):!r,function(){return Cn(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(r=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*r)/r})},Dv=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(r){return t.reduce(function(s,o){return o(s)},r)}},Iv=function(e,t){return function(n){return e(parseFloat(n))+(t||wn(n))}},Nv=function(e,t,n){return sm(e,t,0,1,n)},rm=function(e,t,n){return kr(n,function(r){return e[~~t(r)]})},Ov=function i(e,t,n){var r=t-e;return Cn(e)?rm(e,i(0,e.length),t):kr(n,function(s){return(r+(s-e)%r)%r+e})},Uv=function i(e,t,n){var r=t-e,s=r*2;return Cn(e)?rm(e,i(0,e.length-1),t):kr(n,function(o){return o=(s+(o-e)%s)%s||0,e+(o>r?s-o:o)})},ta=function(e){return e.replace(mv,function(t){var n=t.indexOf("[")+1,r=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(_v);return im(n?r:+r[0],n?0:+r[1],+r[2]||1e-5)})},sm=function(e,t,n,r,s){var o=t-e,a=r-n;return kr(s,function(l){return n+((l-e)/o*a||0)})},Fv=function i(e,t,n,r){var s=isNaN(e+t)?0:function(f){return(1-f)*e+f*t};if(!s){var o=dn(e),a={},l,c,u,h,d;if(n===!0&&(r=1)&&(n=null),o)e={p:e},t={p:t};else if(Cn(e)&&!Cn(t)){for(u=[],h=e.length,d=h-2,c=1;c<h;c++)u.push(i(e[c-1],e[c]));h--,s=function(_){_*=h;var g=Math.min(d,~~_);return u[g](_-g)},n=t}else r||(e=to(Cn(e)?[]:{},e));if(!u){for(l in t)Rf.call(a,e,l,"get",t[l]);s=function(_){return Df(_,a)||(o?e.p:e)}}}return kr(n,s)},Ud=function(e,t,n){var r=e.labels,s=vi,o,a,l;for(o in r)a=r[o]-t,a<0==!!n&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},si=function(e,t,n){var r=e.vars,s=r[t],o=It,a=e._ctx,l,c,u;if(s)return l=r[t+"Params"],c=r.callbackScope||e,n&&Rr.length&&Pl(),a&&(It=a),u=l?s.apply(c,l):s.call(c),It=o,u},Ro=function(e){return Dr(e),e.scrollTrigger&&e.scrollTrigger.kill(!!gn),e.progress()<1&&si(e,"onInterrupt"),e},Gs,om=[],am=function(e){if(e)if(e=!e.name&&e.default||e,Mf()||e.headless){var t=e.name,n=Gt(e),r=t&&!n&&e.init?function(){this._props=[]}:e,s={init:ea,render:Df,add:Rf,kill:ex,modifier:jv,rawVars:0},o={targetTest:0,get:0,getSetter:Lf,aliases:{},register:0};if(ro(),e!==r){if(ni[t])return;ui(r,ui(Ll(e,s),o)),to(r.prototype,to(s,Ll(e,o))),ni[r.prop=t]=r,e.targetTest&&(fl.push(r),bf[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}Vp(t,r),e.register&&e.register(Kn,r,qn)}else om.push(e)},Rt=255,Co={aqua:[0,Rt,Rt],lime:[0,Rt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Rt],navy:[0,0,128],white:[Rt,Rt,Rt],olive:[128,128,0],yellow:[Rt,Rt,0],orange:[Rt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Rt,0,0],pink:[Rt,192,203],cyan:[0,Rt,Rt],transparent:[Rt,Rt,Rt,0]},pc=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*Rt+.5|0},lm=function(e,t,n){var r=e?lr(e)?[e>>16,e>>8&Rt,e&Rt]:0:Co.black,s,o,a,l,c,u,h,d,f,_;if(!r){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),Co[e])r=Co[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+s+s+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&Rt,r&Rt,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&Rt,e&Rt]}else if(e.substr(0,3)==="hsl"){if(r=_=e.match(Ld),!t)l=+r[0]%360/360,c=+r[1]/100,u=+r[2]/100,o=u<=.5?u*(c+1):u+c-u*c,s=u*2-o,r.length>3&&(r[3]*=1),r[0]=pc(l+1/3,s,o),r[1]=pc(l,s,o),r[2]=pc(l-1/3,s,o);else if(~e.indexOf("="))return r=e.match(kp),n&&r.length<4&&(r[3]=1),r}else r=e.match(Ld)||Co.transparent;r=r.map(Number)}return t&&!_&&(s=r[0]/Rt,o=r[1]/Rt,a=r[2]/Rt,h=Math.max(s,o,a),d=Math.min(s,o,a),u=(h+d)/2,h===d?l=c=0:(f=h-d,c=u>.5?f/(2-h-d):f/(h+d),l=h===s?(o-a)/f+(o<a?6:0):h===o?(a-s)/f+2:(s-o)/f+4,l*=60),r[0]=~~(l+.5),r[1]=~~(c*100+.5),r[2]=~~(u*100+.5)),n&&r.length<4&&(r[3]=1),r},cm=function(e){var t=[],n=[],r=-1;return e.split(Cr).forEach(function(s){var o=s.match(Hs)||[];t.push.apply(t,o),n.push(r+=o.length+1)}),t.c=n,t},Fd=function(e,t,n){var r="",s=(e+r).match(Cr),o=t?"hsla(":"rgba(",a=0,l,c,u,h;if(!s)return e;if(s=s.map(function(d){return(d=lm(d,t,1))&&o+(t?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),n&&(u=cm(e),l=n.c,l.join(r)!==u.c.join(r)))for(c=e.replace(Cr,"1").split(Hs),h=c.length-1;a<h;a++)r+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(u.length?u:s.length?s:n).shift());if(!c)for(c=e.split(Cr),h=c.length-1;a<h;a++)r+=c[a]+s[a];return r+c[h]},Cr=function(){var i="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in Co)i+="|"+e+"\\b";return new RegExp(i+")","gi")}(),Bv=/hsl[a]?\(/,um=function(e){var t=e.join(" "),n;if(Cr.lastIndex=0,Cr.test(t))return n=Bv.test(t),e[1]=Fd(e[1],n),e[0]=Fd(e[0],n,cm(e[1])),!0},na,ri=function(){var i=Date.now,e=500,t=33,n=i(),r=n,s=1e3/240,o=s,a=[],l,c,u,h,d,f,_=function g(m){var p=i()-r,x=m===!0,y,S,w,T;if((p>e||p<0)&&(n+=p-t),r+=p,w=r-n,y=w-o,(y>0||x)&&(T=++h.frame,d=w-h.time*1e3,h.time=w=w/1e3,o+=y+(y>=s?0:s-y),S=1),x||(l=c(g)),S)for(f=0;f<a.length;f++)a[f](w,d,T,m)};return h={time:0,frame:0,tick:function(){_(!0)},deltaRatio:function(m){return d/(1e3/(m||60))},wake:function(){Hp&&(!iu&&Mf()&&(Li=iu=window,yf=Li.document||{},ci.gsap=Kn,(Li.gsapVersions||(Li.gsapVersions=[])).push(Kn.version),Gp(Cl||Li.GreenSockGlobals||!Li.gsap&&Li||{}),om.forEach(am)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&h.sleep(),c=u||function(m){return setTimeout(m,o-h.time*1e3+1|0)},na=1,_(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),na=0,c=ea},lagSmoothing:function(m,p){e=m||1/0,t=Math.min(p||33,e)},fps:function(m){s=1e3/(m||240),o=h.time*1e3+s},add:function(m,p,x){var y=p?function(S,w,T,v){m(S,w,T,v),h.remove(y)}:m;return h.remove(m),a[x?"unshift":"push"](y),ro(),y},remove:function(m,p){~(p=a.indexOf(m))&&a.splice(p,1)&&f>=p&&f--},_listeners:a},h}(),ro=function(){return!na&&ri.wake()},dt={},kv=/^[\d.\-M][\d.\-,\s]/,zv=/["']/g,Hv=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),r=n[0],s=1,o=n.length,a,l,c;s<o;s++)l=n[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),t[r]=isNaN(c)?c.replace(zv,"").trim():+c,r=l.substr(a+1).trim();return t},Gv=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),r=e.indexOf("(",t);return e.substring(t,~r&&r<n?e.indexOf(")",n+1):n)},Vv=function(e){var t=(e+"").split("("),n=dt[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[Hv(t[1])]:Gv(e).split(",").map(Yp)):dt._CE&&kv.test(e)?dt._CE("",e):n},Wv=function(e){return function(t){return 1-e(1-t)}},is=function(e,t){return e&&(Gt(e)?e:dt[e]||Vv(e))||t},gs=function(e,t,n,r){n===void 0&&(n=function(l){return 1-t(1-l)}),r===void 0&&(r=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:n,easeInOut:r},o;return Xn(e,function(a){dt[a]=ci[a]=s,dt[o=a.toLowerCase()]=n;for(var l in s)dt[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=dt[a+"."+l]=s[l]}),s},fm=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},mc=function i(e,t,n){var r=t>=1?t:1,s=(n||(e?.3:.45))/(t<1?t:1),o=s/nu*(Math.asin(1/r)||0),a=function(u){return u===1?1:r*Math.pow(2,-10*u)*pv((u-o)*s)+1},l=e==="out"?a:e==="in"?function(c){return 1-a(1-c)}:fm(a);return s=nu/s,l.config=function(c,u){return i(e,c,u)},l},_c=function i(e,t){t===void 0&&(t=1.70158);var n=function(o){return o?--o*o*((t+1)*o+t)+1:0},r=e==="out"?n:e==="in"?function(s){return 1-n(1-s)}:fm(n);return r.config=function(s){return i(e,s)},r};Xn("Linear,Quad,Cubic,Quart,Quint,Strong",function(i,e){var t=e<5?e+1:e;gs(i+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});dt.Linear.easeNone=dt.none=dt.Linear.easeIn;gs("Elastic",mc("in"),mc("out"),mc());(function(i,e){var t=1/e,n=2*t,r=2.5*t,s=function(a){return a<t?i*a*a:a<n?i*Math.pow(a-1.5/e,2)+.75:a<r?i*(a-=2.25/e)*a+.9375:i*Math.pow(a-2.625/e,2)+.984375};gs("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);gs("Expo",function(i){return Math.pow(2,10*(i-1))*i+i*i*i*i*i*i*(1-i)});gs("Circ",function(i){return-(Fp(1-i*i)-1)});gs("Sine",function(i){return i===1?1:-hv(i*fv)+1});gs("Back",_c("in"),_c("out"),_c());dt.SteppedEase=dt.steps=ci.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,r=e+(t?0:1),s=t?1:0,o=1-bt;return function(a){return((r*ga(0,o,a)|0)+s)*n}}};Qo.ease=dt["quad.out"];Xn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(i){return Tf+=i+","+i+"Params,"});var dm=function(e,t){this.id=dv++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Xp,this.set=t?t.getSetter:Lf},ia=function(){function i(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,io(this,+t.duration,1,1),this.data=t.data,It&&(this._ctx=It,It.data.push(this)),na||ri.wake()}var e=i.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,io(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,r){if(ro(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(nc(this,n),!s._dp||s.parent||Zp(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Oi(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!r||this._initted&&Math.abs(this._zTime)===bt||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),qp(this,n,r)),this},e.time=function(n,r){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Nd(this))%(this._dur+this._rDelay)||(n?this._dur:0),r):this._time},e.totalProgress=function(n,r){return arguments.length?this.totalTime(this.totalDuration()*n,r):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,r){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Nd(this),r):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,r){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,r):this._repeat?no(this._tTime,s)+1:1},e.timeScale=function(n,r){if(!arguments.length)return this._rts===-bt?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?Dl(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-bt?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||s>0&&s<a)&&this.totalTime(ga(-Math.abs(this._delay),a,s),r!==!1),tc(this),bv(this)},e.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{ro(),this._ts=this._rts;var r=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==bt,o;if(s)for(this._tTime-=bt,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=r+bt){s=!1;break}o=o._next}this.totalTime(r,s)}return this},e.startTime=function(n){if(arguments.length){this._start=Ut(n);var r=this.parent||this._dp;return r&&(r._sort||!this.parent)&&Oi(r,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(Wn(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var r=this.parent||this._dp;return r?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Dl(r.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=Sv);var r=gn;return gn=n,Af(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),gn=r,this},e.globalTime=function(n){for(var r=this,s=arguments.length?n:r.rawTime();r;)s=r._start+s/(Math.abs(r._ts)||1),r=r._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Od(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var r=this._time;return this._rDelay=n,Od(this),r?this.time(r):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,r){return this.totalTime(hi(this,n),Wn(r))},e.restart=function(n,r){return this.play().totalTime(n?-this._delay:0,Wn(r)),this._dur||(this._zTime=-bt),this},e.play=function(n,r){return n!=null&&this.seek(n,r),this.reversed(!1).paused(!1)},e.reverse=function(n,r){return n!=null&&this.seek(n||this.totalDuration(),r),this.reversed(!0).paused(!1)},e.pause=function(n,r){return n!=null&&this.seek(n,r),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-bt:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-bt,this},e.isActive=function(){var n=this.parent||this._dp,r=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=r&&s<this.endTime(!0)-bt)},e.eventCallback=function(n,r,s){var o=this.vars;return arguments.length>1?(r?(o[n]=r,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=r)):delete o[n],this):o[n]},e.then=function(n){var r=this,s=r._prom;return new Promise(function(o){var a=Gt(n)?n:$p,l=function(){var u=r.then;r.then=null,s&&s(),Gt(a)&&(a=a(r))&&(a.then||a===r)&&(r.then=u),o(a),r.then=u};r._initted&&r.totalProgress()===1&&r._ts>=0||!r._tTime&&r._ts<0?l():r._prom=l})},e.kill=function(){Ro(this)},i}();ui(ia.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-bt,_prom:0,_ps:!1,_rts:1});var zn=function(i){Up(e,i);function e(n,r){var s;return n===void 0&&(n={}),s=i.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=Wn(n.sortChildren),Ft&&Oi(n.parent||Ft,Qi(s),r),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&Jp(Qi(s),n.scrollTrigger),s}var t=e.prototype;return t.to=function(r,s,o){return Bo(0,arguments,this),this},t.from=function(r,s,o){return Bo(1,arguments,this),this},t.fromTo=function(r,s,o,a){return Bo(2,arguments,this),this},t.set=function(r,s,o){return s.duration=0,s.parent=this,Fo(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new Qt(r,s,hi(this,o),1),this},t.call=function(r,s,o){return Oi(this,Qt.delayedCall(0,r,s),o)},t.staggerTo=function(r,s,o,a,l,c,u){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new Qt(r,o,hi(this,l)),this},t.staggerFrom=function(r,s,o,a,l,c,u){return o.runBackwards=1,Fo(o).immediateRender=Wn(o.immediateRender),this.staggerTo(r,s,o,a,l,c,u)},t.staggerFromTo=function(r,s,o,a,l,c,u,h){return a.startAt=o,Fo(a).immediateRender=Wn(a.immediateRender),this.staggerTo(r,s,a,l,c,u,h)},t.render=function(r,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=r<=0?0:Ut(r),h=this._zTime<0!=r<0&&(this._initted||!c),d,f,_,g,m,p,x,y,S,w,T,v;if(this!==Ft&&u>l&&r>=0&&(u=l),u!==this._tTime||o||h){if(a!==this._time&&c&&(u+=this._time-a,r+=this._time-a),d=u,S=this._start,y=this._ts,p=!y,h&&(c||(a=this._zTime),(r||!s)&&(this._zTime=r)),this._repeat){if(T=this._yoyo,m=c+this._rDelay,this._repeat<-1&&r<0)return this.totalTime(m*100+r,s,o);if(d=Ut(u%m),u===l?(g=this._repeat,d=c):(w=Ut(u/m),g=~~w,g&&g===w&&(d=c,g--),d>c&&(d=c)),w=no(this._tTime,m),!a&&this._tTime&&w!==g&&this._tTime-w*m-this._dur<=0&&(w=g),T&&g&1&&(d=c-d,v=1),g!==w&&!this._lock){var E=T&&w&1,P=E===(T&&g&1);if(g<w&&(E=!E),a=E?0:u%c?c:u,this._lock=1,this.render(a||(v?0:Ut(g*m)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&si(this,"onRepeat"),this.vars.repeatRefresh&&!v&&(this.invalidate()._lock=1,w=g),a&&a!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,P&&(this._lock=2,a=E?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!v&&this.invalidate()),this._lock=0,!this._ts&&!p)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(x=Rv(this,Ut(a),Ut(d)),x&&(u-=d-(d=x._start))),this._tTime=u,this._time=d,this._act=!!y,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=r,a=0),!a&&u&&c&&!s&&!w&&(si(this,"onStart"),this._tTime!==u))return this;if(d>=a&&r>=0)for(f=this._first;f;){if(_=f._next,(f._act||d>=f._start)&&f._ts&&x!==f){if(f.parent!==this)return this.render(r,s,o);if(f.render(f._ts>0?(d-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(d-f._start)*f._ts,s,o),d!==this._time||!this._ts&&!p){x=0,_&&(u+=this._zTime=-bt);break}}f=_}else{f=this._last;for(var R=r<0?r:d;f;){if(_=f._prev,(f._act||R<=f._end)&&f._ts&&x!==f){if(f.parent!==this)return this.render(r,s,o);if(f.render(f._ts>0?(R-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(R-f._start)*f._ts,s,o||gn&&Af(f)),d!==this._time||!this._ts&&!p){x=0,_&&(u+=this._zTime=R?-bt:bt);break}}f=_}}if(x&&!s&&(this.pause(),x.render(d>=a?0:-bt)._zTime=d>=a?1:-1,this._ts))return this._start=S,tc(this),this.render(r,s,o);this._onUpdate&&!s&&si(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(S===this._start||Math.abs(y)!==Math.abs(this._ts))&&(this._lock||((r||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&Dr(this,1),!s&&!(r<0&&!a)&&(u||a||!l)&&(si(this,u===l&&r>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(r,s){var o=this;if(lr(s)||(s=hi(this,s,r)),!(r instanceof ia)){if(Cn(r))return r.forEach(function(a){return o.add(a,s)}),this;if(dn(r))return this.addLabel(r,s);if(Gt(r))r=Qt.delayedCall(0,r);else return this}return this!==r?Oi(this,r,s):this},t.getChildren=function(r,s,o,a){r===void 0&&(r=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-vi);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof Qt?s&&l.push(c):(o&&l.push(c),r&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},t.getById=function(r){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===r)return s[o]},t.remove=function(r){return dn(r)?this.removeLabel(r):Gt(r)?this.killTweensOf(r):(r.parent===this&&ec(this,r),r===this._recent&&(this._recent=this._last),ns(this))},t.totalTime=function(r,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Ut(ri.time-(this._ts>0?r/this._ts:(this.totalDuration()-r)/-this._ts))),i.prototype.totalTime.call(this,r,s),this._forcing=0,this):this._tTime},t.addLabel=function(r,s){return this.labels[r]=hi(this,s),this},t.removeLabel=function(r){return delete this.labels[r],this},t.addPause=function(r,s,o){var a=Qt.delayedCall(0,s||ea,o);return a.data="isPause",this._hasPause=1,Oi(this,a,hi(this,r))},t.removePause=function(r){var s=this._first;for(r=hi(this,r);s;)s._start===r&&s.data==="isPause"&&Dr(s),s=s._next},t.killTweensOf=function(r,s,o){for(var a=this.getTweensOf(r,o),l=a.length;l--;)Mr!==a[l]&&a[l].kill(r,s);return this},t.getTweensOf=function(r,s){for(var o=[],a=xi(r),l=this._first,c=lr(s),u;l;)l instanceof Qt?Mv(l._targets,a)&&(c?(!Mr||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(u=l.getTweensOf(a,s)).length&&o.push.apply(o,u),l=l._next;return o},t.tweenTo=function(r,s){s=s||{};var o=this,a=hi(o,r),l=s,c=l.startAt,u=l.onStart,h=l.onStartParams,d=l.immediateRender,f,_=Qt.to(o,ui({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||bt,onStart:function(){if(o.pause(),!f){var m=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());_._dur!==m&&io(_,m,0,1).render(_._time,!0,!0),f=1}u&&u.apply(_,h||[])}},s));return d?_.render(0):_},t.tweenFromTo=function(r,s,o){return this.tweenTo(s,ui({startAt:{time:hi(this,r)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(r){return r===void 0&&(r=this._time),Ud(this,hi(this,r))},t.previousLabel=function(r){return r===void 0&&(r=this._time),Ud(this,hi(this,r),1)},t.currentLabel=function(r){return arguments.length?this.seek(r,!0):this.previousLabel(this._time+bt)},t.shiftChildren=function(r,s,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(r=Ut(r);a;)a._start>=o&&(a._start+=r,a._end+=r),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=r);return ns(this)},t.invalidate=function(r){var s=this._first;for(this._lock=0;s;)s.invalidate(r),s=s._next;return i.prototype.invalidate.call(this,r)},t.clear=function(r){r===void 0&&(r=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),r&&(this.labels={}),ns(this)},t.totalDuration=function(r){var s=0,o=this,a=o._last,l=vi,c,u,h;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-r:r));if(o._dirty){for(h=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,Oi(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(s-=u,(!h&&!o._dp||h&&h.smoothChildTiming)&&(o._start+=Ut(u/o._ts),o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;io(o,o===Ft&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(r){if(Ft._ts&&(qp(Ft,Dl(r,Ft)),Wp=ri.frame),ri.frame>=Dd){Dd+=ai.autoSleep||120;var s=Ft._first;if((!s||!s._ts)&&ai.autoSleep&&ri._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||ri.sleep()}}},e}(ia);ui(zn.prototype,{_lock:0,_hasPause:0,_forcing:0});var Xv=function(e,t,n,r,s,o,a){var l=new qn(this._pt,e,t,0,1,gm,null,s),c=0,u=0,h,d,f,_,g,m,p,x;for(l.b=n,l.e=r,n+="",r+="",(p=~r.indexOf("random("))&&(r=ta(r)),o&&(x=[n,r],o(x,e,t),n=x[0],r=x[1]),d=n.match(dc)||[];h=dc.exec(r);)_=h[0],g=r.substring(c,h.index),f?f=(f+1)%5:g.substr(-5)==="rgba("&&(f=1),_!==d[u++]&&(m=parseFloat(d[u-1])||0,l._pt={_next:l._pt,p:g||u===1?g:",",s:m,c:_.charAt(1)==="="?Ws(m,_)-m:parseFloat(_)-m,m:f&&f<4?Math.round:0},c=dc.lastIndex);return l.c=c<r.length?r.substring(c,r.length):"",l.fp=a,(zp.test(r)||p)&&(l.e=0),this._pt=l,l},Rf=function(e,t,n,r,s,o,a,l,c,u){Gt(r)&&(r=r(s||0,e,o));var h=e[t],d=n!=="get"?n:Gt(h)?c?e[t.indexOf("set")||!Gt(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():h,f=Gt(h)?c?Zv:mm:Pf,_;if(dn(r)&&(~r.indexOf("random(")&&(r=ta(r)),r.charAt(1)==="="&&(_=Ws(d,r)+(wn(d)||0),(_||_===0)&&(r=_))),!u||d!==r||cu)return!isNaN(d*r)&&r!==""?(_=new qn(this._pt,e,t,+d||0,r-(d||0),typeof h=="boolean"?Qv:_m,0,f),c&&(_.fp=c),a&&_.modifier(a,this,e),this._pt=_):(!h&&!(t in e)&&Ef(t,r),Xv.call(this,e,t,d,r,f,l||ai.stringFilter,c))},qv=function(e,t,n,r,s){if(Gt(e)&&(e=ko(e,s,t,n,r)),!Gi(e)||e.style&&e.nodeType||Cn(e)||Bp(e))return dn(e)?ko(e,s,t,n,r):e;var o={},a;for(a in e)o[a]=ko(e[a],s,t,n,r);return o},hm=function(e,t,n,r,s,o){var a,l,c,u;if(ni[e]&&(a=new ni[e]).init(s,a.rawVars?t[e]:qv(t[e],r,s,o,n),n,r,o)!==!1&&(n._pt=l=new qn(n._pt,s,e,0,1,a.render,a,0,a.priority),n!==Gs))for(c=n._ptLookup[n._targets.indexOf(s)],u=a._props.length;u--;)c[a._props[u]]=l;return a},Mr,cu,Cf=function i(e,t,n){var r=e.vars,s=r.ease,o=r.startAt,a=r.immediateRender,l=r.lazy,c=r.onUpdate,u=r.runBackwards,h=r.yoyoEase,d=r.keyframes,f=r.autoRevert,_=e._dur,g=e._startAt,m=e._targets,p=e.parent,x=p&&p.data==="nested"?p.vars.targets:m,y=e._overwrite==="auto"&&!xf,S=e.timeline,w=r.easeReverse||h,T,v,E,P,R,I,N,X,L,H,k,U,ne;if(S&&(!d||!s)&&(s="none"),e._ease=is(s,Qo.ease),e._rEase=w&&(is(w)||e._ease),e._from=!S&&!!r.runBackwards,e._from&&(e.ratio=1),!S||d&&!r.stagger){if(X=m[0]?ts(m[0]).harness:0,U=X&&r[X.prop],T=Ll(r,bf),g&&(g._zTime<0&&g.progress(1),t<0&&u&&a&&!f?g.render(-1,!0):g.revert(u&&_?ul:xv),g._lazy=0),o){if(Dr(e._startAt=Qt.set(m,ui({data:"isStart",overwrite:!1,parent:p,immediateRender:!0,lazy:!g&&Wn(l),startAt:null,delay:0,onUpdate:c&&function(){return si(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(gn||!a&&!f)&&e._startAt.revert(ul),a&&_&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&_&&!g){if(t&&(a=!1),E=ui({overwrite:!1,data:"isFromStart",lazy:a&&!g&&Wn(l),immediateRender:a,stagger:0,parent:p},T),U&&(E[X.prop]=U),Dr(e._startAt=Qt.set(m,E)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(gn?e._startAt.revert(ul):e._startAt.render(-1,!0)),e._zTime=t,!a)i(e._startAt,bt,bt);else if(!t)return}for(e._pt=e._ptCache=0,l=_&&Wn(l)||l&&!_,v=0;v<m.length;v++){if(R=m[v],N=R._gsap||wf(m)[v]._gsap,e._ptLookup[v]=H={},ru[N.id]&&Rr.length&&Pl(),k=x===m?v:x.indexOf(R),X&&(L=new X).init(R,U||T,e,k,x)!==!1&&(e._pt=P=new qn(e._pt,R,L.name,0,1,L.render,L,0,L.priority),L._props.forEach(function(V){H[V]=P}),L.priority&&(I=1)),!X||U)for(E in T)ni[E]&&(L=hm(E,T,e,k,R,x))?L.priority&&(I=1):H[E]=P=Rf.call(e,R,E,"get",T[E],k,x,0,r.stringFilter);e._op&&e._op[v]&&e.kill(R,e._op[v]),y&&e._pt&&(Mr=e,Ft.killTweensOf(R,H,e.globalTime(t)),ne=!e.parent,Mr=0),e._pt&&l&&(ru[N.id]=1)}I&&vm(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!ne,d&&t<=0&&S.render(vi,!0,!0)},Yv=function(e,t,n,r,s,o,a,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,h,d,f;if(!c)for(c=e._ptCache[t]=[],d=e._ptLookup,f=e._targets.length;f--;){if(u=d[f][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return cu=1,e.vars[t]="+=0",Cf(e,a),cu=0,l?jo(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(f=c.length;f--;)h=c[f],u=h._pt||h,u.s=(r||r===0)&&!s?r:u.s+(r||0)+o*u.c,u.c=n-u.s,h.e&&(h.e=Vt(n)+wn(h.e)),h.b&&(h.b=u.s+wn(h.b))},$v=function(e,t){var n=e[0]?ts(e[0]).harness:0,r=n&&n.aliases,s,o,a,l;if(!r)return t;s=to({},t);for(o in r)if(o in s)for(l=r[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},Kv=function(e,t,n,r){var s=t.ease||r||"power1.inOut",o,a;if(Cn(t))a=n[e]||(n[e]=[]),t.forEach(function(l,c){return a.push({t:c/(t.length-1)*100,v:l,e:s})});else for(o in t)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:s})},ko=function(e,t,n,r,s){return Gt(e)?e.call(t,n,r,s):dn(e)&&~e.indexOf("random(")?ta(e):e},Nl=Tf+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",pm={};Xn(Nl+",id,stagger,delay,duration,paused,scrollTrigger",function(i){return pm[i]=1});Nl=Nl.split(",");var Qt=function(i){Up(e,i);function e(n,r,s,o){var a;typeof r=="number"&&(s.duration=r,r=s,s=null),a=i.call(this,o?r:Fo(r))||this;var l=a.vars,c=l.duration,u=l.delay,h=l.immediateRender,d=l.stagger,f=l.overwrite,_=l.keyframes,g=l.defaults,m=l.scrollTrigger,p=r.parent||Ft,x=(Cn(n)||Bp(n)?lr(n[0]):"length"in r)?[n]:xi(n),y,S,w,T,v,E,P,R;if(a._targets=x.length?wf(x):jo("GSAP target "+n+" not found. https://gsap.com",!ai.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=f,_||d||Ta(c)||Ta(u)){r=a.vars;var I=r.easeReverse||r.yoyoEase;if(y=a.timeline=new zn({data:"nested",defaults:g||{},targets:p&&p.data==="nested"?p.vars.targets:x}),y.kill(),y.parent=y._dp=Qi(a),y._start=0,d||Ta(c)||Ta(u)){if(T=x.length,P=d&&tm(d),Gi(d))for(v in d)~Nl.indexOf(v)&&(R||(R={}),R[v]=d[v]);for(S=0;S<T;S++)w=Ll(r,pm),w.stagger=0,I&&(w.easeReverse=I),R&&to(w,R),E=x[S],w.duration=+ko(c,Qi(a),S,E,x),w.delay=(+ko(u,Qi(a),S,E,x)||0)-a._delay,!d&&T===1&&w.delay&&(a._delay=u=w.delay,a._start+=u,w.delay=0),y.to(E,w,P?P(S,E,x):0),y._ease=dt.none;y.duration()?c=u=0:a.timeline=0}else if(_){Fo(ui(y.vars.defaults,{ease:"none"})),y._ease=is(_.ease||r.ease||"none");var N=0,X,L,H;if(Cn(_))_.forEach(function(k){return y.to(x,k,">")}),y.duration();else{w={};for(v in _)v==="ease"||v==="easeEach"||Kv(v,_[v],w,_.easeEach);for(v in w)for(X=w[v].sort(function(k,U){return k.t-U.t}),N=0,S=0;S<X.length;S++)L=X[S],H={ease:L.e,duration:(L.t-(S?X[S-1].t:0))/100*c},H[v]=L.v,y.to(x,H,N),N+=H.duration;y.duration()<c&&y.to({},{duration:c-y.duration()})}}c||a.duration(c=y.duration())}else a.timeline=0;return f===!0&&!xf&&(Mr=Qi(a),Ft.killTweensOf(x),Mr=0),Oi(p,Qi(a),s),r.reversed&&a.reverse(),r.paused&&a.paused(!0),(h||!c&&!_&&a._start===Ut(p._time)&&Wn(h)&&Tv(Qi(a))&&p.data!=="nested")&&(a._tTime=-bt,a.render(Math.max(0,-u)||0)),m&&Jp(Qi(a),m),a}var t=e.prototype;return t.render=function(r,s,o){var a=this._time,l=this._tDur,c=this._dur,u=r<0,h=r>l-bt&&!u?l:r<bt?0:r,d,f,_,g,m,p,x,y;if(!c)Av(this,r,s,o);else if(h!==this._tTime||!r||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(d=h,y=this.timeline,this._repeat){if(g=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(g*100+r,s,o);if(d=Ut(h%g),h===l?(_=this._repeat,d=c):(m=Ut(h/g),_=~~m,_&&_===m?(d=c,_--):d>c&&(d=c)),p=this._yoyo&&_&1,p&&(d=c-d),m=no(this._tTime,g),d===a&&!o&&this._initted&&_===m)return this._tTime=h,this;_!==m&&this.vars.repeatRefresh&&!p&&!this._lock&&d!==g&&this._initted&&(this._lock=o=1,this.render(Ut(g*_),!0).invalidate()._lock=0)}if(!this._initted){if(Qp(this,u?r:d,o,s,h))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&_!==m))return this;if(c!==this._dur)return this.render(r,s,o)}if(this._rEase){var S=d<a;if(S!==this._inv){var w=S?a:c-a;this._inv=S,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=w?(S?-1:1)/w:0,this._invScale=S?-this.ratio:1-this.ratio,this._invEase=S?this._rEase:this._ease}this.ratio=x=this._invRatio+this._invScale*this._invEase((d-this._invTime)*this._invRecip)}else this.ratio=x=this._ease(d/c);if(this._from&&(this.ratio=x=1-x),this._tTime=h,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&h&&!s&&!m&&(si(this,"onStart"),this._tTime!==h))return this;for(f=this._pt;f;)f.r(x,f.d),f=f._next;y&&y.render(r<0?r:y._dur*y._ease(d/this._dur),s,o)||this._startAt&&(this._zTime=r),this._onUpdate&&!s&&(u&&su(this,r,s,o),si(this,"onUpdate")),this._repeat&&_!==m&&this.vars.onRepeat&&!s&&this.parent&&si(this,"onRepeat"),(h===this._tDur||!h)&&this._tTime===h&&(u&&!this._onUpdate&&su(this,r,!0,!0),(r||!c)&&(h===this._tDur&&this._ts>0||!h&&this._ts<0)&&Dr(this,1),!s&&!(u&&!a)&&(h||a||p)&&(si(this,h===l?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(r){return(!r||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(r),i.prototype.invalidate.call(this,r)},t.resetTo=function(r,s,o,a,l){na||ri.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||Cf(this,c),u=this._ease(c/this._dur),Yv(this,r,s,o,a,u,c,l)?this.resetTo(r,s,o,a,1):(nc(this,0),this.parent||Kp(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(r,s){if(s===void 0&&(s="all"),!r&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?Ro(this):this.scrollTrigger&&this.scrollTrigger.kill(!!gn),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(r,s,Mr&&Mr.vars.overwrite!==!0)._first||Ro(this),this.parent&&o!==this.timeline.totalDuration()&&io(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=r?xi(r):a,c=this._ptLookup,u=this._pt,h,d,f,_,g,m,p;if((!s||s==="all")&&Ev(a,l))return s==="all"&&(this._pt=0),Ro(this);for(h=this._op=this._op||[],s!=="all"&&(dn(s)&&(g={},Xn(s,function(x){return g[x]=1}),s=g),s=$v(a,s)),p=a.length;p--;)if(~l.indexOf(a[p])){d=c[p],s==="all"?(h[p]=s,_=d,f={}):(f=h[p]=h[p]||{},_=s);for(g in _)m=d&&d[g],m&&((!("kill"in m.d)||m.d.kill(g)===!0)&&ec(this,m,"_pt"),delete d[g]),f!=="all"&&(f[g]=1)}return this._initted&&!this._pt&&u&&Ro(this),this},e.to=function(r,s){return new e(r,s,arguments[2])},e.from=function(r,s){return Bo(1,arguments)},e.delayedCall=function(r,s,o,a){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:r,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(r,s,o){return Bo(2,arguments)},e.set=function(r,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(r,s)},e.killTweensOf=function(r,s,o){return Ft.killTweensOf(r,s,o)},e}(ia);ui(Qt.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Xn("staggerTo,staggerFrom,staggerFromTo",function(i){Qt[i]=function(){var e=new zn,t=ou.call(arguments,0);return t.splice(i==="staggerFromTo"?5:4,0,0),e[i].apply(e,t)}});var Pf=function(e,t,n){return e[t]=n},mm=function(e,t,n){return e[t](n)},Zv=function(e,t,n,r){return e[t](r.fp,n)},Jv=function(e,t,n){return e.setAttribute(t,n)},Lf=function(e,t){return Gt(e[t])?mm:Sf(e[t])&&e.setAttribute?Jv:Pf},_m=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},Qv=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},gm=function(e,t){var n=t._pt,r="";if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;n;)r=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+r,n=n._next;r+=t.c}t.set(t.t,t.p,r,t)},Df=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},jv=function(e,t,n,r){for(var s=this._pt,o;s;)o=s._next,s.p===r&&s.modifier(e,t,n),s=o},ex=function(e){for(var t=this._pt,n,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?ec(this,t,"_pt"):t.dep||(n=1),t=r;return!n},tx=function(e,t,n,r){r.mSet(e,t,r.m.call(r.tween,n,r.mt),r)},vm=function(e){for(var t=e._pt,n,r,s,o;t;){for(n=t._next,r=s;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:o)?t._prev._next=t:s=t,(t._next=r)?r._prev=t:o=t,t=n}e._pt=s},qn=function(){function i(t,n,r,s,o,a,l,c,u){this.t=n,this.s=s,this.c=o,this.p=r,this.r=a||_m,this.d=l||this,this.set=c||Pf,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=i.prototype;return e.modifier=function(n,r,s){this.mSet=this.mSet||this.set,this.set=tx,this.m=n,this.mt=s,this.tween=r},i}();Xn(Tf+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(i){return bf[i]=1});ci.TweenMax=ci.TweenLite=Qt;ci.TimelineLite=ci.TimelineMax=zn;Ft=new zn({sortChildren:!1,defaults:Qo,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});ai.stringFilter=um;var rs=[],dl={},nx=[],Bd=0,ix=0,gc=function(e){return(dl[e]||nx).map(function(t){return t()})},ra=function(){var e=Date.now(),t=[];e-Bd>2&&(gc("matchMediaInit"),rs.forEach(function(n){var r=n.queries,s=n.conditions,o,a,l,c;for(a in r)o=Li.matchMedia(r[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(n.revert(),l&&t.push(n))}),gc("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(r){return n.add(null,r)})}),Bd=e,gc("matchMedia"))},xm=function(){function i(t,n){this.selector=n&&au(n),this.data=[],this._r=[],this.isReverted=!1,this.id=ix++,t&&this.add(t)}var e=i.prototype;return e.add=function(n,r,s){Gt(n)&&(s=r,r=n,n=Gt);var o=this,a=function(){var c=It,u=o.selector,h;return c&&c!==o&&c.data.push(o),s&&(o.selector=au(s)),It=o,h=r.apply(o,arguments),Gt(h)&&o._r.push(h),It=c,o.selector=u,o.isReverted=!1,h};return o.last=a,n===Gt?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},e.ignore=function(n){var r=It;It=null,n(this),It=r},e.getTweens=function(){var n=[];return this.data.forEach(function(r){return r instanceof i?n.push.apply(n,r.getTweens()):r instanceof Qt&&!(r.parent&&r.parent.data==="nested")&&n.push(r)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,r){var s=this;if(n?function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,h){return h.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof zn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Qt)&&c.revert&&c.revert(n);s._r.forEach(function(u){return u(n,s)}),s.isReverted=!0}():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),r){for(var o=rs.length;o--;)rs[o].id===this.id&&rs.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(ra):a.removeEventListener("change",ra)}),this._mqs=null}},e.revert=function(n){this.kill(n||{})},i}(),rx=function(){function i(t){this.contexts=[],this.scope=t,It&&It.data.push(this)}var e=i.prototype;return e.add=function(n,r,s){Gi(n)||(n={matches:n});var o=new xm(0,s||this.scope),a=o.conditions={},l,c,u;It&&!o.selector&&(o.selector=It.selector),this.contexts.push(o),r=o.add("onMatch",r),o.queries=n;for(c in n)c==="all"?u=1:(l=Li.matchMedia(n[c]),l&&(rs.indexOf(o)<0&&rs.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(ra):l.addEventListener("change",ra),(o._mqs||(o._mqs=[])).push(l)));return u&&r(o,function(h){return o.add(null,h)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(r){return r.kill(n,!0)})},i}(),Ol={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(r){return am(r)})},timeline:function(e){return new zn(e)},getTweensOf:function(e,t){return Ft.getTweensOf(e,t)},getProperty:function(e,t,n,r){dn(e)&&(e=xi(e)[0]);var s=ts(e||{}).get,o=n?$p:Yp;return n==="native"&&(n=""),e&&(t?o((ni[t]&&ni[t].get||s)(e,t,n,r)):function(a,l,c){return o((ni[a]&&ni[a].get||s)(e,a,l,c))})},quickSetter:function(e,t,n){if(e=xi(e),e.length>1){var r=e.map(function(u){return Kn.quickSetter(u,t,n)}),s=r.length;return function(u){for(var h=s;h--;)r[h](u)}}e=e[0]||{};var o=ni[t],a=ts(e),l=a.harness&&(a.harness.aliases||{})[t]||t,c=o?function(u){var h=new o;Gs._pt=0,h.init(e,n?u+n:u,Gs,0,[e]),h.render(1,h),Gs._pt&&Df(1,Gs)}:a.set(e,l);return o?c:function(u){return c(e,l,n?u+n:u,a,1)}},quickTo:function(e,t,n){var r,s=Kn.to(e,ui((r={},r[t]="+=0.1",r.paused=!0,r.stagger=0,r),n||{})),o=function(l,c,u){return s.resetTo(t,l,c,u)};return o.tween=s,o},isTweening:function(e){return Ft.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=is(e.ease,Qo.ease)),Id(Qo,e||{})},config:function(e){return Id(ai,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,r=e.plugins,s=e.defaults,o=e.extendTimeline;(r||"").split(",").forEach(function(a){return a&&!ni[a]&&!ci[a]&&jo(t+" effect requires "+a+" plugin.")}),hc[t]=function(a,l,c){return n(xi(a),ui(l||{},s),c)},o&&(zn.prototype[t]=function(a,l,c){return this.add(hc[t](a,Gi(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){dt[e]=is(t)},parseEase:function(e,t){return arguments.length?is(e,t):dt},getById:function(e){return Ft.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new zn(e),r,s;for(n.smoothChildTiming=Wn(e.smoothChildTiming),Ft.remove(n),n._dp=0,n._time=n._tTime=Ft._time,r=Ft._first;r;)s=r._next,(t||!(!r._dur&&r instanceof Qt&&r.vars.onComplete===r._targets[0]))&&Oi(n,r,r._start-r._delay),r=s;return Oi(Ft,n,0),n},context:function(e,t){return e?new xm(e,t):It},matchMedia:function(e){return new rx(e)},matchMediaRefresh:function(){return rs.forEach(function(e){var t=e.conditions,n,r;for(r in t)t[r]&&(t[r]=!1,n=1);n&&e.revert()})||ra()},addEventListener:function(e,t){var n=dl[e]||(dl[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=dl[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},utils:{wrap:Ov,wrapYoyo:Uv,distribute:tm,random:im,snap:nm,normalize:Nv,getUnit:wn,clamp:Pv,splitColor:lm,toArray:xi,selector:au,mapRange:sm,pipe:Dv,unitize:Iv,interpolate:Fv,shuffle:em},install:Gp,effects:hc,ticker:ri,updateRoot:zn.updateRoot,plugins:ni,globalTimeline:Ft,core:{PropTween:qn,globals:Vp,Tween:Qt,Timeline:zn,Animation:ia,getCache:ts,_removeLinkedListItem:ec,reverting:function(){return gn},context:function(e){return e&&It&&(It.data.push(e),e._ctx=It),It},suppressOverwrites:function(e){return xf=e}}};Xn("to,from,fromTo,delayedCall,set,killTweensOf",function(i){return Ol[i]=Qt[i]});ri.add(zn.updateRoot);Gs=Ol.to({},{duration:0});var sx=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},ox=function(e,t){var n=e._targets,r,s,o;for(r in t)for(s=n.length;s--;)o=e._ptLookup[s][r],o&&(o=o.d)&&(o._pt&&(o=sx(o,r)),o&&o.modifier&&o.modifier(t[r],e,n[s],r))},vc=function(e,t){return{name:e,headless:1,rawVars:1,init:function(r,s,o){o._onInit=function(a){var l,c;if(dn(s)&&(l={},Xn(s,function(u){return l[u]=1}),s=l),t){l={};for(c in s)l[c]=t(s[c]);s=l}ox(a,s)}}}},Kn=Ol.registerPlugin({name:"attr",init:function(e,t,n,r,s){var o,a,l;this.tween=n;for(o in t)l=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(l||0)+"",t[o],r,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(e,t){for(var n=t._pt;n;)gn?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},vc("roundProps",lu),vc("modifiers"),vc("snap",nm))||Ol;Qt.version=zn.version=Kn.version="3.15.1";Hp=1;Mf()&&ro();dt.Power0;dt.Power1;dt.Power2;dt.Power3;dt.Power4;dt.Linear;dt.Quad;dt.Cubic;dt.Quart;dt.Quint;dt.Strong;dt.Elastic;dt.Back;dt.SteppedEase;dt.Bounce;dt.Sine;dt.Expo;dt.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var kd,yr,Xs,If,Qr,zd,Nf,ax=function(){return typeof window<"u"},cr={},$r=180/Math.PI,qs=Math.PI/180,ys=Math.atan2,Hd=1e8,Of=/([A-Z])/g,lx=/(left|right|width|margin|padding|x)/i,cx=/[\s,\(]\S/,Ui={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},uu=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},ux=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},fx=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},dx=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},hx=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},Sm=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},Mm=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},px=function(e,t,n){return e.style[t]=n},mx=function(e,t,n){return e.style.setProperty(t,n)},_x=function(e,t,n){return e._gsap[t]=n},gx=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},vx=function(e,t,n,r,s){var o=e._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},xx=function(e,t,n,r,s){var o=e._gsap;o[t]=n,o.renderTransform(s,o)},Bt="transform",Yn=Bt+"Origin",Sx=function i(e,t){var n=this,r=this.target,s=r.style,o=r._gsap;if(e in cr&&s){if(this.tfm=this.tfm||{},e!=="transform")e=Ui[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return n.tfm[a]=ji(r,a)}):this.tfm[e]=o.x?o[e]:ji(r,e),e===Yn&&(this.tfm.zOrigin=o.zOrigin);else return Ui.transform.split(",").forEach(function(a){return i.call(n,a,t)});if(this.props.indexOf(Bt)>=0)return;o.svg&&(this.svgo=r.getAttribute("data-svg-origin"),this.props.push(Yn,t,"")),e=Bt}(s||t)&&this.props.push(e,t,s[e])},ym=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},Mx=function(){var e=this.props,t=this.target,n=t.style,r=t._gsap,s,o;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?n[e[s]]=e[s+2]:n.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(Of,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)r[o]=this.tfm[o];r.svg&&(r.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=Nf(),(!s||!s.isStart)&&!n[Bt]&&(ym(n),r.zOrigin&&n[Yn]&&(n[Yn]+=" "+r.zOrigin+"px",r.zOrigin=0,r.renderTransform()),r.uncache=1)}},Em=function(e,t){var n={target:e,props:[],revert:Mx,save:Sx};return e._gsap||Kn.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(r){return n.save(r)}),n},bm,fu=function(e,t){var n=yr.createElementNS?yr.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):yr.createElement(e);return n&&n.style?n:yr.createElement(e)},oi=function i(e,t,n){var r=getComputedStyle(e);return r[t]||r.getPropertyValue(t.replace(Of,"-$1").toLowerCase())||r.getPropertyValue(t)||!n&&i(e,so(t)||t,1)||""},Gd="O,Moz,ms,Ms,Webkit".split(","),so=function(e,t,n){var r=t||Qr,s=r.style,o=5;if(e in s&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(Gd[o]+e in s););return o<0?null:(o===3?"ms":o>=0?Gd[o]:"")+e},du=function(){ax()&&window.document&&(kd=window,yr=kd.document,Xs=yr.documentElement,Qr=fu("div")||{style:{}},fu("div"),Bt=so(Bt),Yn=Bt+"Origin",Qr.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",bm=!!so("perspective"),Nf=Kn.core.reverting,If=1)},Vd=function(e){var t=e.ownerSVGElement,n=fu("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),r=e.cloneNode(!0),s;r.style.display="block",n.appendChild(r),Xs.appendChild(n);try{s=r.getBBox()}catch{}return n.removeChild(r),Xs.removeChild(n),s},Wd=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},Tm=function(e){var t,n;try{t=e.getBBox()}catch{t=Vd(e),n=1}return t&&(t.width||t.height)||n||(t=Vd(e)),t&&!t.width&&!t.x&&!t.y?{x:+Wd(e,["x","cx","x1"])||0,y:+Wd(e,["y","cy","y1"])||0,width:0,height:0}:t},wm=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&Tm(e))},Ir=function(e,t){if(t){var n=e.style,r;t in cr&&t!==Yn&&(t=Bt),n.removeProperty?(r=t.substr(0,2),(r==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(r==="--"?t:t.replace(Of,"-$1").toLowerCase())):n.removeAttribute(t)}},Er=function(e,t,n,r,s,o){var a=new qn(e._pt,t,n,0,1,o?Mm:Sm);return e._pt=a,a.b=r,a.e=s,e._props.push(n),a},Xd={deg:1,rad:1,turn:1},yx={grid:1,flex:1},Nr=function i(e,t,n,r){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=Qr.style,l=lx.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),h=100,d=r==="px",f=r==="%",_,g,m,p;if(r===o||!s||Xd[r]||Xd[o])return s;if(o!=="px"&&!d&&(s=i(e,t,n,"px")),p=e.getCTM&&wm(e),(f||o==="%")&&(cr[t]||~t.indexOf("adius")))return _=p?e.getBBox()[l?"width":"height"]:e[u],Vt(f?s/_*h:s/100*_);if(a[l?"width":"height"]=h+(d?o:r),g=r!=="rem"&&~t.indexOf("adius")||r==="em"&&e.appendChild&&!c?e:e.parentNode,p&&(g=(e.ownerSVGElement||{}).parentNode),(!g||g===yr||!g.appendChild)&&(g=yr.body),m=g._gsap,m&&f&&m.width&&l&&m.time===ri.time&&!m.uncache)return Vt(s/m.width*h);if(f&&(t==="height"||t==="width")){var x=e.style[t];e.style[t]=h+r,_=e[u],x?e.style[t]=x:Ir(e,t)}else(f||o==="%")&&!yx[oi(g,"display")]&&(a.position=oi(e,"position")),g===e&&(a.position="static"),g.appendChild(Qr),_=Qr[u],g.removeChild(Qr),a.position="absolute";return l&&f&&(m=ts(g),m.time=ri.time,m.width=g[u]),Vt(d?_*s/h:_&&s?h/_*s:0)},ji=function(e,t,n,r){var s;return If||du(),t in Ui&&t!=="transform"&&(t=Ui[t],~t.indexOf(",")&&(t=t.split(",")[0])),cr[t]&&t!=="transform"?(s=oa(e,r),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:Fl(oi(e,Yn))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||r||~(s+"").indexOf("calc("))&&(s=Ul[t]&&Ul[t](e,t,n)||oi(e,t)||Xp(e,t)||(t==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?Nr(e,t,s,n)+n:s},Ex=function(e,t,n,r){if(!n||n==="none"){var s=so(t,e,1),o=s&&oi(e,s,1);o&&o!==n?(t=s,n=o):t==="borderColor"&&(n=oi(e,"borderTopColor"))}var a=new qn(this._pt,e.style,t,0,1,gm),l=0,c=0,u,h,d,f,_,g,m,p,x,y,S,w;if(a.b=n,a.e=r,n+="",r+="",r.substring(0,6)==="var(--"&&(r=oi(e,r.substring(4,r.indexOf(")")))),r==="auto"&&(g=e.style[t],e.style[t]=r,r=oi(e,t)||r,g?e.style[t]=g:Ir(e,t)),u=[n,r],um(u),n=u[0],r=u[1],d=n.match(Hs)||[],w=r.match(Hs)||[],w.length){for(;h=Hs.exec(r);)m=h[0],x=r.substring(l,h.index),_?_=(_+1)%5:(x.substr(-5)==="rgba("||x.substr(-5)==="hsla(")&&(_=1),m!==(g=d[c++]||"")&&(f=parseFloat(g)||0,S=g.substr((f+"").length),m.charAt(1)==="="&&(m=Ws(f,m)+S),p=parseFloat(m),y=m.substr((p+"").length),l=Hs.lastIndex-y.length,y||(y=y||ai.units[t]||S,l===r.length&&(r+=y,a.e+=y)),S!==y&&(f=Nr(e,t,g,y)||0),a._pt={_next:a._pt,p:x||c===1?x:",",s:f,c:p-f,m:_&&_<4||t==="zIndex"?Math.round:0});a.c=l<r.length?r.substring(l,r.length):""}else a.r=t==="display"&&r==="none"?Mm:Sm;return zp.test(r)&&(a.e=0),this._pt=a,a},qd={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},bx=function(e){var t=e.split(" "),n=t[0],r=t[1]||"50%";return(n==="top"||n==="bottom"||r==="left"||r==="right")&&(e=n,n=r,r=e),t[0]=qd[n]||n,t[1]=qd[r]||r,t.join(" ")},Tx=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,r=n.style,s=t.u,o=n._gsap,a,l,c;if(s==="all"||s===!0)r.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],cr[a]&&(l=1,a=a==="transformOrigin"?Yn:Bt),Ir(n,a);l&&(Ir(n,Bt),o&&(o.svg&&n.removeAttribute("transform"),r.scale=r.rotate=r.translate="none",oa(n,1),o.uncache=1,ym(r)))}},Ul={clearProps:function(e,t,n,r,s){if(s.data!=="isFromStart"){var o=e._pt=new qn(e._pt,t,n,0,0,Tx);return o.u=r,o.pr=-10,o.tween=s,e._props.push(n),1}}},sa=[1,0,0,1,0,0],Am={},Rm=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},Yd=function(e){var t=oi(e,Bt);return Rm(t)?sa:t.substr(7).match(kp).map(Vt)},Uf=function(e,t){var n=e._gsap||ts(e),r=e.style,s=Yd(e),o,a,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?sa:s):(s===sa&&!e.offsetParent&&e!==Xs&&!n.svg&&(l=r.display,r.display="block",o=e.parentNode,(!o||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,a=e.nextElementSibling,Xs.appendChild(e)),s=Yd(e),l?r.display=l:Ir(e,"display"),c&&(a?o.insertBefore(e,a):o?o.appendChild(e):Xs.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},hu=function(e,t,n,r,s,o){var a=e._gsap,l=s||Uf(e,!0),c=a.xOrigin||0,u=a.yOrigin||0,h=a.xOffset||0,d=a.yOffset||0,f=l[0],_=l[1],g=l[2],m=l[3],p=l[4],x=l[5],y=t.split(" "),S=parseFloat(y[0])||0,w=parseFloat(y[1])||0,T,v,E,P;n?l!==sa&&(v=f*m-_*g)&&(E=S*(m/v)+w*(-g/v)+(g*x-m*p)/v,P=S*(-_/v)+w*(f/v)-(f*x-_*p)/v,S=E,w=P):(T=Tm(e),S=T.x+(~y[0].indexOf("%")?S/100*T.width:S),w=T.y+(~(y[1]||y[0]).indexOf("%")?w/100*T.height:w)),r||r!==!1&&a.smooth?(p=S-c,x=w-u,a.xOffset=h+(p*f+x*g)-p,a.yOffset=d+(p*_+x*m)-x):a.xOffset=a.yOffset=0,a.xOrigin=S,a.yOrigin=w,a.smooth=!!r,a.origin=t,a.originIsAbsolute=!!n,e.style[Yn]="0px 0px",o&&(Er(o,a,"xOrigin",c,S),Er(o,a,"yOrigin",u,w),Er(o,a,"xOffset",h,a.xOffset),Er(o,a,"yOffset",d,a.yOffset)),e.setAttribute("data-svg-origin",S+" "+w)},oa=function(e,t){var n=e._gsap||new dm(e);if("x"in n&&!t&&!n.uncache)return n;var r=e.style,s=n.scaleX<0,o="px",a="deg",l=getComputedStyle(e),c=oi(e,Yn)||"0",u,h,d,f,_,g,m,p,x,y,S,w,T,v,E,P,R,I,N,X,L,H,k,U,ne,V,C,J,_e,Ne,$,pe;return u=h=d=g=m=p=x=y=S=0,f=_=1,n.svg=!!(e.getCTM&&wm(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(r[Bt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Bt]!=="none"?l[Bt]:"")),r.scale=r.rotate=r.translate="none"),v=Uf(e,n.svg),n.svg&&(n.uncache?(ne=e.getBBox(),c=n.xOrigin-ne.x+"px "+(n.yOrigin-ne.y)+"px",U=""):U=!t&&e.getAttribute("data-svg-origin"),hu(e,U||c,!!U||n.originIsAbsolute,n.smooth!==!1,v)),w=n.xOrigin||0,T=n.yOrigin||0,v!==sa&&(I=v[0],N=v[1],X=v[2],L=v[3],u=H=v[4],h=k=v[5],v.length===6?(f=Math.sqrt(I*I+N*N),_=Math.sqrt(L*L+X*X),g=I||N?ys(N,I)*$r:0,x=X||L?ys(X,L)*$r+g:0,x&&(_*=Math.abs(Math.cos(x*qs))),n.svg&&(u-=w-(w*I+T*X),h-=T-(w*N+T*L))):(pe=v[6],Ne=v[7],C=v[8],J=v[9],_e=v[10],$=v[11],u=v[12],h=v[13],d=v[14],E=ys(pe,_e),m=E*$r,E&&(P=Math.cos(-E),R=Math.sin(-E),U=H*P+C*R,ne=k*P+J*R,V=pe*P+_e*R,C=H*-R+C*P,J=k*-R+J*P,_e=pe*-R+_e*P,$=Ne*-R+$*P,H=U,k=ne,pe=V),E=ys(-X,_e),p=E*$r,E&&(P=Math.cos(-E),R=Math.sin(-E),U=I*P-C*R,ne=N*P-J*R,V=X*P-_e*R,$=L*R+$*P,I=U,N=ne,X=V),E=ys(N,I),g=E*$r,E&&(P=Math.cos(E),R=Math.sin(E),U=I*P+N*R,ne=H*P+k*R,N=N*P-I*R,k=k*P-H*R,I=U,H=ne),m&&Math.abs(m)+Math.abs(g)>359.9&&(m=g=0,p=180-p),f=Vt(Math.sqrt(I*I+N*N+X*X)),_=Vt(Math.sqrt(k*k+pe*pe)),E=ys(H,k),x=Math.abs(E)>2e-4?E*$r:0,S=$?1/($<0?-$:$):0),n.svg&&(U=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!Rm(oi(e,Bt)),U&&e.setAttribute("transform",U))),Math.abs(x)>90&&Math.abs(x)<270&&(s?(f*=-1,x+=g<=0?180:-180,g+=g<=0?180:-180):(_*=-1,x+=x<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+o,n.y=h-((n.yPercent=h&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-h)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+o,n.z=d+o,n.scaleX=Vt(f),n.scaleY=Vt(_),n.rotation=Vt(g)+a,n.rotationX=Vt(m)+a,n.rotationY=Vt(p)+a,n.skewX=x+a,n.skewY=y+a,n.transformPerspective=S+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(r[Yn]=Fl(c)),n.xOffset=n.yOffset=0,n.force3D=ai.force3D,n.renderTransform=n.svg?Ax:bm?Cm:wx,n.uncache=0,n},Fl=function(e){return(e=e.split(" "))[0]+" "+e[1]},xc=function(e,t,n){var r=wn(t);return Vt(parseFloat(t)+parseFloat(Nr(e,"x",n+"px",r)))+r},wx=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,Cm(e,t)},Gr="0deg",So="0px",Vr=") ",Cm=function(e,t){var n=t||this,r=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,u=n.rotationY,h=n.rotationX,d=n.skewX,f=n.skewY,_=n.scaleX,g=n.scaleY,m=n.transformPerspective,p=n.force3D,x=n.target,y=n.zOrigin,S="",w=p==="auto"&&e&&e!==1||p===!0;if(y&&(h!==Gr||u!==Gr)){var T=parseFloat(u)*qs,v=Math.sin(T),E=Math.cos(T),P;T=parseFloat(h)*qs,P=Math.cos(T),o=xc(x,o,v*P*-y),a=xc(x,a,-Math.sin(T)*-y),l=xc(x,l,E*P*-y+y)}m!==So&&(S+="perspective("+m+Vr),(r||s)&&(S+="translate("+r+"%, "+s+"%) "),(w||o!==So||a!==So||l!==So)&&(S+=l!==So||w?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+Vr),c!==Gr&&(S+="rotate("+c+Vr),u!==Gr&&(S+="rotateY("+u+Vr),h!==Gr&&(S+="rotateX("+h+Vr),(d!==Gr||f!==Gr)&&(S+="skew("+d+", "+f+Vr),(_!==1||g!==1)&&(S+="scale("+_+", "+g+Vr),x.style[Bt]=S||"translate(0, 0)"},Ax=function(e,t){var n=t||this,r=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,u=n.skewY,h=n.scaleX,d=n.scaleY,f=n.target,_=n.xOrigin,g=n.yOrigin,m=n.xOffset,p=n.yOffset,x=n.forceCSS,y=parseFloat(o),S=parseFloat(a),w,T,v,E,P;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=qs,c*=qs,w=Math.cos(l)*h,T=Math.sin(l)*h,v=Math.sin(l-c)*-d,E=Math.cos(l-c)*d,c&&(u*=qs,P=Math.tan(c-u),P=Math.sqrt(1+P*P),v*=P,E*=P,u&&(P=Math.tan(u),P=Math.sqrt(1+P*P),w*=P,T*=P)),w=Vt(w),T=Vt(T),v=Vt(v),E=Vt(E)):(w=h,E=d,T=v=0),(y&&!~(o+"").indexOf("px")||S&&!~(a+"").indexOf("px"))&&(y=Nr(f,"x",o,"px"),S=Nr(f,"y",a,"px")),(_||g||m||p)&&(y=Vt(y+_-(_*w+g*v)+m),S=Vt(S+g-(_*T+g*E)+p)),(r||s)&&(P=f.getBBox(),y=Vt(y+r/100*P.width),S=Vt(S+s/100*P.height)),P="matrix("+w+","+T+","+v+","+E+","+y+","+S+")",f.setAttribute("transform",P),x&&(f.style[Bt]=P)},Rx=function(e,t,n,r,s){var o=360,a=dn(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?$r:1),c=l-r,u=r+c+"deg",h,d;return a&&(h=s.split("_")[1],h==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),h==="cw"&&c<0?c=(c+o*Hd)%o-~~(c/o)*o:h==="ccw"&&c>0&&(c=(c-o*Hd)%o-~~(c/o)*o)),e._pt=d=new qn(e._pt,t,n,r,c,ux),d.e=u,d.u="deg",e._props.push(n),d},$d=function(e,t){for(var n in t)e[n]=t[n];return e},Cx=function(e,t,n){var r=$d({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,u,h,d,f,_;r.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[Bt]=t,a=oa(n,1),Ir(n,Bt),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Bt],o[Bt]=t,a=oa(n,1),o[Bt]=c);for(l in cr)c=r[l],u=a[l],c!==u&&s.indexOf(l)<0&&(f=wn(c),_=wn(u),h=f!==_?Nr(n,l,c,_):parseFloat(c),d=parseFloat(u),e._pt=new qn(e._pt,a,l,h,d-h,uu),e._pt.u=_||0,e._props.push(l));$d(a,r)};Xn("padding,margin,Width,Radius",function(i,e){var t="Top",n="Right",r="Bottom",s="Left",o=(e<3?[t,n,r,s]:[t+s,t+n,r+n,r+s]).map(function(a){return e<2?i+a:"border"+a+i});Ul[e>1?"border"+i:i]=function(a,l,c,u,h){var d,f;if(arguments.length<4)return d=o.map(function(_){return ji(a,_,c)}),f=d.join(" "),f.split(d[0]).length===5?d[0]:f;d=(u+"").split(" "),f={},o.forEach(function(_,g){return f[_]=d[g]=d[g]||d[(g-1)/2|0]}),a.init(l,f,h)}});var Pm={name:"css",register:du,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,r,s){var o=this._props,a=e.style,l=n.vars.startAt,c,u,h,d,f,_,g,m,p,x,y,S,w,T,v,E,P;If||du(),this.styles=this.styles||Em(e),E=this.styles.props,this.tween=n;for(g in t)if(g!=="autoRound"&&(u=t[g],!(ni[g]&&hm(g,t,n,r,e,s)))){if(f=typeof u,_=Ul[g],f==="function"&&(u=u.call(n,r,e,s),f=typeof u),f==="string"&&~u.indexOf("random(")&&(u=ta(u)),_)_(this,e,g,u,n)&&(v=1);else if(g.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(g)+"").trim(),u+="",Cr.lastIndex=0,Cr.test(c)||(m=wn(c),p=wn(u),p?m!==p&&(c=Nr(e,g,c,p)+p):m&&(u+=m)),this.add(a,"setProperty",c,u,r,s,0,0,g),o.push(g),E.push(g,0,a[g]);else if(f!=="undefined"){if(l&&g in l?(c=typeof l[g]=="function"?l[g].call(n,r,e,s):l[g],dn(c)&&~c.indexOf("random(")&&(c=ta(c)),wn(c+"")||c==="auto"||(c+=ai.units[g]||wn(ji(e,g))||""),(c+"").charAt(1)==="="&&(c=ji(e,g))):c=ji(e,g),d=parseFloat(c),x=f==="string"&&u.charAt(1)==="="&&u.substr(0,2),x&&(u=u.substr(2)),h=parseFloat(u),g in Ui&&(g==="autoAlpha"&&(d===1&&ji(e,"visibility")==="hidden"&&h&&(d=0),E.push("visibility",0,a.visibility),Er(this,a,"visibility",d?"inherit":"hidden",h?"inherit":"hidden",!h)),g!=="scale"&&g!=="transform"&&(g=Ui[g],~g.indexOf(",")&&(g=g.split(",")[0]))),y=g in cr,y){if(this.styles.save(g),P=u,f==="string"&&u.substring(0,6)==="var(--"){if(u=oi(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var R=e.style.perspective;e.style.perspective=u,u=oi(e,"perspective"),R?e.style.perspective=R:Ir(e,"perspective")}h=parseFloat(u)}if(S||(w=e._gsap,w.renderTransform&&!t.parseTransform||oa(e,t.parseTransform),T=t.smoothOrigin!==!1&&w.smooth,S=this._pt=new qn(this._pt,a,Bt,0,1,w.renderTransform,w,0,-1),S.dep=1),g==="scale")this._pt=new qn(this._pt,w,"scaleY",w.scaleY,(x?Ws(w.scaleY,x+h):h)-w.scaleY||0,uu),this._pt.u=0,o.push("scaleY",g),g+="X";else if(g==="transformOrigin"){E.push(Yn,0,a[Yn]),u=bx(u),w.svg?hu(e,u,0,T,0,this):(p=parseFloat(u.split(" ")[2])||0,p!==w.zOrigin&&Er(this,w,"zOrigin",w.zOrigin,p),Er(this,a,g,Fl(c),Fl(u)));continue}else if(g==="svgOrigin"){hu(e,u,1,T,0,this);continue}else if(g in Am){Rx(this,w,g,d,x?Ws(d,x+u):u);continue}else if(g==="smoothOrigin"){Er(this,w,"smooth",w.smooth,u);continue}else if(g==="force3D"){w[g]=u;continue}else if(g==="transform"){Cx(this,u,e);continue}}else g in a||(g=so(g)||g);if(y||(h||h===0)&&(d||d===0)&&!cx.test(u)&&g in a)m=(c+"").substr((d+"").length),h||(h=0),p=wn(u)||(g in ai.units?ai.units[g]:m),m!==p&&(d=Nr(e,g,c,p)),this._pt=new qn(this._pt,y?w:a,g,d,(x?Ws(d,x+h):h)-d,!y&&(p==="px"||g==="zIndex")&&t.autoRound!==!1?hx:uu),this._pt.u=p||0,y&&P!==u?(this._pt.b=c,this._pt.e=P,this._pt.r=dx):m!==p&&p!=="%"&&(this._pt.b=c,this._pt.r=fx);else if(g in a)Ex.call(this,e,g,c,x?x+u:u);else if(g in e)this.add(e,g,c||e[g],x?x+u:u,r,s);else if(g!=="parseTransform"){Ef(g,u);continue}y||(g in a?E.push(g,0,a[g]):typeof e[g]=="function"?E.push(g,2,e[g]()):E.push(g,1,c||e[g])),o.push(g)}}v&&vm(this)},render:function(e,t){if(t.tween._time||!Nf())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:ji,aliases:Ui,getSetter:function(e,t,n){var r=Ui[t];return r&&r.indexOf(",")<0&&(t=r),t in cr&&t!==Yn&&(e._gsap.x||ji(e,"x"))?n&&zd===n?t==="scale"?gx:_x:(zd=n||{})&&(t==="scale"?vx:xx):e.style&&!Sf(e.style[t])?px:~t.indexOf("-")?mx:Lf(e,t)},core:{_removeProperty:Ir,_getMatrix:Uf}};Kn.utils.checkPrefix=so;Kn.core.getStyleSaver=Em;(function(i,e,t,n){var r=Xn(i+","+e+","+t,function(s){cr[s]=1});Xn(e,function(s){ai.units[s]="deg",Am[s]=1}),Ui[r[13]]=i+","+e,Xn(n,function(s){var o=s.split(":");Ui[o[1]]=r[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Xn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(i){ai.units[i]="px"});Kn.registerPlugin(Pm);var fn=Kn.registerPlugin(Pm)||Kn;fn.core.Tween;function Px(i,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(i,n.key,n)}}function Lx(i,e,t){return e&&Px(i.prototype,e),i}/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var mn,hl,Hn,br,Tr,Ys,Lm,Kr,$s,Dm,nr,Ti,Im,Nm=function(){return mn||typeof window<"u"&&(mn=window.gsap)&&mn.registerPlugin&&mn},Om=1,Vs=[],nt=[],zi=[],zo=Date.now,pu=function(e,t){return t},Dx=function(){var e=$s.core,t=e.bridge||{},n=e._scrollers,r=e._proxies;n.push.apply(n,nt),r.push.apply(r,zi),nt=n,zi=r,pu=function(o,a){return t[o](a)}},Pr=function(e,t){return~zi.indexOf(e)&&zi[zi.indexOf(e)+1][t]},Ho=function(e){return!!~Dm.indexOf(e)},Dn=function(e,t,n,r,s){return e.addEventListener(t,n,{passive:r!==!1,capture:!!s})},Ln=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},wa="scrollLeft",Aa="scrollTop",mu=function(){return nr&&nr.isPressed||nt.cache++},Bl=function(e,t){var n=function r(s){if(s||s===0){Om&&Hn.history.scrollRestoration!=="manual"&&(Hn.history.scrollRestoration="manual");var o=nr&&nr.isPressed;s=r.v=Math.round(s)||(nr&&nr.iOS?1:0),e(s),r.cacheID=nt.cache,o&&pu("ss",s)}else(t||nt.cache!==r.cacheID||pu("ref"))&&(r.cacheID=nt.cache,r.v=e());return r.v+r.offset};return n.offset=0,e&&n},Fn={s:wa,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Bl(function(i){return arguments.length?Hn.scrollTo(i,rn.sc()):Hn.pageXOffset||br[wa]||Tr[wa]||Ys[wa]||0})},rn={s:Aa,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Fn,sc:Bl(function(i){return arguments.length?Hn.scrollTo(Fn.sc(),i):Hn.pageYOffset||br[Aa]||Tr[Aa]||Ys[Aa]||0})},kn=function(e,t){return(t&&t._ctx&&t._ctx.selector||mn.utils.toArray)(e)[0]||(typeof e=="string"&&mn.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},Ix=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},Or=function(e,t){var n=t.s,r=t.sc;Ho(e)&&(e=br.scrollingElement||Tr);var s=nt.indexOf(e),o=r===rn.sc?1:2;!~s&&(s=nt.push(e)-1),nt[s+o]||Dn(e,"scroll",mu);var a=nt[s+o],l=a||(nt[s+o]=Bl(Pr(e,n),!0)||(Ho(e)?r:Bl(function(c){return arguments.length?e[n]=c:e[n]})));return l.target=e,a||(l.smooth=mn.getProperty(e,"scrollBehavior")==="smooth"),l},_u=function(e,t,n){var r=e,s=e,o=zo(),a=o,l=t||50,c=Math.max(500,l*3),u=function(_,g){var m=zo();g||m-o>l?(s=r,r=_,a=o,o=m):n?r+=_:r=s+(_-s)/(m-a)*(o-a)},h=function(){s=r=n?0:r,a=o=0},d=function(_){var g=a,m=s,p=zo();return(_||_===0)&&_!==r&&u(_),o===a||p-a>c?0:(r+(n?m:-m))/((n?p:o)-g)*1e3};return{update:u,reset:h,getVelocity:d}},Mo=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},Kd=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},Um=function(){$s=mn.core.globals().ScrollTrigger,$s&&$s.core&&Dx()},Fm=function(e){return mn=e||Nm(),!hl&&mn&&typeof document<"u"&&document.body&&(Hn=window,br=document,Tr=br.documentElement,Ys=br.body,Dm=[Hn,br,Tr,Ys],mn.utils.clamp,Im=mn.core.context||function(){},Kr="onpointerenter"in Ys?"pointer":"mouse",Lm=Wt.isTouch=Hn.matchMedia&&Hn.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in Hn||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Ti=Wt.eventTypes=("ontouchstart"in Tr?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Tr?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return Om=0},500),hl=1),$s||Um(),hl};Fn.op=rn;nt.cache=0;var Wt=function(){function i(t){this.init(t)}var e=i.prototype;return e.init=function(n){hl||Fm(mn)||console.warn("Please gsap.registerPlugin(Observer)"),$s||Um();var r=n.tolerance,s=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,h=n.onStop,d=n.onStopDelay,f=n.ignore,_=n.wheelSpeed,g=n.event,m=n.onDragStart,p=n.onDragEnd,x=n.onDrag,y=n.onPress,S=n.onRelease,w=n.onRight,T=n.onLeft,v=n.onUp,E=n.onDown,P=n.onChangeX,R=n.onChangeY,I=n.onChange,N=n.onToggleX,X=n.onToggleY,L=n.onHover,H=n.onHoverEnd,k=n.onMove,U=n.ignoreCheck,ne=n.isNormalizer,V=n.onGestureStart,C=n.onGestureEnd,J=n.onWheel,_e=n.onEnable,Ne=n.onDisable,$=n.onClick,pe=n.scrollSpeed,ae=n.capture,Me=n.allowClicks,fe=n.lockAxis,Oe=n.onLockAxis;this.target=a=kn(a)||Tr,this.vars=n,f&&(f=mn.utils.toArray(f)),r=r||1e-9,s=s||0,_=_||1,pe=pe||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(Hn.getComputedStyle(Ys).lineHeight)||22);var it,Le,Ve,Ue,Re,qe,Te,q=this,Xe=0,pt=0,ht=n.passive||!u&&n.passive!==!1,Qe=Or(a,Fn),_t=Or(a,rn),Ct=Qe(),F=_t(),rt=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Ti[0]==="pointerdown",at=Ho(a),Se=a.ownerDocument||br,oe=[0,0,0],We=[0,0,0],De=0,He=function(){return De=zo()},A=function(me,ie){return(q.event=me)&&f&&Ix(me.target,f)||ie&&rt&&me.pointerType!=="touch"||U&&U(me,ie)},M=function(){q._vx.reset(),q._vy.reset(),Le.pause(),h&&h(q)},z=function(){var me=q.deltaX=Kd(oe),ie=q.deltaY=Kd(We),re=Math.abs(me)>=r,ye=Math.abs(ie)>=r;I&&(re||ye)&&I(q,me,ie,oe,We),re&&(w&&q.deltaX>0&&w(q),T&&q.deltaX<0&&T(q),P&&P(q),N&&q.deltaX<0!=Xe<0&&N(q),Xe=q.deltaX,oe[0]=oe[1]=oe[2]=0),ye&&(E&&q.deltaY>0&&E(q),v&&q.deltaY<0&&v(q),R&&R(q),X&&q.deltaY<0!=pt<0&&X(q),pt=q.deltaY,We[0]=We[1]=We[2]=0),(Ue||Ve)&&(k&&k(q),Ve&&(m&&Ve===1&&m(q),x&&x(q),Ve=0),Ue=!1),qe&&!(qe=!1)&&Oe&&Oe(q),Re&&(J(q),Re=!1),it=0},le=function(me,ie,re){oe[re]+=me,We[re]+=ie,q._vx.update(me),q._vy.update(ie),c?it||(it=requestAnimationFrame(z)):z()},Q=function(me,ie){fe&&!Te&&(q.axis=Te=Math.abs(me)>Math.abs(ie)?"x":"y",qe=!0),Te!=="y"&&(oe[2]+=me,q._vx.update(me,!0)),Te!=="x"&&(We[2]+=ie,q._vy.update(ie,!0)),c?it||(it=requestAnimationFrame(z)):z()},de=function(me){if(!A(me,1)){me=Mo(me,u);var ie=me.clientX,re=me.clientY,ye=ie-q.x,se=re-q.y,Ce=q.isDragging;q.x=ie,q.y=re,(Ce||(ye||se)&&(Math.abs(q.startX-ie)>=s||Math.abs(q.startY-re)>=s))&&(Ve||(Ve=Ce?2:1),Ce||(q.isDragging=!0),Q(ye,se))}},ge=q.onPress=function(ce){A(ce,1)||ce&&ce.button||(q.axis=Te=null,Le.pause(),q.isPressed=!0,ce=Mo(ce),Xe=pt=0,q.startX=q.x=ce.clientX,q.startY=q.y=ce.clientY,q._vx.reset(),q._vy.reset(),Dn(ne?a:Se,Ti[1],de,ht,!0),q.deltaX=q.deltaY=0,y&&y(q))},W=q.onRelease=function(ce){if(!A(ce,1)){Ln(ne?a:Se,Ti[1],de,!0);var me=!isNaN(q.y-q.startY),ie=q.isDragging,re=ie&&(Math.abs(q.x-q.startX)>3||Math.abs(q.y-q.startY)>3),ye=Mo(ce);!re&&me&&(q._vx.reset(),q._vy.reset(),u&&Me&&mn.delayedCall(.08,function(){if(zo()-De>300&&!ce.defaultPrevented){if(ce.target.click)ce.target.click();else if(Se.createEvent){var se=Se.createEvent("MouseEvents");se.initMouseEvent("click",!0,!0,Hn,1,ye.screenX,ye.screenY,ye.clientX,ye.clientY,!1,!1,!1,!1,0,null),ce.target.dispatchEvent(se)}}})),q.isDragging=q.isGesturing=q.isPressed=!1,h&&ie&&!ne&&Le.restart(!0),Ve&&z(),p&&ie&&p(q),S&&S(q,re)}},j=function(me){return me.touches&&me.touches.length>1&&(q.isGesturing=!0)&&V(me,q.isDragging)},he=function(){return(q.isGesturing=!1)||C(q)},D=function(me){if(!A(me)){var ie=Qe(),re=_t();le((ie-Ct)*pe,(re-F)*pe,1),Ct=ie,F=re,h&&Le.restart(!0)}},te=function(me){if(!A(me)){me=Mo(me,u),J&&(Re=!0);var ie=(me.deltaMode===1?l:me.deltaMode===2?Hn.innerHeight:1)*_;le(me.deltaX*ie,me.deltaY*ie,0),h&&!ne&&Le.restart(!0)}},Z=function(me){if(!A(me)){var ie=me.clientX,re=me.clientY,ye=ie-q.x,se=re-q.y;q.x=ie,q.y=re,Ue=!0,h&&Le.restart(!0),(ye||se)&&Q(ye,se)}},ve=function(me){q.event=me,L(q)},ue=function(me){q.event=me,H(q)},xe=function(me){return A(me)||Mo(me,u)&&$(q)};Le=q._dc=mn.delayedCall(d||.25,M).pause(),q.deltaX=q.deltaY=0,q._vx=_u(0,50,!0),q._vy=_u(0,50,!0),q.scrollX=Qe,q.scrollY=_t,q.isDragging=q.isGesturing=q.isPressed=!1,Im(this),q.enable=function(ce){return q.isEnabled||(Dn(at?Se:a,"scroll",mu),o.indexOf("scroll")>=0&&Dn(at?Se:a,"scroll",D,ht,ae),o.indexOf("wheel")>=0&&Dn(a,"wheel",te,ht,ae),(o.indexOf("touch")>=0&&Lm||o.indexOf("pointer")>=0)&&(Dn(a,Ti[0],ge,ht,ae),Dn(Se,Ti[2],W),Dn(Se,Ti[3],W),Me&&Dn(a,"click",He,!0,!0),$&&Dn(a,"click",xe),V&&Dn(Se,"gesturestart",j),C&&Dn(Se,"gestureend",he),L&&Dn(a,Kr+"enter",ve),H&&Dn(a,Kr+"leave",ue),k&&Dn(a,Kr+"move",Z)),q.isEnabled=!0,q.isDragging=q.isGesturing=q.isPressed=Ue=Ve=!1,q._vx.reset(),q._vy.reset(),Ct=Qe(),F=_t(),ce&&ce.type&&ge(ce),_e&&_e(q)),q},q.disable=function(){q.isEnabled&&(Vs.filter(function(ce){return ce!==q&&Ho(ce.target)}).length||Ln(at?Se:a,"scroll",mu),q.isPressed&&(q._vx.reset(),q._vy.reset(),Ln(ne?a:Se,Ti[1],de,!0)),Ln(at?Se:a,"scroll",D,ae),Ln(a,"wheel",te,ae),Ln(a,Ti[0],ge,ae),Ln(Se,Ti[2],W),Ln(Se,Ti[3],W),Ln(a,"click",He,!0),Ln(a,"click",xe),Ln(Se,"gesturestart",j),Ln(Se,"gestureend",he),Ln(a,Kr+"enter",ve),Ln(a,Kr+"leave",ue),Ln(a,Kr+"move",Z),q.isEnabled=q.isPressed=q.isDragging=!1,Ne&&Ne(q))},q.kill=q.revert=function(){q.disable();var ce=Vs.indexOf(q);ce>=0&&Vs.splice(ce,1),nr===q&&(nr=0)},Vs.push(q),ne&&Ho(a)&&(nr=q),q.enable(g)},Lx(i,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),i}();Wt.version="3.15.1";Wt.create=function(i){return new Wt(i)};Wt.register=Fm;Wt.getAll=function(){return Vs.slice()};Wt.getById=function(i){return Vs.filter(function(e){return e.vars.id===i})[0]};Nm()&&mn.registerPlugin(Wt);/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Fe,Bs,tt,yt,ii,St,Ff,kl,aa,Go,Po,Ra,bn,ic,gu,On,Zd,Jd,ks,Bm,Sc,km,Nn,vu,zm,Hm,vr,xu,Bf,Ks,kf,Lr,Su,Mc,Ca=1,Tn=Date.now,yc=Tn(),Si=0,Lo=0,Qd=function(e,t,n){var r=ti(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return n["_"+t+"Clamp"]=r,r?e.substr(6,e.length-7):e},jd=function(e,t){return t&&(!ti(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},Nx=function i(){return Lo&&requestAnimationFrame(i)},eh=function(){return ic=1},th=function(){return ic=0},Di=function(e){return e},Do=function(e){return Math.round(e*1e5)/1e5||0},Gm=function(){return typeof window<"u"},Vm=function(){return Fe||Gm()&&(Fe=window.gsap)&&Fe.registerPlugin&&Fe},fs=function(e){return!!~Ff.indexOf(e)},Wm=function(e){return(e==="Height"?kf:tt["inner"+e])||ii["client"+e]||St["client"+e]},Xm=function(e){return Pr(e,"getBoundingClientRect")||(fs(e)?function(){return vl.width=tt.innerWidth,vl.height=kf,vl}:function(){return er(e)})},Ox=function(e,t,n){var r=n.d,s=n.d2,o=n.a;return(o=Pr(e,"getBoundingClientRect"))?function(){return o()[r]}:function(){return(t?Wm(s):e["client"+s])||0}},Ux=function(e,t){return!t||~zi.indexOf(e)?Xm(e):function(){return vl}},Fi=function(e,t){var n=t.s,r=t.d2,s=t.d,o=t.a;return Math.max(0,(n="scroll"+r)&&(o=Pr(e,n))?o()-Xm(e)()[s]:fs(e)?(ii[n]||St[n])-Wm(r):e[n]-e["offset"+r])},Pa=function(e,t){for(var n=0;n<ks.length;n+=3)(!t||~t.indexOf(ks[n+1]))&&e(ks[n],ks[n+1],ks[n+2])},ti=function(e){return typeof e=="string"},An=function(e){return typeof e=="function"},Io=function(e){return typeof e=="number"},Zr=function(e){return typeof e=="object"},yo=function(e,t,n){return e&&e.progress(t?0:1)&&n&&e.pause()},Es=function(e,t,n){if(e.enabled){var r=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);r&&r.totalTime&&(e.callbackAnimation=r)}},bs=Math.abs,qm="left",Ym="top",zf="right",Hf="bottom",ss="width",os="height",Vo="Right",Wo="Left",Xo="Top",qo="Bottom",Jt="padding",mi="margin",oo="Width",Gf="Height",nn="px",_i=function(e){return tt.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},Fx=function(e){var t=_i(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},nh=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},er=function(e,t){var n=t&&_i(e)[gu]!=="matrix(1, 0, 0, 1, 0, 0)"&&Fe.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),r=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),r},zl=function(e,t){var n=t.d2;return e["offset"+n]||e["client"+n]||0},$m=function(e){var t=[],n=e.labels,r=e.duration(),s;for(s in n)t.push(n[s]/r);return t},Bx=function(e){return function(t){return Fe.utils.snap($m(e),t)}},Vf=function(e){var t=Fe.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(r,s){return r-s});return n?function(r,s,o){o===void 0&&(o=.001);var a;if(!s)return t(r);if(s>0){for(r-=o,a=0;a<n.length;a++)if(n[a]>=r)return n[a];return n[a-1]}else for(a=n.length,r+=o;a--;)if(n[a]<=r)return n[a];return n[0]}:function(r,s,o){o===void 0&&(o=.001);var a=t(r);return!s||Math.abs(a-r)<o||a-r<0==s<0?a:t(s<0?r-e:r+e)}},kx=function(e){return function(t,n){return Vf($m(e))(t,n.direction)}},La=function(e,t,n,r){return n.split(",").forEach(function(s){return e(t,s,r)})},un=function(e,t,n,r,s){return e.addEventListener(t,n,{passive:!r,capture:!!s})},cn=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},Da=function(e,t,n){n=n&&n.wheelHandler,n&&(e(t,"wheel",n),e(t,"touchmove",n))},ih={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Ia={toggleActions:"play",anticipatePin:0},Hl={top:0,left:0,center:.5,bottom:1,right:1},pl=function(e,t){if(ti(e)){var n=e.indexOf("="),r=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf("%")>n&&(r*=t/100),e=e.substr(0,n-1)),e=r+(e in Hl?Hl[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},Na=function(e,t,n,r,s,o,a,l){var c=s.startColor,u=s.endColor,h=s.fontSize,d=s.indent,f=s.fontWeight,_=yt.createElement("div"),g=fs(n)||Pr(n,"pinType")==="fixed",m=e.indexOf("scroller")!==-1,p=g?St:n.tagName==="IFRAME"?n.contentDocument.body:n,x=e.indexOf("start")!==-1,y=x?c:u,S="border-color:"+y+";font-size:"+h+";color:"+y+";font-weight:"+f+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return S+="position:"+((m||l)&&g?"fixed;":"absolute;"),(m||l||!g)&&(S+=(r===rn?zf:Hf)+":"+(o+parseFloat(d))+"px;"),a&&(S+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),_._isStart=x,_.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),_.style.cssText=S,_.innerText=t||t===0?e+"-"+t:e,p.children[0]?p.insertBefore(_,p.children[0]):p.appendChild(_),_._offset=_["offset"+r.op.d2],ml(_,0,r,x),_},ml=function(e,t,n,r){var s={display:"block"},o=n[r?"os2":"p2"],a=n[r?"p2":"os2"];e._isFlipped=r,s[n.a+"Percent"]=r?-100:0,s[n.a]=r?"1px":0,s["border"+o+oo]=1,s["border"+a+oo]=0,s[n.p]=t+"px",Fe.set(e,s)},et=[],Mu={},la,rh=function(){return Tn()-Si>34&&(la||(la=requestAnimationFrame(rr)))},Ts=function(){(!Nn||!Nn.isPressed||Nn.startX>St.clientWidth)&&(nt.cache++,Nn?la||(la=requestAnimationFrame(rr)):rr(),Si||hs("scrollStart"),Si=Tn())},Ec=function(){Hm=tt.innerWidth,zm=tt.innerHeight},No=function(e){nt.cache++,(e===!0||!bn&&!km&&!yt.fullscreenElement&&!yt.webkitFullscreenElement&&(!vu||Hm!==tt.innerWidth||Math.abs(tt.innerHeight-zm)>tt.innerHeight*.25))&&kl.restart(!0)},ds={},zx=[],Km=function i(){return cn(Ke,"scrollEnd",i)||jr(!0)},hs=function(e){return ds[e]&&ds[e].map(function(t){return t()})||zx},ei=[],Zm=function(e){for(var t=0;t<ei.length;t+=5)(!e||ei[t+4]&&ei[t+4].query===e)&&(ei[t].style.cssText=ei[t+1],ei[t].getBBox&&ei[t].setAttribute("transform",ei[t+2]||""),ei[t+3].uncache=1)},Jm=function(){nt.cache++,nt.forEach(function(e){return An(e)&&(e.rec=e())})},Wf=function(e,t){var n;for(On=0;On<et.length;On++)n=et[On],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));Lr=!0,t&&Zm(t),t||hs("revert")},Qm=function(e,t){nt.cache++,(t||!Un)&&nt.forEach(function(n){return An(n)&&n.cacheID++&&(n.rec=0)}),ti(e)&&(Bf=e,tt.history.scrollRestoration!==e&&(tt.history.scrollRestoration=e))},Un,as=0,sh,Hx=function(){if(sh!==as){var e=sh=as;requestAnimationFrame(function(){return e===as&&jr(!0)})}},jm=function(){St.appendChild(Ks),kf=!Nn&&Ks.offsetHeight||tt.innerHeight,St.removeChild(Ks)},oh=function(e){return aa(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},jr=function(e,t){if(ii=yt.documentElement,St=yt.body,Ff=[tt,yt,ii,St],Si&&!e&&!Lr){un(Ke,"scrollEnd",Km);return}jm(),Un=Ke.isRefreshing=!0,Lr||Jm();var n=hs("refreshInit");Bm&&Ke.sort(),t||Wf(),nt.forEach(function(r){An(r)&&(r.smooth&&(r.target.style.scrollBehavior="auto"),r(0))}),et.slice(0).forEach(function(r){return r.refresh()}),Lr=!1,et.forEach(function(r){if(r._subPinOffset&&r.pin){var s=r.vars.horizontal?"offsetWidth":"offsetHeight",o=r.pin[s];r.revert(!0,1),r.adjustPinSpacing(r.pin[s]-o),r.refresh()}}),Su=1,oh(!0),et.forEach(function(r){var s=Fi(r.scroller,r._dir),o=r.vars.end==="max"||r._endClamp&&r.end>s,a=r._startClamp&&r.start>=s;(o||a)&&r.setPositions(a?s-1:r.start,o?Math.max(a?s:r.start+1,s):r.end,!0)}),oh(!1),Su=0,n.forEach(function(r){return r&&r.render&&r.render(-1)}),nt.forEach(function(r){An(r)&&(r.smooth&&requestAnimationFrame(function(){return r.target.style.scrollBehavior="smooth"}),r.rec&&r(r.rec))}),Qm(Bf,1),kl.pause(),as++,Un=2,rr(2),et.forEach(function(r){return An(r.vars.onRefresh)&&r.vars.onRefresh(r)}),Un=Ke.isRefreshing=!1,hs("refresh")},yu=0,_l=1,Yo,rr=function(e){if(e===2||!Un&&!Lr){Ke.isUpdating=!0,Yo&&Yo.update(0);var t=et.length,n=Tn(),r=n-yc>=50,s=t&&et[0].scroll();if(_l=yu>s?-1:1,Un||(yu=s),r&&(Si&&!ic&&n-Si>200&&(Si=0,hs("scrollEnd")),Po=yc,yc=n),_l<0){for(On=t;On-- >0;)et[On]&&et[On].update(0,r);_l=1}else for(On=0;On<t;On++)et[On]&&et[On].update(0,r);Ke.isUpdating=!1}la=0},Eu=[qm,Ym,Hf,zf,mi+qo,mi+Vo,mi+Xo,mi+Wo,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],gl=Eu.concat([ss,os,"boxSizing","max"+oo,"max"+Gf,"position",mi,Jt,Jt+Xo,Jt+Vo,Jt+qo,Jt+Wo]),Gx=function(e,t,n){Zs(n);var r=e._gsap;if(r.spacerIsNative)Zs(r.spacerState);else if(e._gsap.swappedIn){var s=t.parentNode;s&&(s.insertBefore(e,t),s.removeChild(t))}e._gsap.swappedIn=!1},bc=function(e,t,n,r){if(!e._gsap.swappedIn){for(var s=Eu.length,o=t.style,a=e.style,l;s--;)l=Eu[s],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[Hf]=a[zf]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[ss]=zl(e,Fn)+nn,o[os]=zl(e,rn)+nn,o[Jt]=a[mi]=a[Ym]=a[qm]="0",Zs(r),a[ss]=a["max"+oo]=n[ss],a[os]=a["max"+Gf]=n[os],a[Jt]=n[Jt],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},Vx=/([A-Z])/g,Zs=function(e){if(e){var t=e.t.style,n=e.length,r=0,s,o;for((e.t._gsap||Fe.core.getCache(e.t)).uncache=1;r<n;r+=2)o=e[r+1],s=e[r],o?t[s]=o:t[s]&&t.removeProperty(s.replace(Vx,"-$1").toLowerCase())}},Oa=function(e){for(var t=gl.length,n=e.style,r=[],s=0;s<t;s++)r.push(gl[s],n[gl[s]]);return r.t=e,r},Wx=function(e,t,n){for(var r=[],s=e.length,o=n?8:0,a;o<s;o+=2)a=e[o],r.push(a,a in t?t[a]:e[o+1]);return r.t=e.t,r},vl={left:0,top:0},ah=function(e,t,n,r,s,o,a,l,c,u,h,d,f,_){An(e)&&(e=e(l)),ti(e)&&e.substr(0,3)==="max"&&(e=d+(e.charAt(4)==="="?pl("0"+e.substr(3),n):0));var g=f?f.time():0,m,p,x;if(f&&f.seek(0),isNaN(e)||(e=+e),Io(e))f&&(e=Fe.utils.mapRange(f.scrollTrigger.start,f.scrollTrigger.end,0,d,e)),a&&ml(a,n,r,!0);else{An(t)&&(t=t(l));var y=(e||"0").split(" "),S,w,T,v;x=kn(t,l)||St,S=er(x)||{},(!S||!S.left&&!S.top)&&_i(x).display==="none"&&(v=x.style.display,x.style.display="block",S=er(x),v?x.style.display=v:x.style.removeProperty("display")),w=pl(y[0],S[r.d]),T=pl(y[1]||"0",n),e=S[r.p]-c[r.p]-u+w+s-T,a&&ml(a,T,r,n-T<20||a._isStart&&T>20),n-=n-T}if(_&&(l[_]=e||-.001,e<0&&(e=0)),o){var E=e+n,P=o._isStart;m="scroll"+r.d2,ml(o,E,r,P&&E>20||!P&&(h?Math.max(St[m],ii[m]):o.parentNode[m])<=E+1),h&&(c=er(a),h&&(o.style[r.op.p]=c[r.op.p]-r.op.m-o._offset+nn))}return f&&x&&(m=er(x),f.seek(d),p=er(x),f._caScrollDist=m[r.p]-p[r.p],e=e/f._caScrollDist*d),f&&f.seek(g),f?e:Math.round(e)},Xx=/(webkit|moz|length|cssText|inset)/i,lh=function(e,t,n,r){if(e.parentNode!==t){var s=e.style,o,a;if(t===St){e._stOrig=s.cssText,a=_i(e);for(o in a)!+o&&!Xx.test(o)&&a[o]&&typeof s[o]=="string"&&o!=="0"&&(s[o]=a[o]);s.top=n,s.left=r}else s.cssText=e._stOrig;Fe.core.getCache(e).uncache=1,t.appendChild(e)}},e_=function(e,t,n){var r=t,s=r;return function(o){var a=Math.round(e());return a!==r&&a!==s&&Math.abs(a-r)>3&&Math.abs(a-s)>3&&(o=a,n&&n()),s=r,r=Math.round(o),r}},Ua=function(e,t,n){var r={};r[t.p]="+="+n,Fe.set(e,r)},ch=function(e,t){var n=Or(e,t),r="_scroll"+t.p2,s=function o(a,l,c,u,h){var d=o.tween,f=l.onComplete,_={};c=c||n();var g=e_(n,c,function(){d.kill(),o.tween=0});return h=u&&h||0,u=u||a-c,d&&d.kill(),l[r]=a,l.inherit=!1,l.modifiers=_,_[r]=function(){return g(c+u*d.ratio+h*d.ratio*d.ratio)},l.onUpdate=function(){nt.cache++,o.tween&&rr()},l.onComplete=function(){o.tween=0,f&&f.call(d)},d=o.tween=Fe.to(e,l),d};return e[r]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},un(e,"wheel",n.wheelHandler),Ke.isTouch&&un(e,"touchmove",n.wheelHandler),s},Ke=function(){function i(t,n){Bs||i.register(Fe)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),xu(this),this.init(t,n)}var e=i.prototype;return e.init=function(n,r){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Lo){this.update=this.refresh=this.kill=Di;return}n=nh(ti(n)||Io(n)||n.nodeType?{trigger:n}:n,Ia);var s=n,o=s.onUpdate,a=s.toggleClass,l=s.id,c=s.onToggle,u=s.onRefresh,h=s.scrub,d=s.trigger,f=s.pin,_=s.pinSpacing,g=s.invalidateOnRefresh,m=s.anticipatePin,p=s.onScrubComplete,x=s.onSnapComplete,y=s.once,S=s.snap,w=s.pinReparent,T=s.pinSpacer,v=s.containerAnimation,E=s.fastScrollEnd,P=s.preventOverlaps,R=n.horizontal||n.containerAnimation&&n.horizontal!==!1?Fn:rn,I=!h&&h!==0,N=kn(n.scroller||tt),X=Fe.core.getCache(N),L=fs(N),H=("pinType"in n?n.pinType:Pr(N,"pinType")||L&&"fixed")==="fixed",k=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],U=I&&n.toggleActions.split(" "),ne="markers"in n?n.markers:Ia.markers,V=L?0:parseFloat(_i(N)["border"+R.p2+oo])||0,C=this,J=n.onRefreshInit&&function(){return n.onRefreshInit(C)},_e=Ox(N,L,R),Ne=Ux(N,L),$=0,pe=0,ae=0,Me=Or(N,R),fe,Oe,it,Le,Ve,Ue,Re,qe,Te,q,Xe,pt,ht,Qe,_t,Ct,F,rt,at,Se,oe,We,De,He,A,M,z,le,Q,de,ge,W,j,he,D,te,Z,ve,ue;if(C._startClamp=C._endClamp=!1,C._dir=R,m*=45,C.scroller=N,C.scroll=v?v.time.bind(v):Me,Le=Me(),Lr&&Me.rec==null&&(Me.rec=Le),C.vars=n,r=r||n.animation,"refreshPriority"in n&&(Bm=1,n.refreshPriority===-9999&&(Yo=C)),X.tweenScroll=X.tweenScroll||{top:ch(N,rn),left:ch(N,Fn)},C.tweenTo=fe=X.tweenScroll[R.p],C.scrubDuration=function(re){j=Io(re)&&re,j?W?W.duration(re):W=Fe.to(r,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:j,paused:!0,onComplete:function(){return p&&p(C)}}):(W&&W.progress(1).kill(),W=0)},r&&(r.vars.lazy=!1,r._initted&&!C.isReverted||r.vars.immediateRender!==!1&&n.immediateRender!==!1&&r.duration()&&r.render(0,!0,!0),C.animation=r.pause(),r.scrollTrigger=C,C.scrubDuration(h),de=0,l||(l=r.vars.id)),S&&((!Zr(S)||S.push)&&(S={snapTo:S}),"scrollBehavior"in St.style&&Fe.set(L?[St,ii]:N,{scrollBehavior:"auto"}),nt.forEach(function(re){return An(re)&&re.target===(L?yt.scrollingElement||ii:N)&&(re.smooth=!1)}),it=An(S.snapTo)?S.snapTo:S.snapTo==="labels"?Bx(r):S.snapTo==="labelsDirectional"?kx(r):S.directional!==!1?function(re,ye){return Vf(S.snapTo)(re,Tn()-pe<500?0:ye.direction)}:Fe.utils.snap(S.snapTo),he=S.duration||{min:.1,max:2},he=Zr(he)?Go(he.min,he.max):Go(he,he),D=Fe.delayedCall(S.delay||j/2||.1,function(){var re=Me(),ye=Tn()-pe<500,se=fe.tween;if((ye||Math.abs(C.getVelocity())<10)&&!se&&!ic&&$!==re){var Ce=(re-Ue)/Qe,st=r&&!I?r.totalProgress():Ce,Ze=ye?0:(st-ge)/(Tn()-Po)*1e3||0,Lt=Fe.utils.clamp(-Ce,1-Ce,bs(Ze/2)*Ze/.185),Yt=Ce+(S.inertia===!1?0:Lt),Dt,Tt,xt=S,jt=xt.onStart,wt=xt.onInterrupt,vn=xt.onComplete;if(Dt=it(Yt,C),Io(Dt)||(Dt=Yt),Tt=Math.max(0,Math.round(Ue+Dt*Qe)),re<=Re&&re>=Ue&&Tt!==re){if(se&&!se._initted&&se.data<=bs(Tt-re))return;S.inertia===!1&&(Lt=Dt-Ce),fe(Tt,{duration:he(bs(Math.max(bs(Yt-st),bs(Dt-st))*.185/Ze/.05||0)),ease:S.ease||"power3",data:bs(Tt-re),onInterrupt:function(){return D.restart(!0)&&wt&&Es(C,wt)},onComplete:function(){C.update(),$=Me(),r&&!I&&(W?W.resetTo("totalProgress",Dt,r._tTime/r._tDur):r.progress(Dt)),de=ge=r&&!I?r.totalProgress():C.progress,x&&x(C),vn&&Es(C,vn)}},re,Lt*Qe,Tt-re-Lt*Qe),jt&&Es(C,jt,fe.tween)}}else C.isActive&&$!==re&&D.restart(!0)}).pause()),l&&(Mu[l]=C),d=C.trigger=kn(d||f!==!0&&f),ue=d&&d._gsap&&d._gsap.stRevert,ue&&(ue=ue(C)),f=f===!0?d:kn(f),ti(a)&&(a={targets:d,className:a}),f&&(_===!1||_===mi||(_=!_&&f.parentNode&&f.parentNode.style&&_i(f.parentNode).display==="flex"?!1:Jt),C.pin=f,Oe=Fe.core.getCache(f),Oe.spacer?_t=Oe.pinState:(T&&(T=kn(T),T&&!T.nodeType&&(T=T.current||T.nativeElement),Oe.spacerIsNative=!!T,T&&(Oe.spacerState=Oa(T))),Oe.spacer=rt=T||yt.createElement("div"),rt.classList.add("pin-spacer"),l&&rt.classList.add("pin-spacer-"+l),Oe.pinState=_t=Oa(f)),n.force3D!==!1&&Fe.set(f,{force3D:!0}),C.spacer=rt=Oe.spacer,Q=_i(f),He=Q[_+R.os2],Se=Fe.getProperty(f),oe=Fe.quickSetter(f,R.a,nn),bc(f,rt,Q),F=Oa(f)),ne){pt=Zr(ne)?nh(ne,ih):ih,q=Na("scroller-start",l,N,R,pt,0),Xe=Na("scroller-end",l,N,R,pt,0,q),at=q["offset"+R.op.d2];var xe=kn(Pr(N,"content")||N);qe=this.markerStart=Na("start",l,xe,R,pt,at,0,v),Te=this.markerEnd=Na("end",l,xe,R,pt,at,0,v),v&&(ve=Fe.quickSetter([qe,Te],R.a,nn)),!H&&!(zi.length&&Pr(N,"fixedMarkers")===!0)&&(Fx(L?St:N),Fe.set([q,Xe],{force3D:!0}),M=Fe.quickSetter(q,R.a,nn),le=Fe.quickSetter(Xe,R.a,nn))}if(v){var ce=v.vars.onUpdate,me=v.vars.onUpdateParams;v.eventCallback("onUpdate",function(){C.update(0,0,1),ce&&ce.apply(v,me||[])})}if(C.previous=function(){return et[et.indexOf(C)-1]},C.next=function(){return et[et.indexOf(C)+1]},C.revert=function(re,ye){if(!ye)return C.kill(!0);var se=re!==!1||!C.enabled,Ce=bn;se!==C.isReverted&&(se&&(te=Math.max(Me(),C.scroll.rec||0),ae=C.progress,Z=r&&r.progress()),qe&&[qe,Te,q,Xe].forEach(function(st){return st.style.display=se?"none":"block"}),se&&(bn=C,C.update(se)),f&&(!w||!C.isActive)&&(se?Gx(f,rt,_t):bc(f,rt,_i(f),A)),se||C.update(se),bn=Ce,C.isReverted=se)},C.refresh=function(re,ye,se,Ce){if(!((bn||!C.enabled)&&!ye)){if(f&&re&&Si){un(i,"scrollEnd",Km);return}!Un&&J&&J(C),bn=C,fe.tween&&!se&&(fe.tween.kill(),fe.tween=0),W&&W.pause(),g&&r&&(r.revert({kill:!1}).invalidate(),r.getChildren?r.getChildren(!0,!0,!1).forEach(function(G){return G.vars.immediateRender&&G.render(0,!0,!0)}):r.vars.immediateRender&&r.render(0,!0,!0)),C.isReverted||C.revert(!0,!0),C._subPinOffset=!1;var st=_e(),Ze=Ne(),Lt=v?v.duration():Fi(N,R),Yt=Qe<=.01||!Qe,Dt=0,Tt=Ce||0,xt=Zr(se)?se.end:n.end,jt=n.endTrigger||d,wt=Zr(se)?se.start:n.start||(n.start===0||!d?0:f?"0 0":"0 100%"),vn=C.pinnedContainer=n.pinnedContainer&&kn(n.pinnedContainer,C),Zn=d&&Math.max(0,et.indexOf(C))||0,kt=Zn,$t,en,Jn,Ss,tn,zt,fi,go,ya,ur,b,O,K;for(ne&&Zr(se)&&(O=Fe.getProperty(q,R.p),K=Fe.getProperty(Xe,R.p));kt-- >0;)zt=et[kt],zt.end||zt.refresh(0,1)||(bn=C),fi=zt.pin,fi&&(fi===d||fi===f||fi===vn)&&!zt.isReverted&&(ur||(ur=[]),ur.unshift(zt),zt.revert(!0,!0)),zt!==et[kt]&&(Zn--,kt--);for(An(wt)&&(wt=wt(C)),wt=Qd(wt,"start",C),Ue=ah(wt,d,st,R,Me(),qe,q,C,Ze,V,H,Lt,v,C._startClamp&&"_startClamp")||(f?-.001:0),An(xt)&&(xt=xt(C)),ti(xt)&&!xt.indexOf("+=")&&(~xt.indexOf(" ")?xt=(ti(wt)?wt.split(" ")[0]:"")+xt:(Dt=pl(xt.substr(2),st),xt=ti(wt)?wt:(v?Fe.utils.mapRange(0,v.duration(),v.scrollTrigger.start,v.scrollTrigger.end,Ue):Ue)+Dt,jt=d)),xt=Qd(xt,"end",C),Re=Math.max(Ue,ah(xt||(jt?"100% 0":Lt),jt,st,R,Me()+Dt,Te,Xe,C,Ze,V,H,Lt,v,C._endClamp&&"_endClamp"))||-.001,Dt=0,kt=Zn;kt--;)zt=et[kt]||{},fi=zt.pin,fi&&zt.start-zt._pinPush<=Ue&&!v&&zt.end>0&&($t=zt.end-(C._startClamp?Math.max(0,zt.start):zt.start),(fi===d&&zt.start-zt._pinPush<Ue||fi===vn)&&isNaN(wt)&&(Dt+=$t*(1-zt.progress)),fi===f&&(Tt+=$t));if(Ue+=Dt,Re+=Dt,C._startClamp&&(C._startClamp+=Dt),C._endClamp&&!Un&&(C._endClamp=Re||-.001,Re=Math.min(Re,Fi(N,R))),Qe=Re-Ue||(Ue-=.01)&&.001,Yt&&(ae=Fe.utils.clamp(0,1,Fe.utils.normalize(Ue,Re,te))),C._pinPush=Tt,qe&&Dt&&($t={},$t[R.a]="+="+Dt,vn&&($t[R.p]="-="+Me()),Fe.set([qe,Te],$t)),f&&!(Su&&C.end>=Fi(N,R)))$t=_i(f),Ss=R===rn,Jn=Me(),We=parseFloat(Se(R.a))+Tt,!Lt&&Re>1&&(b=(L?yt.scrollingElement||ii:N).style,b={style:b,value:b["overflow"+R.a.toUpperCase()]},L&&_i(St)["overflow"+R.a.toUpperCase()]!=="scroll"&&(b.style["overflow"+R.a.toUpperCase()]="scroll")),bc(f,rt,$t),F=Oa(f),en=er(f,!0),go=H&&Or(N,Ss?Fn:rn)(),_?(A=[_+R.os2,Qe+Tt+nn],A.t=rt,kt=_===Jt?zl(f,R)+Qe+Tt:0,kt&&(A.push(R.d,kt+nn),rt.style.flexBasis!=="auto"&&(rt.style.flexBasis=kt+nn)),Zs(A),vn&&et.forEach(function(G){G.pin===vn&&G.vars.pinSpacing!==!1&&(G._subPinOffset=!0)}),H&&Me(te)):(kt=zl(f,R),kt&&rt.style.flexBasis!=="auto"&&(rt.style.flexBasis=kt+nn)),H&&(tn={top:en.top+(Ss?Jn-Ue:go)+nn,left:en.left+(Ss?go:Jn-Ue)+nn,boxSizing:"border-box",position:"fixed"},tn[ss]=tn["max"+oo]=Math.ceil(en.width)+nn,tn[os]=tn["max"+Gf]=Math.ceil(en.height)+nn,tn[mi]=tn[mi+Xo]=tn[mi+Vo]=tn[mi+qo]=tn[mi+Wo]="0",tn[Jt]=$t[Jt],tn[Jt+Xo]=$t[Jt+Xo],tn[Jt+Vo]=$t[Jt+Vo],tn[Jt+qo]=$t[Jt+qo],tn[Jt+Wo]=$t[Jt+Wo],Ct=Wx(_t,tn,w),Un&&Me(0)),r?(ya=r._initted,Sc(1),r.render(r.duration(),!0,!0),De=Se(R.a)-We+Qe+Tt,z=Math.abs(Qe-De)>1,H&&z&&Ct.splice(Ct.length-2,2),r.render(0,!0,!0),ya||r.invalidate(!0),r.parent||r.totalTime(r.totalTime()),Sc(0)):De=Qe,b&&(b.value?b.style["overflow"+R.a.toUpperCase()]=b.value:b.style.removeProperty("overflow-"+R.a));else if(d&&Me()&&!v)for(en=d.parentNode;en&&en!==St;)en._pinOffset&&(Ue-=en._pinOffset,Re-=en._pinOffset),en=en.parentNode;ur&&ur.forEach(function(G){return G.revert(!1,!0)}),C.start=Ue,C.end=Re,Le=Ve=Un?te:Me(),!v&&!Un&&!Lr&&(Le<te&&Me(te),C.scroll.rec=0),C.revert(!1,!0),pe=Tn(),D&&($=-1,D.restart(!0)),bn=0,r&&I&&(r._initted||Z)&&r.progress()!==Z&&r.progress(Z||0,!0).render(r.time(),!0,!0),(Yt||ae!==C.progress||v||g||r&&!r._initted)&&(r&&!I&&(r._initted||ae||r.vars.immediateRender!==!1)&&r.totalProgress(v&&Ue<-.001&&!ae?Fe.utils.normalize(Ue,Re,0):ae,!0),C.progress=Yt||(Le-Ue)/Qe===ae?0:ae),f&&_&&(rt._pinOffset=Math.round(C.progress*De)),W&&W.invalidate(),isNaN(O)||(O-=Fe.getProperty(q,R.p),K-=Fe.getProperty(Xe,R.p),Ua(q,R,O),Ua(qe,R,O-(Ce||0)),Ua(Xe,R,K),Ua(Te,R,K-(Ce||0))),Yt&&!Un&&C.update(),u&&!Un&&!ht&&(ht=!0,u(C),ht=!1)}},C.getVelocity=function(){return(Me()-Ve)/(Tn()-Po)*1e3||0},C.endAnimation=function(){yo(C.callbackAnimation),r&&(W?W.progress(1):r.paused()?I||yo(r,C.direction<0,1):yo(r,r.reversed()))},C.labelToScroll=function(re){return r&&r.labels&&(Ue||C.refresh()||Ue)+r.labels[re]/r.duration()*Qe||0},C.getTrailing=function(re){var ye=et.indexOf(C),se=C.direction>0?et.slice(0,ye).reverse():et.slice(ye+1);return(ti(re)?se.filter(function(Ce){return Ce.vars.preventOverlaps===re}):se).filter(function(Ce){return C.direction>0?Ce.end<=Ue:Ce.start>=Re})},C.update=function(re,ye,se){if(!(v&&!se&&!re)){var Ce=Un===!0?te:C.scroll(),st=re?0:(Ce-Ue)/Qe,Ze=st<0?0:st>1?1:st||0,Lt=C.progress,Yt,Dt,Tt,xt,jt,wt,vn,Zn;if(ye&&(Ve=Le,Le=v?Me():Ce,S&&(ge=de,de=r&&!I?r.totalProgress():Ze)),m&&f&&!bn&&!Ca&&Si&&(!Ze&&Ue<Ce+(Ce-Ve)/(Tn()-Po)*m?Ze=1e-4:Ze===1&&Re>Ce+(Ce-Ve)/(Tn()-Po)*m&&(Ze=.9999)),Ze!==Lt&&C.enabled){if(Yt=C.isActive=!!Ze&&Ze<1,Dt=!!Lt&&Lt<1,wt=Yt!==Dt,jt=wt||!!Ze!=!!Lt,C.direction=Ze>Lt?1:-1,C.progress=Ze,jt&&!bn&&(Tt=Ze&&!Lt?0:Ze===1?1:Lt===1?2:3,I&&(xt=!wt&&U[Tt+1]!=="none"&&U[Tt+1]||U[Tt],Zn=r&&(xt==="complete"||xt==="reset"||xt in r))),P&&(wt||Zn)&&(Zn||h||!r)&&(An(P)?P(C):C.getTrailing(P).forEach(function(Jn){return Jn.endAnimation()})),I||(W&&!bn&&!Ca?(W._dp._time-W._start!==W._time&&W.render(W._dp._time-W._start),W.resetTo?W.resetTo("totalProgress",Ze,r._tTime/r._tDur):(W.vars.totalProgress=Ze,W.invalidate().restart())):r&&r.totalProgress(Ze,!!(bn&&(pe||re)))),f){if(re&&_&&(rt.style[_+R.os2]=He),!H)oe(Do(We+De*Ze));else if(jt){if(vn=!re&&Ze>Lt&&Re+1>Ce&&Ce+1>=Fi(N,R),w)if(!re&&(Yt||vn)){var kt=er(f,!0),$t=Ce-Ue;lh(f,St,kt.top+(R===rn?$t:0)+nn,kt.left+(R===rn?0:$t)+nn)}else lh(f,rt);Zs(Yt||vn?Ct:F),z&&Ze<1&&Yt||oe(We+(Ze===1&&!vn?De:0))}}S&&!fe.tween&&!bn&&!Ca&&D.restart(!0),a&&(wt||y&&Ze&&(Ze<1||!Mc))&&aa(a.targets).forEach(function(Jn){return Jn.classList[Yt||y?"add":"remove"](a.className)}),o&&!I&&!re&&o(C),jt&&!bn?(I&&(Zn&&(xt==="complete"?r.pause().totalProgress(1):xt==="reset"?r.restart(!0).pause():xt==="restart"?r.restart(!0):r[xt]()),o&&o(C)),(wt||!Mc)&&(c&&wt&&Es(C,c),k[Tt]&&Es(C,k[Tt]),y&&(Ze===1?C.kill(!1,1):k[Tt]=0),wt||(Tt=Ze===1?1:3,k[Tt]&&Es(C,k[Tt]))),E&&!Yt&&Math.abs(C.getVelocity())>(Io(E)?E:2500)&&(yo(C.callbackAnimation),W?W.progress(1):yo(r,xt==="reverse"?1:!Ze,1))):I&&o&&!bn&&o(C)}if(le){var en=v?Ce/v.duration()*(v._caScrollDist||0):Ce;M(en+(q._isFlipped?1:0)),le(en)}ve&&ve(-Ce/v.duration()*(v._caScrollDist||0))}},C.enable=function(re,ye){C.enabled||(C.enabled=!0,un(N,"resize",No),L||un(N,"scroll",Ts),J&&un(i,"refreshInit",J),re!==!1&&(C.progress=ae=0,Le=Ve=$=Me()),ye!==!1&&C.refresh())},C.getTween=function(re){return re&&fe?fe.tween:W},C.setPositions=function(re,ye,se,Ce){if(v){var st=v.scrollTrigger,Ze=v.duration(),Lt=st.end-st.start;re=st.start+Lt*re/Ze,ye=st.start+Lt*ye/Ze}C.refresh(!1,!1,{start:jd(re,se&&!!C._startClamp),end:jd(ye,se&&!!C._endClamp)},Ce),C.update()},C.adjustPinSpacing=function(re){if(A&&re){var ye=A.indexOf(R.d)+1;A[ye]=parseFloat(A[ye])+re+nn,A[1]=parseFloat(A[1])+re+nn,Zs(A)}},C.disable=function(re,ye){if(re!==!1&&C.revert(!0,!0),C.enabled&&(C.enabled=C.isActive=!1,ye||W&&W.pause(),te=0,Oe&&(Oe.uncache=1),J&&cn(i,"refreshInit",J),D&&(D.pause(),fe.tween&&fe.tween.kill()&&(fe.tween=0)),!L)){for(var se=et.length;se--;)if(et[se].scroller===N&&et[se]!==C)return;cn(N,"resize",No),L||cn(N,"scroll",Ts)}},C.kill=function(re,ye){C.disable(re,ye),W&&!ye&&W.kill(),l&&delete Mu[l];var se=et.indexOf(C);se>=0&&et.splice(se,1),se===On&&_l>0&&On--,se=0,et.forEach(function(Ce){return Ce.scroller===C.scroller&&(se=1)}),se||Un||Lr||(C.scroll.rec=0),r&&(r.scrollTrigger=null,re&&r.revert({kill:!1}),ye||r.kill()),qe&&[qe,Te,q,Xe].forEach(function(Ce){return Ce.parentNode&&Ce.parentNode.removeChild(Ce)}),Yo===C&&(Yo=0),f&&(Oe&&(Oe.uncache=1),se=0,et.forEach(function(Ce){return Ce.pin===f&&se++}),se||(Oe.spacer=0)),n.onKill&&n.onKill(C)},et.push(C),C.enable(!1,!1),ue&&ue(C),r&&r.add&&!Qe){var ie=C.update;C.update=function(){C.update=ie,nt.cache++,Ue||Re||C.refresh()},Fe.delayedCall(.01,C.update),Qe=.01,Ue=Re=0}else C.refresh();f&&Hx()},i.register=function(n){return Bs||(Fe=n||Vm(),Gm()&&window.document&&i.enable(),Bs=Lo),Bs},i.defaults=function(n){if(n)for(var r in n)Ia[r]=n[r];return Ia},i.disable=function(n,r){Lo=0,et.forEach(function(o){return o[r?"kill":"disable"](n)}),cn(tt,"wheel",Ts),cn(yt,"scroll",Ts),clearInterval(Ra),cn(yt,"touchcancel",Di),cn(St,"touchstart",Di),La(cn,yt,"pointerdown,touchstart,mousedown",eh),La(cn,yt,"pointerup,touchend,mouseup",th),kl.kill(),Pa(cn);for(var s=0;s<nt.length;s+=3)Da(cn,nt[s],nt[s+1]),Da(cn,nt[s],nt[s+2])},i.enable=function(){if(tt=window,yt=document,ii=yt.documentElement,St=yt.body,Fe){if(aa=Fe.utils.toArray,Go=Fe.utils.clamp,xu=Fe.core.context||Di,Sc=Fe.core.suppressOverwrites||Di,Bf=tt.history.scrollRestoration||"auto",yu=tt.pageYOffset||0,Fe.core.globals("ScrollTrigger",i),St){Lo=1,Ks=document.createElement("div"),Ks.style.height="100vh",Ks.style.position="absolute",jm(),Nx(),Wt.register(Fe),i.isTouch=Wt.isTouch,vr=Wt.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),vu=Wt.isTouch===1,un(tt,"wheel",Ts),Ff=[tt,yt,ii,St],Fe.matchMedia?(i.matchMedia=function(u){var h=Fe.matchMedia(),d;for(d in u)h.add(d,u[d]);return h},Fe.addEventListener("matchMediaInit",function(){Jm(),Wf()}),Fe.addEventListener("matchMediaRevert",function(){return Zm()}),Fe.addEventListener("matchMedia",function(){jr(0,1),hs("matchMedia")}),Fe.matchMedia().add("(orientation: portrait)",function(){return Ec(),Ec})):console.warn("Requires GSAP 3.11.0 or later"),Ec(),un(yt,"scroll",Ts);var n=St.hasAttribute("style"),r=St.style,s=r.borderTopStyle,o=Fe.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),r.borderTopStyle="solid",a=er(St),rn.m=Math.round(a.top+rn.sc())||0,Fn.m=Math.round(a.left+Fn.sc())||0,s?r.borderTopStyle=s:r.removeProperty("border-top-style"),n||(St.setAttribute("style",""),St.removeAttribute("style")),Ra=setInterval(rh,250),Fe.delayedCall(.5,function(){return Ca=0}),un(yt,"touchcancel",Di),un(St,"touchstart",Di),La(un,yt,"pointerdown,touchstart,mousedown",eh),La(un,yt,"pointerup,touchend,mouseup",th),gu=Fe.utils.checkPrefix("transform"),gl.push(gu),Bs=Tn(),kl=Fe.delayedCall(.2,jr).pause(),ks=[yt,"visibilitychange",function(){var u=tt.innerWidth,h=tt.innerHeight;yt.hidden?(Zd=u,Jd=h):(Zd!==u||Jd!==h)&&No()},yt,"DOMContentLoaded",jr,tt,"load",jr,tt,"resize",No],Pa(un),et.forEach(function(u){return u.enable(0,1)}),l=0;l<nt.length;l+=3)Da(cn,nt[l],nt[l+1]),Da(cn,nt[l],nt[l+2])}else if(yt){var c=function u(){i.enable(),yt.removeEventListener("DOMContentLoaded",u)};yt.addEventListener("DOMContentLoaded",c)}}},i.config=function(n){"limitCallbacks"in n&&(Mc=!!n.limitCallbacks);var r=n.syncInterval;r&&clearInterval(Ra)||(Ra=r)&&setInterval(rh,r),"ignoreMobileResize"in n&&(vu=i.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(Pa(cn)||Pa(un,n.autoRefreshEvents||"none"),km=(n.autoRefreshEvents+"").indexOf("resize")===-1)},i.scrollerProxy=function(n,r){var s=kn(n),o=nt.indexOf(s),a=fs(s);~o&&nt.splice(o,a?6:2),r&&(a?zi.unshift(tt,r,St,r,ii,r):zi.unshift(s,r))},i.clearMatchMedia=function(n){et.forEach(function(r){return r._ctx&&r._ctx.query===n&&r._ctx.kill(!0,!0)})},i.isInViewport=function(n,r,s){var o=(ti(n)?kn(n):n).getBoundingClientRect(),a=o[s?ss:os]*r||0;return s?o.right-a>0&&o.left+a<tt.innerWidth:o.bottom-a>0&&o.top+a<tt.innerHeight},i.positionInViewport=function(n,r,s){ti(n)&&(n=kn(n));var o=n.getBoundingClientRect(),a=o[s?ss:os],l=r==null?a/2:r in Hl?Hl[r]*a:~r.indexOf("%")?parseFloat(r)*a/100:parseFloat(r)||0;return s?(o.left+l)/tt.innerWidth:(o.top+l)/tt.innerHeight},i.killAll=function(n){if(et.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var r=ds.killAll||[];ds={},r.forEach(function(s){return s()})}},i}();Ke.version="3.15.1";Ke.saveStyles=function(i){return i?aa(i).forEach(function(e){if(e&&e.style){var t=ei.indexOf(e);t>=0&&ei.splice(t,5),ei.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),Fe.core.getCache(e),xu())}}):ei};Ke.revert=function(i,e){return Wf(!i,e)};Ke.create=function(i,e){return new Ke(i,e)};Ke.refresh=function(i){return i?No(!0):(Bs||Ke.register())&&jr(!0)};Ke.update=function(i){return++nt.cache&&rr(i===!0?2:0)};Ke.clearScrollMemory=Qm;Ke.maxScroll=function(i,e){return Fi(i,e?Fn:rn)};Ke.getScrollFunc=function(i,e){return Or(kn(i),e?Fn:rn)};Ke.getById=function(i){return Mu[i]};Ke.getAll=function(){return et.filter(function(i){return i.vars.id!=="ScrollSmoother"})};Ke.isScrolling=function(){return!!Si};Ke.snapDirectional=Vf;Ke.addEventListener=function(i,e){var t=ds[i]||(ds[i]=[]);~t.indexOf(e)||t.push(e)};Ke.removeEventListener=function(i,e){var t=ds[i],n=t&&t.indexOf(e);n>=0&&t.splice(n,1)};Ke.batch=function(i,e){var t=[],n={},r=e.interval||.016,s=e.batchMax||1e9,o=function(c,u){var h=[],d=[],f=Fe.delayedCall(r,function(){u(h,d),h=[],d=[]}).pause();return function(_){h.length||f.restart(!0),h.push(_.trigger),d.push(_),s<=h.length&&f.progress(1)}},a;for(a in e)n[a]=a.substr(0,2)==="on"&&An(e[a])&&a!=="onRefreshInit"?o(a,e[a]):e[a];return An(s)&&(s=s(),un(Ke,"refresh",function(){return s=e.batchMax()})),aa(i).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,t.push(Ke.create(c))}),t};var uh=function(e,t,n,r){return t>r?e(r):t<0&&e(0),n>r?(r-t)/(n-t):n<0?t/(t-n):1},Tc=function i(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(Wt.isTouch?" pinch-zoom":""):"none",e===ii&&i(St,t)},Fa={auto:1,scroll:1},qx=function(e){var t=e.event,n=e.target,r=e.axis,s=(t.changedTouches?t.changedTouches[0]:t).target,o=s._gsap||Fe.core.getCache(s),a=Tn(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;s&&s!==St&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(Fa[(l=_i(s)).overflowY]||Fa[l.overflowX]));)s=s.parentNode;o._isScroll=s&&s!==n&&!fs(s)&&(Fa[(l=_i(s)).overflowY]||Fa[l.overflowX]),o._isScrollT=a}(o._isScroll||r==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},t_=function(e,t,n,r){return Wt.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:r=r&&qx,onPress:r,onDrag:r,onScroll:r,onEnable:function(){return n&&un(yt,Wt.eventTypes[0],dh,!1,!0)},onDisable:function(){return cn(yt,Wt.eventTypes[0],dh,!0)}})},Yx=/(input|label|select|textarea)/i,fh,dh=function(e){var t=Yx.test(e.target.tagName);(t||fh)&&(e._gsapAllow=!0,fh=t)},$x=function(e){Zr(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,n=t.normalizeScrollX,r=t.momentum,s=t.allowNestedScroll,o=t.onRelease,a,l,c=kn(e.target)||ii,u=Fe.core.globals().ScrollSmoother,h=u&&u.get(),d=vr&&(e.content&&kn(e.content)||h&&e.content!==!1&&!h.smooth()&&h.content()),f=Or(c,rn),_=Or(c,Fn),g=1,m=(Wt.isTouch&&tt.visualViewport?tt.visualViewport.scale*tt.visualViewport.width:tt.outerWidth)/tt.innerWidth,p=0,x=An(r)?function(){return r(a)}:function(){return r||2.8},y,S,w=t_(c,e.type,!0,s),T=function(){return S=!1},v=Di,E=Di,P=function(){l=Fi(c,rn),E=Go(vr?1:0,l),n&&(v=Go(0,Fi(c,Fn))),y=as},R=function(){d._gsap.y=Do(parseFloat(d._gsap.y)+f.offset)+"px",d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(d._gsap.y)+", 0, 1)",f.offset=f.cacheID=0},I=function(){if(S){requestAnimationFrame(T);var ne=Do(a.deltaY/2),V=E(f.v-ne);if(d&&V!==f.v+f.offset){f.offset=V-f.v;var C=Do((parseFloat(d&&d._gsap.y)||0)-f.offset);d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+C+", 0, 1)",d._gsap.y=C+"px",f.cacheID=nt.cache,rr()}return!0}f.offset&&R(),S=!0},N,X,L,H,k=function(){P(),N.isActive()&&N.vars.scrollY>l&&(f()>l?N.progress(1)&&f(l):N.resetTo("scrollY",l))};return d&&Fe.set(d,{y:"+=0"}),e.ignoreCheck=function(U){return vr&&U.type==="touchmove"&&I()||g>1.05&&U.type!=="touchstart"||a.isGesturing||U.touches&&U.touches.length>1},e.onPress=function(){S=!1;var U=g;g=Do((tt.visualViewport&&tt.visualViewport.scale||1)/m),N.pause(),U!==g&&Tc(c,g>1.01?!0:n?!1:"x"),X=_(),L=f(),P(),y=as},e.onRelease=e.onGestureStart=function(U,ne){if(f.offset&&R(),!ne)H.restart(!0);else{nt.cache++;var V=x(),C,J;n&&(C=_(),J=C+V*.05*-U.velocityX/.227,V*=uh(_,C,J,Fi(c,Fn)),N.vars.scrollX=v(J)),C=f(),J=C+V*.05*-U.velocityY/.227,V*=uh(f,C,J,Fi(c,rn)),N.vars.scrollY=E(J),N.invalidate().duration(V).play(.01),(vr&&N.vars.scrollY>=l||C>=l-1)&&Fe.to({},{onUpdate:k,duration:V})}o&&o(U)},e.onWheel=function(){N._ts&&N.pause(),Tn()-p>1e3&&(y=0,p=Tn())},e.onChange=function(U,ne,V,C,J){if(as!==y&&P(),ne&&n&&_(v(C[2]===ne?X+(U.startX-U.x):_()+ne-C[1])),V){f.offset&&R();var _e=J[2]===V,Ne=_e?L+U.startY-U.y:f()+V-J[1],$=E(Ne);_e&&Ne!==$&&(L+=$-Ne),f($)}(V||ne)&&rr()},e.onEnable=function(){Tc(c,n?!1:"x"),Ke.addEventListener("refresh",k),un(tt,"resize",k),f.smooth&&(f.target.style.scrollBehavior="auto",f.smooth=_.smooth=!1),w.enable()},e.onDisable=function(){Tc(c,!0),cn(tt,"resize",k),Ke.removeEventListener("refresh",k),w.kill()},e.lockAxis=e.lockAxis!==!1,a=new Wt(e),a.iOS=vr,vr&&!f()&&f(1),vr&&Fe.ticker.add(Di),H=a._dc,N=Fe.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:e_(f,f(),function(){return N.pause()})},onUpdate:rr,onComplete:H.vars.onComplete}),a};Ke.sort=function(i){if(An(i))return et.sort(i);var e=tt.pageYOffset||0;return Ke.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+tt.innerHeight}),et.sort(i||function(t,n){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};Ke.observe=function(i){return new Wt(i)};Ke.normalizeScroll=function(i){if(typeof i>"u")return Nn;if(i===!0&&Nn)return Nn.enable();if(i===!1){Nn&&Nn.kill(),Nn=i;return}var e=i instanceof Wt?i:$x(i);return Nn&&Nn.target===e.target&&Nn.kill(),fs(e.target)&&(Nn=e),e};Ke.core={_getVelocityProp:_u,_inputObserver:t_,_scrollers:nt,_proxies:zi,bridge:{ss:function(){Si||hs("scrollStart"),Si=Tn()},ref:function(){return bn}}};Vm()&&Fe.registerPlugin(Ke);fn.registerPlugin(Ke);const rc=()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches;function Kx(){if(rc())return null;const i=new uv({lerp:.068,smoothWheel:!0,wheelMultiplier:.85});return i.on("scroll",Ke.update),fn.ticker.add(e=>{i.raf(e*1e3)}),fn.ticker.lagSmoothing(0),document.querySelectorAll('a[href^="#"]').forEach(e=>{e.addEventListener("click",t=>{const n=e.getAttribute("href");if(!n||n==="#"||n==="#work"&&window.innerWidth>=768&&document.getElementById("work-pin-stage"))return;const r=document.querySelector(n);r&&(t.preventDefault(),i.scrollTo(r,{offset:-96}))})}),i}function Zx(){const i=document.querySelectorAll(".glass-spotlight");i.length&&i.forEach(e=>{e.addEventListener("pointermove",t=>{const n=e.getBoundingClientRect(),r=(t.clientX-n.left)/n.width*100,s=(t.clientY-n.top)/n.height*100;e.style.setProperty("--mouse-x",`${r.toFixed(2)}%`),e.style.setProperty("--mouse-y",`${s.toFixed(2)}%`)})})}function Jx(){if(rc())return;const i=document.querySelectorAll('[data-reveal="hero"]');i.length&&fn.from(i,{y:22,opacity:0,duration:.75,stagger:.08,ease:"power3.out",clearProps:"transform,opacity"}),document.querySelectorAll('[data-reveal="up"]').forEach(t=>{fn.from(t,{y:26,opacity:0,duration:.7,ease:"power3.out",clearProps:"transform,opacity",scrollTrigger:{trigger:t,start:"top 95%",once:!0}})}),document.querySelectorAll('[data-reveal="stagger"]').forEach(t=>{const n=t.querySelectorAll("[data-reveal-item]");n.length&&fn.from(n,{y:24,opacity:0,duration:.65,stagger:.08,ease:"power3.out",clearProps:"transform,opacity",scrollTrigger:{trigger:t,start:"top 94%",once:!0}})}),window.addEventListener("load",()=>Ke.refresh(),{once:!0}),window.innerWidth>=768&&document.querySelectorAll("[data-parallax-col]").forEach(t=>{fn.fromTo(t,{y:36},{y:-12,ease:"none",scrollTrigger:{trigger:t,start:"top bottom",end:"bottom top",scrub:.7}})}),document.querySelectorAll("[data-bar-grow]").forEach(t=>{const n=t.dataset.barGrow==="height"?"scaleY":"scaleX";fn.from(t,{[n]:0,transformOrigin:n==="scaleY"?"bottom center":"left center",duration:.9,ease:"power3.out",scrollTrigger:{trigger:t,start:"top 90%",once:!0}})});const e=document.querySelector("[data-timeline-progress]");e&&fn.fromTo(e,{scaleY:0},{scaleY:1,transformOrigin:"top center",ease:"none",scrollTrigger:{trigger:e.parentElement,start:"top 75%",end:"bottom 70%",scrub:.5}})}function Qx(){const i=document.getElementById("project-cursor-pill"),e=document.querySelectorAll(".project-card");if(!i||!e.length||!window.matchMedia("(pointer: fine)").matches)return;const t=fn.quickTo(i,"x",{duration:.25,ease:"power3.out"}),n=fn.quickTo(i,"y",{duration:.25,ease:"power3.out"});e.forEach(r=>{r.addEventListener("pointerenter",()=>{const s=r.dataset.cursorLabel||"VIEW CASE",o=i.querySelector("span");o&&(o.textContent=s),i.classList.remove("opacity-0","scale-90"),i.classList.add("opacity-100","scale-100")}),r.addEventListener("pointermove",s=>{t(s.clientX+16),n(s.clientY-18)}),r.addEventListener("pointerleave",()=>{i.classList.add("opacity-0","scale-90"),i.classList.remove("opacity-100","scale-100")})})}function jx(){const i=document.querySelectorAll("[data-bento-tab]"),e=document.querySelectorAll("[data-bento-panel]");i.length&&e.length&&i.forEach(o=>{o.addEventListener("click",()=>{const a=o.dataset.bentoTab;i.forEach(l=>{l.classList.remove("bg-white/10","text-white","border-white/20"),l.classList.add("text-slate-400","border-transparent")}),o.classList.add("bg-white/10","text-white","border-white/20"),o.classList.remove("text-slate-400","border-transparent"),e.forEach(l=>{l.classList.toggle("hidden",l.dataset.bentoPanel!==a)})})});const t=document.querySelectorAll("[data-filter-btn]"),n=document.querySelectorAll("[data-filter-item]");t.length&&n.length&&t.forEach(o=>{o.addEventListener("click",()=>{const a=o.dataset.filterBtn;t.forEach(l=>{l.classList.remove("bg-white","text-black","border-white"),l.classList.add("bg-white/[0.03]","text-slate-300","border-white/10")}),o.classList.add("bg-white","text-black","border-white"),o.classList.remove("bg-white/[0.03]","text-slate-300","border-white/10"),n.forEach(l=>{const c=(l.dataset.filterTags||"").split(","),u=a==="all"||c.includes(a);l.classList.toggle("hidden",!u)})})});const r=document.querySelectorAll("[data-pricing-mode]"),s=document.querySelectorAll("[data-price-build]");r.length&&s.length&&r.forEach(o=>{o.addEventListener("click",()=>{const a=o.dataset.pricingMode;r.forEach(l=>{l.classList.remove("bg-white/10","text-white","shadow-sm"),l.classList.add("text-slate-400")}),o.classList.add("bg-white/10","text-white","shadow-sm"),o.classList.remove("text-slate-400"),s.forEach(l=>{const c=l.querySelector("[data-price-amount]"),u=l.querySelector("[data-price-unit]");a==="retainer"?(c&&(c.textContent=l.dataset.priceRetainer||""),u&&(u.textContent=l.dataset.unitRetainer||"/ month")):(c&&(c.textContent=l.dataset.priceBuild||""),u&&(u.textContent=l.dataset.unitBuild||"one-time build"))})})})}function eS(){const i=document.getElementById("mobile-nav-toggle"),e=document.getElementById("mobile-nav-drawer");!i||!e||i.addEventListener("click",()=>{const t=e.classList.contains("hidden");e.classList.toggle("hidden",!t),i.setAttribute("aria-expanded",t?"true":"false")})}function tS(){const i=document.getElementById("main-navbar");if(!i)return;const e=()=>{window.scrollY>24?(i.classList.add("bg-black/85","border-white/10","shadow-[0_12px_36px_rgba(0,0,0,0.65)]"),i.classList.remove("bg-black/50","border-white/[0.06]")):(i.classList.remove("bg-black/85","border-white/10","shadow-[0_12px_36px_rgba(0,0,0,0.65)]"),i.classList.add("bg-black/50","border-white/[0.06]"))};window.addEventListener("scroll",e,{passive:!0}),e()}function nS(){const e=new URLSearchParams(window.location.search).get("package"),t=document.getElementById("pipeline");if(!e||!t)return;const n={infographic:"frontend",ecommerce:"backend",custom:"fullstack"};n[e]&&(t.value=n[e])}function iS(){const i=document.getElementById("horizon-flow-wrap");if(!i)return;const e=i.querySelectorAll(".horizon-section");if(rc()){e.forEach(t=>t.classList.add("is-horizon-lit"));return}e.forEach(t=>{Ke.create({trigger:t,start:"top 78%",onEnter:()=>t.classList.add("is-horizon-lit"),onLeaveBack:()=>t.classList.remove("is-horizon-lit")})})}function rS(){const i=document.querySelectorAll("[data-faq-toggle]");i.length&&i.forEach(e=>{e.addEventListener("click",()=>{const t=e.closest(".faq-item"),n=t==null?void 0:t.querySelector("[data-faq-panel]"),r=e.querySelector("[data-faq-icon]");if(!n)return;const s=e.getAttribute("aria-expanded")==="true";i.forEach(o=>{const a=o.closest(".faq-item"),l=a==null?void 0:a.querySelector("[data-faq-panel]"),c=o.querySelector("[data-faq-icon]");o.setAttribute("aria-expanded","false"),l&&l.classList.add("hidden"),c&&(c.classList.remove("rotate-45","text-sky-300"),c.classList.add("text-slate-400"))}),s||(e.setAttribute("aria-expanded","true"),n.classList.remove("hidden"),r&&(r.classList.add("rotate-45","text-sky-300"),r.classList.remove("text-slate-400")))})})}function sS(){const i=document.getElementById("scope-estimator");if(!i)return;const e=i.querySelectorAll("[data-scope-type]"),t=i.querySelectorAll("[data-scope-motion]"),n=i.querySelectorAll("[data-scope-addon]"),r=document.getElementById("scope-timeline-output"),s=document.getElementById("scope-deliverables-list"),o=document.getElementById("scope-apply-btn");let a={label:"Brand & Marketing",weeks:2,service:"Website Development"},l={label:"Interactive Scroll",weeks:1};const c=new Map([["Technical SEO",.5]]),u=["border-sky-400/50","bg-sky-500/15","text-white"],h=["border-white/[0.09]","bg-white/[0.03]","text-slate-300"],d=(_,g)=>{_.forEach(m=>{const p=m===g;m.dataset.active=p?"true":"false",m.classList.remove(...p?h:u),m.classList.add(...p?u:h)})};e[0]&&d(e,e[0]),t[1]&&d(t,t[1]),n.forEach(_=>{_.dataset.active=c.has(_.dataset.scopeAddon)?"true":"false"});const f=()=>{let _=0;c.forEach(p=>{_+=p});const g=Math.max(2,Math.round(a.weeks+l.weeks+_)),m=g+1;if(r&&(r.textContent=`${g}–${m} Weeks`),s){const p=[`${a.label} Tailwind v4 + Laravel architecture`,`${l.label} UI & transitions`,...Array.from(c.keys())];s.innerHTML=p.map(x=>`<li class="flex items-center gap-2"><span class="text-emerald-400">&#10003;</span><span>${x}</span></li>`).join("")}};e.forEach(_=>{_.addEventListener("click",()=>{d(e,_),a={label:_.textContent.trim(),weeks:parseFloat(_.dataset.weeks||"2"),service:_.dataset.service||"Website Development"},f()})}),t.forEach(_=>{_.addEventListener("click",()=>{d(t,_),l={label:_.textContent.trim(),weeks:parseFloat(_.dataset.extraWeeks||"0")},f()})}),n.forEach(_=>{_.addEventListener("click",()=>{const g=_.dataset.scopeAddon,m=parseFloat(_.dataset.addonWeeks||"0.5");c.has(g)?(c.delete(g),_.dataset.active="false",_.classList.remove("border-sky-400/50","bg-sky-500/15","text-white"),_.classList.add("border-white/[0.10]","bg-white/[0.03]","text-slate-300"),_.textContent=`+ ${g}`):(c.set(g,m),_.dataset.active="true",_.classList.add("border-sky-400/50","bg-sky-500/15","text-white"),_.classList.remove("border-white/[0.10]","bg-white/[0.03]","text-slate-300"),_.innerHTML=`&#10003; ${g}`),f()})}),o&&o.addEventListener("click",()=>{const _=document.getElementById("service_select"),g=document.getElementById("message"),m=document.getElementById("quick-enquiry");if(_&&(_.value=a.service),g){const p=c.size?Array.from(c.keys()).join(", "):"Core setup",x=r?r.textContent.trim():"";g.value=`Hi, I'm interested in a ${a.label} build (${l.label}, modules: ${p}). Estimated timeline: ${x}. Please share a quote and roadmap.`}m&&m.scrollIntoView({behavior:"smooth"})}),f()}function oS(){const i=document.getElementById("admin-showcase");if(!i)return;const e=i.querySelectorAll("[data-admin-tab]"),t=i.querySelectorAll("[data-admin-panel]"),n=document.getElementById("admin-scale-viewport"),r=document.getElementById("admin-scale-canvas");if(!e.length||!t.length)return;const s=()=>{if(!n||!r)return;if(window.innerWidth>=768){r.style.transform="",n.style.height="";return}const o=n.clientWidth,l=Math.min(1,o/820);r.style.transform=`scale(${l})`,n.style.height=`${Math.ceil(r.offsetHeight*l)}px`};e.forEach(o=>{o.addEventListener("click",()=>{const a=o.dataset.adminTab;e.forEach(l=>{const c=l===o;l.dataset.active=c?"true":"false",l.classList.toggle("border-sky-400/50",c),l.classList.toggle("bg-sky-500/15",c),l.classList.toggle("text-white",c),l.classList.toggle("border-white/[0.09]",!c),l.classList.toggle("bg-white/[0.03]",!c),l.classList.toggle("text-slate-400",!c)}),t.forEach(l=>{l.classList.toggle("hidden",l.dataset.adminPanel!==a)}),s(),Ke.refresh()})}),window.addEventListener("resize",s,{passive:!0}),s()}function aS(){const i=document.getElementById("spatial-stardust");if(!i)return;const e=i.getContext("2d");if(!e)return;const t=rc();let n=0,r=0,s=1,o=[];const a=()=>{const d=n<768?65:120;o=Array.from({length:d},(f,_)=>({x:Math.random()*n,y:Math.random()*r,r:.55+Math.random()*1.05,baseAlpha:.1+Math.random()*.28,phase:Math.random()*Math.PI*2,speed:.4+Math.random()*1.1,vx:(Math.random()-.5)*.045,vy:-.02-Math.random()*.05,tint:_%4===0?"125, 211, 252":_%7===0?"56, 189, 248":"226, 232, 240"}))},l=()=>{n=window.innerWidth||1440,r=window.innerHeight||900,s=Math.min(window.devicePixelRatio||1,1.5),i.width=Math.floor(n*s),i.height=Math.floor(r*s),e.setTransform(s,0,0,s,0,0),a()};l(),window.addEventListener("resize",l,{passive:!0});let c=0;const u=()=>{e.clearRect(0,0,n,r);for(let d=0;d<o.length;d++){const f=o[d];t||(f.x+=f.vx,f.y+=f.vy,f.y<-4&&(f.y=r+4),f.x<-4&&(f.x=n+4),f.x>n+4&&(f.x=-4));const _=t?1:.65+.35*Math.sin(c*f.speed+f.phase);e.fillStyle=`rgba(${f.tint}, ${(f.baseAlpha*_).toFixed(3)})`,e.beginPath(),e.arc(f.x,f.y,f.r,0,Math.PI*2),e.fill()}};if(t){u();return}const h=()=>{requestAnimationFrame(h),!document.hidden&&(c+=.016,u())};requestAnimationFrame(h)}document.addEventListener("DOMContentLoaded",()=>{aS(),Kx(),Zx(),Jx(),iS(),rS(),sS(),oS(),Qx(),jx(),eS(),tS(),nS()});/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Xf="187",lS=0,hh=1,cS=2,xl=1,uS=2,Oo=3,ps=0,$n=1,tr=2,Js=0,$o=1,ph=2,mh=3,_h=4,fS=5,zs=100,dS=101,hS=102,pS=103,mS=104,_S=200,gS=201,vS=202,xS=203,n_=204,i_=205,SS=206,MS=207,yS=208,ES=209,bS=210,TS=211,wS=212,AS=213,RS=214,bu=0,Tu=1,wu=2,ca=3,Au=4,Ru=5,Cu=6,Pu=7,r_=0,CS=1,PS=2,sr=0,s_=1,o_=2,a_=3,l_=4,c_=5,u_=6,f_=7,d_=300,ao=301,ua=302,wc=303,Ac=304,Lu=1e3,ir=1001,Du=1002,_n=1003,LS=1004,Ba=1005,Gn=1006,Rc=1007,wr=1008,gi=1009,h_=1010,p_=1011,fa=1012,qf=1013,Vi=1014,Bi=1015,Wi=1016,Yf=1017,$f=1018,lo=1020,m_=35902,__=35899,g_=1021,v_=1022,ki=1023,Ur=1026,Ar=1027,x_=1028,Kf=1029,ms=1030,Zf=1031,Jf=1033,Sl=33776,Ml=33777,yl=33778,El=33779,Iu=35840,Nu=35841,Ou=35842,Uu=35843,Fu=36196,Bu=37492,ku=37496,zu=37488,Hu=37489,Gl=37490,Gu=37491,Vu=37808,Wu=37809,Xu=37810,qu=37811,Yu=37812,$u=37813,Ku=37814,Zu=37815,Ju=37816,Qu=37817,ju=37818,ef=37819,tf=37820,nf=37821,rf=36492,sf=36494,of=36495,af=36283,lf=36284,Vl=36285,cf=36286,DS=3200,gh=0,IS=1,Sr="",pi="srgb",Wl="srgb-linear",Xl="linear",Et="srgb",Cc=7680,NS=519,OS=512,US=513,FS=514,S_=515,BS=516,kS=517,M_=518,y_=519,zS=35044,vh="300 es",Ai=2e3,ql=2001;function HS(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Yl(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function GS(){const i=Yl("canvas");return i.style.display="block",i}const xh={};function Sh(...i){const e="THREE."+i.shift();console.log(e,...i)}function E_(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ye(...i){i=E_(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function vt(...i){i=E_(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function bl(...i){const e=i.join(" ");e in xh||(xh[e]=!0,Ye(...i))}function VS(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const WS={[bu]:bu,[wu]:Cu,[Au]:Au,[ca]:Ru,[Tu]:Tu,[Cu]:wu,[Pu]:Pu,[Ru]:ca};class vs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Mh=1234567;const Ko=Math.PI/180,da=180/Math.PI;function po(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]+"-"+yn[e&255]+yn[e>>8&255]+"-"+yn[e>>16&15|64]+yn[e>>24&255]+"-"+yn[t&63|128]+yn[t>>8&255]+"-"+yn[t>>16&255]+yn[t>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function ut(i,e,t){return Math.max(e,Math.min(t,i))}function Qf(i,e){return(i%e+e)%e}function XS(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function qS(i,e,t){return i!==e?(t-i)/(e-i):0}function Zo(i,e,t){return(1-t)*i+t*e}function YS(i,e,t,n){return Zo(i,e,1-Math.exp(-t*n))}function $S(i,e=1){return e-Math.abs(Qf(i,e*2)-e)}function KS(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function ZS(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function JS(i,e){return i+Math.floor(Math.random()*(e-i+1))}function QS(i,e){return i+Math.random()*(e-i)}function jS(i){return i*(.5-Math.random())}function eM(i){i!==void 0&&(Mh=i);let e=Mh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function tM(i){return i*Ko}function nM(i){return i*da}function iM(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function rM(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function b_(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function sM(i,e,t,n,r){const s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),u=o((e+n)/2),h=s((e-n)/2),d=o((e-n)/2),f=s((n-e)/2),_=o((n-e)/2);switch(r){case"XYX":i.set(a*u,l*h,l*d,a*c);break;case"YZY":i.set(l*d,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*d,a*u,a*c);break;case"XZX":i.set(a*u,l*_,l*f,a*c);break;case"YXY":i.set(l*f,a*u,l*_,a*c);break;case"ZYZ":i.set(l*_,l*f,a*u,a*c);break;default:Ye("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function jf(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function T_(i,e){if(e.constructor===Float32Array)return i;const t=jf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function w_(i,e){if(e.constructor===Float32Array)return i;const t=jf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const Ot={DEG2RAD:Ko,RAD2DEG:da,generateUUID:po,clamp:ut,euclideanModulo:Qf,mapLinear:XS,inverseLerp:qS,lerp:Zo,damp:YS,pingpong:$S,smoothstep:KS,smootherstep:ZS,randInt:JS,randFloat:QS,randFloatSpread:jS,seededRandom:eM,degToRad:tM,radToDeg:nM,isPowerOfTwo:iM,ceilPowerOfTwo:rM,floorPowerOfTwo:b_,setQuaternionFromProperEuler:sM,normalize:w_,denormalize:T_},rd=class rd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};rd.prototype.isVector2=!0;let ot=rd;class mo{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],h=n[r+3],d=s[o+0],f=s[o+1],_=s[o+2],g=s[o+3];if(h!==g||l!==d||c!==f||u!==_){let m=l*d+c*f+u*_+h*g;m<0&&(d=-d,f=-f,_=-_,g=-g,m=-m);let p=1-a;if(m<.9995){const x=Math.acos(m),y=Math.sin(x);p=Math.sin(p*x)/y,a=Math.sin(a*x)/y,l=l*p+d*a,c=c*p+f*a,u=u*p+_*a,h=h*p+g*a}else{l=l*p+d*a,c=c*p+f*a,u=u*p+_*a,h=h*p+g*a;const x=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=x,c*=x,u*=x,h*=x}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,o){const a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],h=s[o],d=s[o+1],f=s[o+2],_=s[o+3];return e[t]=a*_+u*h+l*f-c*d,e[t+1]=l*_+u*d+c*h-a*f,e[t+2]=c*_+u*f+a*d-l*h,e[t+3]=u*_-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),h=a(s/2),d=l(n/2),f=l(r/2),_=l(s/2);switch(o){case"XYZ":this._x=d*u*h+c*f*_,this._y=c*f*h-d*u*_,this._z=c*u*_+d*f*h,this._w=c*u*h-d*f*_;break;case"YXZ":this._x=d*u*h+c*f*_,this._y=c*f*h-d*u*_,this._z=c*u*_-d*f*h,this._w=c*u*h+d*f*_;break;case"ZXY":this._x=d*u*h-c*f*_,this._y=c*f*h+d*u*_,this._z=c*u*_+d*f*h,this._w=c*u*h-d*f*_;break;case"ZYX":this._x=d*u*h-c*f*_,this._y=c*f*h+d*u*_,this._z=c*u*_-d*f*h,this._w=c*u*h+d*f*_;break;case"YZX":this._x=d*u*h+c*f*_,this._y=c*f*h+d*u*_,this._z=c*u*_-d*f*h,this._w=c*u*h-d*f*_;break;case"XZY":this._x=d*u*h-c*f*_,this._y=c*f*h-d*u*_,this._z=c*u*_+d*f*h,this._w=c*u*h+d*f*_;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(o-r)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+c)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(s-c)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(o-r)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){const c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const sd=class sd{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),u=2*(a*t-s*r),h=2*(s*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Pc.copy(this).projectOnVector(e),this.sub(Pc)}reflect(e){return this.sub(Pc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};sd.prototype.isVector3=!0;let ee=sd;const Pc=new ee,yh=new mo,od=class od{constructor(e,t,n,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],_=n[8],g=r[0],m=r[3],p=r[6],x=r[1],y=r[4],S=r[7],w=r[2],T=r[5],v=r[8];return s[0]=o*g+a*x+l*w,s[3]=o*m+a*y+l*T,s[6]=o*p+a*S+l*v,s[1]=c*g+u*x+h*w,s[4]=c*m+u*y+h*T,s[7]=c*p+u*S+h*v,s[2]=d*g+f*x+_*w,s[5]=d*m+f*y+_*T,s[8]=d*p+f*S+_*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*s,f=c*s-o*l,_=t*h+n*d+r*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/_;return e[0]=h*g,e[1]=(r*c-u*n)*g,e[2]=(a*n-r*o)*g,e[3]=d*g,e[4]=(u*t-r*l)*g,e[5]=(r*s-a*t)*g,e[6]=f*g,e[7]=(n*l-c*t)*g,e[8]=(o*t-n*s)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return bl("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Lc.makeScale(e,t)),this}rotate(e){return bl("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Lc.makeRotation(-e)),this}translate(e,t){return bl("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Lc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};od.prototype.isMatrix3=!0;let $e=od;const Lc=new $e,Eh=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bh=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function oM(){const i={enabled:!0,workingColorSpace:Wl,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Et&&(r.r=or(r.r),r.g=or(r.g),r.b=or(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Et&&(r.r=Qs(r.r),r.g=Qs(r.g),r.b=Qs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Sr?Xl:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Wl]:{primaries:e,whitePoint:n,transfer:Xl,toXYZ:Eh,fromXYZ:bh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:pi},outputColorSpaceConfig:{drawingBufferColorSpace:pi}},[pi]:{primaries:e,whitePoint:n,transfer:Et,toXYZ:Eh,fromXYZ:bh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:pi}}}),i}const ft=oM();function or(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ws;class aM{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ws===void 0&&(ws=Yl("canvas")),ws.width=e.width,ws.height=e.height;const r=ws.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=ws}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Yl("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=or(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(or(t[n]/255)*255):t[n]=or(t[n]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let lM=0;class ed{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lM++}),this.uuid=po(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Dc(r[o].image)):s.push(Dc(r[o]))}else s=Dc(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function Dc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?aM.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}let cM=0;const Ic=new ee;class Bn extends vs{constructor(e=Bn.DEFAULT_IMAGE,t=Bn.DEFAULT_MAPPING,n=ir,r=ir,s=Gn,o=wr,a=ki,l=gi,c=Bn.DEFAULT_ANISOTROPY,u=Sr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cM++}),this.uuid=po(),this.name="",this.source=new ed(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ic).x}get height(){return this.source.getSize(Ic).y}get depth(){return this.source.getSize(Ic).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==d_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Lu:e.x=e.x-Math.floor(e.x);break;case ir:e.x=e.x<0?0:1;break;case Du:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Lu:e.y=e.y-Math.floor(e.y);break;case ir:e.y=e.y<0?0:1;break;case Du:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=d_;Bn.DEFAULT_ANISOTROPY=1;const ad=class ad{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],_=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-g)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+g)<.1&&Math.abs(_+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,S=(f+1)/2,w=(p+1)/2,T=(u+d)/4,v=(h+g)/4,E=(_+m)/4;return y>S&&y>w?y<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(y),r=T/n,s=v/n):S>w?S<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),n=T/r,s=E/r):w<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),n=v/s,r=E/s),this.set(n,r,s,t),this}let x=Math.sqrt((m-_)*(m-_)+(h-g)*(h-g)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(m-_)/x,this.y=(h-g)/x,this.z=(d-u)/x,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ad.prototype.isVector4=!0;let Ht=ad;class uM extends vs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ht(0,0,e,t),this.scissorTest=!1,this.viewport=new Ht(0,0,e,t),this.textures=[];const r=n.count;for(let s=0;s<r;s++)this.textures[s]=new Bn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Gn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new ed(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Hi extends uM{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class A_ extends Bn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=_n,this.minFilter=_n,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class fM extends Bn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=_n,this.minFilter=_n,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Zl=class Zl{constructor(e,t,n,r,s,o,a,l,c,u,h,d,f,_,g,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,u,h,d,f,_,g,m)}set(e,t,n,r,s,o,a,l,c,u,h,d,f,_,g,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=_,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Zl().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,r=1/As.setFromMatrixColumn(e,0).length(),s=1/As.setFromMatrixColumn(e,1).length(),o=1/As.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const d=o*u,f=o*h,_=a*u,g=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+_*c,t[5]=d-g*c,t[9]=-a*l,t[2]=g-d*c,t[6]=_+f*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*u,f=l*h,_=c*u,g=c*h;t[0]=d+g*a,t[4]=_*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-_,t[6]=g+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*u,f=l*h,_=c*u,g=c*h;t[0]=d-g*a,t[4]=-o*h,t[8]=_+f*a,t[1]=f+_*a,t[5]=o*u,t[9]=g-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*u,f=o*h,_=a*u,g=a*h;t[0]=l*u,t[4]=_*c-f,t[8]=d*c+g,t[1]=l*h,t[5]=g*c+d,t[9]=f*c-_,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,f=o*c,_=a*l,g=a*c;t[0]=l*u,t[4]=g-d*h,t[8]=_*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+_,t[10]=d-g*h}else if(e.order==="XZY"){const d=o*l,f=o*c,_=a*l,g=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+g,t[5]=o*u,t[9]=f*h-_,t[2]=_*h-f,t[6]=a*u,t[10]=g*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dM,e,hM)}lookAt(e,t,n){const r=this.elements;return Qn.subVectors(e,t),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),hr.crossVectors(n,Qn),hr.lengthSq()===0&&(Math.abs(n.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),hr.crossVectors(n,Qn)),hr.normalize(),ka.crossVectors(Qn,hr),r[0]=hr.x,r[4]=ka.x,r[8]=Qn.x,r[1]=hr.y,r[5]=ka.y,r[9]=Qn.y,r[2]=hr.z,r[6]=ka.z,r[10]=Qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],_=n[2],g=n[6],m=n[10],p=n[14],x=n[3],y=n[7],S=n[11],w=n[15],T=r[0],v=r[4],E=r[8],P=r[12],R=r[1],I=r[5],N=r[9],X=r[13],L=r[2],H=r[6],k=r[10],U=r[14],ne=r[3],V=r[7],C=r[11],J=r[15];return s[0]=o*T+a*R+l*L+c*ne,s[4]=o*v+a*I+l*H+c*V,s[8]=o*E+a*N+l*k+c*C,s[12]=o*P+a*X+l*U+c*J,s[1]=u*T+h*R+d*L+f*ne,s[5]=u*v+h*I+d*H+f*V,s[9]=u*E+h*N+d*k+f*C,s[13]=u*P+h*X+d*U+f*J,s[2]=_*T+g*R+m*L+p*ne,s[6]=_*v+g*I+m*H+p*V,s[10]=_*E+g*N+m*k+p*C,s[14]=_*P+g*X+m*U+p*J,s[3]=x*T+y*R+S*L+w*ne,s[7]=x*v+y*I+S*H+w*V,s[11]=x*E+y*N+S*k+w*C,s[15]=x*P+y*X+S*U+w*J,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],_=e[3],g=e[7],m=e[11],p=e[15],x=l*f-c*d,y=a*f-c*h,S=a*d-l*h,w=o*f-c*u,T=o*d-l*u,v=o*h-a*u;return t*(g*x-m*y+p*S)-n*(_*x-m*w+p*T)+r*(_*y-g*w+p*v)-s*(_*S-g*T+m*v)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(s*u-a*l)+r*(s*c-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],_=e[12],g=e[13],m=e[14],p=e[15],x=t*a-n*o,y=t*l-r*o,S=t*c-s*o,w=n*l-r*a,T=n*c-s*a,v=r*c-s*l,E=u*g-h*_,P=u*m-d*_,R=u*p-f*_,I=h*m-d*g,N=h*p-f*g,X=d*p-f*m,L=x*X-y*N+S*I+w*R-T*P+v*E;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const H=1/L;return e[0]=(a*X-l*N+c*I)*H,e[1]=(r*N-n*X-s*I)*H,e[2]=(g*v-m*T+p*w)*H,e[3]=(d*T-h*v-f*w)*H,e[4]=(l*R-o*X-c*P)*H,e[5]=(t*X-r*R+s*P)*H,e[6]=(m*S-_*v-p*y)*H,e[7]=(u*v-d*S+f*y)*H,e[8]=(o*N-a*R+c*E)*H,e[9]=(n*R-t*N-s*E)*H,e[10]=(_*T-g*S+p*x)*H,e[11]=(h*S-u*T-f*x)*H,e[12]=(a*P-o*I-l*E)*H,e[13]=(t*I-n*P+r*E)*H,e[14]=(g*y-_*w-m*x)*H,e[15]=(u*w-h*y+d*x)*H,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,d=s*c,f=s*u,_=s*h,g=o*u,m=o*h,p=a*h,x=l*c,y=l*u,S=l*h,w=n.x,T=n.y,v=n.z;return r[0]=(1-(g+p))*w,r[1]=(f+S)*w,r[2]=(_-y)*w,r[3]=0,r[4]=(f-S)*T,r[5]=(1-(d+p))*T,r[6]=(m+x)*T,r[7]=0,r[8]=(_+y)*v,r[9]=(m-x)*v,r[10]=(1-(d+g))*v,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let o=As.set(r[0],r[1],r[2]).length();const a=As.set(r[4],r[5],r[6]).length(),l=As.set(r[8],r[9],r[10]).length();s<0&&(o=-o),yi.copy(this);const c=1/o,u=1/a,h=1/l;return yi.elements[0]*=c,yi.elements[1]*=c,yi.elements[2]*=c,yi.elements[4]*=u,yi.elements[5]*=u,yi.elements[6]*=u,yi.elements[8]*=h,yi.elements[9]*=h,yi.elements[10]*=h,t.setFromRotationMatrix(yi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,r,s,o,a=Ai,l=!1){const c=this.elements,u=2*s/(t-e),h=2*s/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r);let _,g;if(l)_=s/(o-s),g=o*s/(o-s);else if(a===Ai)_=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===ql)_=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Ai,l=!1){const c=this.elements,u=2/(t-e),h=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r);let _,g;if(l)_=1/(o-s),g=o/(o-s);else if(a===Ai)_=-2/(o-s),g=-(o+s)/(o-s);else if(a===ql)_=-1/(o-s),g=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=_,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Zl.prototype.isMatrix4=!0;let Xt=Zl;const As=new ee,yi=new Xt,dM=new ee(0,0,0),hM=new ee(1,1,1),hr=new ee,ka=new ee,Qn=new ee,Th=new Xt,wh=new mo;class _s{constructor(e=0,t=0,n=0,r=_s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(ut(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Th.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Th,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wh.setFromEuler(this),this.setFromQuaternion(wh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}_s.DEFAULT_ORDER="XYZ";class R_{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let pM=0;const Ah=new ee,Rs=new mo,qi=new Xt,za=new ee,Eo=new ee,mM=new ee,_M=new mo,Rh=new ee(1,0,0),Ch=new ee(0,1,0),Ph=new ee(0,0,1),Lh={type:"added"},gM={type:"removed"},Cs={type:"childadded",child:null},Nc={type:"childremoved",child:null};class li extends vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pM++}),this.uuid=po(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=li.DEFAULT_UP.clone();const e=new ee,t=new _s,n=new mo,r=new ee(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Xt},normalMatrix:{value:new $e}}),this.matrix=new Xt,this.matrixWorld=new Xt,this.matrixAutoUpdate=li.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=li.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new R_,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.premultiply(Rs),this}rotateX(e){return this.rotateOnAxis(Rh,e)}rotateY(e){return this.rotateOnAxis(Ch,e)}rotateZ(e){return this.rotateOnAxis(Ph,e)}translateOnAxis(e,t){return Ah.copy(e).applyQuaternion(this.quaternion),this.position.add(Ah.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Rh,e)}translateY(e){return this.translateOnAxis(Ch,e)}translateZ(e){return this.translateOnAxis(Ph,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?za.copy(e):za.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Eo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(Eo,za,this.up):qi.lookAt(za,Eo,this.up),this.quaternion.setFromRotationMatrix(qi),r&&(qi.extractRotation(r.matrixWorld),Rs.setFromRotationMatrix(qi),this.quaternion.premultiply(Rs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(vt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lh),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null):vt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gM),Nc.child=e,this.dispatchEvent(Nc),Nc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lh),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Eo,e,mM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Eo,_M,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),_=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=r,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}li.DEFAULT_UP=new ee(0,1,0);li.DEFAULT_MATRIX_AUTO_UPDATE=!0;li.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ha extends li{constructor(){super(),this.isGroup=!0,this.type="Group"}}const vM={type:"move"};class Oc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ha,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ha,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ee,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ee),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ha,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ee,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ee,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const g of e.hand.values()){const m=t.getJointPose(g,n),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,_=.005;c.inputState.pinching&&d>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(vM)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ha;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const C_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pr={h:0,s:0,l:0},Ga={h:0,s:0,l:0};function Uc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Mt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ft.workingColorSpace){if(e=Qf(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Uc(o,s,e+1/3),this.g=Uc(o,s,e),this.b=Uc(o,s,e-1/3)}return ft.colorSpaceToWorking(this,r),this}setStyle(e,t=pi){function n(s){s!==void 0&&parseFloat(s)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pi){const n=C_[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=or(e.r),this.g=or(e.g),this.b=or(e.b),this}copyLinearToSRGB(e){return this.r=Qs(e.r),this.g=Qs(e.g),this.b=Qs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pi){return ft.workingToColorSpace(En.copy(this),e),Math.round(ut(En.r*255,0,255))*65536+Math.round(ut(En.g*255,0,255))*256+Math.round(ut(En.b*255,0,255))}getHexString(e=pi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(En.copy(this),t);const n=En.r,r=En.g,s=En.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-n)/h+2;break;case s:l=(n-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=pi){ft.workingToColorSpace(En.copy(this),e);const t=En.r,n=En.g,r=En.b;return e!==pi?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(pr),this.setHSL(pr.h+e,pr.s+t,pr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(pr),e.getHSL(Ga);const n=Zo(pr.h,Ga.h,t),r=Zo(pr.s,Ga.s,t),s=Zo(pr.l,Ga.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const En=new Mt;Mt.NAMES=C_;class xM extends li{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _s,this.environmentIntensity=1,this.environmentRotation=new _s,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ei=new ee,Yi=new ee,Fc=new ee,$i=new ee,Ps=new ee,Ls=new ee,Dh=new ee,Bc=new ee,kc=new ee,zc=new ee,Hc=new Ht,Gc=new Ht,Vc=new Ht;class wi{constructor(e=new ee,t=new ee,n=new ee){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ei.subVectors(e,t),r.cross(Ei);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Ei.subVectors(r,t),Yi.subVectors(n,t),Fc.subVectors(e,t);const o=Ei.dot(Ei),a=Ei.dot(Yi),l=Ei.dot(Fc),c=Yi.dot(Yi),u=Yi.dot(Fc),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;const d=1/h,f=(c*l-a*u)*d,_=(o*u-a*l)*d;return s.set(1-f-_,_,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,$i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,$i.x),l.addScaledVector(o,$i.y),l.addScaledVector(a,$i.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return Hc.setScalar(0),Gc.setScalar(0),Vc.setScalar(0),Hc.fromBufferAttribute(e,t),Gc.fromBufferAttribute(e,n),Vc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Hc,s.x),o.addScaledVector(Gc,s.y),o.addScaledVector(Vc,s.z),o}static isFrontFacing(e,t,n,r){return Ei.subVectors(n,t),Yi.subVectors(e,t),Ei.cross(Yi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ei.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),Ei.cross(Yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return wi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return wi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return wi.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return wi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return wi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let o,a;Ps.subVectors(r,n),Ls.subVectors(s,n),Bc.subVectors(e,n);const l=Ps.dot(Bc),c=Ls.dot(Bc);if(l<=0&&c<=0)return t.copy(n);kc.subVectors(e,r);const u=Ps.dot(kc),h=Ls.dot(kc);if(u>=0&&h<=u)return t.copy(r);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(Ps,o);zc.subVectors(e,s);const f=Ps.dot(zc),_=Ls.dot(zc);if(_>=0&&f<=_)return t.copy(s);const g=f*c-l*_;if(g<=0&&c>=0&&_<=0)return a=c/(c-_),t.copy(n).addScaledVector(Ls,a);const m=u*_-f*h;if(m<=0&&h-u>=0&&f-_>=0)return Dh.subVectors(s,r),a=(h-u)/(h-u+(f-_)),t.copy(r).addScaledVector(Dh,a);const p=1/(m+g+d);return o=g*p,a=d*p,t.copy(n).addScaledVector(Ps,o).addScaledVector(Ls,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class va{constructor(e=new ee(1/0,1/0,1/0),t=new ee(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(bi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(bi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=bi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,bi):bi.fromBufferAttribute(s,o),bi.applyMatrix4(e.matrixWorld),this.expandByPoint(bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Va.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Va.copy(n.boundingBox)),Va.applyMatrix4(e.matrixWorld),this.union(Va)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,bi),bi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(bo),Wa.subVectors(this.max,bo),Ds.subVectors(e.a,bo),Is.subVectors(e.b,bo),Ns.subVectors(e.c,bo),mr.subVectors(Is,Ds),_r.subVectors(Ns,Is),Wr.subVectors(Ds,Ns);let t=[0,-mr.z,mr.y,0,-_r.z,_r.y,0,-Wr.z,Wr.y,mr.z,0,-mr.x,_r.z,0,-_r.x,Wr.z,0,-Wr.x,-mr.y,mr.x,0,-_r.y,_r.x,0,-Wr.y,Wr.x,0];return!Wc(t,Ds,Is,Ns,Wa)||(t=[1,0,0,0,1,0,0,0,1],!Wc(t,Ds,Is,Ns,Wa))?!1:(Xa.crossVectors(mr,_r),t=[Xa.x,Xa.y,Xa.z],Wc(t,Ds,Is,Ns,Wa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ki=[new ee,new ee,new ee,new ee,new ee,new ee,new ee,new ee],bi=new ee,Va=new va,Ds=new ee,Is=new ee,Ns=new ee,mr=new ee,_r=new ee,Wr=new ee,bo=new ee,Wa=new ee,Xa=new ee,Xr=new ee;function Wc(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Xr.fromArray(i,s);const a=r.x*Math.abs(Xr.x)+r.y*Math.abs(Xr.y)+r.z*Math.abs(Xr.z),l=e.dot(Xr),c=t.dot(Xr),u=n.dot(Xr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Zt=new ee,qa=new ot;let SM=0;class ls extends vs{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:SM++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=zS,this.updateRanges=[],this.gpuType=Bi,this.version=0,this._normalizationScale=e!==void 0?jf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)qa.fromBufferAttribute(this,t),qa.applyMatrix3(e),this.setXY(t,qa.x,qa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):T_(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):w_(e,this.array)}}class P_ extends ls{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class L_ extends ls{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ar extends ls{constructor(e,t,n){super(new Float32Array(e),t,n)}}const MM=new va,To=new ee,Xc=new ee;class td{constructor(e=new ee,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):MM.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;To.subVectors(e,this.center);const t=To.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(To,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(To.copy(e.center).add(Xc)),this.expandByPoint(To.copy(e.center).sub(Xc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let yM=0;const di=new Xt,qc=new li,Os=new ee,jn=new va,wo=new va,ln=new ee;class xs extends vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yM++}),this.uuid=po(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(HS(e)?L_:P_)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new $e().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return di.makeRotationFromQuaternion(e),this.applyMatrix4(di),this}rotateX(e){return di.makeRotationX(e),this.applyMatrix4(di),this}rotateY(e){return di.makeRotationY(e),this.applyMatrix4(di),this}rotateZ(e){return di.makeRotationZ(e),this.applyMatrix4(di),this}translate(e,t,n){return di.makeTranslation(e,t,n),this.applyMatrix4(di),this}scale(e,t,n){return di.makeScale(e,t,n),this.applyMatrix4(di),this}lookAt(e){return qc.lookAt(e),qc.updateMatrix(),this.applyMatrix4(qc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ar(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new va);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){vt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ee(-1/0,-1/0,-1/0),new ee(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];jn.setFromBufferAttribute(s),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,jn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&vt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new td);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){vt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ee,1/0);return}if(e){const n=this.boundingSphere.center;if(jn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];wo.setFromBufferAttribute(a),this.morphTargetsRelative?(ln.addVectors(jn.min,wo.min),jn.expandByPoint(ln),ln.addVectors(jn.max,wo.max),jn.expandByPoint(ln)):(jn.expandByPoint(wo.min),jn.expandByPoint(wo.max))}jn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)ln.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(ln));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)ln.fromBufferAttribute(a,c),l&&(Os.fromBufferAttribute(e,c),ln.add(Os)),r=Math.max(r,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&vt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){vt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ls(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new ee,l[P]=new ee;const u=new ee,h=new ee,d=new ee,f=new ot,_=new ot,g=new ot,m=new ee,p=new ee;function x(P,R,I){c[P]=c[R]=c[I]=1,u.fromBufferAttribute(n,P),h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,I),f.fromBufferAttribute(s,P),_.fromBufferAttribute(s,R),g.fromBufferAttribute(s,I),h.sub(u),d.sub(u),_.sub(f),g.sub(f);const N=1/(_.x*g.y-g.x*_.y);isFinite(N)&&(m.copy(h).multiplyScalar(g.y).addScaledVector(d,-_.y).multiplyScalar(N),p.copy(d).multiplyScalar(_.x).addScaledVector(h,-g.x).multiplyScalar(N),a[P].add(m),a[R].add(m),a[I].add(m),l[P].add(p),l[R].add(p),l[I].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let P=0,R=y.length;P<R;++P){const I=y[P],N=I.start,X=I.count;for(let L=N,H=N+X;L<H;L+=3)x(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const S=new ee,w=new ee,T=new ee,v=new ee;function E(P){T.fromBufferAttribute(r,P),v.copy(T);const R=a[P];S.copy(R),S.sub(T.multiplyScalar(T.dot(R))).normalize(),w.crossVectors(v,R);const N=w.dot(l[P])<0?-1:1;o.setXYZW(P,S.x,S.y,S.z,N)}for(let P=0,R=n.count;P<R;++P)c[P]&&E(P);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ls(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const r=new ee,s=new ee,o=new ee,a=new ee,l=new ee,c=new ee,u=new ee,h=new ee;if(e)for(let d=0,f=e.count;d<f;d+=3){const _=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,_),s.fromBufferAttribute(t,g),o.fromBufferAttribute(t,m),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ln.fromBufferAttribute(e,t),ln.normalize(),e.setXYZ(t,ln.x,ln.y,ln.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u);let f=0,_=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?f=l[g]*a.data.stride+a.offset:f=l[g]*u;for(let p=0;p<u;p++)d[_++]=c[f++]}return new ls(d,u,h)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new xs,n=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,n);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){const d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],h=s[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Yc=new ee,EM=new ee,bM=new $e;class xr{constructor(e=new ee(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=Yc.subVectors(n,t).cross(EM.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const r=e.delta(Yc),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||bM.getNormalMatrix(e),r=this.coplanarPoint(Yc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let TM=0;class sc extends vs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:TM++}),this.uuid=po(),this.name="",this.type="Material",this.blending=$o,this.side=ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=n_,this.blendDst=i_,this.blendEquation=zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Mt(0,0,0),this.blendAlpha=0,this.depthFunc=ca,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=NS,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cc,this.stencilZFail=Cc,this.stencilZPass=Cc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Mt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new xr().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ot().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ot().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Zi=new ee,$c=new ee,Ya=new ee,$a=new ee;class wM{constructor(e=new ee,t=new ee(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zi.copy(this.origin).addScaledVector(this.direction,t),Zi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){$c.copy(e).add(t).multiplyScalar(.5),Ya.copy(t).sub(e).normalize(),$a.copy(this.origin).sub($c);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Ya),a=$a.dot(this.direction),l=-$a.dot(Ya),c=$a.lengthSq(),u=Math.abs(1-o*o);let h,d,f,_;if(u>0)if(h=o*l-a,d=o*a-l,_=s*u,h>=0)if(d>=-_)if(d<=_){const g=1/u;h*=g,d*=g,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-_?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c):d<=_?(h=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy($c).addScaledVector(Ya,d),f}intersectSphere(e,t){if(e.radius<0)return null;Zi.subVectors(e.center,this.origin);const n=Zi.dot(this.direction),r=Zi.dot(Zi)-n*n,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Zi)!==null}intersectTriangle(e,t,n,r,s){const o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,d=e.y-o.y,f=e.z-o.z,_=t.x-o.x,g=t.y-o.y,m=t.z-o.z,p=n.x-o.x,x=n.y-o.y,y=n.z-o.z,S=Math.abs(l),w=Math.abs(c),T=Math.abs(u);let v,E,P,R,I,N,X,L,H,k,U,ne;if(S>=w&&S>=T?(P=l,N=h,H=_,ne=p,l>=0?(v=c,E=u,R=d,I=f,X=g,L=m,k=x,U=y):(v=u,E=c,R=f,I=d,X=m,L=g,k=y,U=x)):w>=T?(P=c,N=d,H=g,ne=x,c>=0?(v=u,E=l,R=f,I=h,X=m,L=_,k=y,U=p):(v=l,E=u,R=h,I=f,X=_,L=m,k=p,U=y)):(P=u,N=f,H=m,ne=y,u>=0?(v=l,E=c,R=h,I=d,X=_,L=g,k=p,U=x):(v=c,E=l,R=d,I=h,X=g,L=_,k=x,U=p)),P===0)return null;const V=v/P,C=E/P,J=1/P,_e=R-V*N,Ne=I-C*N,$=X-V*H,pe=L-C*H,ae=k-V*ne,Me=U-C*ne,fe=ae*pe-Me*$,Oe=_e*Me-Ne*ae,it=$*Ne-pe*_e;if(r){if(fe<0||Oe<0||it<0)return null}else if((fe<0||Oe<0||it<0)&&(fe>0||Oe>0||it>0))return null;const Le=fe+Oe+it;if(Le===0)return null;const Ve=J*(fe*N+Oe*H+it*ne);return(Le>0?Ve<0:Ve>0)?null:this.at(Ve/Le,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class AM extends sc{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _s,this.combine=r_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ih=new Xt,qr=new wM,Ka=new td,Nh=new ee,Za=new ee,Ja=new ee,Qa=new ee,Kc=new ee,ja=new ee,Oh=new ee,el=new ee;class Fr extends li{constructor(e=new xs,t=new AM){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){ja.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],h=s[l];u!==0&&(Kc.fromBufferAttribute(h,e),o?ja.addScaledVector(Kc,u):ja.addScaledVector(Kc.sub(t),u))}t.add(ja)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ka.copy(n.boundingSphere),Ka.applyMatrix4(s),qr.copy(e.ray).recast(e.near),!(Ka.containsPoint(qr.origin)===!1&&(qr.intersectSphere(Ka,Nh)===null||qr.origin.distanceToSquared(Nh)>(e.far-e.near)**2))&&(Ih.copy(s).invert(),qr.copy(e.ray).applyMatrix4(Ih),!(n.boundingBox!==null&&qr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,qr)))}_computeIntersections(e,t,n){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,g=d.length;_<g;_++){const m=d[_],p=o[m.materialIndex],x=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let S=x,w=y;S<w;S+=3){const T=a.getX(S),v=a.getX(S+1),E=a.getX(S+2);r=tl(this,p,e,n,c,u,h,T,v,E),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const _=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let m=_,p=g;m<p;m+=3){const x=a.getX(m),y=a.getX(m+1),S=a.getX(m+2);r=tl(this,o,e,n,c,u,h,x,y,S),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,g=d.length;_<g;_++){const m=d[_],p=o[m.materialIndex],x=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let S=x,w=y;S<w;S+=3){const T=S,v=S+1,E=S+2;r=tl(this,p,e,n,c,u,h,T,v,E),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const _=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=_,p=g;m<p;m+=3){const x=m,y=m+1,S=m+2;r=tl(this,o,e,n,c,u,h,x,y,S),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function RM(i,e,t,n,r,s,o,a){let l;if(e.side===$n?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===ps,a),l===null)return null;el.copy(a),el.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(el);return c<t.near||c>t.far?null:{distance:c,point:el.clone(),object:i}}function tl(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,Za),i.getVertexPosition(l,Ja),i.getVertexPosition(c,Qa);const u=RM(i,e,t,n,Za,Ja,Qa,Oh);if(u){const h=new ee;wi.getBarycoord(Oh,Za,Ja,Qa,h),r&&(u.uv=wi.getInterpolatedAttribute(r,a,l,c,h,new ot)),s&&(u.uv1=wi.getInterpolatedAttribute(s,a,l,c,h,new ot)),o&&(u.normal=wi.getInterpolatedAttribute(o,a,l,c,h,new ee),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new ee,materialIndex:0};wi.getNormal(Za,Ja,Qa,d.normal),u.face=d,u.barycoord=h}return u}class CM extends Bn{constructor(e=null,t=1,n=1,r,s,o,a,l,c=_n,u=_n,h,d){super(null,o,a,l,c,u,r,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Yr=new td,PM=new ot(.5,.5),nl=new ee;class $l{constructor(e=new xr,t=new xr,n=new xr,r=new xr,s=new xr,o=new xr){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ai,n=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],h=s[5],d=s[6],f=s[7],_=s[8],g=s[9],m=s[10],p=s[11],x=s[12],y=s[13],S=s[14],w=s[15];if(r[0].setComponents(c-o,f-u,p-_,w-x).normalize(),r[1].setComponents(c+o,f+u,p+_,w+x).normalize(),r[2].setComponents(c+a,f+h,p+g,w+y).normalize(),r[3].setComponents(c-a,f-h,p-g,w-y).normalize(),n)r[4].setComponents(l,d,m,S).normalize(),r[5].setComponents(c-l,f-d,p-m,w-S).normalize();else if(r[4].setComponents(c-l,f-d,p-m,w-S).normalize(),t===Ai)r[5].setComponents(c+l,f+d,p+m,w+S).normalize();else if(t===ql)r[5].setComponents(l,d,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Yr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Yr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Yr)}intersectsSprite(e){Yr.center.set(0,0,0);const t=PM.distanceTo(e.center);return Yr.radius=.7071067811865476+t,Yr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Yr)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(nl.x=r.normal.x>0?e.max.x:e.min.x,nl.y=r.normal.y>0?e.max.y:e.min.y,nl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(nl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Uh=new Xt;class nd{constructor(){this.coordinateSystem=Ai,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];Uh.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new $l),n[r].setFromProjectionMatrix(Uh,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new $l),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new nd().copy(this)}}class D_ extends Bn{constructor(e=[],t=ao,n,r,s,o,a,l,c,u){super(e,t,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class co extends Bn{constructor(e,t,n=Vi,r,s,o,a=_n,l=_n,c,u=Ur,h=1){if(u!==Ur&&u!==Ar)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ed(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class I_ extends co{constructor(e,t=Vi,n=ao,r,s,o=_n,a=_n,l,c=Ur){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,r,s,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class N_ extends Bn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class xa extends xs{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],h=[];let d=0,f=0;_("z","y","x",-1,-1,n,t,e,o,s,0),_("z","y","x",1,-1,n,t,-e,o,s,1),_("x","z","y",1,1,e,n,t,r,o,2),_("x","z","y",1,-1,e,n,-t,r,o,3),_("x","y","z",1,-1,e,t,n,r,s,4),_("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new ar(c,3)),this.setAttribute("normal",new ar(u,3)),this.setAttribute("uv",new ar(h,2));function _(g,m,p,x,y,S,w,T,v,E,P){const R=S/v,I=w/E,N=S/2,X=w/2,L=T/2,H=v+1,k=E+1;let U=0,ne=0;const V=new ee;for(let C=0;C<k;C++){const J=C*I-X;for(let _e=0;_e<H;_e++){const Ne=_e*R-N;V[g]=Ne*x,V[m]=J*y,V[p]=L,c.push(V.x,V.y,V.z),V[g]=0,V[m]=0,V[p]=T>0?1:-1,u.push(V.x,V.y,V.z),h.push(_e/v),h.push(1-C/E),U+=1}}for(let C=0;C<E;C++)for(let J=0;J<v;J++){const _e=d+J+H*C,Ne=d+J+H*(C+1),$=d+(J+1)+H*(C+1),pe=d+(J+1)+H*C;l.push(_e,Ne,pe),l.push(Ne,$,pe),ne+=6}a.addGroup(f,ne,P),f+=ne,d+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xa(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Sa extends xs{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,h=e/a,d=t/l,f=[],_=[],g=[],m=[];for(let p=0;p<u;p++){const x=p*d-o;for(let y=0;y<c;y++){const S=y*h-s;_.push(S,-x,0),g.push(0,0,1),m.push(y/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<a;x++){const y=x+c*p,S=x+c*(p+1),w=x+1+c*(p+1),T=x+1+c*p;f.push(y,S,T),f.push(S,w,T)}this.setIndex(f),this.setAttribute("position",new ar(_,3)),this.setAttribute("normal",new ar(g,3)),this.setAttribute("uv",new ar(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sa(e.width,e.height,e.widthSegments,e.heightSegments)}}function uo(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];if(Fh(r))r.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Fh(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function In(i){const e={};for(let t=0;t<i.length;t++){const n=uo(i[t]);for(const r in n)e[r]=n[r]}return e}function Fh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function LM(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function O_(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}const DM={clone:uo,merge:In};var IM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,NM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Br extends sc{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=IM,this.fragmentShader=NM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=uo(e.uniforms),this.uniformsGroups=LM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new Mt().setHex(r.value);break;case"v2":this.uniforms[n].value=new ot().fromArray(r.value);break;case"v3":this.uniforms[n].value=new ee().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Ht().fromArray(r.value);break;case"m3":this.uniforms[n].value=new $e().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Xt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class OM extends Br{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class UM extends sc{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=DS,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class FM extends sc{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const il=new ee,rl=new mo,Ci=new ee;class U_ extends li{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xt,this.projectionMatrix=new Xt,this.projectionMatrixInverse=new Xt,this.coordinateSystem=Ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(il,rl,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(il,rl,Ci.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(il,rl,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(il,rl,Ci.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const gr=new ee,Bh=new ot,kh=new ot;class Ii extends U_{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=da*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ko*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return da*2*Math.atan(Math.tan(Ko*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){gr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gr.x,gr.y).multiplyScalar(-e/gr.z),gr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gr.x,gr.y).multiplyScalar(-e/gr.z)}getViewSize(e,t){return this.getViewBounds(e,Bh,kh),t.subVectors(kh,Bh)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ko*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class F_ extends U_{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Us=-90,Fs=1;class uf extends li{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Ii(Us,Fs,e,t);r.layers=this.layers,this.add(r);const s=new Ii(Us,Fs,e,t);s.layers=this.layers,this.add(s);const o=new Ii(Us,Fs,e,t);o.layers=this.layers,this.add(o);const a=new Ii(Us,Fs,e,t);a.layers=this.layers,this.add(a);const l=new Ii(Us,Fs,e,t);l.layers=this.layers,this.add(l);const c=new Ii(Us,Fs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===Ai)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ql)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=g,e.setRenderTarget(n,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class BM extends Ii{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function zh(i,e,t,n){const r=kM(n);switch(t){case g_:return i*e;case x_:return i*e/r.components*r.byteLength;case Kf:return i*e/r.components*r.byteLength;case ms:return i*e*2/r.components*r.byteLength;case Zf:return i*e*2/r.components*r.byteLength;case v_:return i*e*3/r.components*r.byteLength;case ki:return i*e*4/r.components*r.byteLength;case Jf:return i*e*4/r.components*r.byteLength;case Sl:case Ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case yl:case El:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Nu:case Uu:return Math.max(i,16)*Math.max(e,8)/4;case Iu:case Ou:return Math.max(i,8)*Math.max(e,8)/2;case Fu:case Bu:case zu:case Hu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ku:case Gl:case Gu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wu:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Xu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case qu:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Yu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case $u:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ku:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Zu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ju:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Qu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ju:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ef:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case tf:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case nf:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case rf:case sf:case of:return Math.ceil(i/4)*Math.ceil(e/4)*16;case af:case lf:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Vl:case cf:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function kM(i){switch(i){case gi:case h_:return{byteLength:1,components:1};case fa:case p_:case Wi:return{byteLength:2,components:1};case Yf:case $f:return{byteLength:2,components:4};case Vi:case qf:case Bi:return{byteLength:4,components:1};case m_:case __:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Xf}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Xf);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function B_(){let i=null,e=!1,t=null,n=null;function r(s,o){n=i.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function zM(i){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,_)=>f.start-_.start);let d=0;for(let f=1;f<h.length;f++){const _=h[d],g=h[f];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++d,h[d]=g)}h.length=d+1;for(let f=0,_=h.length;f<_;f++){const g=h[f];i.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var HM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,GM=`#ifdef USE_ALPHAHASH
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
#endif`,VM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,WM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,XM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,YM=`#ifdef USE_AOMAP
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
#endif`,$M=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,KM=`#ifdef USE_BATCHING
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
#endif`,ZM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,JM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,QM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ey=`#ifdef USE_IRIDESCENCE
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
#endif`,ty=`#ifdef USE_BUMPMAP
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
#endif`,ny=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,iy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ry=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,oy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ay=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ly=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,cy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,uy=`#define PI 3.141592653589793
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
} // validated`,fy=`vec3 transformedNormal = objectNormal;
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
#endif`,dy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,py=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,my=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_y="gl_FragColor = linearToOutputTexel( gl_FragColor );",gy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vy=`#ifdef USE_ENVMAP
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
#endif`,xy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Sy=`#ifdef USE_ENVMAP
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
#endif`,My=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yy=`#ifdef USE_ENVMAP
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
#endif`,Ey=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,by=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ty=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ay=`#ifdef USE_GRADIENTMAP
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
}`,Ry=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Py=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ly=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,Dy=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Iy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ny=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Oy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Uy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fy=`PhysicalMaterial material;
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
#endif`,By=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ky=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,zy=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Hy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gy=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,Vy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$y=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ky=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zy=`#if defined( USE_POINTS_UV )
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
#endif`,Jy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,eE=`#if defined( USE_MORPHCOLORS )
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
#endif`,tE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nE=`#ifdef USE_MORPHTARGETS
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
#endif`,iE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,oE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,aE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,cE=`#ifdef USE_NORMALMAP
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
#endif`,uE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_E=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,SE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ME=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,EE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,TE=`float getShadowMask() {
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
}`,wE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,AE=`#ifdef USE_SKINNING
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
#endif`,RE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,CE=`#ifdef USE_SKINNING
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
#endif`,PE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,LE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,DE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,IE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,NE=`#ifdef USE_TRANSMISSION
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
#endif`,OE=`#ifdef USE_TRANSMISSION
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
#endif`,UE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,FE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,BE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const zE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,HE=`uniform sampler2D t2D;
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
}`,GE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,VE=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,WE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,XE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qE=`#include <common>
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
}`,YE=`#if DEPTH_PACKING == 3200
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
}`,$E=`#define DISTANCE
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
}`,KE=`#define DISTANCE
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
}`,ZE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,JE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,QE=`uniform float scale;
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
}`,jE=`uniform vec3 diffuse;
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
}`,eb=`#include <common>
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
}`,tb=`uniform vec3 diffuse;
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
}`,nb=`#define LAMBERT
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
}`,ib=`#define LAMBERT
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
}`,rb=`#define MATCAP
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
}`,sb=`#define MATCAP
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
}`,ob=`#define NORMAL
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
}`,ab=`#define NORMAL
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
}`,lb=`#define PHONG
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
}`,cb=`#define PHONG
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
}`,ub=`#define STANDARD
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
}`,fb=`#define STANDARD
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
}`,db=`#define TOON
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
}`,hb=`#define TOON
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
}`,pb=`uniform float size;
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
}`,mb=`uniform vec3 diffuse;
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
}`,_b=`#include <common>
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
}`,gb=`uniform vec3 color;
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
}`,vb=`uniform float rotation;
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
}`,xb=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:HM,alphahash_pars_fragment:GM,alphamap_fragment:VM,alphamap_pars_fragment:WM,alphatest_fragment:XM,alphatest_pars_fragment:qM,aomap_fragment:YM,aomap_pars_fragment:$M,batching_pars_vertex:KM,batching_vertex:ZM,begin_vertex:JM,beginnormal_vertex:QM,bsdfs:jM,iridescence_fragment:ey,bumpmap_pars_fragment:ty,clipping_planes_fragment:ny,clipping_planes_pars_fragment:iy,clipping_planes_pars_vertex:ry,clipping_planes_vertex:sy,color_fragment:oy,color_pars_fragment:ay,color_pars_vertex:ly,color_vertex:cy,common:uy,defaultnormal_vertex:fy,displacementmap_pars_vertex:dy,displacementmap_vertex:hy,emissivemap_fragment:py,emissivemap_pars_fragment:my,colorspace_fragment:_y,colorspace_pars_fragment:gy,envmap_fragment:vy,envmap_common_pars_fragment:xy,envmap_pars_fragment:Sy,envmap_pars_vertex:My,envmap_physical_pars_fragment:Dy,envmap_vertex:yy,fog_vertex:Ey,fog_pars_vertex:by,fog_fragment:Ty,fog_pars_fragment:wy,gradientmap_pars_fragment:Ay,lightmap_pars_fragment:Ry,lights_lambert_fragment:Cy,lights_lambert_pars_fragment:Py,lights_pars_begin:Ly,lights_toon_fragment:Iy,lights_toon_pars_fragment:Ny,lights_phong_fragment:Oy,lights_phong_pars_fragment:Uy,lights_physical_fragment:Fy,lights_physical_pars_fragment:By,lights_fragment_begin:ky,lights_fragment_maps:zy,lights_fragment_end:Hy,lightprobes_pars_fragment:Gy,logdepthbuf_fragment:Vy,logdepthbuf_pars_fragment:Wy,logdepthbuf_pars_vertex:Xy,logdepthbuf_vertex:qy,map_fragment:Yy,map_pars_fragment:$y,map_particle_fragment:Ky,map_particle_pars_fragment:Zy,metalnessmap_fragment:Jy,metalnessmap_pars_fragment:Qy,morphinstance_vertex:jy,morphcolor_vertex:eE,morphnormal_vertex:tE,morphtarget_pars_vertex:nE,morphtarget_vertex:iE,normal_fragment_begin:rE,normal_fragment_maps:sE,normal_pars_fragment:oE,normal_pars_vertex:aE,normal_vertex:lE,normalmap_pars_fragment:cE,clearcoat_normal_fragment_begin:uE,clearcoat_normal_fragment_maps:fE,clearcoat_pars_fragment:dE,iridescence_pars_fragment:hE,opaque_fragment:pE,packing:mE,premultiplied_alpha_fragment:_E,project_vertex:gE,dithering_fragment:vE,dithering_pars_fragment:xE,roughnessmap_fragment:SE,roughnessmap_pars_fragment:ME,shadowmap_pars_fragment:yE,shadowmap_pars_vertex:EE,shadowmap_vertex:bE,shadowmask_pars_fragment:TE,skinbase_vertex:wE,skinning_pars_vertex:AE,skinning_vertex:RE,skinnormal_vertex:CE,specularmap_fragment:PE,specularmap_pars_fragment:LE,tonemapping_fragment:DE,tonemapping_pars_fragment:IE,transmission_fragment:NE,transmission_pars_fragment:OE,uv_pars_fragment:UE,uv_pars_vertex:FE,uv_vertex:BE,worldpos_vertex:kE,background_vert:zE,background_frag:HE,backgroundCube_vert:GE,backgroundCube_frag:VE,cube_vert:WE,cube_frag:XE,depth_vert:qE,depth_frag:YE,distance_vert:$E,distance_frag:KE,equirect_vert:ZE,equirect_frag:JE,linedashed_vert:QE,linedashed_frag:jE,meshbasic_vert:eb,meshbasic_frag:tb,meshlambert_vert:nb,meshlambert_frag:ib,meshmatcap_vert:rb,meshmatcap_frag:sb,meshnormal_vert:ob,meshnormal_frag:ab,meshphong_vert:lb,meshphong_frag:cb,meshphysical_vert:ub,meshphysical_frag:fb,meshtoon_vert:db,meshtoon_frag:hb,points_vert:pb,points_frag:mb,shadow_vert:_b,shadow_frag:gb,sprite_vert:vb,sprite_frag:xb},we={common:{diffuse:{value:new Mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Mt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},Ni={basic:{uniforms:In([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:In([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Mt(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:In([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Mt(0)},specular:{value:new Mt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:In([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:In([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Mt(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:In([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:In([we.points,we.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:In([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:In([we.common,we.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:In([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:In([we.sprite,we.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:In([we.common,we.displacementmap,{referencePosition:{value:new ee},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:In([we.lights,we.fog,{color:{value:new Mt(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Ni.physical={uniforms:In([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Mt(0)},specularColor:{value:new Mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const sl={r:0,b:0,g:0},Sb=new Xt,k_=new $e;k_.set(-1,0,0,0,1,0,0,0,1);function Mb(i,e,t,n,r,s){const o=new Mt(0);let a=r===!0?0:1,l,c,u=null,h=0,d=null;function f(x){let y=x.isScene===!0?x.background:null;if(y&&y.isTexture){const S=x.backgroundBlurriness>0;y=e.get(y,S)}return y}function _(x){let y=!1;const S=f(x);S===null?m(o,a):S&&S.isColor&&(m(S,1),y=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(x,y){const S=f(y);S&&S.isCubeTexture?(c===void 0&&(c=new Fr(new xa(1,1,1),new Br({name:"BackgroundCubeMaterial",uniforms:uo(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,T,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Sb.makeRotationFromEuler(y.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(k_),c.material.toneMapped=ft.getTransfer(S.colorSpace)!==Et,(u!==S||h!==S.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=S,h=S.version,d=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Fr(new Sa(2,2),new Br({name:"BackgroundMaterial",uniforms:uo(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ft.getTransfer(S.colorSpace)!==Et,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||h!==S.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=S,h=S.version,d=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,y){x.getRGB(sl,O_(i)),t.buffers.color.setClear(sl.r,sl.g,sl.b,y,s)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,y=1){o.set(x),a=y,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,m(o,a)},render:_,addToRenderList:g,dispose:p}}function yb(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null);let s=r,o=!1;function a(I,N,X,L,H){let k=!1;const U=h(I,L,X,N);s!==U&&(s=U,c(s.object)),k=f(I,L,X,H),k&&_(I,L,X,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,S(I,N,X,L),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function u(I){return i.deleteVertexArray(I)}function h(I,N,X,L){const H=L.wireframe===!0;let k=n[N.id];k===void 0&&(k={},n[N.id]=k);const U=I.isInstancedMesh===!0?I.id:0;let ne=k[U];ne===void 0&&(ne={},k[U]=ne);let V=ne[X.id];V===void 0&&(V={},ne[X.id]=V);let C=V[H];return C===void 0&&(C=d(l()),V[H]=C),C}function d(I){const N=[],X=[],L=[];for(let H=0;H<t;H++)N[H]=0,X[H]=0,L[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:X,attributeDivisors:L,object:I,attributes:{},index:null}}function f(I,N,X,L){const H=s.attributes,k=N.attributes;let U=0;const ne=X.getAttributes();for(const V in ne)if(ne[V].location>=0){const J=H[V];let _e=k[V];if(_e===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(_e=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(_e=I.instanceColor)),J===void 0||J.attribute!==_e||_e&&J.data!==_e.data)return!0;U++}return s.attributesNum!==U||s.index!==L}function _(I,N,X,L){const H={},k=N.attributes;let U=0;const ne=X.getAttributes();for(const V in ne)if(ne[V].location>=0){let J=k[V];J===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(J=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(J=I.instanceColor));const _e={};_e.attribute=J,J&&J.data&&(_e.data=J.data),H[V]=_e,U++}s.attributes=H,s.attributesNum=U,s.index=L}function g(){const I=s.newAttributes;for(let N=0,X=I.length;N<X;N++)I[N]=0}function m(I){p(I,0)}function p(I,N){const X=s.newAttributes,L=s.enabledAttributes,H=s.attributeDivisors;X[I]=1,L[I]===0&&(i.enableVertexAttribArray(I),L[I]=1),H[I]!==N&&(i.vertexAttribDivisor(I,N),H[I]=N)}function x(){const I=s.newAttributes,N=s.enabledAttributes;for(let X=0,L=N.length;X<L;X++)N[X]!==I[X]&&(i.disableVertexAttribArray(X),N[X]=0)}function y(I,N,X,L,H,k,U){U===!0?i.vertexAttribIPointer(I,N,X,H,k):i.vertexAttribPointer(I,N,X,L,H,k)}function S(I,N,X,L){g();const H=L.attributes,k=X.getAttributes(),U=N.defaultAttributeValues;for(const ne in k){const V=k[ne];if(V.location>=0){let C=H[ne];if(C===void 0&&(ne==="instanceMatrix"&&I.instanceMatrix&&(C=I.instanceMatrix),ne==="instanceColor"&&I.instanceColor&&(C=I.instanceColor)),C!==void 0){const J=C.normalized,_e=C.itemSize,Ne=e.get(C);if(Ne===void 0)continue;const $=Ne.buffer,pe=Ne.type,ae=Ne.bytesPerElement,Me=pe===i.INT||pe===i.UNSIGNED_INT||C.gpuType===qf;if(C.isInterleavedBufferAttribute){const fe=C.data,Oe=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,it=C.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let Le=0;Le<V.locationSize;Le++)p(V.location+Le,fe.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Le=0;Le<V.locationSize;Le++)m(V.location+Le);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Le=0;Le<V.locationSize;Le++)y(V.location+Le,_e/V.locationSize,pe,J,Oe*ae,(it+_e/V.locationSize*Le)*ae,Me)}else{if(C.isInstancedBufferAttribute){for(let fe=0;fe<V.locationSize;fe++)p(V.location+fe,C.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let fe=0;fe<V.locationSize;fe++)m(V.location+fe);i.bindBuffer(i.ARRAY_BUFFER,$);for(let fe=0;fe<V.locationSize;fe++)y(V.location+fe,_e/V.locationSize,pe,J,_e*ae,_e/V.locationSize*fe*ae,Me)}}else if(U!==void 0){const J=U[ne];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(V.location,J);break;case 3:i.vertexAttrib3fv(V.location,J);break;case 4:i.vertexAttrib4fv(V.location,J);break;default:i.vertexAttrib1fv(V.location,J)}}}}x()}function w(){P();for(const I in n){const N=n[I];for(const X in N){const L=N[X];for(const H in L){const k=L[H];for(const U in k)u(k[U].object),delete k[U];delete L[H]}}delete n[I]}}function T(I){if(n[I.id]===void 0)return;const N=n[I.id];for(const X in N){const L=N[X];for(const H in L){const k=L[H];for(const U in k)u(k[U].object),delete k[U];delete L[H]}}delete n[I.id]}function v(I){for(const N in n){const X=n[N];for(const L in X){const H=X[L];if(H[I.id]===void 0)continue;const k=H[I.id];for(const U in k)u(k[U].object),delete k[U];delete H[I.id]}}}function E(I){for(const N in n){const X=n[N],L=I.isInstancedMesh===!0?I.id:0,H=X[L];if(H!==void 0){for(const k in H){const U=H[k];for(const ne in U)u(U[ne].object),delete U[ne];delete H[k]}delete X[L],Object.keys(X).length===0&&delete n[N]}}}function P(){R(),o=!0,s!==r&&(s=r,c(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:P,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:E,releaseStatesOfProgram:v,initAttributes:g,enableAttribute:m,disableUnusedAttributes:x}}function Eb(i,e,t){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,n,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function bb(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(v){return!(v!==ki&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){const E=v===Wi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==gi&&v!==Bi&&!E&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Ye("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:S,maxSamples:w,samples:T}}function Tb(i){const e=this;let t=null,n=0,r=!1,s=!1;const o=new xr,a=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||r;return r=d,n=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){const _=h.clippingPlanes,g=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!r||_===null||_.length===0||s&&!m)s?u(null):c();else{const x=s?0:n,y=x*4;let S=p.clippingState||null;l.value=S,S=u(_,d,y,f);for(let w=0;w!==y;++w)S[w]=t[w];p.clippingState=S,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,_){const g=h!==null?h.length:0;let m=null;if(g!==0){if(m=l.value,_!==!0||m===null){const p=f+g*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,S=f;y!==g;++y,S+=4)o.copy(h[y]).applyMatrix4(x,a),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}class id extends Hi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new D_(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new xa(5,5,5),s=new Br({name:"CubemapFromEquirect",uniforms:uo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$n,blending:Js});s.uniforms.tEquirect.value=t;const o=new Fr(r,s),a=t.minFilter;return t.minFilter===wr&&(t.minFilter=Gn),new uf(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}}const Hh=256,wb=3,Ab=20,z_=256,H_=16,Rb=3,Cb=new ee,Pb=new Mt;class Kl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new uf(1,10,null),this._boxMesh=new Fr(new xa(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){const{size:o=256,position:a=Cb}=s,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,_=l.autoClearStencil,g=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(e.background=l.getClearColor(Pb));const m=new uf(n,r,u);return m.position.copy(a),m.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=_,e.background=g,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Hh,b_(e))}_fromTexture(e,t){e.mapping===ao||e.mapping===ua?this._setSize(e.image.length===0?Hh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Gh(e,!1,!1),n=Math.log2(e)-wb;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Gh(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ao||e.mapping===ua?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wh()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vh()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Lb(),this._integrationMaterial=Db());const t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/H_);for(let o=0;o<=n;o++){const a=Kl.lodToRoughness(o,n);if(o>n-Rb)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(z_*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ib());const n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(s,0,n)}}function Gh(i,e,t){return new id(i,{minFilter:wr,generateMipmaps:e,type:Wi,colorSpace:Wl,depthBuffer:t})}function Ma(i,e,t){return new Br({name:i,uniforms:e,vertexShader:je.cube_vert,fragmentShader:t,side:$n,blending:Js,depthTest:!1,depthWrite:!1})}function Lb(){return Ma("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${z_}u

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
	`)}function Db(){return Ma("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:H_}},`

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
	`)}function Ib(){return Ma("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ab}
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
	`)}function Vh(){return Ma("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Wh(){return Ma("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Nb(i){let e=new WeakMap,t=new WeakMap,n=null;function r(d,f=!1){return d==null?null:f?o(d):s(d)}function s(d){if(d&&d.isTexture){const f=d.mapping;if(f===wc||f===Ac)if(e.has(d)){const _=e.get(d).texture;return a(_,d.mapping)}else{const _=d.image;if(_&&_.height>0){const g=new id(_.height);return g.fromEquirectangularTexture(i,d),e.set(d,g),d.addEventListener("dispose",c),a(g.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const f=d.mapping,_=f===wc||f===Ac,g=f===ao||f===ua;if(_||g){let m=t.get(d);const p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new Kl(i)),m=_?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{const x=d.image;return _&&x&&x.height>0||g&&x&&l(x)?(n===null&&(n=new Kl(i)),m=_?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function a(d,f){return f===wc?d.mapping=ao:f===Ac&&(d.mapping=ua),d}function l(d){let f=0;const _=6;for(let g=0;g<_;g++)d[g]!==void 0&&f++;return f===_}function c(d){const f=d.target;f.removeEventListener("dispose",c);const _=e.get(f);_!==void 0&&(e.delete(f),_.dispose())}function u(d){const f=d.target;f.removeEventListener("dispose",u);const _=t.get(f);_!==void 0&&(t.delete(f),_.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:h}}function Ob(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&bl("WebGLRenderer: "+n+" extension not supported."),r}}}function Ub(i,e,t,n){const r={},s=new WeakMap,o=new FinalizationRegistry(_=>delete r[_]);function a(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(const m in _.attributes)e.remove(_.attributes[m]);_.removeEventListener("dispose",a),delete r[_.id],o.unregister(_);const g=s.get(_);g&&(e.remove(g),s.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,g){return r[g.id]!==void 0||(g.addEventListener("dispose",a),r[g.id]=new WeakRef(g),o.register(g,g.id,g),t.memory.geometries++),g}function u(_){const g=_.attributes;for(const m in g)e.update(g[m],i.ARRAY_BUFFER)}function h(_){const g=_.index,m=_.attributes.position;let p=0;if(m===void 0)return;const x=g!==null?g.array.length:m.array.length/3-1,y=m.count>=65535?L_:P_,S=new y(Math.ceil(x/3)*6,1),w=S.array;if(g!==null){const v=g.array;p=g.version;for(let E=0,P=0;E<x;E+=3){const R=v[E+0],I=v[E+1],N=v[E+2];w[P++]=R,w[P++]=I,w[P++]=I,w[P++]=N,w[P++]=N,w[P++]=R}}else{p=m.version;for(let v=0,E=0;v<x;v+=3){const P=v+0,R=v+1,I=v+2;w[E++]=P,w[E++]=R,w[E++]=R,w[E++]=I,w[E++]=I,w[E++]=P}}S.version=p;const T=s.get(_);T&&e.remove(T),s.set(_,S)}function d(_){const g=s.get(_);if(g){const m=_.index;m!==null&&g.version<m.version&&h(_)}else h(_);return s.get(_)}function f(){for(const _ in r){const g=r[_].deref();g!==void 0&&l(g)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function Fb(i,e,t){let n;function r(h){n=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,d){i.drawElements(n,d,s,h*o),t.update(d,n,1)}function c(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,s,h*o,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,h,0,f);let g=0;for(let m=0;m<f;m++)g+=d[m];t.update(g,n,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Bb(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:vt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function kb(i,e,t){const n=new WeakMap,r=new Ht;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(a);if(d===void 0||d.count!==h){let R=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",R)};var f=R;d!==void 0&&d.texture.dispose();const _=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let S=0;_===!0&&(S=1),g===!0&&(S=2),m===!0&&(S=3);let w=a.attributes.position.count*S,T=1;w>e.maxTextureSize&&(T=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const v=new Float32Array(w*T*4*h),E=new A_(v,w,T,h);E.type=Bi,E.needsUpdate=!0;const P=S*4;for(let I=0;I<h;I++){const N=p[I],X=x[I],L=y[I],H=w*T*4*I;for(let k=0;k<N.count;k++){const U=k*P;_===!0&&(r.fromBufferAttribute(N,k),v[H+U+0]=r.x,v[H+U+1]=r.y,v[H+U+2]=r.z,v[H+U+3]=0),g===!0&&(r.fromBufferAttribute(X,k),v[H+U+4]=r.x,v[H+U+5]=r.y,v[H+U+6]=r.z,v[H+U+7]=0),m===!0&&(r.fromBufferAttribute(L,k),v[H+U+8]=r.x,v[H+U+9]=r.y,v[H+U+10]=r.z,v[H+U+11]=L.itemSize===4?r.w:1)}}d={count:h,texture:E,size:new ot(w,T)},n.set(a,d),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let _=0;for(let m=0;m<c.length;m++)_+=c[m];const g=a.morphTargetsRelative?1:1-_;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function zb(i,e,t,n,r){let s=new WeakMap;function o(c){const u=r.render.frame,h=c.geometry,d=e.get(c,h);if(s.get(d)!==u&&(e.update(d),s.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return d}function a(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}const Hb={[s_]:"LINEAR_TONE_MAPPING",[o_]:"REINHARD_TONE_MAPPING",[a_]:"CINEON_TONE_MAPPING",[l_]:"ACES_FILMIC_TONE_MAPPING",[u_]:"AGX_TONE_MAPPING",[f_]:"NEUTRAL_TONE_MAPPING",[c_]:"CUSTOM_TONE_MAPPING"};function Gb(i,e,t,n,r,s){const o=new Hi(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const u=new xs;u.setAttribute("position",new ar([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ar([0,2,0,0,2,0],2));const h=new OM({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Fr(u,h),f=new F_(-1,1,1,-1,0,1);let _=null,g=null,m=!1,p,x=null,y=[],S=!1;this.setSize=function(w,T){o.setSize(w,T),a!==null&&a.setSize(w,T),l!==null&&l.setSize(w,T);for(let v=0;v<y.length;v++){const E=y[v];E.setSize&&E.setSize(w,T)}},this.setEffects=function(w){y=w,S=y.length>0&&y[0].isRenderPass===!0;const T=o.width,v=o.height;y.length>0&&a===null&&(a=new Hi(T,v,{type:Wi,depthBuffer:!1,stencilBuffer:!1}),l=new Hi(T,v,{type:Wi,depthBuffer:!1,stencilBuffer:!1}));const E=r===!0&&y.some(P=>P.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&c===null&&(c=new co(T,v),s===!0&&(c.format=Ar,c.type=lo)),o.dispose(),o.depthTexture=E?c:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let P=0;P<y.length;P++){const R=y[P];R.setSize&&R.setSize(T,v),E&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(w,T){if(m||w.toneMapping===sr&&y.length===0)return!1;if(x=T,T!==null){const v=T.width,E=T.height;(o.width!==v||o.height!==E)&&this.setSize(v,E)}return S===!1&&w.setRenderTarget(o),p=w.toneMapping,w.toneMapping=sr,!0},this.hasRenderPass=function(){return S},this.end=function(w,T){w.toneMapping=p,m=!0;let v=o,E=a;for(let P=0;P<y.length;P++){const R=y[P];R.enabled!==!1&&(R.render(w,E,v,T),R.needsSwap!==!1&&(v=E,E=E===a?l:a))}if(_!==w.outputColorSpace||g!==w.toneMapping){_=w.outputColorSpace,g=w.toneMapping,h.defines={},ft.getTransfer(_)===Et&&(h.defines.SRGB_TRANSFER="");const P=Hb[g];P&&(h.defines[P]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=v.texture,w.setRenderTarget(x),w.render(d,f),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}const G_=new Bn,V_=new co(1,1),W_=new I_(1),X_=new A_,q_=new fM,Y_=new D_,Xh=[],qh=[],Yh=new Float32Array(16),$h=new Float32Array(9),Kh=new Float32Array(4);function _o(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=Xh[r];if(s===void 0&&(s=new Float32Array(r),Xh[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function sn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function on(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function oc(i,e){let t=qh[e];t===void 0&&(t=new Int32Array(e),qh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Vb(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Wb(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2fv(this.addr,e),on(t,e)}}function Xb(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;i.uniform3fv(this.addr,e),on(t,e)}}function qb(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4fv(this.addr,e),on(t,e)}}function Yb(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(sn(t,n))return;Kh.set(n),i.uniformMatrix2fv(this.addr,!1,Kh),on(t,n)}}function $b(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(sn(t,n))return;$h.set(n),i.uniformMatrix3fv(this.addr,!1,$h),on(t,n)}}function Kb(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(sn(t,n))return;Yh.set(n),i.uniformMatrix4fv(this.addr,!1,Yh),on(t,n)}}function Zb(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Jb(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2iv(this.addr,e),on(t,e)}}function Qb(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;i.uniform3iv(this.addr,e),on(t,e)}}function jb(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4iv(this.addr,e),on(t,e)}}function eT(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function tT(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2uiv(this.addr,e),on(t,e)}}function nT(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;i.uniform3uiv(this.addr,e),on(t,e)}}function iT(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4uiv(this.addr,e),on(t,e)}}function ac(i){return i.version===0&&(i.compareFunction=y_,i.needsUpdate=!0),i}function rT(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=ac(V_):s=G_,t.setTexture2D(e||s,r)}function sT(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||q_,r)}function oT(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=ac(W_):s=Y_,t.setTextureCube(e||s,r)}function aT(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||X_,r)}function lT(i){switch(i){case 5126:return Vb;case 35664:return Wb;case 35665:return Xb;case 35666:return qb;case 35674:return Yb;case 35675:return $b;case 35676:return Kb;case 5124:case 35670:return Zb;case 35667:case 35671:return Jb;case 35668:case 35672:return Qb;case 35669:case 35673:return jb;case 5125:return eT;case 36294:return tT;case 36295:return nT;case 36296:return iT;case 35678:case 36198:case 36298:case 36306:case 35682:return rT;case 35679:case 36299:case 36307:return sT;case 35680:case 36300:case 36308:case 36293:return oT;case 36289:case 36303:case 36311:case 36292:return aT}}function cT(i,e){i.uniform1fv(this.addr,e)}function uT(i,e){const t=_o(e,this.size,2);i.uniform2fv(this.addr,t)}function fT(i,e){const t=_o(e,this.size,3);i.uniform3fv(this.addr,t)}function dT(i,e){const t=_o(e,this.size,4);i.uniform4fv(this.addr,t)}function hT(i,e){const t=_o(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function pT(i,e){const t=_o(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function mT(i,e){const t=_o(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function _T(i,e){i.uniform1iv(this.addr,e)}function gT(i,e){i.uniform2iv(this.addr,e)}function vT(i,e){i.uniform3iv(this.addr,e)}function xT(i,e){i.uniform4iv(this.addr,e)}function ST(i,e){i.uniform1uiv(this.addr,e)}function MT(i,e){i.uniform2uiv(this.addr,e)}function yT(i,e){i.uniform3uiv(this.addr,e)}function ET(i,e){i.uniform4uiv(this.addr,e)}function bT(i,e,t){const n=this.cache,r=e.length,s=oc(t,r);sn(n,s)||(i.uniform1iv(this.addr,s),on(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=ac(V_):o=G_;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function TT(i,e,t){const n=this.cache,r=e.length,s=oc(t,r);sn(n,s)||(i.uniform1iv(this.addr,s),on(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||q_,s[o])}function wT(i,e,t){const n=this.cache,r=e.length,s=oc(t,r);sn(n,s)||(i.uniform1iv(this.addr,s),on(n,s));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=ac(W_):o=Y_;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function AT(i,e,t){const n=this.cache,r=e.length,s=oc(t,r);sn(n,s)||(i.uniform1iv(this.addr,s),on(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||X_,s[o])}function RT(i){switch(i){case 5126:return cT;case 35664:return uT;case 35665:return fT;case 35666:return dT;case 35674:return hT;case 35675:return pT;case 35676:return mT;case 5124:case 35670:return _T;case 35667:case 35671:return gT;case 35668:case 35672:return vT;case 35669:case 35673:return xT;case 5125:return ST;case 36294:return MT;case 36295:return yT;case 36296:return ET;case 35678:case 36198:case 36298:case 36306:case 35682:return bT;case 35679:case 36299:case 36307:return TT;case 35680:case 36300:case 36308:case 36293:return wT;case 36289:case 36303:case 36311:case 36292:return AT}}class CT{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=lT(t.type)}}class PT{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=RT(t.type)}}class LT{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],n)}}}const Zc=/(\w+)(\])?(\[|\.)?/g;function Zh(i,e){i.seq.push(e),i.map[e.id]=e}function DT(i,e,t){const n=i.name,r=n.length;for(Zc.lastIndex=0;;){const s=Zc.exec(n),o=Zc.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Zh(t,c===void 0?new CT(a,i,e):new PT(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new LT(a),Zh(t,h)),t=h}}}class Tl{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);DT(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&n.push(o)}return n}}function Jh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const IT=37297;let NT=0;function OT(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Qh=new $e;function UT(i){ft._getMatrix(Qh,ft.workingColorSpace,i);const e=`mat3( ${Qh.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(i)){case Xl:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function jh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+OT(i.getShaderSource(e),a)}else return s}function FT(i,e){const t=UT(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const BT={[s_]:"Linear",[o_]:"Reinhard",[a_]:"Cineon",[l_]:"ACESFilmic",[u_]:"AgX",[f_]:"Neutral",[c_]:"Custom"};function kT(i,e){const t=BT[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ol=new ee;function zT(){ft.getLuminanceCoefficients(ol);const i=ol.x.toFixed(4),e=ol.y.toFixed(4),t=ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function HT(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Uo).join(`
`)}function GT(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function VT(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Uo(i){return i!==""}function ep(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function tp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const WT=/^[ \t]*#include +<([\w\d./]+)>/gm;function ff(i){return i.replace(WT,XT)}function XT(i,e){const t=je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ff(t)}const qT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function np(i){return i.replace(qT,YT)}function YT(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function ip(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const $T={[xl]:"SHADOWMAP_TYPE_PCF",[Oo]:"SHADOWMAP_TYPE_VSM"};function KT(i){return $T[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const ZT={[ua]:"ENVMAP_MODE_REFRACTION"};function JT(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ZT[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const QT={[r_]:"ENVMAP_BLENDING_MULTIPLY",[CS]:"ENVMAP_BLENDING_MIX",[PS]:"ENVMAP_BLENDING_ADD"};function jT(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":QT[i.combine]||"ENVMAP_BLENDING_NONE"}function ew(i,e,t,n){const r=i.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=KT(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=JT(t),h=jT(t),d=HT(t),f=GT(s),_=r.createProgram();let g,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Uo).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Uo).join(`
`),m.length>0&&(m+=`
`)):(g=[ip(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Uo).join(`
`),m=[ip(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==sr?"#define TONE_MAPPING":"",t.toneMapping!==sr?je.tonemapping_pars_fragment:"",t.toneMapping!==sr?kT("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,FT("linearToOutputTexel",t.outputColorSpace),zT(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Uo).join(`
`)),o=ff(o),o=ep(o,t),o=tp(o,t),a=ff(a),a=ep(a,t),a=tp(a,t),o=np(o),a=np(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===vh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=p+g+o,y=p+m+a,S=Jh(r,r.VERTEX_SHADER,x),w=Jh(r,r.FRAGMENT_SHADER,y);r.attachShader(_,S),r.attachShader(_,w),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function T(R){if(i.debug.checkShaderErrors){const I=r.getProgramInfoLog(_)||"",N=r.getShaderInfoLog(S)||"",X=r.getShaderInfoLog(w)||"",L=I.trim(),H=N.trim(),k=X.trim();let U=!0,ne=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,S,w);else{const V=jh(r,S,"vertex"),C=jh(r,w,"fragment");vt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+V+`
`+C)}else L!==""?Ye("WebGLProgram: Program Info Log:",L):(H===""||k==="")&&(ne=!1);ne&&(R.diagnostics={runnable:U,programLog:L,vertexShader:{log:H,prefix:g},fragmentShader:{log:k,prefix:m}})}r.deleteShader(S),r.deleteShader(w),v=new Tl(r,_),E=VT(r,_)}let v;this.getUniforms=function(){return v===void 0&&T(this),v};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(_,IT)),P},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=NT++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=w,this}let tw=0;class nw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new iw(e),t.set(e,n)),n}}class iw{constructor(e){this.id=tw++,this.code=e,this.usedTimes=0}}function rw(i){return i===ms||i===Gl||i===Vl}function sw(i,e,t,n,r,s){const o=new R_,a=new nw,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function _(v,E,P,R,I,N){const X=R.fog,L=I.geometry,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,k=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,U=e.get(v.envMap||H,k),ne=d[v.type];let V=n.precision;v.precision!==null&&(V=n.getMaxPrecision(v.precision),V!==v.precision&&Ye("WebGLProgram.getParameters:",v.precision,"not supported, using",V,"instead."));const C=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,J=C!==void 0?C.length:0;let _e=0;L.morphAttributes.position!==void 0&&(_e=1),L.morphAttributes.normal!==void 0&&(_e=2),L.morphAttributes.color!==void 0&&(_e=3);let Ne,$,pe,ae;if(ne){const se=Ni[ne];Ne=se.vertexShader,$=se.fragmentShader}else{Ne=v.vertexShader,$=v.fragmentShader;const se=a.getVertexShaderStage(v),Ce=a.getFragmentShaderStage(v);a.update(v,se,Ce),pe=se.id,ae=Ce.id}const Me=i.getRenderTarget(),fe=i.state.buffers.depth.getReversed(),Oe=I.isInstancedMesh===!0,it=I.isBatchedMesh===!0,Le=!!v.map,Ve=!!v.matcap,Ue=!!U,Re=Ue&&U.isPMREMTexture===!0,qe=!!v.aoMap,Te=!!v.lightMap,q=!!v.bumpMap&&v.wireframe===!1,Xe=!!v.normalMap,pt=!!v.displacementMap,ht=!!v.emissiveMap,Qe=!!v.metalnessMap,_t=!!v.roughnessMap,Ct=v.anisotropy>0,F=v.clearcoat>0,rt=v.diffuseRoughness>0,at=v.dispersion>0,Se=v.retroreflectivity>0,oe=v.iridescence>0,We=v.sheen>0,De=v.transmission>0,He=Ct&&!!v.anisotropyMap,A=F&&!!v.clearcoatMap,M=F&&!!v.clearcoatNormalMap,z=F&&!!v.clearcoatRoughnessMap,le=rt&&!!v.diffuseRoughnessMap,Q=oe&&!!v.iridescenceMap,de=oe&&!!v.iridescenceThicknessMap,ge=We&&!!v.sheenColorMap,W=We&&!!v.sheenRoughnessMap,j=!!v.specularMap,he=!!v.specularColorMap,D=!!v.specularIntensityMap,te=De&&!!v.transmissionMap,Z=De&&!!v.thicknessMap,ve=!!v.gradientMap,ue=!!v.alphaMap,xe=v.alphaTest>0,ce=!!v.alphaHash,me=!!v.extensions;let ie=sr;v.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(ie=i.toneMapping);const re=Re?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,ye={shaderID:ne,shaderType:v.type,shaderName:v.name,vertexShader:Ne,fragmentShader:$,defines:v.defines,customVertexShaderID:pe,customFragmentShaderID:ae,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:V,batching:it,batchingColor:it&&I._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&I.instanceColor!==null,instancingMorph:Oe&&I.morphTexture!==null,outputColorSpace:Me===null?i.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Le,matcap:Ve,envMap:Ue,envMapMode:Ue&&U.mapping,envMapPMREM:Re,envMapMaxLod:Re?re.length-1:null,envMapSize:Re?re[0].width:null,aoMap:qe,lightMap:Te,bumpMap:q,normalMap:Xe,displacementMap:pt,emissiveMap:ht,normalMapObjectSpace:Xe&&v.normalMapType===IS,normalMapTangentSpace:Xe&&v.normalMapType===gh,packedNormalMap:Xe&&v.normalMapType===gh&&rw(v.normalMap.format),metalnessMap:Qe,roughnessMap:_t,anisotropy:Ct,anisotropyMap:He,clearcoat:F,clearcoatMap:A,clearcoatNormalMap:M,clearcoatRoughnessMap:z,diffuseRoughness:rt,diffuseRoughnessMap:le,dispersion:at,retroreflection:Se,iridescence:oe,iridescenceMap:Q,iridescenceThicknessMap:de,sheen:We,sheenColorMap:ge,sheenRoughnessMap:W,specularMap:j,specularColorMap:he,specularIntensityMap:D,transmission:De,transmissionMap:te,thicknessMap:Z,gradientMap:ve,opaque:v.transparent===!1&&v.blending===$o&&v.alphaToCoverage===!1,alphaMap:ue,alphaTest:xe,alphaHash:ce,combine:v.combine,mapUv:Le&&f(v.map.channel),aoMapUv:qe&&f(v.aoMap.channel),lightMapUv:Te&&f(v.lightMap.channel),bumpMapUv:q&&f(v.bumpMap.channel),normalMapUv:Xe&&f(v.normalMap.channel),displacementMapUv:pt&&f(v.displacementMap.channel),emissiveMapUv:ht&&f(v.emissiveMap.channel),metalnessMapUv:Qe&&f(v.metalnessMap.channel),roughnessMapUv:_t&&f(v.roughnessMap.channel),anisotropyMapUv:He&&f(v.anisotropyMap.channel),clearcoatMapUv:A&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:de&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:W&&f(v.sheenRoughnessMap.channel),specularMapUv:j&&f(v.specularMap.channel),specularColorMapUv:he&&f(v.specularColorMap.channel),specularIntensityMapUv:D&&f(v.specularIntensityMap.channel),transmissionMapUv:te&&f(v.transmissionMap.channel),thicknessMapUv:Z&&f(v.thicknessMap.channel),alphaMapUv:ue&&f(v.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Xe||Ct),vertexNormals:!!L.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!L.attributes.uv&&(Le||ue),fog:!!X,useFog:v.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||L.attributes.normal===void 0&&Xe===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:fe,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:_e,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:N.filter(se=>se.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ie,decodeVideoTexture:Le&&v.map.isVideoTexture===!0&&ft.getTransfer(v.map.colorSpace)===Et,decodeVideoTextureEmissive:ht&&v.emissiveMap.isVideoTexture===!0&&ft.getTransfer(v.emissiveMap.colorSpace)===Et,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===tr,flipSided:v.side===$n,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:me&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(me&&v.extensions.multiDraw===!0||it)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ye.vertexUv1s=l.has(1),ye.vertexUv2s=l.has(2),ye.vertexUv3s=l.has(3),l.clear(),ye}function g(v){const E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(const P in v.defines)E.push(P),E.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(m(E,v),p(E,v),E.push(i.outputColorSpace)),E.push(v.customProgramCacheKey),E.join()}function m(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapPMREM),v.push(E.envMapMaxLod),v.push(E.envMapSize),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.diffuseRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.numSunLights),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numSunLightShadows),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbes),v.push(E.numLightProbeGrids),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function p(v,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function x(v){const E=d[v.type];let P;if(E){const R=Ni[E];P=DM.clone(R.uniforms)}else P=v.uniforms;return P}function y(v,E){let P=u.get(E);return P!==void 0?++P.usedTimes:(P=new ew(i,E,v,r),c.push(P),u.set(E,P)),P}function S(v){if(--v.usedTimes===0){const E=c.indexOf(v);c[E]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function w(v){a.remove(v)}function T(){a.dispose()}return{getParameters:_,getProgramCacheKey:g,getUniforms:x,acquireProgram:y,releaseProgram:S,releaseShaderCache:w,programs:c,dispose:T}}function ow(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function aw(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function rp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function sp(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,_,g,m,p){let x=i[e];return x===void 0?(x={id:d.id,object:d,geometry:f,material:_,materialVariant:o(d),groupOrder:g,renderOrder:d.renderOrder,z:m,group:p},i[e]=x):(x.id=d.id,x.object=d,x.geometry=f,x.material=_,x.materialVariant=o(d),x.groupOrder=g,x.renderOrder=d.renderOrder,x.z=m,x.group=p),e++,x}function l(d,f,_,g,m,p,x){x.reversedDepth===!0&&(m=-m);const y=a(d,f,_,g,m,p);_.transmission>0?n.push(y):_.transparent===!0?r.push(y):t.push(y)}function c(d,f,_,g,m,p){const x=a(d,f,_,g,m,p);_.transmission>0?n.unshift(x):_.transparent===!0?r.unshift(x):t.unshift(x)}function u(d,f){t.length>1&&t.sort(d||aw),n.length>1&&n.sort(f||rp),r.length>1&&r.sort(f||rp)}function h(){for(let d=e,f=i.length;d<f;d++){const _=i[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:h,sort:u}}function lw(){let i=new WeakMap;function e(n,r){const s=i.get(n);let o;return s===void 0?(o=new sp,i.set(n,[o])):r>=s.length?(o=new sp,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function cw(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new ee,color:new Mt};break;case"SpotLight":t={position:new ee,direction:new ee,color:new Mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ee,color:new Mt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ee,skyColor:new Mt,groundColor:new Mt};break;case"RectAreaLight":t={color:new Mt,position:new ee,halfWidth:new ee,halfHeight:new ee};break}return i[e.id]=t,t}}}function uw(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let fw=0;function dw(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function hw(i){const e=new cw,t=uw(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new ee);const r=new ee,s=new Xt,o=new Xt;function a(c){let u=0,h=0,d=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let f=0,_=0,g=0,m=0,p=0,x=0,y=0,S=0,w=0,T=0,v=0,E=0,P=0,R=0;c.sort(dw);for(let N=0,X=c.length;N<X;N++){const L=c[N],H=L.color,k=L.intensity,U=L.distance;let ne=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===ms?ne=L.shadow.map.texture:ne=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=H.r*k,h+=H.g*k,d+=H.b*k;else if(L.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(L.sh.coefficients[V],k);R++}else if(L.isSunLight){const V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const C=L.shadow,J=t.get(L);J.shadowIntensity=C.intensity,J.shadowBias=C.bias,J.shadowNormalBias=C.normalBias,J.shadowRadius=C.radius,J.shadowMapSize.copy(C.mapSize).multiply(C.getFrameExtents()),n.sunShadow[_]=J,n.sunShadowMap[_]=ne;const _e=C.getViewportCount();for(let Ne=0;Ne<_e;Ne++)n.sunShadowMatrix[g+Ne]=C.getMatrix(Ne),n.sunShadowCascade[g+Ne]=C._cascadeData[Ne];g+=_e,_++}n.sun[f]=V,f++}else if(L.isDirectionalLight){const V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const C=L.shadow,J=t.get(L);J.shadowIntensity=C.intensity,J.shadowBias=C.bias,J.shadowNormalBias=C.normalBias,J.shadowRadius=C.radius,J.shadowMapSize=C.mapSize,n.directionalShadow[m]=J,n.directionalShadowMap[m]=ne,n.directionalShadowMatrix[m]=L.shadow.matrix,w++}n.directional[m]=V,m++}else if(L.isSpotLight){const V=e.get(L);V.position.setFromMatrixPosition(L.matrixWorld),V.color.copy(H).multiplyScalar(k),V.distance=U,V.coneCos=Math.cos(L.angle),V.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),V.decay=L.decay,n.spot[x]=V;const C=L.shadow;if(L.map&&(n.spotLightMap[E]=L.map,E++,C.updateMatrices(L),L.castShadow&&P++),n.spotLightMatrix[x]=C.matrix,L.castShadow){const J=t.get(L);J.shadowIntensity=C.intensity,J.shadowBias=C.bias,J.shadowNormalBias=C.normalBias,J.shadowRadius=C.radius,J.shadowMapSize=C.mapSize,n.spotShadow[x]=J,n.spotShadowMap[x]=ne,v++}x++}else if(L.isRectAreaLight){const V=e.get(L);V.color.copy(H).multiplyScalar(k),V.halfWidth.set(L.width*.5,0,0),V.halfHeight.set(0,L.height*.5,0),n.rectArea[y]=V,y++}else if(L.isPointLight){const V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),V.distance=L.distance,V.decay=L.decay,L.castShadow){const C=L.shadow,J=t.get(L);J.shadowIntensity=C.intensity,J.shadowBias=C.bias,J.shadowNormalBias=C.normalBias,J.shadowRadius=C.radius,J.shadowMapSize=C.mapSize,J.shadowCameraNear=C.camera.near,J.shadowCameraFar=C.camera.far,n.pointShadow[p]=J,n.pointShadowMap[p]=ne,n.pointShadowMatrix[p]=L.shadow.matrix,T++}n.point[p]=V,p++}else if(L.isHemisphereLight){const V=e.get(L);V.skyColor.copy(L.color).multiplyScalar(k),V.groundColor.copy(L.groundColor).multiplyScalar(k),n.hemi[S]=V,S++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const I=n.hash;(I.sunLength!==f||I.directionalLength!==m||I.pointLength!==p||I.spotLength!==x||I.rectAreaLength!==y||I.hemiLength!==S||I.numSunShadows!==_||I.numDirectionalShadows!==w||I.numPointShadows!==T||I.numSpotShadows!==v||I.numSpotMaps!==E||I.numLightProbes!==R)&&(n.sun.length=f,n.directional.length=m,n.spot.length=x,n.rectArea.length=y,n.point.length=p,n.hemi.length=S,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+E-P,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=R,I.sunLength=f,I.directionalLength=m,I.pointLength=p,I.spotLength=x,I.rectAreaLength=y,I.hemiLength=S,I.numSunShadows=_,I.numDirectionalShadows=w,I.numPointShadows=T,I.numSpotShadows=v,I.numSpotMaps=E,I.numLightProbes=R,n.version=fw++)}function l(c,u){let h=0,d=0,f=0,_=0,g=0,m=0;const p=u.matrixWorldInverse;for(let x=0,y=c.length;x<y;x++){const S=c[x];if(S.isSunLight){const w=n.sun[h];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(p),h++}else if(S.isDirectionalLight){const w=n.directional[d];w.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(p),d++}else if(S.isSpotLight){const w=n.spot[_];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(p),_++}else if(S.isRectAreaLight){const w=n.rectArea[g];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(p),o.identity(),s.copy(S.matrixWorld),s.premultiply(p),o.extractRotation(s),w.halfWidth.set(S.width*.5,0,0),w.halfHeight.set(0,S.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){const w=n.point[f];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(p),f++}else if(S.isHemisphereLight){const w=n.hemi[m];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(p),m++}}}return{setup:a,setupView:l,state:n}}function op(i){const e=new hw(i),t=[],n=[],r=[];function s(h){u.camera=h,t.length=0,n.length=0,r.length=0}function o(h){h.isLightProbeGrid?r.push(h):t.push(h)}function a(h){n.push(h)}function l(){e.setup(t),r.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}const u={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function pw(i){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new op(i),e.set(r,[a])):s>=o.length?(a=new op(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const mw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_w=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,gw=[new ee(1,0,0),new ee(-1,0,0),new ee(0,1,0),new ee(0,-1,0),new ee(0,0,1),new ee(0,0,-1)],vw=[new ee(0,-1,0),new ee(0,-1,0),new ee(0,0,1),new ee(0,0,-1),new ee(0,-1,0),new ee(0,-1,0)],ap=new Xt,Ao=new ee,Jc=new ee;function xw(i,e,t){let n=new $l;const r=new ot,s=new ot,o=new Ht,a=new UM,l=new FM,c={},u=t.maxTextureSize,h={[ps]:$n,[$n]:ps,[tr]:tr},d=new Br({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:mw,fragmentShader:_w}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const _=new xs;_.setAttribute("position",new ls(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Fr(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xl;let p=this.type;this.render=function(T,v,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===uS&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xl);const P=i.getRenderTarget(),R=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Js),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const X=p!==this.type;X&&v.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(H=>H.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,H=T.length;L<H;L++){const k=T[L],U=k.shadow;if(U===void 0){Ye("WebGLShadowMap:",k,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);const ne=U.getFrameExtents();r.multiply(ne),s.copy(U.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ne.x),r.x=s.x*ne.x,U.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ne.y),r.y=s.y*ne.y,U.mapSize.y=s.y));const V=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=V,U.map===null||X===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Oo){if(k.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Hi(r.x,r.y,{format:ms,type:Wi,minFilter:Gn,magFilter:Gn,generateMipmaps:!1}),U.map.texture.name=k.name+".shadowMap",U.map.depthTexture=new co(r.x,r.y,Bi),U.map.depthTexture.name=k.name+".shadowMapDepth",U.map.depthTexture.format=Ur,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=_n,U.map.depthTexture.magFilter=_n}else k.isPointLight?(U.map=new id(r.x),U.map.depthTexture=new I_(r.x,Vi)):(U.map=new Hi(r.x,r.y),U.map.depthTexture=new co(r.x,r.y,Vi)),U.map.depthTexture.name=k.name+".shadowMap",U.map.depthTexture.format=Ur,this.type===xl?(U.map.depthTexture.compareFunction=V?M_:S_,U.map.depthTexture.minFilter=Gn,U.map.depthTexture.magFilter=Gn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=_n,U.map.depthTexture.magFilter=_n);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==r.x||U.map.height!==r.y)&&U.map.setSize(r.x,r.y);const C=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();k.isPointLight!==!0&&U.updateMatrices(k,E);const J=U.camera.layers.mask&4294967294?U.camera.layers:E.layers;for(let _e=0;_e<C;_e++){const Ne=U.getCamera(_e);if(k.isPointLight){const $=U.camera,pe=U.matrix,ae=k.distance||$.far;ae!==$.far&&($.far=ae,$.updateProjectionMatrix()),Ao.setFromMatrixPosition(k.matrixWorld),$.position.copy(Ao),Jc.copy($.position),Jc.add(gw[_e]),$.up.copy(vw[_e]),$.lookAt(Jc),$.updateMatrixWorld(),pe.makeTranslation(-Ao.x,-Ao.y,-Ao.z),ap.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),U._frustum.setFromProjectionMatrix(ap,$.coordinateSystem,$.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,_e),i.clear();else{_e===0&&(i.setRenderTarget(U.map),i.clear());const $=U.getViewport(_e);o.set(s.x*$.x,s.y*$.y,s.x*$.z,s.y*$.w),N.viewport(o)}n=U.getFrustum(_e),S(v,E,Ne,k,J,this.type)}U.isPointLightShadow!==!0&&this.type===Oo&&x(U,E),U.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(P,R,I)};function x(T,v){const E=e.update(g);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new Hi(r.x,r.y,{format:ms,type:Wi}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(v,null,E,d,g,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(v,null,E,f,g,null)}function y(T,v,E,P){let R=null;const I=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)R=I;else if(R=E.isPointLight===!0?l:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const N=R.uuid,X=v.uuid;let L=c[N];L===void 0&&(L={},c[N]=L);let H=L[X];H===void 0&&(H=R.clone(),L[X]=H,v.addEventListener("dispose",w)),R=H}if(R.visible=v.visible,R.wireframe=v.wireframe,P===Oo?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:h[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,E.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const N=i.properties.get(R);N.light=E}return R}function S(T,v,E,P,R,I){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&I===Oo)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);const L=e.update(T),H=T.material;if(Array.isArray(H)){const k=L.groups;for(let U=0,ne=k.length;U<ne;U++){const V=k[U],C=H[V.materialIndex];if(C&&C.visible){const J=y(T,C,P,I);T.onBeforeShadow(i,T,v,E,L,J,V),i.renderBufferDirect(E,null,L,J,T,V),T.onAfterShadow(i,T,v,E,L,J,V)}}}else if(H.visible){const k=y(T,H,P,I);T.onBeforeShadow(i,T,v,E,L,k,null),i.renderBufferDirect(E,null,L,k,T,null),T.onAfterShadow(i,T,v,E,L,k,null)}}const X=T.children;for(let L=0,H=X.length;L<H;L++)S(X[L],v,E,P,R,I)}function w(T){T.target.removeEventListener("dispose",w);for(const E in c){const P=c[E],R=T.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function Sw(i,e){function t(){let D=!1;const te=new Ht;let Z=null;const ve=new Ht(0,0,0,0);return{setMask:function(ue){Z!==ue&&!D&&(i.colorMask(ue,ue,ue,ue),Z=ue)},setLocked:function(ue){D=ue},setClear:function(ue,xe,ce,me,ie){ie===!0&&(ue*=me,xe*=me,ce*=me),te.set(ue,xe,ce,me),ve.equals(te)===!1&&(i.clearColor(ue,xe,ce,me),ve.copy(te))},reset:function(){D=!1,Z=null,ve.set(-1,0,0,0)}}}function n(){let D=!1,te=!1,Z=null,ve=null,ue=null;return{setReversed:function(xe){if(te!==xe){const ce=e.get("EXT_clip_control");xe?ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.ZERO_TO_ONE_EXT):ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.NEGATIVE_ONE_TO_ONE_EXT),te=xe;const me=ue;ue=null,this.setClear(me)}},getReversed:function(){return te},setTest:function(xe){xe?fe(i.DEPTH_TEST):Oe(i.DEPTH_TEST)},setMask:function(xe){Z!==xe&&!D&&(i.depthMask(xe),Z=xe)},setFunc:function(xe){if(te&&(xe=WS[xe]),ve!==xe){switch(xe){case bu:i.depthFunc(i.NEVER);break;case Tu:i.depthFunc(i.ALWAYS);break;case wu:i.depthFunc(i.LESS);break;case ca:i.depthFunc(i.LEQUAL);break;case Au:i.depthFunc(i.EQUAL);break;case Ru:i.depthFunc(i.GEQUAL);break;case Cu:i.depthFunc(i.GREATER);break;case Pu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ve=xe}},setLocked:function(xe){D=xe},setClear:function(xe){ue!==xe&&(ue=xe,te&&(xe=1-xe),i.clearDepth(xe))},reset:function(){D=!1,Z=null,ve=null,ue=null,te=!1}}}function r(){let D=!1,te=null,Z=null,ve=null,ue=null,xe=null,ce=null,me=null,ie=null;return{setTest:function(re){D||(re?fe(i.STENCIL_TEST):Oe(i.STENCIL_TEST))},setMask:function(re){te!==re&&!D&&(i.stencilMask(re),te=re)},setFunc:function(re,ye,se){(Z!==re||ve!==ye||ue!==se)&&(i.stencilFunc(re,ye,se),Z=re,ve=ye,ue=se)},setOp:function(re,ye,se){(xe!==re||ce!==ye||me!==se)&&(i.stencilOp(re,ye,se),xe=re,ce=ye,me=se)},setLocked:function(re){D=re},setClear:function(re){ie!==re&&(i.clearStencil(re),ie=re)},reset:function(){D=!1,te=null,Z=null,ve=null,ue=null,xe=null,ce=null,me=null,ie=null}}}const s=new t,o=new n,a=new r;let l={};const c=new WeakMap;let u={},h={},d={},f=new WeakMap,_=[],g=null,m=!1,p=null,x=null,y=null,S=null,w=null,T=null,v=null,E=new Mt(0,0,0),P=0,R=!1,I=null,N=null,X=null,L=null,H=null;const k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,ne=0;const V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(V)[1]),U=ne>=1):V.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),U=ne>=2);let C=null,J={};const _e=i.getParameter(i.SCISSOR_BOX),Ne=i.getParameter(i.VIEWPORT),$=new Ht().fromArray(_e),pe=new Ht().fromArray(Ne);function ae(D,te,Z,ve){const ue=new Uint8Array(4),xe=i.createTexture();i.bindTexture(D,xe),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ce=0;ce<Z;ce++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,ve,0,i.RGBA,i.UNSIGNED_BYTE,ue):i.texImage2D(te+ce,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ue);return xe}const Me={};Me[i.TEXTURE_2D]=ae(i.TEXTURE_2D,i.TEXTURE_2D,1),Me[i.TEXTURE_CUBE_MAP]=ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[i.TEXTURE_2D_ARRAY]=ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Me[i.TEXTURE_3D]=ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),fe(i.DEPTH_TEST),o.setFunc(ca),q(!1),Xe(hh),fe(i.CULL_FACE),qe(Js);function fe(D){u[D]!==!0&&(i.enable(D),u[D]=!0)}function Oe(D){u[D]!==!1&&(i.disable(D),u[D]=!1)}function it(D,te){return d[D]!==te?(i.bindFramebuffer(D,te),d[D]=te,D===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=te),D===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=te),!0):!1}function Le(D,te){let Z=_,ve=!1;if(D){Z=f.get(te),Z===void 0&&(Z=[],f.set(te,Z));const ue=D.textures;if(Z.length!==ue.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let xe=0,ce=ue.length;xe<ce;xe++)Z[xe]=i.COLOR_ATTACHMENT0+xe;Z.length=ue.length,ve=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,ve=!0);ve&&i.drawBuffers(Z)}function Ve(D){return g!==D?(i.useProgram(D),g=D,!0):!1}const Ue={[zs]:i.FUNC_ADD,[dS]:i.FUNC_SUBTRACT,[hS]:i.FUNC_REVERSE_SUBTRACT};Ue[pS]=i.MIN,Ue[mS]=i.MAX;const Re={[_S]:i.ZERO,[gS]:i.ONE,[vS]:i.SRC_COLOR,[n_]:i.SRC_ALPHA,[bS]:i.SRC_ALPHA_SATURATE,[yS]:i.DST_COLOR,[SS]:i.DST_ALPHA,[xS]:i.ONE_MINUS_SRC_COLOR,[i_]:i.ONE_MINUS_SRC_ALPHA,[ES]:i.ONE_MINUS_DST_COLOR,[MS]:i.ONE_MINUS_DST_ALPHA,[TS]:i.CONSTANT_COLOR,[wS]:i.ONE_MINUS_CONSTANT_COLOR,[AS]:i.CONSTANT_ALPHA,[RS]:i.ONE_MINUS_CONSTANT_ALPHA};function qe(D,te,Z,ve,ue,xe,ce,me,ie,re){if(D===Js){m===!0&&(Oe(i.BLEND),m=!1);return}if(m===!1&&(fe(i.BLEND),m=!0),D!==fS){if(D!==p||re!==R){if((x!==zs||w!==zs)&&(i.blendEquation(i.FUNC_ADD),x=zs,w=zs),re)switch(D){case $o:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ph:i.blendFunc(i.ONE,i.ONE);break;case mh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case _h:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:vt("WebGLState: Invalid blending: ",D);break}else switch(D){case $o:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ph:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case mh:vt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _h:vt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:vt("WebGLState: Invalid blending: ",D);break}y=null,S=null,T=null,v=null,E.set(0,0,0),P=0,p=D,R=re}return}ue=ue||te,xe=xe||Z,ce=ce||ve,(te!==x||ue!==w)&&(i.blendEquationSeparate(Ue[te],Ue[ue]),x=te,w=ue),(Z!==y||ve!==S||xe!==T||ce!==v)&&(i.blendFuncSeparate(Re[Z],Re[ve],Re[xe],Re[ce]),y=Z,S=ve,T=xe,v=ce),(me.equals(E)===!1||ie!==P)&&(i.blendColor(me.r,me.g,me.b,ie),E.copy(me),P=ie),p=D,R=!1}function Te(D,te){D.side===tr?Oe(i.CULL_FACE):fe(i.CULL_FACE);let Z=D.side===$n;te&&(Z=!Z),q(Z),D.blending===$o&&D.transparent===!1?qe(Js):qe(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),s.setMask(D.colorWrite);const ve=D.stencilWrite;a.setTest(ve),ve&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ht(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?fe(i.SAMPLE_ALPHA_TO_COVERAGE):Oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function q(D){I!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),I=D)}function Xe(D){D!==lS?(fe(i.CULL_FACE),D!==N&&(D===hh?i.cullFace(i.BACK):D===cS?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Oe(i.CULL_FACE),N=D}function pt(D){D!==X&&(U&&i.lineWidth(D),X=D)}function ht(D,te,Z){D?(fe(i.POLYGON_OFFSET_FILL),(L!==te||H!==Z)&&(L=te,H=Z,o.getReversed()&&(te=-te,Z=-Z),i.polygonOffset(te,Z))):Oe(i.POLYGON_OFFSET_FILL)}function Qe(D){D?fe(i.SCISSOR_TEST):Oe(i.SCISSOR_TEST)}function _t(D){D===void 0&&(D=i.TEXTURE0+k-1),C!==D&&(i.activeTexture(D),C=D)}function Ct(D,te,Z){Z===void 0&&(C===null?Z=i.TEXTURE0+k-1:Z=C);let ve=J[Z];ve===void 0&&(ve={type:void 0,texture:void 0},J[Z]=ve),(ve.type!==D||ve.texture!==te)&&(C!==Z&&(i.activeTexture(Z),C=Z),i.bindTexture(D,te||Me[D]),ve.type=D,ve.texture=te)}function F(){const D=J[C];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function rt(){try{i.compressedTexImage2D(...arguments)}catch(D){vt("WebGLState:",D)}}function at(){try{i.compressedTexImage3D(...arguments)}catch(D){vt("WebGLState:",D)}}function Se(){try{i.texSubImage2D(...arguments)}catch(D){vt("WebGLState:",D)}}function oe(){try{i.texSubImage3D(...arguments)}catch(D){vt("WebGLState:",D)}}function We(){try{i.compressedTexSubImage2D(...arguments)}catch(D){vt("WebGLState:",D)}}function De(){try{i.compressedTexSubImage3D(...arguments)}catch(D){vt("WebGLState:",D)}}function He(){try{i.texStorage2D(...arguments)}catch(D){vt("WebGLState:",D)}}function A(){try{i.texStorage3D(...arguments)}catch(D){vt("WebGLState:",D)}}function M(){try{i.texImage2D(...arguments)}catch(D){vt("WebGLState:",D)}}function z(){try{i.texImage3D(...arguments)}catch(D){vt("WebGLState:",D)}}function le(D){return h[D]!==void 0?h[D]:i.getParameter(D)}function Q(D,te){h[D]!==te&&(i.pixelStorei(D,te),h[D]=te)}function de(D){$.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),$.copy(D))}function ge(D){pe.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),pe.copy(D))}function W(D,te){let Z=c.get(te);Z===void 0&&(Z=new WeakMap,c.set(te,Z));let ve=Z.get(D);ve===void 0&&(ve=i.getUniformBlockIndex(te,D.name),i.uniformBlockBinding(te,ve,ve),Z.set(D,ve))}function j(D,te,Z){const ue=c.get(te).get(D);l[ue]!==Z&&(i.bindBufferBase(i.UNIFORM_BUFFER,ue,Z),l[ue]=Z)}function he(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},C=null,J={},d={},l={},f=new WeakMap,_=[],g=null,m=!1,p=null,x=null,y=null,S=null,w=null,T=null,v=null,E=new Mt(0,0,0),P=0,R=!1,I=null,N=null,X=null,L=null,H=null,$.set(0,0,i.canvas.width,i.canvas.height),pe.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:fe,disable:Oe,bindFramebuffer:it,drawBuffers:Le,useProgram:Ve,setBlending:qe,setMaterial:Te,setFlipSided:q,setCullFace:Xe,setLineWidth:pt,setPolygonOffset:ht,setScissorTest:Qe,activeTexture:_t,bindTexture:Ct,unbindTexture:F,compressedTexImage2D:rt,compressedTexImage3D:at,texImage2D:M,texImage3D:z,pixelStorei:Q,getParameter:le,updateUBOMapping:W,uniformBlockBinding:j,texStorage2D:He,texStorage3D:A,texSubImage2D:Se,texSubImage3D:oe,compressedTexSubImage2D:We,compressedTexSubImage3D:De,scissor:de,viewport:ge,reset:he}}function Mw(i,e,t,n,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,u=new WeakMap,h=new Set;let d;const f=new WeakMap,_=new Set,g=new FinalizationRegistry(A=>_.delete(A));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,M){return m?new OffscreenCanvas(A,M):Yl("canvas")}function x(A,M,z){let le=1;const Q=He(A);if((Q.width>z||Q.height>z)&&(le=z/Math.max(Q.width,Q.height)),le<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const de=Math.floor(le*Q.width),ge=Math.floor(le*Q.height);d===void 0&&(d=p(de,ge));const W=M?p(de,ge):d;return W.width=de,W.height=ge,W.getContext("2d").drawImage(A,0,0,de,ge),Ye("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+de+"x"+ge+")."),W}else return"data"in A&&Ye("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),A;return A}function y(A){return A.generateMipmaps}function S(A){i.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(A,M,z,le,Q,de=!1){if(A!==null){if(i[A]!==void 0)return i[A];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ge;le&&(ge=e.get("EXT_texture_norm16"),ge||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let W=M;if(M===i.RED&&(z===i.FLOAT&&(W=i.R32F),z===i.HALF_FLOAT&&(W=i.R16F),z===i.UNSIGNED_BYTE&&(W=i.R8),z===i.UNSIGNED_SHORT&&ge&&(W=ge.R16_EXT),z===i.SHORT&&ge&&(W=ge.R16_SNORM_EXT)),M===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(W=i.R8UI),z===i.UNSIGNED_SHORT&&(W=i.R16UI),z===i.UNSIGNED_INT&&(W=i.R32UI),z===i.BYTE&&(W=i.R8I),z===i.SHORT&&(W=i.R16I),z===i.INT&&(W=i.R32I)),M===i.RG&&(z===i.FLOAT&&(W=i.RG32F),z===i.HALF_FLOAT&&(W=i.RG16F),z===i.UNSIGNED_BYTE&&(W=i.RG8),z===i.UNSIGNED_SHORT&&ge&&(W=ge.RG16_EXT),z===i.SHORT&&ge&&(W=ge.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(W=i.RG8UI),z===i.UNSIGNED_SHORT&&(W=i.RG16UI),z===i.UNSIGNED_INT&&(W=i.RG32UI),z===i.BYTE&&(W=i.RG8I),z===i.SHORT&&(W=i.RG16I),z===i.INT&&(W=i.RG32I)),M===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(W=i.RGB8UI),z===i.UNSIGNED_SHORT&&(W=i.RGB16UI),z===i.UNSIGNED_INT&&(W=i.RGB32UI),z===i.BYTE&&(W=i.RGB8I),z===i.SHORT&&(W=i.RGB16I),z===i.INT&&(W=i.RGB32I)),M===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),z===i.UNSIGNED_INT&&(W=i.RGBA32UI),z===i.BYTE&&(W=i.RGBA8I),z===i.SHORT&&(W=i.RGBA16I),z===i.INT&&(W=i.RGBA32I)),M===i.RGB&&(z===i.UNSIGNED_SHORT&&ge&&(W=ge.RGB16_EXT),z===i.SHORT&&ge&&(W=ge.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(W=i.R11F_G11F_B10F)),M===i.RGBA){const j=de?Xl:ft.getTransfer(Q);z===i.FLOAT&&(W=i.RGBA32F),z===i.HALF_FLOAT&&(W=i.RGBA16F),z===i.UNSIGNED_BYTE&&(W=j===Et?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&ge&&(W=ge.RGBA16_EXT),z===i.SHORT&&ge&&(W=ge.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&e.get("EXT_color_buffer_float"),W}function v(A,M){let z;return A?M===null||M===Vi||M===lo?z=i.DEPTH24_STENCIL8:M===Bi?z=i.DEPTH32F_STENCIL8:M===fa&&(z=i.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Vi||M===lo?z=i.DEPTH_COMPONENT24:M===Bi?z=i.DEPTH_COMPONENT32F:M===fa&&(z=i.DEPTH_COMPONENT16),z}function E(A,M){return y(A)===!0||A.isFramebufferTexture&&A.minFilter!==_n&&A.minFilter!==Gn?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function P(A){const M=new WeakRef(A);n.get(A).__ref=M,_.add(M),g.register(A,M,M)}function R(A){const M=n.get(A).__ref;M!==void 0&&(_.delete(M),g.unregister(M))}function I(A){X(A.target)}function N(A){L(A.target)}function X(A){A.removeEventListener("dispose",I),R(A),k(A),A.isVideoTexture&&u.delete(A),A.isHTMLTexture&&h.delete(A)}function L(A){A.removeEventListener("dispose",N),R(A),ne(A)}function H(){for(const A of _){const M=A.deref();M!==void 0&&(M.isRenderTarget===!0?L(M):X(M))}_.clear(),h.clear()}function k(A){const M=n.get(A);if(M.__webglInit===void 0)return;const z=A.source,le=f.get(z);if(le){const Q=le[M.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&U(A),Object.keys(le).length===0&&f.delete(z)}n.remove(A)}function U(A){const M=n.get(A);i.deleteTexture(M.__webglTexture);const z=A.source,le=f.get(z);delete le[M.__cacheKey],o.memory.textures--}function ne(A){const M=n.get(A);M.__depthDisposeCallback&&M.__depthDisposeCallback();const z=A.depthTexture;if(z&&z.renderTarget===A&&X(z),A.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(M.__webglFramebuffer[Q]))for(let de=0;de<M.__webglFramebuffer[Q].length;de++)i.deleteFramebuffer(M.__webglFramebuffer[Q][de]);else i.deleteFramebuffer(M.__webglFramebuffer[Q]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[Q])}else{if(Array.isArray(M.__webglFramebuffer))for(let Q=0;Q<M.__webglFramebuffer.length;Q++)i.deleteFramebuffer(M.__webglFramebuffer[Q]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Q=0;Q<M.__webglColorRenderbuffer.length;Q++)M.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[Q]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const le=A.textures;for(let Q=0,de=le.length;Q<de;Q++){const ge=n.get(le[Q]);ge.__webglTexture&&(i.deleteTexture(ge.__webglTexture),o.memory.textures--),n.remove(le[Q])}n.remove(A)}let V=0;function C(){V=0}function J(){return V}function _e(A){V=A}function Ne(){const A=V;return A>=r.maxTextures&&Ye("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+r.maxTextures),V+=1,A}function $(A){const M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.mipmapsAutoUpdate),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function pe(A,M){const z=n.get(A);if(A.isVideoTexture&&We(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&z.__version!==A.version){const le=A.image;if(le===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{Te(z,A,M);return}}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+M)}function ae(A,M){const z=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){Te(z,A,M);return}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+M)}function Me(A,M){const z=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){Te(z,A,M);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+M)}function fe(A,M){const z=n.get(A);if(A.version>0&&z.__version!==A.version){q(z,A,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+M)}const Oe={[Lu]:i.REPEAT,[ir]:i.CLAMP_TO_EDGE,[Du]:i.MIRRORED_REPEAT},it={[_n]:i.NEAREST,[LS]:i.NEAREST_MIPMAP_NEAREST,[Ba]:i.NEAREST_MIPMAP_LINEAR,[Gn]:i.LINEAR,[Rc]:i.LINEAR_MIPMAP_NEAREST,[wr]:i.LINEAR_MIPMAP_LINEAR},Le={[OS]:i.NEVER,[y_]:i.ALWAYS,[US]:i.LESS,[S_]:i.LEQUAL,[FS]:i.EQUAL,[M_]:i.GEQUAL,[BS]:i.GREATER,[kS]:i.NOTEQUAL};function Ve(A,M){if(M.type===Bi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Gn||M.magFilter===Rc||M.magFilter===Ba||M.magFilter===wr||M.minFilter===Gn||M.minFilter===Rc||M.minFilter===Ba||M.minFilter===wr)&&Ye("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,Oe[M.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Oe[M.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Oe[M.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,it[M.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,it[M.minFilter]),M.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Le[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===_n||M.minFilter!==Ba&&M.minFilter!==wr||M.type===Bi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Ue(A,M){let z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",I),P(M));const le=M.source;let Q=f.get(le);Q===void 0&&(Q={},f.set(le,Q));const de=$(M);if(de!==A.__cacheKey){Q[de]===void 0&&(Q[de]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),Q[de].usedTimes++;const ge=Q[A.__cacheKey];ge!==void 0&&(Q[A.__cacheKey].usedTimes--,ge.usedTimes===0&&U(M)),A.__cacheKey=de,A.__webglTexture=Q[de].texture}return z}function Re(A,M,z){return Math.floor(Math.floor(A/z)/M)}function qe(A,M,z,le){const de=A.updateRanges;if(de.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,z,le,M.data);else{de.sort((D,te)=>D.start-te.start);let ge=0;for(let D=1;D<de.length;D++){const te=de[ge],Z=de[D],ve=te.start+te.count,ue=Re(Z.start,M.width,4),xe=Re(te.start,M.width,4);Z.start<=ve+1&&ue===xe&&Re(Z.start+Z.count-1,M.width,4)===ue?te.count=Math.max(te.count,Z.start+Z.count-te.start):(++ge,de[ge]=Z)}de.length=ge+1;const W=t.getParameter(i.UNPACK_ROW_LENGTH),j=t.getParameter(i.UNPACK_SKIP_PIXELS),he=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let D=0,te=de.length;D<te;D++){const Z=de[D],ve=Math.floor(Z.start/4),ue=Math.ceil(Z.count/4),xe=ve%M.width,ce=Math.floor(ve/M.width),me=ue,ie=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(i.UNPACK_SKIP_ROWS,ce),t.texSubImage2D(i.TEXTURE_2D,0,xe,ce,me,ie,z,le,M.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,W),t.pixelStorei(i.UNPACK_SKIP_PIXELS,j),t.pixelStorei(i.UNPACK_SKIP_ROWS,he)}}function Te(A,M,z){let le=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(le=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(le=i.TEXTURE_3D);const Q=Ue(A,M),de=M.source;t.bindTexture(le,A.__webglTexture,i.TEXTURE0+z);const ge=n.get(de);if(de.version!==ge.__version||Q===!0){if(t.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){const ie=ft.getPrimaries(ft.workingColorSpace),re=M.colorSpace===Sr?null:ft.getPrimaries(M.colorSpace),ye=M.colorSpace===Sr||ie===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let j=x(M.image,!1,r.maxTextureSize);j=De(M,j);const he=s.convert(M.format,M.colorSpace),D=s.convert(M.type);let te=T(M.internalFormat,he,D,M.normalized,M.colorSpace,M.isVideoTexture);Ve(le,M);let Z;const ve=M.mipmaps,ue=M.isVideoTexture!==!0,xe=ge.__version===void 0||Q===!0,ce=de.dataReady,me=E(M,j);if(M.isDepthTexture)te=v(M.format===Ar,M.type),xe&&(ue?t.texStorage2D(i.TEXTURE_2D,1,te,j.width,j.height):t.texImage2D(i.TEXTURE_2D,0,te,j.width,j.height,0,he,D,null));else if(M.isDataTexture)if(ve.length>0){ue&&xe&&t.texStorage2D(i.TEXTURE_2D,me,te,ve[0].width,ve[0].height);for(let ie=0,re=ve.length;ie<re;ie++)Z=ve[ie],ue?ce&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,Z.width,Z.height,he,D,Z.data):t.texImage2D(i.TEXTURE_2D,ie,te,Z.width,Z.height,0,he,D,Z.data);M.generateMipmaps=!1}else ue?(xe&&t.texStorage2D(i.TEXTURE_2D,me,te,j.width,j.height),ce&&qe(M,j,he,D)):t.texImage2D(i.TEXTURE_2D,0,te,j.width,j.height,0,he,D,j.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ue&&xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,te,ve[0].width,ve[0].height,j.depth);for(let ie=0,re=ve.length;ie<re;ie++)if(Z=ve[ie],M.format!==ki)if(he!==null)if(ue){if(ce)if(M.layerUpdates.size>0){const ye=zh(Z.width,Z.height,M.format,M.type);for(const se of M.layerUpdates){const Ce=Z.data.subarray(se*ye/Z.data.BYTES_PER_ELEMENT,(se+1)*ye/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,se,Z.width,Z.height,1,he,Ce)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,Z.width,Z.height,j.depth,he,Z.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,te,Z.width,Z.height,j.depth,0,Z.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,Z.width,Z.height,j.depth,he,D,Z.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,te,Z.width,Z.height,j.depth,0,he,D,Z.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ue&&xe&&t.texStorage2D(i.TEXTURE_2D,me,te,ve[0].width,ve[0].height);for(let ie=0,re=ve.length;ie<re;ie++)Z=ve[ie],M.format!==ki?he!==null?ue?ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,Z.width,Z.height,he,Z.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,te,Z.width,Z.height,0,Z.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?ce&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,Z.width,Z.height,he,D,Z.data):t.texImage2D(i.TEXTURE_2D,ie,te,Z.width,Z.height,0,he,D,Z.data)}else if(M.isDataArrayTexture)if(ue){if(xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,te,j.width,j.height,j.depth),ce)if(M.layerUpdates.size>0){const ie=zh(j.width,j.height,M.format,M.type);for(const re of M.layerUpdates){const ye=j.data.subarray(re*ie/j.data.BYTES_PER_ELEMENT,(re+1)*ie/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,re,j.width,j.height,1,he,D,ye)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,he,D,j.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,te,j.width,j.height,j.depth,0,he,D,j.data);else if(M.isData3DTexture)ue?(xe&&t.texStorage3D(i.TEXTURE_3D,me,te,j.width,j.height,j.depth),ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,he,D,j.data)):t.texImage3D(i.TEXTURE_3D,0,te,j.width,j.height,j.depth,0,he,D,j.data);else if(M.isFramebufferTexture){if(xe)if(ue)t.texStorage2D(i.TEXTURE_2D,me,te,j.width,j.height);else{let ie=j.width,re=j.height;for(let ye=0;ye<me;ye++)t.texImage2D(i.TEXTURE_2D,ye,te,ie,re,0,he,D,null),ie>>=1,re>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){const ie=i.canvas;if(ie.hasAttribute("layoutsubtree")||ie.setAttribute("layoutsubtree","true"),j.parentNode!==ie){ie.appendChild(j),h.add(M),ie.onpaint=re=>{const ye=re.changedElements;for(const se of h)ye.includes(se.image)&&(se.needsUpdate=!0)},ie.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,j);else{const ye=i.RGBA,se=i.RGBA,Ce=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ye,se,Ce,j)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ve.length>0){if(ue&&xe){const ie=He(ve[0]);t.texStorage2D(i.TEXTURE_2D,me,te,ie.width,ie.height)}for(let ie=0,re=ve.length;ie<re;ie++)Z=ve[ie],ue?ce&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,he,D,Z):t.texImage2D(i.TEXTURE_2D,ie,te,he,D,Z);M.generateMipmaps=!1}else if(ue){if(xe){const ie=He(j);t.texStorage2D(i.TEXTURE_2D,me,te,ie.width,ie.height)}ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he,D,j)}else t.texImage2D(i.TEXTURE_2D,0,te,he,D,j);y(M)&&M.mipmapsAutoUpdate===!0&&S(le),ge.__version=de.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function q(A,M,z){if(M.image.length!==6)return;const le=Ue(A,M),Q=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+z);const de=n.get(Q);if(Q.version!==de.__version||le===!0){t.activeTexture(i.TEXTURE0+z);const ge=ft.getPrimaries(ft.workingColorSpace),W=M.colorSpace===Sr?null:ft.getPrimaries(M.colorSpace),j=M.colorSpace===Sr||ge===W?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);const he=M.isCompressedTexture||M.image[0].isCompressedTexture,D=M.image[0]&&M.image[0].isDataTexture,te=[];for(let se=0;se<6;se++)!he&&!D?te[se]=x(M.image[se],!0,r.maxCubemapSize):te[se]=D?M.image[se].image:M.image[se],te[se]=De(M,te[se]);const Z=te[0],ve=s.convert(M.format,M.colorSpace),ue=s.convert(M.type);let xe=T(M.internalFormat,ve,ue,M.normalized,M.colorSpace);const ce=M.isVideoTexture!==!0,me=de.__version===void 0||le===!0,ie=Q.dataReady;let re=E(M,Z);Ve(i.TEXTURE_CUBE_MAP,M);let ye;if(M.isDepthTexture){if(xe=v(M.format===Ar,M.type),me)if(ce)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,xe,Z.width,Z.height);else for(let se=0;se<6;se++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,xe,Z.width,Z.height,0,ve,ue,null)}else if(he){ce&&me&&t.texStorage2D(i.TEXTURE_CUBE_MAP,re,xe,Z.width,Z.height);for(let se=0;se<6;se++){ye=te[se].mipmaps;for(let Ce=0;Ce<ye.length;Ce++){const st=ye[Ce];M.format!==ki?ve!==null?ce?ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ce,0,0,st.width,st.height,ve,st.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ce,xe,st.width,st.height,0,st.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ce?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ce,0,0,st.width,st.height,ve,ue,st.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ce,xe,st.width,st.height,0,ve,ue,st.data)}}}else{if(ye=M.mipmaps,ce&&me){ye.length>0&&re++;const se=He(te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,re,xe,se.width,se.height)}for(let se=0;se<6;se++)if(D){ce?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,te[se].width,te[se].height,ve,ue,te[se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,xe,te[se].width,te[se].height,0,ve,ue,te[se].data);for(let Ce=0;Ce<ye.length;Ce++){const Ze=ye[Ce].image[se].image;ce?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ce+1,0,0,Ze.width,Ze.height,ve,ue,Ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ce+1,xe,Ze.width,Ze.height,0,ve,ue,Ze.data)}}else{ce?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,ve,ue,te[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,xe,ve,ue,te[se]);for(let Ce=0;Ce<ye.length;Ce++){const st=ye[Ce];ce?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ce+1,0,0,ve,ue,st.image[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ce+1,xe,ve,ue,st.image[se])}}}y(M)&&M.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),de.__version=Q.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Xe(A,M,z,le,Q,de){const ge=s.convert(z.format,z.colorSpace),W=s.convert(z.type),j=T(z.internalFormat,ge,W,z.normalized,z.colorSpace),he=n.get(M),D=n.get(z);if(D.__renderTarget=M,!he.__hasExternalTextures){const te=Math.max(1,M.width>>de),Z=Math.max(1,M.height>>de);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,de,j,te,Z,M.depth,0,ge,W,null):t.texImage2D(Q,de,j,te,Z,0,ge,W,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),oe(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,Q,D.__webglTexture,0,Se(M)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,le,Q,D.__webglTexture,de),t.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(A,M,z){if(i.bindRenderbuffer(i.RENDERBUFFER,A),M.depthBuffer){const le=M.depthTexture,Q=le&&le.isDepthTexture?le.type:null,de=v(M.stencilBuffer,Q),ge=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;oe(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se(M),de,M.width,M.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se(M),de,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,de,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,A)}else{const le=M.textures;for(let Q=0;Q<le.length;Q++){const de=le[Q],ge=s.convert(de.format,de.colorSpace),W=s.convert(de.type),j=T(de.internalFormat,ge,W,de.normalized,de.colorSpace);oe(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se(M),j,M.width,M.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se(M),j,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,j,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ht(A,M,z){const le=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Q=n.get(M.depthTexture);Q.__renderTarget=M;const de=le?M.depthTexture.image[0]:M.depthTexture.image;(!Q.__webglTexture||de.width!==M.width||de.height!==M.height)&&(de.width=M.width,de.height=M.height,M.depthTexture.needsUpdate=!0),le?fe(M.depthTexture,0):pe(M.depthTexture,0);const ge=Q.__webglTexture,W=Se(M),j=le?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,he=M.depthTexture.format===Ar?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===Ur)oe(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,j,ge,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,he,j,ge,0);else if(M.depthTexture.format===Ar)oe(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,j,ge,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,he,j,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qe(A){const M=n.get(A),z=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){const le=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),le){const Q=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,le.removeEventListener("dispose",Q)};le.addEventListener("dispose",Q),M.__depthDisposeCallback=Q}M.__boundDepthTexture=le}if(A.depthTexture&&!M.__autoAllocateDepthBuffer)if(z)for(let le=0;le<6;le++)ht(M.__webglFramebuffer[le],A,le);else A.texture.mipmaps.length>0?ht(M.__webglFramebuffer[0],A,0):ht(M.__webglFramebuffer,A,0);else if(z){M.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[le]),M.__webglDepthbuffer[le]===void 0)M.__webglDepthbuffer[le]=i.createRenderbuffer(),pt(M.__webglDepthbuffer[le],A,!1);else{const Q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=M.__webglDepthbuffer[le];i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,de)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),pt(M.__webglDepthbuffer,A,!1);else{const Q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,de)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function _t(A,M,z){const le=n.get(A);M!==void 0&&Xe(le.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Qe(A)}function Ct(A){const M=A.texture,z=n.get(A),le=n.get(M);A.addEventListener("dispose",N),P(A);const Q=A.textures,de=A.isWebGLCubeRenderTarget===!0,ge=Q.length>1;if(ge||(le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture()),le.__version=M.version,o.memory.textures++),de){z.__webglFramebuffer=[];for(let W=0;W<6;W++)if(M.mipmaps.length>0){z.__webglFramebuffer[W]=[];for(let j=0;j<M.mipmaps.length;j++)z.__webglFramebuffer[W][j]=i.createFramebuffer()}else z.__webglFramebuffer[W]=i.createFramebuffer()}else{if(M.mipmaps.length>0){z.__webglFramebuffer=[];for(let W=0;W<M.mipmaps.length;W++)z.__webglFramebuffer[W]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(ge)for(let W=0,j=Q.length;W<j;W++){const he=n.get(Q[W]);he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&oe(A)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let W=0;W<Q.length;W++){const j=Q[W];z.__webglColorRenderbuffer[W]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[W]);const he=s.convert(j.format,j.colorSpace),D=s.convert(j.type),te=T(j.internalFormat,he,D,j.normalized,j.colorSpace,A.isXRRenderTarget===!0),Z=Se(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,te,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.RENDERBUFFER,z.__webglColorRenderbuffer[W])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),pt(z.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(de){t.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture),Ve(i.TEXTURE_CUBE_MAP,M);for(let W=0;W<6;W++)if(M.mipmaps.length>0)for(let j=0;j<M.mipmaps.length;j++)Xe(z.__webglFramebuffer[W][j],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,j);else Xe(z.__webglFramebuffer[W],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);y(M)?S(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let W=0,j=Q.length;W<j;W++){const he=Q[W],D=n.get(he);let te=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(te=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,D.__webglTexture),Ve(te,he),Xe(z.__webglFramebuffer,A,he,i.COLOR_ATTACHMENT0+W,te,0),y(he)&&S(te)}t.unbindTexture()}else{let W=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(W=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(W,le.__webglTexture),Ve(W,M),M.mipmaps.length>0)for(let j=0;j<M.mipmaps.length;j++)Xe(z.__webglFramebuffer[j],A,M,i.COLOR_ATTACHMENT0,W,j);else Xe(z.__webglFramebuffer,A,M,i.COLOR_ATTACHMENT0,W,0);y(M)?S(W):M.mipmaps.length>0&&i.texParameteri(W,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&Qe(A)}function F(A){const M=A.textures;for(let z=0,le=M.length;z<le;z++){const Q=M[z];if(y(Q)&&Q.mipmapsAutoUpdate===!0){const de=w(A),ge=n.get(Q).__webglTexture;t.bindTexture(de,ge),S(de),t.unbindTexture()}}}const rt=[];function at(A){if(A.samples>0){if(oe(A)===!1){const M=A.textures,z=A.width,le=A.height;let Q=i.COLOR_BUFFER_BIT;const de=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=n.get(A),W=M.length>1;if(W)for(let he=0;he<M.length;he++)t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let he=0;he<M.length;he++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),W){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ge.__webglColorRenderbuffer[he]);const D=n.get(M[he]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,D,0)}i.blitFramebuffer(0,0,z,le,0,0,z,le,Q,i.NEAREST),l===!0&&(rt.length=0,rt.push(i.COLOR_ATTACHMENT0+he),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&rt.push(de),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),W)for(let he=0;he<M.length;he++){t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,ge.__webglColorRenderbuffer[he]);const D=n.get(M[he]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,D,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){const M=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Se(A){return Math.min(r.maxSamples,A.samples)}function oe(A){const M=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function We(A){const M=o.render.frame;u.get(A)!==M&&(u.set(A,M),A.update())}function De(A,M){const z=A.colorSpace,le=A.format,Q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||z!==Wl&&z!==Sr&&(ft.getTransfer(z)===Et?(le!==ki||Q!==gi)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):vt("WebGLTextures: Unsupported texture color space:",z)),M}function He(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Ne,this.resetTextureUnits=C,this.getTextureUnits=J,this.setTextureUnits=_e,this.setTexture2D=pe,this.setTexture2DArray=ae,this.setTexture3D=Me,this.setTextureCube=fe,this.rebindTextures=_t,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=Xe,this.useMultisampledRTT=oe,this.dispose=H}function yw(i,e){function t(n,r=Sr){let s;const o=ft.getTransfer(r);if(n===gi)return i.UNSIGNED_BYTE;if(n===Yf)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$f)return i.UNSIGNED_SHORT_5_5_5_1;if(n===m_)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===__)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===h_)return i.BYTE;if(n===p_)return i.SHORT;if(n===fa)return i.UNSIGNED_SHORT;if(n===qf)return i.INT;if(n===Vi)return i.UNSIGNED_INT;if(n===Bi)return i.FLOAT;if(n===Wi)return i.HALF_FLOAT;if(n===g_)return i.ALPHA;if(n===v_)return i.RGB;if(n===ki)return i.RGBA;if(n===Ur)return i.DEPTH_COMPONENT;if(n===Ar)return i.DEPTH_STENCIL;if(n===x_)return i.RED;if(n===Kf)return i.RED_INTEGER;if(n===ms)return i.RG;if(n===Zf)return i.RG_INTEGER;if(n===Jf)return i.RGBA_INTEGER;if(n===Sl||n===Ml||n===yl||n===El)if(o===Et)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Sl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ml)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===yl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===El)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Sl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ml)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===yl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===El)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Iu||n===Nu||n===Ou||n===Uu)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Iu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Nu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ou)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Uu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fu||n===Bu||n===ku||n===zu||n===Hu||n===Gl||n===Gu)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Fu||n===Bu)return o===Et?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ku)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===zu)return s.COMPRESSED_R11_EAC;if(n===Hu)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Gl)return s.COMPRESSED_RG11_EAC;if(n===Gu)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Vu||n===Wu||n===Xu||n===qu||n===Yu||n===$u||n===Ku||n===Zu||n===Ju||n===Qu||n===ju||n===ef||n===tf||n===nf)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Vu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Wu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===qu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Yu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$u)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ku)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Zu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ju)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Qu)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ju)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ef)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===tf)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===nf)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rf||n===sf||n===of)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===rf)return o===Et?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===sf)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===of)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===af||n===lf||n===Vl||n===cf)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===af)return s.COMPRESSED_RED_RGTC1_EXT;if(n===lf)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Vl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===cf)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===lo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Ew=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bw=`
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

}`;class Tw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new N_(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Br({vertexShader:Ew,fragmentShader:bw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Fr(new Sa(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ww extends vs{constructor(e,t){super();const n=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,_=null;const g=typeof XRWebGLBinding<"u",m=new Tw,p={},x=t.getContextAttributes();let y=null,S=null;const w=[],T=[],v=new ot;let E=null,P=null;const R=new Ii;R.viewport=new Ht;const I=new Ii;I.viewport=new Ht;const N=[R,I],X=new BM;let L=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let pe=w[$];return pe===void 0&&(pe=new Oc,w[$]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function($){let pe=w[$];return pe===void 0&&(pe=new Oc,w[$]=pe),pe.getGripSpace()},this.getHand=function($){let pe=w[$];return pe===void 0&&(pe=new Oc,w[$]=pe),pe.getHandSpace()};function k($){const pe=T.indexOf($.inputSource);if(pe===-1)return;const ae=w[pe];ae!==void 0&&(ae.update($.inputSource,$.frame,c||o),ae.dispatchEvent({type:$.type,data:$.inputSource}))}function U(){r.removeEventListener("select",k),r.removeEventListener("selectstart",k),r.removeEventListener("selectend",k),r.removeEventListener("squeeze",k),r.removeEventListener("squeezestart",k),r.removeEventListener("squeezeend",k),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",ne);for(let $=0;$<w.length;$++){const pe=T[$];pe!==null&&(T[$]=null,w[$].disconnect(pe))}L=null,H=null,m.reset();for(const $ in p)delete p[$];if(e.setRenderTarget(y),f=null,d=null,h=null,r=null,S=null,Ne.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(v.width,v.height,!1),P!==null){const $=P.camera;$.fov=P.fov,$.zoom=P.zoom,$.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,n.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",k),r.addEventListener("selectstart",k),r.addEventListener("selectend",k),r.addEventListener("squeeze",k),r.addEventListener("squeezestart",k),r.addEventListener("squeezeend",k),r.addEventListener("end",U),r.addEventListener("inputsourceschange",ne),x.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(v),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,Me=null,fe=null;x.depth&&(fe=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=x.stencil?Ar:Ur,Me=x.stencil?lo:Vi);const Oe={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(Oe),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new Hi(d.textureWidth,d.textureHeight,{format:ki,type:gi,depthTexture:new co(d.textureWidth,d.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const ae={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,ae),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Hi(f.framebufferWidth,f.framebufferHeight,{format:ki,type:gi,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Ne.setContext(r),Ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ne($){for(let pe=0;pe<$.removed.length;pe++){const ae=$.removed[pe],Me=T.indexOf(ae);Me>=0&&(T[Me]=null,w[Me].disconnect(ae))}for(let pe=0;pe<$.added.length;pe++){const ae=$.added[pe];let Me=T.indexOf(ae);if(Me===-1){for(let Oe=0;Oe<w.length;Oe++)if(Oe>=T.length){T.push(ae),Me=Oe;break}else if(T[Oe]===null){T[Oe]=ae,Me=Oe;break}if(Me===-1)break}const fe=w[Me];fe&&fe.connect(ae)}}function V($,pe){pe===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(pe.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;let pe=$.near,ae=$.far;m.texture!==null&&(m.depthNear>0&&(pe=m.depthNear),m.depthFar>0&&(ae=m.depthFar)),X.near=I.near=R.near=pe,X.far=I.far=R.far=ae,(L!==X.near||H!==X.far)&&(r.updateRenderState({depthNear:X.near,depthFar:X.far}),L=X.near,H=X.far),X.layers.mask=$.layers.mask|6,R.layers.mask=X.layers.mask&-5,I.layers.mask=X.layers.mask&-3;const Me=$.parent,fe=X.cameras;V(X,Me);for(let Oe=0;Oe<fe.length;Oe++)V(fe[Oe],Me);X.projectionMatrix.copy(R.projectionMatrix),X.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&$.isPerspectiveCamera&&(P={camera:$,fov:$.fov,zoom:$.zoom}),C($,X,Me)};function C($,pe,ae){ae===null?$.matrix.copy(pe.matrixWorld):($.matrix.copy(ae.matrixWorld),$.matrix.invert(),$.matrix.multiply(pe.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(pe.projectionMatrix),$.projectionMatrixInverse.copy(pe.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=da*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(X)},this.getCameraTexture=function($){return p[$]};let J=null;function _e($,pe){if(u=pe.getViewerPose(c||o),_=pe,u!==null){const ae=u.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let Me=!1;ae.length!==X.cameras.length&&(X.cameras.length=0,Me=!0);for(let Le=0;Le<ae.length;Le++){const Ve=ae[Le];let Ue=null;if(f!==null)Ue=f.getViewport(Ve);else{const qe=h.getViewSubImage(d,Ve);Ue=qe.viewport,Le===0&&(e.setRenderTargetTextures(S,qe.colorTexture,qe.depthStencilTexture),e.setRenderTarget(S))}let Re=N[Le];Re===void 0&&(Re=new Ii,Re.layers.enable(Le),Re.viewport=new Ht,N[Le]=Re),Re.matrix.fromArray(Ve.transform.matrix),Re.matrix.decompose(Re.position,Re.quaternion,Re.scale),Re.projectionMatrix.fromArray(Ve.projectionMatrix),Re.projectionMatrixInverse.copy(Re.projectionMatrix).invert(),Re.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),Le===0&&(X.matrix.copy(Re.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),Me===!0&&X.cameras.push(Re)}const fe=r.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){h=n.getBinding();const Le=h.getDepthInformation(ae[0]);Le&&Le.isValid&&Le.texture&&m.init(Le,r.renderState)}if(fe&&fe.includes("camera-access")&&g){e.state.unbindTexture(),h=n.getBinding();for(let Le=0;Le<ae.length;Le++){const Ve=ae[Le].camera;if(Ve){let Ue=p[Ve];Ue||(Ue=new N_,p[Ve]=Ue);const Re=h.getCameraImage(Ve);Ue.sourceTexture=Re}}}}for(let ae=0;ae<w.length;ae++){const Me=T[ae],fe=w[ae];Me!==null&&fe!==void 0&&fe.update(Me,pe,c||o)}J&&J($,pe),pe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pe}),_=null}const Ne=new B_;Ne.setAnimationLoop(_e),this.setAnimationLoop=function($){J=$},this.dispose=function(){}}}const Aw=new Xt,$_=new $e;$_.set(-1,0,0,0,1,0,0,0,1);function Rw(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,O_(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,x,y,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(m,p):p.isMeshLambertMaterial?(s(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(m,p),h(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,S)):p.isMeshMatcapMaterial?(s(m,p),_(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),g(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,x,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===$n&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===$n&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const x=e.get(p),y=x.envMap,S=x.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(Aw.makeRotationFromEuler(S)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply($_),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===$n&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){const x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Cw(i,e,t,n){let r={},s={};function o(x,y){const S=y.program;n.uniformBlockBinding(x,S,r[x.id])}function a(x,y){let S=r[x.id];S===void 0&&(_(x),S=l(x),r[x.id]=S,x.addEventListener("dispose",m));const w=y.program;n.updateUBOMapping(x,w);const T=e.render.frame;s[x.id]!==T&&(c(x),s[x.id]=T)}function l(x){const y=i.createBuffer(),S=x.__size,w=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,S,w),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(x){const y=r[x.id],S=x.uniforms,w=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let T=0,v=S.length;T<v;T++){const E=S[T];if(Array.isArray(E))for(let P=0,R=E.length;P<R;P++)u(E[P],T,P,w);else u(E,T,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,y,S,w){if(d(x,y,S,w)===!0){const T=x.__offset,v=x.value;if(Array.isArray(v)){let E=0;for(let P=0;P<v.length;P++){const R=v[P],I=g(R,!0);h(R,x.__data,E),E+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,x.__data)}}function h(x,y,S){typeof x=="number"||typeof x=="boolean"?y[S]=x:x.isMatrix3?(y[S]=x.elements[0],y[S+1]=x.elements[1],y[S+2]=x.elements[2],y[S+3]=0,y[S+4]=x.elements[3],y[S+5]=x.elements[4],y[S+6]=x.elements[5],y[S+7]=0,y[S+8]=x.elements[6],y[S+9]=x.elements[7],y[S+10]=x.elements[8],y[S+11]=0):ArrayBuffer.isView(x)?y.set(x.subarray(0,y.length-S),S):x.toArray(y,S)}function d(x,y,S,w){const T=x.value,v=y+"_"+S;if(Array.isArray(T)){w[v]===void 0&&(w[v]=[]);const E=w[v];let P=!1;for(let R=0;R<T.length;R++)f(T[R],E,R)===!0&&(P=!0);return P}return f(T,w,v)}function f(x,y,S){if(y[S]===void 0)return typeof x=="number"||typeof x=="boolean"?y[S]=x:ArrayBuffer.isView(x)?y[S]=x.slice():y[S]=x.clone(),!0;{const w=y[S];if(typeof x=="number"||typeof x=="boolean"){if(w!==x)return y[S]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(w.equals(x)===!1)return w.copy(x),!0}}return!1}function _(x){const y=x.uniforms;let S=0;const w=16;for(let v=0,E=y.length;v<E;v++){const P=Array.isArray(y[v])?y[v]:[y[v]];for(let R=0,I=P.length;R<I;R++){const N=P[R],X=Array.isArray(N.value)?N.value:[N.value],L=Array.isArray(y[v])||Array.isArray(N.value);let H=S;for(let U=0,ne=X.length;U<ne;U++){const V=X[U],C=g(V,L),J=S%w,_e=J%C.boundary,Ne=J+_e;S+=_e,Ne!==0&&w-Ne<C.storage&&(S+=w-Ne),U===0&&(H=S),S+=C.storage}const k=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new k((S-H)/Float32Array.BYTES_PER_ELEMENT),N.__offset=H}}const T=S%w;return T>0&&(S+=w-T),x.__size=S,x.__cache={},this}function g(x,y){const S={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(S.boundary=4,S.storage=4):x.isVector2?(S.boundary=8,S.storage=8):x.isVector3||x.isColor?(S.boundary=16,S.storage=12):x.isVector4?(S.boundary=16,S.storage=16):x.isMatrix3?(S.boundary=16,S.storage=48):x.isMatrix4?(S.boundary=16,S.storage=64):x.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(S.boundary=16,S.storage=x.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",x),y===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(x){const y=x.target;y.removeEventListener("dispose",m),i.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function p(){for(const x in r)i.deleteBuffer(r[x]);r={},s={}}return{bind:o,update:a,dispose:p}}const Pw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Pi=null;function Lw(){return Pi===null&&(Pi=new CM(Pw,16,16,ms,Wi),Pi.name="DFG_LUT",Pi.minFilter=Gn,Pi.magFilter=Gn,Pi.wrapS=ir,Pi.wrapT=ir,Pi.generateMipmaps=!1,Pi.needsUpdate=!0),Pi}class Dw{constructor(e={}){const{canvas:t=GS(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=gi}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=o;const g=f,m=new Set([Jf,Zf,Kf]),p=new Set([gi,Vi,fa,lo,Yf,$f]),x=new Uint32Array(4),y=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let w=null,T=null;const v=[],E=[];let P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=sr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let I=!1,N=null,X=null,L=null,H=null;this._outputColorSpace=pi;let k=0,U=0,ne=null,V=-1,C=null;const J=new Ht,_e=new Ht;let Ne=null;const $=new Mt(0);let pe=0,ae=t.width,Me=t.height,fe=1,Oe=null,it=null;const Le=new Ht(0,0,ae,Me),Ve=new Ht(0,0,ae,Me);let Ue=!1;const Re=new $l,qe=new nd;let Te=!1,q=!1;const Xe=new Xt,pt=new ee,ht=new Ht,Qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let _t=!1;function Ct(){return ne===null?fe:1}let F=n;function rt(b,O){return t.getContext(b,O)}let at,Se,oe,We,De,He,A,M,z,le,Q,de,ge,W,j,he,D,te,Z,ve,ue,xe,ce;try{const b={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Xf}`),t.addEventListener("webglcontextlost",re,!1),t.addEventListener("webglcontextrestored",ye,!1),t.addEventListener("webglcontextcreationerror",se,!1),F===null){const O="webgl2";if(F=rt(O,b),F===null)throw rt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}me()}catch(b){throw t.removeEventListener("webglcontextlost",re,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",se,!1),vt("WebGLRenderer: "+b.message),b}function me(){at=new Ob(F),at.init(),ue=new yw(F,at),Se=new bb(F,at,e,ue),oe=new Sw(F,at),Se.reversedDepthBuffer&&d&&oe.buffers.depth.setReversed(!0),X=F.createFramebuffer(),L=F.createFramebuffer(),H=F.createFramebuffer(),We=new Bb(F),De=new ow,He=new Mw(F,at,oe,De,Se,ue,We),A=new Nb(R),M=new zM(F),xe=new yb(F,M),z=new Ub(F,M,We,xe),le=new zb(F,z,M,xe,We),te=new kb(F,Se,He),j=new Tb(De),Q=new sw(R,A,at,Se,xe,j),de=new Rw(R,De),ge=new lw,W=new pw(at),D=new Mb(R,A,oe,le,_,l),he=new xw(R,le,Se),ce=new Cw(F,We,Se,oe),Z=new Eb(F,at,We),ve=new Fb(F,at,We),We.programs=Q.programs,R.capabilities=Se,R.extensions=at,R.properties=De,R.renderLists=ge,R.shadowMap=he,R.state=oe,R.info=We}g!==gi&&(P=new Gb(g,t.width,t.height,a,r,s));const ie=new ww(R,F);this.xr=ie,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const b=at.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=at.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(b){b!==void 0&&(fe=b,this.setSize(ae,Me,!1))},this.getSize=function(b){return b.set(ae,Me)},this.setSize=function(b,O,K=!0){if(ie.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}ae=b,Me=O,t.width=Math.floor(b*fe),t.height=Math.floor(O*fe),K===!0&&(t.style.width=b+"px",t.style.height=O+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,b,O)},this.getDrawingBufferSize=function(b){return b.set(ae*fe,Me*fe).floor()},this.setDrawingBufferSize=function(b,O,K){ae=b,Me=O,fe=K,t.width=Math.floor(b*K),t.height=Math.floor(O*K),this.setViewport(0,0,b,O)},this.setEffects=function(b){if(g===gi){vt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let O=0;O<b.length;O++)if(b[O].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(J)},this.getViewport=function(b){return b.copy(Le)},this.setViewport=function(b,O,K,G){b.isVector4?Le.set(b.x,b.y,b.z,b.w):Le.set(b,O,K,G),oe.viewport(J.copy(Le).multiplyScalar(Ct()).round())},this.getScissor=function(b){return b.copy(Ve)},this.setScissor=function(b,O,K,G){b.isVector4?Ve.set(b.x,b.y,b.z,b.w):Ve.set(b,O,K,G),oe.scissor(_e.copy(Ve).multiplyScalar(Ct()).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(b){oe.setScissorTest(Ue=b)},this.setOpaqueSort=function(b){Oe=b},this.setTransparentSort=function(b){it=b},this.getClearColor=function(b){return b.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(b=!0,O=!0,K=!0){let G=0;if(b){let Y=!1;if(ne!==null){const be=ne.texture.format;Y=m.has(be)}if(Y){const be=ne.texture.type,Be=p.has(be),Ee=D.getClearColor(),Pe=D.getClearAlpha(),Ge=Ee.r,Je=Ee.g,lt=Ee.b;Be?(x[0]=Ge,x[1]=Je,x[2]=lt,x[3]=Pe,F.clearBufferuiv(F.COLOR,0,x)):(y[0]=Ge,y[1]=Je,y[2]=lt,y[3]=Pe,F.clearBufferiv(F.COLOR,0,y))}else G|=F.COLOR_BUFFER_BIT}O&&(G|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(G|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&F.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),N=b},this.dispose=function(){t.removeEventListener("webglcontextlost",re,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",se,!1),D.dispose(),ge.dispose(),W.dispose(),He.dispose(),De.dispose(),A.dispose(),le.dispose(),z.dispose(),xe.dispose(),ce.dispose(),Q.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Tt),ie.removeEventListener("sessionend",xt),jt.stop()};function re(b){b.preventDefault(),Sh("WebGLRenderer: Context Lost."),I=!0}function ye(){Sh("WebGLRenderer: Context Restored."),I=!1;const b=We.autoReset,O=he.enabled,K=he.autoUpdate,G=he.needsUpdate,Y=he.type;me(),We.autoReset=b,he.enabled=O,he.autoUpdate=K,he.needsUpdate=G,he.type=Y}function se(b){vt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Ce(b){const O=b.target;O.removeEventListener("dispose",Ce),st(O)}function st(b){Ze(b),De.remove(b)}function Ze(b){const O=De.get(b).programs;O!==void 0&&(O.forEach(function(K){Q.releaseProgram(K)}),b.isShaderMaterial&&Q.releaseShaderCache(b))}this.renderBufferDirect=function(b,O,K,G,Y,be){O===null&&(O=Qe);const Be=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Ee=fi(b,O,K,G,Y);oe.setMaterial(G,Be);let Pe=K.index,Ge=1;if(G.wireframe===!0){if(Pe=z.getWireframeAttribute(K),Pe===void 0)return;Ge=2}const Je=K.drawRange,lt=K.attributes.position;let ke=Je.start*Ge,ct=(Je.start+Je.count)*Ge;be!==null&&(ke=Math.max(ke,be.start*Ge),ct=Math.min(ct,(be.start+be.count)*Ge)),Pe!==null?(ke=Math.max(ke,0),ct=Math.min(ct,Pe.count)):lt!=null&&(ke=Math.max(ke,0),ct=Math.min(ct,lt.count));const Kt=ct-ke;if(Kt<0||Kt===1/0)return;xe.setup(Y,G,Ee,K,Pe);let Pt,At=Z;if(Pe!==null&&(Pt=M.get(Pe),At=ve,At.setIndex(Pt)),Y.isMesh)G.wireframe===!0?(oe.setLineWidth(G.wireframeLinewidth*Ct()),At.setMode(F.LINES)):At.setMode(F.TRIANGLES);else if(Y.isLine){let xn=G.linewidth;xn===void 0&&(xn=1),oe.setLineWidth(xn*Ct()),Y.isLineSegments?At.setMode(F.LINES):Y.isLineLoop?At.setMode(F.LINE_LOOP):At.setMode(F.LINE_STRIP)}else Y.isPoints?At.setMode(F.POINTS):Y.isSprite&&At.setMode(F.TRIANGLES);if(Y.isBatchedMesh)if(at.get("WEBGL_multi_draw"))At.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const xn=Y._multiDrawStarts,ze=Y._multiDrawCounts,Pn=Y._multiDrawCount,gt=Pe?M.get(Pe).bytesPerElement:1,zr=De.get(G).currentProgram.getUniforms();for(let Sn=0;Sn<Pn;Sn++)zr.setValue(F,"_gl_DrawID",Sn),At.render(xn[Sn]/gt,ze[Sn])}else if(Y.isInstancedMesh)At.renderInstances(ke,Kt,Y.count);else if(K.isInstancedBufferGeometry){const xn=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,ze=Math.min(K.instanceCount,xn);At.renderInstances(ke,Kt,ze)}else At.render(ke,Kt)};function Lt(b,O,K,G){N!==null&&b.isNodeMaterial&&N.setObject(G,b),Te===!0&&j.setState(b,K,!1),b.transparent===!0&&b.side===tr&&b.forceSinglePass===!1?(b.side=$n,b.needsUpdate=!0,Jn(b,O,G),b.side=ps,b.needsUpdate=!0,Jn(b,O,G),b.side=tr):Jn(b,O,G)}this.compile=function(b,O,K=null){K===null&&(K=b),N!==null&&N.renderStart(b,O,K),T=W.get(K),T.init(O),E.push(T),K.traverseVisible(function(Y){Y.isLight&&Y.layers.test(O.layers)&&(T.pushLight(Y),Y.castShadow&&T.pushShadow(Y))}),b!==K&&b.traverseVisible(function(Y){Y.isLight&&Y.layers.test(O.layers)&&(T.pushLight(Y),Y.castShadow&&T.pushShadow(Y))}),T.setupLights(),N!==null&&N.updateLights(T.state.lightsArray),q=this.localClippingEnabled,Te=j.init(this.clippingPlanes,q),Te===!0&&j.setGlobalState(this.clippingPlanes,O),N!==null&&he.render(T.state.shadowsArray,K,O);const G=new Set;return b.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const be=Y.material;if(be)if(Array.isArray(be))for(let Be=0;Be<be.length;Be++){const Ee=be[Be];Lt(Ee,K,O,Y),G.add(Ee)}else Lt(be,K,O,Y),G.add(be)}),T=E.pop(),N!==null&&N.renderEnd(),G},this.compileAsync=function(b,O,K=null){const G=this.compile(b,O,K);return new Promise(Y=>{function be(){if(G.forEach(function(Be){const Pe=De.get(Be).currentProgram;(Pe===void 0||Pe.isReady())&&G.delete(Be)}),G.size===0){Y(b);return}setTimeout(be,10)}at.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let Yt=null;function Dt(b){Yt&&Yt(b)}function Tt(){jt.stop()}function xt(){jt.start()}const jt=new B_;jt.setAnimationLoop(Dt),typeof self<"u"&&jt.setContext(self),this.setAnimationLoop=function(b){Yt=b,ie.setAnimationLoop(b),b===null?jt.stop():jt.start()},ie.addEventListener("sessionstart",Tt),ie.addEventListener("sessionend",xt),this.render=function(b,O){if(O!==void 0&&O.isCamera!==!0){vt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(b,O);const K=ie.enabled===!0&&ie.isPresenting===!0,G=P!==null&&(ne===null||K)&&P.begin(R,ne);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(O),O=ie.getCamera()),b.isScene===!0&&b.onBeforeRender(R,b,O,ne),T=W.get(b,E.length),T.init(O),T.state.textureUnits=He.getTextureUnits(),E.push(T),Xe.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?qe.setFromArrayCamera(O):Re.setFromProjectionMatrix(Xe,Ai,O.reversedDepth),q=this.localClippingEnabled,Te=j.init(this.clippingPlanes,q),w=ge.get(b,v.length),w.init(),v.push(w),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){const Be=R.xr.getDepthSensingMesh();Be!==null&&wt(Be,O,-1/0,R.sortObjects)}wt(b,O,0,R.sortObjects),w.finish(),N!==null&&N.updateLights(T.state.lightsArray),R.sortObjects===!0&&w.sort(Oe,it),_t=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,_t&&D.addToRenderList(w,b),this.info.autoReset===!0&&this.info.reset(),Te===!0&&j.beginShadows();const Y=T.state.shadowsArray;if(he.render(Y,b,O),Te===!0&&j.endShadows(),(G&&P.hasRenderPass())===!1){const Be=w.opaque,Ee=w.transmissive;if(T.setupLights(),O.isArrayCamera){const Pe=O.cameras;if(Ee.length>0)for(let Ge=0,Je=Pe.length;Ge<Je;Ge++){const lt=Pe[Ge];Zn(Be,Ee,b,lt)}_t&&D.render(b);for(let Ge=0,Je=Pe.length;Ge<Je;Ge++){const lt=Pe[Ge];vn(w,b,lt,lt.viewport)}}else Ee.length>0&&Zn(Be,Ee,b,O),_t&&D.render(b),vn(w,b,O)}ne!==null&&U===0&&(He.updateMultisampleRenderTarget(ne),He.updateRenderTargetMipmap(ne)),G&&P.end(R),b.isScene===!0&&b.onAfterRender(R,b,O),xe.resetDefaultState(),V=-1,C=null,E.pop(),E.length>0?(T=E[E.length-1],He.setTextureUnits(T.state.textureUnits),Te===!0&&j.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,N!==null&&N.renderEnd()};function wt(b,O,K,G){if(b.visible===!1)return;if(b.layers.test(O.layers)){if(b.isGroup)K=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(O);else if(b.isLight)T.pushLight(b),b.castShadow&&T.pushShadow(b);else if(b.isSprite){const Be=O.isArrayCamera?qe:Re;if(!b.frustumCulled||b.intersectsFrustum(Be)){G&&ht.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Xe);const Ee=le.update(b),Pe=b.material;Pe.visible&&w.push(b,Ee,Pe,K,ht.z,null,O)}}else if(b.isMesh||b.isLine||b.isPoints){const Be=O.isArrayCamera?qe:Re;if(!b.frustumCulled||b.intersectsFrustum(Be)){const Ee=le.update(b),Pe=b.material;if(G&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),ht.copy(b.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),ht.copy(Ee.boundingSphere.center)),ht.applyMatrix4(b.matrixWorld).applyMatrix4(Xe)),Array.isArray(Pe)){const Ge=Ee.groups;for(let Je=0,lt=Ge.length;Je<lt;Je++){const ke=Ge[Je],ct=Pe[ke.materialIndex];ct&&ct.visible&&w.push(b,Ee,ct,K,ht.z,ke,O)}}else Pe.visible&&w.push(b,Ee,Pe,K,ht.z,null,O)}}}const be=b.children;for(let Be=0,Ee=be.length;Be<Ee;Be++)wt(be[Be],O,K,G)}function vn(b,O,K,G){const{opaque:Y,transmissive:be,transparent:Be}=b;T.setupLightsView(K),Te===!0&&j.setGlobalState(R.clippingPlanes,K),G&&oe.viewport(J.copy(G)),Y.length>0&&kt(Y,O,K),be.length>0&&kt(be,O,K),Be.length>0&&kt(Be,O,K),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function Zn(b,O,K,G){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[G.id]===void 0){const ke=at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[G.id]=new Hi(1,1,{generateMipmaps:!0,type:ke?Wi:gi,minFilter:wr,samples:Math.max(4,Se.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}const be=T.state.transmissionRenderTarget[G.id],Be=G.viewport||J;be.setSize(Be.z*R.transmissionResolutionScale,Be.w*R.transmissionResolutionScale);const Ee=R.getRenderTarget(),Pe=R.getActiveCubeFace(),Ge=R.getActiveMipmapLevel();R.setRenderTarget(be),R.getClearColor($),pe=R.getClearAlpha(),pe<1&&R.setClearColor(16777215,.5),R.clear(),_t&&D.render(K);const Je=R.toneMapping;R.toneMapping=sr;const lt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),T.setupLightsView(G),Te===!0&&j.setGlobalState(R.clippingPlanes,G),kt(b,K,G),He.updateMultisampleRenderTarget(be),He.updateRenderTargetMipmap(be),at.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let ct=0,Kt=O.length;ct<Kt;ct++){const Pt=O[ct],{object:At,geometry:xn,material:ze,group:Pn}=Pt;if(ze.side===tr&&At.layers.test(G.layers)){const gt=ze.side;ze.side=$n,ze.needsUpdate=!0,$t(At,K,G,xn,ze,Pn),ze.side=gt,ze.needsUpdate=!0,ke=!0}}ke===!0&&(He.updateMultisampleRenderTarget(be),He.updateRenderTargetMipmap(be))}R.setRenderTarget(Ee,Pe,Ge),R.setClearColor($,pe),lt!==void 0&&(G.viewport=lt),R.toneMapping=Je}function kt(b,O,K){const G=O.isScene===!0?O.overrideMaterial:null;for(let Y=0,be=b.length;Y<be;Y++){const Be=b[Y],{object:Ee,geometry:Pe,group:Ge}=Be;let Je=Be.material;Je.allowOverride===!0&&G!==null&&(Je=G),Ee.layers.test(K.layers)&&$t(Ee,O,K,Pe,Je,Ge)}}function $t(b,O,K,G,Y,be){N!==null&&Y.isNodeMaterial&&N.setObject(b,Y),b.onBeforeRender(R,O,K,G,Y,be),b.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),Y.onBeforeRender(R,O,K,G,b,be),Y.transparent===!0&&Y.side===tr&&Y.forceSinglePass===!1?(Y.side=$n,Y.needsUpdate=!0,R.renderBufferDirect(K,O,G,Y,b,be),Y.side=ps,Y.needsUpdate=!0,R.renderBufferDirect(K,O,G,Y,b,be),Y.side=tr):R.renderBufferDirect(K,O,G,Y,b,be),b.onAfterRender(R,O,K,G,Y,be)}function en(b){let O=0;for(const K of b)K.texture!==null&&O++;return O}function Jn(b,O,K){O.isScene!==!0&&(O=Qe);const G=De.get(b),Y=T.state.lights,be=T.state.shadowsArray,Be=Y.state.version,Ee=Q.getParameters(b,Y.state,be,O,K,T.state.lightProbeGridArray),Pe=Q.getProgramCacheKey(Ee);let Ge=G.programs;G.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?O.environment:null,G.fog=O.fog;const Je=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;G.envMap=A.get(b.envMap||G.environment,Je),G.envMapRotation=G.environment!==null&&b.envMap===null?O.environmentRotation:b.envMapRotation,Ge===void 0&&(b.addEventListener("dispose",Ce),Ge=new Map,G.programs=Ge,G.programVariants=new Map);let lt=Ge.get(Pe);if(lt!==void 0){if(G.currentProgram===lt&&G.lightsStateVersion===Be)return zt(b,Ee),lt}else Ee.uniforms=Q.getUniforms(b),N!==null&&b.isNodeMaterial&&N.build(b,K,Ee),b.onBeforeCompile(Ee,R),lt=Q.acquireProgram(Ee,Pe),Ge.set(Pe,lt),G.uniforms=Ee.uniforms;const ke=G.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(ke.clippingPlanes=j.uniform),zt(b,Ee),G.needsLights=ya(b),G.lightsStateVersion=Be,G.needsLights&&(ke.ambientLightColor.value=Y.state.ambient,ke.lightProbe.value=Y.state.probe,ke.sunLights.value=Y.state.sun,ke.sunLightShadows.value=Y.state.sunShadow,ke.directionalLights.value=Y.state.directional,ke.directionalLightShadows.value=Y.state.directionalShadow,ke.spotLights.value=Y.state.spot,ke.spotLightShadows.value=Y.state.spotShadow,ke.rectAreaLights.value=Y.state.rectArea,ke.ltc_1.value=Y.state.rectAreaLTC1,ke.ltc_2.value=Y.state.rectAreaLTC2,ke.pointLights.value=Y.state.point,ke.pointLightShadows.value=Y.state.pointShadow,ke.hemisphereLights.value=Y.state.hemi,ke.sunShadowMatrix.value=Y.state.sunShadowMatrix,ke.sunShadowCascade.value=Y.state.sunShadowCascade,ke.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,ke.spotLightMatrix.value=Y.state.spotLightMatrix,ke.spotLightMap.value=Y.state.spotLightMap,ke.pointShadowMatrix.value=Y.state.pointShadowMatrix),G.numLightProbeGrids=en(T.state.lightProbeGridArray),G.currentProgram=lt,G.uniformsList=null,lt}function Ss(b,O,K,G,Y){const be=De.get(b),Be=be.currentProgram.id+","+G+","+Y;let Ee=be.programVariants.get(Be);return Ee===void 0?(Ee=Jn(b,O,K),be.programVariants.set(Be,Ee)):(be.currentProgram=Ee,be.uniformsList=null,be.outputColorSpace=G,be.toneMapping=Y),Ee}function tn(b){if(b.uniformsList===null){const O=b.currentProgram.getUniforms();b.uniformsList=Tl.seqWithValue(O.seq,b.uniforms)}return b.uniformsList}function zt(b,O){const K=De.get(b);K.outputColorSpace=O.outputColorSpace,K.batching=O.batching,K.batchingColor=O.batchingColor,K.instancing=O.instancing,K.instancingColor=O.instancingColor,K.instancingMorph=O.instancingMorph,K.skinning=O.skinning,K.morphTargets=O.morphTargets,K.morphNormals=O.morphNormals,K.morphColors=O.morphColors,K.morphTargetsCount=O.morphTargetsCount,K.numClippingPlanes=O.numClippingPlanes,K.numIntersection=O.numClipIntersection,K.vertexAlphas=O.vertexAlphas,K.vertexTangents=O.vertexTangents,K.toneMapping=O.toneMapping}function fi(b,O,K,G,Y){O.isScene!==!0&&(O=Qe),He.resetTextureUnits();const be=O.fog,Be=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?O.environment:null,Ee=ne===null?R.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:ft.workingColorSpace,Pe=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Ge=A.get(G.envMap||Be,Pe),Je=G.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,lt=!!K.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),ke=!!K.morphAttributes.position,ct=!!K.morphAttributes.normal,Kt=!!K.morphAttributes.color;let Pt=sr;G.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Pt=R.toneMapping);const At=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,xn=At!==void 0?At.length:0,ze=De.get(G),Pn=T.state.lights;if(Te===!0&&(q===!0||b!==C)){const Nt=b===C&&G.id===V;j.setState(G,b,Nt)}let gt=!1,zr=!1;G.version===ze.__version?ze.needsLights&&ze.lightsStateVersion!==Pn.state.version||Y.isBatchedMesh&&ze.batching===!1||!Y.isBatchedMesh&&ze.batching===!0||Y.isBatchedMesh&&ze.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&ze.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&ze.instancing===!1||!Y.isInstancedMesh&&ze.instancing===!0||Y.isSkinnedMesh&&ze.skinning===!1||!Y.isSkinnedMesh&&ze.skinning===!0||Y.isInstancedMesh&&ze.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&ze.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&ze.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&ze.instancingMorph===!1&&Y.morphTexture!==null||ze.envMap!==Ge||G.fog===!0&&ze.fog!==be||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==j.numPlanes||ze.numIntersection!==j.numIntersection)||ze.vertexAlphas!==Je||ze.vertexTangents!==lt||ze.morphTargets!==ke||ze.morphNormals!==ct||ze.morphColors!==Kt||ze.morphTargetsCount!==xn||ze.numLightProbeGrids!==en(T.state.lightProbeGridArray)?gt=!0:(ze.outputColorSpace!==Ee||ze.toneMapping!==Pt)&&(zr=!0):(gt=!0,ze.__version=G.version);let Sn=ze.currentProgram;(gt===!0||zr===!0)&&(Sn=zr===!0?Ss(G,O,Y,Ee,Pt):Jn(G,O,Y),N&&G.isNodeMaterial&&N.onUpdateProgram(G,Sn,ze));let Ea=!1,fr=!1,Hr=!1;const mt=Sn.getUniforms(),hn=ze.uniforms;if(oe.useProgram(Sn.program)&&(Ea=!0,fr=!0,Hr=!0),G.id!==V&&(V=G.id,fr=!0),Ea||C!==b){oe.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),mt.setValue(F,"projectionMatrix",b.projectionMatrix),mt.setValue(F,"viewMatrix",b.matrixWorldInverse);const an=mt.map.cameraPosition;an!==void 0&&an.setValue(F,pt.setFromMatrixPosition(b.matrixWorld)),Se.logarithmicDepthBuffer&&mt.setValue(F,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&mt.setValue(F,"isOrthographic",b.isOrthographicCamera===!0),C!==b&&(C=b,fr=!0,Hr=!0)}if(ze.needsLights&&(Pn.state.sunShadowMap.length>0&&mt.setValue(F,"sunShadowMap",Pn.state.sunShadowMap,He),Pn.state.directionalShadowMap.length>0&&mt.setValue(F,"directionalShadowMap",Pn.state.directionalShadowMap,He),Pn.state.spotShadowMap.length>0&&mt.setValue(F,"spotShadowMap",Pn.state.spotShadowMap,He),Pn.state.pointShadowMap.length>0&&mt.setValue(F,"pointShadowMap",Pn.state.pointShadowMap,He)),Y.isSkinnedMesh){mt.setOptional(F,Y,"bindMatrix"),mt.setOptional(F,Y,"bindMatrixInverse");const Nt=Y.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),mt.setValue(F,"boneTexture",Nt.boneTexture,He))}Y.isBatchedMesh&&(mt.setOptional(F,Y,"batchingTexture"),mt.setValue(F,"batchingTexture",Y._matricesTexture,He),mt.setOptional(F,Y,"batchingIdTexture"),mt.setValue(F,"batchingIdTexture",Y._indirectTexture,He),mt.setOptional(F,Y,"batchingColorTexture"),Y._colorsTexture!==null&&mt.setValue(F,"batchingColorTexture",Y._colorsTexture,He));const Mi=K.morphAttributes;if((Mi.position!==void 0||Mi.normal!==void 0||Mi.color!==void 0)&&te.update(Y,K,Sn),(fr||ze.receiveShadow!==Y.receiveShadow)&&(ze.receiveShadow=Y.receiveShadow,mt.setValue(F,"receiveShadow",Y.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&O.environment!==null&&(hn.envMapIntensity.value=O.environmentIntensity),hn.dfgLUT!==void 0&&(hn.dfgLUT.value=Lw()),fr){if(mt.setValue(F,"toneMappingExposure",R.toneMappingExposure),ze.needsLights&&go(hn,Hr),be&&G.fog===!0&&de.refreshFogUniforms(hn,be),de.refreshMaterialUniforms(hn,G,fe,Me,T.state.transmissionRenderTarget[b.id]),ze.needsLights&&ze.numLightProbeGrids>0){const Nt=S;let an=0;for(const Xi of T.state.lightProbeGridArray)Xi.texture!==null&&(Nt.textures[an]=Xi.texture,Nt.min[an]=Xi.boundingBox.min,Nt.max[an]=Xi.boundingBox.max,Nt.resolution[an]=Xi.resolution,an++);for(const Xi in Nt)Nt[Xi].length=an;hn.probesSH.value=Nt.textures,hn.probesMin.value=Nt.min,hn.probesMax.value=Nt.max,hn.probesResolution.value=Nt.resolution}Tl.upload(F,tn(ze),hn,He)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Tl.upload(F,tn(ze),hn,He),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&mt.setValue(F,"center",Y.center),mt.setValue(F,"modelViewMatrix",Y.modelViewMatrix),mt.setValue(F,"normalMatrix",Y.normalMatrix),mt.setValue(F,"modelMatrix",Y.matrixWorld),G.uniformsGroups!==void 0){const Nt=G.uniformsGroups;for(let an=0,Xi=Nt.length;an<Xi;an++){const ld=Nt[an];ce.update(ld,Sn),ce.bind(ld,Sn)}}return Sn}function go(b,O){b.ambientLightColor.needsUpdate=O,b.lightProbe.needsUpdate=O,b.sunLights.needsUpdate=O,b.sunLightShadows.needsUpdate=O,b.directionalLights.needsUpdate=O,b.directionalLightShadows.needsUpdate=O,b.pointLights.needsUpdate=O,b.pointLightShadows.needsUpdate=O,b.spotLights.needsUpdate=O,b.spotLightShadows.needsUpdate=O,b.rectAreaLights.needsUpdate=O,b.hemisphereLights.needsUpdate=O}function ya(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(b,O,K){const G=De.get(b);G.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),De.get(b.texture).__webglTexture=O,De.get(b.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:K,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,O){const K=De.get(b);K.__webglFramebuffer=O,K.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(b,O=0,K=0){ne=b,k=O,U=K;let G=null,Y=!1,be=!1;if(b){const Ee=De.get(b);if(Ee.__useDefaultFramebuffer!==void 0){oe.bindFramebuffer(F.FRAMEBUFFER,Ee.__webglFramebuffer),J.copy(b.viewport),_e.copy(b.scissor),Ne=b.scissorTest,oe.viewport(J),oe.scissor(_e),oe.setScissorTest(Ne),V=-1;return}else if(Ee.__webglFramebuffer===void 0)He.setupRenderTarget(b);else if(Ee.__hasExternalTextures)He.rebindTextures(b,De.get(b.texture).__webglTexture,De.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Je=b.depthTexture;if(Ee.__boundDepthTexture!==Je){if(Je!==null&&De.has(Je)&&(b.width!==Je.image.width||b.height!==Je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(b)}}const Pe=b.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(be=!0);const Ge=De.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ge[O])?G=Ge[O][K]:G=Ge[O],Y=!0):b.samples>0&&He.useMultisampledRTT(b)===!1?G=De.get(b).__webglMultisampledFramebuffer:Array.isArray(Ge)?G=Ge[K]:G=Ge,J.copy(b.viewport),_e.copy(b.scissor),Ne=b.scissorTest}else J.copy(Le).multiplyScalar(fe).floor(),_e.copy(Ve).multiplyScalar(fe).floor(),Ne=Ue;if(K!==0&&(G=X),oe.bindFramebuffer(F.FRAMEBUFFER,G)&&oe.drawBuffers(b,G),oe.viewport(J),oe.scissor(_e),oe.setScissorTest(Ne),Y){const Ee=De.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ee.__webglTexture,K)}else if(be){const Ee=O;for(let Pe=0;Pe<b.textures.length;Pe++){const Ge=De.get(b.textures[Pe]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Pe,Ge.__webglTexture,K,Ee)}}else if(b!==null&&K!==0){const Ee=De.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ee.__webglTexture,K)}V=-1};function ur(b){const O=De.get(b);return(O.__readFormat!==b.format||O.__readType!==b.type)&&(O.__readFormat=b.format,O.__readType=b.type,O.__formatReadable=Se.textureFormatReadable(b.format),O.__typeReadable=Se.textureTypeReadable(b.type)),O}this.readRenderTargetPixels=function(b,O,K,G,Y,be,Be,Ee=0){if(!(b&&b.isWebGLRenderTarget)){vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=De.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Be!==void 0&&(Pe=Pe[Be],Array.isArray(Pe)&&(Pe=Pe[0])),Pe){oe.bindFramebuffer(F.FRAMEBUFFER,Pe);try{const Ge=b.textures[Ee],Je=Ge.format,lt=Ge.type;b.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ee);const ke=ur(Ge);if(ke.__formatReadable===!1){vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ke.__typeReadable===!1){vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=b.width-G&&K>=0&&K<=b.height-Y&&F.readPixels(O,K,G,Y,ue.convert(Je),ue.convert(lt),be)}finally{const Ge=ne!==null?De.get(ne).__webglFramebuffer:null;oe.bindFramebuffer(F.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(b,O,K,G,Y,be,Be,Ee=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=De.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Be!==void 0&&(Pe=Pe[Be],Array.isArray(Pe)&&(Pe=Pe[0])),Pe)if(O>=0&&O<=b.width-G&&K>=0&&K<=b.height-Y){oe.bindFramebuffer(F.FRAMEBUFFER,Pe);const Ge=b.textures[Ee],Je=Ge.format,lt=Ge.type;b.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ee);const ke=ur(Ge);if(ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ct=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ct),F.bufferData(F.PIXEL_PACK_BUFFER,be.byteLength,F.STREAM_READ),F.readPixels(O,K,G,Y,ue.convert(Je),ue.convert(lt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);const Kt=ne!==null?De.get(ne).__webglFramebuffer:null;oe.bindFramebuffer(F.FRAMEBUFFER,Kt);const Pt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await VS(F,Pt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ct),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,be),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ct),F.deleteSync(Pt),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,O=null,K=0){const G=Math.pow(2,-K),Y=Math.floor(b.image.width*G),be=Math.floor(b.image.height*G),Be=O!==null?O.x:0,Ee=O!==null?O.y:0;He.setTexture2D(b,0),F.copyTexSubImage2D(F.TEXTURE_2D,K,0,0,Be,Ee,Y,be),oe.unbindTexture()},this.copyTextureToTexture=function(b,O,K=null,G=null,Y=0,be=0){let Be,Ee,Pe,Ge,Je,lt,ke,ct,Kt;const Pt=b.isCompressedTexture?b.mipmaps[be]:b.image;if(K!==null)Be=K.max.x-K.min.x,Ee=K.max.y-K.min.y,Pe=K.isBox3?K.max.z-K.min.z:1,Ge=K.min.x,Je=K.min.y,lt=K.isBox3?K.min.z:0;else{const mt=Math.pow(2,-Y);Be=Math.floor(Pt.width*mt),Ee=Math.floor(Pt.height*mt),b.isDataArrayTexture?Pe=Pt.depth:b.isData3DTexture?Pe=Math.floor(Pt.depth*mt):Pe=1,Ge=0,Je=0,lt=0}G!==null?(ke=G.x,ct=G.y,Kt=G.z):(ke=0,ct=0,Kt=0);const At=ue.convert(O.format),xn=ue.convert(O.type);let ze;O.isData3DTexture?(He.setTexture3D(O,0),ze=F.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(He.setTexture2DArray(O,0),ze=F.TEXTURE_2D_ARRAY):(He.setTexture2D(O,0),ze=F.TEXTURE_2D),oe.activeTexture(F.TEXTURE0),oe.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,O.flipY),oe.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),oe.pixelStorei(F.UNPACK_ALIGNMENT,O.unpackAlignment);const Pn=oe.getParameter(F.UNPACK_ROW_LENGTH),gt=oe.getParameter(F.UNPACK_IMAGE_HEIGHT),zr=oe.getParameter(F.UNPACK_SKIP_PIXELS),Sn=oe.getParameter(F.UNPACK_SKIP_ROWS),Ea=oe.getParameter(F.UNPACK_SKIP_IMAGES);oe.pixelStorei(F.UNPACK_ROW_LENGTH,Pt.width),oe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Pt.height),oe.pixelStorei(F.UNPACK_SKIP_PIXELS,Ge),oe.pixelStorei(F.UNPACK_SKIP_ROWS,Je),oe.pixelStorei(F.UNPACK_SKIP_IMAGES,lt);const fr=b.isDataArrayTexture||b.isData3DTexture,Hr=O.isDataArrayTexture||O.isData3DTexture;if(b.isDepthTexture){const mt=De.get(b),hn=De.get(O),Mi=De.get(mt.__renderTarget),Nt=De.get(hn.__renderTarget);oe.bindFramebuffer(F.READ_FRAMEBUFFER,Mi.__webglFramebuffer),oe.bindFramebuffer(F.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let an=0;an<Pe;an++)fr&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,De.get(b).__webglTexture,Y,lt+an),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,De.get(O).__webglTexture,be,Kt+an)),F.blitFramebuffer(Ge,Je,Ge+Be,Je+Ee,ke,ct,ke+Be,ct+Ee,F.DEPTH_BUFFER_BIT,F.NEAREST);oe.bindFramebuffer(F.READ_FRAMEBUFFER,null),oe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Y!==0||b.isRenderTargetTexture||De.has(b)){const mt=De.get(b),hn=De.get(O);oe.bindFramebuffer(F.READ_FRAMEBUFFER,L),oe.bindFramebuffer(F.DRAW_FRAMEBUFFER,H);for(let Mi=0;Mi<Pe;Mi++)fr?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,mt.__webglTexture,Y,lt+Mi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,mt.__webglTexture,Y),Hr?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,hn.__webglTexture,be,Kt+Mi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,hn.__webglTexture,be),Y!==0?F.blitFramebuffer(Ge,Je,Ge+Be,Je+Ee,ke,ct,ke+Be,ct+Ee,F.COLOR_BUFFER_BIT,F.NEAREST):Hr?F.copyTexSubImage3D(ze,be,ke,ct,Kt+Mi,Ge,Je,Be,Ee):F.copyTexSubImage2D(ze,be,ke,ct,Ge,Je,Be,Ee);oe.bindFramebuffer(F.READ_FRAMEBUFFER,null),oe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Hr?b.isDataTexture||b.isData3DTexture?F.texSubImage3D(ze,be,ke,ct,Kt,Be,Ee,Pe,At,xn,Pt.data):O.isCompressedArrayTexture?F.compressedTexSubImage3D(ze,be,ke,ct,Kt,Be,Ee,Pe,At,Pt.data):F.texSubImage3D(ze,be,ke,ct,Kt,Be,Ee,Pe,At,xn,Pt):b.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,be,ke,ct,Be,Ee,At,xn,Pt.data):b.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,be,ke,ct,Pt.width,Pt.height,At,Pt.data):F.texSubImage2D(F.TEXTURE_2D,be,ke,ct,Be,Ee,At,xn,Pt);oe.pixelStorei(F.UNPACK_ROW_LENGTH,Pn),oe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,gt),oe.pixelStorei(F.UNPACK_SKIP_PIXELS,zr),oe.pixelStorei(F.UNPACK_SKIP_ROWS,Sn),oe.pixelStorei(F.UNPACK_SKIP_IMAGES,Ea),be===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&F.generateMipmap(ze),oe.unbindTexture()},this.initRenderTarget=function(b){De.get(b).__webglFramebuffer===void 0&&He.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?He.setTextureCube(b,0):b.isData3DTexture?He.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?He.setTexture2DArray(b,0):He.setTexture2D(b,0),oe.unbindTexture()},this.resetState=function(){k=0,U=0,ne=null,oe.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}}fn.registerPlugin(Ke);const Iw=`
varying vec2 vUv;
void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,Nw=`
precision highp float;

varying vec2 vUv;

uniform vec2 uResolution;
uniform vec2 uCenter;
uniform float uTime;
uniform vec2 uTilt;
uniform vec2 uPointer;
uniform float uHover;
uniform float uPulse;
uniform float uScale;
uniform float uStarBoost;
uniform float uZoomed;
uniform float uGlobalAlpha;

const float RS = 0.42;          // Schwarzschild radius (critical shadow b_crit ~ 1.09)
const float R_HORIZON = 0.44;   // Event horizon capture radius
const float R_DISK_IN = 0.78;   // Inner edge of luminous accretion disk
const float R_DISK_OUT = 3.85;  // Outer sweeping wingtip radius

float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
}

float hash31(vec3 p) {
    p = fract(p * 0.1031);
    p += dot(p, p.yzx + 33.33);
    return fract((p.x + p.y) * p.z);
}

float noise2(vec2 x) {
    vec2 i = floor(x);
    vec2 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

// Crisp multi-octave 2D FBM evaluated ONLY at exact plane crossings (<= 2x per pixel!)
float fbm5(vec2 p) {
    float v = 0.0;
    float a = 0.54;
    mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
    for (int i = 0; i < 5; i++) {
        v += a * noise2(p);
        p = rot * p * 2.08 + vec2(4.7, 9.2);
        a *= 0.49;
    }
    return v;
}

float fbm3(vec2 p) {
    float v = 0.0;
    float a = 0.56;
    mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
    for (int i = 0; i < 3; i++) {
        v += a * noise2(p);
        p = rot * p * 2.12 + vec2(2.3, 6.1);
        a *= 0.48;
    }
    return v;
}

mat3 rotX(float a) {
    float c = cos(a);
    float s = sin(a);
    return mat3(1.0, 0.0, 0.0, 0.0, c, -s, 0.0, s, c);
}

mat3 rotY(float a) {
    float c = cos(a);
    float s = sin(a);
    return mat3(c, 0.0, s, 0.0, 1.0, 0.0, -s, 0.0, c);
}

mat3 rotZ(float a) {
    float c = cos(a);
    float s = sin(a);
    return mat3(c, -s, 0.0, s, c, 0.0, 0.0, 0.0, 1.0);
}

vec3 acesFilm(vec3 x) {
    return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
}

// Evaluates ultra-sharp concentric Gargantua plasma silk filaments + billowing front dust clouds
vec4 evalDiskCrossing(vec3 hitPos, vec3 rayDir, float time, float diskOut, int order) {
    float r = length(hitPos.xz);
    if (r < R_DISK_IN || r > diskOut) return vec4(0.0);

    float tNorm = clamp((r - R_DISK_IN) / (diskOut - R_DISK_IN), 0.0, 1.0);
    float fadeIn = smoothstep(R_DISK_IN, R_DISK_IN + mix(0.20, 0.28, uZoomed), r);
    float fadeOut = 1.0 - smoothstep(diskOut - 1.35, diskOut, r);
    float radialEnv = fadeIn * pow(fadeOut, 1.25);

    // Keplerian differential swirl (inner rings orbit rapidly, outer wisps drift gracefully)
    float angle = atan(hitPos.z, hitPos.x);
    float omega = 1.15 / pow(max(r, 0.55), 1.18);
    float swirlAngle = angle + time * omega + 3.2 / pow(max(r, 0.55), 0.75);

    // Seamless periodic polar-cartesian coordinates (zero atan seam!)
    vec2 ringCoord = vec2(cos(swirlAngle), sin(swirlAngle));
    float largeTurb = fbm3(ringCoord * (1.5 + r * 0.65) + vec2(r * 0.35, -time * 0.04));
    float fineTurb = fbm5(ringCoord * (3.6 + r * 1.45) + vec2(largeTurb * 1.2, r * 0.85));

    // Signature Gargantua razor-thin concentric glowing silk bands with dark gaps between them
    float rWarp = r + (largeTurb - 0.5) * mix(0.20, 0.42, tNorm);
    float band1 = pow(0.5 + 0.5 * sin(rWarp * 24.0 + largeTurb * 5.2 - time * 0.55), 1.85);
    float band2 = pow(0.5 + 0.5 * sin(rWarp * 46.0 - fineTurb * 6.4 + time * 0.35), 2.2);
    float silkBands = 0.28 + 0.48 * band1 + 0.34 * band2;

    // Fluffy cloud-like outer dust streaks across the sweeping wings (matches reference billowing belt)
    float clouds = smoothstep(0.18, 0.88, fineTurb * 0.65 + largeTurb * 0.35);
    float density = radialEnv * mix(0.75, silkBands, 0.88) * (0.42 + 0.78 * clouds);

    // Incandescent bright inner lip hugging the event horizon
    float innerFlare = exp(-pow((r - (R_DISK_IN + 0.08)) * 5.8, 2.0)) * fadeIn;
    // Soft bright mid-arch ribbon (creates the soaring glowing band around the shadow like reference)
    float midRibbon = exp(-pow((r - (R_DISK_IN + 0.62)) * 2.1, 2.0)) * (0.55 + 0.45 * silkBands);

    // Faint delicate outer concentric Einstein silk wisp
    float outerWisp = exp(-pow((r - (diskOut * 0.76)) * 5.5, 2.0)) * (0.35 + 0.65 * band1) * fadeOut;

    // Balanced relativistic Doppler beaming (left side slightly brighter cyan-ice, right deeper sapphire)
    vec3 tangent = normalize(vec3(-hitPos.z, 0.0, hitPos.x) + 1e-4);
    float doppler = dot(tangent, normalize(rayDir));
    float beam = pow(clamp(1.0 - doppler * mix(0.28, 0.20, uZoomed), 0.62, 1.32), 1.1);

    // Interactive click gravitational pulse
    float shock = 0.0;
    if (uPulse > 0.001) {
        float pulseR = mix(R_DISK_IN, diskOut, 1.0 - uPulse);
        shock = exp(-pow((r - pulseR) * 3.8, 2.0)) * uPulse * 0.7;
    }

    // Blue Interstellar palette: diamond ice-white core -> luminous sky-cyan -> electric sapphire -> deep indigo-slate outer dust
    vec3 coreWhite   = vec3(0.86, 0.96, 1.00);
    vec3 innerCyan   = vec3(0.32, 0.78, 1.00);
    vec3 midSapphire = vec3(0.14, 0.42, 0.98);
    vec3 outerIndigo = vec3(0.10, 0.19, 0.48);
    vec3 deepDust    = vec3(0.05, 0.09, 0.24);

    vec3 col = mix(coreWhite, mix(midSapphire, innerCyan, clamp(0.55 + doppler * 0.35, 0.0, 1.0)), smoothstep(0.0, 0.26, tNorm));
    col = mix(col, mix(outerIndigo, deepDust, 1.0 - clouds), smoothstep(0.30, 0.95, tNorm) * 0.85);
    col += coreWhite * innerFlare * (0.85 + 0.35 * silkBands);
    col += innerCyan * midRibbon * 0.32 * uZoomed;
    col += vec3(0.58, 0.82, 1.0) * outerWisp * 0.26 * uZoomed;
    col += vec3(0.52, 0.82, 1.0) * shock;

    // Higher-order lensed secondary arch softly attenuated for crisp natural depth
    float orderGain = order == 0 ? 1.0 : (order == 1 ? 0.82 : 0.48);
    float brightness = (density * 1.48 + innerFlare * 0.85 + midRibbon * 0.22) * beam * orderGain * (1.0 + uHover * 0.28);
    float alpha = clamp((density * 1.15 + innerFlare * 0.75 + midRibbon * 0.18) * orderGain, 0.0, 1.0);

    return vec4(col * brightness, alpha);
}

// Fast distant starfield with crisp pinpoints & subtle galactic dust glow
vec3 sampleStarfield(vec3 dir, float boost) {
    vec3 p1 = dir * 68.0;
    vec3 c1 = floor(p1);
    vec3 f1 = fract(p1) - 0.5;
    float r1 = hash31(c1);
    vec3 col = vec3(0.0);

    if (r1 > 0.968) {
        float d = length(f1);
        float s = smoothstep(0.18, 0.015, d);
        vec3 tint = mix(vec3(0.62, 0.82, 1.0), vec3(0.95, 0.97, 1.0), fract(r1 * 43.0));
        col += tint * s * (0.30 + 0.65 * fract(r1 * 17.0)) * boost;
    }

    if (boost > 1.08) {
        vec3 p2 = dir * 124.0;
        vec3 c2 = floor(p2);
        vec3 f2 = fract(p2) - 0.5;
        float r2 = hash31(c2 + 19.7);
        if (r2 > 0.974) {
            float s2 = smoothstep(0.16, 0.015, length(f2));
            col += vec3(0.55, 0.78, 1.0) * s2 * 0.44 * (boost - 1.0);
        }
    }

    return col;
}

void main() {
    if (uGlobalAlpha <= 0.002) {
        gl_FragColor = vec4(0.0);
        return;
    }

    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 centeredUv = vUv - uCenter;
    vec2 p = vec2(centeredUv.x * aspect, centeredUv.y) * 2.0 * uScale;

    float diskOut = mix(2.95, R_DISK_OUT, uZoomed);

    // Seamless edge vignette into pure #000000 canvas
    float localRadius = length(p) / mix(1.22, 2.55, uZoomed);
    float vignette = 1.0 - smoothstep(0.76, 1.08, localRadius);
    if (vignette <= 0.001) {
        gl_FragColor = vec4(0.0);
        return;
    }

    // Hero stays cleanly angled (-0.18); expanded #work levels almost dead-horizontal like Interstellar!
    float rollZ = mix(-0.18, 0.0, uZoomed) + uPointer.x * 0.04 * (1.0 - uZoomed * 0.8);
    mat3 viewRot = rotY(uTilt.x) * rotX(uTilt.y) * rotZ(rollZ);
    vec3 ro = viewRot * vec3(0.0, 0.0, -7.2);
    vec3 rd = normalize(viewRot * normalize(vec3(p * 0.44, 1.0)));

    // Fast bounding-sphere early exit skips entire raymarch on empty outer sky (~35-45% of pixels!)
    float b = dot(ro, rd);
    float closestSq = max(0.0, dot(ro, ro) - b * b);
    float boundR = diskOut + 0.45;
    if (closestSq > boundR * boundR) {
        vec3 stars = sampleStarfield(rd, uStarBoost) * vignette * uGlobalAlpha;
        float sl = dot(stars, vec3(0.299, 0.587, 0.114));
        gl_FragColor = vec4(stars, clamp(smoothstep(0.01, 0.25, sl), 0.0, 1.0) * vignette * uGlobalAlpha);
        return;
    }

    vec3 pos = ro;
    vec3 dir = rd;
    vec3 h = cross(pos, dir);
    float h2 = dot(h, h);

    vec3 accumColor = vec3(0.0);
    float accumAlpha = 0.0;
    float minR = 100.0;
    bool hitHorizon = false;
    int crossings = 0;

    // Clean Schwarzschild geodesic trace with exact y=0 plane intersection (NO fixed-step smearing!)
    for (int i = 0; i < 72; i++) {
        float r = length(pos);
        minR = min(minR, r);

        if (r < R_HORIZON) {
            hitHorizon = true;
            break;
        }
        if (r > 10.5 && dot(pos, dir) > 0.0) {
            break;
        }

        // Exact gravitational null-geodesic acceleration
        float r5 = r * r * r * r * r + 0.0005;
        vec3 accel = -1.5 * RS * h2 * pos / r5;

        // Larger generous step far away, super tight near photon sphere (zero banding, ultra fast)
        float stepLen = clamp(r * 0.088, 0.028, 0.34);

        vec3 nextDir = normalize(dir + accel * stepLen);
        vec3 nextPos = pos + nextDir * stepLen;

        // Exact equatorial plane crossing detection (y = 0)
        if ((pos.y > 0.0 && nextPos.y <= 0.0) || (pos.y < 0.0 && nextPos.y >= 0.0)) {
            float t = abs(pos.y) / max(abs(pos.y - nextPos.y), 1e-5);
            vec3 hitPos = mix(pos, nextPos, t);
            vec4 sampleCol = evalDiskCrossing(hitPos, nextDir, uTime, diskOut, crossings);
            if (sampleCol.a > 0.002) {
                float transmit = 1.0 - accumAlpha;
                accumColor += sampleCol.rgb * transmit;
                accumAlpha += sampleCol.a * transmit;
                crossings++;
                if (accumAlpha > 0.985 || crossings >= 3) {
                    if (accumAlpha > 0.985) break;
                }
            }
        }

        // Soft wispy volumetric dust haze strictly along the thick front equatorial belt (Interstellar depth!)
        if (abs(pos.y) < 0.28 && r > R_DISK_IN + 0.18 && r < diskOut * 0.96 && pos.z < 0.0) {
            float dustEnv = exp(-pow(pos.y / 0.135, 2.0)) *
                smoothstep(R_DISK_IN + 0.18, R_DISK_IN + 0.85, r) *
                (1.0 - smoothstep(diskOut * 0.52, diskOut * 0.96, r));
            if (dustEnv > 0.012) {
                float angle = atan(pos.z, pos.x) + uTime * 0.34 / max(r, 0.8);
                float cloud = fbm3(vec2(cos(angle) * r * 1.65, sin(angle) * r * 1.65 + pos.y * 5.8));
                float dA = dustEnv * smoothstep(0.22, 0.82, cloud) * stepLen * 1.15 * uZoomed;
                // Dark deep cobalt billowing strata underneath, bright ice-blue crest right along upper equator
                float crest = smoothstep(0.0, 0.075, pos.y + 0.03) * (1.0 - smoothstep(0.075, 0.17, pos.y + 0.03));
                vec3 dustTint = mix(vec3(0.04, 0.10, 0.28), vec3(0.28, 0.64, 1.00), smoothstep(0.42, 0.92, cloud) * 0.58 + crest * 0.72);
                float transmit = 1.0 - accumAlpha;
                accumColor += dustTint * dA * 1.55 * transmit;
                accumAlpha += dA * 1.25 * transmit;
            }
        }

        dir = nextDir;
        pos = nextPos;
    }

    // Razor-thin diamond-cut ice-blue inner critical photon ring (n = infinity) + delicate outer halo
    if (!hitHorizon) {
        // Critical impact distance minR approaches R_PHOTON = 1.5 * RS = 0.63
        float rPhoton = 1.5 * RS;
        float razorRing = exp(-pow((minR - rPhoton - 0.025) * 44.0, 2.0));
        float innerGlow = exp(-pow((minR - rPhoton - 0.075) * 11.0, 2.0));
        float outerHalo = exp(-pow((minR - rPhoton - 0.24) * 3.8, 2.0));

        vec3 ringCol = mix(vec3(0.20, 0.56, 1.0), vec3(0.88, 0.97, 1.0), clamp(razorRing, 0.0, 1.0));
        vec3 haloCol = vec3(0.14, 0.42, 0.96);

        // Front horizontal accretion belt cleanly occludes the photon ring behind it (true Interstellar overlap!)
        float frontOcclusion = 1.0 - smoothstep(0.08, 0.52, accumAlpha);
        float ringGain = (1.0 + uHover * 0.25 + uPulse * 0.4) * frontOcclusion;
        accumColor += (
            ringCol * razorRing * mix(0.82, 1.42, uZoomed) +
            vec3(0.32, 0.70, 1.0) * innerGlow * 0.34 +
            haloCol * outerHalo * 0.28 * uZoomed
        ) * ringGain;

        vec3 stars = sampleStarfield(dir, uStarBoost);
        accumColor += stars * (1.0 - accumAlpha) * smoothstep(rPhoton + 0.02, rPhoton + 0.45, minR);
    }

    vec3 finalRgb = acesFilm(accumColor * mix(1.08, 1.06, uZoomed));
    float luma = dot(finalRgb, vec3(0.299, 0.587, 0.114));
    float finalAlpha = clamp(max(accumAlpha, smoothstep(0.014, 0.26, luma)) * vignette, 0.0, 1.0) * uGlobalAlpha;

    // Pure bottomless velvet #000000 shadow strictly inside the event horizon sphere
    if (hitHorizon) {
        finalAlpha = max(finalAlpha, 0.995 * vignette * uGlobalAlpha);
    }

    gl_FragColor = vec4(finalRgb * vignette * uGlobalAlpha, finalAlpha);
}
`,Ji=[{index:"01",title:"PulseFin Analytics",tags:"Web • Data Viz • Laravel • Motion",metric:"+310% Engagement",metricClass:"text-emerald-300",image:"/images/projects/project-fintech.jpg",alt:"PulseFin Analytics Dashboard",summary:"Real-time portfolio telemetry platform engineered for zero-lag filtering across millions of financial ticks with fluid glassmorphic charts.",highlights:[{label:"Outcome",value:"+310% Engagement"},{label:"Latency",value:"< 120ms Queries"},{label:"Stack",value:"Laravel • Vite • WebGL"}]},{index:"02",title:"Aether Cloud Console",tags:"Systems • UI/UX • Architecture • API",metric:"350ms Load Time",metricClass:"text-cyan-300",image:"/images/projects/project-cloud.jpg",alt:"Aether Cloud Console Architecture",summary:"Unified observability and deployment console translating multi-region cluster metrics into crisp visual status pipelines and rapid actions.",highlights:[{label:"Speed",value:"350ms Load Time"},{label:"Uptime",value:"99.98% SLA"},{label:"Stack",value:"APIs • MySQL • Tailwind"}]},{index:"03",title:"Veloce Commerce",tags:"E-Commerce • Checkout • Speed • SEO",metric:"4.8% Checkout Rate",metricClass:"text-amber-300",image:"/images/projects/project-commerce.jpg",alt:"Veloce Commerce Storefront",summary:"High-velocity luxury storefront engineered for instant product transitions, streamlined one-page checkout, and top Core Web Vitals scores.",highlights:[{label:"Conversion",value:"4.8% Checkout Rate"},{label:"Performance",value:"98 Lighthouse"},{label:"Stack",value:"Blade • Vite • GSAP"}]},{index:"04",title:"Nexus AI Ops",tags:"Automation • Pipeline • Full-Stack",metric:"-64% Manual Ops",metricClass:"text-indigo-300",image:"/images/projects/project-ai-ops.jpg",alt:"Nexus AI Operations Pipeline",summary:"Automated operations hub orchestrating ingestion webhooks, human-in-the-loop approvals, and live anomaly alerts inside one calm interface.",highlights:[{label:"Efficiency",value:"-64% Manual Ops"},{label:"Throughput",value:"18k Jobs / hr"},{label:"Stack",value:"Queues • REST • Motion"}]}];function Ow(){const i=document.getElementById("cosmic-blackhole"),e=document.getElementById("hero-section"),t=document.getElementById("hero-copy-wrap"),n=document.getElementById("hero-stack-wrap"),r=document.getElementById("hero-blackhole-anchor"),s=document.getElementById("work"),o=document.getElementById("work-pin-stage"),a=document.getElementById("work-orbital-stage"),l=document.getElementById("horizon-flow-wrap")||document.getElementById("services"),c=Array.from(document.querySelectorAll("[data-orbit-card]")),u=document.getElementById("orbit-active-index"),h=document.getElementById("project-expand-modal");h&&h.parentElement!==document.body&&document.body.appendChild(h);const d=document.getElementById("project-modal-backdrop"),f=document.getElementById("project-modal-card"),_=document.getElementById("project-modal-image"),g=document.getElementById("project-modal-index"),m=document.getElementById("project-modal-metric"),p=document.getElementById("project-modal-tags"),x=document.getElementById("project-modal-title"),y=document.getElementById("project-modal-summary"),S=document.getElementById("project-modal-highlights"),w=document.getElementById("project-modal-close"),T=document.getElementById("project-modal-prev"),v=document.getElementById("project-modal-next");if(!i)return;const E=window.matchMedia("(prefers-reduced-motion: reduce)").matches,P=()=>window.innerWidth>=768;let R;try{R=new Dw({canvas:i,alpha:!0,antialias:!1,powerPreference:"high-performance"})}catch{return}let I=1.25,N=0;const X=()=>{R.setPixelRatio(Math.min(window.devicePixelRatio||1,I))};X();const L=new xM,H=new F_(-1,1,1,-1,0,1),k={uResolution:{value:new ot(1440,900)},uCenter:{value:new ot(.72,.5)},uTime:{value:0},uTilt:{value:new ot(-.32,.17)},uPointer:{value:new ot(0,0)},uHover:{value:0},uPulse:{value:0},uScale:{value:2},uStarBoost:{value:1},uZoomed:{value:0},uGlobalAlpha:{value:1}},U=new Br({vertexShader:Iw,fragmentShader:Nw,uniforms:k,transparent:!0,depthTest:!1,depthWrite:!1});L.add(new Fr(new Sa(2,2),U));function ne(){const Se=window.innerWidth||1440,oe=window.innerHeight||900;if(!r)return{cx:.72,cy:.5,scale:2.1};const We=r.getBoundingClientRect(),De=We.top+window.scrollY,He=(We.left+We.width*.5)/Se,A=1-(De+We.height*.5)/oe,M=P()?Math.min(We.width*.92,We.height):Math.min(We.width*.88,We.height*.92),z=1.06*(oe/Math.max(M,240));return{cx:He,cy:A,scale:z}}let V=ne();const C={zoomProgress:0};let J=0,_e=-1,Ne=!1,$=0,pe=99999;const ae=()=>{l&&(pe=l.getBoundingClientRect().top+window.scrollY)};function Me(Se){u&&(u.textContent=`0${Se+1}`)}function fe(Se){if(!h||!Ji[Se])return;const oe=Ji[Se];_e=Se,_&&(_.src=oe.image,_.alt=oe.alt),g&&(g.textContent=`${oe.index} / 0${Ji.length}`),m&&(m.textContent=oe.metric,m.className=`glass-pill px-3 py-1 rounded-full font-mono text-[11px] ${oe.metricClass}`),p&&(p.textContent=oe.tags),x&&(x.textContent=oe.title),y&&(y.textContent=oe.summary),S&&(S.innerHTML=oe.highlights.map(We=>`
                    <div class="rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-2.5">
                        <div class="font-mono text-[10px] uppercase tracking-wider text-slate-500">${We.label}</div>
                        <div class="font-mono text-xs font-semibold text-white mt-0.5">${We.value}</div>
                    </div>`).join("")),h.classList.remove("hidden"),h.setAttribute("aria-hidden","false"),document.body.style.overflow="hidden",d&&(d.style.opacity="1"),f&&(f.style.opacity="1",f.style.transform="translateY(0) scale(1)")}function Oe(){!h||_e===-1||(_e=-1,d&&(d.style.opacity="0"),f&&(f.style.opacity="0",f.style.transform="translateY(12px) scale(0.97)"),h.classList.add("hidden"),h.setAttribute("aria-hidden","true"),document.body.style.overflow="")}w&&w.addEventListener("click",Oe),d&&d.addEventListener("click",Oe),T&&T.addEventListener("click",()=>{fe((_e-1+Ji.length)%Ji.length)}),v&&v.addEventListener("click",()=>{fe((_e+1)%Ji.length)}),window.addEventListener("keydown",Se=>{_e!==-1&&(Se.key==="Escape"&&Oe(),Se.key==="ArrowLeft"&&fe((_e-1+Ji.length)%Ji.length),Se.key==="ArrowRight"&&fe((_e+1)%Ji.length))});function it(Se){if(!c.length||!a)return;if(!P()){c.forEach(Q=>{Q.style.transform="",Q.style.opacity="",Q.style.zIndex="",Q.style.pointerEvents=""});return}const oe=window.innerHeight||900,We=a.clientWidth||1200,De=a.clientHeight||oe,He=Math.min(We*.435,550),A=Math.min(De*.255,oe<720?155:228),M=oe<720?38:34;let z=-2,le=0;c.forEach((Q,de)=>{const ge=Se+de*(Math.PI*.5),W=Math.sin(ge),j=Math.cos(ge);j>z&&(z=j,le=de);const he=W*He,D=j*A+M,te=Ot.clamp((.3-Math.abs(W))/.16,0,1)*Ot.clamp((-j-.1)/.32,0,1),Z=(j+1)*.5,ve=.68+Z*.32,ue=(.48+Z*.52)*(1-te*.94),xe=Math.round(14+Z*26);Q.style.transform=`translate(-50%, -50%) translate3d(${he.toFixed(1)}px, ${D.toFixed(1)}px, 0) scale(${ve.toFixed(3)})`,Q.style.opacity=ue.toFixed(3),Q.style.zIndex=String(xe),Q.style.pointerEvents=ue>.25?"auto":"none";const ce=Q.querySelector("[data-orbit-frame]");if(ce){const me=j>.72;ce.classList.toggle("border-sky-400/55",me),ce.classList.toggle("border-white/[0.12]",!me),ce.classList.toggle("shadow-[0_24px_60px_rgba(0,0,0,0.92),0_0_24px_rgba(56,189,248,0.22)]",me)}}),le!==J&&(J=le,Me(le))}function Le(){Ke.getAll().forEach(Se=>{var oe,We;(We=(oe=Se.vars)==null?void 0:oe.id)!=null&&We.startsWith("cosmic-")&&Se.kill()}),[t,n,o].forEach(Se=>{Se&&(Se.style.opacity="",Se.style.transform="",Se.style.pointerEvents="")}),!(!e||!s||!o)&&(P()?(o.classList.add("is-orbital-active"),t&&fn.to(t,{opacity:0,y:-26,ease:"sine.inOut",scrollTrigger:{id:"cosmic-hero-copy",trigger:e,start:"top top",end:"bottom 34%",scrub:.55}}),n&&fn.to(n,{opacity:0,y:-16,ease:"sine.inOut",scrollTrigger:{id:"cosmic-hero-stack",trigger:e,start:"top top",end:"bottom 44%",scrub:.5}}),fn.to(C,{zoomProgress:1,ease:"sine.inOut",scrollTrigger:{id:"cosmic-zoom",trigger:e,start:"top top",endTrigger:s,end:"top top",scrub:.65}}),fn.fromTo(o,{opacity:0,y:16},{opacity:1,y:0,ease:"sine.out",scrollTrigger:{id:"cosmic-work-enter",trigger:s,start:"top 62%",end:"top 8%",scrub:.5}}),it($)):(o.classList.remove("is-orbital-active"),fn.to(C,{zoomProgress:1,ease:"sine.inOut",scrollTrigger:{id:"cosmic-zoom-mobile",trigger:e,start:"top top",endTrigger:s,end:"top 52%",scrub:.55}}),it(0)),Ke.refresh(),ae())}document.querySelectorAll('a[href="#work"]').forEach(Se=>{Se.addEventListener("click",oe=>{s&&P()&&(oe.preventDefault(),s.scrollIntoView({behavior:"smooth",block:"start"}))})}),c.forEach((Se,oe)=>{Se.addEventListener("pointerenter",()=>{Ne=!0}),Se.addEventListener("pointerleave",()=>{Ne=!1}),Se.addEventListener("click",We=>{We.preventDefault(),fe(oe)})});let Ve=P();function Ue(){const Se=window.innerWidth||1440,oe=window.innerHeight||900;X(),R.setSize(Se,oe,!1);const We=new ot;R.getDrawingBufferSize(We),k.uResolution.value.copy(We);const De=P();De!==Ve&&(Ve=De,C.zoomProgress=0,Le()),it($),Ke.refresh(),ae(),V=ne()}Le(),Ue(),window.addEventListener("resize",Ue),setTimeout(()=>{V=ne(),ae()},800);const Re={nx:0,ny:0,hovered:!1};let qe=!1,Te=0,q=0,Xe=0,pt=0,ht=-.32,Qe=.17,_t=0,Ct=0;r&&(r.addEventListener("pointerenter",()=>{Re.hovered=!0}),r.addEventListener("pointerleave",()=>{Re.hovered=!1,qe=!1,r.classList.remove("cursor-grabbing")}),r.addEventListener("pointerdown",Se=>{qe=!0,Te=Se.clientX,q=Se.clientY,Ct=1,r.classList.add("cursor-grabbing")})),window.addEventListener("pointerup",()=>{qe&&(qe=!1,r&&r.classList.remove("cursor-grabbing"))}),window.addEventListener("pointermove",Se=>{const oe=window.innerWidth||1440,We=window.innerHeight||900;if(Re.nx=Ot.clamp(Se.clientX/oe*2-1,-1,1),Re.ny=Ot.clamp(-(Se.clientY/We*2-1),-1,1),qe){const De=Se.clientX-Te,He=Se.clientY-q;Te=Se.clientX,q=Se.clientY,Xe=De*.0055,pt=He*.0045,ht+=Xe,Qe=Ot.clamp(Qe+pt,-.75,.75)}},{passive:!0});let F=performance.now(),rt=0;function at(Se=performance.now()){if(requestAnimationFrame(at),document.hidden||_e!==-1){F=Se;return}const oe=window.innerHeight||900,We=window.innerWidth||1440,De=pe-window.scrollY,He=Ot.clamp((oe*.94-De)/(oe*.5),0,1);let A=1-Ot.smoothstep(He,0,.95);if(!P()&&s){const ie=s.getBoundingClientRect().top,re=Ot.clamp((oe*.42-ie)/(oe*.36),0,1);A*=1-Ot.smoothstep(re,0,1)*.85}if(A<=.004){k.uGlobalAlpha.value>0&&(k.uGlobalAlpha.value=0,R.clear()),F=Se;return}const M=(Se-F)/1e3,z=Math.min(M,.05);if(F=Se,M>.044&&M<.5&&I>.92){if(N++,N>20){I=.92,N=0,X(),R.setSize(window.innerWidth||1440,oe,!1);const ie=new ot;R.getDrawingBufferSize(ie),k.uResolution.value.copy(ie)}}else N=Math.max(0,N-1);rt+=z*(E?.25:1),P()&&!Ne&&($+=z*(E?.035:.16),C.zoomProgress>.3&&it($)),_t=Ot.lerp(_t,Re.hovered?1:0,.07),Ct=Math.max(0,Ct-z*.95),qe||(ht+=Xe,Qe=Ot.clamp(Ot.lerp(Qe,.17,.012)+pt,-.75,.75),Xe*=.92,pt*=.92);const Q=C.zoomProgress,de=V,ge=Ot.lerp(de.cx,.5,Q),W=P()?.5:.46,j=Ot.lerp(de.cy,W,Q),he=Math.max(1.35,1.08/Math.max(We/Math.max(oe,1),.42)),D=P()?oe<720?1:.93:he,te=Ot.lerp(de.scale,D,Q)*(1-He*.26),Z=ht+Re.nx*.26+Math.sin(rt*.28)*.05,ve=Ot.clamp(Qe-Re.ny*.15+Math.cos(rt*.34)*.02,-.78,.78),ue=Re.nx*.07+Math.sin(rt*.16)*.02,xe=Ot.clamp(.028-Re.ny*.026,-.01,.08),ce=Ot.lerp(Z,ue,Q),me=Ot.lerp(ve,xe,Q);k.uTime.value=rt,k.uCenter.value.set(ge,j),k.uScale.value=te,k.uZoomed.value=Q,k.uStarBoost.value=1+Q*1.15,k.uGlobalAlpha.value=A,k.uTilt.value.x=Ot.lerp(k.uTilt.value.x,ce,.09),k.uTilt.value.y=Ot.lerp(k.uTilt.value.y,me,.09),k.uPointer.value.x=Ot.lerp(k.uPointer.value.x,Re.nx,.08),k.uPointer.value.y=Ot.lerp(k.uPointer.value.y,Re.ny,.08),k.uHover.value=_t,k.uPulse.value=Ct,R.render(L,H)}k.uCenter.value.set(V.cx,V.cy),k.uScale.value=V.scale,Me(0),it(0),requestAnimationFrame(at)}document.addEventListener("DOMContentLoaded",Ow);function Uw(){const i=document.getElementById("horizon-flow-wrap");if(!i)return;const e=window.matchMedia("(prefers-reduced-motion: reduce)").matches,t=Array.from(i.querySelectorAll(".horizon-section"));if(!t.length)return;if(e){t.forEach(r=>r.classList.add("is-horizon-lit"));return}const n=()=>{const r=window.innerHeight||900;t.forEach(s=>{const o=s.getBoundingClientRect();s.classList.toggle("is-horizon-lit",o.top<r*.94)})};n(),window.addEventListener("scroll",n,{passive:!0}),window.addEventListener("resize",n)}document.addEventListener("DOMContentLoaded",Uw);
