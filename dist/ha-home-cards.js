var et=globalThis,it=et.ShadowRoot&&(et.ShadyCSS===void 0||et.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,pt=Symbol(),qt=new WeakMap,B=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==pt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(it&&t===void 0){let i=e!==void 0&&e.length===1;i&&(t=qt.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&qt.set(e,t))}return t}toString(){return this.cssText}},Kt=n=>new B(typeof n=="string"?n:n+"",void 0,pt),f=(n,...t)=>{let e=n.length===1?n[0]:t.reduce((i,s,r)=>i+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+n[r+1],n[0]);return new B(e,n,pt)},Yt=(n,t)=>{if(it)n.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let i=document.createElement("style"),s=et.litNonce;s!==void 0&&i.setAttribute("nonce",s),i.textContent=e.cssText,n.appendChild(i)}},ut=it?n=>n:n=>n instanceof CSSStyleSheet?(t=>{let e="";for(let i of t.cssRules)e+=i.cssText;return Kt(e)})(n):n;var{is:Pe,defineProperty:Ne,getOwnPropertyDescriptor:Le,getOwnPropertyNames:De,getOwnPropertySymbols:Ue,getPrototypeOf:ze}=Object,nt=globalThis,Gt=nt.trustedTypes,je=Gt?Gt.emptyScript:"",Ie=nt.reactiveElementPolyfillSupport,q=(n,t)=>n,gt={toAttribute(n,t){switch(t){case Boolean:n=n?je:null;break;case Object:case Array:n=n==null?n:JSON.stringify(n)}return n},fromAttribute(n,t){let e=n;switch(t){case Boolean:e=n!==null;break;case Number:e=n===null?null:Number(n);break;case Object:case Array:try{e=JSON.parse(n)}catch{e=null}}return e}},Jt=(n,t)=>!Pe(n,t),Xt={attribute:!0,type:String,converter:gt,reflect:!1,useDefault:!1,hasChanged:Jt};Symbol.metadata??=Symbol("metadata"),nt.litPropertyMetadata??=new WeakMap;var T=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=Xt){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let i=Symbol(),s=this.getPropertyDescriptor(t,i,e);s!==void 0&&Ne(this.prototype,t,s)}}static getPropertyDescriptor(t,e,i){let{get:s,set:r}=Le(this.prototype,t)??{get(){return this[e]},set(o){this[e]=o}};return{get:s,set(o){let c=s?.call(this);r?.call(this,o),this.requestUpdate(t,c,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??Xt}static _$Ei(){if(this.hasOwnProperty(q("elementProperties")))return;let t=ze(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(q("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(q("properties"))){let e=this.properties,i=[...De(e),...Ue(e)];for(let s of i)this.createProperty(s,e[s])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[i,s]of e)this.elementProperties.set(i,s)}this._$Eh=new Map;for(let[e,i]of this.elementProperties){let s=this._$Eu(e,i);s!==void 0&&this._$Eh.set(s,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let i=new Set(t.flat(1/0).reverse());for(let s of i)e.unshift(ut(s))}else t!==void 0&&e.push(ut(t));return e}static _$Eu(t,e){let i=e.attribute;return i===!1?void 0:typeof i=="string"?i:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Yt(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){let i=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,i);if(s!==void 0&&i.reflect===!0){let r=(i.converter?.toAttribute!==void 0?i.converter:gt).toAttribute(e,i.type);this._$Em=t,r==null?this.removeAttribute(s):this.setAttribute(s,r),this._$Em=null}}_$AK(t,e){let i=this.constructor,s=i._$Eh.get(t);if(s!==void 0&&this._$Em!==s){let r=i.getPropertyOptions(s),o=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:gt;this._$Em=s;let c=o.fromAttribute(e,r.type);this[s]=c??this._$Ej?.get(s)??c,this._$Em=null}}requestUpdate(t,e,i,s=!1,r){if(t!==void 0){let o=this.constructor;if(s===!1&&(r=this[t]),i??=o.getPropertyOptions(t),!((i.hasChanged??Jt)(r,e)||i.useDefault&&i.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(o._$Eu(t,i))))return;this.C(t,e,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:s,wrapped:r},o){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,o??e??this[t]),r!==!0||o!==void 0)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),s===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[s,r]of this._$Ep)this[s]=r;this._$Ep=void 0}let i=this.constructor.elementProperties;if(i.size>0)for(let[s,r]of i){let{wrapped:o}=r,c=this[s];o!==!0||this._$AL.has(s)||c===void 0||this.C(s,void 0,r,c)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(i=>i.hostUpdate?.()),this.update(e)):this._$EM()}catch(i){throw t=!1,this._$EM(),i}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};T.elementStyles=[],T.shadowRootOptions={mode:"open"},T[q("elementProperties")]=new Map,T[q("finalized")]=new Map,Ie?.({ReactiveElement:T}),(nt.reactiveElementVersions??=[]).push("2.1.2");var $t=globalThis,Zt=n=>n,st=$t.trustedTypes,Qt=st?st.createPolicy("lit-html",{createHTML:n=>n}):void 0,re="$lit$",M=`lit$${Math.random().toFixed(9).slice(2)}$`,oe="?"+M,Ve=`<${oe}>`,P=document,Y=()=>P.createComment(""),G=n=>n===null||typeof n!="object"&&typeof n!="function",wt=Array.isArray,Fe=n=>wt(n)||typeof n?.[Symbol.iterator]=="function",mt=`[ 	
\f\r]`,K=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,te=/-->/g,ee=/>/g,O=RegExp(`>|${mt}(?:([^\\s"'>=/]+)(${mt}*=${mt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),ie=/'/g,ne=/"/g,ae=/^(?:script|style|textarea|title)$/i,_t=n=>(t,...e)=>({_$litType$:n,strings:t,values:e}),l=_t(1),gi=_t(2),mi=_t(3),N=Symbol.for("lit-noChange"),h=Symbol.for("lit-nothing"),se=new WeakMap,H=P.createTreeWalker(P,129);function le(n,t){if(!wt(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return Qt!==void 0?Qt.createHTML(t):t}var We=(n,t)=>{let e=n.length-1,i=[],s,r=t===2?"<svg>":t===3?"<math>":"",o=K;for(let c=0;c<e;c++){let a=n[c],d,p,u=-1,x=0;for(;x<a.length&&(o.lastIndex=x,p=o.exec(a),p!==null);)x=o.lastIndex,o===K?p[1]==="!--"?o=te:p[1]!==void 0?o=ee:p[2]!==void 0?(ae.test(p[2])&&(s=RegExp("</"+p[2],"g")),o=O):p[3]!==void 0&&(o=O):o===O?p[0]===">"?(o=s??K,u=-1):p[1]===void 0?u=-2:(u=o.lastIndex-p[2].length,d=p[1],o=p[3]===void 0?O:p[3]==='"'?ne:ie):o===ne||o===ie?o=O:o===te||o===ee?o=K:(o=O,s=void 0);let A=o===O&&n[c+1].startsWith("/>")?" ":"";r+=o===K?a+Ve:u>=0?(i.push(d),a.slice(0,u)+re+a.slice(u)+M+A):a+M+(u===-2?c:A)}return[le(n,r+(n[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),i]},X=class n{constructor({strings:t,_$litType$:e},i){let s;this.parts=[];let r=0,o=0,c=t.length-1,a=this.parts,[d,p]=We(t,e);if(this.el=n.createElement(d,i),H.currentNode=this.el.content,e===2||e===3){let u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(s=H.nextNode())!==null&&a.length<c;){if(s.nodeType===1){if(s.hasAttributes())for(let u of s.getAttributeNames())if(u.endsWith(re)){let x=p[o++],A=s.getAttribute(u).split(M),g=/([.?@])?(.*)/.exec(x);a.push({type:1,index:r,name:g[2],strings:A,ctor:g[1]==="."?vt:g[1]==="?"?bt:g[1]==="@"?yt:I}),s.removeAttribute(u)}else u.startsWith(M)&&(a.push({type:6,index:r}),s.removeAttribute(u));if(ae.test(s.tagName)){let u=s.textContent.split(M),x=u.length-1;if(x>0){s.textContent=st?st.emptyScript:"";for(let A=0;A<x;A++)s.append(u[A],Y()),H.nextNode(),a.push({type:2,index:++r});s.append(u[x],Y())}}}else if(s.nodeType===8)if(s.data===oe)a.push({type:2,index:r});else{let u=-1;for(;(u=s.data.indexOf(M,u+1))!==-1;)a.push({type:7,index:r}),u+=M.length-1}r++}}static createElement(t,e){let i=P.createElement("template");return i.innerHTML=t,i}};function j(n,t,e=n,i){if(t===N)return t;let s=i!==void 0?e._$Co?.[i]:e._$Cl,r=G(t)?void 0:t._$litDirective$;return s?.constructor!==r&&(s?._$AO?.(!1),r===void 0?s=void 0:(s=new r(n),s._$AT(n,e,i)),i!==void 0?(e._$Co??=[])[i]=s:e._$Cl=s),s!==void 0&&(t=j(n,s._$AS(n,t.values),s,i)),t}var ft=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:i}=this._$AD,s=(t?.creationScope??P).importNode(e,!0);H.currentNode=s;let r=H.nextNode(),o=0,c=0,a=i[0];for(;a!==void 0;){if(o===a.index){let d;a.type===2?d=new J(r,r.nextSibling,this,t):a.type===1?d=new a.ctor(r,a.name,a.strings,this,t):a.type===6&&(d=new xt(r,this,t)),this._$AV.push(d),a=i[++c]}o!==a?.index&&(r=H.nextNode(),o++)}return H.currentNode=P,s}p(t){let e=0;for(let i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}},J=class n{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,s){this.type=2,this._$AH=h,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=j(this,t,e),G(t)?t===h||t==null||t===""?(this._$AH!==h&&this._$AR(),this._$AH=h):t!==this._$AH&&t!==N&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Fe(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==h&&G(this._$AH)?this._$AA.nextSibling.data=t:this.T(P.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:i}=t,s=typeof i=="number"?this._$AC(t):(i.el===void 0&&(i.el=X.createElement(le(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(e);else{let r=new ft(s,this),o=r.u(this.options);r.p(e),this.T(o),this._$AH=r}}_$AC(t){let e=se.get(t.strings);return e===void 0&&se.set(t.strings,e=new X(t)),e}k(t){wt(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,i,s=0;for(let r of t)s===e.length?e.push(i=new n(this.O(Y()),this.O(Y()),this,this.options)):i=e[s],i._$AI(r),s++;s<e.length&&(this._$AR(i&&i._$AB.nextSibling,s),e.length=s)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let i=Zt(t).nextSibling;Zt(t).remove(),t=i}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},I=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,s,r){this.type=1,this._$AH=h,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=r,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=h}_$AI(t,e=this,i,s){let r=this.strings,o=!1;if(r===void 0)t=j(this,t,e,0),o=!G(t)||t!==this._$AH&&t!==N,o&&(this._$AH=t);else{let c=t,a,d;for(t=r[0],a=0;a<r.length-1;a++)d=j(this,c[i+a],e,a),d===N&&(d=this._$AH[a]),o||=!G(d)||d!==this._$AH[a],d===h?t=h:t!==h&&(t+=(d??"")+r[a+1]),this._$AH[a]=d}o&&!s&&this.j(t)}j(t){t===h?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},vt=class extends I{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===h?void 0:t}},bt=class extends I{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==h)}},yt=class extends I{constructor(t,e,i,s,r){super(t,e,i,s,r),this.type=5}_$AI(t,e=this){if((t=j(this,t,e,0)??h)===N)return;let i=this._$AH,s=t===h&&i!==h||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,r=t!==h&&(i===h||s);s&&this.element.removeEventListener(this.name,this,i),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},xt=class{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){j(this,t)}};var Be=$t.litHtmlPolyfillSupport;Be?.(X,J),($t.litHtmlVersions??=[]).push("3.3.3");var ce=(n,t,e)=>{let i=e?.renderBefore??t,s=i._$litPart$;if(s===void 0){let r=e?.renderBefore??null;i._$litPart$=s=new J(t.insertBefore(Y(),r),r,void 0,e??{})}return s._$AI(n),s};var kt=globalThis,w=class extends T{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=ce(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return N}};w._$litElement$=!0,w.finalized=!0,kt.litElementHydrateSupport?.({LitElement:w});var qe=kt.litElementPolyfillSupport;qe?.({LitElement:w});(kt.litElementVersions??=[]).push("4.2.2");function rt(n,t){let e=0,i=0,s=null,r="cancel",o,c=()=>{o&&clearTimeout(o),o=void 0},a=g=>{g.button!==0||s!==null||g.target.closest("[data-no-gesture]")||(s=g.pointerId,e=g.clientX,i=g.clientY,r="pending",c(),t.hold&&(o=setTimeout(()=>{r==="pending"&&(r="held",t.hold())},520)))},d=g=>{if(g.pointerId!==s)return;let tt=g.clientX-e,Bt=g.clientY-i;if(r==="pending"){if(Math.abs(Bt)>10&&Math.abs(Bt)>Math.abs(tt)){r="cancel",c();return}if(Math.abs(tt)>8&&t.drag&&(t.dragStart?.()??!0)){r="drag",c();try{n.setPointerCapture(g.pointerId)}catch{}}else Math.abs(tt)>8&&(r="cancel",c())}r==="drag"&&(g.preventDefault(),t.drag(tt,n.getBoundingClientRect().width))},p=g=>{g.pointerId===s&&(c(),r==="pending"?t.tap?.():r==="drag"&&t.dragEnd?.(),r="cancel",s=null)},u=g=>{g.pointerId===s&&(c(),r==="drag"&&t.dragEnd?.(),r="cancel",s=null)},x=g=>{(g.key==="Enter"||g.key===" ")&&(g.preventDefault(),t.tap?.())},A=g=>g.preventDefault();return n.addEventListener("pointerdown",a),n.addEventListener("pointermove",d),n.addEventListener("pointerup",p),n.addEventListener("pointercancel",u),n.addEventListener("keydown",x),n.addEventListener("contextmenu",A),()=>{c(),n.removeEventListener("pointerdown",a),n.removeEventListener("pointermove",d),n.removeEventListener("pointerup",p),n.removeEventListener("pointercancel",u),n.removeEventListener("keydown",x),n.removeEventListener("contextmenu",A)}}var Ke=new Set(["unavailable","unknown"]);function v(n){return!!n&&!Ke.has(n.state)}function Et(n,t,e={}){n.dispatchEvent(new CustomEvent(t,{detail:e,bubbles:!0,composed:!0}))}function ot(){return document.querySelector("home-assistant")}function $(n){let t=ot();t&&Et(t,"hass-more-info",{entityId:n})}function Ye(n){history.pushState(null,"",n),Et(window,"location-changed",{replace:!1})}function m(n="light"){let t=ot();t&&Et(t,"haptic",n),n!=="selection"&&navigator.vibrate?.(8)}async function at(n,t,e){if(!(!t||t.action==="none"))switch(t.action){case"toggle":{let i=t.entity??e;i&&await n.callService("homeassistant","toggle",{entity_id:i});return}case"more-info":{let i=t.entity??e;i&&$(i);return}case"navigate":Ye(t.navigation_path);return;case"url":window.open(t.url_path,"_blank");return;case"perform-action":case"call-service":{let i=t.perform_action??t.service;if(!i)return;let[s,r]=i.split(".",2);await n.callService(s,r,t.data??{},t.target);return}}}function he(){let n=document.querySelector("home-assistant");return n=n?.shadowRoot?.querySelector("home-assistant-main"),n=n?.shadowRoot,n=n?.querySelector("ha-drawer partial-panel-resolver, app-drawer-layout partial-panel-resolver"),n=n?.shadowRoot||n,n=n?.querySelector("ha-panel-lovelace"),n=n?.shadowRoot?.querySelector("hui-root"),n?.lovelace??null}function Z(n,t){if(n.formatEntityState)return n.formatEntityState(t);let e=t.attributes.unit_of_measurement;return e?`${t.state} ${e}`:t.state}function de(n){if(!v(n))return;let t=Number(n.state);return Number.isFinite(t)?t:void 0}function Ge(n){let t=n.locale.time_format;if(t==="24")return!1;if(t==="12")return!0}function At(n,t){return t.toLocaleTimeString(n.locale.language,{hour:"numeric",minute:"2-digit",hour12:Ge(n)})}function lt(n,t){let e=t?.attributes.entity_picture;if(e)return e.startsWith("/")?n.hassUrl(e):e}var St={"clear-night":"mdi:weather-night",cloudy:"mdi:weather-cloudy",exceptional:"mdi:alert-circle-outline",fog:"mdi:weather-fog",hail:"mdi:weather-hail",lightning:"mdi:weather-lightning","lightning-rainy":"mdi:weather-lightning-rainy",partlycloudy:"mdi:weather-partly-cloudy",pouring:"mdi:weather-pouring",rainy:"mdi:weather-rainy",snowy:"mdi:weather-snowy","snowy-rainy":"mdi:weather-snowy-rainy",sunny:"mdi:weather-sunny",windy:"mdi:weather-windy","windy-variant":"mdi:weather-windy-variant"},pe={"clear-night":"Clear",cloudy:"Cloudy",exceptional:"Exceptional",fog:"Fog",hail:"Hail",lightning:"Thunderstorms","lightning-rainy":"Thunderstorms",partlycloudy:"Partly cloudy",pouring:"Heavy rain",rainy:"Rain",snowy:"Snow","snowy-rainy":"Sleet",sunny:"Sunny",windy:"Windy","windy-variant":"Windy"};var Ct=new Set(["unavailable","unknown"]),Q=n=>!!n&&!Ct.has(n.state),_=n=>n===void 0?[]:Array.isArray(n)?n:[n];function ue(n,t){for(let e of _(t)){let i=n[e];if(Q(i)&&Number.isFinite(Number(i.state)))return i}}var Xe=n=>n?.state==="on",Je=n=>n?.state==="on",Ze=new Set(["playing","on","buffering"]),Qe=n=>!!n&&Ze.has(n.state),ti=n=>Q(n)&&n.state!=="off";function D(n,t){let e=ue(n,t.temperature),i=ue(n,t.humidity),s=(t.lights??[]).filter(a=>n[a]),r=(t.media??[]).filter(a=>Qe(n[a])),o=r.length?r.some(a=>n[a].state==="playing")?"Playing":r.some(a=>["tv","receiver"].includes(n[a].attributes.device_class))?"TV on":"On":void 0,c=[...s,...t.openings??[],..._(t.temperature).slice(0,1),..._(t.humidity).slice(0,1)];return{temperature:e?Number(e.state):void 0,humidity:i?Number(i.state):void 0,lights:s,lightsOn:s.filter(a=>Xe(n[a])),open:(t.openings??[]).filter(a=>Je(n[a])),media:r,mediaLabel:o,climate:(t.climate??[]).filter(a=>ti(n[a])),offline:c.filter(a=>n[a]&&Ct.has(n[a].state))}}function ht(n,t){let e=[];return n.climate.length&&t&&e.push(t(n.climate[0])),n.lightsOn.length&&e.push(n.lightsOn.length===n.lights.length&&n.lights.length>1?"All lights on":`${n.lightsOn.length} light${n.lightsOn.length>1?"s":""} on`),n.open.length&&e.push(`${n.open.length} open`),n.media.length&&e.push(n.mediaLabel??"Playing"),e.join(" \xB7 ")}function V(n,t){let e={lightsOn:[],lightsOnCount:0,climateOn:[],open:[],media:[],playing:[],offline:[]},i=[],s=new Set;for(let r of t){let o=D(n,r),c=o.lightsOn.filter(a=>!s.has(a));c.forEach(a=>s.add(a)),c.length&&e.lightsOn.push({room:r,ids:c}),e.lightsOnCount+=c.length,o.temperature!==void 0&&i.push(o.temperature),e.climateOn.push(...o.climate),e.open.push(...o.open),e.media.push(...o.media.filter(a=>!e.media.includes(a))),e.offline.push(...o.offline.filter(a=>!e.offline.includes(a)))}return e.playing=e.media.filter(r=>n[r].state==="playing"),i.length&&(e.tempMin=Math.min(...i),e.tempMax=Math.max(...i)),e}var ge={critical:0,warning:1,active:2,info:3};function ct(n,t){return n[t]?.attributes.friendly_name??t}function L(n){return n.replace(/^(Door\/Window Sensor|Water Leakage Sensor|Temp & Humidity|Power Plug)\s*-?\s*/i,"").replace(/\s+(Opening|Moisture)$/i,"").trim()}function ei(n,t,e){if(t.end){let i=n[t.end];if(Q(i)){let s=new Date(i.state);if(!Number.isNaN(s.getTime())&&s>e)return s}}if(t.remaining){let i=n[t.remaining],s=Q(i)?Number(i.state):NaN;if(Number.isFinite(s)&&s>0)return new Date(e.getTime()+s*6e4)}}function me(n,t,e=new Date){let i=[];return t.forEach((s,r)=>{let o=`${s.type}-${r}`;switch(s.type){case"any_on":{let c=(s.entities??[]).filter(a=>n[a]?.state==="on");if(!c.length)return;i.push({key:o,title:s.name??"Alert",message:s.message??c.map(a=>L(ct(n,a))).join(", "),icon:s.icon??"mdi:alert",severity:s.severity??"critical",entities:c,entity:c[0],tap:s.tap});return}case"state":{let c=s.entity?n[s.entity]:void 0;if(!c||!_(s.state??"on").includes(c.state))return;let a=s.progress?Number(n[s.progress]?.state):NaN;i.push({key:o,title:s.name??ct(n,s.entity),message:s.message,icon:s.icon??"mdi:information",severity:s.severity??"active",entity:s.entity,progress:Number.isFinite(a)?Math.max(0,Math.min(100,a)):void 0,endsAt:ei(n,s,e),tap:s.tap,dismiss:s.dismiss});return}case"battery":{let c=s.threshold??15,a=Object.values(n).filter(d=>{if(d.attributes.device_class!=="battery")return!1;if(d.entity_id.startsWith("binary_sensor."))return d.state==="on";if(!d.entity_id.startsWith("sensor.")||!Q(d))return!1;let p=Number(d.state);return Number.isFinite(p)&&p<=c});if(!a.length)return;a.sort((d,p)=>Number(d.state)-Number(p.state)),i.push({key:o,title:s.name??(a.length===1?"Low battery":`${a.length} low batteries`),message:a.slice(0,3).map(d=>`${L(ct(n,d.entity_id)).replace(/\s*(Low )?Battery$/i,"")}${d.entity_id.startsWith("sensor.")?` ${Math.round(Number(d.state))}%`:""}`).join(", ")+(a.length>3?` +${a.length-3}`:""),icon:s.icon??"mdi:battery-alert-variant-outline",severity:s.severity??"warning",entities:a.map(d=>d.entity_id),entity:a[0].entity_id,tap:s.tap??{action:"offline-list"}});return}case"offline":{let c=(s.entities??[]).filter(a=>n[a]&&Ct.has(n[a].state));if(!c.length)return;i.push({key:o,title:s.name??(c.length===1?"1 sensor offline":`${c.length} sensors offline`),message:s.message??c.slice(0,3).map(a=>L(ct(n,a))).join(", ")+(c.length>3?` +${c.length-3}`:""),icon:s.icon??"mdi:access-point-network-off",severity:s.severity??"info",entities:c,entity:c[0],tap:s.tap??{action:"offline-list"}});return}}}),i.sort((s,r)=>ge[s.severity]-ge[r.severity])}function fe(n){let t=n.getHours();return t<5?"Good night":t<12?"Good morning":t<18?"Good afternoon":"Good evening"}function ve(n,t){let e=Math.max(0,Math.round((n.getTime()-t.getTime())/6e4));if(e<60)return`${e} min left`;let i=Math.floor(e/60),s=e%60;return s?`${i} h ${s} min left`:`${i} h left`}function be(n,t){let e=new Map;for(let s of n){let r=s.floor??"";e.has(r)||e.set(r,[]),e.get(r).push(s)}let i=s=>{let r=t.indexOf(s);return r===-1?t.length:r};return[...e.entries()].sort((s,r)=>i(s[0])-i(r[0])).map(([s,r])=>({floor:s,rooms:r}))}var b=f`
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
`,y=f`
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
`,ye=f`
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
`;var R=class extends w{static{this.properties={hass:{attribute:!1},entity:{},label:{},_pending:{state:!0}}}get stateObj(){return this.hass?.states[this.entity]}get displayName(){return this.label??L(this.stateObj?.attributes.friendly_name??this.entity)}shouldUpdate(t){if(t.size>1||!t.has("hass"))return!0;let e=t.get("hass");return!e||e.states[this.entity]!==this.hass.states[this.entity]||e.themes?.darkMode!==this.hass.themes?.darkMode}willUpdate(){this.toggleAttribute("dark",!!this.hass?.themes?.darkMode),this._pending&&Date.now()>this._pending.until&&(this._pending=void 0)}optimistic(t){this._pending={...t,until:Date.now()+4e3},setTimeout(()=>this.requestUpdate(),4100)}},Tt=class extends R{constructor(){super(...arguments);this.startPct=0}static{this.properties={...R.properties,_drag:{state:!0}}}get supportsBrightness(){return(this.stateObj?.attributes.supported_color_modes??[]).some(i=>i!=="onoff")}get on(){return this._drag!==void 0?this._drag>0:this._pending&&"on"in this._pending?this._pending.on:this.stateObj?.state==="on"}get pct(){if(this._drag!==void 0)return this._drag;if(this._pending&&"pct"in this._pending)return this._pending.pct;if(!this.on)return 0;let e=this.stateObj?.attributes.brightness;return this.stateObj?.state==="on"&&typeof e=="number"?Math.max(1,Math.round(e/255*100)):100}get icon(){let e=this.stateObj?.attributes.icon;return e||(this.on?"mdi:lightbulb":"mdi:lightbulb-outline")}willUpdate(){super.willUpdate();let e=this.stateObj,i=this._pending;if(!i||!e||!("on"in i)||e.state==="on"!==i.on)return;let s=e.attributes.brightness,r=typeof s=="number"?Math.round(s/255*100):void 0;(!("pct"in i)||r===void 0||Math.abs(r-i.pct)<=2)&&(this._pending=void 0)}firstUpdated(){let e=this.renderRoot.querySelector(".tile");this.detach=rt(e,{tap:()=>this.toggle(),hold:()=>{m("selection"),$(this.entity)},dragStart:()=>!this.supportsBrightness||!v(this.stateObj)?!1:(this.startPct=this.pct,!0),drag:(i,s)=>{this._drag=Math.round(Math.max(0,Math.min(100,this.startPct+i/s*100)))},dragEnd:()=>{let i=this._drag??0;this._drag=void 0,m("selection"),i<=0?(this.optimistic({on:!1}),this.hass.callService("light","turn_off",{entity_id:this.entity})):(this.optimistic({on:!0,pct:i}),this.hass.callService("light","turn_on",{entity_id:this.entity,brightness_pct:i}))}})}disconnectedCallback(){super.disconnectedCallback(),this.detach?.(),this.detach=void 0}connectedCallback(){super.connectedCallback(),this.hasUpdated&&!this.detach&&this.firstUpdated()}toggle(){if(!v(this.stateObj))return $(this.entity);m("light");let e=!this.on;this.optimistic({on:e}),this.hass.callService("light",e?"turn_on":"turn_off",{entity_id:this.entity})}iconColor(){let e=this.stateObj?.attributes.rgb_color;return this.on&&e&&this.stateObj?.attributes.color_mode!=="color_temp"?`rgb(${e.join(",")})`:"var(--hc-yellow)"}render(){let e=this.stateObj,i=v(e),s=i&&this.on,r=this.pct,o=i?s?this.supportsBrightness?`${r}%`:"On":"Off":"Unavailable";return l`
      <div
        class="tile ${s?"on":""} ${i?"":"unavailable"} ${this._drag!==void 0?"dragging":""}"
        role="button"
        tabindex="0"
        aria-pressed=${s?"true":"false"}
        aria-label="${this.displayName}, ${o}"
        style="--c:${this.iconColor()}"
      >
        ${s&&this.supportsBrightness?l`<div class="level" style="width:${r}%"></div>`:h}
        <div class="badge-icon">
          <ha-icon .icon=${this.icon}></ha-icon>
        </div>
        <div class="text">
          <div class="name">${this.displayName}</div>
          <div class="sub">${o}</div>
        </div>
      </div>
    `}static{this.styles=[b,y,f`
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
    `]}};customElements.define("hc-light",Tt);var ii={door:"var(--hc-orange)",window:"var(--hc-orange)",opening:"var(--hc-orange)",garage_door:"var(--hc-orange)",moisture:"var(--hc-red)",smoke:"var(--hc-red)",motion:"var(--hc-blue)",occupancy:"var(--hc-blue)",presence:"var(--hc-blue)",power:"var(--hc-green)",running:"var(--hc-green)"},Rt=class extends R{firstUpdated(){let t=this.renderRoot.querySelector(".tile");this.detach=rt(t,{tap:()=>this.tap(),hold:()=>$(this.entity)})}connectedCallback(){super.connectedCallback(),this.hasUpdated&&!this.detach&&this.firstUpdated()}disconnectedCallback(){super.disconnectedCallback(),this.detach?.(),this.detach=void 0}get domain(){return this.entity.split(".")[0]}tap(){let t=this.domain;if(t==="switch"||t==="input_boolean"||t==="fan"){m("light");let e=this.stateObj?.state!=="on";this.optimistic({on:e}),this.hass.callService(t==="fan"?"fan":"homeassistant",e?"turn_on":"turn_off",{entity_id:this.entity});return}if(t==="scene"||t==="script"){m("success"),this.optimistic({flash:!0}),this.hass.callService(t,"turn_on",{entity_id:this.entity});return}if(t==="button"){m("success"),this.optimistic({flash:!0}),this.hass.callService("button","press",{entity_id:this.entity});return}$(this.entity)}render(){let t=this.stateObj,e=v(t),i=this._pending?.on,s=e&&(i??(t.state==="on"||!!this._pending?.flash)),r=t?.attributes.device_class,o=ii[r??""]??(this.domain==="switch"?"var(--hc-green)":"var(--hc-blue)"),c=t?Z(this.hass,i===void 0?t:{...t,state:i?"on":"off"}):"Missing";this.domain==="scene"&&(c=this._pending?.flash?"Activated":"Scene");let a=e&&!Number.isNaN(Number(t.state))&&this.domain==="sensor",d=s&&(this.domain!=="binary_sensor"||r!=="motion");return l`
      <div class="tile ${d?"on":""} ${e?"":"unavailable"}" role="button" tabindex="0" style="--c:${o}" aria-label="${this.displayName}, ${c}">
        <div class="badge-icon">${t?l`<ha-state-icon .hass=${this.hass} .stateObj=${t}></ha-state-icon>`:l`<ha-icon icon="mdi:help"></ha-icon>`}</div>
        <div class="text">
          <div class="name">${this.displayName}</div>
          <div class="sub ${a?"value":""}">${c}</div>
        </div>
      </div>
    `}static{this.styles=[b,y,f`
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
    `]}};customElements.define("hc-entity",Rt);var z={cool:{icon:"mdi:snowflake",label:"Cool",color:"var(--hc-blue)",verb:"Cooling to"},heat:{icon:"mdi:fire",label:"Heat",color:"var(--hc-orange)",verb:"Heating to"},heat_cool:{icon:"mdi:sun-snowflake-variant",label:"Auto",color:"var(--hc-green)",verb:"Keeping"},auto:{icon:"mdi:thermostat-auto",label:"Auto",color:"var(--hc-green)",verb:"Keeping"},dry:{icon:"mdi:water-percent",label:"Dry",color:"var(--hc-teal)",verb:"Drying at"},fan_only:{icon:"mdi:fan",label:"Fan",color:"var(--hc-teal)",verb:"Fan"},off:{icon:"mdi:power",label:"Off",color:"var(--hc-text-2)",verb:"Off"}};function F(n){if(!n||!v(n))return"AC unavailable";let t=z[n.state]??z.auto;return n.state==="off"?"AC off":n.state==="fan_only"?"Fan on":`${t.verb} ${n.attributes.temperature}\xB0`}var Mt=class extends R{get target(){return this._pending?.temperature??this.stateObj?.attributes.temperature}get mode(){return this._pending?.mode??this.stateObj?.state??"off"}step(t){let e=this.stateObj.attributes,i=e.target_temp_step??.5,s=Math.max(e.min_temp??7,Math.min(e.max_temp??35,(this.target??21)+t*i));m("selection"),this.optimistic({...this._pending??{},temperature:s}),clearTimeout(this.timer),this.timer=setTimeout(()=>this.hass.callService("climate","set_temperature",{entity_id:this.entity,temperature:s}),700)}setMode(t){m("light"),this.optimistic({mode:t}),this.hass.callService("climate","set_hvac_mode",{entity_id:this.entity,hvac_mode:t})}power(){if(m("light"),this.mode==="off"){let t=this.stateObj.attributes.hvac_modes.find(e=>e!=="off")??"auto";this.optimistic({mode:t}),this.hass.callService("climate","turn_on",{entity_id:this.entity})}else this.optimistic({mode:"off"}),this.hass.callService("climate","turn_off",{entity_id:this.entity})}render(){let t=this.stateObj;if(!t)return h;let e=v(t),i=this.mode,s=z[i]??z.auto,r=e&&i!=="off",o=(t.attributes.hvac_modes??[]).filter(d=>d!=="off"),c=t.attributes.current_temperature,a=e?r?F({...t,state:i,attributes:{...t.attributes,temperature:this.target}}):"Off":"Unavailable";return l`
      <div class="card ${r?"on":""} ${e?"":"unavailable"}" style="--c:${s.color}">
        <div class="top">
          <button class="badge-icon power" aria-label=${r?"Turn off":"Turn on"} @click=${this.power} ?disabled=${!e}>
            <ha-icon .icon=${r?s.icon:"mdi:power"}></ha-icon>
          </button>
          <button class="text" @click=${()=>$(this.entity)}>
            <div class="name">${this.displayName}</div>
            <div class="sub">${a}${c!==void 0?l` · ${c}° now`:h}</div>
          </button>
          <div class="stepper ${r?"":"dim"}">
            <button aria-label="Lower" @click=${()=>this.step(-1)} ?disabled=${!e}><ha-icon icon="mdi:minus"></ha-icon></button>
            <span class="target">${this.target??"\u2013"}°</span>
            <button aria-label="Raise" @click=${()=>this.step(1)} ?disabled=${!e}><ha-icon icon="mdi:plus"></ha-icon></button>
          </div>
        </div>
        <div class="modes" role="radiogroup" aria-label="Mode">
          ${o.map(d=>l`<button
              role="radio"
              aria-checked=${d===i?"true":"false"}
              class="mode ${d===i?"sel":""}"
              style="--c:${z[d]?.color??"var(--hc-blue)"}"
              @click=${()=>this.setMode(d)}
              ?disabled=${!e}
            >
              <ha-icon .icon=${z[d]?.icon??"mdi:thermostat"}></ha-icon><span>${z[d]?.label??d}</span>
            </button>`)}
        </div>
      </div>
    `}static{this.styles=[b,y,f`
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
    `]}};customElements.define("hc-climate",Mt);var ni={tv:"mdi:television",receiver:"mdi:audio-video",speaker:"mdi:speaker"},U={PAUSE:1,VOLUME_SET:4,PREVIOUS:16,NEXT:32,TURN_ON:128,TURN_OFF:256,PLAY:16384},Ot=class extends R{constructor(){super(...arguments);this.startVol=0}static{this.properties={...R.properties,_vol:{state:!0}}}has(e){return((this.stateObj?.attributes.supported_features??0)&e)===e}firstUpdated(){this.bindVolume()}updated(){this.bindVolume()}bindVolume(){let e=this.renderRoot.querySelector(".volume");!e||e._bound||(e._bound=!0,this.detach?.(),this.detach=rt(e,{dragStart:()=>(this.startVol=Math.round((this.stateObj?.attributes.volume_level??0)*100),!0),drag:(i,s)=>{this._vol=Math.round(Math.max(0,Math.min(100,this.startVol+i/s*100)))},dragEnd:()=>{let i=this._vol??0;this.optimistic({vol:i}),this._vol=void 0,this.hass.callService("media_player","volume_set",{entity_id:this.entity,volume_level:i/100})},tap:()=>{}}))}disconnectedCallback(){super.disconnectedCallback(),this.detach?.(),this.detach=void 0;let e=this.renderRoot.querySelector(".volume");e&&(e._bound=!1)}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.bindVolume()}call(e){m("light"),e==="media_play_pause"&&this.optimistic({state:this.stateObj?.state==="playing"?"paused":"playing"}),this.hass.callService("media_player",e,{entity_id:this.entity})}render(){let e=this.stateObj;if(!e)return h;let i=v(e),s=this._pending?.state??e.state,r=e.attributes,o=!i||s==="off"||s==="standby",c=r.media_title,a=o?void 0:lt(this.hass,e),d=r.media_artist??r.media_series_title??r.app_name??r.source,p=s==="playing",u=this._vol??this._pending?.vol??(r.volume_level!==void 0?Math.round(r.volume_level*100):void 0),x=i?o?"Off":c?d??(p?"Playing":"Paused"):Z(this.hass,e):"Unavailable";return l`
      <div class="card ${o?"":"on"}" style=${a&&c?`--art:url("${a}")`:""}>
        ${a&&c?l`<div class="bg"></div>`:h}
        <div class="row">
          <button class="art" @click=${()=>$(this.entity)} aria-label="Details">
            ${a?l`<img src=${a} alt="" loading="lazy" />`:l`<ha-icon .icon=${r.icon??ni[r.device_class]??"mdi:play-box-outline"}></ha-icon>`}
          </button>
          <button class="text" @click=${()=>$(this.entity)}>
            <div class="name">${c??this.displayName}</div>
            <div class="sub">${c?`${this.displayName} \xB7 ${x}`:x}</div>
          </button>
          <div class="ctl">
            ${!o&&this.has(U.PREVIOUS)&&c?l`<button aria-label="Previous" @click=${()=>this.call("media_previous_track")}><ha-icon icon="mdi:skip-previous"></ha-icon></button>`:h}
            ${!o&&(this.has(U.PAUSE)||this.has(U.PLAY))&&(c||s==="paused"||p)?l`<button class="pp" aria-label=${p?"Pause":"Play"} @click=${()=>this.call("media_play_pause")}>
                  <ha-icon .icon=${p?"mdi:pause":"mdi:play"}></ha-icon>
                </button>`:h}
            ${!o&&this.has(U.NEXT)&&c?l`<button aria-label="Next" @click=${()=>this.call("media_next_track")}><ha-icon icon="mdi:skip-next"></ha-icon></button>`:h}
            ${i&&(o&&this.has(U.TURN_ON)||!o&&this.has(U.TURN_OFF)&&!c)?l`<button aria-label=${o?"Turn on":"Turn off"} @click=${()=>this.call(o?"turn_on":"turn_off")}><ha-icon icon="mdi:power"></ha-icon></button>`:h}
          </div>
        </div>
        ${!o&&u!==void 0&&this.has(U.VOLUME_SET)?l`<div class="volume ${this._vol!==void 0?"dragging":""}" role="slider" aria-label="Volume" aria-valuenow=${u} tabindex="0">
              <div class="fill" style="width:${u}%"></div>
              <ha-icon icon=${u===0?"mdi:volume-off":u<40?"mdi:volume-low":"mdi:volume-high"}></ha-icon>
              <span>${u}%</span>
            </div>`:h}
      </div>
    `}static{this.styles=[b,y,f`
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
    `]}};customElements.define("hc-media",Ot);var Ht=class extends R{run(){m("success"),this.optimistic({flash:!0}),this.hass.callService("scene","turn_on",{entity_id:this.entity}),setTimeout(()=>this._pending=void 0,1200)}render(){let t=this.stateObj;return l`<button class="chip ${this._pending?.flash?"flash":""}" @click=${this.run}>
      ${t?l`<ha-state-icon .hass=${this.hass} .stateObj=${t}></ha-state-icon>`:h}${this.displayName}
    </button>`}static{this.styles=[b,y,f`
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
    `]}};customElements.define("hc-scene",Ht);var xe,Pt=class extends HTMLElement{set hass(t){this._hass=t,this.card&&(this.card.hass=t)}set config(t){t!==this._config&&(this._config=t,xe??=window.loadCardHelpers(),xe.then(e=>{this._config===t&&(this.card=e.createCardElement(t),this._hass&&(this.card.hass=this._hass),this.replaceChildren(this.card))}))}};customElements.define("hc-embed",Pt);var Nt=class extends w{constructor(){super();this.dragY=0;this.pushed=!1;this.onPop=()=>this.close(!0);this.onKey=e=>e.key==="Escape"&&this.close();this._open=!1}static{this.properties={hass:{attribute:!1},content:{attribute:!1},_open:{state:!0}}}show(e){let i=this._open;this.content=e,this._open=!0,i||(history.pushState({...history.state??{},hcSheet:!0},""),this.pushed=!0,window.addEventListener("popstate",this.onPop),window.addEventListener("keydown",this.onKey)),this.updateComplete.then(()=>this.renderRoot.querySelector(".body")?.scrollTo(0,0))}close(e=!1){this._open&&(this._open=!1,window.removeEventListener("popstate",this.onPop),window.removeEventListener("keydown",this.onKey),this.pushed&&!e&&history.back(),this.pushed=!1,setTimeout(()=>{this._open||(this.content=void 0)},320))}shouldUpdate(e){if(!e.has("hass")||e.size>1||!this.content)return!0;let i=e.get("hass"),s=this.content.watched?.();if(!i||!s)return!0;for(let r of s)if(i.states[r]!==this.hass.states[r])return!0;return!1}willUpdate(){this.toggleAttribute("dark",!!this.hass?.themes?.darkMode),this.toggleAttribute("open",this._open)}dragDown(e){window.innerWidth>=760||e.button!==0||e.target.closest("button")||(this.dragStart=e.clientY,this.dragY=0,e.currentTarget.setPointerCapture(e.pointerId))}dragMove(e){if(this.dragStart===void 0)return;this.dragY=Math.max(0,e.clientY-this.dragStart);let i=this.renderRoot.querySelector(".panel");i.style.transition="none",i.style.transform=`translateY(${this.dragY}px)`}dragEnd(){if(this.dragStart===void 0)return;let e=this.renderRoot.querySelector(".panel");e.style.transition="",e.style.transform="",this.dragStart=void 0,this.dragY>90&&this.close()}render(){let e=this.content;return l`
      <div class="backdrop" @click=${()=>this.close()}></div>
      <section class="panel" role="dialog" aria-modal="true" aria-label=${e?.title??""}>
        <header @pointerdown=${this.dragDown} @pointermove=${this.dragMove} @pointerup=${this.dragEnd} @pointercancel=${this.dragEnd}>
          <div class="grabber"></div>
          ${e?.icon?l`<div class="head-icon"><ha-icon .icon=${e.icon}></ha-icon></div>`:h}
          <div class="head-text">
            <h2>${e?.title}</h2>
            ${e?.subtitle&&this.hass?l`<div class="sub">${e.subtitle(this.hass)}</div>`:h}
          </div>
          <button class="close" aria-label="Close" @click=${()=>this.close()}><ha-icon icon="mdi:close"></ha-icon></button>
        </header>
        <div class="body">${e&&this.hass?e.render(this.hass):h}</div>
      </section>
    `}static{this.styles=[b,y,ye,f`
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
    `]}};customElements.define("hc-sheet",Nt);var Lt=class{setHass(t){this.hass=t,this.el&&(this.el.hass=t)}open(t){(!this.el||!this.el.isConnected)&&(this.el=document.createElement("hc-sheet"),(ot()?.shadowRoot??document.body).appendChild(this.el)),this.el.hass=this.hass,this.el.show(t)}close(){this.el?.close()}},C=new Lt;var dt={names:{}};function S(n,t,e){let i=dt.names[t];if(i)return i;let s=L(n.states[t]?.attributes.friendly_name??t);return e?ri(s,e):s}function k(n,t){return l`<div class="st"><span>${n}</span>${t??h}</div>`}function $e(n,t){let e=t.some(i=>n.states[i]?.state==="on");return l`<button
    class="st-action"
    @click=${()=>{m("light"),n.callService("light",e?"turn_off":"turn_on",{entity_id:t})}}
  >
    ${e?"Turn all off":"Turn all on"}
  </button>`}function W(n){return l`<div class="grid">${n}</div>`}function si(n,t){let e=D(n.states,t),i=[];e.temperature!==void 0&&i.push(`${e.temperature.toFixed(1)}\xB0`),e.humidity!==void 0&&i.push(`${Math.round(e.humidity)}% humidity`);let s=ht(e,r=>F(n.states[r]));return s&&i.push(s),i.join(" \xB7 ")}function Dt(n){return[..._(n.temperature),..._(n.humidity),...n.lights??[],...n.scenes??[],...n.climate??[],...n.media??[],...n.openings??[],...n.sensors??[],...(n.groups??[]).flatMap(t=>t.entities)]}function we(n){return{key:`room:${n.area}`,title:n.name??n.area,icon:n.icon,subtitle:t=>si(t,n),watched:()=>n.extras?.length?null:Dt(n),render:t=>{let e=(n.lights??[]).filter(a=>t.states[a]),i=(n.scenes??[]).filter(a=>t.states[a]),s=(n.climate??[]).filter(a=>t.states[a]),r=(n.media??[]).filter(a=>t.states[a]),o=(n.openings??[]).filter(a=>t.states[a]),c=(n.sensors??[]).filter(a=>t.states[a]);return l`
        ${i.length?l`<div class="scroller" style="margin-top:6px">
              ${i.map(a=>l`<hc-scene .hass=${t} .entity=${a} .label=${S(t,a,n.name)}></hc-scene>`)}
            </div>`:h}
        ${e.length?l`${k("Lights",e.length>1?$e(t,e):void 0)}
            ${W(e.map(a=>l`<hc-light .hass=${t} .entity=${a} .label=${S(t,a,n.name)}></hc-light>`))}`:h}
        ${s.length?l`${k("Climate")}
            <div class="stack">${s.map(a=>l`<hc-climate .hass=${t} .entity=${a} .label=${S(t,a,n.name)}></hc-climate>`)}</div>`:h}
        ${r.length?l`${k("Media")}
            <div class="stack">${r.map(a=>l`<hc-media .hass=${t} .entity=${a} .label=${S(t,a,n.name)}></hc-media>`)}</div>`:h}
        ${n.extras?.map(a=>l`${a.title?k(a.title):h}
            <div class="stack extra">${a.cards.map(d=>l`<hc-embed .hass=${t} .config=${d}></hc-embed>`)}</div>`)}
        ${n.groups?.map(a=>{let d=a.entities.filter(p=>t.states[p]);return d.length?l`${k(a.title)} ${W(d.map(p=>l`<hc-entity .hass=${t} .entity=${p} .label=${S(t,p,n.name)}></hc-entity>`))}`:h})}
        ${o.length?l`${k("Doors & windows")}
            ${W(o.map(a=>l`<hc-entity .hass=${t} .entity=${a} .label=${S(t,a,n.name)}></hc-entity>`))}`:h}
        ${c.length?l`${k("Sensors")}
            ${W(c.map(a=>l`<hc-entity .hass=${t} .entity=${a} .label=${S(t,a,n.name)}></hc-entity>`))}`:h}
      `}}}function ri(n,t){let e=[t,t.replace(/'s\b/i,"s"),t.replace(/\s+room$/i,""),t.replace(/'s\s+room$/i,"s bedroom")].filter(Boolean);for(let i of e){let s=new RegExp(`^${i.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}\\s+`,"i");if(s.test(n)){let r=n.replace(s,"");return r.charAt(0).toUpperCase()+r.slice(1)}}return n}function _e(n){let t=()=>n.flatMap(e=>e.lights??[]);return{key:"lights",title:"Lights",icon:"mdi:lightbulb-group",subtitle:e=>{let i=V(e.states,n).lightsOnCount;return i?`${i} on`:"All off"},watched:t,render:e=>{let i=V(e.states,n).lightsOn,s=t().filter(r=>e.states[r]);return l`${i.length?l`<div class="st" style="margin-top:4px"><span></span>${$e(e,i.flatMap(r=>r.ids))}</div>`:h}
        ${n.filter(r=>(r.lights??[]).some(o=>e.states[o])).map(r=>l`${k(r.name??r.area)}
            ${W((r.lights??[]).filter(o=>s.includes(o)).map(o=>l`<hc-light .hass=${e} .entity=${o} .label=${S(e,o,r.name)}></hc-light>`))}`)}`}}}function ke(n,t){return{key:"climate",title:"Climate",icon:"mdi:thermometer",watched:()=>n.flatMap(e=>[..._(e.temperature),..._(e.humidity),...e.climate??[]]),render:e=>{let i=n.flatMap(s=>(s.climate??[]).filter(r=>e.states[r]).map(r=>({r:s,id:r})));return l`${i.length?l`${k("Air conditioning")}
            <div class="stack">${i.map(({r:s,id:r})=>l`<hc-climate .hass=${e} .entity=${r} .label=${s.name}></hc-climate>`)}</div>`:h}
        ${k("Rooms")}
        <div class="grid">
          ${n.map(s=>({r:s,st:D(e.states,s)})).filter(({st:s})=>s.temperature!==void 0||s.humidity!==void 0).map(({r:s,st:r})=>l`<button class="tile room-row" @click=${()=>t(s)}>
                <div class="badge-icon"><ha-icon .icon=${s.icon}></ha-icon></div>
                <div class="text">
                  <div class="name">${s.name}</div>
                  <div class="sub">
                    ${r.temperature!==void 0?`${r.temperature.toFixed(1)}\xB0`:"\u2013"}${r.humidity!==void 0?` \xB7 ${Math.round(r.humidity)}%`:""}
                  </div>
                </div>
              </button>`)}
        </div>`}}}function Ee(n,t,e,i,s="Nothing here"){return{key:n,title:t,icon:e,watched:i,render:r=>{let o=i().filter(c=>r.states[c]);return l`${o.length?l`<div class="grid" style="margin-top:6px">
              ${o.map(c=>l`<hc-entity .hass=${r} .entity=${c} .label=${S(r,c)}></hc-entity>`)}
            </div>`:l`<div class="empty">${s}</div>`}`}}}function Ae(n){return{key:"openings",title:"Doors & windows",icon:"mdi:window-open-variant",subtitle:t=>{let e=V(t.states,n);return e.open.length?`${e.open.length} open`:"All closed"},watched:()=>n.flatMap(t=>t.openings??[]),render:t=>{let e=i=>t.states[i]?.state==="on"?0:v(t.states[i])?1:2;return l`${n.filter(i=>(i.openings??[]).some(s=>t.states[s])).map(i=>l`${k(i.name??i.area)}
            ${W([...i.openings??[]].filter(s=>t.states[s]).sort((s,r)=>e(s)-e(r)).map(s=>l`<hc-entity .hass=${t} .entity=${s} .label=${S(t,s,i.name)}></hc-entity>`))}`)}`}}}function Se(n){return{key:"media",title:"Media",icon:"mdi:play-circle",watched:()=>n.flatMap(t=>t.media??[]),render:t=>{let e=i=>["playing","on","buffering"].includes(t.states[i]?.state)?0:t.states[i]?.state==="paused"?1:v(t.states[i])?2:3;return l`${n.filter(i=>(i.media??[]).some(s=>t.states[s])).sort((i,s)=>Math.min(...(i.media??[]).map(e))-Math.min(...(s.media??[]).map(e))).map(i=>l`${k(i.name??i.area)}
              <div class="stack">
                ${[...i.media??[]].filter(s=>t.states[s]).sort((s,r)=>e(s)-e(r)).map(s=>l`<hc-media .hass=${t} .entity=${s} .label=${S(t,s,i.name)}></hc-media>`)}
              </div>`)}`}}}function Ce(n,t,e,i){return{key:n,title:t,icon:e,watched:()=>null,render:s=>l`<div class="stack extra" style="margin-top:6px">${i.map(r=>l`<hc-embed .hass=${s} .config=${r}></hc-embed>`)}</div>`}}function Te(n={}){let t=he()?.config?.home_cards??{},{type:e,...i}=n,s={rooms:[],...t,...i};return dt.names={...dt.names,...s.names??{}},s}function oi(n,t){let e=n.areas?.[t.area];return{...t,name:t.name??e?.name??t.area,icon:t.icon??e?.icon??"mdi:texture-box",floor:t.floor??e?.floor_id??void 0}}function Re(n,t,e){return t.floors?.find(i=>i.id===e)?.name??n.floors?.[e]?.name??(e||"Other")}function Me(n,t){return t.floors?.length?t.floors.map(e=>e.id):Object.values(n.floors??{}).sort((e,i)=>(e.level??0)-(i.level??0)).map(e=>e.floor_id)}var E=class extends w{static{this.properties={hass:{attribute:!1},_config:{state:!0}}}setConfig(t){this._config=t}watched(){return null}connectedCallback(){super.connectedCallback(),this.home=Te(this._config)}shouldUpdate(t){if(t.has("_config"))return this.home=Te(this._config),!0;if(!t.has("hass"))return!0;let e=t.get("hass");if(!e||e.themes?.darkMode!==this.hass.themes?.darkMode||e.locale!==this.hass.locale)return!0;let i=this.watched();if(!i)return!0;for(let s of i)if(e.states[s]!==this.hass.states[s])return!0;return!1}willUpdate(t){t.has("hass")&&this.hass&&(this.toggleAttribute("dark",!!this.hass.themes?.darkMode),C.setHass(this.hass))}getCardSize(){return 3}getGridOptions(){return{columns:"full",rows:"auto"}}rooms(){return(this.home.rooms??[]).map(t=>oi(this.hass,t))}};var Ut=n=>C.open(we(n)),Oe=["var(--hc-blue)","var(--hc-orange)","var(--hc-green)","var(--hc-purple)","var(--hc-teal)"],zt=class extends E{constructor(){super();this.unsubs=[];this.lastFetch=0;this._now=new Date}static{this.properties={...E.properties,_daily:{state:!0},_hourly:{state:!0},_events:{state:!0},_now:{state:!0}}}watched(){return[this.home.weather??"",...this.home.people??[],...this.home.todos??[],...this.home.calendars??[]]}connectedCallback(){super.connectedCallback(),this.clock=setInterval(()=>{this._now=new Date,Date.now()-this.lastFetch>15*6e4&&this.fetchEvents()},6e4),this.hass&&this.subscribe()}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.clock),this.unsubs.forEach(e=>e.then(i=>i()).catch(()=>{})),this.unsubs=[]}updated(e){e.has("hass")&&!e.get("hass")&&this.isConnected&&this.subscribe()}subscribe(){if(this.unsubs.length||!this.hass)return;let e=this.home.weather;if(e)for(let i of["daily","hourly"])this.unsubs.push(this.hass.connection.subscribeMessage(s=>{i==="daily"?this._daily=s.forecast:this._hourly=s.forecast},{type:"weather/subscribe_forecast",forecast_type:i,entity_id:e}));this.fetchEvents()}async fetchEvents(){let e=this.home.calendars??[];if(!e.length||!this.hass)return;this.lastFetch=Date.now();let i=new Date,s=new Date(i.getTime()+7*864e5),r=await Promise.all(e.map(c=>this.hass.callApi("GET",`calendars/${c}?start=${encodeURIComponent(i.toISOString())}&end=${encodeURIComponent(s.toISOString())}`).then(a=>a.map(d=>({...d,calendar:c}))).catch(()=>[]))),o=c=>new Date(c.start.dateTime??`${c.start.date}T00:00:00`).getTime();this._events=r.flat().sort((c,a)=>o(c)-o(a))}eventWhen(e){let i=this.hass.locale.language,s=new Date(e.start.dateTime??`${e.start.date}T00:00:00`),r=new Date;r.setHours(0,0,0,0);let o=Math.floor((new Date(s).setHours(0,0,0,0)-r.getTime())/864e5),c=o<=0?"Today":o===1?"Tomorrow":s.toLocaleDateString(i,{weekday:"long"});return e.start.dateTime?`${c}, ${At(this.hass,s)}`:c}renderWeather(){let e=this.home.weather?this.hass.states[this.home.weather]:void 0;if(!v(e))return h;let i=this._daily?.[0],s=e.attributes.temperature_unit??"\xB0",r=(this._hourly??[]).filter(o=>new Date(o.datetime)>new Date(Date.now()-36e5)).slice(0,8);return l`
      <button class="weather block" @click=${()=>$(this.home.weather)}>
        <div class="w-now">
          <ha-icon class="w-icon" .icon=${St[e.state]??"mdi:weather-partly-cloudy"}></ha-icon>
          <div class="w-temp">${Math.round(e.attributes.temperature)}°</div>
          <div class="w-text">
            <div class="name">${pe[e.state]??e.state}</div>
            <div class="sub">
              ${i?.temperature!==void 0?l`H ${Math.round(i.temperature)}° · L ${Math.round(i.templow??i.temperature)}°`:s}
            </div>
          </div>
        </div>
        ${r.length?l`<div class="hours">
              ${r.map((o,c)=>l`<div class="hour">
                  <span class="h-t">${c===0?"Now":new Date(o.datetime).toLocaleTimeString(this.hass.locale.language,{hour:"numeric",hour12:void 0})}</span>
                  <ha-icon .icon=${St[o.condition??""]??"mdi:weather-cloudy"}></ha-icon>
                  <span class="h-v">${Math.round(o.temperature??0)}°</span>
                </div>`)}
            </div>`:h}
      </button>
    `}renderPeople(){let e=(this.home.people??[]).map(i=>this.hass.states[i]).filter(Boolean);return e.length?l`<div class="people">
      ${e.map(i=>{let s=i.state==="home",r=lt(this.hass,i),o=s?"Home":i.state==="not_home"?"Away":Z(this.hass,i);return l`<button class="person ${s?"home":""}" @click=${()=>$(i.entity_id)} aria-label="${i.attributes.friendly_name}: ${o}">
          <span class="avatar">${r?l`<img src=${r} alt="" />`:l`<ha-icon icon="mdi:account"></ha-icon>`}</span>
          <span class="p-text"><span class="p-name">${i.attributes.friendly_name}</span><span class="p-where">${o}</span></span>
        </button>`})}
    </div>`:h}renderAgenda(){let e=this.home.calendars??[],i=(this.home.todos??[]).map(o=>this.hass.states[o]).filter(Boolean),s=Date.now(),r=(this._events??[]).filter(o=>new Date(o.end.dateTime??`${o.end.date}T00:00:00`).getTime()>s).slice(0,3);return!e.length&&!i.length?h:l`<div class="agenda block">
      ${e.length?r.length?l`<div class="events">
              ${r.map(o=>l`<a class="event" href="/calendar" style="--c:${Oe[e.indexOf(o.calendar)%Oe.length]}">
                  <span class="bar"></span>
                  <span class="e-text"><span class="name">${o.summary}</span><span class="sub">${this.eventWhen(o)}</span></span>
                </a>`)}
            </div>`:l`<div class="sub no-events">${this._events?"Nothing on the calendar this week":""}</div>`:h}
      ${i.length?l`<div class="todos">
            ${i.map(o=>{let c=Number(o.state)||0,a=String(o.attributes.friendly_name??o.entity_id).replace(/\s*[☀-⟿️]+\s*$/u,"");return l`<button
                class="chip ${c?"has":""}"
                @click=${()=>C.open(Ce(`todo:${o.entity_id}`,a,"mdi:format-list-checks",[{type:"todo-list",entity:o.entity_id,hide_completed:!1}]))}
              >
                <ha-icon icon="mdi:format-list-checks"></ha-icon>${a}<span class="count">${c}</span>
              </button>`})}
          </div>`:h}
    </div>`}render(){if(!this.hass)return h;let e=this.hass.user?.name?.split(" ")[0],i=this._now.toLocaleDateString(this.hass.locale.language,{weekday:"long",day:"numeric",month:"long"});return l`<div class="wrap">
      <div class="hello block">
        <div class="date">${i}</div>
        <h1>${fe(this._now)}${e?l`, ${e}`:h}</h1>
        ${this.renderPeople()}
      </div>
      ${this.renderWeather()} ${this.renderAgenda()}
    </div>`}static{this.styles=[b,y,f`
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
    `]}};customElements.define("home-header",zt);var jt=class extends E{watched(){let t=this.rooms().flatMap(Dt);return this.home.power&&t.push(this.home.power),t}render(){if(!this.hass)return h;let t=this.rooms(),e=V(this.hass.states,t),i=e.tempMin===void 0?"\u2013":Math.round(e.tempMin)===Math.round(e.tempMax)?`${Math.round(e.tempMin)}\xB0`:`${Math.round(e.tempMin)}\u2013${Math.round(e.tempMax)}\xB0`,s=de(this.home.power?this.hass.states[this.home.power]:void 0),r=[{key:"climate",icon:"mdi:thermometer",color:"var(--hc-teal)",title:"Climate",value:e.climateOn.length?`${i} \xB7 ${F(this.hass.states[e.climateOn[0]])}`:i,active:e.climateOn.length>0,open:()=>C.open(ke(t,Ut))},{key:"lights",icon:e.lightsOnCount?"mdi:lightbulb-on":"mdi:lightbulb-outline",color:"var(--hc-yellow)",title:"Lights",value:e.lightsOnCount?`${e.lightsOnCount} on`:"Off",active:e.lightsOnCount>0,open:()=>C.open(_e(t))},{key:"openings",icon:e.open.length?"mdi:window-open-variant":"mdi:window-closed-variant",color:"var(--hc-orange)",title:"Doors & windows",value:e.open.length?`${e.open.length} open`:"Closed",active:e.open.length>0,open:()=>C.open(Ae(t))},{key:"media",icon:"mdi:play-circle",color:"var(--hc-purple)",title:"Media",value:e.playing.length?`${e.playing.length} playing`:e.media.length?`${e.media.length} on`:"Off",active:e.media.length>0,open:()=>C.open(Se(t))},...s!==void 0?[{key:"power",icon:"mdi:flash",color:"var(--hc-green)",title:"Power",value:`${Math.round(s)} W`,active:!1,open:()=>$(this.home.power)}]:[]];return l`<div class="chips">
      ${r.map(o=>l`<button class="sum ${o.active?"active":""}" style="--c:${o.color}" @click=${()=>(m("selection"),o.open())}>
          <ha-icon .icon=${o.icon}></ha-icon>
          <span class="text"><span class="t">${o.title}</span><span class="v">${o.value}</span></span>
        </button>`)}
    </div>`}static{this.styles=[b,y,f`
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
    `]}};customElements.define("home-summary",jt);var He={critical:"var(--hc-red)",warning:"var(--hc-orange)",active:"var(--hc-green)",info:"var(--hc-blue)"},It=class extends E{watched(){return(this.home.alerts??[]).some(t=>t.type==="battery")?null:(this.home.alerts??[]).flatMap(t=>[t.entity,...t.entities??[],t.progress,t.end,t.remaining].filter(e=>!!e))}tap(t){m("selection");let e=t.tap;if(e&&"action"in e&&e.action==="offline-list"){C.open(Ee(t.key,t.title,t.icon,()=>t.entities??[]));return}e?at(this.hass,e,t.entity):t.entity&&$(t.entity)}render(){if(!this.hass)return h;let t=new Date,e=me(this.hass.states,this.home.alerts??[],t);if(this.toggleAttribute("empty",e.length===0),!e.length)return h;let i=e.filter(r=>r.key.startsWith("battery-")||r.key.startsWith("offline-")),s=e.filter(r=>!i.includes(r));return l`${s.length?l`<div class="list">
      ${s.map(r=>l`<div class="alert ${r.severity}" style="--c:${He[r.severity]}">
          <button class="main" @click=${()=>this.tap(r)}>
            <span class="ic"><ha-icon .icon=${r.icon}></ha-icon></span>
            <span class="text">
              <span class="name">${r.title}</span>
              ${r.message||r.endsAt||r.progress!==void 0?l`<span class="sub"
                    >${[r.progress!==void 0?`${Math.round(r.progress)}%`:"",r.endsAt?`done ${At(this.hass,r.endsAt)} (${ve(r.endsAt,t)})`:"",r.message??""].filter(Boolean).join(" \xB7 ")}</span
                  >`:h}
            </span>
          </button>
          ${r.dismiss?l`<button class="dismiss" @click=${()=>(m("success"),at(this.hass,r.dismiss,r.entity))}>Dismiss</button>`:h}
          ${r.progress!==void 0?l`<div class="progress"><div style="width:${r.progress}%"></div></div>`:h}
        </div>`)}
    </div>`:h}
    ${i.length?l`<div class="pills">
          ${i.map(r=>l`<button class="chip pill" style="--c:${He[r.severity]}" @click=${()=>this.tap(r)} title=${r.message??""}>
              <ha-icon .icon=${r.icon}></ha-icon>${r.title}
            </button>`)}
        </div>`:h}`}static{this.styles=[b,y,f`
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
    `]}};customElements.define("home-alerts",It);var Vt=class extends E{static{this.properties={...E.properties,_armed:{state:!0}}}watched(){return(this.home.actions??[]).map(t=>t.entity).filter(t=>!!t)}run(t){let e=this.home.actions[t];if(e.confirm&&this._armed!==t){m("warning"),this._armed=t,clearTimeout(this.armTimer),this.armTimer=setTimeout(()=>this._armed=void 0,3500);return}this._armed=void 0,m("success"),at(this.hass,e.tap)}render(){return this.hass?l`<div class="actions">
      ${(this.home.actions??[]).map((t,e)=>{let i=t.entity?this.hass.states[t.entity]?.state==="on":!1,s=this._armed===e;return l`<button class="tile ${i?"on":""} ${s?"armed":""}" @click=${()=>this.run(e)}>
          <span class="badge-icon"><ha-icon .icon=${t.icon??"mdi:play"}></ha-icon></span>
          <span class="text">
            <span class="name">${t.name}</span>
            ${s?l`<span class="sub confirm">${typeof t.confirm=="string"?t.confirm:"Tap again to run"}</span>`:h}
          </span>
        </button>`})}
    </div>`:h}static{this.styles=[b,y,f`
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
    `]}};customElements.define("home-actions",Vt);var Ft=class extends E{watched(){return this.rooms().flatMap(t=>[..._(t.temperature),..._(t.humidity),...t.lights??[],...t.climate??[],...t.media??[],...t.openings??[],t.light_group??""])}toggleLights(t,e){t.stopPropagation(),m("light");let i=D(this.hass.states,e),s=e.light_group??i.lights;this.hass.callService("light",i.lightsOn.length?"turn_off":"turn_on",{entity_id:s})}tile(t){let e=D(this.hass.states,t),i=ht(e,o=>F(this.hass.states[o])),s=[e.temperature!==void 0?`${e.temperature.toFixed(1)}\xB0`:"",e.humidity!==void 0?`${Math.round(e.humidity)}%`:""].filter(Boolean).join(" \xB7 "),r=e.lightsOn.length>0;return l`<div class="room ${r?"lit":""} ${e.open.length?"open":""}" role="button" tabindex="0" @click=${()=>(m("selection"),Ut(t))} @keydown=${o=>o.key==="Enter"&&Ut(t)}>
      <div class="top">
        <span class="r-icon"><ha-icon .icon=${t.icon}></ha-icon></span>
        <span class="flags">
          ${e.open.length?l`<span class="flag orange" title="Open"><ha-icon icon="mdi:window-open-variant"></ha-icon></span>`:h}
          ${e.media.length?l`<span class="flag purple" title=${e.mediaLabel??""}><ha-icon .icon=${e.mediaLabel==="Playing"?"mdi:play":"mdi:television"}></ha-icon></span>`:h}
          ${e.climate.length?l`<span class="flag teal" title="AC on"><ha-icon icon="mdi:air-conditioner"></ha-icon></span>`:h}
          ${e.lights.length?l`<button class="bulb" aria-label=${r?`Turn off ${t.name} lights`:`Turn on ${t.name} lights`} @click=${o=>this.toggleLights(o,t)}>
                <ha-icon .icon=${r?"mdi:lightbulb-on":"mdi:lightbulb-outline"}></ha-icon>
              </button>`:h}
        </span>
      </div>
      <div class="r-name">${t.name}</div>
      <div class="r-sub">${s||"\xA0"}</div>
      <div class="r-line">${i||(e.offline.length?`${e.offline.length} offline`:"\xA0")}</div>
    </div>`}render(){if(!this.hass)return h;let t=this.rooms(),e=be(t,Me(this.hass,this.home)),i=e.length>1;return l`${e.map(s=>l`${i?l`<div class="floor">${Re(this.hass,this.home,s.floor)}</div>`:h}
        <div class="rooms">${s.rooms.map(r=>this.tile(r))}</div>`)}`}static{this.styles=[b,y,f`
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
    `]}};customElements.define("home-rooms",Ft);window.customCards=window.customCards??[];window.customCards.push({type:"home-header",name:"Home: header",description:"Greeting, people, weather and agenda"},{type:"home-summary",name:"Home: summary",description:"Climate, lights, doors & windows, media at a glance"},{type:"home-alerts",name:"Home: alerts",description:"Leaks, running appliances, low batteries, offline sensors"},{type:"home-actions",name:"Home: actions",description:"Scene and script buttons"},{type:"home-rooms",name:"Home: rooms",description:"Room tiles that open a room sheet"});var ai={up:"DPAD_UP",down:"DPAD_DOWN",left:"DPAD_LEFT",right:"DPAD_RIGHT",center:"DPAD_CENTER",back:"BACK",home:"HOME",play_pause:"MEDIA_PLAY_PAUSE",volume_up:"VOLUME_UP",volume_down:"VOLUME_DOWN",rewind:"MEDIA_REWIND",fast_forward:"MEDIA_FAST_FORWARD"},li=new Set(["up","down","left","right","volume_up","volume_down"]),Wt=class extends E{watched(){return[this._config?.entity]}get commands(){return{...ai,...this._config?.commands??{}}}send(t){let e=this.commands[t];e&&(m("selection"),this.hass.callService("remote","send_command",{entity_id:this._config.entity,command:e}))}press(t,e){if(t.preventDefault(),t.currentTarget.setPointerCapture?.(t.pointerId),this.send(e),!li.has(e))return;let i=s=>{this.repeat=setTimeout(()=>{this.send(e),i(150)},s)};i(450)}release(){clearTimeout(this.repeat),this.repeat=void 0}btn(t,e,i,s=""){return l`<button
      class="b ${s}"
      aria-label=${i}
      @pointerdown=${r=>this.press(r,t)}
      @pointerup=${this.release}
      @pointercancel=${this.release}
      @pointerleave=${this.release}
      @keydown=${r=>(r.key==="Enter"||r.key===" ")&&this.send(t)}
    >
      <ha-icon .icon=${e}></ha-icon>
    </button>`}disconnectedCallback(){super.disconnectedCallback(),this.release()}render(){if(!this.hass||!this._config)return h;let t=this.hass.states[this._config.entity],e=v(t);return l`<div class="remote ${e?"":"unavailable"}">
      ${this._config.title?l`<div class="title">${this._config.title}</div>`:h}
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
    </div>`}static{this.styles=[b,y,f`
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
    `]}};customElements.define("home-remote",Wt);window.customCards=window.customCards??[];window.customCards.push({type:"home-remote",name:"Home: remote",description:"Apple TV Remote-style pad for an Android TV remote entity"});var ci="0.1.0";console.info(`%c HOME-CARDS %c ${ci} `,"color:#fff;background:#0a84ff;font-weight:700;border-radius:4px 0 0 4px","color:#0a84ff;background:#1c1c1e;border-radius:0 4px 4px 0");
