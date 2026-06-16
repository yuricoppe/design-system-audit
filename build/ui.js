(()=>{var Z=Object.defineProperty,_t=Object.defineProperties,dt=Object.getOwnPropertyDescriptor,ct=Object.getOwnPropertyDescriptors,pt=Object.getOwnPropertyNames,xe=Object.getOwnPropertySymbols;var ye=Object.prototype.hasOwnProperty,ft=Object.prototype.propertyIsEnumerable;var ve=(e,t,n)=>t in e?Z(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,ee=(e,t)=>{for(var n in t||(t={}))ye.call(t,n)&&ve(e,n,t[n]);if(xe)for(var n of xe(t))ft.call(t,n)&&ve(e,n,t[n]);return e},te=(e,t)=>_t(e,ct(t));var S=(e,t)=>()=>(e&&(t=e(e=0)),t);var ut=(e,t,n,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of pt(t))!ye.call(e,a)&&a!==n&&Z(e,a,{get:()=>t[a],enumerable:!(o=dt(t,a))||o.enumerable});return e};var mt=e=>ut(Z({},"__esModule",{value:!0}),e);function A(e,t){for(var n in t)e[n]=t[n];return e}function ie(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function i(e,t,n){var o,a,r,_={};for(r in t)r=="key"?o=t[r]:r=="ref"?a=t[r]:_[r]=t[r];if(arguments.length>2&&(_.children=arguments.length>3?q.call(arguments,2):n),typeof e=="function"&&e.defaultProps!=null)for(r in e.defaultProps)_[r]===void 0&&(_[r]=e.defaultProps[r]);return $(e,_,o,a,null)}function $(e,t,n,o,a){var r={type:e,props:t,key:n,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:a==null?++Ce:a,__i:-1,__u:0};return a==null&&x.vnode!=null&&x.vnode(r),r}function M(e){return e.children}function W(e,t){this.props=e,this.context=t}function T(e,t){if(t==null)return e.__?T(e.__,e.__i+1):null;for(var n;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null)return n.__e;return typeof e.type=="function"?T(e):null}function xt(e){if(e.__P&&e.__d){var t=e.__v,n=t.__e,o=[],a=[],r=A({},t);r.__v=t.__v+1,x.vnode&&x.vnode(r),le(e.__P,r,t,e.__n,e.__P.namespaceURI,32&t.__u?[n]:null,o,n==null?T(t):n,!!(32&t.__u),a),r.__v=t.__v,r.__.__k[r.__i]=r,Me(o,r,a),t.__e=t.__=null,r.__e!=n&&Pe(r)}}function Pe(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),Pe(e)}function we(e){(!e.__d&&(e.__d=!0)&&E.push(e)&&!j.__r++||ke!=x.debounceRendering)&&((ke=x.debounceRendering)||Ee)(j)}function j(){try{for(var e,t=1;E.length;)E.length>t&&E.sort(Re),e=E.shift(),t=E.length,xt(e)}finally{E.length=j.__r=0}}function Ie(e,t,n,o,a,r,_,d,p,l,c){var s,f,u,y,m,g,h,b=o&&o.__k||J,C=t.length;for(p=vt(n,t,b,p,C),s=0;s<C;s++)(u=n.__k[s])!=null&&(f=u.__i!=-1&&b[u.__i]||X,u.__i=s,g=le(e,u,f,a,r,_,d,p,l,c),y=u.__e,u.ref&&f.ref!=u.ref&&(f.ref&&_e(f.ref,null,u),c.push(u.ref,u.__c||y,u)),m==null&&y!=null&&(m=y),(h=!!(4&u.__u))||f.__k===u.__k?(p=Te(u,p,e,h),h&&f.__e&&(f.__e=null)):typeof u.type=="function"&&g!==void 0?p=g:y&&(p=y.nextSibling),u.__u&=-7);return n.__e=m,p}function vt(e,t,n,o,a){var r,_,d,p,l,c=n.length,s=c,f=0;for(e.__k=new Array(a),r=0;r<a;r++)(_=t[r])!=null&&typeof _!="boolean"&&typeof _!="function"?(typeof _=="string"||typeof _=="number"||typeof _=="bigint"||_.constructor==String?_=e.__k[r]=$(null,_,null,null,null):G(_)?_=e.__k[r]=$(M,{children:_},null,null,null):_.constructor===void 0&&_.__b>0?_=e.__k[r]=$(_.type,_.props,_.key,_.ref?_.ref:null,_.__v):e.__k[r]=_,p=r+f,_.__=e,_.__b=e.__b+1,d=null,(l=_.__i=yt(_,n,p,s))!=-1&&(s--,(d=n[l])&&(d.__u|=2)),d==null||d.__v==null?(l==-1&&(a>c?f--:a<c&&f++),typeof _.type!="function"&&(_.__u|=4)):l!=p&&(l==p-1?f--:l==p+1?f++:(l>p?f--:f++,_.__u|=4))):e.__k[r]=null;if(s)for(r=0;r<c;r++)(d=n[r])!=null&&(2&d.__u)==0&&(d.__e==o&&(o=T(d)),Fe(d,d));return o}function Te(e,t,n,o){var a,r;if(typeof e.type=="function"){for(a=e.__k,r=0;a&&r<a.length;r++)a[r]&&(a[r].__=e,t=Te(a[r],t,n,o));return t}e.__e!=t&&(o&&(t&&e.type&&!t.parentNode&&(t=T(e)),n.insertBefore(e.__e,t||null)),t=e.__e);do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function yt(e,t,n,o){var a,r,_,d=e.key,p=e.type,l=t[n],c=l!=null&&(2&l.__u)==0;if(l===null&&d==null||c&&d==l.key&&p==l.type)return n;if(o>(c?1:0)){for(a=n-1,r=n+1;a>=0||r<t.length;)if((l=t[_=a>=0?a--:r++])!=null&&(2&l.__u)==0&&d==l.key&&p==l.type)return _}return-1}function Se(e,t,n){t[0]=="-"?e.setProperty(t,n==null?"":n):e[t]=n==null?"":typeof n!="number"||ht.test(t)?n:n+"px"}function L(e,t,n,o,a){var r,_;e:if(t=="style")if(typeof n=="string")e.style.cssText=n;else{if(typeof o=="string"&&(e.style.cssText=o=""),o)for(t in o)n&&t in n||Se(e.style,t,"");if(n)for(t in n)o&&n[t]==o[t]||Se(e.style,t,n[t])}else if(t[0]=="o"&&t[1]=="n")r=t!=(t=t.replace(Ne,"$1")),_=t.toLowerCase(),t=_ in e||t=="onFocusOut"||t=="onFocusIn"?_.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+r]=n,n?o?n[z]=o[z]:(n[z]=se,e.addEventListener(t,r?re:oe,r)):e.removeEventListener(t,r?re:oe,r);else{if(a=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=n==null?"":n;break e}catch(d){}typeof n=="function"||(n==null||n===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n))}}function Ae(e){return function(t){if(this.l){var n=this.l[t.type+e];if(t[O]==null)t[O]=se++;else if(t[O]<n[z])return;return n(x.event?x.event(t):t)}}}function le(e,t,n,o,a,r,_,d,p,l){var c,s,f,u,y,m,g,h,b,C,R,H,he,B,Y,w=t.type;if(t.constructor!==void 0)return null;128&n.__u&&(p=!!(32&n.__u),r=[d=t.__e=n.__e]),(c=x.__b)&&c(t);e:if(typeof w=="function")try{if(h=t.props,b=w.prototype&&w.prototype.render,C=(c=w.contextType)&&o[c.__c],R=c?C?C.props.value:c.__:o,n.__c?g=(s=t.__c=n.__c).__=s.__E:(b?t.__c=s=new w(h,R):(t.__c=s=new W(h,R),s.constructor=w,s.render=wt),C&&C.sub(s),s.state||(s.state={}),s.__n=o,f=s.__d=!0,s.__h=[],s._sb=[]),b&&s.__s==null&&(s.__s=s.state),b&&w.getDerivedStateFromProps!=null&&(s.__s==s.state&&(s.__s=A({},s.__s)),A(s.__s,w.getDerivedStateFromProps(h,s.__s))),u=s.props,y=s.state,s.__v=t,f)b&&w.getDerivedStateFromProps==null&&s.componentWillMount!=null&&s.componentWillMount(),b&&s.componentDidMount!=null&&s.__h.push(s.componentDidMount);else{if(b&&w.getDerivedStateFromProps==null&&h!==u&&s.componentWillReceiveProps!=null&&s.componentWillReceiveProps(h,R),t.__v==n.__v||!s.__e&&s.shouldComponentUpdate!=null&&s.shouldComponentUpdate(h,s.__s,R)===!1){t.__v!=n.__v&&(s.props=h,s.state=s.__s,s.__d=!1),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(I){I&&(I.__=t)}),J.push.apply(s.__h,s._sb),s._sb=[],s.__h.length&&_.push(s);break e}s.componentWillUpdate!=null&&s.componentWillUpdate(h,s.__s,R),b&&s.componentDidUpdate!=null&&s.__h.push(function(){s.componentDidUpdate(u,y,m)})}if(s.context=R,s.props=h,s.__P=e,s.__e=!1,H=x.__r,he=0,b)s.state=s.__s,s.__d=!1,H&&H(t),c=s.render(s.props,s.state,s.context),J.push.apply(s.__h,s._sb),s._sb=[];else do s.__d=!1,H&&H(t),c=s.render(s.props,s.state,s.context),s.state=s.__s;while(s.__d&&++he<25);s.state=s.__s,s.getChildContext!=null&&(o=A(A({},o),s.getChildContext())),b&&!f&&s.getSnapshotBeforeUpdate!=null&&(m=s.getSnapshotBeforeUpdate(u,y)),B=c!=null&&c.type===M&&c.key==null?Ve(c.props.children):c,d=Ie(e,G(B)?B:[B],t,n,o,a,r,_,d,p,l),s.base=t.__e,t.__u&=-161,s.__h.length&&_.push(s),g&&(s.__E=s.__=null)}catch(I){if(t.__v=null,p||r!=null)if(I.then){for(t.__u|=p?160:128;d&&d.nodeType==8&&d.nextSibling;)d=d.nextSibling;r[r.indexOf(d)]=null,t.__e=d}else{for(Y=r.length;Y--;)ie(r[Y]);ae(t)}else t.__e=n.__e,t.__k=n.__k,I.then||ae(t);x.__e(I,t,n)}else r==null&&t.__v==n.__v?(t.__k=n.__k,t.__e=n.__e):d=t.__e=kt(n.__e,t,n,o,a,r,_,p,l);return(c=x.diffed)&&c(t),128&t.__u?void 0:d}function ae(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(ae))}function Me(e,t,n){for(var o=0;o<n.length;o++)_e(n[o],n[++o],n[++o]);x.__c&&x.__c(t,e),e.some(function(a){try{e=a.__h,a.__h=[],e.some(function(r){r.call(a)})}catch(r){x.__e(r,a.__v)}})}function Ve(e){return typeof e!="object"||e==null||e.__b>0?e:G(e)?e.map(Ve):e.constructor!==void 0?null:A({},e)}function kt(e,t,n,o,a,r,_,d,p){var l,c,s,f,u,y,m,g=n.props||X,h=t.props,b=t.type;if(b=="svg"?a="http://www.w3.org/2000/svg":b=="math"?a="http://www.w3.org/1998/Math/MathML":a||(a="http://www.w3.org/1999/xhtml"),r!=null){for(l=0;l<r.length;l++)if((u=r[l])&&"setAttribute"in u==!!b&&(b?u.localName==b:u.nodeType==3)){e=u,r[l]=null;break}}if(e==null){if(b==null)return document.createTextNode(h);e=document.createElementNS(a,b,h.is&&h),d&&(x.__m&&x.__m(t,r),d=!1),r=null}if(b==null)g===h||d&&e.data==h||(e.data=h);else{if(r=b=="textarea"&&h.defaultValue!=null?null:r&&q.call(e.childNodes),!d&&r!=null)for(g={},l=0;l<e.attributes.length;l++)g[(u=e.attributes[l]).name]=u.value;for(l in g)u=g[l],l=="dangerouslySetInnerHTML"?s=u:l=="children"||l in h||l=="value"&&"defaultValue"in h||l=="checked"&&"defaultChecked"in h||L(e,l,null,u,a);for(l in h)u=h[l],l=="children"?f=u:l=="dangerouslySetInnerHTML"?c=u:l=="value"?y=u:l=="checked"?m=u:d&&typeof u!="function"||g[l]===u||L(e,l,u,g[l],a);if(c)d||s&&(c.__html==s.__html||c.__html==e.innerHTML)||(e.innerHTML=c.__html),t.__k=[];else if(s&&(e.innerHTML=""),Ie(t.type=="template"?e.content:e,G(f)?f:[f],t,n,o,b=="foreignObject"?"http://www.w3.org/1999/xhtml":a,r,_,r?r[0]:n.__k&&T(n,0),d,p),r!=null)for(l=r.length;l--;)ie(r[l]);d&&b!="textarea"||(l="value",b=="progress"&&y==null?e.removeAttribute("value"):y!=null&&(y!==e[l]||b=="progress"&&!y||b=="option"&&y!=g[l])&&L(e,l,y,g[l],a),l="checked",m!=null&&m!=e[l]&&L(e,l,m,g[l],a))}return e}function _e(e,t,n){try{if(typeof e=="function"){var o=typeof e.__u=="function";o&&e.__u(),o&&t==null||(e.__u=e(t))}else e.current=t}catch(a){x.__e(a,n)}}function Fe(e,t,n){var o,a;if(x.unmount&&x.unmount(e),(o=e.ref)&&(o.current&&o.current!=e.__e||_e(o,null,t)),(o=e.__c)!=null){if(o.componentWillUnmount)try{o.componentWillUnmount()}catch(r){x.__e(r,t)}o.base=o.__P=null}if(o=e.__k)for(a=0;a<o.length;a++)o[a]&&Fe(o[a],t,n||typeof e.type!="function");n||ie(e.__e),e.__c=e.__=e.__e=void 0}function wt(e,t,n){return this.constructor(e,n)}function He(e,t,n){var o,a,r,_;t==document&&(t=document.documentElement),x.__&&x.__(e,t),a=(o=typeof n=="function")?null:n&&n.__k||t.__k,r=[],_=[],le(t,e=(!o&&n||t).__k=i(M,null,[e]),a||X,X,t.namespaceURI,!o&&n?[n]:a?null:t.firstChild?q.call(t.childNodes):null,r,!o&&n?n:a?a.__e:t.firstChild,o,_),Me(r,e,_)}var q,x,Ce,gt,E,ke,Ee,Re,ne,O,z,Ne,se,oe,re,bt,X,J,ht,G,V=S(()=>{X={},J=[],ht=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,G=Array.isArray;q=J.slice,x={__e:function(e,t,n,o){for(var a,r,_;t=t.__;)if((a=t.__c)&&!a.__)try{if((r=a.constructor)&&r.getDerivedStateFromError!=null&&(a.setState(r.getDerivedStateFromError(e)),_=a.__d),a.componentDidCatch!=null&&(a.componentDidCatch(e,o||{}),_=a.__d),_)return a.__E=a}catch(d){e=d}throw e}},Ce=0,gt=function(e){return e!=null&&e.constructor===void 0},W.prototype.setState=function(e,t){var n;n=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=A({},this.state),typeof e=="function"&&(e=e(A({},n),this.props)),e&&A(n,e),e!=null&&this.__v&&(t&&this._sb.push(t),we(this))},W.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),we(this))},W.prototype.render=M,E=[],Ee=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Re=function(e,t){return e.__v.__b-t.__v.__b},j.__r=0,ne=Math.random().toString(8),O="__d"+ne,z="__a"+ne,Ne=/(PointerCapture)$|Capture$/i,se=0,oe=Ae(!1),re=Ae(!0),bt=0});function F(e,t){let n=`${ze}`;return ze+=1,D[n]={handler:t,name:e},function(){delete D[n]}}function De(e,t){let n=!1;for(let o in D)D[o].name===e&&(D[o].handler.apply(null,t),n=!0);if(n===!1)throw new Error(`No event handler with name \`${e}\``)}var D,ze,N,Ue=S(()=>{D={},ze=0;N=typeof window>"u"?function(e,...t){figma.ui.postMessage([e,...t])}:function(e,...t){window.parent.postMessage({pluginMessage:[e,...t]},"*")};typeof window>"u"?figma.ui.onmessage=function(e){if(!Array.isArray(e))return;let[t,...n]=e;typeof t=="string"&&De(t,n)}:window.onmessage=function(e){if(typeof e.data.pluginMessage>"u")return;let t=e.data.pluginMessage;if(!Array.isArray(t))return;let[n,...o]=e.data.pluginMessage;typeof n=="string"&&De(n,o)}});var de=S(()=>{Ue()});function ue(e,t){k.__h&&k.__h(v,e,pe||t),pe=0;var n=v.__H||(v.__H={__:[],__h:[]});return e>=n.__.length&&n.__.push({}),n.__[e]}function P(e){return pe=1,St(Qe,e)}function St(e,t,n){var o=ue(U++,2);if(o.t=e,!o.__c&&(o.__=[n?n(t):Qe(void 0,t),function(d){var p=o.__N?o.__N[0]:o.__[0],l=o.t(p,d);p!==l&&(o.__N=[l,o.__[1]],o.__c.setState({}))}],o.__c=v,!v.__f)){var a=function(d,p,l){if(!o.__c.__H)return!0;var c=o.__c.__H.__.filter(function(f){return f.__c});if(c.every(function(f){return!f.__N}))return!r||r.call(this,d,p,l);var s=o.__c.props!==d;return c.some(function(f){if(f.__N){var u=f.__[0];f.__=f.__N,f.__N=void 0,u!==f.__[0]&&(s=!0)}}),r&&r.call(this,d,p,l)||s};v.__f=!0;var r=v.shouldComponentUpdate,_=v.componentWillUpdate;v.componentWillUpdate=function(d,p,l){if(this.__e){var c=r;r=void 0,a(d,p,l),r=c}_&&_.call(this,d,p,l)},v.shouldComponentUpdate=a}return o.__N||o.__}function Ge(e,t){var n=ue(U++,3);!k.__s&&Ke(n.__H,t)&&(n.__=e,n.u=t,v.__H.__h.push(n))}function me(e,t){var n=ue(U++,7);return Ke(n.__H,t)&&(n.__=e(),n.__H=t,n.__h=e),n.__}function At(){for(var e;e=qe.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(K),t.__h.some(fe),t.__h=[]}catch(n){t.__h=[],k.__e(n,e.__v)}}}function Ct(e){var t,n=function(){clearTimeout(o),je&&cancelAnimationFrame(t),setTimeout(e)},o=setTimeout(n,35);je&&(t=requestAnimationFrame(n))}function K(e){var t=v,n=e.__c;typeof n=="function"&&(e.__c=void 0,n()),v=t}function fe(e){var t=v;e.__c=e.__(),v=t}function Ke(e,t){return!e||e.length!==t.length||t.some(function(n,o){return n!==e[o]})}function Qe(e,t){return typeof t=="function"?t(e):t}var U,v,ce,Be,pe,qe,k,Le,Oe,$e,We,Xe,Je,je,Q=S(()=>{V();pe=0,qe=[],k=x,Le=k.__b,Oe=k.__r,$e=k.diffed,We=k.__c,Xe=k.unmount,Je=k.__;k.__b=function(e){v=null,Le&&Le(e)},k.__=function(e,t){e&&t.__k&&t.__k.__m&&(e.__m=t.__k.__m),Je&&Je(e,t)},k.__r=function(e){Oe&&Oe(e),U=0;var t=(v=e.__c).__H;t&&(ce===v?(t.__h=[],v.__h=[],t.__.some(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0})):(t.__h.some(K),t.__h.some(fe),t.__h=[],U=0)),ce=v},k.diffed=function(e){$e&&$e(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&(qe.push(t)!==1&&Be===k.requestAnimationFrame||((Be=k.requestAnimationFrame)||Ct)(At)),t.__H.__.some(function(n){n.u&&(n.__H=n.u),n.u=void 0})),ce=v=null},k.__c=function(e,t){t.some(function(n){try{n.__h.some(K),n.__h=n.__h.filter(function(o){return!o.__||fe(o)})}catch(o){t.some(function(a){a.__h&&(a.__h=[])}),t=[],k.__e(o,n.__v)}}),We&&We(e,t)},k.unmount=function(e){Xe&&Xe(e);var t,n=e.__c;n&&n.__H&&(n.__H.__.some(function(o){try{K(o)}catch(a){t=a}}),n.__H=void 0,t&&k.__e(t,n.__v))};je=typeof requestAnimationFrame=="function"});function ge(e){return/^#[0-9a-fA-F]{6}$/.test(e)}function Rt(e){let t=e.resolvedValue?` \u2014 ${e.resolvedValue}`:"";return`${e.name}${t}`}function Nt({v:e,onApply:t}){return i("div",{class:"dsa-item__apply"},i("div",{class:"dsa-item__var-link",style:{flex:1,minWidth:0}},i("span",{class:"dsa-item__var-icon"},"\u25C6"),i("span",{class:"dsa-item__var-name",title:`${e.collection} / ${e.name}`},e.name),e.resolvedValue&&i("span",{class:"dsa-item__var-val"},ge(e.resolvedValue)?i("span",{class:"dsa-item__swatch",style:{background:e.resolvedValue}}):e.resolvedValue)),i("button",{class:"dsa-item__apply-btn",onClick:t},"Apply"))}function Pt({variables:e,onApply:t}){var a,r;let[n,o]=P((r=(a=e[0])==null?void 0:a.id)!=null?r:"");return i("div",{class:"dsa-item__apply"},i("select",{class:"dsa-item__select",value:n,onChange:_=>o(_.target.value),title:"Choose a variable to apply"},e.map(_=>i("option",{key:_.id,value:_.id},Rt(_)))),i("button",{class:"dsa-item__apply-btn",onClick:()=>t(n),disabled:!n},"Apply"))}function It({v:e}){return i("div",{class:"dsa-item__var-link",title:`${e.collection} / ${e.name}
Scopes: ${e.scopes.join(", ")}`},i("span",{class:"dsa-item__var-icon"},"\u25C6"),i("span",{class:"dsa-item__var-name"},e.name),e.resolvedValue&&i("span",{class:"dsa-item__var-val"},ge(e.resolvedValue)?i("span",{class:"dsa-item__swatch",style:{background:e.resolvedValue}}):e.resolvedValue))}function Ye({item:e,selected:t,onToggleSelect:n,onReplaceOne:o}){var c;let a=(c=Et[e.property])!=null?c:e.property,r=e.status==="replaceable",_={token:"dsa-item dsa-item--token","wrong-scope":"dsa-item dsa-item--wrong",replaceable:"dsa-item dsa-item--rep",hardcoded:"dsa-item dsa-item--hardcode"}[e.status],d=e.nodePath.split(" \u203A "),p=d.length>2?`\u2026 \u203A ${d.slice(-2).join(" \u203A ")}`:e.nodePath,l={token:{label:"Token",cls:"dsa-item__badge dsa-item__badge--token"},"wrong-scope":{label:"Wrong scope",cls:"dsa-item__badge dsa-item__badge--wrong"},hardcoded:{label:"No match",cls:"dsa-item__badge dsa-item__badge--hard"},replaceable:null}[e.status];return i("div",{class:_},i("div",{class:"dsa-item__lead"},r?i("input",{type:"checkbox",checked:t,onChange:s=>n(s.target.checked)}):i("span",{class:{token:"dsa-item__dot dsa-item__dot--token","wrong-scope":"dsa-item__dot dsa-item__dot--wrong",hardcoded:"dsa-item__dot dsa-item__dot--hard",replaceable:""}[e.status]})),i("div",{class:"dsa-item__body"},i("div",{class:"dsa-item__head"},i("span",{class:"dsa-item__path",title:e.nodePath},p),i("span",{class:"dsa-item__prop"},a)),i("div",{class:"dsa-item__vals"},ge(e.currentValue)&&i("span",{class:"dsa-item__swatch",style:{background:e.currentValue}}),i("span",{class:"dsa-item__raw"},e.currentValue),e.boundVariable&&i(M,null,i("span",{class:"dsa-item__arrow"},"\u2192"),i(It,{v:e.boundVariable}))),e.status==="wrong-scope"&&e.boundVariable&&i("div",{class:"dsa-item__scope"},i("span",null,"\u26A0"),i("span",null,"Scope: ",e.boundVariable.scopes.join(", ")||"none")),r&&e.matchingVariables.length===1&&i(Nt,{v:e.matchingVariables[0],onApply:()=>o(e.matchingVariables[0].id)}),r&&e.matchingVariables.length>1&&i(Pt,{variables:e.matchingVariables,onApply:o})),l&&i("span",{class:l.cls},l.label))}var Et,Ze=S(()=>{"use strict";V();Q();Et={fill:"fill",stroke:"stroke",opacity:"opacity","corner-radius":"radius","padding-top":"pad-top","padding-right":"pad-right","padding-bottom":"pad-bottom","padding-left":"pad-left",gap:"gap","font-size":"font-size","letter-spacing":"letter-sp","line-height":"line-h"}});function Tt({s:e}){return i("div",{class:"dsa-summary"},i("div",{class:"dsa-stat"},i("span",{class:"dsa-stat__value dsa-stat__value--token"},e.tokens),i("span",{class:"dsa-stat__label"},"Tokens")),i("div",{class:"dsa-stat"},i("span",{class:"dsa-stat__value dsa-stat__value--rep"},e.replaceable),i("span",{class:"dsa-stat__label"},"Replaceable")),i("div",{class:"dsa-stat"},i("span",{class:"dsa-stat__value dsa-stat__value--wrong"},e.wrongScope),i("span",{class:"dsa-stat__label"},"Wrong scope")),i("div",{class:"dsa-stat"},i("span",{class:"dsa-stat__value dsa-stat__value--hard"},e.hardcoded),i("span",{class:"dsa-stat__label"},"No match")))}function Mt({tabs:e,active:t,onChange:n}){return i("div",{class:"dsa-tabs"},e.map(o=>i("button",{key:o.id,class:`dsa-tab${t===o.id?" dsa-tab--active":""}`,onClick:()=>n(o.id)},o.label,o.count>0&&i("span",{class:"dsa-tab__count"},o.count))))}function Vt({selected:e,replaceable:t,allSelected:n,onToggleAll:o,onReplace:a}){return i("div",{class:"dsa-bulk"},i("label",{class:"dsa-bulk__label"},i("input",{type:"checkbox",checked:n,onChange:o,disabled:t.length===0}),i("span",null,e.size>0?`${e.size} selected`:`Select all (${t.length})`)),i("button",{class:"dsa-bulk__btn",onClick:a,disabled:e.size===0},"Replace selected"))}function et({result:e,onReplaceOne:t,onReplaceAll:n}){let[o,a]=P("all"),[r,_]=P(new Set),d=[{id:"all",label:"All",count:e.summary.total},{id:"replaceable",label:"Replaceable",count:e.summary.replaceable},{id:"wrong-scope",label:"Wrong scope",count:e.summary.wrongScope},{id:"tokens",label:"Tokens",count:e.summary.tokens},{id:"hardcoded",label:"No match",count:e.summary.hardcoded}],p=me(()=>o==="replaceable"?e.items.filter(m=>m.status==="replaceable"):o==="wrong-scope"?e.items.filter(m=>m.status==="wrong-scope"):o==="tokens"?e.items.filter(m=>m.status==="token"):o==="hardcoded"?e.items.filter(m=>m.status==="hardcoded"):e.items,[e.items,o]),l=me(()=>e.items.filter(m=>m.status==="replaceable"),[e.items]),c=l.length>0&&l.every(m=>r.has(m.id));function s(){_(c?new Set:new Set(l.map(m=>m.id)))}function f(m,g){_(h=>{let b=new Set(h);return g?b.add(m):b.delete(m),b})}function u(){let m=l.filter(g=>r.has(g.id)&&g.matchingVariables[0]).map(g=>({item:{id:g.id,nodeId:g.nodeId,figmaField:g.figmaField,paintIndex:g.paintIndex},variableId:g.matchingVariables[0].id}));m.length>0&&(n({replacements:m}),_(new Set))}let y=(o==="all"||o==="replaceable")&&l.length>0;return i("div",{class:"dsa-report"},i(Tt,{s:e.summary}),i(Mt,{tabs:d,active:o,onChange:a}),y&&i(Vt,{selected:r,replaceable:l,allSelected:c,onToggleAll:s,onReplace:u}),i("div",{class:"dsa-list"},p.length===0?i("p",{class:"dsa-list__empty"},"Nothing here."):p.map(m=>i(Ye,{key:m.id,item:m,selected:r.has(m.id),onToggleSelect:g=>f(m.id,g),onReplaceOne:g=>t({item:{id:m.id,nodeId:m.nodeId,figmaField:m.figmaField,paintIndex:m.paintIndex},variableId:g})}))))}var tt=S(()=>{"use strict";V();Q();Ze()});function Ft(){return i("div",{class:"dsa-center"},i("div",{class:"dsa-center__icon"},"\u25C8"),i("p",{class:"dsa-center__title"},"Select a frame to audit"),i("p",{class:"dsa-center__hint"},"Select a frame, component, or instance, then run a scan."))}function Ht({frameName:e,onScan:t}){return i("div",{class:"dsa-center"},i("div",{class:"dsa-center__icon"},"\u25C8"),i("p",{class:"dsa-center__title"},e),i("p",{class:"dsa-center__hint"},"Scan the frame to inspect design system token usage."),i("button",{class:"dsa-scan-btn",onClick:t},"Scan frame"))}function zt(){return i("div",{class:"dsa-center"},i("div",{class:"dsa-spinner"}),i("p",{class:"dsa-center__hint"},"Scanning\u2026"))}function Dt({message:e}){return i("div",{class:"dsa-center"},i("p",{class:"dsa-center__error"},"Error"),i("p",{class:"dsa-center__hint"},e))}function nt(){let[e,t]=P({kind:"empty"});Ge(()=>{let a=F("SELECTION_CHANGE",p=>{t(l=>{var c;return l.kind==="results"&&p.hasFrame?l:p.hasFrame?{kind:"ready",frameName:(c=p.frameName)!=null?c:""}:{kind:"empty"}})}),r=F("SCAN_COMPLETE",({result:p})=>{t({kind:"results",result:p})}),_=F("SCAN_ERROR",p=>t({kind:"error",message:p})),d=F("REPLACE_COMPLETE",p=>{t(l=>{if(l.kind!=="results")return l;let c=l.result.items.map(f=>p.replacedIds.includes(f.id)?te(ee({},f),{status:"token",matchingVariables:[]}):f),s={total:c.length,tokens:c.filter(f=>f.status==="token").length,wrongScope:c.filter(f=>f.status==="wrong-scope").length,replaceable:c.filter(f=>f.status==="replaceable").length,hardcoded:c.filter(f=>f.status==="hardcoded").length};return{kind:"results",result:te(ee({},l.result),{items:c,summary:s})}})});return()=>{a(),r(),_(),d()}},[]);function n(){t(a=>a.kind==="ready"||a.kind==="results"||a.kind==="error"?{kind:"scanning"}:a),N("SCAN",void 0)}let o=e.kind==="results"||e.kind==="ready"||e.kind==="error";return i("div",{class:"dsa-root"},i("header",{class:"dsa-header"},i("span",{class:"dsa-header__title"},"Design System Audit"),o&&i("button",{class:"dsa-header__rescan",onClick:n,title:"Re-scan"},"\u21BA")),i("main",{class:"dsa-main"},e.kind==="empty"&&i(Ft,null),e.kind==="ready"&&i(Ht,{frameName:e.frameName,onScan:n}),e.kind==="scanning"&&i(zt,null),e.kind==="results"&&i(et,{result:e.result,onReplaceOne:a=>N("REPLACE_ONE",a),onReplaceAll:a=>N("REPLACE_ALL",a)}),e.kind==="error"&&i(Dt,{message:e.message})))}var ot=S(()=>{"use strict";V();Q();de();tt()});var rt,at=S(()=>{"use strict";rt=`
/* \u2500\u2500 Reset \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
*, *::before, *::after { box-sizing: border-box; }
body, html {
  margin: 0; padding: 0;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  font-size: 11px; color: #1e1e1e; background: #fff; overflow: hidden; height: 100%;
}
button, input, select { font-family: inherit; font-size: inherit; }

/* \u2500\u2500 App shell \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.dsa-root { display: flex; flex-direction: column; height: 100vh; overflow: hidden; }

.dsa-header {
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 10px; height: 40px;
  border-bottom: 1px solid #e5e5e5;
  background: #fafafa; flex-shrink: 0;
}
.dsa-header__title { font-weight: 600; font-size: 11px; letter-spacing: 0.01em; color: #1e1e1e; }
.dsa-header__rescan {
  background: none; border: none; cursor: pointer;
  font-size: 14px; color: #999; padding: 4px 6px; border-radius: 4px; line-height: 1;
  display: flex; align-items: center; transition: color .1s, background .1s;
}
.dsa-header__rescan:hover { background: #ebebeb; color: #1e1e1e; }

.dsa-main { flex: 1; overflow: hidden; display: flex; flex-direction: column; min-height: 0; }

/* \u2500\u2500 Center states \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.dsa-center {
  flex: 1; display: flex; flex-direction: column;
  align-items: center; justify-content: center;
  padding: 32px 24px; text-align: center; gap: 6px;
}
.dsa-center__icon   { font-size: 32px; opacity: 0.15; margin-bottom: 4px; }
.dsa-center__title  { font-weight: 600; font-size: 12px; color: #1e1e1e; margin: 0; }
.dsa-center__hint   { font-size: 11px; color: #888; margin: 0; max-width: 200px; line-height: 1.5; }
.dsa-center__error  { font-weight: 600; font-size: 11px; color: #f24822; margin: 0; }

.dsa-scan-btn {
  margin-top: 8px; padding: 7px 20px;
  background: #0d99ff; color: #fff; border: none; border-radius: 6px;
  font-size: 12px; font-weight: 500; cursor: pointer; letter-spacing: 0.01em;
  transition: background .1s;
}
.dsa-scan-btn:hover { background: #0080e5; }

.dsa-spinner {
  width: 18px; height: 18px;
  border: 2px solid #e5e5e5; border-top-color: #0d99ff;
  border-radius: 50%; animation: dsa-spin 0.7s linear infinite;
}
@keyframes dsa-spin { to { transform: rotate(360deg); } }

/* \u2500\u2500 Summary bar \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.dsa-summary {
  display: flex; border-bottom: 1px solid #e5e5e5; flex-shrink: 0; background: #fff;
}
.dsa-stat {
  flex: 1; display: flex; flex-direction: column; align-items: center;
  padding: 7px 2px 5px; gap: 1px; border-right: 1px solid #e5e5e5; cursor: default;
}
.dsa-stat:last-child { border-right: none; }
.dsa-stat__value { font-size: 15px; font-weight: 700; line-height: 1; }
.dsa-stat__label { font-size: 9px; color: #999; text-transform: uppercase; letter-spacing: 0.05em; white-space: nowrap; }

.dsa-stat__value--token  { color: #1bc47d; }
.dsa-stat__value--rep    { color: #0d99ff; }
.dsa-stat__value--wrong  { color: #ff8c00; }
.dsa-stat__value--hard   { color: #bbb; }

/* \u2500\u2500 Filter tabs \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.dsa-tabs {
  display: flex; border-bottom: 1px solid #e5e5e5;
  overflow-x: auto; flex-shrink: 0; scrollbar-width: none; background: #fff;
}
.dsa-tabs::-webkit-scrollbar { display: none; }
.dsa-tab {
  display: flex; align-items: center; gap: 3px;
  padding: 5px 9px; background: none; border: none;
  border-bottom: 2px solid transparent;
  font-size: 10px; color: #888; cursor: pointer; white-space: nowrap; flex-shrink: 0;
  transition: color .1s;
}
.dsa-tab:hover { color: #1e1e1e; }
.dsa-tab--active { color: #1e1e1e; border-bottom-color: #0d99ff; font-weight: 500; }
.dsa-tab__count {
  font-size: 9px; background: #f0f0f0; border-radius: 8px;
  padding: 1px 4px; color: #666; min-width: 14px; text-align: center;
}
.dsa-tab--active .dsa-tab__count { background: #e0f0ff; color: #0d99ff; }

/* \u2500\u2500 Bulk actions \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.dsa-bulk {
  display: flex; align-items: center; justify-content: space-between;
  padding: 5px 10px; background: #f7f7f7; border-bottom: 1px solid #e5e5e5;
  flex-shrink: 0; gap: 8px;
}
.dsa-bulk__label {
  display: flex; align-items: center; gap: 5px;
  font-size: 10px; color: #555; cursor: pointer;
}
.dsa-bulk__label input[type="checkbox"] { cursor: pointer; accent-color: #0d99ff; }
.dsa-bulk__btn {
  padding: 4px 10px; background: #0d99ff; color: #fff;
  border: none; border-radius: 4px; font-size: 10px; font-weight: 500;
  cursor: pointer; flex-shrink: 0; transition: background .1s;
}
.dsa-bulk__btn:hover { background: #0080e5; }
.dsa-bulk__btn:disabled { background: #ccc; cursor: default; }

/* \u2500\u2500 Item list \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.dsa-list { flex: 1; overflow-y: auto; min-height: 0; }
.dsa-list__empty { text-align: center; color: #999; font-size: 11px; padding: 24px; margin: 0; }

/* \u2500\u2500 Item row \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
.dsa-item {
  display: flex; align-items: flex-start; gap: 7px;
  padding: 7px 10px 6px; border-bottom: 1px solid #f2f2f2;
  border-left: 2px solid transparent; transition: background .08s;
  position: relative;
}
.dsa-item:hover { background: #fafafa; }
.dsa-item:last-child { border-bottom: none; }

.dsa-item--token    { border-left-color: #1bc47d; }
.dsa-item--wrong    { border-left-color: #ff8c00; }
.dsa-item--rep      { border-left-color: #0d99ff; }
.dsa-item--hardcode { border-left-color: #e0e0e0; }

/* Leading column */
.dsa-item__lead {
  display: flex; align-items: center; padding-top: 1px; flex-shrink: 0; width: 14px;
}
.dsa-item__lead input[type="checkbox"] { cursor: pointer; accent-color: #0d99ff; width: 12px; height: 12px; margin: 0; }

.dsa-item__dot { width: 6px; height: 6px; border-radius: 50%; flex-shrink: 0; }
.dsa-item__dot--token { background: #1bc47d; }
.dsa-item__dot--wrong { background: #ff8c00; }
.dsa-item__dot--hard  { background: #d0d0d0; }

/* Body */
.dsa-item__body { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px; }

.dsa-item__head { display: flex; align-items: center; gap: 5px; min-width: 0; }
.dsa-item__path {
  font-size: 10px; font-weight: 500; color: #444;
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
  flex-shrink: 1; min-width: 0;
}
.dsa-item__prop {
  font-size: 9px; color: #aaa; white-space: nowrap; flex-shrink: 0;
  background: #f2f2f2; border-radius: 3px; padding: 1px 4px;
}

/* Value line */
.dsa-item__vals { display: flex; align-items: center; gap: 5px; flex-wrap: wrap; min-width: 0; }

.dsa-item__swatch {
  display: inline-block; width: 11px; height: 11px;
  border-radius: 2px; border: 1px solid rgba(0,0,0,0.15); flex-shrink: 0;
}
.dsa-item__raw {
  font-size: 10px; font-family: 'SF Mono', 'Fira Code', 'Menlo', monospace; color: #666;
}
.dsa-item__arrow { font-size: 10px; color: #ccc; flex-shrink: 0; }
.dsa-item__var-link {
  display: flex; align-items: center; gap: 3px;
  font-size: 10px; color: #0d99ff;
  overflow: hidden; min-width: 0;
}
.dsa-item__var-icon { flex-shrink: 0; font-size: 9px; opacity: 0.7; }
.dsa-item__var-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsa-item__var-val  { flex-shrink: 0; font-size: 9px; opacity: 0.65; font-family: 'SF Mono', 'Fira Code', monospace; }

/* Scope warning */
.dsa-item__scope {
  font-size: 9px; color: #ff8c00;
  background: #fff7ee; border-radius: 3px; padding: 1px 5px;
  display: inline-flex; align-items: center; gap: 3px; margin-top: 1px;
}

/* Apply row */
.dsa-item__apply { display: flex; align-items: center; gap: 5px; margin-top: 2px; }
.dsa-item__select {
  flex: 1; min-width: 0; font-size: 10px; padding: 3px 6px;
  border: 1px solid #e0e0e0; border-radius: 4px; background: #fff;
  cursor: pointer; color: #1e1e1e; max-width: 100%;
}
.dsa-item__select:hover, .dsa-item__select:focus { border-color: #0d99ff; outline: none; }
.dsa-item__apply-btn {
  padding: 3px 9px; background: #e8f4ff; color: #0d99ff;
  border: 1px solid #b3d9ff; border-radius: 4px;
  font-size: 10px; font-weight: 500; cursor: pointer; flex-shrink: 0;
  white-space: nowrap; transition: all .1s;
}
.dsa-item__apply-btn:hover { background: #0d99ff; color: #fff; border-color: #0d99ff; }
.dsa-item__apply-btn:disabled { opacity: 0.4; cursor: default; }

/* Badge */
.dsa-item__badge {
  font-size: 9px; font-weight: 600; letter-spacing: 0.04em;
  padding: 2px 5px; border-radius: 3px; white-space: nowrap;
  flex-shrink: 0; align-self: flex-start; margin-top: 1px; margin-left: auto;
}
.dsa-item__badge--token { background: #e8faf2; color: #0ea561; }
.dsa-item__badge--wrong { background: #fff4e5; color: #cc6e00; }
.dsa-item__badge--hard  { background: #f2f2f2; color: #999; }
`});var Ut={};var st,it=S(()=>{"use strict";V();de();ot();at();st=document.createElement("style");st.textContent=rt;document.head.appendChild(st);He(i(nt,null),document.body);N("UI_READY",void 0)});var Bt=document.getElementById("create-figma-plugin"),lt={"src/code.ts--default":(it(),mt(Ut)).default},be=__FIGMA_COMMAND__===""?"src/code.ts--default":__FIGMA_COMMAND__;if(typeof lt[be]>"u")throw new Error("No UI defined for command `"+be+"`");lt[be](Bt,__SHOW_UI_DATA__);})();
