var At=globalThis,Mt=At.ShadowRoot&&(At.ShadyCSS===void 0||At.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,te=Symbol(),Ze=new WeakMap,pt=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==te)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(Mt&&t===void 0){let i=e!==void 0&&e.length===1;i&&(t=Ze.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&Ze.set(e,t))}return t}toString(){return this.cssText}},Je=s=>new pt(typeof s=="string"?s:s+"",void 0,te),b=(s,...t)=>{let e=s.length===1?s[0]:t.reduce((i,n,r)=>i+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(n)+s[r+1],s[0]);return new pt(e,s,te)},ti=(s,t)=>{if(Mt)s.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let i=document.createElement("style"),n=At.litNonce;n!==void 0&&i.setAttribute("nonce",n),i.textContent=e.cssText,s.appendChild(i)}},ee=Mt?s=>s:s=>s instanceof CSSStyleSheet?(t=>{let e="";for(let i of t.cssRules)e+=i.cssText;return Je(e)})(s):s;var{is:ks,defineProperty:Es,getOwnPropertyDescriptor:Ss,getOwnPropertyNames:Cs,getOwnPropertySymbols:As,getPrototypeOf:Ms}=Object,Tt=globalThis,ei=Tt.trustedTypes,Ts=ei?ei.emptyScript:"",Ps=Tt.reactiveElementPolyfillSupport,ut=(s,t)=>s,ie={toAttribute(s,t){switch(t){case Boolean:s=s?Ts:null;break;case Object:case Array:s=s==null?s:JSON.stringify(s)}return s},fromAttribute(s,t){let e=s;switch(t){case Boolean:e=s!==null;break;case Number:e=s===null?null:Number(s);break;case Object:case Array:try{e=JSON.parse(s)}catch{e=null}}return e}},si=(s,t)=>!ks(s,t),ii={attribute:!0,type:String,converter:ie,reflect:!1,useDefault:!1,hasChanged:si};Symbol.metadata??=Symbol("metadata"),Tt.litPropertyMetadata??=new WeakMap;var I=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=ii){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let i=Symbol(),n=this.getPropertyDescriptor(t,i,e);n!==void 0&&Es(this.prototype,t,n)}}static getPropertyDescriptor(t,e,i){let{get:n,set:r}=Ss(this.prototype,t)??{get(){return this[e]},set(a){this[e]=a}};return{get:n,set(a){let l=n?.call(this);r?.call(this,a),this.requestUpdate(t,l,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??ii}static _$Ei(){if(this.hasOwnProperty(ut("elementProperties")))return;let t=Ms(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(ut("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(ut("properties"))){let e=this.properties,i=[...Cs(e),...As(e)];for(let n of i)this.createProperty(n,e[n])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[i,n]of e)this.elementProperties.set(i,n)}this._$Eh=new Map;for(let[e,i]of this.elementProperties){let n=this._$Eu(e,i);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let i=new Set(t.flat(1/0).reverse());for(let n of i)e.unshift(ee(n))}else t!==void 0&&e.push(ee(t));return e}static _$Eu(t,e){let i=e.attribute;return i===!1?void 0:typeof i=="string"?i:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ti(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){let i=this.constructor.elementProperties.get(t),n=this.constructor._$Eu(t,i);if(n!==void 0&&i.reflect===!0){let r=(i.converter?.toAttribute!==void 0?i.converter:ie).toAttribute(e,i.type);this._$Em=t,r==null?this.removeAttribute(n):this.setAttribute(n,r),this._$Em=null}}_$AK(t,e){let i=this.constructor,n=i._$Eh.get(t);if(n!==void 0&&this._$Em!==n){let r=i.getPropertyOptions(n),a=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:ie;this._$Em=n;let l=a.fromAttribute(e,r.type);this[n]=l??this._$Ej?.get(n)??l,this._$Em=null}}requestUpdate(t,e,i,n=!1,r){if(t!==void 0){let a=this.constructor;if(n===!1&&(r=this[t]),i??=a.getPropertyOptions(t),!((i.hasChanged??si)(r,e)||i.useDefault&&i.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(a._$Eu(t,i))))return;this.C(t,e,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:n,wrapped:r},a){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,a??e??this[t]),r!==!0||a!==void 0)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),n===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[n,r]of this._$Ep)this[n]=r;this._$Ep=void 0}let i=this.constructor.elementProperties;if(i.size>0)for(let[n,r]of i){let{wrapped:a}=r,l=this[n];a!==!0||this._$AL.has(n)||l===void 0||this.C(n,void 0,r,l)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(i=>i.hostUpdate?.()),this.update(e)):this._$EM()}catch(i){throw t=!1,this._$EM(),i}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};I.elementStyles=[],I.shadowRootOptions={mode:"open"},I[ut("elementProperties")]=new Map,I[ut("finalized")]=new Map,Ps?.({ReactiveElement:I}),(Tt.reactiveElementVersions??=[]).push("2.1.2");var ne=globalThis,ni=s=>s,Pt=ne.trustedTypes,ri=Pt?Pt.createPolicy("lit-html",{createHTML:s=>s}):void 0,re="$lit$",U=`lit$${Math.random().toFixed(9).slice(2)}$`,ae="?"+U,Rs=`<${ae}>`,X=document,gt=()=>X.createComment(""),ft=s=>s===null||typeof s!="object"&&typeof s!="function",oe=Array.isArray,hi=s=>oe(s)||typeof s?.[Symbol.iterator]=="function",se=`[ 	
\f\r]`,mt=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ai=/-->/g,oi=/>/g,K=RegExp(`>|${se}(?:([^\\s"'>=/]+)(${se}*=${se}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),li=/'/g,ci=/"/g,pi=/^(?:script|style|textarea|title)$/i,le=s=>(t,...e)=>({_$litType$:s,strings:t,values:e}),c=le(1),_=le(2),gn=le(3),j=Symbol.for("lit-noChange"),h=Symbol.for("lit-nothing"),di=new WeakMap,Y=X.createTreeWalker(X,129);function ui(s,t){if(!oe(s)||!s.hasOwnProperty("raw"))throw Error("invalid template strings array");return ri!==void 0?ri.createHTML(t):t}var mi=(s,t)=>{let e=s.length-1,i=[],n,r=t===2?"<svg>":t===3?"<math>":"",a=mt;for(let l=0;l<e;l++){let o=s[l],p,u,d=-1,m=0;for(;m<o.length&&(a.lastIndex=m,u=a.exec(o),u!==null);)m=a.lastIndex,a===mt?u[1]==="!--"?a=ai:u[1]!==void 0?a=oi:u[2]!==void 0?(pi.test(u[2])&&(n=RegExp("</"+u[2],"g")),a=K):u[3]!==void 0&&(a=K):a===K?u[0]===">"?(a=n??mt,d=-1):u[1]===void 0?d=-2:(d=a.lastIndex-u[2].length,p=u[1],a=u[3]===void 0?K:u[3]==='"'?ci:li):a===ci||a===li?a=K:a===ai||a===oi?a=mt:(a=K,n=void 0);let f=a===K&&s[l+1].startsWith("/>")?" ":"";r+=a===mt?o+Rs:d>=0?(i.push(p),o.slice(0,d)+re+o.slice(d)+U+f):o+U+(d===-2?l:f)}return[ui(s,r+(s[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),i]},vt=class s{constructor({strings:t,_$litType$:e},i){let n;this.parts=[];let r=0,a=0,l=t.length-1,o=this.parts,[p,u]=mi(t,e);if(this.el=s.createElement(p,i),Y.currentNode=this.el.content,e===2||e===3){let d=this.el.content.firstChild;d.replaceWith(...d.childNodes)}for(;(n=Y.nextNode())!==null&&o.length<l;){if(n.nodeType===1){if(n.hasAttributes())for(let d of n.getAttributeNames())if(d.endsWith(re)){let m=u[a++],f=n.getAttribute(d).split(U),g=/([.?@])?(.*)/.exec(m);o.push({type:1,index:r,name:g[2],strings:f,ctor:g[1]==="."?Ot:g[1]==="?"?Ht:g[1]==="@"?Dt:Q}),n.removeAttribute(d)}else d.startsWith(U)&&(o.push({type:6,index:r}),n.removeAttribute(d));if(pi.test(n.tagName)){let d=n.textContent.split(U),m=d.length-1;if(m>0){n.textContent=Pt?Pt.emptyScript:"";for(let f=0;f<m;f++)n.append(d[f],gt()),Y.nextNode(),o.push({type:2,index:++r});n.append(d[m],gt())}}}else if(n.nodeType===8)if(n.data===ae)o.push({type:2,index:r});else{let d=-1;for(;(d=n.data.indexOf(U,d+1))!==-1;)o.push({type:7,index:r}),d+=U.length-1}r++}}static createElement(t,e){let i=X.createElement("template");return i.innerHTML=t,i}};function G(s,t,e=s,i){if(t===j)return t;let n=i!==void 0?e._$Co?.[i]:e._$Cl,r=ft(t)?void 0:t._$litDirective$;return n?.constructor!==r&&(n?._$AO?.(!1),r===void 0?n=void 0:(n=new r(s),n._$AT(s,e,i)),i!==void 0?(e._$Co??=[])[i]=n:e._$Cl=n),n!==void 0&&(t=G(s,n._$AS(s,t.values),n,i)),t}var Rt=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:i}=this._$AD,n=(t?.creationScope??X).importNode(e,!0);Y.currentNode=n;let r=Y.nextNode(),a=0,l=0,o=i[0];for(;o!==void 0;){if(a===o.index){let p;o.type===2?p=new it(r,r.nextSibling,this,t):o.type===1?p=new o.ctor(r,o.name,o.strings,this,t):o.type===6&&(p=new zt(r,this,t)),this._$AV.push(p),o=i[++l]}a!==o?.index&&(r=Y.nextNode(),a++)}return Y.currentNode=X,n}p(t){let e=0;for(let i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}},it=class s{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,n){this.type=2,this._$AH=h,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=G(this,t,e),ft(t)?t===h||t==null||t===""?(this._$AH!==h&&this._$AR(),this._$AH=h):t!==this._$AH&&t!==j&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):hi(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==h&&ft(this._$AH)?this._$AA.nextSibling.data=t:this.T(X.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:i}=t,n=typeof i=="number"?this._$AC(t):(i.el===void 0&&(i.el=vt.createElement(ui(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===n)this._$AH.p(e);else{let r=new Rt(n,this),a=r.u(this.options);r.p(e),this.T(a),this._$AH=r}}_$AC(t){let e=di.get(t.strings);return e===void 0&&di.set(t.strings,e=new vt(t)),e}k(t){oe(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,i,n=0;for(let r of t)n===e.length?e.push(i=new s(this.O(gt()),this.O(gt()),this,this.options)):i=e[n],i._$AI(r),n++;n<e.length&&(this._$AR(i&&i._$AB.nextSibling,n),e.length=n)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let i=ni(t).nextSibling;ni(t).remove(),t=i}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},Q=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,n,r){this.type=1,this._$AH=h,this._$AN=void 0,this.element=t,this.name=e,this._$AM=n,this.options=r,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=h}_$AI(t,e=this,i,n){let r=this.strings,a=!1;if(r===void 0)t=G(this,t,e,0),a=!ft(t)||t!==this._$AH&&t!==j,a&&(this._$AH=t);else{let l=t,o,p;for(t=r[0],o=0;o<r.length-1;o++)p=G(this,l[i+o],e,o),p===j&&(p=this._$AH[o]),a||=!ft(p)||p!==this._$AH[o],p===h?t=h:t!==h&&(t+=(p??"")+r[o+1]),this._$AH[o]=p}a&&!n&&this.j(t)}j(t){t===h?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},Ot=class extends Q{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===h?void 0:t}},Ht=class extends Q{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==h)}},Dt=class extends Q{constructor(t,e,i,n,r){super(t,e,i,n,r),this.type=5}_$AI(t,e=this){if((t=G(this,t,e,0)??h)===j)return;let i=this._$AH,n=t===h&&i!==h||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,r=t!==h&&(i===h||n);n&&this.element.removeEventListener(this.name,this,i),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},zt=class{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){G(this,t)}},gi={M:re,P:U,A:ae,C:1,L:mi,R:Rt,D:hi,V:G,I:it,H:Q,N:Ht,U:Dt,B:Ot,F:zt},Os=ne.litHtmlPolyfillSupport;Os?.(vt,it),(ne.litHtmlVersions??=[]).push("3.3.3");var fi=(s,t,e)=>{let i=e?.renderBefore??t,n=i._$litPart$;if(n===void 0){let r=e?.renderBefore??null;i._$litPart$=n=new it(t.insertBefore(gt(),r),r,void 0,e??{})}return n._$AI(s),n};var ce=globalThis,E=class extends I{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=fi(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return j}};E._$litElement$=!0,E.finalized=!0,ce.litElementHydrateSupport?.({LitElement:E});var Hs=ce.litElementPolyfillSupport;Hs?.({LitElement:E});(ce.litElementVersions??=[]).push("4.2.2");function Nt(s,t){let e=0,i=0,n=null,r="cancel",a,l=()=>{a&&clearTimeout(a),a=void 0},o=g=>{g.button!==0||n!==null||g.target.closest("[data-no-gesture]")||(n=g.pointerId,e=g.clientX,i=g.clientY,r="pending",l(),t.hold&&(a=setTimeout(()=>{r==="pending"&&(r="held",t.hold())},520)))},p=g=>{if(g.pointerId!==n)return;let x=g.clientX-e,C=g.clientY-i;if(r==="pending"){if(Math.abs(C)>10&&Math.abs(C)>Math.abs(x)){r="cancel",l();return}if(Math.abs(x)>8&&t.drag&&(t.dragStart?.()??!0)){r="drag",l();try{s.setPointerCapture(g.pointerId)}catch{}}else Math.abs(x)>8&&(r="cancel",l())}r==="drag"&&(g.preventDefault(),t.drag(x,s.getBoundingClientRect().width))},u=g=>{g.pointerId===n&&(l(),r==="pending"?t.tap?.():r==="drag"&&t.dragEnd?.(),r="cancel",n=null)},d=g=>{g.pointerId===n&&(l(),r==="drag"&&t.dragEnd?.(),r="cancel",n=null)},m=g=>{(g.key==="Enter"||g.key===" ")&&(g.preventDefault(),t.tap?.())},f=g=>g.preventDefault();return s.addEventListener("pointerdown",o),s.addEventListener("pointermove",p),s.addEventListener("pointerup",u),s.addEventListener("pointercancel",d),s.addEventListener("keydown",m),s.addEventListener("contextmenu",f),()=>{l(),s.removeEventListener("pointerdown",o),s.removeEventListener("pointermove",p),s.removeEventListener("pointerup",u),s.removeEventListener("pointercancel",d),s.removeEventListener("keydown",m),s.removeEventListener("contextmenu",f)}}var Ds=new Set(["unavailable","unknown"]);function S(s){return!!s&&!Ds.has(s.state)}function de(s,t,e={}){s.dispatchEvent(new CustomEvent(t,{detail:e,bubbles:!0,composed:!0}))}function Lt(){return document.querySelector("home-assistant")}function A(s){let t=Lt();t&&de(t,"hass-more-info",{entityId:s})}function zs(s){let t=()=>{history.pushState(null,"",s),de(window,"location-changed",{replace:!1})};history.state?.hcSheet?(window.addEventListener("popstate",()=>setTimeout(t,0),{once:!0}),history.back()):t()}function v(s="light"){let t=Lt();t&&de(t,"haptic",s),s!=="selection"&&navigator.vibrate?.(8)}async function It(s,t,e){if(!(!t||t.action==="none"))switch(t.action){case"toggle":{let i=t.entity??e;i&&await s.callService("homeassistant","toggle",{entity_id:i});return}case"more-info":{let i=t.entity??e;i&&A(i);return}case"navigate":zs(t.navigation_path);return;case"url":window.open(t.url_path,"_blank");return;case"perform-action":case"call-service":{let i=t.perform_action??t.service;if(!i)return;let[n,r]=i.split(".",2);await s.callService(n,r,t.data??{},t.target);return}}}function vi(){let s=document.querySelector("home-assistant");return s=s?.shadowRoot?.querySelector("home-assistant-main"),s=s?.shadowRoot,s=s?.querySelector("ha-drawer partial-panel-resolver, app-drawer-layout partial-panel-resolver"),s=s?.shadowRoot||s,s=s?.querySelector("ha-panel-lovelace"),s=s?.shadowRoot?.querySelector("hui-root"),s?.lovelace??null}function bt(s,t){if(s.formatEntityState)return s.formatEntityState(t);let e=t.attributes.unit_of_measurement;return e?`${t.state} ${e}`:t.state}function bi(s){if(!S(s))return;let t=Number(s.state);return Number.isFinite(t)?t:void 0}function Ns(s){let t=s.locale.time_format;if(t==="24")return!1;if(t==="12")return!0}function R(s,t){return t.toLocaleTimeString(s.locale.language,{hour:"numeric",minute:"2-digit",hour12:Ns(s)})}function Ut(s,t){let e=t?.attributes.entity_picture;if(e)return e.startsWith("/")?s.hassUrl(e):e}var he={"clear-night":"mdi:weather-night",cloudy:"mdi:weather-cloudy",exceptional:"mdi:alert-circle-outline",fog:"mdi:weather-fog",hail:"mdi:weather-hail",lightning:"mdi:weather-lightning","lightning-rainy":"mdi:weather-lightning-rainy",partlycloudy:"mdi:weather-partly-cloudy",pouring:"mdi:weather-pouring",rainy:"mdi:weather-rainy",snowy:"mdi:weather-snowy","snowy-rainy":"mdi:weather-snowy-rainy",sunny:"mdi:weather-sunny",windy:"mdi:weather-windy","windy-variant":"mdi:weather-windy-variant"},xi={"clear-night":"Clear",cloudy:"Cloudy",exceptional:"Exceptional",fog:"Fog",hail:"Hail",lightning:"Thunderstorms","lightning-rainy":"Thunderstorms",partlycloudy:"Partly cloudy",pouring:"Heavy rain",rainy:"Rain",snowy:"Snow","snowy-rainy":"Sleet",sunny:"Sunny",windy:"Windy","windy-variant":"Windy"};var pe=new Set(["unavailable","unknown"]),xt=s=>!!s&&!pe.has(s.state);function N(s){let t={...s.media_cards??{}},e=(s.media??[]).map(i=>typeof i=="string"?i:(i.card&&(t[i.entity]=i.card),i.entity));return{...s,media:e,media_cards:t}}var $=s=>s===void 0?[]:Array.isArray(s)?s:[s];function z(s,t){for(let e of $(t)){let i=s[e];if(xt(i)&&Number.isFinite(Number(i.state)))return i}}var Ls=s=>s?.state==="on",Is=s=>s?.state==="on",Us=new Set(["playing","on","buffering"]),js=s=>!!s&&Us.has(s.state),Vs=s=>xt(s)&&s.state!=="off";function B(s,t){let e=z(s,t.temperature),i=z(s,t.humidity),n=(t.lights??[]).filter(o=>s[o]),r=N(t).media.filter(o=>js(s[o])),a=r.length?r.some(o=>s[o].state==="playing")?"Playing":r.some(o=>["tv","receiver"].includes(s[o].attributes.device_class))?"TV on":"On":void 0,l=[...n,...t.openings??[],...$(t.temperature).slice(0,1),...$(t.humidity).slice(0,1)];return{temperature:e?Number(e.state):void 0,humidity:i?Number(i.state):void 0,lights:n,lightsOn:n.filter(o=>Ls(s[o])),open:(t.openings??[]).filter(o=>Is(s[o])),media:r,mediaLabel:a,climate:(t.climate??[]).filter(o=>Vs(s[o])),offline:l.filter(o=>s[o]&&pe.has(s[o].state))}}function Vt(s,t){let e=[];return s.climate.length&&t&&e.push(t(s.climate[0])),s.lightsOn.length&&e.push(s.lightsOn.length===s.lights.length&&s.lights.length>1?"All lights on":`${s.lightsOn.length} light${s.lightsOn.length>1?"s":""} on`),s.open.length&&e.push(`${s.open.length} open`),s.media.length&&e.push(s.mediaLabel??"Playing"),e.join(" \xB7 ")}function st(s,t){let e={lightsOn:[],lightsOnCount:0,climateOn:[],open:[],media:[],playing:[],offline:[]},i=[],n=new Set;for(let r of t){let a=B(s,r),l=a.lightsOn.filter(o=>!n.has(o));l.forEach(o=>n.add(o)),l.length&&e.lightsOn.push({room:r,ids:l}),e.lightsOnCount+=l.length,a.temperature!==void 0&&i.push(a.temperature),e.climateOn.push(...a.climate),e.open.push(...a.open),e.media.push(...a.media.filter(o=>!e.media.includes(o))),e.offline.push(...a.offline.filter(o=>!e.offline.includes(o)))}return e.playing=e.media.filter(r=>s[r].state==="playing"),i.length&&(e.tempMin=Math.min(...i),e.tempMax=Math.max(...i)),e}var yi={critical:0,warning:1,active:2,info:3};function jt(s,t){return s[t]?.attributes.friendly_name??t}function Z(s){return s.replace(/^(Door\/Window Sensor|Water Leakage Sensor|Temp & Humidity|Power Plug)\s*-?\s*/i,"").replace(/\s+(Opening|Moisture)$/i,"").trim()}function Fs(s,t,e){if(t.end){let i=s[t.end];if(xt(i)){let n=new Date(i.state);if(!Number.isNaN(n.getTime())&&n>e)return n}}if(t.remaining){let i=s[t.remaining],n=xt(i)?Number(i.state):NaN;if(Number.isFinite(n)&&n>0)return new Date(e.getTime()+n*6e4)}}function wi(s,t,e=new Date){let i=[];return t.forEach((n,r)=>{let a=`${n.type}-${r}`;switch(n.type){case"any_on":{let l=(n.entities??[]).filter(o=>s[o]?.state==="on");if(!l.length)return;i.push({key:a,title:n.name??"Alert",message:n.message??l.map(o=>Z(jt(s,o))).join(", "),icon:n.icon??"mdi:alert",severity:n.severity??"critical",entities:l,entity:l[0],tap:n.tap});return}case"state":{let l=n.entity?s[n.entity]:void 0;if(!l||!$(n.state??"on").includes(l.state))return;let o=n.progress?Number(s[n.progress]?.state):NaN;i.push({key:a,title:n.name??jt(s,n.entity),message:n.message,icon:n.icon??"mdi:information",severity:n.severity??"active",entity:n.entity,progress:Number.isFinite(o)?Math.max(0,Math.min(100,o)):void 0,endsAt:Fs(s,n,e),tap:n.tap,dismiss:n.dismiss});return}case"battery":{let l=n.threshold??15,o=Object.values(s).filter(p=>{if(p.attributes.device_class!=="battery")return!1;if(p.entity_id.startsWith("binary_sensor."))return p.state==="on";if(!p.entity_id.startsWith("sensor.")||!xt(p))return!1;let u=Number(p.state);return Number.isFinite(u)&&u<=l});if(!o.length)return;o.sort((p,u)=>Number(p.state)-Number(u.state)),i.push({key:a,title:n.name??(o.length===1?"Low battery":`${o.length} low batteries`),message:o.slice(0,3).map(p=>`${Z(jt(s,p.entity_id)).replace(/\s*(Low )?Battery$/i,"")}${p.entity_id.startsWith("sensor.")?` ${Math.round(Number(p.state))}%`:""}`).join(", ")+(o.length>3?` +${o.length-3}`:""),icon:n.icon??"mdi:battery-alert-variant-outline",severity:n.severity??"warning",entities:o.map(p=>p.entity_id),entity:o[0].entity_id,tap:n.tap??{action:"offline-list"}});return}case"offline":{let l=(n.entities??[]).filter(o=>s[o]&&pe.has(s[o].state));if(!l.length)return;i.push({key:a,title:n.name??(l.length===1?"1 sensor offline":`${l.length} sensors offline`),message:n.message??l.slice(0,3).map(o=>Z(jt(s,o))).join(", ")+(l.length>3?` +${l.length-3}`:""),icon:n.icon??"mdi:access-point-network-off",severity:n.severity??"info",entities:l,entity:l[0],tap:n.tap??{action:"offline-list"}});return}}}),i.sort((n,r)=>yi[n.severity]-yi[r.severity])}function $i(s){let t=s.getHours();return t<5?"Good night":t<12?"Good morning":t<18?"Good afternoon":"Good evening"}function _i(s,t){let e=Math.max(0,Math.round((s.getTime()-t.getTime())/6e4));if(e<60)return`${e} min left`;let i=Math.floor(e/60),n=e%60;return n?`${i} h ${n} min left`:`${i} h left`}function ki(s,t){let e=new Map;for(let n of s){let r=n.floor??"";e.has(r)||e.set(r,[]),e.get(r).push(n)}let i=n=>{let r=t.indexOf(n);return r===-1?t.length:r};return[...e.entries()].sort((n,r)=>i(n[0])-i(r[0])).map(([n,r])=>({floor:n,rooms:r}))}var y=b`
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
`,w=b`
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
`,Ei=b`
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
  /* Without a section title, keep the usual distance from the section above. */
  .extra.untitled {
    margin-top: var(--hc-gap);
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
`;var L=class extends E{static{this.properties={hass:{attribute:!1},entity:{},label:{},_pending:{state:!0}}}get stateObj(){return this.hass?.states[this.entity]}get displayName(){return this.label??Z(this.stateObj?.attributes.friendly_name??this.entity)}shouldUpdate(t){if(t.size>1||!t.has("hass"))return!0;let e=t.get("hass");return!e||e.states[this.entity]!==this.hass.states[this.entity]||e.themes?.darkMode!==this.hass.themes?.darkMode}willUpdate(){this.toggleAttribute("dark",!!this.hass?.themes?.darkMode),this._pending&&Date.now()>this._pending.until&&(this._pending=void 0)}optimistic(t){this._pending={...t,until:Date.now()+4e3},setTimeout(()=>this.requestUpdate(),4100)}},ue=class extends L{constructor(){super(...arguments);this.startPct=0}static{this.properties={...L.properties,_drag:{state:!0}}}get supportsBrightness(){return(this.stateObj?.attributes.supported_color_modes??[]).some(i=>i!=="onoff")}get on(){return this._drag!==void 0?this._drag>0:this._pending&&"on"in this._pending?this._pending.on:this.stateObj?.state==="on"}get pct(){if(this._drag!==void 0)return this._drag;if(this._pending&&"pct"in this._pending)return this._pending.pct;if(!this.on)return 0;let e=this.stateObj?.attributes.brightness;return this.stateObj?.state==="on"&&typeof e=="number"?Math.max(1,Math.round(e/255*100)):100}get icon(){let e=this.stateObj?.attributes.icon;return e||(this.on?"mdi:lightbulb":"mdi:lightbulb-outline")}willUpdate(){super.willUpdate();let e=this.stateObj,i=this._pending;if(!i||!e||!("on"in i)||e.state==="on"!==i.on)return;let n=e.attributes.brightness,r=typeof n=="number"?Math.round(n/255*100):void 0;(!("pct"in i)||r===void 0||Math.abs(r-i.pct)<=2)&&(this._pending=void 0)}firstUpdated(){let e=this.renderRoot.querySelector(".tile");this.detach=Nt(e,{tap:()=>this.toggle(),hold:()=>{v("selection"),A(this.entity)},dragStart:()=>!this.supportsBrightness||!S(this.stateObj)?!1:(this.startPct=this.pct,!0),drag:(i,n)=>{this._drag=Math.round(Math.max(0,Math.min(100,this.startPct+i/n*100)))},dragEnd:()=>{let i=this._drag??0;this._drag=void 0,v("selection"),i<=0?(this.optimistic({on:!1}),this.hass.callService("light","turn_off",{entity_id:this.entity})):(this.optimistic({on:!0,pct:i}),this.hass.callService("light","turn_on",{entity_id:this.entity,brightness_pct:i}))}})}disconnectedCallback(){super.disconnectedCallback(),this.detach?.(),this.detach=void 0}connectedCallback(){super.connectedCallback(),this.hasUpdated&&!this.detach&&this.firstUpdated()}toggle(){if(!S(this.stateObj))return A(this.entity);v("light");let e=!this.on;this.optimistic({on:e}),this.hass.callService("light",e?"turn_on":"turn_off",{entity_id:this.entity})}iconColor(){let e=this.stateObj?.attributes.rgb_color;return this.on&&e&&this.stateObj?.attributes.color_mode!=="color_temp"?`rgb(${e.join(",")})`:"var(--hc-yellow)"}render(){let e=this.stateObj,i=S(e),n=i&&this.on,r=this.pct,a=i?n?this.supportsBrightness?`${r}%`:"On":"Off":"Unavailable";return c`
      <div
        class="tile ${n?"on":""} ${i?"":"unavailable"} ${this._drag!==void 0?"dragging":""}"
        role="button"
        tabindex="0"
        aria-pressed=${n?"true":"false"}
        aria-label="${this.displayName}, ${a}"
        style="--c:${this.iconColor()}"
      >
        ${n&&this.supportsBrightness?c`<div class="level" style="width:${r}%"></div>`:h}
        <div class="badge-icon">
          <ha-icon .icon=${this.icon}></ha-icon>
        </div>
        <div class="text">
          <div class="name">${this.displayName}</div>
          <div class="sub">${a}</div>
        </div>
      </div>
    `}static{this.styles=[y,w,b`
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
    `]}};customElements.define("hc-light",ue);var Bs={door:"var(--hc-orange)",window:"var(--hc-orange)",opening:"var(--hc-orange)",garage_door:"var(--hc-orange)",moisture:"var(--hc-red)",smoke:"var(--hc-red)",motion:"var(--hc-blue)",occupancy:"var(--hc-blue)",presence:"var(--hc-blue)",power:"var(--hc-green)",running:"var(--hc-green)"},me=class extends L{firstUpdated(){let t=this.renderRoot.querySelector(".tile");this.detach=Nt(t,{tap:()=>this.tap(),hold:()=>A(this.entity)})}connectedCallback(){super.connectedCallback(),this.hasUpdated&&!this.detach&&this.firstUpdated()}disconnectedCallback(){super.disconnectedCallback(),this.detach?.(),this.detach=void 0}get domain(){return this.entity.split(".")[0]}tap(){let t=this.domain;if(t==="switch"||t==="input_boolean"||t==="fan"){v("light");let e=this.stateObj?.state!=="on";this.optimistic({on:e}),this.hass.callService(t==="fan"?"fan":"homeassistant",e?"turn_on":"turn_off",{entity_id:this.entity});return}if(t==="scene"||t==="script"){v("success"),this.optimistic({flash:!0}),this.hass.callService(t,"turn_on",{entity_id:this.entity});return}if(t==="button"){v("success"),this.optimistic({flash:!0}),this.hass.callService("button","press",{entity_id:this.entity});return}A(this.entity)}render(){let t=this.stateObj,e=S(t),i=this._pending?.on,n=e&&(i??(t.state==="on"||!!this._pending?.flash)),r=t?.attributes.device_class,a=Bs[r??""]??(this.domain==="switch"?"var(--hc-green)":"var(--hc-blue)"),l=t?bt(this.hass,i===void 0?t:{...t,state:i?"on":"off"}):"Missing";this.domain==="scene"&&(l=this._pending?.flash?"Activated":"Scene");let o=e&&!Number.isNaN(Number(t.state))&&this.domain==="sensor",p=n&&(this.domain!=="binary_sensor"||r!=="motion");return c`
      <div class="tile ${p?"on":""} ${e?"":"unavailable"}" role="button" tabindex="0" style="--c:${a}" aria-label="${this.displayName}, ${l}">
        <div class="badge-icon">${t?c`<ha-state-icon .hass=${this.hass} .stateObj=${t}></ha-state-icon>`:c`<ha-icon icon="mdi:help"></ha-icon>`}</div>
        <div class="text">
          <div class="name">${this.displayName}</div>
          <div class="sub ${o?"value":""}">${l}</div>
        </div>
      </div>
    `}static{this.styles=[y,w,b`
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
    `]}};customElements.define("hc-entity",me);var tt={cool:{icon:"mdi:snowflake",label:"Cool",color:"var(--hc-blue)",verb:"Cooling to"},heat:{icon:"mdi:fire",label:"Heat",color:"var(--hc-orange)",verb:"Heating to"},heat_cool:{icon:"mdi:sun-snowflake-variant",label:"Auto",color:"var(--hc-green)",verb:"Keeping"},auto:{icon:"mdi:thermostat-auto",label:"Auto",color:"var(--hc-green)",verb:"Keeping"},dry:{icon:"mdi:water-percent",label:"Dry",color:"var(--hc-teal)",verb:"Drying at"},fan_only:{icon:"mdi:fan",label:"Fan",color:"var(--hc-teal)",verb:"Fan"},off:{icon:"mdi:power",label:"Off",color:"var(--hc-text-2)",verb:"Off"}};function nt(s){if(!s||!S(s))return"AC unavailable";let t=tt[s.state]??tt.auto;return s.state==="off"?"AC off":s.state==="fan_only"?"Fan on":`${t.verb} ${s.attributes.temperature}\xB0`}var ge=class extends L{static{this.properties={...L.properties,sensor:{attribute:!1}}}get target(){return this._pending?.temperature??this.stateObj?.attributes.temperature}get mode(){return this._pending?.mode??this.stateObj?.state??"off"}step(t){let e=this.stateObj.attributes,i=e.target_temp_step??.5,n=Math.max(e.min_temp??7,Math.min(e.max_temp??35,(this.target??21)+t*i));v("selection"),this.optimistic({...this._pending??{},temperature:n}),clearTimeout(this.timer),this.timer=setTimeout(()=>this.hass.callService("climate","set_temperature",{entity_id:this.entity,temperature:n}),700)}setMode(t){v("light"),this.optimistic({mode:t}),this.hass.callService("climate","set_hvac_mode",{entity_id:this.entity,hvac_mode:t})}power(){if(v("light"),this.mode==="off"){let t=this.stateObj.attributes.hvac_modes.find(e=>e!=="off")??"auto";this.optimistic({mode:t}),this.hass.callService("climate","turn_on",{entity_id:this.entity})}else this.optimistic({mode:"off"}),this.hass.callService("climate","turn_off",{entity_id:this.entity})}render(){let t=this.stateObj;if(!t)return h;let e=S(t),i=this.mode,n=tt[i]??tt.auto,r=e&&i!=="off",a=(t.attributes.hvac_modes??[]).filter(p=>p!=="off"),l=t.attributes.current_temperature,o=e?r?nt({...t,state:i,attributes:{...t.attributes,temperature:this.target}}):"Off":"Unavailable";return c`
      <div class="card ${r?"on":""} ${e?"":"unavailable"}" style="--c:${n.color}">
        <div class="top">
          <button class="badge-icon power" aria-label=${r?"Turn off":"Turn on"} @click=${this.power} ?disabled=${!e}>
            <ha-icon .icon=${r?n.icon:"mdi:power"}></ha-icon>
          </button>
          <button class="text" @click=${()=>A(this.entity)}>
            <div class="name">${this.displayName}</div>
            <div class="sub">${o}${l!==void 0?c` · ${l}° now`:h}</div>
          </button>
          <div class="stepper ${r?"":"dim"}">
            <button aria-label="Lower" @click=${()=>this.step(-1)} ?disabled=${!e}><ha-icon icon="mdi:minus"></ha-icon></button>
            <span class="target">${this.target??"\u2013"}°</span>
            <button aria-label="Raise" @click=${()=>this.step(1)} ?disabled=${!e}><ha-icon icon="mdi:plus"></ha-icon></button>
          </div>
        </div>
        <div class="modes" role="radiogroup" aria-label="Mode">
          ${a.map(p=>c`<button
              role="radio"
              aria-checked=${p===i?"true":"false"}
              class="mode ${p===i?"sel":""}"
              style="--c:${tt[p]?.color??"var(--hc-blue)"}"
              @click=${()=>this.setMode(p)}
              ?disabled=${!e}
            >
              <ha-icon .icon=${tt[p]?.icon??"mdi:thermostat"}></ha-icon><span>${tt[p]?.label??p}</span>
            </button>`)}
        </div>
        ${this.sensor?c`<hc-ac-history .hass=${this.hass} .climate=${this.entity} .sensor=${this.sensor} .target=${r?this.target:void 0}></hc-ac-history>`:h}
      </div>
    `}static{this.styles=[y,w,b`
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
    `]}};customElements.define("hc-climate",ge);var qs={tv:"mdi:television",receiver:"mdi:audio-video",speaker:"mdi:speaker"},J={PAUSE:1,VOLUME_SET:4,PREVIOUS:16,NEXT:32,TURN_ON:128,TURN_OFF:256,PLAY:16384},fe=class extends L{constructor(){super(...arguments);this.startVol=0}static{this.properties={...L.properties,_vol:{state:!0}}}has(e){return((this.stateObj?.attributes.supported_features??0)&e)===e}firstUpdated(){this.bindVolume()}updated(){this.bindVolume()}bindVolume(){let e=this.renderRoot.querySelector(".volume");!e||e._bound||(e._bound=!0,this.detach?.(),this.detach=Nt(e,{dragStart:()=>(this.startVol=Math.round((this.stateObj?.attributes.volume_level??0)*100),!0),drag:(i,n)=>{this._vol=Math.round(Math.max(0,Math.min(100,this.startVol+i/n*100)))},dragEnd:()=>{let i=this._vol??0;this.optimistic({vol:i}),this._vol=void 0,this.hass.callService("media_player","volume_set",{entity_id:this.entity,volume_level:i/100})},tap:()=>{}}))}disconnectedCallback(){super.disconnectedCallback(),this.detach?.(),this.detach=void 0;let e=this.renderRoot.querySelector(".volume");e&&(e._bound=!1)}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.bindVolume()}call(e){v("light"),e==="media_play_pause"&&this.optimistic({state:this.stateObj?.state==="playing"?"paused":"playing"}),this.hass.callService("media_player",e,{entity_id:this.entity})}render(){let e=this.stateObj;if(!e)return h;let i=S(e),n=this._pending?.state??e.state,r=e.attributes,a=!i||n==="off"||n==="standby",l=r.media_title,o=a?void 0:Ut(this.hass,e),p=r.media_artist??r.media_series_title??r.app_name??r.source,u=n==="playing",d=this._vol??this._pending?.vol??(r.volume_level!==void 0?Math.round(r.volume_level*100):void 0),m=i?a?"Off":l?p??(u?"Playing":"Paused"):bt(this.hass,e):"Unavailable";return c`
      <div class="card ${a?"":"on"}" style=${o&&l?`--art:url("${o}")`:""}>
        ${o&&l?c`<div class="bg"></div>`:h}
        <div class="row">
          <button class="art" @click=${()=>A(this.entity)} aria-label="Details">
            ${o?c`<img src=${o} alt="" loading="lazy" />`:c`<ha-icon .icon=${r.icon??qs[r.device_class]??"mdi:play-box-outline"}></ha-icon>`}
          </button>
          <button class="text" @click=${()=>A(this.entity)}>
            <div class="name">${l??this.displayName}</div>
            <div class="sub">${l?`${this.displayName} \xB7 ${m}`:m}</div>
          </button>
          <div class="ctl">
            ${!a&&this.has(J.PREVIOUS)&&l?c`<button aria-label="Previous" @click=${()=>this.call("media_previous_track")}><ha-icon icon="mdi:skip-previous"></ha-icon></button>`:h}
            ${!a&&(this.has(J.PAUSE)||this.has(J.PLAY))&&(l||n==="paused"||u)?c`<button class="pp" aria-label=${u?"Pause":"Play"} @click=${()=>this.call("media_play_pause")}>
                  <ha-icon .icon=${u?"mdi:pause":"mdi:play"}></ha-icon>
                </button>`:h}
            ${!a&&this.has(J.NEXT)&&l?c`<button aria-label="Next" @click=${()=>this.call("media_next_track")}><ha-icon icon="mdi:skip-next"></ha-icon></button>`:h}
            ${i&&(a&&this.has(J.TURN_ON)||!a&&this.has(J.TURN_OFF)&&!l)?c`<button aria-label=${a?"Turn on":"Turn off"} @click=${()=>this.call(a?"turn_on":"turn_off")}><ha-icon icon="mdi:power"></ha-icon></button>`:h}
          </div>
        </div>
        ${!a&&d!==void 0&&this.has(J.VOLUME_SET)?c`<div class="volume ${this._vol!==void 0?"dragging":""}" role="slider" aria-label="Volume" aria-valuenow=${d} tabindex="0">
              <div class="fill" style="width:${d}%"></div>
              <ha-icon icon=${d===0?"mdi:volume-off":d<40?"mdi:volume-low":"mdi:volume-high"}></ha-icon>
              <span>${d}%</span>
            </div>`:h}
      </div>
    `}static{this.styles=[y,w,b`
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
    `]}};customElements.define("hc-media",fe);var ve=class extends L{run(){v("success"),this.optimistic({flash:!0}),this.hass.callService("scene","turn_on",{entity_id:this.entity}),setTimeout(()=>this._pending=void 0,1200)}render(){let t=this.stateObj;return c`<button class="chip ${this._pending?.flash?"flash":""}" @click=${this.run}>
      ${t?c`<ha-state-icon .hass=${this.hass} .stateObj=${t}></ha-state-icon>`:h}${this.displayName}
    </button>`}static{this.styles=[y,w,b`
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
    `]}};customElements.define("hc-scene",ve);var Si,be=class extends HTMLElement{set hass(t){this._hass=t,this.card&&(this.card.hass=t)}set config(t){t!==this._config&&(this._config=t,Si??=window.loadCardHelpers(),Si.then(e=>{this._config===t&&(this.card=e.createCardElement(t),this._hass&&(this.card.hass=this._hass),this.replaceChildren(this.card))}))}};customElements.define("hc-embed",be);var Ft=new Map,Bt=new Map,Ws=5*6e4;async function rt(s,t,e=24){let i=Date.now(),n=i-e*36e5,r=t.filter(o=>{let p=Ft.get(o);return!p||i-p.at>Ws||p.start>n+6e4}),a=r.filter(o=>!Bt.has(o));if(a.length){let o=s.callWS({type:"history/history_during_period",start_time:new Date(n).toISOString(),end_time:new Date(i).toISOString(),entity_ids:a,minimal_response:!0,no_attributes:!0,significant_changes_only:!1}).then(p=>{for(let u of a)Ft.set(u,{at:Date.now(),start:n,samples:(p[u]??[]).map(d=>({t:d.lu*1e3,s:d.s}))})}).catch(()=>{for(let p of a)Ft.set(p,{at:Date.now(),start:n,samples:[]})}).finally(()=>a.forEach(p=>Bt.delete(p)));a.forEach(p=>Bt.set(p,o))}await Promise.all(r.map(o=>Bt.get(o)).filter(Boolean));let l={};for(let o of t){let p=Ft.get(o);l[o]=p?p.samples.filter(d=>d.t>=n):[];let u=s.states[o];u&&(l[o]=[...l[o],{t:i,s:u.state}])}return l}function at(s,t,e,i){let n=new Array(i).fill(null),r=(e-t)/i,a=0,l=null;for(let o=0;o<i;o++){let p=t+o*r,u=p+r,d=0,m=0;for(;a<s.length&&s[a].t<u;){let f=Number(s[a].s),g=s[a].s!==""&&Number.isFinite(f);s[a].t>=p&&g&&(d+=f,m++),l=g?f:null,a++}n[o]=m?d/m:l}return n}function Ci(s,t,e,i){let n=[],r=null;for(let a of s){let l=i(a.s);l&&r===null&&(r=Math.max(t,a.t)),!l&&r!==null&&(n.push([r,Math.min(e,a.t)]),r=null)}return r!==null&&n.push([r,e]),n.filter(([a,l])=>l>a)}function qt(s,t=.5){let e=1/0,i=-1/0;for(let n of s)for(let r of n)r!==null&&(e=Math.min(e,r),i=Math.max(i,r));if(Number.isFinite(e)){if(i-e<2){let n=(i+e)/2;e=n-1,i=n+1}return[e-t,i+t]}}function Ai(s,t,e){let[i,n]=t,r=s.length,a="",l=!1;return s.forEach((o,p)=>{if(o===null){l=!1;return}let u=r===1?100:p/(r-1)*100,d=e-(o-i)/(n-i)*e;a+=`${l?"L":"M"}${u.toFixed(2)},${d.toFixed(2)}`,l=!0}),a}function Mi(s,t,e){let[i,n]=t,r=s.length,a=[],l=[],o=0,p=0,u=()=>{l.length>1&&a.push(`M${o.toFixed(2)},${e}L${l.join("L")}L${p.toFixed(2)},${e}Z`),l=[]};return s.forEach((d,m)=>{let f=r===1?100:m/(r-1)*100;if(d===null)return u();l.length||(o=f),p=f,l.push(`${f.toFixed(2)},${(e-(d-i)/(n-i)*e).toFixed(2)}`)}),u(),a.join("")}var ot=24,q=96,M={temperature:{label:"Temperature",color:"var(--hc-orange)",unit:"\xB0",digits:1,comfort:[20,24]},humidity:{label:"Humidity",color:"var(--hc-blue)",unit:"%",digits:0,comfort:[40,60]}},xe=new Set,V={value:"temperature",set(s){this.value=s,xe.forEach(t=>t(s))},on(s){return xe.add(s),()=>xe.delete(s)}},O=(s,t)=>s==null?"\u2013":`${s.toFixed(M[t].digits)}${M[t].unit}`;function _e(s,t){let e=t.getBoundingClientRect(),i=Math.max(0,Math.min(1,(s.clientX-e.left)/e.width));return Math.round(i*(q-1))}function ke(s,t,e){return new Date(t+(s+.5)/q*(e-t))}function Ee(s){for(let t=s.length-1;t>=0;t--)if(s[t]!==null)return t;return-1}function Se(s,t,e,i,n,r){let[a,l]=t,o=d=>e-(d-a)/(l-a)*e,p=n?Math.max(0,Math.min(e,o(n[1]))):0,u=n?Math.max(0,Math.min(e,o(n[0]))):0;return _`
    ${n&&u>p?_`<rect class="band" x="0" width="100" y=${p} height=${u-p}></rect>`:h}
    <path class="area" d=${Mi(s,t,e)} style="fill:${i}"></path>
    <path class="line" d=${Ai(s,t,e)} style="stroke:${i}"></path>
    ${r!==void 0?_`<line class="cross" x1=${r/(q-1)*100} x2=${r/(q-1)*100} y1="0" y2=${e}></line>`:h}
  `}function Ce(s,t,e,i){let n=s[e];if(n==null)return h;let r=100-(n-t[0])/(t[1]-t[0])*100;return c`<span class="dot" style="left:${e/(q-1)*100}%;top:${r}%;background:${i}"></span>`}var Ae=b`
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
`,ye=class extends E{static{this.properties={hass:{attribute:!1},entity:{attribute:!1},measure:{},label:{},_data:{state:!0},_scrub:{state:!0}}}shouldUpdate(t){if(t.size>1||!t.has("hass"))return!0;let e=t.get("hass");return!e||$(this.entity).some(i=>e.states[i]!==this.hass.states[i])}willUpdate(){this.toggleAttribute("dark",!!this.hass?.themes?.darkMode);let e=z(this.hass.states,this.entity)?.entity_id;e&&e!==this.loadedFor&&(this.loadedFor=e,rt(this.hass,[e],ot).then(i=>{let n=Date.now(),r=n-ot*36e5;this._data={values:at(i[e],r,n,q),start:r,end:n}}))}render(){let t=M[this.measure],e=z(this.hass.states,this.entity),i=e?Number(e.state):void 0,n=this._data,r=n?.values.filter(d=>d!==null)??[],a=n?qt([n.values],this.measure==="humidity"?2:.3):void 0,l=this._scrub??(n?Ee(n.values):-1),o=this._scrub!==void 0&&n?n.values[this._scrub]:i,p=this._scrub!==void 0&&n?R(this.hass,ke(this._scrub,n.start,n.end)):r.length?`24 h ${O(Math.min(...r),this.measure)} \u2013 ${O(Math.max(...r),this.measure)}`:e?"":"Unavailable",u=`${this.label??t.label} ${O(i,this.measure)}${r.length?`, last 24 hours ${O(Math.min(...r),this.measure)} to ${O(Math.max(...r),this.measure)}`:""}`;return c`<div class="tile-c" role="img" aria-label=${u}>
      <div class="head">
        <span class="lbl">${this.label??t.label}</span>
        <span class="val">${O(o??null,this.measure)}</span>
        <span class="sub">${p}</span>
      </div>
      <div
        class="plot"
        @pointermove=${d=>n&&(this._scrub=_e(d,d.currentTarget))}
        @pointerleave=${()=>this._scrub=void 0}
        @pointercancel=${()=>this._scrub=void 0}
      >
        ${n&&a?c`<svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">${Se(n.values,a,40,t.color,t.comfort,this._scrub)}</svg>
              ${l>=0?Ce(n.values,a,l,t.color):h}`:h}
      </div>
    </div>`}static{this.styles=[y,w,Ae,b`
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
    `]}};customElements.define("hc-trend-tile",ye);var we=class extends E{constructor(){super();this.downX=0;this._measure=V.value,this.toggle=!0}static{this.properties={hass:{attribute:!1},rooms:{attribute:!1},open:{attribute:!1},toggle:{attribute:!1},_measure:{state:!0},_rows:{state:!0},_scrub:{state:!0}}}connectedCallback(){super.connectedCallback(),this._measure=V.value,this.off=V.on(e=>{this._scrub=void 0,this._measure=e})}disconnectedCallback(){super.disconnectedCallback(),this.off?.()}ids(e){return this.rooms.map(i=>{let n=e==="temperature"?i.temperature:i.humidity;return z(this.hass.states,n)?.entity_id??$(n)[0]})}shouldUpdate(e){if(e.size>1||!e.has("hass"))return!0;let i=e.get("hass");return!i||this.ids(this._measure).some(n=>n&&i.states[n]!==this.hass.states[n])}willUpdate(){this.toggleAttribute("dark",!!this.hass?.themes?.darkMode);let e=this._measure;if(this._rows?.measure===e||this.loading===e)return;this.loading=e;let i=this.ids(e);rt(this.hass,i.filter(n=>!!n),ot).then(n=>{if(this._measure!==e)return;let r=Date.now(),a=r-ot*36e5,l=this.rooms.map((o,p)=>({room:o,id:i[p],values:i[p]?at(n[i[p]],a,r,q):[]})).filter(o=>o.id);this._rows={measure:e,rows:l,start:a,end:r},this.loading=void 0})}setMeasure(e){v("selection"),V.set(e)}render(){let e=M[this._measure],i=this._rows?.measure===this._measure?this._rows:void 0,n=i?qt(i.rows.map(a=>a.values),this._measure==="humidity"?2:.3):void 0,r=this._scrub!==void 0&&i?R(this.hass,ke(this._scrub,i.start,i.end)):"Now";return c`
      <div class="bar">
        ${this.toggle?c`<div class="seg" role="tablist">
              ${["temperature","humidity"].map(a=>c`<button role="tab" aria-selected=${a===this._measure?"true":"false"} class=${a===this._measure?"sel":""} @click=${()=>this.setMeasure(a)}>
                  ${M[a].label}
                </button>`)}
            </div>`:c`<span class="when">${e.label}, last 24 h</span>`}
        <span class="when">${r}</span>
      </div>
      <div class="card ${i?"":"loading"}">
        ${(i?.rows??[]).map(a=>{let l=this._scrub??Ee(a.values),o=a.id?this.hass.states[a.id]:void 0,p=this._scrub!==void 0?a.values[this._scrub]:S(o)?Number(o.state):null,u=a.values.filter(m=>m!==null),d=`${a.room.name}: ${O(p,this._measure)}${u.length?`, 24 hours ${O(Math.min(...u),this._measure)} to ${O(Math.max(...u),this._measure)}`:""}`;return c`<button
            class="row"
            aria-label=${d}
            @pointerdown=${m=>this.downX=m.clientX}
            @click=${m=>Math.abs(m.clientX-this.downX)<10&&this.open(a.room)}
          >
            <span class="name">${a.room.name}</span>
            <span
              class="plot"
              @pointermove=${m=>this._scrub=_e(m,m.currentTarget)}
              @pointerleave=${()=>this._scrub=void 0}
              @pointercancel=${()=>this._scrub=void 0}
            >
              ${n?c`<svg viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true">${Se(a.values,n,30,e.color,e.comfort,this._scrub)}</svg>
                    ${l>=0?Ce(a.values,n,l,e.color):h}`:h}
            </span>
            <span class="v ${p===null?"muted":""}">${O(p,this._measure)}</span>
          </button>`})}
        <div class="axis" aria-hidden="true">
          <span></span>
          <span class="ticks"><span>24 h ago</span><span>12 h</span><span>Now</span></span>
          <span></span>
        </div>
      </div>
      <div class="legend"><span class="key"></span>Comfort ${e.comfort[0]}–${e.comfort[1]}${e.unit} · drag across to look back</div>
    `}static{this.styles=[y,w,Ae,b`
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
    `]}};customElements.define("hc-climate-overview",we);var Ti={cool:"var(--hc-blue)",heat:"var(--hc-orange)",heat_cool:"var(--hc-green)",auto:"var(--hc-green)",dry:"var(--hc-teal)",fan_only:"var(--hc-teal)"},$e=class extends E{constructor(){super(...arguments);this.loaded=!1}static{this.properties={hass:{attribute:!1},climate:{},sensor:{attribute:!1},target:{attribute:!1},_d:{state:!0},_scrub:{state:!0}}}willUpdate(){if(this.toggleAttribute("dark",!!this.hass?.themes?.darkMode),this.loaded||!this.hass)return;this.loaded=!0;let e=z(this.hass.states,this.sensor)?.entity_id;rt(this.hass,[this.climate,...e?[e]:[]],ot).then(i=>{let n=Date.now(),r=n-ot*36e5,a=i[this.climate]??[],l=[...new Set(a.map(o=>o.s))].filter(o=>Ti[o]);this._d={temps:e?at(i[e],r,n,q):[],runs:l.flatMap(o=>Ci(a,r,n,p=>p===o).map(p=>({mode:o,span:p}))),start:r,end:n}})}render(){let e=this._d;if(!e||!e.temps.some(d=>d!==null)&&!e.runs.length)return h;let i=qt([e.temps,this.target!==void 0?[this.target]:[]],.4)??[18,26],n=40,r=this.target!==void 0?n-(this.target-i[0])/(i[1]-i[0])*n:void 0,a=d=>(d-e.start)/(e.end-e.start)*100,l=this._scrub??Ee(e.temps),o=e.runs.reduce((d,m)=>d+(m.span[1]-m.span[0]),0),p=o?`AC ran ${o>=36e5?`${(o/36e5).toFixed(1)} h`:`${Math.round(o/6e4)} min`}`:"AC off all day",u=this._scrub!==void 0?`${R(this.hass,ke(this._scrub,e.start,e.end))} \xB7 ${O(e.temps[this._scrub],"temperature")}`:`Room, 24 h \xB7 ${p}`;return c`<div class="wrap" role="img" aria-label="Room temperature over 24 hours. ${p}.">
      <div class="cap"><span>${u}</span>${this.target!==void 0?c`<span class="tgt"><span class="dash"></span>Target ${this.target}°</span>`:h}</div>
      <div
        class="plot"
        @pointermove=${d=>this._scrub=_e(d,d.currentTarget)}
        @pointerleave=${()=>this._scrub=void 0}
        @pointercancel=${()=>this._scrub=void 0}
      >
        <svg viewBox="0 0 100 ${n}" preserveAspectRatio="none" aria-hidden="true">
          ${Se(e.temps,i,n,M.temperature.color,void 0,this._scrub)}
          ${r!==void 0?_`<line class="ref" x1="0" x2="100" y1=${r} y2=${r}></line>`:h}
        </svg>
        ${l>=0?Ce(e.temps,i,l,M.temperature.color):h}
      </div>
      ${e.runs.length?c`<div class="runs" aria-hidden="true">
            ${e.runs.map(d=>c`<span style="left:${a(d.span[0])}%;width:${Math.max(.6,a(d.span[1])-a(d.span[0]))}%;background:${Ti[d.mode]}"></span>`)}
          </div>`:h}
    </div>`}static{this.styles=[y,w,Ae,b`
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
    `]}};customElements.define("hc-ac-history",$e);var Me=class extends E{constructor(){super();this.dragY=0;this.pushed=!1;this.onPop=()=>this.close(!0);this.onKey=e=>e.key==="Escape"&&this.close();this._open=!1}static{this.properties={hass:{attribute:!1},content:{attribute:!1},_open:{state:!0}}}show(e){let i=this._open;this.content=e,this._open=!0,i||(history.pushState({...history.state??{},hcSheet:!0},""),this.pushed=!0,window.addEventListener("popstate",this.onPop),window.addEventListener("keydown",this.onKey)),this.updateComplete.then(()=>this.renderRoot.querySelector(".body")?.scrollTo(0,0))}close(e=!1){this._open&&(this._open=!1,window.removeEventListener("popstate",this.onPop),window.removeEventListener("keydown",this.onKey),this.pushed&&!e&&history.back(),this.pushed=!1,setTimeout(()=>{this._open||(this.content=void 0)},320))}shouldUpdate(e){if(!e.has("hass")||e.size>1||!this.content)return!0;let i=e.get("hass"),n=this.content.watched?.();if(!i||!n)return!0;for(let r of n)if(i.states[r]!==this.hass.states[r])return!0;return!1}willUpdate(){this.toggleAttribute("dark",!!this.hass?.themes?.darkMode),this.toggleAttribute("open",this._open)}dragDown(e){window.innerWidth>=760||e.button!==0||e.target.closest("button")||(this.dragStart=e.clientY,this.dragY=0,e.currentTarget.setPointerCapture(e.pointerId))}dragMove(e){if(this.dragStart===void 0)return;this.dragY=Math.max(0,e.clientY-this.dragStart);let i=this.renderRoot.querySelector(".panel");i.style.transition="none",i.style.transform=`translateY(${this.dragY}px)`}dragEnd(){if(this.dragStart===void 0)return;let e=this.renderRoot.querySelector(".panel");e.style.transition="",e.style.transform="",this.dragStart=void 0,this.dragY>90&&this.close()}render(){let e=this.content;return c`
      <div class="backdrop" @click=${()=>this.close()}></div>
      <section class="panel" role="dialog" aria-modal="true" aria-label=${e?.title??""}>
        <header @pointerdown=${this.dragDown} @pointermove=${this.dragMove} @pointerup=${this.dragEnd} @pointercancel=${this.dragEnd}>
          <div class="grabber"></div>
          ${e?.icon?c`<div class="head-icon"><ha-icon .icon=${e.icon}></ha-icon></div>`:h}
          <div class="head-text">
            <h2>${e?.title}</h2>
            ${e?.subtitle&&this.hass?c`<div class="sub">${e.subtitle(this.hass)}</div>`:h}
          </div>
          <button class="close" aria-label="Close" @click=${()=>this.close()}><ha-icon icon="mdi:close"></ha-icon></button>
        </header>
        <div class="body">${e&&this.hass?e.render(this.hass):h}</div>
      </section>
    `}static{this.styles=[y,w,Ei,b`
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
    `]}};customElements.define("hc-sheet",Me);var Te=class{setHass(t){this.hass=t,this.el&&(this.el.hass=t)}open(t){(!this.el||!this.el.isConnected)&&(this.el=document.createElement("hc-sheet"),(Lt()?.shadowRoot??document.body).appendChild(this.el)),this.el.hass=this.hass,this.el.show(t)}close(){this.el?.close()}},T=new Te;function wt(s){let t=1/0,e=1/0,i=-1/0,n=-1/0;for(let[r,a]of s)t=Math.min(t,r),e=Math.min(e,a),i=Math.max(i,r),n=Math.max(n,a);return{x:t,y:e,w:i-t,h:n-e}}function Kt(s,t){let e=[...s.outline??[],...s.rooms.flatMap(r=>r.points),...(s.outdoor??[]).flatMap(r=>r.points)];for(let r of s.windows??[])e.push([r.line[0],r.line[1]],[r.line[2],r.line[3]]);let i=wt(e),n=s.outline?t/2:t;return{x:i.x-n,y:i.y-n,w:i.w+2*n,h:i.h+2*n}}function Ri(s){if(s.label)return s.label;let t=wt(s.points);return[t.x+t.w/2,t.y+t.h/2]}var Pi={w:200,h:120},Oi=s=>{let t=wt(s.points);return t.w<Pi.w||t.h<Pi.h},H=s=>s.map(([t,e])=>`${lt(t)},${lt(e)}`).join(" "),lt=s=>Math.round(s*10)/10,yt=(s,t)=>[s[0]-t[0],s[1]-t[1]],Pe=s=>Math.hypot(s[0],s[1]),Hi=(s,t)=>[s[0]*t,s[1]*t],Wt=(s,t)=>[s[0]+t[0],s[1]+t[1]];function Di(s,t){let e=yt(s.open,s.hinge),i=Hi(e,-(s.wall??t)/(Pe(e)||1));return[s.hinge,s.closed,Wt(s.closed,i),Wt(s.hinge,i)]}function zi(s){let t=yt(s.open,s.hinge),e=yt(s.closed,s.hinge),i=Pe(t),n=t[0]*e[1]-t[1]*e[0]>0?1:0,r=a=>`${lt(a[0])},${lt(a[1])}`;return{leaf:`M${r(s.hinge)}L${r(s.open)}`,arc:`M${r(s.open)}A${lt(i)},${lt(i)} 0 0 ${n} ${r(s.closed)}`}}function Ni(s,t){let[e,i,n,r]=s.line,a=[n-e,r-i],l=Hi([-a[1],a[0]],(s.wall??t)/2/(Pe(a)||1));return[Wt([e,i],l),Wt([n,r],l),yt([n,r],l),yt([e,i],l)]}function Li(s,t=25){if(s.winders)return s.winders.to.map(([o,p])=>[s.winders.pivot[0],s.winders.pivot[1],o,p]);let[e,i,n,r]=s.rect,a=[];if((s.up??"s")==="n"||(s.up??"s")==="s")for(let o=i+t;o<r-1;o+=t)a.push([e,o,n,o]);else for(let o=e+t;o<n-1;o+=t)a.push([o,i,o,r]);return a}function Ii(s){if(s.walk?.length)return s.walk;let[t,e,i,n]=Ks(s);return[[t,e],[i,n]]}function Ks(s){let[t,e,i,n]=s.rect,r=(t+i)/2,a=(e+n)/2;switch(s.up??"s"){case"n":return[r,n,r,e];case"e":return[t,a,i,a];case"w":return[i,a,t,a];default:return[r,e,r,n]}}var Ui=([s,t,e,i])=>[[s,t],[e,t],[e,i],[s,i]];var $t={temperature:{comfort:[20,24],step:1.5,low:"Cold",high:"Hot",highArm:"warm"},humidity:{comfort:[40,60],step:5,low:"Dry",high:"Humid",highArm:"cool"}};function ji(s,t){let{comfort:e,step:i}=$t[t];return s>e[1]?Math.min(3,Math.ceil((s-e[1])/i-1e-9)):s<e[0]?-Math.min(3,Math.ceil((e[0]-s)/i-1e-9)):0}function Re(s,t){if(s===0)return"var(--plan-mid)";let e=$t[t].highArm;return`var(--plan-${s>0?e:e==="warm"?"cool":"warm"}-${Math.abs(s)})`}function Vi(s){let{comfort:t,step:e}=$t[s];return[t[0]-2*e,t[0]-e,t[0],t[1],t[1]+e,t[1]+2*e]}function _t(s,t){if(!s)return[];let e=new Set(s.floors.flatMap(i=>i.rooms.flatMap(n=>[n.area,n.climate??n.area])));return[...s.floors.flatMap(i=>[...i.doors??[],...i.windows??[]].map(n=>n.entity).filter(n=>!!n)),...t.filter(i=>e.has(i.area)).flatMap(i=>[...$(i.temperature),...$(i.humidity),...i.lights??[],...i.climate??[],...i.openings??[]])]}var Ys=new Set(["playing","paused","buffering"]);function Fi(s,t,e,i){let n=t.media_cards?.[e];return n&&Ys.has(s.states[e]?.state)?c`<hc-embed .hass=${s} .config=${n}></hc-embed>`:c`<hc-media .hass=${s} .entity=${e} .label=${i}></hc-media>`}var Yt={names:{}};function D(s,t,e){let i=Yt.names[t];if(i)return i;let n=Z(s.states[t]?.attributes.friendly_name??t);return e?Gs(n,e):n}function P(s,t){return c`<div class="st"><span>${s}</span>${t??h}</div>`}function Bi(s,t){let e=t.some(i=>s.states[i]?.state==="on");return c`<button
    class="st-action"
    @click=${()=>{v("light"),s.callService("light",e?"turn_off":"turn_on",{entity_id:t})}}
  >
    ${e?"Turn all off":"Turn all on"}
  </button>`}function ct(s){return c`<div class="grid">${s}</div>`}function Xs(s,t){let e=B(s.states,t),i=[];e.temperature!==void 0&&i.push(`${e.temperature.toFixed(1)}\xB0`),e.humidity!==void 0&&i.push(`${Math.round(e.humidity)}% humidity`);let n=Vt(e,r=>nt(s.states[r]));return n&&i.push(n),i.join(" \xB7 ")}function Oe(s){return[...$(s.temperature),...$(s.humidity),...s.lights??[],...s.scenes??[],...s.climate??[],...N(s).media,...s.openings??[],...s.sensors??[],...(s.groups??[]).flatMap(t=>t.entities)]}function Xt(s){return{key:`room:${s.area}`,title:s.name??s.area,icon:s.icon,subtitle:t=>Xs(t,s),watched:()=>s.extras?.length||Object.keys(s.media_cards??{}).length?null:Oe(s),render:t=>{let e=(s.lights??[]).filter(u=>t.states[u]),i=(s.scenes??[]).filter(u=>t.states[u]),n=(s.climate??[]).filter(u=>t.states[u]),r=N(s).media.filter(u=>t.states[u]),a=(s.openings??[]).filter(u=>t.states[u]),l=(s.sensors??[]).filter(u=>t.states[u]),o=$(s.temperature).some(u=>t.states[u]),p=$(s.humidity).some(u=>t.states[u]);return c`
        ${i.length?c`<div class="scroller" style="margin-top:6px">
              ${i.map(u=>c`<hc-scene .hass=${t} .entity=${u} .label=${D(t,u,s.name)}></hc-scene>`)}
            </div>`:h}
        ${e.length?c`${P("Lights",e.length>1?Bi(t,e):void 0)}
            ${ct(e.map(u=>c`<hc-light .hass=${t} .entity=${u} .label=${D(t,u,s.name)}></hc-light>`))}`:h}
        ${n.length||o||p?c`${P("Climate")}
            ${o||p?c`<div class="trends">
                  ${o?c`<hc-trend-tile .hass=${t} .entity=${s.temperature} measure="temperature"></hc-trend-tile>`:h}
                  ${p?c`<hc-trend-tile .hass=${t} .entity=${s.humidity} measure="humidity"></hc-trend-tile>`:h}
                </div>`:h}
            <div class="stack">
              ${n.map(u=>c`<hc-climate .hass=${t} .entity=${u} .sensor=${s.temperature} .label=${D(t,u,s.name)}></hc-climate>`)}
            </div>`:h}
        ${r.length?c`${P("Media")}
            <div class="stack">${r.map(u=>Fi(t,s,u,D(t,u,s.name)))}</div>`:h}
        ${s.extras?.map(u=>c`${u.title?P(u.title):h}
            <div class="stack extra ${u.title?"":"untitled"}">${u.cards.map(d=>c`<hc-embed .hass=${t} .config=${d}></hc-embed>`)}</div>`)}
        ${s.groups?.map(u=>{let d=u.entities.filter(m=>t.states[m]);return d.length?c`${P(u.title)} ${ct(d.map(m=>c`<hc-entity .hass=${t} .entity=${m} .label=${D(t,m,s.name)}></hc-entity>`))}`:h})}
        ${a.length?c`${P("Doors & windows")}
            ${ct(a.map(u=>c`<hc-entity .hass=${t} .entity=${u} .label=${D(t,u,s.name)}></hc-entity>`))}`:h}
        ${l.length?c`${P("Sensors")}
            ${ct(l.map(u=>c`<hc-entity .hass=${t} .entity=${u} .label=${D(t,u,s.name)}></hc-entity>`))}`:h}
      `}}}function Gs(s,t){let e=[t,t.replace(/'s\b/i,"s"),t.replace(/\s+room$/i,""),t.replace(/'s\s+room$/i,"s bedroom")].filter(Boolean);for(let i of e){let n=new RegExp(`^${i.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}\\s+`,"i");if(n.test(s)){let r=s.replace(n,"");return r.charAt(0).toUpperCase()+r.slice(1)}}return s}function qi(s){let t=()=>s.flatMap(e=>e.lights??[]);return{key:"lights",title:"Lights",icon:"mdi:lightbulb-group",subtitle:e=>{let i=st(e.states,s).lightsOnCount;return i?`${i} on`:"All off"},watched:t,render:e=>{let i=st(e.states,s).lightsOn,n=t().filter(r=>e.states[r]);return c`${i.length?c`<div class="st" style="margin-top:4px"><span></span>${Bi(e,i.flatMap(r=>r.ids))}</div>`:h}
        ${s.filter(r=>(r.lights??[]).some(a=>e.states[a])).map(r=>c`${P(r.name??r.area)}
            ${ct((r.lights??[]).filter(a=>n.includes(a)).map(a=>c`<hc-light .hass=${e} .entity=${a} .label=${D(e,a,r.name)}></hc-light>`))}`)}`}}}function Wi(s,t,e){return{key:"climate",title:"Climate",icon:"mdi:thermometer",watched:()=>[...s.flatMap(i=>[...$(i.temperature),...$(i.humidity),...i.climate??[]]),..._t(e,s)],render:i=>{let n=s.flatMap(a=>(a.climate??[]).filter(l=>i.states[l]).map(l=>({r:a,id:l}))),r=s.filter(a=>$(a.temperature).length||$(a.humidity).length);return c`${e?.floors?.length?c`<hc-floorplan .hass=${i} .plan=${e} .rooms=${s} .open=${t}></hc-floorplan>${P("By room")}`:h}
        <hc-climate-overview .hass=${i} .rooms=${r} .open=${t} .toggle=${!e?.floors?.length}></hc-climate-overview>
        ${n.length?c`${P("Air conditioning")}
            <div class="stack">${n.map(({r:a,id:l})=>c`<hc-climate .hass=${i} .entity=${l} .sensor=${a.temperature} .label=${a.name}></hc-climate>`)}</div>`:h}`}}}function Ki(s,t,e,i,n="Nothing here"){return{key:s,title:t,icon:e,watched:i,render:r=>{let a=i().filter(l=>r.states[l]);return c`${a.length?c`<div class="grid" style="margin-top:6px">
              ${a.map(l=>c`<hc-entity .hass=${r} .entity=${l} .label=${D(r,l)}></hc-entity>`)}
            </div>`:c`<div class="empty">${n}</div>`}`}}}function Yi(s){return{key:"openings",title:"Doors & windows",icon:"mdi:window-open-variant",subtitle:t=>{let e=st(t.states,s);return e.open.length?`${e.open.length} open`:"All closed"},watched:()=>s.flatMap(t=>t.openings??[]),render:t=>{let e=i=>t.states[i]?.state==="on"?0:S(t.states[i])?1:2;return c`${s.filter(i=>(i.openings??[]).some(n=>t.states[n])).map(i=>c`${P(i.name??i.area)}
            ${ct([...i.openings??[]].filter(n=>t.states[n]).sort((n,r)=>e(n)-e(r)).map(n=>c`<hc-entity .hass=${t} .entity=${n} .label=${D(t,n,i.name)}></hc-entity>`))}`)}`}}}function Xi(s){return{key:"media",title:"Media",icon:"mdi:play-circle",watched:()=>s.some(t=>Object.keys(t.media_cards??{}).length)?null:s.flatMap(t=>N(t).media),render:t=>{let e=i=>["playing","on","buffering"].includes(t.states[i]?.state)?0:t.states[i]?.state==="paused"?1:S(t.states[i])?2:3;return c`${s.map(i=>N(i)).filter(i=>i.media.some(n=>t.states[n])).sort((i,n)=>Math.min(...i.media.map(e))-Math.min(...n.media.map(e))).map(i=>c`${P(i.name??i.area)}
              <div class="stack">
                ${[...i.media].filter(n=>t.states[n]).sort((n,r)=>e(n)-e(r)).map(n=>Fi(t,i,n,D(t,n,i.name)))}
              </div>`)}`}}}function Gi(s,t,e,i){return{key:s,title:t,icon:e,watched:()=>null,render:n=>c`<div class="stack extra" style="margin-top:6px">${i.map(r=>c`<hc-embed .hass=${n} .config=${r}></hc-embed>`)}</div>`}}function Qi(s={}){let t=vi()?.config?.home_cards??{},{type:e,...i}=s,n={rooms:[],...t,...i};return Yt.names={...Yt.names,...n.names??{}},n}function Qs(s,t){let e=s.areas?.[t.area];return{...N(t),name:t.name??e?.name??t.area,icon:t.icon??e?.icon??"mdi:texture-box",floor:t.floor??e?.floor_id??void 0}}function Zi(s,t,e){return t.floors?.find(i=>i.id===e)?.name??s.floors?.[e]?.name??(e||"Other")}function Ji(s,t){return t.floors?.length?t.floors.map(e=>e.id):Object.values(s.floors??{}).sort((e,i)=>(e.level??0)-(i.level??0)).map(e=>e.floor_id)}var k=class extends E{static{this.properties={hass:{attribute:!1},_config:{state:!0}}}setConfig(t){this._config=t}watched(){return null}connectedCallback(){super.connectedCallback(),this.home=Qi(this._config)}shouldUpdate(t){if(t.has("_config"))return this.home=Qi(this._config),!0;if(!t.has("hass"))return!0;let e=t.get("hass");if(!e||e.themes?.darkMode!==this.hass.themes?.darkMode||e.locale!==this.hass.locale)return!0;let i=this.watched();if(!i)return!0;for(let n of i)if(e.states[n]!==this.hass.states[n])return!0;return!1}willUpdate(t){t.has("hass")&&this.hass&&(this.toggleAttribute("dark",!!this.hass.themes?.darkMode),T.setHass(this.hass))}getCardSize(){return 3}getGridOptions(){return{columns:"full",rows:"auto"}}rooms(){return(this.home.rooms??[]).map(t=>Qs(this.hass,t))}};var He=s=>T.open(Xt(s)),ts=["var(--hc-blue)","var(--hc-orange)","var(--hc-green)","var(--hc-purple)","var(--hc-teal)"],De=class extends k{constructor(){super();this.unsubs=[];this.lastFetch=0;this._now=new Date}static{this.properties={...k.properties,_daily:{state:!0},_hourly:{state:!0},_events:{state:!0},_now:{state:!0}}}watched(){return[this.home.weather??"",...this.home.people??[],...this.home.todos??[],...this.home.calendars??[]]}connectedCallback(){super.connectedCallback(),this.clock=setInterval(()=>{this._now=new Date,Date.now()-this.lastFetch>15*6e4&&this.fetchEvents()},6e4),this.hass&&this.subscribe()}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.clock),this.unsubs.forEach(e=>e.then(i=>i()).catch(()=>{})),this.unsubs=[]}updated(e){e.has("hass")&&!e.get("hass")&&this.isConnected&&this.subscribe()}subscribe(){if(this.unsubs.length||!this.hass)return;let e=this.home.weather;if(e)for(let i of["daily","hourly"])this.unsubs.push(this.hass.connection.subscribeMessage(n=>{i==="daily"?this._daily=n.forecast:this._hourly=n.forecast},{type:"weather/subscribe_forecast",forecast_type:i,entity_id:e}));this.fetchEvents()}async fetchEvents(){let e=this.home.calendars??[];if(!e.length||!this.hass)return;this.lastFetch=Date.now();let i=new Date,n=new Date(i.getTime()+7*864e5),r=await Promise.all(e.map(l=>this.hass.callApi("GET",`calendars/${l}?start=${encodeURIComponent(i.toISOString())}&end=${encodeURIComponent(n.toISOString())}`).then(o=>o.map(p=>({...p,calendar:l}))).catch(()=>[]))),a=l=>new Date(l.start.dateTime??`${l.start.date}T00:00:00`).getTime();this._events=r.flat().sort((l,o)=>a(l)-a(o))}eventWhen(e){let i=this.hass.locale.language,n=new Date(e.start.dateTime??`${e.start.date}T00:00:00`),r=new Date;r.setHours(0,0,0,0);let a=Math.floor((new Date(n).setHours(0,0,0,0)-r.getTime())/864e5),l=a<=0?"Today":a===1?"Tomorrow":n.toLocaleDateString(i,{weekday:"long"});return e.start.dateTime?`${l}, ${R(this.hass,n)}`:l}renderWeather(){let e=this.home.weather?this.hass.states[this.home.weather]:void 0;if(!S(e))return h;let i=this._daily?.[0],n=e.attributes.temperature_unit??"\xB0",r=(this._hourly??[]).filter(a=>new Date(a.datetime)>new Date(Date.now()-36e5)).slice(0,8);return c`
      <button class="weather block" @click=${()=>A(this.home.weather)}>
        <div class="w-now">
          <ha-icon class="w-icon" .icon=${he[e.state]??"mdi:weather-partly-cloudy"}></ha-icon>
          <div class="w-temp">${Math.round(e.attributes.temperature)}°</div>
          <div class="w-text">
            <div class="name">${xi[e.state]??e.state}</div>
            <div class="sub">
              ${i?.temperature!==void 0?c`H ${Math.round(i.temperature)}° · L ${Math.round(i.templow??i.temperature)}°`:n}
            </div>
          </div>
        </div>
        ${r.length?c`<div class="hours">
              ${r.map((a,l)=>c`<div class="hour">
                  <span class="h-t">${l===0?"Now":new Date(a.datetime).toLocaleTimeString(this.hass.locale.language,{hour:"numeric",hour12:void 0})}</span>
                  <ha-icon .icon=${he[a.condition??""]??"mdi:weather-cloudy"}></ha-icon>
                  <span class="h-v">${Math.round(a.temperature??0)}°</span>
                </div>`)}
            </div>`:h}
      </button>
    `}renderPeople(){let e=(this.home.people??[]).map(i=>this.hass.states[i]).filter(Boolean);return e.length?c`<div class="people">
      ${e.map(i=>{let n=i.state==="home",r=Ut(this.hass,i),a=n?"Home":i.state==="not_home"?"Away":bt(this.hass,i);return c`<button class="person ${n?"home":""}" @click=${()=>A(i.entity_id)} aria-label="${i.attributes.friendly_name}: ${a}">
          <span class="avatar">${r?c`<img src=${r} alt="" />`:c`<ha-icon icon="mdi:account"></ha-icon>`}</span>
          <span class="p-text"><span class="p-name">${i.attributes.friendly_name}</span><span class="p-where">${a}</span></span>
        </button>`})}
    </div>`:h}renderAgenda(){let e=this.home.calendars??[],i=(this.home.todos??[]).map(a=>this.hass.states[a]).filter(Boolean),n=Date.now(),r=(this._events??[]).filter(a=>new Date(a.end.dateTime??`${a.end.date}T00:00:00`).getTime()>n).slice(0,3);return!e.length&&!i.length?h:c`<div class="agenda block">
      ${e.length?r.length?c`<div class="events">
              ${r.map(a=>c`<a class="event" href="/calendar" style="--c:${ts[e.indexOf(a.calendar)%ts.length]}">
                  <span class="bar"></span>
                  <span class="e-text"><span class="name">${a.summary}</span><span class="sub">${this.eventWhen(a)}</span></span>
                </a>`)}
            </div>`:c`<div class="sub no-events">${this._events?"Nothing on the calendar this week":""}</div>`:h}
      ${i.length?c`<div class="todos">
            ${i.map(a=>{let l=Number(a.state)||0,o=String(a.attributes.friendly_name??a.entity_id).replace(/\s*[☀-⟿️]+\s*$/u,"");return c`<button
                class="chip ${l?"has":""}"
                @click=${()=>T.open(Gi(`todo:${a.entity_id}`,o,"mdi:format-list-checks",[{type:"todo-list",entity:a.entity_id,hide_completed:!1}]))}
              >
                <ha-icon icon="mdi:format-list-checks"></ha-icon>${o}<span class="count">${l}</span>
              </button>`})}
          </div>`:h}
    </div>`}render(){if(!this.hass)return h;let e=this.hass.user?.name?.split(" ")[0],i=this._now.toLocaleDateString(this.hass.locale.language,{weekday:"long",day:"numeric",month:"long"});return c`<div class="wrap">
      <div class="hello block">
        <div class="date">${i}</div>
        <h1>${$i(this._now)}${e?c`, ${e}`:h}</h1>
        ${this.renderPeople()}
      </div>
      ${this.renderWeather()} ${this.renderAgenda()}
    </div>`}static{this.styles=[y,w,b`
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
    `]}};customElements.define("home-header",De);var ze=class extends k{watched(){let t=this.rooms().flatMap(Oe);return this.home.power&&t.push(this.home.power),t}render(){if(!this.hass)return h;let t=this.rooms(),e=st(this.hass.states,t),i=e.tempMin===void 0?"\u2013":Math.round(e.tempMin)===Math.round(e.tempMax)?`${Math.round(e.tempMin)}\xB0`:`${Math.round(e.tempMin)}\u2013${Math.round(e.tempMax)}\xB0`,n=bi(this.home.power?this.hass.states[this.home.power]:void 0),r=[{key:"climate",icon:"mdi:thermometer",color:"var(--hc-teal)",title:"Climate",value:e.climateOn.length?`${i} \xB7 ${nt(this.hass.states[e.climateOn[0]])}`:i,active:e.climateOn.length>0,open:()=>T.open(Wi(t,He,this.home.plan))},{key:"lights",icon:e.lightsOnCount?"mdi:lightbulb-on":"mdi:lightbulb-outline",color:"var(--hc-yellow)",title:"Lights",value:e.lightsOnCount?`${e.lightsOnCount} on`:"Off",active:e.lightsOnCount>0,open:()=>T.open(qi(t))},{key:"openings",icon:e.open.length?"mdi:window-open-variant":"mdi:window-closed-variant",color:"var(--hc-orange)",title:"Doors & windows",value:e.open.length?`${e.open.length} open`:"Closed",active:e.open.length>0,open:()=>T.open(Yi(t))},{key:"media",icon:"mdi:play-circle",color:"var(--hc-purple)",title:"Media",value:e.playing.length?`${e.playing.length} playing`:e.media.length?`${e.media.length} on`:"Off",active:e.media.length>0,open:()=>T.open(Xi(t))},...n!==void 0?[{key:"power",icon:"mdi:flash",color:"var(--hc-green)",title:"Power",value:`${Math.round(n)} W`,active:!1,open:()=>A(this.home.power)}]:[]];return c`<div class="chips">
      ${r.map(a=>c`<button class="sum ${a.active?"active":""}" style="--c:${a.color}" @click=${()=>(v("selection"),a.open())}>
          <ha-icon .icon=${a.icon}></ha-icon>
          <span class="text"><span class="t">${a.title}</span><span class="v">${a.value}</span></span>
        </button>`)}
    </div>`}static{this.styles=[y,w,b`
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
    `]}};customElements.define("home-summary",ze);var es={critical:"var(--hc-red)",warning:"var(--hc-orange)",active:"var(--hc-green)",info:"var(--hc-blue)"},Ne=class extends k{watched(){return(this.home.alerts??[]).some(t=>t.type==="battery")?null:(this.home.alerts??[]).flatMap(t=>[t.entity,...t.entities??[],t.progress,t.end,t.remaining].filter(e=>!!e))}tap(t){v("selection");let e=t.tap;if(e&&"action"in e&&e.action==="offline-list"){T.open(Ki(t.key,t.title,t.icon,()=>t.entities??[]));return}e?It(this.hass,e,t.entity):t.entity&&A(t.entity)}render(){if(!this.hass)return h;let t=new Date,e=wi(this.hass.states,this.home.alerts??[],t);if(this.toggleAttribute("empty",e.length===0),!e.length)return h;let i=e.filter(r=>r.key.startsWith("battery-")||r.key.startsWith("offline-")),n=e.filter(r=>!i.includes(r));return c`${n.length?c`<div class="list">
      ${n.map(r=>c`<div class="alert ${r.severity}" style="--c:${es[r.severity]}">
          <button class="main" @click=${()=>this.tap(r)}>
            <span class="ic"><ha-icon .icon=${r.icon}></ha-icon></span>
            <span class="text">
              <span class="name">${r.title}</span>
              ${r.message||r.endsAt||r.progress!==void 0?c`<span class="sub"
                    >${[r.progress!==void 0?`${Math.round(r.progress)}%`:"",r.endsAt?`done ${R(this.hass,r.endsAt)} (${_i(r.endsAt,t)})`:"",r.message??""].filter(Boolean).join(" \xB7 ")}</span
                  >`:h}
            </span>
          </button>
          ${r.dismiss?c`<button class="dismiss" @click=${()=>(v("success"),It(this.hass,r.dismiss,r.entity))}>Dismiss</button>`:h}
          ${r.progress!==void 0?c`<div class="progress"><div style="width:${r.progress}%"></div></div>`:h}
        </div>`)}
    </div>`:h}
    ${i.length?c`<div class="pills">
          ${i.map(r=>c`<button class="chip pill" style="--c:${es[r.severity]}" @click=${()=>this.tap(r)} title=${r.message??""}>
              <ha-icon .icon=${r.icon}></ha-icon>${r.title}
            </button>`)}
        </div>`:h}`}static{this.styles=[y,w,b`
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
    `]}};customElements.define("home-alerts",Ne);var Le=class extends k{static{this.properties={...k.properties,_armed:{state:!0}}}watched(){return(this.home.actions??[]).map(t=>t.entity).filter(t=>!!t)}run(t){let e=this.home.actions[t];if(e.confirm&&this._armed!==t){v("warning"),this._armed=t,clearTimeout(this.armTimer),this.armTimer=setTimeout(()=>this._armed=void 0,3500);return}this._armed=void 0,v("success"),It(this.hass,e.tap)}render(){return this.hass?c`<div class="actions">
      ${(this.home.actions??[]).map((t,e)=>{let i=t.entity?this.hass.states[t.entity]?.state==="on":!1,n=this._armed===e;return c`<button class="tile ${i?"on":""} ${n?"armed":""}" @click=${()=>this.run(e)}>
          <span class="badge-icon"><ha-icon .icon=${t.icon??"mdi:play"}></ha-icon></span>
          <span class="text">
            <span class="name">${t.name}</span>
            ${n?c`<span class="sub confirm">${typeof t.confirm=="string"?t.confirm:"Tap again to run"}</span>`:h}
          </span>
        </button>`})}
    </div>`:h}static{this.styles=[y,w,b`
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
    `]}};customElements.define("home-actions",Le);var Ie=class extends k{watched(){return this.rooms().flatMap(t=>[...$(t.temperature),...$(t.humidity),...t.lights??[],...t.climate??[],...N(t).media,...t.openings??[],t.light_group??""])}toggleLights(t,e){t.stopPropagation(),v("light");let i=B(this.hass.states,e),n=e.light_group??i.lights;this.hass.callService("light",i.lightsOn.length?"turn_off":"turn_on",{entity_id:n})}tile(t){let e=B(this.hass.states,t),i=Vt(e,a=>nt(this.hass.states[a])),n=[e.temperature!==void 0?`${e.temperature.toFixed(1)}\xB0`:"",e.humidity!==void 0?`${Math.round(e.humidity)}%`:""].filter(Boolean).join(" \xB7 "),r=e.lightsOn.length>0;return c`<div class="room ${r?"lit":""} ${e.open.length?"open":""}" role="button" tabindex="0" @click=${()=>(v("selection"),He(t))} @keydown=${a=>a.key==="Enter"&&He(t)}>
      <div class="top">
        <span class="r-icon"><ha-icon .icon=${t.icon}></ha-icon></span>
        <span class="flags">
          ${e.open.length?c`<span class="flag orange" title="Open"><ha-icon icon="mdi:window-open-variant"></ha-icon></span>`:h}
          ${e.media.length?c`<span class="flag purple" title=${e.mediaLabel??""}><ha-icon .icon=${e.mediaLabel==="Playing"?"mdi:play":"mdi:television"}></ha-icon></span>`:h}
          ${e.climate.length?c`<span class="flag teal" title="AC on"><ha-icon icon="mdi:air-conditioner"></ha-icon></span>`:h}
          ${e.lights.length?c`<button class="bulb" aria-label=${r?`Turn off ${t.name} lights`:`Turn on ${t.name} lights`} @click=${a=>this.toggleLights(a,t)}>
                <ha-icon .icon=${r?"mdi:lightbulb-on":"mdi:lightbulb-outline"}></ha-icon>
              </button>`:h}
        </span>
      </div>
      <div class="r-name">${t.name}</div>
      <div class="r-sub">${n||"\xA0"}</div>
      <div class="r-line">${i||(e.offline.length?`${e.offline.length} offline`:"\xA0")}</div>
    </div>`}render(){if(!this.hass)return h;let t=this.rooms(),e=ki(t,Ji(this.hass,this.home)),i=e.length>1;return c`${e.map(n=>c`${i?c`<div class="floor">${Zi(this.hass,this.home,n.floor)}</div>`:h}
        <div class="rooms">${n.rooms.map(r=>this.tile(r))}</div>`)}`}static{this.styles=[y,w,b`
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
    `]}};customElements.define("home-rooms",Ie);window.customCards=window.customCards??[];window.customCards.push({type:"home-header",name:"Home: header",description:"Greeting, people, weather and agenda"},{type:"home-summary",name:"Home: summary",description:"Climate, lights, doors & windows, media at a glance"},{type:"home-alerts",name:"Home: alerts",description:"Leaks, running appliances, low batteries, offline sensors"},{type:"home-actions",name:"Home: actions",description:"Scene and script buttons"},{type:"home-rooms",name:"Home: rooms",description:"Room tiles that open a room sheet"},{type:"home-floorplan",name:"Home: floor plan",description:"Rooms coloured by temperature or humidity, with lights, AC and open windows"});var Zs={up:"DPAD_UP",down:"DPAD_DOWN",left:"DPAD_LEFT",right:"DPAD_RIGHT",center:"DPAD_CENTER",back:"BACK",home:"HOME",play_pause:"MEDIA_PLAY_PAUSE",volume_up:"VOLUME_UP",volume_down:"VOLUME_DOWN",rewind:"MEDIA_REWIND",fast_forward:"MEDIA_FAST_FORWARD"},Js=new Set(["up","down","left","right","volume_up","volume_down"]),Ue=class extends k{watched(){return[this._config?.entity]}get commands(){return{...Zs,...this._config?.commands??{}}}send(t){let e=this.commands[t];e&&(v("selection"),this.hass.callService("remote","send_command",{entity_id:this._config.entity,command:e}))}press(t,e){if(t.preventDefault(),t.currentTarget.setPointerCapture?.(t.pointerId),this.send(e),!Js.has(e))return;let i=n=>{this.repeat=setTimeout(()=>{this.send(e),i(150)},n)};i(450)}release(){clearTimeout(this.repeat),this.repeat=void 0}btn(t,e,i,n=""){return c`<button
      class="b ${n}"
      aria-label=${i}
      @pointerdown=${r=>this.press(r,t)}
      @pointerup=${this.release}
      @pointercancel=${this.release}
      @pointerleave=${this.release}
      @keydown=${r=>(r.key==="Enter"||r.key===" ")&&this.send(t)}
    >
      <ha-icon .icon=${e}></ha-icon>
    </button>`}disconnectedCallback(){super.disconnectedCallback(),this.release()}render(){if(!this.hass||!this._config)return h;let t=this.hass.states[this._config.entity],e=S(t);return c`<div class="remote ${e?"":"unavailable"}">
      ${this._config.title?c`<div class="title">${this._config.title}</div>`:h}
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
    </div>`}static{this.styles=[y,w,b`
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
    `]}};customElements.define("home-remote",Ue);window.customCards=window.customCards??[];window.customCards.push({type:"home-remote",name:"Home: remote",description:"Apple TV Remote-style pad for an Android TV remote entity"});var is=24,je=96,et=je,tn={cool:["mdi:snowflake","var(--hc-blue)"],heat:["mdi:fire","var(--hc-orange)"],dry:["mdi:water-percent","var(--hc-teal)"],fan_only:["mdi:fan","var(--hc-teal)"],heat_cool:["mdi:thermostat-auto","var(--hc-teal)"],auto:["mdi:thermostat-auto","var(--hc-teal)"]},ss=(s,t)=>s==null?"":`${s.toFixed(M[t].digits)}${M[t].unit}`,Ve=class extends E{static{this.properties={hass:{attribute:!1},plan:{attribute:!1},rooms:{attribute:!1},open:{attribute:!1},_measure:{state:!0},_data:{state:!0},_at:{state:!0},_ppu:{state:!0}}}constructor(){super(),this._measure=V.value,this._at=et}connectedCallback(){super.connectedCallback(),this._measure=V.value,this.off=V.on(t=>this._measure=t)}disconnectedCallback(){super.disconnectedCallback(),this.off?.(),this.ro?.disconnect(),this.ro=void 0}updated(){let t=this.renderRoot.querySelector(".floors");!t||this.ro||(this.ro=new ResizeObserver(()=>{let e=this.plan.wall??24,i=this.plan.floors.reduce((a,l)=>a+Kt(l,e).w,0),r=(t.clientWidth-14*(this.plan.floors.length-1))/i;(!this._ppu||Math.abs(r-this._ppu)>.005)&&(this._ppu=r)}),this.ro.observe(t))}byArea(){return new Map(this.rooms.map(t=>[t.area,t]))}sensor(t,e){if(!t)return;let i=e==="temperature"?t.temperature:t.humidity;return z(this.hass.states,i)?.entity_id??$(i)[0]}shouldUpdate(t){if(t.size>1||!t.has("hass"))return!0;let e=t.get("hass");return!e||e.themes?.darkMode!==this.hass.themes?.darkMode?!0:_t(this.plan,this.rooms).some(i=>e.states[i]!==this.hass.states[i])}willUpdate(){this.toggleAttribute("dark",!!this.hass?.themes?.darkMode);let t=this._measure;this._at===et||this.loading===t||this._data?.measure===t&&Date.now()-this._data.end<5*6e4||this.load(t)}load(t){this.loading=t;let e=this.byArea(),i=[...new Set(this.plan.floors.flatMap(n=>n.rooms.map(r=>this.sensor(e.get(r.climate??r.area),t))).filter(n=>!!n))];rt(this.hass,i,is).then(n=>{if(this.loading=void 0,this._measure!==t)return;let r=Date.now(),a=r-is*36e5;this._data={measure:t,series:Object.fromEntries(i.map(l=>[l,at(n[l],a,r,je)])),start:a,end:r}})}value(t){let e=this.sensor(t,this._measure);if(!e)return null;if(this._at===et){let n=z(this.hass.states,e);return n?Number(n.state):null}let i=this._data;return i?.measure===this._measure?i.series[e]?.[this._at]??null:null}setMeasure(t){v("selection"),V.set(t)}when(){if(this._at===et)return"Now";let t=this._data;return t?R(this.hass,new Date(t.start+(this._at+.5)/je*(t.end-t.start))):"\u2026"}floor(t,e,i){let n=this.plan.wall??24,r=Kt(t,n),a=this._at===et,l=d=>a&&!!d&&this.hass.states[d]?.state==="on",o=t.rooms.map(d=>{let m=i.get(d.area),f=this.value(i.get(d.climate??d.area)),g=f!==null?Re(ji(f,this._measure),this._measure):`url(#nodata-${e})`;return{p:d,r:m,v:f,fill:g}}),p=(t.doors??[]).map(d=>Di(d,n)),u=t.outline;return c`<figure class="floor" style="flex:${r.w} 1 0">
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
            ${u?_`<mask id="walls-${e}" maskUnits="userSpaceOnUse" x=${r.x} y=${r.y} width=${r.w} height=${r.h}>
                  <rect x=${r.x} y=${r.y} width=${r.w} height=${r.h} fill="white"></rect>
                  ${[...t.rooms.map(d=>d.points),...(t.outdoor??[]).map(d=>d.points),...p,...(t.passages??[]).map(Ui)].map(d=>_`<polygon points=${H(d)} fill="black"></polygon>`)}
                </mask>`:h}
            <marker id="arrow-${e}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M1,1L9,5L1,9" class="arrowhead"></path>
            </marker>
          </defs>
          ${u?_`<polygon class="base" points=${H(u)}></polygon>`:_`<g class="walls-stroke">${t.rooms.map(d=>_`<polygon points=${H(d.points)} style="stroke-width:${n*2}px"></polygon>`)}</g>`}
          ${(t.outdoor??[]).map(d=>_`<polygon class="outdoor" points=${H(d.points)} style="fill:url(#deck-${e})"></polygon>`)}
          ${o.map(d=>_`<polygon
              class="room"
              points=${H(d.p.points)}
              style="fill:${d.fill}"
              @click=${()=>d.r&&(v("selection"),this.open(d.r))}
            ></polygon>`)}
          ${t.rooms.filter(d=>d.material!=="none").map(d=>_`<polygon class="material" points=${H(d.points)} style="fill:url(#${d.material??"wood"}-${e})"></polygon>`)}
          ${(t.stairs??[]).map(d=>{let[m,f,g,x]=d.rect,C=Ii(d);return _`<g class="stairs ${d.above?"above":""}">
              <rect x=${m} y=${f} width=${g-m} height=${x-f}></rect>
              ${Li(d).map(([F,Et,St,ht])=>_`<line x1=${F} y1=${Et} x2=${St} y2=${ht}></line>`)}
              ${d.arrow??!d.above?_`<polyline class="walk" points=${H(C)} marker-end="url(#arrow-${e})"></polyline>`:h}
            </g>`})}
          ${u?_`<polygon class="wall" points=${H(u)} mask="url(#walls-${e})"></polygon>`:h}
          ${(t.windows??[]).map(d=>{let[m,f,g,x]=d.line;return _`<g class="window ${l(d.entity)?"open":""}">
              <polygon points=${H(Ni(d,n))}></polygon>
              <line x1=${m} y1=${f} x2=${g} y2=${x}></line>
            </g>`})}
          ${(t.doors??[]).map((d,m)=>{let{leaf:f,arc:g}=zi(d);return _`<g class="door ${l(d.entity)?"open":""}">
              <polygon class="sill" points=${H(p[m])}></polygon>
              <path class="arc" d=${g}></path>
              <path class="leaf" d=${f}></path>
            </g>`})}
        </svg>
        ${o.map(d=>this.label(d.p,d.r,d.v,r,d.v!==null?d.fill:"var(--plan-empty)"))}
      </div>
    </figure>`}label(t,e,i,n,r){if(!e)return h;let[a,l]=Ri(t),p=this._at===et?B(this.hass.states,e):void 0,u=[];p?.lightsOn.length&&u.push(["mdi:lightbulb-on","var(--hc-yellow)","Lights on"]);for(let ht of p?.climate??[]){let Ct=this.hass.states[ht]?.state??"",[Jt,_s]=tn[Ct]??["mdi:air-conditioner","var(--hc-teal)"];u.push([Jt,_s,`AC ${Ct.replace("_"," ")}`])}p?.open.length&&u.push(["mdi:window-open-variant","var(--hc-orange)",`${p.open.length} open`]);let d=ss(i,this._measure),m=wt(t.points),f=this._ppu??1,g=m.w*f-8,x=m.h*f,C=d.length*8.6>g,F=d.length*(C?6.9:8.6);for(;u.length&&F+u.length*16>g;)u.pop();let Et=e.name??"",St=!Oi(t)&&Et.length*6.4+4<=g&&x>=(d?46:22);return!d&&!u.length&&!St?h:c`<div class="label ${C?"compact":""}" style="left:${(a-n.x)/n.w*100}%;top:${(l-n.y)/n.h*100}%;--halo:${r}">
      ${St?c`<span class="name">${Et}</span>`:h}
      <span class="line">
        ${d?c`<span class="value">${d}</span>`:h}
        ${u.map(([ht,Ct,Jt])=>c`<ha-icon .icon=${ht} style="color:${Ct}" title=${Jt}></ha-icon>`)}
      </span>
    </div>`}legend(){let t=this._measure,e=$t[t],i=Vi(t),n=M[t].unit,r=a=>`${Number.isInteger(a)?a:a.toFixed(1)}${n}`;return c`<div class="legend" aria-hidden="true">
      <div class="scale">
        ${[-3,-2,-1,0,1,2,3].map(a=>c`<span class="cell ${a===0?"mid":""}" style="background:${Re(a,t)}"></span>`)}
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
    </div>`}aria(t){let e=this.plan.floors.flatMap(i=>i.rooms.map(n=>{let r=t.get(n.area),a=ss(this.value(t.get(n.climate??n.area)),this._measure);return r&&a?`${r.name} ${a}`:""}).filter(Boolean));return`${M[this._measure].label} by room, ${this.when()}: ${e.join(", ")}`}render(){if(!this.plan?.floors?.length||!this.hass)return h;let t=this.byArea(),e=this.plan.floors.flatMap(i=>i.rooms.map(n=>t.get(n.area)).filter(n=>!!n));return c`
      <div class="bar">
        <div class="seg" role="tablist">
          ${["temperature","humidity"].map(i=>c`<button role="tab" aria-selected=${i===this._measure?"true":"false"} class=${i===this._measure?"sel":""} @click=${()=>this.setMeasure(i)}>
              ${M[i].label}
            </button>`)}
        </div>
        <span class="when">${this.when()}</span>
      </div>
      <div class="floors" role="img" aria-label=${this.aria(t)}>${this.plan.floors.map((i,n)=>this.floor(i,n,t))}</div>
      <div class="time">
        <input
          type="range"
          min="0"
          max=${et}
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
    `}static{this.styles=[y,w,b`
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
    `]}};customElements.define("hc-floorplan",Ve);var Fe=class extends k{watched(){return _t(this.home.plan,this.rooms())}render(){if(!this.hass)return h;if(!this.home.plan?.floors?.length)return c`<div class="empty">Add <code>plan:</code> to <code>home_cards</code> to draw the floor plan.</div>`;let t=this._config?.max_height??520,e=this.home.plan.wall??24,i=this.home.plan.floors.map(r=>Kt(r,e)),n=i.reduce((r,a)=>r+a.w,0)/Math.max(...i.map(r=>r.h));return c`<div class="card" style="--plan-max-width:${Math.round(t*n)}px">
      <hc-floorplan .hass=${this.hass} .plan=${this.home.plan} .rooms=${this.rooms()} .open=${r=>T.open(Xt(r))}></hc-floorplan>
    </div>`}static{this.styles=[y,w,b`
      .card {
        border-radius: var(--hc-radius);
        background: var(--hc-tile);
        padding: 8px 16px 14px;
      }
      .empty {
        padding: 16px;
        color: var(--hc-text-2);
      }
    `]}};customElements.define("home-floorplan",Fe);function as(s){let t=s.prefix??"dishwasher";return{operation:`sensor.${t}_operation_state`,door:`sensor.${t}_door`,selected:`select.${t}_selected_program`,active:`select.${t}_active_program`,progress:`sensor.${t}_program_progress`,finish:`sensor.${t}_remaining_program_time`,remote_start:`binary_sensor.${t}_remote_start`,connectivity:`binary_sensor.${t}_connectivity`,salt:`sensor.${t}_salt_nearly_empty`,rinse_aid:`sensor.${t}_rinse_aid_nearly_empty`,stop:`button.${t}_stop_programme`,start_in:`number.${t}_start_in_relative`,...s.entities}}var en={intensiv:"Intensive",kurz:"Short",glas:"Glass",night_wash:"Night",pre_rinse:"Pre-rinse",machine_care:"Machine care",quick:"Quick",eco:"Eco",auto:"Auto"};function sn(s){let t=s.replace(/^.*_program_/,""),e=/^(.*?)_(\d+)$/.exec(t),i=e?e[1]:t,n=e?Number(e[2]):void 0,r=en[i]??i.replace(/_/g," ").replace(/^./,l=>l.toUpperCase()),a=n!==void 0&&n>=30?`${n}\xB0`:void 0;return{name:r,detail:a}}function Be(s,t=[]){return(s.programs?.length?s.programs:t).map(i=>{let n=typeof i=="string"?{program:i}:i,r=sn(n.program);return{program:n.program,name:n.name??r.name,detail:n.detail??r.detail}})}var nn=s=>s?.state==="on",ns=s=>s?.state==="present"||s?.state==="confirmed";function rs(s){if(!s||s.state==="unavailable"||s.state==="unknown")return;let t=new Date(s.state);return Number.isNaN(t.getTime())?void 0:t}function os(s,t,e){let i=s[t.operation],r=s[t.door]?.state==="open",a=[ns(s[t.salt])&&"Salt nearly empty",ns(s[t.rinse_aid])&&"Rinse aid nearly empty"].filter(f=>!!f),l=s[t.connectivity],o={doorOpen:r,warnings:a,since:i?new Date(i.last_changed):void 0},p=s[t.active]?.state,u=p&&p!=="unknown"&&p!=="unavailable"?p:void 0;if(!i||i.state==="unavailable"||l&&l.state==="off")return{...o,phase:"offline",startable:!1};switch(i.state){case"run":case"pause":case"actionrequired":{let f=Number(s[t.progress]?.state),g=Number.isFinite(f)?Math.max(0,Math.min(100,f)):void 0,x=i.state==="run"?"running":i.state==="pause"?"paused":"attention";return{...o,phase:x,startable:!1,progress:g,frac:g!==void 0?g/100:void 0,endsAt:rs(s[t.finish]),activeProgram:u}}case"delayedstart":{let f=s[t.start_in],g=Number(f?.state),x=f&&Number.isFinite(g)&&g>0?new Date(new Date(f.last_updated).getTime()+g*1e3):void 0,C=new Date(i.last_changed).getTime(),F=x&&x.getTime()>C?Math.max(0,Math.min(1,(e.getTime()-C)/(x.getTime()-C))):void 0;return{...o,phase:"scheduled",startable:!1,startAt:x,frac:F,endsAt:rs(s[t.finish]),activeProgram:u}}case"error":case"aborting":return{...o,phase:"error",startable:!1}}let d=i.state==="finished"?"finished":"idle",m;return r?m="Close the door to start":s[t.remote_start]&&!nn(s[t.remote_start])&&(m="Turn on Remote Start on the dishwasher"),{...o,phase:d,startable:!0,blocked:m}}function ls(s){let t=new Date(s);return t.setHours(24,0,0,0),Math.round((t.getTime()-s.getTime())/1e3)}function cs(s){let t=Math.max(0,Math.round(s/6e4));return t<60?`${t} min`:`${Math.floor(t/60)} h ${String(t%60).padStart(2,"0")}`}function ds(s){let t=Math.max(0,Math.ceil(s/6e4));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`}var qe=40,hs=2*Math.PI*qe,We=class extends k{static{this.properties={...k.properties,_pick:{state:!0},_busy:{state:!0},_error:{state:!0},_confirm:{state:!0}}}get cfg(){return this._config}get ids(){return as(this.cfg)}watched(){return Object.values(this.ids)}connectedCallback(){super.connectedCallback(),this.tick=setInterval(()=>this.requestUpdate(),3e4)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.tick),clearTimeout(this.confirmTimer)}list(){return Be(this.cfg,this.hass.states[this.ids.selected]?.attributes.options??[])}picked(t){let e=this.hass.states[this.ids.selected]?.state;return t.find(i=>i.program===this._pick)??t.find(i=>i.program===e)??t[0]}label(t){if(!t)return"";let e=Be({programs:[t]})[0],i=this.list().find(n=>n.program===t)??e;return[i.name,i.detail].filter(Boolean).join(" ")}deviceId(){return this.cfg.device_id??this.hass.entities?.[this.ids.operation]?.device_id??void 0}async start(t,e){let i=this.deviceId();if(!i){this._error="Can't find the dishwasher's device";return}v("success"),this._busy=t,this._error=void 0;let n={device_id:i,affects_to:"active_program",program:e};t==="midnight"&&(n.b_s_h_common_option_start_in_relative=ls(new Date));try{await this.hass.callService("home_connect","set_program_and_options",n)}catch(r){v("failure"),this._error=`Couldn't start: ${r?.message??r}`}finally{this._busy=void 0}}async stop(){if(!this._confirm){v("warning"),this._confirm=!0,clearTimeout(this.confirmTimer),this.confirmTimer=setTimeout(()=>this._confirm=!1,3e3);return}this._confirm=!1,this._busy="stop",this._error=void 0;try{await this.hass.callService("button","press",{entity_id:this.ids.stop})}catch(t){this._error=`Couldn't stop: ${t?.message??t}`}finally{this._busy=void 0}}ring(t,e){let i=Date.now(),n=(o,p)=>_`<circle class="arc ${p}" cx="46" cy="46" r=${qe} stroke-dasharray="${Math.max(.001,o)*hs} ${hs}" transform="rotate(-90 46 46)"></circle>`,r="track",a=h,l=c``;switch(t.phase){case"offline":l=c`<ha-icon class="dim" icon="mdi:wifi-off"></ha-icon>`;break;case"error":r="track bad",l=c`<ha-icon class="bad" icon="mdi:alert-circle-outline"></ha-icon>`;break;case"scheduled":a=n(t.frac??0,"night"),l=t.startAt?c`<b>${ds(t.startAt.getTime()-i)}</b><small>to start</small>`:c`<ha-icon class="night" icon="mdi:weather-night"></ha-icon>`;break;case"running":case"paused":case"attention":a=n(t.frac??0,t.phase==="attention"?"warn":"run"),l=t.progress!==void 0?c`<b>${Math.round(t.progress)}%</b><small>${t.endsAt?`${cs(t.endsAt.getTime()-i)} left`:t.phase==="paused"?"paused":""}</small>`:c`<ha-icon icon="mdi:dishwasher"></ha-icon>`;break;case"finished":if(!t.doorOpen){r="track ok",l=c`<ha-icon class="ok" icon="mdi:check"></ha-icon>`;break}default:t.doorOpen?(r="track warn",l=c`<ha-icon class="warn" icon="mdi:door-open"></ha-icon>`):e&&(l=c`<b class=${e.name.length>6?"long":""}>${e.name}</b>${e.detail?c`<small>${e.detail}</small>`:h}`)}return c`<div class="ring">
      <svg viewBox="0 0 92 92" aria-hidden="true"><circle class=${r} cx="46" cy="46" r=${qe}></circle>${a}</svg>
      <div class="mid">${l}</div>
    </div>`}status(t){let e=n=>n?R(this.hass,n):"",i=this.label(t.activeProgram);switch(t.phase){case"offline":return{text:"Offline",cls:"dim"};case"error":return{text:"Error \xB7 check the dishwasher",cls:"bad"};case"scheduled":return{text:[i,t.startAt?`at ${e(t.startAt)}`:"starts later"].filter(Boolean).join(" "),cls:"night",more:t.endsAt?`Ends ${e(t.endsAt)}`:void 0};case"running":case"paused":case"attention":return{text:[i,t.endsAt?`ends ${e(t.endsAt)}`:""].filter(Boolean).join(" \xB7 ")||"Running",cls:t.phase==="attention"?"warn":void 0,more:t.phase==="paused"?"Paused":t.phase==="attention"?"Needs attention":"Door locked"};case"finished":return t.doorOpen?{text:"Door open",cls:"warn"}:{text:`Finished at ${e(t.since)}`,cls:"ok",more:"Open the door to let it dry"};default:return t.doorOpen?{text:"Door open",cls:"warn"}:{text:"Ready \xB7 Door closed"}}}render(){if(!this.hass||!this._config)return h;let t=os(this.hass.states,this.ids,new Date),e=this.list(),i=this.picked(e),n=this.status(t),r=this.cfg.name??"Dishwasher",a=!!this._busy,l=!!t.blocked||a||!i;return c`<div class="card">
      <div class="top">
        ${this.ring(t,i)}
        <div class="info">
          <div class="t">${r}</div>
          <div class="s ${n.cls??""}">${n.text}</div>
          ${n.more?c`<div class="s">${n.more}</div>`:h}
          ${t.phase==="offline"?h:t.warnings.map(o=>c`<div class="s warn">${o}</div>`)}
        </div>
      </div>
      ${t.startable?c`<div class="pick" role="radiogroup" aria-label="Programme" style="grid-template-columns:repeat(${Math.min(e.length,3)},minmax(0,1fr))">
              ${e.map(o=>c`<button
                  role="radio"
                  aria-checked=${o===i?"true":"false"}
                  class=${o===i?"sel":""}
                  @click=${()=>{v("selection"),this._pick=o.program}}
                >
                  ${o.name}${o.detail?c`<small>${o.detail}</small>`:h}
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
            ${t.blocked?c`<div class="why"><ha-icon icon="mdi:alert-circle-outline"></ha-icon>${t.blocked}</div>`:h}`:t.phase==="scheduled"||t.phase==="running"||t.phase==="paused"||t.phase==="attention"?c`<button class="b stop ${this._confirm?"confirm":""}" ?disabled=${a} @click=${this.stop}>
              ${this._confirm?t.phase==="scheduled"?"Tap again to cancel":"Tap again to stop":t.phase==="scheduled"?"Cancel":"Stop"}
            </button>`:h}
      ${this._error?c`<div class="why bad">${this._error}</div>`:h}
    </div>`}getCardSize(){return 4}static{this.styles=[y,w,b`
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
    `]}};customElements.define("home-dishwasher",We);window.customCards=window.customCards??[];window.customCards.push({type:"home-dishwasher",name:"Home: dishwasher",description:"Home Connect dishwasher: your few programmes, start now or at midnight, door-aware"});var ps={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},us=s=>(...t)=>({_$litDirective$:s,values:t}),Gt=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,i){this._$Ct=t,this._$AM=e,this._$Ci=i}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}};var{I:rn}=gi,ms=s=>s;var gs=()=>document.createComment(""),dt=(s,t,e)=>{let i=s._$AA.parentNode,n=t===void 0?s._$AB:t._$AA;if(e===void 0){let r=i.insertBefore(gs(),n),a=i.insertBefore(gs(),n);e=new rn(r,a,s,s.options)}else{let r=e._$AB.nextSibling,a=e._$AM,l=a!==s;if(l){let o;e._$AQ?.(s),e._$AM=s,e._$AP!==void 0&&(o=s._$AU)!==a._$AU&&e._$AP(o)}if(r!==n||l){let o=e._$AA;for(;o!==r;){let p=ms(o).nextSibling;ms(i).insertBefore(o,n),o=p}}}return e},W=(s,t,e=s)=>(s._$AI(t,e),s),an={},fs=(s,t=an)=>s._$AH=t,vs=s=>s._$AH,Qt=s=>{s._$AR(),s._$AA.remove()};var bs=(s,t,e)=>{let i=new Map;for(let n=t;n<=e;n++)i.set(s[n],n);return i},Zt=us(class extends Gt{constructor(s){if(super(s),s.type!==ps.CHILD)throw Error("repeat() can only be used in text expressions")}dt(s,t,e){let i;e===void 0?e=t:t!==void 0&&(i=t);let n=[],r=[],a=0;for(let l of s)n[a]=i?i(l,a):a,r[a]=e(l,a),a++;return{values:r,keys:n}}render(s,t,e){return this.dt(s,t,e).values}update(s,[t,e,i]){let n=vs(s),{values:r,keys:a}=this.dt(t,e,i);if(!Array.isArray(n))return this.ut=a,r;let l=this.ut??=[],o=[],p,u,d=0,m=n.length-1,f=0,g=r.length-1;for(;d<=m&&f<=g;)if(n[d]===null)d++;else if(n[m]===null)m--;else if(l[d]===a[f])o[f]=W(n[d],r[f]),d++,f++;else if(l[m]===a[g])o[g]=W(n[m],r[g]),m--,g--;else if(l[d]===a[g])o[g]=W(n[d],r[g]),dt(s,o[g+1],n[d]),d++,g--;else if(l[m]===a[f])o[f]=W(n[m],r[f]),dt(s,n[d],n[m]),m--,f++;else if(p===void 0&&(p=bs(a,f,g),u=bs(l,d,m)),p.has(l[d]))if(p.has(l[m])){let x=u.get(a[f]),C=x!==void 0?n[x]:null;if(C===null){let F=dt(s,n[d]);W(F,r[f]),o[f]=F}else o[f]=W(C,r[f]),dt(s,n[d],C),n[x]=null;f++}else Qt(n[m]),m--;else Qt(n[d]),d++;for(;f<=g;){let x=dt(s,o[g+1]);W(x,r[f]),o[f++]=x}for(;d<=m;){let x=n[d++];x!==null&&Qt(x)}return this.ut=a,fs(s,o),j}});function Ke(s){return s.toLowerCase().replace(/đ/g,"d").normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9]+/g," ").trim()}function xs(s,t){let e=Ke(t);if(!e)return!0;if(/^\d+$/.test(e))return String(s.n)===e||Ke(s.title).includes(e);let i=Ke(s.title).split(" ");return e.split(" ").every(n=>i.some(r=>r.startsWith(n)))}function on(s){if(s.length<2)return"";let t=s[0].indexOf(" - ");if(t<0)return"";let e=s[0].slice(0,t+3);return s.every(i=>i.startsWith(e))?e:""}var ln=[80,160,256,512,1024];function cn(s){return ln.find(t=>t>=s)??0}function Ye(s,t={},e){if(!s)return;let i=s;for(let[n,r]of Object.entries(t))if(i.startsWith(n)){i=r.replace(/\/$/,"")+i.slice(n.replace(/\/$/,"").length);break}return e&&/[?&]size=\d+/.test(i)&&(i=i.replace(/([?&]size=)\d+/,`$1${cn(e)}`)),i}function ys(s,t){let e=s.filter(n=>n.can_play!==!1&&n.media_content_id),i=t.strip_prefix??on(e.map(n=>n.title));return e.map((n,r)=>({id:n.media_content_id,n:r+1,title:i&&n.title.startsWith(i)?n.title.slice(i.length):n.title,image:Ye(n.thumbnail,t.image_rewrite)}))}function kt(s,t){return s.filter(e=>e.status==="needs_action"&&e.description&&t.has(e.description)).map(e=>({item:e,story:t.get(e.description)}))}function ws(s,t,e){let i=s.filter(r=>r!==t),n=Math.max(0,Math.min(e,i.length));return n===0?void 0:i[n-1]}function $s(s,t,e=Date.now()){if(!s)return{active:!1,playing:!1};let i=s.attributes,n=i.media_content_id?t.get(i.media_content_id):void 0,r=!!n&&["playing","paused","buffering"].includes(s.state),a=r&&s.state!=="paused",l=typeof i.media_position=="number"?i.media_position:void 0;l!==void 0&&a&&i.media_position_updated_at&&(l+=Math.max(0,(e-new Date(i.media_position_updated_at).getTime())/1e3));let o=typeof i.media_duration=="number"?i.media_duration:void 0;return l!==void 0&&o&&(l=Math.min(l,o)),{active:r,playing:a,story:n,position:l,duration:o,volume:typeof i.volume_level=="number"?i.volume_level:void 0}}function Xe(s){let t=Math.max(0,Math.round(s));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`}var Ge="home-stories-view",Qe=class extends k{constructor(){super();this.loading=!1;this._items=[],this._q="",this._view=localStorage.getItem(Ge)||"list",this._adding=!1,this._busy=!1,this._confirmClear=!1}static{this.properties={...k.properties,_stories:{state:!0},_items:{state:!0},_q:{state:!0},_view:{state:!0},_adding:{state:!0},_error:{state:!0},_drag:{state:!0},_busy:{state:!0},_confirmClear:{state:!0}}}get cfg(){return this._config}setConfig(e){for(let i of["entity","todo","album"])if(!e[i])throw new Error(`home-stories needs \`${i}\``);super.setConfig(e),e.view&&!localStorage.getItem(Ge)&&(this._view=e.view)}watched(){return[this.cfg.entity,this.cfg.todo]}connectedCallback(){super.connectedCallback(),this.tick=setInterval(()=>{this.player().playing&&this.requestUpdate()},1e3),this.hass&&this.subscribe()}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.tick),clearTimeout(this.syncTimer),clearTimeout(this.confirmTimer),this.unsub?.then(e=>e()).catch(()=>{}),this.unsub=void 0}updated(e){super.updated?.(e),e.has("hass")&&this.hass&&(this.subscribe(),!this._stories&&!this.loading&&this.load())}subscribe(){this.unsub||!this.hass||(this.unsub=this.hass.connection.subscribeMessage(e=>this._items=e.items??[],{type:"todo/item/subscribe",entity_id:this.cfg.todo}),this.unsub.catch(e=>{this._error=`Can't read ${this.cfg.todo}: ${e?.message??e}`,this.unsub=void 0}))}async load(){this.loading=!0;try{let e=await this.hass.callWS({type:"media_player/browse_media",entity_id:this.cfg.entity,media_content_id:this.cfg.album,media_content_type:"album"});this._stories=ys(e.children??[],this.cfg),this._error=void 0}catch(e){this._error=`Can't load the stories: ${e?.message??e}`}finally{this.loading=!1}}byId(){return new Map((this._stories??[]).map(e=>[e.id,e]))}player(){return $s(this.hass?.states[this.cfg.entity],this.byId())}img(e,i){return Ye(e?.image,this.cfg.image_rewrite,i)}async call(e,i){try{this._error=void 0,await e()}catch(n){v("failure"),this._error=`Couldn't ${i}: ${n?.message??n}`}}changed(){this.player().active&&(clearTimeout(this.syncTimer),this.syncTimer=setTimeout(()=>this.call(()=>this.hass.callService("script","turn_on",{entity_id:this.cfg.sync_script??"script.story_time_sync"}),"update the queue"),1200))}async toggle(e){let i=kt(this._items,this.byId()).filter(n=>n.story.id===e.id);if(v("selection"),i.length){let n=i.map(r=>r.item.uid);this._items=this._items.filter(r=>!n.includes(r.uid)),await this.call(()=>this.hass.callService("todo","remove_item",{entity_id:this.cfg.todo,item:n}),"remove it")}else{let n={uid:`tmp-${e.id}`,summary:e.title,description:e.id,status:"needs_action"};this._items=[...this._items,n],await this.call(()=>this.hass.callService("todo","add_item",{entity_id:this.cfg.todo,item:e.title,description:e.id}),"add it")}this.changed()}onSearchKey(e,i){if(e.key!=="Enter"||e.isComposing)return;if(e.preventDefault(),!this._q.trim()||i.length!==1){e.target.blur();return}kt(this._items,this.byId()).some(r=>r.story.id===i[0].id)||this.toggle(i[0]),this._q=""}searchInput(){return this.shadowRoot?.querySelector(".search input")??null}typing(){let e=this.searchInput();return!!e&&this.shadowRoot?.activeElement===e}selectQuery(){let e=this.searchInput();e?.value&&setTimeout(()=>e.setSelectionRange(0,e.value.length),30)}async pick(e){let i=this.typing();await this.toggle(e),i&&this.selectQuery()}touchStart(e){let i=e.touches[0];this.tapFrom=i?{x:i.clientX,y:i.clientY}:void 0}touchEnd(e,i){let n=e.changedTouches[0];!this.typing()||!n||!this.tapFrom||Math.hypot(n.clientX-this.tapFrom.x,n.clientY-this.tapFrom.y)>10||(e.preventDefault(),i())}keepFocus(e){this.typing()&&e.preventDefault()}clearSearch(){this._q="",this.searchInput()?.focus()}async removeItem(e){v("selection"),this._items=this._items.filter(i=>i.uid!==e),await this.call(()=>this.hass.callService("todo","remove_item",{entity_id:this.cfg.todo,item:e}),"remove it"),this.changed()}async clear(){let e=kt(this._items,this.byId()).map(i=>i.item.uid);if(e.length){if(!this._confirmClear){v("warning"),this._confirmClear=!0,clearTimeout(this.confirmTimer),this.confirmTimer=setTimeout(()=>this._confirmClear=!1,3e3);return}clearTimeout(this.confirmTimer),this._confirmClear=!1,v("success"),this._items=this._items.filter(i=>!e.includes(i.uid)),await this.call(()=>this.hass.callService("todo","remove_item",{entity_id:this.cfg.todo,item:e}),"clear the list"),this.changed()}}async play(){v("success"),this._busy=!0,await this.call(()=>this.hass.callService("script","turn_on",{entity_id:this.cfg.play_script??"script.story_time_play",variables:{volume:this.cfg.volume??.2}}),"start the stories"),this._q="",setTimeout(()=>this._busy=!1,4e3)}media(e,i={}){return v("light"),this.call(()=>this.hass.callService("media_player",e,{entity_id:this.cfg.entity,...i}),"control the speaker")}dragStart(e,i,n){let r=e.currentTarget.closest(".qrow");r&&(e.currentTarget.setPointerCapture(e.pointerId),this._drag={uid:i,from:n,to:n,y0:e.clientY,h:r.getBoundingClientRect().height+6},v("selection"))}dragMove(e,i){let n=this._drag;if(!n)return;let r=Math.max(0,Math.min(i-1,n.from+Math.round((e.clientY-n.y0)/n.h)));r!==n.to&&(v("selection"),this._drag={...n,to:r})}async dragEnd(e){let i=this._drag;if(this._drag=void 0,!i||i.to===i.from)return;let n=ws(e,i.uid,i.to),r=[...e];r.splice(i.from,1),r.splice(i.to,0,i.uid);let a=new Map(this._items.map(l=>[l.uid,l]));this._items=[...r.map(l=>a.get(l)),...this._items.filter(l=>!e.includes(l.uid))],await this.call(()=>this.hass.callWS({type:"todo/item/move",entity_id:this.cfg.todo,uid:i.uid,...n?{previous_uid:n}:{}}),"move it"),this.changed()}setView(e){v("selection"),this._view=e,localStorage.setItem(Ge,e)}render(){if(!this.hass)return h;let e=this.player(),i=kt(this._items,this.byId()),n=new Map;i.forEach((o,p)=>n.has(o.story.id)||n.set(o.story.id,p+1));let r=!e.active||this._adding,a=Math.round((this.cfg.volume??.2)*100),l=this.hass.states[this.cfg.entity]?.attributes.friendly_name??"Speaker";return c`
      <div class="card ${r?"":"notray"} ${this.cfg.full_page?"page":""}">
        <div class="hdr">
          <div class="htext">
            <h2>${this.cfg.title??"Story time"}</h2>
            <div class="sub"><span class="dot ${e.playing?"on":""}"></span>${l} · ${e.active?e.playing?"playing":"paused":`plays at ${a}% volume`}</div>
          </div>
          ${r?c`<div class="seg" role="tablist">
                <button class=${this._view==="list"?"sel":""} @click=${()=>this.setView("list")} title="List" aria-label="List"><ha-icon icon="mdi:format-list-bulleted"></ha-icon></button>
                <button class=${this._view==="tiles"?"sel":""} @click=${()=>this.setView("tiles")} title="Covers" aria-label="Covers"><ha-icon icon="mdi:view-grid"></ha-icon></button>
              </div>`:h}
        </div>
        ${this._error?c`<div class="err"><ha-icon icon="mdi:alert-circle-outline"></ha-icon>${this._error}</div>`:h}
        ${e.active?this.nowPlaying(e,i.length):h}
        ${e.active&&!this._adding?this.upNext(i,!0):h}
        ${r?this.picker(n):h}
        ${r?this.tray(i,e.active):h}
      </div>
    `}nowPlaying(e,i){let n=e.story,r=e.duration&&e.position!==void 0?Math.min(1,e.position/e.duration):0,a=this.img(n,300);return c`
      <div class="np" style=${a?`--art:url("${a}")`:""}>
        <div class="npbg"></div>
        <div class="nprow">
          ${a?c`<img class="npart" src=${a} alt="" />`:c`<div class="npart ph">${n.title[0]}</div>`}
          <div class="nptext">
            <div class="lbl">Now playing · ${n.n}</div>
            <div class="nt">${n.title}</div>
            <div class="ns">${i?`${i} more after this`:"The speaker stops after this one"}</div>
          </div>
        </div>
        <div class="prog"><i style="width:${r*100}%"></i></div>
        <div class="times"><span>${e.position!==void 0?Xe(e.position):""}</span><span>${e.duration&&e.position!==void 0?`\u2212${Xe(e.duration-e.position)}`:""}</span></div>
        <div class="ctl">
          <button @click=${()=>this.media("media_previous_track")} aria-label="Previous"><ha-icon icon="mdi:skip-previous"></ha-icon></button>
          <button class="pp" @click=${()=>this.media("media_play_pause")} aria-label=${e.playing?"Pause":"Play"}><ha-icon .icon=${e.playing?"mdi:pause":"mdi:play"}></ha-icon></button>
          <button @click=${()=>this.media("media_next_track")} aria-label="Next" ?disabled=${!i}><ha-icon icon="mdi:skip-next"></ha-icon></button>
        </div>
        <div class="vol">
          <ha-icon icon="mdi:volume-low"></ha-icon>
          <input
            type="range"
            min="0"
            max="100"
            .value=${String(Math.round((e.volume??0)*100))}
            @change=${l=>this.media("volume_set",{volume_level:Number(l.target.value)/100})}
            aria-label="Volume"
          />
          <ha-icon icon="mdi:volume-high"></ha-icon>
        </div>
      </div>
    `}upNext(e,i){return c`
      <div class="sec">${i?"Up next":"Tonight"}${e.length>1?c` · <span>drag to reorder</span>`:h}</div>
      ${this.queueRows(e)}
      <button class="addbtn" @click=${()=>(this._adding=!0,v("selection"))}><ha-icon icon="mdi:plus"></ha-icon>Add a story</button>
      <div class="end"><ha-icon icon="mdi:weather-night"></ha-icon>${e.length?`Plays ${e.length} more, then the speaker stops`:"The speaker stops after this story"}</div>
    `}queueRows(e){if(!e.length)return h;let i=e.map(a=>a.item.uid),n=this._drag,r=e;if(n){r=[...e];let[a]=r.splice(n.from,1);r.splice(n.to,0,a)}return c`<div class="q">
      ${Zt(r,a=>a.item.uid,(a,l)=>c`<div class="qrow ${n?.uid===a.item.uid?"dragging":""}">
          <span
            class="handle"
            @pointerdown=${o=>this.dragStart(o,a.item.uid,e.indexOf(a))}
            @pointermove=${o=>this.dragMove(o,e.length)}
            @pointerup=${()=>this.dragEnd(i)}
            @pointercancel=${()=>this._drag=void 0}
            ><ha-icon icon="mdi:drag-horizontal-variant"></ha-icon
          ></span>
          <span class="qn">${l+1}</span>
          ${this.img(a.story,96)?c`<img class="qart" src=${this.img(a.story,96)} alt="" loading="lazy" />`:h}
          <span class="qt">${a.story.title}</span>
          <button class="x" @click=${()=>this.removeItem(a.item.uid)} aria-label="Remove"><ha-icon icon="mdi:close"></ha-icon></button>
        </div>`)}
    </div>`}picker(e){if(!this._stories)return c`<div class="loading">${this._error?"":"Loading stories\u2026"}</div>`;let i=this._stories.filter(r=>xs(r,this._q)),n=r=>e.has(r.id)?c`<span class="pos">${e.get(r.id)}</span>`:c`<span class="add"><ha-icon icon="mdi:plus"></ha-icon></span>`;return c`
      <label class="search">
        <ha-icon icon="mdi:magnify"></ha-icon>
        <input
          type="search"
          placeholder="Search ${this._stories.length} stories"
          .value=${this._q}
          @input=${r=>this._q=r.target.value}
          autocomplete="off"
          enterkeyhint="search"
          @keydown=${r=>this.onSearchKey(r,i)}
          @focus=${()=>this.selectQuery()}
        />
        ${this._q?c`<button
              class="clr"
              @mousedown=${r=>r.preventDefault()}
              @touchstart=${r=>this.touchStart(r)}
              @touchend=${r=>this.touchEnd(r,()=>this.clearSearch())}
              @click=${()=>this.clearSearch()}
              aria-label="Clear search"
            >
              <ha-icon icon="mdi:close-circle"></ha-icon>
            </button>`:h}
      </label>
      ${i.length?h:c`<div class="loading">No story matches “${this._q}”</div>`}
      ${this._view==="tiles"?c`<div class="tiles">
            ${Zt(i,r=>r.id,r=>c`<button
                class="st ${e.has(r.id)?"on":""}"
                @mousedown=${a=>this.keepFocus(a)}
                @touchstart=${a=>this.touchStart(a)}
                @touchend=${a=>this.touchEnd(a,()=>{this.pick(r)})}
                @click=${()=>this.pick(r)}
              >
                <span class="poster">${this.img(r,300)?c`<img src=${this.img(r,300)} alt="" loading="lazy" />`:c`<span class="ph">${r.title[0]}</span>`}</span>
                <span class="stt">${r.title}</span>
                ${e.has(r.id)?c`<span class="pos big">${e.get(r.id)}</span>`:h}
              </button>`)}
          </div>`:c`<div class="list">
            ${Zt(i,r=>r.id,r=>c`<button
                class="row ${e.has(r.id)?"on":""}"
                @mousedown=${a=>this.keepFocus(a)}
                @touchstart=${a=>this.touchStart(a)}
                @touchend=${a=>this.touchEnd(a,()=>{this.pick(r)})}
                @click=${()=>this.pick(r)}
              >
                <span class="num">${r.n}</span>
                ${this.img(r,96)?c`<img class="thumb" src=${this.img(r,96)} alt="" loading="lazy" />`:h}
                <span class="t">${r.title}</span>
                ${n(r)}
              </button>`)}
          </div>`}
    `}tray(e,i){return c`
      <div class="tray">
        <div class="trow">
          <div class="tinfo">
            <div class="a">${i?"Up next":"Tonight"} · ${e.length?`${e.length} ${e.length===1?"story":"stories"}`:"none yet"}</div>
            <div class="b">${e.length?i?"Added after the current story":"In this order, then the speaker stops":"Tap stories in the order they want"}</div>
          </div>
          ${e.length&&!i?c`<button class="clear ${this._confirmClear?"confirm":""}" @click=${()=>this.clear()}>${this._confirmClear?"Clear all?":"Clear"}</button>`:h}
          ${i?c`<button class="play" @click=${()=>(this._adding=!1,this._q="",v("selection"))}>Done</button>`:c`<button class="play" ?disabled=${!e.length||this._busy} @click=${()=>this.play()}><ha-icon icon="mdi:play"></ha-icon>Play</button>`}
        </div>
        <div class="tq">${this.queueRows(e)}</div>
      </div>
    `}getCardSize(){return 10}static{this.styles=[y,w,b`
      :host {
        display: block;
        --st-accent: var(--hc-indigo);
        --st-accent-soft: rgba(88, 86, 214, 0.14);
      }
      :host([dark]) {
        --st-accent-soft: rgba(94, 92, 230, 0.2);
      }
      .card {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      /* Without the tray, keep the last row clear of the iPhone's swipe-up strip. */
      .card.notray {
        padding-bottom: calc(env(safe-area-inset-bottom, 0px) + 28px);
      }
      .hdr {
        display: flex;
        align-items: center;
        gap: 12px;
      }
      .htext {
        flex: 1;
        min-width: 0;
      }
      h2 {
        margin: 0;
        font-size: 24px;
        font-weight: 700;
        letter-spacing: -0.01em;
      }
      .sub {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 13px;
        color: var(--hc-text-2);
        margin-top: 2px;
      }
      .dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: var(--hc-text-3);
      }
      .dot.on {
        background: var(--st-accent);
      }
      .seg {
        display: flex;
        padding: 2px;
        border-radius: 10px;
        background: var(--hc-fill);
      }
      .seg button {
        width: 38px;
        height: 30px;
        padding: 0;
        border-radius: 8px;
        display: grid;
        place-items: center;
        color: var(--hc-text-2);
      }
      .seg button.sel {
        background: var(--hc-tile-on);
        color: var(--hc-tile-on-text);
        box-shadow: var(--hc-shadow);
      }
      .seg ha-icon {
        --mdc-icon-size: 18px;
        display: flex;
        width: 18px;
        height: 18px;
      }
      .err {
        display: flex;
        gap: 6px;
        align-items: center;
        font-size: 13px;
        color: var(--hc-red);
      }
      .err ha-icon {
        --mdc-icon-size: 16px;
      }
      .loading {
        padding: 18px 4px;
        font-size: 14px;
        color: var(--hc-text-2);
        text-align: center;
      }
      /* search */
      .search {
        display: flex;
        align-items: center;
        gap: 8px;
        height: 42px;
        padding: 0 12px;
        border-radius: 12px;
        background: var(--hc-fill);
        color: var(--hc-text-2);
      }
      .search ha-icon {
        --mdc-icon-size: 20px;
        display: flex;
      }
      .search input {
        flex: 1;
        min-width: 0;
        border: 0;
        outline: 0;
        background: none;
        font: inherit;
        font-size: 17px;
        color: var(--hc-text);
      }
      .search input::-webkit-search-cancel-button {
        display: none;
      }
      .clr {
        width: 32px;
        height: 32px;
        margin-right: -8px;
        display: grid;
        place-items: center;
        color: var(--hc-text-3);
      }
      .clr ha-icon {
        --mdc-icon-size: 20px;
        display: flex;
        width: 20px;
        height: 20px;
      }
      /* list view */
      .list {
        border-radius: 14px;
        overflow: hidden;
        background: var(--hc-tile);
        box-shadow: var(--hc-shadow);
      }
      .row {
        width: 100%;
        display: flex;
        align-items: center;
        gap: 12px;
        min-height: 54px;
        padding: 6px 12px;
        text-align: left;
        border-bottom: 1px solid var(--hc-sep);
        font-size: 17px;
      }
      .row:last-child {
        border-bottom: 0;
      }
      .row.on {
        background: var(--st-accent-soft);
      }
      .num {
        width: 22px;
        flex: none;
        font-size: 13px;
        color: var(--hc-text-3);
        font-variant-numeric: tabular-nums;
        text-align: right;
      }
      .thumb {
        width: 28px;
        height: 42px;
        flex: none;
        border-radius: 5px;
        object-fit: cover;
        background: var(--hc-fill);
      }
      .t {
        flex: 1;
        min-width: 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .add,
      .pos {
        flex: none;
        width: 30px;
        height: 30px;
        border-radius: 50%;
        display: grid;
        place-items: center;
      }
      .add {
        border: 2px solid var(--hc-text-3);
        color: var(--hc-text-2);
      }
      .add ha-icon {
        --mdc-icon-size: 18px;
      }
      .pos {
        background: var(--st-accent);
        color: #fff;
        font-weight: 700;
        font-size: 15px;
      }
      /* tiles view */
      .tiles {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(104px, 1fr));
        gap: 10px;
      }
      .st {
        position: relative;
        display: flex;
        flex-direction: column;
        gap: 6px;
        padding: 6px;
        border-radius: 16px;
        background: var(--hc-tile);
        box-shadow: var(--hc-shadow);
        text-align: left;
      }
      .st.on {
        background: var(--st-accent-soft);
        outline: 2.5px solid var(--st-accent);
      }
      .poster {
        display: block;
        aspect-ratio: 2 / 3;
        border-radius: 11px;
        overflow: hidden;
        background: var(--hc-fill);
      }
      .poster img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
      .ph {
        width: 100%;
        height: 100%;
        display: grid;
        place-items: center;
        font-size: 34px;
        font-weight: 800;
        color: #fff;
        background: linear-gradient(135deg, var(--st-accent), var(--hc-purple));
      }
      .stt {
        font-size: 13px;
        font-weight: 600;
        line-height: 1.2;
        padding: 0 2px 2px;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
        min-height: 2.4em;
      }
      .pos.big {
        position: absolute;
        top: -4px;
        right: -4px;
        width: 30px;
        height: 30px;
        border: 3px solid var(--hc-sheet);
      }
      /* tonight tray */
      .tray {
        position: sticky;
        /* Reaches the bottom edge; the content stays clear of the swipe-up strip. */
        bottom: 0;
        z-index: 2;
        margin: 4px -4px 0;
        padding: 12px 12px calc(env(safe-area-inset-bottom, 0px) + 32px);
        border-radius: 20px 20px 0 0;
        background: var(--hc-sheet);
        box-shadow: 0 -1px 0 var(--hc-sep), 0 -8px 24px rgba(0, 0, 0, 0.12);
      }
      /* On a page of its own, two copies of the tray pushed down fill the dashboard's bottom
         padding at the end of the page, without making the page longer. */
      .card.page .tray {
        box-shadow:
          0 -1px 0 var(--hc-sep),
          0 -8px 24px rgba(0, 0, 0, 0.12),
          0 80px 0 var(--hc-sheet),
          0 160px 0 var(--hc-sheet);
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .trow {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .tinfo {
        flex: 1;
        min-width: 0;
      }
      .tinfo .a {
        font-size: 17px;
        font-weight: 600;
      }
      .tinfo .b {
        font-size: 13px;
        color: var(--hc-text-2);
        margin-top: 2px;
      }
      .play {
        height: 48px;
        padding: 0 22px;
        border-radius: 24px;
        background: var(--st-accent);
        color: #fff;
        font-size: 17px;
        font-weight: 700;
        display: flex;
        align-items: center;
        gap: 6px;
      }
      .play[disabled] {
        background: var(--hc-fill-2);
        color: var(--hc-text-3);
        cursor: default;
      }
      .clear {
        height: 36px;
        padding: 0 12px;
        border-radius: 18px;
        background: var(--hc-fill);
        font-size: 14px;
        font-weight: 600;
        color: var(--hc-text-2);
        transition: background 0.15s ease, color 0.15s ease;
      }
      .clear.confirm {
        background: var(--hc-red);
        color: #fff;
      }
      .tq {
        max-height: min(30vh, 220px);
        overflow-y: auto;
        overscroll-behavior: contain;
        margin: 0 -2px;
        padding: 0 2px;
      }
      .tq:empty {
        display: none;
      }
      .q {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .qrow {
        display: flex;
        align-items: center;
        gap: 10px;
        min-height: 46px;
        padding: 4px 6px 4px 4px;
        border-radius: 12px;
        background: var(--hc-tile);
        font-size: 15px;
        transition: transform 0.12s ease;
      }
      .qrow.dragging {
        background: var(--hc-tile-on);
        color: var(--hc-tile-on-text);
        box-shadow: 0 6px 20px rgba(0, 0, 0, 0.25);
        transform: scale(1.02);
      }
      .handle {
        width: 34px;
        height: 38px;
        display: grid;
        place-items: center;
        color: var(--hc-text-3);
        touch-action: none;
        cursor: grab;
      }
      .qn {
        width: 22px;
        height: 22px;
        flex: none;
        border-radius: 50%;
        background: var(--st-accent);
        color: #fff;
        font-size: 12px;
        font-weight: 700;
        display: grid;
        place-items: center;
      }
      .qart {
        width: 24px;
        height: 36px;
        border-radius: 4px;
        object-fit: cover;
      }
      .qt {
        flex: 1;
        min-width: 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .x {
        width: 34px;
        height: 34px;
        display: grid;
        place-items: center;
        color: var(--hc-text-3);
      }
      .x ha-icon {
        --mdc-icon-size: 18px;
      }
      /* now playing */
      .np {
        position: relative;
        overflow: hidden;
        border-radius: 22px;
        padding: 16px;
        color: #fff;
        background: #2a2560;
      }
      .npbg {
        position: absolute;
        inset: -30px;
        background: var(--art, none) center / cover, linear-gradient(160deg, #5856d6, #1f1a4d);
        filter: blur(28px) saturate(1.3) brightness(0.55);
      }
      .np > *:not(.npbg) {
        position: relative;
      }
      .nprow {
        display: flex;
        gap: 14px;
        align-items: center;
      }
      .npart {
        width: 72px;
        height: 108px;
        flex: none;
        border-radius: 10px;
        object-fit: cover;
        box-shadow: 0 6px 18px rgba(0, 0, 0, 0.35);
      }
      .npart.ph {
        display: grid;
        place-items: center;
        font-size: 34px;
        font-weight: 800;
        background: linear-gradient(135deg, var(--st-accent), var(--hc-purple));
      }
      .nptext {
        min-width: 0;
      }
      .lbl {
        font-size: 12px;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        opacity: 0.75;
      }
      .nt {
        font-size: 22px;
        font-weight: 700;
        margin: 4px 0 2px;
        line-height: 1.15;
      }
      .ns {
        font-size: 14px;
        opacity: 0.8;
      }
      .prog {
        height: 5px;
        border-radius: 3px;
        background: rgba(255, 255, 255, 0.25);
        margin: 16px 0 6px;
        overflow: hidden;
      }
      .prog i {
        display: block;
        height: 100%;
        background: #fff;
        border-radius: 3px;
      }
      .times {
        display: flex;
        justify-content: space-between;
        font-size: 12px;
        opacity: 0.75;
        font-variant-numeric: tabular-nums;
        min-height: 15px;
      }
      .ctl {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 30px;
        margin-top: 8px;
      }
      .ctl button {
        width: 48px;
        height: 48px;
        display: grid;
        place-items: center;
        color: #fff;
      }
      .ctl button[disabled] {
        opacity: 0.35;
        cursor: default;
      }
      .ctl ha-icon {
        --mdc-icon-size: 32px;
      }
      .ctl .pp {
        width: 60px;
        height: 60px;
        border-radius: 50%;
        background: #fff;
        color: #1c1c1e;
      }
      .vol {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-top: 12px;
        opacity: 0.85;
      }
      .vol ha-icon {
        --mdc-icon-size: 18px;
      }
      .vol input {
        flex: 1;
        accent-color: #fff;
      }
      .sec {
        font-size: 13px;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: var(--hc-text-2);
        margin: 8px 4px 0;
      }
      .sec span {
        text-transform: none;
        letter-spacing: 0;
        font-weight: 500;
        color: var(--hc-text-3);
      }
      .addbtn {
        height: 46px;
        border-radius: 14px;
        border: 1.5px dashed var(--st-accent);
        color: var(--st-accent);
        font-weight: 600;
        font-size: 16px;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
      }
      .end {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 13px;
        color: var(--hc-text-2);
        margin: 0 4px;
      }
      .end ha-icon {
        --mdc-icon-size: 16px;
      }
    `]}};customElements.define("home-stories",Qe);window.customCards=window.customCards??[];window.customCards.push({type:"home-stories",name:"Home: story time",description:"Bedtime stories from a Music Assistant album: pick tonight's in order, play, the speaker stops after the last"});var dn="0.7.8";console.info(`%c HOME-CARDS %c ${dn} `,"color:#fff;background:#0a84ff;font-weight:700;border-radius:4px 0 0 4px","color:#0a84ff;background:#1c1c1e;border-radius:0 4px 4px 0");
