var zt=globalThis,Dt=zt.ShadowRoot&&(zt.ShadyCSS===void 0||zt.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,le=Symbol(),li=new WeakMap,vt=class{constructor(e,t,i){if(this._$cssResult$=!0,i!==le)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(Dt&&e===void 0){let i=t!==void 0&&t.length===1;i&&(e=li.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&li.set(t,e))}return e}toString(){return this.cssText}},ci=n=>new vt(typeof n=="string"?n:n+"",void 0,le),x=(n,...e)=>{let t=n.length===1?n[0]:e.reduce((i,s,r)=>i+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+n[r+1],n[0]);return new vt(t,n,le)},di=(n,e)=>{if(Dt)n.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let i=document.createElement("style"),s=zt.litNonce;s!==void 0&&i.setAttribute("nonce",s),i.textContent=t.cssText,n.appendChild(i)}},ce=Dt?n=>n:n=>n instanceof CSSStyleSheet?(e=>{let t="";for(let i of e.cssRules)t+=i.cssText;return ci(t)})(n):n;var{is:Fn,defineProperty:qn,getOwnPropertyDescriptor:Bn,getOwnPropertyNames:Wn,getOwnPropertySymbols:Kn,getPrototypeOf:Yn}=Object,Nt=globalThis,pi=Nt.trustedTypes,Gn=pi?pi.emptyScript:"",Xn=Nt.reactiveElementPolyfillSupport,bt=(n,e)=>n,de={toAttribute(n,e){switch(e){case Boolean:n=n?Gn:null;break;case Object:case Array:n=n==null?n:JSON.stringify(n)}return n},fromAttribute(n,e){let t=n;switch(e){case Boolean:t=n!==null;break;case Number:t=n===null?null:Number(n);break;case Object:case Array:try{t=JSON.parse(n)}catch{t=null}}return t}},ui=(n,e)=>!Fn(n,e),hi={attribute:!0,type:String,converter:de,reflect:!1,useDefault:!1,hasChanged:ui};Symbol.metadata??=Symbol("metadata"),Nt.litPropertyMetadata??=new WeakMap;var U=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=hi){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let i=Symbol(),s=this.getPropertyDescriptor(e,i,t);s!==void 0&&qn(this.prototype,e,s)}}static getPropertyDescriptor(e,t,i){let{get:s,set:r}=Bn(this.prototype,e)??{get(){return this[t]},set(a){this[t]=a}};return{get:s,set(a){let l=s?.call(this);r?.call(this,a),this.requestUpdate(e,l,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??hi}static _$Ei(){if(this.hasOwnProperty(bt("elementProperties")))return;let e=Yn(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(bt("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(bt("properties"))){let t=this.properties,i=[...Wn(t),...Kn(t)];for(let s of i)this.createProperty(s,t[s])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[i,s]of t)this.elementProperties.set(i,s)}this._$Eh=new Map;for(let[t,i]of this.elementProperties){let s=this._$Eu(t,i);s!==void 0&&this._$Eh.set(s,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let i=new Set(e.flat(1/0).reverse());for(let s of i)t.unshift(ce(s))}else e!==void 0&&t.push(ce(e));return t}static _$Eu(e,t){let i=t.attribute;return i===!1?void 0:typeof i=="string"?i:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return di(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){let i=this.constructor.elementProperties.get(e),s=this.constructor._$Eu(e,i);if(s!==void 0&&i.reflect===!0){let r=(i.converter?.toAttribute!==void 0?i.converter:de).toAttribute(t,i.type);this._$Em=e,r==null?this.removeAttribute(s):this.setAttribute(s,r),this._$Em=null}}_$AK(e,t){let i=this.constructor,s=i._$Eh.get(e);if(s!==void 0&&this._$Em!==s){let r=i.getPropertyOptions(s),a=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:de;this._$Em=s;let l=a.fromAttribute(t,r.type);this[s]=l??this._$Ej?.get(s)??l,this._$Em=null}}requestUpdate(e,t,i,s=!1,r){if(e!==void 0){let a=this.constructor;if(s===!1&&(r=this[e]),i??=a.getPropertyOptions(e),!((i.hasChanged??ui)(r,t)||i.useDefault&&i.reflect&&r===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,i))))return;this.C(e,t,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:s,wrapped:r},a){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),r!==!0||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),s===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[s,r]of this._$Ep)this[s]=r;this._$Ep=void 0}let i=this.constructor.elementProperties;if(i.size>0)for(let[s,r]of i){let{wrapped:a}=r,l=this[s];a!==!0||this._$AL.has(s)||l===void 0||this.C(s,void 0,r,l)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(i=>i.hostUpdate?.()),this.update(t)):this._$EM()}catch(i){throw e=!1,this._$EM(),i}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};U.elementStyles=[],U.shadowRootOptions={mode:"open"},U[bt("elementProperties")]=new Map,U[bt("finalized")]=new Map,Xn?.({ReactiveElement:U}),(Nt.reactiveElementVersions??=[]).push("2.1.2");var he=globalThis,mi=n=>n,Lt=he.trustedTypes,gi=Lt?Lt.createPolicy("lit-html",{createHTML:n=>n}):void 0,ue="$lit$",j=`lit$${Math.random().toFixed(9).slice(2)}$`,me="?"+j,Jn=`<${me}>`,X=document,yt=()=>X.createComment(""),wt=n=>n===null||typeof n!="object"&&typeof n!="function",ge=Array.isArray,wi=n=>ge(n)||typeof n?.[Symbol.iterator]=="function",pe=`[ 	
\f\r]`,xt=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,fi=/-->/g,vi=/>/g,Y=RegExp(`>|${pe}(?:([^\\s"'>=/]+)(${pe}*=${pe}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),bi=/'/g,xi=/"/g,$i=/^(?:script|style|textarea|title)$/i,fe=n=>(e,...t)=>({_$litType$:n,strings:e,values:t}),c=fe(1),S=fe(2),Ns=fe(3),V=Symbol.for("lit-noChange"),u=Symbol.for("lit-nothing"),yi=new WeakMap,G=X.createTreeWalker(X,129);function _i(n,e){if(!ge(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return gi!==void 0?gi.createHTML(e):e}var ki=(n,e)=>{let t=n.length-1,i=[],s,r=e===2?"<svg>":e===3?"<math>":"",a=xt;for(let l=0;l<t;l++){let o=n[l],d,h,p=-1,m=0;for(;m<o.length&&(a.lastIndex=m,h=a.exec(o),h!==null);)m=a.lastIndex,a===xt?h[1]==="!--"?a=fi:h[1]!==void 0?a=vi:h[2]!==void 0?($i.test(h[2])&&(s=RegExp("</"+h[2],"g")),a=Y):h[3]!==void 0&&(a=Y):a===Y?h[0]===">"?(a=s??xt,p=-1):h[1]===void 0?p=-2:(p=a.lastIndex-h[2].length,d=h[1],a=h[3]===void 0?Y:h[3]==='"'?xi:bi):a===xi||a===bi?a=Y:a===fi||a===vi?a=xt:(a=Y,s=void 0);let g=a===Y&&n[l+1].startsWith("/>")?" ":"";r+=a===xt?o+Jn:p>=0?(i.push(d),o.slice(0,p)+ue+o.slice(p)+j+g):o+j+(p===-2?l:g)}return[_i(n,r+(n[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),i]},$t=class n{constructor({strings:e,_$litType$:t},i){let s;this.parts=[];let r=0,a=0,l=e.length-1,o=this.parts,[d,h]=ki(e,t);if(this.el=n.createElement(d,i),G.currentNode=this.el.content,t===2||t===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(s=G.nextNode())!==null&&o.length<l;){if(s.nodeType===1){if(s.hasAttributes())for(let p of s.getAttributeNames())if(p.endsWith(ue)){let m=h[a++],g=s.getAttribute(p).split(j),f=/([.?@])?(.*)/.exec(m);o.push({type:1,index:r,name:f[2],strings:g,ctor:f[1]==="."?Ut:f[1]==="?"?jt:f[1]==="@"?Vt:Q}),s.removeAttribute(p)}else p.startsWith(j)&&(o.push({type:6,index:r}),s.removeAttribute(p));if($i.test(s.tagName)){let p=s.textContent.split(j),m=p.length-1;if(m>0){s.textContent=Lt?Lt.emptyScript:"";for(let g=0;g<m;g++)s.append(p[g],yt()),G.nextNode(),o.push({type:2,index:++r});s.append(p[m],yt())}}}else if(s.nodeType===8)if(s.data===me)o.push({type:2,index:r});else{let p=-1;for(;(p=s.data.indexOf(j,p+1))!==-1;)o.push({type:7,index:r}),p+=j.length-1}r++}}static createElement(e,t){let i=X.createElement("template");return i.innerHTML=e,i}};function J(n,e,t=n,i){if(e===V)return e;let s=i!==void 0?t._$Co?.[i]:t._$Cl,r=wt(e)?void 0:e._$litDirective$;return s?.constructor!==r&&(s?._$AO?.(!1),r===void 0?s=void 0:(s=new r(n),s._$AT(n,t,i)),i!==void 0?(t._$Co??=[])[i]=s:t._$Cl=s),s!==void 0&&(e=J(n,s._$AS(n,e.values),s,i)),e}var It=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:i}=this._$AD,s=(e?.creationScope??X).importNode(t,!0);G.currentNode=s;let r=G.nextNode(),a=0,l=0,o=i[0];for(;o!==void 0;){if(a===o.index){let d;o.type===2?d=new rt(r,r.nextSibling,this,e):o.type===1?d=new o.ctor(r,o.name,o.strings,this,e):o.type===6&&(d=new Ft(r,this,e)),this._$AV.push(d),o=i[++l]}a!==o?.index&&(r=G.nextNode(),a++)}return G.currentNode=X,s}p(e){let t=0;for(let i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}},rt=class n{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,s){this.type=2,this._$AH=u,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=J(this,e,t),wt(e)?e===u||e==null||e===""?(this._$AH!==u&&this._$AR(),this._$AH=u):e!==this._$AH&&e!==V&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):wi(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==u&&wt(this._$AH)?this._$AA.nextSibling.data=e:this.T(X.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:i}=e,s=typeof i=="number"?this._$AC(e):(i.el===void 0&&(i.el=$t.createElement(_i(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(t);else{let r=new It(s,this),a=r.u(this.options);r.p(t),this.T(a),this._$AH=r}}_$AC(e){let t=yi.get(e.strings);return t===void 0&&yi.set(e.strings,t=new $t(e)),t}k(e){ge(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,i,s=0;for(let r of e)s===t.length?t.push(i=new n(this.O(yt()),this.O(yt()),this,this.options)):i=t[s],i._$AI(r),s++;s<t.length&&(this._$AR(i&&i._$AB.nextSibling,s),t.length=s)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let i=mi(e).nextSibling;mi(e).remove(),e=i}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},Q=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,s,r){this.type=1,this._$AH=u,this._$AN=void 0,this.element=e,this.name=t,this._$AM=s,this.options=r,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=u}_$AI(e,t=this,i,s){let r=this.strings,a=!1;if(r===void 0)e=J(this,e,t,0),a=!wt(e)||e!==this._$AH&&e!==V,a&&(this._$AH=e);else{let l=e,o,d;for(e=r[0],o=0;o<r.length-1;o++)d=J(this,l[i+o],t,o),d===V&&(d=this._$AH[o]),a||=!wt(d)||d!==this._$AH[o],d===u?e=u:e!==u&&(e+=(d??"")+r[o+1]),this._$AH[o]=d}a&&!s&&this.j(e)}j(e){e===u?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},Ut=class extends Q{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===u?void 0:e}},jt=class extends Q{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==u)}},Vt=class extends Q{constructor(e,t,i,s,r){super(e,t,i,s,r),this.type=5}_$AI(e,t=this){if((e=J(this,e,t,0)??u)===V)return;let i=this._$AH,s=e===u&&i!==u||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,r=e!==u&&(i===u||s);s&&this.element.removeEventListener(this.name,this,i),r&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},Ft=class{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){J(this,e)}},Si={M:ue,P:j,A:me,C:1,L:ki,R:It,D:wi,V:J,I:rt,H:Q,N:jt,U:Vt,B:Ut,F:Ft},Qn=he.litHtmlPolyfillSupport;Qn?.($t,rt),(he.litHtmlVersions??=[]).push("3.3.3");var Ci=(n,e,t)=>{let i=t?.renderBefore??e,s=i._$litPart$;if(s===void 0){let r=t?.renderBefore??null;i._$litPart$=s=new rt(e.insertBefore(yt(),r),r,void 0,t??{})}return s._$AI(n),s};var ve=globalThis,C=class extends U{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Ci(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return V}};C._$litElement$=!0,C.finalized=!0,ve.litElementHydrateSupport?.({LitElement:C});var Zn=ve.litElementPolyfillSupport;Zn?.({LitElement:C});(ve.litElementVersions??=[]).push("4.2.2");function qt(n,e){let t=0,i=0,s=null,r="cancel",a,l=()=>{a&&clearTimeout(a),a=void 0},o=f=>{f.button!==0||s!==null||f.target.closest("[data-no-gesture]")||(s=f.pointerId,t=f.clientX,i=f.clientY,r="pending",l(),e.hold&&(a=setTimeout(()=>{r==="pending"&&(r="held",e.hold())},520)))},d=f=>{if(f.pointerId!==s)return;let b=f.clientX-t,M=f.clientY-i;if(r==="pending"){if(Math.abs(M)>10&&Math.abs(M)>Math.abs(b)){r="cancel",l();return}if(Math.abs(b)>8&&e.drag&&(e.dragStart?.()??!0)){r="drag",l();try{n.setPointerCapture(f.pointerId)}catch{}}else Math.abs(b)>8&&(r="cancel",l())}r==="drag"&&(f.preventDefault(),e.drag(b,n.getBoundingClientRect().width))},h=f=>{f.pointerId===s&&(l(),r==="pending"?e.tap?.():r==="drag"&&e.dragEnd?.(),r="cancel",s=null)},p=f=>{f.pointerId===s&&(l(),r==="drag"&&e.dragEnd?.(),r="cancel",s=null)},m=f=>{(f.key==="Enter"||f.key===" ")&&(f.preventDefault(),e.tap?.())},g=f=>f.preventDefault();return n.addEventListener("pointerdown",o),n.addEventListener("pointermove",d),n.addEventListener("pointerup",h),n.addEventListener("pointercancel",p),n.addEventListener("keydown",m),n.addEventListener("contextmenu",g),()=>{l(),n.removeEventListener("pointerdown",o),n.removeEventListener("pointermove",d),n.removeEventListener("pointerup",h),n.removeEventListener("pointercancel",p),n.removeEventListener("keydown",m),n.removeEventListener("contextmenu",g)}}var ts=new Set(["unavailable","unknown"]);function E(n){return!!n&&!ts.has(n.state)}function be(n,e,t={}){n.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}function Bt(){return document.querySelector("home-assistant")}function A(n){let e=Bt();e&&be(e,"hass-more-info",{entityId:n})}function es(n){let e=()=>{history.pushState(null,"",n),be(window,"location-changed",{replace:!1})};history.state?.hcSheet?(window.addEventListener("popstate",()=>setTimeout(e,0),{once:!0}),history.back()):e()}function v(n="light"){let e=Bt();e&&be(e,"haptic",n),n!=="selection"&&navigator.vibrate?.(8)}async function Wt(n,e,t){if(!(!e||e.action==="none"))switch(e.action){case"toggle":{let i=e.entity??t;i&&await n.callService("homeassistant","toggle",{entity_id:i});return}case"more-info":{let i=e.entity??t;i&&A(i);return}case"navigate":es(e.navigation_path);return;case"url":window.open(e.url_path,"_blank");return;case"perform-action":case"call-service":{let i=e.perform_action??e.service;if(!i)return;let[s,r]=i.split(".",2);await n.callService(s,r,e.data??{},e.target);return}}}function Ei(){let n=document.querySelector("home-assistant");return n=n?.shadowRoot?.querySelector("home-assistant-main"),n=n?.shadowRoot,n=n?.querySelector("ha-drawer partial-panel-resolver, app-drawer-layout partial-panel-resolver"),n=n?.shadowRoot||n,n=n?.querySelector("ha-panel-lovelace"),n=n?.shadowRoot?.querySelector("hui-root"),n?.lovelace??null}function _t(n,e){if(n.formatEntityState)return n.formatEntityState(e);let t=e.attributes.unit_of_measurement;return t?`${e.state} ${t}`:e.state}function Mi(n){if(!E(n))return;let e=Number(n.state);return Number.isFinite(e)?e:void 0}function is(n){let e=n.locale.time_format;if(e==="24")return!1;if(e==="12")return!0}function O(n,e){return e.toLocaleTimeString(n.locale.language,{hour:"numeric",minute:"2-digit",hour12:is(n)})}function at(n,e){let t=e?.attributes.entity_picture;if(t)return t.startsWith("/")?n.hassUrl(t):t}var xe={"clear-night":"mdi:weather-night",cloudy:"mdi:weather-cloudy",exceptional:"mdi:alert-circle-outline",fog:"mdi:weather-fog",hail:"mdi:weather-hail",lightning:"mdi:weather-lightning","lightning-rainy":"mdi:weather-lightning-rainy",partlycloudy:"mdi:weather-partly-cloudy",pouring:"mdi:weather-pouring",rainy:"mdi:weather-rainy",snowy:"mdi:weather-snowy","snowy-rainy":"mdi:weather-snowy-rainy",sunny:"mdi:weather-sunny",windy:"mdi:weather-windy","windy-variant":"mdi:weather-windy-variant"},Ai={"clear-night":"Clear",cloudy:"Cloudy",exceptional:"Exceptional",fog:"Fog",hail:"Hail",lightning:"Thunderstorms","lightning-rainy":"Thunderstorms",partlycloudy:"Partly cloudy",pouring:"Heavy rain",rainy:"Rain",snowy:"Snow","snowy-rainy":"Sleet",sunny:"Sunny",windy:"Windy","windy-variant":"Windy"};var ye=new Set(["unavailable","unknown"]),kt=n=>!!n&&!ye.has(n.state);function L(n){let e={...n.media_cards??{}},t=(n.media??[]).map(i=>typeof i=="string"?i:(i.card&&(e[i.entity]=i.card),i.entity));return{...n,media:t,media_cards:e}}var _=n=>n===void 0?[]:Array.isArray(n)?n:[n];function N(n,e){for(let t of _(e)){let i=n[t];if(kt(i)&&Number.isFinite(Number(i.state)))return i}}var ns=n=>n?.state==="on",ss=n=>n?.state==="on",rs=new Set(["playing","on","buffering"]),as=n=>!!n&&rs.has(n.state),os=n=>kt(n)&&n.state!=="off";function q(n,e){let t=N(n,e.temperature),i=N(n,e.humidity),s=(e.lights??[]).filter(o=>n[o]),r=L(e).media.filter(o=>as(n[o])),a=r.length?r.some(o=>n[o].state==="playing")?"Playing":r.some(o=>["tv","receiver"].includes(n[o].attributes.device_class))?"TV on":"On":void 0,l=[...s,...e.openings??[],..._(e.temperature).slice(0,1),..._(e.humidity).slice(0,1)];return{temperature:t?Number(t.state):void 0,humidity:i?Number(i.state):void 0,lights:s,lightsOn:s.filter(o=>ns(n[o])),open:(e.openings??[]).filter(o=>ss(n[o])),media:r,mediaLabel:a,climate:(e.climate??[]).filter(o=>os(n[o])),offline:l.filter(o=>n[o]&&ye.has(n[o].state))}}function Yt(n,e){let t=[];return n.climate.length&&e&&t.push(e(n.climate[0])),n.lightsOn.length&&t.push(n.lightsOn.length===n.lights.length&&n.lights.length>1?"All lights on":`${n.lightsOn.length} light${n.lightsOn.length>1?"s":""} on`),n.open.length&&t.push(`${n.open.length} open`),n.media.length&&t.push(n.mediaLabel??"Playing"),t.join(" \xB7 ")}function ot(n,e){let t={lightsOn:[],lightsOnCount:0,climateOn:[],open:[],media:[],playing:[],offline:[]},i=[],s=new Set;for(let r of e){let a=q(n,r),l=a.lightsOn.filter(o=>!s.has(o));l.forEach(o=>s.add(o)),l.length&&t.lightsOn.push({room:r,ids:l}),t.lightsOnCount+=l.length,a.temperature!==void 0&&i.push(a.temperature),t.climateOn.push(...a.climate),t.open.push(...a.open),t.media.push(...a.media.filter(o=>!t.media.includes(o))),t.offline.push(...a.offline.filter(o=>!t.offline.includes(o)))}return t.playing=t.media.filter(r=>n[r].state==="playing"),i.length&&(t.tempMin=Math.min(...i),t.tempMax=Math.max(...i)),t}var Pi={critical:0,warning:1,active:2,info:3};function Kt(n,e){return n[e]?.attributes.friendly_name??e}function Z(n){return n.replace(/^(Door\/Window Sensor|Water Leakage Sensor|Temp & Humidity|Power Plug)\s*-?\s*/i,"").replace(/\s+(Opening|Moisture)$/i,"").trim()}function ls(n,e,t){if(e.end){let i=n[e.end];if(kt(i)){let s=new Date(i.state);if(!Number.isNaN(s.getTime())&&s>t)return s}}if(e.remaining){let i=n[e.remaining],s=kt(i)?Number(i.state):NaN;if(Number.isFinite(s)&&s>0)return new Date(t.getTime()+s*6e4)}}function Ti(n,e,t=new Date){let i=[];return e.forEach((s,r)=>{let a=`${s.type}-${r}`;switch(s.type){case"any_on":{let l=(s.entities??[]).filter(o=>n[o]?.state==="on");if(!l.length)return;i.push({key:a,title:s.name??"Alert",message:s.message??l.map(o=>Z(Kt(n,o))).join(", "),icon:s.icon??"mdi:alert",severity:s.severity??"critical",entities:l,entity:l[0],tap:s.tap});return}case"state":{let l=s.entity?n[s.entity]:void 0;if(!l||!_(s.state??"on").includes(l.state))return;let o=s.progress?Number(n[s.progress]?.state):NaN;i.push({key:a,title:s.name??Kt(n,s.entity),message:s.message,icon:s.icon??"mdi:information",severity:s.severity??"active",entity:s.entity,progress:Number.isFinite(o)?Math.max(0,Math.min(100,o)):void 0,endsAt:ls(n,s,t),tap:s.tap,dismiss:s.dismiss});return}case"battery":{let l=s.threshold??15,o=Object.values(n).filter(d=>{if(d.attributes.device_class!=="battery")return!1;if(d.entity_id.startsWith("binary_sensor."))return d.state==="on";if(!d.entity_id.startsWith("sensor.")||!kt(d))return!1;let h=Number(d.state);return Number.isFinite(h)&&h<=l});if(!o.length)return;o.sort((d,h)=>Number(d.state)-Number(h.state)),i.push({key:a,title:s.name??(o.length===1?"Low battery":`${o.length} low batteries`),message:o.slice(0,3).map(d=>`${Z(Kt(n,d.entity_id)).replace(/\s*(Low )?Battery$/i,"")}${d.entity_id.startsWith("sensor.")?` ${Math.round(Number(d.state))}%`:""}`).join(", ")+(o.length>3?` +${o.length-3}`:""),icon:s.icon??"mdi:battery-alert-variant-outline",severity:s.severity??"warning",entities:o.map(d=>d.entity_id),entity:o[0].entity_id,tap:s.tap??{action:"offline-list"}});return}case"offline":{let l=(s.entities??[]).filter(o=>n[o]&&ye.has(n[o].state));if(!l.length)return;i.push({key:a,title:s.name??(l.length===1?"1 sensor offline":`${l.length} sensors offline`),message:s.message??l.slice(0,3).map(o=>Z(Kt(n,o))).join(", ")+(l.length>3?` +${l.length-3}`:""),icon:s.icon??"mdi:access-point-network-off",severity:s.severity??"info",entities:l,entity:l[0],tap:s.tap??{action:"offline-list"}});return}}}),i.sort((s,r)=>Pi[s.severity]-Pi[r.severity])}function Ri(n){let e=n.getHours();return e<5?"Good night":e<12?"Good morning":e<18?"Good afternoon":"Good evening"}function Oi(n,e){let t=Math.max(0,Math.round((n.getTime()-e.getTime())/6e4));if(t<60)return`${t} min left`;let i=Math.floor(t/60),s=t%60;return s?`${i} h ${s} min left`:`${i} h left`}function Hi(n,e){let t=new Map;for(let s of n){let r=s.floor??"";t.has(r)||t.set(r,[]),t.get(r).push(s)}let i=s=>{let r=e.indexOf(s);return r===-1?e.length:r};return[...t.entries()].sort((s,r)=>i(s[0])-i(r[0])).map(([s,r])=>({floor:s,rooms:r}))}var w=x`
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
`,$=x`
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
`,zi=x`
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
`;var I=class extends C{static{this.properties={hass:{attribute:!1},entity:{},label:{},_pending:{state:!0}}}get stateObj(){return this.hass?.states[this.entity]}get displayName(){return this.label??Z(this.stateObj?.attributes.friendly_name??this.entity)}shouldUpdate(e){if(e.size>1||!e.has("hass"))return!0;let t=e.get("hass");return!t||t.states[this.entity]!==this.hass.states[this.entity]||t.themes?.darkMode!==this.hass.themes?.darkMode}willUpdate(){this.toggleAttribute("dark",!!this.hass?.themes?.darkMode),this._pending&&Date.now()>this._pending.until&&(this._pending=void 0)}optimistic(e){this._pending={...e,until:Date.now()+4e3},setTimeout(()=>this.requestUpdate(),4100)}},we=class extends I{constructor(){super(...arguments);this.startPct=0}static{this.properties={...I.properties,_drag:{state:!0}}}get supportsBrightness(){return(this.stateObj?.attributes.supported_color_modes??[]).some(i=>i!=="onoff")}get on(){return this._drag!==void 0?this._drag>0:this._pending&&"on"in this._pending?this._pending.on:this.stateObj?.state==="on"}get pct(){if(this._drag!==void 0)return this._drag;if(this._pending&&"pct"in this._pending)return this._pending.pct;if(!this.on)return 0;let t=this.stateObj?.attributes.brightness;return this.stateObj?.state==="on"&&typeof t=="number"?Math.max(1,Math.round(t/255*100)):100}get icon(){let t=this.stateObj?.attributes.icon;return t||(this.on?"mdi:lightbulb":"mdi:lightbulb-outline")}willUpdate(){super.willUpdate();let t=this.stateObj,i=this._pending;if(!i||!t||!("on"in i)||t.state==="on"!==i.on)return;let s=t.attributes.brightness,r=typeof s=="number"?Math.round(s/255*100):void 0;(!("pct"in i)||r===void 0||Math.abs(r-i.pct)<=2)&&(this._pending=void 0)}firstUpdated(){let t=this.renderRoot.querySelector(".tile");this.detach=qt(t,{tap:()=>this.toggle(),hold:()=>{v("selection"),A(this.entity)},dragStart:()=>!this.supportsBrightness||!E(this.stateObj)?!1:(this.startPct=this.pct,!0),drag:(i,s)=>{this._drag=Math.round(Math.max(0,Math.min(100,this.startPct+i/s*100)))},dragEnd:()=>{let i=this._drag??0;this._drag=void 0,v("selection"),i<=0?(this.optimistic({on:!1}),this.hass.callService("light","turn_off",{entity_id:this.entity})):(this.optimistic({on:!0,pct:i}),this.hass.callService("light","turn_on",{entity_id:this.entity,brightness_pct:i}))}})}disconnectedCallback(){super.disconnectedCallback(),this.detach?.(),this.detach=void 0}connectedCallback(){super.connectedCallback(),this.hasUpdated&&!this.detach&&this.firstUpdated()}toggle(){if(!E(this.stateObj))return A(this.entity);v("light");let t=!this.on;this.optimistic({on:t}),this.hass.callService("light",t?"turn_on":"turn_off",{entity_id:this.entity})}iconColor(){let t=this.stateObj?.attributes.rgb_color;return this.on&&t&&this.stateObj?.attributes.color_mode!=="color_temp"?`rgb(${t.join(",")})`:"var(--hc-yellow)"}render(){let t=this.stateObj,i=E(t),s=i&&this.on,r=this.pct,a=i?s?this.supportsBrightness?`${r}%`:"On":"Off":"Unavailable";return c`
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
    `}static{this.styles=[w,$,x`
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
    `]}};customElements.define("hc-light",we);var cs={door:"var(--hc-orange)",window:"var(--hc-orange)",opening:"var(--hc-orange)",garage_door:"var(--hc-orange)",moisture:"var(--hc-red)",smoke:"var(--hc-red)",motion:"var(--hc-blue)",occupancy:"var(--hc-blue)",presence:"var(--hc-blue)",power:"var(--hc-green)",running:"var(--hc-green)"},$e=class extends I{firstUpdated(){let e=this.renderRoot.querySelector(".tile");this.detach=qt(e,{tap:()=>this.tap(),hold:()=>A(this.entity)})}connectedCallback(){super.connectedCallback(),this.hasUpdated&&!this.detach&&this.firstUpdated()}disconnectedCallback(){super.disconnectedCallback(),this.detach?.(),this.detach=void 0}get domain(){return this.entity.split(".")[0]}tap(){let e=this.domain;if(e==="switch"||e==="input_boolean"||e==="fan"){v("light");let t=this.stateObj?.state!=="on";this.optimistic({on:t}),this.hass.callService(e==="fan"?"fan":"homeassistant",t?"turn_on":"turn_off",{entity_id:this.entity});return}if(e==="scene"||e==="script"){v("success"),this.optimistic({flash:!0}),this.hass.callService(e,"turn_on",{entity_id:this.entity});return}if(e==="button"){v("success"),this.optimistic({flash:!0}),this.hass.callService("button","press",{entity_id:this.entity});return}A(this.entity)}render(){let e=this.stateObj,t=E(e),i=this._pending?.on,s=t&&(i??(e.state==="on"||!!this._pending?.flash)),r=e?.attributes.device_class,a=cs[r??""]??(this.domain==="switch"?"var(--hc-green)":"var(--hc-blue)"),l=e?_t(this.hass,i===void 0?e:{...e,state:i?"on":"off"}):"Missing";this.domain==="scene"&&(l=this._pending?.flash?"Activated":"Scene");let o=t&&!Number.isNaN(Number(e.state))&&this.domain==="sensor",d=s&&(this.domain!=="binary_sensor"||r!=="motion");return c`
      <div class="tile ${d?"on":""} ${t?"":"unavailable"}" role="button" tabindex="0" style="--c:${a}" aria-label="${this.displayName}, ${l}">
        <div class="badge-icon">${e?c`<ha-state-icon .hass=${this.hass} .stateObj=${e}></ha-state-icon>`:c`<ha-icon icon="mdi:help"></ha-icon>`}</div>
        <div class="text">
          <div class="name">${this.displayName}</div>
          <div class="sub ${o?"value":""}">${l}</div>
        </div>
      </div>
    `}static{this.styles=[w,$,x`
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
    `]}};customElements.define("hc-entity",$e);var et={cool:{icon:"mdi:snowflake",label:"Cool",color:"var(--hc-blue)",verb:"Cooling to"},heat:{icon:"mdi:fire",label:"Heat",color:"var(--hc-orange)",verb:"Heating to"},heat_cool:{icon:"mdi:sun-snowflake-variant",label:"Auto",color:"var(--hc-green)",verb:"Keeping"},auto:{icon:"mdi:thermostat-auto",label:"Auto",color:"var(--hc-green)",verb:"Keeping"},dry:{icon:"mdi:water-percent",label:"Dry",color:"var(--hc-teal)",verb:"Drying at"},fan_only:{icon:"mdi:fan",label:"Fan",color:"var(--hc-teal)",verb:"Fan"},off:{icon:"mdi:power",label:"Off",color:"var(--hc-text-2)",verb:"Off"}};function lt(n){if(!n||!E(n))return"AC unavailable";let e=et[n.state]??et.auto;return n.state==="off"?"AC off":n.state==="fan_only"?"Fan on":`${e.verb} ${n.attributes.temperature}\xB0`}var _e=class extends I{static{this.properties={...I.properties,sensor:{attribute:!1}}}get target(){return this._pending?.temperature??this.stateObj?.attributes.temperature}get mode(){return this._pending?.mode??this.stateObj?.state??"off"}step(e){let t=this.stateObj.attributes,i=t.target_temp_step??.5,s=Math.max(t.min_temp??7,Math.min(t.max_temp??35,(this.target??21)+e*i));v("selection"),this.optimistic({...this._pending??{},temperature:s}),clearTimeout(this.timer),this.timer=setTimeout(()=>this.hass.callService("climate","set_temperature",{entity_id:this.entity,temperature:s}),700)}setMode(e){v("light"),this.optimistic({mode:e}),this.hass.callService("climate","set_hvac_mode",{entity_id:this.entity,hvac_mode:e})}power(){if(v("light"),this.mode==="off"){let e=this.stateObj.attributes.hvac_modes.find(t=>t!=="off")??"auto";this.optimistic({mode:e}),this.hass.callService("climate","turn_on",{entity_id:this.entity})}else this.optimistic({mode:"off"}),this.hass.callService("climate","turn_off",{entity_id:this.entity})}render(){let e=this.stateObj;if(!e)return u;let t=E(e),i=this.mode,s=et[i]??et.auto,r=t&&i!=="off",a=(e.attributes.hvac_modes??[]).filter(d=>d!=="off"),l=e.attributes.current_temperature,o=t?r?lt({...e,state:i,attributes:{...e.attributes,temperature:this.target}}):"Off":"Unavailable";return c`
      <div class="card ${r?"on":""} ${t?"":"unavailable"}" style="--c:${s.color}">
        <div class="top">
          <button class="badge-icon power" aria-label=${r?"Turn off":"Turn on"} @click=${this.power} ?disabled=${!t}>
            <ha-icon .icon=${r?s.icon:"mdi:power"}></ha-icon>
          </button>
          <button class="text" @click=${()=>A(this.entity)}>
            <div class="name">${this.displayName}</div>
            <div class="sub">${o}${l!==void 0?c` · ${l}° now`:u}</div>
          </button>
          <div class="stepper ${r?"":"dim"}">
            <button aria-label="Lower" @click=${()=>this.step(-1)} ?disabled=${!t}><ha-icon icon="mdi:minus"></ha-icon></button>
            <span class="target">${this.target??"\u2013"}°</span>
            <button aria-label="Raise" @click=${()=>this.step(1)} ?disabled=${!t}><ha-icon icon="mdi:plus"></ha-icon></button>
          </div>
        </div>
        <div class="modes" role="radiogroup" aria-label="Mode">
          ${a.map(d=>c`<button
              role="radio"
              aria-checked=${d===i?"true":"false"}
              class="mode ${d===i?"sel":""}"
              style="--c:${et[d]?.color??"var(--hc-blue)"}"
              @click=${()=>this.setMode(d)}
              ?disabled=${!t}
            >
              <ha-icon .icon=${et[d]?.icon??"mdi:thermostat"}></ha-icon><span>${et[d]?.label??d}</span>
            </button>`)}
        </div>
        ${this.sensor?c`<hc-ac-history .hass=${this.hass} .climate=${this.entity} .sensor=${this.sensor} .target=${r?this.target:void 0}></hc-ac-history>`:u}
      </div>
    `}static{this.styles=[w,$,x`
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
    `]}};customElements.define("hc-climate",_e);var ds={tv:"mdi:television",receiver:"mdi:audio-video",speaker:"mdi:speaker"},tt={PAUSE:1,VOLUME_SET:4,PREVIOUS:16,NEXT:32,TURN_ON:128,TURN_OFF:256,PLAY:16384},ke=class extends I{constructor(){super(...arguments);this.startVol=0}static{this.properties={...I.properties,_vol:{state:!0}}}has(t){return((this.stateObj?.attributes.supported_features??0)&t)===t}firstUpdated(){this.bindVolume()}updated(){this.bindVolume()}bindVolume(){let t=this.renderRoot.querySelector(".volume");!t||t._bound||(t._bound=!0,this.detach?.(),this.detach=qt(t,{dragStart:()=>(this.startVol=Math.round((this.stateObj?.attributes.volume_level??0)*100),!0),drag:(i,s)=>{this._vol=Math.round(Math.max(0,Math.min(100,this.startVol+i/s*100)))},dragEnd:()=>{let i=this._vol??0;this.optimistic({vol:i}),this._vol=void 0,this.hass.callService("media_player","volume_set",{entity_id:this.entity,volume_level:i/100})},tap:()=>{}}))}disconnectedCallback(){super.disconnectedCallback(),this.detach?.(),this.detach=void 0;let t=this.renderRoot.querySelector(".volume");t&&(t._bound=!1)}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.bindVolume()}call(t){v("light"),t==="media_play_pause"&&this.optimistic({state:this.stateObj?.state==="playing"?"paused":"playing"}),this.hass.callService("media_player",t,{entity_id:this.entity})}render(){let t=this.stateObj;if(!t)return u;let i=E(t),s=this._pending?.state??t.state,r=t.attributes,a=!i||s==="off"||s==="standby",l=r.media_title,o=a?void 0:at(this.hass,t),d=r.media_artist??r.media_series_title??r.app_name??r.source,h=s==="playing",p=this._vol??this._pending?.vol??(r.volume_level!==void 0?Math.round(r.volume_level*100):void 0),m=i?a?"Off":l?d??(h?"Playing":"Paused"):_t(this.hass,t):"Unavailable";return c`
      <div class="card ${a?"":"on"}" style=${o&&l?`--art:url("${o}")`:""}>
        ${o&&l?c`<div class="bg"></div>`:u}
        <div class="row">
          <button class="art" @click=${()=>A(this.entity)} aria-label="Details">
            ${o?c`<img src=${o} alt="" loading="lazy" />`:c`<ha-icon .icon=${r.icon??ds[r.device_class]??"mdi:play-box-outline"}></ha-icon>`}
          </button>
          <button class="text" @click=${()=>A(this.entity)}>
            <div class="name">${l??this.displayName}</div>
            <div class="sub">${l?`${this.displayName} \xB7 ${m}`:m}</div>
          </button>
          <div class="ctl">
            ${!a&&this.has(tt.PREVIOUS)&&l?c`<button aria-label="Previous" @click=${()=>this.call("media_previous_track")}><ha-icon icon="mdi:skip-previous"></ha-icon></button>`:u}
            ${!a&&(this.has(tt.PAUSE)||this.has(tt.PLAY))&&(l||s==="paused"||h)?c`<button class="pp" aria-label=${h?"Pause":"Play"} @click=${()=>this.call("media_play_pause")}>
                  <ha-icon .icon=${h?"mdi:pause":"mdi:play"}></ha-icon>
                </button>`:u}
            ${!a&&this.has(tt.NEXT)&&l?c`<button aria-label="Next" @click=${()=>this.call("media_next_track")}><ha-icon icon="mdi:skip-next"></ha-icon></button>`:u}
            ${i&&(a&&this.has(tt.TURN_ON)||!a&&this.has(tt.TURN_OFF)&&!l)?c`<button aria-label=${a?"Turn on":"Turn off"} @click=${()=>this.call(a?"turn_on":"turn_off")}><ha-icon icon="mdi:power"></ha-icon></button>`:u}
          </div>
        </div>
        ${!a&&p!==void 0&&this.has(tt.VOLUME_SET)?c`<div class="volume ${this._vol!==void 0?"dragging":""}" role="slider" aria-label="Volume" aria-valuenow=${p} tabindex="0">
              <div class="fill" style="width:${p}%"></div>
              <ha-icon icon=${p===0?"mdi:volume-off":p<40?"mdi:volume-low":"mdi:volume-high"}></ha-icon>
              <span>${p}%</span>
            </div>`:u}
      </div>
    `}static{this.styles=[w,$,x`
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
    `]}};customElements.define("hc-media",ke);var Se=class extends I{run(){v("success"),this.optimistic({flash:!0}),this.hass.callService("scene","turn_on",{entity_id:this.entity}),setTimeout(()=>this._pending=void 0,1200)}render(){let e=this.stateObj;return c`<button class="chip ${this._pending?.flash?"flash":""}" @click=${this.run}>
      ${e?c`<ha-state-icon .hass=${this.hass} .stateObj=${e}></ha-state-icon>`:u}${this.displayName}
    </button>`}static{this.styles=[w,$,x`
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
    `]}};customElements.define("hc-scene",Se);var Di,Ce=class extends HTMLElement{set hass(e){this._hass=e,this.card&&(this.card.hass=e)}set config(e){e!==this._config&&(this._config=e,Di??=window.loadCardHelpers(),Di.then(t=>{this._config===e&&(this.card=t.createCardElement(e),this._hass&&(this.card.hass=this._hass),this.replaceChildren(this.card))}))}};customElements.define("hc-embed",Ce);var Gt=new Map,Xt=new Map,ps=5*6e4;async function ct(n,e,t=24){let i=Date.now(),s=i-t*36e5,r=e.filter(o=>{let d=Gt.get(o);return!d||i-d.at>ps||d.start>s+6e4}),a=r.filter(o=>!Xt.has(o));if(a.length){let o=n.callWS({type:"history/history_during_period",start_time:new Date(s).toISOString(),end_time:new Date(i).toISOString(),entity_ids:a,minimal_response:!0,no_attributes:!0,significant_changes_only:!1}).then(d=>{for(let h of a)Gt.set(h,{at:Date.now(),start:s,samples:(d[h]??[]).map(p=>({t:p.lu*1e3,s:p.s}))})}).catch(()=>{for(let d of a)Gt.set(d,{at:Date.now(),start:s,samples:[]})}).finally(()=>a.forEach(d=>Xt.delete(d)));a.forEach(d=>Xt.set(d,o))}await Promise.all(r.map(o=>Xt.get(o)).filter(Boolean));let l={};for(let o of e){let d=Gt.get(o);l[o]=d?d.samples.filter(p=>p.t>=s):[];let h=n.states[o];h&&(l[o]=[...l[o],{t:i,s:h.state}])}return l}function dt(n,e,t,i){let s=new Array(i).fill(null),r=(t-e)/i,a=0,l=null;for(let o=0;o<i;o++){let d=e+o*r,h=d+r,p=0,m=0;for(;a<n.length&&n[a].t<h;){let g=Number(n[a].s),f=n[a].s!==""&&Number.isFinite(g);n[a].t>=d&&f&&(p+=g,m++),l=f?g:null,a++}s[o]=m?p/m:l}return s}function Ni(n,e,t,i){let s=[],r=null;for(let a of n){let l=i(a.s);l&&r===null&&(r=Math.max(e,a.t)),!l&&r!==null&&(s.push([r,Math.min(t,a.t)]),r=null)}return r!==null&&s.push([r,t]),s.filter(([a,l])=>l>a)}function Jt(n,e=.5){let t=1/0,i=-1/0;for(let s of n)for(let r of s)r!==null&&(t=Math.min(t,r),i=Math.max(i,r));if(Number.isFinite(t)){if(i-t<2){let s=(i+t)/2;t=s-1,i=s+1}return[t-e,i+e]}}function Li(n,e,t){let[i,s]=e,r=n.length,a="",l=!1;return n.forEach((o,d)=>{if(o===null){l=!1;return}let h=r===1?100:d/(r-1)*100,p=t-(o-i)/(s-i)*t;a+=`${l?"L":"M"}${h.toFixed(2)},${p.toFixed(2)}`,l=!0}),a}function Ii(n,e,t){let[i,s]=e,r=n.length,a=[],l=[],o=0,d=0,h=()=>{l.length>1&&a.push(`M${o.toFixed(2)},${t}L${l.join("L")}L${d.toFixed(2)},${t}Z`),l=[]};return n.forEach((p,m)=>{let g=r===1?100:m/(r-1)*100;if(p===null)return h();l.length||(o=g),d=g,l.push(`${g.toFixed(2)},${(t-(p-i)/(s-i)*t).toFixed(2)}`)}),h(),a.join("")}var pt=24,B=96,P={temperature:{label:"Temperature",color:"var(--hc-orange)",unit:"\xB0",digits:1,comfort:[20,24]},humidity:{label:"Humidity",color:"var(--hc-blue)",unit:"%",digits:0,comfort:[40,60]}},Ee=new Set,F={value:"temperature",set(n){this.value=n,Ee.forEach(e=>e(n))},on(n){return Ee.add(n),()=>Ee.delete(n)}},H=(n,e)=>n==null?"\u2013":`${n.toFixed(P[e].digits)}${P[e].unit}`;function Te(n,e){let t=e.getBoundingClientRect(),i=Math.max(0,Math.min(1,(n.clientX-t.left)/t.width));return Math.round(i*(B-1))}function Re(n,e,t){return new Date(e+(n+.5)/B*(t-e))}function Oe(n){for(let e=n.length-1;e>=0;e--)if(n[e]!==null)return e;return-1}function He(n,e,t,i,s,r){let[a,l]=e,o=p=>t-(p-a)/(l-a)*t,d=s?Math.max(0,Math.min(t,o(s[1]))):0,h=s?Math.max(0,Math.min(t,o(s[0]))):0;return S`
    ${s&&h>d?S`<rect class="band" x="0" width="100" y=${d} height=${h-d}></rect>`:u}
    <path class="area" d=${Ii(n,e,t)} style="fill:${i}"></path>
    <path class="line" d=${Li(n,e,t)} style="stroke:${i}"></path>
    ${r!==void 0?S`<line class="cross" x1=${r/(B-1)*100} x2=${r/(B-1)*100} y1="0" y2=${t}></line>`:u}
  `}function ze(n,e,t,i){let s=n[t];if(s==null)return u;let r=100-(s-e[0])/(e[1]-e[0])*100;return c`<span class="dot" style="left:${t/(B-1)*100}%;top:${r}%;background:${i}"></span>`}var De=x`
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
`,Me=class extends C{static{this.properties={hass:{attribute:!1},entity:{attribute:!1},measure:{},label:{},_data:{state:!0},_scrub:{state:!0}}}shouldUpdate(e){if(e.size>1||!e.has("hass"))return!0;let t=e.get("hass");return!t||_(this.entity).some(i=>t.states[i]!==this.hass.states[i])}willUpdate(){this.toggleAttribute("dark",!!this.hass?.themes?.darkMode);let t=N(this.hass.states,this.entity)?.entity_id;t&&t!==this.loadedFor&&(this.loadedFor=t,ct(this.hass,[t],pt).then(i=>{let s=Date.now(),r=s-pt*36e5;this._data={values:dt(i[t],r,s,B),start:r,end:s}}))}render(){let e=P[this.measure],t=N(this.hass.states,this.entity),i=t?Number(t.state):void 0,s=this._data,r=s?.values.filter(p=>p!==null)??[],a=s?Jt([s.values],this.measure==="humidity"?2:.3):void 0,l=this._scrub??(s?Oe(s.values):-1),o=this._scrub!==void 0&&s?s.values[this._scrub]:i,d=this._scrub!==void 0&&s?O(this.hass,Re(this._scrub,s.start,s.end)):r.length?`24 h ${H(Math.min(...r),this.measure)} \u2013 ${H(Math.max(...r),this.measure)}`:t?"":"Unavailable",h=`${this.label??e.label} ${H(i,this.measure)}${r.length?`, last 24 hours ${H(Math.min(...r),this.measure)} to ${H(Math.max(...r),this.measure)}`:""}`;return c`<div class="tile-c" role="img" aria-label=${h}>
      <div class="head">
        <span class="lbl">${this.label??e.label}</span>
        <span class="val">${H(o??null,this.measure)}</span>
        <span class="sub">${d}</span>
      </div>
      <div
        class="plot"
        @pointermove=${p=>s&&(this._scrub=Te(p,p.currentTarget))}
        @pointerleave=${()=>this._scrub=void 0}
        @pointercancel=${()=>this._scrub=void 0}
      >
        ${s&&a?c`<svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">${He(s.values,a,40,e.color,e.comfort,this._scrub)}</svg>
              ${l>=0?ze(s.values,a,l,e.color):u}`:u}
      </div>
    </div>`}static{this.styles=[w,$,De,x`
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
    `]}};customElements.define("hc-trend-tile",Me);var Ae=class extends C{constructor(){super();this.downX=0;this._measure=F.value,this.toggle=!0}static{this.properties={hass:{attribute:!1},rooms:{attribute:!1},open:{attribute:!1},toggle:{attribute:!1},_measure:{state:!0},_rows:{state:!0},_scrub:{state:!0}}}connectedCallback(){super.connectedCallback(),this._measure=F.value,this.off=F.on(t=>{this._scrub=void 0,this._measure=t})}disconnectedCallback(){super.disconnectedCallback(),this.off?.()}ids(t){return this.rooms.map(i=>{let s=t==="temperature"?i.temperature:i.humidity;return N(this.hass.states,s)?.entity_id??_(s)[0]})}shouldUpdate(t){if(t.size>1||!t.has("hass"))return!0;let i=t.get("hass");return!i||this.ids(this._measure).some(s=>s&&i.states[s]!==this.hass.states[s])}willUpdate(){this.toggleAttribute("dark",!!this.hass?.themes?.darkMode);let t=this._measure;if(this._rows?.measure===t||this.loading===t)return;this.loading=t;let i=this.ids(t);ct(this.hass,i.filter(s=>!!s),pt).then(s=>{if(this._measure!==t)return;let r=Date.now(),a=r-pt*36e5,l=this.rooms.map((o,d)=>({room:o,id:i[d],values:i[d]?dt(s[i[d]],a,r,B):[]})).filter(o=>o.id);this._rows={measure:t,rows:l,start:a,end:r},this.loading=void 0})}setMeasure(t){v("selection"),F.set(t)}render(){let t=P[this._measure],i=this._rows?.measure===this._measure?this._rows:void 0,s=i?Jt(i.rows.map(a=>a.values),this._measure==="humidity"?2:.3):void 0,r=this._scrub!==void 0&&i?O(this.hass,Re(this._scrub,i.start,i.end)):"Now";return c`
      <div class="bar">
        ${this.toggle?c`<div class="seg" role="tablist">
              ${["temperature","humidity"].map(a=>c`<button role="tab" aria-selected=${a===this._measure?"true":"false"} class=${a===this._measure?"sel":""} @click=${()=>this.setMeasure(a)}>
                  ${P[a].label}
                </button>`)}
            </div>`:c`<span class="when">${t.label}, last 24 h</span>`}
        <span class="when">${r}</span>
      </div>
      <div class="card ${i?"":"loading"}">
        ${(i?.rows??[]).map(a=>{let l=this._scrub??Oe(a.values),o=a.id?this.hass.states[a.id]:void 0,d=this._scrub!==void 0?a.values[this._scrub]:E(o)?Number(o.state):null,h=a.values.filter(m=>m!==null),p=`${a.room.name}: ${H(d,this._measure)}${h.length?`, 24 hours ${H(Math.min(...h),this._measure)} to ${H(Math.max(...h),this._measure)}`:""}`;return c`<button
            class="row"
            aria-label=${p}
            @pointerdown=${m=>this.downX=m.clientX}
            @click=${m=>Math.abs(m.clientX-this.downX)<10&&this.open(a.room)}
          >
            <span class="name">${a.room.name}</span>
            <span
              class="plot"
              @pointermove=${m=>this._scrub=Te(m,m.currentTarget)}
              @pointerleave=${()=>this._scrub=void 0}
              @pointercancel=${()=>this._scrub=void 0}
            >
              ${s?c`<svg viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true">${He(a.values,s,30,t.color,t.comfort,this._scrub)}</svg>
                    ${l>=0?ze(a.values,s,l,t.color):u}`:u}
            </span>
            <span class="v ${d===null?"muted":""}">${H(d,this._measure)}</span>
          </button>`})}
        <div class="axis" aria-hidden="true">
          <span></span>
          <span class="ticks"><span>24 h ago</span><span>12 h</span><span>Now</span></span>
          <span></span>
        </div>
      </div>
      <div class="legend"><span class="key"></span>Comfort ${t.comfort[0]}–${t.comfort[1]}${t.unit} · drag across to look back</div>
    `}static{this.styles=[w,$,De,x`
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
    `]}};customElements.define("hc-climate-overview",Ae);var Ui={cool:"var(--hc-blue)",heat:"var(--hc-orange)",heat_cool:"var(--hc-green)",auto:"var(--hc-green)",dry:"var(--hc-teal)",fan_only:"var(--hc-teal)"},Pe=class extends C{constructor(){super(...arguments);this.loaded=!1}static{this.properties={hass:{attribute:!1},climate:{},sensor:{attribute:!1},target:{attribute:!1},_d:{state:!0},_scrub:{state:!0}}}willUpdate(){if(this.toggleAttribute("dark",!!this.hass?.themes?.darkMode),this.loaded||!this.hass)return;this.loaded=!0;let t=N(this.hass.states,this.sensor)?.entity_id;ct(this.hass,[this.climate,...t?[t]:[]],pt).then(i=>{let s=Date.now(),r=s-pt*36e5,a=i[this.climate]??[],l=[...new Set(a.map(o=>o.s))].filter(o=>Ui[o]);this._d={temps:t?dt(i[t],r,s,B):[],runs:l.flatMap(o=>Ni(a,r,s,d=>d===o).map(d=>({mode:o,span:d}))),start:r,end:s}})}render(){let t=this._d;if(!t||!t.temps.some(p=>p!==null)&&!t.runs.length)return u;let i=Jt([t.temps,this.target!==void 0?[this.target]:[]],.4)??[18,26],s=40,r=this.target!==void 0?s-(this.target-i[0])/(i[1]-i[0])*s:void 0,a=p=>(p-t.start)/(t.end-t.start)*100,l=this._scrub??Oe(t.temps),o=t.runs.reduce((p,m)=>p+(m.span[1]-m.span[0]),0),d=o?`AC ran ${o>=36e5?`${(o/36e5).toFixed(1)} h`:`${Math.round(o/6e4)} min`}`:"AC off all day",h=this._scrub!==void 0?`${O(this.hass,Re(this._scrub,t.start,t.end))} \xB7 ${H(t.temps[this._scrub],"temperature")}`:`Room, 24 h \xB7 ${d}`;return c`<div class="wrap" role="img" aria-label="Room temperature over 24 hours. ${d}.">
      <div class="cap"><span>${h}</span>${this.target!==void 0?c`<span class="tgt"><span class="dash"></span>Target ${this.target}°</span>`:u}</div>
      <div
        class="plot"
        @pointermove=${p=>this._scrub=Te(p,p.currentTarget)}
        @pointerleave=${()=>this._scrub=void 0}
        @pointercancel=${()=>this._scrub=void 0}
      >
        <svg viewBox="0 0 100 ${s}" preserveAspectRatio="none" aria-hidden="true">
          ${He(t.temps,i,s,P.temperature.color,void 0,this._scrub)}
          ${r!==void 0?S`<line class="ref" x1="0" x2="100" y1=${r} y2=${r}></line>`:u}
        </svg>
        ${l>=0?ze(t.temps,i,l,P.temperature.color):u}
      </div>
      ${t.runs.length?c`<div class="runs" aria-hidden="true">
            ${t.runs.map(p=>c`<span style="left:${a(p.span[0])}%;width:${Math.max(.6,a(p.span[1])-a(p.span[0]))}%;background:${Ui[p.mode]}"></span>`)}
          </div>`:u}
    </div>`}static{this.styles=[w,$,De,x`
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
    `]}};customElements.define("hc-ac-history",Pe);var Ne=class extends C{constructor(){super();this.dragY=0;this.pushed=!1;this.onPop=()=>this.close(!0);this.onKey=t=>t.key==="Escape"&&this.close();this._open=!1}static{this.properties={hass:{attribute:!1},content:{attribute:!1},_open:{state:!0}}}show(t){let i=this._open;this.content=t,this._open=!0,i||(history.pushState({...history.state??{},hcSheet:!0},""),this.pushed=!0,window.addEventListener("popstate",this.onPop),window.addEventListener("keydown",this.onKey)),this.updateComplete.then(()=>this.renderRoot.querySelector(".body")?.scrollTo(0,0))}close(t=!1){this._open&&(this._open=!1,window.removeEventListener("popstate",this.onPop),window.removeEventListener("keydown",this.onKey),this.pushed&&!t&&history.back(),this.pushed=!1,setTimeout(()=>{this._open||(this.content=void 0)},320))}shouldUpdate(t){if(!t.has("hass")||t.size>1||!this.content)return!0;let i=t.get("hass"),s=this.content.watched?.();if(!i||!s)return!0;for(let r of s)if(i.states[r]!==this.hass.states[r])return!0;return!1}willUpdate(){this.toggleAttribute("dark",!!this.hass?.themes?.darkMode),this.toggleAttribute("open",this._open)}dragDown(t){window.innerWidth>=760||t.button!==0||t.target.closest("button")||(this.dragStart=t.clientY,this.dragY=0,t.currentTarget.setPointerCapture(t.pointerId))}dragMove(t){if(this.dragStart===void 0)return;this.dragY=Math.max(0,t.clientY-this.dragStart);let i=this.renderRoot.querySelector(".panel");i.style.transition="none",i.style.transform=`translateY(${this.dragY}px)`}dragEnd(){if(this.dragStart===void 0)return;let t=this.renderRoot.querySelector(".panel");t.style.transition="",t.style.transform="",this.dragStart=void 0,this.dragY>90&&this.close()}render(){let t=this.content;return c`
      <div class="backdrop" @click=${()=>this.close()}></div>
      <section class="panel" role="dialog" aria-modal="true" aria-label=${t?.title??""}>
        <header @pointerdown=${this.dragDown} @pointermove=${this.dragMove} @pointerup=${this.dragEnd} @pointercancel=${this.dragEnd}>
          <div class="grabber"></div>
          ${t?.icon?c`<div class="head-icon"><ha-icon .icon=${t.icon}></ha-icon></div>`:u}
          <div class="head-text">
            <h2>${t?.title}</h2>
            ${t?.subtitle&&this.hass?c`<div class="sub">${t.subtitle(this.hass)}</div>`:u}
          </div>
          <button class="close" aria-label="Close" @click=${()=>this.close()}><ha-icon icon="mdi:close"></ha-icon></button>
        </header>
        <div class="body">${t&&this.hass?t.render(this.hass):u}</div>
      </section>
    `}static{this.styles=[w,$,zi,x`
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
    `]}};customElements.define("hc-sheet",Ne);var Le=class{setHass(e){this.hass=e,this.el&&(this.el.hass=e)}open(e){(!this.el||!this.el.isConnected)&&(this.el=document.createElement("hc-sheet"),(Bt()?.shadowRoot??document.body).appendChild(this.el)),this.el.hass=this.hass,this.el.show(e)}close(){this.el?.close()}},T=new Le;function Ct(n){let e=1/0,t=1/0,i=-1/0,s=-1/0;for(let[r,a]of n)e=Math.min(e,r),t=Math.min(t,a),i=Math.max(i,r),s=Math.max(s,a);return{x:e,y:t,w:i-e,h:s-t}}function Zt(n,e){let t=[...n.outline??[],...n.rooms.flatMap(r=>r.points),...(n.outdoor??[]).flatMap(r=>r.points)];for(let r of n.windows??[])t.push([r.line[0],r.line[1]],[r.line[2],r.line[3]]);let i=Ct(t),s=n.outline?e/2:e;return{x:i.x-s,y:i.y-s,w:i.w+2*s,h:i.h+2*s}}function Vi(n){if(n.label)return n.label;let e=Ct(n.points);return[e.x+e.w/2,e.y+e.h/2]}var ji={w:200,h:120},Fi=n=>{let e=Ct(n.points);return e.w<ji.w||e.h<ji.h},z=n=>n.map(([e,t])=>`${ht(e)},${ht(t)}`).join(" "),ht=n=>Math.round(n*10)/10,St=(n,e)=>[n[0]-e[0],n[1]-e[1]],Ie=n=>Math.hypot(n[0],n[1]),qi=(n,e)=>[n[0]*e,n[1]*e],Qt=(n,e)=>[n[0]+e[0],n[1]+e[1]];function Bi(n,e){let t=St(n.open,n.hinge),i=qi(t,-(n.wall??e)/(Ie(t)||1));return[n.hinge,n.closed,Qt(n.closed,i),Qt(n.hinge,i)]}function Wi(n){let e=St(n.open,n.hinge),t=St(n.closed,n.hinge),i=Ie(e),s=e[0]*t[1]-e[1]*t[0]>0?1:0,r=a=>`${ht(a[0])},${ht(a[1])}`;return{leaf:`M${r(n.hinge)}L${r(n.open)}`,arc:`M${r(n.open)}A${ht(i)},${ht(i)} 0 0 ${s} ${r(n.closed)}`}}function Ki(n,e){let[t,i,s,r]=n.line,a=[s-t,r-i],l=qi([-a[1],a[0]],(n.wall??e)/2/(Ie(a)||1));return[Qt([t,i],l),Qt([s,r],l),St([s,r],l),St([t,i],l)]}function Yi(n,e=25){if(n.winders)return n.winders.to.map(([o,d])=>[n.winders.pivot[0],n.winders.pivot[1],o,d]);let[t,i,s,r]=n.rect,a=[];if((n.up??"s")==="n"||(n.up??"s")==="s")for(let o=i+e;o<r-1;o+=e)a.push([t,o,s,o]);else for(let o=t+e;o<s-1;o+=e)a.push([o,i,o,r]);return a}function Gi(n){if(n.walk?.length)return n.walk;let[e,t,i,s]=hs(n);return[[e,t],[i,s]]}function hs(n){let[e,t,i,s]=n.rect,r=(e+i)/2,a=(t+s)/2;switch(n.up??"s"){case"n":return[r,s,r,t];case"e":return[e,a,i,a];case"w":return[i,a,e,a];default:return[r,t,r,s]}}var Xi=([n,e,t,i])=>[[n,e],[t,e],[t,i],[n,i]];var Et={temperature:{comfort:[20,24],step:1.5,low:"Cold",high:"Hot",highArm:"warm"},humidity:{comfort:[40,60],step:5,low:"Dry",high:"Humid",highArm:"cool"}};function Ji(n,e){let{comfort:t,step:i}=Et[e];return n>t[1]?Math.min(3,Math.ceil((n-t[1])/i-1e-9)):n<t[0]?-Math.min(3,Math.ceil((t[0]-n)/i-1e-9)):0}function Ue(n,e){if(n===0)return"var(--plan-mid)";let t=Et[e].highArm;return`var(--plan-${n>0?t:t==="warm"?"cool":"warm"}-${Math.abs(n)})`}function Qi(n){let{comfort:e,step:t}=Et[n];return[e[0]-2*t,e[0]-t,e[0],e[1],e[1]+t,e[1]+2*t]}function Mt(n,e){if(!n)return[];let t=new Set(n.floors.flatMap(i=>i.rooms.flatMap(s=>[s.area,s.climate??s.area])));return[...n.floors.flatMap(i=>[...i.doors??[],...i.windows??[]].map(s=>s.entity).filter(s=>!!s)),...e.filter(i=>t.has(i.area)).flatMap(i=>[..._(i.temperature),..._(i.humidity),...i.lights??[],...i.climate??[],...i.openings??[]])]}var us=new Set(["playing","paused","buffering"]);function Zi(n,e,t,i){let s=e.media_cards?.[t];return s&&us.has(n.states[t]?.state)?c`<hc-embed .hass=${n} .config=${s}></hc-embed>`:c`<hc-media .hass=${n} .entity=${t} .label=${i}></hc-media>`}var te={names:{}};function D(n,e,t){let i=te.names[e];if(i)return i;let s=Z(n.states[e]?.attributes.friendly_name??e);return t?gs(s,t):s}function R(n,e){return c`<div class="st"><span>${n}</span>${e??u}</div>`}function tn(n,e){let t=e.some(i=>n.states[i]?.state==="on");return c`<button
    class="st-action"
    @click=${()=>{v("light"),n.callService("light",t?"turn_off":"turn_on",{entity_id:e})}}
  >
    ${t?"Turn all off":"Turn all on"}
  </button>`}function ut(n){return c`<div class="grid">${n}</div>`}function ms(n,e){let t=q(n.states,e),i=[];t.temperature!==void 0&&i.push(`${t.temperature.toFixed(1)}\xB0`),t.humidity!==void 0&&i.push(`${Math.round(t.humidity)}% humidity`);let s=Yt(t,r=>lt(n.states[r]));return s&&i.push(s),i.join(" \xB7 ")}function je(n){return[..._(n.temperature),..._(n.humidity),...n.lights??[],...n.scenes??[],...n.climate??[],...L(n).media,...n.openings??[],...n.sensors??[],...(n.groups??[]).flatMap(e=>e.entities)]}function ee(n){return{key:`room:${n.area}`,title:n.name??n.area,icon:n.icon,subtitle:e=>ms(e,n),watched:()=>n.extras?.length||Object.keys(n.media_cards??{}).length?null:je(n),render:e=>{let t=(n.lights??[]).filter(h=>e.states[h]),i=(n.scenes??[]).filter(h=>e.states[h]),s=(n.climate??[]).filter(h=>e.states[h]),r=L(n).media.filter(h=>e.states[h]),a=(n.openings??[]).filter(h=>e.states[h]),l=(n.sensors??[]).filter(h=>e.states[h]),o=_(n.temperature).some(h=>e.states[h]),d=_(n.humidity).some(h=>e.states[h]);return c`
        ${i.length?c`<div class="scroller" style="margin-top:6px">
              ${i.map(h=>c`<hc-scene .hass=${e} .entity=${h} .label=${D(e,h,n.name)}></hc-scene>`)}
            </div>`:u}
        ${t.length?c`${R("Lights",t.length>1?tn(e,t):void 0)}
            ${ut(t.map(h=>c`<hc-light .hass=${e} .entity=${h} .label=${D(e,h,n.name)}></hc-light>`))}`:u}
        ${s.length||o||d?c`${R("Climate")}
            ${o||d?c`<div class="trends">
                  ${o?c`<hc-trend-tile .hass=${e} .entity=${n.temperature} measure="temperature"></hc-trend-tile>`:u}
                  ${d?c`<hc-trend-tile .hass=${e} .entity=${n.humidity} measure="humidity"></hc-trend-tile>`:u}
                </div>`:u}
            <div class="stack">
              ${s.map(h=>c`<hc-climate .hass=${e} .entity=${h} .sensor=${n.temperature} .label=${D(e,h,n.name)}></hc-climate>`)}
            </div>`:u}
        ${r.length?c`${R("Media")}
            <div class="stack">${r.map(h=>Zi(e,n,h,D(e,h,n.name)))}</div>`:u}
        ${n.extras?.map(h=>c`${h.title?R(h.title):u}
            <div class="stack extra ${h.title?"":"untitled"}">${h.cards.map(p=>c`<hc-embed .hass=${e} .config=${p}></hc-embed>`)}</div>`)}
        ${n.groups?.map(h=>{let p=h.entities.filter(m=>e.states[m]);return p.length?c`${R(h.title)} ${ut(p.map(m=>c`<hc-entity .hass=${e} .entity=${m} .label=${D(e,m,n.name)}></hc-entity>`))}`:u})}
        ${a.length?c`${R("Doors & windows")}
            ${ut(a.map(h=>c`<hc-entity .hass=${e} .entity=${h} .label=${D(e,h,n.name)}></hc-entity>`))}`:u}
        ${l.length?c`${R("Sensors")}
            ${ut(l.map(h=>c`<hc-entity .hass=${e} .entity=${h} .label=${D(e,h,n.name)}></hc-entity>`))}`:u}
      `}}}function gs(n,e){let t=[e,e.replace(/'s\b/i,"s"),e.replace(/\s+room$/i,""),e.replace(/'s\s+room$/i,"s bedroom")].filter(Boolean);for(let i of t){let s=new RegExp(`^${i.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}\\s+`,"i");if(s.test(n)){let r=n.replace(s,"");return r.charAt(0).toUpperCase()+r.slice(1)}}return n}function en(n){let e=()=>n.flatMap(t=>t.lights??[]);return{key:"lights",title:"Lights",icon:"mdi:lightbulb-group",subtitle:t=>{let i=ot(t.states,n).lightsOnCount;return i?`${i} on`:"All off"},watched:e,render:t=>{let i=ot(t.states,n).lightsOn,s=e().filter(r=>t.states[r]);return c`${i.length?c`<div class="st" style="margin-top:4px"><span></span>${tn(t,i.flatMap(r=>r.ids))}</div>`:u}
        ${n.filter(r=>(r.lights??[]).some(a=>t.states[a])).map(r=>c`${R(r.name??r.area)}
            ${ut((r.lights??[]).filter(a=>s.includes(a)).map(a=>c`<hc-light .hass=${t} .entity=${a} .label=${D(t,a,r.name)}></hc-light>`))}`)}`}}}function nn(n,e,t){return{key:"climate",title:"Climate",icon:"mdi:thermometer",watched:()=>[...n.flatMap(i=>[..._(i.temperature),..._(i.humidity),...i.climate??[]]),...Mt(t,n)],render:i=>{let s=n.flatMap(a=>(a.climate??[]).filter(l=>i.states[l]).map(l=>({r:a,id:l}))),r=n.filter(a=>_(a.temperature).length||_(a.humidity).length);return c`${t?.floors?.length?c`<hc-floorplan .hass=${i} .plan=${t} .rooms=${n} .open=${e}></hc-floorplan>${R("By room")}`:u}
        <hc-climate-overview .hass=${i} .rooms=${r} .open=${e} .toggle=${!t?.floors?.length}></hc-climate-overview>
        ${s.length?c`${R("Air conditioning")}
            <div class="stack">${s.map(({r:a,id:l})=>c`<hc-climate .hass=${i} .entity=${l} .sensor=${a.temperature} .label=${a.name}></hc-climate>`)}</div>`:u}`}}}function sn(n,e,t,i,s="Nothing here"){return{key:n,title:e,icon:t,watched:i,render:r=>{let a=i().filter(l=>r.states[l]);return c`${a.length?c`<div class="grid" style="margin-top:6px">
              ${a.map(l=>c`<hc-entity .hass=${r} .entity=${l} .label=${D(r,l)}></hc-entity>`)}
            </div>`:c`<div class="empty">${s}</div>`}`}}}function rn(n){return{key:"openings",title:"Doors & windows",icon:"mdi:window-open-variant",subtitle:e=>{let t=ot(e.states,n);return t.open.length?`${t.open.length} open`:"All closed"},watched:()=>n.flatMap(e=>e.openings??[]),render:e=>{let t=i=>e.states[i]?.state==="on"?0:E(e.states[i])?1:2;return c`${n.filter(i=>(i.openings??[]).some(s=>e.states[s])).map(i=>c`${R(i.name??i.area)}
            ${ut([...i.openings??[]].filter(s=>e.states[s]).sort((s,r)=>t(s)-t(r)).map(s=>c`<hc-entity .hass=${e} .entity=${s} .label=${D(e,s,i.name)}></hc-entity>`))}`)}`}}}function an(n){return{key:"media",title:"Media",icon:"mdi:play-circle",watched:()=>n.some(e=>Object.keys(e.media_cards??{}).length)?null:n.flatMap(e=>L(e).media),render:e=>{let t=i=>["playing","on","buffering"].includes(e.states[i]?.state)?0:e.states[i]?.state==="paused"?1:E(e.states[i])?2:3;return c`${n.map(i=>L(i)).filter(i=>i.media.some(s=>e.states[s])).sort((i,s)=>Math.min(...i.media.map(t))-Math.min(...s.media.map(t))).map(i=>c`${R(i.name??i.area)}
              <div class="stack">
                ${[...i.media].filter(s=>e.states[s]).sort((s,r)=>t(s)-t(r)).map(s=>Zi(e,i,s,D(e,s,i.name)))}
              </div>`)}`}}}function on(n,e,t,i){return{key:n,title:e,icon:t,watched:()=>null,render:s=>c`<div class="stack extra" style="margin-top:6px">${i.map(r=>c`<hc-embed .hass=${s} .config=${r}></hc-embed>`)}</div>`}}function ln(n={}){let e=Ei()?.config?.home_cards??{},{type:t,...i}=n,s={rooms:[],...e,...i};return te.names={...te.names,...s.names??{}},s}function fs(n,e){let t=n.areas?.[e.area];return{...L(e),name:e.name??t?.name??e.area,icon:e.icon??t?.icon??"mdi:texture-box",floor:e.floor??t?.floor_id??void 0}}function ie(n,e,t){return e.floors?.find(i=>i.id===t)?.name??n.floors?.[t]?.name??(t||"Other")}function ne(n,e){return e.floors?.length?e.floors.map(t=>t.id):Object.values(n.floors??{}).sort((t,i)=>(t.level??0)-(i.level??0)).map(t=>t.floor_id)}var k=class extends C{static{this.properties={hass:{attribute:!1},_config:{state:!0}}}setConfig(e){this._config=e}watched(){return null}connectedCallback(){super.connectedCallback(),this.home=ln(this._config)}shouldUpdate(e){if(e.has("_config"))return this.home=ln(this._config),!0;if(!e.has("hass"))return!0;let t=e.get("hass");if(!t||t.themes?.darkMode!==this.hass.themes?.darkMode||t.locale!==this.hass.locale)return!0;let i=this.watched();if(!i)return!0;for(let s of i)if(t.states[s]!==this.hass.states[s])return!0;return!1}willUpdate(e){e.has("hass")&&this.hass&&(this.toggleAttribute("dark",!!this.hass.themes?.darkMode),T.setHass(this.hass))}getCardSize(){return 3}getGridOptions(){return{columns:"full",rows:"auto"}}rooms(){return(this.home.rooms??[]).map(e=>fs(this.hass,e))}};var Ve=n=>T.open(ee(n)),cn=["var(--hc-blue)","var(--hc-orange)","var(--hc-green)","var(--hc-purple)","var(--hc-teal)"],Fe=class extends k{constructor(){super();this.unsubs=[];this.lastFetch=0;this._now=new Date}static{this.properties={...k.properties,_daily:{state:!0},_hourly:{state:!0},_events:{state:!0},_now:{state:!0}}}watched(){return[this.home.weather??"",...this.home.people??[],...this.home.todos??[],...this.home.calendars??[]]}connectedCallback(){super.connectedCallback(),this.clock=setInterval(()=>{this._now=new Date,Date.now()-this.lastFetch>15*6e4&&this.fetchEvents()},6e4),this.hass&&this.subscribe()}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.clock),this.unsubs.forEach(t=>t.then(i=>i()).catch(()=>{})),this.unsubs=[]}updated(t){t.has("hass")&&!t.get("hass")&&this.isConnected&&this.subscribe()}subscribe(){if(this.unsubs.length||!this.hass)return;let t=this.home.weather;if(t)for(let i of["daily","hourly"])this.unsubs.push(this.hass.connection.subscribeMessage(s=>{i==="daily"?this._daily=s.forecast:this._hourly=s.forecast},{type:"weather/subscribe_forecast",forecast_type:i,entity_id:t}));this.fetchEvents()}async fetchEvents(){let t=this.home.calendars??[];if(!t.length||!this.hass)return;this.lastFetch=Date.now();let i=new Date,s=new Date(i.getTime()+7*864e5),r=await Promise.all(t.map(l=>this.hass.callApi("GET",`calendars/${l}?start=${encodeURIComponent(i.toISOString())}&end=${encodeURIComponent(s.toISOString())}`).then(o=>o.map(d=>({...d,calendar:l}))).catch(()=>[]))),a=l=>new Date(l.start.dateTime??`${l.start.date}T00:00:00`).getTime();this._events=r.flat().sort((l,o)=>a(l)-a(o))}eventWhen(t){let i=this.hass.locale.language,s=new Date(t.start.dateTime??`${t.start.date}T00:00:00`),r=new Date;r.setHours(0,0,0,0);let a=Math.floor((new Date(s).setHours(0,0,0,0)-r.getTime())/864e5),l=a<=0?"Today":a===1?"Tomorrow":s.toLocaleDateString(i,{weekday:"long"});return t.start.dateTime?`${l}, ${O(this.hass,s)}`:l}renderWeather(){let t=this.home.weather?this.hass.states[this.home.weather]:void 0;if(!E(t))return u;let i=this._daily?.[0],s=t.attributes.temperature_unit??"\xB0",r=(this._hourly??[]).filter(a=>new Date(a.datetime)>new Date(Date.now()-36e5)).slice(0,8);return c`
      <button class="weather block" @click=${()=>A(this.home.weather)}>
        <div class="w-now">
          <ha-icon class="w-icon" .icon=${xe[t.state]??"mdi:weather-partly-cloudy"}></ha-icon>
          <div class="w-temp">${Math.round(t.attributes.temperature)}°</div>
          <div class="w-text">
            <div class="name">${Ai[t.state]??t.state}</div>
            <div class="sub">
              ${i?.temperature!==void 0?c`H ${Math.round(i.temperature)}° · L ${Math.round(i.templow??i.temperature)}°`:s}
            </div>
          </div>
        </div>
        ${r.length?c`<div class="hours">
              ${r.map((a,l)=>c`<div class="hour">
                  <span class="h-t">${l===0?"Now":new Date(a.datetime).toLocaleTimeString(this.hass.locale.language,{hour:"numeric",hour12:void 0})}</span>
                  <ha-icon .icon=${xe[a.condition??""]??"mdi:weather-cloudy"}></ha-icon>
                  <span class="h-v">${Math.round(a.temperature??0)}°</span>
                </div>`)}
            </div>`:u}
      </button>
    `}renderPeople(){let t=(this.home.people??[]).map(i=>this.hass.states[i]).filter(Boolean);return t.length?c`<div class="people">
      ${t.map(i=>{let s=i.state==="home",r=at(this.hass,i),a=s?"Home":i.state==="not_home"?"Away":_t(this.hass,i);return c`<button class="person ${s?"home":""}" @click=${()=>A(i.entity_id)} aria-label="${i.attributes.friendly_name}: ${a}">
          <span class="avatar">${r?c`<img src=${r} alt="" />`:c`<ha-icon icon="mdi:account"></ha-icon>`}</span>
          <span class="p-text"><span class="p-name">${i.attributes.friendly_name}</span><span class="p-where">${a}</span></span>
        </button>`})}
    </div>`:u}renderAgenda(){let t=this.home.calendars??[],i=(this.home.todos??[]).map(a=>this.hass.states[a]).filter(Boolean),s=Date.now(),r=(this._events??[]).filter(a=>new Date(a.end.dateTime??`${a.end.date}T00:00:00`).getTime()>s).slice(0,3);return!t.length&&!i.length?u:c`<div class="agenda block">
      ${t.length?r.length?c`<div class="events">
              ${r.map(a=>c`<a class="event" href="/calendar" style="--c:${cn[t.indexOf(a.calendar)%cn.length]}">
                  <span class="bar"></span>
                  <span class="e-text"><span class="name">${a.summary}</span><span class="sub">${this.eventWhen(a)}</span></span>
                </a>`)}
            </div>`:c`<div class="sub no-events">${this._events?"Nothing on the calendar this week":""}</div>`:u}
      ${i.length?c`<div class="todos">
            ${i.map(a=>{let l=Number(a.state)||0,o=String(a.attributes.friendly_name??a.entity_id).replace(/\s*[☀-⟿️]+\s*$/u,"");return c`<button
                class="chip ${l?"has":""}"
                @click=${()=>T.open(on(`todo:${a.entity_id}`,o,"mdi:format-list-checks",[{type:"todo-list",entity:a.entity_id,hide_completed:!1}]))}
              >
                <ha-icon icon="mdi:format-list-checks"></ha-icon>${o}<span class="count">${l}</span>
              </button>`})}
          </div>`:u}
    </div>`}render(){if(!this.hass)return u;let t=this.hass.user?.name?.split(" ")[0],i=this._now.toLocaleDateString(this.hass.locale.language,{weekday:"long",day:"numeric",month:"long"});return c`<div class="wrap">
      <div class="hello block">
        <div class="date">${i}</div>
        <h1>${Ri(this._now)}${t?c`, ${t}`:u}</h1>
        ${this.renderPeople()}
      </div>
      ${this.renderWeather()} ${this.renderAgenda()}
    </div>`}static{this.styles=[w,$,x`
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
    `]}};customElements.define("home-header",Fe);var qe=class extends k{watched(){let e=this.rooms().flatMap(je);return this.home.power&&e.push(this.home.power),e}render(){if(!this.hass)return u;let e=this.rooms(),t=ot(this.hass.states,e),i=t.tempMin===void 0?"\u2013":Math.round(t.tempMin)===Math.round(t.tempMax)?`${Math.round(t.tempMin)}\xB0`:`${Math.round(t.tempMin)}\u2013${Math.round(t.tempMax)}\xB0`,s=Mi(this.home.power?this.hass.states[this.home.power]:void 0),r=[{key:"climate",icon:"mdi:thermometer",color:"var(--hc-teal)",title:"Climate",value:t.climateOn.length?`${i} \xB7 ${lt(this.hass.states[t.climateOn[0]])}`:i,active:t.climateOn.length>0,open:()=>T.open(nn(e,Ve,this.home.plan))},{key:"lights",icon:t.lightsOnCount?"mdi:lightbulb-on":"mdi:lightbulb-outline",color:"var(--hc-yellow)",title:"Lights",value:t.lightsOnCount?`${t.lightsOnCount} on`:"Off",active:t.lightsOnCount>0,open:()=>T.open(en(e))},{key:"openings",icon:t.open.length?"mdi:window-open-variant":"mdi:window-closed-variant",color:"var(--hc-orange)",title:"Doors & windows",value:t.open.length?`${t.open.length} open`:"Closed",active:t.open.length>0,open:()=>T.open(rn(e))},{key:"media",icon:"mdi:play-circle",color:"var(--hc-purple)",title:"Media",value:t.playing.length?`${t.playing.length} playing`:t.media.length?`${t.media.length} on`:"Off",active:t.media.length>0,open:()=>T.open(an(e))},...s!==void 0?[{key:"power",icon:"mdi:flash",color:"var(--hc-green)",title:"Power",value:`${Math.round(s)} W`,active:!1,open:()=>A(this.home.power)}]:[]];return c`<div class="chips">
      ${r.map(a=>c`<button class="sum ${a.active?"active":""}" style="--c:${a.color}" @click=${()=>(v("selection"),a.open())}>
          <ha-icon .icon=${a.icon}></ha-icon>
          <span class="text"><span class="t">${a.title}</span><span class="v">${a.value}</span></span>
        </button>`)}
    </div>`}static{this.styles=[w,$,x`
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
    `]}};customElements.define("home-summary",qe);var dn={critical:"var(--hc-red)",warning:"var(--hc-orange)",active:"var(--hc-green)",info:"var(--hc-blue)"},Be=class extends k{watched(){return(this.home.alerts??[]).some(e=>e.type==="battery")?null:(this.home.alerts??[]).flatMap(e=>[e.entity,...e.entities??[],e.progress,e.end,e.remaining].filter(t=>!!t))}tap(e){v("selection");let t=e.tap;if(t&&"action"in t&&t.action==="offline-list"){T.open(sn(e.key,e.title,e.icon,()=>e.entities??[]));return}t?Wt(this.hass,t,e.entity):e.entity&&A(e.entity)}render(){if(!this.hass)return u;let e=new Date,t=Ti(this.hass.states,this.home.alerts??[],e);if(this.toggleAttribute("empty",t.length===0),!t.length)return u;let i=t.filter(r=>r.key.startsWith("battery-")||r.key.startsWith("offline-")),s=t.filter(r=>!i.includes(r));return c`${s.length?c`<div class="list">
      ${s.map(r=>c`<div class="alert ${r.severity}" style="--c:${dn[r.severity]}">
          <button class="main" @click=${()=>this.tap(r)}>
            <span class="ic"><ha-icon .icon=${r.icon}></ha-icon></span>
            <span class="text">
              <span class="name">${r.title}</span>
              ${r.message||r.endsAt||r.progress!==void 0?c`<span class="sub"
                    >${[r.progress!==void 0?`${Math.round(r.progress)}%`:"",r.endsAt?`done ${O(this.hass,r.endsAt)} (${Oi(r.endsAt,e)})`:"",r.message??""].filter(Boolean).join(" \xB7 ")}</span
                  >`:u}
            </span>
          </button>
          ${r.dismiss?c`<button class="dismiss" @click=${()=>(v("success"),Wt(this.hass,r.dismiss,r.entity))}>Dismiss</button>`:u}
          ${r.progress!==void 0?c`<div class="progress"><div style="width:${r.progress}%"></div></div>`:u}
        </div>`)}
    </div>`:u}
    ${i.length?c`<div class="pills">
          ${i.map(r=>c`<button class="chip pill" style="--c:${dn[r.severity]}" @click=${()=>this.tap(r)} title=${r.message??""}>
              <ha-icon .icon=${r.icon}></ha-icon>${r.title}
            </button>`)}
        </div>`:u}`}static{this.styles=[w,$,x`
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
    `]}};customElements.define("home-alerts",Be);var We=class extends k{static{this.properties={...k.properties,_armed:{state:!0}}}watched(){return(this.home.actions??[]).map(e=>e.entity).filter(e=>!!e)}run(e){let t=this.home.actions[e];if(t.confirm&&this._armed!==e){v("warning"),this._armed=e,clearTimeout(this.armTimer),this.armTimer=setTimeout(()=>this._armed=void 0,3500);return}this._armed=void 0,v("success"),Wt(this.hass,t.tap)}render(){return this.hass?c`<div class="actions">
      ${(this.home.actions??[]).map((e,t)=>{let i=e.entity?this.hass.states[e.entity]?.state==="on":!1,s=this._armed===t;return c`<button class="tile ${i?"on":""} ${s?"armed":""}" @click=${()=>this.run(t)}>
          <span class="badge-icon"><ha-icon .icon=${e.icon??"mdi:play"}></ha-icon></span>
          <span class="text">
            <span class="name">${e.name}</span>
            ${s?c`<span class="sub confirm">${typeof e.confirm=="string"?e.confirm:"Tap again to run"}</span>`:u}
          </span>
        </button>`})}
    </div>`:u}static{this.styles=[w,$,x`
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
    `]}};customElements.define("home-actions",We);var Ke=class extends k{watched(){return this.rooms().flatMap(e=>[..._(e.temperature),..._(e.humidity),...e.lights??[],...e.climate??[],...L(e).media,...e.openings??[],e.light_group??""])}toggleLights(e,t){e.stopPropagation(),v("light");let i=q(this.hass.states,t),s=t.light_group??i.lights;this.hass.callService("light",i.lightsOn.length?"turn_off":"turn_on",{entity_id:s})}tile(e){let t=q(this.hass.states,e),i=Yt(t,a=>lt(this.hass.states[a])),s=[t.temperature!==void 0?`${t.temperature.toFixed(1)}\xB0`:"",t.humidity!==void 0?`${Math.round(t.humidity)}%`:""].filter(Boolean).join(" \xB7 "),r=t.lightsOn.length>0;return c`<div class="room ${r?"lit":""} ${t.open.length?"open":""}" role="button" tabindex="0" @click=${()=>(v("selection"),Ve(e))} @keydown=${a=>a.key==="Enter"&&Ve(e)}>
      <div class="top">
        <span class="r-icon"><ha-icon .icon=${e.icon}></ha-icon></span>
        <span class="flags">
          ${t.open.length?c`<span class="flag orange" title="Open"><ha-icon icon="mdi:window-open-variant"></ha-icon></span>`:u}
          ${t.media.length?c`<span class="flag purple" title=${t.mediaLabel??""}><ha-icon .icon=${t.mediaLabel==="Playing"?"mdi:play":"mdi:television"}></ha-icon></span>`:u}
          ${t.climate.length?c`<span class="flag teal" title="AC on"><ha-icon icon="mdi:air-conditioner"></ha-icon></span>`:u}
          ${t.lights.length?c`<button class="bulb" aria-label=${r?`Turn off ${e.name} lights`:`Turn on ${e.name} lights`} @click=${a=>this.toggleLights(a,e)}>
                <ha-icon .icon=${r?"mdi:lightbulb-on":"mdi:lightbulb-outline"}></ha-icon>
              </button>`:u}
        </span>
      </div>
      <div class="r-name">${e.name}</div>
      <div class="r-sub">${s||"\xA0"}</div>
      <div class="r-line">${i||(t.offline.length?`${t.offline.length} offline`:"\xA0")}</div>
    </div>`}render(){if(!this.hass)return u;let e=this.rooms(),t=Hi(e,ne(this.hass,this.home)),i=t.length>1;return c`${t.map(s=>c`${i?c`<div class="floor">${ie(this.hass,this.home,s.floor)}</div>`:u}
        <div class="rooms">${s.rooms.map(r=>this.tile(r))}</div>`)}`}static{this.styles=[w,$,x`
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
    `]}};customElements.define("home-rooms",Ke);window.customCards=window.customCards??[];window.customCards.push({type:"home-header",name:"Home: header",description:"Greeting, people, weather and agenda"},{type:"home-summary",name:"Home: summary",description:"Climate, lights, doors & windows, media at a glance"},{type:"home-alerts",name:"Home: alerts",description:"Leaks, running appliances, low batteries, offline sensors"},{type:"home-actions",name:"Home: actions",description:"Scene and script buttons"},{type:"home-rooms",name:"Home: rooms",description:"Room tiles that open a room sheet"},{type:"home-floorplan",name:"Home: floor plan",description:"Rooms coloured by temperature or humidity, with lights, AC and open windows"});var vs={up:"DPAD_UP",down:"DPAD_DOWN",left:"DPAD_LEFT",right:"DPAD_RIGHT",center:"DPAD_CENTER",back:"BACK",home:"HOME",play_pause:"MEDIA_PLAY_PAUSE",volume_up:"VOLUME_UP",volume_down:"VOLUME_DOWN",rewind:"MEDIA_REWIND",fast_forward:"MEDIA_FAST_FORWARD"},bs=new Set(["up","down","left","right","volume_up","volume_down"]),Ye=class extends k{watched(){return[this._config?.entity]}get commands(){return{...vs,...this._config?.commands??{}}}send(e){let t=this.commands[e];t&&(v("selection"),this.hass.callService("remote","send_command",{entity_id:this._config.entity,command:t}))}press(e,t){if(e.preventDefault(),e.currentTarget.setPointerCapture?.(e.pointerId),this.send(t),!bs.has(t))return;let i=s=>{this.repeat=setTimeout(()=>{this.send(t),i(150)},s)};i(450)}release(){clearTimeout(this.repeat),this.repeat=void 0}btn(e,t,i,s=""){return c`<button
      class="b ${s}"
      aria-label=${i}
      @pointerdown=${r=>this.press(r,e)}
      @pointerup=${this.release}
      @pointercancel=${this.release}
      @pointerleave=${this.release}
      @keydown=${r=>(r.key==="Enter"||r.key===" ")&&this.send(e)}
    >
      <ha-icon .icon=${t}></ha-icon>
    </button>`}disconnectedCallback(){super.disconnectedCallback(),this.release()}render(){if(!this.hass||!this._config)return u;let e=this.hass.states[this._config.entity],t=E(e);return c`<div class="remote ${t?"":"unavailable"}">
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
    </div>`}static{this.styles=[w,$,x`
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
    `]}};customElements.define("home-remote",Ye);window.customCards=window.customCards??[];window.customCards.push({type:"home-remote",name:"Home: remote",description:"Apple TV Remote-style pad for an Android TV remote entity"});var pn=24,Ge=96,it=Ge,xs={cool:["mdi:snowflake","var(--hc-blue)"],heat:["mdi:fire","var(--hc-orange)"],dry:["mdi:water-percent","var(--hc-teal)"],fan_only:["mdi:fan","var(--hc-teal)"],heat_cool:["mdi:thermostat-auto","var(--hc-teal)"],auto:["mdi:thermostat-auto","var(--hc-teal)"]},hn=(n,e)=>n==null?"":`${n.toFixed(P[e].digits)}${P[e].unit}`,Xe=class extends C{static{this.properties={hass:{attribute:!1},plan:{attribute:!1},rooms:{attribute:!1},open:{attribute:!1},_measure:{state:!0},_data:{state:!0},_at:{state:!0},_ppu:{state:!0}}}constructor(){super(),this._measure=F.value,this._at=it}connectedCallback(){super.connectedCallback(),this._measure=F.value,this.off=F.on(e=>this._measure=e)}disconnectedCallback(){super.disconnectedCallback(),this.off?.(),this.ro?.disconnect(),this.ro=void 0}updated(){let e=this.renderRoot.querySelector(".floors");!e||this.ro||(this.ro=new ResizeObserver(()=>{let t=this.plan.wall??24,i=this.plan.floors.reduce((a,l)=>a+Zt(l,t).w,0),r=(e.clientWidth-14*(this.plan.floors.length-1))/i;(!this._ppu||Math.abs(r-this._ppu)>.005)&&(this._ppu=r)}),this.ro.observe(e))}byArea(){return new Map(this.rooms.map(e=>[e.area,e]))}sensor(e,t){if(!e)return;let i=t==="temperature"?e.temperature:e.humidity;return N(this.hass.states,i)?.entity_id??_(i)[0]}shouldUpdate(e){if(e.size>1||!e.has("hass"))return!0;let t=e.get("hass");return!t||t.themes?.darkMode!==this.hass.themes?.darkMode?!0:Mt(this.plan,this.rooms).some(i=>t.states[i]!==this.hass.states[i])}willUpdate(){this.toggleAttribute("dark",!!this.hass?.themes?.darkMode);let e=this._measure;this._at===it||this.loading===e||this._data?.measure===e&&Date.now()-this._data.end<5*6e4||this.load(e)}load(e){this.loading=e;let t=this.byArea(),i=[...new Set(this.plan.floors.flatMap(s=>s.rooms.map(r=>this.sensor(t.get(r.climate??r.area),e))).filter(s=>!!s))];ct(this.hass,i,pn).then(s=>{if(this.loading=void 0,this._measure!==e)return;let r=Date.now(),a=r-pn*36e5;this._data={measure:e,series:Object.fromEntries(i.map(l=>[l,dt(s[l],a,r,Ge)])),start:a,end:r}})}value(e){let t=this.sensor(e,this._measure);if(!t)return null;if(this._at===it){let s=N(this.hass.states,t);return s?Number(s.state):null}let i=this._data;return i?.measure===this._measure?i.series[t]?.[this._at]??null:null}setMeasure(e){v("selection"),F.set(e)}when(){if(this._at===it)return"Now";let e=this._data;return e?O(this.hass,new Date(e.start+(this._at+.5)/Ge*(e.end-e.start))):"\u2026"}floor(e,t,i){let s=this.plan.wall??24,r=Zt(e,s),a=this._at===it,l=p=>a&&!!p&&this.hass.states[p]?.state==="on",o=e.rooms.map(p=>{let m=i.get(p.area),g=this.value(i.get(p.climate??p.area)),f=g!==null?Ue(Ji(g,this._measure),this._measure):`url(#nodata-${t})`;return{p,r:m,v:g,fill:f}}),d=(e.doors??[]).map(p=>Bi(p,s)),h=e.outline;return c`<figure class="floor" style="flex:${r.w} 1 0">
      <figcaption>
        <span class="fname">${e.name??""}</span>
        <span class="scale-l">1 m</span>
        <i class="ruler" style="width:${100/r.w*100}%" title="Scale: 1 metre"></i>
      </figcaption>
      <div class="box" style="aspect-ratio:${r.w} / ${r.h}">
        <svg viewBox="${r.x} ${r.y} ${r.w} ${r.h}" aria-hidden="true">
          <defs>
            <pattern id="wood-${t}" width="120" height="30" patternUnits="userSpaceOnUse">
              <path class="grain" d="M0,0H120M0,15H120M0,0V15M60,15V30"></path>
            </pattern>
            <pattern id="tile-${t}" width="40" height="40" patternUnits="userSpaceOnUse">
              <path class="grain" d="M0,0H40M0,0V40"></path>
            </pattern>
            <pattern id="deck-${t}" width="12" height="12" patternUnits="userSpaceOnUse">
              <rect width="12" height="12" class="deck-bg"></rect>
              <path class="grain" d="M0,0H12"></path>
            </pattern>
            <pattern id="nodata-${t}" width="22" height="22" patternUnits="userSpaceOnUse">
              <rect width="22" height="22" class="nodata-bg"></rect>
              <circle cx="11" cy="11" r="2.2" class="nodata-dot"></circle>
            </pattern>
            ${h?S`<mask id="walls-${t}" maskUnits="userSpaceOnUse" x=${r.x} y=${r.y} width=${r.w} height=${r.h}>
                  <rect x=${r.x} y=${r.y} width=${r.w} height=${r.h} fill="white"></rect>
                  ${[...e.rooms.map(p=>p.points),...(e.outdoor??[]).map(p=>p.points),...d,...(e.passages??[]).map(Xi)].map(p=>S`<polygon points=${z(p)} fill="black"></polygon>`)}
                </mask>`:u}
            <marker id="arrow-${t}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M1,1L9,5L1,9" class="arrowhead"></path>
            </marker>
          </defs>
          ${h?S`<polygon class="base" points=${z(h)}></polygon>`:S`<g class="walls-stroke">${e.rooms.map(p=>S`<polygon points=${z(p.points)} style="stroke-width:${s*2}px"></polygon>`)}</g>`}
          ${(e.outdoor??[]).map(p=>S`<polygon class="outdoor" points=${z(p.points)} style="fill:url(#deck-${t})"></polygon>`)}
          ${o.map(p=>S`<polygon
              class="room"
              points=${z(p.p.points)}
              style="fill:${p.fill}"
              @click=${()=>p.r&&(v("selection"),this.open(p.r))}
            ></polygon>`)}
          ${e.rooms.filter(p=>p.material!=="none").map(p=>S`<polygon class="material" points=${z(p.points)} style="fill:url(#${p.material??"wood"}-${t})"></polygon>`)}
          ${(e.stairs??[]).map(p=>{let[m,g,f,b]=p.rect,M=Gi(p);return S`<g class="stairs ${p.above?"above":""}">
              <rect x=${m} y=${g} width=${f-m} height=${b-g}></rect>
              ${Yi(p).map(([y,Rt,Ot,ft])=>S`<line x1=${y} y1=${Rt} x2=${Ot} y2=${ft}></line>`)}
              ${p.arrow??!p.above?S`<polyline class="walk" points=${z(M)} marker-end="url(#arrow-${t})"></polyline>`:u}
            </g>`})}
          ${h?S`<polygon class="wall" points=${z(h)} mask="url(#walls-${t})"></polygon>`:u}
          ${(e.windows??[]).map(p=>{let[m,g,f,b]=p.line;return S`<g class="window ${l(p.entity)?"open":""}">
              <polygon points=${z(Ki(p,s))}></polygon>
              <line x1=${m} y1=${g} x2=${f} y2=${b}></line>
            </g>`})}
          ${(e.doors??[]).map((p,m)=>{let{leaf:g,arc:f}=Wi(p);return S`<g class="door ${l(p.entity)?"open":""}">
              <polygon class="sill" points=${z(d[m])}></polygon>
              <path class="arc" d=${f}></path>
              <path class="leaf" d=${g}></path>
            </g>`})}
        </svg>
        ${o.map(p=>this.label(p.p,p.r,p.v,r,p.v!==null?p.fill:"var(--plan-empty)"))}
      </div>
    </figure>`}label(e,t,i,s,r){if(!t)return u;let[a,l]=Vi(e),d=this._at===it?q(this.hass.states,t):void 0,h=[];d?.lightsOn.length&&h.push(["mdi:lightbulb-on","var(--hc-yellow)","Lights on"]);for(let ft of d?.climate??[]){let Ht=this.hass.states[ft]?.state??"",[oe,Vn]=xs[Ht]??["mdi:air-conditioner","var(--hc-teal)"];h.push([oe,Vn,`AC ${Ht.replace("_"," ")}`])}d?.open.length&&h.push(["mdi:window-open-variant","var(--hc-orange)",`${d.open.length} open`]);let p=hn(i,this._measure),m=Ct(e.points),g=this._ppu??1,f=m.w*g-8,b=m.h*g,M=p.length*8.6>f,y=p.length*(M?6.9:8.6);for(;h.length&&y+h.length*16>f;)h.pop();let Rt=t.name??"",Ot=!Fi(e)&&Rt.length*6.4+4<=f&&b>=(p?46:22);return!p&&!h.length&&!Ot?u:c`<div class="label ${M?"compact":""}" style="left:${(a-s.x)/s.w*100}%;top:${(l-s.y)/s.h*100}%;--halo:${r}">
      ${Ot?c`<span class="name">${Rt}</span>`:u}
      <span class="line">
        ${p?c`<span class="value">${p}</span>`:u}
        ${h.map(([ft,Ht,oe])=>c`<ha-icon .icon=${ft} style="color:${Ht}" title=${oe}></ha-icon>`)}
      </span>
    </div>`}legend(){let e=this._measure,t=Et[e],i=Qi(e),s=P[e].unit,r=a=>`${Number.isInteger(a)?a:a.toFixed(1)}${s}`;return c`<div class="legend" aria-hidden="true">
      <div class="scale">
        ${[-3,-2,-1,0,1,2,3].map(a=>c`<span class="cell ${a===0?"mid":""}" style="background:${Ue(a,e)}"></span>`)}
      </div>
      <div class="ticks">
        ${i.map((a,l)=>c`<span style="left:${(l+1)/7*100}%">${r(a)}</span>`)}
      </div>
      <div class="ends"><span>${t.low}</span><span>Comfort ${t.comfort[0]}–${t.comfort[1]}${s}</span><span>${t.high}</span></div>
      <div class="keys">
        <span><i class="sw nodata"></i>No sensor</span>
        <span><i class="sw outdoor"></i>Outdoor</span>
        <span><i class="sw open"></i>Open</span>
      </div>
    </div>`}aria(e){let t=this.plan.floors.flatMap(i=>i.rooms.map(s=>{let r=e.get(s.area),a=hn(this.value(e.get(s.climate??s.area)),this._measure);return r&&a?`${r.name} ${a}`:""}).filter(Boolean));return`${P[this._measure].label} by room, ${this.when()}: ${t.join(", ")}`}render(){if(!this.plan?.floors?.length||!this.hass)return u;let e=this.byArea(),t=this.plan.floors.flatMap(i=>i.rooms.map(s=>e.get(s.area)).filter(s=>!!s));return c`
      <div class="bar">
        <div class="seg" role="tablist">
          ${["temperature","humidity"].map(i=>c`<button role="tab" aria-selected=${i===this._measure?"true":"false"} class=${i===this._measure?"sel":""} @click=${()=>this.setMeasure(i)}>
              ${P[i].label}
            </button>`)}
        </div>
        <span class="when">${this.when()}</span>
      </div>
      <div class="floors" role="img" aria-label=${this.aria(e)}>${this.plan.floors.map((i,s)=>this.floor(i,s,e))}</div>
      <div class="time">
        <input
          type="range"
          min="0"
          max=${it}
          .value=${String(this._at)}
          aria-label="Time"
          aria-valuetext=${this.when()}
          @input=${i=>this._at=Number(i.target.value)}
        />
        <div class="axis"><span>24 h ago</span><span>12 h</span><span>Now</span></div>
      </div>
      ${this.legend()}
      <div class="sr">
        ${t.map(i=>c`<button @click=${()=>this.open(i)}>${i.name}</button>`)}
      </div>
    `}static{this.styles=[w,$,x`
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
    `]}};customElements.define("hc-floorplan",Xe);var Je=class extends k{watched(){return Mt(this.home.plan,this.rooms())}render(){if(!this.hass)return u;if(!this.home.plan?.floors?.length)return c`<div class="empty">Add <code>plan:</code> to <code>home_cards</code> to draw the floor plan.</div>`;let e=this._config?.max_height??520,t=this.home.plan.wall??24,i=this.home.plan.floors.map(r=>Zt(r,t)),s=i.reduce((r,a)=>r+a.w,0)/Math.max(...i.map(r=>r.h));return c`<div class="card" style="--plan-max-width:${Math.round(e*s)}px">
      <hc-floorplan .hass=${this.hass} .plan=${this.home.plan} .rooms=${this.rooms()} .open=${r=>T.open(ee(r))}></hc-floorplan>
    </div>`}static{this.styles=[w,$,x`
      .card {
        border-radius: var(--hc-radius);
        background: var(--hc-tile);
        padding: 8px 16px 14px;
      }
      .empty {
        padding: 16px;
        color: var(--hc-text-2);
      }
    `]}};customElements.define("home-floorplan",Je);function gn(n){let e=n.prefix??"dishwasher";return{operation:`sensor.${e}_operation_state`,door:`sensor.${e}_door`,selected:`select.${e}_selected_program`,active:`select.${e}_active_program`,progress:`sensor.${e}_program_progress`,finish:`sensor.${e}_remaining_program_time`,remote_start:`binary_sensor.${e}_remote_start`,connectivity:`binary_sensor.${e}_connectivity`,salt:`sensor.${e}_salt_nearly_empty`,rinse_aid:`sensor.${e}_rinse_aid_nearly_empty`,stop:`button.${e}_stop_programme`,start_in:`number.${e}_start_in_relative`,...n.entities}}var ys={intensiv:"Intensive",kurz:"Short",glas:"Glass",night_wash:"Night",pre_rinse:"Pre-rinse",machine_care:"Machine care",quick:"Quick",eco:"Eco",auto:"Auto"};function ws(n){let e=n.replace(/^.*_program_/,""),t=/^(.*?)_(\d+)$/.exec(e),i=t?t[1]:e,s=t?Number(t[2]):void 0,r=ys[i]??i.replace(/_/g," ").replace(/^./,l=>l.toUpperCase()),a=s!==void 0&&s>=30?`${s}\xB0`:void 0;return{name:r,detail:a}}function Qe(n,e=[]){return(n.programs?.length?n.programs:e).map(i=>{let s=typeof i=="string"?{program:i}:i,r=ws(s.program);return{program:s.program,name:s.name??r.name,detail:s.detail??r.detail}})}var $s=n=>n?.state==="on",un=n=>n?.state==="present"||n?.state==="confirmed";function mn(n){if(!n||n.state==="unavailable"||n.state==="unknown")return;let e=new Date(n.state);return Number.isNaN(e.getTime())?void 0:e}function fn(n,e,t){let i=n[e.operation],r=n[e.door]?.state==="open",a=[un(n[e.salt])&&"Salt nearly empty",un(n[e.rinse_aid])&&"Rinse aid nearly empty"].filter(g=>!!g),l=n[e.connectivity],o={doorOpen:r,warnings:a,since:i?new Date(i.last_changed):void 0},d=n[e.active]?.state,h=d&&d!=="unknown"&&d!=="unavailable"?d:void 0;if(!i||i.state==="unavailable"||l&&l.state==="off")return{...o,phase:"offline",startable:!1};switch(i.state){case"run":case"pause":case"actionrequired":{let g=Number(n[e.progress]?.state),f=Number.isFinite(g)?Math.max(0,Math.min(100,g)):void 0,b=i.state==="run"?"running":i.state==="pause"?"paused":"attention";return{...o,phase:b,startable:!1,progress:f,frac:f!==void 0?f/100:void 0,endsAt:mn(n[e.finish]),activeProgram:h}}case"delayedstart":{let g=n[e.start_in],f=Number(g?.state),b=g&&Number.isFinite(f)&&f>0?new Date(new Date(g.last_updated).getTime()+f*1e3):void 0,M=new Date(i.last_changed).getTime(),y=b&&b.getTime()>M?Math.max(0,Math.min(1,(t.getTime()-M)/(b.getTime()-M))):void 0;return{...o,phase:"scheduled",startable:!1,startAt:b,frac:y,endsAt:mn(n[e.finish]),activeProgram:h}}case"error":case"aborting":return{...o,phase:"error",startable:!1}}let p=i.state==="finished"?"finished":"idle",m;return r?m="Close the door to start":n[e.remote_start]&&!$s(n[e.remote_start])&&(m="Turn on Remote Start on the dishwasher"),{...o,phase:p,startable:!0,blocked:m}}function vn(n){let e=new Date(n);return e.setHours(24,0,0,0),Math.round((e.getTime()-n.getTime())/1e3)}function bn(n){let e=Math.max(0,Math.round(n/6e4));return e<60?`${e} min`:`${Math.floor(e/60)} h ${String(e%60).padStart(2,"0")}`}function xn(n){let e=Math.max(0,Math.ceil(n/6e4));return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`}var Ze=40,yn=2*Math.PI*Ze,ti=class extends k{static{this.properties={...k.properties,_pick:{state:!0},_busy:{state:!0},_error:{state:!0},_confirm:{state:!0}}}get cfg(){return this._config}get ids(){return gn(this.cfg)}watched(){return Object.values(this.ids)}connectedCallback(){super.connectedCallback(),this.tick=setInterval(()=>this.requestUpdate(),3e4)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.tick),clearTimeout(this.confirmTimer)}list(){return Qe(this.cfg,this.hass.states[this.ids.selected]?.attributes.options??[])}picked(e){let t=this.hass.states[this.ids.selected]?.state;return e.find(i=>i.program===this._pick)??e.find(i=>i.program===t)??e[0]}label(e){if(!e)return"";let t=Qe({programs:[e]})[0],i=this.list().find(s=>s.program===e)??t;return[i.name,i.detail].filter(Boolean).join(" ")}deviceId(){return this.cfg.device_id??this.hass.entities?.[this.ids.operation]?.device_id??void 0}async start(e,t){let i=this.deviceId();if(!i){this._error="Can't find the dishwasher's device";return}v("success"),this._busy=e,this._error=void 0;let s={device_id:i,affects_to:"active_program",program:t};e==="midnight"&&(s.b_s_h_common_option_start_in_relative=vn(new Date));try{await this.hass.callService("home_connect","set_program_and_options",s)}catch(r){v("failure"),this._error=`Couldn't start: ${r?.message??r}`}finally{this._busy=void 0}}async stop(){if(!this._confirm){v("warning"),this._confirm=!0,clearTimeout(this.confirmTimer),this.confirmTimer=setTimeout(()=>this._confirm=!1,3e3);return}this._confirm=!1,this._busy="stop",this._error=void 0;try{await this.hass.callService("button","press",{entity_id:this.ids.stop})}catch(e){this._error=`Couldn't stop: ${e?.message??e}`}finally{this._busy=void 0}}ring(e,t){let i=Date.now(),s=(o,d)=>S`<circle class="arc ${d}" cx="46" cy="46" r=${Ze} stroke-dasharray="${Math.max(.001,o)*yn} ${yn}" transform="rotate(-90 46 46)"></circle>`,r="track",a=u,l=c``;switch(e.phase){case"offline":l=c`<ha-icon class="dim" icon="mdi:wifi-off"></ha-icon>`;break;case"error":r="track bad",l=c`<ha-icon class="bad" icon="mdi:alert-circle-outline"></ha-icon>`;break;case"scheduled":a=s(e.frac??0,"night"),l=e.startAt?c`<b>${xn(e.startAt.getTime()-i)}</b><small>to start</small>`:c`<ha-icon class="night" icon="mdi:weather-night"></ha-icon>`;break;case"running":case"paused":case"attention":a=s(e.frac??0,e.phase==="attention"?"warn":"run"),l=e.progress!==void 0?c`<b>${Math.round(e.progress)}%</b><small>${e.endsAt?`${bn(e.endsAt.getTime()-i)} left`:e.phase==="paused"?"paused":""}</small>`:c`<ha-icon icon="mdi:dishwasher"></ha-icon>`;break;case"finished":if(!e.doorOpen){r="track ok",l=c`<ha-icon class="ok" icon="mdi:check"></ha-icon>`;break}default:e.doorOpen?(r="track warn",l=c`<ha-icon class="warn" icon="mdi:door-open"></ha-icon>`):t&&(l=c`<b class=${t.name.length>6?"long":""}>${t.name}</b>${t.detail?c`<small>${t.detail}</small>`:u}`)}return c`<div class="ring">
      <svg viewBox="0 0 92 92" aria-hidden="true"><circle class=${r} cx="46" cy="46" r=${Ze}></circle>${a}</svg>
      <div class="mid">${l}</div>
    </div>`}status(e){let t=s=>s?O(this.hass,s):"",i=this.label(e.activeProgram);switch(e.phase){case"offline":return{text:"Offline",cls:"dim"};case"error":return{text:"Error \xB7 check the dishwasher",cls:"bad"};case"scheduled":return{text:[i,e.startAt?`at ${t(e.startAt)}`:"starts later"].filter(Boolean).join(" "),cls:"night",more:e.endsAt?`Ends ${t(e.endsAt)}`:void 0};case"running":case"paused":case"attention":return{text:[i,e.endsAt?`ends ${t(e.endsAt)}`:""].filter(Boolean).join(" \xB7 ")||"Running",cls:e.phase==="attention"?"warn":void 0,more:e.phase==="paused"?"Paused":e.phase==="attention"?"Needs attention":"Door locked"};case"finished":return e.doorOpen?{text:"Door open",cls:"warn"}:{text:`Finished at ${t(e.since)}`,cls:"ok",more:"Open the door to let it dry"};default:return e.doorOpen?{text:"Door open",cls:"warn"}:{text:"Ready \xB7 Door closed"}}}render(){if(!this.hass||!this._config)return u;let e=fn(this.hass.states,this.ids,new Date),t=this.list(),i=this.picked(t),s=this.status(e),r=this.cfg.name??"Dishwasher",a=!!this._busy,l=!!e.blocked||a||!i;return c`<div class="card">
      <div class="top">
        ${this.ring(e,i)}
        <div class="info">
          <div class="t">${r}</div>
          <div class="s ${s.cls??""}">${s.text}</div>
          ${s.more?c`<div class="s">${s.more}</div>`:u}
          ${e.phase==="offline"?u:e.warnings.map(o=>c`<div class="s warn">${o}</div>`)}
        </div>
      </div>
      ${e.startable?c`<div class="pick" role="radiogroup" aria-label="Programme" style="grid-template-columns:repeat(${Math.min(t.length,3)},minmax(0,1fr))">
              ${t.map(o=>c`<button
                  role="radio"
                  aria-checked=${o===i?"true":"false"}
                  class=${o===i?"sel":""}
                  @click=${()=>{v("selection"),this._pick=o.program}}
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
            ${e.blocked?c`<div class="why"><ha-icon icon="mdi:alert-circle-outline"></ha-icon>${e.blocked}</div>`:u}`:e.phase==="scheduled"||e.phase==="running"||e.phase==="paused"||e.phase==="attention"?c`<button class="b stop ${this._confirm?"confirm":""}" ?disabled=${a} @click=${this.stop}>
              ${this._confirm?e.phase==="scheduled"?"Tap again to cancel":"Tap again to stop":e.phase==="scheduled"?"Cancel":"Stop"}
            </button>`:u}
      ${this._error?c`<div class="why bad">${this._error}</div>`:u}
    </div>`}getCardSize(){return 4}static{this.styles=[w,$,x`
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
    `]}};customElements.define("home-dishwasher",ti);window.customCards=window.customCards??[];window.customCards.push({type:"home-dishwasher",name:"Home: dishwasher",description:"Home Connect dishwasher: your few programmes, start now or at midnight, door-aware"});var wn={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},$n=n=>(...e)=>({_$litDirective$:n,values:e}),se=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,i){this._$Ct=e,this._$AM=t,this._$Ci=i}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}};var{I:_s}=Si,_n=n=>n;var kn=()=>document.createComment(""),mt=(n,e,t)=>{let i=n._$AA.parentNode,s=e===void 0?n._$AB:e._$AA;if(t===void 0){let r=i.insertBefore(kn(),s),a=i.insertBefore(kn(),s);t=new _s(r,a,n,n.options)}else{let r=t._$AB.nextSibling,a=t._$AM,l=a!==n;if(l){let o;t._$AQ?.(n),t._$AM=n,t._$AP!==void 0&&(o=n._$AU)!==a._$AU&&t._$AP(o)}if(r!==s||l){let o=t._$AA;for(;o!==r;){let d=_n(o).nextSibling;_n(i).insertBefore(o,s),o=d}}}return t},W=(n,e,t=n)=>(n._$AI(e,t),n),ks={},Sn=(n,e=ks)=>n._$AH=e,Cn=n=>n._$AH,re=n=>{n._$AR(),n._$AA.remove()};var En=(n,e,t)=>{let i=new Map;for(let s=e;s<=t;s++)i.set(n[s],s);return i},nt=$n(class extends se{constructor(n){if(super(n),n.type!==wn.CHILD)throw Error("repeat() can only be used in text expressions")}dt(n,e,t){let i;t===void 0?t=e:e!==void 0&&(i=e);let s=[],r=[],a=0;for(let l of n)s[a]=i?i(l,a):a,r[a]=t(l,a),a++;return{values:r,keys:s}}render(n,e,t){return this.dt(n,e,t).values}update(n,[e,t,i]){let s=Cn(n),{values:r,keys:a}=this.dt(e,t,i);if(!Array.isArray(s))return this.ut=a,r;let l=this.ut??=[],o=[],d,h,p=0,m=s.length-1,g=0,f=r.length-1;for(;p<=m&&g<=f;)if(s[p]===null)p++;else if(s[m]===null)m--;else if(l[p]===a[g])o[g]=W(s[p],r[g]),p++,g++;else if(l[m]===a[f])o[f]=W(s[m],r[f]),m--,f--;else if(l[p]===a[f])o[f]=W(s[p],r[f]),mt(n,o[f+1],s[p]),p++,f--;else if(l[m]===a[g])o[g]=W(s[m],r[g]),mt(n,s[p],s[m]),m--,g++;else if(d===void 0&&(d=En(a,g,f),h=En(l,p,m)),d.has(l[p]))if(d.has(l[m])){let b=h.get(a[g]),M=b!==void 0?s[b]:null;if(M===null){let y=mt(n,s[p]);W(y,r[g]),o[g]=y}else o[g]=W(M,r[g]),mt(n,s[p],M),s[b]=null;g++}else re(s[m]),m--;else re(s[p]),p++;for(;g<=f;){let b=mt(n,o[f+1]);W(b,r[g]),o[g++]=b}for(;p<=m;){let b=s[p++];b!==null&&re(b)}return this.ut=a,Sn(n,o),V}});function gt(n){return n.toLowerCase().replace(/đ/g,"d").normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9]+/g," ").trim()}function Mn(n,e){let t=gt(e);if(!t)return!0;if(/^\d+$/.test(t))return String(n.n)===t||gt(n.title).includes(t);let i=gt(n.title).split(" ");return t.split(" ").every(s=>i.some(r=>r.startsWith(s)))}function Ss(n){if(n.length<2)return"";let e=n[0].indexOf(" - ");if(e<0)return"";let t=n[0].slice(0,e+3);return n.every(i=>i.startsWith(t))?t:""}var Cs=[80,160,256,512,1024];function Es(n){return Cs.find(e=>e>=n)??0}function st(n,e={},t){if(!n)return;let i=n;for(let[s,r]of Object.entries(e))if(i.startsWith(s)){i=r.replace(/\/$/,"")+i.slice(s.replace(/\/$/,"").length);break}return t&&/[?&]size=\d+/.test(i)&&(i=i.replace(/([?&]size=)\d+/,`$1${Es(t)}`)),i}function An(n,e){let t=n.filter(s=>s.can_play!==!1&&s.media_content_id),i=e.strip_prefix??Ss(t.map(s=>s.title));return t.map((s,r)=>({id:s.media_content_id,n:r+1,title:i&&s.title.startsWith(i)?s.title.slice(i.length):s.title,image:st(e.covers?.[s.media_content_id]||s.thumbnail,e.image_rewrite)}))}function At(n,e){return n.filter(t=>t.status==="needs_action"&&t.description&&e.has(t.description)).map(t=>({item:t,story:e.get(t.description)}))}function Pn(n,e,t){let i=n.filter(r=>r!==e),s=Math.max(0,Math.min(t,i.length));return s===0?void 0:i[s-1]}function Tn(n,e,t=Date.now()){if(!n)return{active:!1,playing:!1};let i=n.attributes,s=i.media_content_id?e.get(i.media_content_id):void 0,r=!!s&&["playing","paused","buffering"].includes(n.state),a=r&&n.state!=="paused",l=typeof i.media_position=="number"?i.media_position:void 0;l!==void 0&&a&&i.media_position_updated_at&&(l+=Math.max(0,(t-new Date(i.media_position_updated_at).getTime())/1e3));let o=typeof i.media_duration=="number"?i.media_duration:void 0;return l!==void 0&&o&&(l=Math.min(l,o)),{active:r,playing:a,story:s,position:l,duration:o,volume:typeof i.volume_level=="number"?i.volume_level:void 0}}function ei(n){let e=Math.max(0,Math.round(n));return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`}var ii="home-stories-view",ni=class extends k{constructor(){super();this.loading=!1;this._items=[],this._q="",this._view=localStorage.getItem(ii)||"list",this._adding=!1,this._busy=!1,this._confirmClear=!1}static{this.properties={...k.properties,_stories:{state:!0},_items:{state:!0},_q:{state:!0},_view:{state:!0},_adding:{state:!0},_error:{state:!0},_drag:{state:!0},_busy:{state:!0},_confirmClear:{state:!0}}}get cfg(){return this._config}setConfig(t){for(let i of["entity","todo","album"])if(!t[i])throw new Error(`home-stories needs \`${i}\``);super.setConfig(t),t.view&&!localStorage.getItem(ii)&&(this._view=t.view)}watched(){return[this.cfg.entity,this.cfg.todo]}connectedCallback(){super.connectedCallback(),this.tick=setInterval(()=>{this.player().playing&&this.requestUpdate()},1e3),this.hass&&this.subscribe()}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.tick),clearTimeout(this.syncTimer),clearTimeout(this.confirmTimer),this.unsub?.then(t=>t()).catch(()=>{}),this.unsub=void 0}updated(t){super.updated?.(t),t.has("hass")&&this.hass&&(this.subscribe(),!this._stories&&!this.loading&&this.load())}subscribe(){this.unsub||!this.hass||(this.unsub=this.hass.connection.subscribeMessage(t=>this._items=t.items??[],{type:"todo/item/subscribe",entity_id:this.cfg.todo}),this.unsub.catch(t=>{this._error=`Can't read ${this.cfg.todo}: ${t?.message??t}`,this.unsub=void 0}))}async load(){this.loading=!0;try{let t=await this.hass.callWS({type:"media_player/browse_media",entity_id:this.cfg.entity,media_content_id:this.cfg.album,media_content_type:"album"});this._stories=An(t.children??[],this.cfg),this._error=void 0}catch(t){this._error=`Can't load the stories: ${t?.message??t}`}finally{this.loading=!1}}byId(){return new Map((this._stories??[]).map(t=>[t.id,t]))}player(){return Tn(this.hass?.states[this.cfg.entity],this.byId())}img(t,i){return st(t?.image,this.cfg.image_rewrite,i)}async call(t,i){try{this._error=void 0,await t()}catch(s){v("failure"),this._error=`Couldn't ${i}: ${s?.message??s}`}}changed(){this.player().active&&(clearTimeout(this.syncTimer),this.syncTimer=setTimeout(()=>this.call(()=>this.hass.callService("script","turn_on",{entity_id:this.cfg.sync_script??"script.story_time_sync"}),"update the queue"),1200))}async toggle(t){let i=At(this._items,this.byId()).filter(s=>s.story.id===t.id);if(v("selection"),i.length){let s=i.map(r=>r.item.uid);this._items=this._items.filter(r=>!s.includes(r.uid)),await this.call(()=>this.hass.callService("todo","remove_item",{entity_id:this.cfg.todo,item:s}),"remove it")}else{let s={uid:`tmp-${t.id}`,summary:t.title,description:t.id,status:"needs_action"};this._items=[...this._items,s],await this.call(()=>this.hass.callService("todo","add_item",{entity_id:this.cfg.todo,item:t.title,description:t.id}),"add it")}this.changed()}onSearchKey(t,i){if(t.key!=="Enter"||t.isComposing)return;if(t.preventDefault(),!this._q.trim()||i.length!==1){t.target.blur();return}At(this._items,this.byId()).some(r=>r.story.id===i[0].id)||this.toggle(i[0]),this._q=""}searchInput(){return this.shadowRoot?.querySelector(".search input")??null}typing(){let t=this.searchInput();return!!t&&this.shadowRoot?.activeElement===t}selectQuery(){let t=this.searchInput();t?.value&&setTimeout(()=>t.setSelectionRange(0,t.value.length),30)}async pick(t){let i=this.typing();await this.toggle(t),i&&this.selectQuery()}touchStart(t){let i=t.touches[0];this.tapFrom=i?{x:i.clientX,y:i.clientY}:void 0}touchEnd(t,i){let s=t.changedTouches[0];!this.typing()||!s||!this.tapFrom||Math.hypot(s.clientX-this.tapFrom.x,s.clientY-this.tapFrom.y)>10||(t.preventDefault(),i())}keepFocus(t){this.typing()&&t.preventDefault()}clearSearch(){this._q="",this.searchInput()?.focus()}async removeItem(t){v("selection"),this._items=this._items.filter(i=>i.uid!==t),await this.call(()=>this.hass.callService("todo","remove_item",{entity_id:this.cfg.todo,item:t}),"remove it"),this.changed()}async clear(){let t=At(this._items,this.byId()).map(i=>i.item.uid);if(t.length){if(!this._confirmClear){v("warning"),this._confirmClear=!0,clearTimeout(this.confirmTimer),this.confirmTimer=setTimeout(()=>this._confirmClear=!1,3e3);return}clearTimeout(this.confirmTimer),this._confirmClear=!1,v("success"),this._items=this._items.filter(i=>!t.includes(i.uid)),await this.call(()=>this.hass.callService("todo","remove_item",{entity_id:this.cfg.todo,item:t}),"clear the list"),this.changed()}}async play(){v("success"),this._busy=!0,await this.call(()=>this.hass.callService("script","turn_on",{entity_id:this.cfg.play_script??"script.story_time_play",variables:{volume:this.cfg.volume??.2}}),"start the stories"),this._q="",setTimeout(()=>this._busy=!1,4e3)}media(t,i={}){return v("light"),this.call(()=>this.hass.callService("media_player",t,{entity_id:this.cfg.entity,...i}),"control the speaker")}dragStart(t,i,s){let r=t.currentTarget.closest(".qrow");r&&(t.currentTarget.setPointerCapture(t.pointerId),this._drag={uid:i,from:s,to:s,y0:t.clientY,h:r.getBoundingClientRect().height+6},v("selection"))}dragMove(t,i){let s=this._drag;if(!s)return;let r=Math.max(0,Math.min(i-1,s.from+Math.round((t.clientY-s.y0)/s.h)));r!==s.to&&(v("selection"),this._drag={...s,to:r})}async dragEnd(t){let i=this._drag;if(this._drag=void 0,!i||i.to===i.from)return;let s=Pn(t,i.uid,i.to),r=[...t];r.splice(i.from,1),r.splice(i.to,0,i.uid);let a=new Map(this._items.map(l=>[l.uid,l]));this._items=[...r.map(l=>a.get(l)),...this._items.filter(l=>!t.includes(l.uid))],await this.call(()=>this.hass.callWS({type:"todo/item/move",entity_id:this.cfg.todo,uid:i.uid,...s?{previous_uid:s}:{}}),"move it"),this.changed()}setView(t){v("selection"),this._view=t,localStorage.setItem(ii,t)}render(){if(!this.hass)return u;let t=this.player(),i=At(this._items,this.byId()),s=new Map;i.forEach((o,d)=>s.has(o.story.id)||s.set(o.story.id,d+1));let r=!t.active||this._adding,a=Math.round((this.cfg.volume??.2)*100),l=this.hass.states[this.cfg.entity]?.attributes.friendly_name??"Speaker";return c`
      <div class="card ${r?"":"notray"} ${this.cfg.full_page?"page":""}">
        <div class="hdr">
          <div class="htext">
            <h2>${this.cfg.title??"Story time"}</h2>
            <div class="sub"><span class="dot ${t.playing?"on":""}"></span>${l} · ${t.active?t.playing?"playing":"paused":`plays at ${a}% volume`}</div>
          </div>
          ${r?c`<div class="seg" role="tablist">
                <button class=${this._view==="list"?"sel":""} @click=${()=>this.setView("list")} title="List" aria-label="List"><ha-icon icon="mdi:format-list-bulleted"></ha-icon></button>
                <button class=${this._view==="tiles"?"sel":""} @click=${()=>this.setView("tiles")} title="Covers" aria-label="Covers"><ha-icon icon="mdi:view-grid"></ha-icon></button>
              </div>`:u}
        </div>
        ${this._error?c`<div class="err"><ha-icon icon="mdi:alert-circle-outline"></ha-icon>${this._error}</div>`:u}
        ${t.active?this.nowPlaying(t,i.length):u}
        ${t.active&&!this._adding?this.upNext(i,!0):u}
        ${r?this.picker(s):u}
        ${r?this.tray(i,t.active):u}
      </div>
    `}nowPlaying(t,i){let s=t.story,r=t.duration&&t.position!==void 0?Math.min(1,t.position/t.duration):0,a=this.img(s,300);return c`
      <div class="np" style=${a?`--art:url("${a}")`:""}>
        <div class="npbg"></div>
        <div class="nprow">
          ${a?c`<img class="npart" src=${a} alt="" />`:c`<div class="npart ph">${s.title[0]}</div>`}
          <div class="nptext">
            <div class="lbl">Now playing · ${s.n}</div>
            <div class="nt">${s.title}</div>
            <div class="ns">${i?`${i} more after this`:"The speaker stops after this one"}</div>
          </div>
        </div>
        <div class="prog"><i style="width:${r*100}%"></i></div>
        <div class="times"><span>${t.position!==void 0?ei(t.position):""}</span><span>${t.duration&&t.position!==void 0?`\u2212${ei(t.duration-t.position)}`:""}</span></div>
        <div class="ctl">
          <button @click=${()=>this.media("media_previous_track")} aria-label="Previous"><ha-icon icon="mdi:skip-previous"></ha-icon></button>
          <button class="pp" @click=${()=>this.media("media_play_pause")} aria-label=${t.playing?"Pause":"Play"}><ha-icon .icon=${t.playing?"mdi:pause":"mdi:play"}></ha-icon></button>
          <button @click=${()=>this.media("media_next_track")} aria-label="Next" ?disabled=${!i}><ha-icon icon="mdi:skip-next"></ha-icon></button>
        </div>
        <div class="vol">
          <ha-icon icon="mdi:volume-low"></ha-icon>
          <input
            type="range"
            min="0"
            max="100"
            .value=${String(Math.round((t.volume??0)*100))}
            @change=${l=>this.media("volume_set",{volume_level:Number(l.target.value)/100})}
            aria-label="Volume"
          />
          <ha-icon icon="mdi:volume-high"></ha-icon>
        </div>
      </div>
    `}upNext(t,i){return c`
      <div class="sec">${i?"Up next":"Tonight"}${t.length>1?c` · <span>drag to reorder</span>`:u}</div>
      ${this.queueRows(t)}
      <button class="addbtn" @click=${()=>(this._adding=!0,v("selection"))}><ha-icon icon="mdi:plus"></ha-icon>Add a story</button>
      <div class="end"><ha-icon icon="mdi:weather-night"></ha-icon>${t.length?`Plays ${t.length} more, then the speaker stops`:"The speaker stops after this story"}</div>
    `}queueRows(t){if(!t.length)return u;let i=t.map(a=>a.item.uid),s=this._drag,r=t;if(s){r=[...t];let[a]=r.splice(s.from,1);r.splice(s.to,0,a)}return c`<div class="q">
      ${nt(r,a=>a.item.uid,(a,l)=>c`<div class="qrow ${s?.uid===a.item.uid?"dragging":""}">
          <span
            class="handle"
            @pointerdown=${o=>this.dragStart(o,a.item.uid,t.indexOf(a))}
            @pointermove=${o=>this.dragMove(o,t.length)}
            @pointerup=${()=>this.dragEnd(i)}
            @pointercancel=${()=>this._drag=void 0}
            ><ha-icon icon="mdi:drag-horizontal-variant"></ha-icon
          ></span>
          <span class="qn">${l+1}</span>
          ${this.img(a.story,96)?c`<img class="qart" src=${this.img(a.story,96)} alt="" loading="lazy" />`:u}
          <span class="qt">${a.story.title}</span>
          <button class="x" @click=${()=>this.removeItem(a.item.uid)} aria-label="Remove"><ha-icon icon="mdi:close"></ha-icon></button>
        </div>`)}
    </div>`}picker(t){if(!this._stories)return c`<div class="loading">${this._error?"":"Loading stories\u2026"}</div>`;let i=this._stories.filter(r=>Mn(r,this._q)),s=r=>t.has(r.id)?c`<span class="pos">${t.get(r.id)}</span>`:c`<span class="add"><ha-icon icon="mdi:plus"></ha-icon></span>`;return c`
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
            </button>`:u}
      </label>
      ${i.length?u:c`<div class="loading">No story matches “${this._q}”</div>`}
      ${this._view==="tiles"?c`<div class="tiles">
            ${nt(i,r=>r.id,r=>c`<button
                class="st ${t.has(r.id)?"on":""}"
                @mousedown=${a=>this.keepFocus(a)}
                @touchstart=${a=>this.touchStart(a)}
                @touchend=${a=>this.touchEnd(a,()=>{this.pick(r)})}
                @click=${()=>this.pick(r)}
              >
                <span class="poster">${this.img(r,300)?c`<img src=${this.img(r,300)} alt="" loading="lazy" />`:c`<span class="ph">${r.title[0]}</span>`}</span>
                <span class="stt">${r.title}</span>
                ${t.has(r.id)?c`<span class="pos big">${t.get(r.id)}</span>`:u}
              </button>`)}
          </div>`:c`<div class="list">
            ${nt(i,r=>r.id,r=>c`<button
                class="row ${t.has(r.id)?"on":""}"
                @mousedown=${a=>this.keepFocus(a)}
                @touchstart=${a=>this.touchStart(a)}
                @touchend=${a=>this.touchEnd(a,()=>{this.pick(r)})}
                @click=${()=>this.pick(r)}
              >
                <span class="num">${r.n}</span>
                ${this.img(r,96)?c`<img class="thumb" src=${this.img(r,96)} alt="" loading="lazy" />`:u}
                <span class="t">${r.title}</span>
                ${s(r)}
              </button>`)}
          </div>`}
    `}tray(t,i){return c`
      <div class="tray">
        <div class="trow">
          <div class="tinfo">
            <div class="a">${i?"Up next":"Tonight"} · ${t.length?`${t.length} ${t.length===1?"story":"stories"}`:"none yet"}</div>
            <div class="b">${t.length?i?"Added after the current story":"In this order, then the speaker stops":"Tap stories in the order they want"}</div>
          </div>
          ${t.length&&!i?c`<button class="clear ${this._confirmClear?"confirm":""}" @click=${()=>this.clear()}>${this._confirmClear?"Clear all?":"Clear"}</button>`:u}
          ${i?c`<button class="play" @click=${()=>(this._adding=!1,this._q="",v("selection"))}>Done</button>`:c`<button class="play" ?disabled=${!t.length||this._busy} @click=${()=>this.play()}><ha-icon icon="mdi:play"></ha-icon>Play</button>`}
        </div>
        <div class="tq">${this.queueRows(t)}</div>
      </div>
    `}getCardSize(){return 10}static{this.styles=[w,$,x`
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
    `]}};customElements.define("home-stories",ni);window.customCards=window.customCards??[];window.customCards.push({type:"home-stories",name:"Home: story time",description:"Bedtime stories from a Music Assistant album: pick tonight's in order, play, the speaker stops after the last"});function Rn(n){return typeof n=="string"?{entity:n}:n}function On(n){return typeof n=="string"?{uri:n}:n}function Ms(n,e){let t=e?.attributes.group_members??[];return t.length>1?t:[n]}function As(n){return n?.state==="playing"?"playing":n?.state==="paused"?"paused":"idle"}function Hn(n,e){let t=new Set(e),i=new Set,s=[];for(let a of e){let l=Ms(a,n[a]),o=l[0];if(i.has(o))continue;i.add(o);let d=n[o];s.push({leader:o,members:l.filter(h=>t.has(h)||h===o),state:As(d),title:d?.attributes.media_title,artist:d?.attributes.media_artist,album:d?.attributes.media_album_name})}let r={playing:0,paused:1,idle:2};return s.sort((a,l)=>r[a.state]-r[l.state])}function zn(n,e){let t=n.filter(i=>i.state!=="idle");return t.find(i=>i.leader===e||i.members.includes(e??""))??t[0]}function Ps(n){let e;for(let t of n)t.links&&(e=e?e.filter(i=>t.links.includes(i)):[...t.links]);return e}function Dn(n,e){return n.links?e.filter(t=>t.entity!==n.entity&&t.links&&!t.links.some(i=>n.links.includes(i))):[]}function Pt(n,e){let t=Ps(e.filter(i=>i.entity!==n.entity));return!t||!n.links?!0:t.some(i=>n.links.includes(i))}var K=(n,e,t,i)=>({domain:n,service:e,target:{entity_id:t},...i?{data:i}:{}});function si(n,e){let t=e.filter(i=>!n.members.includes(i));return t.length?[K("media_player","join",n.leader,{group_members:t})]:[]}function Nn(n,e){return n.members.includes(e)?n.members.length===1?[K("media_player","media_pause",e)]:[K("media_player","unjoin",e)]:[]}function Ln(n,e){let t=n.members.filter(s=>s!==n.leader&&s!==e),i=t.length?[K("media_player","unjoin",t)]:[];return e===n.leader?i:[...i,K("music_assistant","transfer_queue",e,{source_player:n.leader,auto_play:n.state==="playing"})]}function ri(n){let e=/^[\w-]+:\/\/(artist|album|track|playlist|radio|podcast|audiobook|folder)\//.exec(n);return e?e[1]:"playlist"}function ai(n,e,t=!0,i=[]){if(!n.length)return[];let s=ri(e),[r,...a]=n,l=[],o=a.filter(d=>!i.includes(d));return o.length&&l.push(K("media_player","join",r,{group_members:o})),s!=="radio"&&s!=="track"&&l.push(K("media_player","shuffle_set",r,{shuffle:t})),l.push(K("music_assistant","play_media",r,{media_id:e,media_type:s,enqueue:"replace"})),l}function ae(n,e){let t=[],i=[...e];for(let s of n)!s.wholeFloor||i.some(r=>r.entity===s.entity)||Pt(s,i)&&(i.push(s),t.push(s));return t}function In(n,e,t){if(n.includes(e.entity))return n.filter(r=>r!==e.entity);let i=new Map(t.map(r=>[r.entity,r])),s=[e];for(let r of n){let a=i.get(r);a&&Pt(a,s)&&s.push(a)}return[...s.slice(1).map(r=>r.entity),e.entity]}function Un(n){return typeof n=="number"&&Number.isFinite(n)?Math.round(n*100):void 0}function Tt(n){return n.length?n.length<=2?n.join(" + "):`${n[0]} + ${n.length-1} rooms`:""}var jn="home-music-rooms",Ts=1e4,oi=class extends k{constructor(){super();this.loading=!1;this._pending={},this._all=!1,this._q="",this._vol={};try{this._picked=JSON.parse(localStorage.getItem(jn)??"[]")}catch{this._picked=[]}}static{this.properties={...k.properties,_playlists:{state:!0},_picked:{state:!0},_focus:{state:!0},_pending:{state:!0},_error:{state:!0},_all:{state:!0},_q:{state:!0},_vol:{state:!0}}}get cfg(){return this._config}setConfig(t){super.setConfig(t),!this._picked.length&&t.default_room&&(this._picked=[t.default_room])}watched(){return this.hass?this.speakers().map(t=>t.entity):null}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.pendingTimer)}willUpdate(t){super.willUpdate(t);let i=t.get("hass");if(i&&Object.keys(this._pending).length){let s=Object.fromEntries(Object.entries(this._pending).filter(([r])=>i.states[r]===this.hass.states[r]));Object.keys(s).length!==Object.keys(this._pending).length&&(this._pending=s)}}updated(t){super.updated?.(t),t.has("hass")&&this.hass&&!this._playlists&&!this.loading&&this.load()}speakers(){let t=this.hass;return(this.cfg.speakers?.length?this.cfg.speakers.map(Rn):Object.values(t.states).filter(s=>s.entity_id.startsWith("media_player.")&&s.attributes.mass_player_type==="player"&&!t.entities?.[s.entity_id]?.hidden).map(s=>({entity:s.entity_id}))).map(s=>{let r=t.entities?.[s.entity],a=r?.area_id??(r?.device_id?t.devices?.[r.device_id]?.area_id:void 0);return{entity:s.entity,name:s.name??t.states[s.entity]?.attributes.friendly_name??s.entity,floor:s.floor??(a?t.areas?.[a]?.floor_id??"":""),links:s.links,wholeFloor:s.whole_floor!==!1}})}async load(){let t=this.speakers()[0];if(t){this.loading=!0;try{let i=await this.hass.callWS({type:"media_player/browse_media",entity_id:t.entity,media_content_id:"playlists",media_content_type:"music_assistant"});this._playlists=(i.children??[]).filter(s=>s.media_content_id).map(s=>({uri:s.media_content_id,name:s.title,image:st(s.thumbnail,this.cfg.image_rewrite)}))}catch(i){this._error=`Can't load the playlists: ${i?.message??i}`,this._playlists=[]}finally{this.loading=!1}}}pinned(){let t=new Map((this._playlists??[]).map(i=>[i.uri,i]));return(this.cfg.playlists??[]).map(On).map(i=>{let s=t.get(i.uri);return{uri:i.uri,name:i.name??s?.name??i.uri,image:i.image??s?.image}})}async run(t,i,s){if(!t.length)return;let r=Date.now();this._pending={...this._pending,...Object.fromEntries(i.map(a=>[a,r]))},clearTimeout(this.pendingTimer),this.pendingTimer=setTimeout(()=>this._pending={},Ts),this._error=void 0;try{for(let a of t)await this.hass.callService(a.domain,a.service,a.data??{},a.target)}catch(a){v("failure"),this._error=`Couldn't ${s}: ${a?.message??a}`;let l={...this._pending};for(let o of i)delete l[o];this._pending=l}}toggleRoom(t,i,s){if(!i){v("selection"),this.pick(In(this._picked,t,s));return}let r=new Map(s.map(a=>[a.entity,a]));if(i.members.includes(t.entity)){v("selection"),this.run(Nn(i,t.entity),[t.entity],`take ${t.name} out`);return}if(!Pt(t,i.members.map(a=>r.get(a)).filter(Boolean))){v("failure");return}v("selection"),this._focus=i.leader,this.run(si(i,[t.entity]),[t.entity],`add ${t.name}`)}onlyHere(t,i,s){t.stopPropagation(),v("success"),this._focus=i.entity,this.run(Ln(s,i.entity),[...s.members,i.entity],`move the music to ${i.name}`)}wholeFloor(t,i,s){v("selection");let r=new Map(s.map(o=>[o.entity,o]));if(!i){let o=this._picked.map(d=>r.get(d)).filter(d=>!!d);this.pick([...this._picked,...ae(t,o).map(d=>d.entity)]);return}let a=i.members.map(o=>r.get(o)).filter(o=>!!o),l=ae(t,a).map(o=>o.entity);this.run(si(i,l),l,"add the floor")}pick(t){this._picked=t,localStorage.setItem(jn,JSON.stringify(t))}play(t,i,s){v("success");let r=this.cfg.shuffle!==!1;if(i){this.run(ai([i.leader,...i.members.filter(o=>o!==i.leader)],t.uri,r,i.members),i.members,`play ${t.name}`);return}let a=new Set(s.map(o=>o.entity)),l=this._picked.filter(o=>a.has(o));if(!l.length){this._error="Pick a room first",v("failure");return}this._focus=l[0],this._all=!1,this.run(ai(l,t.uri,r),l,`play ${t.name}`)}media(t,i){v("light"),this.run([{domain:"media_player",service:i,target:{entity_id:t.leader}}],[],"control the music")}volume(t,i){let s=Number(t.target.value);this._vol={...this._vol,[i.entity]:s},t.type==="change"&&this.run([{domain:"media_player",service:"volume_set",data:{volume_level:s/100},target:{entity_id:i.entity}}],[],"set the volume").then(()=>{let{[i.entity]:r,...a}=this._vol;setTimeout(()=>this._vol=a,1500)})}render(){if(!this.hass)return u;let t=this.speakers(),i=t.map(h=>h.entity),s=Hn(this.hass.states,i),r=zn(s,this._focus),a=s.filter(h=>h.state!=="idle"),l=new Map(t.map(h=>[h.entity,h])),o=h=>h.map(p=>l.get(p)?.name??p),d=this._picked.filter(h=>l.has(h));return c`
      <div class="card ${this._config.full_page?"page":""}">
        <div class="hdr">
          <h2>${this.cfg.title??"Music"}</h2>
          <div class="hsub">
            <span class="dot ${r?.state==="playing"?"on":""}"></span>
            ${r?`${Tt(o(r.members))}${r.state==="paused"?" \xB7 paused":""}`:"Nothing playing \xB7 pick rooms, then a playlist"}
          </div>
        </div>
        ${this._error?c`<div class="err"><ha-icon icon="mdi:alert-circle-outline"></ha-icon>${this._error}</div>`:u}
        ${a.length>1?c`<div class="sessions">
              ${a.map(h=>c`<button class="chip ${h.leader===r?.leader?"sel":""}" @click=${()=>(this._focus=h.leader,v("selection"))}>
                  <span class="dot ${h.state==="playing"?"on":""}"></span>${Tt(o(h.members))}
                </button>`)}
            </div>`:u}
        ${r?this.nowPlaying(r):u}
        ${this.floors(t,r,s,d)}
        ${r?c`<div class="step">Playlists <span>${`plays in ${Tt(o(r.members))}`}</span></div>`:c`<div class="step">Playlists <span>${d.length?`tap to play in ${Tt(o(d))}`:"pick a room first"}</span></div>`}
        ${this.playlists(r,t)}
      </div>
    `}nowPlaying(t){let i=this.hass.states[t.leader],s=at(this.hass,i),r=t.state==="playing";return c`
      <div class="np">
        ${s?c`<div class="npbg" style="background-image:url('${s}')"></div>`:u}
        ${s?c`<img class="npart" src=${s} alt="" />`:c`<div class="npart ph"><ha-icon icon="mdi:music"></ha-icon></div>`}
        <div class="nptext">
          <div class="nt">${t.title??"\u2014"}</div>
          ${t.artist?c`<div class="ns">${t.artist}</div>`:u}
          ${t.album&&t.album!==t.title?c`<div class="ns dim">${t.album}</div>`:u}
        </div>
        <div class="ctl">
          <button @click=${()=>this.media(t,"media_previous_track")} aria-label="Previous"><ha-icon icon="mdi:skip-previous"></ha-icon></button>
          <button class="pp" @click=${()=>this.media(t,"media_play_pause")} aria-label=${r?"Pause":"Play"}>
            <ha-icon .icon=${r?"mdi:pause":"mdi:play"}></ha-icon>
          </button>
          <button @click=${()=>this.media(t,"media_next_track")} aria-label="Next"><ha-icon icon="mdi:skip-next"></ha-icon></button>
        </div>
      </div>
    `}floors(t,i,s,r){let a=ne(this.hass,this.home),l=[...new Set(t.map(h=>h.floor))].sort((h,p)=>{let m=a.indexOf(h),g=a.indexOf(p);return(m<0?99:m)-(g<0?99:g)}),o=new Map(t.map(h=>[h.entity,h])),d=(i?i.members:r).map(h=>o.get(h)).filter(h=>!!h);return l.map(h=>{let p=t.filter(g=>g.floor===h),m=ae(p,d).length>0;return c`
        <div class="floor">
          <span>${l.length>1||h?ie(this.hass,this.home,h):"Rooms"}</span>
          ${m?c`<button class="link" @click=${()=>this.wholeFloor(p,i,t)}>Whole floor</button>`:u}
        </div>
        <div class="rooms">${nt(p,g=>g.entity,g=>this.room(g,i,s,d,t))}</div>
      `})}room(t,i,s,r,a){let l=this.hass.states[t.entity],o=!l||l.state==="unavailable",d=r.some(y=>y.entity===t.entity),h=d||Pt(t,r),p=h?[]:Dn(t,r),m=s.find(y=>y.state!=="idle"&&y!==i&&y.members.includes(t.entity)),g=this._vol[t.entity]??Un(l?.attributes.volume_level),f=!!this._pending[t.entity],b;o?b="Offline":i&&d?b=`${i.state==="playing"?"Playing":"Paused"}${g!==void 0?` \xB7 ${g}%`:""}`:!i&&d?b="Selected":h?m?b=`Playing ${m.title??"something else"}`:b="Off":b=p.length?`Can't join ${p.map(y=>y.name).join(", ")}`:"Can't join this group";let M=i&&!o&&!(d&&i.members.length===1);return c`
      <div
        class="room ${d?"on":""} ${h?"":"dim"} ${o?"off":""} ${f?"pending":""}"
        role="button"
        tabindex="0"
        aria-pressed=${d?"true":"false"}
        @click=${()=>!o&&this.toggleRoom(t,i,a)}
        @keydown=${y=>(y.key==="Enter"||y.key===" ")&&(y.preventDefault(),!o&&this.toggleRoom(t,i,a))}
      >
        <div class="rtop">
          <div class="rtext">
            <div class="rname">${t.name}${t.wholeFloor?u:c`<ha-icon class="moon" icon="mdi:weather-night" title="Not in “Whole floor”"></ha-icon>`}</div>
            <div class="rsub">${b}</div>
          </div>
          ${o||!h?u:c`<span class="mark">${f?c`<span class="spin"></span>`:c`<ha-icon .icon=${d?"mdi:check":"mdi:plus"}></ha-icon>`}</span>`}
        </div>
        ${i&&d?c`<input
              class="vol"
              type="range"
              min="0"
              max="100"
              .value=${String(g??0)}
              style="--v:${g??0}%"
              aria-label="${t.name} volume"
              @click=${y=>y.stopPropagation()}
              @pointerdown=${y=>y.stopPropagation()}
              @input=${y=>this.volume(y,t)}
              @change=${y=>this.volume(y,t)}
            />`:u}
        ${M?c`<button class="only ${d?"small":""}" @click=${y=>this.onlyHere(y,t,i)}>Only here</button>`:u}
      </div>
    `}playlists(t,i){if(!this._playlists)return c`<div class="loading">Loading playlists…</div>`;let s=this.pinned(),r=d=>st(d.image,this.cfg.image_rewrite,256),a=d=>r(d)?c`<img src=${r(d)} alt="" loading="lazy" />`:ri(d.uri)==="radio"?c`<ha-icon class="ph" icon="mdi:radio"></ha-icon>`:c`<span class="ph">${d.name.slice(0,2)}</span>`,l=gt(this._q),o=this._all?this._playlists.filter(d=>!l||gt(d.name).includes(l)):[];return c`
      ${s.length?c`<div class="pls ${t?"row":"grid"}">
            ${s.map(d=>c`<button class="pl" @click=${()=>this.play(d,t,i)}>
                <span class="cover">${a(d)}</span>
                <span class="pn">${d.name}</span>
              </button>`)}
          </div>`:u}
      <button class="allbtn" @click=${()=>(this._all=!this._all,this._q="",v("selection"))}>
        <ha-icon .icon=${this._all?"mdi:chevron-up":"mdi:playlist-music"}></ha-icon>${this._all?"Hide all playlists":`All playlists (${this._playlists.length})`}
      </button>
      ${this._all?c`<label class="search">
              <ha-icon icon="mdi:magnify"></ha-icon>
              <input type="search" placeholder="Search playlists" .value=${this._q} @input=${d=>this._q=d.target.value} autocomplete="off" enterkeyhint="search" />
            </label>
            <div class="list">
              ${nt(o,d=>d.uri,d=>c`<button class="lrow" @click=${()=>this.play(d,t,i)}>
                  <span class="lcover">${r(d)?c`<img src=${st(d.image,this.cfg.image_rewrite,80)} alt="" loading="lazy" />`:u}</span>
                  <span class="lt">${d.name}</span>
                  <ha-icon icon="mdi:play-circle"></ha-icon>
                </button>`)}
              ${o.length?u:c`<div class="loading">No playlist matches “${this._q}”</div>`}
            </div>`:u}
    `}static{this.styles=[w,$,x`
      :host {
        display: block;
        --mu-accent: var(--hc-orange);
        --mu-soft: rgba(255, 149, 0, 0.14);
        /* orange text that stays readable on a light tile */
        --mu-ink: #b35900;
      }
      :host([dark]) {
        --mu-soft: rgba(255, 159, 10, 0.2);
        --mu-ink: var(--hc-orange);
      }
      .card {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .card.page {
        padding-bottom: calc(env(safe-area-inset-bottom, 0px) + 28px);
      }
      h2 {
        margin: 0;
        font-size: 24px;
        font-weight: 700;
        letter-spacing: -0.01em;
      }
      .hsub {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 13px;
        color: var(--hc-text-2);
        margin-top: 2px;
      }
      .dot {
        flex: none;
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: var(--hc-text-3);
      }
      .dot.on {
        background: var(--hc-green);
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
        padding: 14px 4px;
        font-size: 14px;
        color: var(--hc-text-2);
        text-align: center;
      }
      .sessions {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
      }
      .chip.sel {
        background: var(--hc-tile-on);
        color: var(--hc-tile-on-text);
      }
      /* now playing */
      .np {
        position: relative;
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 12px;
        border-radius: var(--hc-radius);
        background: var(--mu-soft);
        overflow: hidden;
      }
      .npbg {
        position: absolute;
        inset: -20px;
        background-size: cover;
        background-position: center;
        filter: blur(30px) saturate(140%);
        opacity: 0.45;
      }
      .np > :not(.npbg) {
        position: relative;
      }
      .npart {
        flex: none;
        width: 64px;
        height: 64px;
        border-radius: 10px;
        object-fit: cover;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.25);
      }
      .npart.ph {
        display: grid;
        place-items: center;
        background: var(--hc-fill-2);
        color: var(--hc-text-2);
      }
      .nptext {
        flex: 1;
        min-width: 0;
      }
      .nt {
        font-size: 16px;
        font-weight: 700;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .ns {
        font-size: 13px;
        color: var(--hc-text-2);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .ns.dim {
        color: var(--hc-text-3);
      }
      .ctl {
        flex: none;
        display: flex;
        align-items: center;
        gap: 2px;
      }
      .ctl button {
        width: 36px;
        height: 44px;
        display: grid;
        place-items: center;
      }
      .ctl ha-icon {
        --mdc-icon-size: 26px;
        display: flex;
      }
      .ctl .pp {
        width: 44px;
        height: 44px;
        border-radius: 50%;
        background: var(--hc-text);
        color: var(--hc-sheet);
      }
      /* floors and rooms */
      .floor,
      .step {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        margin: 8px 4px -2px;
        font-size: 13px;
        font-weight: 600;
        letter-spacing: 0.04em;
        text-transform: uppercase;
        color: var(--hc-text-2);
      }
      .step span {
        font-size: 13px;
        font-weight: 500;
        letter-spacing: 0;
        text-transform: none;
        color: var(--hc-text-3);
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
        margin-left: 12px;
      }
      .link {
        font-size: 15px;
        font-weight: 600;
        letter-spacing: 0;
        text-transform: none;
        color: var(--mu-ink);
        padding: 4px 0 4px 12px;
      }
      .rooms {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
        gap: var(--hc-gap);
      }
      .room {
        position: relative;
        display: flex;
        flex-direction: column;
        gap: 10px;
        min-height: 64px;
        padding: 12px;
        border-radius: var(--hc-radius);
        background: var(--hc-tile);
        box-shadow: var(--hc-shadow);
        cursor: pointer;
        user-select: none;
        -webkit-user-select: none;
        -webkit-tap-highlight-color: transparent;
        outline-offset: 2px;
        transition: background 0.2s, transform 0.12s ease-out, box-shadow 0.2s;
      }
      .room:active {
        transform: scale(0.98);
      }
      .room.on {
        background: var(--mu-soft);
        box-shadow: inset 0 0 0 2px var(--mu-accent);
      }
      .room.dim .rtext,
      .room.off .rtext {
        opacity: 0.45;
      }
      .room.dim,
      .room.off {
        cursor: default;
      }
      .room.dim:active,
      .room.off:active {
        transform: none;
      }
      .rtop {
        display: flex;
        align-items: flex-start;
        gap: 8px;
      }
      .rtext {
        flex: 1;
        min-width: 0;
      }
      .rname {
        display: flex;
        align-items: center;
        gap: 4px;
        font-size: 15px;
        font-weight: 650;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .moon {
        --mdc-icon-size: 15px;
        color: var(--hc-yellow);
      }
      .rsub {
        font-size: 13px;
        color: var(--hc-text-2);
        margin-top: 1px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .room.on .rsub {
        color: var(--mu-ink);
      }
      .mark {
        flex: none;
        width: 26px;
        height: 26px;
        border-radius: 50%;
        display: grid;
        place-items: center;
        box-shadow: inset 0 0 0 1.5px var(--hc-text-3);
        color: var(--hc-text-2);
      }
      .mark ha-icon {
        --mdc-icon-size: 16px;
        display: flex;
      }
      .room.on .mark {
        background: var(--mu-accent);
        box-shadow: none;
        color: #1c1c1e;
      }
      .spin {
        width: 14px;
        height: 14px;
        border-radius: 50%;
        border: 2px solid currentColor;
        border-right-color: transparent;
        animation: spin 0.8s linear infinite;
      }
      @keyframes spin {
        to {
          transform: rotate(360deg);
        }
      }
      .only {
        align-self: flex-start;
        margin-top: auto;
        padding: 6px 12px;
        border-radius: 14px;
        background: var(--mu-soft);
        color: var(--mu-ink);
        font-size: 14px;
        font-weight: 600;
      }
      .only.small {
        padding: 2px 0;
        background: none;
        font-size: 13px;
      }
      /* thin volume bar that is also a slider */
      .vol {
        -webkit-appearance: none;
        appearance: none;
        width: 100%;
        height: 22px;
        margin: auto 0 0;
        background: transparent;
        cursor: pointer;
        touch-action: pan-y;
      }
      .vol::-webkit-slider-runnable-track {
        height: 6px;
        border-radius: 3px;
        background: linear-gradient(90deg, var(--hc-text) var(--v), var(--hc-fill-2) var(--v));
      }
      .vol::-moz-range-track {
        height: 6px;
        border-radius: 3px;
        background: linear-gradient(90deg, var(--hc-text) var(--v), var(--hc-fill-2) var(--v));
      }
      .vol::-webkit-slider-thumb {
        -webkit-appearance: none;
        width: 18px;
        height: 18px;
        margin-top: -6px;
        border-radius: 50%;
        background: #fff;
        box-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);
      }
      .vol::-moz-range-thumb {
        width: 18px;
        height: 18px;
        border: 0;
        border-radius: 50%;
        background: #fff;
        box-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);
      }
      /* playlists */
      .pls.row {
        display: flex;
        gap: 10px;
        overflow-x: auto;
        scrollbar-width: none;
        margin: 0 -16px;
        padding: 0 16px 2px;
      }
      .pls.row::-webkit-scrollbar {
        display: none;
      }
      .pls.row .pl {
        flex: none;
        width: 112px;
        flex-direction: column;
        align-items: flex-start;
        gap: 6px;
      }
      .pls.row .cover {
        width: 112px;
        height: 112px;
        border-radius: 12px;
      }
      .pls.row .pn {
        width: 100%;
        font-size: 13px;
        -webkit-line-clamp: 2;
      }
      .pls.grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
        gap: var(--hc-gap);
      }
      .pl {
        display: flex;
        align-items: center;
        gap: 10px;
        text-align: left;
        transition: transform 0.12s;
      }
      .pl:active {
        transform: scale(0.97);
      }
      .pls.grid .pl {
        padding: 8px;
        border-radius: var(--hc-radius);
        background: var(--hc-tile);
        box-shadow: var(--hc-shadow);
      }
      .cover {
        flex: none;
        width: 52px;
        height: 52px;
        border-radius: 10px;
        overflow: hidden;
        background: var(--hc-fill-2);
        display: grid;
        place-items: center;
      }
      .cover img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      ha-icon.ph {
        --mdc-icon-size: 44px;
      }
      .pls.grid ha-icon.ph {
        --mdc-icon-size: 26px;
      }
      .ph {
        font-size: 18px;
        font-weight: 700;
        color: var(--hc-text-2);
      }
      .pn {
        font-size: 14px;
        font-weight: 600;
        line-height: 1.25;
        display: -webkit-box;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 2;
        overflow: hidden;
      }
      .allbtn {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        height: 40px;
        border-radius: 12px;
        background: var(--hc-fill);
        font-size: 15px;
        font-weight: 600;
        color: var(--hc-text-2);
      }
      .allbtn ha-icon {
        --mdc-icon-size: 20px;
        display: flex;
      }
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
      .list {
        border-radius: 14px;
        overflow: hidden;
        background: var(--hc-tile);
        box-shadow: var(--hc-shadow);
      }
      .lrow {
        width: 100%;
        display: flex;
        align-items: center;
        gap: 12px;
        min-height: 54px;
        padding: 6px 12px;
        text-align: left;
        border-bottom: 0.5px solid var(--hc-sep);
      }
      .lrow:last-child {
        border-bottom: 0;
      }
      .lcover {
        flex: none;
        width: 40px;
        height: 40px;
        border-radius: 6px;
        overflow: hidden;
        background: var(--hc-fill-2);
      }
      .lcover img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .lt {
        flex: 1;
        min-width: 0;
        font-size: 15px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .lrow ha-icon {
        color: var(--mu-accent);
        --mdc-icon-size: 26px;
      }
    `]}};customElements.define("home-music",oi);window.customCards=window.customCards??[];window.customCards.push({type:"home-music",name:"Home: music",description:"Whole-house music with Music Assistant: add rooms, move the music to one room, start a pinned playlist"});var Rs="0.8.2";console.info(`%c HOME-CARDS %c ${Rs} `,"color:#fff;background:#0a84ff;font-weight:700;border-radius:4px 0 0 4px","color:#0a84ff;background:#1c1c1e;border-radius:0 4px 4px 0");
