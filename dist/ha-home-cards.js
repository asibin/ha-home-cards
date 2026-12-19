var Et=globalThis,St=Et.ShadowRoot&&(Et.ShadyCSS===void 0||Et.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Vt=Symbol(),Ue=new WeakMap,ct=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==Vt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(St&&t===void 0){let i=e!==void 0&&e.length===1;i&&(t=Ue.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&Ue.set(e,t))}return t}toString(){return this.cssText}},je=n=>new ct(typeof n=="string"?n:n+"",void 0,Vt),v=(n,...t)=>{let e=n.length===1?n[0]:t.reduce((i,s,r)=>i+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+n[r+1],n[0]);return new ct(e,n,Vt)},Ie=(n,t)=>{if(St)n.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let i=document.createElement("style"),s=Et.litNonce;s!==void 0&&i.setAttribute("nonce",s),i.textContent=e.cssText,n.appendChild(i)}},Bt=St?n=>n:n=>n instanceof CSSStyleSheet?(t=>{let e="";for(let i of t.cssRules)e+=i.cssText;return je(e)})(n):n;var{is:Qi,defineProperty:tn,getOwnPropertyDescriptor:en,getOwnPropertyNames:nn,getOwnPropertySymbols:sn,getPrototypeOf:rn}=Object,At=globalThis,Fe=At.trustedTypes,an=Fe?Fe.emptyScript:"",on=At.reactiveElementPolyfillSupport,dt=(n,t)=>n,Wt={toAttribute(n,t){switch(t){case Boolean:n=n?an:null;break;case Object:case Array:n=n==null?n:JSON.stringify(n)}return n},fromAttribute(n,t){let e=n;switch(t){case Boolean:e=n!==null;break;case Number:e=n===null?null:Number(n);break;case Object:case Array:try{e=JSON.parse(n)}catch{e=null}}return e}},Be=(n,t)=>!Qi(n,t),Ve={attribute:!0,type:String,converter:Wt,reflect:!1,useDefault:!1,hasChanged:Be};Symbol.metadata??=Symbol("metadata"),At.litPropertyMetadata??=new WeakMap;var U=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=Ve){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let i=Symbol(),s=this.getPropertyDescriptor(t,i,e);s!==void 0&&tn(this.prototype,t,s)}}static getPropertyDescriptor(t,e,i){let{get:s,set:r}=en(this.prototype,t)??{get(){return this[e]},set(a){this[e]=a}};return{get:s,set(a){let l=s?.call(this);r?.call(this,a),this.requestUpdate(t,l,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??Ve}static _$Ei(){if(this.hasOwnProperty(dt("elementProperties")))return;let t=rn(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(dt("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(dt("properties"))){let e=this.properties,i=[...nn(e),...sn(e)];for(let s of i)this.createProperty(s,e[s])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[i,s]of e)this.elementProperties.set(i,s)}this._$Eh=new Map;for(let[e,i]of this.elementProperties){let s=this._$Eu(e,i);s!==void 0&&this._$Eh.set(s,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let i=new Set(t.flat(1/0).reverse());for(let s of i)e.unshift(Bt(s))}else t!==void 0&&e.push(Bt(t));return e}static _$Eu(t,e){let i=e.attribute;return i===!1?void 0:typeof i=="string"?i:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Ie(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){let i=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,i);if(s!==void 0&&i.reflect===!0){let r=(i.converter?.toAttribute!==void 0?i.converter:Wt).toAttribute(e,i.type);this._$Em=t,r==null?this.removeAttribute(s):this.setAttribute(s,r),this._$Em=null}}_$AK(t,e){let i=this.constructor,s=i._$Eh.get(t);if(s!==void 0&&this._$Em!==s){let r=i.getPropertyOptions(s),a=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:Wt;this._$Em=s;let l=a.fromAttribute(e,r.type);this[s]=l??this._$Ej?.get(s)??l,this._$Em=null}}requestUpdate(t,e,i,s=!1,r){if(t!==void 0){let a=this.constructor;if(s===!1&&(r=this[t]),i??=a.getPropertyOptions(t),!((i.hasChanged??Be)(r,e)||i.useDefault&&i.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(a._$Eu(t,i))))return;this.C(t,e,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:s,wrapped:r},a){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,a??e??this[t]),r!==!0||a!==void 0)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),s===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[s,r]of this._$Ep)this[s]=r;this._$Ep=void 0}let i=this.constructor.elementProperties;if(i.size>0)for(let[s,r]of i){let{wrapped:a}=r,l=this[s];a!==!0||this._$AL.has(s)||l===void 0||this.C(s,void 0,r,l)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(i=>i.hostUpdate?.()),this.update(e)):this._$EM()}catch(i){throw t=!1,this._$EM(),i}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};U.elementStyles=[],U.shadowRootOptions={mode:"open"},U[dt("elementProperties")]=new Map,U[dt("finalized")]=new Map,on?.({ReactiveElement:U}),(At.reactiveElementVersions??=[]).push("2.1.2");var Zt=globalThis,We=n=>n,Ct=Zt.trustedTypes,qe=Ct?Ct.createPolicy("lit-html",{createHTML:n=>n}):void 0,Ze="$lit$",I=`lit$${Math.random().toFixed(9).slice(2)}$`,Qe="?"+I,ln=`<${Qe}>`,q=document,pt=()=>q.createComment(""),ut=n=>n===null||typeof n!="object"&&typeof n!="function",Qt=Array.isArray,cn=n=>Qt(n)||typeof n?.[Symbol.iterator]=="function",qt=`[ 	
\f\r]`,ht=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Ke=/-->/g,Ge=/>/g,B=RegExp(`>|${qt}(?:([^\\s"'>=/]+)(${qt}*=${qt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Xe=/'/g,Ye=/"/g,ti=/^(?:script|style|textarea|title)$/i,te=n=>(t,...e)=>({_$litType$:n,strings:t,values:e}),c=te(1),$=te(2),In=te(3),K=Symbol.for("lit-noChange"),u=Symbol.for("lit-nothing"),Je=new WeakMap,W=q.createTreeWalker(q,129);function ei(n,t){if(!Qt(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return qe!==void 0?qe.createHTML(t):t}var dn=(n,t)=>{let e=n.length-1,i=[],s,r=t===2?"<svg>":t===3?"<math>":"",a=ht;for(let l=0;l<e;l++){let o=n[l],h,p,d=-1,m=0;for(;m<o.length&&(a.lastIndex=m,p=a.exec(o),p!==null);)m=a.lastIndex,a===ht?p[1]==="!--"?a=Ke:p[1]!==void 0?a=Ge:p[2]!==void 0?(ti.test(p[2])&&(s=RegExp("</"+p[2],"g")),a=B):p[3]!==void 0&&(a=B):a===B?p[0]===">"?(a=s??ht,d=-1):p[1]===void 0?d=-2:(d=a.lastIndex-p[2].length,h=p[1],a=p[3]===void 0?B:p[3]==='"'?Ye:Xe):a===Ye||a===Xe?a=B:a===Ke||a===Ge?a=ht:(a=B,s=void 0);let f=a===B&&n[l+1].startsWith("/>")?" ":"";r+=a===ht?o+ln:d>=0?(i.push(h),o.slice(0,d)+Ze+o.slice(d)+I+f):o+I+(d===-2?l:f)}return[ei(n,r+(n[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),i]},mt=class n{constructor({strings:t,_$litType$:e},i){let s;this.parts=[];let r=0,a=0,l=t.length-1,o=this.parts,[h,p]=dn(t,e);if(this.el=n.createElement(h,i),W.currentNode=this.el.content,e===2||e===3){let d=this.el.content.firstChild;d.replaceWith(...d.childNodes)}for(;(s=W.nextNode())!==null&&o.length<l;){if(s.nodeType===1){if(s.hasAttributes())for(let d of s.getAttributeNames())if(d.endsWith(Ze)){let m=p[a++],f=s.getAttribute(d).split(I),g=/([.?@])?(.*)/.exec(m);o.push({type:1,index:r,name:g[2],strings:f,ctor:g[1]==="."?Gt:g[1]==="?"?Xt:g[1]==="@"?Yt:Q}),s.removeAttribute(d)}else d.startsWith(I)&&(o.push({type:6,index:r}),s.removeAttribute(d));if(ti.test(s.tagName)){let d=s.textContent.split(I),m=d.length-1;if(m>0){s.textContent=Ct?Ct.emptyScript:"";for(let f=0;f<m;f++)s.append(d[f],pt()),W.nextNode(),o.push({type:2,index:++r});s.append(d[m],pt())}}}else if(s.nodeType===8)if(s.data===Qe)o.push({type:2,index:r});else{let d=-1;for(;(d=s.data.indexOf(I,d+1))!==-1;)o.push({type:7,index:r}),d+=I.length-1}r++}}static createElement(t,e){let i=q.createElement("template");return i.innerHTML=t,i}};function Z(n,t,e=n,i){if(t===K)return t;let s=i!==void 0?e._$Co?.[i]:e._$Cl,r=ut(t)?void 0:t._$litDirective$;return s?.constructor!==r&&(s?._$AO?.(!1),r===void 0?s=void 0:(s=new r(n),s._$AT(n,e,i)),i!==void 0?(e._$Co??=[])[i]=s:e._$Cl=s),s!==void 0&&(t=Z(n,s._$AS(n,t.values),s,i)),t}var Kt=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:i}=this._$AD,s=(t?.creationScope??q).importNode(e,!0);W.currentNode=s;let r=W.nextNode(),a=0,l=0,o=i[0];for(;o!==void 0;){if(a===o.index){let h;o.type===2?h=new gt(r,r.nextSibling,this,t):o.type===1?h=new o.ctor(r,o.name,o.strings,this,t):o.type===6&&(h=new Jt(r,this,t)),this._$AV.push(h),o=i[++l]}a!==o?.index&&(r=W.nextNode(),a++)}return W.currentNode=q,s}p(t){let e=0;for(let i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}},gt=class n{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,s){this.type=2,this._$AH=u,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=Z(this,t,e),ut(t)?t===u||t==null||t===""?(this._$AH!==u&&this._$AR(),this._$AH=u):t!==this._$AH&&t!==K&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):cn(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==u&&ut(this._$AH)?this._$AA.nextSibling.data=t:this.T(q.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:i}=t,s=typeof i=="number"?this._$AC(t):(i.el===void 0&&(i.el=mt.createElement(ei(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(e);else{let r=new Kt(s,this),a=r.u(this.options);r.p(e),this.T(a),this._$AH=r}}_$AC(t){let e=Je.get(t.strings);return e===void 0&&Je.set(t.strings,e=new mt(t)),e}k(t){Qt(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,i,s=0;for(let r of t)s===e.length?e.push(i=new n(this.O(pt()),this.O(pt()),this,this.options)):i=e[s],i._$AI(r),s++;s<e.length&&(this._$AR(i&&i._$AB.nextSibling,s),e.length=s)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let i=We(t).nextSibling;We(t).remove(),t=i}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},Q=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,s,r){this.type=1,this._$AH=u,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=r,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=u}_$AI(t,e=this,i,s){let r=this.strings,a=!1;if(r===void 0)t=Z(this,t,e,0),a=!ut(t)||t!==this._$AH&&t!==K,a&&(this._$AH=t);else{let l=t,o,h;for(t=r[0],o=0;o<r.length-1;o++)h=Z(this,l[i+o],e,o),h===K&&(h=this._$AH[o]),a||=!ut(h)||h!==this._$AH[o],h===u?t=u:t!==u&&(t+=(h??"")+r[o+1]),this._$AH[o]=h}a&&!s&&this.j(t)}j(t){t===u?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},Gt=class extends Q{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===u?void 0:t}},Xt=class extends Q{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==u)}},Yt=class extends Q{constructor(t,e,i,s,r){super(t,e,i,s,r),this.type=5}_$AI(t,e=this){if((t=Z(this,t,e,0)??u)===K)return;let i=this._$AH,s=t===u&&i!==u||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,r=t!==u&&(i===u||s);s&&this.element.removeEventListener(this.name,this,i),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},Jt=class{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){Z(this,t)}};var hn=Zt.litHtmlPolyfillSupport;hn?.(mt,gt),(Zt.litHtmlVersions??=[]).push("3.3.3");var ii=(n,t,e)=>{let i=e?.renderBefore??t,s=i._$litPart$;if(s===void 0){let r=e?.renderBefore??null;i._$litPart$=s=new gt(t.insertBefore(pt(),r),r,void 0,e??{})}return s._$AI(n),s};var ee=globalThis,_=class extends U{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=ii(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return K}};_._$litElement$=!0,_.finalized=!0,ee.litElementHydrateSupport?.({LitElement:_});var pn=ee.litElementPolyfillSupport;pn?.({LitElement:_});(ee.litElementVersions??=[]).push("4.2.2");function Mt(n,t){let e=0,i=0,s=null,r="cancel",a,l=()=>{a&&clearTimeout(a),a=void 0},o=g=>{g.button!==0||s!==null||g.target.closest("[data-no-gesture]")||(s=g.pointerId,e=g.clientX,i=g.clientY,r="pending",l(),t.hold&&(a=setTimeout(()=>{r==="pending"&&(r="held",t.hold())},520)))},h=g=>{if(g.pointerId!==s)return;let E=g.clientX-e,P=g.clientY-i;if(r==="pending"){if(Math.abs(P)>10&&Math.abs(P)>Math.abs(E)){r="cancel",l();return}if(Math.abs(E)>8&&t.drag&&(t.dragStart?.()??!0)){r="drag",l();try{n.setPointerCapture(g.pointerId)}catch{}}else Math.abs(E)>8&&(r="cancel",l())}r==="drag"&&(g.preventDefault(),t.drag(E,n.getBoundingClientRect().width))},p=g=>{g.pointerId===s&&(l(),r==="pending"?t.tap?.():r==="drag"&&t.dragEnd?.(),r="cancel",s=null)},d=g=>{g.pointerId===s&&(l(),r==="drag"&&t.dragEnd?.(),r="cancel",s=null)},m=g=>{(g.key==="Enter"||g.key===" ")&&(g.preventDefault(),t.tap?.())},f=g=>g.preventDefault();return n.addEventListener("pointerdown",o),n.addEventListener("pointermove",h),n.addEventListener("pointerup",p),n.addEventListener("pointercancel",d),n.addEventListener("keydown",m),n.addEventListener("contextmenu",f),()=>{l(),n.removeEventListener("pointerdown",o),n.removeEventListener("pointermove",h),n.removeEventListener("pointerup",p),n.removeEventListener("pointercancel",d),n.removeEventListener("keydown",m),n.removeEventListener("contextmenu",f)}}var un=new Set(["unavailable","unknown"]);function k(n){return!!n&&!un.has(n.state)}function ie(n,t,e={}){n.dispatchEvent(new CustomEvent(t,{detail:e,bubbles:!0,composed:!0}))}function Rt(){return document.querySelector("home-assistant")}function A(n){let t=Rt();t&&ie(t,"hass-more-info",{entityId:n})}function mn(n){history.pushState(null,"",n),ie(window,"location-changed",{replace:!1})}function b(n="light"){let t=Rt();t&&ie(t,"haptic",n),n!=="selection"&&navigator.vibrate?.(8)}async function Pt(n,t,e){if(!(!t||t.action==="none"))switch(t.action){case"toggle":{let i=t.entity??e;i&&await n.callService("homeassistant","toggle",{entity_id:i});return}case"more-info":{let i=t.entity??e;i&&A(i);return}case"navigate":mn(t.navigation_path);return;case"url":window.open(t.url_path,"_blank");return;case"perform-action":case"call-service":{let i=t.perform_action??t.service;if(!i)return;let[s,r]=i.split(".",2);await n.callService(s,r,t.data??{},t.target);return}}}function ni(){let n=document.querySelector("home-assistant");return n=n?.shadowRoot?.querySelector("home-assistant-main"),n=n?.shadowRoot,n=n?.querySelector("ha-drawer partial-panel-resolver, app-drawer-layout partial-panel-resolver"),n=n?.shadowRoot||n,n=n?.querySelector("ha-panel-lovelace"),n=n?.shadowRoot?.querySelector("hui-root"),n?.lovelace??null}function ft(n,t){if(n.formatEntityState)return n.formatEntityState(t);let e=t.attributes.unit_of_measurement;return e?`${t.state} ${e}`:t.state}function si(n){if(!k(n))return;let t=Number(n.state);return Number.isFinite(t)?t:void 0}function gn(n){let t=n.locale.time_format;if(t==="24")return!1;if(t==="12")return!0}function T(n,t){return t.toLocaleTimeString(n.locale.language,{hour:"numeric",minute:"2-digit",hour12:gn(n)})}function Tt(n,t){let e=t?.attributes.entity_picture;if(e)return e.startsWith("/")?n.hassUrl(e):e}var ne={"clear-night":"mdi:weather-night",cloudy:"mdi:weather-cloudy",exceptional:"mdi:alert-circle-outline",fog:"mdi:weather-fog",hail:"mdi:weather-hail",lightning:"mdi:weather-lightning","lightning-rainy":"mdi:weather-lightning-rainy",partlycloudy:"mdi:weather-partly-cloudy",pouring:"mdi:weather-pouring",rainy:"mdi:weather-rainy",snowy:"mdi:weather-snowy","snowy-rainy":"mdi:weather-snowy-rainy",sunny:"mdi:weather-sunny",windy:"mdi:weather-windy","windy-variant":"mdi:weather-windy-variant"},ri={"clear-night":"Clear",cloudy:"Cloudy",exceptional:"Exceptional",fog:"Fog",hail:"Hail",lightning:"Thunderstorms","lightning-rainy":"Thunderstorms",partlycloudy:"Partly cloudy",pouring:"Heavy rain",rainy:"Rain",snowy:"Snow","snowy-rainy":"Sleet",sunny:"Sunny",windy:"Windy","windy-variant":"Windy"};var se=new Set(["unavailable","unknown"]),bt=n=>!!n&&!se.has(n.state);function L(n){let t={...n.media_cards??{}},e=(n.media??[]).map(i=>typeof i=="string"?i:(i.card&&(t[i.entity]=i.card),i.entity));return{...n,media:e,media_cards:t}}var w=n=>n===void 0?[]:Array.isArray(n)?n:[n];function N(n,t){for(let e of w(t)){let i=n[e];if(bt(i)&&Number.isFinite(Number(i.state)))return i}}var fn=n=>n?.state==="on",bn=n=>n?.state==="on",vn=new Set(["playing","on","buffering"]),xn=n=>!!n&&vn.has(n.state),yn=n=>bt(n)&&n.state!=="off";function F(n,t){let e=N(n,t.temperature),i=N(n,t.humidity),s=(t.lights??[]).filter(o=>n[o]),r=L(t).media.filter(o=>xn(n[o])),a=r.length?r.some(o=>n[o].state==="playing")?"Playing":r.some(o=>["tv","receiver"].includes(n[o].attributes.device_class))?"TV on":"On":void 0,l=[...s,...t.openings??[],...w(t.temperature).slice(0,1),...w(t.humidity).slice(0,1)];return{temperature:e?Number(e.state):void 0,humidity:i?Number(i.state):void 0,lights:s,lightsOn:s.filter(o=>fn(n[o])),open:(t.openings??[]).filter(o=>bn(n[o])),media:r,mediaLabel:a,climate:(t.climate??[]).filter(o=>yn(n[o])),offline:l.filter(o=>n[o]&&se.has(n[o].state))}}function Ht(n,t){let e=[];return n.climate.length&&t&&e.push(t(n.climate[0])),n.lightsOn.length&&e.push(n.lightsOn.length===n.lights.length&&n.lights.length>1?"All lights on":`${n.lightsOn.length} light${n.lightsOn.length>1?"s":""} on`),n.open.length&&e.push(`${n.open.length} open`),n.media.length&&e.push(n.mediaLabel??"Playing"),e.join(" \xB7 ")}function tt(n,t){let e={lightsOn:[],lightsOnCount:0,climateOn:[],open:[],media:[],playing:[],offline:[]},i=[],s=new Set;for(let r of t){let a=F(n,r),l=a.lightsOn.filter(o=>!s.has(o));l.forEach(o=>s.add(o)),l.length&&e.lightsOn.push({room:r,ids:l}),e.lightsOnCount+=l.length,a.temperature!==void 0&&i.push(a.temperature),e.climateOn.push(...a.climate),e.open.push(...a.open),e.media.push(...a.media.filter(o=>!e.media.includes(o))),e.offline.push(...a.offline.filter(o=>!e.offline.includes(o)))}return e.playing=e.media.filter(r=>n[r].state==="playing"),i.length&&(e.tempMin=Math.min(...i),e.tempMax=Math.max(...i)),e}var ai={critical:0,warning:1,active:2,info:3};function Ot(n,t){return n[t]?.attributes.friendly_name??t}function G(n){return n.replace(/^(Door\/Window Sensor|Water Leakage Sensor|Temp & Humidity|Power Plug)\s*-?\s*/i,"").replace(/\s+(Opening|Moisture)$/i,"").trim()}function wn(n,t,e){if(t.end){let i=n[t.end];if(bt(i)){let s=new Date(i.state);if(!Number.isNaN(s.getTime())&&s>e)return s}}if(t.remaining){let i=n[t.remaining],s=bt(i)?Number(i.state):NaN;if(Number.isFinite(s)&&s>0)return new Date(e.getTime()+s*6e4)}}function oi(n,t,e=new Date){let i=[];return t.forEach((s,r)=>{let a=`${s.type}-${r}`;switch(s.type){case"any_on":{let l=(s.entities??[]).filter(o=>n[o]?.state==="on");if(!l.length)return;i.push({key:a,title:s.name??"Alert",message:s.message??l.map(o=>G(Ot(n,o))).join(", "),icon:s.icon??"mdi:alert",severity:s.severity??"critical",entities:l,entity:l[0],tap:s.tap});return}case"state":{let l=s.entity?n[s.entity]:void 0;if(!l||!w(s.state??"on").includes(l.state))return;let o=s.progress?Number(n[s.progress]?.state):NaN;i.push({key:a,title:s.name??Ot(n,s.entity),message:s.message,icon:s.icon??"mdi:information",severity:s.severity??"active",entity:s.entity,progress:Number.isFinite(o)?Math.max(0,Math.min(100,o)):void 0,endsAt:wn(n,s,e),tap:s.tap,dismiss:s.dismiss});return}case"battery":{let l=s.threshold??15,o=Object.values(n).filter(h=>{if(h.attributes.device_class!=="battery")return!1;if(h.entity_id.startsWith("binary_sensor."))return h.state==="on";if(!h.entity_id.startsWith("sensor.")||!bt(h))return!1;let p=Number(h.state);return Number.isFinite(p)&&p<=l});if(!o.length)return;o.sort((h,p)=>Number(h.state)-Number(p.state)),i.push({key:a,title:s.name??(o.length===1?"Low battery":`${o.length} low batteries`),message:o.slice(0,3).map(h=>`${G(Ot(n,h.entity_id)).replace(/\s*(Low )?Battery$/i,"")}${h.entity_id.startsWith("sensor.")?` ${Math.round(Number(h.state))}%`:""}`).join(", ")+(o.length>3?` +${o.length-3}`:""),icon:s.icon??"mdi:battery-alert-variant-outline",severity:s.severity??"warning",entities:o.map(h=>h.entity_id),entity:o[0].entity_id,tap:s.tap??{action:"offline-list"}});return}case"offline":{let l=(s.entities??[]).filter(o=>n[o]&&se.has(n[o].state));if(!l.length)return;i.push({key:a,title:s.name??(l.length===1?"1 sensor offline":`${l.length} sensors offline`),message:s.message??l.slice(0,3).map(o=>G(Ot(n,o))).join(", ")+(l.length>3?` +${l.length-3}`:""),icon:s.icon??"mdi:access-point-network-off",severity:s.severity??"info",entities:l,entity:l[0],tap:s.tap??{action:"offline-list"}});return}}}),i.sort((s,r)=>ai[s.severity]-ai[r.severity])}function li(n){let t=n.getHours();return t<5?"Good night":t<12?"Good morning":t<18?"Good afternoon":"Good evening"}function ci(n,t){let e=Math.max(0,Math.round((n.getTime()-t.getTime())/6e4));if(e<60)return`${e} min left`;let i=Math.floor(e/60),s=e%60;return s?`${i} h ${s} min left`:`${i} h left`}function di(n,t){let e=new Map;for(let s of n){let r=s.floor??"";e.has(r)||e.set(r,[]),e.get(r).push(s)}let i=s=>{let r=t.indexOf(s);return r===-1?t.length:r};return[...e.entries()].sort((s,r)=>i(s[0])-i(r[0])).map(([s,r])=>({floor:s,rooms:r}))}var x=v`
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
`,y=v`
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
`,hi=v`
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
`;var z=class extends _{static{this.properties={hass:{attribute:!1},entity:{},label:{},_pending:{state:!0}}}get stateObj(){return this.hass?.states[this.entity]}get displayName(){return this.label??G(this.stateObj?.attributes.friendly_name??this.entity)}shouldUpdate(t){if(t.size>1||!t.has("hass"))return!0;let e=t.get("hass");return!e||e.states[this.entity]!==this.hass.states[this.entity]||e.themes?.darkMode!==this.hass.themes?.darkMode}willUpdate(){this.toggleAttribute("dark",!!this.hass?.themes?.darkMode),this._pending&&Date.now()>this._pending.until&&(this._pending=void 0)}optimistic(t){this._pending={...t,until:Date.now()+4e3},setTimeout(()=>this.requestUpdate(),4100)}},re=class extends z{constructor(){super(...arguments);this.startPct=0}static{this.properties={...z.properties,_drag:{state:!0}}}get supportsBrightness(){return(this.stateObj?.attributes.supported_color_modes??[]).some(i=>i!=="onoff")}get on(){return this._drag!==void 0?this._drag>0:this._pending&&"on"in this._pending?this._pending.on:this.stateObj?.state==="on"}get pct(){if(this._drag!==void 0)return this._drag;if(this._pending&&"pct"in this._pending)return this._pending.pct;if(!this.on)return 0;let e=this.stateObj?.attributes.brightness;return this.stateObj?.state==="on"&&typeof e=="number"?Math.max(1,Math.round(e/255*100)):100}get icon(){let e=this.stateObj?.attributes.icon;return e||(this.on?"mdi:lightbulb":"mdi:lightbulb-outline")}willUpdate(){super.willUpdate();let e=this.stateObj,i=this._pending;if(!i||!e||!("on"in i)||e.state==="on"!==i.on)return;let s=e.attributes.brightness,r=typeof s=="number"?Math.round(s/255*100):void 0;(!("pct"in i)||r===void 0||Math.abs(r-i.pct)<=2)&&(this._pending=void 0)}firstUpdated(){let e=this.renderRoot.querySelector(".tile");this.detach=Mt(e,{tap:()=>this.toggle(),hold:()=>{b("selection"),A(this.entity)},dragStart:()=>!this.supportsBrightness||!k(this.stateObj)?!1:(this.startPct=this.pct,!0),drag:(i,s)=>{this._drag=Math.round(Math.max(0,Math.min(100,this.startPct+i/s*100)))},dragEnd:()=>{let i=this._drag??0;this._drag=void 0,b("selection"),i<=0?(this.optimistic({on:!1}),this.hass.callService("light","turn_off",{entity_id:this.entity})):(this.optimistic({on:!0,pct:i}),this.hass.callService("light","turn_on",{entity_id:this.entity,brightness_pct:i}))}})}disconnectedCallback(){super.disconnectedCallback(),this.detach?.(),this.detach=void 0}connectedCallback(){super.connectedCallback(),this.hasUpdated&&!this.detach&&this.firstUpdated()}toggle(){if(!k(this.stateObj))return A(this.entity);b("light");let e=!this.on;this.optimistic({on:e}),this.hass.callService("light",e?"turn_on":"turn_off",{entity_id:this.entity})}iconColor(){let e=this.stateObj?.attributes.rgb_color;return this.on&&e&&this.stateObj?.attributes.color_mode!=="color_temp"?`rgb(${e.join(",")})`:"var(--hc-yellow)"}render(){let e=this.stateObj,i=k(e),s=i&&this.on,r=this.pct,a=i?s?this.supportsBrightness?`${r}%`:"On":"Off":"Unavailable";return c`
      <div
        class="tile ${s?"on":""} ${i?"":"unavailable"} ${this._drag!==void 0?"dragging":""}"
        role="button"
        tabindex="0"
        aria-pressed=${s?"true":"false"}
        aria-label="${this.displayName}, ${a}"
        style="--c:${this.iconColor()}"
      >
        ${s&&this.supportsBrightness?c`<div class="level" style="width:${r}%"></div>`:u}
        <div class="badge-icon">
          <ha-icon .icon=${this.icon}></ha-icon>
        </div>
        <div class="text">
          <div class="name">${this.displayName}</div>
          <div class="sub">${a}</div>
        </div>
      </div>
    `}static{this.styles=[x,y,v`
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
    `]}};customElements.define("hc-light",re);var $n={door:"var(--hc-orange)",window:"var(--hc-orange)",opening:"var(--hc-orange)",garage_door:"var(--hc-orange)",moisture:"var(--hc-red)",smoke:"var(--hc-red)",motion:"var(--hc-blue)",occupancy:"var(--hc-blue)",presence:"var(--hc-blue)",power:"var(--hc-green)",running:"var(--hc-green)"},ae=class extends z{firstUpdated(){let t=this.renderRoot.querySelector(".tile");this.detach=Mt(t,{tap:()=>this.tap(),hold:()=>A(this.entity)})}connectedCallback(){super.connectedCallback(),this.hasUpdated&&!this.detach&&this.firstUpdated()}disconnectedCallback(){super.disconnectedCallback(),this.detach?.(),this.detach=void 0}get domain(){return this.entity.split(".")[0]}tap(){let t=this.domain;if(t==="switch"||t==="input_boolean"||t==="fan"){b("light");let e=this.stateObj?.state!=="on";this.optimistic({on:e}),this.hass.callService(t==="fan"?"fan":"homeassistant",e?"turn_on":"turn_off",{entity_id:this.entity});return}if(t==="scene"||t==="script"){b("success"),this.optimistic({flash:!0}),this.hass.callService(t,"turn_on",{entity_id:this.entity});return}if(t==="button"){b("success"),this.optimistic({flash:!0}),this.hass.callService("button","press",{entity_id:this.entity});return}A(this.entity)}render(){let t=this.stateObj,e=k(t),i=this._pending?.on,s=e&&(i??(t.state==="on"||!!this._pending?.flash)),r=t?.attributes.device_class,a=$n[r??""]??(this.domain==="switch"?"var(--hc-green)":"var(--hc-blue)"),l=t?ft(this.hass,i===void 0?t:{...t,state:i?"on":"off"}):"Missing";this.domain==="scene"&&(l=this._pending?.flash?"Activated":"Scene");let o=e&&!Number.isNaN(Number(t.state))&&this.domain==="sensor",h=s&&(this.domain!=="binary_sensor"||r!=="motion");return c`
      <div class="tile ${h?"on":""} ${e?"":"unavailable"}" role="button" tabindex="0" style="--c:${a}" aria-label="${this.displayName}, ${l}">
        <div class="badge-icon">${t?c`<ha-state-icon .hass=${this.hass} .stateObj=${t}></ha-state-icon>`:c`<ha-icon icon="mdi:help"></ha-icon>`}</div>
        <div class="text">
          <div class="name">${this.displayName}</div>
          <div class="sub ${o?"value":""}">${l}</div>
        </div>
      </div>
    `}static{this.styles=[x,y,v`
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
    `]}};customElements.define("hc-entity",ae);var Y={cool:{icon:"mdi:snowflake",label:"Cool",color:"var(--hc-blue)",verb:"Cooling to"},heat:{icon:"mdi:fire",label:"Heat",color:"var(--hc-orange)",verb:"Heating to"},heat_cool:{icon:"mdi:sun-snowflake-variant",label:"Auto",color:"var(--hc-green)",verb:"Keeping"},auto:{icon:"mdi:thermostat-auto",label:"Auto",color:"var(--hc-green)",verb:"Keeping"},dry:{icon:"mdi:water-percent",label:"Dry",color:"var(--hc-teal)",verb:"Drying at"},fan_only:{icon:"mdi:fan",label:"Fan",color:"var(--hc-teal)",verb:"Fan"},off:{icon:"mdi:power",label:"Off",color:"var(--hc-text-2)",verb:"Off"}};function et(n){if(!n||!k(n))return"AC unavailable";let t=Y[n.state]??Y.auto;return n.state==="off"?"AC off":n.state==="fan_only"?"Fan on":`${t.verb} ${n.attributes.temperature}\xB0`}var oe=class extends z{static{this.properties={...z.properties,sensor:{attribute:!1}}}get target(){return this._pending?.temperature??this.stateObj?.attributes.temperature}get mode(){return this._pending?.mode??this.stateObj?.state??"off"}step(t){let e=this.stateObj.attributes,i=e.target_temp_step??.5,s=Math.max(e.min_temp??7,Math.min(e.max_temp??35,(this.target??21)+t*i));b("selection"),this.optimistic({...this._pending??{},temperature:s}),clearTimeout(this.timer),this.timer=setTimeout(()=>this.hass.callService("climate","set_temperature",{entity_id:this.entity,temperature:s}),700)}setMode(t){b("light"),this.optimistic({mode:t}),this.hass.callService("climate","set_hvac_mode",{entity_id:this.entity,hvac_mode:t})}power(){if(b("light"),this.mode==="off"){let t=this.stateObj.attributes.hvac_modes.find(e=>e!=="off")??"auto";this.optimistic({mode:t}),this.hass.callService("climate","turn_on",{entity_id:this.entity})}else this.optimistic({mode:"off"}),this.hass.callService("climate","turn_off",{entity_id:this.entity})}render(){let t=this.stateObj;if(!t)return u;let e=k(t),i=this.mode,s=Y[i]??Y.auto,r=e&&i!=="off",a=(t.attributes.hvac_modes??[]).filter(h=>h!=="off"),l=t.attributes.current_temperature,o=e?r?et({...t,state:i,attributes:{...t.attributes,temperature:this.target}}):"Off":"Unavailable";return c`
      <div class="card ${r?"on":""} ${e?"":"unavailable"}" style="--c:${s.color}">
        <div class="top">
          <button class="badge-icon power" aria-label=${r?"Turn off":"Turn on"} @click=${this.power} ?disabled=${!e}>
            <ha-icon .icon=${r?s.icon:"mdi:power"}></ha-icon>
          </button>
          <button class="text" @click=${()=>A(this.entity)}>
            <div class="name">${this.displayName}</div>
            <div class="sub">${o}${l!==void 0?c` · ${l}° now`:u}</div>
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
              style="--c:${Y[h]?.color??"var(--hc-blue)"}"
              @click=${()=>this.setMode(h)}
              ?disabled=${!e}
            >
              <ha-icon .icon=${Y[h]?.icon??"mdi:thermostat"}></ha-icon><span>${Y[h]?.label??h}</span>
            </button>`)}
        </div>
        ${this.sensor?c`<hc-ac-history .hass=${this.hass} .climate=${this.entity} .sensor=${this.sensor} .target=${r?this.target:void 0}></hc-ac-history>`:u}
      </div>
    `}static{this.styles=[x,y,v`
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
    `]}};customElements.define("hc-climate",oe);var _n={tv:"mdi:television",receiver:"mdi:audio-video",speaker:"mdi:speaker"},X={PAUSE:1,VOLUME_SET:4,PREVIOUS:16,NEXT:32,TURN_ON:128,TURN_OFF:256,PLAY:16384},le=class extends z{constructor(){super(...arguments);this.startVol=0}static{this.properties={...z.properties,_vol:{state:!0}}}has(e){return((this.stateObj?.attributes.supported_features??0)&e)===e}firstUpdated(){this.bindVolume()}updated(){this.bindVolume()}bindVolume(){let e=this.renderRoot.querySelector(".volume");!e||e._bound||(e._bound=!0,this.detach?.(),this.detach=Mt(e,{dragStart:()=>(this.startVol=Math.round((this.stateObj?.attributes.volume_level??0)*100),!0),drag:(i,s)=>{this._vol=Math.round(Math.max(0,Math.min(100,this.startVol+i/s*100)))},dragEnd:()=>{let i=this._vol??0;this.optimistic({vol:i}),this._vol=void 0,this.hass.callService("media_player","volume_set",{entity_id:this.entity,volume_level:i/100})},tap:()=>{}}))}disconnectedCallback(){super.disconnectedCallback(),this.detach?.(),this.detach=void 0;let e=this.renderRoot.querySelector(".volume");e&&(e._bound=!1)}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.bindVolume()}call(e){b("light"),e==="media_play_pause"&&this.optimistic({state:this.stateObj?.state==="playing"?"paused":"playing"}),this.hass.callService("media_player",e,{entity_id:this.entity})}render(){let e=this.stateObj;if(!e)return u;let i=k(e),s=this._pending?.state??e.state,r=e.attributes,a=!i||s==="off"||s==="standby",l=r.media_title,o=a?void 0:Tt(this.hass,e),h=r.media_artist??r.media_series_title??r.app_name??r.source,p=s==="playing",d=this._vol??this._pending?.vol??(r.volume_level!==void 0?Math.round(r.volume_level*100):void 0),m=i?a?"Off":l?h??(p?"Playing":"Paused"):ft(this.hass,e):"Unavailable";return c`
      <div class="card ${a?"":"on"}" style=${o&&l?`--art:url("${o}")`:""}>
        ${o&&l?c`<div class="bg"></div>`:u}
        <div class="row">
          <button class="art" @click=${()=>A(this.entity)} aria-label="Details">
            ${o?c`<img src=${o} alt="" loading="lazy" />`:c`<ha-icon .icon=${r.icon??_n[r.device_class]??"mdi:play-box-outline"}></ha-icon>`}
          </button>
          <button class="text" @click=${()=>A(this.entity)}>
            <div class="name">${l??this.displayName}</div>
            <div class="sub">${l?`${this.displayName} \xB7 ${m}`:m}</div>
          </button>
          <div class="ctl">
            ${!a&&this.has(X.PREVIOUS)&&l?c`<button aria-label="Previous" @click=${()=>this.call("media_previous_track")}><ha-icon icon="mdi:skip-previous"></ha-icon></button>`:u}
            ${!a&&(this.has(X.PAUSE)||this.has(X.PLAY))&&(l||s==="paused"||p)?c`<button class="pp" aria-label=${p?"Pause":"Play"} @click=${()=>this.call("media_play_pause")}>
                  <ha-icon .icon=${p?"mdi:pause":"mdi:play"}></ha-icon>
                </button>`:u}
            ${!a&&this.has(X.NEXT)&&l?c`<button aria-label="Next" @click=${()=>this.call("media_next_track")}><ha-icon icon="mdi:skip-next"></ha-icon></button>`:u}
            ${i&&(a&&this.has(X.TURN_ON)||!a&&this.has(X.TURN_OFF)&&!l)?c`<button aria-label=${a?"Turn on":"Turn off"} @click=${()=>this.call(a?"turn_on":"turn_off")}><ha-icon icon="mdi:power"></ha-icon></button>`:u}
          </div>
        </div>
        ${!a&&d!==void 0&&this.has(X.VOLUME_SET)?c`<div class="volume ${this._vol!==void 0?"dragging":""}" role="slider" aria-label="Volume" aria-valuenow=${d} tabindex="0">
              <div class="fill" style="width:${d}%"></div>
              <ha-icon icon=${d===0?"mdi:volume-off":d<40?"mdi:volume-low":"mdi:volume-high"}></ha-icon>
              <span>${d}%</span>
            </div>`:u}
      </div>
    `}static{this.styles=[x,y,v`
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
    `]}};customElements.define("hc-media",le);var ce=class extends z{run(){b("success"),this.optimistic({flash:!0}),this.hass.callService("scene","turn_on",{entity_id:this.entity}),setTimeout(()=>this._pending=void 0,1200)}render(){let t=this.stateObj;return c`<button class="chip ${this._pending?.flash?"flash":""}" @click=${this.run}>
      ${t?c`<ha-state-icon .hass=${this.hass} .stateObj=${t}></ha-state-icon>`:u}${this.displayName}
    </button>`}static{this.styles=[x,y,v`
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
    `]}};customElements.define("hc-scene",ce);var pi,de=class extends HTMLElement{set hass(t){this._hass=t,this.card&&(this.card.hass=t)}set config(t){t!==this._config&&(this._config=t,pi??=window.loadCardHelpers(),pi.then(e=>{this._config===t&&(this.card=e.createCardElement(t),this._hass&&(this.card.hass=this._hass),this.replaceChildren(this.card))}))}};customElements.define("hc-embed",de);var Dt=new Map,Nt=new Map,kn=5*6e4;async function it(n,t,e=24){let i=Date.now(),s=i-e*36e5,r=t.filter(o=>{let h=Dt.get(o);return!h||i-h.at>kn||h.start>s+6e4}),a=r.filter(o=>!Nt.has(o));if(a.length){let o=n.callWS({type:"history/history_during_period",start_time:new Date(s).toISOString(),end_time:new Date(i).toISOString(),entity_ids:a,minimal_response:!0,no_attributes:!0,significant_changes_only:!1}).then(h=>{for(let p of a)Dt.set(p,{at:Date.now(),start:s,samples:(h[p]??[]).map(d=>({t:d.lu*1e3,s:d.s}))})}).catch(()=>{for(let h of a)Dt.set(h,{at:Date.now(),start:s,samples:[]})}).finally(()=>a.forEach(h=>Nt.delete(h)));a.forEach(h=>Nt.set(h,o))}await Promise.all(r.map(o=>Nt.get(o)).filter(Boolean));let l={};for(let o of t){let h=Dt.get(o);l[o]=h?h.samples.filter(d=>d.t>=s):[];let p=n.states[o];p&&(l[o]=[...l[o],{t:i,s:p.state}])}return l}function nt(n,t,e,i){let s=new Array(i).fill(null),r=(e-t)/i,a=0,l=null;for(let o=0;o<i;o++){let h=t+o*r,p=h+r,d=0,m=0;for(;a<n.length&&n[a].t<p;){let f=Number(n[a].s),g=n[a].s!==""&&Number.isFinite(f);n[a].t>=h&&g&&(d+=f,m++),l=g?f:null,a++}s[o]=m?d/m:l}return s}function ui(n,t,e,i){let s=[],r=null;for(let a of n){let l=i(a.s);l&&r===null&&(r=Math.max(t,a.t)),!l&&r!==null&&(s.push([r,Math.min(e,a.t)]),r=null)}return r!==null&&s.push([r,e]),s.filter(([a,l])=>l>a)}function Lt(n,t=.5){let e=1/0,i=-1/0;for(let s of n)for(let r of s)r!==null&&(e=Math.min(e,r),i=Math.max(i,r));if(Number.isFinite(e)){if(i-e<2){let s=(i+e)/2;e=s-1,i=s+1}return[e-t,i+t]}}function mi(n,t,e){let[i,s]=t,r=n.length,a="",l=!1;return n.forEach((o,h)=>{if(o===null){l=!1;return}let p=r===1?100:h/(r-1)*100,d=e-(o-i)/(s-i)*e;a+=`${l?"L":"M"}${p.toFixed(2)},${d.toFixed(2)}`,l=!0}),a}function gi(n,t,e){let[i,s]=t,r=n.length,a=[],l=[],o=0,h=0,p=()=>{l.length>1&&a.push(`M${o.toFixed(2)},${e}L${l.join("L")}L${h.toFixed(2)},${e}Z`),l=[]};return n.forEach((d,m)=>{let f=r===1?100:m/(r-1)*100;if(d===null)return p();l.length||(o=f),h=f,l.push(`${f.toFixed(2)},${(e-(d-i)/(s-i)*e).toFixed(2)}`)}),p(),a.join("")}var st=24,V=96,C={temperature:{label:"Temperature",color:"var(--hc-orange)",unit:"\xB0",digits:1,comfort:[20,24]},humidity:{label:"Humidity",color:"var(--hc-blue)",unit:"%",digits:0,comfort:[40,60]}},he=new Set,j={value:"temperature",set(n){this.value=n,he.forEach(t=>t(n))},on(n){return he.add(n),()=>he.delete(n)}},O=(n,t)=>n==null?"\u2013":`${n.toFixed(C[t].digits)}${C[t].unit}`;function ge(n,t){let e=t.getBoundingClientRect(),i=Math.max(0,Math.min(1,(n.clientX-e.left)/e.width));return Math.round(i*(V-1))}function fe(n,t,e){return new Date(t+(n+.5)/V*(e-t))}function be(n){for(let t=n.length-1;t>=0;t--)if(n[t]!==null)return t;return-1}function ve(n,t,e,i,s,r){let[a,l]=t,o=d=>e-(d-a)/(l-a)*e,h=s?Math.max(0,Math.min(e,o(s[1]))):0,p=s?Math.max(0,Math.min(e,o(s[0]))):0;return $`
    ${s&&p>h?$`<rect class="band" x="0" width="100" y=${h} height=${p-h}></rect>`:u}
    <path class="area" d=${gi(n,t,e)} style="fill:${i}"></path>
    <path class="line" d=${mi(n,t,e)} style="stroke:${i}"></path>
    ${r!==void 0?$`<line class="cross" x1=${r/(V-1)*100} x2=${r/(V-1)*100} y1="0" y2=${e}></line>`:u}
  `}function xe(n,t,e,i){let s=n[e];if(s==null)return u;let r=100-(s-t[0])/(t[1]-t[0])*100;return c`<span class="dot" style="left:${e/(V-1)*100}%;top:${r}%;background:${i}"></span>`}var ye=v`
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
`,pe=class extends _{static{this.properties={hass:{attribute:!1},entity:{attribute:!1},measure:{},label:{},_data:{state:!0},_scrub:{state:!0}}}shouldUpdate(t){if(t.size>1||!t.has("hass"))return!0;let e=t.get("hass");return!e||w(this.entity).some(i=>e.states[i]!==this.hass.states[i])}willUpdate(){this.toggleAttribute("dark",!!this.hass?.themes?.darkMode);let e=N(this.hass.states,this.entity)?.entity_id;e&&e!==this.loadedFor&&(this.loadedFor=e,it(this.hass,[e],st).then(i=>{let s=Date.now(),r=s-st*36e5;this._data={values:nt(i[e],r,s,V),start:r,end:s}}))}render(){let t=C[this.measure],e=N(this.hass.states,this.entity),i=e?Number(e.state):void 0,s=this._data,r=s?.values.filter(d=>d!==null)??[],a=s?Lt([s.values],this.measure==="humidity"?2:.3):void 0,l=this._scrub??(s?be(s.values):-1),o=this._scrub!==void 0&&s?s.values[this._scrub]:i,h=this._scrub!==void 0&&s?T(this.hass,fe(this._scrub,s.start,s.end)):r.length?`24 h ${O(Math.min(...r),this.measure)} \u2013 ${O(Math.max(...r),this.measure)}`:e?"":"Unavailable",p=`${this.label??t.label} ${O(i,this.measure)}${r.length?`, last 24 hours ${O(Math.min(...r),this.measure)} to ${O(Math.max(...r),this.measure)}`:""}`;return c`<div class="tile-c" role="img" aria-label=${p}>
      <div class="head">
        <span class="lbl">${this.label??t.label}</span>
        <span class="val">${O(o??null,this.measure)}</span>
        <span class="sub">${h}</span>
      </div>
      <div
        class="plot"
        @pointermove=${d=>s&&(this._scrub=ge(d,d.currentTarget))}
        @pointerleave=${()=>this._scrub=void 0}
        @pointercancel=${()=>this._scrub=void 0}
      >
        ${s&&a?c`<svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">${ve(s.values,a,40,t.color,t.comfort,this._scrub)}</svg>
              ${l>=0?xe(s.values,a,l,t.color):u}`:u}
      </div>
    </div>`}static{this.styles=[x,y,ye,v`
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
    `]}};customElements.define("hc-trend-tile",pe);var ue=class extends _{constructor(){super();this.downX=0;this._measure=j.value,this.toggle=!0}static{this.properties={hass:{attribute:!1},rooms:{attribute:!1},open:{attribute:!1},toggle:{attribute:!1},_measure:{state:!0},_rows:{state:!0},_scrub:{state:!0}}}connectedCallback(){super.connectedCallback(),this._measure=j.value,this.off=j.on(e=>{this._scrub=void 0,this._measure=e})}disconnectedCallback(){super.disconnectedCallback(),this.off?.()}ids(e){return this.rooms.map(i=>{let s=e==="temperature"?i.temperature:i.humidity;return N(this.hass.states,s)?.entity_id??w(s)[0]})}shouldUpdate(e){if(e.size>1||!e.has("hass"))return!0;let i=e.get("hass");return!i||this.ids(this._measure).some(s=>s&&i.states[s]!==this.hass.states[s])}willUpdate(){this.toggleAttribute("dark",!!this.hass?.themes?.darkMode);let e=this._measure;if(this._rows?.measure===e||this.loading===e)return;this.loading=e;let i=this.ids(e);it(this.hass,i.filter(s=>!!s),st).then(s=>{if(this._measure!==e)return;let r=Date.now(),a=r-st*36e5,l=this.rooms.map((o,h)=>({room:o,id:i[h],values:i[h]?nt(s[i[h]],a,r,V):[]})).filter(o=>o.id);this._rows={measure:e,rows:l,start:a,end:r},this.loading=void 0})}setMeasure(e){b("selection"),j.set(e)}render(){let e=C[this._measure],i=this._rows?.measure===this._measure?this._rows:void 0,s=i?Lt(i.rows.map(a=>a.values),this._measure==="humidity"?2:.3):void 0,r=this._scrub!==void 0&&i?T(this.hass,fe(this._scrub,i.start,i.end)):"Now";return c`
      <div class="bar">
        ${this.toggle?c`<div class="seg" role="tablist">
              ${["temperature","humidity"].map(a=>c`<button role="tab" aria-selected=${a===this._measure?"true":"false"} class=${a===this._measure?"sel":""} @click=${()=>this.setMeasure(a)}>
                  ${C[a].label}
                </button>`)}
            </div>`:c`<span class="when">${e.label}, last 24 h</span>`}
        <span class="when">${r}</span>
      </div>
      <div class="card ${i?"":"loading"}">
        ${(i?.rows??[]).map(a=>{let l=this._scrub??be(a.values),o=a.id?this.hass.states[a.id]:void 0,h=this._scrub!==void 0?a.values[this._scrub]:k(o)?Number(o.state):null,p=a.values.filter(m=>m!==null),d=`${a.room.name}: ${O(h,this._measure)}${p.length?`, 24 hours ${O(Math.min(...p),this._measure)} to ${O(Math.max(...p),this._measure)}`:""}`;return c`<button
            class="row"
            aria-label=${d}
            @pointerdown=${m=>this.downX=m.clientX}
            @click=${m=>Math.abs(m.clientX-this.downX)<10&&this.open(a.room)}
          >
            <span class="name">${a.room.name}</span>
            <span
              class="plot"
              @pointermove=${m=>this._scrub=ge(m,m.currentTarget)}
              @pointerleave=${()=>this._scrub=void 0}
              @pointercancel=${()=>this._scrub=void 0}
            >
              ${s?c`<svg viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true">${ve(a.values,s,30,e.color,e.comfort,this._scrub)}</svg>
                    ${l>=0?xe(a.values,s,l,e.color):u}`:u}
            </span>
            <span class="v ${h===null?"muted":""}">${O(h,this._measure)}</span>
          </button>`})}
        <div class="axis" aria-hidden="true">
          <span></span>
          <span class="ticks"><span>24 h ago</span><span>12 h</span><span>Now</span></span>
          <span></span>
        </div>
      </div>
      <div class="legend"><span class="key"></span>Comfort ${e.comfort[0]}–${e.comfort[1]}${e.unit} · drag across to look back</div>
    `}static{this.styles=[x,y,ye,v`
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
    `]}};customElements.define("hc-climate-overview",ue);var fi={cool:"var(--hc-blue)",heat:"var(--hc-orange)",heat_cool:"var(--hc-green)",auto:"var(--hc-green)",dry:"var(--hc-teal)",fan_only:"var(--hc-teal)"},me=class extends _{constructor(){super(...arguments);this.loaded=!1}static{this.properties={hass:{attribute:!1},climate:{},sensor:{attribute:!1},target:{attribute:!1},_d:{state:!0},_scrub:{state:!0}}}willUpdate(){if(this.toggleAttribute("dark",!!this.hass?.themes?.darkMode),this.loaded||!this.hass)return;this.loaded=!0;let e=N(this.hass.states,this.sensor)?.entity_id;it(this.hass,[this.climate,...e?[e]:[]],st).then(i=>{let s=Date.now(),r=s-st*36e5,a=i[this.climate]??[],l=[...new Set(a.map(o=>o.s))].filter(o=>fi[o]);this._d={temps:e?nt(i[e],r,s,V):[],runs:l.flatMap(o=>ui(a,r,s,h=>h===o).map(h=>({mode:o,span:h}))),start:r,end:s}})}render(){let e=this._d;if(!e||!e.temps.some(d=>d!==null)&&!e.runs.length)return u;let i=Lt([e.temps,this.target!==void 0?[this.target]:[]],.4)??[18,26],s=40,r=this.target!==void 0?s-(this.target-i[0])/(i[1]-i[0])*s:void 0,a=d=>(d-e.start)/(e.end-e.start)*100,l=this._scrub??be(e.temps),o=e.runs.reduce((d,m)=>d+(m.span[1]-m.span[0]),0),h=o?`AC ran ${o>=36e5?`${(o/36e5).toFixed(1)} h`:`${Math.round(o/6e4)} min`}`:"AC off all day",p=this._scrub!==void 0?`${T(this.hass,fe(this._scrub,e.start,e.end))} \xB7 ${O(e.temps[this._scrub],"temperature")}`:`Room, 24 h \xB7 ${h}`;return c`<div class="wrap" role="img" aria-label="Room temperature over 24 hours. ${h}.">
      <div class="cap"><span>${p}</span>${this.target!==void 0?c`<span class="tgt"><span class="dash"></span>Target ${this.target}°</span>`:u}</div>
      <div
        class="plot"
        @pointermove=${d=>this._scrub=ge(d,d.currentTarget)}
        @pointerleave=${()=>this._scrub=void 0}
        @pointercancel=${()=>this._scrub=void 0}
      >
        <svg viewBox="0 0 100 ${s}" preserveAspectRatio="none" aria-hidden="true">
          ${ve(e.temps,i,s,C.temperature.color,void 0,this._scrub)}
          ${r!==void 0?$`<line class="ref" x1="0" x2="100" y1=${r} y2=${r}></line>`:u}
        </svg>
        ${l>=0?xe(e.temps,i,l,C.temperature.color):u}
      </div>
      ${e.runs.length?c`<div class="runs" aria-hidden="true">
            ${e.runs.map(d=>c`<span style="left:${a(d.span[0])}%;width:${Math.max(.6,a(d.span[1])-a(d.span[0]))}%;background:${fi[d.mode]}"></span>`)}
          </div>`:u}
    </div>`}static{this.styles=[x,y,ye,v`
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
    `]}};customElements.define("hc-ac-history",me);var we=class extends _{constructor(){super();this.dragY=0;this.pushed=!1;this.onPop=()=>this.close(!0);this.onKey=e=>e.key==="Escape"&&this.close();this._open=!1}static{this.properties={hass:{attribute:!1},content:{attribute:!1},_open:{state:!0}}}show(e){let i=this._open;this.content=e,this._open=!0,i||(history.pushState({...history.state??{},hcSheet:!0},""),this.pushed=!0,window.addEventListener("popstate",this.onPop),window.addEventListener("keydown",this.onKey)),this.updateComplete.then(()=>this.renderRoot.querySelector(".body")?.scrollTo(0,0))}close(e=!1){this._open&&(this._open=!1,window.removeEventListener("popstate",this.onPop),window.removeEventListener("keydown",this.onKey),this.pushed&&!e&&history.back(),this.pushed=!1,setTimeout(()=>{this._open||(this.content=void 0)},320))}shouldUpdate(e){if(!e.has("hass")||e.size>1||!this.content)return!0;let i=e.get("hass"),s=this.content.watched?.();if(!i||!s)return!0;for(let r of s)if(i.states[r]!==this.hass.states[r])return!0;return!1}willUpdate(){this.toggleAttribute("dark",!!this.hass?.themes?.darkMode),this.toggleAttribute("open",this._open)}dragDown(e){window.innerWidth>=760||e.button!==0||e.target.closest("button")||(this.dragStart=e.clientY,this.dragY=0,e.currentTarget.setPointerCapture(e.pointerId))}dragMove(e){if(this.dragStart===void 0)return;this.dragY=Math.max(0,e.clientY-this.dragStart);let i=this.renderRoot.querySelector(".panel");i.style.transition="none",i.style.transform=`translateY(${this.dragY}px)`}dragEnd(){if(this.dragStart===void 0)return;let e=this.renderRoot.querySelector(".panel");e.style.transition="",e.style.transform="",this.dragStart=void 0,this.dragY>90&&this.close()}render(){let e=this.content;return c`
      <div class="backdrop" @click=${()=>this.close()}></div>
      <section class="panel" role="dialog" aria-modal="true" aria-label=${e?.title??""}>
        <header @pointerdown=${this.dragDown} @pointermove=${this.dragMove} @pointerup=${this.dragEnd} @pointercancel=${this.dragEnd}>
          <div class="grabber"></div>
          ${e?.icon?c`<div class="head-icon"><ha-icon .icon=${e.icon}></ha-icon></div>`:u}
          <div class="head-text">
            <h2>${e?.title}</h2>
            ${e?.subtitle&&this.hass?c`<div class="sub">${e.subtitle(this.hass)}</div>`:u}
          </div>
          <button class="close" aria-label="Close" @click=${()=>this.close()}><ha-icon icon="mdi:close"></ha-icon></button>
        </header>
        <div class="body">${e&&this.hass?e.render(this.hass):u}</div>
      </section>
    `}static{this.styles=[x,y,hi,v`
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
    `]}};customElements.define("hc-sheet",we);var $e=class{setHass(t){this.hass=t,this.el&&(this.el.hass=t)}open(t){(!this.el||!this.el.isConnected)&&(this.el=document.createElement("hc-sheet"),(Rt()?.shadowRoot??document.body).appendChild(this.el)),this.el.hass=this.hass,this.el.show(t)}close(){this.el?.close()}},M=new $e;function xt(n){let t=1/0,e=1/0,i=-1/0,s=-1/0;for(let[r,a]of n)t=Math.min(t,r),e=Math.min(e,a),i=Math.max(i,r),s=Math.max(s,a);return{x:t,y:e,w:i-t,h:s-e}}function Ut(n,t){let e=[...n.outline??[],...n.rooms.flatMap(r=>r.points),...(n.outdoor??[]).flatMap(r=>r.points)];for(let r of n.windows??[])e.push([r.line[0],r.line[1]],[r.line[2],r.line[3]]);let i=xt(e),s=n.outline?t/2:t;return{x:i.x-s,y:i.y-s,w:i.w+2*s,h:i.h+2*s}}function vi(n){if(n.label)return n.label;let t=xt(n.points);return[t.x+t.w/2,t.y+t.h/2]}var bi={w:200,h:120},xi=n=>{let t=xt(n.points);return t.w<bi.w||t.h<bi.h},H=n=>n.map(([t,e])=>`${rt(t)},${rt(e)}`).join(" "),rt=n=>Math.round(n*10)/10,vt=(n,t)=>[n[0]-t[0],n[1]-t[1]],_e=n=>Math.hypot(n[0],n[1]),yi=(n,t)=>[n[0]*t,n[1]*t],zt=(n,t)=>[n[0]+t[0],n[1]+t[1]];function wi(n,t){let e=vt(n.open,n.hinge),i=yi(e,-(n.wall??t)/(_e(e)||1));return[n.hinge,n.closed,zt(n.closed,i),zt(n.hinge,i)]}function $i(n){let t=vt(n.open,n.hinge),e=vt(n.closed,n.hinge),i=_e(t),s=t[0]*e[1]-t[1]*e[0]>0?1:0,r=a=>`${rt(a[0])},${rt(a[1])}`;return{leaf:`M${r(n.hinge)}L${r(n.open)}`,arc:`M${r(n.open)}A${rt(i)},${rt(i)} 0 0 ${s} ${r(n.closed)}`}}function _i(n,t){let[e,i,s,r]=n.line,a=[s-e,r-i],l=yi([-a[1],a[0]],(n.wall??t)/2/(_e(a)||1));return[zt([e,i],l),zt([s,r],l),vt([s,r],l),vt([e,i],l)]}function ki(n,t=25){if(n.winders)return n.winders.to.map(([o,h])=>[n.winders.pivot[0],n.winders.pivot[1],o,h]);let[e,i,s,r]=n.rect,a=[];if((n.up??"s")==="n"||(n.up??"s")==="s")for(let o=i+t;o<r-1;o+=t)a.push([e,o,s,o]);else for(let o=e+t;o<s-1;o+=t)a.push([o,i,o,r]);return a}function Ei(n){if(n.walk?.length)return n.walk;let[t,e,i,s]=En(n);return[[t,e],[i,s]]}function En(n){let[t,e,i,s]=n.rect,r=(t+i)/2,a=(e+s)/2;switch(n.up??"s"){case"n":return[r,s,r,e];case"e":return[t,a,i,a];case"w":return[i,a,t,a];default:return[r,e,r,s]}}var Si=([n,t,e,i])=>[[n,t],[e,t],[e,i],[n,i]];var yt={temperature:{comfort:[20,24],step:1.5,low:"Cold",high:"Hot",highArm:"warm"},humidity:{comfort:[40,60],step:5,low:"Dry",high:"Humid",highArm:"cool"}};function Ai(n,t){let{comfort:e,step:i}=yt[t];return n>e[1]?Math.min(3,Math.ceil((n-e[1])/i-1e-9)):n<e[0]?-Math.min(3,Math.ceil((e[0]-n)/i-1e-9)):0}function ke(n,t){if(n===0)return"var(--plan-mid)";let e=yt[t].highArm;return`var(--plan-${n>0?e:e==="warm"?"cool":"warm"}-${Math.abs(n)})`}function Ci(n){let{comfort:t,step:e}=yt[n];return[t[0]-2*e,t[0]-e,t[0],t[1],t[1]+e,t[1]+2*e]}function wt(n,t){if(!n)return[];let e=new Set(n.floors.flatMap(i=>i.rooms.flatMap(s=>[s.area,s.climate??s.area])));return[...n.floors.flatMap(i=>[...i.doors??[],...i.windows??[]].map(s=>s.entity).filter(s=>!!s)),...t.filter(i=>e.has(i.area)).flatMap(i=>[...w(i.temperature),...w(i.humidity),...i.lights??[],...i.climate??[],...i.openings??[]])]}var Sn=new Set(["playing","paused","buffering"]);function Mi(n,t,e,i){let s=t.media_cards?.[e];return s&&Sn.has(n.states[e]?.state)?c`<hc-embed .hass=${n} .config=${s}></hc-embed>`:c`<hc-media .hass=${n} .entity=${e} .label=${i}></hc-media>`}var jt={names:{}};function D(n,t,e){let i=jt.names[t];if(i)return i;let s=G(n.states[t]?.attributes.friendly_name??t);return e?Cn(s,e):s}function R(n,t){return c`<div class="st"><span>${n}</span>${t??u}</div>`}function Ri(n,t){let e=t.some(i=>n.states[i]?.state==="on");return c`<button
    class="st-action"
    @click=${()=>{b("light"),n.callService("light",e?"turn_off":"turn_on",{entity_id:t})}}
  >
    ${e?"Turn all off":"Turn all on"}
  </button>`}function at(n){return c`<div class="grid">${n}</div>`}function An(n,t){let e=F(n.states,t),i=[];e.temperature!==void 0&&i.push(`${e.temperature.toFixed(1)}\xB0`),e.humidity!==void 0&&i.push(`${Math.round(e.humidity)}% humidity`);let s=Ht(e,r=>et(n.states[r]));return s&&i.push(s),i.join(" \xB7 ")}function Ee(n){return[...w(n.temperature),...w(n.humidity),...n.lights??[],...n.scenes??[],...n.climate??[],...L(n).media,...n.openings??[],...n.sensors??[],...(n.groups??[]).flatMap(t=>t.entities)]}function It(n){return{key:`room:${n.area}`,title:n.name??n.area,icon:n.icon,subtitle:t=>An(t,n),watched:()=>n.extras?.length||Object.keys(n.media_cards??{}).length?null:Ee(n),render:t=>{let e=(n.lights??[]).filter(p=>t.states[p]),i=(n.scenes??[]).filter(p=>t.states[p]),s=(n.climate??[]).filter(p=>t.states[p]),r=L(n).media.filter(p=>t.states[p]),a=(n.openings??[]).filter(p=>t.states[p]),l=(n.sensors??[]).filter(p=>t.states[p]),o=w(n.temperature).some(p=>t.states[p]),h=w(n.humidity).some(p=>t.states[p]);return c`
        ${i.length?c`<div class="scroller" style="margin-top:6px">
              ${i.map(p=>c`<hc-scene .hass=${t} .entity=${p} .label=${D(t,p,n.name)}></hc-scene>`)}
            </div>`:u}
        ${e.length?c`${R("Lights",e.length>1?Ri(t,e):void 0)}
            ${at(e.map(p=>c`<hc-light .hass=${t} .entity=${p} .label=${D(t,p,n.name)}></hc-light>`))}`:u}
        ${s.length||o||h?c`${R("Climate")}
            ${o||h?c`<div class="trends">
                  ${o?c`<hc-trend-tile .hass=${t} .entity=${n.temperature} measure="temperature"></hc-trend-tile>`:u}
                  ${h?c`<hc-trend-tile .hass=${t} .entity=${n.humidity} measure="humidity"></hc-trend-tile>`:u}
                </div>`:u}
            <div class="stack">
              ${s.map(p=>c`<hc-climate .hass=${t} .entity=${p} .sensor=${n.temperature} .label=${D(t,p,n.name)}></hc-climate>`)}
            </div>`:u}
        ${r.length?c`${R("Media")}
            <div class="stack">${r.map(p=>Mi(t,n,p,D(t,p,n.name)))}</div>`:u}
        ${n.extras?.map(p=>c`${p.title?R(p.title):u}
            <div class="stack extra">${p.cards.map(d=>c`<hc-embed .hass=${t} .config=${d}></hc-embed>`)}</div>`)}
        ${n.groups?.map(p=>{let d=p.entities.filter(m=>t.states[m]);return d.length?c`${R(p.title)} ${at(d.map(m=>c`<hc-entity .hass=${t} .entity=${m} .label=${D(t,m,n.name)}></hc-entity>`))}`:u})}
        ${a.length?c`${R("Doors & windows")}
            ${at(a.map(p=>c`<hc-entity .hass=${t} .entity=${p} .label=${D(t,p,n.name)}></hc-entity>`))}`:u}
        ${l.length?c`${R("Sensors")}
            ${at(l.map(p=>c`<hc-entity .hass=${t} .entity=${p} .label=${D(t,p,n.name)}></hc-entity>`))}`:u}
      `}}}function Cn(n,t){let e=[t,t.replace(/'s\b/i,"s"),t.replace(/\s+room$/i,""),t.replace(/'s\s+room$/i,"s bedroom")].filter(Boolean);for(let i of e){let s=new RegExp(`^${i.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}\\s+`,"i");if(s.test(n)){let r=n.replace(s,"");return r.charAt(0).toUpperCase()+r.slice(1)}}return n}function Pi(n){let t=()=>n.flatMap(e=>e.lights??[]);return{key:"lights",title:"Lights",icon:"mdi:lightbulb-group",subtitle:e=>{let i=tt(e.states,n).lightsOnCount;return i?`${i} on`:"All off"},watched:t,render:e=>{let i=tt(e.states,n).lightsOn,s=t().filter(r=>e.states[r]);return c`${i.length?c`<div class="st" style="margin-top:4px"><span></span>${Ri(e,i.flatMap(r=>r.ids))}</div>`:u}
        ${n.filter(r=>(r.lights??[]).some(a=>e.states[a])).map(r=>c`${R(r.name??r.area)}
            ${at((r.lights??[]).filter(a=>s.includes(a)).map(a=>c`<hc-light .hass=${e} .entity=${a} .label=${D(e,a,r.name)}></hc-light>`))}`)}`}}}function Ti(n,t,e){return{key:"climate",title:"Climate",icon:"mdi:thermometer",watched:()=>[...n.flatMap(i=>[...w(i.temperature),...w(i.humidity),...i.climate??[]]),...wt(e,n)],render:i=>{let s=n.flatMap(a=>(a.climate??[]).filter(l=>i.states[l]).map(l=>({r:a,id:l}))),r=n.filter(a=>w(a.temperature).length||w(a.humidity).length);return c`${e?.floors?.length?c`<hc-floorplan .hass=${i} .plan=${e} .rooms=${n} .open=${t}></hc-floorplan>${R("By room")}`:u}
        <hc-climate-overview .hass=${i} .rooms=${r} .open=${t} .toggle=${!e?.floors?.length}></hc-climate-overview>
        ${s.length?c`${R("Air conditioning")}
            <div class="stack">${s.map(({r:a,id:l})=>c`<hc-climate .hass=${i} .entity=${l} .sensor=${a.temperature} .label=${a.name}></hc-climate>`)}</div>`:u}`}}}function Oi(n,t,e,i,s="Nothing here"){return{key:n,title:t,icon:e,watched:i,render:r=>{let a=i().filter(l=>r.states[l]);return c`${a.length?c`<div class="grid" style="margin-top:6px">
              ${a.map(l=>c`<hc-entity .hass=${r} .entity=${l} .label=${D(r,l)}></hc-entity>`)}
            </div>`:c`<div class="empty">${s}</div>`}`}}}function Hi(n){return{key:"openings",title:"Doors & windows",icon:"mdi:window-open-variant",subtitle:t=>{let e=tt(t.states,n);return e.open.length?`${e.open.length} open`:"All closed"},watched:()=>n.flatMap(t=>t.openings??[]),render:t=>{let e=i=>t.states[i]?.state==="on"?0:k(t.states[i])?1:2;return c`${n.filter(i=>(i.openings??[]).some(s=>t.states[s])).map(i=>c`${R(i.name??i.area)}
            ${at([...i.openings??[]].filter(s=>t.states[s]).sort((s,r)=>e(s)-e(r)).map(s=>c`<hc-entity .hass=${t} .entity=${s} .label=${D(t,s,i.name)}></hc-entity>`))}`)}`}}}function Di(n){return{key:"media",title:"Media",icon:"mdi:play-circle",watched:()=>n.some(t=>Object.keys(t.media_cards??{}).length)?null:n.flatMap(t=>L(t).media),render:t=>{let e=i=>["playing","on","buffering"].includes(t.states[i]?.state)?0:t.states[i]?.state==="paused"?1:k(t.states[i])?2:3;return c`${n.map(i=>L(i)).filter(i=>i.media.some(s=>t.states[s])).sort((i,s)=>Math.min(...i.media.map(e))-Math.min(...s.media.map(e))).map(i=>c`${R(i.name??i.area)}
              <div class="stack">
                ${[...i.media].filter(s=>t.states[s]).sort((s,r)=>e(s)-e(r)).map(s=>Mi(t,i,s,D(t,s,i.name)))}
              </div>`)}`}}}function Ni(n,t,e,i){return{key:n,title:t,icon:e,watched:()=>null,render:s=>c`<div class="stack extra" style="margin-top:6px">${i.map(r=>c`<hc-embed .hass=${s} .config=${r}></hc-embed>`)}</div>`}}function Li(n={}){let t=ni()?.config?.home_cards??{},{type:e,...i}=n,s={rooms:[],...t,...i};return jt.names={...jt.names,...s.names??{}},s}function Mn(n,t){let e=n.areas?.[t.area];return{...L(t),name:t.name??e?.name??t.area,icon:t.icon??e?.icon??"mdi:texture-box",floor:t.floor??e?.floor_id??void 0}}function zi(n,t,e){return t.floors?.find(i=>i.id===e)?.name??n.floors?.[e]?.name??(e||"Other")}function Ui(n,t){return t.floors?.length?t.floors.map(e=>e.id):Object.values(n.floors??{}).sort((e,i)=>(e.level??0)-(i.level??0)).map(e=>e.floor_id)}var S=class extends _{static{this.properties={hass:{attribute:!1},_config:{state:!0}}}setConfig(t){this._config=t}watched(){return null}connectedCallback(){super.connectedCallback(),this.home=Li(this._config)}shouldUpdate(t){if(t.has("_config"))return this.home=Li(this._config),!0;if(!t.has("hass"))return!0;let e=t.get("hass");if(!e||e.themes?.darkMode!==this.hass.themes?.darkMode||e.locale!==this.hass.locale)return!0;let i=this.watched();if(!i)return!0;for(let s of i)if(e.states[s]!==this.hass.states[s])return!0;return!1}willUpdate(t){t.has("hass")&&this.hass&&(this.toggleAttribute("dark",!!this.hass.themes?.darkMode),M.setHass(this.hass))}getCardSize(){return 3}getGridOptions(){return{columns:"full",rows:"auto"}}rooms(){return(this.home.rooms??[]).map(t=>Mn(this.hass,t))}};var Se=n=>M.open(It(n)),ji=["var(--hc-blue)","var(--hc-orange)","var(--hc-green)","var(--hc-purple)","var(--hc-teal)"],Ae=class extends S{constructor(){super();this.unsubs=[];this.lastFetch=0;this._now=new Date}static{this.properties={...S.properties,_daily:{state:!0},_hourly:{state:!0},_events:{state:!0},_now:{state:!0}}}watched(){return[this.home.weather??"",...this.home.people??[],...this.home.todos??[],...this.home.calendars??[]]}connectedCallback(){super.connectedCallback(),this.clock=setInterval(()=>{this._now=new Date,Date.now()-this.lastFetch>15*6e4&&this.fetchEvents()},6e4),this.hass&&this.subscribe()}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.clock),this.unsubs.forEach(e=>e.then(i=>i()).catch(()=>{})),this.unsubs=[]}updated(e){e.has("hass")&&!e.get("hass")&&this.isConnected&&this.subscribe()}subscribe(){if(this.unsubs.length||!this.hass)return;let e=this.home.weather;if(e)for(let i of["daily","hourly"])this.unsubs.push(this.hass.connection.subscribeMessage(s=>{i==="daily"?this._daily=s.forecast:this._hourly=s.forecast},{type:"weather/subscribe_forecast",forecast_type:i,entity_id:e}));this.fetchEvents()}async fetchEvents(){let e=this.home.calendars??[];if(!e.length||!this.hass)return;this.lastFetch=Date.now();let i=new Date,s=new Date(i.getTime()+7*864e5),r=await Promise.all(e.map(l=>this.hass.callApi("GET",`calendars/${l}?start=${encodeURIComponent(i.toISOString())}&end=${encodeURIComponent(s.toISOString())}`).then(o=>o.map(h=>({...h,calendar:l}))).catch(()=>[]))),a=l=>new Date(l.start.dateTime??`${l.start.date}T00:00:00`).getTime();this._events=r.flat().sort((l,o)=>a(l)-a(o))}eventWhen(e){let i=this.hass.locale.language,s=new Date(e.start.dateTime??`${e.start.date}T00:00:00`),r=new Date;r.setHours(0,0,0,0);let a=Math.floor((new Date(s).setHours(0,0,0,0)-r.getTime())/864e5),l=a<=0?"Today":a===1?"Tomorrow":s.toLocaleDateString(i,{weekday:"long"});return e.start.dateTime?`${l}, ${T(this.hass,s)}`:l}renderWeather(){let e=this.home.weather?this.hass.states[this.home.weather]:void 0;if(!k(e))return u;let i=this._daily?.[0],s=e.attributes.temperature_unit??"\xB0",r=(this._hourly??[]).filter(a=>new Date(a.datetime)>new Date(Date.now()-36e5)).slice(0,8);return c`
      <button class="weather block" @click=${()=>A(this.home.weather)}>
        <div class="w-now">
          <ha-icon class="w-icon" .icon=${ne[e.state]??"mdi:weather-partly-cloudy"}></ha-icon>
          <div class="w-temp">${Math.round(e.attributes.temperature)}°</div>
          <div class="w-text">
            <div class="name">${ri[e.state]??e.state}</div>
            <div class="sub">
              ${i?.temperature!==void 0?c`H ${Math.round(i.temperature)}° · L ${Math.round(i.templow??i.temperature)}°`:s}
            </div>
          </div>
        </div>
        ${r.length?c`<div class="hours">
              ${r.map((a,l)=>c`<div class="hour">
                  <span class="h-t">${l===0?"Now":new Date(a.datetime).toLocaleTimeString(this.hass.locale.language,{hour:"numeric",hour12:void 0})}</span>
                  <ha-icon .icon=${ne[a.condition??""]??"mdi:weather-cloudy"}></ha-icon>
                  <span class="h-v">${Math.round(a.temperature??0)}°</span>
                </div>`)}
            </div>`:u}
      </button>
    `}renderPeople(){let e=(this.home.people??[]).map(i=>this.hass.states[i]).filter(Boolean);return e.length?c`<div class="people">
      ${e.map(i=>{let s=i.state==="home",r=Tt(this.hass,i),a=s?"Home":i.state==="not_home"?"Away":ft(this.hass,i);return c`<button class="person ${s?"home":""}" @click=${()=>A(i.entity_id)} aria-label="${i.attributes.friendly_name}: ${a}">
          <span class="avatar">${r?c`<img src=${r} alt="" />`:c`<ha-icon icon="mdi:account"></ha-icon>`}</span>
          <span class="p-text"><span class="p-name">${i.attributes.friendly_name}</span><span class="p-where">${a}</span></span>
        </button>`})}
    </div>`:u}renderAgenda(){let e=this.home.calendars??[],i=(this.home.todos??[]).map(a=>this.hass.states[a]).filter(Boolean),s=Date.now(),r=(this._events??[]).filter(a=>new Date(a.end.dateTime??`${a.end.date}T00:00:00`).getTime()>s).slice(0,3);return!e.length&&!i.length?u:c`<div class="agenda block">
      ${e.length?r.length?c`<div class="events">
              ${r.map(a=>c`<a class="event" href="/calendar" style="--c:${ji[e.indexOf(a.calendar)%ji.length]}">
                  <span class="bar"></span>
                  <span class="e-text"><span class="name">${a.summary}</span><span class="sub">${this.eventWhen(a)}</span></span>
                </a>`)}
            </div>`:c`<div class="sub no-events">${this._events?"Nothing on the calendar this week":""}</div>`:u}
      ${i.length?c`<div class="todos">
            ${i.map(a=>{let l=Number(a.state)||0,o=String(a.attributes.friendly_name??a.entity_id).replace(/\s*[☀-⟿️]+\s*$/u,"");return c`<button
                class="chip ${l?"has":""}"
                @click=${()=>M.open(Ni(`todo:${a.entity_id}`,o,"mdi:format-list-checks",[{type:"todo-list",entity:a.entity_id,hide_completed:!1}]))}
              >
                <ha-icon icon="mdi:format-list-checks"></ha-icon>${o}<span class="count">${l}</span>
              </button>`})}
          </div>`:u}
    </div>`}render(){if(!this.hass)return u;let e=this.hass.user?.name?.split(" ")[0],i=this._now.toLocaleDateString(this.hass.locale.language,{weekday:"long",day:"numeric",month:"long"});return c`<div class="wrap">
      <div class="hello block">
        <div class="date">${i}</div>
        <h1>${li(this._now)}${e?c`, ${e}`:u}</h1>
        ${this.renderPeople()}
      </div>
      ${this.renderWeather()} ${this.renderAgenda()}
    </div>`}static{this.styles=[x,y,v`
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
    `]}};customElements.define("home-header",Ae);var Ce=class extends S{watched(){let t=this.rooms().flatMap(Ee);return this.home.power&&t.push(this.home.power),t}render(){if(!this.hass)return u;let t=this.rooms(),e=tt(this.hass.states,t),i=e.tempMin===void 0?"\u2013":Math.round(e.tempMin)===Math.round(e.tempMax)?`${Math.round(e.tempMin)}\xB0`:`${Math.round(e.tempMin)}\u2013${Math.round(e.tempMax)}\xB0`,s=si(this.home.power?this.hass.states[this.home.power]:void 0),r=[{key:"climate",icon:"mdi:thermometer",color:"var(--hc-teal)",title:"Climate",value:e.climateOn.length?`${i} \xB7 ${et(this.hass.states[e.climateOn[0]])}`:i,active:e.climateOn.length>0,open:()=>M.open(Ti(t,Se,this.home.plan))},{key:"lights",icon:e.lightsOnCount?"mdi:lightbulb-on":"mdi:lightbulb-outline",color:"var(--hc-yellow)",title:"Lights",value:e.lightsOnCount?`${e.lightsOnCount} on`:"Off",active:e.lightsOnCount>0,open:()=>M.open(Pi(t))},{key:"openings",icon:e.open.length?"mdi:window-open-variant":"mdi:window-closed-variant",color:"var(--hc-orange)",title:"Doors & windows",value:e.open.length?`${e.open.length} open`:"Closed",active:e.open.length>0,open:()=>M.open(Hi(t))},{key:"media",icon:"mdi:play-circle",color:"var(--hc-purple)",title:"Media",value:e.playing.length?`${e.playing.length} playing`:e.media.length?`${e.media.length} on`:"Off",active:e.media.length>0,open:()=>M.open(Di(t))},...s!==void 0?[{key:"power",icon:"mdi:flash",color:"var(--hc-green)",title:"Power",value:`${Math.round(s)} W`,active:!1,open:()=>A(this.home.power)}]:[]];return c`<div class="chips">
      ${r.map(a=>c`<button class="sum ${a.active?"active":""}" style="--c:${a.color}" @click=${()=>(b("selection"),a.open())}>
          <ha-icon .icon=${a.icon}></ha-icon>
          <span class="text"><span class="t">${a.title}</span><span class="v">${a.value}</span></span>
        </button>`)}
    </div>`}static{this.styles=[x,y,v`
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
    `]}};customElements.define("home-summary",Ce);var Ii={critical:"var(--hc-red)",warning:"var(--hc-orange)",active:"var(--hc-green)",info:"var(--hc-blue)"},Me=class extends S{watched(){return(this.home.alerts??[]).some(t=>t.type==="battery")?null:(this.home.alerts??[]).flatMap(t=>[t.entity,...t.entities??[],t.progress,t.end,t.remaining].filter(e=>!!e))}tap(t){b("selection");let e=t.tap;if(e&&"action"in e&&e.action==="offline-list"){M.open(Oi(t.key,t.title,t.icon,()=>t.entities??[]));return}e?Pt(this.hass,e,t.entity):t.entity&&A(t.entity)}render(){if(!this.hass)return u;let t=new Date,e=oi(this.hass.states,this.home.alerts??[],t);if(this.toggleAttribute("empty",e.length===0),!e.length)return u;let i=e.filter(r=>r.key.startsWith("battery-")||r.key.startsWith("offline-")),s=e.filter(r=>!i.includes(r));return c`${s.length?c`<div class="list">
      ${s.map(r=>c`<div class="alert ${r.severity}" style="--c:${Ii[r.severity]}">
          <button class="main" @click=${()=>this.tap(r)}>
            <span class="ic"><ha-icon .icon=${r.icon}></ha-icon></span>
            <span class="text">
              <span class="name">${r.title}</span>
              ${r.message||r.endsAt||r.progress!==void 0?c`<span class="sub"
                    >${[r.progress!==void 0?`${Math.round(r.progress)}%`:"",r.endsAt?`done ${T(this.hass,r.endsAt)} (${ci(r.endsAt,t)})`:"",r.message??""].filter(Boolean).join(" \xB7 ")}</span
                  >`:u}
            </span>
          </button>
          ${r.dismiss?c`<button class="dismiss" @click=${()=>(b("success"),Pt(this.hass,r.dismiss,r.entity))}>Dismiss</button>`:u}
          ${r.progress!==void 0?c`<div class="progress"><div style="width:${r.progress}%"></div></div>`:u}
        </div>`)}
    </div>`:u}
    ${i.length?c`<div class="pills">
          ${i.map(r=>c`<button class="chip pill" style="--c:${Ii[r.severity]}" @click=${()=>this.tap(r)} title=${r.message??""}>
              <ha-icon .icon=${r.icon}></ha-icon>${r.title}
            </button>`)}
        </div>`:u}`}static{this.styles=[x,y,v`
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
    `]}};customElements.define("home-alerts",Me);var Re=class extends S{static{this.properties={...S.properties,_armed:{state:!0}}}watched(){return(this.home.actions??[]).map(t=>t.entity).filter(t=>!!t)}run(t){let e=this.home.actions[t];if(e.confirm&&this._armed!==t){b("warning"),this._armed=t,clearTimeout(this.armTimer),this.armTimer=setTimeout(()=>this._armed=void 0,3500);return}this._armed=void 0,b("success"),Pt(this.hass,e.tap)}render(){return this.hass?c`<div class="actions">
      ${(this.home.actions??[]).map((t,e)=>{let i=t.entity?this.hass.states[t.entity]?.state==="on":!1,s=this._armed===e;return c`<button class="tile ${i?"on":""} ${s?"armed":""}" @click=${()=>this.run(e)}>
          <span class="badge-icon"><ha-icon .icon=${t.icon??"mdi:play"}></ha-icon></span>
          <span class="text">
            <span class="name">${t.name}</span>
            ${s?c`<span class="sub confirm">${typeof t.confirm=="string"?t.confirm:"Tap again to run"}</span>`:u}
          </span>
        </button>`})}
    </div>`:u}static{this.styles=[x,y,v`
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
    `]}};customElements.define("home-actions",Re);var Pe=class extends S{watched(){return this.rooms().flatMap(t=>[...w(t.temperature),...w(t.humidity),...t.lights??[],...t.climate??[],...L(t).media,...t.openings??[],t.light_group??""])}toggleLights(t,e){t.stopPropagation(),b("light");let i=F(this.hass.states,e),s=e.light_group??i.lights;this.hass.callService("light",i.lightsOn.length?"turn_off":"turn_on",{entity_id:s})}tile(t){let e=F(this.hass.states,t),i=Ht(e,a=>et(this.hass.states[a])),s=[e.temperature!==void 0?`${e.temperature.toFixed(1)}\xB0`:"",e.humidity!==void 0?`${Math.round(e.humidity)}%`:""].filter(Boolean).join(" \xB7 "),r=e.lightsOn.length>0;return c`<div class="room ${r?"lit":""} ${e.open.length?"open":""}" role="button" tabindex="0" @click=${()=>(b("selection"),Se(t))} @keydown=${a=>a.key==="Enter"&&Se(t)}>
      <div class="top">
        <span class="r-icon"><ha-icon .icon=${t.icon}></ha-icon></span>
        <span class="flags">
          ${e.open.length?c`<span class="flag orange" title="Open"><ha-icon icon="mdi:window-open-variant"></ha-icon></span>`:u}
          ${e.media.length?c`<span class="flag purple" title=${e.mediaLabel??""}><ha-icon .icon=${e.mediaLabel==="Playing"?"mdi:play":"mdi:television"}></ha-icon></span>`:u}
          ${e.climate.length?c`<span class="flag teal" title="AC on"><ha-icon icon="mdi:air-conditioner"></ha-icon></span>`:u}
          ${e.lights.length?c`<button class="bulb" aria-label=${r?`Turn off ${t.name} lights`:`Turn on ${t.name} lights`} @click=${a=>this.toggleLights(a,t)}>
                <ha-icon .icon=${r?"mdi:lightbulb-on":"mdi:lightbulb-outline"}></ha-icon>
              </button>`:u}
        </span>
      </div>
      <div class="r-name">${t.name}</div>
      <div class="r-sub">${s||"\xA0"}</div>
      <div class="r-line">${i||(e.offline.length?`${e.offline.length} offline`:"\xA0")}</div>
    </div>`}render(){if(!this.hass)return u;let t=this.rooms(),e=di(t,Ui(this.hass,this.home)),i=e.length>1;return c`${e.map(s=>c`${i?c`<div class="floor">${zi(this.hass,this.home,s.floor)}</div>`:u}
        <div class="rooms">${s.rooms.map(r=>this.tile(r))}</div>`)}`}static{this.styles=[x,y,v`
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
    `]}};customElements.define("home-rooms",Pe);window.customCards=window.customCards??[];window.customCards.push({type:"home-header",name:"Home: header",description:"Greeting, people, weather and agenda"},{type:"home-summary",name:"Home: summary",description:"Climate, lights, doors & windows, media at a glance"},{type:"home-alerts",name:"Home: alerts",description:"Leaks, running appliances, low batteries, offline sensors"},{type:"home-actions",name:"Home: actions",description:"Scene and script buttons"},{type:"home-rooms",name:"Home: rooms",description:"Room tiles that open a room sheet"},{type:"home-floorplan",name:"Home: floor plan",description:"Rooms coloured by temperature or humidity, with lights, AC and open windows"});var Rn={up:"DPAD_UP",down:"DPAD_DOWN",left:"DPAD_LEFT",right:"DPAD_RIGHT",center:"DPAD_CENTER",back:"BACK",home:"HOME",play_pause:"MEDIA_PLAY_PAUSE",volume_up:"VOLUME_UP",volume_down:"VOLUME_DOWN",rewind:"MEDIA_REWIND",fast_forward:"MEDIA_FAST_FORWARD"},Pn=new Set(["up","down","left","right","volume_up","volume_down"]),Te=class extends S{watched(){return[this._config?.entity]}get commands(){return{...Rn,...this._config?.commands??{}}}send(t){let e=this.commands[t];e&&(b("selection"),this.hass.callService("remote","send_command",{entity_id:this._config.entity,command:e}))}press(t,e){if(t.preventDefault(),t.currentTarget.setPointerCapture?.(t.pointerId),this.send(e),!Pn.has(e))return;let i=s=>{this.repeat=setTimeout(()=>{this.send(e),i(150)},s)};i(450)}release(){clearTimeout(this.repeat),this.repeat=void 0}btn(t,e,i,s=""){return c`<button
      class="b ${s}"
      aria-label=${i}
      @pointerdown=${r=>this.press(r,t)}
      @pointerup=${this.release}
      @pointercancel=${this.release}
      @pointerleave=${this.release}
      @keydown=${r=>(r.key==="Enter"||r.key===" ")&&this.send(t)}
    >
      <ha-icon .icon=${e}></ha-icon>
    </button>`}disconnectedCallback(){super.disconnectedCallback(),this.release()}render(){if(!this.hass||!this._config)return u;let t=this.hass.states[this._config.entity],e=k(t);return c`<div class="remote ${e?"":"unavailable"}">
      ${this._config.title?c`<div class="title">${this._config.title}</div>`:u}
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
    </div>`}static{this.styles=[x,y,v`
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
    `]}};customElements.define("home-remote",Te);window.customCards=window.customCards??[];window.customCards.push({type:"home-remote",name:"Home: remote",description:"Apple TV Remote-style pad for an Android TV remote entity"});var Fi=24,Oe=96,J=Oe,Tn={cool:["mdi:snowflake","var(--hc-blue)"],heat:["mdi:fire","var(--hc-orange)"],dry:["mdi:water-percent","var(--hc-teal)"],fan_only:["mdi:fan","var(--hc-teal)"],heat_cool:["mdi:thermostat-auto","var(--hc-teal)"],auto:["mdi:thermostat-auto","var(--hc-teal)"]},Vi=(n,t)=>n==null?"":`${n.toFixed(C[t].digits)}${C[t].unit}`,He=class extends _{static{this.properties={hass:{attribute:!1},plan:{attribute:!1},rooms:{attribute:!1},open:{attribute:!1},_measure:{state:!0},_data:{state:!0},_at:{state:!0},_ppu:{state:!0}}}constructor(){super(),this._measure=j.value,this._at=J}connectedCallback(){super.connectedCallback(),this._measure=j.value,this.off=j.on(t=>this._measure=t)}disconnectedCallback(){super.disconnectedCallback(),this.off?.(),this.ro?.disconnect(),this.ro=void 0}updated(){let t=this.renderRoot.querySelector(".floors");!t||this.ro||(this.ro=new ResizeObserver(()=>{let e=this.plan.wall??24,i=this.plan.floors.reduce((a,l)=>a+Ut(l,e).w,0),r=(t.clientWidth-14*(this.plan.floors.length-1))/i;(!this._ppu||Math.abs(r-this._ppu)>.005)&&(this._ppu=r)}),this.ro.observe(t))}byArea(){return new Map(this.rooms.map(t=>[t.area,t]))}sensor(t,e){if(!t)return;let i=e==="temperature"?t.temperature:t.humidity;return N(this.hass.states,i)?.entity_id??w(i)[0]}shouldUpdate(t){if(t.size>1||!t.has("hass"))return!0;let e=t.get("hass");return!e||e.themes?.darkMode!==this.hass.themes?.darkMode?!0:wt(this.plan,this.rooms).some(i=>e.states[i]!==this.hass.states[i])}willUpdate(){this.toggleAttribute("dark",!!this.hass?.themes?.darkMode);let t=this._measure;this._at===J||this.loading===t||this._data?.measure===t&&Date.now()-this._data.end<5*6e4||this.load(t)}load(t){this.loading=t;let e=this.byArea(),i=[...new Set(this.plan.floors.flatMap(s=>s.rooms.map(r=>this.sensor(e.get(r.climate??r.area),t))).filter(s=>!!s))];it(this.hass,i,Fi).then(s=>{if(this.loading=void 0,this._measure!==t)return;let r=Date.now(),a=r-Fi*36e5;this._data={measure:t,series:Object.fromEntries(i.map(l=>[l,nt(s[l],a,r,Oe)])),start:a,end:r}})}value(t){let e=this.sensor(t,this._measure);if(!e)return null;if(this._at===J){let s=N(this.hass.states,e);return s?Number(s.state):null}let i=this._data;return i?.measure===this._measure?i.series[e]?.[this._at]??null:null}setMeasure(t){b("selection"),j.set(t)}when(){if(this._at===J)return"Now";let t=this._data;return t?T(this.hass,new Date(t.start+(this._at+.5)/Oe*(t.end-t.start))):"\u2026"}floor(t,e,i){let s=this.plan.wall??24,r=Ut(t,s),a=this._at===J,l=d=>a&&!!d&&this.hass.states[d]?.state==="on",o=t.rooms.map(d=>{let m=i.get(d.area),f=this.value(i.get(d.climate??d.area)),g=f!==null?ke(Ai(f,this._measure),this._measure):`url(#nodata-${e})`;return{p:d,r:m,v:f,fill:g}}),h=(t.doors??[]).map(d=>wi(d,s)),p=t.outline;return c`<figure class="floor" style="flex:${r.w} 1 0">
      <figcaption>
        <span class="fname">${t.name??""}</span>
        <span class="scale-l">1 m</span>
        <i class="ruler" style="width:${100/r.w*100}%" title="Scale: 1 metre"></i>
      </figcaption>
      <div class="box" style="aspect-ratio:${r.w} / ${r.h}">
        <svg viewBox="${r.x} ${r.y} ${r.w} ${r.h}" aria-hidden="true">
          <defs>
            <pattern id="wood-${e}" width="120" height="30" patternUnits="userSpaceOnUse">
              <path class="grain" d="M0,0H120M0,15H120M0,0V15M60,15V30"></path>
            </pattern>
            <pattern id="tile-${e}" width="40" height="40" patternUnits="userSpaceOnUse">
              <path class="grain" d="M0,0H40M0,0V40"></path>
            </pattern>
            <pattern id="deck-${e}" width="12" height="12" patternUnits="userSpaceOnUse">
              <rect width="12" height="12" class="deck-bg"></rect>
              <path class="grain" d="M0,0H12"></path>
            </pattern>
            <pattern id="nodata-${e}" width="22" height="22" patternUnits="userSpaceOnUse">
              <rect width="22" height="22" class="nodata-bg"></rect>
              <circle cx="11" cy="11" r="2.2" class="nodata-dot"></circle>
            </pattern>
            ${p?$`<mask id="walls-${e}" maskUnits="userSpaceOnUse" x=${r.x} y=${r.y} width=${r.w} height=${r.h}>
                  <rect x=${r.x} y=${r.y} width=${r.w} height=${r.h} fill="white"></rect>
                  ${[...t.rooms.map(d=>d.points),...(t.outdoor??[]).map(d=>d.points),...h,...(t.passages??[]).map(Si)].map(d=>$`<polygon points=${H(d)} fill="black"></polygon>`)}
                </mask>`:u}
            <marker id="arrow-${e}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M1,1L9,5L1,9" class="arrowhead"></path>
            </marker>
          </defs>
          ${p?$`<polygon class="base" points=${H(p)}></polygon>`:$`<g class="walls-stroke">${t.rooms.map(d=>$`<polygon points=${H(d.points)} style="stroke-width:${s*2}px"></polygon>`)}</g>`}
          ${(t.outdoor??[]).map(d=>$`<polygon class="outdoor" points=${H(d.points)} style="fill:url(#deck-${e})"></polygon>`)}
          ${o.map(d=>$`<polygon
              class="room"
              points=${H(d.p.points)}
              style="fill:${d.fill}"
              @click=${()=>d.r&&(b("selection"),this.open(d.r))}
            ></polygon>`)}
          ${t.rooms.filter(d=>d.material!=="none").map(d=>$`<polygon class="material" points=${H(d.points)} style="fill:url(#${d.material??"wood"}-${e})"></polygon>`)}
          ${(t.stairs??[]).map(d=>{let[m,f,g,E]=d.rect,P=Ei(d);return $`<g class="stairs ${d.above?"above":""}">
              <rect x=${m} y=${f} width=${g-m} height=${E-f}></rect>
              ${ki(d).map(([ot,$t,_t,lt])=>$`<line x1=${ot} y1=${$t} x2=${_t} y2=${lt}></line>`)}
              ${d.arrow??!d.above?$`<polyline class="walk" points=${H(P)} marker-end="url(#arrow-${e})"></polyline>`:u}
            </g>`})}
          ${p?$`<polygon class="wall" points=${H(p)} mask="url(#walls-${e})"></polygon>`:u}
          ${(t.windows??[]).map(d=>{let[m,f,g,E]=d.line;return $`<g class="window ${l(d.entity)?"open":""}">
              <polygon points=${H(_i(d,s))}></polygon>
              <line x1=${m} y1=${f} x2=${g} y2=${E}></line>
            </g>`})}
          ${(t.doors??[]).map((d,m)=>{let{leaf:f,arc:g}=$i(d);return $`<g class="door ${l(d.entity)?"open":""}">
              <polygon class="sill" points=${H(h[m])}></polygon>
              <path class="arc" d=${g}></path>
              <path class="leaf" d=${f}></path>
            </g>`})}
        </svg>
        ${o.map(d=>this.label(d.p,d.r,d.v,r,d.v!==null?d.fill:"var(--plan-empty)"))}
      </div>
    </figure>`}label(t,e,i,s,r){if(!e)return u;let[a,l]=vi(t),h=this._at===J?F(this.hass.states,e):void 0,p=[];h?.lightsOn.length&&p.push(["mdi:lightbulb-on","var(--hc-yellow)","Lights on"]);for(let lt of h?.climate??[]){let kt=this.hass.states[lt]?.state??"",[Ft,Zi]=Tn[kt]??["mdi:air-conditioner","var(--hc-teal)"];p.push([Ft,Zi,`AC ${kt.replace("_"," ")}`])}h?.open.length&&p.push(["mdi:window-open-variant","var(--hc-orange)",`${h.open.length} open`]);let d=Vi(i,this._measure),m=xt(t.points),f=this._ppu??1,g=m.w*f-8,E=m.h*f,P=d.length*8.6>g,ot=d.length*(P?6.9:8.6);for(;p.length&&ot+p.length*16>g;)p.pop();let $t=e.name??"",_t=!xi(t)&&$t.length*6.4+4<=g&&E>=(d?46:22);return!d&&!p.length&&!_t?u:c`<div class="label ${P?"compact":""}" style="left:${(a-s.x)/s.w*100}%;top:${(l-s.y)/s.h*100}%;--halo:${r}">
      ${_t?c`<span class="name">${$t}</span>`:u}
      <span class="line">
        ${d?c`<span class="value">${d}</span>`:u}
        ${p.map(([lt,kt,Ft])=>c`<ha-icon .icon=${lt} style="color:${kt}" title=${Ft}></ha-icon>`)}
      </span>
    </div>`}legend(){let t=this._measure,e=yt[t],i=Ci(t),s=C[t].unit,r=a=>`${Number.isInteger(a)?a:a.toFixed(1)}${s}`;return c`<div class="legend" aria-hidden="true">
      <div class="scale">
        ${[-3,-2,-1,0,1,2,3].map(a=>c`<span class="cell ${a===0?"mid":""}" style="background:${ke(a,t)}"></span>`)}
      </div>
      <div class="ticks">
        ${i.map((a,l)=>c`<span style="left:${(l+1)/7*100}%">${r(a)}</span>`)}
      </div>
      <div class="ends"><span>${e.low}</span><span>Comfort ${e.comfort[0]}–${e.comfort[1]}${s}</span><span>${e.high}</span></div>
      <div class="keys">
        <span><i class="sw nodata"></i>No sensor</span>
        <span><i class="sw outdoor"></i>Outdoor</span>
        <span><i class="sw open"></i>Open</span>
      </div>
    </div>`}aria(t){let e=this.plan.floors.flatMap(i=>i.rooms.map(s=>{let r=t.get(s.area),a=Vi(this.value(t.get(s.climate??s.area)),this._measure);return r&&a?`${r.name} ${a}`:""}).filter(Boolean));return`${C[this._measure].label} by room, ${this.when()}: ${e.join(", ")}`}render(){if(!this.plan?.floors?.length||!this.hass)return u;let t=this.byArea(),e=this.plan.floors.flatMap(i=>i.rooms.map(s=>t.get(s.area)).filter(s=>!!s));return c`
      <div class="bar">
        <div class="seg" role="tablist">
          ${["temperature","humidity"].map(i=>c`<button role="tab" aria-selected=${i===this._measure?"true":"false"} class=${i===this._measure?"sel":""} @click=${()=>this.setMeasure(i)}>
              ${C[i].label}
            </button>`)}
        </div>
        <span class="when">${this.when()}</span>
      </div>
      <div class="floors" role="img" aria-label=${this.aria(t)}>${this.plan.floors.map((i,s)=>this.floor(i,s,t))}</div>
      <div class="time">
        <input
          type="range"
          min="0"
          max=${J}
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
    `}static{this.styles=[x,y,v`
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
        --plan-wall: #2c2c2e;
        --plan-line: rgba(60, 60, 67, 0.55);
        --plan-grain: rgba(60, 60, 67, 0.09);
        --plan-glass: #e8f1fb;
        --plan-sill: #e5e5ea;
        --plan-deck: #efebe4;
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
        --plan-wall: #d1d1d6;
        --plan-line: rgba(235, 235, 245, 0.55);
        --plan-grain: rgba(235, 235, 245, 0.07);
        --plan-glass: #3a4a5c;
        --plan-sill: #48484a;
        --plan-deck: #34322e;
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
        display: flex;
        align-items: center;
        font-size: 13px;
        font-weight: 600;
        color: var(--hc-text-2);
        margin-bottom: 8px;
      }
      .fname {
        flex: 1;
      }
      .scale-l {
        font-size: 10px;
        font-weight: 500;
        margin-right: 5px;
      }
      .ruler {
        flex: none;
        height: 5px;
        margin-bottom: 4px;
        border: 1.5px solid var(--hc-text-3);
        border-top: 0;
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
      .walls-stroke polygon {
        fill: var(--plan-wall);
        stroke: var(--plan-wall);
        stroke-linejoin: miter;
      }
      .base {
        fill: var(--plan-mid);
        filter: drop-shadow(0 6px 14px rgba(0, 0, 0, 0.16));
      }
      .wall {
        fill: var(--plan-wall);
        filter: drop-shadow(0 1px 1.5px rgba(0, 0, 0, 0.28));
        pointer-events: none;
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
      .material {
        pointer-events: none;
      }
      .grain {
        fill: none;
        stroke: var(--plan-grain);
        stroke-width: 1.4;
      }
      .outdoor {
        stroke: var(--plan-wall);
        stroke-width: 1.5px;
        vector-effect: non-scaling-stroke;
      }
      .deck-bg {
        fill: var(--plan-deck);
      }
      .nodata-bg {
        fill: var(--plan-empty);
      }
      .nodata-dot {
        fill: var(--hc-text-3);
      }
      .stairs {
        pointer-events: none;
      }
      .stairs rect,
      .stairs line {
        fill: none;
        stroke: var(--plan-line);
        stroke-width: 1px;
        vector-effect: non-scaling-stroke;
      }
      .stairs.above rect,
      .stairs.above line {
        stroke-dasharray: 4 3;
        opacity: 0.7;
      }
      .stairs .walk {
        fill: none;
        stroke: var(--plan-line);
        stroke-width: 1.25px;
        stroke-linejoin: round;
        vector-effect: non-scaling-stroke;
      }
      .arrowhead {
        fill: none;
        stroke: var(--plan-line);
        stroke-width: 1.5;
      }
      .window {
        pointer-events: none;
      }
      .window polygon {
        fill: var(--plan-glass);
        stroke: var(--plan-wall);
        stroke-width: 1px;
        vector-effect: non-scaling-stroke;
      }
      .window line {
        stroke: var(--plan-wall);
        stroke-width: 1px;
        vector-effect: non-scaling-stroke;
      }
      .window.open polygon {
        fill: var(--hc-orange);
      }
      .door {
        pointer-events: none;
      }
      .door .sill {
        fill: var(--plan-sill);
      }
      .door .leaf {
        fill: none;
        stroke: var(--plan-line);
        stroke-width: 1.5px;
        stroke-linecap: round;
        vector-effect: non-scaling-stroke;
      }
      .door .arc {
        fill: none;
        stroke: var(--plan-line);
        stroke-width: 0.75px;
        opacity: 0.7;
        vector-effect: non-scaling-stroke;
      }
      .door.open .sill {
        fill: var(--hc-orange);
      }
      .door.open .leaf,
      .door.open .arc {
        stroke: var(--hc-orange);
        opacity: 1;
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
        /* Keeps text readable over stair treads and door swings. */
        text-shadow:
          0 0 2px var(--halo),
          0 0 4px var(--halo),
          0 0 6px var(--halo);
      }
      .name {
        font-size: 9.5px;
        font-weight: 600;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--hc-text-2);
        margin-bottom: 1px;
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
        background: repeating-linear-gradient(0deg, var(--plan-grain) 0 1px, var(--plan-deck) 1px 4px);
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
    `]}};customElements.define("hc-floorplan",He);var De=class extends S{watched(){return wt(this.home.plan,this.rooms())}render(){if(!this.hass)return u;if(!this.home.plan?.floors?.length)return c`<div class="empty">Add <code>plan:</code> to <code>home_cards</code> to draw the floor plan.</div>`;let t=this._config?.max_height??520,e=this.home.plan.wall??24,i=this.home.plan.floors.map(r=>Ut(r,e)),s=i.reduce((r,a)=>r+a.w,0)/Math.max(...i.map(r=>r.h));return c`<div class="card" style="--plan-max-width:${Math.round(t*s)}px">
      <hc-floorplan .hass=${this.hass} .plan=${this.home.plan} .rooms=${this.rooms()} .open=${r=>M.open(It(r))}></hc-floorplan>
    </div>`}static{this.styles=[x,y,v`
      .card {
        border-radius: var(--hc-radius);
        background: var(--hc-tile);
        padding: 8px 16px 14px;
      }
      .empty {
        padding: 16px;
        color: var(--hc-text-2);
      }
    `]}};customElements.define("home-floorplan",De);function qi(n){let t=n.prefix??"dishwasher";return{operation:`sensor.${t}_operation_state`,door:`sensor.${t}_door`,selected:`select.${t}_selected_program`,active:`select.${t}_active_program`,progress:`sensor.${t}_program_progress`,finish:`sensor.${t}_remaining_program_time`,remote_start:`binary_sensor.${t}_remote_start`,connectivity:`binary_sensor.${t}_connectivity`,salt:`sensor.${t}_salt_nearly_empty`,rinse_aid:`sensor.${t}_rinse_aid_nearly_empty`,stop:`button.${t}_stop_programme`,start_in:`number.${t}_start_in_relative`,...n.entities}}var On={intensiv:"Intensive",kurz:"Short",glas:"Glass",night_wash:"Night",pre_rinse:"Pre-rinse",machine_care:"Machine care",quick:"Quick",eco:"Eco",auto:"Auto"};function Hn(n){let t=n.replace(/^.*_program_/,""),e=/^(.*?)_(\d+)$/.exec(t),i=e?e[1]:t,s=e?Number(e[2]):void 0,r=On[i]??i.replace(/_/g," ").replace(/^./,l=>l.toUpperCase()),a=s!==void 0&&s>=30?`${s}\xB0`:void 0;return{name:r,detail:a}}function Ne(n,t=[]){return(n.programs?.length?n.programs:t).map(i=>{let s=typeof i=="string"?{program:i}:i,r=Hn(s.program);return{program:s.program,name:s.name??r.name,detail:s.detail??r.detail}})}var Dn=n=>n?.state==="on",Bi=n=>n?.state==="present"||n?.state==="confirmed";function Wi(n){if(!n||n.state==="unavailable"||n.state==="unknown")return;let t=new Date(n.state);return Number.isNaN(t.getTime())?void 0:t}function Ki(n,t,e){let i=n[t.operation],r=n[t.door]?.state==="open",a=[Bi(n[t.salt])&&"Salt nearly empty",Bi(n[t.rinse_aid])&&"Rinse aid nearly empty"].filter(f=>!!f),l=n[t.connectivity],o={doorOpen:r,warnings:a,since:i?new Date(i.last_changed):void 0},h=n[t.active]?.state,p=h&&h!=="unknown"&&h!=="unavailable"?h:void 0;if(!i||i.state==="unavailable"||l&&l.state==="off")return{...o,phase:"offline",startable:!1};switch(i.state){case"run":case"pause":case"actionrequired":{let f=Number(n[t.progress]?.state),g=Number.isFinite(f)?Math.max(0,Math.min(100,f)):void 0,E=i.state==="run"?"running":i.state==="pause"?"paused":"attention";return{...o,phase:E,startable:!1,progress:g,frac:g!==void 0?g/100:void 0,endsAt:Wi(n[t.finish]),activeProgram:p}}case"delayedstart":{let f=n[t.start_in],g=Number(f?.state),E=f&&Number.isFinite(g)&&g>0?new Date(new Date(f.last_updated).getTime()+g*1e3):void 0,P=new Date(i.last_changed).getTime(),ot=E&&E.getTime()>P?Math.max(0,Math.min(1,(e.getTime()-P)/(E.getTime()-P))):void 0;return{...o,phase:"scheduled",startable:!1,startAt:E,frac:ot,endsAt:Wi(n[t.finish]),activeProgram:p}}case"error":case"aborting":return{...o,phase:"error",startable:!1}}let d=i.state==="finished"?"finished":"idle",m;return r?m="Close the door to start":n[t.remote_start]&&!Dn(n[t.remote_start])&&(m="Turn on Remote Start on the dishwasher"),{...o,phase:d,startable:!0,blocked:m}}function Gi(n){let t=new Date(n);return t.setHours(24,0,0,0),Math.round((t.getTime()-n.getTime())/1e3)}function Xi(n){let t=Math.max(0,Math.round(n/6e4));return t<60?`${t} min`:`${Math.floor(t/60)} h ${String(t%60).padStart(2,"0")}`}function Yi(n){let t=Math.max(0,Math.ceil(n/6e4));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`}var Le=40,Ji=2*Math.PI*Le,ze=class extends S{static{this.properties={...S.properties,_pick:{state:!0},_busy:{state:!0},_error:{state:!0},_confirm:{state:!0}}}get cfg(){return this._config}get ids(){return qi(this.cfg)}watched(){return Object.values(this.ids)}connectedCallback(){super.connectedCallback(),this.tick=setInterval(()=>this.requestUpdate(),3e4)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.tick),clearTimeout(this.confirmTimer)}list(){return Ne(this.cfg,this.hass.states[this.ids.selected]?.attributes.options??[])}picked(t){let e=this.hass.states[this.ids.selected]?.state;return t.find(i=>i.program===this._pick)??t.find(i=>i.program===e)??t[0]}label(t){if(!t)return"";let e=Ne({programs:[t]})[0],i=this.list().find(s=>s.program===t)??e;return[i.name,i.detail].filter(Boolean).join(" ")}deviceId(){return this.cfg.device_id??this.hass.entities?.[this.ids.operation]?.device_id??void 0}async start(t,e){let i=this.deviceId();if(!i){this._error="Can't find the dishwasher's device";return}b("success"),this._busy=t,this._error=void 0;let s={device_id:i,affects_to:"active_program",program:e};t==="midnight"&&(s.b_s_h_common_option_start_in_relative=Gi(new Date));try{await this.hass.callService("home_connect","set_program_and_options",s)}catch(r){b("failure"),this._error=`Couldn't start: ${r?.message??r}`}finally{this._busy=void 0}}async stop(){if(!this._confirm){b("warning"),this._confirm=!0,clearTimeout(this.confirmTimer),this.confirmTimer=setTimeout(()=>this._confirm=!1,3e3);return}this._confirm=!1,this._busy="stop",this._error=void 0;try{await this.hass.callService("button","press",{entity_id:this.ids.stop})}catch(t){this._error=`Couldn't stop: ${t?.message??t}`}finally{this._busy=void 0}}ring(t,e){let i=Date.now(),s=(o,h)=>$`<circle class="arc ${h}" cx="46" cy="46" r=${Le} stroke-dasharray="${Math.max(.001,o)*Ji} ${Ji}" transform="rotate(-90 46 46)"></circle>`,r="track",a=u,l=c``;switch(t.phase){case"offline":l=c`<ha-icon class="dim" icon="mdi:wifi-off"></ha-icon>`;break;case"error":r="track bad",l=c`<ha-icon class="bad" icon="mdi:alert-circle-outline"></ha-icon>`;break;case"scheduled":a=s(t.frac??0,"night"),l=t.startAt?c`<b>${Yi(t.startAt.getTime()-i)}</b><small>to start</small>`:c`<ha-icon class="night" icon="mdi:weather-night"></ha-icon>`;break;case"running":case"paused":case"attention":a=s(t.frac??0,t.phase==="attention"?"warn":"run"),l=t.progress!==void 0?c`<b>${Math.round(t.progress)}%</b><small>${t.endsAt?`${Xi(t.endsAt.getTime()-i)} left`:t.phase==="paused"?"paused":""}</small>`:c`<ha-icon icon="mdi:dishwasher"></ha-icon>`;break;case"finished":if(!t.doorOpen){r="track ok",l=c`<ha-icon class="ok" icon="mdi:check"></ha-icon>`;break}default:t.doorOpen?(r="track warn",l=c`<ha-icon class="warn" icon="mdi:door-open"></ha-icon>`):e&&(l=c`<b class=${e.name.length>6?"long":""}>${e.name}</b>${e.detail?c`<small>${e.detail}</small>`:u}`)}return c`<div class="ring">
      <svg viewBox="0 0 92 92" aria-hidden="true"><circle class=${r} cx="46" cy="46" r=${Le}></circle>${a}</svg>
      <div class="mid">${l}</div>
    </div>`}status(t){let e=s=>s?T(this.hass,s):"",i=this.label(t.activeProgram);switch(t.phase){case"offline":return{text:"Offline",cls:"dim"};case"error":return{text:"Error \xB7 check the dishwasher",cls:"bad"};case"scheduled":return{text:[i,t.startAt?`at ${e(t.startAt)}`:"starts later"].filter(Boolean).join(" "),cls:"night",more:t.endsAt?`Ends ${e(t.endsAt)}`:void 0};case"running":case"paused":case"attention":return{text:[i,t.endsAt?`ends ${e(t.endsAt)}`:""].filter(Boolean).join(" \xB7 ")||"Running",cls:t.phase==="attention"?"warn":void 0,more:t.phase==="paused"?"Paused":t.phase==="attention"?"Needs attention":"Door locked"};case"finished":return t.doorOpen?{text:"Door open",cls:"warn"}:{text:`Finished at ${e(t.since)}`,cls:"ok",more:"Open the door to let it dry"};default:return t.doorOpen?{text:"Door open",cls:"warn"}:{text:"Ready \xB7 Door closed"}}}render(){if(!this.hass||!this._config)return u;let t=Ki(this.hass.states,this.ids,new Date),e=this.list(),i=this.picked(e),s=this.status(t),r=this.cfg.name??"Dishwasher",a=!!this._busy,l=!!t.blocked||a||!i;return c`<div class="card">
      <div class="top">
        ${this.ring(t,i)}
        <div class="info">
          <div class="t">${r}</div>
          <div class="s ${s.cls??""}">${s.text}</div>
          ${s.more?c`<div class="s">${s.more}</div>`:u}
          ${t.phase==="offline"?u:t.warnings.map(o=>c`<div class="s warn">${o}</div>`)}
        </div>
      </div>
      ${t.startable?c`<div class="pick" role="radiogroup" aria-label="Programme" style="grid-template-columns:repeat(${Math.min(e.length,3)},minmax(0,1fr))">
              ${e.map(o=>c`<button
                  role="radio"
                  aria-checked=${o===i?"true":"false"}
                  class=${o===i?"sel":""}
                  @click=${()=>{b("selection"),this._pick=o.program}}
                >
                  ${o.name}${o.detail?c`<small>${o.detail}</small>`:u}
                </button>`)}
            </div>
            <div class="split ${l?"dis":""}">
              <button class="go" ?disabled=${l} @click=${()=>i&&this.start("now",i.program)}>
                <ha-icon icon="mdi:play"></ha-icon>${this._busy==="now"?"Starting\u2026":"Start now"}
              </button>
              <button class="night" ?disabled=${l} aria-label="Start at midnight" @click=${()=>i&&this.start("midnight",i.program)}>
                <ha-icon icon="mdi:weather-night"></ha-icon>${this._busy==="midnight"?"\u2026":"00:00"}
              </button>
            </div>
            ${t.blocked?c`<div class="why"><ha-icon icon="mdi:alert-circle-outline"></ha-icon>${t.blocked}</div>`:u}`:t.phase==="scheduled"||t.phase==="running"||t.phase==="paused"||t.phase==="attention"?c`<button class="b stop ${this._confirm?"confirm":""}" ?disabled=${a} @click=${this.stop}>
              ${this._confirm?t.phase==="scheduled"?"Tap again to cancel":"Tap again to stop":t.phase==="scheduled"?"Cancel":"Stop"}
            </button>`:u}
      ${this._error?c`<div class="why bad">${this._error}</div>`:u}
    </div>`}getCardSize(){return 4}static{this.styles=[x,y,v`
      :host {
        display: block;
        --dw-warn: #b25000;
        --dw-ok: #248a3d;
        --dw-bad: #d70015;
        --dw-night: #5856d6;
        --dw-night-text: #5856d6;
        --dw-sel: #1c1c1e;
        --dw-sel-text: #fff;
        --dw-dis: rgba(120, 120, 128, 0.16);
        --dw-dis-text: rgba(60, 60, 67, 0.5);
      }
      :host([dark]) {
        --dw-warn: #ffb340;
        --dw-ok: #30d158;
        --dw-bad: #ff6961;
        --dw-night: #5e5ce6;
        --dw-night-text: #8e8cff;
        --dw-sel: #f5f5f7;
        --dw-sel-text: #1c1c1e;
        --dw-dis: rgba(118, 118, 128, 0.24);
        --dw-dis-text: rgba(235, 235, 245, 0.42);
      }
      .card {
        display: flex;
        flex-direction: column;
        gap: 14px;
        padding: 16px;
        border-radius: var(--hc-radius);
        background: var(--hc-tile);
        box-shadow: var(--hc-shadow);
      }
      .top {
        display: flex;
        gap: 16px;
        align-items: center;
      }
      .ring {
        width: 92px;
        height: 92px;
        position: relative;
        flex: none;
      }
      .ring svg {
        position: absolute;
        inset: 0;
      }
      .ring circle {
        fill: none;
        stroke-width: 7;
      }
      .track {
        stroke: var(--hc-fill);
      }
      .track.warn {
        stroke: color-mix(in srgb, var(--dw-warn) 22%, transparent);
      }
      .track.bad {
        stroke: color-mix(in srgb, var(--dw-bad) 22%, transparent);
      }
      .track.ok {
        stroke: var(--dw-ok);
      }
      .arc {
        stroke-linecap: round;
        transition: stroke-dasharray 0.6s ease;
      }
      .arc.run {
        stroke: var(--hc-blue);
      }
      .arc.night {
        stroke: var(--dw-night);
      }
      .arc.warn {
        stroke: var(--dw-warn);
      }
      .mid {
        position: absolute;
        inset: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
      }
      .mid b {
        font-size: 20px;
        font-weight: 700;
        letter-spacing: -0.02em;
        line-height: 1.1;
      }
      .mid b.long {
        font-size: 16px;
      }
      .mid small {
        font-size: 11px;
        color: var(--hc-text-2);
        margin-top: 2px;
      }
      .mid ha-icon {
        --mdc-icon-size: 32px;
      }
      .info {
        min-width: 0;
      }
      .t {
        font-size: 17px;
        font-weight: 600;
      }
      .s {
        font-size: 13px;
        line-height: 1.35;
        color: var(--hc-text-2);
        margin-top: 2px;
      }
      .warn {
        color: var(--dw-warn);
      }
      .ok {
        color: var(--dw-ok);
      }
      .bad {
        color: var(--dw-bad);
      }
      .night {
        color: var(--dw-night-text);
      }
      .dim {
        color: var(--hc-text-3);
      }
      .pick {
        display: grid;
        gap: 6px;
      }
      .pick button {
        height: 52px;
        border-radius: 12px;
        background: var(--hc-fill);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        font-size: 14px;
        font-weight: 600;
        line-height: 1.2;
        transition: background 0.15s ease;
      }
      .pick small {
        font-size: 11px;
        font-weight: 500;
        color: var(--hc-text-2);
      }
      .pick .sel {
        background: var(--dw-sel);
        color: var(--dw-sel-text);
      }
      .pick .sel small {
        color: var(--dw-sel-text);
        opacity: 0.7;
      }
      .split {
        display: flex;
        height: 48px;
        border-radius: 14px;
        overflow: hidden;
        gap: 2px;
      }
      .split button {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        font-size: 15px;
        font-weight: 600;
        color: #fff;
      }
      .split ha-icon {
        --mdc-icon-size: 18px;
      }
      .split .go {
        flex: 3;
        background: var(--hc-blue);
      }
      .split .night {
        flex: 2;
        background: var(--dw-night);
      }
      .split.dis button {
        flex: 1;
        background: var(--dw-dis);
        color: var(--dw-dis-text);
        cursor: not-allowed;
      }
      .split.dis ha-icon {
        display: none;
      }
      .why {
        display: flex;
        gap: 6px;
        align-items: center;
        margin-top: -6px;
        font-size: 13px;
        color: var(--dw-warn);
      }
      .why ha-icon {
        --mdc-icon-size: 16px;
      }
      .b {
        height: 44px;
        border-radius: 12px;
        background: var(--hc-fill);
        font-size: 15px;
        font-weight: 600;
      }
      .stop {
        color: var(--dw-bad);
      }
      .stop.confirm {
        background: var(--dw-bad);
        color: #fff;
      }
    `]}};customElements.define("home-dishwasher",ze);window.customCards=window.customCards??[];window.customCards.push({type:"home-dishwasher",name:"Home: dishwasher",description:"Home Connect dishwasher: your few programmes, start now or at midnight, door-aware"});var Nn="0.6.0";console.info(`%c HOME-CARDS %c ${Nn} `,"color:#fff;background:#0a84ff;font-weight:700;border-radius:4px 0 0 4px","color:#0a84ff;background:#1c1c1e;border-radius:0 4px 4px 0");
