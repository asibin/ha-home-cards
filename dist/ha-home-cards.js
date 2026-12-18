var gt=globalThis,ft=gt.ShadowRoot&&(gt.ShadyCSS===void 0||gt.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Tt=Symbol(),Ae=new WeakMap,st=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==Tt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(ft&&t===void 0){let i=e!==void 0&&e.length===1;i&&(t=Ae.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&Ae.set(e,t))}return t}toString(){return this.cssText}},Se=s=>new st(typeof s=="string"?s:s+"",void 0,Tt),f=(s,...t)=>{let e=s.length===1?s[0]:t.reduce((i,n,r)=>i+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(n)+s[r+1],s[0]);return new st(e,s,Tt)},Ce=(s,t)=>{if(ft)s.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let i=document.createElement("style"),n=gt.litNonce;n!==void 0&&i.setAttribute("nonce",n),i.textContent=e.cssText,s.appendChild(i)}},Pt=ft?s=>s:s=>s instanceof CSSStyleSheet?(t=>{let e="";for(let i of t.cssRules)e+=i.cssText;return Se(e)})(s):s;var{is:Ei,defineProperty:Ai,getOwnPropertyDescriptor:Si,getOwnPropertyNames:Ci,getOwnPropertySymbols:Mi,getPrototypeOf:Ri}=Object,bt=globalThis,Me=bt.trustedTypes,Ti=Me?Me.emptyScript:"",Pi=bt.reactiveElementPolyfillSupport,rt=(s,t)=>s,Ot={toAttribute(s,t){switch(t){case Boolean:s=s?Ti:null;break;case Object:case Array:s=s==null?s:JSON.stringify(s)}return s},fromAttribute(s,t){let e=s;switch(t){case Boolean:e=s!==null;break;case Number:e=s===null?null:Number(s);break;case Object:case Array:try{e=JSON.parse(s)}catch{e=null}}return e}},Te=(s,t)=>!Ei(s,t),Re={attribute:!0,type:String,converter:Ot,reflect:!1,useDefault:!1,hasChanged:Te};Symbol.metadata??=Symbol("metadata"),bt.litPropertyMetadata??=new WeakMap;var N=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=Re){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let i=Symbol(),n=this.getPropertyDescriptor(t,i,e);n!==void 0&&Ai(this.prototype,t,n)}}static getPropertyDescriptor(t,e,i){let{get:n,set:r}=Si(this.prototype,t)??{get(){return this[e]},set(a){this[e]=a}};return{get:n,set(a){let l=n?.call(this);r?.call(this,a),this.requestUpdate(t,l,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??Re}static _$Ei(){if(this.hasOwnProperty(rt("elementProperties")))return;let t=Ri(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(rt("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(rt("properties"))){let e=this.properties,i=[...Ci(e),...Mi(e)];for(let n of i)this.createProperty(n,e[n])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[i,n]of e)this.elementProperties.set(i,n)}this._$Eh=new Map;for(let[e,i]of this.elementProperties){let n=this._$Eu(e,i);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let i=new Set(t.flat(1/0).reverse());for(let n of i)e.unshift(Pt(n))}else t!==void 0&&e.push(Pt(t));return e}static _$Eu(t,e){let i=e.attribute;return i===!1?void 0:typeof i=="string"?i:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Ce(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){let i=this.constructor.elementProperties.get(t),n=this.constructor._$Eu(t,i);if(n!==void 0&&i.reflect===!0){let r=(i.converter?.toAttribute!==void 0?i.converter:Ot).toAttribute(e,i.type);this._$Em=t,r==null?this.removeAttribute(n):this.setAttribute(n,r),this._$Em=null}}_$AK(t,e){let i=this.constructor,n=i._$Eh.get(t);if(n!==void 0&&this._$Em!==n){let r=i.getPropertyOptions(n),a=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:Ot;this._$Em=n;let l=a.fromAttribute(e,r.type);this[n]=l??this._$Ej?.get(n)??l,this._$Em=null}}requestUpdate(t,e,i,n=!1,r){if(t!==void 0){let a=this.constructor;if(n===!1&&(r=this[t]),i??=a.getPropertyOptions(t),!((i.hasChanged??Te)(r,e)||i.useDefault&&i.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(a._$Eu(t,i))))return;this.C(t,e,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:n,wrapped:r},a){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,a??e??this[t]),r!==!0||a!==void 0)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),n===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[n,r]of this._$Ep)this[n]=r;this._$Ep=void 0}let i=this.constructor.elementProperties;if(i.size>0)for(let[n,r]of i){let{wrapped:a}=r,l=this[n];a!==!0||this._$AL.has(n)||l===void 0||this.C(n,void 0,r,l)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(i=>i.hostUpdate?.()),this.update(e)):this._$EM()}catch(i){throw t=!1,this._$EM(),i}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};N.elementStyles=[],N.shadowRootOptions={mode:"open"},N[rt("elementProperties")]=new Map,N[rt("finalized")]=new Map,Pi?.({ReactiveElement:N}),(bt.reactiveElementVersions??=[]).push("2.1.2");var jt=globalThis,Pe=s=>s,vt=jt.trustedTypes,Oe=vt?vt.createPolicy("lit-html",{createHTML:s=>s}):void 0,ze="$lit$",U=`lit$${Math.random().toFixed(9).slice(2)}$`,je="?"+U,Oi=`<${je}>`,V=document,ot=()=>V.createComment(""),lt=s=>s===null||typeof s!="object"&&typeof s!="function",It=Array.isArray,Hi=s=>It(s)||typeof s?.[Symbol.iterator]=="function",Ht=`[ 	
\f\r]`,at=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,He=/-->/g,Ne=/>/g,I=RegExp(`>|${Ht}(?:([^\\s"'>=/]+)(${Ht}*=${Ht}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Le=/'/g,De=/"/g,Ie=/^(?:script|style|textarea|title)$/i,Ft=s=>(t,...e)=>({_$litType$:s,strings:t,values:e}),c=Ft(1),M=Ft(2),cn=Ft(3),B=Symbol.for("lit-noChange"),p=Symbol.for("lit-nothing"),Ue=new WeakMap,F=V.createTreeWalker(V,129);function Fe(s,t){if(!It(s)||!s.hasOwnProperty("raw"))throw Error("invalid template strings array");return Oe!==void 0?Oe.createHTML(t):t}var Ni=(s,t)=>{let e=s.length-1,i=[],n,r=t===2?"<svg>":t===3?"<math>":"",a=at;for(let l=0;l<e;l++){let o=s[l],h,d,u=-1,m=0;for(;m<o.length&&(a.lastIndex=m,d=a.exec(o),d!==null);)m=a.lastIndex,a===at?d[1]==="!--"?a=He:d[1]!==void 0?a=Ne:d[2]!==void 0?(Ie.test(d[2])&&(n=RegExp("</"+d[2],"g")),a=I):d[3]!==void 0&&(a=I):a===I?d[0]===">"?(a=n??at,u=-1):d[1]===void 0?u=-2:(u=a.lastIndex-d[2].length,h=d[1],a=d[3]===void 0?I:d[3]==='"'?De:Le):a===De||a===Le?a=I:a===He||a===Ne?a=at:(a=I,n=void 0);let v=a===I&&s[l+1].startsWith("/>")?" ":"";r+=a===at?o+Oi:u>=0?(i.push(h),o.slice(0,u)+ze+o.slice(u)+U+v):o+U+(u===-2?l:v)}return[Fe(s,r+(s[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),i]},ct=class s{constructor({strings:t,_$litType$:e},i){let n;this.parts=[];let r=0,a=0,l=t.length-1,o=this.parts,[h,d]=Ni(t,e);if(this.el=s.createElement(h,i),F.currentNode=this.el.content,e===2||e===3){let u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(n=F.nextNode())!==null&&o.length<l;){if(n.nodeType===1){if(n.hasAttributes())for(let u of n.getAttributeNames())if(u.endsWith(ze)){let m=d[a++],v=n.getAttribute(u).split(U),g=/([.?@])?(.*)/.exec(m);o.push({type:1,index:r,name:g[2],strings:v,ctor:g[1]==="."?Lt:g[1]==="?"?Dt:g[1]==="@"?Ut:J}),n.removeAttribute(u)}else u.startsWith(U)&&(o.push({type:6,index:r}),n.removeAttribute(u));if(Ie.test(n.tagName)){let u=n.textContent.split(U),m=u.length-1;if(m>0){n.textContent=vt?vt.emptyScript:"";for(let v=0;v<m;v++)n.append(u[v],ot()),F.nextNode(),o.push({type:2,index:++r});n.append(u[m],ot())}}}else if(n.nodeType===8)if(n.data===je)o.push({type:2,index:r});else{let u=-1;for(;(u=n.data.indexOf(U,u+1))!==-1;)o.push({type:7,index:r}),u+=U.length-1}r++}}static createElement(t,e){let i=V.createElement("template");return i.innerHTML=t,i}};function G(s,t,e=s,i){if(t===B)return t;let n=i!==void 0?e._$Co?.[i]:e._$Cl,r=lt(t)?void 0:t._$litDirective$;return n?.constructor!==r&&(n?._$AO?.(!1),r===void 0?n=void 0:(n=new r(s),n._$AT(s,e,i)),i!==void 0?(e._$Co??=[])[i]=n:e._$Cl=n),n!==void 0&&(t=G(s,n._$AS(s,t.values),n,i)),t}var Nt=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:i}=this._$AD,n=(t?.creationScope??V).importNode(e,!0);F.currentNode=n;let r=F.nextNode(),a=0,l=0,o=i[0];for(;o!==void 0;){if(a===o.index){let h;o.type===2?h=new ht(r,r.nextSibling,this,t):o.type===1?h=new o.ctor(r,o.name,o.strings,this,t):o.type===6&&(h=new zt(r,this,t)),this._$AV.push(h),o=i[++l]}a!==o?.index&&(r=F.nextNode(),a++)}return F.currentNode=V,n}p(t){let e=0;for(let i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}},ht=class s{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,n){this.type=2,this._$AH=p,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=G(this,t,e),lt(t)?t===p||t==null||t===""?(this._$AH!==p&&this._$AR(),this._$AH=p):t!==this._$AH&&t!==B&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Hi(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==p&&lt(this._$AH)?this._$AA.nextSibling.data=t:this.T(V.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:i}=t,n=typeof i=="number"?this._$AC(t):(i.el===void 0&&(i.el=ct.createElement(Fe(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===n)this._$AH.p(e);else{let r=new Nt(n,this),a=r.u(this.options);r.p(e),this.T(a),this._$AH=r}}_$AC(t){let e=Ue.get(t.strings);return e===void 0&&Ue.set(t.strings,e=new ct(t)),e}k(t){It(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,i,n=0;for(let r of t)n===e.length?e.push(i=new s(this.O(ot()),this.O(ot()),this,this.options)):i=e[n],i._$AI(r),n++;n<e.length&&(this._$AR(i&&i._$AB.nextSibling,n),e.length=n)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let i=Pe(t).nextSibling;Pe(t).remove(),t=i}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},J=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,n,r){this.type=1,this._$AH=p,this._$AN=void 0,this.element=t,this.name=e,this._$AM=n,this.options=r,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=p}_$AI(t,e=this,i,n){let r=this.strings,a=!1;if(r===void 0)t=G(this,t,e,0),a=!lt(t)||t!==this._$AH&&t!==B,a&&(this._$AH=t);else{let l=t,o,h;for(t=r[0],o=0;o<r.length-1;o++)h=G(this,l[i+o],e,o),h===B&&(h=this._$AH[o]),a||=!lt(h)||h!==this._$AH[o],h===p?t=p:t!==p&&(t+=(h??"")+r[o+1]),this._$AH[o]=h}a&&!n&&this.j(t)}j(t){t===p?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},Lt=class extends J{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===p?void 0:t}},Dt=class extends J{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==p)}},Ut=class extends J{constructor(t,e,i,n,r){super(t,e,i,n,r),this.type=5}_$AI(t,e=this){if((t=G(this,t,e,0)??p)===B)return;let i=this._$AH,n=t===p&&i!==p||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,r=t!==p&&(i===p||n);n&&this.element.removeEventListener(this.name,this,i),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},zt=class{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){G(this,t)}};var Li=jt.litHtmlPolyfillSupport;Li?.(ct,ht),(jt.litHtmlVersions??=[]).push("3.3.3");var Ve=(s,t,e)=>{let i=e?.renderBefore??t,n=i._$litPart$;if(n===void 0){let r=e?.renderBefore??null;i._$litPart$=n=new ht(t.insertBefore(ot(),r),r,void 0,e??{})}return n._$AI(s),n};var Vt=globalThis,w=class extends N{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Ve(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return B}};w._$litElement$=!0,w.finalized=!0,Vt.litElementHydrateSupport?.({LitElement:w});var Di=Vt.litElementPolyfillSupport;Di?.({LitElement:w});(Vt.litElementVersions??=[]).push("4.2.2");function xt(s,t){let e=0,i=0,n=null,r="cancel",a,l=()=>{a&&clearTimeout(a),a=void 0},o=g=>{g.button!==0||n!==null||g.target.closest("[data-no-gesture]")||(n=g.pointerId,e=g.clientX,i=g.clientY,r="pending",l(),t.hold&&(a=setTimeout(()=>{r==="pending"&&(r="held",t.hold())},520)))},h=g=>{if(g.pointerId!==n)return;let Y=g.clientX-e,Ee=g.clientY-i;if(r==="pending"){if(Math.abs(Ee)>10&&Math.abs(Ee)>Math.abs(Y)){r="cancel",l();return}if(Math.abs(Y)>8&&t.drag&&(t.dragStart?.()??!0)){r="drag",l();try{s.setPointerCapture(g.pointerId)}catch{}}else Math.abs(Y)>8&&(r="cancel",l())}r==="drag"&&(g.preventDefault(),t.drag(Y,s.getBoundingClientRect().width))},d=g=>{g.pointerId===n&&(l(),r==="pending"?t.tap?.():r==="drag"&&t.dragEnd?.(),r="cancel",n=null)},u=g=>{g.pointerId===n&&(l(),r==="drag"&&t.dragEnd?.(),r="cancel",n=null)},m=g=>{(g.key==="Enter"||g.key===" ")&&(g.preventDefault(),t.tap?.())},v=g=>g.preventDefault();return s.addEventListener("pointerdown",o),s.addEventListener("pointermove",h),s.addEventListener("pointerup",d),s.addEventListener("pointercancel",u),s.addEventListener("keydown",m),s.addEventListener("contextmenu",v),()=>{l(),s.removeEventListener("pointerdown",o),s.removeEventListener("pointermove",h),s.removeEventListener("pointerup",d),s.removeEventListener("pointercancel",u),s.removeEventListener("keydown",m),s.removeEventListener("contextmenu",v)}}var Ui=new Set(["unavailable","unknown"]);function _(s){return!!s&&!Ui.has(s.state)}function Bt(s,t,e={}){s.dispatchEvent(new CustomEvent(t,{detail:e,bubbles:!0,composed:!0}))}function yt(){return document.querySelector("home-assistant")}function k(s){let t=yt();t&&Bt(t,"hass-more-info",{entityId:s})}function zi(s){history.pushState(null,"",s),Bt(window,"location-changed",{replace:!1})}function b(s="light"){let t=yt();t&&Bt(t,"haptic",s),s!=="selection"&&navigator.vibrate?.(8)}async function $t(s,t,e){if(!(!t||t.action==="none"))switch(t.action){case"toggle":{let i=t.entity??e;i&&await s.callService("homeassistant","toggle",{entity_id:i});return}case"more-info":{let i=t.entity??e;i&&k(i);return}case"navigate":zi(t.navigation_path);return;case"url":window.open(t.url_path,"_blank");return;case"perform-action":case"call-service":{let i=t.perform_action??t.service;if(!i)return;let[n,r]=i.split(".",2);await s.callService(n,r,t.data??{},t.target);return}}}function Be(){let s=document.querySelector("home-assistant");return s=s?.shadowRoot?.querySelector("home-assistant-main"),s=s?.shadowRoot,s=s?.querySelector("ha-drawer partial-panel-resolver, app-drawer-layout partial-panel-resolver"),s=s?.shadowRoot||s,s=s?.querySelector("ha-panel-lovelace"),s=s?.shadowRoot?.querySelector("hui-root"),s?.lovelace??null}function dt(s,t){if(s.formatEntityState)return s.formatEntityState(t);let e=t.attributes.unit_of_measurement;return e?`${t.state} ${e}`:t.state}function We(s){if(!_(s))return;let t=Number(s.state);return Number.isFinite(t)?t:void 0}function ji(s){let t=s.locale.time_format;if(t==="24")return!1;if(t==="12")return!0}function L(s,t){return t.toLocaleTimeString(s.locale.language,{hour:"numeric",minute:"2-digit",hour12:ji(s)})}function wt(s,t){let e=t?.attributes.entity_picture;if(e)return e.startsWith("/")?s.hassUrl(e):e}var Wt={"clear-night":"mdi:weather-night",cloudy:"mdi:weather-cloudy",exceptional:"mdi:alert-circle-outline",fog:"mdi:weather-fog",hail:"mdi:weather-hail",lightning:"mdi:weather-lightning","lightning-rainy":"mdi:weather-lightning-rainy",partlycloudy:"mdi:weather-partly-cloudy",pouring:"mdi:weather-pouring",rainy:"mdi:weather-rainy",snowy:"mdi:weather-snowy","snowy-rainy":"mdi:weather-snowy-rainy",sunny:"mdi:weather-sunny",windy:"mdi:weather-windy","windy-variant":"mdi:weather-windy-variant"},qe={"clear-night":"Clear",cloudy:"Cloudy",exceptional:"Exceptional",fog:"Fog",hail:"Hail",lightning:"Thunderstorms","lightning-rainy":"Thunderstorms",partlycloudy:"Partly cloudy",pouring:"Heavy rain",rainy:"Rain",snowy:"Snow","snowy-rainy":"Sleet",sunny:"Sunny",windy:"Windy","windy-variant":"Windy"};var qt=new Set(["unavailable","unknown"]),pt=s=>!!s&&!qt.has(s.state);function O(s){let t={...s.media_cards??{}},e=(s.media??[]).map(i=>typeof i=="string"?i:(i.card&&(t[i.entity]=i.card),i.entity));return{...s,media:e,media_cards:t}}var x=s=>s===void 0?[]:Array.isArray(s)?s:[s];function P(s,t){for(let e of x(t)){let i=s[e];if(pt(i)&&Number.isFinite(Number(i.state)))return i}}var Ii=s=>s?.state==="on",Fi=s=>s?.state==="on",Vi=new Set(["playing","on","buffering"]),Bi=s=>!!s&&Vi.has(s.state),Wi=s=>pt(s)&&s.state!=="off";function z(s,t){let e=P(s,t.temperature),i=P(s,t.humidity),n=(t.lights??[]).filter(o=>s[o]),r=O(t).media.filter(o=>Bi(s[o])),a=r.length?r.some(o=>s[o].state==="playing")?"Playing":r.some(o=>["tv","receiver"].includes(s[o].attributes.device_class))?"TV on":"On":void 0,l=[...n,...t.openings??[],...x(t.temperature).slice(0,1),...x(t.humidity).slice(0,1)];return{temperature:e?Number(e.state):void 0,humidity:i?Number(i.state):void 0,lights:n,lightsOn:n.filter(o=>Ii(s[o])),open:(t.openings??[]).filter(o=>Fi(s[o])),media:r,mediaLabel:a,climate:(t.climate??[]).filter(o=>Wi(s[o])),offline:l.filter(o=>s[o]&&qt.has(s[o].state))}}function kt(s,t){let e=[];return s.climate.length&&t&&e.push(t(s.climate[0])),s.lightsOn.length&&e.push(s.lightsOn.length===s.lights.length&&s.lights.length>1?"All lights on":`${s.lightsOn.length} light${s.lightsOn.length>1?"s":""} on`),s.open.length&&e.push(`${s.open.length} open`),s.media.length&&e.push(s.mediaLabel??"Playing"),e.join(" \xB7 ")}function Z(s,t){let e={lightsOn:[],lightsOnCount:0,climateOn:[],open:[],media:[],playing:[],offline:[]},i=[],n=new Set;for(let r of t){let a=z(s,r),l=a.lightsOn.filter(o=>!n.has(o));l.forEach(o=>n.add(o)),l.length&&e.lightsOn.push({room:r,ids:l}),e.lightsOnCount+=l.length,a.temperature!==void 0&&i.push(a.temperature),e.climateOn.push(...a.climate),e.open.push(...a.open),e.media.push(...a.media.filter(o=>!e.media.includes(o))),e.offline.push(...a.offline.filter(o=>!e.offline.includes(o)))}return e.playing=e.media.filter(r=>s[r].state==="playing"),i.length&&(e.tempMin=Math.min(...i),e.tempMax=Math.max(...i)),e}var Ke={critical:0,warning:1,active:2,info:3};function _t(s,t){return s[t]?.attributes.friendly_name??t}function W(s){return s.replace(/^(Door\/Window Sensor|Water Leakage Sensor|Temp & Humidity|Power Plug)\s*-?\s*/i,"").replace(/\s+(Opening|Moisture)$/i,"").trim()}function qi(s,t,e){if(t.end){let i=s[t.end];if(pt(i)){let n=new Date(i.state);if(!Number.isNaN(n.getTime())&&n>e)return n}}if(t.remaining){let i=s[t.remaining],n=pt(i)?Number(i.state):NaN;if(Number.isFinite(n)&&n>0)return new Date(e.getTime()+n*6e4)}}function Xe(s,t,e=new Date){let i=[];return t.forEach((n,r)=>{let a=`${n.type}-${r}`;switch(n.type){case"any_on":{let l=(n.entities??[]).filter(o=>s[o]?.state==="on");if(!l.length)return;i.push({key:a,title:n.name??"Alert",message:n.message??l.map(o=>W(_t(s,o))).join(", "),icon:n.icon??"mdi:alert",severity:n.severity??"critical",entities:l,entity:l[0],tap:n.tap});return}case"state":{let l=n.entity?s[n.entity]:void 0;if(!l||!x(n.state??"on").includes(l.state))return;let o=n.progress?Number(s[n.progress]?.state):NaN;i.push({key:a,title:n.name??_t(s,n.entity),message:n.message,icon:n.icon??"mdi:information",severity:n.severity??"active",entity:n.entity,progress:Number.isFinite(o)?Math.max(0,Math.min(100,o)):void 0,endsAt:qi(s,n,e),tap:n.tap,dismiss:n.dismiss});return}case"battery":{let l=n.threshold??15,o=Object.values(s).filter(h=>{if(h.attributes.device_class!=="battery")return!1;if(h.entity_id.startsWith("binary_sensor."))return h.state==="on";if(!h.entity_id.startsWith("sensor.")||!pt(h))return!1;let d=Number(h.state);return Number.isFinite(d)&&d<=l});if(!o.length)return;o.sort((h,d)=>Number(h.state)-Number(d.state)),i.push({key:a,title:n.name??(o.length===1?"Low battery":`${o.length} low batteries`),message:o.slice(0,3).map(h=>`${W(_t(s,h.entity_id)).replace(/\s*(Low )?Battery$/i,"")}${h.entity_id.startsWith("sensor.")?` ${Math.round(Number(h.state))}%`:""}`).join(", ")+(o.length>3?` +${o.length-3}`:""),icon:n.icon??"mdi:battery-alert-variant-outline",severity:n.severity??"warning",entities:o.map(h=>h.entity_id),entity:o[0].entity_id,tap:n.tap??{action:"offline-list"}});return}case"offline":{let l=(n.entities??[]).filter(o=>s[o]&&qt.has(s[o].state));if(!l.length)return;i.push({key:a,title:n.name??(l.length===1?"1 sensor offline":`${l.length} sensors offline`),message:n.message??l.slice(0,3).map(o=>W(_t(s,o))).join(", ")+(l.length>3?` +${l.length-3}`:""),icon:n.icon??"mdi:access-point-network-off",severity:n.severity??"info",entities:l,entity:l[0],tap:n.tap??{action:"offline-list"}});return}}}),i.sort((n,r)=>Ke[n.severity]-Ke[r.severity])}function Ye(s){let t=s.getHours();return t<5?"Good night":t<12?"Good morning":t<18?"Good afternoon":"Good evening"}function Ge(s,t){let e=Math.max(0,Math.round((s.getTime()-t.getTime())/6e4));if(e<60)return`${e} min left`;let i=Math.floor(e/60),n=e%60;return n?`${i} h ${n} min left`:`${i} h left`}function Je(s,t){let e=new Map;for(let n of s){let r=n.floor??"";e.has(r)||e.set(r,[]),e.get(r).push(n)}let i=n=>{let r=t.indexOf(n);return r===-1?t.length:r};return[...e.entries()].sort((n,r)=>i(n[0])-i(r[0])).map(([n,r])=>({floor:n,rooms:r}))}var y=f`
  :host {
    --hc-font: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", var(--ha-font-family-body, Roboto), sans-serif;
    --hc-radius: 18px;
    --hc-radius-sm: 12px;
    --hc-gap: 10px;

    --hc-text: #1c1c1e;
    --hc-text-2: rgba(60, 60, 67, 0.62);
    --hc-text-3: rgba(60, 60, 67, 0.36);
    --hc-tile: rgba(255, 255, 255, 0.72);
    --hc-tile-hover: rgba(255, 255, 255, 0.9);
    --hc-tile-on: #ffffff;
    --hc-tile-on-text: #1c1c1e;
    --hc-tile-on-text-2: rgba(60, 60, 67, 0.62);
    --hc-fill: rgba(120, 120, 128, 0.14);
    --hc-fill-2: rgba(120, 120, 128, 0.24);
    --hc-sep: rgba(60, 60, 67, 0.14);
    --hc-shadow: 0 1px 2px rgba(0, 0, 0, 0.06), 0 4px 14px rgba(0, 0, 0, 0.05);
    --hc-sheet: #f2f2f7;
    --hc-backdrop: rgba(0, 0, 0, 0.32);

    --hc-yellow: #f5b400;
    --hc-orange: #ff9500;
    --hc-red: #ff3b30;
    --hc-blue: #007aff;
    --hc-teal: #30b0c7;
    --hc-green: #34c759;
    --hc-purple: #af52de;
    --hc-indigo: #5856d6;

    font-family: var(--hc-font);
    -webkit-font-smoothing: antialiased;
    color: var(--hc-text);
  }
  :host([dark]) {
    --hc-text: #f5f5f7;
    --hc-text-2: rgba(235, 235, 245, 0.6);
    --hc-text-3: rgba(235, 235, 245, 0.32);
    --hc-tile: rgba(118, 118, 128, 0.2);
    --hc-tile-hover: rgba(118, 118, 128, 0.28);
    --hc-tile-on: rgba(245, 245, 247, 0.96);
    --hc-tile-on-text: #1c1c1e;
    --hc-tile-on-text-2: rgba(60, 60, 67, 0.66);
    --hc-fill: rgba(118, 118, 128, 0.24);
    --hc-fill-2: rgba(118, 118, 128, 0.36);
    --hc-sep: rgba(84, 84, 88, 0.5);
    --hc-shadow: none;
    --hc-sheet: #1c1c1e;
    --hc-backdrop: rgba(0, 0, 0, 0.55);

    --hc-yellow: #ffd60a;
    --hc-orange: #ff9f0a;
    --hc-red: #ff453a;
    --hc-blue: #0a84ff;
    --hc-teal: #40c8e0;
    --hc-green: #30d158;
    --hc-purple: #bf5af2;
    --hc-indigo: #5e5ce6;
  }
`,$=f`
  * {
    box-sizing: border-box;
  }
  button {
    font: inherit;
    color: inherit;
    border: 0;
    background: none;
    padding: 0;
    margin: 0;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }
  button:focus-visible,
  .tile:focus-visible {
    outline: 2px solid var(--hc-blue);
    outline-offset: 2px;
  }
  ha-icon,
  ha-state-icon {
    --mdc-icon-size: 22px;
    display: inline-flex;
  }
  .section-title {
    font-size: 20px;
    font-weight: 700;
    letter-spacing: -0.01em;
    margin: 18px 4px 10px;
  }
  .section-title.small {
    font-size: 15px;
    font-weight: 600;
    color: var(--hc-text-2);
    margin: 18px 4px 8px;
  }
  .grid {
    display: grid;
    gap: var(--hc-gap);
    grid-template-columns: repeat(auto-fill, minmax(156px, 1fr));
  }
  .tile {
    position: relative;
    display: flex;
    align-items: center;
    gap: 10px;
    min-height: 64px;
    padding: 10px 12px;
    border-radius: var(--hc-radius);
    background: var(--hc-tile);
    box-shadow: var(--hc-shadow);
    -webkit-backdrop-filter: blur(20px) saturate(160%);
    backdrop-filter: blur(20px) saturate(160%);
    text-align: left;
    overflow: hidden;
    user-select: none;
    -webkit-user-select: none;
    -webkit-touch-callout: none;
    transition: background 0.2s, transform 0.12s ease-out, color 0.2s;
  }
  .tile:active {
    transform: scale(0.97);
  }
  @media (hover: hover) {
    .tile:hover {
      background: var(--hc-tile-hover);
    }
  }
  .tile.on {
    background: var(--hc-tile-on);
    color: var(--hc-tile-on-text);
  }
  .tile.on .sub {
    color: var(--hc-tile-on-text-2);
  }
  .tile.unavailable {
    opacity: 0.5;
  }
  .tile .text {
    min-width: 0;
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 1px;
  }
  .name {
    font-size: 14px;
    font-weight: 600;
    line-height: 1.25;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .sub {
    font-size: 13px;
    font-weight: 500;
    line-height: 1.25;
    color: var(--hc-text-2);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .badge-icon {
    flex: none;
    width: 36px;
    height: 36px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    background: var(--hc-fill);
    color: var(--hc-text-2);
    transition: background 0.2s, color 0.2s;
  }
  .badge-icon ha-icon,
  .badge-icon ha-state-icon {
    --mdc-icon-size: 20px;
  }
  .chip {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    height: 34px;
    padding: 0 14px;
    border-radius: 17px;
    background: var(--hc-tile);
    font-size: 14px;
    font-weight: 600;
    white-space: nowrap;
    transition: background 0.2s, transform 0.12s;
  }
  .chip:active {
    transform: scale(0.96);
  }
  .chip ha-icon {
    --mdc-icon-size: 18px;
  }
  .scroller {
    display: flex;
    gap: 8px;
    overflow-x: auto;
    scrollbar-width: none;
    margin: 0 -16px;
    padding: 2px 16px;
    scroll-padding: 16px;
  }
  .scroller::-webkit-scrollbar {
    display: none;
  }
  .muted {
    color: var(--hc-text-2);
  }
  .c-yellow { --c: var(--hc-yellow); }
  .c-orange { --c: var(--hc-orange); }
  .c-red { --c: var(--hc-red); }
  .c-blue { --c: var(--hc-blue); }
  .c-teal { --c: var(--hc-teal); }
  .c-green { --c: var(--hc-green); }
  .c-purple { --c: var(--hc-purple); }
  .c-indigo { --c: var(--hc-indigo); }
  /* Segmented control */
  .seg {
    display: inline-flex;
    padding: 2px;
    border-radius: 9px;
    background: var(--hc-fill);
  }
  .seg button {
    padding: 6px 14px;
    border-radius: 7px;
    font-size: 13px;
    font-weight: 600;
    color: var(--hc-text-2);
  }
  .seg .sel {
    background: var(--hc-tile-on);
    color: var(--hc-tile-on-text);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.15);
  }
`,Ze=f`
  .st {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    margin: 22px 2px 10px;
    font-size: 17px;
    font-weight: 700;
  }
  .st-action {
    font-size: 15px;
    font-weight: 500;
    color: var(--hc-blue);
  }
  .stack {
    display: flex;
    flex-direction: column;
    gap: var(--hc-gap);
  }
  .extra > * {
    display: block;
  }
  .empty {
    padding: 24px 8px;
    text-align: center;
    color: var(--hc-text-2);
    font-size: 15px;
  }
  .room-row {
    margin-top: 2px;
  }
  .trends {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: var(--hc-gap);
    margin-bottom: var(--hc-gap);
  }
`;var H=class extends w{static{this.properties={hass:{attribute:!1},entity:{},label:{},_pending:{state:!0}}}get stateObj(){return this.hass?.states[this.entity]}get displayName(){return this.label??W(this.stateObj?.attributes.friendly_name??this.entity)}shouldUpdate(t){if(t.size>1||!t.has("hass"))return!0;let e=t.get("hass");return!e||e.states[this.entity]!==this.hass.states[this.entity]||e.themes?.darkMode!==this.hass.themes?.darkMode}willUpdate(){this.toggleAttribute("dark",!!this.hass?.themes?.darkMode),this._pending&&Date.now()>this._pending.until&&(this._pending=void 0)}optimistic(t){this._pending={...t,until:Date.now()+4e3},setTimeout(()=>this.requestUpdate(),4100)}},Kt=class extends H{constructor(){super(...arguments);this.startPct=0}static{this.properties={...H.properties,_drag:{state:!0}}}get supportsBrightness(){return(this.stateObj?.attributes.supported_color_modes??[]).some(i=>i!=="onoff")}get on(){return this._drag!==void 0?this._drag>0:this._pending&&"on"in this._pending?this._pending.on:this.stateObj?.state==="on"}get pct(){if(this._drag!==void 0)return this._drag;if(this._pending&&"pct"in this._pending)return this._pending.pct;if(!this.on)return 0;let e=this.stateObj?.attributes.brightness;return this.stateObj?.state==="on"&&typeof e=="number"?Math.max(1,Math.round(e/255*100)):100}get icon(){let e=this.stateObj?.attributes.icon;return e||(this.on?"mdi:lightbulb":"mdi:lightbulb-outline")}willUpdate(){super.willUpdate();let e=this.stateObj,i=this._pending;if(!i||!e||!("on"in i)||e.state==="on"!==i.on)return;let n=e.attributes.brightness,r=typeof n=="number"?Math.round(n/255*100):void 0;(!("pct"in i)||r===void 0||Math.abs(r-i.pct)<=2)&&(this._pending=void 0)}firstUpdated(){let e=this.renderRoot.querySelector(".tile");this.detach=xt(e,{tap:()=>this.toggle(),hold:()=>{b("selection"),k(this.entity)},dragStart:()=>!this.supportsBrightness||!_(this.stateObj)?!1:(this.startPct=this.pct,!0),drag:(i,n)=>{this._drag=Math.round(Math.max(0,Math.min(100,this.startPct+i/n*100)))},dragEnd:()=>{let i=this._drag??0;this._drag=void 0,b("selection"),i<=0?(this.optimistic({on:!1}),this.hass.callService("light","turn_off",{entity_id:this.entity})):(this.optimistic({on:!0,pct:i}),this.hass.callService("light","turn_on",{entity_id:this.entity,brightness_pct:i}))}})}disconnectedCallback(){super.disconnectedCallback(),this.detach?.(),this.detach=void 0}connectedCallback(){super.connectedCallback(),this.hasUpdated&&!this.detach&&this.firstUpdated()}toggle(){if(!_(this.stateObj))return k(this.entity);b("light");let e=!this.on;this.optimistic({on:e}),this.hass.callService("light",e?"turn_on":"turn_off",{entity_id:this.entity})}iconColor(){let e=this.stateObj?.attributes.rgb_color;return this.on&&e&&this.stateObj?.attributes.color_mode!=="color_temp"?`rgb(${e.join(",")})`:"var(--hc-yellow)"}render(){let e=this.stateObj,i=_(e),n=i&&this.on,r=this.pct,a=i?n?this.supportsBrightness?`${r}%`:"On":"Off":"Unavailable";return c`
      <div
        class="tile ${n?"on":""} ${i?"":"unavailable"} ${this._drag!==void 0?"dragging":""}"
        role="button"
        tabindex="0"
        aria-pressed=${n?"true":"false"}
        aria-label="${this.displayName}, ${a}"
        style="--c:${this.iconColor()}"
      >
        ${n&&this.supportsBrightness?c`<div class="level" style="width:${r}%"></div>`:p}
        <div class="badge-icon">
          <ha-icon .icon=${this.icon}></ha-icon>
        </div>
        <div class="text">
          <div class="name">${this.displayName}</div>
          <div class="sub">${a}</div>
        </div>
      </div>
    `}static{this.styles=[y,$,f`
      :host {
        display: block;
      }
      .tile {
        touch-action: pan-y;
        cursor: pointer;
      }
      .tile.on .badge-icon {
        background: color-mix(in srgb, var(--c) 22%, transparent);
        color: var(--c);
      }
      .level {
        position: absolute;
        inset: 0 auto 0 0;
        background: color-mix(in srgb, var(--hc-yellow) 16%, transparent);
        transition: width 0.25s;
        pointer-events: none;
      }
      .dragging .level {
        transition: none;
      }
      .dragging {
        transform: scale(1.02);
      }
      .badge-icon,
      .text {
        position: relative;
      }
    `]}};customElements.define("hc-light",Kt);var Ki={door:"var(--hc-orange)",window:"var(--hc-orange)",opening:"var(--hc-orange)",garage_door:"var(--hc-orange)",moisture:"var(--hc-red)",smoke:"var(--hc-red)",motion:"var(--hc-blue)",occupancy:"var(--hc-blue)",presence:"var(--hc-blue)",power:"var(--hc-green)",running:"var(--hc-green)"},Xt=class extends H{firstUpdated(){let t=this.renderRoot.querySelector(".tile");this.detach=xt(t,{tap:()=>this.tap(),hold:()=>k(this.entity)})}connectedCallback(){super.connectedCallback(),this.hasUpdated&&!this.detach&&this.firstUpdated()}disconnectedCallback(){super.disconnectedCallback(),this.detach?.(),this.detach=void 0}get domain(){return this.entity.split(".")[0]}tap(){let t=this.domain;if(t==="switch"||t==="input_boolean"||t==="fan"){b("light");let e=this.stateObj?.state!=="on";this.optimistic({on:e}),this.hass.callService(t==="fan"?"fan":"homeassistant",e?"turn_on":"turn_off",{entity_id:this.entity});return}if(t==="scene"||t==="script"){b("success"),this.optimistic({flash:!0}),this.hass.callService(t,"turn_on",{entity_id:this.entity});return}if(t==="button"){b("success"),this.optimistic({flash:!0}),this.hass.callService("button","press",{entity_id:this.entity});return}k(this.entity)}render(){let t=this.stateObj,e=_(t),i=this._pending?.on,n=e&&(i??(t.state==="on"||!!this._pending?.flash)),r=t?.attributes.device_class,a=Ki[r??""]??(this.domain==="switch"?"var(--hc-green)":"var(--hc-blue)"),l=t?dt(this.hass,i===void 0?t:{...t,state:i?"on":"off"}):"Missing";this.domain==="scene"&&(l=this._pending?.flash?"Activated":"Scene");let o=e&&!Number.isNaN(Number(t.state))&&this.domain==="sensor",h=n&&(this.domain!=="binary_sensor"||r!=="motion");return c`
      <div class="tile ${h?"on":""} ${e?"":"unavailable"}" role="button" tabindex="0" style="--c:${a}" aria-label="${this.displayName}, ${l}">
        <div class="badge-icon">${t?c`<ha-state-icon .hass=${this.hass} .stateObj=${t}></ha-state-icon>`:c`<ha-icon icon="mdi:help"></ha-icon>`}</div>
        <div class="text">
          <div class="name">${this.displayName}</div>
          <div class="sub ${o?"value":""}">${l}</div>
        </div>
      </div>
    `}static{this.styles=[y,$,f`
      :host {
        display: block;
      }
      .tile {
        cursor: pointer;
        touch-action: pan-y;
      }
      .tile.on .badge-icon {
        background: color-mix(in srgb, var(--c) 22%, transparent);
        color: var(--c);
      }
      .sub.value {
        color: var(--hc-text);
        font-weight: 600;
      }
      .tile.on .sub.value {
        color: var(--hc-tile-on-text);
      }
    `]}};customElements.define("hc-entity",Xt);var K={cool:{icon:"mdi:snowflake",label:"Cool",color:"var(--hc-blue)",verb:"Cooling to"},heat:{icon:"mdi:fire",label:"Heat",color:"var(--hc-orange)",verb:"Heating to"},heat_cool:{icon:"mdi:sun-snowflake-variant",label:"Auto",color:"var(--hc-green)",verb:"Keeping"},auto:{icon:"mdi:thermostat-auto",label:"Auto",color:"var(--hc-green)",verb:"Keeping"},dry:{icon:"mdi:water-percent",label:"Dry",color:"var(--hc-teal)",verb:"Drying at"},fan_only:{icon:"mdi:fan",label:"Fan",color:"var(--hc-teal)",verb:"Fan"},off:{icon:"mdi:power",label:"Off",color:"var(--hc-text-2)",verb:"Off"}};function Q(s){if(!s||!_(s))return"AC unavailable";let t=K[s.state]??K.auto;return s.state==="off"?"AC off":s.state==="fan_only"?"Fan on":`${t.verb} ${s.attributes.temperature}\xB0`}var Yt=class extends H{static{this.properties={...H.properties,sensor:{attribute:!1}}}get target(){return this._pending?.temperature??this.stateObj?.attributes.temperature}get mode(){return this._pending?.mode??this.stateObj?.state??"off"}step(t){let e=this.stateObj.attributes,i=e.target_temp_step??.5,n=Math.max(e.min_temp??7,Math.min(e.max_temp??35,(this.target??21)+t*i));b("selection"),this.optimistic({...this._pending??{},temperature:n}),clearTimeout(this.timer),this.timer=setTimeout(()=>this.hass.callService("climate","set_temperature",{entity_id:this.entity,temperature:n}),700)}setMode(t){b("light"),this.optimistic({mode:t}),this.hass.callService("climate","set_hvac_mode",{entity_id:this.entity,hvac_mode:t})}power(){if(b("light"),this.mode==="off"){let t=this.stateObj.attributes.hvac_modes.find(e=>e!=="off")??"auto";this.optimistic({mode:t}),this.hass.callService("climate","turn_on",{entity_id:this.entity})}else this.optimistic({mode:"off"}),this.hass.callService("climate","turn_off",{entity_id:this.entity})}render(){let t=this.stateObj;if(!t)return p;let e=_(t),i=this.mode,n=K[i]??K.auto,r=e&&i!=="off",a=(t.attributes.hvac_modes??[]).filter(h=>h!=="off"),l=t.attributes.current_temperature,o=e?r?Q({...t,state:i,attributes:{...t.attributes,temperature:this.target}}):"Off":"Unavailable";return c`
      <div class="card ${r?"on":""} ${e?"":"unavailable"}" style="--c:${n.color}">
        <div class="top">
          <button class="badge-icon power" aria-label=${r?"Turn off":"Turn on"} @click=${this.power} ?disabled=${!e}>
            <ha-icon .icon=${r?n.icon:"mdi:power"}></ha-icon>
          </button>
          <button class="text" @click=${()=>k(this.entity)}>
            <div class="name">${this.displayName}</div>
            <div class="sub">${o}${l!==void 0?c` · ${l}° now`:p}</div>
          </button>
          <div class="stepper ${r?"":"dim"}">
            <button aria-label="Lower" @click=${()=>this.step(-1)} ?disabled=${!e}><ha-icon icon="mdi:minus"></ha-icon></button>
            <span class="target">${this.target??"\u2013"}°</span>
            <button aria-label="Raise" @click=${()=>this.step(1)} ?disabled=${!e}><ha-icon icon="mdi:plus"></ha-icon></button>
          </div>
        </div>
        <div class="modes" role="radiogroup" aria-label="Mode">
          ${a.map(h=>c`<button
              role="radio"
              aria-checked=${h===i?"true":"false"}
              class="mode ${h===i?"sel":""}"
              style="--c:${K[h]?.color??"var(--hc-blue)"}"
              @click=${()=>this.setMode(h)}
              ?disabled=${!e}
            >
              <ha-icon .icon=${K[h]?.icon??"mdi:thermostat"}></ha-icon><span>${K[h]?.label??h}</span>
            </button>`)}
        </div>
        ${this.sensor?c`<hc-ac-history .hass=${this.hass} .climate=${this.entity} .sensor=${this.sensor} .target=${r?this.target:void 0}></hc-ac-history>`:p}
      </div>
    `}static{this.styles=[y,$,f`
      :host {
        display: block;
        grid-column: 1 / -1;
      }
      .card {
        border-radius: var(--hc-radius);
        background: var(--hc-tile);
        padding: 12px;
        display: flex;
        flex-direction: column;
        gap: 12px;
        transition: background 0.2s;
      }
      .card.unavailable {
        opacity: 0.5;
      }
      .top {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .power {
        width: 40px;
        height: 40px;
      }
      .on .power {
        background: var(--c);
        color: #fff;
      }
      .text {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
        text-align: left;
        gap: 1px;
      }
      .stepper {
        display: flex;
        align-items: center;
        gap: 4px;
        background: var(--hc-fill);
        border-radius: 22px;
        padding: 3px;
      }
      .stepper.dim .target {
        color: var(--hc-text-2);
      }
      .stepper button {
        width: 36px;
        height: 36px;
        border-radius: 50%;
        display: grid;
        place-items: center;
      }
      .stepper button:active {
        background: var(--hc-fill-2);
      }
      .target {
        min-width: 44px;
        text-align: center;
        font-size: 20px;
        font-weight: 700;
        font-variant-numeric: tabular-nums;
      }
      .modes {
        display: flex;
        gap: 6px;
      }
      .mode {
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 2px;
        padding: 8px 0 6px;
        border-radius: var(--hc-radius-sm);
        background: var(--hc-fill);
        font-size: 12px;
        font-weight: 600;
        color: var(--hc-text-2);
        transition: background 0.2s, color 0.2s;
      }
      .mode ha-icon {
        --mdc-icon-size: 20px;
      }
      .mode.sel {
        background: color-mix(in srgb, var(--c) 22%, transparent);
        color: var(--c);
      }
      .card:not(.on) .mode.sel {
        background: var(--hc-fill-2);
        color: var(--hc-text);
      }
    `]}};customElements.define("hc-climate",Yt);var Xi={tv:"mdi:television",receiver:"mdi:audio-video",speaker:"mdi:speaker"},q={PAUSE:1,VOLUME_SET:4,PREVIOUS:16,NEXT:32,TURN_ON:128,TURN_OFF:256,PLAY:16384},Gt=class extends H{constructor(){super(...arguments);this.startVol=0}static{this.properties={...H.properties,_vol:{state:!0}}}has(e){return((this.stateObj?.attributes.supported_features??0)&e)===e}firstUpdated(){this.bindVolume()}updated(){this.bindVolume()}bindVolume(){let e=this.renderRoot.querySelector(".volume");!e||e._bound||(e._bound=!0,this.detach?.(),this.detach=xt(e,{dragStart:()=>(this.startVol=Math.round((this.stateObj?.attributes.volume_level??0)*100),!0),drag:(i,n)=>{this._vol=Math.round(Math.max(0,Math.min(100,this.startVol+i/n*100)))},dragEnd:()=>{let i=this._vol??0;this.optimistic({vol:i}),this._vol=void 0,this.hass.callService("media_player","volume_set",{entity_id:this.entity,volume_level:i/100})},tap:()=>{}}))}disconnectedCallback(){super.disconnectedCallback(),this.detach?.(),this.detach=void 0;let e=this.renderRoot.querySelector(".volume");e&&(e._bound=!1)}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.bindVolume()}call(e){b("light"),e==="media_play_pause"&&this.optimistic({state:this.stateObj?.state==="playing"?"paused":"playing"}),this.hass.callService("media_player",e,{entity_id:this.entity})}render(){let e=this.stateObj;if(!e)return p;let i=_(e),n=this._pending?.state??e.state,r=e.attributes,a=!i||n==="off"||n==="standby",l=r.media_title,o=a?void 0:wt(this.hass,e),h=r.media_artist??r.media_series_title??r.app_name??r.source,d=n==="playing",u=this._vol??this._pending?.vol??(r.volume_level!==void 0?Math.round(r.volume_level*100):void 0),m=i?a?"Off":l?h??(d?"Playing":"Paused"):dt(this.hass,e):"Unavailable";return c`
      <div class="card ${a?"":"on"}" style=${o&&l?`--art:url("${o}")`:""}>
        ${o&&l?c`<div class="bg"></div>`:p}
        <div class="row">
          <button class="art" @click=${()=>k(this.entity)} aria-label="Details">
            ${o?c`<img src=${o} alt="" loading="lazy" />`:c`<ha-icon .icon=${r.icon??Xi[r.device_class]??"mdi:play-box-outline"}></ha-icon>`}
          </button>
          <button class="text" @click=${()=>k(this.entity)}>
            <div class="name">${l??this.displayName}</div>
            <div class="sub">${l?`${this.displayName} \xB7 ${m}`:m}</div>
          </button>
          <div class="ctl">
            ${!a&&this.has(q.PREVIOUS)&&l?c`<button aria-label="Previous" @click=${()=>this.call("media_previous_track")}><ha-icon icon="mdi:skip-previous"></ha-icon></button>`:p}
            ${!a&&(this.has(q.PAUSE)||this.has(q.PLAY))&&(l||n==="paused"||d)?c`<button class="pp" aria-label=${d?"Pause":"Play"} @click=${()=>this.call("media_play_pause")}>
                  <ha-icon .icon=${d?"mdi:pause":"mdi:play"}></ha-icon>
                </button>`:p}
            ${!a&&this.has(q.NEXT)&&l?c`<button aria-label="Next" @click=${()=>this.call("media_next_track")}><ha-icon icon="mdi:skip-next"></ha-icon></button>`:p}
            ${i&&(a&&this.has(q.TURN_ON)||!a&&this.has(q.TURN_OFF)&&!l)?c`<button aria-label=${a?"Turn on":"Turn off"} @click=${()=>this.call(a?"turn_on":"turn_off")}><ha-icon icon="mdi:power"></ha-icon></button>`:p}
          </div>
        </div>
        ${!a&&u!==void 0&&this.has(q.VOLUME_SET)?c`<div class="volume ${this._vol!==void 0?"dragging":""}" role="slider" aria-label="Volume" aria-valuenow=${u} tabindex="0">
              <div class="fill" style="width:${u}%"></div>
              <ha-icon icon=${u===0?"mdi:volume-off":u<40?"mdi:volume-low":"mdi:volume-high"}></ha-icon>
              <span>${u}%</span>
            </div>`:p}
      </div>
    `}static{this.styles=[y,$,f`
      :host {
        display: block;
        grid-column: 1 / -1;
      }
      .card {
        position: relative;
        overflow: hidden;
        border-radius: var(--hc-radius);
        background: var(--hc-tile);
        padding: 10px 12px;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .bg {
        position: absolute;
        inset: -40px;
        background: var(--art) center / cover;
        filter: blur(40px) saturate(1.4);
        opacity: 0.35;
        pointer-events: none;
      }
      .row {
        position: relative;
        display: flex;
        align-items: center;
        gap: 12px;
      }
      .art {
        flex: none;
        width: 48px;
        height: 48px;
        border-radius: 10px;
        overflow: hidden;
        display: grid;
        place-items: center;
        background: var(--hc-fill);
        color: var(--hc-text-2);
      }
      .on .art {
        color: var(--hc-purple);
      }
      .art img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .text {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
        text-align: left;
        gap: 1px;
      }
      .ctl {
        display: flex;
        align-items: center;
        gap: 2px;
      }
      .ctl button {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        display: grid;
        place-items: center;
      }
      .ctl button:active {
        background: var(--hc-fill-2);
      }
      .ctl .pp {
        background: var(--hc-fill);
      }
      .ctl ha-icon {
        --mdc-icon-size: 26px;
      }
      .volume {
        position: relative;
        height: 34px;
        border-radius: 12px;
        background: var(--hc-fill);
        overflow: hidden;
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 0 12px;
        font-size: 13px;
        font-weight: 600;
        touch-action: pan-y;
        cursor: ew-resize;
      }
      .volume .fill {
        position: absolute;
        inset: 0 auto 0 0;
        background: var(--hc-fill-2);
        transition: width 0.2s;
      }
      .volume.dragging .fill {
        transition: none;
      }
      .volume ha-icon,
      .volume span {
        position: relative;
      }
      .volume ha-icon {
        --mdc-icon-size: 18px;
      }
    `]}};customElements.define("hc-media",Gt);var Jt=class extends H{run(){b("success"),this.optimistic({flash:!0}),this.hass.callService("scene","turn_on",{entity_id:this.entity}),setTimeout(()=>this._pending=void 0,1200)}render(){let t=this.stateObj;return c`<button class="chip ${this._pending?.flash?"flash":""}" @click=${this.run}>
      ${t?c`<ha-state-icon .hass=${this.hass} .stateObj=${t}></ha-state-icon>`:p}${this.displayName}
    </button>`}static{this.styles=[y,$,f`
      :host {
        display: block;
        flex: none;
      }
      .chip {
        height: 38px;
        border-radius: 19px;
      }
      ha-state-icon {
        --mdc-icon-size: 18px;
        color: var(--hc-yellow);
      }
      .flash {
        background: var(--hc-tile-on);
        color: var(--hc-tile-on-text);
      }
    `]}};customElements.define("hc-scene",Jt);var Qe,Zt=class extends HTMLElement{set hass(t){this._hass=t,this.card&&(this.card.hass=t)}set config(t){t!==this._config&&(this._config=t,Qe??=window.loadCardHelpers(),Qe.then(e=>{this._config===t&&(this.card=e.createCardElement(t),this._hass&&(this.card.hass=this._hass),this.replaceChildren(this.card))}))}};customElements.define("hc-embed",Zt);var Et=new Map,At=new Map,Yi=5*6e4;async function tt(s,t,e=24){let i=Date.now(),n=i-e*36e5,r=t.filter(o=>{let h=Et.get(o);return!h||i-h.at>Yi||h.start>n+6e4}),a=r.filter(o=>!At.has(o));if(a.length){let o=s.callWS({type:"history/history_during_period",start_time:new Date(n).toISOString(),end_time:new Date(i).toISOString(),entity_ids:a,minimal_response:!0,no_attributes:!0,significant_changes_only:!1}).then(h=>{for(let d of a)Et.set(d,{at:Date.now(),start:n,samples:(h[d]??[]).map(u=>({t:u.lu*1e3,s:u.s}))})}).catch(()=>{for(let h of a)Et.set(h,{at:Date.now(),start:n,samples:[]})}).finally(()=>a.forEach(h=>At.delete(h)));a.forEach(h=>At.set(h,o))}await Promise.all(r.map(o=>At.get(o)).filter(Boolean));let l={};for(let o of t){let h=Et.get(o);l[o]=h?h.samples.filter(u=>u.t>=n):[];let d=s.states[o];d&&(l[o]=[...l[o],{t:i,s:d.state}])}return l}function et(s,t,e,i){let n=new Array(i).fill(null),r=(e-t)/i,a=0,l=null;for(let o=0;o<i;o++){let h=t+o*r,d=h+r,u=0,m=0;for(;a<s.length&&s[a].t<d;){let v=Number(s[a].s),g=s[a].s!==""&&Number.isFinite(v);s[a].t>=h&&g&&(u+=v,m++),l=g?v:null,a++}n[o]=m?u/m:l}return n}function ti(s,t,e,i){let n=[],r=null;for(let a of s){let l=i(a.s);l&&r===null&&(r=Math.max(t,a.t)),!l&&r!==null&&(n.push([r,Math.min(e,a.t)]),r=null)}return r!==null&&n.push([r,e]),n.filter(([a,l])=>l>a)}function St(s,t=.5){let e=1/0,i=-1/0;for(let n of s)for(let r of n)r!==null&&(e=Math.min(e,r),i=Math.max(i,r));if(Number.isFinite(e)){if(i-e<2){let n=(i+e)/2;e=n-1,i=n+1}return[e-t,i+t]}}function ei(s,t,e){let[i,n]=t,r=s.length,a="",l=!1;return s.forEach((o,h)=>{if(o===null){l=!1;return}let d=r===1?100:h/(r-1)*100,u=e-(o-i)/(n-i)*e;a+=`${l?"L":"M"}${d.toFixed(2)},${u.toFixed(2)}`,l=!0}),a}function ii(s,t,e){let[i,n]=t,r=s.length,a=[],l=[],o=0,h=0,d=()=>{l.length>1&&a.push(`M${o.toFixed(2)},${e}L${l.join("L")}L${h.toFixed(2)},${e}Z`),l=[]};return s.forEach((u,m)=>{let v=r===1?100:m/(r-1)*100;if(u===null)return d();l.length||(o=v),h=v,l.push(`${v.toFixed(2)},${(e-(u-i)/(n-i)*e).toFixed(2)}`)}),d(),a.join("")}var it=24,j=96,A={temperature:{label:"Temperature",color:"var(--hc-orange)",unit:"\xB0",digits:1,comfort:[20,24]},humidity:{label:"Humidity",color:"var(--hc-blue)",unit:"%",digits:0,comfort:[40,60]}},Qt=new Set,D={value:"temperature",set(s){this.value=s,Qt.forEach(t=>t(s))},on(s){return Qt.add(s),()=>Qt.delete(s)}},R=(s,t)=>s==null?"\u2013":`${s.toFixed(A[t].digits)}${A[t].unit}`;function ne(s,t){let e=t.getBoundingClientRect(),i=Math.max(0,Math.min(1,(s.clientX-e.left)/e.width));return Math.round(i*(j-1))}function se(s,t,e){return new Date(t+(s+.5)/j*(e-t))}function re(s){for(let t=s.length-1;t>=0;t--)if(s[t]!==null)return t;return-1}function ae(s,t,e,i,n,r){let[a,l]=t,o=u=>e-(u-a)/(l-a)*e,h=n?Math.max(0,Math.min(e,o(n[1]))):0,d=n?Math.max(0,Math.min(e,o(n[0]))):0;return M`
    ${n&&d>h?M`<rect class="band" x="0" width="100" y=${h} height=${d-h}></rect>`:p}
    <path class="area" d=${ii(s,t,e)} style="fill:${i}"></path>
    <path class="line" d=${ei(s,t,e)} style="stroke:${i}"></path>
    ${r!==void 0?M`<line class="cross" x1=${r/(j-1)*100} x2=${r/(j-1)*100} y1="0" y2=${e}></line>`:p}
  `}function oe(s,t,e,i){let n=s[e];if(n==null)return p;let r=100-(n-t[0])/(t[1]-t[0])*100;return c`<span class="dot" style="left:${e/(j-1)*100}%;top:${r}%;background:${i}"></span>`}var le=f`
  .plot {
    position: relative;
  }
  .plot svg {
    display: block;
    width: 100%;
    height: 100%;
    overflow: visible;
  }
  .line {
    fill: none;
    stroke-width: 2px;
    stroke-linejoin: round;
    stroke-linecap: round;
    vector-effect: non-scaling-stroke;
  }
  .area {
    opacity: 0.1;
    stroke: none;
  }
  .band {
    fill: var(--hc-text);
    opacity: 0.05;
  }
  .cross {
    stroke: var(--hc-text-2);
    stroke-width: 1px;
    vector-effect: non-scaling-stroke;
  }
  .ref {
    stroke: var(--hc-text-2);
    stroke-width: 1.5px;
    stroke-dasharray: 6 4;
    vector-effect: non-scaling-stroke;
  }
  .dot {
    position: absolute;
    width: 8px;
    height: 8px;
    margin: -4px 0 0 -4px;
    border-radius: 50%;
    box-shadow: 0 0 0 2px var(--hc-ring, var(--hc-sheet));
    pointer-events: none;
  }
`,te=class extends w{static{this.properties={hass:{attribute:!1},entity:{attribute:!1},measure:{},label:{},_data:{state:!0},_scrub:{state:!0}}}shouldUpdate(t){if(t.size>1||!t.has("hass"))return!0;let e=t.get("hass");return!e||x(this.entity).some(i=>e.states[i]!==this.hass.states[i])}willUpdate(){this.toggleAttribute("dark",!!this.hass?.themes?.darkMode);let e=P(this.hass.states,this.entity)?.entity_id;e&&e!==this.loadedFor&&(this.loadedFor=e,tt(this.hass,[e],it).then(i=>{let n=Date.now(),r=n-it*36e5;this._data={values:et(i[e],r,n,j),start:r,end:n}}))}render(){let t=A[this.measure],e=P(this.hass.states,this.entity),i=e?Number(e.state):void 0,n=this._data,r=n?.values.filter(u=>u!==null)??[],a=n?St([n.values],this.measure==="humidity"?2:.3):void 0,l=this._scrub??(n?re(n.values):-1),o=this._scrub!==void 0&&n?n.values[this._scrub]:i,h=this._scrub!==void 0&&n?L(this.hass,se(this._scrub,n.start,n.end)):r.length?`24 h ${R(Math.min(...r),this.measure)} \u2013 ${R(Math.max(...r),this.measure)}`:e?"":"Unavailable",d=`${this.label??t.label} ${R(i,this.measure)}${r.length?`, last 24 hours ${R(Math.min(...r),this.measure)} to ${R(Math.max(...r),this.measure)}`:""}`;return c`<div class="tile-c" role="img" aria-label=${d}>
      <div class="head">
        <span class="lbl">${this.label??t.label}</span>
        <span class="val">${R(o??null,this.measure)}</span>
        <span class="sub">${h}</span>
      </div>
      <div
        class="plot"
        @pointermove=${u=>n&&(this._scrub=ne(u,u.currentTarget))}
        @pointerleave=${()=>this._scrub=void 0}
        @pointercancel=${()=>this._scrub=void 0}
      >
        ${n&&a?c`<svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">${ae(n.values,a,40,t.color,t.comfort,this._scrub)}</svg>
              ${l>=0?oe(n.values,a,l,t.color):p}`:p}
      </div>
    </div>`}static{this.styles=[y,$,le,f`
      :host {
        display: block;
        --hc-ring: var(--hc-sheet);
      }
      .tile-c {
        border-radius: var(--hc-radius);
        background: var(--hc-tile);
        padding: 12px 14px 14px;
        display: flex;
        flex-direction: column;
        gap: 8px;
        height: 100%;
      }
      .head {
        display: flex;
        flex-direction: column;
      }
      .lbl {
        font-size: 13px;
        font-weight: 600;
        color: var(--hc-text-2);
      }
      .val {
        font-size: 26px;
        font-weight: 600;
        letter-spacing: -0.01em;
        line-height: 1.2;
      }
      .sub {
        font-size: 12px;
        font-weight: 500;
        color: var(--hc-text-2);
        min-height: 15px;
      }
      .plot {
        height: 44px;
        touch-action: pan-y;
        cursor: crosshair;
      }
    `]}};customElements.define("hc-trend-tile",te);var ee=class extends w{constructor(){super();this.downX=0;this._measure=D.value,this.toggle=!0}static{this.properties={hass:{attribute:!1},rooms:{attribute:!1},open:{attribute:!1},toggle:{attribute:!1},_measure:{state:!0},_rows:{state:!0},_scrub:{state:!0}}}connectedCallback(){super.connectedCallback(),this._measure=D.value,this.off=D.on(e=>{this._scrub=void 0,this._measure=e})}disconnectedCallback(){super.disconnectedCallback(),this.off?.()}ids(e){return this.rooms.map(i=>{let n=e==="temperature"?i.temperature:i.humidity;return P(this.hass.states,n)?.entity_id??x(n)[0]})}shouldUpdate(e){if(e.size>1||!e.has("hass"))return!0;let i=e.get("hass");return!i||this.ids(this._measure).some(n=>n&&i.states[n]!==this.hass.states[n])}willUpdate(){this.toggleAttribute("dark",!!this.hass?.themes?.darkMode);let e=this._measure;if(this._rows?.measure===e||this.loading===e)return;this.loading=e;let i=this.ids(e);tt(this.hass,i.filter(n=>!!n),it).then(n=>{if(this._measure!==e)return;let r=Date.now(),a=r-it*36e5,l=this.rooms.map((o,h)=>({room:o,id:i[h],values:i[h]?et(n[i[h]],a,r,j):[]})).filter(o=>o.id);this._rows={measure:e,rows:l,start:a,end:r},this.loading=void 0})}setMeasure(e){b("selection"),D.set(e)}render(){let e=A[this._measure],i=this._rows?.measure===this._measure?this._rows:void 0,n=i?St(i.rows.map(a=>a.values),this._measure==="humidity"?2:.3):void 0,r=this._scrub!==void 0&&i?L(this.hass,se(this._scrub,i.start,i.end)):"Now";return c`
      <div class="bar">
        ${this.toggle?c`<div class="seg" role="tablist">
              ${["temperature","humidity"].map(a=>c`<button role="tab" aria-selected=${a===this._measure?"true":"false"} class=${a===this._measure?"sel":""} @click=${()=>this.setMeasure(a)}>
                  ${A[a].label}
                </button>`)}
            </div>`:c`<span class="when">${e.label}, last 24 h</span>`}
        <span class="when">${r}</span>
      </div>
      <div class="card ${i?"":"loading"}">
        ${(i?.rows??[]).map(a=>{let l=this._scrub??re(a.values),o=a.id?this.hass.states[a.id]:void 0,h=this._scrub!==void 0?a.values[this._scrub]:_(o)?Number(o.state):null,d=a.values.filter(m=>m!==null),u=`${a.room.name}: ${R(h,this._measure)}${d.length?`, 24 hours ${R(Math.min(...d),this._measure)} to ${R(Math.max(...d),this._measure)}`:""}`;return c`<button
            class="row"
            aria-label=${u}
            @pointerdown=${m=>this.downX=m.clientX}
            @click=${m=>Math.abs(m.clientX-this.downX)<10&&this.open(a.room)}
          >
            <span class="name">${a.room.name}</span>
            <span
              class="plot"
              @pointermove=${m=>this._scrub=ne(m,m.currentTarget)}
              @pointerleave=${()=>this._scrub=void 0}
              @pointercancel=${()=>this._scrub=void 0}
            >
              ${n?c`<svg viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true">${ae(a.values,n,30,e.color,e.comfort,this._scrub)}</svg>
                    ${l>=0?oe(a.values,n,l,e.color):p}`:p}
            </span>
            <span class="v ${h===null?"muted":""}">${R(h,this._measure)}</span>
          </button>`})}
        <div class="axis" aria-hidden="true">
          <span></span>
          <span class="ticks"><span>24 h ago</span><span>12 h</span><span>Now</span></span>
          <span></span>
        </div>
      </div>
      <div class="legend"><span class="key"></span>Comfort ${e.comfort[0]}–${e.comfort[1]}${e.unit} · drag across to look back</div>
    `}static{this.styles=[y,$,le,f`
      :host {
        display: block;
        --hc-ring: var(--hc-sheet);
      }
      .bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin: 8px 0 10px;
      }
      .when {
        font-size: 13px;
        font-weight: 600;
        color: var(--hc-text-2);
        font-variant-numeric: tabular-nums;
      }
      .card {
        border-radius: var(--hc-radius);
        background: var(--hc-tile);
        padding: 6px 12px 8px;
        min-height: 120px;
        transition: opacity 0.2s;
      }
      .card.loading {
        opacity: 0.5;
      }
      .row,
      .axis {
        display: grid;
        grid-template-columns: minmax(70px, 26%) 1fr 52px;
        align-items: center;
        gap: 10px;
        width: 100%;
        text-align: left;
      }
      .row {
        height: 40px;
      }
      .row + .row {
        box-shadow: inset 0 0.5px 0 var(--hc-sep);
      }
      .row .name {
        font-size: 14px;
        font-weight: 600;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .row .plot {
        height: 24px;
        touch-action: pan-y;
        cursor: crosshair;
      }
      .v {
        text-align: right;
        font-size: 14px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
      }
      .ticks {
        display: flex;
        justify-content: space-between;
        font-size: 11px;
        font-weight: 500;
        color: var(--hc-text-2);
        padding-top: 4px;
      }
      .legend {
        display: flex;
        align-items: center;
        gap: 6px;
        margin: 8px 2px 0;
        font-size: 12px;
        color: var(--hc-text-2);
      }
      .key {
        width: 14px;
        height: 10px;
        border-radius: 2px;
        background: var(--hc-text);
        opacity: 0.12;
      }
    `]}};customElements.define("hc-climate-overview",ee);var ni={cool:"var(--hc-blue)",heat:"var(--hc-orange)",heat_cool:"var(--hc-green)",auto:"var(--hc-green)",dry:"var(--hc-teal)",fan_only:"var(--hc-teal)"},ie=class extends w{constructor(){super(...arguments);this.loaded=!1}static{this.properties={hass:{attribute:!1},climate:{},sensor:{attribute:!1},target:{attribute:!1},_d:{state:!0},_scrub:{state:!0}}}willUpdate(){if(this.toggleAttribute("dark",!!this.hass?.themes?.darkMode),this.loaded||!this.hass)return;this.loaded=!0;let e=P(this.hass.states,this.sensor)?.entity_id;tt(this.hass,[this.climate,...e?[e]:[]],it).then(i=>{let n=Date.now(),r=n-it*36e5,a=i[this.climate]??[],l=[...new Set(a.map(o=>o.s))].filter(o=>ni[o]);this._d={temps:e?et(i[e],r,n,j):[],runs:l.flatMap(o=>ti(a,r,n,h=>h===o).map(h=>({mode:o,span:h}))),start:r,end:n}})}render(){let e=this._d;if(!e||!e.temps.some(u=>u!==null)&&!e.runs.length)return p;let i=St([e.temps,this.target!==void 0?[this.target]:[]],.4)??[18,26],n=40,r=this.target!==void 0?n-(this.target-i[0])/(i[1]-i[0])*n:void 0,a=u=>(u-e.start)/(e.end-e.start)*100,l=this._scrub??re(e.temps),o=e.runs.reduce((u,m)=>u+(m.span[1]-m.span[0]),0),h=o?`AC ran ${o>=36e5?`${(o/36e5).toFixed(1)} h`:`${Math.round(o/6e4)} min`}`:"AC off all day",d=this._scrub!==void 0?`${L(this.hass,se(this._scrub,e.start,e.end))} \xB7 ${R(e.temps[this._scrub],"temperature")}`:`Room, 24 h \xB7 ${h}`;return c`<div class="wrap" role="img" aria-label="Room temperature over 24 hours. ${h}.">
      <div class="cap"><span>${d}</span>${this.target!==void 0?c`<span class="tgt"><span class="dash"></span>Target ${this.target}°</span>`:p}</div>
      <div
        class="plot"
        @pointermove=${u=>this._scrub=ne(u,u.currentTarget)}
        @pointerleave=${()=>this._scrub=void 0}
        @pointercancel=${()=>this._scrub=void 0}
      >
        <svg viewBox="0 0 100 ${n}" preserveAspectRatio="none" aria-hidden="true">
          ${ae(e.temps,i,n,A.temperature.color,void 0,this._scrub)}
          ${r!==void 0?M`<line class="ref" x1="0" x2="100" y1=${r} y2=${r}></line>`:p}
        </svg>
        ${l>=0?oe(e.temps,i,l,A.temperature.color):p}
      </div>
      ${e.runs.length?c`<div class="runs" aria-hidden="true">
            ${e.runs.map(u=>c`<span style="left:${a(u.span[0])}%;width:${Math.max(.6,a(u.span[1])-a(u.span[0]))}%;background:${ni[u.mode]}"></span>`)}
          </div>`:p}
    </div>`}static{this.styles=[y,$,le,f`
      :host {
        display: block;
        --hc-ring: var(--hc-sheet);
      }
      .cap {
        display: flex;
        justify-content: space-between;
        font-size: 12px;
        font-weight: 500;
        color: var(--hc-text-2);
        margin-bottom: 6px;
      }
      .tgt {
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }
      .dash {
        width: 14px;
        border-top: 1.5px dashed var(--hc-text-2);
      }
      .plot {
        height: 44px;
        touch-action: pan-y;
        cursor: crosshair;
      }
      .runs {
        position: relative;
        height: 6px;
        margin-top: 6px;
        border-radius: 3px;
        background: var(--hc-fill);
        overflow: hidden;
      }
      .runs span {
        position: absolute;
        top: 0;
        bottom: 0;
        border-radius: 3px;
      }
    `]}};customElements.define("hc-ac-history",ie);var ce=class extends w{constructor(){super();this.dragY=0;this.pushed=!1;this.onPop=()=>this.close(!0);this.onKey=e=>e.key==="Escape"&&this.close();this._open=!1}static{this.properties={hass:{attribute:!1},content:{attribute:!1},_open:{state:!0}}}show(e){let i=this._open;this.content=e,this._open=!0,i||(history.pushState({...history.state??{},hcSheet:!0},""),this.pushed=!0,window.addEventListener("popstate",this.onPop),window.addEventListener("keydown",this.onKey)),this.updateComplete.then(()=>this.renderRoot.querySelector(".body")?.scrollTo(0,0))}close(e=!1){this._open&&(this._open=!1,window.removeEventListener("popstate",this.onPop),window.removeEventListener("keydown",this.onKey),this.pushed&&!e&&history.back(),this.pushed=!1,setTimeout(()=>{this._open||(this.content=void 0)},320))}shouldUpdate(e){if(!e.has("hass")||e.size>1||!this.content)return!0;let i=e.get("hass"),n=this.content.watched?.();if(!i||!n)return!0;for(let r of n)if(i.states[r]!==this.hass.states[r])return!0;return!1}willUpdate(){this.toggleAttribute("dark",!!this.hass?.themes?.darkMode),this.toggleAttribute("open",this._open)}dragDown(e){window.innerWidth>=760||e.button!==0||e.target.closest("button")||(this.dragStart=e.clientY,this.dragY=0,e.currentTarget.setPointerCapture(e.pointerId))}dragMove(e){if(this.dragStart===void 0)return;this.dragY=Math.max(0,e.clientY-this.dragStart);let i=this.renderRoot.querySelector(".panel");i.style.transition="none",i.style.transform=`translateY(${this.dragY}px)`}dragEnd(){if(this.dragStart===void 0)return;let e=this.renderRoot.querySelector(".panel");e.style.transition="",e.style.transform="",this.dragStart=void 0,this.dragY>90&&this.close()}render(){let e=this.content;return c`
      <div class="backdrop" @click=${()=>this.close()}></div>
      <section class="panel" role="dialog" aria-modal="true" aria-label=${e?.title??""}>
        <header @pointerdown=${this.dragDown} @pointermove=${this.dragMove} @pointerup=${this.dragEnd} @pointercancel=${this.dragEnd}>
          <div class="grabber"></div>
          ${e?.icon?c`<div class="head-icon"><ha-icon .icon=${e.icon}></ha-icon></div>`:p}
          <div class="head-text">
            <h2>${e?.title}</h2>
            ${e?.subtitle&&this.hass?c`<div class="sub">${e.subtitle(this.hass)}</div>`:p}
          </div>
          <button class="close" aria-label="Close" @click=${()=>this.close()}><ha-icon icon="mdi:close"></ha-icon></button>
        </header>
        <div class="body">${e&&this.hass?e.render(this.hass):p}</div>
      </section>
    `}static{this.styles=[y,$,Ze,f`
      :host {
        position: fixed;
        inset: 0;
        z-index: 7;
        pointer-events: none;
      }
      :host([open]) {
        pointer-events: auto;
      }
      .backdrop {
        position: absolute;
        inset: 0;
        background: var(--hc-backdrop);
        opacity: 0;
        transition: opacity 0.28s;
      }
      :host([open]) .backdrop {
        opacity: 1;
      }
      .panel {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        max-height: calc(100% - 44px - env(safe-area-inset-top));
        min-height: 40%;
        display: flex;
        flex-direction: column;
        background: var(--hc-sheet);
        border-radius: 22px 22px 0 0;
        box-shadow: 0 -10px 40px rgba(0, 0, 0, 0.25);
        transform: translateY(105%);
        transition: transform 0.34s cubic-bezier(0.32, 0.72, 0, 1);
      }
      :host([open]) .panel {
        transform: none;
      }
      @media (min-width: 760px) {
        .panel {
          left: auto;
          top: 12px;
          right: 12px;
          bottom: 12px;
          width: min(480px, calc(100% - 24px));
          max-height: none;
          border-radius: 22px;
          transform: translateX(calc(100% + 24px));
        }
      }
      header {
        position: relative;
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 22px 16px 12px 18px;
        touch-action: none;
        cursor: grab;
      }
      @media (min-width: 760px) {
        header {
          cursor: default;
          padding-top: 18px;
        }
        .grabber {
          display: none;
        }
      }
      .grabber {
        position: absolute;
        top: 7px;
        left: 50%;
        width: 36px;
        height: 5px;
        margin-left: -18px;
        border-radius: 3px;
        background: var(--hc-fill-2);
      }
      .head-icon {
        width: 40px;
        height: 40px;
        border-radius: 12px;
        display: grid;
        place-items: center;
        background: var(--hc-fill);
        flex: none;
      }
      .head-text {
        flex: 1;
        min-width: 0;
      }
      h2 {
        margin: 0;
        font-size: 22px;
        font-weight: 700;
        letter-spacing: -0.01em;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .head-text .sub {
        font-size: 14px;
        color: var(--hc-text-2);
        font-weight: 500;
        white-space: normal;
      }
      .close {
        width: 32px;
        height: 32px;
        border-radius: 50%;
        background: var(--hc-fill);
        color: var(--hc-text-2);
        display: grid;
        place-items: center;
        flex: none;
      }
      .close ha-icon {
        --mdc-icon-size: 18px;
      }
      .body {
        flex: 1;
        overflow-y: auto;
        overscroll-behavior: contain;
        padding: 0 16px calc(24px + env(safe-area-inset-bottom));
      }
      .body > :first-child {
        margin-top: 4px;
      }
    `]}};customElements.define("hc-sheet",ce);var he=class{setHass(t){this.hass=t,this.el&&(this.el.hass=t)}open(t){(!this.el||!this.el.isConnected)&&(this.el=document.createElement("hc-sheet"),(yt()?.shadowRoot??document.body).appendChild(this.el)),this.el.hass=this.hass,this.el.show(t)}close(){this.el?.close()}},S=new he;function de(s){let t=1/0,e=1/0,i=-1/0,n=-1/0;for(let[r,a]of s)t=Math.min(t,r),e=Math.min(e,a),i=Math.max(i,r),n=Math.max(n,a);return{x:t,y:e,w:i-t,h:n-e}}function pe(s,t){let e=[...s.rooms.flatMap(n=>n.points),...(s.outdoor??[]).flatMap(n=>n.points)];for(let n of s.openings??[])e.push([n.line[0],n.line[1]],[n.line[2],n.line[3]]);let i=de(e);return{x:i.x-t,y:i.y-t,w:i.w+2*t,h:i.h+2*t}}function ri(s){if(s.label)return s.label;let t=de(s.points);return[t.x+t.w/2,t.y+t.h/2]}var si={w:200,h:120},ai=s=>{let t=de(s.points);return t.w<si.w||t.h<si.h},Ct=s=>s.map(([t,e])=>`${t},${e}`).join(" ");function oi(s,t=28){let[e,i,n,r]=s,a=[];if(r-i>=n-e)for(let l=i+t;l<r;l+=t)a.push([e,l,n,l]);else for(let l=e+t;l<n;l+=t)a.push([l,i,l,r]);return a}var ut={temperature:{comfort:[20,24],step:1.5,low:"Cold",high:"Hot",highArm:"warm"},humidity:{comfort:[40,60],step:5,low:"Dry",high:"Humid",highArm:"cool"}};function li(s,t){let{comfort:e,step:i}=ut[t];return s>e[1]?Math.min(3,Math.ceil((s-e[1])/i-1e-9)):s<e[0]?-Math.min(3,Math.ceil((e[0]-s)/i-1e-9)):0}function ue(s,t){if(s===0)return"var(--plan-mid)";let e=ut[t].highArm;return`var(--plan-${s>0?e:e==="warm"?"cool":"warm"}-${Math.abs(s)})`}function ci(s){let{comfort:t,step:e}=ut[s];return[t[0]-2*e,t[0]-e,t[0],t[1],t[1]+e,t[1]+2*e]}function mt(s,t){if(!s)return[];let e=new Set(s.floors.flatMap(i=>i.rooms.map(n=>n.area)));return[...s.floors.flatMap(i=>(i.openings??[]).map(n=>n.entity)),...t.filter(i=>e.has(i.area)).flatMap(i=>[...x(i.temperature),...x(i.humidity),...i.lights??[],...i.climate??[],...i.openings??[]])]}var Gi=new Set(["playing","paused","buffering"]);function hi(s,t,e,i){let n=t.media_cards?.[e];return n&&Gi.has(s.states[e]?.state)?c`<hc-embed .hass=${s} .config=${n}></hc-embed>`:c`<hc-media .hass=${s} .entity=${e} .label=${i}></hc-media>`}var Mt={names:{}};function T(s,t,e){let i=Mt.names[t];if(i)return i;let n=W(s.states[t]?.attributes.friendly_name??t);return e?Zi(n,e):n}function C(s,t){return c`<div class="st"><span>${s}</span>${t??p}</div>`}function di(s,t){let e=t.some(i=>s.states[i]?.state==="on");return c`<button
    class="st-action"
    @click=${()=>{b("light"),s.callService("light",e?"turn_off":"turn_on",{entity_id:t})}}
  >
    ${e?"Turn all off":"Turn all on"}
  </button>`}function nt(s){return c`<div class="grid">${s}</div>`}function Ji(s,t){let e=z(s.states,t),i=[];e.temperature!==void 0&&i.push(`${e.temperature.toFixed(1)}\xB0`),e.humidity!==void 0&&i.push(`${Math.round(e.humidity)}% humidity`);let n=kt(e,r=>Q(s.states[r]));return n&&i.push(n),i.join(" \xB7 ")}function me(s){return[...x(s.temperature),...x(s.humidity),...s.lights??[],...s.scenes??[],...s.climate??[],...O(s).media,...s.openings??[],...s.sensors??[],...(s.groups??[]).flatMap(t=>t.entities)]}function Rt(s){return{key:`room:${s.area}`,title:s.name??s.area,icon:s.icon,subtitle:t=>Ji(t,s),watched:()=>s.extras?.length||Object.keys(s.media_cards??{}).length?null:me(s),render:t=>{let e=(s.lights??[]).filter(d=>t.states[d]),i=(s.scenes??[]).filter(d=>t.states[d]),n=(s.climate??[]).filter(d=>t.states[d]),r=O(s).media.filter(d=>t.states[d]),a=(s.openings??[]).filter(d=>t.states[d]),l=(s.sensors??[]).filter(d=>t.states[d]),o=x(s.temperature).some(d=>t.states[d]),h=x(s.humidity).some(d=>t.states[d]);return c`
        ${i.length?c`<div class="scroller" style="margin-top:6px">
              ${i.map(d=>c`<hc-scene .hass=${t} .entity=${d} .label=${T(t,d,s.name)}></hc-scene>`)}
            </div>`:p}
        ${e.length?c`${C("Lights",e.length>1?di(t,e):void 0)}
            ${nt(e.map(d=>c`<hc-light .hass=${t} .entity=${d} .label=${T(t,d,s.name)}></hc-light>`))}`:p}
        ${n.length||o||h?c`${C("Climate")}
            ${o||h?c`<div class="trends">
                  ${o?c`<hc-trend-tile .hass=${t} .entity=${s.temperature} measure="temperature"></hc-trend-tile>`:p}
                  ${h?c`<hc-trend-tile .hass=${t} .entity=${s.humidity} measure="humidity"></hc-trend-tile>`:p}
                </div>`:p}
            <div class="stack">
              ${n.map(d=>c`<hc-climate .hass=${t} .entity=${d} .sensor=${s.temperature} .label=${T(t,d,s.name)}></hc-climate>`)}
            </div>`:p}
        ${r.length?c`${C("Media")}
            <div class="stack">${r.map(d=>hi(t,s,d,T(t,d,s.name)))}</div>`:p}
        ${s.extras?.map(d=>c`${d.title?C(d.title):p}
            <div class="stack extra">${d.cards.map(u=>c`<hc-embed .hass=${t} .config=${u}></hc-embed>`)}</div>`)}
        ${s.groups?.map(d=>{let u=d.entities.filter(m=>t.states[m]);return u.length?c`${C(d.title)} ${nt(u.map(m=>c`<hc-entity .hass=${t} .entity=${m} .label=${T(t,m,s.name)}></hc-entity>`))}`:p})}
        ${a.length?c`${C("Doors & windows")}
            ${nt(a.map(d=>c`<hc-entity .hass=${t} .entity=${d} .label=${T(t,d,s.name)}></hc-entity>`))}`:p}
        ${l.length?c`${C("Sensors")}
            ${nt(l.map(d=>c`<hc-entity .hass=${t} .entity=${d} .label=${T(t,d,s.name)}></hc-entity>`))}`:p}
      `}}}function Zi(s,t){let e=[t,t.replace(/'s\b/i,"s"),t.replace(/\s+room$/i,""),t.replace(/'s\s+room$/i,"s bedroom")].filter(Boolean);for(let i of e){let n=new RegExp(`^${i.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}\\s+`,"i");if(n.test(s)){let r=s.replace(n,"");return r.charAt(0).toUpperCase()+r.slice(1)}}return s}function pi(s){let t=()=>s.flatMap(e=>e.lights??[]);return{key:"lights",title:"Lights",icon:"mdi:lightbulb-group",subtitle:e=>{let i=Z(e.states,s).lightsOnCount;return i?`${i} on`:"All off"},watched:t,render:e=>{let i=Z(e.states,s).lightsOn,n=t().filter(r=>e.states[r]);return c`${i.length?c`<div class="st" style="margin-top:4px"><span></span>${di(e,i.flatMap(r=>r.ids))}</div>`:p}
        ${s.filter(r=>(r.lights??[]).some(a=>e.states[a])).map(r=>c`${C(r.name??r.area)}
            ${nt((r.lights??[]).filter(a=>n.includes(a)).map(a=>c`<hc-light .hass=${e} .entity=${a} .label=${T(e,a,r.name)}></hc-light>`))}`)}`}}}function ui(s,t,e){return{key:"climate",title:"Climate",icon:"mdi:thermometer",watched:()=>[...s.flatMap(i=>[...x(i.temperature),...x(i.humidity),...i.climate??[]]),...mt(e,s)],render:i=>{let n=s.flatMap(a=>(a.climate??[]).filter(l=>i.states[l]).map(l=>({r:a,id:l}))),r=s.filter(a=>x(a.temperature).length||x(a.humidity).length);return c`${e?.floors?.length?c`<hc-floorplan .hass=${i} .plan=${e} .rooms=${s} .open=${t}></hc-floorplan>${C("By room")}`:p}
        <hc-climate-overview .hass=${i} .rooms=${r} .open=${t} .toggle=${!e?.floors?.length}></hc-climate-overview>
        ${n.length?c`${C("Air conditioning")}
            <div class="stack">${n.map(({r:a,id:l})=>c`<hc-climate .hass=${i} .entity=${l} .sensor=${a.temperature} .label=${a.name}></hc-climate>`)}</div>`:p}`}}}function mi(s,t,e,i,n="Nothing here"){return{key:s,title:t,icon:e,watched:i,render:r=>{let a=i().filter(l=>r.states[l]);return c`${a.length?c`<div class="grid" style="margin-top:6px">
              ${a.map(l=>c`<hc-entity .hass=${r} .entity=${l} .label=${T(r,l)}></hc-entity>`)}
            </div>`:c`<div class="empty">${n}</div>`}`}}}function gi(s){return{key:"openings",title:"Doors & windows",icon:"mdi:window-open-variant",subtitle:t=>{let e=Z(t.states,s);return e.open.length?`${e.open.length} open`:"All closed"},watched:()=>s.flatMap(t=>t.openings??[]),render:t=>{let e=i=>t.states[i]?.state==="on"?0:_(t.states[i])?1:2;return c`${s.filter(i=>(i.openings??[]).some(n=>t.states[n])).map(i=>c`${C(i.name??i.area)}
            ${nt([...i.openings??[]].filter(n=>t.states[n]).sort((n,r)=>e(n)-e(r)).map(n=>c`<hc-entity .hass=${t} .entity=${n} .label=${T(t,n,i.name)}></hc-entity>`))}`)}`}}}function fi(s){return{key:"media",title:"Media",icon:"mdi:play-circle",watched:()=>s.some(t=>Object.keys(t.media_cards??{}).length)?null:s.flatMap(t=>O(t).media),render:t=>{let e=i=>["playing","on","buffering"].includes(t.states[i]?.state)?0:t.states[i]?.state==="paused"?1:_(t.states[i])?2:3;return c`${s.map(i=>O(i)).filter(i=>i.media.some(n=>t.states[n])).sort((i,n)=>Math.min(...i.media.map(e))-Math.min(...n.media.map(e))).map(i=>c`${C(i.name??i.area)}
              <div class="stack">
                ${[...i.media].filter(n=>t.states[n]).sort((n,r)=>e(n)-e(r)).map(n=>hi(t,i,n,T(t,n,i.name)))}
              </div>`)}`}}}function bi(s,t,e,i){return{key:s,title:t,icon:e,watched:()=>null,render:n=>c`<div class="stack extra" style="margin-top:6px">${i.map(r=>c`<hc-embed .hass=${n} .config=${r}></hc-embed>`)}</div>`}}function vi(s={}){let t=Be()?.config?.home_cards??{},{type:e,...i}=s,n={rooms:[],...t,...i};return Mt.names={...Mt.names,...n.names??{}},n}function Qi(s,t){let e=s.areas?.[t.area];return{...O(t),name:t.name??e?.name??t.area,icon:t.icon??e?.icon??"mdi:texture-box",floor:t.floor??e?.floor_id??void 0}}function xi(s,t,e){return t.floors?.find(i=>i.id===e)?.name??s.floors?.[e]?.name??(e||"Other")}function yi(s,t){return t.floors?.length?t.floors.map(e=>e.id):Object.values(s.floors??{}).sort((e,i)=>(e.level??0)-(i.level??0)).map(e=>e.floor_id)}var E=class extends w{static{this.properties={hass:{attribute:!1},_config:{state:!0}}}setConfig(t){this._config=t}watched(){return null}connectedCallback(){super.connectedCallback(),this.home=vi(this._config)}shouldUpdate(t){if(t.has("_config"))return this.home=vi(this._config),!0;if(!t.has("hass"))return!0;let e=t.get("hass");if(!e||e.themes?.darkMode!==this.hass.themes?.darkMode||e.locale!==this.hass.locale)return!0;let i=this.watched();if(!i)return!0;for(let n of i)if(e.states[n]!==this.hass.states[n])return!0;return!1}willUpdate(t){t.has("hass")&&this.hass&&(this.toggleAttribute("dark",!!this.hass.themes?.darkMode),S.setHass(this.hass))}getCardSize(){return 3}getGridOptions(){return{columns:"full",rows:"auto"}}rooms(){return(this.home.rooms??[]).map(t=>Qi(this.hass,t))}};var ge=s=>S.open(Rt(s)),$i=["var(--hc-blue)","var(--hc-orange)","var(--hc-green)","var(--hc-purple)","var(--hc-teal)"],fe=class extends E{constructor(){super();this.unsubs=[];this.lastFetch=0;this._now=new Date}static{this.properties={...E.properties,_daily:{state:!0},_hourly:{state:!0},_events:{state:!0},_now:{state:!0}}}watched(){return[this.home.weather??"",...this.home.people??[],...this.home.todos??[],...this.home.calendars??[]]}connectedCallback(){super.connectedCallback(),this.clock=setInterval(()=>{this._now=new Date,Date.now()-this.lastFetch>15*6e4&&this.fetchEvents()},6e4),this.hass&&this.subscribe()}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.clock),this.unsubs.forEach(e=>e.then(i=>i()).catch(()=>{})),this.unsubs=[]}updated(e){e.has("hass")&&!e.get("hass")&&this.isConnected&&this.subscribe()}subscribe(){if(this.unsubs.length||!this.hass)return;let e=this.home.weather;if(e)for(let i of["daily","hourly"])this.unsubs.push(this.hass.connection.subscribeMessage(n=>{i==="daily"?this._daily=n.forecast:this._hourly=n.forecast},{type:"weather/subscribe_forecast",forecast_type:i,entity_id:e}));this.fetchEvents()}async fetchEvents(){let e=this.home.calendars??[];if(!e.length||!this.hass)return;this.lastFetch=Date.now();let i=new Date,n=new Date(i.getTime()+7*864e5),r=await Promise.all(e.map(l=>this.hass.callApi("GET",`calendars/${l}?start=${encodeURIComponent(i.toISOString())}&end=${encodeURIComponent(n.toISOString())}`).then(o=>o.map(h=>({...h,calendar:l}))).catch(()=>[]))),a=l=>new Date(l.start.dateTime??`${l.start.date}T00:00:00`).getTime();this._events=r.flat().sort((l,o)=>a(l)-a(o))}eventWhen(e){let i=this.hass.locale.language,n=new Date(e.start.dateTime??`${e.start.date}T00:00:00`),r=new Date;r.setHours(0,0,0,0);let a=Math.floor((new Date(n).setHours(0,0,0,0)-r.getTime())/864e5),l=a<=0?"Today":a===1?"Tomorrow":n.toLocaleDateString(i,{weekday:"long"});return e.start.dateTime?`${l}, ${L(this.hass,n)}`:l}renderWeather(){let e=this.home.weather?this.hass.states[this.home.weather]:void 0;if(!_(e))return p;let i=this._daily?.[0],n=e.attributes.temperature_unit??"\xB0",r=(this._hourly??[]).filter(a=>new Date(a.datetime)>new Date(Date.now()-36e5)).slice(0,8);return c`
      <button class="weather block" @click=${()=>k(this.home.weather)}>
        <div class="w-now">
          <ha-icon class="w-icon" .icon=${Wt[e.state]??"mdi:weather-partly-cloudy"}></ha-icon>
          <div class="w-temp">${Math.round(e.attributes.temperature)}°</div>
          <div class="w-text">
            <div class="name">${qe[e.state]??e.state}</div>
            <div class="sub">
              ${i?.temperature!==void 0?c`H ${Math.round(i.temperature)}° · L ${Math.round(i.templow??i.temperature)}°`:n}
            </div>
          </div>
        </div>
        ${r.length?c`<div class="hours">
              ${r.map((a,l)=>c`<div class="hour">
                  <span class="h-t">${l===0?"Now":new Date(a.datetime).toLocaleTimeString(this.hass.locale.language,{hour:"numeric",hour12:void 0})}</span>
                  <ha-icon .icon=${Wt[a.condition??""]??"mdi:weather-cloudy"}></ha-icon>
                  <span class="h-v">${Math.round(a.temperature??0)}°</span>
                </div>`)}
            </div>`:p}
      </button>
    `}renderPeople(){let e=(this.home.people??[]).map(i=>this.hass.states[i]).filter(Boolean);return e.length?c`<div class="people">
      ${e.map(i=>{let n=i.state==="home",r=wt(this.hass,i),a=n?"Home":i.state==="not_home"?"Away":dt(this.hass,i);return c`<button class="person ${n?"home":""}" @click=${()=>k(i.entity_id)} aria-label="${i.attributes.friendly_name}: ${a}">
          <span class="avatar">${r?c`<img src=${r} alt="" />`:c`<ha-icon icon="mdi:account"></ha-icon>`}</span>
          <span class="p-text"><span class="p-name">${i.attributes.friendly_name}</span><span class="p-where">${a}</span></span>
        </button>`})}
    </div>`:p}renderAgenda(){let e=this.home.calendars??[],i=(this.home.todos??[]).map(a=>this.hass.states[a]).filter(Boolean),n=Date.now(),r=(this._events??[]).filter(a=>new Date(a.end.dateTime??`${a.end.date}T00:00:00`).getTime()>n).slice(0,3);return!e.length&&!i.length?p:c`<div class="agenda block">
      ${e.length?r.length?c`<div class="events">
              ${r.map(a=>c`<a class="event" href="/calendar" style="--c:${$i[e.indexOf(a.calendar)%$i.length]}">
                  <span class="bar"></span>
                  <span class="e-text"><span class="name">${a.summary}</span><span class="sub">${this.eventWhen(a)}</span></span>
                </a>`)}
            </div>`:c`<div class="sub no-events">${this._events?"Nothing on the calendar this week":""}</div>`:p}
      ${i.length?c`<div class="todos">
            ${i.map(a=>{let l=Number(a.state)||0,o=String(a.attributes.friendly_name??a.entity_id).replace(/\s*[☀-⟿️]+\s*$/u,"");return c`<button
                class="chip ${l?"has":""}"
                @click=${()=>S.open(bi(`todo:${a.entity_id}`,o,"mdi:format-list-checks",[{type:"todo-list",entity:a.entity_id,hide_completed:!1}]))}
              >
                <ha-icon icon="mdi:format-list-checks"></ha-icon>${o}<span class="count">${l}</span>
              </button>`})}
          </div>`:p}
    </div>`}render(){if(!this.hass)return p;let e=this.hass.user?.name?.split(" ")[0],i=this._now.toLocaleDateString(this.hass.locale.language,{weekday:"long",day:"numeric",month:"long"});return c`<div class="wrap">
      <div class="hello block">
        <div class="date">${i}</div>
        <h1>${Ye(this._now)}${e?c`, ${e}`:p}</h1>
        ${this.renderPeople()}
      </div>
      ${this.renderWeather()} ${this.renderAgenda()}
    </div>`}static{this.styles=[y,$,f`
      :host {
        display: block;
        container-type: inline-size;
      }
      .wrap {
        display: grid;
        gap: 14px;
        grid-template-columns: 1fr;
      }
      @container (min-width: 760px) {
        .wrap {
          grid-template-columns: 1.15fr 1fr 1fr;
          align-items: stretch;
        }
        .hello {
          padding-top: 4px;
        }
      }
      .block {
        min-width: 0;
      }
      .date {
        font-size: 13px;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: var(--hc-text-2);
      }
      h1 {
        margin: 2px 0 12px;
        font-size: 30px;
        line-height: 1.1;
        font-weight: 800;
        letter-spacing: -0.02em;
      }
      .people {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .person {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 4px 12px 4px 4px;
        border-radius: 24px;
        background: var(--hc-tile);
      }
      .avatar {
        width: 34px;
        height: 34px;
        border-radius: 50%;
        overflow: hidden;
        display: grid;
        place-items: center;
        background: var(--hc-fill);
        box-shadow: 0 0 0 2px var(--hc-text-3);
        filter: grayscale(0.7);
        opacity: 0.8;
      }
      .person.home .avatar {
        box-shadow: 0 0 0 2px var(--hc-green);
        filter: none;
        opacity: 1;
      }
      .avatar img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .p-text {
        display: flex;
        flex-direction: column;
        text-align: left;
      }
      .p-name {
        font-size: 14px;
        font-weight: 600;
      }
      .p-where {
        font-size: 12px;
        color: var(--hc-text-2);
        font-weight: 500;
      }
      .weather {
        display: flex;
        flex-direction: column;
        gap: 10px;
        padding: 12px 14px;
        border-radius: var(--hc-radius);
        background: linear-gradient(160deg, color-mix(in srgb, var(--hc-blue) 28%, var(--hc-tile)), var(--hc-tile));
        text-align: left;
      }
      .w-now {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .w-icon {
        --mdc-icon-size: 34px;
        color: var(--hc-yellow);
      }
      .w-temp {
        font-size: 34px;
        font-weight: 300;
        letter-spacing: -0.02em;
      }
      .w-text {
        min-width: 0;
      }
      .hours {
        display: flex;
        justify-content: space-between;
        gap: 4px;
        overflow: hidden;
      }
      .hour {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 2px;
        min-width: 32px;
        font-size: 12px;
        font-weight: 600;
      }
      .hour ha-icon {
        --mdc-icon-size: 18px;
        color: var(--hc-text-2);
      }
      .h-t {
        color: var(--hc-text-2);
      }
      .agenda {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .events {
        display: flex;
        flex-direction: column;
        gap: 6px;
        padding: 10px 12px;
        border-radius: var(--hc-radius);
        background: var(--hc-tile);
      }
      .event {
        display: flex;
        gap: 10px;
        align-items: stretch;
        color: inherit;
        text-decoration: none;
        min-width: 0;
      }
      .bar {
        width: 4px;
        border-radius: 2px;
        background: var(--c);
        flex: none;
      }
      .e-text {
        display: flex;
        flex-direction: column;
        min-width: 0;
      }
      .no-events {
        padding: 4px 2px;
      }
      .todos {
        display: flex;
        gap: 8px;
        overflow-x: auto;
        scrollbar-width: none;
        margin: 0 -8px;
        padding: 0 8px;
      }
      .todos::-webkit-scrollbar {
        display: none;
      }
      .todos .chip {
        flex: none;
      }
      @container (min-width: 760px) {
        .todos {
          flex-direction: column;
          gap: 0;
          margin: 0;
          padding: 4px 0;
          border-radius: var(--hc-radius);
          background: var(--hc-tile);
          overflow: visible;
        }
        .todos .chip {
          background: none;
          border-radius: 0;
          height: 36px;
          padding: 0 12px;
          justify-content: flex-start;
        }
        .todos .chip + .chip {
          box-shadow: inset 0 0.5px 0 var(--hc-sep);
        }
        .todos .count {
          margin-left: auto;
        }
      }
      .count {
        min-width: 20px;
        height: 20px;
        padding: 0 6px;
        border-radius: 10px;
        background: var(--hc-fill);
        font-size: 12px;
        display: grid;
        place-items: center;
      }
      .chip.has .count {
        background: var(--hc-orange);
        color: #fff;
      }
    `]}};customElements.define("home-header",fe);var be=class extends E{watched(){let t=this.rooms().flatMap(me);return this.home.power&&t.push(this.home.power),t}render(){if(!this.hass)return p;let t=this.rooms(),e=Z(this.hass.states,t),i=e.tempMin===void 0?"\u2013":Math.round(e.tempMin)===Math.round(e.tempMax)?`${Math.round(e.tempMin)}\xB0`:`${Math.round(e.tempMin)}\u2013${Math.round(e.tempMax)}\xB0`,n=We(this.home.power?this.hass.states[this.home.power]:void 0),r=[{key:"climate",icon:"mdi:thermometer",color:"var(--hc-teal)",title:"Climate",value:e.climateOn.length?`${i} \xB7 ${Q(this.hass.states[e.climateOn[0]])}`:i,active:e.climateOn.length>0,open:()=>S.open(ui(t,ge,this.home.plan))},{key:"lights",icon:e.lightsOnCount?"mdi:lightbulb-on":"mdi:lightbulb-outline",color:"var(--hc-yellow)",title:"Lights",value:e.lightsOnCount?`${e.lightsOnCount} on`:"Off",active:e.lightsOnCount>0,open:()=>S.open(pi(t))},{key:"openings",icon:e.open.length?"mdi:window-open-variant":"mdi:window-closed-variant",color:"var(--hc-orange)",title:"Doors & windows",value:e.open.length?`${e.open.length} open`:"Closed",active:e.open.length>0,open:()=>S.open(gi(t))},{key:"media",icon:"mdi:play-circle",color:"var(--hc-purple)",title:"Media",value:e.playing.length?`${e.playing.length} playing`:e.media.length?`${e.media.length} on`:"Off",active:e.media.length>0,open:()=>S.open(fi(t))},...n!==void 0?[{key:"power",icon:"mdi:flash",color:"var(--hc-green)",title:"Power",value:`${Math.round(n)} W`,active:!1,open:()=>k(this.home.power)}]:[]];return c`<div class="chips">
      ${r.map(a=>c`<button class="sum ${a.active?"active":""}" style="--c:${a.color}" @click=${()=>(b("selection"),a.open())}>
          <ha-icon .icon=${a.icon}></ha-icon>
          <span class="text"><span class="t">${a.title}</span><span class="v">${a.value}</span></span>
        </button>`)}
    </div>`}static{this.styles=[y,$,f`
      :host {
        display: block;
        container-type: inline-size;
      }
      .chips {
        display: flex;
        gap: 8px;
        overflow-x: auto;
        scrollbar-width: none;
        margin: 0 -8px;
        padding: 2px 8px;
      }
      .chips::-webkit-scrollbar {
        display: none;
      }
      @container (min-width: 760px) {
        .chips {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          overflow: visible;
        }
      }
      .sum {
        flex: none;
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px 14px 10px 12px;
        border-radius: 16px;
        background: var(--hc-tile);
        text-align: left;
        transition: transform 0.12s, background 0.2s;
      }
      .sum:active {
        transform: scale(0.96);
      }
      .sum ha-icon {
        --mdc-icon-size: 22px;
        color: var(--hc-text-2);
      }
      .sum.active ha-icon {
        color: var(--c);
      }
      .text {
        display: flex;
        flex-direction: column;
        min-width: 0;
      }
      .t {
        font-size: 13px;
        font-weight: 600;
        color: var(--hc-text-2);
        white-space: nowrap;
      }
      .v {
        font-size: 15px;
        font-weight: 600;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
    `]}};customElements.define("home-summary",be);var wi={critical:"var(--hc-red)",warning:"var(--hc-orange)",active:"var(--hc-green)",info:"var(--hc-blue)"},ve=class extends E{watched(){return(this.home.alerts??[]).some(t=>t.type==="battery")?null:(this.home.alerts??[]).flatMap(t=>[t.entity,...t.entities??[],t.progress,t.end,t.remaining].filter(e=>!!e))}tap(t){b("selection");let e=t.tap;if(e&&"action"in e&&e.action==="offline-list"){S.open(mi(t.key,t.title,t.icon,()=>t.entities??[]));return}e?$t(this.hass,e,t.entity):t.entity&&k(t.entity)}render(){if(!this.hass)return p;let t=new Date,e=Xe(this.hass.states,this.home.alerts??[],t);if(this.toggleAttribute("empty",e.length===0),!e.length)return p;let i=e.filter(r=>r.key.startsWith("battery-")||r.key.startsWith("offline-")),n=e.filter(r=>!i.includes(r));return c`${n.length?c`<div class="list">
      ${n.map(r=>c`<div class="alert ${r.severity}" style="--c:${wi[r.severity]}">
          <button class="main" @click=${()=>this.tap(r)}>
            <span class="ic"><ha-icon .icon=${r.icon}></ha-icon></span>
            <span class="text">
              <span class="name">${r.title}</span>
              ${r.message||r.endsAt||r.progress!==void 0?c`<span class="sub"
                    >${[r.progress!==void 0?`${Math.round(r.progress)}%`:"",r.endsAt?`done ${L(this.hass,r.endsAt)} (${Ge(r.endsAt,t)})`:"",r.message??""].filter(Boolean).join(" \xB7 ")}</span
                  >`:p}
            </span>
          </button>
          ${r.dismiss?c`<button class="dismiss" @click=${()=>(b("success"),$t(this.hass,r.dismiss,r.entity))}>Dismiss</button>`:p}
          ${r.progress!==void 0?c`<div class="progress"><div style="width:${r.progress}%"></div></div>`:p}
        </div>`)}
    </div>`:p}
    ${i.length?c`<div class="pills">
          ${i.map(r=>c`<button class="chip pill" style="--c:${wi[r.severity]}" @click=${()=>this.tap(r)} title=${r.message??""}>
              <ha-icon .icon=${r.icon}></ha-icon>${r.title}
            </button>`)}
        </div>`:p}`}static{this.styles=[y,$,f`
      :host {
        display: block;
      }
      :host([empty]) {
        display: none;
      }
      .list {
        display: grid;
        gap: 8px;
        grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      }
      .pills {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .list + .pills {
        margin-top: 8px;
      }
      .pill {
        height: 30px;
        padding: 0 12px 0 10px;
        font-size: 13px;
        color: var(--hc-text-2);
      }
      .pill ha-icon {
        --mdc-icon-size: 16px;
        color: var(--c);
      }
      .alert {
        position: relative;
        display: flex;
        align-items: center;
        border-radius: 16px;
        background: var(--hc-tile);
        overflow: hidden;
      }
      .alert.critical {
        background: color-mix(in srgb, var(--hc-red) 22%, var(--hc-tile));
      }
      .main {
        flex: 1;
        min-width: 0;
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 10px 12px;
        text-align: left;
      }
      .ic {
        width: 36px;
        height: 36px;
        border-radius: 50%;
        display: grid;
        place-items: center;
        background: color-mix(in srgb, var(--c) 22%, transparent);
        color: var(--c);
        flex: none;
      }
      .critical .ic {
        background: var(--c);
        color: #fff;
        animation: pulse 1.6s ease-in-out infinite;
      }
      @keyframes pulse {
        50% {
          box-shadow: 0 0 0 6px color-mix(in srgb, var(--hc-red) 25%, transparent);
        }
      }
      .text {
        display: flex;
        flex-direction: column;
        min-width: 0;
      }
      .sub {
        white-space: normal;
      }
      .dismiss {
        margin-right: 10px;
        padding: 7px 12px;
        border-radius: 14px;
        background: var(--hc-fill);
        font-size: 14px;
        font-weight: 600;
        flex: none;
      }
      .progress {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        height: 3px;
        background: var(--hc-fill);
      }
      .progress div {
        height: 100%;
        background: var(--c);
        transition: width 0.4s;
      }
    `]}};customElements.define("home-alerts",ve);var xe=class extends E{static{this.properties={...E.properties,_armed:{state:!0}}}watched(){return(this.home.actions??[]).map(t=>t.entity).filter(t=>!!t)}run(t){let e=this.home.actions[t];if(e.confirm&&this._armed!==t){b("warning"),this._armed=t,clearTimeout(this.armTimer),this.armTimer=setTimeout(()=>this._armed=void 0,3500);return}this._armed=void 0,b("success"),$t(this.hass,e.tap)}render(){return this.hass?c`<div class="actions">
      ${(this.home.actions??[]).map((t,e)=>{let i=t.entity?this.hass.states[t.entity]?.state==="on":!1,n=this._armed===e;return c`<button class="tile ${i?"on":""} ${n?"armed":""}" @click=${()=>this.run(e)}>
          <span class="badge-icon"><ha-icon .icon=${t.icon??"mdi:play"}></ha-icon></span>
          <span class="text">
            <span class="name">${t.name}</span>
            ${n?c`<span class="sub confirm">${typeof t.confirm=="string"?t.confirm:"Tap again to run"}</span>`:p}
          </span>
        </button>`})}
    </div>`:p}static{this.styles=[y,$,f`
      :host {
        display: block;
        container-type: inline-size;
      }
      .actions {
        display: grid;
        gap: var(--hc-gap);
        grid-template-columns: repeat(2, 1fr);
      }
      @container (min-width: 560px) {
        .actions {
          grid-template-columns: repeat(auto-fill, minmax(170px, 1fr));
        }
      }
      .tile {
        min-height: 56px;
      }
      .badge-icon {
        color: var(--hc-indigo);
        background: color-mix(in srgb, var(--hc-indigo) 18%, transparent);
      }
      .armed {
        background: color-mix(in srgb, var(--hc-orange) 22%, var(--hc-tile));
      }
      .armed .badge-icon {
        color: var(--hc-orange);
        background: color-mix(in srgb, var(--hc-orange) 22%, transparent);
      }
      .confirm {
        color: var(--hc-orange);
      }
    `]}};customElements.define("home-actions",xe);var ye=class extends E{watched(){return this.rooms().flatMap(t=>[...x(t.temperature),...x(t.humidity),...t.lights??[],...t.climate??[],...O(t).media,...t.openings??[],t.light_group??""])}toggleLights(t,e){t.stopPropagation(),b("light");let i=z(this.hass.states,e),n=e.light_group??i.lights;this.hass.callService("light",i.lightsOn.length?"turn_off":"turn_on",{entity_id:n})}tile(t){let e=z(this.hass.states,t),i=kt(e,a=>Q(this.hass.states[a])),n=[e.temperature!==void 0?`${e.temperature.toFixed(1)}\xB0`:"",e.humidity!==void 0?`${Math.round(e.humidity)}%`:""].filter(Boolean).join(" \xB7 "),r=e.lightsOn.length>0;return c`<div class="room ${r?"lit":""} ${e.open.length?"open":""}" role="button" tabindex="0" @click=${()=>(b("selection"),ge(t))} @keydown=${a=>a.key==="Enter"&&ge(t)}>
      <div class="top">
        <span class="r-icon"><ha-icon .icon=${t.icon}></ha-icon></span>
        <span class="flags">
          ${e.open.length?c`<span class="flag orange" title="Open"><ha-icon icon="mdi:window-open-variant"></ha-icon></span>`:p}
          ${e.media.length?c`<span class="flag purple" title=${e.mediaLabel??""}><ha-icon .icon=${e.mediaLabel==="Playing"?"mdi:play":"mdi:television"}></ha-icon></span>`:p}
          ${e.climate.length?c`<span class="flag teal" title="AC on"><ha-icon icon="mdi:air-conditioner"></ha-icon></span>`:p}
          ${e.lights.length?c`<button class="bulb" aria-label=${r?`Turn off ${t.name} lights`:`Turn on ${t.name} lights`} @click=${a=>this.toggleLights(a,t)}>
                <ha-icon .icon=${r?"mdi:lightbulb-on":"mdi:lightbulb-outline"}></ha-icon>
              </button>`:p}
        </span>
      </div>
      <div class="r-name">${t.name}</div>
      <div class="r-sub">${n||"\xA0"}</div>
      <div class="r-line">${i||(e.offline.length?`${e.offline.length} offline`:"\xA0")}</div>
    </div>`}render(){if(!this.hass)return p;let t=this.rooms(),e=Je(t,yi(this.hass,this.home)),i=e.length>1;return c`${e.map(n=>c`${i?c`<div class="floor">${xi(this.hass,this.home,n.floor)}</div>`:p}
        <div class="rooms">${n.rooms.map(r=>this.tile(r))}</div>`)}`}static{this.styles=[y,$,f`
      :host {
        display: block;
      }
      .floor {
        font-size: 20px;
        font-weight: 700;
        letter-spacing: -0.01em;
        margin: 18px 4px 10px;
      }
      .floor:first-child {
        margin-top: 4px;
      }
      .rooms {
        display: grid;
        gap: var(--hc-gap);
        grid-template-columns: repeat(auto-fill, minmax(158px, 1fr));
      }
      .room {
        position: relative;
        display: flex;
        flex-direction: column;
        padding: 12px 12px 12px 14px;
        min-height: 118px;
        border-radius: 20px;
        background: var(--hc-tile);
        box-shadow: var(--hc-shadow);
        cursor: pointer;
        user-select: none;
        -webkit-user-select: none;
        -webkit-tap-highlight-color: transparent;
        transition: transform 0.12s, background 0.2s;
      }
      .room:active {
        transform: scale(0.97);
      }
      @media (hover: hover) {
        .room:hover {
          background: var(--hc-tile-hover);
        }
      }
      .room:focus-visible {
        outline: 2px solid var(--hc-blue);
        outline-offset: 2px;
      }
      .top {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        margin-bottom: auto;
        padding-bottom: 8px;
      }
      .r-icon {
        width: 38px;
        height: 38px;
        border-radius: 12px;
        display: grid;
        place-items: center;
        background: var(--hc-fill);
        color: var(--hc-text);
      }
      .lit .r-icon {
        background: color-mix(in srgb, var(--hc-yellow) 24%, transparent);
        color: var(--hc-yellow);
      }
      .flags {
        display: flex;
        gap: 4px;
        align-items: center;
      }
      .flag {
        width: 24px;
        height: 24px;
        border-radius: 50%;
        display: grid;
        place-items: center;
      }
      .flag ha-icon {
        --mdc-icon-size: 15px;
      }
      .flag.orange {
        color: var(--hc-orange);
        background: color-mix(in srgb, var(--hc-orange) 20%, transparent);
      }
      .flag.purple {
        color: var(--hc-purple);
        background: color-mix(in srgb, var(--hc-purple) 20%, transparent);
      }
      .flag.teal {
        color: var(--hc-teal);
        background: color-mix(in srgb, var(--hc-teal) 20%, transparent);
      }
      .bulb {
        width: 38px;
        height: 38px;
        margin: -2px -2px 0 2px;
        border-radius: 50%;
        display: grid;
        place-items: center;
        background: var(--hc-fill);
        color: var(--hc-text-2);
        transition: background 0.2s, color 0.2s, transform 0.12s;
      }
      .bulb:active {
        transform: scale(0.9);
      }
      .lit .bulb {
        background: var(--hc-yellow);
        color: #1c1c1e;
      }
      .r-name {
        font-size: 16px;
        font-weight: 700;
        letter-spacing: -0.01em;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .r-sub,
      .r-line {
        font-size: 13px;
        font-weight: 500;
        color: var(--hc-text-2);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .r-sub {
        color: var(--hc-text);
        font-variant-numeric: tabular-nums;
      }
      .open .r-line {
        color: var(--hc-orange);
      }
    `]}};customElements.define("home-rooms",ye);window.customCards=window.customCards??[];window.customCards.push({type:"home-header",name:"Home: header",description:"Greeting, people, weather and agenda"},{type:"home-summary",name:"Home: summary",description:"Climate, lights, doors & windows, media at a glance"},{type:"home-alerts",name:"Home: alerts",description:"Leaks, running appliances, low batteries, offline sensors"},{type:"home-actions",name:"Home: actions",description:"Scene and script buttons"},{type:"home-rooms",name:"Home: rooms",description:"Room tiles that open a room sheet"},{type:"home-floorplan",name:"Home: floor plan",description:"Rooms coloured by temperature or humidity, with lights, AC and open windows"});var tn={up:"DPAD_UP",down:"DPAD_DOWN",left:"DPAD_LEFT",right:"DPAD_RIGHT",center:"DPAD_CENTER",back:"BACK",home:"HOME",play_pause:"MEDIA_PLAY_PAUSE",volume_up:"VOLUME_UP",volume_down:"VOLUME_DOWN",rewind:"MEDIA_REWIND",fast_forward:"MEDIA_FAST_FORWARD"},en=new Set(["up","down","left","right","volume_up","volume_down"]),$e=class extends E{watched(){return[this._config?.entity]}get commands(){return{...tn,...this._config?.commands??{}}}send(t){let e=this.commands[t];e&&(b("selection"),this.hass.callService("remote","send_command",{entity_id:this._config.entity,command:e}))}press(t,e){if(t.preventDefault(),t.currentTarget.setPointerCapture?.(t.pointerId),this.send(e),!en.has(e))return;let i=n=>{this.repeat=setTimeout(()=>{this.send(e),i(150)},n)};i(450)}release(){clearTimeout(this.repeat),this.repeat=void 0}btn(t,e,i,n=""){return c`<button
      class="b ${n}"
      aria-label=${i}
      @pointerdown=${r=>this.press(r,t)}
      @pointerup=${this.release}
      @pointercancel=${this.release}
      @pointerleave=${this.release}
      @keydown=${r=>(r.key==="Enter"||r.key===" ")&&this.send(t)}
    >
      <ha-icon .icon=${e}></ha-icon>
    </button>`}disconnectedCallback(){super.disconnectedCallback(),this.release()}render(){if(!this.hass||!this._config)return p;let t=this.hass.states[this._config.entity],e=_(t);return c`<div class="remote ${e?"":"unavailable"}">
      ${this._config.title?c`<div class="title">${this._config.title}</div>`:p}
      <div class="pad">
        ${this.btn("up","mdi:chevron-up","Up","dir up")} ${this.btn("left","mdi:chevron-left","Left","dir left")}
        ${this.btn("center","mdi:circle-small","OK","ok")} ${this.btn("right","mdi:chevron-right","Right","dir right")}
        ${this.btn("down","mdi:chevron-down","Down","dir down")}
      </div>
      <div class="row">
        ${this.btn("back","mdi:arrow-left","Back")} ${this.btn("home","mdi:home-outline","Home")} ${this.btn("play_pause","mdi:play-pause","Play or pause")}
      </div>
      <div class="row">
        ${this.btn("rewind","mdi:rewind","Rewind")}
        <div class="vol">${this.btn("volume_down","mdi:minus","Volume down")}<ha-icon icon="mdi:volume-high"></ha-icon>${this.btn("volume_up","mdi:plus","Volume up")}</div>
        ${this.btn("fast_forward","mdi:fast-forward","Fast forward")}
      </div>
    </div>`}static{this.styles=[y,$,f`
      :host {
        display: block;
      }
      .remote {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 14px;
        padding: 18px 12px;
        border-radius: var(--hc-radius);
        background: var(--hc-tile);
      }
      .unavailable {
        opacity: 0.5;
      }
      .title {
        font-size: 15px;
        font-weight: 600;
        color: var(--hc-text-2);
      }
      .pad {
        position: relative;
        width: 210px;
        height: 210px;
        border-radius: 50%;
        background: var(--hc-fill);
        touch-action: none;
      }
      .b {
        display: grid;
        place-items: center;
        width: 56px;
        height: 56px;
        border-radius: 50%;
        background: var(--hc-fill);
        color: var(--hc-text);
        touch-action: none;
        user-select: none;
        -webkit-user-select: none;
        transition: background 0.1s, transform 0.1s;
      }
      .b:active {
        background: var(--hc-fill-2);
        transform: scale(0.94);
      }
      .dir {
        position: absolute;
        background: transparent;
        color: var(--hc-text-2);
      }
      .dir ha-icon {
        --mdc-icon-size: 30px;
      }
      .up {
        top: 6px;
        left: 77px;
      }
      .down {
        bottom: 6px;
        left: 77px;
      }
      .left {
        left: 6px;
        top: 77px;
      }
      .right {
        right: 6px;
        top: 77px;
      }
      .ok {
        position: absolute;
        left: 60px;
        top: 60px;
        width: 90px;
        height: 90px;
        background: var(--hc-fill-2);
      }
      .ok ha-icon {
        --mdc-icon-size: 34px;
      }
      .row {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 18px;
      }
      .vol {
        display: flex;
        align-items: center;
        gap: 4px;
        border-radius: 28px;
        background: var(--hc-fill);
        color: var(--hc-text-2);
      }
      .vol .b {
        background: transparent;
        color: var(--hc-text);
      }
      .vol ha-icon {
        --mdc-icon-size: 18px;
      }
    `]}};customElements.define("home-remote",$e);window.customCards=window.customCards??[];window.customCards.push({type:"home-remote",name:"Home: remote",description:"Apple TV Remote-style pad for an Android TV remote entity"});var _i=24,we=96,X=we,nn={cool:["mdi:snowflake","var(--hc-blue)"],heat:["mdi:fire","var(--hc-orange)"],dry:["mdi:water-percent","var(--hc-teal)"],fan_only:["mdi:fan","var(--hc-teal)"],heat_cool:["mdi:thermostat-auto","var(--hc-teal)"],auto:["mdi:thermostat-auto","var(--hc-teal)"]},ki=(s,t)=>s==null?"":`${s.toFixed(A[t].digits)}${A[t].unit}`,_e=class extends w{static{this.properties={hass:{attribute:!1},plan:{attribute:!1},rooms:{attribute:!1},open:{attribute:!1},_measure:{state:!0},_data:{state:!0},_at:{state:!0}}}constructor(){super(),this._measure=D.value,this._at=X}connectedCallback(){super.connectedCallback(),this._measure=D.value,this.off=D.on(t=>this._measure=t)}disconnectedCallback(){super.disconnectedCallback(),this.off?.()}byArea(){return new Map(this.rooms.map(t=>[t.area,t]))}sensor(t,e){if(!t)return;let i=e==="temperature"?t.temperature:t.humidity;return P(this.hass.states,i)?.entity_id??x(i)[0]}shouldUpdate(t){if(t.size>1||!t.has("hass"))return!0;let e=t.get("hass");return!e||e.themes?.darkMode!==this.hass.themes?.darkMode?!0:mt(this.plan,this.rooms).some(i=>e.states[i]!==this.hass.states[i])}willUpdate(){this.toggleAttribute("dark",!!this.hass?.themes?.darkMode);let t=this._measure;this._at===X||this.loading===t||this._data?.measure===t&&Date.now()-this._data.end<5*6e4||this.load(t)}load(t){this.loading=t;let e=this.byArea(),i=[...new Set(this.plan.floors.flatMap(n=>n.rooms.map(r=>this.sensor(e.get(r.area),t))).filter(n=>!!n))];tt(this.hass,i,_i).then(n=>{if(this.loading=void 0,this._measure!==t)return;let r=Date.now(),a=r-_i*36e5;this._data={measure:t,series:Object.fromEntries(i.map(l=>[l,et(n[l],a,r,we)])),start:a,end:r}})}value(t){let e=this.sensor(t,this._measure);if(!e)return null;if(this._at===X){let n=P(this.hass.states,e);return n?Number(n.state):null}let i=this._data;return i?.measure===this._measure?i.series[e]?.[this._at]??null:null}setMeasure(t){b("selection"),D.set(t)}when(){if(this._at===X)return"Now";let t=this._data;return t?L(this.hass,new Date(t.start+(this._at+.5)/we*(t.end-t.start))):"\u2026"}floor(t,e,i){let n=this.plan.wall??24,r=pe(t,n),a=this._at===X,l=t.rooms.map(h=>{let d=i.get(h.area),u=this.value(d),m=u!==null?ue(li(u,this._measure),this._measure):`url(#nodata-${e})`;return{p:h,r:d,v:u,fill:m}}),o=(t.openings??[]).map(h=>({o:h,open:a&&this.hass.states[h.entity]?.state==="on"}));return c`<figure class="floor" style="flex:${r.w} 1 0">
      ${t.name?c`<figcaption>${t.name}</figcaption>`:p}
      <div class="box" style="aspect-ratio:${r.w} / ${r.h}">
        <svg viewBox="${r.x} ${r.y} ${r.w} ${r.h}" aria-hidden="true">
          <defs>
            <pattern id="hatch-${e}" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="16" class="hatch"></line>
            </pattern>
            <pattern id="nodata-${e}" width="22" height="22" patternUnits="userSpaceOnUse">
              <rect width="22" height="22" class="nodata-bg"></rect>
              <circle cx="11" cy="11" r="2.2" class="nodata-dot"></circle>
            </pattern>
          </defs>
          ${(t.outdoor??[]).map(h=>M`<polygon class=${h.kind==="shaft"?"shaft":"outdoor"} points=${Ct(h.points)} style="fill:url(#hatch-${e})"></polygon>`)}
          <g class="walls">${t.rooms.map(h=>M`<polygon points=${Ct(h.points)} style="stroke-width:${n*2}px"></polygon>`)}</g>
          ${l.map(h=>M`<polygon
              class="room"
              points=${Ct(h.p.points)}
              style="fill:${h.fill}"
              @click=${()=>h.r&&(b("selection"),this.open(h.r))}
            ></polygon>`)}
          ${t.rooms.filter(h=>h.stairs).flatMap(h=>oi(h.stairs).map(([d,u,m,v])=>M`<line class="tread" x1=${d} y1=${u} x2=${m} y2=${v}></line>`))}
          ${o.map(({o:h,open:d})=>M`<line class="opening ${d?"open":""}" x1=${h.line[0]} y1=${h.line[1]} x2=${h.line[2]} y2=${h.line[3]} style="stroke-width:${d?n*.9:n*.35}px"></line>`)}
        </svg>
        ${l.map(h=>this.label(h.p,h.r,h.v,r))}
      </div>
    </figure>`}label(t,e,i,n){if(!e)return p;let[r,a]=ri(t),o=this._at===X?z(this.hass.states,e):void 0,h=[];o?.lightsOn.length&&h.push(["mdi:lightbulb-on","var(--hc-yellow)","Lights on"]);for(let m of o?.climate??[]){let v=this.hass.states[m]?.state??"",[g,Y]=nn[v]??["mdi:air-conditioner","var(--hc-teal)"];h.push([g,Y,`AC ${v.replace("_"," ")}`])}o?.open.length&&h.push(["mdi:window-open-variant","var(--hc-orange)",`${o.open.length} open`]);let d=ai(t),u=ki(i,this._measure);return!u&&!h.length&&d?p:c`<div class="label ${d?"compact":""}" style="left:${(r-n.x)/n.w*100}%;top:${(a-n.y)/n.h*100}%">
      ${d?p:c`<span class="name">${e.name}</span>`}
      <span class="line">
        ${u?c`<span class="value">${u}</span>`:p}
        ${h.map(([m,v,g])=>c`<ha-icon .icon=${m} style="color:${v}" title=${g}></ha-icon>`)}
      </span>
    </div>`}legend(){let t=this._measure,e=ut[t],i=ci(t),n=A[t].unit,r=a=>`${Number.isInteger(a)?a:a.toFixed(1)}${n}`;return c`<div class="legend" aria-hidden="true">
      <div class="scale">
        ${[-3,-2,-1,0,1,2,3].map(a=>c`<span class="cell ${a===0?"mid":""}" style="background:${ue(a,t)}"></span>`)}
      </div>
      <div class="ticks">
        ${i.map((a,l)=>c`<span style="left:${(l+1)/7*100}%">${r(a)}</span>`)}
      </div>
      <div class="ends"><span>${e.low}</span><span>Comfort ${e.comfort[0]}–${e.comfort[1]}${n}</span><span>${e.high}</span></div>
      <div class="keys">
        <span><i class="sw nodata"></i>No sensor</span>
        <span><i class="sw outdoor"></i>Outdoor</span>
        <span><i class="sw open"></i>Open</span>
      </div>
    </div>`}aria(t){let e=this.plan.floors.flatMap(i=>i.rooms.map(n=>{let r=t.get(n.area),a=ki(this.value(r),this._measure);return r&&a?`${r.name} ${a}`:""}).filter(Boolean));return`${A[this._measure].label} by room, ${this.when()}: ${e.join(", ")}`}render(){if(!this.plan?.floors?.length||!this.hass)return p;let t=this.byArea(),e=this.plan.floors.flatMap(i=>i.rooms.map(n=>t.get(n.area)).filter(n=>!!n));return c`
      <div class="bar">
        <div class="seg" role="tablist">
          ${["temperature","humidity"].map(i=>c`<button role="tab" aria-selected=${i===this._measure?"true":"false"} class=${i===this._measure?"sel":""} @click=${()=>this.setMeasure(i)}>
              ${A[i].label}
            </button>`)}
        </div>
        <span class="when">${this.when()}</span>
      </div>
      <div class="floors" role="img" aria-label=${this.aria(t)}>${this.plan.floors.map((i,n)=>this.floor(i,n,t))}</div>
      <div class="time">
        <input
          type="range"
          min="0"
          max=${X}
          .value=${String(this._at)}
          aria-label="Time"
          aria-valuetext=${this.when()}
          @input=${i=>this._at=Number(i.target.value)}
        />
        <div class="axis"><span>24 h ago</span><span>12 h</span><span>Now</span></div>
      </div>
      ${this.legend()}
      <div class="sr">
        ${e.map(i=>c`<button @click=${()=>this.open(i)}>${i.name}</button>`)}
      </div>
    `}static{this.styles=[y,$,f`
      :host {
        display: block;
        position: relative;
        max-width: var(--plan-max-width, none);
        margin: 0 auto;
        --plan-mid: #ffffff;
        --plan-cool-1: #c4dcfb;
        --plan-cool-2: #94c0f6;
        --plan-cool-3: #64a2ee;
        --plan-warm-1: #fdd6a6;
        --plan-warm-2: #fbb86a;
        --plan-warm-3: #f39a3a;
        --plan-wall: #48484a;
        --plan-empty: #f2f2f7;
      }
      :host([dark]) {
        --plan-mid: #2c2c2e;
        --plan-cool-1: #26466e;
        --plan-cool-2: #22579a;
        --plan-cool-3: #2068c4;
        --plan-warm-1: #5a4024;
        --plan-warm-2: #7c521c;
        --plan-warm-3: #9e6414;
        --plan-wall: #8e8e93;
        --plan-empty: #1c1c1e;
      }
      .bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin: 8px 0 10px;
      }
      .when {
        font-size: 13px;
        font-weight: 600;
        color: var(--hc-text-2);
        font-variant-numeric: tabular-nums;
      }
      .floors {
        display: flex;
        gap: 14px;
        align-items: flex-start;
      }
      .floor {
        margin: 0;
        min-width: 0;
      }
      figcaption {
        font-size: 13px;
        font-weight: 600;
        color: var(--hc-text-2);
        margin-bottom: 6px;
      }
      .box {
        position: relative;
        width: 100%;
      }
      svg {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        overflow: visible;
      }
      .walls polygon {
        fill: var(--plan-wall);
        stroke: var(--plan-wall);
        stroke-linejoin: miter;
      }
      .room {
        cursor: pointer;
        stroke: transparent;
        stroke-width: 2px;
        vector-effect: non-scaling-stroke;
        transition: fill 0.3s;
      }
      .room:hover {
        stroke: var(--hc-text);
      }
      .outdoor,
      .shaft {
        stroke: var(--plan-wall);
        stroke-width: 1px;
        vector-effect: non-scaling-stroke;
      }
      .shaft {
        stroke-width: 2px;
      }
      .hatch {
        stroke: var(--hc-text-3);
        stroke-width: 2px;
      }
      .nodata-bg {
        fill: var(--plan-empty);
      }
      .nodata-dot {
        fill: var(--hc-text-3);
      }
      .tread {
        stroke: var(--hc-text-3);
        stroke-width: 1.5px;
        vector-effect: non-scaling-stroke;
        pointer-events: none;
      }
      .opening {
        stroke: var(--plan-empty);
        pointer-events: none;
      }
      .opening.open {
        stroke: var(--hc-orange);
        stroke-linecap: round;
      }
      .label {
        position: absolute;
        transform: translate(-50%, -50%);
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        pointer-events: none;
        line-height: 1.15;
        white-space: nowrap;
      }
      .name {
        font-size: 11px;
        font-weight: 600;
        color: var(--hc-text-2);
      }
      :host([dark]) .name {
        color: rgba(235, 235, 245, 0.75);
      }
      .value {
        font-size: 15px;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        letter-spacing: -0.01em;
      }
      .compact .value {
        font-size: 12px;
      }
      .line {
        display: flex;
        align-items: center;
        gap: 3px;
        --mdc-icon-size: 14px;
      }
      .time {
        margin: 12px 0 4px;
      }
      input[type="range"] {
        width: 100%;
        margin: 0;
        accent-color: var(--hc-text);
        height: 24px;
        cursor: pointer;
      }
      .axis {
        display: flex;
        justify-content: space-between;
        font-size: 11px;
        color: var(--hc-text-2);
      }
      .legend {
        margin-top: 12px;
        font-size: 11px;
        color: var(--hc-text-2);
      }
      .scale {
        display: grid;
        grid-template-columns: repeat(7, 1fr);
        gap: 2px;
        height: 10px;
      }
      .cell {
        border-radius: 2px;
      }
      .cell.mid {
        box-shadow: inset 0 0 0 1px var(--hc-fill-2);
      }
      .ticks {
        position: relative;
        height: 15px;
        font-variant-numeric: tabular-nums;
      }
      .ticks span {
        position: absolute;
        top: 2px;
        transform: translateX(-50%);
      }
      .ends,
      .keys {
        display: flex;
        justify-content: space-between;
        gap: 12px;
      }
      .keys {
        justify-content: flex-start;
        margin-top: 8px;
      }
      .keys span {
        display: inline-flex;
        align-items: center;
        gap: 5px;
      }
      .sw {
        display: inline-block;
        width: 12px;
        height: 12px;
        border-radius: 3px;
        box-shadow: inset 0 0 0 1px var(--hc-fill-2);
      }
      .sw.nodata {
        background: radial-gradient(circle, var(--hc-text-3) 1.5px, var(--plan-empty) 1.6px) 0 0 / 6px 6px;
      }
      .sw.outdoor {
        background: repeating-linear-gradient(45deg, var(--hc-text-3) 0 1.5px, transparent 1.5px 5px);
      }
      .sw.open {
        background: var(--hc-orange);
        box-shadow: none;
        height: 4px;
        border-radius: 2px;
      }
      /* Keyboard and screen reader route to each room. */
      .sr {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
      }
      .sr:focus-within {
        position: static;
        width: auto;
        height: auto;
        clip-path: none;
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-top: 10px;
      }
      .sr button {
        padding: 4px 10px;
        border-radius: 8px;
        background: var(--hc-fill);
        font-size: 13px;
      }
    `]}};customElements.define("hc-floorplan",_e);var ke=class extends E{watched(){return mt(this.home.plan,this.rooms())}render(){if(!this.hass)return p;if(!this.home.plan?.floors?.length)return c`<div class="empty">Add <code>plan:</code> to <code>home_cards</code> to draw the floor plan.</div>`;let t=this._config?.max_height??520,e=this.home.plan.wall??24,i=this.home.plan.floors.map(r=>pe(r,e)),n=i.reduce((r,a)=>r+a.w,0)/Math.max(...i.map(r=>r.h));return c`<div class="card" style="--plan-max-width:${Math.round(t*n)}px">
      <hc-floorplan .hass=${this.hass} .plan=${this.home.plan} .rooms=${this.rooms()} .open=${r=>S.open(Rt(r))}></hc-floorplan>
    </div>`}static{this.styles=[y,$,f`
      .card {
        border-radius: var(--hc-radius);
        background: var(--hc-tile);
        padding: 8px 16px 14px;
      }
      .empty {
        padding: 16px;
        color: var(--hc-text-2);
      }
    `]}};customElements.define("home-floorplan",ke);var sn="0.3.0";console.info(`%c HOME-CARDS %c ${sn} `,"color:#fff;background:#0a84ff;font-weight:700;border-radius:4px 0 0 4px","color:#0a84ff;background:#1c1c1e;border-radius:0 4px 4px 0");
