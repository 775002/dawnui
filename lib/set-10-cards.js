/* React, React DOM and Scheduler
MIT License

Copyright (c) Meta Platforms, Inc. and affiliates.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
var DawnRuntime=(()=>{var bd=Object.create;var Kn=Object.defineProperty;var zd=Object.getOwnPropertyDescriptor;var Od=Object.getOwnPropertyNames;var _d=Object.getPrototypeOf,Ad=Object.prototype.hasOwnProperty;var it=(l,t)=>()=>(t||l((t={exports:{}}).exports,t),t.exports),xf=(l,t)=>{for(var u in t)Kn(l,u,{get:t[u],enumerable:!0})},L0=(l,t,u,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of Od(t))!Ad.call(l,n)&&n!==u&&Kn(l,n,{get:()=>t[n],enumerable:!(a=zd(t,n))||a.enumerable});return l};var Vu=(l,t,u)=>(u=l!=null?bd(_d(l)):{},L0(t||!l||!l.__esModule?Kn(u,"default",{value:l,enumerable:!0}):u,l)),Nd=l=>L0(Kn({},"__esModule",{value:!0}),l);var ao=it(A=>{"use strict";var Xf=Symbol.for("react.transitional.element"),Md=Symbol.for("react.portal"),Dd=Symbol.for("react.fragment"),Ud=Symbol.for("react.strict_mode"),Cd=Symbol.for("react.profiler"),Hd=Symbol.for("react.consumer"),Rd=Symbol.for("react.context"),Yd=Symbol.for("react.forward_ref"),qd=Symbol.for("react.suspense"),Bd=Symbol.for("react.memo"),F0=Symbol.for("react.lazy"),xd=Symbol.for("react.activity"),Gd=Symbol.for("react.view_transition"),K0=Symbol.iterator;function pd(l){return l===null||typeof l!="object"?null:(l=K0&&l[K0]||l["@@iterator"],typeof l=="function"?l:null)}var $0={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},k0=Object.assign,I0={};function Lu(l,t,u){this.props=l,this.context=t,this.refs=I0,this.updater=u||$0}Lu.prototype.isReactComponent={};Lu.prototype.setState=function(l,t){if(typeof l!="object"&&typeof l!="function"&&l!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,l,t,"setState")};Lu.prototype.forceUpdate=function(l){this.updater.enqueueForceUpdate(this,l,"forceUpdate")};function P0(){}P0.prototype=Lu.prototype;function Qf(l,t,u){this.props=l,this.context=t,this.refs=I0,this.updater=u||$0}var jf=Qf.prototype=new P0;jf.constructor=Qf;k0(jf,Lu.prototype);jf.isPureReactComponent=!0;var J0=Array.isArray;function pf(){}var L={H:null,A:null,T:null,S:null},lo=Object.prototype.hasOwnProperty;function Vf(l,t,u){var a=u.ref;return{$$typeof:Xf,type:l,key:t,ref:a!==void 0?a:null,props:u}}function Xd(l,t){return Vf(l.type,t,l.props)}function Zf(l){return typeof l=="object"&&l!==null&&l.$$typeof===Xf}function Qd(l){var t={"=":"=0",":":"=2"};return"$"+l.replace(/[=:]/g,function(u){return t[u]})}var w0=/\/+/g;function Gf(l,t){return typeof l=="object"&&l!==null&&l.key!=null?Qd(""+l.key):t.toString(36)}function jd(l){switch(l.status){case"fulfilled":return l.value;case"rejected":throw l.reason;default:switch(typeof l.status=="string"?l.then(pf,pf):(l.status="pending",l.then(function(t){l.status==="pending"&&(l.status="fulfilled",l.value=t)},function(t){l.status==="pending"&&(l.status="rejected",l.reason=t)})),l.status){case"fulfilled":return l.value;case"rejected":throw l.reason}}throw l}function Zu(l,t,u,a,n){var e=typeof l;(e==="undefined"||e==="boolean")&&(l=null);var f=!1;if(l===null)f=!0;else switch(e){case"bigint":case"string":case"number":f=!0;break;case"object":switch(l.$$typeof){case Xf:case Md:f=!0;break;case F0:return f=l._init,Zu(f(l._payload),t,u,a,n)}}if(f)return n=n(l),f=a===""?"."+Gf(l,0):a,J0(n)?(u="",f!=null&&(u=f.replace(w0,"$&/")+"/"),Zu(n,t,u,"",function(v){return v})):n!=null&&(Zf(n)&&(n=Xd(n,u+(n.key==null||l&&l.key===n.key?"":(""+n.key).replace(w0,"$&/")+"/")+f)),t.push(n)),1;f=0;var i=a===""?".":a+":";if(J0(l))for(var c=0;c<l.length;c++)a=l[c],e=i+Gf(a,c),f+=Zu(a,t,u,e,n);else if(c=pd(l),typeof c=="function")for(l=c.call(l),c=0;!(a=l.next()).done;)a=a.value,e=i+Gf(a,c++),f+=Zu(a,t,u,e,n);else if(e==="object"){if(typeof l.then=="function")return Zu(jd(l),t,u,a,n);throw t=String(l),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(l).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return f}function Jn(l,t,u){if(l==null)return l;var a=[],n=0;return Zu(l,a,"","",function(e){return t.call(u,e,n++)}),a}function Vd(l){if(l._status===-1){var t=l._result,u=t();u.then(function(a){(l._status===0||l._status===-1)&&(l._status=1,l._result=a,u.status===void 0&&(u.status="fulfilled",u.value=a))},function(a){(l._status===0||l._status===-1)&&(l._status=2,l._result=a,u.status===void 0&&(u.status="rejected",u.reason=a))}),l._status===-1&&(l._status=0,l._result=u)}if(l._status===1)return l._result.default;throw l._result}var W0=typeof reportError=="function"?reportError:function(l){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof l=="object"&&l!==null&&typeof l.message=="string"?String(l.message):String(l),error:l});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",l);return}console.error(l)};function to(l){var t=L.T,u={};u.types=t!==null?t.types:null,L.T=u;try{var a=l(),n=L.S;n!==null&&n(u,a),typeof a=="object"&&a!==null&&typeof a.then=="function"&&a.then(pf,W0)}catch(e){W0(e)}finally{t!==null&&u.types!==null&&(t.types=u.types),L.T=t}}function uo(l){var t=L.T;if(t!==null){var u=t.types;u===null?t.types=[l]:u.indexOf(l)===-1&&u.push(l)}else to(uo.bind(null,l))}var Zd={map:Jn,forEach:function(l,t,u){Jn(l,function(){t.apply(this,arguments)},u)},count:function(l){var t=0;return Jn(l,function(){t++}),t},toArray:function(l){return Jn(l,function(t){return t})||[]},only:function(l){if(!Zf(l))throw Error("React.Children.only expected to receive a single React element child.");return l}};A.Activity=xd;A.Children=Zd;A.Component=Lu;A.Fragment=Dd;A.Profiler=Cd;A.PureComponent=Qf;A.StrictMode=Ud;A.Suspense=qd;A.ViewTransition=Gd;A.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=L;A.__COMPILER_RUNTIME={__proto__:null,c:function(l){return L.H.useMemoCache(l)}};A.addTransitionType=uo;A.cache=function(l){return function(){return l.apply(null,arguments)}};A.cacheSignal=function(){return null};A.cloneElement=function(l,t,u){if(l==null)throw Error("The argument must be a React element, but you passed "+l+".");var a=k0({},l.props),n=l.key;if(t!=null)for(e in t.key!==void 0&&(n=""+t.key),t)!lo.call(t,e)||e==="key"||e==="__self"||e==="__source"||e==="ref"&&t.ref===void 0||(a[e]=t[e]);var e=arguments.length-2;if(e===1)a.children=u;else if(1<e){for(var f=Array(e),i=0;i<e;i++)f[i]=arguments[i+2];a.children=f}return Vf(l.type,n,a)};A.createContext=function(l){return l={$$typeof:Rd,_currentValue:l,_currentValue2:l,_threadCount:0,Provider:null,Consumer:null},l.Provider=l,l.Consumer={$$typeof:Hd,_context:l},l};A.createElement=function(l,t,u){var a,n={},e=null;if(t!=null)for(a in t.key!==void 0&&(e=""+t.key),t)lo.call(t,a)&&a!=="key"&&a!=="__self"&&a!=="__source"&&(n[a]=t[a]);var f=arguments.length-2;if(f===1)n.children=u;else if(1<f){for(var i=Array(f),c=0;c<f;c++)i[c]=arguments[c+2];n.children=i}if(l&&l.defaultProps)for(a in f=l.defaultProps,f)n[a]===void 0&&(n[a]=f[a]);return Vf(l,e,n)};A.createRef=function(){return{current:null}};A.forwardRef=function(l){return{$$typeof:Yd,render:l}};A.isValidElement=Zf;A.lazy=function(l){return{$$typeof:F0,_payload:{_status:-1,_result:l},_init:Vd}};A.memo=function(l,t){return{$$typeof:Bd,type:l,compare:t===void 0?null:t}};A.startTransition=to;A.unstable_useCacheRefresh=function(){return L.H.useCacheRefresh()};A.use=function(l){return L.H.use(l)};A.useActionState=function(l,t,u){return L.H.useActionState(l,t,u)};A.useCallback=function(l,t){return L.H.useCallback(l,t)};A.useContext=function(l){return L.H.useContext(l)};A.useDebugValue=function(){};A.useDeferredValue=function(l,t){return L.H.useDeferredValue(l,t)};A.useEffect=function(l,t){return L.H.useEffect(l,t)};A.useEffectEvent=function(l){return L.H.useEffectEvent(l)};A.useId=function(){return L.H.useId()};A.useImperativeHandle=function(l,t,u){return L.H.useImperativeHandle(l,t,u)};A.useInsertionEffect=function(l,t){return L.H.useInsertionEffect(l,t)};A.useLayoutEffect=function(l,t){return L.H.useLayoutEffect(l,t)};A.useMemo=function(l,t){return L.H.useMemo(l,t)};A.useOptimistic=function(l,t){return L.H.useOptimistic(l,t)};A.useReducer=function(l,t,u){return L.H.useReducer(l,t,u)};A.useRef=function(l){return L.H.useRef(l)};A.useState=function(l){return L.H.useState(l)};A.useSyncExternalStore=function(l,t,u){return L.H.useSyncExternalStore(l,t,u)};A.useTransition=function(){return L.H.useTransition()};A.version="19.3.1"});var ja=it((z2,no)=>{"use strict";no.exports=ao()});var fo=it(wn=>{"use strict";var Ld=Symbol.for("react.transitional.element"),Kd=Symbol.for("react.fragment");function eo(l,t,u){var a=null;if(u!==void 0&&(a=""+u),t.key!==void 0&&(a=""+t.key),"key"in t){u={};for(var n in t)n!=="key"&&(u[n]=t[n])}else u=t;return t=u.ref,{$$typeof:Ld,type:l,key:a,ref:t!==void 0?t:null,props:u}}wn.Fragment=Kd;wn.jsx=eo;wn.jsxs=eo});var Wn=it((_2,io)=>{"use strict";io.exports=fo()});var To=it(W=>{"use strict";function wf(l,t){var u=l.length;l.push(t);l:for(;0<u;){var a=u-1>>>1,n=l[a];if(0<Fn(n,t))l[a]=t,l[u]=n,u=a;else break l}}function ct(l){return l.length===0?null:l[0]}function kn(l){if(l.length===0)return null;var t=l[0],u=l.pop();if(u!==t){l[0]=u;l:for(var a=0,n=l.length,e=n>>>1;a<e;){var f=2*(a+1)-1,i=l[f],c=f+1,v=l[c];if(0>Fn(i,u))c<n&&0>Fn(v,i)?(l[a]=v,l[c]=u,a=c):(l[a]=i,l[f]=u,a=f);else if(c<n&&0>Fn(v,u))l[a]=v,l[c]=u,a=c;else break l}}return t}function Fn(l,t){var u=l.sortIndex-t.sortIndex;return u!==0?u:l.id-t.id}W.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(co=performance,W.unstable_now=function(){return co.now()}):(Lf=Date,oo=Lf.now(),W.unstable_now=function(){return Lf.now()-oo});var co,Lf,oo,Ot=[],Qt=[],Jd=1,Ll=null,Tl=3,Wf=!1,Va=!1,Za=!1,Ff=!1,yo=typeof setTimeout=="function"?setTimeout:null,ho=typeof clearTimeout=="function"?clearTimeout:null,vo=typeof setImmediate<"u"?setImmediate:null;function $n(l){for(var t=ct(Qt);t!==null;){if(t.callback===null)kn(Qt);else if(t.startTime<=l)kn(Qt),t.sortIndex=t.expirationTime,wf(Ot,t);else break;t=ct(Qt)}}function $f(l){if(Za=!1,$n(l),!Va)if(ct(Ot)!==null)Va=!0,Ju||(Ju=!0,Ku());else{var t=ct(Qt);t!==null&&kf($f,t.startTime-l)}}var Ju=!1,La=-1,go=5,so=-1;function So(){return Ff?!0:!(W.unstable_now()-so<go)}function Kf(){if(Ff=!1,Ju){var l=W.unstable_now();so=l;var t=!0;try{l:{Va=!1,Za&&(Za=!1,ho(La),La=-1),Wf=!0;var u=Tl;try{t:{for($n(l),Ll=ct(Ot);Ll!==null&&!(Ll.expirationTime>l&&So());){var a=Ll.callback;if(typeof a=="function"){Ll.callback=null,Tl=Ll.priorityLevel;var n=a(Ll.expirationTime<=l);if(l=W.unstable_now(),typeof n=="function"){Ll.callback=n,$n(l),t=!0;break t}Ll===ct(Ot)&&kn(Ot),$n(l)}else kn(Ot);Ll=ct(Ot)}if(Ll!==null)t=!0;else{var e=ct(Qt);e!==null&&kf($f,e.startTime-l),t=!1}}break l}finally{Ll=null,Tl=u,Wf=!1}t=void 0}}finally{t?Ku():Ju=!1}}}var Ku;typeof vo=="function"?Ku=function(){vo(Kf)}:typeof MessageChannel<"u"?(Jf=new MessageChannel,mo=Jf.port2,Jf.port1.onmessage=Kf,Ku=function(){mo.postMessage(null)}):Ku=function(){yo(Kf,0)};var Jf,mo;function kf(l,t){La=yo(function(){l(W.unstable_now())},t)}W.unstable_IdlePriority=5;W.unstable_ImmediatePriority=1;W.unstable_LowPriority=4;W.unstable_NormalPriority=3;W.unstable_Profiling=null;W.unstable_UserBlockingPriority=2;W.unstable_cancelCallback=function(l){l.callback=null};W.unstable_forceFrameRate=function(l){0>l||125<l?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):go=0<l?Math.floor(1e3/l):5};W.unstable_getCurrentPriorityLevel=function(){return Tl};W.unstable_next=function(l){switch(Tl){case 1:case 2:case 3:var t=3;break;default:t=Tl}var u=Tl;Tl=t;try{return l()}finally{Tl=u}};W.unstable_requestPaint=function(){Ff=!0};W.unstable_runWithPriority=function(l,t){switch(l){case 1:case 2:case 3:case 4:case 5:break;default:l=3}var u=Tl;Tl=l;try{return t()}finally{Tl=u}};W.unstable_scheduleCallback=function(l,t,u){var a=W.unstable_now();switch(typeof u=="object"&&u!==null?(u=u.delay,u=typeof u=="number"&&0<u?a+u:a):u=a,l){case 1:var n=-1;break;case 2:n=250;break;case 5:n=1073741823;break;case 4:n=1e4;break;default:n=5e3}return n=u+n,l={id:Jd++,callback:t,priorityLevel:l,startTime:u,expirationTime:n,sortIndex:-1},u>a?(l.sortIndex=u,wf(Qt,l),ct(Ot)===null&&l===ct(Qt)&&(Za?(ho(La),La=-1):Za=!0,kf($f,u-a))):(l.sortIndex=n,wf(Ot,l),Va||Wf||(Va=!0,Ju||(Ju=!0,Ku()))),l};W.unstable_shouldYield=So;W.unstable_wrapCallback=function(l){var t=Tl;return function(){var u=Tl;Tl=t;try{return l.apply(this,arguments)}finally{Tl=u}}}});var ro=it((N2,Eo)=>{"use strict";Eo.exports=To()});var Oo=it(El=>{"use strict";var wd=ja();function zo(l){var t="https://react.dev/errors/"+l;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var u=2;u<arguments.length;u++)t+="&args[]="+encodeURIComponent(arguments[u])}return"Minified React error #"+l+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function jt(){}var bl={d:{f:jt,r:function(){throw Error(zo(522))},D:jt,C:jt,L:jt,m:jt,X:jt,S:jt,M:jt},p:0,findDOMNode:null},Wd=Symbol.for("react.portal"),Fd=Symbol.for("react.recoverable"),bo=Symbol.for("react.optimistic_key");function $d(l,t,u){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Wd,key:a==null?null:a===bo?bo:""+a,children:l,containerInfo:t,implementation:u}}var Ka=wd.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function In(l,t){if(l==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}El.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=bl;El.browser=function(l){return{$$typeof:Fd,_reason:l}};El.createPortal=function(l,t){var u=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(zo(299));return $d(l,t,null,u)};El.flushSync=function(l){var t=Ka.T,u=bl.p;try{if(Ka.T=null,bl.p=2,l)return l()}finally{Ka.T=t,bl.p=u,bl.d.f()}};El.preconnect=function(l,t){typeof l=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,bl.d.C(l,t))};El.prefetchDNS=function(l){typeof l=="string"&&bl.d.D(l)};El.preinit=function(l,t){if(typeof l=="string"&&t&&typeof t.as=="string"){var u=t.as,a=In(u,t.crossOrigin),n=typeof t.integrity=="string"?t.integrity:void 0,e=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;u==="style"?bl.d.S(l,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:a,integrity:n,fetchPriority:e}):u==="script"&&bl.d.X(l,{crossOrigin:a,integrity:n,fetchPriority:e,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};El.preinitModule=function(l,t){if(typeof l=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var u=In(t.as,t.crossOrigin);bl.d.M(l,{crossOrigin:u,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&bl.d.M(l)};El.preload=function(l,t){if(typeof l=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var u=t.as,a=In(u,t.crossOrigin);bl.d.L(l,u,{crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};El.preloadModule=function(l,t){if(typeof l=="string")if(t){var u=In(t.as,t.crossOrigin);bl.d.m(l,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:u,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else bl.d.m(l)};El.requestFormReset=function(l){bl.d.r(l)};El.unstable_batchedUpdates=function(l,t){return l(t)};El.useFormState=function(l,t,u){return Ka.H.useFormState(l,t,u)};El.useFormStatus=function(){return Ka.H.useHostTransitionStatus()};El.version="19.3.1"});var No=it((D2,Ao)=>{"use strict";function _o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(_o)}catch(l){console.error(l)}}_o(),Ao.exports=Oo()});var yd=it(qf=>{"use strict";var fl=ro(),mv=ja(),kd=No();function T(l){var t="https://react.dev/errors/"+l;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var u=2;u<arguments.length;u++)t+="&args[]="+encodeURIComponent(arguments[u])}return"Minified React error #"+l+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function yv(l){return!(!l||l.nodeType!==1&&l.nodeType!==9&&l.nodeType!==11)}function Yn(l){for(var t=l,u=t;u&&!u.alternate;)t=u,(t.flags&4098)!==0&&(l=t.return),u=t.return;for(;t.return;)t=t.return;return t.tag===3?l:null}function dv(l){if(l.tag===13){var t=l.memoizedState;if(t===null&&(l=l.alternate,l!==null&&(t=l.memoizedState)),t!==null)return t.dehydrated}return null}function hv(l){if(l.tag===31){var t=l.memoizedState;if(t===null&&(l=l.alternate,l!==null&&(t=l.memoizedState)),t!==null)return t.dehydrated}return null}function Mo(l){if(Yn(l)!==l)throw Error(T(188))}function Id(l){var t=l.alternate;if(!t){if(t=Yn(l),t===null)throw Error(T(188));return t!==l?null:l}for(var u=l,a=t;;){var n=u.return;if(n===null)break;var e=n.alternate;if(e===null){if(a=n.return,a!==null){u=a;continue}break}if(n.child===e.child){for(e=n.child;e;){if(e===u)return Mo(n),l;if(e===a)return Mo(n),t;e=e.sibling}throw Error(T(188))}if(u.return!==a.return)u=n,a=e;else{for(var f=!1,i=n.child;i;){if(i===u){f=!0,u=n,a=e;break}if(i===a){f=!0,a=n,u=e;break}i=i.sibling}if(!f){for(i=e.child;i;){if(i===u){f=!0,u=e,a=n;break}if(i===a){f=!0,a=e,u=n;break}i=i.sibling}if(!f)throw Error(T(189))}}if(u.alternate!==a)throw Error(T(190))}if(u.tag!==3)throw Error(T(188));return u.stateNode.current===u?l:t}function gv(l){var t=l.tag;if(t===5||t===26||t===27||t===6)return l;for(l=l.child;l!==null;){if(t=gv(l),t!==null)return t;l=l.sibling}return null}function Hl(l,t,u,a,n,e){for(;l!==null;){if((l.tag===5||l.tag===27||l.tag===6)&&u(l,a,n,e)||(l.tag!==22||l.memoizedState===null)&&(t||l.tag!==5&&l.tag!==27)&&Hl(l.child,t,u,a,n,e))return!0;l=l.sibling}return!1}function Gu(l){for(l=l.return;l!==null;){if(l.tag===3||l.tag===5||l.tag===27)return l;l=l.return}return null}function Do(l){var t=!1;for(l=l.return;l!==null&&(l.tag===4&&(t=!0),!(l.tag===3||l.tag===5||l.tag===27));)l=l.return;return t}function sv(l){var t=[null,null],u=Gu(l);return u===null||Sv(t,l,u.child,{foundSelf:!1}),t}function Sv(l,t,u,a){for(;u!==null;){if(u===t)a.foundSelf=!0;else if(u.tag===5||u.tag===27||u.tag===6){if(a.foundSelf)return l[1]=u,!0;l[0]=u}else if((u.tag!==22||u.memoizedState===null)&&Sv(l,t,u.child,a))return!0;u=u.sibling}return!1}function el(l){switch(l.tag){case 5:case 27:case 6:return l.stateNode;case 3:return l.stateNode.containerInfo;default:throw Error(T(559))}}var Pu=null,Ui=null;function Pd(l,t,u){return l===u?!0:l===t?(Pu=l,!0):!1}function lh(l,t,u){return l===u?(Ui=l,!1):l===t?(Ui!==null&&(Pu=l),!0):!1}function Uo(l){if(l===null)return null;do l=l===null?null:l.return;while(l&&l.tag!==5&&l.tag!==27&&l.tag!==3);return l||null}function Ci(l,t,u){for(var a=0,n=l;n;n=u(n))a++;n=0;for(var e=t;e;e=u(e))n++;for(;0<a-n;)l=u(l),a--;for(;0<n-a;)t=u(t),n--;for(;a--;){if(l===t||t!==null&&l===t.alternate)return l;l=u(l),t=u(t)}return null}var Z=Object.assign,th=Symbol.for("react.element"),Pn=Symbol.for("react.transitional.element"),Ia=Symbol.for("react.portal"),la=Symbol.for("react.fragment"),Tv=Symbol.for("react.strict_mode"),Hi=Symbol.for("react.profiler"),Ev=Symbol.for("react.consumer"),ht=Symbol.for("react.context"),Qc=Symbol.for("react.forward_ref"),Ri=Symbol.for("react.suspense"),Yi=Symbol.for("react.suspense_list"),jc=Symbol.for("react.memo"),Kt=Symbol.for("react.lazy");Symbol.for("react.scope");var qi=Symbol.for("react.activity"),uh=Symbol.for("react.legacy_hidden");Symbol.for("react.tracing_marker");var ah=Symbol.for("react.memo_cache_sentinel"),Bi=Symbol.for("react.view_transition"),nh=Symbol.for("react.recoverable"),Co=Symbol.iterator;function Ja(l){return l===null||typeof l!="object"?null:(l=Co&&l[Co]||l["@@iterator"],typeof l=="function"?l:null)}var eh=Symbol.for("react.client.reference");function xi(l){if(l==null)return null;if(typeof l=="function")return l.$$typeof===eh?null:l.displayName||l.name||null;if(typeof l=="string")return l;switch(l){case la:return"Fragment";case Hi:return"Profiler";case Tv:return"StrictMode";case Ri:return"Suspense";case Yi:return"SuspenseList";case qi:return"Activity";case Bi:return"ViewTransition"}if(typeof l=="object")switch(l.$$typeof){case Ia:return"Portal";case ht:return l.displayName||"Context";case Ev:return(l._context.displayName||"Context")+".Consumer";case Qc:var t=l.render;return l=l.displayName,l||(l=t.displayName||t.name||"",l=l!==""?"ForwardRef("+l+")":"ForwardRef"),l;case jc:return t=l.displayName||null,t!==null?t:xi(l.type)||"Memo";case Kt:t=l._payload,l=l._init;try{return xi(l(t))}catch{}}return null}var Pa=Array.isArray,_=mv.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,x=kd.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,_u={pending:!1,data:null,method:null,action:null},Gi=[],ta=-1;function bt(l){return{current:l}}function hl(l){0>ta||(l.current=Gi[ta],Gi[ta]=null,ta--)}function w(l,t){ta++,Gi[ta]=l.current,l.current=t}var Tt=bt(null),Sn=bt(null),lu=bt(null),Xe=bt(null);function Qe(l,t){switch(w(lu,t),w(Sn,l),w(Tt,null),t.nodeType){case 9:case 11:l=(l=t.documentElement)&&(l=l.namespaceURI)?L1(l):0;break;default:if(l=t.tagName,t=t.namespaceURI)t=L1(t),l=jy(t,l);else switch(l){case"svg":l=1;break;case"math":l=2;break;default:l=0}}hl(Tt),w(Tt,l)}function ba(){hl(Tt),hl(Sn),hl(lu)}function pi(l){var t=l.memoizedState;t!==null&&(Ha._currentValue=t.memoizedState,w(Xe,l)),t=Tt.current;var u=jy(t,l.type);t!==u&&(w(Sn,l),w(Tt,u))}function je(l){Sn.current===l&&(hl(Tt),hl(Sn)),Xe.current===l&&(hl(Xe),Ha._currentValue=_u)}var If,Ho;function Zt(l){if(If===void 0)try{throw Error()}catch(u){var t=u.stack.trim().match(/\n( *(at )?)/);If=t&&t[1]||"",Ho=-1<u.stack.indexOf(`
    at`)?" (<anonymous>)":-1<u.stack.indexOf("@")?"@unknown:0:0":""}return`
`+If+l+Ho}var Pf=!1;function li(l,t){if(!l||Pf)return"";Pf=!0;var u=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(t){var S=function(){throw Error()};if(Object.defineProperty(S.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(S,[])}catch(E){var m=E}Reflect.construct(l,[],S)}else{try{S.call()}catch(E){m=E}S=!1;try{var h=Object.getOwnPropertyDescriptor(l.prototype,"props");Object.defineProperty(l.prototype,"props",{configurable:!0,set:function(){throw Error()}}),S=!0,new l}finally{S&&(h!==void 0?Object.defineProperty(l.prototype,"props",h):delete l.prototype.props)}}}else{try{throw Error()}catch(E){m=E}(S=l())&&typeof S.catch=="function"&&S.catch(function(){})}}catch(E){if(E&&m&&typeof E.stack=="string")return[E.stack,m.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var n=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");n&&n.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var e=a.DetermineComponentFrameRoot(),f=e[0],i=e[1];if(f&&i){var c=f.split(`
`),v=i.split(`
`);for(n=a=0;a<c.length&&!c[a].includes("DetermineComponentFrameRoot");)a++;for(;n<v.length&&!v[n].includes("DetermineComponentFrameRoot");)n++;if(a===c.length||n===v.length)for(a=c.length-1,n=v.length-1;1<=a&&0<=n&&c[a]!==v[n];)n--;for(;1<=a&&0<=n;a--,n--)if(c[a]!==v[n]){if(a!==1||n!==1)do if(a--,n--,0>n||c[a]!==v[n]){var g=`
`+c[a].replace(" at new "," at ");return l.displayName&&g.includes("<anonymous>")&&(g=g.replace("<anonymous>",l.displayName)),g}while(1<=a&&0<=n);break}}}finally{Pf=!1,Error.prepareStackTrace=u}return(u=l?l.displayName||l.name:"")?Zt(u):""}function fh(l,t){switch(l.tag){case 26:case 27:case 5:return Zt(l.type);case 16:return Zt("Lazy");case 13:return l.child!==t&&t!==null?Zt("Suspense Fallback"):Zt("Suspense");case 19:return Zt("SuspenseList");case 0:case 15:return li(l.type,!1);case 11:return li(l.type.render,!1);case 1:return li(l.type,!0);case 31:return Zt("Activity");case 30:return Zt("ViewTransition");default:return""}}function Ro(l){try{var t="",u=null;do t+=fh(l,u),u=l,l=l.return;while(l);return t}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var Xi=Object.prototype.hasOwnProperty,Vc=fl.unstable_scheduleCallback,ti=fl.unstable_cancelCallback,ih=fl.unstable_shouldYield,ch=fl.unstable_requestPaint,pl=fl.unstable_now,oh=fl.unstable_getCurrentPriorityLevel,rv=fl.unstable_ImmediatePriority,bv=fl.unstable_UserBlockingPriority,Ve=fl.unstable_NormalPriority,vh=fl.unstable_LowPriority,zv=fl.unstable_IdlePriority,mh=fl.log,yh=fl.unstable_setDisableYieldValue,qn=null,Xl=null;function Wt(l){if(typeof mh=="function"&&yh(l),Xl&&typeof Xl.setStrictMode=="function")try{Xl.setStrictMode(qn,l)}catch{}}var Ql=Math.clz32?Math.clz32:gh,dh=Math.log,hh=Math.LN2;function gh(l){return l>>>=0,l===0?32:31-(dh(l)/hh|0)|0}var le=256,te=262144,ue=4194304;function Eu(l){var t=l&42;if(t!==0)return t;switch(l&-l){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return l&-l;case 262144:case 524288:case 1048576:case 2097152:return l&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return l&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return l}}function gf(l,t,u){var a=l.pendingLanes;if(a===0)return 0;var n=0,e=l.suspendedLanes,f=l.pingedLanes;l=l.warmLanes;var i=a&134217727;return i!==0?(a=i&~e,a!==0?n=Eu(a):(f&=i,f!==0?n=Eu(f):u||(u=i&~l,u!==0&&(n=Eu(u))))):(i=a&~e,i!==0?n=Eu(i):f!==0?n=Eu(f):u||(u=a&~l,u!==0&&(n=Eu(u)))),n===0?0:t!==0&&t!==n&&(t&e)===0&&(e=n&-n,u=t&-t,e>=u||e===32&&(u&4194048)!==0)?t:n}function Bn(l,t){return(l.pendingLanes&~(l.suspendedLanes&~l.pingedLanes)&t)===0}function Ov(l,t){(t&8)!==0&&(t|=t&32);var u=l.entangledLanes;if(u!==0)for(l=l.entanglements,u&=t;0<u;){var a=31-Ql(u),n=1<<a;t|=l[a],u&=~n}return t}function sh(l,t){switch(l){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function _v(){var l=ue;return ue<<=1,(ue&62914560)===0&&(ue=4194304),l}function ui(l){for(var t=[],u=0;31>u;u++)t.push(l);return t}function xn(l,t){l.pendingLanes|=t,t!==268435456&&(l.suspendedLanes=0,l.pingedLanes=0,l.warmLanes=0)}function Sh(l,t,u,a,n,e){var f=l.pendingLanes;l.pendingLanes=u,l.suspendedLanes=0,l.pingedLanes=0,l.warmLanes=0,l.expiredLanes&=u,l.entangledLanes&=u,l.errorRecoveryDisabledLanes&=u,l.shellSuspendCounter=0;var i=l.entanglements,c=l.expirationTimes,v=l.hiddenUpdates;for(u=f&~u;0<u;){var g=31-Ql(u),S=1<<g;i[g]=0,c[g]=-1;var m=v[g];if(m!==null)for(v[g]=null,g=0;g<m.length;g++){var h=m[g];h!==null&&(h.lane&=-536870913)}u&=~S}a!==0&&Av(l,a,0),e!==0&&n===0&&l.tag!==0&&(l.suspendedLanes|=e&~(f&~t))}function Av(l,t,u){l.pendingLanes|=t,l.suspendedLanes&=~t;var a=31-Ql(t);l.entangledLanes|=t,l.entanglements[a]=l.entanglements[a]|1073741824|u&261930}function Nv(l,t){var u=l.entangledLanes|=t;for(l=l.entanglements;u;){var a=31-Ql(u),n=1<<a;n&t|l[a]&t&&(l[a]|=t),u&=~n}}function Mv(l,t){var u=t&-t;return u=(u&42)!==0?1:Zc(u),(u&(l.suspendedLanes|t))!==0?0:u}function Zc(l){switch(l){case 2:l=1;break;case 8:l=4;break;case 32:l=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:l=128;break;case 268435456:l=134217728;break;default:l=0}return l}function Lc(l){return l&=-l,2<l?8<l?(l&134217727)!==0?32:268435456:8:2}function Dv(){var l=x.p;return l!==0?l:(l=window.event,l===void 0?32:od(l.type))}function Yo(l,t){var u=x.p;try{return x.p=l,t()}finally{x.p=u}}var xt=Math.random().toString(36).slice(2),yl="__reactFiber$"+xt,Rl="__reactProps$"+xt,qa="__reactContainer$"+xt,qo="__reactEvents$"+xt,Th="__reactListeners$"+xt,Eh="__reactHandles$"+xt,Bo="__reactResources$"+xt,Gn="__reactMarker$"+xt,Ze="__reactLoad$"+xt;function sf(l){delete l[yl],delete l[Rl],delete l[Th],delete l[Eh]}function zu(l){var t;if(t=l[yl])return t;for(var u=l.parentNode;u;){if(t=u[qa]||u[yl]){if(u=t.alternate,t.child!==null||u!==null&&u.child!==null)for(l=I1(l);l!==null;){if(u=l[yl])return u;l=I1(l)}return t}l=u,u=l.parentNode}return null}function Ba(l){if(l=l[yl]||l[qa]){var t=l.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return l}return null}function ln(l){var t=l.tag;if(t===5||t===26||t===27||t===6)return l.stateNode;throw Error(T(33))}function ma(l){var t=l[Bo];return t||(t=l[Bo]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function ol(l){l[Gn]=!0}function Uv(l){l[Ze]=void 0}var Cv=new Set,Hv={};function pu(l,t){za(l,t),za(l+"Capture",t)}function za(l,t){for(Hv[l]=t,l=0;l<t.length;l++)Cv.add(t[l])}var rh=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),xo={},Go={};function bh(l){return Xi.call(Go,l)?!0:Xi.call(xo,l)?!1:rh.test(l)?Go[l]=!0:(xo[l]=!0,!1)}var q=!1;function po(){var l=q;return q=!1,l}function re(l,t,u){if(bh(t))if(u===null)l.removeAttribute(t);else{switch(typeof u){case"undefined":case"function":case"symbol":l.removeAttribute(t);return;case"boolean":var a=t.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){l.removeAttribute(t);return}}l.setAttribute(t,u)}}function ae(l,t,u){if(u===null)l.removeAttribute(t);else{switch(typeof u){case"undefined":case"function":case"symbol":case"boolean":l.removeAttribute(t);return}l.setAttribute(t,u)}}function _t(l,t,u,a){if(a===null)l.removeAttribute(u);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":l.removeAttribute(u);return}l.setAttributeNS(t,u,a)}}function ql(l){switch(typeof l){case"bigint":case"boolean":case"number":case"string":case"undefined":return l;case"object":return l;default:return""}}function Rv(l){var t=l.type;return(l=l.nodeName)&&l.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function zh(l,t,u){var a=Object.getOwnPropertyDescriptor(l.constructor.prototype,t);if(!l.hasOwnProperty(t)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var n=a.get,e=a.set;return Object.defineProperty(l,t,{configurable:!0,get:function(){return n.call(this)},set:function(f){u=""+f,e.call(this,f)}}),Object.defineProperty(l,t,{enumerable:a.enumerable}),{getValue:function(){return u},setValue:function(f){u=""+f},stopTracking:function(){l._valueTracker=null,delete l[t]}}}}function Qi(l){if(!l._valueTracker){var t=Rv(l)?"checked":"value";l._valueTracker=zh(l,t,""+l[t])}}function Yv(l){if(!l)return!1;var t=l._valueTracker;if(!t)return!0;var u=t.getValue(),a="";return l&&(a=Rv(l)?l.checked?"true":"false":l.value),l=a,l!==u?(t.setValue(l),!0):!1}var Oh=/[\n"\\]/g;function Fl(l){return l.replace(Oh,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function ji(l,t,u,a,n,e,f,i){l.name="",f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"?l.type=f:l.removeAttribute("type"),t!=null?f==="number"?(t===0&&l.value===""||l.value!=t)&&(l.value=""+ql(t)):l.value!==""+ql(t)&&(l.value=""+ql(t)):f!=="submit"&&f!=="reset"||l.removeAttribute("value"),t!=null?f==="number"&&l.value==t?ai(l,ql(l.value)):ai(l,ql(t)):u!=null?ai(l,ql(u)):a!=null&&l.removeAttribute("value"),n==null&&e!=null&&(l.defaultChecked=!!e),n!=null&&(l.checked=n&&typeof n!="function"&&typeof n!="symbol"),i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"?l.name=""+ql(i):l.removeAttribute("name")}function qv(l,t,u,a,n,e,f,i){if(e!=null&&typeof e!="function"&&typeof e!="symbol"&&typeof e!="boolean"&&(l.type=e),t!=null||u!=null){if(!(e!=="submit"&&e!=="reset"||t!=null)){Qi(l);return}u=u!=null?""+ql(u):"",t=t!=null?""+ql(t):u,i||t===l.value||(l.value=t),l.defaultValue=t}a=a??n,a=typeof a!="function"&&typeof a!="symbol"&&!!a,l.checked=i?l.checked:!!a,l.defaultChecked=!!a,f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(l.name=f),Qi(l)}function ai(l,t){l.defaultValue!==""+t&&(l.defaultValue=""+t)}function ya(l,t,u,a){if(l=l.options,t){t={};for(var n=0;n<u.length;n++)t["$"+u[n]]=!0;for(u=0;u<l.length;u++)n=t.hasOwnProperty("$"+l[u].value),l[u].selected!==n&&(l[u].selected=n),n&&a&&(l[u].defaultSelected=!0)}else{for(u=""+ql(u),t=null,n=0;n<l.length;n++){if(l[n].value===u){l[n].selected=!0,a&&(l[n].defaultSelected=!0);return}t!==null||l[n].disabled||(t=l[n])}t!==null&&(t.selected=!0)}}function Bv(l,t,u){if(t!=null&&(t=""+ql(t),t!==l.value&&(l.value=t),u==null)){l.defaultValue!==t&&(l.defaultValue=t);return}l.defaultValue=u!=null?""+ql(u):""}function xv(l,t,u,a){if(t==null){if(a!=null){if(u!=null)throw Error(T(92));if(Pa(a)){if(1<a.length)throw Error(T(93));a=a[0]}u=a}u==null&&(u=""),t=u}u=ql(t),l.defaultValue=u,a=l.textContent,a===u&&a!==""&&a!==null&&(l.value=a),Qi(l)}function Oa(l,t){if(t){var u=l.firstChild;if(u&&u===l.lastChild&&u.nodeType===3){u.nodeValue=t;return}}l.textContent=t}var _h=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Xo(l,t,u){var a=t.indexOf("--")===0;u==null||typeof u=="boolean"||u===""?a?l.setProperty(t,""):t==="float"?l.cssFloat="":l[t]="":a?l.setProperty(t,u):typeof u!="number"||u===0||_h.has(t)?t==="float"?l.cssFloat=u:l[t]=(""+u).trim():l[t]=u+"px"}function Gv(l,t,u){if(t!=null&&typeof t!="object")throw Error(T(62));if(l=l.style,u!=null){for(var a in u)!u.hasOwnProperty(a)||t!=null&&t.hasOwnProperty(a)||(a.indexOf("--")===0?l.setProperty(a,""):a==="float"?l.cssFloat="":l[a]="",q=!0);for(var n in t)a=t[n],t.hasOwnProperty(n)&&u[n]!==a&&(Xo(l,n,a),q=!0)}else for(var e in t)t.hasOwnProperty(e)&&Xo(l,e,t[e])}function Kc(l){if(l.indexOf("-")===-1)return!1;switch(l){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ah=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Nh=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function be(l){return Nh.test(""+l)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":l}function gt(){}var Vi=null;function Jc(l){return l=l.target||l.srcElement||window,l.correspondingUseElement&&(l=l.correspondingUseElement),l.nodeType===3?l.parentNode:l}var ua=null,da=null;function Qo(l){var t=Ba(l);if(t&&(l=t.stateNode)){var u=l[Rl]||null;l:switch(l=t.stateNode,t.type){case"input":if(ji(l,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name),t=u.name,u.type==="radio"&&t!=null){for(u=l;u.parentNode;)u=u.parentNode;for(u=u.querySelectorAll('input[name="'+Fl(""+t)+'"][type="radio"]'),t=0;t<u.length;t++){var a=u[t];if(a!==l&&a.form===l.form){var n=a[Rl]||null;if(!n)throw Error(T(90));ji(a,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name)}}for(t=0;t<u.length;t++)a=u[t],a.form===l.form&&Yv(a)}break l;case"textarea":Bv(l,u.value,u.defaultValue);break l;case"select":t=u.value,t!=null&&ya(l,!!u.multiple,t,!1)}}}var ni=!1;function pv(l,t,u){if(ni)return l(t,u);ni=!0;try{var a=l(t);return a}finally{if(ni=!1,(ua!==null||da!==null)&&(Cf(),ua&&(t=ua,l=da,da=ua=null,Qo(t),l)))for(t=0;t<l.length;t++)Qo(l[t])}}function Tn(l,t){var u=l.stateNode;if(u===null)return null;var a=u[Rl]||null;if(a===null)return null;u=a[t];l:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(l=l.type,a=!(l==="button"||l==="input"||l==="select"||l==="textarea")),l=!a;break l;default:l=!1}if(l)return null;if(u&&typeof u!="function")throw Error(T(231,t,typeof u));return u}var Ct=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Zi=!1;if(Ct)try{wu={},Object.defineProperty(wu,"passive",{get:function(){Zi=!0}}),window.addEventListener("test",wu,wu),window.removeEventListener("test",wu,wu)}catch{Zi=!1}var wu,Ft=null,wc=null,ze=null;function Xv(){if(ze)return ze;var l,t=wc,u=t.length,a,n="value"in Ft?Ft.value:Ft.textContent,e=n.length;for(l=0;l<u&&t[l]===n[l];l++);var f=u-l;for(a=1;a<=f&&t[u-a]===n[e-a];a++);return ze=n.slice(l,1<a?1-a:void 0)}function Oe(l){var t=l.keyCode;return"charCode"in l?(l=l.charCode,l===0&&t===13&&(l=13)):l=t,l===10&&(l=13),32<=l||l===13?l:0}function ne(){return!0}function jo(){return!1}function Al(l){function t(u,a,n,e,f){this._reactName=u,this._targetInst=n,this.type=a,this.nativeEvent=e,this.target=f,this.currentTarget=null;for(var i in l)l.hasOwnProperty(i)&&(u=l[i],this[i]=u?u(e):e[i]);return this.isDefaultPrevented=(e.defaultPrevented!=null?e.defaultPrevented:e.returnValue===!1)?ne:jo,this.isPropagationStopped=jo,this}return Z(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var u=this.nativeEvent;u&&(u.preventDefault?u.preventDefault():typeof u.returnValue!="unknown"&&(u.returnValue=!1),this.isDefaultPrevented=ne)},stopPropagation:function(){var u=this.nativeEvent;u&&(u.stopPropagation?u.stopPropagation():typeof u.cancelBubble!="unknown"&&(u.cancelBubble=!0),this.isPropagationStopped=ne)},persist:function(){},isPersistent:ne}),t}var gu={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(l){return l.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Sf=Al(gu),pn=Z({},gu,{view:0,detail:0}),Mh=Al(pn),ei,fi,wa,Tf=Z({},pn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Wc,button:0,buttons:0,relatedTarget:function(l){return l.relatedTarget===void 0?l.fromElement===l.srcElement?l.toElement:l.fromElement:l.relatedTarget},movementX:function(l){return"movementX"in l?l.movementX:(l!==wa&&(wa&&l.type==="mousemove"?(ei=l.screenX-wa.screenX,fi=l.screenY-wa.screenY):fi=ei=0,wa=l),ei)},movementY:function(l){return"movementY"in l?l.movementY:fi}}),Vo=Al(Tf),Dh=Z({},Tf,{dataTransfer:0}),Uh=Al(Dh),Ch=Z({},pn,{relatedTarget:0}),ii=Al(Ch),Hh=Z({},gu,{animationName:0,elapsedTime:0,pseudoElement:0}),Rh=Al(Hh),Yh=Z({},gu,{clipboardData:function(l){return"clipboardData"in l?l.clipboardData:window.clipboardData}}),qh=Al(Yh),Bh=Z({},gu,{data:0}),Zo=Al(Bh),xh={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Gh={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ph={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Xh(l){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(l):(l=ph[l])?!!t[l]:!1}function Wc(){return Xh}var Qh=Z({},pn,{key:function(l){if(l.key){var t=xh[l.key]||l.key;if(t!=="Unidentified")return t}return l.type==="keypress"?(l=Oe(l),l===13?"Enter":String.fromCharCode(l)):l.type==="keydown"||l.type==="keyup"?Gh[l.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Wc,charCode:function(l){return l.type==="keypress"?Oe(l):0},keyCode:function(l){return l.type==="keydown"||l.type==="keyup"?l.keyCode:0},which:function(l){return l.type==="keypress"?Oe(l):l.type==="keydown"||l.type==="keyup"?l.keyCode:0}}),jh=Al(Qh),Vh=Z({},Tf,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Lo=Al(Vh),Zh=Z({},gu,{submitter:0}),Lh=Al(Zh),Kh=Z({},pn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Wc}),Jh=Al(Kh),wh=Z({},gu,{propertyName:0,elapsedTime:0,pseudoElement:0}),Wh=Al(wh),Fh=Z({},Tf,{deltaX:function(l){return"deltaX"in l?l.deltaX:"wheelDeltaX"in l?-l.wheelDeltaX:0},deltaY:function(l){return"deltaY"in l?l.deltaY:"wheelDeltaY"in l?-l.wheelDeltaY:"wheelDelta"in l?-l.wheelDelta:0},deltaZ:0,deltaMode:0}),$h=Al(Fh),kh=Z({},gu,{newState:0,oldState:0,source:0}),Ih=Al(kh),Ph=[9,13,27,32],Fc=Ct&&"CompositionEvent"in window,an=null;Ct&&"documentMode"in document&&(an=document.documentMode);var lg=Ct&&"TextEvent"in window&&!an,Qv=Ct&&(!Fc||an&&8<an&&11>=an),Ko=" ",Jo=!1;function jv(l,t){switch(l){case"keyup":return Ph.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Vv(l){return l=l.detail,typeof l=="object"&&"data"in l?l.data:null}var aa=!1;function tg(l,t){switch(l){case"compositionend":return Vv(t);case"keypress":return t.which!==32?null:(Jo=!0,Ko);case"textInput":return l=t.data,l===Ko&&Jo?null:l;default:return null}}function ug(l,t){if(aa)return l==="compositionend"||!Fc&&jv(l,t)?(l=Xv(),ze=wc=Ft=null,aa=!1,l):null;switch(l){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Qv&&t.locale!=="ko"?null:t.data;default:return null}}var ag={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function wo(l){var t=l&&l.nodeName&&l.nodeName.toLowerCase();return t==="input"?!!ag[l.type]:t==="textarea"}function Zv(l,t,u,a){ua?da?da.push(a):da=[a]:ua=a,t=yf(t,"onChange"),0<t.length&&(u=new Sf("onChange","change",null,u,a),l.push({event:u,listeners:t}))}var nn=null,En=null;function ng(l){py(l,0)}function Ef(l){var t=ln(l);if(Yv(t))return l}function Wo(l,t){if(l==="change")return t}var Lv=!1;Ct&&(Ct?(fe="oninput"in document,fe||(ci=document.createElement("div"),ci.setAttribute("oninput","return;"),fe=typeof ci.oninput=="function"),ee=fe):ee=!1,Lv=ee&&(!document.documentMode||9<document.documentMode));var ee,fe,ci;function Fo(){nn&&(nn.detachEvent("onpropertychange",Kv),En=nn=null)}function Kv(l){if(l.propertyName==="value"&&Ef(En)){var t=[];Zv(t,En,l,Jc(l)),pv(ng,t)}}function eg(l,t,u){l==="focusin"?(Fo(),nn=t,En=u,nn.attachEvent("onpropertychange",Kv)):l==="focusout"&&Fo()}function fg(l){if(l==="selectionchange"||l==="keyup"||l==="keydown")return Ef(En)}function ig(l,t){if(l==="click")return Ef(t)}function cg(l,t){if(l==="input"||l==="change")return Ef(t)}function og(l,t){return l===t&&(l!==0||1/l===1/t)||l!==l&&t!==t}var Vl=typeof Object.is=="function"?Object.is:og;function rn(l,t){if(Vl(l,t))return!0;if(typeof l!="object"||l===null||typeof t!="object"||t===null)return!1;var u=Object.keys(l),a=Object.keys(t);if(u.length!==a.length)return!1;for(a=0;a<u.length;a++){var n=u[a];if(!Xi.call(t,n)||!Vl(l[n],t[n]))return!1}return!0}function Li(l){if(l=l||(typeof document<"u"?document:void 0),typeof l>"u")return null;try{return l.activeElement||l.body}catch{return l.body}}function $o(l){for(;l&&l.firstChild;)l=l.firstChild;return l}function ko(l,t){var u=$o(l);l=0;for(var a;u;){if(u.nodeType===3){if(a=l+u.textContent.length,l<=t&&a>=t)return{node:u,offset:t-l};l=a}l:{for(;u;){if(u.nextSibling){u=u.nextSibling;break l}u=u.parentNode}u=void 0}u=$o(u)}}function Jv(l,t){return l&&t?l===t?!0:l&&l.nodeType===3?!1:t&&t.nodeType===3?Jv(l,t.parentNode):"contains"in l?l.contains(t):l.compareDocumentPosition?!!(l.compareDocumentPosition(t)&16):!1:!1}function wv(l){l=l!=null&&l.ownerDocument!=null&&l.ownerDocument.defaultView!=null?l.ownerDocument.defaultView:window;for(var t=Li(l.document);t instanceof l.HTMLIFrameElement;){try{var u=typeof t.contentWindow.location.href=="string"}catch{u=!1}if(u)l=t.contentWindow;else break;t=Li(l.document)}return t}function $c(l){var t=l&&l.nodeName&&l.nodeName.toLowerCase();return t&&(t==="input"&&(l.type==="text"||l.type==="search"||l.type==="tel"||l.type==="url"||l.type==="password")||t==="textarea"||l.contentEditable==="true")}var vg=Ct&&"documentMode"in document&&11>=document.documentMode,na=null,Ki=null,en=null,Ji=!1;function Io(l,t,u){var a=u.window===u?u.document:u.nodeType===9?u:u.ownerDocument;Ji||na==null||na!==Li(a)||(a=na,"selectionStart"in a&&$c(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),en&&rn(en,a)||(en=a,a=yf(Ki,"onSelect"),0<a.length&&(t=new Sf("onSelect","select",null,t,u),l.push({event:t,listeners:a}),t.target=na)))}function Su(l,t){var u={};return u[l.toLowerCase()]=t.toLowerCase(),u["Webkit"+l]="webkit"+t,u["Moz"+l]="moz"+t,u}var ea={animationend:Su("Animation","AnimationEnd"),animationiteration:Su("Animation","AnimationIteration"),animationstart:Su("Animation","AnimationStart"),transitionrun:Su("Transition","TransitionRun"),transitionstart:Su("Transition","TransitionStart"),transitioncancel:Su("Transition","TransitionCancel"),transitionend:Su("Transition","TransitionEnd")},oi={},Wv={};Ct&&(Wv=document.createElement("div").style,"AnimationEvent"in window||(delete ea.animationend.animation,delete ea.animationiteration.animation,delete ea.animationstart.animation),"TransitionEvent"in window||delete ea.transitionend.transition);function Xu(l){if(oi[l])return oi[l];if(!ea[l])return l;var t=ea[l],u;for(u in t)if(t.hasOwnProperty(u)&&u in Wv)return oi[l]=t[u];return l}var Fv=Xu("animationend"),$v=Xu("animationiteration"),kv=Xu("animationstart"),mg=Xu("transitionrun"),yg=Xu("transitionstart"),dg=Xu("transitioncancel"),Iv=Xu("transitionend"),Pv=new Map,wi="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");wi.push("scrollEnd");function et(l,t){Pv.set(l,t),pu(t,[l])}var hg=0;function Ht(l,t){if(l.name!=null&&l.name!=="auto")return l.name;if(t.autoName!==null)return t.autoName;l=nt.identifierPrefix;var u=hg++;return l="_"+l+"t_"+u.toString(32)+"_",t.autoName=l}function Po(l){if(l==null||typeof l=="string")return l;var t=null,u=ra;if(u!==null)for(var a=0;a<u.length;a++){var n=l[u[a]];if(n!=null){if(n==="none")return"none";t=t==null?n:t+(" "+n)}}return t??l.default}function Gt(l,t){return l=Po(l),t=Po(t),t==null?l==="auto"?null:l:t==="auto"?null:t}var Le=typeof reportError=="function"?reportError:function(l){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof l=="object"&&l!==null&&typeof l.message=="string"?String(l.message):String(l),error:l});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",l);return}console.error(l)},Jl=[],fa=0,kc=0;function rf(){for(var l=fa,t=kc=fa=0;t<l;){var u=Jl[t];Jl[t++]=null;var a=Jl[t];Jl[t++]=null;var n=Jl[t];Jl[t++]=null;var e=Jl[t];if(Jl[t++]=null,a!==null&&n!==null){var f=a.pending;f===null?n.next=n:(n.next=f.next,f.next=n),a.pending=n}e!==0&&lm(u,n,e)}}function bf(l,t,u,a){Jl[fa++]=l,Jl[fa++]=t,Jl[fa++]=u,Jl[fa++]=a,kc|=a,l.lanes|=a,l=l.alternate,l!==null&&(l.lanes|=a)}function Ic(l,t,u,a){return bf(l,t,u,a),Ke(l)}function Qu(l,t){return bf(l,null,null,t),Ke(l)}function lm(l,t,u){l.lanes|=u;var a=l.alternate;a!==null&&(a.lanes|=u);for(var n=!1,e=l.return;e!==null;)e.childLanes|=u,a=e.alternate,a!==null&&(a.childLanes|=u),e.tag===22&&(l=e.stateNode,l===null||l._visibility&1||(n=!0)),l=e,e=e.return;return l.tag===3?(e=l.stateNode,n&&t!==null&&(n=31-Ql(u),l=e.hiddenUpdates,a=l[n],a===null?l[n]=[t]:a.push(t),t.lane=u|536870912),e):null}function Ke(l){if(50<sn)throw sn=0,Ye=null,Error(T(185));for(var t=l.return;t!==null;)l=t,t=l.return;return l.tag===3?l.stateNode:null}var ia={};function gg(l,t,u,a){this.tag=l,this.key=u,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ul(l,t,u,a){return new gg(l,t,u,a)}function Pc(l){return l=l.prototype,!(!l||!l.isReactComponent)}function Dt(l,t){var u=l.alternate;return u===null?(u=Ul(l.tag,t,l.key,l.mode),u.elementType=l.elementType,u.type=l.type,u.stateNode=l.stateNode,u.alternate=l,l.alternate=u):(u.pendingProps=t,u.type=l.type,u.flags=0,u.subtreeFlags=0,u.deletions=null),u.flags=l.flags&1206910976,u.childLanes=l.childLanes,u.lanes=l.lanes,u.child=l.child,u.memoizedProps=l.memoizedProps,u.memoizedState=l.memoizedState,u.updateQueue=l.updateQueue,t=l.dependencies,u.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},u.sibling=l.sibling,u.index=l.index,u.ref=l.ref,u.refCleanup=l.refCleanup,u}function tm(l,t){l.flags&=1206910978;var u=l.alternate;return u===null?(l.childLanes=0,l.lanes=t,l.child=null,l.subtreeFlags=0,l.memoizedProps=null,l.memoizedState=null,l.updateQueue=null,l.dependencies=null,l.stateNode=null):(l.childLanes=u.childLanes,l.lanes=u.lanes,l.child=u.child,l.subtreeFlags=0,l.deletions=null,l.memoizedProps=u.memoizedProps,l.memoizedState=u.memoizedState,l.updateQueue=u.updateQueue,l.type=u.type,t=u.dependencies,l.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),l}function _e(l,t,u,a,n,e){var f=0;if(a=l,typeof a=="function")Pc(a)&&(f=1);else if(typeof a=="string")f=js(l,u,Tt.current)?26:l==="html"||l==="head"||l==="body"?27:5;else l:switch(a){case qi:return l=Ul(31,u,t,n),l.elementType=qi,l.lanes=e,l;case la:return Au(u.children,n,e,t);case Tv:f=8,n|=24;break;case Hi:return l=Ul(12,u,t,n|2),l.elementType=Hi,l.lanes=e,l;case Ri:return l=Ul(13,u,t,n),l.elementType=Ri,l.lanes=e,l;case Yi:return l=Ul(19,u,t,n),l.elementType=Yi,l.lanes=e,l;case uh:case Bi:return l=n|32,l=Ul(30,u,t,l),l.elementType=Bi,l.lanes=e,l.stateNode={autoName:null,paired:null,clones:null,ref:null},l;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case ht:f=10;break l;case Ev:f=9;break l;case Qc:f=11;break l;case jc:f=14;break l;case Kt:f=16,a=null;break l}f=29,u=Error(T(130,l===null?"null":typeof l,"")),a=null}return t=Ul(f,u,t,n),t.elementType=l,t.type=a,t.lanes=e,t}function Au(l,t,u,a){return l=Ul(7,l,a,t),l.lanes=u,l}function vi(l,t,u){return l=Ul(6,l,null,t),l.lanes=u,l}function um(l){var t=Ul(18,null,null,0);return t.stateNode=l,t}function mi(l,t,u){return t=Ul(4,l.children!==null?l.children:[],l.key,t),t.lanes=u,t.stateNode={containerInfo:l.containerInfo,pendingChildren:null,implementation:l.implementation},t}var l1=new WeakMap;function $l(l,t){if(typeof l=="object"&&l!==null){var u=l1.get(l);return u!==void 0?u:(t={value:l,source:t,stack:Ro(t)},l1.set(l,t),t)}return{value:l,source:t,stack:Ro(t)}}var ca=[],oa=0,Je=null,bn=0,wl=[],Wl=0,vu=null,st=1,St="";function Nt(l,t){ca[oa++]=bn,ca[oa++]=Je,Je=l,bn=t}function am(l,t,u){wl[Wl++]=st,wl[Wl++]=St,wl[Wl++]=vu,vu=l;var a=st;l=St;var n=32-Ql(a)-1;a&=~(1<<n),u+=1;var e=32-Ql(t)+n;if(30<e){var f=n-n%5;e=(a&(1<<f)-1).toString(32),a>>=f,n-=f,st=1<<32-Ql(t)+n|u<<n|a,St=e+l}else st=1<<e|u<<n|a,St=l}function zf(l){l.return!==null&&(Nt(l,1),am(l,1,0))}function l0(l){for(;l===Je;)Je=ca[--oa],ca[oa]=null,bn=ca[--oa],ca[oa]=null;for(;l===vu;)vu=wl[--Wl],wl[Wl]=null,St=wl[--Wl],wl[Wl]=null,st=wl[--Wl],wl[Wl]=null}function nm(l,t){wl[Wl++]=st,wl[Wl++]=St,wl[Wl++]=vu,st=t.id,St=t.overflow,vu=l}var vl=null,J=null,D=!1,tu=null,kl=!1,Wi=Error(T(519));function mu(l){var t=Error(T(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw zn($l(t,l)),Wi}function t1(l){var t=l.stateNode,u=l.type,a=l.memoizedProps;switch(t[yl]=l,t[Rl]=a,u){case"dialog":U("cancel",t),U("close",t);break;case"iframe":case"object":case"embed":U("load",t);break;case"video":case"audio":for(u=0;u<Nn.length;u++)U(Nn[u],t);break;case"source":U("error",t);break;case"img":case"image":case"link":U("error",t),U("load",t);break;case"details":U("toggle",t);break;case"input":U("invalid",t),qv(t,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":U("invalid",t);break;case"textarea":U("invalid",t),xv(t,a.value,a.defaultValue,a.children)}u=a.children,typeof u!="string"&&typeof u!="number"&&typeof u!="bigint"||t.textContent===""+u||a.suppressHydrationWarning===!0||Qy(t.textContent,u)?(a.popover!=null&&(U("beforetoggle",t),U("toggle",t)),a.onScroll!=null&&U("scroll",t),a.onScrollEnd!=null&&U("scrollend",t),a.onClick!=null&&(t.onclick=gt),t=!0):t=!1,t||mu(l,!0)}function we(l){for(vl=l.return;vl;)switch(vl.tag){case 5:case 31:case 13:kl=!1;return;case 27:case 3:kl=!0;return;default:vl=vl.return}}function Wu(l){if(l!==vl)return!1;if(!D)return we(l),D=!0,!1;var t=l.tag,u;if((u=t!==3&&t!==27)&&((u=t===5)&&(u=l.type,u=!(u!=="form"&&u!=="button")||Rc(l.type,l.memoizedProps)),u=!u),u&&J&&mu(l),we(l),t===13){if(l=l.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(T(317));J=k1(l)}else if(t===31){if(l=l.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(T(317));J=k1(l)}else t===27?(t=J,su(l.type)?(l=xc,xc=null,J=l):J=t):J=vl?Il(l.stateNode.nextSibling):null;return!0}function Uu(){J=vl=null,D=!1}function yi(){var l=tu;return l!==null&&(Ml===null?Ml=l:Ml.push.apply(Ml,l),tu=null),l}function zn(l){tu===null?tu=[l]:tu.push(l)}var Fi=bt(null),ju=null,Mt=null;function $t(l,t,u){w(Fi,t._currentValue),t._currentValue=u}function Ut(l){l._currentValue=Fi.current,hl(Fi)}function Ae(l,t,u){for(;l!==null;){var a=l.alternate;if((l.childLanes&t)!==t?(l.childLanes|=t,a!==null&&(a.childLanes|=t)):a!==null&&(a.childLanes&t)!==t&&(a.childLanes|=t),l===u)break;l=l.return}}function $i(l,t,u,a){var n=l.child;for(n!==null&&(n.return=l);n!==null;){var e=n.dependencies;if(e!==null){var f=n.child;e=e.firstContext;l:for(;e!==null;){var i=e;e=n;for(var c=0;c<t.length;c++)if(i.context===t[c]){e.lanes|=u,i=e.alternate,i!==null&&(i.lanes|=u),Ae(e.return,u,l),a||(f=null);break l}e=i.next}}else if(n.tag===18){if(f=n.return,f===null)throw Error(T(341));f.lanes|=u,e=f.alternate,e!==null&&(e.lanes|=u),Ae(f,u,l),f=null}else n.tag===13&&n.memoizedState!==null&&n.memoizedState.dehydrated===null?(n.lanes|=u,f=n.alternate,f!==null&&(f.lanes|=u),Ae(n.return,u,l),f=n.child,f=f!==null?f.sibling:null):f=n.child;if(f!==null)f.return=n;else for(f=n;f!==null;){if(f===l){f=null;break}if(n=f.sibling,n!==null){n.return=f.return,f=n;break}f=f.return}n=f}}function Cu(l,t,u,a){l=null;for(var n=t,e=!1;n!==null;){if(!e){if((n.flags&524288)!==0)e=!0;else if((n.flags&262144)!==0)break}if(n.tag===10){var f=n.alternate;if(f===null)throw Error(T(387));if(f=f.memoizedProps,f!==null){var i=n.type;Vl(n.pendingProps.value,f.value)||(l!==null?l.push(i):l=[i])}}else if(n===Xe.current){if(f=n.alternate,f===null)throw Error(T(387));f.memoizedState.memoizedState!==n.memoizedState.memoizedState&&(l!==null?l.push(Ha):l=[Ha])}n=n.return}return l!==null&&$i(t,l,u,a),t.flags|=262144,l!==null}function We(l){for(l=l.firstContext;l!==null;){if(!Vl(l.context._currentValue,l.memoizedValue))return!0;l=l.next}return!1}function Hu(l){ju=l,Mt=null,l=l.dependencies,l!==null&&(l.firstContext=null)}function dl(l){return em(ju,l)}function ie(l,t){return ju===null&&Hu(l),em(l,t)}function em(l,t){var u=t._currentValue;if(t={context:t,memoizedValue:u,next:null},Mt===null){if(l===null)throw Error(T(308));Mt=t,l.dependencies={lanes:0,firstContext:t},l.flags|=524288}else Mt=Mt.next=t;return u}var sg=typeof AbortController<"u"?AbortController:function(){var l=[],t=this.signal={aborted:!1,addEventListener:function(u,a){l.push(a)}};this.abort=function(){t.aborted=!0,l.forEach(function(u){return u()})}},Sg=fl.unstable_scheduleCallback,Tg=fl.unstable_NormalPriority,ul={$$typeof:ht,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function t0(){return{controller:new sg,data:new Map,refCount:0}}function Xn(l){l.refCount--,l.refCount===0&&Sg(Tg,function(){l.controller.abort()})}function u1(l,t){if((l.pendingLanes&4194048)!==0){var u=l.transitionTypes;for(u===null&&(u=l.transitionTypes=[]),l=0;l<t.length;l++){var a=t[l];u.indexOf(a)===-1&&u.push(a)}}}var tn=null;function Eg(l){var t=l.transitionTypes;return l.transitionTypes=null,t}var fn=null,ki=0,Ru=0,ha=null;function rg(l,t){if(fn===null){var u=fn=[];ki=0,Ru=U0(),ha={status:"pending",value:void 0,then:function(a){u.push(a)}}}return ki++,t.then(a1,a1),t}function a1(){if(--ki===0&&(tn=null,fn!==null)){ha!==null&&(ha.status="fulfilled");var l=fn;fn=null,Ru=0,ha=null;for(var t=0;t<l.length;t++)(0,l[t])()}}function bg(l,t){var u=[],a={status:"pending",value:null,reason:null,then:function(n){u.push(n)}};return l.then(function(){a.status="fulfilled",a.value=t;for(var n=0;n<u.length;n++)(0,u[n])(t)},function(n){for(a.status="rejected",a.reason=n,n=0;n<u.length;n++)(0,u[n])(void 0)}),a}var n1=_.S;_.S=function(l,t){if(Oy=pl(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&rg(l,t),tn!==null)for(var u=Da;u!==null;)u1(u,tn),u=u.next;if(u=l.types,u!==null){for(var a=Da;a!==null;)u1(a,u),a=a.next;if(Ru!==0){a=tn,a===null&&(a=tn=[]);for(var n=0;n<u.length;n++){var e=u[n];a.indexOf(e)===-1&&a.push(e)}}}n1!==null&&n1(l,t)};var Nu=bt(null);function u0(){var l=Nu.current;return l!==null?l:V.pooledCache}function Ne(l,t){t===null?w(Nu,Nu.current):w(Nu,t.pool)}function fm(){var l=u0();return l===null?null:{parent:ul._currentValue,pool:l}}var xa=Error(T(460)),a0=Error(T(474)),Of=Error(T(542)),Fe={then:function(){}};function e1(l){return l=l.status,l==="fulfilled"||l==="rejected"}function im(l,t,u){switch(u=l[u],u===void 0?l.push(t):u!==t&&(t.then(gt,gt),t=u),t.status){case"fulfilled":return t.value;case"rejected":throw l=t.reason,i1(l),l===void 0&&!("reason"in t)?Error(T(600)):l;default:if(typeof t.status=="string")t.then(gt,gt);else{if(l=V,l!==null&&100<l.shellSuspendCounter)throw Error(T(482));l=t,l.status="pending",l.then(function(a){if(t.status==="pending"){var n=t;n.status="fulfilled",n.value=a}},function(a){if(t.status==="pending"){var n=t;n.status="rejected",n.reason=a}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw l=t.reason,i1(l),l}throw Mu=t,xa}}function ru(l){try{var t=l._init;return t(l._payload)}catch(u){throw u!==null&&typeof u=="object"&&typeof u.then=="function"?(Mu=u,xa):u}}var Mu=null;function f1(){if(Mu===null)throw Error(T(459));var l=Mu;return Mu=null,l}function i1(l){if(l===xa||l===Of)throw Error(T(483))}var ga=null,On=0;function ce(l){var t=On;return On+=1,ga===null&&(ga=[]),im(ga,l,t)}function Vt(l,t){t=t.props.ref,l.ref=t!==void 0?t:null}function oe(l,t){throw t.$$typeof===th?Error(T(525)):(l=Object.prototype.toString.call(t),Error(T(31,l==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":l)))}function cm(l){function t(y,o){if(l){var d=y.deletions;d===null?(y.deletions=[o],y.flags|=16):d.push(o)}}function u(y,o){if(!l)return null;for(;o!==null;)t(y,o),o=o.sibling;return null}function a(y){for(var o=new Map;y!==null;)y.key===null?o.set(y.index,y):o.set(y.key,y),y=y.sibling;return o}function n(y,o){return y=Dt(y,o),y.index=0,y.sibling=null,y}function e(y,o,d){return y.index=d,l?(d=y.alternate,d!==null?(d=d.index,d<o?(y.flags|=2,o):d):(y.flags|=134217730,o)):(y.flags|=1048576,o)}function f(y){return l&&y.alternate===null&&(y.flags|=134217730),y}function i(y,o,d,s){return o===null||o.tag!==6?(o=vi(d,y.mode,s),o.return=y,o):(o=n(o,d),o.return=y,o)}function c(y,o,d,s){var r=d.type;return r===la?(y=g(y,o,d.props.children,s,d.key),Vt(y,d),y):o!==null&&(o.elementType===r||typeof r=="object"&&r!==null&&r.$$typeof===Kt&&ru(r)===o.type)?(o=n(o,d.props),Vt(o,d),o.return=y,o):(o=_e(d.type,d.key,d.props,null,y.mode,s),Vt(o,d),o.return=y,o)}function v(y,o,d,s){return o===null||o.tag!==4||o.stateNode.containerInfo!==d.containerInfo||o.stateNode.implementation!==d.implementation?(o=mi(d,y.mode,s),o.return=y,o):(o=n(o,d.children||[]),o.return=y,o)}function g(y,o,d,s,r){return o===null||o.tag!==7?(o=Au(d,y.mode,s,r),o.return=y,o):(o=n(o,d),o.return=y,o)}function S(y,o,d){if(typeof o=="string"&&o!==""||typeof o=="number"||typeof o=="bigint")return o=vi(""+o,y.mode,d),o.return=y,o;if(typeof o=="object"&&o!==null){switch(o.$$typeof){case Pn:return d=_e(o.type,o.key,o.props,null,y.mode,d),Vt(d,o),d.return=y,d;case Ia:return o=mi(o,y.mode,d),o.return=y,o;case Kt:return o=ru(o),S(y,o,d)}if(Pa(o)||Ja(o))return o=Au(o,y.mode,d,null),o.return=y,o;if(typeof o.then=="function")return S(y,ce(o),d);if(o.$$typeof===ht)return S(y,ie(y,o),d);oe(y,o)}return null}function m(y,o,d,s){var r=o!==null?o.key:null;if(typeof d=="string"&&d!==""||typeof d=="number"||typeof d=="bigint")return r!==null?null:i(y,o,""+d,s);if(typeof d=="object"&&d!==null){switch(d.$$typeof){case Pn:return d.key===r?c(y,o,d,s):null;case Ia:return d.key===r?v(y,o,d,s):null;case Kt:return d=ru(d),m(y,o,d,s)}if(Pa(d)||Ja(d))return r!==null?null:g(y,o,d,s,null);if(typeof d.then=="function")return m(y,o,ce(d),s);if(d.$$typeof===ht)return m(y,o,ie(y,d),s);oe(y,d)}return null}function h(y,o,d,s,r){if(typeof s=="string"&&s!==""||typeof s=="number"||typeof s=="bigint")return y=y.get(d)||null,i(o,y,""+s,r);if(typeof s=="object"&&s!==null){switch(s.$$typeof){case Pn:return y=y.get(s.key===null?d:s.key)||null,c(o,y,s,r);case Ia:return y=y.get(s.key===null?d:s.key)||null,v(o,y,s,r);case Kt:return s=ru(s),h(y,o,d,s,r)}if(Pa(s)||Ja(s))return y=y.get(d)||null,g(o,y,s,r,null);if(typeof s.then=="function")return h(y,o,d,ce(s),r);if(s.$$typeof===ht)return h(y,o,d,ie(o,s),r);oe(o,s)}return null}function E(y,o,d,s){for(var r=null,H=null,z=o,O=o=0,ll=null;z!==null&&O<d.length;O++){z.index>O?(ll=z,z=null):ll=z.sibling;var Y=m(y,z,d[O],s);if(Y===null){z===null&&(z=ll);break}l&&z&&Y.alternate===null&&t(y,z),o=e(Y,o,O),H===null?r=Y:H.sibling=Y,H=Y,z=ll}if(O===d.length)return u(y,z),D&&Nt(y,O),r;if(z===null){for(;O<d.length;O++)z=S(y,d[O],s),z!==null&&(o=e(z,o,O),H===null?r=z:H.sibling=z,H=z);return D&&Nt(y,O),r}for(z=a(z);O<d.length;O++)ll=h(z,y,O,d[O],s),ll!==null&&(l&&(Y=ll.alternate,Y!==null&&z.delete(Y.key===null?O:Y.key)),o=e(ll,o,O),H===null?r=ll:H.sibling=ll,H=ll);return l&&z.forEach(function(Xt){return t(y,Xt)}),D&&Nt(y,O),r}function b(y,o,d,s){if(d==null)throw Error(T(151));for(var r=null,H=null,z=o,O=o=0,ll=null,Y=d.next();z!==null&&!Y.done;O++,Y=d.next()){z.index>O?(ll=z,z=null):ll=z.sibling;var Xt=m(y,z,Y.value,s);if(Xt===null){z===null&&(z=ll);break}l&&z&&Xt.alternate===null&&t(y,z),o=e(Xt,o,O),H===null?r=Xt:H.sibling=Xt,H=Xt,z=ll}if(Y.done)return u(y,z),D&&Nt(y,O),r;if(z===null){for(;!Y.done;O++,Y=d.next())Y=S(y,Y.value,s),Y!==null&&(o=e(Y,o,O),H===null?r=Y:H.sibling=Y,H=Y);return D&&Nt(y,O),r}for(z=a(z);!Y.done;O++,Y=d.next())Y=h(z,y,O,Y.value,s),Y!==null&&(l&&(ll=Y.alternate,ll!==null&&z.delete(ll.key===null?O:ll.key)),o=e(Y,o,O),H===null?r=Y:H.sibling=Y,H=Y);return l&&z.forEach(function(rd){return t(y,rd)}),D&&Nt(y,O),r}function N(y,o,d,s){if(typeof d=="object"&&d!==null&&d.type===la&&d.key===null&&d.props.ref===void 0&&(d=d.props.children),typeof d=="object"&&d!==null){switch(d.$$typeof){case Pn:l:{for(var r=d.key;o!==null;){if(o.key===r){if(r=d.type,r===la){if(o.tag===7){u(y,o.sibling),s=n(o,d.props.children),Vt(s,d),s.return=y,y=s;break l}}else if(o.elementType===r||typeof r=="object"&&r!==null&&r.$$typeof===Kt&&ru(r)===o.type){u(y,o.sibling),s=n(o,d.props),Vt(s,d),s.return=y,y=s;break l}u(y,o);break}else t(y,o);o=o.sibling}d.type===la?(s=Au(d.props.children,y.mode,s,d.key),Vt(s,d),s.return=y,y=s):(s=_e(d.type,d.key,d.props,null,y.mode,s),Vt(s,d),s.return=y,y=s)}return f(y);case Ia:l:{for(r=d.key;o!==null;){if(o.key===r)if(o.tag===4&&o.stateNode.containerInfo===d.containerInfo&&o.stateNode.implementation===d.implementation){u(y,o.sibling),s=n(o,d.children||[]),s.return=y,y=s;break l}else{u(y,o);break}else t(y,o);o=o.sibling}s=mi(d,y.mode,s),s.return=y,y=s}return f(y);case Kt:return d=ru(d),N(y,o,d,s)}if(Pa(d))return E(y,o,d,s);if(Ja(d)){if(r=Ja(d),typeof r!="function")throw Error(T(150));return d=r.call(d),b(y,o,d,s)}if(typeof d.then=="function")return N(y,o,ce(d),s);if(d.$$typeof===ht)return N(y,o,ie(y,d),s);oe(y,d)}return typeof d=="string"&&d!==""||typeof d=="number"||typeof d=="bigint"?(d=""+d,o!==null&&o.tag===6?(u(y,o.sibling),s=n(o,d),s.return=y,y=s):(u(y,o),s=vi(d,y.mode,s),s.return=y,y=s),f(y)):u(y,o)}return function(y,o,d,s){try{On=0;var r=N(y,o,d,s);return ga=null,r}catch(z){if(z===xa||z===Of)throw z;var H=Ul(29,z,null,y.mode);return H.lanes=s,H.return=y,H}finally{}}}var Yu=cm(!0),om=cm(!1),Jt=!1;function n0(l){l.updateQueue={baseState:l.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Ii(l,t){l=l.updateQueue,t.updateQueue===l&&(t.updateQueue={baseState:l.baseState,firstBaseUpdate:l.firstBaseUpdate,lastBaseUpdate:l.lastBaseUpdate,shared:l.shared,callbacks:null})}function uu(l){return{lane:l,tag:0,payload:null,callback:null,next:null}}function au(l,t,u){var a=l.updateQueue;if(a===null)return null;if(a=a.shared,(B&2)!==0){var n=a.pending;return n===null?t.next=t:(t.next=n.next,n.next=t),a.pending=t,t=Ke(l),lm(l,null,u),t}return bf(l,a,t,u),Ke(l)}function cn(l,t,u){if(t=t.updateQueue,t!==null&&(t=t.shared,(u&4194048)!==0)){var a=t.lanes;a&=l.pendingLanes,u|=a,t.lanes=u,Nv(l,u)}}function di(l,t){var u=l.updateQueue,a=l.alternate;if(a!==null&&(a=a.updateQueue,u===a)){var n=null,e=null;if(u=u.firstBaseUpdate,u!==null){do{var f={lane:u.lane,tag:u.tag,payload:u.payload,callback:null,next:null};e===null?n=e=f:e=e.next=f,u=u.next}while(u!==null);e===null?n=e=t:e=e.next=t}else n=e=t;u={baseState:a.baseState,firstBaseUpdate:n,lastBaseUpdate:e,shared:a.shared,callbacks:a.callbacks},l.updateQueue=u;return}l=u.lastBaseUpdate,l===null?u.firstBaseUpdate=t:l.next=t,u.lastBaseUpdate=t}var Pi=!1;function on(){if(Pi){var l=ha;if(l!==null)throw l}}function vn(l,t,u,a){Pi=!1;var n=l.updateQueue;Jt=!1;var e=n.firstBaseUpdate,f=n.lastBaseUpdate,i=n.shared.pending;if(i!==null){n.shared.pending=null;var c=i,v=c.next;c.next=null,f===null?e=v:f.next=v,f=c;var g=l.alternate;g!==null&&(g=g.updateQueue,i=g.lastBaseUpdate,i!==f&&(i===null?g.firstBaseUpdate=v:i.next=v,g.lastBaseUpdate=c))}if(e!==null){var S=n.baseState;f=0,g=v=c=null,i=e;do{var m=i.lane&-536870913,h=m!==i.lane;if(h?(R&m)===m:(a&m)===m){m!==0&&m===Ru&&(Pi=!0),g!==null&&(g=g.next={lane:0,tag:i.tag,payload:i.payload,callback:null,next:null});l:{var E=l,b=i;m=t;var N=u;switch(b.tag){case 1:if(E=b.payload,typeof E=="function"){S=E.call(N,S,m);break l}S=E;break l;case 3:E.flags=E.flags&-65537|128;case 0:if(E=b.payload,m=typeof E=="function"?E.call(N,S,m):E,m==null)break l;S=Z({},S,m);break l;case 2:Jt=!0}}m=i.callback,m!==null&&(l.flags|=64,h&&(l.flags|=8192),h=n.callbacks,h===null?n.callbacks=[m]:h.push(m))}else h={lane:m,tag:i.tag,payload:i.payload,callback:i.callback,next:null},g===null?(v=g=h,c=S):g=g.next=h,f|=m;if(i=i.next,i===null){if(i=n.shared.pending,i===null)break;h=i,i=h.next,h.next=null,n.lastBaseUpdate=h,n.shared.pending=null}}while(!0);g===null&&(c=S),n.baseState=c,n.firstBaseUpdate=v,n.lastBaseUpdate=g,e===null&&(n.shared.lanes=0),hu|=f,l.lanes=f,l.memoizedState=S}}function vm(l,t){if(typeof l!="function")throw Error(T(191,l));l.call(t)}function mm(l,t){var u=l.callbacks;if(u!==null)for(l.callbacks=null,l=0;l<u.length;l++)vm(u[l],t)}var yu=bt(null),$e=bt(0);function c1(l,t){l=Bt,w($e,l),w(yu,t),Bt=l|t.baseLanes}function lc(){w($e,Bt),w(yu,yu.current)}function e0(){Bt=$e.current,hl(yu),hl($e)}var Sl=bt(null),rl=null;function nu(l){var t=l.alternate;w(gl,gl.current&1),w(Sl,l),rl===null&&(t===null||yu.current!==null||t.memoizedState!==null)&&(rl=l)}function tc(l){w(gl,gl.current),w(Sl,l),rl===null&&(rl=l)}function ym(l){l.tag===22?(w(gl,gl.current),w(Sl,l),rl===null&&(rl=l)):eu()}function eu(){w(gl,gl.current),w(Sl,Sl.current)}function Bl(l){hl(Sl),rl===l&&(rl=null),hl(gl)}var gl=bt(0);function _n(l,t){w(Sl,Sl.current),w(gl,t)}function f0(l){hl(gl),hl(Sl),rl===l&&(rl=null)}function ke(l){for(var t=l;t!==null;){if(t.tag===13){var u=t.memoizedState;if(u!==null&&(u=u.dehydrated,u===null||Bc(u)||Y0(u)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===l)break;for(;t.sibling===null;){if(t.return===null||t.return===l)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Rt=0,M=null,j=null,tl=null,Ie=!1,sa=!1,qu=!1,Pe=0,An=0,Sa=null,zg=0;function k(){throw Error(T(321))}function i0(l,t){if(t===null)return!1;for(var u=0;u<t.length&&u<l.length;u++)if(!Vl(l[u],t[u]))return!1;return!0}function c0(l,t,u,a,n,e){return Rt=e,M=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,_.H=l===null||l.memoizedState===null?Zm:Lm,qu=!1,e=u(a,n),qu=!1,sa&&(e=hm(t,u,a,n)),dm(l),e}function dm(l){_.H=lf;var t=j!==null&&j.next!==null;if(Rt=0,tl=j=M=null,Ie=!1,An=0,Sa=null,t)throw Error(T(300));l===null||al||(l=l.dependencies,l!==null&&We(l)&&(al=!0))}function hm(l,t,u,a){M=l;var n=0;do{if(sa&&(Sa=null),An=0,sa=!1,25<=n)throw Error(T(301));if(n+=1,tl=j=null,l.updateQueue!=null){var e=l.updateQueue;e.lastEffect=null,e.events=null,e.stores=null,e.memoCache!=null&&(e.memoCache.index=0)}_.H=Cg,e=t(u,a)}while(sa);return e}function Og(){var l=_.H,t=l.useState()[0];return t=typeof t.then=="function"?Qn(t):t,l=l.useState()[0],(j!==null?j.memoizedState:null)!==l&&(M.flags|=1024),t}function o0(){var l=Pe!==0;return Pe=0,l}function v0(l,t,u){t.updateQueue=l.updateQueue,t.flags&=-2053,l.lanes&=~u}function m0(l){if(Ie){for(l=l.memoizedState;l!==null;){var t=l.queue;t!==null&&(t.pending=null),l=l.next}Ie=!1}Rt=0,tl=j=M=null,sa=!1,An=Pe=0,Sa=null}function _l(){var l={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return tl===null?M.memoizedState=tl=l:tl=tl.next=l,tl}function P(){if(j===null){var l=M.alternate;l=l!==null?l.memoizedState:null}else l=j.next;var t=tl===null?M.memoizedState:tl.next;if(t!==null)tl=t,j=l;else{if(l===null)throw M.alternate===null?Error(T(467)):Error(T(310));j=l,l={memoizedState:j.memoizedState,baseState:j.baseState,baseQueue:j.baseQueue,queue:j.queue,next:null},tl===null?M.memoizedState=tl=l:tl=tl.next=l}return tl}function _f(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Qn(l){var t=An;return An+=1,Sa===null&&(Sa=[]),l=im(Sa,l,t),t=M,(tl===null?t.memoizedState:tl.next)===null&&(t=t.alternate,_.H=t===null||t.memoizedState===null?Zm:Lm),l}function Af(l){if(l!==null&&typeof l=="object"){if(typeof l.then=="function")return Qn(l);if(l.$$typeof===nh)return;if(l.$$typeof===ht)return dl(l)}throw Error(T(438,String(l)))}function y0(l){var t=null,u=M.updateQueue;if(u!==null&&(t=u.memoCache),t==null){var a=M.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(t={data:a.data.map(function(n){return n.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),u===null&&(u=_f(),M.updateQueue=u),u.memoCache=t,u=t.data[t.index],u===void 0)for(u=t.data[t.index]=Array(l),a=0;a<l;a++)u[a]=ah;return t.index++,u}function Yt(l,t){return typeof t=="function"?t(l):t}function Me(l){var t=P();return d0(t,j,l)}function d0(l,t,u){var a=l.queue;if(a===null)throw Error(T(311));a.lastRenderedReducer=u;var n=l.baseQueue,e=a.pending;if(e!==null){if(n!==null){var f=n.next;n.next=e.next,e.next=f}t.baseQueue=n=e,a.pending=null}if(e=l.baseState,n===null)l.memoizedState=e;else{t=n.next;var i=f=null,c=null,v=t,g=!1;do{var S=v.lane&-536870913;if(S!==v.lane?(R&S)===S:(Rt&S)===S){var m=v.revertLane;if(m===0)c!==null&&(c=c.next={lane:0,revertLane:0,gesture:null,action:v.action,hasEagerState:v.hasEagerState,eagerState:v.eagerState,next:null}),S===Ru&&(g=!0);else if((Rt&m)===m){v=v.next,m===Ru&&(g=!0);continue}else S={lane:0,revertLane:v.revertLane,gesture:null,action:v.action,hasEagerState:v.hasEagerState,eagerState:v.eagerState,next:null},c===null?(i=c=S,f=e):c=c.next=S,M.lanes|=m,hu|=m;S=v.action,qu&&u(e,S),e=v.hasEagerState?v.eagerState:u(e,S)}else m={lane:S,revertLane:v.revertLane,gesture:v.gesture,action:v.action,hasEagerState:v.hasEagerState,eagerState:v.eagerState,next:null},c===null?(i=c=m,f=e):c=c.next=m,M.lanes|=S,hu|=S;v=v.next}while(v!==null&&v!==t);if(c===null?f=e:c.next=i,!Vl(e,l.memoizedState)&&(al=!0,g&&(u=ha,u!==null)))throw u;l.memoizedState=e,l.baseState=f,l.baseQueue=c,a.lastRenderedState=e}return n===null&&(a.lanes=0),[l.memoizedState,a.dispatch]}function hi(l){var t=P(),u=t.queue;if(u===null)throw Error(T(311));u.lastRenderedReducer=l;var a=u.dispatch,n=u.pending,e=t.memoizedState;if(n!==null){u.pending=null;var f=n=n.next;do e=l(e,f.action),f=f.next;while(f!==n);Vl(e,t.memoizedState)||(al=!0),t.memoizedState=e,t.baseQueue===null&&(t.baseState=e),u.lastRenderedState=e}return[e,a]}function gm(l,t,u){var a=M,n=P(),e=D;if(e){if(u===void 0)throw Error(T(407));u=u()}else u=t();var f=!Vl((j||n).memoizedState,u);if(f&&(n.memoizedState=u,al=!0),n=n.queue,h0(Tm.bind(null,a,n,l),[l]),l=n.getSnapshot!==t||f||tl!==null&&(tl.memoizedState.tag&1)!==0,_a(l?9:8,{destroy:void 0},Sm.bind(null,a,n,u,t),null),l){if(a.flags|=2048,V===null)throw Error(T(349));e||(Rt&127)!==0||sm(a,t,u)}return u}function sm(l,t,u){l.flags|=16384,l={getSnapshot:t,value:u},t=M.updateQueue,t===null?(t=_f(),M.updateQueue=t,t.stores=[l]):(u=t.stores,u===null?t.stores=[l]:u.push(l))}function Sm(l,t,u,a){t.value=u,t.getSnapshot=a,Em(t)&&rm(l)}function Tm(l,t,u){return u(function(){Em(t)&&rm(l)})}function Em(l){var t=l.getSnapshot;l=l.value;try{var u=t();return!Vl(l,u)}catch{return!0}}function rm(l){var t=Qu(l,2);t!==null&&Cl(t,l,2)}function uc(l){var t=_l();if(typeof l=="function"){var u=l;if(l=u(),qu){Wt(!0);try{u()}finally{Wt(!1)}}}return t.memoizedState=t.baseState=l,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Yt,lastRenderedState:l},t}function bm(l,t,u,a){return l.baseState=u,d0(l,j,typeof a=="function"?a:Yt)}function _g(l,t,u,a,n){if(Mf(l))throw Error(T(485));if(l=t.action,l!==null){var e={payload:n,action:l,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(f){e.listeners.push(f)}};_.T!==null?u(!0):e.isTransition=!1,a(e),u=t.pending,u===null?(e.next=t.pending=e,zm(t,e)):(e.next=u.next,t.pending=u.next=e)}}function zm(l,t){var u=t.action,a=t.payload,n=l.state;if(t.isTransition){var e=_.T,f={};f.types=e!==null?e.types:null,_.T=f;try{var i=u(n,a),c=_.S;c!==null&&c(f,i),o1(l,t,i)}catch(v){ac(l,t,v)}finally{e!==null&&f.types!==null&&(e.types=f.types),_.T=e}}else try{e=u(n,a),o1(l,t,e)}catch(v){ac(l,t,v)}}function o1(l,t,u){u!==null&&typeof u=="object"&&typeof u.then=="function"?u.then(function(a){v1(l,t,a)},function(a){return ac(l,t,a)}):v1(l,t,u)}function v1(l,t,u){t.status="fulfilled",t.value=u,Om(t),l.state=u,t=l.pending,t!==null&&(u=t.next,u===t?l.pending=null:(u=u.next,t.next=u,zm(l,u)))}function ac(l,t,u){var a=l.pending;if(l.pending=null,a!==null){a=a.next;do t.status="rejected",t.reason=u,Om(t),t=t.next;while(t!==a)}l.action=null}function Om(l){l=l.listeners;for(var t=0;t<l.length;t++)(0,l[t])()}function _m(l,t){return t}function m1(l,t){if(D){var u=V.formState;if(u!==null){l:{var a=M;if(D){if(J){t:{for(var n=J,e=kl;n.nodeType!==8;){if(!e){n=null;break t}if(n=Il(n.nextSibling),n===null){n=null;break t}}e=n.data,n=e==="F!"||e==="F"?n:null}if(n){J=Il(n.nextSibling),a=n.data==="F!";break l}}mu(a)}a=!1}a&&(t=u[0])}}return u=_l(),u.memoizedState=u.baseState=t,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:_m,lastRenderedState:t},u.queue=a,u=Qm.bind(null,M,a),a.dispatch=u,a=uc(!1),e=T0.bind(null,M,!1,a.queue),a=_l(),n={state:t,dispatch:null,action:l,pending:null},a.queue=n,u=_g.bind(null,M,n,e,u),n.dispatch=u,a.memoizedState=l,[t,u,!1]}function y1(l){var t=P();return Am(t,j,l)}function Am(l,t,u){if(t=d0(l,t,_m)[0],l=Me(Yt)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var a=Qn(t)}catch(f){throw f===xa?Of:f}else a=t;t=P();var n=t.queue,e=n.dispatch;return u!==t.memoizedState&&(M.flags|=2048,_a(9,{destroy:void 0},Ag.bind(null,n,u),null)),[a,e,l]}function Ag(l,t){l.action=t}function d1(l){var t=P(),u=j;if(u!==null)return Am(t,u,l);P(),t=t.memoizedState,u=P();var a=u.queue.dispatch;return u.memoizedState=l,[t,a,!1]}function _a(l,t,u,a){return l={tag:l,create:u,deps:a,inst:t,next:null},t=M.updateQueue,t===null&&(t=_f(),M.updateQueue=t),u=t.lastEffect,u===null?t.lastEffect=l.next=l:(a=u.next,u.next=l,l.next=a,t.lastEffect=l),l}function Nm(){return P().memoizedState}function De(l,t,u,a){var n=_l();M.flags|=l,n.memoizedState=_a(1|t,{destroy:void 0},u,a===void 0?null:a)}function Nf(l,t,u,a){var n=P();a=a===void 0?null:a;var e=n.memoizedState.inst;j!==null&&a!==null&&i0(a,j.memoizedState.deps)?n.memoizedState=_a(t,e,u,a):(M.flags|=l,n.memoizedState=_a(1|t,e,u,a))}function h1(l,t){De(8390656,8,l,t)}function h0(l,t){Nf(2048,8,l,t)}function Ng(l){M.flags|=4;var t=M.updateQueue;if(t===null)t=_f(),M.updateQueue=t,t.events=[l];else{var u=t.events;u===null?t.events=[l]:u.push(l)}}function Mm(l){var t=P().memoizedState;return Ng({ref:t,nextImpl:l}),function(){if((B&2)!==0)throw Error(T(440));return t.impl.apply(void 0,arguments)}}function Dm(l,t){return Nf(4,2,l,t)}function Um(l,t){return Nf(4,4,l,t)}function Cm(l,t){if(typeof t=="function"){l=l();var u=t(l);return function(){typeof u=="function"?u():t(null)}}if(t!=null)return l=l(),t.current=l,function(){t.current=null}}function Hm(l,t,u){u=u!=null?u.concat([l]):null,Nf(4,4,Cm.bind(null,t,l),u)}function g0(){}function Rm(l,t){var u=P();t=t===void 0?null:t;var a=u.memoizedState;return t!==null&&i0(t,a[1])?a[0]:(u.memoizedState=[l,t],l)}function Ym(l,t){var u=P();t=t===void 0?null:t;var a=u.memoizedState;if(t!==null&&i0(t,a[1]))return a[0];if(a=l(),qu){Wt(!0);try{l()}finally{Wt(!1)}}return u.memoizedState=[a,t],a}function s0(l,t,u){return u===void 0||(Rt&1073741824)!==0&&(R&261930)===0?l.memoizedState=t:(l.memoizedState=u,l=Ay(),M.lanes|=l,hu|=l,u)}function qm(l,t,u,a){return Vl(u,t)?u:yu.current!==null?(l=s0(l,u,a),Vl(l,t)||(al=!0),l):(Rt&106)===0||(Rt&1073741824)!==0&&(R&261930)===0?(al=!0,l.memoizedState=u):(l=Ay(),M.lanes|=l,hu|=l,t)}function Bm(l,t,u,a,n){var e=x.p;x.p=e!==0&&8>e?e:8;var f=_.T,i={};i.types=f!==null?f.types:null,_.T=i,T0(l,!1,t,u);try{var c=n(),v=_.S;if(v!==null&&v(i,c),c!==null&&typeof c=="object"&&typeof c.then=="function"){var g=bg(c,a);mn(l,t,g,jl(l))}else mn(l,t,a,jl(l))}catch(S){mn(l,t,{then:function(){},status:"rejected",reason:S},jl())}finally{x.p=e,f!==null&&i.types!==null&&(f.types=i.types),_.T=f}}function Mg(){}function nc(l,t,u,a){if(l.tag!==5)throw Error(T(476));var n=xm(l).queue;Bm(l,n,t,_u,u===null?Mg:function(){return Gm(l),u(a)})}function xm(l){var t=l.memoizedState;if(t!==null)return t;t={memoizedState:_u,baseState:_u,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Yt,lastRenderedState:_u},next:null};var u={};return t.next={memoizedState:u,baseState:u,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Yt,lastRenderedState:u},next:null},l.memoizedState=t,l=l.alternate,l!==null&&(l.memoizedState=t),t}function Gm(l){var t=xm(l);t.next===null&&(t=l.alternate.memoizedState),mn(l,t.next.queue,{},jl())}function S0(){return dl(Ha)}function pm(){return P().memoizedState}function Xm(){return P().memoizedState}function Dg(l){for(var t=l.return;t!==null;){switch(t.tag){case 24:case 3:var u=jl();l=uu(u);var a=au(t,l,u);a!==null&&(Cl(a,t,u),cn(a,t,u)),t={cache:t0()},l.payload=t;return}t=t.return}}function Ug(l,t,u){var a=jl();u={lane:a,revertLane:0,gesture:null,action:u,hasEagerState:!1,eagerState:null,next:null},Mf(l)?jm(t,u):(u=Ic(l,t,u,a),u!==null&&(Cl(u,l,a),Vm(u,t,a)))}function Qm(l,t,u){var a=jl();mn(l,t,u,a)}function mn(l,t,u,a){var n={lane:a,revertLane:0,gesture:null,action:u,hasEagerState:!1,eagerState:null,next:null};if(Mf(l))jm(t,n);else{var e=l.alternate;if(l.lanes===0&&(e===null||e.lanes===0)&&(e=t.lastRenderedReducer,e!==null))try{var f=t.lastRenderedState,i=e(f,u);if(n.hasEagerState=!0,n.eagerState=i,Vl(i,f))return bf(l,t,n,0),V===null&&rf(),!1}catch{}finally{}if(u=Ic(l,t,n,a),u!==null)return Cl(u,l,a),Vm(u,t,a),!0}return!1}function T0(l,t,u,a){if(a={lane:2,revertLane:U0(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Mf(l)){if(t)throw Error(T(479))}else t=Ic(l,u,a,2),t!==null&&Cl(t,l,2)}function Mf(l){var t=l.alternate;return l===M||t!==null&&t===M}function jm(l,t){sa=Ie=!0;var u=l.pending;u===null?t.next=t:(t.next=u.next,u.next=t),l.pending=t}function Vm(l,t,u){if((u&4194048)!==0){var a=t.lanes;a&=l.pendingLanes,u|=a,t.lanes=u,Nv(l,u)}}var lf={readContext:dl,use:Af,useCallback:k,useContext:k,useEffect:k,useImperativeHandle:k,useLayoutEffect:k,useInsertionEffect:k,useMemo:k,useReducer:k,useRef:k,useState:k,useDebugValue:k,useDeferredValue:k,useTransition:k,useSyncExternalStore:k,useId:k,useHostTransitionStatus:k,useFormState:k,useActionState:k,useOptimistic:k,useMemoCache:k,useCacheRefresh:k,useEffectEvent:k},Zm={readContext:dl,use:Af,useCallback:function(l,t){return _l().memoizedState=[l,t===void 0?null:t],l},useContext:dl,useEffect:h1,useImperativeHandle:function(l,t,u){u=u!=null?u.concat([l]):null,De(4194308,4,Cm.bind(null,t,l),u)},useLayoutEffect:function(l,t){return De(4194308,4,l,t)},useInsertionEffect:function(l,t){De(4,2,l,t)},useMemo:function(l,t){var u=_l();t=t===void 0?null:t;var a=l();if(qu){Wt(!0);try{l()}finally{Wt(!1)}}return u.memoizedState=[a,t],a},useReducer:function(l,t,u){var a=_l();if(u!==void 0){var n=u(t);if(qu){Wt(!0);try{u(t)}finally{Wt(!1)}}}else n=t;return a.memoizedState=a.baseState=n,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:l,lastRenderedState:n},a.queue=l,l=l.dispatch=Ug.bind(null,M,l),[a.memoizedState,l]},useRef:function(l){var t=_l();return l={current:l},t.memoizedState=l},useState:function(l){l=uc(l);var t=l.queue,u=Qm.bind(null,M,t);return t.dispatch=u,[l.memoizedState,u]},useDebugValue:g0,useDeferredValue:function(l,t){var u=_l();return s0(u,l,t)},useTransition:function(){var l=uc(!1);return l=Bm.bind(null,M,l.queue,!0,!1),_l().memoizedState=l,[!1,l]},useSyncExternalStore:function(l,t,u){var a=M,n=_l();if(D){if(u===void 0)throw Error(T(407));u=u()}else{if(u=t(),V===null)throw Error(T(349));(R&127)!==0||sm(a,t,u)}n.memoizedState=u;var e={value:u,getSnapshot:t};return n.queue=e,h1(Tm.bind(null,a,e,l),[l]),a.flags|=2048,_a(9,{destroy:void 0},Sm.bind(null,a,e,u,t),null),u},useId:function(){var l=_l(),t=V.identifierPrefix;if(D){var u=St,a=st;u=(a&~(1<<32-Ql(a)-1)).toString(32)+u,t="_"+t+"R_"+u,u=Pe++,0<u&&(t+="H"+u.toString(32)),t+="_"}else u=zg++,t="_"+t+"r_"+u.toString(32)+"_";return l.memoizedState=t},useHostTransitionStatus:S0,useFormState:m1,useActionState:m1,useOptimistic:function(l){var t=_l();t.memoizedState=t.baseState=l;var u={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=u,t=T0.bind(null,M,!0,u),u.dispatch=t,[l,t]},useMemoCache:y0,useCacheRefresh:function(){return _l().memoizedState=Dg.bind(null,M)},useEffectEvent:function(l){var t=_l(),u={impl:l};return t.memoizedState=u,function(){if((B&2)!==0)throw Error(T(440));return u.impl.apply(void 0,arguments)}}},Lm={readContext:dl,use:Af,useCallback:Rm,useContext:dl,useEffect:h0,useImperativeHandle:Hm,useInsertionEffect:Dm,useLayoutEffect:Um,useMemo:Ym,useReducer:Me,useRef:Nm,useState:function(){return Me(Yt)},useDebugValue:g0,useDeferredValue:function(l,t){var u=P();return qm(u,j.memoizedState,l,t)},useTransition:function(){var l=Me(Yt)[0],t=P().memoizedState;return[typeof l=="boolean"?l:Qn(l),t]},useSyncExternalStore:gm,useId:pm,useHostTransitionStatus:S0,useFormState:y1,useActionState:y1,useOptimistic:function(l,t){var u=P();return bm(u,j,l,t)},useMemoCache:y0,useCacheRefresh:Xm,useEffectEvent:Mm},Cg={readContext:dl,use:Af,useCallback:Rm,useContext:dl,useEffect:h0,useImperativeHandle:Hm,useInsertionEffect:Dm,useLayoutEffect:Um,useMemo:Ym,useReducer:hi,useRef:Nm,useState:function(){return hi(Yt)},useDebugValue:g0,useDeferredValue:function(l,t){var u=P();return j===null?s0(u,l,t):qm(u,j.memoizedState,l,t)},useTransition:function(){var l=hi(Yt)[0],t=P().memoizedState;return[typeof l=="boolean"?l:Qn(l),t]},useSyncExternalStore:gm,useId:pm,useHostTransitionStatus:S0,useFormState:d1,useActionState:d1,useOptimistic:function(l,t){var u=P();return j!==null?bm(u,j,l,t):(u.baseState=l,[l,u.queue.dispatch])},useMemoCache:y0,useCacheRefresh:Xm,useEffectEvent:Mm};function gi(l,t,u,a){t=l.memoizedState,u=u(a,t),u=u==null?t:Z({},t,u),l.memoizedState=u,l.lanes===0&&(l.updateQueue.baseState=u)}var ec={enqueueSetState:function(l,t,u){l=l._reactInternals;var a=jl(),n=uu(a);n.payload=t,u!=null&&(n.callback=u),t=au(l,n,a),t!==null&&(Cl(t,l,a),cn(t,l,a))},enqueueReplaceState:function(l,t,u){l=l._reactInternals;var a=jl(),n=uu(a);n.tag=1,n.payload=t,u!=null&&(n.callback=u),t=au(l,n,a),t!==null&&(Cl(t,l,a),cn(t,l,a))},enqueueForceUpdate:function(l,t){l=l._reactInternals;var u=jl(),a=uu(u);a.tag=2,t!=null&&(a.callback=t),t=au(l,a,u),t!==null&&(Cl(t,l,u),cn(t,l,u))}};function g1(l,t,u,a,n,e,f){return l=l.stateNode,typeof l.shouldComponentUpdate=="function"?l.shouldComponentUpdate(a,e,f):t.prototype&&t.prototype.isPureReactComponent?!rn(u,a)||!rn(n,e):!0}function s1(l,t,u,a){l=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(u,a),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(u,a),t.state!==l&&ec.enqueueReplaceState(t,t.state,null)}function Bu(l,t){var u=t;if("ref"in t){u={};for(var a in t)a!=="ref"&&(u[a]=t[a])}if(l=l.defaultProps){u===t&&(u=Z({},u));for(var n in l)u[n]===void 0&&(u[n]=l[n])}return u}function Km(l){Le(l)}function Jm(l){console.error(l)}function wm(l){Le(l)}function tf(l,t){try{var u=l.onUncaughtError;u(t.value,{componentStack:t.stack})}catch(a){setTimeout(function(){throw a})}}function S1(l,t,u){try{var a=l.onCaughtError;a(u.value,{componentStack:u.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(n){setTimeout(function(){throw n})}}function fc(l,t,u){return u=uu(u),u.tag=3,u.payload={element:null},u.callback=function(){tf(l,t)},u}function Wm(l){return l=uu(l),l.tag=3,l}function Fm(l,t,u,a){var n=u.type.getDerivedStateFromError;if(typeof n=="function"){var e=a.value;l.payload=function(){return n(e)},l.callback=function(){S1(t,u,a)}}var f=u.stateNode;f!==null&&typeof f.componentDidCatch=="function"&&(l.callback=function(){S1(t,u,a),typeof n!="function"&&(fu===null?fu=new Set([this]):fu.add(this));var i=a.stack;this.componentDidCatch(a.value,{componentStack:i!==null?i:""})})}function Hg(l,t,u,a,n){if(u.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(t=u.alternate,t!==null&&Cu(t,u,n,!0),u=Sl.current,u!==null){switch(u.tag){case 31:case 13:case 19:return rl===null?vf():u.alternate===null&&I===0&&(I=3),u.flags&=-257,u.flags|=65536,u.lanes=n,a===Fe?u.flags|=16384:(t=u.updateQueue,t===null?u.updateQueue=new Set([a]):t.add(a),zi(l,a,n)),!1;case 22:return u.flags|=65536,a===Fe?u.flags|=16384:(t=u.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([a])},u.updateQueue=t):(u=t.retryQueue,u===null?t.retryQueue=new Set([a]):u.add(a)),zi(l,a,n)),!1}throw Error(T(435,u.tag))}return zi(l,a,n),vf(),!1}if(D)return t=Sl.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=n,a!==Wi&&(l=Error(T(422),{cause:a}),zn($l(l,u)))):(a!==Wi&&(t=Error(T(423),{cause:a}),zn($l(t,u))),l=l.current.alternate,l.flags|=65536,n&=-n,l.lanes|=n,a=$l(a,u),n=fc(l.stateNode,a,n),di(l,n),I!==4&&(I=2)),!1;var e=Error(T(520),{cause:a});if(e=$l(e,u),gn===null?gn=[e]:gn.push(e),I!==4&&(I=2),t===null)return!0;a=$l(a,u),u=t;do{switch(u.tag){case 3:return u.flags|=65536,l=n&-n,u.lanes|=l,l=fc(u.stateNode,a,l),di(u,l),!1;case 1:if(t=u.type,e=u.stateNode,(u.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||e!==null&&typeof e.componentDidCatch=="function"&&(fu===null||!fu.has(e))))return u.flags|=65536,n&=-n,u.lanes|=n,n=Wm(n),Fm(n,l,u,a),di(u,n),!1;break;case 22:if(u.memoizedState!==null)return u.flags|=65536,!1}u=u.return}while(u!==null);return!1}var E0=Error(T(461)),al=!1;function nl(l,t,u,a){t.child=l===null?om(t,null,u,a):Yu(t,l.child,u,a)}function T1(l,t,u,a,n){u=u.render;var e=t.ref;if("ref"in a){var f={};for(var i in a)i!=="ref"&&(f[i]=a[i])}else f=a;return Hu(t),a=c0(l,t,u,f,e,n),i=o0(),l!==null&&!al?(v0(l,t,n),qt(l,t,n)):(D&&i&&zf(t),t.flags|=1,nl(l,t,a,n),t.child)}function E1(l,t,u,a,n){if(l===null){var e=u.type;return typeof e=="function"&&!Pc(e)&&e.defaultProps===void 0&&u.compare===null?(t.tag=15,t.type=e,$m(l,t,e,a,n)):(l=_e(u.type,null,a,t,t.mode,n),l.ref=t.ref,l.return=t,t.child=l)}if(e=l.child,!b0(l,n)){var f=e.memoizedProps;if(u=u.compare,u=u!==null?u:rn,u(f,a)&&l.ref===t.ref)return qt(l,t,n)}return t.flags|=1,l=Dt(e,a),l.ref=t.ref,l.return=t,t.child=l}function $m(l,t,u,a,n){if(l!==null){var e=l.memoizedProps;if(rn(e,a)&&l.ref===t.ref)if(al=!1,t.pendingProps=a=e,b0(l,n))(l.flags&131072)!==0&&(al=!0);else return t.lanes=l.lanes,qt(l,t,n)}return ic(l,t,u,a,n)}function km(l,t,u,a){var n=a.children,e=l!==null?l.memoizedState:null;if(l===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((t.flags&128)!==0){if(e=e!==null?e.baseLanes|u:u,l!==null){for(a=t.child=l.child,n=0;a!==null;)n=n|a.lanes|a.childLanes,a=a.sibling;a=n&~e}else a=0,t.child=null;return r1(l,t,e,u,a)}if((u&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},l!==null&&Ne(t,e!==null?e.cachePool:null),e!==null?c1(t,e):lc(),ym(t);else return a=t.lanes=536870912,r1(l,t,e!==null?e.baseLanes|u:u,u,a)}else e!==null?(Ne(t,e.cachePool),c1(t,e),eu(),t.memoizedState=null):(l!==null&&Ne(t,null),lc(),eu());return nl(l,t,n,u),t.child}function yn(l,t){return l!==null&&l.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function r1(l,t,u,a,n){var e=u0();return e=e===null?null:{parent:ul._currentValue,pool:e},t.memoizedState={baseLanes:u,cachePool:e},l!==null&&Ne(t,null),lc(),ym(t),l!==null&&Cu(l,t,a,!0),t.childLanes=n,null}function Ue(l,t){return t=Df({mode:t.mode,children:t.children},l.mode),t.ref=l.ref,l.child=t,t.return=l,t}function b1(l,t,u){return Yu(t,l.child,null,u),l=Ue(t,t.pendingProps),l.flags|=2,Bl(t),t.memoizedState=null,l}function Rg(l,t,u){var a=t.pendingProps,n=(t.flags&128)!==0;if(t.flags&=-129,l===null){if(D){if(a.mode==="hidden")return l=Ue(t,a),t.lanes=536870912,l.memoizedState={baseLanes:0,cachePool:null},yn(null,l);if(tc(t),(l=J)?(l=ky(l,kl),l=l!==null&&l.data==="&"?l:null,l!==null&&(t.memoizedState={dehydrated:l,treeContext:vu!==null?{id:st,overflow:St}:null,retryLane:536870912,hydrationErrors:null},u=um(l),u.return=t,t.child=u,vl=t,J=null)):l=null,l===null)throw mu(t);return t.lanes=536870912,null}return Ue(t,a)}var e=l.memoizedState;if(e!==null){var f=e.dehydrated;if(tc(t),n)if(t.flags&256)t.flags&=-257,t=b1(l,t,u);else if(t.memoizedState!==null)t.child=l.child,t.flags|=128,t=null;else throw Error(T(558));else if(al||Cu(l,t,u,!1),n=(u&l.childLanes)!==0,al||n){if(yu.current===null){if(a=V,a!==null&&(f=Mv(a,u),f!==0&&f!==e.retryLane))throw e.retryLane=f,Qu(l,f),Cl(a,l,f),E0;vf()}t=b1(l,t,u)}else l=e.treeContext,J=Il(f.nextSibling),vl=t,D=!0,tu=null,kl=!1,l!==null&&nm(t,l),t=Ue(t,a),t.flags|=134221824;return t}return l=Dt(l.child,{mode:a.mode,children:a.children}),l.ref=t.ref,t.child=l,l.return=t,l}function $u(l,t){var u=t.ref;if(u===null)l!==null&&l.ref!==null&&(t.flags|=4194816);else{if(typeof u!="function"&&typeof u!="object")throw Error(T(284));(l===null||l.ref!==u)&&(t.flags|=4194816)}}function ic(l,t,u,a,n){return Hu(t),u=c0(l,t,u,a,void 0,n),a=o0(),l!==null&&!al?(v0(l,t,n),qt(l,t,n)):(D&&a&&zf(t),t.flags|=1,nl(l,t,u,n),t.child)}function z1(l,t,u,a,n,e){return Hu(t),t.updateQueue=null,u=hm(t,a,u,n),dm(l),a=o0(),l!==null&&!al?(v0(l,t,e),qt(l,t,e)):(D&&a&&zf(t),t.flags|=1,nl(l,t,u,e),t.child)}function O1(l,t,u,a,n){if(Hu(t),t.stateNode===null){var e=ia,f=u.contextType;typeof f=="object"&&f!==null&&(e=dl(f)),e=new u(a,e),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=ec,t.stateNode=e,e._reactInternals=t,e=t.stateNode,e.props=a,e.state=t.memoizedState,e.refs={},n0(t),f=u.contextType,e.context=typeof f=="object"&&f!==null?dl(f):ia,e.state=t.memoizedState,f=u.getDerivedStateFromProps,typeof f=="function"&&(gi(t,u,f,a),e.state=t.memoizedState),typeof u.getDerivedStateFromProps=="function"||typeof e.getSnapshotBeforeUpdate=="function"||typeof e.UNSAFE_componentWillMount!="function"&&typeof e.componentWillMount!="function"||(f=e.state,typeof e.componentWillMount=="function"&&e.componentWillMount(),typeof e.UNSAFE_componentWillMount=="function"&&e.UNSAFE_componentWillMount(),f!==e.state&&ec.enqueueReplaceState(e,e.state,null),vn(t,a,e,n),on(),e.state=t.memoizedState),typeof e.componentDidMount=="function"&&(t.flags|=4194308),a=!0}else if(l===null){e=t.stateNode;var i=t.memoizedProps,c=Bu(u,i);e.props=c;var v=e.context,g=u.contextType;f=ia,typeof g=="object"&&g!==null&&(f=dl(g));var S=u.getDerivedStateFromProps;g=typeof S=="function"||typeof e.getSnapshotBeforeUpdate=="function",i=t.pendingProps!==i,g||typeof e.UNSAFE_componentWillReceiveProps!="function"&&typeof e.componentWillReceiveProps!="function"||(i||v!==f)&&s1(t,e,a,f),Jt=!1;var m=t.memoizedState;e.state=m,vn(t,a,e,n),on(),v=t.memoizedState,i||m!==v||Jt?(typeof S=="function"&&(gi(t,u,S,a),v=t.memoizedState),(c=Jt||g1(t,u,c,a,m,v,f))?(g||typeof e.UNSAFE_componentWillMount!="function"&&typeof e.componentWillMount!="function"||(typeof e.componentWillMount=="function"&&e.componentWillMount(),typeof e.UNSAFE_componentWillMount=="function"&&e.UNSAFE_componentWillMount()),typeof e.componentDidMount=="function"&&(t.flags|=4194308)):(typeof e.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=a,t.memoizedState=v),e.props=a,e.state=v,e.context=f,a=c):(typeof e.componentDidMount=="function"&&(t.flags|=4194308),a=!1)}else{e=t.stateNode,Ii(l,t),f=t.memoizedProps,g=Bu(u,f),e.props=g,S=t.pendingProps,m=e.context,v=u.contextType,c=ia,typeof v=="object"&&v!==null&&(c=dl(v)),i=u.getDerivedStateFromProps,(v=typeof i=="function"||typeof e.getSnapshotBeforeUpdate=="function")||typeof e.UNSAFE_componentWillReceiveProps!="function"&&typeof e.componentWillReceiveProps!="function"||(f!==S||m!==c)&&s1(t,e,a,c),Jt=!1,m=t.memoizedState,e.state=m,vn(t,a,e,n),on();var h=t.memoizedState;f!==S||m!==h||Jt||l!==null&&l.dependencies!==null&&We(l.dependencies)?(typeof i=="function"&&(gi(t,u,i,a),h=t.memoizedState),(g=Jt||g1(t,u,g,a,m,h,c)||l!==null&&l.dependencies!==null&&We(l.dependencies))?(v||typeof e.UNSAFE_componentWillUpdate!="function"&&typeof e.componentWillUpdate!="function"||(typeof e.componentWillUpdate=="function"&&e.componentWillUpdate(a,h,c),typeof e.UNSAFE_componentWillUpdate=="function"&&e.UNSAFE_componentWillUpdate(a,h,c)),typeof e.componentDidUpdate=="function"&&(t.flags|=4),typeof e.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof e.componentDidUpdate!="function"||f===l.memoizedProps&&m===l.memoizedState||(t.flags|=4),typeof e.getSnapshotBeforeUpdate!="function"||f===l.memoizedProps&&m===l.memoizedState||(t.flags|=1024),t.memoizedProps=a,t.memoizedState=h),e.props=a,e.state=h,e.context=c,a=g):(typeof e.componentDidUpdate!="function"||f===l.memoizedProps&&m===l.memoizedState||(t.flags|=4),typeof e.getSnapshotBeforeUpdate!="function"||f===l.memoizedProps&&m===l.memoizedState||(t.flags|=1024),a=!1)}return e=a,$u(l,t),a=(t.flags&128)!==0,e||a?(e=t.stateNode,u=a&&typeof u.getDerivedStateFromError!="function"?null:e.render(),t.flags|=1,l!==null&&a?(t.child=Yu(t,l.child,null,n),t.child=Yu(t,null,u,n)):nl(l,t,u,n),t.memoizedState=e.state,l=t.child):l=qt(l,t,n),l}function _1(l,t,u,a){return Uu(),t.flags|=256,nl(l,t,u,a),t.child}var cc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function oc(l){return{baseLanes:l,cachePool:fm()}}function vc(l,t,u){return l=l!==null?l.childLanes&~u:0,t&&(l|=Gl),l}function Im(l,t,u){var a=t.pendingProps,n=!1,e=(t.flags&128)!==0,f;if((f=e)||(f=l!==null&&l.memoizedState===null?!1:(gl.current&2)!==0),f&&(n=!0,t.flags&=-129),f=(t.flags&32)!==0,t.flags&=-33,l===null){if(D){if(n?nu(t):eu(),(l=J)?(l=ky(l,kl),l=l!==null&&l.data!=="&"?l:null,l!==null&&(t.memoizedState={dehydrated:l,treeContext:vu!==null?{id:st,overflow:St}:null,retryLane:536870912,hydrationErrors:null},u=um(l),u.return=t,t.child=u,vl=t,J=null)):l=null,l===null)throw mu(t);return Y0(l)?t.lanes=32:t.lanes=536870912,null}return e=a.children,a=a.fallback,n?(eu(),n=t.mode,e=Df({mode:"hidden",children:e},n),a=Au(a,n,u,null),e.return=t,a.return=t,e.sibling=a,t.child=e,a=t.child,a.memoizedState=oc(u),a.childLanes=vc(l,f,u),t.memoizedState=cc,yn(null,a)):(nu(t),r0(t,e))}var i=l.memoizedState;if(i!==null){var c=i.dehydrated;if(c!==null)return Yg(l,t,e,f,a,c,i,u)}return n?(eu(),n=a.fallback,e=t.mode,i=l.child,c=i.sibling,a=Dt(i,{mode:"hidden",children:a.children}),a.subtreeFlags=i.subtreeFlags&1206910976,c!==null?n=Dt(c,n):(n=Au(n,e,u,null),n.flags|=2),n.return=t,a.return=t,a.sibling=n,t.child=a,yn(null,a),a=t.child,n=l.child.memoizedState,n===null?n=oc(u):(e=n.cachePool,e!==null?(i=ul._currentValue,e=e.parent!==i?{parent:i,pool:i}:e):e=fm(),n={baseLanes:n.baseLanes|u,cachePool:e}),a.memoizedState=n,a.childLanes=vc(l,f,u),t.memoizedState=cc,yn(l.child,a)):(nu(t),u=l.child,l=u.sibling,u=Dt(u,{mode:"visible",children:a.children}),u.return=t,u.sibling=null,l!==null&&(f=t.deletions,f===null?(t.deletions=[l],t.flags|=16):f.push(l)),t.child=u,t.memoizedState=null,u)}function r0(l,t){return t=Df({mode:"visible",children:t},l.mode),t.return=l,l.child=t}function Df(l,t){return l=Ul(22,l,null,t),l.lanes=0,l}function ve(l,t,u){return Yu(t,l.child,null,u),l=r0(t,t.pendingProps.children),l.flags|=2,t.memoizedState=null,l}function Yg(l,t,u,a,n,e,f,i){if(u)return t.flags&256?(nu(t),t.flags&=-257,ve(l,t,i)):t.memoizedState!==null?(eu(),t.child=l.child,t.flags|=128,null):(eu(),e=n.fallback,f=t.mode,n=Df({mode:"visible",children:n.children},f),e=Au(e,f,i,null),e.flags|=2,n.return=t,e.return=t,n.sibling=e,t.child=n,Yu(t,l.child,null,i),n=t.child,n.memoizedState=oc(i),n.childLanes=vc(l,a,i),t.memoizedState=cc,yn(null,n));if(nu(t),Y0(e)){if(a=e.nextSibling&&e.nextSibling.dataset,a)var c=a.dgst;return a=c,a!==""&&(n=Error(T(419)),n.stack="",n.digest=a,zn({value:n,source:null,stack:null})),ve(l,t,i)}if(al||Cu(l,t,i,!1),a=(i&l.childLanes)!==0,al||a){if(yu.current!==null)return ve(l,t,i);if(a=V,a!==null&&(n=Mv(a,i),n!==0&&n!==f.retryLane))throw f.retryLane=n,Qu(l,n),Cl(a,l,n),E0;return Bc(e)||vf(),ve(l,t,i)}return Bc(e)?(t.flags|=192,t.child=l.child,null):(l=f.treeContext,J=Il(e.nextSibling),vl=t,D=!0,tu=null,kl=!1,l!==null&&nm(t,l),t=r0(t,n.children),t.flags|=134221824,t)}function A1(l,t,u){l.lanes|=t;var a=l.alternate;a!==null&&(a.lanes|=t),Ae(l.return,t,u)}function N1(l){for(var t=null;l!==null;){var u=l.alternate;u!==null&&ke(u)===null&&(t=l),l=l.sibling}return t}function me(l,t,u,a,n,e){var f=l.memoizedState;f===null?l.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:a,tail:u,tailMode:n,treeForkCount:e}:(f.isBackwards=t,f.rendering=null,f.renderingStartTime=0,f.last=a,f.tail=u,f.tailMode=n,f.treeForkCount=e)}function si(l){var t=l.child;for(l.child=null;t!==null;){var u=t.sibling;t.sibling=l.child,l.child=t,t=u}}function mc(l,t,u){var a=t.pendingProps,n=a.revealOrder,e=a.tail;a=a.children;var f=gl.current;if(t.flags&128)return _n(t,f),null;var i=(f&2)!==0;if(i?(f=f&1|2,t.flags|=128):f&=1,_n(t,f),n==="backwards"&&l!==null?(si(l),nl(l,t,a,u),si(l)):nl(l,t,a,u),a=D?bn:0,!i&&l!==null&&(l.flags&128)!==0)l:for(l=t.child;l!==null;){if(l.tag===13)l.memoizedState!==null&&A1(l,u,t);else if(l.tag===19)A1(l,u,t);else if(l.child!==null){l.child.return=l,l=l.child;continue}if(l===t)break l;for(;l.sibling===null;){if(l.return===null||l.return===t)break l;l=l.return}l.sibling.return=l.return,l=l.sibling}switch(n){case"backwards":u=N1(t.child),u===null?(n=t.child,t.child=null):(n=u.sibling,u.sibling=null,si(t)),me(t,!0,n,null,e,a);break;case"unstable_legacy-backwards":for(u=null,n=t.child,t.child=null;n!==null;){if(l=n.alternate,l!==null&&ke(l)===null){t.child=n;break}l=n.sibling,n.sibling=u,u=n,n=l}me(t,!0,u,null,e,a);break;case"together":me(t,!1,null,null,void 0,a);break;case"independent":t.memoizedState=null;break;default:u=N1(t.child),u===null?(n=t.child,t.child=null):(n=u.sibling,u.sibling=null),me(t,!1,n,u,e,a)}return t.child}function M1(l,t,u){var a=t.pendingProps;return $t(t,t.type,a.value),nl(l,t,a.children,u),t.child}function qt(l,t,u){if(l!==null&&(t.dependencies=l.dependencies),hu|=t.lanes,(u&t.childLanes)===0)if(l!==null){if(Cu(l,t,u,!1),(u&t.childLanes)===0)return null}else return null;if(l!==null&&t.child!==l.child)throw Error(T(153));if(t.child!==null){for(l=t.child,u=Dt(l,l.pendingProps),t.child=u,u.return=t;l.sibling!==null;)l=l.sibling,u=u.sibling=Dt(l,l.pendingProps),u.return=t;u.sibling=null}return t.child}function b0(l,t){return(l.lanes&t)!==0?!0:(l=l.dependencies,!!(l!==null&&We(l)))}function qg(l,t,u){switch(t.tag){case 3:Qe(t,t.stateNode.containerInfo),$t(t,ul,l.memoizedState.cache),Uu();break;case 27:case 5:pi(t);break;case 4:Qe(t,t.stateNode.containerInfo);break;case 10:$t(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,tc(t),null;break;case 13:var a=t.memoizedState;if(a!==null){if(a.dehydrated!==null)return nu(t),t.flags|=128,null;a=Cu(l,t,u,!1);var n=t.child.childLanes;return a||(u&n)!==0?Im(l,t,u):(nu(t),l=qt(l,t,u),l!==null?l.sibling:null)}nu(t);break;case 19:if(t.flags&128)return mc(l,t,u);if(n=(l.flags&128)!==0,a=(u&t.childLanes)!==0,a||(Cu(l,t,u,!1),a=(u&t.childLanes)!==0),n){if(a)return mc(l,t,u);t.flags|=128}if(n=t.memoizedState,n!==null&&(n.rendering=null,n.tail=null,n.lastEffect=null),_n(t,gl.current),a)break;return null;case 22:return t.lanes=0,km(l,t,u,t.pendingProps);case 24:$t(t,ul,l.memoizedState.cache)}return qt(l,t,u)}function Pm(l,t,u){if(l!==null)if(l.memoizedProps!==t.pendingProps)al=!0;else{if(!b0(l,u)&&(t.flags&128)===0)return al=!1,qg(l,t,u);al=(l.flags&131072)!==0}else al=!1,D&&(t.flags&1048576)!==0&&am(t,bn,t.index);switch(t.lanes=0,t.tag){case 16:l:{var a=t.pendingProps;if(l=ru(t.elementType),t.type=l,typeof l=="function")Pc(l)?(a=Bu(l,a),t.tag=1,t=O1(null,t,l,a,u)):(t.tag=0,t=ic(null,t,l,a,u));else{if(l!=null){var n=l.$$typeof;if(n===Qc){t.tag=11,t=T1(null,t,l,a,u);break l}else if(n===jc){t.tag=14,t=E1(null,t,l,a,u);break l}else if(n===ht){t.tag=10,t.type=l,t=M1(null,t,u);break l}}throw t=xi(l)||l,Error(T(306,t,""))}}return t;case 0:return ic(l,t,t.type,t.pendingProps,u);case 1:return a=t.type,n=Bu(a,t.pendingProps),O1(l,t,a,n,u);case 3:l:{if(Qe(t,t.stateNode.containerInfo),l===null)throw Error(T(387));a=t.pendingProps;var e=t.memoizedState;n=e.element,Ii(l,t),vn(t,a,null,u);var f=t.memoizedState;if(a=f.cache,$t(t,ul,a),a!==e.cache&&$i(t,[ul],u,!0),on(),a=f.element,e.isDehydrated)if(e={element:a,isDehydrated:!1,cache:f.cache},t.updateQueue.baseState=e,t.memoizedState=e,t.flags&256){t=_1(l,t,a,u);break l}else if(a!==n){n=$l(Error(T(424)),t),zn(n),t=_1(l,t,a,u);break l}else{switch(l=t.stateNode.containerInfo,l.nodeType){case 9:l=l.body;break;default:l=l.nodeName==="HTML"?l.ownerDocument.body:l}for(J=Il(l.firstChild),vl=t,D=!0,tu=null,kl=!0,u=om(t,null,a,u),t.child=u;u;)u.flags=u.flags&-3|134221824,u=u.sibling}else{if(Uu(),a===n){t=qt(l,t,u);break l}nl(l,t,a,u)}t=t.child}return t;case 26:return $u(l,t),l===null?(u=lv(t.type,null,t.pendingProps,null))?t.memoizedState=u:D||(t.stateNode=Vy(t.type,t.pendingProps,lu.current,t)):t.memoizedState=lv(t.type,l.memoizedProps,t.pendingProps,l.memoizedState),null;case 27:return pi(t),l===null&&D&&(a=t.stateNode=Iy(t.type,t.pendingProps,lu.current),vl=t,kl=!0,n=J,su(t.type)?(xc=n,J=Il(a.firstChild)):J=n),nl(l,t,t.pendingProps.children,u),$u(l,t),l===null&&(t.flags|=4194304),t.child;case 5:return l===null&&D&&((n=a=J)&&(a=Ns(a,t.type,t.pendingProps,kl),a!==null?(t.stateNode=a,vl=t,J=Il(a.firstChild),kl=!1,n=!0):n=!1),n||mu(t)),pi(t),n=t.type,e=t.pendingProps,f=l!==null?l.memoizedProps:null,a=e.children,Rc(n,e)?a=null:f!==null&&Rc(n,f)&&(t.flags|=32),t.memoizedState!==null&&(n=c0(l,t,Og,null,null,u),Ha._currentValue=n),$u(l,t),nl(l,t,a,u),t.child;case 6:return l===null&&D&&((l=u=J)&&(u=Ms(u,t.pendingProps,kl),u!==null?(t.stateNode=u,vl=t,J=null,l=!0):l=!1),l||mu(t)),null;case 13:return Im(l,t,u);case 4:return Qe(t,t.stateNode.containerInfo),a=t.pendingProps,l===null?t.child=Yu(t,null,a,u):nl(l,t,a,u),t.child;case 11:return T1(l,t,t.type,t.pendingProps,u);case 7:return a=t.pendingProps,$u(l,t),nl(l,t,a,u),t.child;case 8:return nl(l,t,t.pendingProps.children,u),t.child;case 12:return nl(l,t,t.pendingProps.children,u),t.child;case 10:return M1(l,t,u);case 9:return n=t.type._context,a=t.pendingProps.children,Hu(t),n=dl(n),a=a(n),t.flags|=1,nl(l,t,a,u),t.child;case 14:return E1(l,t,t.type,t.pendingProps,u);case 15:return $m(l,t,t.type,t.pendingProps,u);case 19:return mc(l,t,u);case 31:return Rg(l,t,u);case 22:return km(l,t,u,t.pendingProps);case 24:return Hu(t),a=dl(ul),l===null?(n=u0(),n===null&&(n=V,e=t0(),n.pooledCache=e,e.refCount++,e!==null&&(n.pooledCacheLanes|=u),n=e),t.memoizedState={parent:a,cache:n},n0(t),$t(t,ul,n)):((l.lanes&u)!==0&&(Ii(l,t),vn(t,null,null,u),on()),n=l.memoizedState,e=t.memoizedState,n.parent!==a?(n={parent:a,cache:a},t.memoizedState=n,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=n),$t(t,ul,a)):(a=e.cache,$t(t,ul,a),a!==n.cache&&$i(t,[ul],u,!0))),nl(l,t,t.pendingProps.children,u),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=t.pendingProps,a.name!=null&&a.name!=="auto"?t.flags|=l===null?18882560:18874368:D&&zf(t),l!==null&&l.memoizedProps.name!==a.name?t.flags|=4194816:$u(l,t),nl(l,t,a.children,u),t.child;case 29:throw t.pendingProps}throw Error(T(156,t.tag))}function At(l){l.flags|=4}function Si(l,t,u,a,n){var e;if((e=(l.mode&32)!==0)&&(e=u===null?av(t,a):av(t,a)&&(a.src!==u.src||a.srcSet!==u.srcSet)),e){if(l.flags|=16777216,(n&335544128)===n)if(l.stateNode.complete)l.flags|=8192;else if(Dy())l.flags|=8192;else throw Mu=Fe,a0}else l.flags&=-16777217}function D1(l,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)l.flags&=-16777217;else if(l.flags|=16777216,!ud(t))if(Dy())l.flags|=8192;else throw Mu=Fe,a0}function ye(l,t){t!==null&&(l.flags|=4),l.flags&16384&&(t=l.tag!==22?_v():536870912,l.lanes|=t,Aa|=t)}function Wa(l,t){if(!D)switch(l.tailMode){case"visible":break;case"collapsed":for(var u=l.tail,a=null;u!==null;)u.alternate!==null&&(a=u),u=u.sibling;a===null?t||l.tail===null?l.tail=null:l.tail.sibling=null:a.sibling=null;break;default:for(t=l.tail,u=null;t!==null;)t.alternate!==null&&(u=t),t=t.sibling;u===null?l.tail=null:u.sibling=null}}function K(l){var t=l.alternate!==null&&l.alternate.child===l.child,u=0,a=0;if(t)for(var n=l.child;n!==null;)u|=n.lanes|n.childLanes,a|=n.subtreeFlags&1206910976,a|=n.flags&1206910976,n.return=l,n=n.sibling;else for(n=l.child;n!==null;)u|=n.lanes|n.childLanes,a|=n.subtreeFlags,a|=n.flags,n.return=l,n=n.sibling;return l.subtreeFlags|=a,l.childLanes=u,t}function Bg(l,t,u){var a=t.pendingProps;switch(l0(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return K(t),null;case 1:return K(t),null;case 3:return u=t.stateNode,a=null,l!==null&&(a=l.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),Ut(ul),ba(),u.pendingContext&&(u.context=u.pendingContext,u.pendingContext=null),(l===null||l.child===null)&&(Wu(t)?At(t):l===null||l.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,yi())),K(t),null;case 26:var n=t.type,e=t.memoizedState;return l===null?(At(t),e!==null?(K(t),D1(t,e)):(K(t),Si(t,n,null,a,u))):e?e!==l.memoizedState?(At(t),K(t),D1(t,e)):(K(t),t.flags&=-16777217):(l=l.memoizedProps,l!==a&&At(t),K(t),Si(t,n,l,a,u)),null;case 27:if(je(t),u=lu.current,n=t.type,l!==null&&t.stateNode!=null)l.memoizedProps!==a&&At(t);else{if(!a){if(t.stateNode===null)throw Error(T(166));return K(t),t.subtreeFlags&=-33554433,null}l=Tt.current,Wu(t)?t1(t,l):(l=Iy(n,a,u),t.stateNode=l,At(t))}return K(t),t.subtreeFlags&=-33554433,null;case 5:if(je(t),n=t.type,l!==null&&t.stateNode!=null)l.memoizedProps!==a&&At(t);else{if(!a){if(t.stateNode===null)throw Error(T(166));return K(t),t.subtreeFlags&=-33554433,null}if(e=Tt.current,Wu(t))t1(t,e);else{var f=Dn(lu.current);switch(e){case 1:e=f.createElementNS("http://www.w3.org/2000/svg",n);break;case 2:e=f.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;default:switch(n){case"svg":e=f.createElementNS("http://www.w3.org/2000/svg",n);break;case"math":e=f.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;case"script":e=f.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild);break;case"select":e=typeof a.is=="string"?f.createElement("select",{is:a.is}):f.createElement("select"),a.multiple?e.multiple=!0:a.size&&(e.size=a.size);break;default:e=typeof a.is=="string"?f.createElement(n,{is:a.is}):f.createElement(n)}}e[yl]=t,e[Rl]=a;l:for(f=t.child;f!==null;){if(f.tag===5||f.tag===6)e.appendChild(f.stateNode);else if(f.tag!==4&&f.tag!==27&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===t)break l;for(;f.sibling===null;){if(f.return===null||f.return===t)break l;f=f.return}f.sibling.return=f.return,f=f.sibling}t.stateNode=e;l:switch(sl(e,n,a),n){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break l;case"img":a=!0;break l;default:a=!1}a&&At(t)}}return K(t),t.subtreeFlags&=-33554433,Si(t,t.type,l===null?null:l.memoizedProps,t.pendingProps,u),null;case 6:if(l&&t.stateNode!=null)l.memoizedProps!==a&&At(t);else{if(typeof a!="string"&&t.stateNode===null)throw Error(T(166));if(l=lu.current,Wu(t)){if(l=t.stateNode,u=t.memoizedProps,a=null,n=vl,n!==null)switch(n.tag){case 27:case 5:a=n.memoizedProps}l[yl]=t,l=!!(l.nodeValue===u||a!==null&&a.suppressHydrationWarning===!0||Qy(l.nodeValue,u)),l||mu(t,!0)}else l=Dn(l).createTextNode(a),l[yl]=t,t.stateNode=l}return K(t),null;case 31:if(u=t.memoizedState,l===null||l.memoizedState!==null){if(a=Wu(t),u!==null){if(l===null){if(!a)throw Error(T(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(T(557));l[yl]=t}else Uu(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;K(t),l=!1}else u=yi(),l!==null&&l.memoizedState!==null&&(l.memoizedState.hydrationErrors=u),l=!0;if(!l)return t.flags&256?(Bl(t),t):(Bl(t),null);if((t.flags&128)!==0)throw Error(T(558))}return K(t),null;case 13:if(a=t.memoizedState,l===null||l.memoizedState!==null&&l.memoizedState.dehydrated!==null){if(n=Wu(t),a!==null&&a.dehydrated!==null){if(l===null){if(!n)throw Error(T(318));if(n=t.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(T(317));n[yl]=t}else Uu(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;K(t),n=!1}else n=yi(),l!==null&&l.memoizedState!==null&&(l.memoizedState.hydrationErrors=n),n=!0;if(!n)return t.flags&256?(Bl(t),t):(Bl(t),null)}return Bl(t),(t.flags&128)!==0?(t.lanes=u,t):(u=a!==null,l=l!==null&&l.memoizedState!==null,u&&(a=t.child,n=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(n=a.alternate.memoizedState.cachePool.pool),e=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(e=a.memoizedState.cachePool.pool),e!==n&&(a.flags|=2048)),u!==l&&u&&(t.child.flags|=8192),ye(t,t.updateQueue),K(t),null);case 4:return ba(),l===null&&C0(t.stateNode.containerInfo),t.flags|=67108864,K(t),null;case 10:return Ut(t.type),K(t),null;case 19:if(f0(t),a=t.memoizedState,a===null)return K(t),null;if(n=(t.flags&128)!==0,e=a.rendering,e===null)if(n)Wa(a,!1);else{if(I!==0||l!==null&&(l.flags&128)!==0)for(l=t.child;l!==null;){if(e=ke(l),e!==null){for(t.flags|=128,Wa(a,!1),l=e.updateQueue,t.updateQueue=l,ye(t,l),t.subtreeFlags=0,l=u,u=t.child;u!==null;)tm(u,l),u=u.sibling;return _n(t,gl.current&1|2),D&&Nt(t,a.treeForkCount),t.child}l=l.sibling}a.tail!==null&&pl()>cf&&(t.flags|=128,n=!0,Wa(a,!1),t.lanes=4194304)}else{if(!n)if(l=ke(e),l!==null){if(t.flags|=128,n=!0,l=l.updateQueue,t.updateQueue=l,ye(t,l),Wa(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!e.alternate&&!D)return K(t),null}else 2*pl()-a.renderingStartTime>cf&&u!==536870912&&(t.flags|=128,n=!0,Wa(a,!1),t.lanes=4194304);a.isBackwards?(e.sibling=t.child,t.child=e):(l=a.last,l!==null?l.sibling=e:t.child=e,a.last=e)}if(a.tail!==null){l=a.tail;l:{for(u=l;u!==null;){if(u.alternate!==null){u=!1;break l}u=u.sibling}u=!0}return a.rendering=l,a.tail=l.sibling,a.renderingStartTime=pl(),l.sibling=null,e=gl.current,e=n?e&1|2:e&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!u||D?_n(t,e):(u=e,w(Sl,t),w(gl,u),rl===null&&(rl=t)),D&&Nt(t,a.treeForkCount),l}return K(t),null;case 22:case 23:return Bl(t),e0(),a=t.memoizedState!==null,l!==null?l.memoizedState!==null!==a&&(t.flags|=8192):a&&(t.flags|=8192),a?(u&536870912)!==0&&(t.flags&128)===0&&(K(t),t.subtreeFlags&6&&(t.flags|=8192)):K(t),u=t.updateQueue,u!==null&&ye(t,u.retryQueue),u=null,l!==null&&l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(u=l.memoizedState.cachePool.pool),a=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),a!==u&&(t.flags|=2048),l!==null&&hl(Nu),null;case 24:return u=null,l!==null&&(u=l.memoizedState.cache),t.memoizedState.cache!==u&&(t.flags|=2048),Ut(ul),K(t),null;case 25:return null;case 30:return t.flags|=33554432,K(t),null}throw Error(T(156,t.tag))}function xg(l,t){switch(l0(t),t.tag){case 1:return l=t.flags,l&65536?(t.flags=l&-65537|128,t):null;case 3:return Ut(ul),ba(),l=t.flags,(l&65536)!==0&&(l&128)===0?(t.flags=l&-65537|128,t):null;case 26:case 27:case 5:return je(t),null;case 31:if(t.memoizedState!==null){if(Bl(t),t.alternate===null)throw Error(T(340));Uu()}return l=t.flags,l&65536?(t.flags=l&-65537|128,t):null;case 13:if(Bl(t),l=t.memoizedState,l!==null&&l.dehydrated!==null){if(t.alternate===null)throw Error(T(340));Uu()}return l=t.flags,l&65536?(t.flags=l&-65537|128,t):null;case 19:return f0(t),l=t.flags,l&65536?(t.flags=l&-65537|128,l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null),t.flags|=4,t):null;case 4:return ba(),null;case 10:return Ut(t.type),null;case 22:case 23:return Bl(t),e0(),l!==null&&hl(Nu),l=t.flags,l&65536?(t.flags=l&-65537|128,t):null;case 24:return Ut(ul),null;case 25:return null;default:return null}}function ly(l,t){switch(l0(t),t.tag){case 3:Ut(ul),ba();break;case 26:case 27:case 5:je(t);break;case 4:ba();break;case 31:t.memoizedState!==null&&Bl(t);break;case 13:Bl(t);break;case 19:f0(t);break;case 10:Ut(t.type);break;case 22:case 23:Bl(t),e0(),l!==null&&hl(Nu);break;case 24:Ut(ul)}}function jn(l,t){try{var u=t.updateQueue,a=u!==null?u.lastEffect:null;if(a!==null){var n=a.next;u=n;do{if((u.tag&l)===l){a=void 0;var e=u.create,f=u.inst;a=e(),f.destroy=a}u=u.next}while(u!==n)}}catch(i){Q(t,t.return,i)}}function du(l,t,u){try{var a=t.updateQueue,n=a!==null?a.lastEffect:null;if(n!==null){var e=n.next;a=e;do{if((a.tag&l)===l){var f=a.inst,i=f.destroy;if(i!==void 0){f.destroy=void 0,n=t;var c=u,v=i;try{v()}catch(g){Q(n,c,g)}}}a=a.next}while(a!==e)}}catch(g){Q(t,t.return,g)}}function ty(l){var t=l.updateQueue;if(t!==null){var u=l.stateNode;try{mm(t,u)}catch(a){Q(l,l.return,a)}}}function uy(l,t,u){u.props=Bu(l.type,l.memoizedProps),u.state=l.memoizedState;try{u.componentWillUnmount()}catch(a){Q(l,t,a)}}function yt(l,t){try{var u=l.ref;if(u!==null){switch(l.tag){case 26:case 27:case 5:var a=l.stateNode;break;case 30:var n=l.stateNode,e=Ht(l.memoizedProps,n);(n.ref===null||n.ref.name!==e)&&(n.ref=Jy(e)),a=n.ref;break;case 7:if(l.stateNode===null){var f=new Zl(l);Hl(l.child,!1,_s,f,void 0,void 0),l.stateNode=f}a=l.stateNode;break;default:a=l.stateNode}typeof u=="function"?l.refCleanup=u(a):u.current=a}}catch(i){Q(l,t,i)}}function ml(l,t){var u=l.ref,a=l.refCleanup;if(u!==null)if(typeof a=="function")try{a()}catch(n){Q(l,t,n)}finally{l.refCleanup=null,l=l.alternate,l!=null&&(l.refCleanup=null)}else if(typeof u=="function")try{u(null)}catch(n){Q(l,t,n)}else u.current=null}function uf(l,t){if((l.tag===5||l.tag===27||l.tag===6)&&l.alternate===null&&t!==null)for(var u=0;u<t.length;u++)$y(l.stateNode,t[u])}function U1(l){for(var t=l.return;t!==null&&(O0(t)&&$y(l.stateNode,t.stateNode),!z0(t));)t=t.return}function dn(l){for(var t=l.return;t!==null&&(O0(t)&&As(l.stateNode,t.stateNode),!z0(t));)t=t.return}function z0(l){return l.tag===5||l.tag===3||l.tag===27}function O0(l){return l&&l.tag===7&&l.stateNode!==null}function yc(l){var t=l.type,u=l.memoizedProps,a=l.stateNode;try{l:switch(t){case"button":case"input":case"select":case"textarea":u.autoFocus&&a.focus();break l;case"img":u.src?a.src=u.src:u.srcSet&&(a.srcset=u.srcSet)}}catch(n){Q(l,l.return,n)}}function Ti(l,t,u){try{var a=l.stateNode;fs(a,l.type,u,t),a[Rl]=t}catch(n){Q(l,l.return,n)}}function ay(l){return l.tag===5||l.tag===3||l.tag===26||l.tag===27&&su(l.type)||l.tag===4}function Ei(l){l:for(;;){for(;l.sibling===null;){if(l.return===null||ay(l.return))return null;l=l.return}for(l.sibling.return=l.return,l=l.sibling;l.tag!==5&&l.tag!==6&&l.tag!==18;){if(l.tag===27&&su(l.type)||l.flags&2||l.child===null||l.tag===4)continue l;l.child.return=l,l=l.child}if(!(l.flags&2))return l.stateNode}}function dc(l,t,u,a){var n=l.tag;if(n===5||n===6)n=l.stateNode,t?(u.nodeType===9?u.body:u.nodeName==="HTML"?u.ownerDocument.body:u).insertBefore(n,t):(t=u.nodeType===9?u.body:u.nodeName==="HTML"?u.ownerDocument.body:u,t.appendChild(n),u=u._reactRootContainer,u!=null||t.onclick!==null||(t.onclick=gt)),uf(l,a),q=!0;else if(n!==4&&(n===27&&(uf(l,a),a=null,su(l.type)&&(u=l.stateNode,t=null)),l=l.child,l!==null))for(dc(l,t,u,a),l=l.sibling;l!==null;)dc(l,t,u,a),l=l.sibling}function af(l,t,u,a){var n=l.tag;if(n===5||n===6)n=l.stateNode,t?u.insertBefore(n,t):u.appendChild(n),uf(l,a),q=!0;else if(n!==4&&(n===27&&(uf(l,a),a=null,su(l.type)&&(u=l.stateNode)),l=l.child,l!==null))for(af(l,t,u,a),l=l.sibling;l!==null;)af(l,t,u,a),l=l.sibling}function ny(l){var t=l.stateNode,u=l.memoizedProps;try{for(var a=l.type,n=t.attributes;n.length;)t.removeAttributeNode(n[0]);sl(t,a,u),t[yl]=l,t[Rl]=u}catch(e){Q(l,l.return,e)}}var nf=!1,xl=null;function C1(l){(l.tag===30||(l.subtreeFlags&33554432)!==0)&&(nf=!0)}var dt=null;function H1(){var l=dt;return dt=null,l}var Dl=0;function Ga(l,t,u,a,n){return Dl=0,ey(l.child,t,u,a,n)}function ey(l,t,u,a,n){for(var e=!1;l!==null;){if(l.tag===5){var f=l.stateNode;if(a!==null){var i=Yc(f);a.push(i),i.view&&(e=!0)}else e||Yc(f).view&&(e=!0);nf=!0,Zy(f,Dl===0?t:t+"_"+Dl,u),Dl++}else(l.tag!==22||l.memoizedState===null)&&(l.tag===30&&n||ey(l.child,t,u,a,n)&&(e=!0));l=l.sibling}return e}function rt(l,t){for(;l!==null;)l.tag===5?Ly(l.stateNode,l.memoizedProps):(l.tag!==22||l.memoizedState===null)&&(l.tag===30&&t||rt(l.child,t)),l=l.sibling}function Ce(l){if((l.subtreeFlags&18874368)!==0)for(l=l.child;l!==null;){if((l.tag!==22||l.memoizedState===null)&&(Ce(l),l.tag===30&&(l.flags&18874368)!==0&&l.stateNode.paired)){var t=l.memoizedProps;if(t.name==null||t.name==="auto")throw Error(T(544));var u=t.name;t=Gt(t.default,t.share),t!=="none"&&(Ga(l,u,t,null,!1)||rt(l.child,!1))}l=l.sibling}}function hc(l,t){if(l.tag===30){var u=l.stateNode,a=l.memoizedProps,n=Ht(a,u),e=Gt(a.default,u.paired?a.share:a.enter);e!=="none"?Ga(l,n,e,null,!1)?(Ce(l),u.paired||t||Na(l,a.onEnter)):rt(l.child,!1):Ce(l)}else if((l.subtreeFlags&33554432)!==0)for(l=l.child;l!==null;)hc(l,t),l=l.sibling;else Ce(l)}function gc(l){if(xl!==null&&xl.size!==0){var t=xl;if((l.subtreeFlags&18874368)!==0)for(l=l.child;l!==null;){if(l.tag!==22||l.memoizedState===null){if(l.tag===30&&(l.flags&18874368)!==0){var u=l.memoizedProps,a=u.name;if(a!=null&&a!=="auto"){var n=t.get(a);if(n!==void 0){var e=Gt(u.default,u.share);if(e!=="none"&&(Ga(l,a,e,null,!1)?(e=l.stateNode,n.paired=e,e.paired=n,Na(l,u.onShare)):rt(l.child,!1)),t.delete(a),t.size===0)break}}}gc(l)}l=l.sibling}}}function sc(l){if(l.tag===30){var t=l.memoizedProps,u=Ht(t,l.stateNode),a=xl!==null?xl.get(u):void 0,n=Gt(t.default,a!==void 0?t.share:t.exit);n!=="none"&&(Ga(l,u,n,null,!1)?a!==void 0?(n=l.stateNode,a.paired=n,n.paired=a,xl.delete(u),Na(l,t.onShare)):Na(l,t.onExit):rt(l.child,!1)),xl!==null&&gc(l)}else if((l.subtreeFlags&33554432)!==0)for(l=l.child;l!==null;)sc(l),l=l.sibling;else xl!==null&&gc(l)}function fy(l){for(l=l.child;l!==null;){if(l.tag===30){var t=l.memoizedProps,u=Ht(t,l.stateNode);t=Gt(t.default,t.update),l.flags&=-5,t!=="none"&&Ga(l,u,t,l.memoizedState=[],!1)}else(l.subtreeFlags&33554432)!==0&&fy(l);l=l.sibling}}function Sc(l){if((l.subtreeFlags&18874368)!==0)for(l=l.child;l!==null;){if(l.tag!==22||l.memoizedState===null){if(l.tag===30&&(l.flags&18874368)!==0){var t=l.stateNode;t.paired!==null&&(t.paired=null,rt(l.child,!1))}Sc(l)}l=l.sibling}}function He(l){if(l.tag===30)l.stateNode.paired=null,rt(l.child,!1),Sc(l);else if((l.subtreeFlags&33554432)!==0)for(l=l.child;l!==null;)He(l),l=l.sibling;else Sc(l)}function iy(l){for(l=l.child;l!==null;)l.tag===30?rt(l.child,!1):(l.subtreeFlags&33554432)!==0&&iy(l),l=l.sibling}function _0(l,t,u,a,n,e,f){for(var i=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(e!==null&&Dl<e.length){var v=e[Dl],g=Yc(c);(v.view||g.view)&&(i=!0);var S;if(S=(l.flags&4)===0)if(g.clip)S=!0;else{S=v.rect;var m=g.rect;S=S.y!==m.y||S.x!==m.x||S.height!==m.height||S.width!==m.width}S&&(l.flags|=4),g.abs?g=!v.abs:(v=v.rect,g=g.rect,g=v.height!==g.height||v.width!==g.width),g&&(l.flags|=32)}else l.flags|=32;(l.flags&4)!==0&&Zy(c,Dl===0?u:u+"_"+Dl,n),i&&(l.flags&4)!==0||(dt===null&&(dt=[]),dt.push(c,Dl===0?a:a+"_"+Dl,t.memoizedProps)),Dl++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&f?l.flags|=t.flags&32:_0(l,t.child,u,a,n,e,f)&&(i=!0));t=t.sibling}return i}function cy(l,t){for(l=l.child;l!==null;){if(l.tag===30){var u=l.memoizedProps,a=l.stateNode,n=Ht(u,a),e=Gt(u.default,u.update);if(t){a=a.clones;var f=a===null?null:a.map(ys)}else f=l.memoizedState,l.memoizedState=null;a=l;var i=l.child;Dl=0,n=_0(a,i,n,n,e,f,!1),(l.flags&4)!==0&&n&&(t||Na(l,u.onUpdate))}else(l.subtreeFlags&33554432)!==0&&cy(l,t);l=l.sibling}}var il=!1,G=!1,ot=!1,ri=!1,R1=typeof WeakSet=="function"?WeakSet:Set,cl=null,vt=!1,un=!1,ef=!1,Tc=!1;function Gg(l,t,u){if(l=l.containerInfo,Cc=Ra,l=wv(l),$c(l)){if("selectionStart"in l)var a={start:l.selectionStart,end:l.selectionEnd};else l:{a=(a=l.ownerDocument)&&a.defaultView||window;var n=a.getSelection&&a.getSelection();if(n&&n.rangeCount!==0){a=n.anchorNode;var e=n.anchorOffset,f=n.focusNode;n=n.focusOffset;try{a.nodeType,f.nodeType}catch{a=null;break l}var i=0,c=-1,v=-1,g=0,S=0,m=l,h=null;t:for(;;){for(var E;m!==a||e!==0&&m.nodeType!==3||(c=i+e),m!==f||n!==0&&m.nodeType!==3||(v=i+n),m.nodeType===3&&(i+=m.nodeValue.length),(E=m.firstChild)!==null;)h=m,m=E;for(;;){if(m===l)break t;if(h===a&&++g===e&&(c=i),h===f&&++S===n&&(v=i),(E=m.nextSibling)!==null)break;m=h,h=m.parentNode}m=E}a=c===-1||v===-1?null:{start:c,end:v}}else a=null}a=a||{start:0,end:0}}else a=null;for(Hc={focusedElem:l,selectionRange:a},Ra=!1,u=(u&335544064)===u,cl=t,t=u?9270:1024;cl!==null;){if(l=cl,u&&(a=l.deletions,a!==null))for(e=0;e<a.length;e++)u&&sc(a[e]);if(l.alternate===null&&(l.flags&2)!==0)u&&C1(l),de(u);else{if(l.tag===22){if(a=l.alternate,l.memoizedState!==null){a!==null&&a.memoizedState===null&&u&&sc(a),de(u);continue}else if(a!==null&&a.memoizedState!==null){u&&C1(l),de(u);continue}}a=l.child,(l.subtreeFlags&t)!==0&&a!==null?(a.return=l,cl=a):(u&&fy(l),de(u))}}xl=null}function de(l){for(;cl!==null;){var t=cl,u=l,a=t.alternate,n=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((n&1024)!==0&&a!==null){u=void 0,n=a.memoizedProps,a=a.memoizedState;var e=t.stateNode;try{var f=Bu(t.type,n);u=e.getSnapshotBeforeUpdate(f,a),e.__reactInternalSnapshotBeforeUpdate=u}catch(i){Q(t,t.return,i)}}break;case 3:if((n&1024)!==0){if(a=t.stateNode.containerInfo,u=a.nodeType,u===9)qc(a);else if(u===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":qc(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:u&&a!==null&&(u=Ht(a.memoizedProps,a.stateNode),n=t.memoizedProps,n=Gt(n.default,n.update),n!=="none"&&Ga(a,u,n,a.memoizedState=[],!0));break;default:if((n&1024)!==0)throw Error(T(163))}if(a=t.sibling,a!==null){a.return=t.return,cl=a;break}cl=t.return}}function oy(l,t,u){var a=u.flags;switch(u.tag){case 0:case 11:case 15:mt(l,u),a&4&&jn(5,u);break;case 1:if(mt(l,u),a&4)if(l=u.stateNode,t===null)try{l.componentDidMount()}catch(f){Q(u,u.return,f)}else{var n=Bu(u.type,t.memoizedProps);t=t.memoizedState;try{l.componentDidUpdate(n,t,l.__reactInternalSnapshotBeforeUpdate)}catch(f){Q(u,u.return,f)}}a&64&&ty(u),a&512&&yt(u,u.return);break;case 3:if(mt(l,u),a&64&&(l=u.updateQueue,l!==null)){if(t=null,u.child!==null)switch(u.child.tag){case 27:case 5:t=u.child.stateNode;break;case 1:t=u.child.stateNode}try{mm(l,t)}catch(f){Q(u,u.return,f)}}break;case 27:t===null&&a&4&&ny(u);case 26:case 5:mt(l,u),t===null&&a&4&&yc(u),a&512&&yt(u,u.return);break;case 12:mt(l,u);break;case 31:mt(l,u),a&4&&dy(l,u);break;case 13:mt(l,u),a&4&&hy(l,u),a&64&&(l=u.memoizedState,l!==null&&(l=l.dehydrated,l!==null&&(u=Fg.bind(null,u),Ds(l,u))));break;case 22:if(a=u.memoizedState!==null||il,!a){var e=t!==null&&t.memoizedState!==null||G;t=il,n=G,il=a,(G=e)&&!n?(a=2,(u.subtreeFlags&8772)!==0&&(a|=1),tt(l,u,a)):mt(l,u),il=t,G=n}break;case 30:mt(l,u),a&512&&yt(u,u.return);break;case 7:a&512&&yt(u,u.return);default:mt(l,u)}}function Ec(l,t){for(l=l.child;l!==null;)vy(l,t),l=l.sibling}function vy(l,t){switch(l.tag){case 5:case 26:try{var u=l.stateNode;if(t){var a=u.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var n=l.stateNode,e=l.memoizedProps.style,f=e!=null&&e.hasOwnProperty("display")?e.display:null;n.style.display=f==null||typeof f=="boolean"?"":(""+f).trim()}}catch(c){Q(l,l.return,c)}rc(l,t);break;case 6:try{l.stateNode.nodeValue=t?"":l.memoizedProps,q=!0}catch(c){Q(l,l.return,c)}break;case 18:try{var i=l.stateNode;t?W1(i,!0):W1(l.stateNode,!1)}catch(c){Q(l,l.return,c)}break;case 22:case 23:l.memoizedState===null&&Ec(l,t);break;default:Ec(l,t)}}function rc(l,t){if(l.subtreeFlags&67108864)for(l=l.child;l!==null;){l:{var u=l,a=t;switch(u.tag){case 4:vy(u,a);break l;case 22:u.memoizedState===null&&rc(u,a);break l;default:rc(u,a)}}l=l.sibling}}function my(l){var t=l.alternate;t!==null&&(l.alternate=null,my(t)),l.child=null,l.deletions=null,l.sibling=null,l.tag===5&&(t=l.stateNode,t!==null&&sf(t)),l.stateNode=null,l.return=null,l.dependencies=null,l.memoizedProps=null,l.memoizedState=null,l.pendingProps=null,l.stateNode=null,l.updateQueue=null}var F=null,Nl=!1;function lt(l,t,u){for(u=u.child;u!==null;)yy(l,t,u),u=u.sibling}function yy(l,t,u){if(Xl&&typeof Xl.onCommitFiberUnmount=="function")try{Xl.onCommitFiberUnmount(qn,u)}catch{}switch(u.tag){case 26:G||ml(u,t),lt(l,t,u),u.memoizedState?u.memoizedState.count--:u.stateNode&&!G&&(u=u.stateNode,u.parentNode.removeChild(u));break;case 27:G||ml(u,t),dn(u);var a=F,n=Nl;su(u.type)&&(F=u.stateNode,Nl=!1),lt(l,t,u),Py(u.stateNode,u.type,u.memoizedProps),F=a,Nl=n;break;case 5:G||ml(u,t),dn(u);case 6:if(u.tag===6&&dn(u),a=F,n=Nl,F=null,lt(l,t,u),F=a,Nl=n,F!==null)if(Nl)try{(F.nodeType===9?F.body:F.nodeName==="HTML"?F.ownerDocument.body:F).removeChild(u.stateNode),q=!0}catch(e){Q(u,t,e)}else try{F.removeChild(u.stateNode),q=!0}catch(e){Q(u,t,e)}break;case 18:F!==null&&(Nl?(l=F,w1(l.nodeType===9?l.body:l.nodeName==="HTML"?l.ownerDocument.body:l,u.stateNode),Ya(l)):w1(F,u.stateNode));break;case 4:a=F,n=Nl,F=u.stateNode.containerInfo,Nl=!0,lt(l,t,u),F=a,Nl=n;break;case 0:case 11:case 14:case 15:du(2,u,t),G||du(4,u,t),lt(l,t,u);break;case 1:G||(ml(u,t),a=u.stateNode,typeof a.componentWillUnmount=="function"&&uy(u,t,a)),lt(l,t,u);break;case 21:lt(l,t,u);break;case 22:G=(a=G)||u.memoizedState!==null,lt(l,t,u),G=a;break;case 30:ml(u,t),lt(l,t,u);break;case 7:G||ml(u,t),lt(l,t,u);break;default:lt(l,t,u)}}function dy(l,t){if(t.memoizedState===null&&(l=t.alternate,l!==null&&(l=l.memoizedState,l!==null))){l=l.dehydrated;try{Ya(l)}catch(u){Q(t,t.return,u)}}}function hy(l,t){if(t.memoizedState===null&&(l=t.alternate,l!==null&&(l=l.memoizedState,l!==null&&(l=l.dehydrated,l!==null))))try{Ya(l)}catch(u){Q(t,t.return,u)}}function pg(l){switch(l.tag){case 31:case 13:case 19:var t=l.stateNode;return t===null&&(t=l.stateNode=new R1),t;case 22:return l=l.stateNode,t=l._retryCache,t===null&&(t=l._retryCache=new R1),t;default:throw Error(T(435,l.tag))}}function he(l,t){var u=pg(l);t.forEach(function(a){if(!u.has(a)){u.add(a);var n=$g.bind(null,l,a);a.then(n,n)}})}function zl(l,t,u){var a=t.deletions;if(a!==null)for(var n=0;n<a.length;n++){var e=a[n],f=l,i=t,c=i;l:for(;c!==null;){switch(c.tag){case 27:if(su(c.type)){F=c.stateNode,Nl=!1;break l}break;case 5:F=c.stateNode,Nl=!1;break l;case 3:case 4:F=c.stateNode.containerInfo,Nl=!0;break l}c=c.return}if(F===null)throw Error(T(160));yy(f,i,e),F=null,Nl=!1,f=e.alternate,f!==null&&(f.return=null),e.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)gy(t,l,u),t=t.sibling}var ut=null;function gy(l,t,u){var a=l.alternate,n=l.flags;switch(l.tag){case 0:case 11:case 14:case 15:if(n&4&&(a=l.updateQueue,a=a!==null?a.events:null,a!==null))for(var e=0;e<a.length;e++){var f=a[e];f.ref.impl=f.nextImpl}zl(t,l,u),Ol(l),n&4&&(du(3,l,l.return),jn(3,l),du(5,l,l.return));break;case 1:zl(t,l,u),Ol(l),n&512&&(G||a===null||ml(a,a.return)),n&64&&il&&(l=l.updateQueue,l!==null&&(t=l.callbacks,t!==null&&(u=l.shared.hiddenCallbacks,l.shared.hiddenCallbacks=u===null?t:u.concat(t))));break;case 26:if(e=ut,zl(t,l,u),Ol(l),n&512&&(G||a===null||ml(a,a.return)),n&4)if(n=a!==null?a.memoizedState:null,u=l.memoizedState,a===null)if(u===null)if(l.stateNode===null)if(il)l.stateNode=Vy(l.type,l.memoizedProps,t.containerInfo,l);else{l:{t=l.type,u=l.memoizedProps,n=e.ownerDocument||e;t:switch(t){case"title":a=n.getElementsByTagName("title")[0],(!a||a[Gn]||a[yl]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=n.createElement(t),n.head.insertBefore(a,n.querySelector("head > title"))),sl(a,t,u),a[yl]=l,ol(a),t=a;break l;case"link":if(e=uv("link","href",n).get(t+(u.href||""))){for(f=0;f<e.length;f++)if(a=e[f],a.getAttribute("href")===(u.href==null||u.href===""?null:u.href)&&a.getAttribute("rel")===(u.rel==null?null:u.rel)&&a.getAttribute("title")===(u.title==null?null:u.title)&&a.getAttribute("crossorigin")===(u.crossOrigin==null?null:u.crossOrigin)){e.splice(f,1);break t}}a=n.createElement(t),sl(a,t,u),n.head.appendChild(a);break;case"meta":if(e=uv("meta","content",n).get(t+(u.content||""))){for(f=0;f<e.length;f++)if(a=e[f],a.getAttribute("content")===(u.content==null?null:""+u.content)&&a.getAttribute("name")===(u.name==null?null:u.name)&&a.getAttribute("property")===(u.property==null?null:u.property)&&a.getAttribute("http-equiv")===(u.httpEquiv==null?null:u.httpEquiv)&&a.getAttribute("charset")===(u.charSet==null?null:u.charSet)){e.splice(f,1);break t}}a=n.createElement(t),sl(a,t,u),n.head.appendChild(a);break;default:throw Error(T(468,t))}a[yl]=l,ol(a),t=a}l.stateNode=t}else il||Gc(e,l.type,l.stateNode);else l.stateNode=tv(e,u,l.memoizedProps);else n!==u?(n===null?(t=a.stateNode,t===null||G||t.parentNode.removeChild(t)):n.count--,u===null?il||Gc(e,l.type,l.stateNode):tv(e,u,l.memoizedProps)):u===null&&l.stateNode!==null&&Ti(l,l.memoizedProps,a.memoizedProps);break;case 27:zl(t,l,u),Ol(l),n&512&&(G||a===null||ml(a,a.return)),a!==null&&n&4&&Ti(l,l.memoizedProps,a.memoizedProps);break;case 5:if(e=ot,ot=!1,zl(t,l,u),ot=e,Ol(l),n&512&&(G||a===null||ml(a,a.return)),l.flags&32){t=l.stateNode;try{Oa(t,""),q=!0}catch(g){Q(l,l.return,g)}}n&4&&l.stateNode!=null&&(t=l.memoizedProps,Ti(l,t,a!==null?a.memoizedProps:t)),n&1024&&(ri=!0);break;case 6:if(zl(t,l,u),Ol(l),n&4){if(l.stateNode===null)throw Error(T(162));t=l.memoizedProps,u=l.stateNode;try{u.nodeValue=t,q=!0}catch(g){Q(l,l.return,g)}}break;case 3:if(q=!1,Be=null,e=ut,ut=Un(t.containerInfo),zl(t,l,u),ut=e,Ol(l),n&4&&a!==null&&a.memoizedState.isDehydrated)try{Ya(t.containerInfo)}catch(g){Q(l,l.return,g)}ri&&(ri=!1,sy(l)),q=!1;break;case 4:n=ot,ot=il,a=po(),e=ut,ut=Un(l.stateNode.containerInfo),zl(t,l,u),Ol(l),ut=e,q&&un&&(ef=!0),q=a,ot=n;break;case 12:zl(t,l,u),Ol(l);break;case 31:zl(t,l,u),Ol(l),n&4&&(t=l.updateQueue,t!==null&&(l.updateQueue=null,he(l,t)));break;case 13:zl(t,l,u),Ol(l),l.child.flags&8192&&l.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Uf=pl()),n&4&&(t=l.updateQueue,t!==null&&(l.updateQueue=null,he(l,t)));break;case 22:e=l.memoizedState!==null,f=a!==null&&a.memoizedState!==null;var i=il,c=G,v=ot;il=i||e,ot=v||e,G=c||f,zl(t,l,u),G=c,ot=v,il=i,Ol(l),n&8192&&(t=l.stateNode,t._visibility=e?t._visibility&-2:t._visibility|1,!e||a===null||f||il||G||(t=f||G,u=il,a=G,il=e||il,G=t,Lt(l,2),il=u,G=a),!e&&ot||Ec(l,e)),n&4&&(t=l.updateQueue,t!==null&&(u=t.retryQueue,u!==null&&(t.retryQueue=null,he(l,u))));break;case 19:zl(t,l,u),Ol(l),n&4&&(t=l.updateQueue,t!==null&&(l.updateQueue=null,he(l,t)));break;case 30:n&512&&(G||a===null||ml(a,a.return)),n=po(),e=un,f=(u&335544064)===u,i=l.memoizedProps,un=f&&Gt(i.default,i.update)!=="none",zl(t,l,u),Ol(l),f&&a!==null&&q&&(l.flags|=4),un=e,q=n;break;case 21:break;case 7:n&512&&(G||a===null||ml(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=l);default:zl(t,l,u),Ol(l)}}function Ol(l){var t=l.flags;if(t&2){try{for(var u,a=l.return;a!==null;){if(ay(a)){u=a;break}a=a.return}a=null;for(var n=l.return;n!==null;){if(O0(n)){var e=n.stateNode;a===null?a=[e]:a.push(e)}if(z0(n))break;n=n.return}var f=a;if(u==null)throw Error(T(160));switch(u.tag){case 27:var i=u.stateNode,c=Ei(l);af(l,c,i,f);break;case 5:var v=u.stateNode;u.flags&32&&(Oa(v,""),u.flags&=-33);var g=Ei(l);af(l,g,v,f);break;case 3:case 4:var S=u.stateNode.containerInfo,m=Ei(l);dc(l,m,S,f);break;default:throw Error(T(161))}}catch(h){Q(l,l.return,h)}l.flags&=-3}t&4096&&(l.flags&=-4097)}function sy(l){if(l.subtreeFlags&1024)for(l=l.child;l!==null;){var t=l;sy(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,Ra=!0,t.reset(),Ra=!1),l=l.sibling}}function Fu(l,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Sy(t,l),t=t.sibling;else cy(t,!1)}function Sy(l,t){var u=l.alternate;if(u===null)hc(l,!1);else switch(l.tag){case 3:if(Tc=vt=!1,H1(),Fu(t,l),!vt&&!ef){if(l=dt,l!==null)for(var a=0;a<l.length;a+=3){u=l[a];var n=l[a+1];Ly(u,l[a+2]),u=u.ownerDocument.documentElement,u!==null&&u.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+n+")"})}l=t.containerInfo,l=l.nodeType===9?l.documentElement:l.ownerDocument.documentElement,l!==null&&l.style.viewTransitionName===""&&(l.style.viewTransitionName="none",l.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),l.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Tc=!0}dt=null;break;case 5:Fu(t,l);break;case 4:a=vt,vt=!1,Fu(t,l),vt&&(ef=!0),vt=a;break;case 22:l.memoizedState===null&&(u.memoizedState!==null?hc(l,!1):Fu(t,l));break;case 30:a=vt,n=H1(),vt=!1,Fu(t,l),vt&&(l.flags|=4);var e=l.memoizedProps,f=l.stateNode;t=Ht(e,f),f=Ht(u.memoizedProps,f);var i=Gt(e.default,e.update);i==="none"?t=!1:(e=u.memoizedState,u.memoizedState=null,u=l.child,Dl=0,t=_0(l,u,t,f,i,e,!0),Dl!==(e===null?0:e.length)&&(l.flags|=32)),(l.flags&4)!==0&&t?(Na(l,l.memoizedProps.onUpdate),dt=n):n!==null&&(n.push.apply(n,dt),dt=n),vt=(l.flags&32)!==0?!0:a;break;default:Fu(t,l)}}function mt(l,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)oy(l,t.alternate,t),t=t.sibling}function Lt(l,t){for(l=l.child;l!==null;){var u=l,a=t;switch(u.tag){case 0:case 11:case 14:case 15:du(4,u,u.return),Lt(u,a);break;case 1:ml(u,u.return);var n=u.stateNode;typeof n.componentWillUnmount=="function"&&uy(u,u.return,n),Lt(u,a);break;case 27:(a&2)!==0&&Py(u.stateNode,u.type,u.memoizedProps);case 5:ml(u,u.return),u.tag!==5&&u.tag!==27||dn(u),Lt(u,a);break;case 6:dn(u);break;case 26:ml(u,u.return),n=u.stateNode,u.memoizedState!==null||n===null||G||n.parentNode.removeChild(n),Lt(u,a);break;case 22:u.memoizedState===null&&Lt(u,a);break;case 30:ml(u,u.return),Lt(u,a);break;case 7:ml(u,u.return);default:Lt(u,a)}l=l.sibling}}function tt(l,t,u){for(u=(t.subtreeFlags&8772)!==0?u:u&-2,t=t.child;t!==null;){var a=t.alternate,n=l,e=t,f=e.flags,i=(u&1)!==0;switch(e.tag){case 0:case 11:case 15:tt(n,e,u),jn(4,e);break;case 1:if(tt(n,e,u),a=e,n=a.stateNode,typeof n.componentDidMount=="function")try{n.componentDidMount()}catch(g){Q(a,a.return,g)}if(a=e,n=a.updateQueue,n!==null){var c=a.stateNode;try{var v=n.shared.hiddenCallbacks;if(v!==null)for(n.shared.hiddenCallbacks=null,n=0;n<v.length;n++)vm(v[n],c)}catch(g){Q(a,a.return,g)}}i&&f&64&&ty(e),yt(e,e.return);break;case 27:(u&2)!==0&&ny(e);case 5:e.tag!==5&&e.tag!==27||U1(e),tt(n,e,u),i&&a===null&&f&4&&yc(e),yt(e,e.return);break;case 6:U1(e);break;case 26:c=e.stateNode,e.memoizedState!==null||c===null||il||Gc(Un(c.ownerDocument),e.type,c),tt(n,e,u),i&&a===null&&f&4&&yc(e),yt(e,e.return);break;case 12:tt(n,e,u);break;case 31:tt(n,e,u),i&&f&4&&dy(n,e);break;case 13:tt(n,e,u),i&&f&4&&hy(n,e);break;case 22:e.memoizedState===null&&tt(n,e,u),yt(e,e.return);break;case 30:tt(n,e,u),yt(e,e.return);break;case 7:yt(e,e.return);default:tt(n,e,u)}t=t.sibling}}function A0(l,t){var u=null;l!==null&&l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(u=l.memoizedState.cachePool.pool),l=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(l=t.memoizedState.cachePool.pool),l!==u&&(l!=null&&l.refCount++,u!=null&&Xn(u))}function N0(l,t){l=null,t.alternate!==null&&(l=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==l&&(t.refCount++,l!=null&&Xn(l))}function Kl(l,t,u,a){var n=(u&335544064)===u;if(t.subtreeFlags&(n?10262:10256))for(t=t.child;t!==null;)Ty(l,t,u,a),t=t.sibling;else n&&iy(t)}function Ty(l,t,u,a){var n=(u&335544064)===u;n&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&He(t);var e=t.flags;switch(t.tag){case 0:case 11:case 15:Kl(l,t,u,a),e&2048&&jn(9,t);break;case 1:Kl(l,t,u,a);break;case 3:Kl(l,t,u,a),n&&Tc&&(l=l.containerInfo,l=l.nodeType===9?l.body:l.nodeName==="HTML"?l.ownerDocument.body:l,l.style.viewTransitionName==="root"&&(l.style.viewTransitionName=""),l=l.ownerDocument.documentElement,l!==null&&l.style.viewTransitionName==="none"&&(l.style.viewTransitionName="")),e&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Xn(e)));break;case 12:if(e&2048){Kl(l,t,u,a),e=t.stateNode;try{var f=t.memoizedProps,i=f.id,c=f.onPostCommit;typeof c=="function"&&c(i,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(v){Q(t,t.return,v)}}else Kl(l,t,u,a);break;case 31:Kl(l,t,u,a);break;case 13:Kl(l,t,u,a);break;case 23:break;case 22:f=t.stateNode,i=t.alternate,t.memoizedState!==null?(n&&i!==null&&i.memoizedState===null&&He(i),f._visibility&2?Kl(l,t,u,a):hn(l,t)):(n&&i!==null&&i.memoizedState!==null&&He(t),f._visibility&2?Kl(l,t,u,a):(f._visibility|=2,ku(l,t,u,a,(t.subtreeFlags&10256)!==0||!1))),e&2048&&A0(i,t);break;case 24:Kl(l,t,u,a),e&2048&&N0(t.alternate,t);break;case 30:n&&(e=t.alternate,e!==null&&(rt(e.child,!0),rt(t.child,!0))),Kl(l,t,u,a);break;default:Kl(l,t,u,a)}}function ku(l,t,u,a,n){for(n=n&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var e=l,f=t,i=u,c=a,v=f.flags;switch(f.tag){case 0:case 11:case 15:ku(e,f,i,c,n),jn(8,f);break;case 23:break;case 22:var g=f.stateNode;f.memoizedState!==null?g._visibility&2?ku(e,f,i,c,n):hn(e,f):(g._visibility|=2,ku(e,f,i,c,n)),n&&v&2048&&A0(f.alternate,f);break;case 24:ku(e,f,i,c,n),n&&v&2048&&N0(f.alternate,f);break;default:ku(e,f,i,c,n)}t=t.sibling}}function hn(l,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var u=l,a=t,n=a.flags;switch(a.tag){case 22:hn(u,a),n&2048&&A0(a.alternate,a);break;case 24:hn(u,a),n&2048&&N0(a.alternate,a);break;default:hn(u,a)}t=t.sibling}}var bu=8192;function Tu(l,t,u){if(l.subtreeFlags&bu)for(l=l.child;l!==null;)Ey(l,t,u),l=l.sibling}function Ey(l,t,u){switch(l.tag){case 26:Tu(l,t,u),l.flags&bu&&(l.memoizedState!==null?Vs(u,ut,l.memoizedState,l.memoizedProps):(l=l.stateNode,(t&335544128)===t&&nv(u,l)));break;case 5:Tu(l,t,u),l.flags&bu&&(l=l.stateNode,(t&335544128)===t&&nv(u,l));break;case 3:case 4:var a=ut;ut=Un(l.stateNode.containerInfo),Tu(l,t,u),ut=a;break;case 22:l.memoizedState===null&&(a=l.alternate,a!==null&&a.memoizedState!==null?(a=bu,bu=16777216,Tu(l,t,u),bu=a):Tu(l,t,u));break;case 30:if((l.flags&bu)!==0&&(a=l.memoizedProps.name,a!=null&&a!=="auto")){var n=l.stateNode;n.paired=null,xl===null&&(xl=new Map),xl.set(a,n)}Tu(l,t,u);break;default:Tu(l,t,u)}}function ry(l){var t=l.alternate;if(t!==null&&(l=t.child,l!==null)){t.child=null;do t=l.sibling,l.sibling=null,l=t;while(l!==null)}}function Fa(l){var t=l.deletions;if((l.flags&16)!==0){if(t!==null)for(var u=0;u<t.length;u++){var a=t[u];cl=a,zy(a,l)}ry(l)}if(l.subtreeFlags&10256)for(l=l.child;l!==null;)by(l),l=l.sibling}function by(l){switch(l.tag){case 0:case 11:case 15:Fa(l),l.flags&2048&&du(9,l,l.return);break;case 3:Fa(l);break;case 12:Fa(l);break;case 22:var t=l.stateNode;l.memoizedState!==null&&t._visibility&2&&(l.return===null||l.return.tag!==13)?(t._visibility&=-3,Re(l)):Fa(l);break;default:Fa(l)}}function Re(l){var t=l.deletions;if((l.flags&16)!==0){if(t!==null)for(var u=0;u<t.length;u++){var a=t[u];cl=a,zy(a,l)}ry(l)}for(l=l.child;l!==null;){switch(t=l,t.tag){case 0:case 11:case 15:du(8,t,t.return),Re(t);break;case 22:u=t.stateNode,u._visibility&2&&(u._visibility&=-3,Re(t));break;default:Re(t)}l=l.sibling}}function zy(l,t){for(;cl!==null;){var u=cl;switch(u.tag){case 0:case 11:case 15:du(8,u,t);break;case 23:case 22:if(u.memoizedState!==null&&u.memoizedState.cachePool!==null){var a=u.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:Xn(u.memoizedState.cache)}if(a=u.child,a!==null)a.return=u,cl=a;else l:for(u=l;cl!==null;){a=cl;var n=a.sibling,e=a.return;if(my(a),a===u){cl=null;break l}if(n!==null){n.return=e,cl=n;break l}cl=e}}}var Xg={getCacheForType:function(l){var t=dl(ul),u=t.data.get(l);return u===void 0&&(u=l(),t.data.set(l,u)),u},cacheSignal:function(){return dl(ul).controller.signal}},Qg=typeof WeakMap=="function"?WeakMap:Map,B=0,V=null,C=null,R=0,p=0,Yl=null,kt=!1,pa=!1,M0=!1,Bt=0,I=0,hu=0,Du=0,ff=0,Gl=0,Aa=0,gn=null,Ml=null,bc=!1,Uf=0,Oy=0,cf=1/0,of=null,fu=null,$=0,nt=null,xu=null,Et=0,zc=0,Oc=null,_y=null,Ta=null,Ea=null,ra=null,sn=0,Ye=null;function jl(){return(B&2)!==0&&R!==0?R&-R:_.T!==null?U0():Dv()}function Ay(){if(Gl===0)if((R&536870912)===0||D){var l=te;te<<=1,(te&3932160)===0&&(te=262144),Gl=l}else Gl=536870912;return l=Sl.current,l!==null&&(l.flags|=32),Gl}function Na(l,t){if(t!=null){var u=l.stateNode,a=u.ref;a===null&&(a=u.ref=Jy(Ht(l.memoizedProps,u))),Ea===null&&(Ea=[]),Ea.push(t.bind(null,a))}}function Cl(l,t,u){(l===V&&(p===2||p===9)||l.cancelPendingCommit!==null)&&(Ma(l,0),It(l,R,Gl,!1)),xn(l,u),((B&2)===0||l!==V)&&(l===V&&((B&2)===0&&(Du|=u),I===4&&It(l,R,Gl,!1)),zt(l))}function Ny(l,t,u){if((B&6)!==0)throw Error(T(327));var a=!u&&(t&127)===0&&(t&l.expiredLanes)===0||Bn(l,t),n=a?Zg(l,t):bi(l,t,!0),e=a;do{if(n===0){pa&&!a&&It(l,t,0,!1);break}else{if(u=l.current.alternate,e&&!jg(u)){n=bi(l,t,!1),e=!1;continue}if(n===2){if(e=t,l.errorRecoveryDisabledLanes&e)var f=0;else f=l.pendingLanes&-536870913,f=f!==0?f:f&536870912?536870912:0;if(f!==0){t=f;l:{var i=l;n=gn;var c=i.current.memoizedState.isDehydrated;if(c&&(Ma(i,f).flags|=256),f=bi(i,f,!1),f!==2&&f!==6){if(M0&&!c){i.errorRecoveryDisabledLanes|=e,Du|=e,n=4;break l}e=Ml,Ml=n,e!==null&&(Ml===null?Ml=e:Ml.push.apply(Ml,e))}n=f}if(e=!1,n!==2)continue}}if(n===1){Ma(l,0),It(l,t,0,!0);break}l:{switch(a=l,e=n,e){case 0:case 1:throw Error(T(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:It(a,t,Gl,!kt);break l;case 2:Ml=null;break;case 3:case 5:break;default:throw Error(T(329))}if((t&62914560)===t&&(n=Uf+300-pl(),10<n)){if(It(a,t,Gl,!kt),gf(a,0,!0)!==0)break l;Et=t,a.timeoutHandle=H0(Y1.bind(null,a,u,Ml,of,bc,t,Gl,Du,Aa,kt,e,"Throttled",-0,0),n);break l}Y1(a,u,Ml,of,bc,t,Gl,Du,Aa,kt,e,null,-0,0)}}break}while(!0);zt(l)}function Y1(l,t,u,a,n,e,f,i,c,v,g,S,m,h){l.timeoutHandle=-1;var E=t.subtreeFlags,b=(e&335544064)===e;if(S=null,(b||E&8192||(E&16785408)===16785408)&&(S={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:gt},xl=null,Ey(t,e,S),b&&(E=S,b=l.containerInfo,b=(b.nodeType===9?b:b.ownerDocument).__reactViewTransition,b!=null&&(E.count++,E.waitingForViewTransition=!0,E=Cn.bind(E),b.finished.then(E,E))),E=(e&62914560)===e?Uf-pl():(e&4194048)===e?Oy-pl():0,E=Zs(S,E),E!==null)){Et=e,l.cancelPendingCommit=E(B1.bind(null,l,t,e,u,a,n,f,i,c,v,g,S,null,m,h)),It(l,e,f,!v);return}B1(l,t,e,u,a,n,f,i,c,v,g,S)}function jg(l){for(var t=l;;){var u=t.tag;if((u===0||u===11||u===15)&&t.flags&16384&&(u=t.updateQueue,u!==null&&(u=u.stores,u!==null)))for(var a=0;a<u.length;a++){var n=u[a],e=n.getSnapshot;n=n.value;try{if(!Vl(e(),n))return!1}catch{return!1}}if(u=t.child,t.subtreeFlags&16384&&u!==null)u.return=t,t=u;else{if(t===l)break;for(;t.sibling===null;){if(t.return===null||t.return===l)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function It(l,t,u,a){t=Ov(l,t),t&=~ff,t&=~Du,l.suspendedLanes|=t,l.pingedLanes&=~t,a&&(l.warmLanes|=t),a=l.expirationTimes;for(var n=t;0<n;){var e=31-Ql(n),f=1<<e;a[e]=-1,n&=~f}u!==0&&Av(l,u,t)}function Cf(){return(B&6)===0?(Vn(0,!1),!1):!0}function D0(){if(C!==null){if(p===0)var l=C.return;else l=C,Mt=ju=null,m0(l),ga=null,On=0,l=C;for(;l!==null;)ly(l.alternate,l),l=l.return;C=null}}function Ma(l,t){var u=l.timeoutHandle;return u!==-1&&(l.timeoutHandle=-1,os(u)),u=l.cancelPendingCommit,u!==null&&(l.cancelPendingCommit=null,u()),Et=0,D0(),V=l,C=u=Dt(l.current,null),R=t,p=0,Yl=null,kt=!1,pa=Bn(l,t),M0=!1,Aa=Gl=ff=Du=hu=I=0,Ml=gn=null,bc=!1,Bt=Ov(l,t),rf(),u}function My(l,t){M=null,_.H=lf,t===xa||t===Of?(t=f1(),p=3):t===a0?(t=f1(),p=4):p=t===E0?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Yl=t,C===null&&(I=1,tf(l,$l(t,l.current)))}function Dy(){var l=Sl.current;return l===null?!0:(R&4194048)===R?rl===null:(R&62914560)===R||(R&536870912)!==0?l===rl:!1}function Uy(){var l=_.H;return _.H=lf,l===null?lf:l}function Cy(){var l=_.A;return _.A=Xg,l}function vf(){I=4,kt||(R&4194048)!==R&&Sl.current!==null||(pa=!0),(hu&134217727)===0&&(Du&134217727)===0||V===null||It(V,R,Gl,!1)}function bi(l,t,u){var a=B;B|=2;var n=Uy(),e=Cy();(V!==l||R!==t)&&(of=null,Ma(l,t)),t=!1;var f=I;l:do try{if(p!==0&&C!==null){var i=C,c=Yl;switch(p){case 8:D0(),f=6;break l;case 3:case 2:case 9:case 6:Sl.current===null&&(t=!0);var v=p;if(p=0,Yl=null,va(l,i,c,v),u&&pa){f=0;break l}break;default:v=p,p=0,Yl=null,va(l,i,c,v)}}Vg(),f=I;break}catch(g){My(l,g)}while(!0);return t&&l.shellSuspendCounter++,Mt=ju=null,B=a,_.H=n,_.A=e,C===null&&(V=null,R=0,rf()),f}function Vg(){for(;C!==null;)Hy(C)}function Zg(l,t){var u=B;B|=2;var a=Uy(),n=Cy();V!==l||R!==t?(of=null,cf=pl()+500,Ma(l,t)):pa=Bn(l,t);l:do try{if(p!==0&&C!==null){t=C;var e=Yl;t:switch(p){case 1:p=0,Yl=null,va(l,t,e,1);break;case 2:case 9:if(e1(e)){p=0,Yl=null,q1(t);break}t=function(){p!==2&&p!==9||V!==l||(p=7),zt(l)},e.then(t,t);break l;case 3:p=7;break l;case 4:p=5;break l;case 7:e1(e)?(p=0,Yl=null,q1(t)):(p=0,Yl=null,va(l,t,e,7));break;case 5:var f=null;switch(C.tag){case 26:f=C.memoizedState;case 5:case 27:var i=C;if(f?ud(f):i.stateNode.complete){p=0,Yl=null;var c=i.sibling;if(c!==null)C=c;else{var v=i.return;v!==null?(C=v,Hf(v)):C=null}break t}}p=0,Yl=null,va(l,t,e,5);break;case 6:p=0,Yl=null,va(l,t,e,6);break;case 8:D0(),I=6;break l;default:throw Error(T(462))}}Lg();break}catch(g){My(l,g)}while(!0);return Mt=ju=null,_.H=a,_.A=n,B=u,C!==null?0:(V=null,R=0,rf(),I)}function Lg(){for(;C!==null&&!ih();)Hy(C)}function Hy(l){var t=Pm(l.alternate,l,Bt);l.memoizedProps=l.pendingProps,t===null?Hf(l):C=t}function q1(l){var t=l,u=t.alternate;switch(t.tag){case 15:case 0:t=z1(u,t,t.pendingProps,t.type,void 0,R);break;case 11:t=z1(u,t,t.pendingProps,t.type.render,t.ref,R);break;case 5:m0(t);var a=t;a===vl&&(D?(we(a),a.tag===5&&a.stateNode!=null&&(J=a.stateNode)):(we(a),D=!0));default:ly(u,t),t=C=tm(t,Bt),t=Pm(u,t,Bt)}l.memoizedProps=l.pendingProps,t===null?Hf(l):C=t}function va(l,t,u,a){Mt=ju=null,m0(t),ga=null,On=0;var n=t.return;try{if(Hg(l,n,t,u,R)){I=1,tf(l,$l(u,l.current)),C=null;return}}catch(e){if(n!==null)throw C=n,e;I=1,tf(l,$l(u,l.current)),C=null;return}t.flags&32768?(D||a===1?l=!0:pa||(R&536870912)!==0?l=!1:(kt=l=!0,(a===2||a===9||a===3||a===6)&&(a=Sl.current,a!==null&&a.tag===13&&(a.flags|=16384))),Ry(t,l)):Hf(t)}function Hf(l){var t=l;do{if((t.flags&32768)!==0){Ry(t,kt);return}l=t.return;var u=Bg(t.alternate,t,Bt);if(u!==null){C=u;return}if(t=t.sibling,t!==null){C=t;return}C=t=l}while(t!==null);I===0&&(I=5)}function Ry(l,t){do{var u=xg(l.alternate,l);if(u!==null){u.flags&=32767,C=u;return}if(u=l.return,u!==null&&(u.flags|=32768,u.subtreeFlags=0,u.deletions=null),!t&&(l=l.sibling,l!==null)){C=l;return}C=l=u}while(l!==null);I=6,C=null}function B1(l,t,u,a,n,e,f,i,c,v,g,S){l.cancelPendingCommit=null;do Rf();while($!==0);if((B&6)!==0)throw Error(T(327));if(t!==null){if(t===l.current)throw Error(T(177));l===V&&(C=V=null,R=0),xu=t,nt=l,Et=u,Oc=n,_y=a,Kg(l,t,u,f,i,c,S)}}function Kg(l,t,u,a,n,e,f){var i=t.lanes|t.childLanes;if(zc=i,i|=kc,Sh(l,u,i,a,n,e),Ea=null,(u&335544064)===u?(ra=Eg(l),a=10262):(ra=null,a=10256),(t.subtreeFlags&a)!==0||(t.flags&a)!==0?(l.callbackNode=null,l.callbackPriority=0,kg(Ve,function(){return Mc(),null})):(l.callbackNode=null,l.callbackPriority=0),nf=!1,a=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||a){a=_.T,_.T=null,n=x.p,x.p=2,e=B,B|=4;try{Gg(l,t,u)}finally{B=e,x.p=n,_.T=a}}$=1,nf?Ta=gs(f,l.containerInfo,ra,_c,Ac,wg,Nc,Mc,Jg,null,null):(_c(),Ac(),Nc())}function Jg(l){if($!==0){var t=nt.onRecoverableError;t(l,{componentStack:null})}}function wg(){$===3&&($=0,Sy(xu,nt),$=4)}function _c(){if($===1){$=0;var l=nt,t=xu,u=Et,a=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||a){a=_.T,_.T=null;var n=x.p;x.p=2;var e=B;B|=4;try{un=ef=!1,gy(t,l,u),u=Hc;var f=wv(l.containerInfo),i=u.focusedElem,c=u.selectionRange;if(f!==i&&i&&i.ownerDocument&&Jv(i.ownerDocument.documentElement,i)){if(c!==null&&$c(i)){var v=c.start,g=c.end;if(g===void 0&&(g=v),"selectionStart"in i)i.selectionStart=v,i.selectionEnd=Math.min(g,i.value.length);else{var S=i.ownerDocument||document,m=S&&S.defaultView||window;if(m.getSelection){var h=m.getSelection(),E=i.textContent.length,b=Math.min(c.start,E),N=c.end===void 0?b:Math.min(c.end,E);!h.extend&&b>N&&(f=N,N=b,b=f);var y=ko(i,b),o=ko(i,N);if(y&&o&&(h.rangeCount!==1||h.anchorNode!==y.node||h.anchorOffset!==y.offset||h.focusNode!==o.node||h.focusOffset!==o.offset)){var d=S.createRange();d.setStart(y.node,y.offset),h.removeAllRanges(),b>N?(h.addRange(d),h.extend(o.node,o.offset)):(d.setEnd(o.node,o.offset),h.addRange(d))}}}}for(S=[],h=i;h=h.parentNode;)h.nodeType===1&&S.push({element:h,left:h.scrollLeft,top:h.scrollTop});for(typeof i.focus=="function"&&i.focus(),i=0;i<S.length;i++){var s=S[i];s.element.scrollLeft=s.left,s.element.scrollTop=s.top}}Ra=!!Cc,Hc=Cc=null}finally{B=e,x.p=n,_.T=a}}l.current=t,$=2}}function Ac(){if($===2){$=0;var l=nt,t=xu,u=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||u){u=_.T,_.T=null;var a=x.p;x.p=2;var n=B;B|=4;try{oy(l,t.alternate,t)}finally{B=n,x.p=a,_.T=u}}$=3}}function Nc(){if($===4||$===3){$=0;var l=Ta;Ta=null,ch();var t=nt,u=xu,a=Et,n=_y,e=(a&335544064)===a?10262:10256;if((u.subtreeFlags&e)!==0||(u.flags&e)!==0?$=5:($=0,xu=nt=null,Yy(t,t.pendingLanes)),e=t.pendingLanes,e===0&&(fu=null),Lc(a),u=u.stateNode,Xl&&typeof Xl.onCommitFiberRoot=="function")try{Xl.onCommitFiberRoot(qn,u,void 0,(u.current.flags&128)===128)}catch{}if(n!==null){u=_.T,e=x.p,x.p=2,_.T=null;try{for(var f=t.onRecoverableError,i=0;i<n.length;i++){var c=n[i];f(c.value,{componentStack:c.stack})}}finally{_.T=u,x.p=e}}if(n=Ea,f=ra,ra=null,n!==null&&(Ea=null,f===null&&(f=[]),l!==null))for(c=0;c<n.length;c++)u=(0,n[c])(f),u!==void 0&&l.finished.finally(u);(Et&3)!==0&&Rf(),zt(t),e=t.pendingLanes,(a&261930)!==0&&(e&42)!==0?t===Ye?sn++:(sn=0,Ye=t):(sn=0,Ye=null),Vn(0,!1)}}function Yy(l,t){(l.pooledCacheLanes&=t)===0&&(t=l.pooledCache,t!=null&&(l.pooledCache=null,Xn(t)))}function Rf(){return Ta!==null&&(Ta.skipTransition(),Ta=null),_c(),Ac(),Nc(),Mc()}function Mc(){if($!==5)return!1;var l=nt,t=zc;zc=0;var u=Lc(Et),a=_.T,n=x.p;try{x.p=32>u?32:u,_.T=null,u=Oc,Oc=null;var e=nt,f=Et;if($=0,xu=nt=null,Et=0,(B&6)!==0)throw Error(T(331));var i=B;if(B|=4,by(e.current),Ty(e,e.current,f,u),B=i,Vn(0,!1),Xl&&typeof Xl.onPostCommitFiberRoot=="function")try{Xl.onPostCommitFiberRoot(qn,e)}catch{}return!0}finally{x.p=n,_.T=a,Yy(l,t)}}function x1(l,t,u){t=$l(u,t),t=fc(l.stateNode,t,2),l=au(l,t,2),l!==null&&(xn(l,2),zt(l))}function Q(l,t,u){if(l.tag===3)x1(l,l,u);else for(;t!==null;){if(t.tag===3){x1(t,l,u);break}else if(t.tag===1){var a=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(fu===null||!fu.has(a))){l=$l(u,l),u=Wm(2),a=au(t,u,2),a!==null&&(Fm(u,a,t,l),xn(a,2),zt(a));break}}t=t.return}}function zi(l,t,u){var a=l.pingCache;if(a===null){a=l.pingCache=new Qg;var n=new Set;a.set(t,n)}else n=a.get(t),n===void 0&&(n=new Set,a.set(t,n));n.has(u)||(M0=!0,n.add(u),l=Wg.bind(null,l,t,u),t.then(l,l))}function Wg(l,t,u){var a=l.pingCache;a!==null&&a.delete(t),l.pingedLanes|=l.suspendedLanes&u,l.warmLanes&=~u,V===l&&(R&u)===u&&((I===4||I===3&&(R&62914560)===R&&300>pl()-Uf)&&(B&2)===0?Ma(l,0):ff|=u,Aa===R&&(Aa=0)),zt(l)}function qy(l,t){t===0&&(t=_v()),l=Qu(l,t),l!==null&&(xn(l,t),zt(l))}function Fg(l){var t=l.memoizedState,u=0;t!==null&&(u=t.retryLane),qy(l,u)}function $g(l,t){var u=0;switch(l.tag){case 31:case 13:var a=l.stateNode,n=l.memoizedState;n!==null&&(u=n.retryLane);break;case 19:a=l.stateNode;break;case 22:a=l.stateNode._retryCache;break;default:throw Error(T(314))}a!==null&&a.delete(t),qy(l,u)}function kg(l,t){return Vc(l,t)}var Da=null,Iu=null,Dc=!1,mf=!1,Oi=!1,Pt=0;function zt(l){l!==Iu&&l.next===null&&(Iu===null?Da=Iu=l:Iu=Iu.next=l),mf=!0,Dc||(Dc=!0,Pg())}function Vn(l,t){if(!Oi&&mf){Oi=!0;do for(var u=!1,a=Da;a!==null;){if(!t)if(l!==0){var n=a.pendingLanes;if(n===0)var e=0;else{var f=a.suspendedLanes,i=a.pingedLanes;e=(1<<31-Ql(42|l)+1)-1,e&=n&~(f&~i),e=e&201326741?e&201326741|1:e?e|2:0}e!==0&&(u=!0,G1(a,e))}else e=R,e=gf(a,a===V?e:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(e&3)===0||Bn(a,e)||(u=!0,G1(a,e));a=a.next}while(u);Oi=!1}}function Ig(){By()}function By(){mf=Dc=!1;var l=0;Pt!==0&&cs()&&(l=Pt);for(var t=pl(),u=null,a=Da;a!==null;){var n=a.next,e=xy(a,t);e===0?(a.next=null,u===null?Da=n:u.next=n,n===null&&(Iu=u)):(u=a,(l!==0||(e&3)!==0)&&(mf=!0)),a=n}$!==0&&$!==5||Vn(l,!1),Pt!==0&&(Pt=0)}function xy(l,t){for(var u=l.suspendedLanes,a=l.pingedLanes,n=l.expirationTimes,e=l.pendingLanes&-62914561;0<e;){var f=31-Ql(e),i=1<<f,c=n[f];c===-1?((i&u)===0||(i&a)!==0)&&(n[f]=sh(i,t)):c<=t&&(l.expiredLanes|=i),e&=~i}if(t=V,u=R,u=gf(l,l===t?u:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),a=l.callbackNode,u===0||l===t&&(p===2||p===9)||l.cancelPendingCommit!==null)return a!==null&&a!==null&&ti(a),l.callbackNode=null,l.callbackPriority=0;if((u&3)===0||Bn(l,u)){if(t=u&-u,t===l.callbackPriority)return t;switch(a!==null&&ti(a),Lc(u)){case 2:case 8:u=bv;break;case 32:u=Ve;break;case 268435456:u=zv;break;default:u=Ve}return a=Gy.bind(null,l),u=Vc(u,a),l.callbackPriority=t,l.callbackNode=u,t}return a!==null&&a!==null&&ti(a),l.callbackPriority=2,l.callbackNode=null,2}function Gy(l,t){if($!==0&&$!==5)return l.callbackNode=null,l.callbackPriority=0,null;var u=l.callbackNode;if(Rf()&&l.callbackNode!==u)return null;var a=R;return a=gf(l,l===V?a:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),a===0?null:(Ny(l,a,t),xy(l,pl()),l.callbackNode!=null&&l.callbackNode===u?Gy.bind(null,l):null)}function G1(l,t){if(Rf())return null;Ny(l,t,!0)}function Pg(){vs(function(){(B&6)!==0?Vc(rv,Ig):By()})}function U0(){if(Pt===0){var l=Ru;l===0&&(l=le,le<<=1,(le&261888)===0&&(le=256)),Pt=l}return Pt}function p1(l){return l==null||typeof l=="symbol"||typeof l=="boolean"?null:typeof l=="function"?l:be(l)}function ls(l,t,u,a,n){if(t==="submit"&&u&&u.stateNode===n){var e=p1((n[Rl]||null).action),f=a.submitter;f&&(t=(t=f[Rl]||null)?p1(t.formAction):f.getAttribute("formAction"),t!==null&&(e=t,f=null));var i=new Sf("action","action",null,a,n);l.push({event:i,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(Pt!==0){var c=new FormData(n,f);nc(u,{pending:!0,data:c,method:n.method,action:e},null,c)}}else typeof e=="function"&&(i.preventDefault(),c=new FormData(n,f),nc(u,{pending:!0,data:c,method:n.method,action:e},e,c))},currentTarget:n}]})}}for(ge=0;ge<wi.length;ge++)se=wi[ge],X1=se.toLowerCase(),Q1=se[0].toUpperCase()+se.slice(1),et(X1,"on"+Q1);var se,X1,Q1,ge;et(Fv,"onAnimationEnd");et($v,"onAnimationIteration");et(kv,"onAnimationStart");et("dblclick","onDoubleClick");et("focusin","onFocus");et("focusout","onBlur");et(mg,"onTransitionRun");et(yg,"onTransitionStart");et(dg,"onTransitionCancel");et(Iv,"onTransitionEnd");za("onMouseEnter",["mouseout","mouseover"]);za("onMouseLeave",["mouseout","mouseover"]);za("onPointerEnter",["pointerout","pointerover"]);za("onPointerLeave",["pointerout","pointerover"]);pu("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));pu("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));pu("onBeforeInput",["compositionend","keypress","textInput","paste"]);pu("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));pu("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));pu("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Nn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),ts=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Nn));function py(l,t){t=(t&4)!==0;for(var u=0;u<l.length;u++){var a=l[u],n=a.event;a=a.listeners;l:{var e=void 0;if(t)for(var f=a.length-1;0<=f;f--){var i=a[f],c=i.instance,v=i.currentTarget;if(i=i.listener,c!==e&&n.isPropagationStopped())break l;e=i,n.currentTarget=v;try{e(n)}catch(g){Le(g)}n.currentTarget=null,e=c}else for(f=0;f<a.length;f++){if(i=a[f],c=i.instance,v=i.currentTarget,i=i.listener,c!==e&&n.isPropagationStopped())break l;e=i,n.currentTarget=v;try{e(n)}catch(g){Le(g)}n.currentTarget=null,e=c}}}}function U(l,t){var u=t[qo];u===void 0&&(u=t[qo]=new Set);var a=l+"__bubble";u.has(a)||(Xy(t,l,2,!1),u.add(a))}function _i(l,t,u){var a=0;t&&(a|=4),Xy(u,l,a,t)}var Se="_reactListening"+Math.random().toString(36).slice(2);function C0(l){if(!l[Se]){l[Se]=!0,Cv.forEach(function(u){u!=="selectionchange"&&(ts.has(u)||_i(u,!1,l),_i(u,!0,l))});var t=l.nodeType===9?l:l.ownerDocument;t===null||t[Se]||(t[Se]=!0,_i("selectionchange",!1,t))}}function Xy(l,t,u,a){switch(od(t)){case 2:var n=ws;break;case 8:n=Ws;break;default:n=G0}u=n.bind(null,t,u,l),n=void 0,!Zi||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(n=!0),a?n!==void 0?l.addEventListener(t,u,{capture:!0,passive:n}):l.addEventListener(t,u,!0):n!==void 0?l.addEventListener(t,u,{passive:n}):l.addEventListener(t,u,!1)}function Ai(l,t,u,a,n){var e=a;if((t&1)===0&&(t&2)===0&&a!==null)l:for(;;){if(a===null)return;var f=a.tag;if(f===3||f===4){var i=a.stateNode.containerInfo;if(i===n)break;if(f===4)for(f=a.return;f!==null;){var c=f.tag;if((c===3||c===4)&&f.stateNode.containerInfo===n)return;f=f.return}for(;i!==null;){if(f=zu(i),f===null)return;if(c=f.tag,c===5||c===6||c===26||c===27){a=e=f;continue l}i=i.parentNode}}a=a.return}pv(function(){var v=e,g=Jc(u),S=[];l:{var m=Pv.get(l);if(m!==void 0){var h=Sf,E=l;switch(l){case"keypress":if(Oe(u)===0)break l;case"keydown":case"keyup":h=jh;break;case"focusin":E="focus",h=ii;break;case"focusout":E="blur",h=ii;break;case"beforeblur":case"afterblur":h=ii;break;case"click":if(u.button===2)break l;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=Vo;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=Uh;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=Jh;break;case Fv:case $v:case kv:h=Rh;break;case Iv:h=Wh;break;case"scroll":case"scrollend":h=Mh;break;case"wheel":h=$h;break;case"copy":case"cut":case"paste":h=qh;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=Lo;break;case"submit":h=Lh;break;case"toggle":case"beforetoggle":h=Ih}var b=(t&4)!==0,N=!b&&(l==="scroll"||l==="scrollend"),y=b?m!==null?m+"Capture":null:m;b=[];for(var o=v,d;o!==null;){var s=o;if(d=s.stateNode,s=s.tag,s!==5&&s!==26&&s!==27||d===null||y===null||(s=Tn(o,y),s!=null&&b.push(Mn(o,s,d))),N)break;o=o.return}0<b.length&&(m=new h(m,E,null,u,g),S.push({event:m,listeners:b}))}}if((t&7)===0){l:{if(h=l==="mouseover"||l==="pointerover",m=l==="mouseout"||l==="pointerout",h&&u!==Vi&&(E=u.relatedTarget||u.fromElement)&&(zu(E)||E[qa]))break l;(m||h)&&(E=g.window===g?g:(h=g.ownerDocument)?h.defaultView||h.parentWindow:window,m?(h=u.relatedTarget||u.toElement,m=v,h=h?zu(h):null,h!==null&&(N=Yn(h),b=h.tag,h!==N||b!==5&&b!==27&&b!==6)&&(h=null)):(m=null,h=v),m!==h&&(b=Vo,s="onMouseLeave",y="onMouseEnter",o="mouse",(l==="pointerout"||l==="pointerover")&&(b=Lo,s="onPointerLeave",y="onPointerEnter",o="pointer"),N=m==null?E:ln(m),d=h==null?E:ln(h),E=new b(s,o+"leave",m,u,g),E.target=N,E.relatedTarget=d,s=null,zu(g)===v&&(b=new b(y,o+"enter",h,u,g),b.target=d,b.relatedTarget=N,s=b),N=s,b=m&&h?Ci(m,h,us):null,m!==null&&j1(S,E,m,b,!1),h!==null&&N!==null&&j1(S,N,h,b,!0)))}l:{if(m=v?ln(v):window,h=m.nodeName&&m.nodeName.toLowerCase(),h==="select"||h==="input"&&m.type==="file")var r=Wo;else if(wo(m))if(Lv)r=cg;else{r=fg;var H=eg}else h=m.nodeName,!h||h.toLowerCase()!=="input"||m.type!=="checkbox"&&m.type!=="radio"?v&&Kc(v.elementType)&&(r=Wo):r=ig;if(r&&(r=r(l,v))){Zv(S,r,u,g);break l}H&&H(l,m,v)}switch(H=v?ln(v):window,l){case"focusin":(wo(H)||H.contentEditable==="true")&&(na=H,Ki=v,en=null);break;case"focusout":en=Ki=na=null;break;case"mousedown":Ji=!0;break;case"contextmenu":case"mouseup":case"dragend":Ji=!1,Io(S,u,g);break;case"selectionchange":if(vg)break;case"keydown":case"keyup":Io(S,u,g)}var z;if(Fc)l:{switch(l){case"compositionstart":var O="onCompositionStart";break l;case"compositionend":O="onCompositionEnd";break l;case"compositionupdate":O="onCompositionUpdate";break l}O=void 0}else aa?jv(l,u)&&(O="onCompositionEnd"):l==="keydown"&&u.keyCode===229&&(O="onCompositionStart");O&&(Qv&&u.locale!=="ko"&&(aa||O!=="onCompositionStart"?O==="onCompositionEnd"&&aa&&(z=Xv()):(Ft=g,wc="value"in Ft?Ft.value:Ft.textContent,aa=!0)),H=yf(v,O),0<H.length&&(O=new Zo(O,l,null,u,g),S.push({event:O,listeners:H}),z?O.data=z:(z=Vv(u),z!==null&&(O.data=z)))),(z=lg?tg(l,u):ug(l,u))&&(O=yf(v,"onBeforeInput"),0<O.length&&(H=new Zo("onBeforeInput","beforeinput",null,u,g),S.push({event:H,listeners:O}),H.data=z)),ls(S,l,v,u,g)}py(S,t)})}function Mn(l,t,u){return{instance:l,listener:t,currentTarget:u}}function yf(l,t){for(var u=t+"Capture",a=[];l!==null;){var n=l,e=n.stateNode;if(n=n.tag,n!==5&&n!==26&&n!==27||e===null||(n=Tn(l,u),n!=null&&a.unshift(Mn(l,n,e)),n=Tn(l,t),n!=null&&a.push(Mn(l,n,e))),l.tag===3)return a;l=l.return}return[]}function us(l){if(l===null)return null;do l=l.return;while(l&&l.tag!==5&&l.tag!==27);return l||null}function j1(l,t,u,a,n){for(var e=t._reactName,f=[];u!==null&&u!==a;){var i=u,c=i.alternate,v=i.stateNode;if(i=i.tag,c!==null&&c===a)break;i!==5&&i!==26&&i!==27||v===null||(c=v,n?(v=Tn(u,e),v!=null&&f.unshift(Mn(u,v,c))):n||(v=Tn(u,e),v!=null&&f.push(Mn(u,v,c)))),u=u.return}f.length!==0&&l.push({event:t,listeners:f})}var as=/\r\n?/g,ns=/\u0000|\uFFFD/g;function V1(l){return(typeof l=="string"?l:""+l).replace(as,`
`).replace(ns,"")}function Qy(l,t){return t=V1(t),V1(l)===t}function X(l,t,u,a,n,e){switch(u){case"children":if(typeof a=="string")t==="body"||t==="textarea"&&a===""||Oa(l,a);else if(typeof a=="number"||typeof a=="bigint")t!=="body"&&Oa(l,""+a);else return;break;case"className":ae(l,"class",a);break;case"tabIndex":ae(l,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":ae(l,u,a);break;case"style":Gv(l,a,e);return;case"data":if(t!=="object"){ae(l,"data",a);break}case"src":case"href":if(a===""&&(t!=="a"||u!=="href")){l.removeAttribute(u);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){l.removeAttribute(u);break}a=be(a),l.setAttribute(u,a);break;case"action":case"formAction":if(typeof a=="function"){l.setAttribute(u,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof e=="function"&&(u==="formAction"?(t!=="input"&&X(l,t,"name",n.name,n,null),X(l,t,"formEncType",n.formEncType,n,null),X(l,t,"formMethod",n.formMethod,n,null),X(l,t,"formTarget",n.formTarget,n,null)):(X(l,t,"encType",n.encType,n,null),X(l,t,"method",n.method,n,null),X(l,t,"target",n.target,n,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){l.removeAttribute(u);break}a=be(a),l.setAttribute(u,a);break;case"onClick":a!=null&&(l.onclick=gt);return;case"onScroll":a!=null&&U("scroll",l);return;case"onScrollEnd":a!=null&&U("scrollend",l);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(T(61));if(u=a.__html,u!=null){if(n.children!=null)throw Error(T(60));e?.__html!==u&&(l.innerHTML=u)}}break;case"multiple":l.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":l.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){l.removeAttribute("xlink:href");break}u=be(a),l.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",u);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?l.setAttribute(u,a):l.removeAttribute(u);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?l.setAttribute(u,""):l.removeAttribute(u);break;case"capture":case"download":a===!0?l.setAttribute(u,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?l.setAttribute(u,a):l.removeAttribute(u);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?l.setAttribute(u,a):l.removeAttribute(u);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?l.removeAttribute(u):l.setAttribute(u,a);break;case"popover":U("beforetoggle",l),U("toggle",l),re(l,"popover",a);break;case"xlinkActuate":_t(l,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":_t(l,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":_t(l,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":_t(l,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":_t(l,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":_t(l,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":_t(l,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":_t(l,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":_t(l,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":re(l,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<u.length)||u[0]!=="o"&&u[0]!=="O"||u[1]!=="n"&&u[1]!=="N")u=Ah.get(u)||u,re(l,u,a);else return}q=!0}function Uc(l,t,u,a,n,e){switch(u){case"style":Gv(l,a,e);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(T(61));if(u=a.__html,u!=null){if(n.children!=null)throw Error(T(60));e?.__html!==u&&(l.innerHTML=u)}}break;case"children":if(typeof a=="string")Oa(l,a);else if(typeof a=="number"||typeof a=="bigint")Oa(l,""+a);else return;break;case"onScroll":a!=null&&U("scroll",l);return;case"onScrollEnd":a!=null&&U("scrollend",l);return;case"onClick":a!=null&&(l.onclick=gt);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Hv.hasOwnProperty(u))l:{if(u[0]==="o"&&u[1]==="n"&&(n=u.endsWith("Capture"),e=u.slice(2,n?u.length-7:void 0),t=l[Rl]||null,t=t!=null?t[u]:null,typeof t=="function"&&l.removeEventListener(e,t,n),typeof a=="function")){typeof t!="function"&&t!==null&&(u in l?l[u]=null:l.hasAttribute(u)&&l.removeAttribute(u)),l.addEventListener(e,a,n);break l}q=!0,u in l?l[u]=a:a===!0?l.setAttribute(u,""):re(l,u,a)}return}q=!0}function sl(l,t,u){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":U("error",l),U("load",l);var a=!1,n=!1,e;for(e in u)if(u.hasOwnProperty(e)){var f=u[e];if(f!=null)switch(e){case"src":a=!0;break;case"srcSet":n=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(T(137,t));default:X(l,t,e,f,u,null)}}n&&X(l,t,"srcSet",u.srcSet,u,null),a&&X(l,t,"src",u.src,u,null);return;case"input":U("invalid",l);var i=e=f=n=null,c=null,v=null;for(a in u)if(u.hasOwnProperty(a)){var g=u[a];if(g!=null)switch(a){case"name":n=g;break;case"type":f=g;break;case"checked":c=g;break;case"defaultChecked":v=g;break;case"value":e=g;break;case"defaultValue":i=g;break;case"children":case"dangerouslySetInnerHTML":if(g!=null)throw Error(T(137,t));break;default:X(l,t,a,g,u,null)}}qv(l,e,i,c,v,f,n,!1);return;case"select":U("invalid",l),a=f=e=null;for(n in u)if(u.hasOwnProperty(n)&&(i=u[n],i!=null))switch(n){case"value":e=i;break;case"defaultValue":f=i;break;case"multiple":a=i;default:X(l,t,n,i,u,null)}t=e,u=f,l.multiple=!!a,t!=null?ya(l,!!a,t,!1):u!=null&&ya(l,!!a,u,!0);return;case"textarea":U("invalid",l),e=n=a=null;for(f in u)if(u.hasOwnProperty(f)&&(i=u[f],i!=null))switch(f){case"value":a=i;break;case"defaultValue":n=i;break;case"children":e=i;break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(T(91));break;default:X(l,t,f,i,u,null)}xv(l,a,n,e);return;case"option":for(c in u)if(u.hasOwnProperty(c)&&(a=u[c],a!=null))switch(c){case"selected":l.selected=a&&typeof a!="function"&&typeof a!="symbol";break;default:X(l,t,c,a,u,null)}return;case"dialog":U("beforetoggle",l),U("toggle",l),U("cancel",l),U("close",l);break;case"iframe":case"object":U("load",l);break;case"video":case"audio":for(a=0;a<Nn.length;a++)U(Nn[a],l);break;case"image":U("error",l),U("load",l);break;case"details":U("toggle",l);break;case"embed":case"source":case"link":U("error",l),U("load",l);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(v in u)if(u.hasOwnProperty(v)&&(a=u[v],a!=null))switch(v){case"children":case"dangerouslySetInnerHTML":throw Error(T(137,t));default:X(l,t,v,a,u,null)}return;default:if(Kc(t)){for(g in u)u.hasOwnProperty(g)&&(a=u[g],a!==void 0&&Uc(l,t,g,a,u,void 0));return}}for(i in u)u.hasOwnProperty(i)&&(a=u[i],a!=null&&X(l,t,i,a,u,null))}var es={};function fs(l,t,u,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var n=null,e=null,f=null,i=null,c=null,v=null,g=null;for(h in u){var S=u[h];if(u.hasOwnProperty(h)&&S!=null)switch(h){case"checked":break;case"value":break;case"defaultValue":c=S;default:a.hasOwnProperty(h)||X(l,t,h,null,a,S)}}for(var m in a){var h=a[m];if(S=u[m],a.hasOwnProperty(m)&&(h!=null||S!=null))switch(m){case"type":h!==S&&(q=!0),e=h;break;case"name":h!==S&&(q=!0),n=h;break;case"checked":h!==S&&(q=!0),v=h;break;case"defaultChecked":h!==S&&(q=!0),g=h;break;case"value":h!==S&&(q=!0),f=h;break;case"defaultValue":h!==S&&(q=!0),i=h;break;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(T(137,t));break;default:h!==S&&X(l,t,m,h,a,S)}}ji(l,f,i,c,v,g,e,n);return;case"select":h=f=i=m=null;for(e in u)if(c=u[e],u.hasOwnProperty(e)&&c!=null)switch(e){case"value":break;case"multiple":h=c;default:a.hasOwnProperty(e)||X(l,t,e,null,a,c)}for(n in a)if(e=a[n],c=u[n],a.hasOwnProperty(n)&&(e!=null||c!=null))switch(n){case"value":e!==c&&(q=!0),m=e;break;case"defaultValue":e!==c&&(q=!0),i=e;break;case"multiple":e!==c&&(q=!0),f=e;default:e!==c&&X(l,t,n,e,a,c)}t=i,u=f,a=h,m!=null?ya(l,!!u,m,!1):!!a!=!!u&&(t!=null?ya(l,!!u,t,!0):ya(l,!!u,u?[]:"",!1));return;case"textarea":h=m=null;for(i in u)if(n=u[i],u.hasOwnProperty(i)&&n!=null&&!a.hasOwnProperty(i))switch(i){case"value":break;case"children":break;default:X(l,t,i,null,a,n)}for(f in a)if(n=a[f],e=u[f],a.hasOwnProperty(f)&&(n!=null||e!=null))switch(f){case"value":n!==e&&(q=!0),m=n;break;case"defaultValue":n!==e&&(q=!0),h=n;break;case"children":break;case"dangerouslySetInnerHTML":if(n!=null)throw Error(T(91));break;default:n!==e&&X(l,t,f,n,a,e)}Bv(l,m,h);return;case"option":for(var E in u)if(m=u[E],u.hasOwnProperty(E)&&m!=null&&!a.hasOwnProperty(E))switch(E){case"selected":l.selected=!1;break;default:X(l,t,E,null,a,m)}for(c in a)if(m=a[c],h=u[c],a.hasOwnProperty(c)&&m!==h&&(m!=null||h!=null))switch(c){case"selected":m!==h&&(q=!0),l.selected=m&&typeof m!="function"&&typeof m!="symbol";break;default:X(l,t,c,m,a,h)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var b in u)m=u[b],u.hasOwnProperty(b)&&m!=null&&!a.hasOwnProperty(b)&&X(l,t,b,null,a,m);for(v in a)if(m=a[v],h=u[v],a.hasOwnProperty(v)&&m!==h&&(m!=null||h!=null))switch(v){case"children":case"dangerouslySetInnerHTML":if(m!=null)throw Error(T(137,t));break;default:X(l,t,v,m,a,h)}return;default:if(Kc(t)){for(var N in u)m=u[N],u.hasOwnProperty(N)&&m!==void 0&&!a.hasOwnProperty(N)&&Uc(l,t,N,void 0,a,m);for(g in a)m=a[g],h=u[g],!a.hasOwnProperty(g)||m===h||m===void 0&&h===void 0||Uc(l,t,g,m,a,h);return}}for(var y in u)m=u[y],u.hasOwnProperty(y)&&m!=null&&!a.hasOwnProperty(y)&&X(l,t,y,null,a,m);for(S in a)m=a[S],h=u[S],!a.hasOwnProperty(S)||m===h||m==null&&h==null||X(l,t,S,m,a,h)}function Z1(l){switch(l){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function is(){if(typeof performance.getEntriesByType=="function"){for(var l=0,t=0,u=performance.getEntriesByType("resource"),a=0;a<u.length;a++){var n=u[a],e=n.transferSize,f=n.initiatorType,i=n.duration;if(e&&i&&Z1(f)){for(f=0,i=n.responseEnd,a+=1;a<u.length;a++){var c=u[a],v=c.startTime;if(v>i)break;var g=c.transferSize,S=c.initiatorType;g&&Z1(S)&&(c=c.responseEnd,f+=g*(c<i?1:(i-v)/(c-v)))}if(--a,t+=8*(e+f)/(n.duration/1e3),l++,10<l)break}}if(0<l)return t/l/1e6}return navigator.connection&&(l=navigator.connection.downlink,typeof l=="number")?l:5}var Cc=null,Hc=null;function Dn(l){return l.nodeType===9?l:l.ownerDocument}function L1(l){switch(l){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function jy(l,t){if(l===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return l===1&&t==="foreignObject"?0:l}function Vy(l,t,u,a){return u=Dn(u).createElement(l),u[yl]=a,u[Rl]=t,sl(u,l,t),ol(u),u}function Rc(l,t){return l==="textarea"||l==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Ni=null;function cs(){var l=window.event;return l&&l.type==="popstate"?l===Ni?!1:(Ni=l,!0):(Ni=null,!1)}var H0=typeof setTimeout=="function"?setTimeout:void 0,os=typeof clearTimeout=="function"?clearTimeout:void 0,K1=typeof Promise=="function"?Promise:void 0,J1=typeof requestAnimationFrame=="function"?requestAnimationFrame:H0,vs=typeof queueMicrotask=="function"?queueMicrotask:typeof K1<"u"?function(l){return K1.resolve(null).then(l).catch(ms)}:H0;function ms(l){setTimeout(function(){throw l})}function su(l){return l==="head"}function w1(l,t){var u=t,a=0;do{var n=u.nextSibling;if(l.removeChild(u),n&&n.nodeType===8)if(u=n.data,u==="/$"||u==="/&"){if(a===0){l.removeChild(n),Ya(t);return}a--}else if(u==="$"||u==="$?"||u==="$~"||u==="$!"||u==="&")a++;else if(u==="html")Di(l.ownerDocument.documentElement);else if(u==="head"){u=l.ownerDocument.head,Di(u);for(var e=u.firstChild;e;){var f=e.nextSibling,i=e.nodeName;e[Gn]||i==="SCRIPT"||i==="STYLE"||i==="LINK"&&e.rel.toLowerCase()==="stylesheet"||u.removeChild(e),e=f}}else u==="body"&&Di(l.ownerDocument.body);u=n}while(u);Ya(t)}function W1(l,t){var u=l;l=0;do{var a=u.nextSibling;if(u.nodeType===1?t?(u._stashedDisplay=u.style.display,u.style.display="none"):(u.style.display=u._stashedDisplay||"",u.getAttribute("style")===""&&u.removeAttribute("style")):u.nodeType===3&&(t?(u._stashedText=u.nodeValue,u.nodeValue=""):u.nodeValue=u._stashedText||""),a&&a.nodeType===8)if(u=a.data,u==="/$"){if(l===0)break;l--}else u!=="$"&&u!=="$?"&&u!=="$~"&&u!=="$!"||l++;u=a}while(u)}function Zy(l,t,u){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,l.style.viewTransitionName=t,u!=null&&(l.style.viewTransitionClass=u),u=getComputedStyle(l),u.display==="inline"){if(t=l.getClientRects(),t.length===1)var a=1;else for(var n=a=0;n<t.length;n++){var e=t[n];0<e.width&&0<e.height&&a++}a===1&&(l=l.style,l.display=t.length===1?"inline-block":"block",l.marginTop="-"+u.paddingTop,l.marginBottom="-"+u.paddingBottom)}}function Ly(l,t){l=l.style,t=t.style;var u=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;l.viewTransitionName=u==null||typeof u=="boolean"?"":(""+u).trim(),u=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,l.viewTransitionClass=u==null||typeof u=="boolean"?"":(""+u).trim(),l.display==="inline-block"&&(t==null?l.display=l.margin="":(u=t.display,l.display=u==null||typeof u=="boolean"?"":u,u=t.margin,u!=null?l.margin=u:(u=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],l.marginTop=u==null||typeof u=="boolean"?"":u,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],l.marginBottom=t==null||typeof t=="boolean"?"":t)))}function Ky(l,t,u){return u=u.ownerDocument.defaultView,{rect:l,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=l.bottom&&0<=l.right&&l.top<=u.innerHeight&&l.left<=u.innerWidth}}function Yc(l){var t=l.getBoundingClientRect(),u=getComputedStyle(l);return Ky(t,u,l)}function ys(l){var t=l.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var u=getComputedStyle(l);return Ky(t,u,l)}function ds(l){return l.documentElement.clientHeight}function hs(l){this.addEventListener("load",l),this.addEventListener("error",l)}function gs(l,t,u,a,n,e,f,i,c){var v=t.nodeType===9?t:t.ownerDocument;try{var g=v.startViewTransition({update:function(){var m=v.defaultView,h=m.navigation&&m.navigation.transition,E=v.fonts.status;a();var b=[];if(E==="loaded"&&(ds(v),v.fonts.status==="loading"&&b.push(v.fonts.ready)),E=b.length,l!==null)for(var N=l.suspenseyImages,y=0,o=0;o<N.length;o++){var d=N[o];if(!d.complete){var s=d.getBoundingClientRect();if(0<s.bottom&&0<s.right&&s.top<m.innerHeight&&s.left<m.innerWidth){if(y+=ad(d),y>xe){b.length=E;break}d=new Promise(hs.bind(d)),b.push(d)}}}if(0<b.length)return m=Promise.race([Promise.all(b),new Promise(function(r){return setTimeout(r,500)})]).then(n,n),(h?Promise.allSettled([h.finished,m]):m).then(e,e);if(n(),h)return h.finished.then(e,e);e()},types:u});v.__reactViewTransition=g;var S=[];return g.ready.then(function(){for(var m=v.documentElement.getAnimations({subtree:!0}),h=0;h<m.length;h++){var E=m[h],b=E.effect,N=b.pseudoElement;if(N!=null&&N.startsWith("::view-transition")){S.push(E),E=b.getKeyframes();for(var y=N=void 0,o=!0,d=0;d<E.length;d++){var s=E[d],r=s.width;if(N===void 0)N=r;else if(N!==r){o=!1;break}if(r=s.height,y===void 0)y=r;else if(y!==r){o=!1;break}delete s.width,delete s.height,s.transform==="none"&&delete s.transform}o&&N!==void 0&&y!==void 0&&(b.setKeyframes(E),o=getComputedStyle(b.target,b.pseudoElement),o.width!==N||o.height!==y)&&(o=E[0],o.width=N,o.height=y,o=E[E.length-1],o.width=N,o.height=y,b.setKeyframes(E))}}f()},function(m){v.__reactViewTransition===g&&(v.__reactViewTransition=null);try{if(typeof m=="object"&&m!==null)switch(m.name){case"InvalidStateError":(m.message==="View transition was skipped because document visibility state is hidden."||m.message==="Skipping view transition because document visibility state has become hidden."||m.message==="Skipping view transition because viewport size changed."||m.message==="Transition was aborted because of invalid state")&&(m=null)}m!==null&&c(m)}finally{a(),n(),f()}}),g.finished.finally(function(){for(var m=0;m<S.length;m++)S[m].cancel();v.__reactViewTransition===g&&(v.__reactViewTransition=null),i()}),g}catch{return a(),n(),f(),null}}function Ou(l,t){this._scope=document.documentElement,this._selector="::view-transition-"+l+"("+t+")"}Ou.prototype.animate=function(l,t){return t=typeof t=="number"?{duration:t}:Z({},t),t.pseudoElement=this._selector,this._scope.animate(l,t)};Ou.prototype.getAnimations=function(){for(var l=this._scope,t=this._selector,u=l.getAnimations({subtree:!0}),a=[],n=0;n<u.length;n++){var e=u[n].effect;e!==null&&e.target===l&&e.pseudoElement===t&&a.push(u[n])}return a};Ou.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Jy(l){return{name:l,group:new Ou("group",l),imagePair:new Ou("image-pair",l),old:new Ou("old",l),new:new Ou("new",l)}}function Zl(l){this._fragmentFiber=l,this._observers=this._eventListeners=null}Zl.prototype.addEventListener=function(l,t,u){var a=null,n=null;if(!(u!=null&&typeof u!="boolean"&&(a=u.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var e=this._eventListeners;if(wy(e,l,t,u)===-1){var f=this,i=t;u!=null&&typeof u!="boolean"&&u.once===!0&&(i=function(c){f.removeEventListener(l,t,u),typeof t=="function"?t.call(this,c):t.handleEvent(c)}),a!==null&&(n=f.removeEventListener.bind(f,l,t,u),a.addEventListener("abort",n,{once:!0}),n=a.removeEventListener.bind(a,"abort",n)),a=Ua(u),e.push({type:l,listener:t,optionsOrUseCapture:u,attachedListener:i,cleanup:n}),Hl(this._fragmentFiber.child,!1,ss,l,i,a)}this._eventListeners=e}};function ss(l,t,u,a){return el(l).addEventListener(t,u,a),!1}Zl.prototype.removeEventListener=function(l,t,u){var a=this._eventListeners;if(a!==null&&(t=wy(a,l,t,u),t!==-1)){var n=a[t];u=n.attachedListener;var e=n.cleanup;n=Ua(n.optionsOrUseCapture),Hl(this._fragmentFiber.child,!1,Ss,l,u,n),a.splice(t,1),e!==null&&e()}};function Ss(l,t,u,a){return el(l).removeEventListener(t,u,a),!1}function Ua(l){return l!=null&&typeof l!="boolean"&&(l.once===!0||l.signal instanceof AbortSignal)?{capture:l.capture,passive:l.passive}:l}function F1(l){return l==null?"c=0":typeof l=="boolean"?"c="+(l?"1":"0"):"c="+(l.capture?"1":"0")}function wy(l,t,u,a){if(l.length===0)return-1;a=F1(a);for(var n=0;n<l.length;n++){var e=l[n];if(e.type===t&&e.listener===u&&F1(e.optionsOrUseCapture)===a)return n}return-1}Zl.prototype.dispatchEvent=function(l){var t=Gu(this._fragmentFiber);if(t===null)return!0;t=el(t);var u=this._eventListeners;if(u!==null&&0<u.length||!l.bubbles){var a=t.nodeType===9?t.createComment(""):document.createTextNode("");if(u)for(var n=0;n<u.length;n++){var e=u[n];a.addEventListener(e.type,e.attachedListener,Ua(e.optionsOrUseCapture))}if(t.appendChild(a),l=a.dispatchEvent(l),u)for(n=0;n<u.length;n++)e=u[n],a.removeEventListener(e.type,e.attachedListener,Ua(e.optionsOrUseCapture));return t.removeChild(a),l}return t.dispatchEvent(l)};Zl.prototype.focus=function(l){Hl(this._fragmentFiber.child,!0,Wy,l,void 0,void 0)};function Wy(l,t){return l.tag===6?!1:(l=el(l),Us(l,t))}Zl.prototype.focusLast=function(l){var t=[];Hl(this._fragmentFiber.child,!0,R0,t,void 0,void 0);for(var u=t.length-1;0<=u&&!Wy(t[u],l);u--);};function R0(l,t){return t.push(l),!1}Zl.prototype.blur=function(){var l=Gu(this._fragmentFiber);l!==null&&(l=el(l),l=Dn(l).activeElement,l!==null&&Hl(this._fragmentFiber.child,!1,Ts,l,void 0,void 0))};function Ts(l,t){return l.tag===6?!1:(l=el(l),l===t||l.contains(t)?(t.blur(),!0):!1)}Zl.prototype.observeUsing=function(l){this._observers===null&&(this._observers=new Set),this._observers.add(l),Hl(this._fragmentFiber.child,!1,Es,l,void 0,void 0)};function Es(l,t){return l.tag===6||(l=el(l),t.observe(l)),!1}Zl.prototype.unobserveUsing=function(l){var t=this._observers;if(t!==null&&t.has(l)){t.delete(l),Hl(this._fragmentFiber.child,!1,rs,l,void 0,void 0);for(var u=t=0;u<at.length;u++){var a=at[u];a.fragmentInstance===this&&a.observer===l?l.unobserve(a.instance):at[t++]=a}at.length=t}};function rs(l,t){return l.tag===6||(l=el(l),t.unobserve(l)),!1}var at=[],Mi=!1;function bs(l,t,u){at.push({fragmentInstance:l,observer:t,instance:u}),Mi||(Mi=!0,Cs(function(){Mi=!1;var a=at;at=[];for(var n=0;n<a.length;n++){var e=a[n];e.observer.unobserve(e.instance)}}))}Zl.prototype.getClientRects=function(){var l=[];return Hl(this._fragmentFiber.child,!1,zs,l,void 0,void 0),l};function zs(l,t){if(l.tag===6){l=l.stateNode;var u=l.ownerDocument.createRange();u.selectNodeContents(l),t.push.apply(t,u.getClientRects())}else l=el(l),t.push.apply(t,l.getClientRects());return!1}Zl.prototype.getRootNode=function(l){var t=Gu(this._fragmentFiber);return t===null?this:el(t).getRootNode(l)};Zl.prototype.compareDocumentPosition=function(l){var t=Gu(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var u=[];Hl(this._fragmentFiber.child,!1,R0,u,void 0,void 0);var a=el(t);if(u.length===0){if(u=a,Do(this._fragmentFiber)){l:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break l}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(u=t)}t=this._fragmentFiber;var n=a=u.compareDocumentPosition(l);return u===l?n=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(u=sv(t)[1],u===null?n=Node.DOCUMENT_POSITION_PRECEDING:(l=el(u).compareDocumentPosition(l),n=l===0||l&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),n|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=el(u[0]),n=el(u[u.length-1]);var e=Do(this._fragmentFiber)?t.parentElement:a;if(e==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=e.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,e=e.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY;var f=t.compareDocumentPosition(l),i=n.compareDocumentPosition(l),c=f&Node.DOCUMENT_POSITION_CONTAINED_BY||i&Node.DOCUMENT_POSITION_CONTAINED_BY;return i=a&&e&&f&Node.DOCUMENT_POSITION_FOLLOWING&&i&Node.DOCUMENT_POSITION_PRECEDING,t=a&&t===l||e&&n===l||c||i?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&t===l||!e&&n===l?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:f,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Os(t,this._fragmentFiber,u[0],u[u.length-1],l)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Os(l,t,u,a,n){var e=zu(n);if(l&Node.DOCUMENT_POSITION_CONTAINED_BY){if(u=!!e)l:{for(;e!==null;){if(e.tag===7&&(e===t||e.alternate===t)){u=!0;break l}e=e.return}u=!1}return u}if(l&Node.DOCUMENT_POSITION_CONTAINS){if(e===null)return e=n.ownerDocument,n===e||n===e.documentElement||n===e.body;l:{for(e=t,t=Gu(t);e!==null;){if(!(e.tag!==5&&e.tag!==3&&e.tag!==27||e!==t&&e.alternate!==t)){e=!0;break l}e=e.return}e=!1}return e}return l&Node.DOCUMENT_POSITION_PRECEDING?((t=!!e)&&!(t=e===u)&&(t=Ci(u,e,Uo),t===null?t=!1:(Hl(t,!0,Pd,e,u),e=Pu,Pu=null,t=e!==null)),t):l&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!e)&&!(t=e===a)&&(t=Ci(a,e,Uo),t===null?t=!1:(Hl(t,!0,lh,e,a),e=Pu,Ui=Pu=null,t=e!==null)),t):!1}function $1(l,t){var u=l.ownerDocument.createRange();u.selectNodeContents(l),l=u.getBoundingClientRect(),window.scrollTo(window.scrollX+l.left,t?window.scrollY+l.top:window.scrollY+l.bottom-window.innerHeight)}Zl.prototype.scrollIntoView=function(l){if(typeof l=="object")throw Error(T(566));var t=[];Hl(this._fragmentFiber.child,!1,R0,t,void 0,void 0);var u=l!==!1;if(t.length===0){var a=sv(this._fragmentFiber);if(a=u?a[1]||a[0]||Gu(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){l=el(a),$1(l,u);return}if(a=el(a),a.nodeType!==9){if(a.nodeType===11){u="host"in a?a.host:null,u!==null&&u.scrollIntoView(l);return}a.scrollIntoView(l)}}for(a=u?t.length-1:0;a!==(u?-1:t.length);){var n=t[a];n.tag===6?(n=el(n),$1(n,u)):el(n).scrollIntoView(l),a+=u?-1:1}};function _s(l,t){return l=el(l),Fy(l,t),!1}function Fy(l,t){l.reactFragments==null&&(l.reactFragments=new Set),l.reactFragments.add(t)}function $y(l,t){var u=t._eventListeners;if(u!==null)for(var a=0;a<u.length;a++){var n=u[a];l.addEventListener(n.type,n.attachedListener,Ua(n.optionsOrUseCapture))}l.nodeType!==3&&(u=t._observers,u!==null&&u.forEach(function(e){for(var f=0,i=0;i<at.length;i++){var c=at[i];(c.fragmentInstance!==t||c.observer!==e||c.instance!==l)&&(at[f++]=c)}at.length=f,e.observe(l)}),Fy(l,t))}function As(l,t){var u=t._eventListeners;if(u!==null)for(var a=0;a<u.length;a++){var n=u[a];l.removeEventListener(n.type,n.attachedListener,Ua(n.optionsOrUseCapture))}l.nodeType!==3&&(u=t._observers,u!==null&&u.forEach(function(e){typeof e.rootMargin=="string"?bs(t,e,l):e.unobserve(l)}),l.reactFragments!=null&&l.reactFragments.delete(t))}function qc(l){var t=l.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var u=t;switch(t=t.nextSibling,u.nodeName){case"HTML":case"HEAD":case"BODY":qc(u),sf(u);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(u.rel.toLowerCase()==="stylesheet")continue}l.removeChild(u)}}function Ns(l,t,u,a){for(;l.nodeType===1;){var n=u;if(l.nodeName.toLowerCase()!==t.toLowerCase()){if(!a&&(l.nodeName!=="INPUT"||l.type!=="hidden"))break}else if(a){if(!l[Gn])switch(t){case"meta":if(!l.hasAttribute("itemprop"))break;return l;case"link":if(e=l.getAttribute("rel"),e==="stylesheet"&&l.hasAttribute("data-precedence"))break;if(e!==n.rel||l.getAttribute("href")!==(n.href==null||n.href===""?null:n.href)||l.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin)||l.getAttribute("title")!==(n.title==null?null:n.title))break;return l;case"style":if(l.hasAttribute("data-precedence"))break;return l;case"script":if(e=l.getAttribute("src"),(e!==(n.src==null?null:n.src)||l.getAttribute("type")!==(n.type==null?null:n.type)||l.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin))&&e&&l.hasAttribute("async")&&!l.hasAttribute("itemprop"))break;return l;default:return l}}else if(t==="input"&&l.type==="hidden"){var e=n.name==null?null:""+n.name;if(n.type==="hidden"&&l.getAttribute("name")===e)return l}else return l;if(l=Il(l.nextSibling),l===null)break}return null}function Ms(l,t,u){if(t==="")return null;for(;l.nodeType!==3;)if((l.nodeType!==1||l.nodeName!=="INPUT"||l.type!=="hidden")&&!u||(l=Il(l.nextSibling),l===null))return null;return l}function ky(l,t){for(;l.nodeType!==8;)if((l.nodeType!==1||l.nodeName!=="INPUT"||l.type!=="hidden")&&!t||(l=Il(l.nextSibling),l===null))return null;return l}function Bc(l){return l.data==="$?"||l.data==="$~"}function Y0(l){return l.data==="$!"||l.data==="$?"&&l.ownerDocument.readyState!=="loading"}function Ds(l,t){var u=l.ownerDocument;if(l.data==="$~")l._reactRetry=t;else if(l.data!=="$?"||u.readyState!=="loading")t();else{var a=function(){t(),u.removeEventListener("DOMContentLoaded",a)};u.addEventListener("DOMContentLoaded",a),l._reactRetry=a}}function Il(l){for(;l!=null;l=l.nextSibling){var t=l.nodeType;if(t===1||t===3)break;if(t===8){if(t=l.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return l}var xc=null;function k1(l){l=l.nextSibling;for(var t=0;l;){if(l.nodeType===8){var u=l.data;if(u==="/$"||u==="/&"){if(t===0)return Il(l.nextSibling);t--}else u!=="$"&&u!=="$!"&&u!=="$?"&&u!=="$~"&&u!=="&"||t++}l=l.nextSibling}return null}function I1(l){l=l.previousSibling;for(var t=0;l;){if(l.nodeType===8){var u=l.data;if(u==="$"||u==="$!"||u==="$?"||u==="$~"||u==="&"){if(t===0)return l;t--}else u!=="/$"&&u!=="/&"||t++}l=l.previousSibling}return null}function Us(l,t){function u(){a=!0}if(l.ownerDocument.activeElement===l)return!0;var a=!1;try{l.ownerDocument.addEventListener("focus",u,!0),(l.focus||HTMLElement.prototype.focus).call(l,t)}finally{l.ownerDocument.removeEventListener("focus",u,!0)}return a}function Cs(l){J1(function(){J1(function(t){return l(t)})})}function Iy(l,t,u){switch(t=Dn(u),l){case"html":if(l=t.documentElement,!l)throw Error(T(452));return l;case"head":if(l=t.head,!l)throw Error(T(453));return l;case"body":if(l=t.body,!l)throw Error(T(454));return l;default:throw Error(T(451))}}function Py(l,t,u){for(var a in u){var n=u[a];u.hasOwnProperty(a)&&n!=null&&X(l,t,a,null,es,n)}u.dangerouslySetInnerHTML!=null&&(l.textContent=""),l.onclick===gt&&(l.onclick=null),sf(l)}function Di(l){for(var t=l.attributes;t.length;)l.removeAttributeNode(t[0]);sf(l)}var Pl=new Map,P1=new Set;function Un(l){if(typeof l.getRootNode=="function"){var t=l.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return l.nodeType===9?l:l.ownerDocument}var pt=x.d;x.d={f:Hs,r:Rs,D:Ys,C:qs,L:Bs,m:xs,X:ps,S:Gs,M:Xs};function Hs(){var l=pt.f(),t=Cf();return l||t}function Rs(l){var t=Ba(l);t!==null&&t.tag===5&&t.type==="form"?Gm(t):pt.r(l)}var Xa=typeof document>"u"?null:document;function ld(l,t,u){var a=Xa;if(a&&typeof t=="string"&&t){var n=Fl(t);n='link[rel="'+l+'"][href="'+n+'"]',typeof u=="string"&&(n+='[crossorigin="'+u+'"]'),P1.has(n)||(P1.add(n),l={rel:l,crossOrigin:u,href:t},a.querySelector(n)===null&&(t=a.createElement("link"),sl(t,"link",l),ol(t),a.head.appendChild(t)))}}function Ys(l){pt.D(l),ld("dns-prefetch",l,null)}function qs(l,t){pt.C(l,t),ld("preconnect",l,t)}function Bs(l,t,u){pt.L(l,t,u);var a=Xa;if(a&&l&&t){var n='link[rel="preload"][as="'+Fl(t)+'"]';t==="image"&&u&&u.imageSrcSet?(n+='[imagesrcset="'+Fl(u.imageSrcSet)+'"]',typeof u.imageSizes=="string"&&(n+='[imagesizes="'+Fl(u.imageSizes)+'"]')):n+='[href="'+Fl(l)+'"]';var e=n;switch(t){case"style":e=Ca(l);break;case"script":e=Qa(l)}if(!(Pl.has(e)||(l=Z({rel:"preload",href:t==="image"&&u&&u.imageSrcSet?void 0:l,as:t},u),Pl.set(e,l),a.querySelector(n)!==null||t==="style"&&a.querySelector(Zn(e))||t==="script"&&a.querySelector(Ln(e))))){var f=a.createElement("link");sl(f,"link",l),t==="style"&&(f[Ze]=!0,f.onload=f.onerror=function(){Uv(f)}),ol(f),a.head.appendChild(f)}}}function xs(l,t){pt.m(l,t);var u=Xa;if(u&&l){var a=t&&typeof t.as=="string"?t.as:"script",n='link[rel="modulepreload"][as="'+Fl(a)+'"][href="'+Fl(l)+'"]',e=n;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":e=Qa(l)}if(!Pl.has(e)&&(l=Z({rel:"modulepreload",href:l},t),Pl.set(e,l),u.querySelector(n)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(u.querySelector(Ln(e)))return}a=u.createElement("link"),sl(a,"link",l),ol(a),u.head.appendChild(a)}}}function Gs(l,t,u){pt.S(l,t,u);var a=Xa;if(a&&l){var n=ma(a).hoistableStyles,e=Ca(l);t=t||"default";var f=n.get(e);if(!f){var i={loading:0,preload:null};if(f=a.querySelector(Zn(e)))i.loading=5;else{l=Z({rel:"stylesheet",href:l,"data-precedence":t},u),(u=Pl.get(e))&&q0(l,u);var c=f=a.createElement("link");ol(c),sl(c,"link",l),c._p=new Promise(function(v,g){c.onload=v,c.onerror=g}),c.addEventListener("load",function(){i.loading|=1}),c.addEventListener("error",function(){i.loading|=2}),i.loading|=4,qe(f,t,a)}f={type:"stylesheet",instance:f,count:1,state:i},n.set(e,f)}}}function ps(l,t){pt.X(l,t);var u=Xa;if(u&&l){var a=ma(u).hoistableScripts,n=Qa(l),e=a.get(n);e||(e=u.querySelector(Ln(n)),e||(l=Z({src:l,async:!0},t),(t=Pl.get(n))&&B0(l,t),e=u.createElement("script"),ol(e),sl(e,"link",l),u.head.appendChild(e)),e={type:"script",instance:e,count:1,state:null},a.set(n,e))}}function Xs(l,t){pt.M(l,t);var u=Xa;if(u&&l){var a=ma(u).hoistableScripts,n=Qa(l),e=a.get(n);e||(e=u.querySelector(Ln(n)),e||(l=Z({src:l,async:!0,type:"module"},t),(t=Pl.get(n))&&B0(l,t),e=u.createElement("script"),ol(e),sl(e,"link",l),u.head.appendChild(e)),e={type:"script",instance:e,count:1,state:null},a.set(n,e))}}function lv(l,t,u,a){var n=(n=lu.current)?Un(n):null;if(!n)throw Error(T(446));switch(l){case"meta":case"title":return null;case"style":return typeof u.precedence=="string"&&typeof u.href=="string"?(u=Ca(u.href),t=ma(n).hoistableStyles,a=t.get(u),a||(a={type:"style",instance:null,count:0,state:null},t.set(u,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(u.rel==="stylesheet"&&typeof u.href=="string"&&typeof u.precedence=="string"){l=Ca(u.href);var e=ma(n).hoistableStyles,f=e.get(l);if(f||(n=n.ownerDocument||n,f={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},e.set(l,f),(e=n.querySelector(Zn(l)))?e._p||(f.instance=e,f.state.loading=5):(e=Pl.get(l),e||(e={rel:"preload",as:"style",href:u.href,crossOrigin:u.crossOrigin,integrity:u.integrity,media:u.media,hrefLang:u.hrefLang,referrerPolicy:u.referrerPolicy},Pl.set(l,e)),Qs(n,l,e,f.state))),t&&a===null)throw Error(T(528,""));return f}if(t&&a!==null)throw Error(T(529,""));return null;case"script":return t=u.async,u=u.src,typeof u=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(u=Qa(u),t=ma(n).hoistableScripts,a=t.get(u),a||(a={type:"script",instance:null,count:0,state:null},t.set(u,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(T(444,l))}}function Ca(l){return'href="'+Fl(l)+'"'}function Zn(l){return'link[rel="stylesheet"]['+l+"]"}function td(l){return Z({},l,{"data-precedence":l.precedence,precedence:null})}function Qs(l,t,u,a){if(t=l.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[Ze]!==!0){a.loading=1;return}}else t=l.createElement("link"),t[Ze]=!0,t.onload=t.onerror=Uv.bind(null,t),sl(t,"link",u),ol(t),l.head.appendChild(t);a.preload=t,t.addEventListener("load",function(){return a.loading|=1}),t.addEventListener("error",function(){return a.loading|=2})}function Qa(l){return'[src="'+Fl(l)+'"]'}function Ln(l){return"script[async]"+l}function tv(l,t,u){if(t.count++,t.instance===null)switch(t.type){case"style":var a=l.querySelector('style[data-href~="'+Fl(u.href)+'"]');if(a)return t.instance=a,ol(a),a;var n=Z({},u,{"data-href":u.href,"data-precedence":u.precedence,href:null,precedence:null});return a=(l.ownerDocument||l).createElement("style"),ol(a),sl(a,"style",n),qe(a,u.precedence,l),t.instance=a;case"stylesheet":n=Ca(u.href);var e=l.querySelector(Zn(n));if(e)return t.state.loading|=4,t.instance=e,ol(e),e;a=td(u),(n=Pl.get(n))&&q0(a,n),e=(l.ownerDocument||l).createElement("link"),ol(e);var f=e;return f._p=new Promise(function(i,c){f.onload=i,f.onerror=c}),sl(e,"link",a),t.state.loading|=4,qe(e,u.precedence,l),t.instance=e;case"script":return e=Qa(u.src),(n=l.querySelector(Ln(e)))?(t.instance=n,ol(n),n):(a=u,(n=Pl.get(e))&&(a=Z({},u),B0(a,n)),l=l.ownerDocument||l,n=l.createElement("script"),ol(n),sl(n,"link",a),l.head.appendChild(n),t.instance=n);case"void":return null;default:throw Error(T(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(a=t.instance,t.state.loading|=4,qe(a,u.precedence,l));return t.instance}function qe(l,t,u){for(var a=u.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),n=a.length?a[a.length-1]:null,e=n,f=0;f<a.length;f++){var i=a[f];if(i.dataset.precedence===t)e=i;else if(e!==n)break}e?e.parentNode.insertBefore(l,e.nextSibling):(t=u.nodeType===9?u.head:u,t.insertBefore(l,t.firstChild))}function q0(l,t){l.crossOrigin==null&&(l.crossOrigin=t.crossOrigin),l.referrerPolicy==null&&(l.referrerPolicy=t.referrerPolicy),l.title==null&&(l.title=t.title)}function B0(l,t){l.crossOrigin==null&&(l.crossOrigin=t.crossOrigin),l.referrerPolicy==null&&(l.referrerPolicy=t.referrerPolicy),l.integrity==null&&(l.integrity=t.integrity)}var Be=null;function uv(l,t,u){if(Be===null){var a=new Map,n=Be=new Map;n.set(u,a)}else n=Be,a=n.get(u),a||(a=new Map,n.set(u,a));if(a.has(l))return a;for(a.set(l,null),u=u.getElementsByTagName(l),n=0;n<u.length;n++){var e=u[n];if(!(e[Gn]||e[yl]||l==="link"&&e.getAttribute("rel")==="stylesheet")&&e.namespaceURI!=="http://www.w3.org/2000/svg"){var f=e.getAttribute(t)||"";f=l+f;var i=a.get(f);i?i.push(e):a.set(f,[e])}}return a}function Gc(l,t,u){l=l.ownerDocument||l,l.head.insertBefore(u,t==="title"?l.querySelector("head > title"):null)}function js(l,t,u){if(u===1||t.itemProp!=null)return!1;switch(l){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return l=t.disabled,typeof t.precedence=="string"&&l==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function av(l,t){return l==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function ud(l){return!(l.type==="stylesheet"&&(l.state.loading&3)===0)}function ad(l){return(l.width||100)*(l.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function nv(l,t){typeof t.decode=="function"&&(l.imgCount++,t.complete||(l.imgBytes+=ad(t),l.suspenseyImages.push(t)),l=Ls.bind(l),t.decode().then(l,l))}function Vs(l,t,u,a){if(u.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(u.state.loading&4)===0){if(u.instance===null){var n=Ca(a.href),e=t.querySelector(Zn(n));if(e){t=e._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(l.count++,l=Cn.bind(l),t.then(l,l)),u.state.loading|=4,u.instance=e,ol(e);return}e=t.ownerDocument||t,a=td(a),(n=Pl.get(n))&&q0(a,n),e=e.createElement("link"),ol(e);var f=e;f._p=new Promise(function(i,c){f.onload=i,f.onerror=c}),sl(e,"link",a),u.instance=e}l.stylesheets===null&&(l.stylesheets=new Map),l.stylesheets.set(u,t),(t=u.state.preload)&&(u.state.loading&3)===0&&(l.count++,u=Cn.bind(l),t.addEventListener("load",u),t.addEventListener("error",u))}}var xe=0;function Zs(l,t){return l.stylesheets&&l.count===0&&Ge(l,l.stylesheets),0<l.count||0<l.imgCount?function(u){var a=setTimeout(function(){if(l.stylesheets&&Ge(l,l.stylesheets),l.unsuspend){var e=l.unsuspend;l.unsuspend=null,e()}},6e4+t);0<l.imgBytes&&xe===0&&(xe=62500*is());var n=setTimeout(function(){if(l.waitingForImages=!1,l.count===0&&(l.stylesheets&&Ge(l,l.stylesheets),l.unsuspend)){var e=l.unsuspend;l.unsuspend=null,e()}},(l.imgBytes>xe?50:800)+t);return l.unsuspend=u,function(){l.unsuspend=null,clearTimeout(a),clearTimeout(n)}}:null}function nd(l){if(l.count===0&&(l.imgCount===0||!l.waitingForImages)){if(l.stylesheets)Ge(l,l.stylesheets);else if(l.unsuspend){var t=l.unsuspend;l.unsuspend=null,t()}}}function Cn(){this.count--,nd(this)}function Ls(){this.imgCount--,nd(this)}var df=null;function Ge(l,t){l.stylesheets=null,l.unsuspend!==null&&(l.count++,df=new Map,t.forEach(Ks,l),df=null,Cn.call(l))}function Ks(l,t){if(!(t.state.loading&4)){var u=df.get(l);if(u)var a=u.get(null);else{u=new Map,df.set(l,u);for(var n=l.querySelectorAll("link[data-precedence],style[data-precedence]"),e=0;e<n.length;e++){var f=n[e];(f.nodeName==="LINK"||f.getAttribute("media")!=="not all")&&(u.set(f.dataset.precedence,f),a=f)}a&&u.set(null,a)}n=t.instance,f=n.getAttribute("data-precedence"),e=u.get(f)||a,e===a&&u.set(null,n),u.set(f,n),this.count++,a=Cn.bind(this),n.addEventListener("load",a),n.addEventListener("error",a),e?e.parentNode.insertBefore(n,e.nextSibling):(l=l.nodeType===9?l.head:l,l.insertBefore(n,l.firstChild)),t.state.loading|=4}}var Ha={$$typeof:ht,Provider:null,Consumer:null,_currentValue:_u,_currentValue2:_u,_threadCount:0};function Js(l,t,u,a,n,e,f,i,c){this.tag=1,this.containerInfo=l,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ui(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ui(0),this.hiddenUpdates=ui(null),this.identifierPrefix=a,this.onUncaughtError=n,this.onCaughtError=e,this.onRecoverableError=f,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function ed(l,t,u,a,n,e,f,i,c,v,g,S){return l=new Js(l,t,u,f,c,v,g,S,i),t=1,e===!0&&(t|=24),e=Ul(3,null,null,t),l.current=e,e.stateNode=l,t=t0(),t.refCount++,l.pooledCache=t,t.refCount++,e.memoizedState={element:a,isDehydrated:u,cache:t},n0(e),l}function fd(l){return l?(l=ia,l):ia}function id(l,t,u,a,n,e){n=fd(n),a.context===null?a.context=n:a.pendingContext=n,a=uu(t),a.payload={element:u},e=e===void 0?null:e,e!==null&&(a.callback=e),u=au(l,a,t),u!==null&&(Cl(u,l,t),cn(u,l,t))}function ev(l,t){if(l=l.memoizedState,l!==null&&l.dehydrated!==null){var u=l.retryLane;l.retryLane=u!==0&&u<t?u:t}}function x0(l,t){ev(l,t),(l=l.alternate)&&ev(l,t)}function cd(l){if(l.tag===13||l.tag===31){var t=Qu(l,67108864);t!==null&&Cl(t,l,67108864),x0(l,67108864)}}function fv(l){if(l.tag===13||l.tag===31){var t=jl();t=Zc(t);var u=Qu(l,t);u!==null&&Cl(u,l,t),x0(l,t)}}var Ra=!0;function ws(l,t,u,a){var n=_.T;_.T=null;var e=x.p;try{x.p=2,G0(l,t,u,a)}finally{x.p=e,_.T=n}}function Ws(l,t,u,a){var n=_.T;_.T=null;var e=x.p;try{x.p=8,G0(l,t,u,a)}finally{x.p=e,_.T=n}}function G0(l,t,u,a){if(Ra){var n=pc(a);if(n===null)Ai(l,t,a,hf,u),iv(l,a);else if($s(n,l,t,u,a))a.stopPropagation();else if(iv(l,a),t&4&&-1<Fs.indexOf(l)){for(;n!==null;){var e=Ba(n);if(e!==null)switch(e.tag){case 3:if(e=e.stateNode,e.current.memoizedState.isDehydrated){var f=Eu(e.pendingLanes);if(f!==0){var i=e;for(i.pendingLanes|=2,i.entangledLanes|=2;f;){var c=1<<31-Ql(f);i.entanglements[1]|=c,f&=~c}zt(e),(B&6)===0&&(cf=pl()+500,Vn(0,!1))}}break;case 31:case 13:i=Qu(e,2),i!==null&&Cl(i,e,2),Cf(),x0(e,2)}if(e=pc(a),e===null&&Ai(l,t,a,hf,u),e===n)break;n=e}n!==null&&a.stopPropagation()}else Ai(l,t,a,null,u)}}function pc(l){return l=Jc(l),p0(l)}var hf=null;function p0(l){if(hf=null,l=zu(l),l!==null){var t=Yn(l);if(t===null)l=null;else{var u=t.tag;if(u===13){if(l=dv(t),l!==null)return l;l=null}else if(u===31){if(l=hv(t),l!==null)return l;l=null}else if(u===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;l=null}else t!==l&&(l=null)}}return hf=l,null}function od(l){switch(l){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(oh()){case rv:return 2;case bv:return 8;case Ve:case vh:return 32;case zv:return 268435456;default:return 32}default:return 32}}var Xc=!1,iu=null,cu=null,ou=null,Hn=new Map,Rn=new Map,wt=[],Fs="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function iv(l,t){switch(l){case"focusin":case"focusout":iu=null;break;case"dragenter":case"dragleave":cu=null;break;case"mouseover":case"mouseout":ou=null;break;case"pointerover":case"pointerout":Hn.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Rn.delete(t.pointerId)}}function $a(l,t,u,a,n,e){return l===null||l.nativeEvent!==e?(l={blockedOn:t,domEventName:u,eventSystemFlags:a,nativeEvent:e,targetContainers:[n]},t!==null&&(t=Ba(t),t!==null&&cd(t)),l):(l.eventSystemFlags|=a,t=l.targetContainers,n!==null&&t.indexOf(n)===-1&&t.push(n),l)}function $s(l,t,u,a,n){switch(t){case"focusin":return iu=$a(iu,l,t,u,a,n),!0;case"dragenter":return cu=$a(cu,l,t,u,a,n),!0;case"mouseover":return ou=$a(ou,l,t,u,a,n),!0;case"pointerover":var e=n.pointerId;return Hn.set(e,$a(Hn.get(e)||null,l,t,u,a,n)),!0;case"gotpointercapture":return e=n.pointerId,Rn.set(e,$a(Rn.get(e)||null,l,t,u,a,n)),!0}return!1}function vd(l){var t=zu(l.target);if(t!==null){var u=Yn(t);if(u!==null){if(t=u.tag,t===13){if(t=dv(u),t!==null){l.blockedOn=t,Yo(l.priority,function(){fv(u)});return}}else if(t===31){if(t=hv(u),t!==null){l.blockedOn=t,Yo(l.priority,function(){fv(u)});return}}else if(t===3&&u.stateNode.current.memoizedState.isDehydrated){l.blockedOn=u.tag===3?u.stateNode.containerInfo:null;return}}}l.blockedOn=null}function pe(l){if(l.blockedOn!==null)return!1;for(var t=l.targetContainers;0<t.length;){var u=pc(l.nativeEvent);if(u===null){u=l.nativeEvent;var a=new u.constructor(u.type,u);Vi=a,u.target.dispatchEvent(a),Vi=null}else return t=Ba(u),t!==null&&cd(t),l.blockedOn=u,!1;t.shift()}return!0}function cv(l,t,u){pe(l)&&u.delete(t)}function ks(){Xc=!1,iu!==null&&pe(iu)&&(iu=null),cu!==null&&pe(cu)&&(cu=null),ou!==null&&pe(ou)&&(ou=null),Hn.forEach(cv),Rn.forEach(cv)}function Te(l,t){l.blockedOn===t&&(l.blockedOn=null,Xc||(Xc=!0,fl.unstable_scheduleCallback(fl.unstable_NormalPriority,ks)))}var Ee=null;function ov(l){Ee!==l&&(Ee=l,fl.unstable_scheduleCallback(fl.unstable_NormalPriority,function(){Ee===l&&(Ee=null);for(var t=0;t<l.length;t+=3){var u=l[t],a=l[t+1],n=l[t+2];if(typeof a!="function"){if(p0(a||u)===null)continue;break}var e=Ba(u);e!==null&&(l.splice(t,3),t-=3,nc(e,{pending:!0,data:n,method:u.method,action:a},a,n))}}))}function Ya(l){function t(c){return Te(c,l)}iu!==null&&Te(iu,l),cu!==null&&Te(cu,l),ou!==null&&Te(ou,l),Hn.forEach(t),Rn.forEach(t);for(var u=0;u<wt.length;u++){var a=wt[u];a.blockedOn===l&&(a.blockedOn=null)}for(;0<wt.length&&(u=wt[0],u.blockedOn===null);)vd(u),u.blockedOn===null&&wt.shift();if(u=(l.ownerDocument||l).$$reactFormReplay,u!=null)for(a=0;a<u.length;a+=3){var n=u[a],e=u[a+1],f=n[Rl]||null;if(typeof e=="function")f||ov(u);else if(f){var i=null;if(e&&e.hasAttribute("formAction")){if(n=e,f=e[Rl]||null)i=f.formAction;else if(p0(n)!==null)continue}else i=f.action;typeof i=="function"?u[a+1]=i:(u.splice(a,3),a-=3),ov(u)}}}function md(){function l(e){e.canIntercept&&e.info==="react-transition"&&e.intercept({handler:function(){return new Promise(function(f){return n=f})},focusReset:"manual",scroll:"manual"})}function t(){n!==null&&(n(),n=null),a||setTimeout(u,20)}function u(){if(!a&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,n=null;return navigation.addEventListener("navigate",l),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(u,100),function(){a=!0,navigation.removeEventListener("navigate",l),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),n!==null&&(n(),n=null)}}}function X0(l){this._internalRoot=l}Yf.prototype.render=X0.prototype.render=function(l){var t=this._internalRoot;if(t===null)throw Error(T(409));var u=t.current,a=jl();id(u,a,l,t,null,null)};Yf.prototype.unmount=X0.prototype.unmount=function(){var l=this._internalRoot;if(l!==null){this._internalRoot=null;var t=l.containerInfo;id(l.current,2,null,l,null,null),Cf(),t[qa]=null}};function Yf(l){this._internalRoot=l}Yf.prototype.unstable_scheduleHydration=function(l){if(l){var t=Dv();l={blockedOn:null,target:l,priority:t};for(var u=0;u<wt.length&&t!==0&&t<wt[u].priority;u++);wt.splice(u,0,l),u===0&&vd(l)}};var vv=mv.version;if(vv!=="19.3.1")throw Error(T(527,vv,"19.3.1"));x.findDOMNode=function(l){var t=l._reactInternals;if(t===void 0)throw typeof l.render=="function"?Error(T(188)):(l=Object.keys(l).join(","),Error(T(268,l)));return l=Id(t),l=l!==null?gv(l):null,l=l===null?null:l.stateNode,l};var Is={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:_,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(ka=__REACT_DEVTOOLS_GLOBAL_HOOK__,!ka.isDisabled&&ka.supportsFiber))try{qn=ka.inject(Is),Xl=ka}catch{}var ka;qf.createRoot=function(l,t){if(!yv(l))throw Error(T(299));var u=!1,a="",n=Km,e=Jm,f=wm;return t!=null&&(t.unstable_strictMode===!0&&(u=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onUncaughtError!==void 0&&(n=t.onUncaughtError),t.onCaughtError!==void 0&&(e=t.onCaughtError),t.onRecoverableError!==void 0&&(f=t.onRecoverableError)),t=ed(l,1,!1,null,null,u,a,null,n,e,f,md),l[qa]=t.current,C0(l),new X0(t)};qf.hydrateRoot=function(l,t,u){if(!yv(l))throw Error(T(299));var a=!1,n="",e=Km,f=Jm,i=wm,c=null;return u!=null&&(u.unstable_strictMode===!0&&(a=!0),u.identifierPrefix!==void 0&&(n=u.identifierPrefix),u.onUncaughtError!==void 0&&(e=u.onUncaughtError),u.onCaughtError!==void 0&&(f=u.onCaughtError),u.onRecoverableError!==void 0&&(i=u.onRecoverableError),u.formState!==void 0&&(c=u.formState)),t=ed(l,1,!0,t,u??null,a,n,c,e,f,i,md),t.context=fd(null),u=t.current,a=jl(),a=Zc(a),n=uu(a),n.callback=null,au(u,n,a),u=a,t.current.lanes=u,xn(t,u),zt(t),l[qa]=t.current,C0(l),new Yf(t)};qf.version="19.3.1"});var gd=it((C2,hd)=>{"use strict";function dd(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(dd)}catch(l){console.error(l)}}dd(),hd.exports=yd()});var E2={};xf(E2,{modules:()=>T2});var s2=Vu(ja()),S2=Vu(Wn());var Q0={};xf(Q0,{Status:()=>n2,atLines:()=>i2,holdWhileTyping:()=>a2,lineRects:()=>Sd,mount:()=>Ps,tc:()=>f2,useEngine:()=>u2,useLang:()=>t2,useModel:()=>l2,wireTaps:()=>e2});var ft=Vu(ja(),1),sd=Vu(gd(),1),j0=Vu(Wn(),1);function Ps(l,t,u,a,n){let e=W7.mk(l,t,u,a),f=document.createElement("div");f.style.cssText="position:absolute;inset:0",e.add(f),(0,sd.createRoot)(f).render((0,j0.jsx)(n,{c:e}))}function l2(l){let t=(0,ft.useRef)(null);t.current===null&&(t.current=l());let[,u]=(0,ft.useState)(0),a=()=>u(n=>n+1);return[t.current,a]}function t2(){let[,l]=(0,ft.useState)(0);(0,ft.useEffect)(()=>{let t=()=>l(u=>u+1);return document.addEventListener("langchange",t),()=>document.removeEventListener("langchange",t)},[])}function u2(l,t){(0,ft.useLayoutEffect)(t,[])}function a2(l){let t=document.activeElement;t&&t!==l.root&&l.root.contains(t)&&l.takeover()}function n2({text:l,className:t}){let u=(0,ft.useRef)(null);return(0,ft.useLayoutEffect)(()=>{u.current&&W7.roll(u.current,l,1)},[l]),(0,j0.jsx)("span",{ref:u,className:`${t} g7s`})}function e2(l,t,u,a,n,e){let f=c=>e?.(c)??l.at(c,"[data-t]")?.dataset.t??null,i=c=>{let v=f(c);v!==t.hov&&(t.hov=v,u())};l.h.hover=i,l.h.move=i,l.h.down=(c,v)=>{i(c),t.prs=t.hov,n?.(c,v),u()},l.h.up=c=>{i(c);let v=t.prs;t.prs=null,v&&v===t.hov&&a(v,c),u()},l.h.leave=()=>{t.hov=null,u()}}var f2=(l,t)=>`${l.hov===t?" hov":""}${l.prs===t?" prs":""}`;function Sd(l,t){let u=l.root.getBoundingClientRect(),a=l.W/u.width;return[...t.getClientRects()].map(n=>({x:(n.left-u.left)*a,y:(n.top-u.top)*a,w:n.width*a,h:n.height*a}))}function i2(l,t,u){for(let a of l.root.querySelectorAll(u))if(Sd(l,a).some(n=>t.x>=n.x&&t.x<=n.x+n.w&&t.y>=n.y&&t.y<=n.y+n.h))return a;return null}var Z0={};xf(Z0,{LIVE:()=>Td,SNAP:()=>c2,SOFT:()=>o2,Spring:()=>Bf,Track:()=>V0,clamp:()=>Ed,elev:()=>g2,f:()=>y2,mix:()=>d2,project:()=>m2,rubber:()=>h2,spring:()=>v2});var Bf=class{constructor(t,u=170,a=26){this.k=u;this.d=a;this.v=0;this.x=this.to=t}set(t){return this.to=t,this}snap(t){return this.x=this.to=t,this.v=0,this}step(t){let u=Math.max(1,Math.ceil(t/.004)),a=t/u;for(let n=0;n<u;n++){let e=-this.k*(this.x-this.to)-this.d*this.v;this.v+=e*a,this.x+=this.v*a}return this.x}get rest(){return Math.abs(this.x-this.to)<.002&&Math.abs(this.v)<.002}},c2=[420,34],Td=[240,17],o2=[110,19],v2=(l,t=Td)=>new Bf(l,t[0],t[1]),V0=class{constructor(){this.pts=[]}push(t,u,a){for(this.pts.push({x:t,y:u,t:a});this.pts.length>6;)this.pts.shift()}reset(){this.pts=[]}vel(){let t=this.pts;if(t.length<2)return{x:0,y:0};let u=t[t.length-1],a=t[0];for(let e of t)if(u.t-e.t<=.08){a=e;break}let n=Math.max(.016,u.t-a.t);return{x:(u.x-a.x)/n,y:(u.y-a.y)/n}}},m2=l=>l*.16,Ed=(l,t,u)=>Math.max(t,Math.min(u,l)),y2=(l,t=2)=>l.toFixed(t),d2=(l,t,u)=>l+(t-l)*u,h2=(l,t,u,a=.35)=>l<t?t-(t-l)*a/(1+(t-l)*.02):l>u?u+(l-u)*a/(1+(l-u)*.02):l;function g2(l){let t=Ed(l,0,1.4);return`0 ${(.4+t*7).toFixed(2)}px ${(1+t*16).toFixed(2)}px rgba(0,0,0,${(.28+t*.3).toFixed(3)}), 0 ${(.3+t*1.2).toFixed(2)}px ${(.8+t*2.4).toFixed(2)}px rgba(0,0,0,${(.45-t*.2).toFixed(3)}), inset 0 .75px 0 rgba(255,255,255,${(.05+t*.05).toFixed(3)})`}W7.css(`
.dm10 > .g7-ghost { z-index: 300; }
.dm10 { isolation: isolate; background: radial-gradient(130% 100% at 28% -10%, #202020 0%, #141414 45%, #0c0c0c 100%); }
.dm10 .sf { position: absolute; border-radius: 6px; background: linear-gradient(180deg, #2a2a2a, #222); }
.dm10 .sf.lt { background: linear-gradient(180deg, #f2f2f2, #dcdcdc); color: #111; }
.dm10 .tx1 { font-size: 6.8px; font-weight: 600; color: #ededed; white-space: nowrap; letter-spacing: .1px; }
.dm10 .tx2 { font-size: 5.6px; color: #a0a0a0; white-space: nowrap; }
.dm10 .tx3 { font-size: 5.2px; color: #8a8a8a; white-space: nowrap; font-variant-numeric: tabular-nums; }
.dm10 .ltx .tx1, .dm10 .tx1.dk { color: #151515; }
.dm10 .ltx .tx2, .dm10 .tx2.dk { color: #5e5e5e; }
.dm10 .ltx .tx3, .dm10 .tx3.dk { color: #707070; }
.dm10 .cap {position: absolute; left: 0; right: 0; bottom: 7px; text-align: center; font-size: 5.6px; letter-spacing: .6px; color: #6e6e6e; text-transform: uppercase; }
`);var T2={react:s2,"react/jsx-runtime":S2,"../kit/w7":Q0,"../kit/dim":Z0};return Nd(E2);})();
/*! Bundled license information:

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-client.production.js:
  (**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
const builders = {};
const require = id => DawnRuntime.modules[id];
// @card buildCardStack
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildCardStack = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 07·01 Card Stack 叠层 — Depth. A deck receding into the card: each card further back sits lower, smaller and
   darker, with a shorter shadow. Drag the top card: it tilts toward the way it's going (and turns a little in
   3D). Let go gently and it springs home; throw it and it keeps the speed of your throw, then slips in at the
   back while the deck steps forward one card at a time. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const CW = 54, CH = 70, CX = (W - CW) / 2, CY = 22;
const ICONS = ['bolt', 'heart', 'star', 'cloud', 'bell'];
const NAMES = [
    ['Workout', '健身', '32 songs', '32 首'], ['Liked', '我喜欢', '214 songs', '214 首'], ['Top 50', '热门 50', 'Updated today', '今日更新'],
    ['Rainy day', '雨天', '18 songs', '18 首'], ['Wake up', '起床', '12 songs', '12 首'],
];
W7.css(`
.cs10 .stk { position: absolute; inset: 0; perspective: 240px; perspective-origin: 50% 20%; }
.cs10 .cd { position: absolute; left: ${CX}px; top: ${CY}px; width: ${CW}px; height: ${CH}px; border-radius: 7px; will-change: transform;
  background: linear-gradient(165deg, #363636, #222); color: #dedede; }
.cs10 .cd .ic { position: absolute; left: 7px; top: 8px; width: 22px; height: 22px; border-radius: 6px; background: #464646; display: grid; place-items: center; }
.cs10 .cd .tt { position: absolute; left: 7px; right: 5px; bottom: 7px; display: grid; gap: 1.5px; }
`);
function CardStack({ c }) {
    (0, w7_1.useLang)();
    const els = (0, react_1.useRef)([]);
    (0, w7_1.useEngine)(c, () => {
        const N = ICONS.length;
        let order = ICONS.map((_, i) => i); // order[0] is on top
        const cs = ICONS.map((_, i) => ({ lv: (0, dim_1.spring)(i, dim_1.SOFT), x: (0, dim_1.spring)(0, dim_1.SNAP), y: (0, dim_1.spring)(0, dim_1.SNAP), r: (0, dim_1.spring)(0, dim_1.SNAP), op: (0, dim_1.spring)(1, dim_1.SOFT),
            fly: null, due: 0, to: i }));
        let drag = null;
        const tr = new dim_1.Track();
        const restack = () => order.forEach((id, i) => { cs[id].to = i; cs[id].due = c.now + i * 0.05; }); // the deck steps up card by card
        const onTop = (p) => p.x > CX - 4 && p.x < CX + CW + 4 && p.y > CY - 4 && p.y < CY + CH + 4;
        c.h.down = p => { if (!onTop(p))
            return; const id = order[0]; if (cs[id].fly)
            return; drag = { id, p0: { x: p.x - cs[id].x.x, y: p.y - cs[id].y.x } }; tr.reset(); tr.push(p.x, p.y, c.now); };
        c.h.move = p => {
            if (!drag)
                return;
            const k = cs[drag.id];
            k.x.snap(p.x - drag.p0.x);
            k.y.snap(p.y - drag.p0.y);
            k.r.snap(k.x.x * 0.16);
            tr.push(p.x, p.y, c.now);
        };
        c.h.up = () => {
            if (!drag)
                return;
            const k = cs[drag.id], v = tr.vel();
            if (Math.abs(k.x.x) > 38 || Math.abs(v.x) > 380) { // thrown: keep the throw's speed
                const dir = Math.sign(k.x.x || v.x);
                k.fly = { vx: dir * Math.max(Math.abs(v.x), 420), vy: v.y * 0.6, vr: dir * 260 };
            }
            else {
                k.x.set(0);
                k.y.set(0);
                k.r.set(0);
            } // not far enough: home on a spring
            drag = null;
        };
        c.frame = dt => {
            for (const id of ICONS.keys()) {
                const k = cs[id];
                if (k.due && c.now >= k.due) {
                    k.lv.set(k.to);
                    k.due = 0;
                }
                if (k.fly) {
                    k.x.snap(k.x.x + k.fly.vx * dt);
                    k.y.snap(k.y.x + k.fly.vy * dt);
                    k.r.snap(k.r.x + k.fly.vr * dt);
                    k.fly.vx *= 1 - dt * 0.6;
                    k.op.snap((0, dim_1.clamp)(1 - (Math.abs(k.x.x) - 60) / 50, 0, 1));
                    if (Math.abs(k.x.x) > 120) { // gone: it comes in again at the back
                        k.fly = null;
                        k.x.snap(0);
                        k.y.snap(0);
                        k.r.snap(0);
                        k.lv.snap(N);
                        k.op.snap(0);
                        k.op.set(1);
                        order = [...order.slice(1), id];
                        restack();
                    }
                }
                else if (!(drag && drag.id === id)) {
                    k.x.step(dt);
                    k.y.step(dt);
                    k.r.step(dt);
                }
                k.lv.step(dt);
                k.op.step(dt);
                const el = els.current[id];
                if (!el)
                    continue;
                const L = Math.max(0, k.lv.x), held = drag?.id === id || !!k.fly;
                el.style.transform = `translate3d(${k.x.x.toFixed(2)}px, ${(k.y.x - L * 6).toFixed(2)}px, ${(-L * 18 + (held ? 10 : 0)).toFixed(1)}px)`
                    + ` rotateZ(${k.r.x.toFixed(2)}deg) rotateY(${(0, dim_1.clamp)(k.x.x * 0.25, -30, 30).toFixed(2)}deg)`;
                el.style.zIndex = String(held ? 100 : 50 - Math.round(L * 10));
                el.style.opacity = (k.op.x * (0, dim_1.clamp)(1.25 - L * 0.22, 0, 1)).toFixed(3);
                el.style.filter = `brightness(${(1 - L * 0.13).toFixed(3)})`;
                el.style.boxShadow = (0, dim_1.elev)(held ? 0.9 : 0.55 - L * 0.13);
            }
        };
        c.demo(async (g) => {
            const top = () => [CX + CW / 2, CY + CH / 2];
            const toss = async (dx, ms) => {
                await g.to(top(), undefined, 450);
                await g.down();
                await g.drag([[top()[0] + dx * 0.35, top()[1] - 3], [top()[0] + dx, top()[1] - 6]], ms);
                await g.up();
            };
            await g.wait(800);
            await toss(64, 230);
            await g.wait(1000);
            await toss(-64, 210);
            await g.wait(1000);
            await toss(24, 600);
            await g.wait(1100); // a gentle pull: it springs home
            await toss(70, 200);
            await g.wait(1200);
            await g.to(W * 0.5, H - 4, 600);
            await g.wait(600);
        });
    });
    return ((0, jsx_runtime_1.jsx)("div", { className: "stk", children: ICONS.map((ic, i) => ((0, jsx_runtime_1.jsxs)("div", { ref: el => { els.current[i] = el; }, className: "cd", children: [(0, jsx_runtime_1.jsx)("span", { className: "ic", dangerouslySetInnerHTML: { __html: icon(ic, 12, { sw: 1.9 }) } }), (0, jsx_runtime_1.jsxs)("span", { className: "tt", children: [(0, jsx_runtime_1.jsx)("span", { className: "tx1", children: L(NAMES[i][0], NAMES[i][1]) }), (0, jsx_runtime_1.jsx)("span", { className: "tx2", children: L(NAMES[i][2], NAMES[i][3]) })] })] }, ic))) }));
}
const buildCardStack = (s) => (0, w7_1.mount)(s, W, H, 'cs10 dm10', CardStack);
exports.buildCardStack = buildCardStack;
builders.buildCardStack = exports.buildCardStack;
}
// @card buildFocusPull
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildFocusPull = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 07·02 Focus Pull 景深 — Depth. Three planes hang at different depths. Moving over the card turns the whole
   scene a few degrees, so nearer planes slide further than far ones (parallax). Tap a plane and focus racks to
   it like a lens: the focus distance travels through the space, so a plane in between sharpens and softens again
   on the way, and the distance scale underneath follows. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const PL = [
    { x: 12, y: 12, w: 84, h: 58, z: -40 }, // far
    { x: 42, y: 30, w: 64, h: 44, z: -8 }, // middle
    { x: 76, y: 48, w: 52, h: 38, z: 24 }, // near
];
const SX = 38, SW = 74, SY = 104;
W7.css(`
.fp10 .pv { position: absolute; inset: 0; perspective: 260px; perspective-origin: 50% 40%; }
.fp10 .scn { position: absolute; inset: 0; transform-style: preserve-3d; will-change: transform; }
.fp10 .pl { position: absolute; border-radius: 6px; overflow: hidden; will-change: filter, transform; }
.fp10 .p0 { background: linear-gradient(180deg, #3a3a3a 0%, #262626 62%, #1c1c1c 62%, #202020 100%); }
.fp10 .p0 .sun { position: absolute; left: 54px; top: 12px; width: 15px; height: 15px; border-radius: 50%; background: radial-gradient(circle at 40% 35%, #f4f4f4, #bdbdbd); }
.fp10 .p0 .hl { position: absolute; left: 0; right: 0; top: 36px; height: .75px; background: #555; }
.fp10 .p1 { background: linear-gradient(170deg, #303030, #232323); }
.fp10 .p1 .tt { position: absolute; left: 7px; top: 25px; display: grid; gap: 1.5px; }
.fp10 .p1 .ph { position: absolute; left: 7px; top: 7px; width: 20px; height: 14px; border-radius: 2.5px; background: #474747; }
.fp10 .p2 { background: linear-gradient(170deg, #f3f3f3, #d6d6d6); color: #151515; display: grid; place-items: center; }
.fp10 .sc9 { position: absolute; left: ${SX}px; top: ${SY}px; width: ${SW}px; height: .75px; background: #3c3c3c; }
.fp10 .tk { position: absolute; top: ${SY - 2}px; width: .75px; height: 4px; background: #5a5a5a; }
.fp10 .tl { position: absolute; top: ${SY + 4}px; font-size: 5.2px; color: #6e6e6e; transform: translateX(-50%); letter-spacing: .3px; }
.fp10 .nd { position: absolute; top: ${SY - 4}px; width: 1.5px; height: 8px; margin-left: -.75px; border-radius: 1px; background: #f0f0f0; will-change: transform; }
`);
function FocusPull({ c }) {
    (0, w7_1.useLang)();
    const scn = (0, react_1.useRef)(null);
    const pls = (0, react_1.useRef)([]);
    const nd = (0, react_1.useRef)(null);
    (0, w7_1.useEngine)(c, () => {
        const f = new dim_1.Spring(2, 70, 15); // focus distance, as a plane index (0 far … 2 near)
        const rx = (0, dim_1.spring)(0, [90, 16]), ry = (0, dim_1.spring)(0, [90, 16]);
        let seen = -10;
        const aim = (p) => { seen = c.now; ry.set((0, dim_1.clamp)((p.x - W / 2) / (W / 2), -1, 1) * 11); rx.set(-(0, dim_1.clamp)((p.y - H / 2) / (H / 2), -1, 1) * 8); };
        const hit = (p) => { for (let i = PL.length - 1; i >= 0; i--) {
            const el = pls.current[i];
            if (el && c.at(p, `.pl[data-i="${i}"]`))
                return i;
        } return -1; };
        c.h.hover = aim;
        c.h.move = aim;
        c.h.down = p => { aim(p); const i = hit(p); if (i >= 0)
            f.set(i); };
        c.h.leave = () => { seen = -10; };
        c.frame = dt => {
            if (c.now - seen > 1.5) {
                ry.set(Math.sin(c.now * 0.45) * 4);
                rx.set(Math.cos(c.now * 0.37) * 2.5);
            } // resting: a slow drift
            rx.step(dt);
            ry.step(dt);
            f.step(dt);
            if (scn.current)
                scn.current.style.transform = `rotateX(${rx.x.toFixed(3)}deg) rotateY(${ry.x.toFixed(3)}deg)`;
            PL.forEach((q, i) => {
                const el = pls.current[i];
                if (!el)
                    return;
                const d = Math.abs(i - f.x);
                el.style.filter = `blur(${Math.min(2.4, d * 1.5).toFixed(2)}px) brightness(${(1 - Math.min(0.45, d * 0.22)).toFixed(3)})`;
                el.style.boxShadow = (0, dim_1.elev)(0.2 + i * 0.25);
            });
            if (nd.current)
                nd.current.style.transform = `translateX(${(SX + (f.x / 2) * SW).toFixed(2)}px)`;
        };
        c.demo(async (g) => {
            f.snap(2);
            await g.wait(500);
            await g.to(40, 30, 900);
            await g.to(110, 70, 1100);
            await g.wait(300);
            await g.tap(30, 24);
            await g.wait(1900); // rack to the far plane: the middle one passes through focus
            await g.tap(60, 66);
            await g.wait(1500);
            await g.tap(112, 80);
            await g.wait(1700);
            await g.to(W * 0.5, H - 3, 700);
            await g.wait(600);
        });
    });
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("div", { className: "pv", children: (0, jsx_runtime_1.jsx)("div", { ref: scn, className: "scn", children: PL.map((q, i) => ((0, jsx_runtime_1.jsxs)("div", { "data-i": i, ref: el => { pls.current[i] = el; }, className: `pl p${i}`, style: { left: q.x, top: q.y, width: q.w, height: q.h, transform: `translateZ(${q.z}px)` }, children: [i === 0 && (0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("span", { className: "sun" }), (0, jsx_runtime_1.jsx)("span", { className: "hl" })] }), i === 1 && (0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("span", { className: "ph" }), (0, jsx_runtime_1.jsxs)("span", { className: "tt", children: [(0, jsx_runtime_1.jsx)("span", { className: "tx1", children: L('Morning in Kyoto', '京都的清晨') }), (0, jsx_runtime_1.jsx)("span", { className: "tx2", children: L('Mia · 3 min read', 'Mia · 阅读 3 分钟') })] })] }), i === 2 && (0, jsx_runtime_1.jsx)("span", { dangerouslySetInnerHTML: { __html: icon('play', 13, { sw: 1.8 }) }, style: { display: 'flex' } })] }, i))) }) }), (0, jsx_runtime_1.jsx)("span", { className: "sc9" }), ['∞', '3 m', '1 m'].map((t, i) => (0, jsx_runtime_1.jsxs)(react_1.default.Fragment, { children: [(0, jsx_runtime_1.jsx)("span", { className: "tk", style: { left: SX + (i / 2) * SW } }), (0, jsx_runtime_1.jsx)("span", { className: "tl", style: { left: SX + (i / 2) * SW }, children: t })] }, t)), (0, jsx_runtime_1.jsx)("span", { ref: nd, className: "nd", style: { left: 0 } })] }));
}
const buildFocusPull = (s) => (0, w7_1.mount)(s, W, H, 'fp10 dm10', FocusPull);
exports.buildFocusPull = buildFocusPull;
builders.buildFocusPull = exports.buildFocusPull;
}
// @card buildTiltCard
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildTiltCard = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 07·03 Tilt Card 倾斜卡 — Depth. A card that leans toward the pointer as if pressed by it. Its parts sit at
   different heights above the face (chip low, mark high), so they slide against each other as it turns, and a
   glare follows the pointer across the surface. Press and the whole card sinks into the table; let go and it
   springs back up. The shadow on the table moves opposite the tilt, from the set's one light. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const CW = 92, CH = 58, CX = (W - CW) / 2, CY = (H - CH) / 2 - 3;
W7.css(`
.tc10 .pv { position: absolute; inset: 0; perspective: 240px; }
.tc10 .cd { position: absolute; left: ${CX}px; top: ${CY}px; width: ${CW}px; height: ${CH}px; border-radius: 7px; transform-style: preserve-3d; will-change: transform;
  background: linear-gradient(150deg, #3c3c3c, #252525 55%, #1c1c1c); box-shadow: inset 0 .75px 0 rgba(255,255,255,.09); }
.tc10 .ly { position: absolute; will-change: transform; }
.tc10 .chp { left: 10px; top: 17px; width: 14px; height: 11px; border-radius: 2.5px; background: linear-gradient(135deg, #e4e4e4, #8c8c8c);
  box-shadow: inset 0 0 0 .5px rgba(0,0,0,.35); }
.tc10 .chp i { position: absolute; left: 0; right: 0; top: 50%; height: .5px; background: rgba(0,0,0,.35); }
.tc10 .mk { right: 9px; top: 8px; color: #ededed; display: flex; }
.tc10 .nm { left: 10px; right: 10px; bottom: 8px; display: grid; gap: 2.5px; }
.tc10 .nm .no { font-size: 6.8px; letter-spacing: .7px; white-space: nowrap; color: #e6e6e6; font-variant-numeric: tabular-nums; }
.tc10 .nm .rw3 { display: flex; justify-content: space-between; font-size: 4.8px; letter-spacing: .6px; color: #a0a0a0; text-transform: uppercase; }
.tc10 .gl { position: absolute; inset: 0; border-radius: 7px; pointer-events: none; }
.tc10 .shd { position: absolute; left: ${CX + 8}px; top: ${CY + 8}px; width: ${CW - 16}px; height: ${CH - 10}px; border-radius: 12px;
  background: rgba(0,0,0,.75); filter: blur(7px); will-change: transform, opacity; }
`);
function TiltCard({ c }) {
    (0, w7_1.useLang)();
    const cd = (0, react_1.useRef)(null), gl = (0, react_1.useRef)(null), sd = (0, react_1.useRef)(null);
    const lys = (0, react_1.useRef)([]);
    (0, w7_1.useEngine)(c, () => {
        const rx = (0, dim_1.spring)(0, [170, 13]), ry = (0, dim_1.spring)(0, [170, 13]), z = (0, dim_1.spring)(0, [380, 15]);
        const gx = (0, dim_1.spring)(50, [200, 24]), gy = (0, dim_1.spring)(30, [200, 24]), gi = (0, dim_1.spring)(0, [160, 22]);
        let at = null, held = false;
        const near = (p) => p.x > CX - 18 && p.x < CX + CW + 18 && p.y > CY - 18 && p.y < CY + CH + 18;
        const look = (p) => { at = near(p) ? p : null; };
        c.h.hover = look;
        c.h.move = look;
        c.h.leave = () => { at = null; };
        c.h.down = p => { look(p); if (at) {
            held = true;
            z.set(-1);
        } };
        c.h.up = () => { if (!held)
            return; held = false; z.set(0); z.v = 9; }; // let go: it springs back up past rest
        c.frame = dt => {
            if (at) {
                const u = (0, dim_1.clamp)((at.x - CX) / CW * 2 - 1, -1.2, 1.2), v = (0, dim_1.clamp)((at.y - CY) / CH * 2 - 1, -1.2, 1.2);
                ry.set(u * 17);
                rx.set(-v * 17); // the side under the pointer goes down
                gx.set((at.x - CX) / CW * 100);
                gy.set((at.y - CY) / CH * 100);
                gi.set(1);
            }
            else {
                const t = c.now * 0.7; // at rest it drifts a little
                ry.set(Math.sin(t) * 5);
                rx.set(Math.cos(t * 0.8) * 3.5);
                gi.set(0.25);
                gx.set(30 + Math.sin(t) * 20);
                gy.set(20);
            }
            [rx, ry, z, gx, gy, gi].forEach(s => s.step(dt));
            const zz = z.x * 9;
            if (cd.current)
                cd.current.style.transform = `translateZ(${(0, dim_1.f)(zz)}px) rotateX(${(0, dim_1.f)(rx.x)}deg) rotateY(${(0, dim_1.f)(ry.x)}deg)`;
            [3, 7, 12].forEach((h, i) => { const el = lys.current[i]; if (el)
                el.style.transform = `translateZ(${h}px)`; });
            if (gl.current)
                gl.current.style.background = `radial-gradient(70% 90% at ${(0, dim_1.f)(gx.x)}% ${(0, dim_1.f)(gy.x)}%, rgba(255,255,255,${(0, dim_1.f)(0.05 + gi.x * 0.11, 3)}), rgba(255,255,255,0) 70%)`;
            if (sd.current) {
                const lift = 1 + z.x * 0.8; // sunk: the shadow tucks in under it
                sd.current.style.transform = `translate(${(0, dim_1.f)(-ry.x * 0.35 + 3)}px, ${(0, dim_1.f)(rx.x * 0.3 + 5 * lift)}px) scale(${(0, dim_1.f)(0.95 + 0.06 * lift, 3)})`;
                sd.current.style.opacity = (0, dim_1.f)(0.5 + 0.25 * lift, 3);
            }
        };
        c.demo(async (g) => {
            const cx = CX + CW / 2, cy = CY + CH / 2;
            await g.wait(900);
            await g.to(cx + 30, cy - 18, 700);
            await g.path(u => [cx + Math.cos(u * Math.PI * 2 - 0.55) * 36, cy + Math.sin(u * Math.PI * 2 - 0.55) * 22], 2600, u => u);
            await g.to(cx, cy, 500);
            await g.wait(200);
            await g.down();
            await g.wait(500);
            await g.up();
            await g.wait(700);
            await g.to(cx - 34, cy + 20, 600);
            await g.wait(400);
            await g.down();
            await g.wait(300);
            await g.up();
            await g.wait(600);
            await g.to(W * 0.5, H - 3, 700);
            await g.wait(1200);
        });
    });
    return ((0, jsx_runtime_1.jsxs)("div", { className: "pv", children: [(0, jsx_runtime_1.jsx)("div", { ref: sd, className: "shd" }), (0, jsx_runtime_1.jsxs)("div", { ref: cd, className: "cd", children: [(0, jsx_runtime_1.jsx)("div", { ref: el => { lys.current[0] = el; }, className: "ly chp", children: (0, jsx_runtime_1.jsx)("i", {}) }), (0, jsx_runtime_1.jsxs)("div", { ref: el => { lys.current[1] = el; }, className: "ly nm", children: [(0, jsx_runtime_1.jsx)("span", { className: "no", children: "\u2022\u2022\u2022\u2022 \u2022\u2022\u2022\u2022 \u2022\u2022\u2022\u2022 4821" }), (0, jsx_runtime_1.jsxs)("span", { className: "rw3", children: [(0, jsx_runtime_1.jsx)("span", { children: "Mia Chen" }), (0, jsx_runtime_1.jsx)("span", { children: "09 / 29" })] })] }), (0, jsx_runtime_1.jsx)("div", { ref: el => { lys.current[2] = el; }, className: "ly mk", dangerouslySetInnerHTML: { __html: icon('star', 13, { sw: 1.7 }) } }), (0, jsx_runtime_1.jsx)("div", { ref: gl, className: "gl" })] })] }));
}
const buildTiltCard = (s) => (0, w7_1.mount)(s, W, H, 'tc10 dm10', TiltCard);
exports.buildTiltCard = buildTiltCard;
builders.buildTiltCard = exports.buildTiltCard;
}
// @card buildFlipCard
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildFlipCard = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 07·04 Flip Card 翻转 — Depth. A card with two faces. Tap and it turns over; drag sideways and it turns with
   your finger, and when you let go the speed of the drag decides which face lands. While it's on edge it lifts
   off the table (the shadow spreads), and each face darkens as it turns away from the light, so the turn reads
   as a solid object rather than a squash. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const CW = 62, CH = 82, CX = (W - CW) / 2, CY = (H - CH) / 2 - 2;
const KV = [
    [['Artist', '艺人'], ['Lumen', 'Lumen']], [['Album', '专辑'], ['Afterglow', '余晖']], [['Year', '年份'], ['2024', '2024']], [['Length', '时长'], ['3:42', '3:42']],
];
W7.css(`
.fl10 .pv { position: absolute; inset: 0; perspective: 260px; }
.fl10 .cd { position: absolute; left: ${CX}px; top: ${CY}px; width: ${CW}px; height: ${CH}px; transform-style: preserve-3d; will-change: transform; }
.fl10 .fc { position: absolute; inset: 0; border-radius: 7px; backface-visibility: hidden; overflow: hidden; will-change: filter; }
.fl10 .fr { background: linear-gradient(160deg, #3a3a3a, #202020); }
.fl10 .fr .art { position: absolute; left: 7px; right: 7px; top: 7px; height: 46px; border-radius: 4px; background: linear-gradient(140deg, #555, #2c2c2c);
  display: grid; place-items: center; color: #f0f0f0; }
.fl10 .fr .tt { position: absolute; left: 8px; right: 6px; top: 58px; display: grid; gap: 1.5px; }
.fl10 .bk { transform: rotateY(180deg); background: linear-gradient(160deg, #f0f0f0, #d6d6d6); }
.fl10 .bk .hd3 { position: absolute; left: 8px; top: 8px; }
.fl10 .bk .kv { position: absolute; left: 8px; right: 8px; display: flex; justify-content: space-between; }
.fl10 .bk b { position: absolute; left: 8px; bottom: 8px; height: 10px; padding: 0 6px; border-radius: 5px; background: #222; color: #f0f0f0; font-size: 5.2px; font-weight: 600; line-height: 10px; }
.fl10 .sh { position: absolute; inset: 0; border-radius: 7px; pointer-events: none; }
.fl10 .shd { position: absolute; left: ${CX + 4}px; top: ${CY + 6}px; width: ${CW - 8}px; height: ${CH - 6}px; border-radius: 8px; will-change: transform, box-shadow; }
`);
function FlipCard({ c }) {
    (0, w7_1.useLang)();
    const cd = (0, react_1.useRef)(null), sd = (0, react_1.useRef)(null);
    const fr = (0, react_1.useRef)(null), bk = (0, react_1.useRef)(null), sh = (0, react_1.useRef)(null);
    (0, w7_1.useEngine)(c, () => {
        const a = (0, dim_1.spring)(0, [150, 15]); // degrees around the vertical axis
        let base = 0, grab = null;
        const tr = new dim_1.Track();
        const onCard = (p) => p.x > CX - 6 && p.x < CX + CW + 6 && p.y > CY - 6 && p.y < CY + CH + 6;
        c.h.down = p => { if (!onCard(p))
            return; grab = { x0: p.x, a0: a.x, moved: false }; tr.reset(); tr.push(p.x, 0, c.now); };
        c.h.move = p => {
            if (!grab)
                return;
            if (Math.abs(p.x - grab.x0) > 3)
                grab.moved = true;
            if (grab.moved)
                a.snap(grab.a0 + (p.x - grab.x0) * 1.7);
            tr.push(p.x, 0, c.now);
        };
        c.h.up = () => {
            if (!grab)
                return;
            if (!grab.moved) {
                base += 180;
                a.set(base);
            } // a tap turns it over
            else {
                const v = tr.vel().x * 1.7, aim = a.x + (0, dim_1.project)(v);
                base = (0, dim_1.clamp)(Math.round(aim / 180) * 180, base - 180, base + 180); // at most one turn per throw
                a.v = v;
                a.set(base);
            }
            grab = null;
        };
        c.frame = dt => {
            if (!grab?.moved)
                a.step(dt);
            const r = a.x * Math.PI / 180, edge = Math.abs(Math.sin(r)); // 1 when it stands on edge
            const lift = edge * 16 + (grab ? 4 : 0);
            if (cd.current)
                cd.current.style.transform = `translateZ(${(0, dim_1.f)(lift)}px) rotateY(${(0, dim_1.f)(a.x)}deg)`;
            // one light, up and to the left: a face is brightest flat on, darker as it turns
            const lit = 0.55 + 0.45 * Math.abs(Math.cos(r)) + Math.sin(r) * 0.12;
            if (fr.current)
                fr.current.style.filter = `brightness(${(0, dim_1.f)(lit, 3)})`;
            if (bk.current)
                bk.current.style.filter = `brightness(${(0, dim_1.f)(lit, 3)})`;
            if (sh.current)
                sh.current.style.background = `linear-gradient(${Math.sin(r) > 0 ? 90 : 270}deg, rgba(255,255,255,${(0, dim_1.f)(edge * 0.14, 3)}), rgba(255,255,255,0) 60%)`;
            if (sd.current) {
                sd.current.style.transform = `translate(${(0, dim_1.f)(edge * 4)}px, ${(0, dim_1.f)(edge * 6)}px) scaleX(${(0, dim_1.f)(Math.max(0.08, Math.abs(Math.cos(r))), 3)})`;
                sd.current.style.boxShadow = (0, dim_1.elev)(0.45 + edge * 0.7);
            }
        };
        c.demo(async (g) => {
            const cx = CX + CW / 2, cy = CY + CH / 2;
            if (Math.round(base / 180) % 2) {
                base += 180;
                a.set(base);
            }
            await g.wait(900);
            await g.tap(cx, cy);
            await g.wait(1300);
            await g.tap(cx, cy);
            await g.wait(1300);
            await g.to(cx - 10, cy + 10, 400);
            await g.down();
            await g.drag([[cx + 18, cy + 10]], 900);
            await g.wait(150);
            await g.up();
            await g.wait(1000); // half way, slowly: it falls back
            await g.to(cx + 14, cy + 6, 400);
            await g.down();
            await g.drag([[cx - 12, cy + 6]], 140);
            await g.up();
            await g.wait(1300); // a flick: over it goes
            await g.to(cx - 12, cy + 6, 400);
            await g.down();
            await g.drag([[cx + 14, cy + 6]], 140);
            await g.up();
            await g.wait(1300);
            await g.to(W * 0.5, H - 3, 600);
            await g.wait(600);
        });
    });
    return ((0, jsx_runtime_1.jsxs)("div", { className: "pv", children: [(0, jsx_runtime_1.jsx)("div", { ref: sd, className: "shd" }), (0, jsx_runtime_1.jsxs)("div", { ref: cd, className: "cd", children: [(0, jsx_runtime_1.jsxs)("div", { ref: fr, className: "fc fr", children: [(0, jsx_runtime_1.jsx)("div", { className: "art", dangerouslySetInnerHTML: { __html: icon('play', 16, { sw: 1.8 }) } }), (0, jsx_runtime_1.jsxs)("span", { className: "tt", children: [(0, jsx_runtime_1.jsx)("span", { className: "tx1", children: "Night Drive" }), (0, jsx_runtime_1.jsx)("span", { className: "tx2", children: "Lumen \u00B7 3:42" })] })] }), (0, jsx_runtime_1.jsxs)("div", { ref: bk, className: "fc bk", children: [(0, jsx_runtime_1.jsx)("span", { className: "hd3 tx1 dk", children: "Night Drive" }), KV.map(([k, v], j) => (0, jsx_runtime_1.jsxs)("span", { className: "kv", style: { top: 22 + j * 9 }, children: [(0, jsx_runtime_1.jsx)("span", { className: "tx3 dk", children: L(k[0], k[1]) }), (0, jsx_runtime_1.jsx)("span", { className: "tx3 dk", style: { color: '#222' }, children: L(v[0], v[1]) })] }, j)), (0, jsx_runtime_1.jsx)("b", { children: L('Play', '播放') })] }), (0, jsx_runtime_1.jsx)("div", { ref: sh, className: "sh" })] })] }));
}
const buildFlipCard = (s) => (0, w7_1.mount)(s, W, H, 'fl10 dm10', FlipCard);
exports.buildFlipCard = buildFlipCard;
builders.buildFlipCard = exports.buildFlipCard;
}
// @card buildCarouselRing
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildCarouselRing = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 07·05 Carousel Ring 环形轮播 — Depth. Eight tiles stand on a ring that turns in depth. Drag and it turns with
   your finger; throw it and it spins on with the speed you gave it, slows, and comes to rest exactly facing a
   tile (where it stops is decided at release, from the throw). Tiles going round the back dim and shrink, and
   a soft pool of light sits under the one in front. A wheel or trackpad turns it one tile at a time. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const N = 8, STEP = 360 / N, TW = 36, TH = 50, R = 54, TX = (W - TW) / 2, TY = 26;
const ICONS = ['heart', 'star', 'bolt', 'cloud', 'bell', 'mic', 'bookmark', 'home'];
const NAMES = [['Liked', '喜欢'], ['Starred', '星标'], ['Energy', '能量'], ['Weather', '天气'], ['Alerts', '提醒'], ['Voice', '语音'], ['Saved', '收藏'], ['Home', '首页']];
W7.css(`
.cr10 .ring { position: absolute; inset: 0; perspective: 300px; perspective-origin: 50% 22%; }
.cr10 .tl { position: absolute; left: ${TX}px; top: ${TY}px; width: ${TW}px; height: ${TH}px; border-radius: 6px; will-change: transform, filter, opacity;
  background: linear-gradient(165deg, #3a3a3a, #222); display: grid; place-items: center; color: #e6e6e6; box-shadow: inset 0 .75px 0 rgba(255,255,255,.08); }
.cr10 .tl .ic { margin-top: -8px; display: flex; }
.cr10 .tl .tx2 { position: absolute; left: 0; right: 0; bottom: 6px; text-align: center; color: #bdbdbd; }
.cr10 .pool { position: absolute; left: ${W / 2 - 34}px; top: ${TY + TH + 6}px; width: 68px; height: 12px; border-radius: 50%;
  background: radial-gradient(closest-side, rgba(255,255,255,.12), rgba(255,255,255,0)); will-change: opacity; }
.cr10 .dots { position: absolute; left: 0; right: 0; top: ${TY + TH + 24}px; display: flex; justify-content: center; gap: 4px; }
.cr10 .dots i { width: 3px; height: 3px; border-radius: 50%; background: #4a4a4a; will-change: transform, background; }
`);
function CarouselRing({ c }) {
    (0, w7_1.useLang)();
    const els = (0, react_1.useRef)([]), pool = (0, react_1.useRef)(null), dots = (0, react_1.useRef)([]);
    (0, w7_1.useEngine)(c, () => {
        const a = (0, dim_1.spring)(0, [120, 17]); // the ring's turn, in degrees
        let grab = null;
        const tr = new dim_1.Track();
        const land = (to) => a.set(Math.round(to / STEP) * STEP);
        const inRing = (p) => p.y > TY - 8 && p.y < TY + TH + 14;
        c.h.down = p => { if (!inRing(p))
            return; grab = { x0: p.x, a0: a.x }; tr.reset(); tr.push(p.x, 0, c.now); };
        c.h.move = p => { if (!grab)
            return; a.snap(grab.a0 + (p.x - grab.x0) * 1.25); tr.push(p.x, 0, c.now); };
        c.h.up = () => {
            if (!grab)
                return;
            grab = null;
            const v = tr.vel().x * 1.25;
            a.v = v;
            land(a.x + (0, dim_1.project)(v) * 1.4); // it lands where the spin would carry it
        };
        c.h.wheel = dy => land(a.to - Math.sign(dy) * STEP);
        c.frame = dt => {
            if (!grab)
                a.step(dt);
            let best = -2;
            for (let i = 0; i < N; i++) {
                const th = i * STEP + a.x, r = th * Math.PI / 180, k = Math.cos(r); // k = 1 facing us, -1 at the back
                if (k > best)
                    best = k;
                const el = els.current[i];
                if (!el)
                    continue;
                el.style.transform = `translateZ(${-R}px) rotateY(${(0, dim_1.f)(th)}deg) translateZ(${R}px)`;
                el.style.zIndex = String(Math.round(k * 100) + 100);
                el.style.filter = `brightness(${(0, dim_1.f)(0.32 + 0.68 * ((k + 1) / 2) ** 1.6, 3)})`;
                el.style.opacity = (0, dim_1.f)(0.35 + 0.65 * ((k + 1) / 2), 3);
            }
            if (pool.current)
                pool.current.style.opacity = (0, dim_1.f)(best ** 6, 3);
            const idx = ((-Math.round(a.x / STEP)) % N + N) % N;
            dots.current.forEach((d, i) => { if (!d)
                return; const on = i === idx; d.style.transform = `scale(${on ? 1.35 : 1})`; d.style.background = on ? '#d8d8d8' : '#4a4a4a'; });
        };
        c.demo(async (g) => {
            const y = TY + TH / 2;
            await g.wait(900);
            await g.to(90, y, 500);
            await g.down();
            await g.drag([[58, y + 2]], 900);
            await g.wait(100);
            await g.up();
            await g.wait(1100); // a slow drag: one tile
            await g.to(60, y, 400);
            await g.down();
            await g.drag([[104, y - 2]], 160);
            await g.up();
            await g.wait(2200); // a throw: it spins on
            await g.to(98, y, 400);
            await g.down();
            await g.drag([[70, y]], 260);
            await g.up();
            await g.wait(1600);
            await g.to(W * 0.5, H - 3, 600);
            await g.wait(500);
        });
    });
    return ((0, jsx_runtime_1.jsxs)("div", { className: "ring", children: [(0, jsx_runtime_1.jsx)("div", { ref: pool, className: "pool" }), ICONS.map((ic, i) => ((0, jsx_runtime_1.jsxs)("div", { ref: el => { els.current[i] = el; }, className: "tl", children: [(0, jsx_runtime_1.jsx)("span", { className: "ic", dangerouslySetInnerHTML: { __html: icon(ic, 15, { sw: 1.7 }) } }), (0, jsx_runtime_1.jsx)("span", { className: "tx2", children: L(...NAMES[i]) })] }, ic))), (0, jsx_runtime_1.jsx)("div", { className: "dots", children: ICONS.map((ic, i) => (0, jsx_runtime_1.jsx)("i", { ref: el => { dots.current[i] = el; } }, ic)) })] }));
}
const buildCarouselRing = (s) => (0, w7_1.mount)(s, W, H, 'cr10 dm10', CarouselRing);
exports.buildCarouselRing = buildCarouselRing;
builders.buildCarouselRing = exports.buildCarouselRing;
}
// @card buildZoomInto
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildZoomInto = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 07·06 Zoom Into 景深转场 — Depth. A grid of six tiles. Tap one and it comes forward out of the grid and opens
   to fill the card, while the grid sinks back behind it and dims. Its content grows with it and new lines
   arrive once it's nearly open. Pull it down and it shrinks under your finger, following you back toward its
   place; let go far enough (or fast enough) and it lands in its slot. A tap also sends it home. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const GX = 13, GY = 15, TW = 38, TH = 42, GAP = 8;
const FULL = { x: 10, y: 9, w: 130, h: 104 };
const ICONS = ['heart', 'star', 'bolt', 'cloud', 'bell', 'mic'];
/** each tile: name, value, detail, action (en / zh) */
const INFO = [
    [['Health', '健康'], ['72 bpm', '72 次/分'], ['Resting heart rate · 9:41', '静息心率 · 9:41'], ['Details', '详情']],
    [['Reviews', '评价'], ['4.8 ★', '4.8 ★'], ['1,204 reviews this month', '本月 1,204 条评价'], ['Read', '查看']],
    [['Battery', '电池'], ['82%', '82%'], ['About 9 h left', '约可用 9 小时'], ['Settings', '设置']],
    [['Weather', '天气'], ['18°', '18°'], ['Light rain · Lisbon', '小雨 · 里斯本'], ['Forecast', '预报']],
    [['Reminders', '提醒'], ['3 today', '今天 3 项'], ['Next: call Mia at 2:00', '下一项：2:00 给 Mia 打电话'], ['Open', '打开']],
    [['Memos', '语音备忘'], ['12 notes', '12 条'], ['Last: ideas for Friday', '最近：周五的想法'], ['Record', '录音']],
];
const slot = (i) => ({ x: GX + (i % 3) * (TW + GAP), y: GY + Math.floor(i / 3) * (TH + GAP), w: TW, h: TH });
W7.css(`
.zi10 .gr10 { position: absolute; inset: 0; transform-origin: 75px 61px; will-change: transform, filter; }
.zi10 .tl { position: absolute; left: 0; top: 0; overflow: hidden; background: linear-gradient(165deg, #363636, #222); color: #e8e8e8; will-change: left, top, width, height; }
.zi10 .tl .ic { position: absolute; left: 50%; top: 50%; display: flex; will-change: transform; }
.zi10 .tl .nm3 { position: absolute; left: 0; right: 0; bottom: 6px; text-align: center; font-size: 5.4px; color: #b8b8b8; will-change: opacity; }
.zi10 .tl .op { position: absolute; left: 12px; will-change: opacity, transform; white-space: nowrap; }
.zi10 .tl .op.t0 { left: 42px; top: 19px; }
.zi10 .tl .op.t1 { top: 44px; font-size: 18px; font-weight: 700; color: #f4f4f4; letter-spacing: -.3px; }
.zi10 .tl .op.t2 { top: 68px; }
.zi10 .tl .op.t3 { bottom: 11px; height: 13px; padding: 0 8px; border-radius: 6.5px; background: #e6e6e6; color: #151515; font-size: 5.8px; font-weight: 600; line-height: 13px; }
.zi10 .ghost { position: absolute; border-radius: 6px; background: #171717; box-shadow: inset 0 0 0 .5px #262626; }
`);
function ZoomInto({ c }) {
    (0, w7_1.useLang)();
    const grid = (0, react_1.useRef)(null), els = (0, react_1.useRef)([]);
    const ics = (0, react_1.useRef)([]), nms = (0, react_1.useRef)([]), lns = (0, react_1.useRef)(ICONS.map(() => []));
    (0, w7_1.useEngine)(c, () => {
        const t = ICONS.map(() => (0, dim_1.spring)(0, [190, 21])); // 0 in its slot, 1 open
        const pull = (0, dim_1.spring)(0, [260, 24]);
        let open = -1, press = null;
        const tr = new dim_1.Track();
        const close = () => { if (open >= 0) {
            t[open].set(0);
            open = -1;
        } pull.set(0); };
        c.h.down = p => { press = { p, moved: false }; tr.reset(); tr.push(0, p.y, c.now); };
        c.h.move = p => {
            if (!press)
                return;
            if (Math.hypot(p.x - press.p.x, p.y - press.p.y) > 4)
                press.moved = true;
            if (open >= 0 && press.moved)
                pull.snap(Math.max(0, p.y - press.p.y));
            tr.push(0, p.y, c.now);
        };
        c.h.up = p => {
            if (!press)
                return;
            const moved = press.moved;
            press = null;
            if (open >= 0) {
                if (!moved || pull.x > 26 || tr.vel().y > 260)
                    close();
                else
                    pull.set(0);
                return;
            }
            if (moved)
                return;
            const i = ICONS.findIndex((_, k) => { const s = slot(k); return p.x >= s.x && p.x <= s.x + s.w && p.y >= s.y && p.y <= s.y + s.h; });
            if (i >= 0) {
                open = i;
                t[i].set(1);
            }
        };
        c.frame = dt => {
            if (!(press?.moved && open >= 0))
                pull.step(dt);
            t.forEach(s => s.step(dt));
            const pq = (i) => t[i].x * (1 - (open === i ? (0, dim_1.clamp)(pull.x / 90, 0, 0.6) : 0)); // pulled down: it shrinks toward its slot
            const deep = Math.max(0, ...t.map((_, i) => (0, dim_1.clamp)(pq(i), 0, 1)));
            t.forEach((s, i) => {
                const k = s.x, el = els.current[i];
                if (!el)
                    return;
                const sl = slot(i), q = pq(i);
                const rec = deep * (1 - (0, dim_1.clamp)(q, 0, 1)), sc = 1 - rec * 0.07; // the tiles left behind sink back with the grid
                const w = (0, dim_1.mix)(sl.w, FULL.w, q) * sc, h = (0, dim_1.mix)(sl.h, FULL.h, q) * sc;
                const x = 75 + ((0, dim_1.mix)(sl.x, FULL.x, q) - 75) * sc, y = 61 + ((0, dim_1.mix)(sl.y, FULL.y, q) - 61) * sc + (open === i ? pull.x * 0.55 : 0);
                el.style.left = `${(0, dim_1.f)(x)}px`;
                el.style.top = `${(0, dim_1.f)(y)}px`;
                el.style.width = `${(0, dim_1.f)(w)}px`;
                el.style.height = `${(0, dim_1.f)(h)}px`;
                el.style.filter = rec > 0.002 ? `brightness(${(0, dim_1.f)(1 - rec * 0.55, 3)})` : '';
                el.style.borderRadius = `${(0, dim_1.f)((0, dim_1.mix)(6, 11, (0, dim_1.clamp)(q, 0, 1)))}px`;
                el.style.boxShadow = (0, dim_1.elev)(0.15 + (0, dim_1.clamp)(k, 0, 1.2) * 0.9);
                el.style.zIndex = String(k > 0.005 ? 20 + Math.round(k * 10) : 1);
                const ic = ics.current[i];
                if (ic)
                    ic.style.transform = `translate(-50%, -50%) translate(${(0, dim_1.f)(-(w / 2 - 24) * (0, dim_1.clamp)(q, 0, 1))}px, ${(0, dim_1.f)(-(h / 2 - 24) * (0, dim_1.clamp)(q, 0, 1) - 4 * (1 - (0, dim_1.clamp)(q, 0, 1)))}px) scale(${(0, dim_1.f)(1 + q * 0.7, 3)})`;
                const nm = nms.current[i];
                if (nm)
                    nm.style.opacity = (0, dim_1.f)((0, dim_1.clamp)(1 - q * 5, 0, 1), 3); // its name, while it sits in the grid
                lns.current[i].forEach((ln, j) => {
                    if (!ln)
                        return;
                    const on = (0, dim_1.clamp)((q - 0.7 - j * 0.06) / 0.2, 0, 1); // lines arrive once it's nearly open
                    ln.style.opacity = (0, dim_1.f)(on, 3);
                    ln.style.transform = `translateY(${(0, dim_1.f)((1 - on) * 6)}px)`;
                });
            });
            if (grid.current) {
                grid.current.style.transform = `scale(${(0, dim_1.f)(1 - deep * 0.07, 4)})`;
                grid.current.style.filter = `brightness(${(0, dim_1.f)(1 - deep * 0.55, 3)})`;
            }
        };
        c.demo(async (g) => {
            close();
            const ctr = (i) => { const s = slot(i); return [s.x + s.w / 2, s.y + s.h / 2]; };
            await g.wait(900);
            await g.tap(...ctr(1));
            await g.wait(1600);
            await g.tap(75, 60);
            await g.wait(1300); // a tap sends it home
            await g.tap(...ctr(3));
            await g.wait(1500);
            await g.to(75, 50, 500);
            await g.down();
            await g.drag([[76, 64], [80, 72]], 700);
            await g.wait(300); // pulled a little: it follows, shrinking
            await g.drag([[78, 56]], 500);
            await g.up();
            await g.wait(800); // back up: it opens again
            await g.down();
            await g.drag([[72, 84]], 260);
            await g.up();
            await g.wait(1300); // pulled down fast: home
            await g.to(W * 0.5, H - 3, 600);
            await g.wait(500);
        });
    });
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("div", { ref: grid, className: "gr10", children: ICONS.map((_, i) => { const s = slot(i); return (0, jsx_runtime_1.jsx)("div", { className: "ghost", style: { left: s.x, top: s.y, width: s.w, height: s.h } }, i); }) }), ICONS.map((ic, i) => ((0, jsx_runtime_1.jsxs)("div", { ref: el => { els.current[i] = el; }, className: "tl", children: [(0, jsx_runtime_1.jsx)("span", { ref: el => { ics.current[i] = el; }, className: "ic", dangerouslySetInnerHTML: { __html: icon(ic, 14, { sw: 1.7 }) } }), (0, jsx_runtime_1.jsx)("span", { ref: el => { nms.current[i] = el; }, className: "nm3", children: L(...INFO[i][0]) }), INFO[i].map((t, j) => (0, jsx_runtime_1.jsx)("span", { ref: el => { lns.current[i][j] = el; }, className: `op t${j}${j === 0 ? ' tx1' : j === 2 ? ' tx2' : ''}`, style: { opacity: 0 }, children: L(...t) }, j))] }, ic)))] }));
}
const buildZoomInto = (s) => (0, w7_1.mount)(s, W, H, 'zi10 dm10', ZoomInto);
exports.buildZoomInto = buildZoomInto;
builders.buildZoomInto = exports.buildZoomInto;
}
// @card buildExplodedLayers
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildExplodedLayers = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 07·07 Exploded Layers 分层展开 — Depth. A small screen, seen flat. Tap and it tips back into a three-quarter
   view and comes apart into the layers it's built from (surface, content, controls, focus), each rising on its
   own spring a moment after the one below, with fine outlines so you can see through them. Drag sideways to
   turn the stack; it carries on a little with the speed you gave it. Tap again and the layers fold back down
   into one flat screen. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const SW = 58, SH = 80, SX = (W - SW) / 2, SY = (H - SH) / 2;
const GAPZ = 17;
W7.css(`
.ex10 .pv { position: absolute; inset: 0; perspective: 330px; perspective-origin: 50% 30%; }
.ex10 .ly { position: absolute; left: ${SX}px; top: ${SY}px; width: ${SW}px; height: ${SH}px; border-radius: 7px; will-change: transform; }
.ex10 .l0 { background: linear-gradient(170deg, #2c2c2c, #1d1d1d); }
.ex10 .ol { position: absolute; inset: 0; border-radius: 7px; box-shadow: inset 0 0 0 .6px rgba(255,255,255,.4); will-change: opacity; }
.ex10 .bx { position: absolute; border-radius: 3px; background: #343434; padding: 3px 4px; display: grid; align-content: end; gap: 1px; }
.ex10 .bx.ph3 { background: linear-gradient(160deg, #5a5a5a, #2e2e2e 70%); }
.ex10 .bx .tx1 { font-size: 5.6px; }
.ex10 .bx .tx3 { font-size: 4.2px; }
.ex10 .h3 { position: absolute; font-size: 6.6px; font-weight: 700; color: #f0f0f0; }
.ex10 .btn3 { position: absolute; border-radius: 5px; background: #e8e8e8; color: #151515; font-size: 4.8px; font-weight: 600; text-align: center; }
.ex10 .tg { position: absolute; width: 14px; height: 7px; border-radius: 3.5px; background: #8a8a8a; }
.ex10 .tg::after { content: ''; position: absolute; right: 1px; top: 1px; width: 5px; height: 5px; border-radius: 50%; background: #f2f2f2; }
.ex10 .fo { position: absolute; border-radius: 6px; box-shadow: 0 0 0 1px #f0f0f0, 0 0 6px rgba(255,255,255,.35); }
.ex10 .pt { position: absolute; width: 5px; height: 5px; border-radius: 50%; background: #fff; box-shadow: 0 0 4px rgba(255,255,255,.6); }
.ex10 .fl { position: absolute; left: ${SX - 6}px; top: ${SY + SH - 10}px; width: ${SW + 12}px; height: 20px; border-radius: 50%;
  background: radial-gradient(closest-side, rgba(0,0,0,.65), rgba(0,0,0,0)); will-change: transform, opacity; }
`);
function ExplodedLayers({ c }) {
    (0, w7_1.useLang)();
    const els = (0, react_1.useRef)([]), ols = (0, react_1.useRef)([]), fl = (0, react_1.useRef)(null);
    (0, w7_1.useEngine)(c, () => {
        const tilt = (0, dim_1.spring)(0, [120, 17]); // 0 flat, 1 three-quarter view
        const zs = [0, 1, 2, 3].map(() => (0, dim_1.spring)(0, [170, 13]));
        const spin = (0, dim_1.spring)(0, [90, 14]);
        let apart = false, grab = null, due = [];
        const tr = new dim_1.Track();
        const toggle = () => {
            apart = !apart;
            tilt.set(apart ? 1 : 0);
            due = zs.map((_, i) => c.now + (apart ? i : 3 - i) * 0.07); // rise bottom-up, settle top-down
            if (!apart)
                spin.set(0);
        };
        c.h.down = (p) => { grab = { x0: p.x, s0: spin.x, moved: false }; tr.reset(); tr.push(p.x, 0, c.now); };
        c.h.move = (p) => {
            if (!grab)
                return;
            if (Math.abs(p.x - grab.x0) > 4)
                grab.moved = true;
            if (grab.moved && apart)
                spin.snap(grab.s0 + (p.x - grab.x0) * 0.9);
            tr.push(p.x, 0, c.now);
        };
        c.h.up = () => {
            if (!grab)
                return;
            if (!grab.moved)
                toggle();
            else if (apart) {
                const v = tr.vel().x * 0.9;
                spin.v = v;
                spin.set(Math.max(-70, Math.min(70, spin.x + v * 0.12)));
            }
            grab = null;
        };
        c.frame = dt => {
            due.forEach((d, i) => { if (d && c.now >= d) {
                zs[i].set(apart ? 1 : 0);
                due[i] = 0;
            } });
            tilt.step(dt);
            zs.forEach(z => z.step(dt));
            if (!grab?.moved)
                spin.step(dt);
            const t = tilt.x;
            els.current.forEach((el, i) => {
                if (!el)
                    return;
                const z = zs[i].x * i * GAPZ;
                el.style.transform = `translateY(${(0, dim_1.f)(t * 12)}px) rotateX(${(0, dim_1.f)(t * 56)}deg) rotateZ(${(0, dim_1.f)(t * (-38 + spin.x))}deg) translateZ(${(0, dim_1.f)(z)}px)`;
                el.style.zIndex = String(i + 1);
                const ol = ols.current[i];
                if (ol)
                    ol.style.opacity = (0, dim_1.f)(Math.min(1, zs[i].x * (i ? 1 : 0.6) + (i === 0 ? t * 0.4 : 0)), 3);
            });
            if (fl.current) {
                fl.current.style.transform = `translateY(${(0, dim_1.f)(t * 10)}px) scale(${(0, dim_1.f)((0, dim_1.mix)(0.9, 1.35, t), 3)}, ${(0, dim_1.f)((0, dim_1.mix)(0.6, 1.6, t), 3)})`;
                fl.current.style.opacity = (0, dim_1.f)((0, dim_1.mix)(0.5, 0.9, t), 3);
            }
        };
        c.demo(async (g) => {
            if (apart)
                toggle();
            await g.wait(900);
            await g.tap(75, 60);
            await g.wait(1700);
            await g.to(55, 70, 400);
            await g.down();
            await g.drag([[100, 72]], 700);
            await g.up();
            await g.wait(1200);
            await g.to(100, 70, 400);
            await g.down();
            await g.drag([[60, 70]], 260);
            await g.up();
            await g.wait(1400);
            await g.tap(75, 60);
            await g.wait(1500);
            await g.to(W * 0.5, H - 3, 600);
            await g.wait(500);
        });
    });
    const Ly = (i, kids, cls = '') => ((0, jsx_runtime_1.jsxs)("div", { ref: el => { els.current[i] = el; }, className: `ly ${cls}`, children: [kids, (0, jsx_runtime_1.jsx)("div", { ref: el => { ols.current[i] = el; }, className: "ol" })] }));
    return ((0, jsx_runtime_1.jsxs)("div", { className: "pv", children: [(0, jsx_runtime_1.jsx)("div", { ref: fl, className: "fl" }), Ly(0, null, 'l0'), Ly(1, (0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("span", { className: "h3", style: { left: 6, top: 4 }, children: L('Trips', '行程') }), (0, jsx_runtime_1.jsxs)("span", { className: "bx ph3", style: { left: 6, top: 16, width: 46, height: 23 }, children: [(0, jsx_runtime_1.jsx)("span", { className: "tx1", children: L('Kyoto', '京都') }), (0, jsx_runtime_1.jsx)("span", { className: "tx3", children: L('3 nights · 20 Dec', '3 晚 · 12月20日') })] }), (0, jsx_runtime_1.jsxs)("span", { className: "bx", style: { left: 6, top: 43, width: 21, height: 16 }, children: [(0, jsx_runtime_1.jsx)("span", { className: "tx1", children: "\u00A51,280" }), (0, jsx_runtime_1.jsx)("span", { className: "tx3", children: L('a night', '每晚') })] }), (0, jsx_runtime_1.jsxs)("span", { className: "bx", style: { left: 31, top: 43, width: 21, height: 16 }, children: [(0, jsx_runtime_1.jsx)("span", { className: "tx1", children: "4.9 \u2605" }), (0, jsx_runtime_1.jsx)("span", { className: "tx3", children: L('312 stays', '312 次入住') })] })] })), Ly(2, (0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("span", { className: "tg", style: { left: 38, top: 6 } }), (0, jsx_runtime_1.jsx)("span", { className: "btn3", style: { left: 6, top: 66, width: 46, height: 9, lineHeight: '9px' }, children: L('Book now', '立即预订') })] })), Ly(3, (0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("span", { className: "fo", style: { left: 4, top: 64, width: 50, height: 13 } }), (0, jsx_runtime_1.jsx)("span", { className: "pt", style: { left: 40, top: 70 } })] }))] }));
}
const buildExplodedLayers = (s) => (0, w7_1.mount)(s, W, H, 'ex10 dm10', ExplodedLayers);
exports.buildExplodedLayers = buildExplodedLayers;
builders.buildExplodedLayers = exports.buildExplodedLayers;
}
// @card buildDepthTunnel
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildDepthTunnel = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 07·08 Depth Tunnel 时间隧道 — Depth. Versions of a page stand one behind another, going back in time. Drag up
   (or scroll) to go back: the front page grows and fades past you as if you walked through it, and the next
   one comes forward into its place. Drag down to come forward again. A flick carries you several pages and
   still stops square on one. The marks on the right show where you are; tap one to fly there. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const N = 7, PW = 92, PH = 62, PX = 22, PY = 46;
const STEP = 34; // px of drag per page
const TX = 132, TY = 22, TG = 11;
const ICONS = ['file', 'star', 'heart', 'cloud', 'bolt', 'bell', 'bookmark'];
/** the versions, newest first: who and when, and what that version said */
const VER = [
    ['Today 9:41 · Mia', '今天 9:41 · Mia', 'Ship date: Friday 19th', '上线日期：19 日周五'],
    ['Today 8:02 · Leo', '今天 8:02 · Leo', 'Ship date: Monday 22nd', '上线日期：22 日周一'],
    ['Yesterday · Mia', '昨天 · Mia', 'Added the press list', '加入了媒体名单'],
    ['Mon 11:05 · Ana', '周一 11:05 · Ana', 'Budget: ¥48,000', '预算：¥48,000'],
    ['Fri 16:40 · Leo', '周五 16:40 · Leo', 'Budget: ¥40,000', '预算：¥40,000'],
    ['3 Dec · Mia', '12月3日 · Mia', 'First outline', '初版大纲'],
    ['1 Dec · Mia', '12月1日 · Mia', 'Created', '新建文档'],
];
W7.css(`
.tn10 .pg { position: absolute; left: ${PX}px; top: ${PY}px; width: ${PW}px; height: ${PH}px; border-radius: 6px; transform-origin: 50% 0;
  background: linear-gradient(170deg, #343434, #212121); will-change: transform, opacity, filter; overflow: hidden; }
.tn10 .pg .bar { position: absolute; left: 0; right: 0; top: 0; height: 9px; background: #2a2a2a; box-shadow: 0 .5px 0 #3a3a3a; }
.tn10 .pg .bar i { position: absolute; top: 3.5px; width: 2.4px; height: 2.4px; border-radius: 50%; background: #5a5a5a; }
.tn10 .pg .ic { position: absolute; left: 9px; top: 17px; width: 18px; height: 18px; border-radius: 4px; background: #474747; display: grid; place-items: center; color: #e8e8e8; }
.tn10 .pg .tt { position: absolute; left: 33px; top: 17px; display: grid; gap: 1.5px; }
.tn10 .pg .bd3 { position: absolute; left: 9px; right: 9px; bottom: 7px; height: 16px; border-radius: 3px; background: #2b2b2b; padding: 0 6px; display: flex; align-items: center; }
.tn10 .tk { position: absolute; left: ${TX}px; width: 8px; height: 1.6px; border-radius: 1px; background: #4a4a4a; transform-origin: 100% 50%; will-change: transform, background; }
`);
function DepthTunnel({ c }) {
    (0, w7_1.useLang)();
    const els = (0, react_1.useRef)([]), tks = (0, react_1.useRef)([]);
    (0, w7_1.useEngine)(c, () => {
        const p = (0, dim_1.spring)(0, [140, 19]); // which page is in front (0 = now, N-1 = oldest)
        let grab = null;
        const tr = new dim_1.Track();
        const go = (to) => p.set((0, dim_1.clamp)(Math.round(to), 0, N - 1));
        c.h.down = (q) => { grab = { y0: q.y, p0: p.x, moved: false }; tr.reset(); tr.push(0, q.y, c.now); };
        c.h.move = (q) => {
            if (!grab)
                return;
            if (Math.abs(q.y - grab.y0) > 3)
                grab.moved = true;
            if (grab.moved)
                p.snap((0, dim_1.rubber)(grab.p0 + (grab.y0 - q.y) / STEP, 0, N - 1, 0.3));
            tr.push(0, q.y, c.now);
        };
        c.h.up = (q) => {
            if (!grab)
                return;
            if (!grab.moved) {
                if (q.x > TX - 6)
                    go((q.y - TY) / TG);
            }
            else {
                const v = -tr.vel().y / STEP;
                p.v = v;
                go(p.x + (0, dim_1.project)(v) * 1.2);
            }
            grab = null;
        };
        c.h.wheel = dy => go(p.to + Math.sign(dy));
        c.frame = dt => {
            if (!grab?.moved)
                p.step(dt);
            els.current.forEach((el, i) => {
                if (!el)
                    return;
                const d = i - p.x; // > 0 behind, < 0 already passed
                let s, y, o, b;
                if (d >= 0) {
                    s = 1 / (1 + d * 0.2);
                    y = -d * 9.5 / (1 + d * 0.15);
                    o = (0, dim_1.clamp)(1.4 - d * 0.22, 0, 1);
                    b = 1 - Math.min(d, 4) * 0.15;
                }
                else {
                    const e = -d;
                    s = 1 + e * 0.55;
                    y = e * 16;
                    o = (0, dim_1.clamp)(1 - e * 1.7, 0, 1);
                    b = 1 + e * 0.3;
                }
                el.style.transform = `translateY(${(0, dim_1.f)(y)}px) scale(${(0, dim_1.f)(s, 4)})`;
                el.style.opacity = (0, dim_1.f)(o, 3);
                el.style.filter = `brightness(${(0, dim_1.f)(b, 3)})`;
                el.style.zIndex = String(200 - Math.round(d * 10));
                el.style.visibility = o < 0.01 ? 'hidden' : 'visible';
                el.style.boxShadow = (0, dim_1.elev)(d >= 0 ? 0.55 - Math.min(d, 3) * 0.12 : 0.6);
            });
            tks.current.forEach((tk, i) => {
                if (!tk)
                    return;
                const k = Math.max(0, 1 - Math.abs(i - p.x));
                tk.style.transform = `scaleX(${(0, dim_1.f)(0.6 + k * 0.9, 3)})`;
                const v = Math.round(74 + k * 150);
                tk.style.background = `rgb(${v},${v},${v})`;
            });
        };
        c.demo(async (g) => {
            go(0);
            await g.wait(900);
            await g.to(70, 90, 500);
            await g.down();
            await g.drag([[70, 56]], 700);
            await g.wait(100);
            await g.up();
            await g.wait(1100); // one page back
            await g.to(70, 90, 400);
            await g.down();
            await g.drag([[70, 62]], 150);
            await g.up();
            await g.wait(1500); // a flick: several
            await g.to(70, 50, 400);
            await g.down();
            await g.drag([[70, 80]], 700);
            await g.wait(80);
            await g.up();
            await g.wait(1000); // forward one
            await g.tap(TX + 3, TY);
            await g.wait(1500); // tap the first mark: back to now
            await g.to(W * 0.5, H - 3, 600);
            await g.wait(500);
        });
    });
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [ICONS.map((ic, i) => ((0, jsx_runtime_1.jsxs)("div", { ref: el => { els.current[i] = el; }, className: "pg", children: [(0, jsx_runtime_1.jsxs)("div", { className: "bar", children: [(0, jsx_runtime_1.jsx)("i", { style: { left: 5 } }), (0, jsx_runtime_1.jsx)("i", { style: { left: 9.5 } }), (0, jsx_runtime_1.jsx)("i", { style: { left: 14 } })] }), (0, jsx_runtime_1.jsx)("span", { className: "ic", dangerouslySetInnerHTML: { __html: icon('file', 10, { sw: 2 }) } }), (0, jsx_runtime_1.jsxs)("span", { className: "tt", children: [(0, jsx_runtime_1.jsx)("span", { className: "tx1", children: L('Launch plan', '上线计划') }), (0, jsx_runtime_1.jsx)("span", { className: "tx3", children: L(VER[i][0], VER[i][1]) })] }), (0, jsx_runtime_1.jsx)("span", { className: "bd3", children: (0, jsx_runtime_1.jsx)("span", { className: "tx2", style: { color: '#cfcfcf' }, children: L(VER[i][2], VER[i][3]) }) })] }, ic))), ICONS.map((ic, i) => (0, jsx_runtime_1.jsx)("i", { ref: el => { tks.current[i] = el; }, className: "tk", style: { top: TY + i * TG } }, ic))] }));
}
const buildDepthTunnel = (s) => (0, w7_1.mount)(s, W, H, 'tn10 dm10', DepthTunnel);
exports.buildDepthTunnel = buildDepthTunnel;
builders.buildDepthTunnel = exports.buildDepthTunnel;
}
// @card buildSoftSurface
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildSoftSurface = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 07·09 Soft Surface 软表面 — Depth. A field of dots behaves like a stretched membrane. Hover and the dots under
   the pointer rise toward you a little; press and the surface gives way in a soft dimple that deepens the longer
   you hold. Let go and it springs back up past flat, and a ring travels outward from where you pressed and
   dies away across the field. Each dot is its own spring; the wave is only them passing the push along. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const COLS = 13, ROWS = 10, G = 10, R = 3.4;
const OX = (W - (COLS - 1) * G) / 2, OY = (H - (ROWS - 1) * G) / 2;
W7.css(`
.ss10 .dt10 { position: absolute; left: 0; top: 0; width: ${R * 2}px; height: ${R * 2}px; margin: ${-R}px 0 0 ${-R}px; border-radius: 50%; will-change: transform, background; }
`);
function SoftSurface({ c }) {
    const els = (0, react_1.useRef)([]);
    (0, w7_1.useEngine)(c, () => {
        const ds = [];
        for (let j = 0; j < ROWS; j++)
            for (let i = 0; i < COLS; i++)
                ds.push({ x: OX + i * G, y: OY + j * G, z: new dim_1.Spring(0, 230, 7.5), kick: 0, kv: 0 });
        const depth = (0, dim_1.spring)(0, [60, 14]); // how far the press has sunk in
        let at = null, held = null;
        const look = (p) => { at = p; if (held)
            held = p; };
        c.h.hover = look;
        c.h.move = look;
        c.h.leave = () => { at = null; };
        c.h.down = p => { at = p; held = p; depth.set(1); };
        c.h.up = () => {
            if (!held)
                return;
            const h = held, d = depth.x;
            held = null;
            depth.snap(0);
            ds.forEach(q => {
                const r = Math.hypot(q.x - h.x, q.y - h.y);
                q.kick = c.now + r * 0.0042;
                q.kv = (9 + d * 9) * Math.exp(-r / 55);
            });
        };
        c.frame = dt => {
            depth.step(dt);
            const sg = 16 + depth.x * 13;
            ds.forEach((q, k) => {
                if (q.kick && c.now >= q.kick) {
                    q.z.v += q.kv;
                    q.kick = 0;
                }
                let to = 0;
                if (held) {
                    const r2 = (q.x - held.x) ** 2 + (q.y - held.y) ** 2;
                    to = -depth.x * Math.exp(-r2 / (sg * sg));
                }
                else if (at) {
                    const r2 = (q.x - at.x) ** 2 + (q.y - at.y) ** 2;
                    to = 0.32 * Math.exp(-r2 / 320);
                }
                q.z.set(to);
                q.z.step(dt);
                const z = (0, dim_1.clamp)(q.z.x, -1.3, 1.3), el = els.current[k];
                if (!el)
                    return;
                // nearer = bigger and lit; deeper = smaller and in shadow; it leans toward the dimple
                const lean = held ? (0, dim_1.clamp)((q.x - held.x) * z * 0.08, -3, 3) : 0, leanY = held ? (0, dim_1.clamp)((q.y - held.y) * z * 0.08, -3, 3) : 0;
                el.style.transform = `translate(${(0, dim_1.f)(q.x + lean)}px, ${(0, dim_1.f)(q.y + leanY)}px) scale(${(0, dim_1.f)(1 + z * 0.5, 3)})`;
                const v = Math.round((0, dim_1.clamp)(78 + z * 135, 22, 240));
                el.style.background = `rgb(${v},${v},${v})`;
            });
        };
        c.demo(async (g) => {
            await g.wait(800);
            await g.to(30, 40, 500);
            await g.path(u => [30 + u * 90, 40 + Math.sin(u * Math.PI * 2) * 18], 1800, u => u);
            await g.wait(200);
            await g.to(60, 58, 500);
            await g.down();
            await g.wait(900);
            await g.up();
            await g.wait(1300);
            await g.to(104, 74, 500);
            await g.down();
            await g.wait(350);
            await g.up();
            await g.wait(500);
            await g.to(40, 82, 400);
            await g.down();
            await g.wait(250);
            await g.up();
            await g.wait(1400);
            await g.to(W * 0.5, H + 8, 600);
            await g.wait(500);
        });
    });
    return (0, jsx_runtime_1.jsx)(jsx_runtime_1.Fragment, { children: Array.from({ length: COLS * ROWS }, (_, k) => (0, jsx_runtime_1.jsx)("i", { ref: el => { els.current[k] = el; }, className: "dt10" }, k)) });
}
const buildSoftSurface = (s) => (0, w7_1.mount)(s, W, H, 'ss10 dm10', SoftSurface);
exports.buildSoftSurface = buildSoftSurface;
builders.buildSoftSurface = exports.buildSoftSurface;
}
// @card buildSpinCube
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildSpinCube = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 07·10 Spin Cube 立方体 — Depth. A solid cube you can roll in any direction. Drag and it turns under your finger;
   throw it and it keeps spinning, slows with friction, and settles square onto the nearest face. Every face is
   shaded from the set's one light (up and to the left), worked out from where that face points at each moment,
   so it reads as a solid lit object at any angle. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const S = 46, CX = (W - S) / 2, CY = (H - S) / 2 - 6;
const FACES = [
    { t: 'translateZ(23px)', n: [0, 0, 1], ic: 'heart' },
    { t: 'rotateY(180deg) translateZ(23px)', n: [0, 0, -1], ic: 'star' },
    { t: 'rotateY(90deg) translateZ(23px)', n: [1, 0, 0], ic: 'bolt' },
    { t: 'rotateY(-90deg) translateZ(23px)', n: [-1, 0, 0], ic: 'cloud' },
    { t: 'rotateX(90deg) translateZ(23px)', n: [0, -1, 0], ic: 'bell' },
    { t: 'rotateX(-90deg) translateZ(23px)', n: [0, 1, 0], ic: 'mic' },
];
const LIGHT = (() => { const v = [-0.45, -0.65, 0.62], m = Math.hypot(...v); return v.map(x => x / m); })();
W7.css(`
.cu10 .pv { position: absolute; inset: 0; perspective: 280px; perspective-origin: 50% 30%; }
.cu10 .cb3 { position: absolute; left: ${CX}px; top: ${CY}px; width: ${S}px; height: ${S}px; transform-style: preserve-3d; will-change: transform; }
.cu10 .fc10 { position: absolute; inset: 0; border-radius: 5px; backface-visibility: hidden; display: grid; place-items: center; color: #f0f0f0;
  background: linear-gradient(160deg, #4a4a4a, #2c2c2c); box-shadow: inset 0 0 0 .6px rgba(255,255,255,.1); will-change: filter; }
.cu10 .gd { position: absolute; left: ${CX - 8}px; top: ${CY + S + 14}px; width: ${S + 16}px; height: 12px; border-radius: 50%;
  background: radial-gradient(closest-side, rgba(0,0,0,.8), rgba(0,0,0,0)); will-change: transform; }
`);
function SpinCube({ c }) {
    const cube = (0, react_1.useRef)(null), fcs = (0, react_1.useRef)([]), gd = (0, react_1.useRef)(null);
    (0, w7_1.useEngine)(c, () => {
        const rx = (0, dim_1.spring)(-22, [150, 16]), ry = (0, dim_1.spring)(-32, [150, 16]), lift = (0, dim_1.spring)(0, [300, 18]);
        let vx = 0, vy = 0, free = false, grab = null;
        const tr = new dim_1.Track();
        const square = () => { rx.set(Math.round(rx.x / 90) * 90 - 22); ry.set(Math.round(ry.x / 90) * 90 - 32); }; // rest a little turned, so three faces show
        c.h.down = p => { grab = { p, x0: ry.x, y0: rx.x }; free = false; tr.reset(); tr.push(p.x, p.y, c.now); lift.set(1); };
        c.h.move = p => {
            if (!grab)
                return;
            ry.snap(grab.x0 + (p.x - grab.p.x) * 1.5);
            rx.snap(grab.y0 - (p.y - grab.p.y) * 1.5);
            tr.push(p.x, p.y, c.now);
        };
        c.h.up = () => {
            if (!grab)
                return;
            grab = null;
            lift.set(0);
            const v = tr.vel();
            vy = v.x * 1.5;
            vx = -v.y * 1.5;
            if (Math.hypot(vx, vy) > 120)
                free = true;
            else
                square();
        };
        c.frame = dt => {
            if (free) { // spinning on, slowed by friction
                ry.snap(ry.x + vy * dt);
                rx.snap(rx.x + vx * dt);
                const k = Math.exp(-dt * 2.4);
                vx *= k;
                vy *= k;
                if (Math.hypot(vx, vy) < 110) {
                    free = false;
                    ry.v = vy;
                    rx.v = vx;
                    square();
                }
            }
            else if (!grab) {
                rx.step(dt);
                ry.step(dt);
            }
            lift.step(dt);
            if (cube.current)
                cube.current.style.transform = `translateY(${(0, dim_1.f)(-lift.x * 6)}px) rotateX(${(0, dim_1.f)(rx.x)}deg) rotateY(${(0, dim_1.f)(ry.x)}deg) scale(${(0, dim_1.f)(1 + lift.x * 0.04, 3)})`;
            // shade each face from where it points now: n' = Rx(rx) · Ry(ry) · n
            const ax = rx.x * Math.PI / 180, ay = ry.x * Math.PI / 180;
            FACES.forEach((fc, i) => {
                const [x, y, z] = fc.n;
                const x1 = x * Math.cos(ay) + z * Math.sin(ay), z1 = -x * Math.sin(ay) + z * Math.cos(ay);
                const y2 = y * Math.cos(ax) - z1 * Math.sin(ax), z2 = y * Math.sin(ax) + z1 * Math.cos(ax);
                const lit = Math.max(0, x1 * LIGHT[0] + y2 * LIGHT[1] + z2 * LIGHT[2]);
                const el = fcs.current[i];
                if (el)
                    el.style.filter = `brightness(${(0, dim_1.f)(0.28 + lit * 0.95, 3)})`;
            });
            if (gd.current)
                gd.current.style.transform = `scale(${(0, dim_1.f)(1 - lift.x * 0.12, 3)})`;
        };
        c.demo(async (g) => {
            const cx = W / 2, cy = CY + S / 2;
            await g.wait(900);
            await g.to(cx - 14, cy, 500);
            await g.down();
            await g.drag([[cx + 22, cy + 2]], 800);
            await g.wait(100);
            await g.up();
            await g.wait(1200);
            await g.to(cx, cy + 12, 400);
            await g.down();
            await g.drag([[cx + 2, cy - 18]], 700);
            await g.wait(100);
            await g.up();
            await g.wait(1200);
            await g.to(cx - 16, cy + 10, 400);
            await g.down();
            await g.drag([[cx + 20, cy - 10]], 170);
            await g.up();
            await g.wait(2600);
            await g.to(W * 0.5, H - 3, 600);
            await g.wait(500);
        });
    });
    return ((0, jsx_runtime_1.jsxs)("div", { className: "pv", children: [(0, jsx_runtime_1.jsx)("div", { ref: gd, className: "gd" }), (0, jsx_runtime_1.jsx)("div", { ref: cube, className: "cb3", children: FACES.map((fc, i) => (0, jsx_runtime_1.jsx)("div", { ref: el => { fcs.current[i] = el; }, className: "fc10", style: { transform: fc.t }, dangerouslySetInnerHTML: { __html: icon(fc.ic, 18, { sw: 1.6 }) } }, i)) })] }));
}
const buildSpinCube = (s) => (0, w7_1.mount)(s, W, H, 'cu10 dm10', SpinCube);
exports.buildSpinCube = buildSpinCube;
builders.buildSpinCube = exports.buildSpinCube;
}
// @card buildPageStack
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildPageStack = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 07·11 Page Stack 页面纵深 — Depth. Opening something doesn't replace the page, it stacks on top of it. Tap a
   row and a new page rises from the bottom while the one beneath steps back: it shrinks, dims and rounds its
   corners, so you can see you're one level deeper. Pull the top page down and the page beneath comes forward
   with it, in step with your finger; let go past half (or with a flick) and it's dismissed. Tap the strip of
   the page behind to go back. Three levels deep at most. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const LV = 4, TOP = 9, STEP = 6; // each level sits STEP px lower than the one under it
const top = (i) => (i === 0 ? 0 : TOP + (i - 1) * STEP);
const RY = 20, RG = 16;
const ROWY = (i, k) => top(i) + RY + k * RG;
W7.css(`
.ps10 .pg { position: absolute; left: 0; right: 0; bottom: 0; transform-origin: 50% 0; will-change: transform, filter; overflow: hidden; }
.ps10 .pg.d { background: linear-gradient(180deg, #232323, #1a1a1a); }
.ps10 .pg.l { background: linear-gradient(180deg, #efefef, #dcdcdc); }
.ps10 .gb { position: absolute; left: 50%; top: 4px; width: 16px; height: 2.2px; margin-left: -8px; border-radius: 2px; background: #8a8a8a; }
.ps10 .r10 { position: absolute; left: 10px; right: 10px; height: 13px; display: flex; align-items: center; gap: 6px; }
.ps10 .r10 .ic { width: 11px; height: 11px; border-radius: 3px; display: grid; place-items: center; flex: none; }
.ps10 .d .r10 .ic { background: #363636; color: #d8d8d8; }
.ps10 .l .r10 .ic { background: #c8c8c8; color: #222; }
.ps10 .r10 .tx1 { font-size: 6.2px; font-weight: 500; }
.ps10 .r10 .tx3 { margin-left: auto; }
.ps10 .r10 .gt { display: flex; opacity: .5; }
.ps10 .ttl { position: absolute; left: 10px; top: 7px; font-size: 7.6px; font-weight: 700; color: #f0f0f0; }
.ps10 .l .ttl { color: #151515; }
`);
const PAGES = [
    { cls: 'd', t: ['Settings', '设置'], rows: [['user', ['Account', '账户'], ['Mia Chen', 'Mia Chen']], ['cloud', ['Storage', '存储'], ['62% used', '已用 62%']],
            ['bell', ['Notifications', '通知'], ['On', '开']], ['bookmark', ['Saved', '收藏'], ['48', '48']], ['home', ['Home screen', '主屏幕'], ['', '']]] },
    { cls: 'l ltx', t: ['Notifications', '通知'], rows: [['heart', ['Likes', '点赞'], ['On', '开']], ['user', ['Mentions', '提及'], ['Everyone', '所有人']],
            ['mic', ['Voice messages', '语音消息'], ['Off', '关']], ['share', ['Shares', '分享'], ['On', '开']]] },
    { cls: 'd', t: ['Mentions', '提及'], rows: [['download', ['Badge', '角标'], ['On', '开']], ['play', ['Sound', '声音'], ['Chime', '风铃']], ['copy', ['Preview', '预览'], ['Always', '始终']]] },
    { cls: 'l ltx', t: ['Sound', '声音'], rows: [['check', ['Chime', '风铃'], ['✓', '✓']], ['plus', ['Add a sound…', '添加声音…'], ['', '']]] },
];
function PageStack({ c }) {
    (0, w7_1.useLang)();
    const els = (0, react_1.useRef)([]);
    (0, w7_1.useEngine)(c, () => {
        const y = PAGES.map((_, i) => (0, dim_1.spring)(i === 0 ? 0 : H, [200, 23])); // offset from its resting place
        let depth = 0, grab = null;
        const tr = new dim_1.Track();
        const push = () => { if (depth < LV - 1) {
            depth++;
            y[depth].set(0);
        } };
        const pop = () => { if (depth > 0) {
            y[depth].set(H);
            depth--;
        } };
        c.h.down = (p) => { grab = { y0: p.y, moved: false }; tr.reset(); tr.push(0, p.y, c.now); };
        c.h.move = (p) => {
            if (!grab)
                return;
            if (Math.abs(p.y - grab.y0) > 4)
                grab.moved = true;
            if (grab.moved && depth > 0)
                y[depth].snap(Math.max(0, p.y - grab.y0) + Math.min(0, p.y - grab.y0) * 0.15);
            tr.push(0, p.y, c.now);
        };
        c.h.up = (p) => {
            if (!grab)
                return;
            const moved = grab.moved;
            grab = null;
            if (moved) {
                if (depth > 0) {
                    const hh = H - top(depth);
                    if (y[depth].x > hh * 0.45 || tr.vel().y > 300) {
                        y[depth].v = tr.vel().y;
                        pop();
                    }
                    else
                        y[depth].set(0);
                }
                return;
            }
            if (depth > 0 && p.y < top(depth)) {
                pop();
                return;
            } // the strip of the page behind
            if (p.y >= top(depth) + 14)
                push(); // a row on the top page
        };
        c.frame = dt => {
            y.forEach((s, i) => { if (!(grab?.moved && i === depth))
                s.step(dt); });
            els.current.forEach((el, i) => {
                if (!el)
                    return;
                // how far the page above has arrived: that much, this page steps back
                const above = i + 1 < LV ? (0, dim_1.clamp)(1 - y[i + 1].x / (H - top(i + 1)), 0, 1) : 0;
                const hh = H - top(i);
                el.style.top = `${top(i)}px`;
                el.style.transform = `translateY(${(0, dim_1.f)(y[i].x - above * 3)}px) scale(${(0, dim_1.f)(1 - above * 0.07, 4)})`;
                el.style.filter = `brightness(${(0, dim_1.f)(1 - above * 0.45, 3)})`;
                el.style.borderRadius = i === 0 ? `${(0, dim_1.f)(above * 9)}px` : `${(0, dim_1.f)(9 + above * 2)}px ${(0, dim_1.f)(9 + above * 2)}px 0 0`;
                el.style.boxShadow = i === 0 ? 'none' : (0, dim_1.elev)(0.9);
                el.style.visibility = y[i].x > hh - 0.5 ? 'hidden' : 'visible';
            });
        };
        c.demo(async (g) => {
            while (depth > 0)
                pop();
            await g.wait(900);
            await g.tap(70, ROWY(0, 2) + 6);
            await g.wait(1200);
            await g.tap(70, ROWY(1, 1) + 6);
            await g.wait(1200);
            await g.tap(70, ROWY(2, 1) + 6);
            await g.wait(1300);
            await g.to(70, top(3) + 30, 400);
            await g.down();
            await g.drag([[72, top(3) + 52]], 800);
            await g.wait(200); // pulled a little: the page behind comes forward with it
            await g.drag([[72, top(3) + 34]], 400);
            await g.up();
            await g.wait(900); // let go short: it stays
            await g.down();
            await g.drag([[72, top(3) + 70]], 180);
            await g.up();
            await g.wait(1000); // a flick: dismissed
            await g.tap(70, top(2) - 3);
            await g.wait(1000); // the strip behind: back
            await g.tap(70, top(1) - 4);
            await g.wait(1200);
            await g.to(W * 0.5, H - 3, 600);
            await g.wait(500);
        });
    });
    return ((0, jsx_runtime_1.jsx)(jsx_runtime_1.Fragment, { children: PAGES.map((pg, i) => ((0, jsx_runtime_1.jsxs)("div", { ref: el => { els.current[i] = el; }, className: `pg ${pg.cls}`, style: { top: top(i), visibility: i ? 'hidden' : 'visible' }, children: [i > 0 && (0, jsx_runtime_1.jsx)("span", { className: "gb" }), (0, jsx_runtime_1.jsx)("span", { className: "ttl", children: L(...pg.t) }), pg.rows.map(([ic, label, val], k) => ((0, jsx_runtime_1.jsxs)("div", { className: "r10", style: { top: RY + k * RG }, children: [(0, jsx_runtime_1.jsx)("span", { className: "ic", dangerouslySetInnerHTML: { __html: icon(ic, 7, { sw: 2.2 }) } }), (0, jsx_runtime_1.jsx)("span", { className: "tx1", children: L(...label) }), (0, jsx_runtime_1.jsx)("span", { className: "tx3", children: L(...val) }), (0, jsx_runtime_1.jsx)("span", { className: "gt", dangerouslySetInnerHTML: { __html: icon('chevR', 6, { sw: 2.2 }) } })] }, k)))] }, i))) }));
}
const buildPageStack = (s) => (0, w7_1.mount)(s, W, H, 'ps10 dm10', PageStack);
exports.buildPageStack = buildPageStack;
builders.buildPageStack = exports.buildPageStack;
}
// @card buildFoldOpen
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildFoldOpen = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 07·12 Fold Open 折叠展开 — Depth. A note folded in three, like a letter. Tap and it unfolds toward you: the top
   panel swings up and over on its crease, then the bottom one, each catching the light differently as it turns
   (paper is brightest facing the light, greyer edge-on, and you see its plain back while it's past upright). The
   last panel overshoots flat by a hair and settles. Drag up or down to fold and unfold it by hand. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const PW = 96, PH = 30, PX = (W - PW) / 2, MY = (H - PH) / 2;
const LIGHT = [-0.6, 0.78]; // (y, z) toward the light: up and toward us
W7.css(`
.fd10 .pv { position: absolute; inset: 0; perspective: 280px; perspective-origin: 50% 50%; }
.fd10 .pn { position: absolute; left: ${PX}px; width: ${PW}px; height: ${PH}px; will-change: transform, filter; background: #ededed; }
.fd10 .pn .in { position: absolute; inset: 0; will-change: opacity; }
.fd10 .pn .bk4 { position: absolute; inset: 0; transform: rotateX(180deg); display: flex; align-items: center; justify-content: center; gap: 5px; opacity: 0; will-change: opacity; }
.fd10 .pn .bk4 .tx1 { font-size: 7.4px; font-style: italic; }
.fd10 .pn .ln3 { position: absolute; left: 10px; }
.fd10 .pn .ic { position: absolute; left: 10px; top: 6px; width: 14px; height: 14px; border-radius: 4px; background: #222; color: #eee; display: grid; place-items: center; }
.fd10 .pn .btn3 { position: absolute; right: 9px; top: 8px; height: 11px; padding: 0 7px; border-radius: 5.5px; background: #1e1e1e; color: #f2f2f2; font-size: 5.4px; font-weight: 600; line-height: 11px; }
.fd10 .t { top: ${MY - PH + 3}px; height: ${PH - 3}px; transform-origin: 50% 100%; border-radius: 6px 6px 0 0; z-index: 3; }
.fd10 .m { top: ${MY}px; z-index: 1; }
.fd10 .b { top: ${MY + PH}px; height: ${PH - 1.5}px; transform-origin: 50% 0; border-radius: 0 0 6px 6px; z-index: 2; }
.fd10 .cr { position: absolute; left: 0; right: 0; height: .6px; background: rgba(0,0,0,.12); }
.fd10 .gd { position: absolute; left: ${PX + 4}px; width: ${PW - 8}px; border-radius: 6px; will-change: top, height, box-shadow; }
`);
function FoldOpen({ c }) {
    (0, w7_1.useLang)();
    const tp = (0, react_1.useRef)(null), md = (0, react_1.useRef)(null), bt = (0, react_1.useRef)(null), gd = (0, react_1.useRef)(null);
    const bk4 = (0, react_1.useRef)(null), tin = (0, react_1.useRef)(null), bin = (0, react_1.useRef)(null);
    (0, w7_1.useEngine)(c, () => {
        const u = (0, dim_1.spring)(0, [110, 13]); // 0 folded, 1 open; the top panel opens in the first half, the bottom in the second
        let open = false, grab = null;
        const tr = new dim_1.Track();
        c.h.down = (p) => { grab = { y0: p.y, u0: u.x, moved: false }; tr.reset(); tr.push(0, p.y, c.now); };
        c.h.move = (p) => {
            if (!grab)
                return;
            if (Math.abs(p.y - grab.y0) > 3)
                grab.moved = true;
            if (grab.moved)
                u.snap((0, dim_1.clamp)(grab.u0 + (p.y - grab.y0) * (grab.y0 > MY + PH / 2 ? 1 : -1) / 70, -0.05, 1.05));
            tr.push(0, p.y, c.now);
        };
        c.h.up = () => {
            if (!grab)
                return;
            if (!grab.moved)
                open = !open;
            else {
                const v = tr.vel().y * (grab.y0 > MY + PH / 2 ? 1 : -1) / 70;
                u.v = v;
                open = u.x + (0, dim_1.project)(v) > 0.5;
            }
            u.set(open ? 1 : 0);
            grab = null;
        };
        const shade = (a) => {
            const r = a * Math.PI / 180, ny = -Math.sin(r), nz = Math.cos(r), s = nz >= 0 ? 1 : -1;
            return { front: nz >= 0, lit: 0.62 + 0.38 * Math.max(0, s * (ny * LIGHT[0] + nz * LIGHT[1])) };
        };
        c.frame = dt => {
            if (!grab?.moved)
                u.step(dt);
            const k1 = (0, dim_1.clamp)(u.x * 2, -0.06, 1), k2 = (0, dim_1.clamp)(u.x * 2 - 1, -0.08, 1.08);
            const a1 = -180 * (1 - k1), a2 = 180 * (1 - k2);
            const s1 = shade(a1), s2 = shade(-a2);
            if (tp.current) {
                tp.current.style.transform = `rotateX(${(0, dim_1.f)(a1)}deg)`;
                tp.current.style.filter = `brightness(${(0, dim_1.f)(s1.lit, 3)})`;
                tp.current.style.background = s1.front ? '' : '#d4d4d4';
            }
            if (bt.current) {
                bt.current.style.transform = `rotateX(${(0, dim_1.f)(a2)}deg)`;
                bt.current.style.filter = `brightness(${(0, dim_1.f)(s2.lit, 3)})`;
                bt.current.style.background = s2.front ? '' : '#d4d4d4';
            }
            if (tin.current)
                tin.current.style.opacity = s1.front ? '1' : '0';
            if (bk4.current)
                bk4.current.style.opacity = s1.front ? '0' : '1'; // folded: the back, addressed
            if (bin.current)
                bin.current.style.opacity = s2.front ? '1' : '0';
            if (md.current)
                md.current.style.filter = `brightness(${(0, dim_1.f)(0.93 + 0.07 * (0, dim_1.clamp)(u.x, 0, 1), 3)})`;
            if (gd.current) { // the shadow on the table grows with the open paper
                const t0 = MY - PH * (0, dim_1.clamp)(k1, 0, 1), t1 = MY + PH + PH * (0, dim_1.clamp)(k2, 0, 1);
                gd.current.style.top = `${(0, dim_1.f)(t0 + 3)}px`;
                gd.current.style.height = `${(0, dim_1.f)(t1 - t0 - 3)}px`;
                gd.current.style.boxShadow = (0, dim_1.elev)(0.35 + (1 - Math.abs((0, dim_1.clamp)(u.x, 0, 1) - 0.5) * 2) * 0.5);
            }
        };
        c.demo(async (g) => {
            if (open) {
                open = false;
                u.set(0);
            }
            await g.wait(1000);
            await g.tap(75, MY + PH / 2);
            await g.wait(1800);
            await g.tap(75, MY + PH / 2);
            await g.wait(1500);
            await g.to(75, MY + PH - 4, 500);
            await g.down();
            await g.drag([[75, MY + PH + 18]], 900);
            await g.wait(300); // halfway, by hand
            await g.drag([[75, MY + PH + 40]], 500);
            await g.up();
            await g.wait(1400);
            await g.to(75, MY + PH * 2 - 4, 500);
            await g.down();
            await g.drag([[75, MY - 10]], 260);
            await g.up();
            await g.wait(1500);
            await g.to(W * 0.5, H - 3, 600);
            await g.wait(500);
        });
    });
    return ((0, jsx_runtime_1.jsxs)("div", { className: "pv", children: [(0, jsx_runtime_1.jsx)("div", { ref: gd, className: "gd" }), (0, jsx_runtime_1.jsxs)("div", { ref: md, className: "pn m", children: [(0, jsx_runtime_1.jsx)("span", { className: "cr", style: { top: 0 } }), (0, jsx_runtime_1.jsx)("span", { className: "ln3 tx1 dk", style: { top: 5 }, children: L('Dinner at seven', '晚上七点，晚餐') }), (0, jsx_runtime_1.jsx)("span", { className: "ln3 tx2 dk", style: { top: 14 }, children: L('Casa Lume, Rua Nova 12', 'Casa Lume，新街 12 号') }), (0, jsx_runtime_1.jsx)("span", { className: "ln3 tx3 dk", style: { top: 21 }, children: L('Bring nothing but yourself.', '人来就好，什么都不用带。') })] }), (0, jsx_runtime_1.jsx)("div", { ref: bt, className: "pn b", children: (0, jsx_runtime_1.jsxs)("div", { ref: bin, className: "in", children: [(0, jsx_runtime_1.jsx)("span", { className: "ln3 tx3 dk", style: { top: 10 }, children: L('Reply by Thursday', '请在周四前回复') }), (0, jsx_runtime_1.jsx)("span", { className: "btn3", children: L('RSVP', '回复') })] }) }), (0, jsx_runtime_1.jsxs)("div", { ref: tp, className: "pn t", children: [(0, jsx_runtime_1.jsxs)("div", { ref: bk4, className: "bk4", children: [(0, jsx_runtime_1.jsx)("span", { className: "tx1 dk", children: L('For Mia', '给 Mia') }), (0, jsx_runtime_1.jsx)("span", { className: "tx3 dk", children: L('open me', '打开看看') })] }), (0, jsx_runtime_1.jsxs)("div", { ref: tin, className: "in", children: [(0, jsx_runtime_1.jsx)("span", { className: "ic", dangerouslySetInnerHTML: { __html: icon('heart', 8, { sw: 2.2 }) } }), (0, jsx_runtime_1.jsx)("span", { className: "ln3 tx1 dk", style: { top: 7, left: 30 }, children: L('You’re invited', '诚邀你来') }), (0, jsx_runtime_1.jsx)("span", { className: "ln3 tx3 dk", style: { top: 15, left: 30 }, children: L('Saturday 20 December', '12月20日 周六') })] })] })] }));
}
const buildFoldOpen = (s) => (0, w7_1.mount)(s, W, H, 'fd10 dm10', FoldOpen);
exports.buildFoldOpen = buildFoldOpen;
builders.buildFoldOpen = exports.buildFoldOpen;
}
// @card buildBottomSheet
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildBottomSheet = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 07·13 Bottom Sheet 弹性抽屉 — Height. A sheet with three resting heights: peek, half and full. Drag it and it
   follows the finger; past the top or bottom it resists like rubber. Let go and it lands where the fling would
   carry it (speed counts, not just position), settling with one soft overshoot. As it rises, the page behind
   sinks back: it shrinks a little and darkens, and the sheet's contents arrive row by row. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const DET = [24, 62, 108];
const ROWS = 5;
const NEAR = [
    ['Café Lume', 'Café Lume', '120 m'], ['Botanica', 'Botanica 花园', '300 m'], ['Rua Nova Bakery', '新街面包房', '450 m'],
    ['Pastelaria 28', '28 号甜品店', '600 m'], ['Kiosk Verde', '绿亭小卖部', '750 m'],
];
W7.css(`
.bs10 .bg9 { position: absolute; inset: 0; transform-origin: 50% 0; will-change: transform, filter; }
.bs10 .tile { position: absolute; border-radius: 5px; background: linear-gradient(170deg, #2b2b2b, #212121); }
.bs10 .tile { padding: 6px 7px; display: grid; align-content: start; gap: 2px; }
.bs10 .sh { position: absolute; left: 6px; right: 6px; bottom: -14px; border-radius: 9px 9px 0 0; background: linear-gradient(180deg, #ececec, #d9d9d9); will-change: height; }
.bs10 .gr { position: absolute; left: 50%; top: 4px; width: 16px; height: 2.2px; margin-left: -8px; border-radius: 2px; background: #9a9a9a; }
.bs10 .rw { position: absolute; left: 9px; right: 9px; height: 12px; display: flex; align-items: center; gap: 5px; will-change: opacity, transform; }
.bs10 .rw .dt { width: 8px; height: 8px; border-radius: 50%; background: #2a2a2a; color: #eee; flex: none; display: grid; place-items: center; font-size: 4.4px; font-weight: 700; }
.bs10 .rw .tx1 { font-size: 6.2px; }
.bs10 .rw .tx3 { margin-left: auto; }
`);
function BottomSheet({ c }) {
    (0, w7_1.useLang)();
    const bg = (0, react_1.useRef)(null), sh = (0, react_1.useRef)(null);
    const rows = (0, react_1.useRef)([]);
    (0, w7_1.useEngine)(c, () => {
        const h = (0, dim_1.spring)(DET[0], [200, 19]);
        let grab = null;
        const tr = new dim_1.Track();
        c.h.down = p => { if (p.y < H - h.x - 8)
            return; grab = { y0: p.y, h0: h.x }; tr.reset(); tr.push(0, p.y, c.now); };
        c.h.move = p => { if (!grab)
            return; h.snap((0, dim_1.rubber)(grab.h0 + grab.y0 - p.y, DET[0], DET[2])); tr.push(0, p.y, c.now); };
        c.h.up = () => {
            if (!grab)
                return;
            grab = null;
            const aim = h.x - (0, dim_1.project)(tr.vel().y); // where the fling would carry it
            const to = DET.reduce((a, b) => (Math.abs(b - aim) < Math.abs(a - aim) ? b : a));
            h.v = -tr.vel().y;
            h.set(to);
        };
        c.frame = dt => {
            if (!grab)
                h.step(dt);
            const t = (0, dim_1.clamp)((h.x - DET[0]) / (DET[2] - DET[0]), 0, 1.1);
            if (sh.current) {
                sh.current.style.height = `${(h.x + 14).toFixed(2)}px`;
                sh.current.style.boxShadow = (0, dim_1.elev)(0.5 + t * 0.6);
            }
            if (bg.current) {
                bg.current.style.transform = `scale(${(1 - t * 0.07).toFixed(4)}) translateY(${(t * 3).toFixed(2)}px)`;
                bg.current.style.filter = `brightness(${(1 - t * 0.45).toFixed(3)})`;
            }
            rows.current.forEach((el, i) => {
                if (!el)
                    return;
                const on = (0, dim_1.clamp)((h.x - (20 + i * 15)) / 14, 0, 1); // each row arrives as the sheet reaches it
                el.style.opacity = on.toFixed(3);
                el.style.transform = `translateY(${((1 - on) * 6).toFixed(2)}px)`;
            });
        };
        c.demo(async (g) => {
            const top = () => H - h.x + 4;
            await g.wait(900);
            await g.to(75, top(), 500);
            await g.down();
            await g.drag([[75, top() - 20], [75, H - 64]], 700);
            await g.up();
            await g.wait(1200); // to half, placed
            await g.to(75, top(), 400);
            await g.down();
            await g.drag([[75, top() - 18]], 120);
            await g.up();
            await g.wait(1500); // a flick: full
            await g.to(75, top(), 500);
            await g.down();
            await g.drag([[75, top() + 14], [75, top() + 26]], 130);
            await g.up();
            await g.wait(1400); // flicked down: past half, to peek
            await g.to(75, top(), 400);
            await g.down();
            await g.drag([[75, top() + 12]], 400);
            await g.up();
            await g.wait(1000); // below peek: rubber, then back
            await g.to(W * 0.5, 40, 600);
            await g.wait(500);
        });
    });
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsxs)("div", { ref: bg, className: "bg9", children: [(0, jsx_runtime_1.jsxs)("div", { className: "tile", style: { left: 8, top: 8, width: 134, height: 30 }, children: [(0, jsx_runtime_1.jsx)("span", { className: "tx1", children: L('Good morning, Mia', '早上好，Mia') }), (0, jsx_runtime_1.jsx)("span", { className: "tx2", children: L('Lisbon · 18° · light rain', '里斯本 · 18° · 小雨') })] }), (0, jsx_runtime_1.jsxs)("div", { className: "tile", style: { left: 8, top: 42, width: 65, height: 40 }, children: [(0, jsx_runtime_1.jsx)("span", { className: "tx3", children: L('Walk to work', '步行上班') }), (0, jsx_runtime_1.jsx)("span", { className: "tx1", style: { fontSize: 11 }, children: L('12 min', '12 分钟') })] }), (0, jsx_runtime_1.jsxs)("div", { className: "tile", style: { left: 77, top: 42, width: 65, height: 40 }, children: [(0, jsx_runtime_1.jsx)("span", { className: "tx3", children: L('Saved places', '收藏地点') }), (0, jsx_runtime_1.jsx)("span", { className: "tx1", style: { fontSize: 11 }, children: "8" })] }), (0, jsx_runtime_1.jsxs)("div", { className: "tile", style: { left: 8, top: 86, width: 134, height: 26 }, children: [(0, jsx_runtime_1.jsx)("span", { className: "tx3", children: L('Nearby coffee', '附近的咖啡') }), (0, jsx_runtime_1.jsx)("span", { className: "tx2", children: L('Pull up the sheet', '把抽屉拉上来') })] })] }), (0, jsx_runtime_1.jsxs)("div", { ref: sh, className: "sh", children: [(0, jsx_runtime_1.jsx)("span", { className: "gr" }), Array.from({ length: ROWS }, (_, i) => ((0, jsx_runtime_1.jsxs)("div", { ref: el => { rows.current[i] = el; }, className: "rw", style: { top: 11 + i * 15 }, children: [(0, jsx_runtime_1.jsx)("span", { className: "dt", children: i + 1 }), (0, jsx_runtime_1.jsx)("span", { className: "tx1 dk", children: L(NEAR[i][0], NEAR[i][1]) }), (0, jsx_runtime_1.jsx)("span", { className: "tx3 dk", children: NEAR[i][2] })] }, i)))] })] }));
}
const buildBottomSheet = (s) => (0, w7_1.mount)(s, W, H, 'bs10 dm10', BottomSheet);
exports.buildBottomSheet = buildBottomSheet;
builders.buildBottomSheet = exports.buildBottomSheet;
}
// @card buildLiftReorder
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildLiftReorder = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 07·14 Lift & Reorder 拾起重排 — Height. Press a row and it rises off the list: it grows a little, its shadow
   lengthens and softens, and it tips slightly with the speed you move it, like something held. The other rows
   step out of its way on springs. Let go and it lowers into its place, landing with a small settle as the
   shadow draws back under it. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const X = 14, RW = 122, RH = 17, Y0 = 16, GAP = 22;
const slot = (i) => Y0 + i * GAP;
const ROWS = [
    { icon: 'download', t: ['Inbox', '收件箱'] }, { icon: 'file', t: ['Drafts', '草稿'] }, { icon: 'plane', t: ['Sent', '已发送'] }, { icon: 'bookmark', t: ['Archive', '归档'] },
];
W7.css(`
.lr10 .rw { position: absolute; left: ${X}px; width: ${RW}px; height: ${RH}px; border-radius: 5px; background: linear-gradient(180deg, #2b2b2b, #232323);
  display: flex; align-items: center; gap: 6px; padding: 0 7px 0 4px; font-size: 6.8px; color: #dedede; will-change: transform; transform-origin: 50% 50%; }
.lr10 .rw .ic { width: 11px; height: 11px; border-radius: 3px; background: #3a3a3a; display: grid; place-items: center; color: #cfcfcf; flex: none; }
.lr10 .rw .sp { flex: 1; }
.lr10 .rw .gp { width: 7px; display: grid; gap: 1.2px; }
.lr10 .rw .gp i { height: .9px; border-radius: 1px; background: #6a6a6a; }
.lr10 .pv { position: absolute; perspective: 200px; inset: 0; }
`);
function LiftReorder({ c }) {
    (0, w7_1.useLang)();
    const els = (0, react_1.useRef)([]);
    (0, w7_1.useEngine)(c, () => {
        let order = ROWS.map((_, i) => i);
        const k = ROWS.map((_, i) => ({ y: (0, dim_1.spring)(slot(i)), z: (0, dim_1.spring)(0, [260, 22]), s: (0, dim_1.spring)(1, [320, 14]), r: (0, dim_1.spring)(0, [200, 20]) }));
        let held = null;
        const tr = new dim_1.Track();
        const place = () => order.forEach((id, i) => { if (!held || held.id !== id)
            k[id].y.set(slot(i)); });
        c.h.down = p => {
            const i = Math.round((p.y - Y0 - RH / 2) / GAP);
            if (p.x < X || p.x > X + RW || i < 0 || i >= ROWS.length)
                return;
            const id = order[i];
            held = { id, off: p.y - k[id].y.x };
            k[id].z.set(1);
            k[id].s.set(1.045);
            tr.reset();
            tr.push(0, p.y, c.now);
        };
        c.h.move = p => {
            if (!held)
                return;
            const q = k[held.id];
            q.y.snap((0, dim_1.rubber)(p.y - held.off, slot(0), slot(ROWS.length - 1)));
            tr.push(0, p.y, c.now);
            q.r.set((0, dim_1.clamp)(-tr.vel().y * 0.05, -14, 14)); // tips with the speed it's carried
            const to = (0, dim_1.clamp)(Math.round((q.y.x - Y0) / GAP), 0, ROWS.length - 1);
            if (order.indexOf(held.id) !== to) {
                order = order.filter(x => x !== held.id);
                order.splice(to, 0, held.id);
                place();
            }
        };
        c.h.up = () => {
            if (!held)
                return;
            const q = k[held.id];
            q.y.set(slot(order.indexOf(held.id)));
            q.z.set(0);
            q.r.set(0);
            q.s.set(1);
            q.s.v = -1.4; // a small settle as it lands
            held = null;
        };
        c.frame = dt => {
            k.forEach((q, id) => {
                if (!(held && held.id === id))
                    q.y.step(dt);
                q.z.step(dt);
                q.s.step(dt);
                q.r.step(dt);
                const el = els.current[id];
                if (!el)
                    return;
                el.style.transform = `translate3d(0, ${q.y.x.toFixed(2)}px, ${(q.z.x * 14).toFixed(2)}px) rotateX(${q.r.x.toFixed(2)}deg) scale(${q.s.x.toFixed(4)})`;
                el.style.boxShadow = (0, dim_1.elev)(0.12 + q.z.x * 0.95);
                el.style.zIndex = String(q.z.x > 0.02 ? 10 : 1);
                el.style.filter = `brightness(${(1 + q.z.x * 0.12).toFixed(3)})`;
            });
        };
        c.demo(async (g) => {
            order = ROWS.map((_, i) => i);
            place(); // back to the first order, on springs
            const lift = async (from, to, ms) => {
                await g.to(100, slot(from) + RH / 2, 500);
                await g.down();
                await g.wait(250);
                await g.drag([[100, slot(from) + RH / 2 + (to - from) * GAP * 0.6], [100, slot(to) + RH / 2]], ms);
                await g.wait(200);
                await g.up();
            };
            await g.wait(700);
            await lift(0, 2, 700);
            await g.wait(1000);
            await lift(3, 0, 600);
            await g.wait(1000);
            await lift(1, 3, 650);
            await g.wait(1100);
            await g.to(W * 0.5, H - 4, 600);
            await g.wait(500);
        });
    });
    return ((0, jsx_runtime_1.jsx)("div", { className: "pv", children: ROWS.map((r, i) => ((0, jsx_runtime_1.jsxs)("div", { ref: el => { els.current[i] = el; }, className: "rw", style: { top: 0 }, children: [(0, jsx_runtime_1.jsx)("span", { className: "ic", dangerouslySetInnerHTML: { __html: icon(r.icon, 7, { sw: 2.2 }) } }), L(...r.t), (0, jsx_runtime_1.jsx)("span", { className: "sp" }), (0, jsx_runtime_1.jsxs)("span", { className: "gp", children: [(0, jsx_runtime_1.jsx)("i", {}), (0, jsx_runtime_1.jsx)("i", {}), (0, jsx_runtime_1.jsx)("i", {})] })] }, i))) }));
}
const buildLiftReorder = (s) => (0, w7_1.mount)(s, W, H, 'lr10 dm10', LiftReorder);
exports.buildLiftReorder = buildLiftReorder;
builders.buildLiftReorder = exports.buildLiftReorder;
}
// @card buildKeyPress
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildKeyPress = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 07·15 Key Press 按键行程 — Height. Three keys with real travel, each tuned to a different weight: light (quick,
   springy), medium, and heavy (slow, damped, deep). Press and the cap travels down its own height, its side
   wall shortening and its shadow tucking in; hold and it bottoms out. Let go and it comes back up at its own
   speed: the light one bounces, the heavy one rises without a wobble. The light above each key glows while
   it's down. The dots on a cap say its weight. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const KW = 34, KH = 34, GAP = 10, KX = (W - KW * 3 - GAP * 2) / 2, KY = 46, WALL = 6;
const TUNE = [{ k: 900, d: 16, travel: 4.4 }, { k: 420, d: 22, travel: 5.2 }, { k: 180, d: 26, travel: 6 }];
W7.css(`
.kp10 .wl { position: absolute; top: ${KY - 2}px; width: ${KW + 4}px; height: ${KH + WALL + 4}px; border-radius: 8px; background: #0b0b0b; box-shadow: inset 0 1px 2px rgba(0,0,0,.8), 0 .5px 0 rgba(255,255,255,.05); }
.kp10 .kc { position: absolute; top: ${KY}px; width: ${KW}px; height: ${KH}px; border-radius: 6px; will-change: transform, box-shadow;
  background: linear-gradient(170deg, #4a4a4a, #333); display: flex; align-items: center; justify-content: center; gap: 3px; }
.kp10 .kc i { width: 3px; height: 3px; border-radius: 50%; background: #9a9a9a; }
.kp10 .led { position: absolute; top: ${KY - 14}px; width: 8px; height: 2.4px; border-radius: 1.2px; background: #333; will-change: background, box-shadow; }
.kp10 .kl { position: absolute; top: ${KY + KH + WALL + 9}px; width: ${KW}px; text-align: center; }
`);
const WEIGHT = [['Light', '轻'], ['Medium', '中'], ['Heavy', '重']];
function KeyPress({ c }) {
    (0, w7_1.useLang)();
    const caps = (0, react_1.useRef)([]), leds = (0, react_1.useRef)([]);
    (0, w7_1.useEngine)(c, () => {
        const s = TUNE.map(t => new dim_1.Spring(0, t.k, t.d)); // 0 up, 1 at the bottom
        const glow = TUNE.map(() => new dim_1.Spring(0, 200, 26));
        let down = -1, at = 0;
        const which = (p) => { const i = Math.floor((p.x - KX + GAP / 2) / (KW + GAP)); return p.y > KY - 8 && p.y < KY + KH + 10 && i >= 0 && i < 3 ? i : -1; };
        c.h.down = p => { down = which(p); if (down >= 0) {
            s[down].set(0.82);
            glow[down].set(1);
            at = c.now;
        } };
        c.h.up = () => { if (down < 0)
            return; s[down].set(0); glow[down].set(0); down = -1; };
        c.frame = dt => {
            if (down >= 0 && c.now - at > 0.18)
                s[down].set(1); // held: it bottoms out
            s.forEach((q, i) => {
                q.step(dt);
                glow[i].step(dt);
                const t = (0, dim_1.clamp)(q.x, -0.25, 1.05), d = t * TUNE[i].travel, wall = WALL - d;
                const el = caps.current[i];
                if (el) {
                    el.style.transform = `translateY(${(0, dim_1.f)(d)}px)`;
                    // the side wall is a solid band under the cap; the drop shadow shortens as it goes down
                    el.style.boxShadow = `0 ${(0, dim_1.f)(Math.max(0.5, wall))}px 0 #1c1c1c, 0 ${(0, dim_1.f)(Math.max(0.5, wall) + 0.5)}px 0 #121212, 0 ${(0, dim_1.f)(wall + 2)}px ${(0, dim_1.f)(2 + wall)}px rgba(0,0,0,.6), inset 0 .75px 0 rgba(255,255,255,.12)`;
                    el.style.filter = `brightness(${(0, dim_1.f)(1 - t * 0.12, 3)})`;
                }
                const ld = leds.current[i];
                if (ld) {
                    const g = glow[i].x, v = Math.round(51 + g * 190);
                    ld.style.background = `rgb(${v},${v},${v})`;
                    ld.style.boxShadow = `0 0 ${(0, dim_1.f)(g * 6)}px rgba(255,255,255,${(0, dim_1.f)(g * 0.6, 3)})`;
                }
            });
        };
        c.demo(async (g) => {
            const x = (i) => KX + i * (KW + GAP) + KW / 2;
            await g.wait(900);
            for (let i = 0; i < 3; i++) {
                await g.tap(x(i), KY + KH / 2, 110);
                await g.wait(800);
            }
            await g.to(x(2), KY + KH / 2, 400);
            await g.down();
            await g.wait(700);
            await g.up();
            await g.wait(900);
            await g.to(x(0), KY + KH / 2, 500);
            for (let n = 0; n < 4; n++) {
                await g.down();
                await g.wait(70);
                await g.up();
                await g.wait(110);
            }
            await g.wait(800);
            await g.to(W * 0.5, H - 3, 600);
            await g.wait(500);
        });
    });
    return ((0, jsx_runtime_1.jsx)(jsx_runtime_1.Fragment, { children: TUNE.map((_, i) => {
            const x = KX + i * (KW + GAP);
            return ((0, jsx_runtime_1.jsxs)(react_1.default.Fragment, { children: [(0, jsx_runtime_1.jsx)("span", { className: "wl", style: { left: x - 2 } }), (0, jsx_runtime_1.jsx)("i", { ref: el => { leds.current[i] = el; }, className: "led", style: { left: x + KW / 2 - 4 } }), (0, jsx_runtime_1.jsx)("div", { ref: el => { caps.current[i] = el; }, className: "kc", style: { left: x }, children: Array.from({ length: i + 1 }, (_, k) => (0, jsx_runtime_1.jsx)("i", {}, k)) }), (0, jsx_runtime_1.jsx)("span", { className: "kl tx3", style: { left: x }, children: L(...WEIGHT[i]) })] }, i));
        }) }));
}
const buildKeyPress = (s) => (0, w7_1.mount)(s, W, H, 'kp10 dm10', KeyPress);
exports.buildKeyPress = buildKeyPress;
builders.buildKeyPress = exports.buildKeyPress;
}
// @card buildPullRefresh
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildPullRefresh = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 07·16 Pull to Refresh 下拉刷新 — Height. Pull the list down: it follows with growing resistance, and a ring above
   it draws itself in proportion to the pull. When the ring closes it gives a small pop, so you can feel the point
   where letting go will refresh. Let go there and the list holds open while the ring spins; then a new row
   grows in at the top, pushing the others down, and the list springs back up. Let go short and it just
   springs back. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const LX = 10, LW = 130, RH = 18, RG = 4, LY = 8, THR = 34;
const ICONS = ['heart', 'star', 'bolt', 'cloud', 'bell', 'mic', 'bookmark', 'file'];
const MSG = [
    ['Ana', 'Ana', 'Loved your photo', '赞了你的照片', 'now'], ['Leo', 'Leo', 'Starred “Launch plan”', '收藏了《上线计划》', '1m'],
    ['Build', '构建', 'Deploy finished', '部署完成', '2m'], ['Backup', '备份', '312 photos synced', '已同步 312 张照片', '9:41'],
    ['Calendar', '日历', 'Standup at 10:00', '10:00 站会', '9:30'], ['Mia', 'Mia', 'Voice note · 0:42', '语音消息 · 0:42', '9:12'],
    ['Reading', '稍后读', '3 new articles', '3 篇新文章', '8:50'], ['Mia', 'Mia', 'Sent Q3 report.pdf', '发来 Q3 报告.pdf', '8:31'],
];
W7.css(`
.pr10 .ls { position: absolute; left: 0; right: 0; top: 0; bottom: 0; will-change: transform; }
.pr10 .rw10 { position: absolute; left: ${LX}px; width: ${LW}px; height: ${RH}px; border-radius: 5px; background: linear-gradient(180deg, #2a2a2a, #222);
  display: flex; align-items: center; gap: 6px; padding: 0 7px; box-shadow: inset 0 .75px 0 rgba(255,255,255,.05); will-change: transform, opacity; transform-origin: 50% 0; }
.pr10 .rw10 .ic { width: 10px; height: 10px; border-radius: 3px; background: #3c3c3c; color: #d6d6d6; display: grid; place-items: center; flex: none; }
.pr10 .rw10 .tx1 { font-size: 6.2px; }
.pr10 .rw10 .tx2 { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.pr10 .rg { position: absolute; left: ${W / 2 - 8}px; top: 0; width: 16px; height: 16px; will-change: transform, opacity; }
.pr10 .rg circle { fill: none; stroke-width: 2; stroke-linecap: round; }
`);
function PullRefresh({ c }) {
    (0, w7_1.useLang)();
    const ls = (0, react_1.useRef)(null), rg = (0, react_1.useRef)(null), arc = (0, react_1.useRef)(null);
    const els = (0, react_1.useRef)([]);
    (0, w7_1.useEngine)(c, () => {
        const y = (0, dim_1.spring)(0, [230, 24]), pop = (0, dim_1.spring)(1, [500, 14]), spin = (0, dim_1.spring)(0, [120, 20]);
        let rows = [3, 4, 5, 6, 7].map(id => ({ id, h: (0, dim_1.spring)(1) }));
        let next = 2, grab = null, armed = false, busy = 0, ang = 0;
        c.h.down = (p) => { if (busy)
            return; grab = { y0: p.y }; };
        c.h.move = (p) => {
            if (!grab)
                return;
            const d = Math.max(0, p.y - grab.y0);
            y.snap(d * 0.62 / (1 + d / 220)); // more pull, more resistance
            const on = y.x >= THR;
            if (on !== armed) {
                armed = on;
                if (on)
                    pop.v = 9;
            } // the ring closes: a small pop
        };
        c.h.up = () => {
            if (!grab)
                return;
            grab = null;
            if (armed) {
                busy = c.now;
                y.set(THR - 2);
                spin.set(1);
            }
            else
                y.set(0);
            armed = false;
        };
        c.frame = dt => {
            if (busy && c.now - busy > 1.3) { // done: a new row grows in at the top and the list goes home
                busy = 0;
                spin.set(0);
                const id = next;
                next = (next + ICONS.length - 1) % ICONS.length;
                rows = [{ id, h: (0, dim_1.spring)(0, [190, 20]).set(1) }, ...rows];
                const last = rows[rows.length - 1];
                last.h.set(0);
                y.set(0);
            }
            if (!grab)
                y.step(dt);
            pop.step(dt);
            spin.step(dt);
            rows.forEach(r => r.h.step(dt));
            rows = rows.filter((r, i) => !(i === rows.length - 1 && r.h.to === 0 && r.h.x < 0.01 && rows.length > 5));
            if (ls.current)
                ls.current.style.transform = `translateY(${(0, dim_1.f)(y.x)}px)`;
            let top = LY;
            const shown = new Set();
            rows.forEach(r => {
                const el = els.current[r.id];
                if (!el)
                    return;
                shown.add(r.id);
                const k = (0, dim_1.clamp)(r.h.x, 0, 1.1);
                el.style.transform = `translateY(${(0, dim_1.f)(top)}px) scaleY(${(0, dim_1.f)(Math.max(0.001, Math.min(1, k)), 3)})`;
                el.style.opacity = (0, dim_1.f)((0, dim_1.clamp)(k * 1.6 - 0.4, 0, 1), 3);
                el.style.visibility = 'visible';
                top += (RH + RG) * r.h.x;
            });
            els.current.forEach((el, i) => { if (el && !shown.has(i))
                el.style.visibility = 'hidden'; });
            // the ring: drawn by the pull, then spinning while it refreshes
            const t = (0, dim_1.clamp)(y.x / THR, 0, 1), s = spin.x;
            ang += dt * 360 * 1.6 * s;
            if (rg.current) {
                rg.current.style.transform = `translateY(${(0, dim_1.f)(y.x / 2 - 4)}px) rotate(${(0, dim_1.f)(t * 220 + ang)}deg) scale(${(0, dim_1.f)(0.6 + t * 0.4 * pop.x, 3)})`;
                rg.current.style.opacity = (0, dim_1.f)((0, dim_1.clamp)(y.x / 12, 0, 1), 3);
            }
            if (arc.current) {
                const len = 2 * Math.PI * 6, fill = s > 0.02 ? 0.72 : t * 0.92;
                arc.current.style.strokeDasharray = `${(0, dim_1.f)(len * fill)} ${(0, dim_1.f)(len)}`;
                const v = Math.round(110 + (t >= 1 || s > 0.02 ? 120 : t * 60));
                arc.current.style.stroke = `rgb(${v},${v},${v})`;
            }
        };
        c.demo(async (g) => {
            await g.wait(900);
            await g.to(75, 40, 500);
            await g.down();
            await g.drag([[75, 62]], 700);
            await g.wait(200);
            await g.up();
            await g.wait(900); // short: back
            await g.to(75, 40, 400);
            await g.down();
            await g.drag([[75, 70], [75, 110]], 1100);
            await g.wait(300);
            await g.up();
            await g.wait(2600);
            await g.to(75, 40, 400);
            await g.down();
            await g.drag([[75, 112]], 900);
            await g.wait(200);
            await g.up();
            await g.wait(2600);
            await g.to(W * 0.5, H - 3, 600);
            await g.wait(500);
        });
    });
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("div", { ref: rg, className: "rg", children: (0, jsx_runtime_1.jsx)("svg", { width: "16", height: "16", viewBox: "0 0 16 16", children: (0, jsx_runtime_1.jsx)("circle", { ref: arc, cx: "8", cy: "8", r: "6" }) }) }), (0, jsx_runtime_1.jsx)("div", { ref: ls, className: "ls", children: ICONS.map((ic, i) => ((0, jsx_runtime_1.jsxs)("div", { ref: el => { els.current[i] = el; }, className: "rw10", style: { top: 0, visibility: 'hidden' }, children: [(0, jsx_runtime_1.jsx)("span", { className: "ic", dangerouslySetInnerHTML: { __html: icon(ic, 6.5, { sw: 2.3 }) } }), (0, jsx_runtime_1.jsx)("span", { className: "tx1", children: L(MSG[i][0], MSG[i][1]) }), (0, jsx_runtime_1.jsx)("span", { className: "tx2", children: L(MSG[i][2], MSG[i][3]) }), (0, jsx_runtime_1.jsx)("span", { className: "tx3", children: L(MSG[i][4], MSG[i][4] === 'now' ? '刚刚' : MSG[i][4].replace('m', ' 分钟')) })] }, ic))) })] }));
}
const buildPullRefresh = (s) => (0, w7_1.mount)(s, W, H, 'pr10 dm10', PullRefresh);
exports.buildPullRefresh = buildPullRefresh;
builders.buildPullRefresh = exports.buildPullRefresh;
}
// @card buildAccordion
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildAccordion = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 07·17 Accordion 手风琴 — Height. Three sections; one is open at a time. Tap a closed one and it grows open on a
   spring while the open one folds shut, so the sections below are pushed and pulled by real heights rather than
   jumping. The open section lifts slightly off the page, its chevron turns over with a little overshoot, and its
   lines arrive one after another as there's room for them. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const X = 12, SW = 126, HH = 17, GAP = 4, Y0 = 10;
const SECS = [
    { ic: 'bell', t: ['Notifications', '通知'], sum: ['On', '开'], body: 40, btn: ['Edit', '编辑'],
        lines: [[['Push', '推送'], ['On', '开']], [['Email digest', '邮件摘要'], ['Weekly', '每周']], [['Quiet hours', '勿扰时段'], ['22:00–7:00', '22:00–7:00']]] },
    { ic: 'user', t: ['Account', '账户'], sum: ['Mia Chen', 'Mia Chen'], body: 34,
        lines: [[['Signed in as', '当前登录'], ['Mia Chen', 'Mia Chen']], [['Two-step sign-in', '两步验证'], ['On', '开']]] },
    { ic: 'cloud', t: ['Storage', '存储'], sum: ['62%', '62%'], body: 40, btn: ['Manage', '管理'],
        lines: [[['Used', '已用'], ['62 of 100 GB', '62 / 100 GB']], [['Photos', '照片'], ['41 GB', '41 GB']], [['Backup', '备份'], ['Daily', '每天']]] },
];
W7.css(`
.ac10 .sc { position: absolute; left: ${X}px; width: ${SW}px; border-radius: 6px; overflow: hidden; background: linear-gradient(180deg, #282828, #202020); will-change: transform, height, box-shadow; }
.ac10 .ahr { position: absolute; left: 0; right: 0; top: 0; height: ${HH}px; display: flex; align-items: center; gap: 6px; padding: 0 7px; }
.ac10 .ahr .ic { width: 10px; height: 10px; border-radius: 3px; background: #3e3e3e; color: #e0e0e0; display: grid; place-items: center; flex: none; }
.ac10 .ahr .tx3 { margin-left: auto; }
.ac10 .ahr .tx1 { font-size: 6.4px; }
.ac10 .ahr .cv { margin-left: 4px; display: flex; color: #9a9a9a; will-change: transform; }
.ac10 .bd .kv { position: absolute; left: 24px; right: 12px; display: flex; justify-content: space-between; will-change: opacity, transform; }
.ac10 .bd .kv .tx3 { color: #cfcfcf; }
.ac10 .bd b { position: absolute; left: 24px; height: 9px; padding: 0 6px; border-radius: 4.5px; background: #e4e4e4; color: #151515; font-size: 5px; font-weight: 600; line-height: 9px; will-change: opacity, transform; }
`);
function Accordion({ c }) {
    (0, w7_1.useLang)();
    const els = (0, react_1.useRef)([]), cvs = (0, react_1.useRef)([]);
    const lns = (0, react_1.useRef)(SECS.map(() => []));
    (0, w7_1.useEngine)(c, () => {
        const o = SECS.map((_, i) => (0, dim_1.spring)(i === 0 ? 1 : 0, [210, 22]));
        const cv = SECS.map((_, i) => (0, dim_1.spring)(i === 0 ? 1 : 0, [260, 15]));
        let open = 0;
        const pick = (i) => { open = open === i ? -1 : i; o.forEach((s, k) => s.set(k === open ? 1 : 0)); cv.forEach((s, k) => s.set(k === open ? 1 : 0)); };
        c.h.up = (p) => {
            let y = Y0;
            for (let i = 0; i < SECS.length; i++) {
                if (p.x >= X && p.x <= X + SW && p.y >= y && p.y <= y + HH) {
                    pick(i);
                    return;
                }
                y += HH + SECS[i].body * Math.max(0, o[i].x) + GAP;
            }
        };
        c.frame = dt => {
            let y = Y0;
            SECS.forEach((sc, i) => {
                o[i].step(dt);
                cv[i].step(dt);
                const k = Math.max(0, o[i].x), el = els.current[i];
                if (el) {
                    el.style.transform = `translateY(${(0, dim_1.f)(y)}px)`;
                    el.style.height = `${(0, dim_1.f)(HH + sc.body * k)}px`;
                    el.style.boxShadow = (0, dim_1.elev)(0.18 + (0, dim_1.clamp)(k, 0, 1) * 0.55);
                    el.style.zIndex = String(k > 0.02 ? 2 : 1);
                }
                const ch = cvs.current[i];
                if (ch)
                    ch.style.transform = `rotate(${(0, dim_1.f)(cv[i].x * 180)}deg)`;
                lns.current[i].forEach((ln, j) => {
                    if (!ln)
                        return;
                    const on = (0, dim_1.clamp)((k * sc.body - (4 + j * 7)) / 8, 0, 1); // each line arrives once there's room for it
                    ln.style.opacity = (0, dim_1.f)(on, 3);
                    ln.style.transform = `translateY(${(0, dim_1.f)((1 - on) * -4)}px)`;
                });
                y += HH + sc.body * k + GAP;
            });
        };
        c.demo(async (g) => {
            const hy = (i) => { let y = Y0; for (let k = 0; k < i; k++)
                y += HH + SECS[k].body * Math.max(0, o[k].x) + GAP; return y + HH / 2; };
            if (open !== 0)
                pick(0);
            await g.wait(1000);
            await g.tap(60, hy(1));
            await g.wait(1300);
            await g.tap(60, hy(2));
            await g.wait(1300);
            await g.tap(60, hy(0));
            await g.wait(1300);
            await g.tap(60, hy(0));
            await g.wait(1100); // tapped again: all shut
            await g.tap(60, hy(0));
            await g.wait(1000);
            await g.to(W * 0.5, H - 3, 600);
            await g.wait(400);
        });
    });
    return ((0, jsx_runtime_1.jsx)(jsx_runtime_1.Fragment, { children: SECS.map((sc, i) => ((0, jsx_runtime_1.jsxs)("div", { ref: el => { els.current[i] = el; }, className: "sc", style: { top: 0 }, children: [(0, jsx_runtime_1.jsxs)("div", { className: "ahr", children: [(0, jsx_runtime_1.jsx)("span", { className: "ic", dangerouslySetInnerHTML: { __html: icon(sc.ic, 6.5, { sw: 2.3 }) } }), (0, jsx_runtime_1.jsx)("span", { className: "tx1", children: L(...sc.t) }), (0, jsx_runtime_1.jsx)("span", { className: "tx3", children: L(...sc.sum) }), (0, jsx_runtime_1.jsx)("span", { ref: el => { cvs.current[i] = el; }, className: "cv", dangerouslySetInnerHTML: { __html: icon('chevron', 7, { sw: 2.2 }) } })] }), (0, jsx_runtime_1.jsxs)("div", { className: "bd", children: [sc.lines.map(([k, v], j) => (0, jsx_runtime_1.jsxs)("span", { ref: el => { lns.current[i][j] = el; }, className: "kv", style: { top: HH + 1 + j * 7 }, children: [(0, jsx_runtime_1.jsx)("span", { className: "tx2", children: L(...k) }), (0, jsx_runtime_1.jsx)("span", { className: "tx3", children: L(...v) })] }, j)), sc.btn && (0, jsx_runtime_1.jsx)("b", { ref: el => { lns.current[i][sc.lines.length] = el; }, style: { top: HH + 1 + sc.lines.length * 7 + 2 }, children: L(...sc.btn) })] })] }, i))) }));
}
const buildAccordion = (s) => (0, w7_1.mount)(s, W, H, 'ac10 dm10', Accordion);
exports.buildAccordion = buildAccordion;
builders.buildAccordion = exports.buildAccordion;
}
// @card buildLiquidFader
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildLiquidFader = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 07·18 Liquid Fader 液面推子 — Height. A tall fader filled with liquid. Drag up or down and the level follows;
   the surface tips against the motion and sloshes back and forth when you stop, calming over a second. Push past
   the top or bottom and the whole fader stretches like rubber in that direction, then snaps back to its size
   when you let go. The icon at the bottom turns dark exactly where the liquid covers it. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const FW = 36, FH = 90, FX = (W - FW) / 2, FY = (H - FH) / 2;
W7.css(`
.lf10 .fdr { position: absolute; left: ${FX}px; top: ${FY}px; width: ${FW}px; height: ${FH}px; border-radius: 12px; overflow: hidden; will-change: transform;
  background: linear-gradient(180deg, #262626, #1e1e1e); box-shadow: inset 0 0 0 .6px rgba(255,255,255,.06), 0 3px 10px rgba(0,0,0,.5); }
.lf10 .fdr svg { position: absolute; inset: 0; }
.lf10 .lic { position: absolute; left: 0; right: 0; bottom: 9px; display: flex; justify-content: center; }
.lf10 .lic.a { color: #bdbdbd; }
.lf10 .lic.b { color: #161616; }
.lf10 .clip { position: absolute; inset: 0; will-change: clip-path; }
.lf10 .tk { position: absolute; left: ${FX + FW + 7}px; width: 4px; height: 1.2px; border-radius: 1px; background: #3a3a3a; }
.lf10 .pc { position: absolute; right: ${W - FX + 8}px; top: 0; font-size: 9px; font-weight: 700; color: #ededed; font-variant-numeric: tabular-nums; will-change: transform; }
.lf10 .nm4 { position: absolute; right: ${W - FX + 8}px; top: 0; will-change: transform; }
`);
function LiquidFader({ c }) {
    (0, w7_1.useLang)();
    const gradient = 'lf10g' + (0, react_1.useId)();
    const fd = (0, react_1.useRef)(null), path = (0, react_1.useRef)(null), clip = (0, react_1.useRef)(null);
    const pc = (0, react_1.useRef)(null), nm = (0, react_1.useRef)(null);
    (0, w7_1.useEngine)(c, () => {
        const lv = (0, dim_1.spring)(0.42, [260, 26]); // the level, 0..1
        const tilt = new dim_1.Spring(0, 90, 2.6); // the surface's slope: a lightly damped slosh
        const st = (0, dim_1.spring)(0, [320, 16]); // stretch past an end, in px (+ top, - bottom)
        let grab = null, wob = 0, prev = lv.x;
        c.h.down = (p) => { if (p.x < FX - 10 || p.x > FX + FW + 10)
            return; grab = { y0: p.y, l0: lv.x }; };
        c.h.move = (p) => {
            if (!grab)
                return;
            const raw = grab.l0 + (grab.y0 - p.y) / (FH - 10);
            lv.set((0, dim_1.clamp)(raw, 0, 1));
            const over = raw > 1 ? (raw - 1) * FH : raw < 0 ? raw * FH : 0;
            st.snap(over * 0.45 / (1 + Math.abs(over) / 40));
        };
        c.h.up = () => { if (!grab)
            return; grab = null; st.set(0); };
        c.frame = dt => {
            lv.step(dt);
            if (!grab)
                st.step(dt);
            const vel = (lv.x - prev) / Math.max(dt, 0.001);
            prev = lv.x;
            tilt.set((0, dim_1.clamp)(-vel * 7, -8, 8)); // moving, the surface leans; stopping, it sloshes back through level
            tilt.step(dt);
            wob += dt * 9;
            const top = FH - 4 - lv.x * (FH - 8), a = (0, dim_1.clamp)(tilt.x, -9, 9), b = Math.sin(wob) * Math.min(2, Math.abs(tilt.x) * 0.25);
            const d = `M0 ${(0, dim_1.f)(top - a)} C ${(0, dim_1.f)(FW * 0.35)} ${(0, dim_1.f)(top - a * 0.4 + b)}, ${(0, dim_1.f)(FW * 0.65)} ${(0, dim_1.f)(top + a * 0.4 - b)}, ${FW} ${(0, dim_1.f)(top + a)} L ${FW} ${FH} L 0 ${FH} Z`;
            if (path.current)
                path.current.setAttribute('d', d);
            if (clip.current)
                clip.current.style.clipPath = `path('${d}')`;
            const ly = FY + top - 6; // the reading rides beside the surface
            if (pc.current) {
                const t = `${Math.round((0, dim_1.clamp)(lv.x, 0, 1) * 100)}%`;
                if (pc.current.textContent !== t)
                    pc.current.textContent = t;
                pc.current.style.transform = `translateY(${(0, dim_1.f)(ly)}px)`;
            }
            if (nm.current)
                nm.current.style.transform = `translateY(${(0, dim_1.f)(ly + 12)}px)`;
            if (fd.current) {
                const s = st.x, k = 1 + Math.abs(s) / FH;
                fd.current.style.transformOrigin = s >= 0 ? '50% 100%' : '50% 0%';
                fd.current.style.transform = `scale(${(0, dim_1.f)(1 / Math.sqrt(k), 4)}, ${(0, dim_1.f)(k, 4)})`;
            }
        };
        c.demo(async (g) => {
            const cx = FX + FW / 2;
            await g.wait(900);
            await g.to(cx, 70, 500);
            await g.down();
            await g.drag([[cx, 34]], 500);
            await g.up();
            await g.wait(1300); // up, then it sloshes
            await g.to(cx, 40, 400);
            await g.down();
            await g.drag([[cx, 84]], 380);
            await g.up();
            await g.wait(1300);
            await g.to(cx, 70, 400);
            await g.down();
            await g.drag([[cx, 4]], 900);
            await g.wait(400);
            await g.up();
            await g.wait(1200); // past the top: it stretches
            await g.to(cx, 40, 400);
            await g.down();
            await g.drag([[cx, 66]], 600);
            await g.up();
            await g.wait(1300);
            await g.to(W * 0.5, H - 3, 600);
            await g.wait(400);
        });
    });
    const ic = icon('bolt', 12, { sw: 2 });
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [[0.25, 0.5, 0.75].map(t => (0, jsx_runtime_1.jsx)("i", { className: "tk", style: { top: FY + 4 + (1 - t) * (FH - 8) } }, t)), (0, jsx_runtime_1.jsx)("span", { ref: pc, className: "pc", children: "42%" }), (0, jsx_runtime_1.jsx)("span", { ref: nm, className: "nm4 tx3", children: L('Brightness', '亮度') }), (0, jsx_runtime_1.jsxs)("div", { ref: fd, className: "fdr", children: [(0, jsx_runtime_1.jsx)("span", { className: "lic a", dangerouslySetInnerHTML: { __html: ic } }), (0, jsx_runtime_1.jsxs)("svg", { width: FW, height: FH, children: [(0, jsx_runtime_1.jsx)("defs", { children: (0, jsx_runtime_1.jsxs)("linearGradient", { id: gradient, x1: "0", y1: "0", x2: "0", y2: "1", children: [(0, jsx_runtime_1.jsx)("stop", { offset: "0", stopColor: "#f4f4f4" }), (0, jsx_runtime_1.jsx)("stop", { offset: "1", stopColor: "#cfcfcf" })] }) }), (0, jsx_runtime_1.jsx)("path", { ref: path, fill: `url(#${gradient})` })] }), (0, jsx_runtime_1.jsx)("div", { ref: clip, className: "clip", children: (0, jsx_runtime_1.jsx)("span", { className: "lic b", dangerouslySetInnerHTML: { __html: ic } }) })] })] }));
}
const buildLiquidFader = (s) => (0, w7_1.mount)(s, W, H, 'lf10 dm10', LiquidFader);
exports.buildLiquidFader = buildLiquidFader;
builders.buildLiquidFader = exports.buildLiquidFader;
}
// @card buildMorphPill
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildMorphPill = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 07·19 Morph Pill 胶囊变形 — Height. A small pill at the top of a screen holds a live activity. Tap it and it
   grows down into a full card: the width leads and the height follows a beat behind on a softer spring, so it
   swells rather than scales, and its contents fade in only once there's room. Pull it down and it stretches
   further, like rubber; tap again (or leave it) and it shrinks back into the pill, contents first. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const PW = 40, PH = 13, OW = 132, OH = 70, TOP = 7;
const BG = [
    ['Mia', ['See you at seven', '七点见'], '9:41'], ['Leo', ['Sent a photo', '发来一张照片'], '9:30'],
    ['Ana', ['Thanks!', '谢谢！'], '9:12'], ['Kai', ['Lunch tomorrow?', '明天一起吃午饭？'], '8:50'],
];
W7.css(`
.mp10 .scr .m3 { position: absolute; left: 12px; right: 12px; height: 16px; border-radius: 4px; background: #1b1b1b; display: flex; align-items: center; gap: 4px; padding: 0 6px; }
.mp10 .scr .m3 .tx2 { color: #7a7a7a; }
.mp10 .scr .m3 .tx3 { margin-left: auto; color: #5a5a5a; }
.mp10 .pl { position: absolute; left: 50%; top: ${TOP}px; background: #f0f0f0; color: #111; overflow: hidden; will-change: width, height, transform, border-radius; }
.mp10 .pl .mn { position: absolute; left: 0; right: 0; top: 0; height: ${PH}px; display: flex; align-items: center; padding: 0 6px; gap: 4px; will-change: opacity; }
.mp10 .pl .mn s { width: 6px; height: 6px; border-radius: 50%; background: #1b1b1b; }
.mp10 .pl .mn u { margin-left: auto; display: flex; gap: 1.2px; align-items: flex-end; height: 6px; }
.mp10 .pl .mn u b { width: 1.4px; border-radius: 1px; background: #1b1b1b; will-change: height; }
.mp10 .pl .fu { position: absolute; left: 0; top: 0; width: ${OW}px; height: ${OH}px; will-change: opacity, transform; }
.mp10 .pl .fu .art { position: absolute; left: 10px; top: 10px; width: 26px; height: 26px; border-radius: 7px; background: #1e1e1e; color: #eee; display: grid; place-items: center; }
.mp10 .pl .fu .tt { position: absolute; left: 44px; top: 13px; display: grid; gap: 2px; }
.mp10 .pl .fu .tm { position: absolute; left: 10px; right: 10px; top: 54px; display: flex; justify-content: space-between; }
.mp10 .pl .fu .bar { position: absolute; left: 10px; right: 10px; top: 46px; height: 2.4px; border-radius: 1.2px; background: #c6c6c6; }
.mp10 .pl .fu .bar b { position: absolute; left: 0; top: 0; bottom: 0; border-radius: 1.2px; background: #1b1b1b; }
.mp10 .pl .fu .ct { position: absolute; left: 0; right: 0; top: 53px; display: flex; justify-content: center; gap: 16px; color: #1b1b1b; }
`);
function MorphPill({ c }) {
    (0, w7_1.useLang)();
    const tm = (0, react_1.useRef)(null), pl = (0, react_1.useRef)(null), mn = (0, react_1.useRef)(null), fu = (0, react_1.useRef)(null), bar = (0, react_1.useRef)(null);
    const eq = (0, react_1.useRef)([]);
    (0, w7_1.useEngine)(c, () => {
        const w = (0, dim_1.spring)(PW, [260, 20]), h = (0, dim_1.spring)(PH, [150, 15]); // the width leads; the height follows on a softer spring
        const pull = (0, dim_1.spring)(0, [300, 20]);
        let open = false, at = 0, grab = null;
        const tr = new dim_1.Track();
        const set = (o) => { open = o; at = c.now; w.set(o ? OW : PW); h.set(o ? OH : PH); };
        c.h.down = (p) => { grab = { y0: p.y, moved: false }; tr.reset(); tr.push(0, p.y, c.now); };
        c.h.move = (p) => {
            if (!grab)
                return;
            const d = p.y - grab.y0;
            if (Math.abs(d) > 4)
                grab.moved = true;
            if (grab.moved)
                pull.snap(d > 0 ? d * 0.5 / (1 + d / 60) : d * 0.8);
            tr.push(0, p.y, c.now);
        };
        c.h.up = () => {
            if (!grab)
                return;
            const moved = grab.moved;
            grab = null;
            if (!moved)
                set(!open);
            else if (!open && pull.x > 6)
                set(true);
            else if (open && (pull.x < -10 || tr.vel().y < -200))
                set(false);
            pull.set(0);
            at = c.now;
        };
        c.frame = dt => {
            if (open && !grab && c.now - at > 4)
                set(false); // left alone, it goes back to a pill
            w.step(dt);
            h.step(dt);
            if (!grab?.moved)
                pull.step(dt);
            const ww = Math.max(PW * 0.8, w.x + Math.max(0, pull.x) * 0.25), hh = Math.max(PH * 0.8, h.x + pull.x);
            const t = (0, dim_1.clamp)((h.x - PH) / (OH - PH), 0, 1.2);
            if (pl.current) {
                pl.current.style.width = `${(0, dim_1.f)(ww)}px`;
                pl.current.style.height = `${(0, dim_1.f)(hh)}px`;
                pl.current.style.transform = `translateX(${(0, dim_1.f)(-ww / 2)}px)`;
                pl.current.style.borderRadius = `${(0, dim_1.f)(Math.min(hh / 2, 6.5 + t * 10))}px`;
                pl.current.style.boxShadow = (0, dim_1.elev)(0.2 + t * 0.8);
            }
            if (mn.current)
                mn.current.style.opacity = (0, dim_1.f)((0, dim_1.clamp)(1 - t * 4, 0, 1), 3);
            if (fu.current) {
                const on = (0, dim_1.clamp)((t - 0.62) / 0.3, 0, 1); // contents only once there's room
                fu.current.style.opacity = (0, dim_1.f)(on, 3);
                fu.current.style.transform = `translateX(${(0, dim_1.f)((ww - OW) / 2)}px) translateY(${(0, dim_1.f)((1 - on) * -5)}px) scale(${(0, dim_1.f)(0.94 + on * 0.06, 3)})`;
            }
            eq.current.forEach((b, i) => { if (b)
                b.style.height = `${(0, dim_1.f)(2 + Math.abs(Math.sin(c.now * (5 + i * 1.7) + i)) * 4)}px`; });
            const pc = (c.now * 4) % 100;
            if (bar.current)
                bar.current.style.width = `${(0, dim_1.f)(pc + 1)}%`;
            if (tm.current) {
                const sec = Math.floor(pc / 100 * 222), t = `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
                if (tm.current.textContent !== t)
                    tm.current.textContent = t;
            }
        };
        c.demo(async (g) => {
            if (open)
                set(false);
            await g.wait(1000);
            await g.tap(75, TOP + 6);
            await g.wait(1600);
            await g.tap(75, 40);
            await g.wait(1300);
            await g.to(75, TOP + 6, 400);
            await g.down();
            await g.drag([[75, TOP + 36]], 600);
            await g.wait(200);
            await g.up();
            await g.wait(1300); // pulled down: open
            await g.to(75, 50, 400);
            await g.down();
            await g.drag([[75, 78]], 500);
            await g.wait(300);
            await g.drag([[75, 20]], 200);
            await g.up();
            await g.wait(1300); // stretched, then pushed up: shut
            await g.to(W * 0.5, H - 3, 600);
            await g.wait(500);
        });
    });
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("div", { className: "scr", children: BG.map(([n, m, t], k) => (0, jsx_runtime_1.jsxs)("div", { className: "m3", style: { top: 30 + k * 20 }, children: [(0, jsx_runtime_1.jsx)("span", { className: "tx2", style: { color: '#9a9a9a' }, children: n }), (0, jsx_runtime_1.jsx)("span", { className: "tx2", children: L(m[0], m[1]) }), (0, jsx_runtime_1.jsx)("span", { className: "tx3", children: t })] }, k)) }), (0, jsx_runtime_1.jsxs)("div", { ref: pl, className: "pl", children: [(0, jsx_runtime_1.jsxs)("div", { ref: mn, className: "mn", children: [(0, jsx_runtime_1.jsx)("s", {}), (0, jsx_runtime_1.jsx)("u", { children: [0, 1, 2].map(i => (0, jsx_runtime_1.jsx)("b", { ref: el => { eq.current[i] = el; } }, i)) })] }), (0, jsx_runtime_1.jsxs)("div", { ref: fu, className: "fu", children: [(0, jsx_runtime_1.jsx)("span", { className: "art", dangerouslySetInnerHTML: { __html: icon('play', 12, { sw: 1.9 }) } }), (0, jsx_runtime_1.jsxs)("span", { className: "tt", children: [(0, jsx_runtime_1.jsx)("span", { className: "tx1 dk", style: { fontSize: 7.6 }, children: "Night Drive" }), (0, jsx_runtime_1.jsxs)("span", { className: "tx2 dk", children: ["Lumen \u00B7 ", L('Afterglow', '余晖')] })] }), (0, jsx_runtime_1.jsx)("span", { className: "bar", children: (0, jsx_runtime_1.jsx)("b", { ref: bar }) }), (0, jsx_runtime_1.jsxs)("div", { className: "tm", children: [(0, jsx_runtime_1.jsx)("span", { ref: tm, className: "tx3 dk", children: "0:00" }), (0, jsx_runtime_1.jsx)("span", { className: "tx3 dk", children: "3:42" })] }), (0, jsx_runtime_1.jsxs)("div", { className: "ct", children: [(0, jsx_runtime_1.jsx)("span", { dangerouslySetInnerHTML: { __html: icon('chevL', 8, { sw: 2.2 }) }, style: { display: 'flex' } }), (0, jsx_runtime_1.jsx)("span", { dangerouslySetInnerHTML: { __html: icon('pause', 8, { sw: 2.2 }) }, style: { display: 'flex' } }), (0, jsx_runtime_1.jsx)("span", { dangerouslySetInnerHTML: { __html: icon('chevR', 8, { sw: 2.2 }) }, style: { display: 'flex' } })] })] })] })] }));
}
const buildMorphPill = (s) => (0, w7_1.mount)(s, W, H, 'mp10 dm10', MorphPill);
exports.buildMorphPill = buildMorphPill;
builders.buildMorphPill = exports.buildMorphPill;
}
// @card buildBarDraw
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildBarDraw = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 07·20 Bar Draw 柱高绘制 — Height. Draw the heights of a row of bars with one stroke. Run your finger across and
   each bar reaches for the height under it, landing with a small overshoot of its own, so a fast stroke leaves a
   ripple behind it. A quick stroke doesn't skip bars: the ones you passed over between two samples are filled
   in along the line. Each bar's cap brightens with its height. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const N = 14, BX = 22, BW = 6.2, BG = 2.3, BASE = 102, MAXH = 72;
const bx = (i) => BX + i * (BW + BG);
const DAYS = [['M', '一'], ['T', '二'], ['W', '三'], ['T', '四'], ['F', '五'], ['S', '六'], ['S', '日']];
W7.css(`
.bd10 .hd4 { position: absolute; left: ${BX - 3}px; top: 7px; display: grid; gap: 1.5px; }
.bd10 .ax { position: absolute; left: 4px; width: 14px; text-align: right; font-size: 4.6px; color: #6a6a6a; margin-top: -3px; font-variant-numeric: tabular-nums; }
.bd10 .dy { position: absolute; top: ${BASE + 5}px; width: ${BW}px; text-align: center; font-size: 4.4px; color: #7a7a7a; }
.bd10 .base { position: absolute; left: ${BX - 3}px; width: ${N * (BW + BG) - BG + 6}px; top: ${BASE + 2}px; height: .7px; background: #333; }
.bd10 .br { position: absolute; bottom: ${H - BASE}px; width: ${BW}px; height: 10px; border-radius: 3px; will-change: height, filter;
  background: linear-gradient(180deg, #e6e6e6, #6e6e6e); }
.bd10 .gl { position: absolute; left: ${BX - 3}px; width: ${N * (BW + BG) - BG + 6}px; height: .5px; background: rgba(255,255,255,.06); }
`);
function BarDraw({ c }) {
    (0, w7_1.useLang)();
    const els = (0, react_1.useRef)([]);
    (0, w7_1.useEngine)(c, () => {
        const hs = Array.from({ length: N }, (_, i) => new dim_1.Spring(0.2 + 0.25 * Math.sin(i * 0.6) ** 2, 260, 11));
        let last = null;
        const val = (y) => (0, dim_1.clamp)((BASE - y) / MAXH, 0.04, 1);
        const set = (p) => {
            const i = Math.round((p.x - BX - BW / 2) / (BW + BG));
            if (last) { // fill every bar crossed since the last sample
                const j = Math.round((last.x - BX - BW / 2) / (BW + BG));
                const a = Math.min(i, j), b = Math.max(i, j);
                for (let k = Math.max(0, a); k <= Math.min(N - 1, b); k++) {
                    const u = b === a ? 1 : (k - j) / (i - j);
                    hs[k].set(val(last.y + (p.y - last.y) * u));
                }
            }
            else if (i >= 0 && i < N)
                hs[i].set(val(p.y));
            last = p;
        };
        c.h.down = p => { last = null; set(p); };
        c.h.move = p => set(p);
        c.h.up = () => { last = null; };
        c.frame = dt => {
            hs.forEach((s, i) => {
                s.step(dt);
                const el = els.current[i];
                if (!el)
                    return;
                const k = Math.max(0.03, s.x);
                el.style.height = `${(0, dim_1.f)(k * MAXH)}px`;
                el.style.filter = `brightness(${(0, dim_1.f)(0.45 + (0, dim_1.clamp)(s.x, 0, 1) * 0.65, 3)})`;
            });
        };
        c.demo(async (g) => {
            const X0 = BX + 1, X1 = bx(N - 1) + BW - 1;
            await g.wait(800);
            await g.to(X0, BASE - 30, 500);
            await g.down();
            await g.path(u => [X0 + (X1 - X0) * u, BASE - 40 - Math.sin(u * Math.PI * 2) * 32], 1300, u => u);
            await g.up();
            await g.wait(1100); // a wave
            await g.to(X1, BASE - 74, 500);
            await g.down();
            await g.path(u => [X1 - (X1 - X0) * u, BASE - 74 + u * 66], 380, u => u);
            await g.up();
            await g.wait(1300); // a fast ramp
            await g.to(X0, BASE - 20, 500);
            await g.down();
            await g.path(u => [X0 + (X1 - X0) * u, BASE - 20 - Math.abs(Math.sin(u * Math.PI * 3)) * 56], 1500, u => u);
            await g.up();
            await g.wait(1300);
            await g.to(W * 0.5, H - 3, 600);
            await g.wait(400);
        });
    });
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsxs)("span", { className: "hd4", children: [(0, jsx_runtime_1.jsx)("span", { className: "tx1", children: L('Focus hours', '专注时长') }), (0, jsx_runtime_1.jsx)("span", { className: "tx3", children: L('Draw your next two weeks', '画出接下来两周的安排') })] }), [0.25, 0.5, 0.75, 1].map(t => (0, jsx_runtime_1.jsxs)(react_1.default.Fragment, { children: [(0, jsx_runtime_1.jsx)("i", { className: "gl", style: { top: BASE - t * MAXH } }), (0, jsx_runtime_1.jsxs)("span", { className: "ax", style: { top: BASE - t * MAXH }, children: [t * 8, "h"] })] }, t)), (0, jsx_runtime_1.jsx)("i", { className: "base" }), Array.from({ length: N }, (_, i) => (0, jsx_runtime_1.jsx)("i", { ref: el => { els.current[i] = el; }, className: "br", style: { left: bx(i) } }, i)), Array.from({ length: N }, (_, i) => (0, jsx_runtime_1.jsx)("span", { className: "dy", style: { left: bx(i) }, children: L(...DAYS[i % 7]) }, 'd' + i))] }));
}
const buildBarDraw = (s) => (0, w7_1.mount)(s, W, H, 'bd10 dm10', BarDraw);
exports.buildBarDraw = buildBarDraw;
builders.buildBarDraw = exports.buildBarDraw;
}
// @card buildWheelPicker
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildWheelPicker = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 07·21 Wheel Picker 滚轮选择 — Height. A time picker made of two wheels you look at from the front. Numbers curve
   away above and below, shrinking and dimming as they turn out of view; the one level with the band is bright.
   Drag a wheel and it turns with your finger; flick it and it spins on, then stops square on a number (where
   it stops is worked out at release). The wheels go round without end. A scroll wheel steps them one at a time. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const IH = 15, DEG = 19, R = IH / 2 / Math.tan(DEG / 2 * Math.PI / 180), CY = 61;
const WH = [{ x: 28, w: 40, items: Array.from({ length: 12 }, (_, i) => String(i + 1)) },
    { x: 82, w: 40, items: Array.from({ length: 12 }, (_, i) => String(i * 5).padStart(2, '0')) }];
const POOL = 11;
W7.css(`
.wp10 .pv { position: absolute; inset: 0; perspective: 260px; perspective-origin: 50% ${CY}px; }
.wp10 .band { position: absolute; left: 20px; right: 20px; top: ${CY - IH / 2 - 1}px; height: ${IH + 2}px; border-radius: 5px; background: #262626; box-shadow: inset 0 .75px 0 rgba(255,255,255,.06); }
.wp10 .it { position: absolute; top: ${CY - IH / 2}px; height: ${IH}px; line-height: ${IH}px; text-align: center; font-size: 10.5px; font-weight: 600;
  font-variant-numeric: tabular-nums; letter-spacing: .2px; will-change: transform, opacity, color; backface-visibility: hidden; }
.wp10 .col { position: absolute; top: ${CY - IH / 2}px; left: 72px; width: 6px; line-height: ${IH}px; text-align: center; font-size: 10px; font-weight: 600; color: #e8e8e8; }
`);
function WheelPicker({ c }) {
    const els = (0, react_1.useRef)(WH.map(() => []));
    (0, w7_1.useEngine)(c, () => {
        const p = [(0, dim_1.spring)(9, [150, 20]), (0, dim_1.spring)(6, [150, 20])]; // 10 : 30
        let grab = null;
        const tr = new dim_1.Track();
        const which = (q) => WH.findIndex(w => q.x >= w.x - 6 && q.x <= w.x + w.w + 6);
        c.h.down = q => { const w = which(q); if (w < 0)
            return; grab = { w, y0: q.y, p0: p[w].x }; tr.reset(); tr.push(0, q.y, c.now); };
        c.h.move = q => { if (!grab)
            return; p[grab.w].snap(grab.p0 - (q.y - grab.y0) / IH); tr.push(0, q.y, c.now); };
        c.h.up = q => {
            if (!grab)
                return;
            const s = p[grab.w], v = -tr.vel().y / IH;
            if (Math.abs(q.y - grab.y0) < 3)
                s.set(Math.round(s.x + Math.round((q.y - CY) / IH))); // a tap on a number brings it to the band
            else {
                s.v = v;
                s.set(Math.round(s.x + (0, dim_1.project)(v) * 1.3));
            }
            grab = null;
        };
        c.h.wheel = (dy, q) => { const w = Math.max(0, which(q)); p[w].set(Math.round(p[w].to) + Math.sign(dy)); };
        c.frame = dt => {
            WH.forEach((wh, w) => {
                const s = p[w];
                if (!(grab && grab.w === w))
                    s.step(dt);
                const base = Math.floor(s.x) - Math.floor(POOL / 2);
                for (let k = 0; k < POOL; k++) {
                    const el = els.current[w][k];
                    if (!el)
                        continue;
                    const i = base + k, d = i - s.x, th = d * DEG;
                    if (Math.abs(th) > 88) {
                        el.style.visibility = 'hidden';
                        continue;
                    }
                    el.style.visibility = 'visible';
                    const n = wh.items.length, txt = wh.items[((i % n) + n) % n];
                    if (el.textContent !== txt)
                        el.textContent = txt;
                    el.style.transform = `translateZ(${(0, dim_1.f)(-R)}px) rotateX(${(0, dim_1.f)(-th)}deg) translateZ(${(0, dim_1.f)(R)}px)`;
                    const near = (0, dim_1.clamp)(1 - Math.abs(d) * 1.4, 0, 1), v = Math.round(110 + near * 135);
                    el.style.color = `rgb(${v},${v},${v})`;
                    el.style.opacity = (0, dim_1.f)((0, dim_1.clamp)(Math.cos(th * Math.PI / 180) * 1.25 - 0.15, 0, 1), 3);
                }
            });
        };
        c.demo(async (g) => {
            const cx = (w) => WH[w].x + WH[w].w / 2;
            await g.wait(900);
            await g.to(cx(0), CY + 10, 500);
            await g.down();
            await g.drag([[cx(0), CY - 22]], 800);
            await g.wait(120);
            await g.up();
            await g.wait(1000); // two, slowly
            await g.to(cx(1), CY - 16, 500);
            await g.down();
            await g.drag([[cx(1), CY + 26]], 150);
            await g.up();
            await g.wait(1800); // a flick: it spins on
            await g.tap(cx(1), CY + IH);
            await g.wait(900); // tap the next one down
            await g.to(cx(0), CY + 20, 400);
            await g.down();
            await g.drag([[cx(0), CY - 30]], 160);
            await g.up();
            await g.wait(1700);
            await g.to(W * 0.5, H - 3, 600);
            await g.wait(400);
        });
    });
    return ((0, jsx_runtime_1.jsxs)("div", { className: "pv", children: [(0, jsx_runtime_1.jsx)("span", { className: "band" }), (0, jsx_runtime_1.jsx)("span", { className: "col", children: ":" }), WH.map((wh, w) => Array.from({ length: POOL }, (_, k) => ((0, jsx_runtime_1.jsx)("span", { ref: el => { els.current[w][k] = el; }, className: "it", style: { left: wh.x, width: wh.w } }, `${w}-${k}`))))] }));
}
const buildWheelPicker = (s) => (0, w7_1.mount)(s, W, H, 'wp10 dm10', WheelPicker);
exports.buildWheelPicker = buildWheelPicker;
builders.buildWheelPicker = exports.buildWheelPicker;
}
// @card buildSpeedDial
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildSpeedDial = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 07·22 Speed Dial 浮动按钮 — Height. A round button floats over a page. Tap it and its plus turns into a cross
   while three smaller buttons climb out of it into a column, the nearest first, each one growing as it rises
   and landing with its own small overshoot; the page behind dims. Point at one and it lifts a little further
   toward you. Tap one (or the cross) and they drop back into the button, the top one first. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const BX = 75, BY = 98, BR = 13, MR = 9.5, STEP = 25;
const MINI = ['mic', 'copy', 'share'];
const LABEL = [['Voice note', '语音备忘'], ['Duplicate', '复制一份'], ['Share', '分享']];
const NOTES = [
    ['Groceries', '买菜清单', '9:41', '9:41'], ['Trip ideas', '旅行灵感', 'Mon', '周一'], ['Book club', '读书会', 'Sun', '周日'], ['Gift list', '礼物清单', '2 Dec', '12月2日'],
];
W7.css(`
.sd10 .pg .nt3 { position: absolute; left: 12px; right: 12px; height: 15px; border-radius: 4px; background: #222; display: flex; align-items: center; padding: 0 7px; }
.sd10 .pg .nt3 .tx1 { font-weight: 500; }
.sd10 .pg .nt3 .tx3 { margin-left: auto; }
.sd10 .lb { position: absolute; right: ${W - BX + MR + 5}px; height: 11px; margin-top: -5.5px; padding: 0 5px; border-radius: 3px; background: #ececec; color: #151515;
  font-size: 5.4px; font-weight: 600; line-height: 11px; white-space: nowrap; will-change: transform, opacity; }
.sd10 .scrim { position: absolute; inset: 0; background: #050505; opacity: 0; will-change: opacity; }
.sd10 .mb { position: absolute; left: ${BX - MR}px; top: ${BY - MR}px; width: ${MR * 2}px; height: ${MR * 2}px; border-radius: 50%;
  background: linear-gradient(170deg, #4a4a4a, #333); color: #eee; display: grid; place-items: center; will-change: transform, opacity, box-shadow; }
.sd10 .fab { position: absolute; left: ${BX - BR}px; top: ${BY - BR}px; width: ${BR * 2}px; height: ${BR * 2}px; border-radius: 50%;
  background: linear-gradient(170deg, #f6f6f6, #d6d6d6); color: #151515; display: grid; place-items: center; will-change: transform, box-shadow; z-index: 5; }
.sd10 .fab span { display: flex; will-change: transform; }
`);
function SpeedDial({ c }) {
    (0, w7_1.useLang)();
    const fab = (0, react_1.useRef)(null), plus = (0, react_1.useRef)(null), dim = (0, react_1.useRef)(null);
    const mbs = (0, react_1.useRef)([]), lbs = (0, react_1.useRef)([]);
    (0, w7_1.useEngine)(c, () => {
        const t = MINI.map(() => (0, dim_1.spring)(0, [280, 17]));
        const hv = MINI.map(() => (0, dim_1.spring)(0, [300, 20]));
        const rot = (0, dim_1.spring)(0, [240, 15]), press = (0, dim_1.spring)(0, [500, 26]), shade = (0, dim_1.spring)(0, [160, 24]);
        let open = false, due = [], over = -1, pressed = false;
        const toggle = () => {
            open = !open;
            rot.set(open ? 45 : 0);
            shade.set(open ? 1 : 0);
            due = MINI.map((_, i) => c.now + (open ? i : MINI.length - 1 - i) * 0.055); // out nearest-first, back top-first
        };
        const hit = (p) => {
            if (Math.hypot(p.x - BX, p.y - BY) < BR + 3)
                return 'fab';
            if (open)
                for (let i = 0; i < MINI.length; i++)
                    if (Math.hypot(p.x - BX, p.y - (BY - STEP * (i + 1))) < MR + 4)
                        return i;
            return null;
        };
        const look = (p) => { const h = hit(p); over = typeof h === 'number' ? h : -1; };
        c.h.hover = look;
        c.h.move = look;
        c.h.leave = () => { over = -1; };
        c.h.down = p => { look(p); pressed = hit(p) === 'fab'; if (pressed)
            press.set(1); };
        c.h.up = p => {
            const h = hit(p);
            press.set(0);
            if (h === 'fab' && pressed)
                toggle();
            else if (typeof h === 'number') {
                hv[h].v = -6;
                toggle();
            }
            else if (open)
                toggle();
            pressed = false;
        };
        c.frame = dt => {
            due.forEach((d, i) => { if (d && c.now >= d) {
                t[i].set(open ? 1 : 0);
                due[i] = 0;
            } });
            rot.step(dt);
            press.step(dt);
            shade.step(dt);
            t.forEach((s, i) => {
                s.step(dt);
                hv[i].set(over === i ? 1 : 0);
                hv[i].step(dt);
                const el = mbs.current[i];
                if (!el)
                    return;
                const k = s.x, h = hv[i].x;
                el.style.transform = `translateY(${(0, dim_1.f)(-STEP * (i + 1) * k - h * 2)}px) scale(${(0, dim_1.f)((0, dim_1.clamp)(0.25 + 0.75 * k, 0, 1.2) * (1 + h * 0.12), 3)})`;
                el.style.opacity = (0, dim_1.f)((0, dim_1.clamp)(k * 2, 0, 1), 3);
                el.style.boxShadow = (0, dim_1.elev)(0.35 + h * 0.6);
                const lb = lbs.current[i]; // its label slides out once it has landed
                if (lb) {
                    const on = (0, dim_1.clamp)((k - 0.55) * 2.4, 0, 1);
                    lb.style.opacity = (0, dim_1.f)(on, 3);
                    lb.style.transform = `translateX(${(0, dim_1.f)((1 - on) * 6 + h * -2)}px)`;
                }
            });
            if (fab.current) {
                fab.current.style.transform = `scale(${(0, dim_1.f)(1 - press.x * 0.08, 3)})`;
                fab.current.style.boxShadow = (0, dim_1.elev)(0.7 - press.x * 0.4);
            }
            if (plus.current)
                plus.current.style.transform = `rotate(${(0, dim_1.f)(rot.x)}deg)`;
            if (dim.current)
                dim.current.style.opacity = (0, dim_1.f)(shade.x * 0.55, 3);
        };
        c.demo(async (g) => {
            if (open)
                toggle();
            await g.wait(900);
            await g.tap(BX, BY);
            await g.wait(1000);
            for (let i = 0; i < 3; i++) {
                await g.to(BX + 1, BY - STEP * (i + 1), 380);
                await g.wait(260);
            }
            await g.to(BX, BY - STEP, 500);
            await g.wait(200);
            await g.tap(BX, BY - STEP * 2);
            await g.wait(1100);
            await g.tap(BX, BY);
            await g.wait(1300);
            await g.tap(BX, BY);
            await g.wait(1000);
            await g.to(W * 0.5 + 40, H - 3, 600);
            await g.wait(400);
        });
    });
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("div", { className: "pg", children: NOTES.map(([en, zh, t, tz], k) => ((0, jsx_runtime_1.jsxs)("div", { className: "nt3", style: { top: 8 + k * 19 }, children: [(0, jsx_runtime_1.jsx)("span", { className: "tx1", children: L(en, zh) }), (0, jsx_runtime_1.jsx)("span", { className: "tx3", children: L(t, tz) })] }, k))) }), (0, jsx_runtime_1.jsx)("div", { ref: dim, className: "scrim" }), MINI.map((ic, i) => (0, jsx_runtime_1.jsx)("span", { ref: el => { lbs.current[i] = el; }, className: "lb", style: { top: BY - STEP * (i + 1), opacity: 0 }, children: L(...LABEL[i]) }, 'l' + ic)), MINI.map((ic, i) => (0, jsx_runtime_1.jsx)("div", { ref: el => { mbs.current[i] = el; }, className: "mb", style: { opacity: 0 }, dangerouslySetInnerHTML: { __html: icon(ic, 9, { sw: 2 }) } }, ic)), (0, jsx_runtime_1.jsx)("div", { ref: fab, className: "fab", children: (0, jsx_runtime_1.jsx)("span", { ref: plus, dangerouslySetInnerHTML: { __html: icon('plus', 12, { sw: 2.4 }) } }) })] }));
}
const buildSpeedDial = (s) => (0, w7_1.mount)(s, W, H, 'sd10 dm10', SpeedDial);
exports.buildSpeedDial = buildSpeedDial;
builders.buildSpeedDial = exports.buildSpeedDial;
}
// @card buildHoldConfirm
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildHoldConfirm = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 07·23 Hold to Confirm 长按确认 — Height. A round button for something you shouldn't do by accident. Hold it and
   liquid rises inside it, its surface rocking gently; the icon turns dark exactly where the liquid covers it.
   Let go early and the liquid drains away, sloshing as it goes. Hold to the top and the button gives a firm
   pop, the icon turns into a tick, and after a moment it all drains and resets. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const D = 58, BX = (W - D) / 2, BY = (H - D) / 2 - 2, FILL = 1.15; // seconds of holding to fill
W7.css(`
.hc10 .bn { position: absolute; left: ${BX}px; top: ${BY}px; width: ${D}px; height: ${D}px; border-radius: 50%; overflow: hidden; will-change: transform, box-shadow;
  background: linear-gradient(170deg, #343434, #242424); }
.hc10 .ly { position: absolute; inset: 0; display: grid; place-items: center; }
.hc10 .ly.a { color: #dcdcdc; }
.hc10 .ly.b { color: #161616; background: linear-gradient(180deg, #f4f4f4, #d0d0d0); will-change: clip-path; }
.hc10 .ly span { position: absolute; display: flex; will-change: transform, opacity; }
.hc10 .rg { position: absolute; left: ${BX - 5}px; top: ${BY - 5}px; width: ${D + 10}px; height: ${D + 10}px; border-radius: 50%; box-shadow: 0 0 0 .8px #2e2e2e; will-change: transform, opacity; }
.hc10 .cp { position: absolute; left: 0; right: 0; top: ${BY + D + 10}px; text-align: center; will-change: opacity; }
`);
function HoldConfirm({ c }) {
    (0, w7_1.useLang)();
    const cp = (0, react_1.useRef)([]);
    const bn = (0, react_1.useRef)(null), lb = (0, react_1.useRef)(null), rg = (0, react_1.useRef)(null);
    const tr = (0, react_1.useRef)([]), ck = (0, react_1.useRef)([]);
    (0, w7_1.useEngine)(c, () => {
        const lv = (0, dim_1.spring)(0, [170, 19]); // liquid level 0..1
        const tilt = new dim_1.Spring(0, 70, 2.2), sq = (0, dim_1.spring)(1, [420, 12]), done = (0, dim_1.spring)(0, [260, 18]);
        let held = false, goal = 0, doneAt = 0, ph = 0, prev = 0;
        const inside = (x, y) => Math.hypot(x - (BX + D / 2), y - (BY + D / 2)) < D / 2 + 4;
        c.h.down = p => { if (!doneAt && inside(p.x, p.y)) {
            held = true;
            sq.set(0.95);
        } };
        c.h.up = () => { if (!held)
            return; held = false; sq.set(1); if (!doneAt)
            goal = 0; };
        c.frame = dt => {
            if (held && !doneAt) {
                goal = Math.min(1.04, goal + dt / FILL);
                if (lv.x >= 0.99) {
                    doneAt = c.now;
                    held = false;
                    sq.set(1);
                    sq.v = 4.5;
                    done.set(1);
                } // full: a firm pop
            }
            if (doneAt && c.now - doneAt > 1.4) {
                doneAt = 0;
                goal = 0;
                done.set(0);
            }
            lv.set(goal);
            lv.step(dt);
            sq.step(dt);
            done.step(dt);
            const vel = (lv.x - prev) / Math.max(dt, 0.001);
            prev = lv.x;
            tilt.set((0, dim_1.clamp)(vel * 5, -6, 6));
            tilt.step(dt);
            ph += dt * 5.5;
            // the surface: a gentle rock plus a travelling ripple, as a clip polygon
            const y0 = D * (1 - (0, dim_1.clamp)(lv.x, 0, 1.05)), pts = [];
            for (let i = 0; i <= 12; i++) {
                const x = (i / 12) * D, u = i / 12 - 0.5;
                const y = y0 + u * tilt.x * 2 + Math.sin(ph + i * 0.8) * (lv.x > 0.02 && lv.x < 0.98 ? 1.3 : 0);
                pts.push(`${(0, dim_1.f)(x)}px ${(0, dim_1.f)(y)}px`);
            }
            pts.push(`${D}px ${D}px`, `0px ${D}px`);
            if (lb.current)
                lb.current.style.clipPath = `polygon(${pts.join(',')})`;
            if (bn.current) {
                bn.current.style.transform = `scale(${(0, dim_1.f)(sq.x, 4)})`;
                bn.current.style.boxShadow = (0, dim_1.elev)(0.55 - (1 - sq.x) * 3);
            }
            const k = (0, dim_1.clamp)(done.x, 0, 1.2);
            tr.current.forEach(el => { if (el) {
                el.style.opacity = (0, dim_1.f)(1 - (0, dim_1.clamp)(k * 2, 0, 1), 3);
                el.style.transform = `scale(${(0, dim_1.f)(1 - k * 0.4, 3)}) rotate(${(0, dim_1.f)(-k * 30)}deg)`;
            } });
            ck.current.forEach(el => { if (el) {
                el.style.opacity = (0, dim_1.f)((0, dim_1.clamp)(k * 2 - 0.6, 0, 1), 3);
                el.style.transform = `scale(${(0, dim_1.f)(0.5 + k * 0.5, 3)}) rotate(${(0, dim_1.f)((1 - k) * 30)}deg)`;
            } });
            if (cp.current[0])
                cp.current[0].style.opacity = (0, dim_1.f)(1 - (0, dim_1.clamp)(k * 2, 0, 1), 3);
            if (cp.current[1])
                cp.current[1].style.opacity = (0, dim_1.f)((0, dim_1.clamp)(k * 2 - 0.6, 0, 1), 3);
            if (rg.current) {
                rg.current.style.opacity = (0, dim_1.f)((0, dim_1.clamp)(lv.x, 0, 1) * 0.9, 3);
                rg.current.style.transform = `scale(${(0, dim_1.f)(1 + k * 0.12, 3)})`;
            }
        };
        c.demo(async (g) => {
            const cx = BX + D / 2, cy = BY + D / 2;
            await g.wait(900);
            await g.to(cx, cy, 500);
            await g.down();
            await g.wait(550);
            await g.up();
            await g.wait(1300); // let go early: it drains
            await g.down();
            await g.wait(300);
            await g.up();
            await g.wait(1000);
            await g.down();
            await g.wait(1500);
            await g.up();
            await g.wait(2300); // held to the top
            await g.to(W * 0.5, H - 3, 600);
            await g.wait(400);
        });
    });
    const ti = icon('trash', 17, { sw: 1.8 }), ci = icon('check', 19, { sw: 2.2 });
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("div", { ref: rg, className: "rg" }), (0, jsx_runtime_1.jsx)("span", { ref: el => { cp.current[0] = el; }, className: "cp tx2", children: L('Hold to delete 3 photos', '按住删除 3 张照片') }), (0, jsx_runtime_1.jsx)("span", { ref: el => { cp.current[1] = el; }, className: "cp tx2", style: { opacity: 0, color: '#e6e6e6' }, children: L('3 photos deleted', '已删除 3 张照片') }), (0, jsx_runtime_1.jsxs)("div", { ref: bn, className: "bn", children: [(0, jsx_runtime_1.jsxs)("div", { className: "ly a", children: [(0, jsx_runtime_1.jsx)("span", { ref: el => { tr.current[0] = el; }, dangerouslySetInnerHTML: { __html: ti } }), (0, jsx_runtime_1.jsx)("span", { ref: el => { ck.current[0] = el; }, dangerouslySetInnerHTML: { __html: ci }, style: { opacity: 0 } })] }), (0, jsx_runtime_1.jsxs)("div", { ref: lb, className: "ly b", children: [(0, jsx_runtime_1.jsx)("span", { ref: el => { tr.current[1] = el; }, dangerouslySetInnerHTML: { __html: ti } }), (0, jsx_runtime_1.jsx)("span", { ref: el => { ck.current[1] = el; }, dangerouslySetInnerHTML: { __html: ci }, style: { opacity: 0 } })] })] })] }));
}
const buildHoldConfirm = (s) => (0, w7_1.mount)(s, W, H, 'hc10 dm10', HoldConfirm);
exports.buildHoldConfirm = buildHoldConfirm;
builders.buildHoldConfirm = exports.buildHoldConfirm;
}
// @card buildNoticeStack
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildNoticeStack = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 07·24 Notice Stack 通知堆叠 — Height. Three notifications rest as one stack: the ones behind peek out below,
   narrower and dimmer. Tap and they fan down into a list, the top one leading and the others following on
   their own springs; tap the empty space and they gather back. In the list, swipe one sideways: it follows
   your finger, and past a point it's thrown off and the ones below close the gap. When the last one goes, a
   fresh set slides in. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const NX = 14, NW = 122, NH = 27, Y0 = 16, GAP = 31;
const ALL = [
    { ic: 'bell', app: ['Calendar', '日历'], msg: ['Standup in 10 min · Room 4', '10 分钟后站会 · 4 号会议室'], at: ['now', '刚刚'] },
    { ic: 'heart', app: ['Mia', 'Mia'], msg: ['Liked your photo from Lisbon', '赞了你在里斯本拍的照片'], at: ['2m', '2 分钟'] },
    { ic: 'download', app: ['Files', '文件'], msg: ['Q3 report.pdf downloaded', 'Q3 报告.pdf 已下载'], at: ['5m', '5 分钟'] },
];
W7.css(`
.ns10 .nt { position: absolute; left: ${NX}px; top: 0; width: ${NW}px; height: ${NH}px; border-radius: 8px; background: linear-gradient(180deg, #2f2f2f, #242424);
  display: flex; align-items: center; gap: 7px; padding: 0 8px; will-change: transform, opacity, filter; transform-origin: 50% 0; box-shadow: inset 0 .75px 0 rgba(255,255,255,.07); }
.ns10 .nt .ic { width: 14px; height: 14px; border-radius: 4px; background: #e8e8e8; color: #1a1a1a; display: grid; place-items: center; flex: none; }
.ns10 .nt .tt { display: grid; gap: 1.5px; flex: 1; min-width: 0; }
.ns10 .nt .tt .tx2 { color: #c4c4c4; overflow: hidden; text-overflow: ellipsis; }
.ns10 .nt .tx3 { align-self: flex-start; margin-top: 6px; }
`);
function NoticeStack({ c }) {
    (0, w7_1.useLang)();
    const els = (0, react_1.useRef)([]);
    (0, w7_1.useEngine)(c, () => {
        const ns = ALL.map((_, id) => ({ id, y: (0, dim_1.spring)(Y0 + id * 5, [230, 21]), x: (0, dim_1.spring)(0, [260, 24]), s: (0, dim_1.spring)(1 - id * 0.06, [230, 21]), o: (0, dim_1.spring)(1), gone: false, due: 0 }));
        let open = false, grab = null;
        const tr = new dim_1.Track();
        const live = () => ns.filter(n => !n.gone);
        const layout = (stagger = true) => live().forEach((n, i) => {
            n.due = stagger ? c.now + i * 0.05 : c.now;
        });
        const place = (n, i) => {
            if (open) {
                n.y.set(Y0 + i * GAP);
                n.s.set(1);
            }
            else {
                n.y.set(Y0 + Math.min(i, 2) * 5);
                n.s.set(1 - Math.min(i, 2) * 0.06);
            }
        };
        const at = (p) => {
            const l = live();
            if (!open)
                return p.x > NX && p.x < NX + NW && p.y > Y0 && p.y < Y0 + NH + 12 ? l[0] ?? null : null;
            return l.find((n, i) => p.x > NX && p.x < NX + NW && p.y > Y0 + i * GAP && p.y < Y0 + i * GAP + NH) ?? null;
        };
        c.h.down = p => { const n = at(p); grab = n ? { n, x0: p.x, y0: p.y, moved: false } : null; tr.reset(); tr.push(p.x, 0, c.now); if (!n && open) {
            open = false;
            layout();
        } };
        c.h.move = p => {
            if (!grab)
                return;
            if (Math.abs(p.x - grab.x0) > 4)
                grab.moved = true;
            if (grab.moved && open)
                grab.n.x.snap(p.x - grab.x0);
            tr.push(p.x, 0, c.now);
        };
        c.h.up = () => {
            if (!grab)
                return;
            const { n, moved } = grab;
            grab = null;
            if (!moved) {
                open = !open;
                layout();
                return;
            }
            if (!open)
                return;
            const v = tr.vel().x;
            if (Math.abs(n.x.x) > 44 || Math.abs(v) > 420) { // thrown off; the rest close the gap
                n.gone = true;
                n.x.v = v;
                n.x.set(Math.sign(n.x.x || v) * 170);
                n.o.set(0);
                layout(false);
            }
            else
                n.x.set(0);
        };
        c.frame = dt => {
            const l = live();
            l.forEach((n, i) => { if (n.due && c.now >= n.due) {
                place(n, i);
                n.due = 0;
            } });
            if (!l.length && ns.every(n => Math.abs(n.x.x) > 160)) { // all gone: a fresh set slides in from above
                open = false;
                ns.forEach((n, i) => { n.gone = false; n.x.snap(0); n.y.snap(-40 - i * 10); n.o.snap(0); n.o.set(1); place(n, i); n.due = c.now + i * 0.06; });
            }
            ns.forEach(n => {
                n.y.step(dt);
                n.s.step(dt);
                n.o.step(dt);
                if (!(grab?.moved && grab.n === n))
                    n.x.step(dt);
                const el = els.current[n.id];
                if (!el)
                    return;
                const i = l.indexOf(n), back = open || i < 0 ? 0 : Math.min(i, 2);
                el.style.transform = `translate(${(0, dim_1.f)(n.x.x)}px, ${(0, dim_1.f)(n.y.x)}px) scale(${(0, dim_1.f)(n.s.x, 4)})`;
                el.style.opacity = (0, dim_1.f)((0, dim_1.clamp)(n.o.x, 0, 1) * (0, dim_1.clamp)(1 - Math.abs(n.x.x) / 190, 0, 1), 3);
                el.style.filter = `brightness(${(0, dim_1.f)(1 - back * 0.22, 3)})`;
                el.style.zIndex = String(i < 0 ? 0 : 10 - i);
                el.style.boxShadow = `${(0, dim_1.elev)(open ? 0.4 : 0.5 - back * 0.15)}, inset 0 .75px 0 rgba(255,255,255,.07)`;
            });
        };
        c.demo(async (g) => {
            if (open) {
                open = false;
                layout();
            }
            await g.wait(900);
            await g.tap(75, Y0 + 12);
            await g.wait(1300);
            await g.tap(75, 112);
            await g.wait(1100);
            await g.tap(75, Y0 + 12);
            await g.wait(1200);
            await g.to(60, Y0 + GAP + 13, 400);
            await g.down();
            await g.drag([[80, Y0 + GAP + 13]], 500);
            await g.wait(100);
            await g.drag([[64, Y0 + GAP + 13]], 300);
            await g.up();
            await g.wait(800); // not far: back
            await g.down();
            await g.drag([[140, Y0 + GAP + 12]], 220);
            await g.up();
            await g.wait(1000); // thrown off
            await g.to(60, Y0 + 13, 400);
            await g.down();
            await g.drag([[4, Y0 + 12]], 200);
            await g.up();
            await g.wait(900);
            await g.to(60, Y0 + 13, 400);
            await g.down();
            await g.drag([[140, Y0 + 14]], 200);
            await g.up();
            await g.wait(1600);
            await g.to(W * 0.5, H - 3, 600);
            await g.wait(400);
        });
    });
    return ((0, jsx_runtime_1.jsx)(jsx_runtime_1.Fragment, { children: ALL.map((n, i) => ((0, jsx_runtime_1.jsxs)("div", { ref: el => { els.current[i] = el; }, className: "nt", children: [(0, jsx_runtime_1.jsx)("span", { className: "ic", dangerouslySetInnerHTML: { __html: icon(n.ic, 8, { sw: 2.2 }) } }), (0, jsx_runtime_1.jsxs)("span", { className: "tt", children: [(0, jsx_runtime_1.jsx)("span", { className: "tx1", children: L(...n.app) }), (0, jsx_runtime_1.jsx)("span", { className: "tx2", children: L(...n.msg) })] }), (0, jsx_runtime_1.jsx)("span", { className: "tx3", children: L(...n.at) })] }, i))) }));
}
const buildNoticeStack = (s) => (0, w7_1.mount)(s, W, H, 'ns10 dm10', NoticeStack);
exports.buildNoticeStack = buildNoticeStack;
builders.buildNoticeStack = exports.buildNoticeStack;
}
// @card buildFanOut
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildFanOut = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 07·25 Fan Out 扇形展开 — Breadth. A tight pile of five cards. Tap and they spread across the width along a
   shallow arc, one after another, each landing with its own small overshoot. Run along the fan and the card
   under you swells and rises while its neighbours lean away to make room, so the row always fits. Tap again
   and they gather back into the pile, the outer ones first. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const CW = 30, CH = 42, MID = 75, TOP = 38;
const ICONS = ['heart', 'star', 'bolt', 'cloud', 'bell'];
const NAMES = [['Liked', '喜欢'], ['Top 50', '热门'], ['Workout', '健身'], ['Rainy', '雨天'], ['Wake up', '起床']];
W7.css(`
.fo10 .fc { position: absolute; left: 0; top: 0; width: ${CW}px; height: ${CH}px; border-radius: 6px; background: linear-gradient(165deg, #313131, #222);
  display: grid; place-items: center; color: #d6d6d6; will-change: transform; transform-origin: 50% 100%; }
.fo10 .fc .ic { margin-top: -7px; display: flex; }
.fo10 .fc .tx3 { position: absolute; left: 0; right: 0; bottom: 5px; text-align: center; font-size: 4.6px; color: #b4b4b4; }
`);
function FanOut({ c }) {
    (0, w7_1.useLang)();
    const els = (0, react_1.useRef)([]);
    (0, w7_1.useEngine)(c, () => {
        const k = ICONS.map(() => ({ x: (0, dim_1.spring)(MID - CW / 2), y: (0, dim_1.spring)(TOP), r: (0, dim_1.spring)(0), s: (0, dim_1.spring)(1, [300, 20]), due: 0 }));
        let open = false, px = null;
        const toggle = () => {
            open = !open;
            k.forEach((q, i) => { const o = Math.abs(i - 2); q.due = c.now + (open ? o : 2 - o) * 0.045; }); // open from the middle out, close from the edges in
        };
        const look = (p) => { px = p.y > TOP - 12 && p.y < TOP + CH + 16 ? p.x : null; };
        c.h.hover = look;
        c.h.move = look;
        c.h.leave = () => { px = null; };
        c.h.down = p => { look(p); };
        c.h.up = () => toggle();
        c.frame = dt => {
            // how strongly the pointer is "in" the fan, and the swell of each card
            const mag = k.map((_, i) => (open && px !== null ? Math.exp(-((((MID + (i - 2) * 25) - px) / 19) ** 2)) : 0));
            const act = Math.max(0, ...mag);
            k.forEach((q, i) => {
                const o = i - 2;
                if (q.due && c.now >= q.due)
                    q.due = -1;
                const go = q.due === -1 || q.due === 0 ? open : !open;
                if (go) {
                    const lean = px === null ? 0 : Math.tanh(((MID + o * 25) - px) / 12) * 6 * act * (1 - mag[i]);
                    q.x.set(MID - CW / 2 + o * 25 + lean);
                    q.y.set(TOP + o * o * 2.4 - mag[i] * 8);
                    q.r.set(o * 7 * (1 - mag[i] * 0.6));
                    q.s.set(1 + mag[i] * 0.3);
                }
                else {
                    q.x.set(MID - CW / 2 + o * 1.2);
                    q.y.set(TOP + Math.abs(o) * 0.8);
                    q.r.set(o * 2.5);
                    q.s.set(1);
                }
                q.x.step(dt);
                q.y.step(dt);
                q.r.step(dt);
                q.s.step(dt);
                const el = els.current[i];
                if (!el)
                    return;
                el.style.transform = `translate(${q.x.x.toFixed(2)}px, ${q.y.x.toFixed(2)}px) rotate(${q.r.x.toFixed(2)}deg) scale(${q.s.x.toFixed(4)})`;
                el.style.zIndex = String(open ? 10 + Math.round(mag[i] * 20) - Math.abs(o) : 10 - Math.abs(o));
                el.style.boxShadow = (0, dim_1.elev)(0.35 + mag[i] * 0.7);
                el.style.filter = `brightness(${(0.92 + mag[i] * 0.25).toFixed(3)})`;
            });
        };
        c.demo(async (g) => {
            if (open)
                toggle();
            await g.wait(900);
            await g.tap(MID, TOP + 22);
            await g.wait(1100);
            await g.to(22, TOP + 24, 500);
            await g.wait(200);
            await g.to(128, TOP + 24, 2200);
            await g.wait(200);
            await g.to(MID, TOP + 24, 900);
            await g.wait(500);
            await g.tap(MID, TOP + 22);
            await g.wait(1300);
            await g.to(W * 0.5, H - 4, 600);
            await g.wait(400);
        });
    });
    return ((0, jsx_runtime_1.jsx)(jsx_runtime_1.Fragment, { children: ICONS.map((ic, i) => ((0, jsx_runtime_1.jsxs)("div", { ref: el => { els.current[i] = el; }, className: "fc", children: [(0, jsx_runtime_1.jsx)("span", { className: "ic", dangerouslySetInnerHTML: { __html: icon(ic, 13, { sw: 1.8 }) } }), (0, jsx_runtime_1.jsx)("span", { className: "tx3", children: L(...NAMES[i]) })] }, ic))) }));
}
const buildFanOut = (s) => (0, w7_1.mount)(s, W, H, 'fo10 dm10', FanOut);
exports.buildFanOut = buildFanOut;
builders.buildFanOut = exports.buildFanOut;
}
// @card buildElasticTabs
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildElasticTabs = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 07·26 Elastic Tabs 弹性标签 — Breadth. The highlight doesn't slide, it stretches: its leading edge leaps
   toward the new tab while the trailing edge follows a beat later, so it reaches across the width and then
   gathers itself. The label under it turns dark exactly where the highlight covers it. The pages below swipe
   (with momentum) and the highlight tracks your finger; inside each page the chart lags its frame slightly, and
   its bars rise as the page arrives. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const TX = 12, TW = 31.5, TY = 9, TH = 14;
const VX = 8, VW = 134, VY = 31, VH = 82;
const TABS = [['Day', '日'], ['Week', '周'], ['Month', '月'], ['Year', '年']];
const VAL = ['1,284', '8,930', '36.4k', '412k'];
const BARS = [[3, 5, 4, 7, 6, 8, 5], [5, 6, 8, 6, 9, 7, 8], [4, 6, 5, 8, 9, 10, 9], [3, 4, 6, 7, 8, 9, 10]];
W7.css(`
.et10 .tb { position: absolute; left: 0; top: ${TY}px; width: ${W}px; height: ${TH}px; }
.et10 .tb span { position: absolute; top: 0; width: ${TW}px; text-align: center; line-height: ${TH}px; font-size: 6.6px; letter-spacing: .2px; }
.et10 .tb.a span { color: #8a8a8a; }
.et10 .tb.b span { color: #111; font-weight: 600; }
.et10 .tb.b { will-change: clip-path; }
.et10 .pill { position: absolute; top: ${TY}px; height: ${TH}px; border-radius: ${TH / 2}px; background: linear-gradient(180deg, #f2f2f2, #dadada);
  box-shadow: 0 1px 3px rgba(0,0,0,.5); will-change: transform, width; left: 0; }
.et10 .vp { position: absolute; left: ${VX}px; top: ${VY}px; width: ${VW}px; height: ${VH}px; overflow: hidden; border-radius: 7px; }
.et10 .tr { position: absolute; left: 0; top: 0; height: ${VH}px; will-change: transform; }
.et10 .pg { position: absolute; top: 0; width: ${VW}px; height: ${VH}px; border-radius: 7px; background: linear-gradient(180deg, #252525, #1b1b1b); box-shadow: inset 0 .75px 0 rgba(255,255,255,.05); }
.et10 .vl { position: absolute; left: 10px; top: 8px; font-size: 11px; font-weight: 700; color: #f2f2f2; font-variant-numeric: tabular-nums; letter-spacing: -.2px; will-change: transform; }
.et10 .ch { position: absolute; left: 10px; right: 10px; bottom: 9px; height: 46px; display: flex; align-items: flex-end; gap: 6px; will-change: transform; }
.et10 .ch i { flex: 1; border-radius: 2px 2px 1px 1px; background: linear-gradient(180deg, #d8d8d8, #8a8a8a); transform-origin: 50% 100%; height: 46px; will-change: transform; }
`);
function ElasticTabs({ c }) {
    (0, w7_1.useLang)();
    const pill = (0, react_1.useRef)(null), clip = (0, react_1.useRef)(null), tr = (0, react_1.useRef)(null);
    const vls = (0, react_1.useRef)([]), chs = (0, react_1.useRef)([]);
    const bars = (0, react_1.useRef)(BARS.map(() => []));
    (0, w7_1.useEngine)(c, () => {
        const p = (0, dim_1.spring)(0, [190, 24]);
        const a = new dim_1.Spring(TX + 2), b = new dim_1.Spring(TX + TW - 2);
        const hs = BARS.map(row => row.map(() => (0, dim_1.spring)(0.12, [210, 16])));
        let drag = null;
        const tk = new dim_1.Track();
        const arrived = TABS.map(() => 0);
        let cur = 0;
        const pick = (i) => { i = (0, dim_1.clamp)(i, 0, TABS.length - 1); if (i !== cur) {
            cur = i;
            arrived[i] = c.now;
        } p.set(i); };
        const inTabs = (y) => y >= TY - 3 && y <= TY + TH + 3;
        c.h.down = q => {
            if (inTabs(q.y)) {
                pick(Math.floor((q.x - TX) / TW));
                return;
            }
            if (q.y >= VY && q.y <= VY + VH) {
                drag = { x0: q.x, p0: p.x };
                tk.reset();
                tk.push(q.x, 0, c.now);
            }
        };
        c.h.move = q => {
            if (!drag)
                return;
            const raw = drag.p0 * VW - (q.x - drag.x0);
            p.snap((0, dim_1.rubber)(raw, 0, (TABS.length - 1) * VW) / VW);
            tk.push(q.x, 0, c.now);
        };
        c.h.up = () => {
            if (!drag)
                return;
            drag = null;
            const v = -tk.vel().x / VW;
            p.v = v;
            pick(Math.round(p.x + (0, dim_1.project)(v)));
        };
        c.frame = dt => {
            if (!drag)
                p.step(dt);
            // the edges chase the page position; the one in front is stiffer, so the highlight stretches and gathers
            const t = (0, dim_1.clamp)(p.x, 0, TABS.length - 1), ta = TX + 2 + t * TW, tb = TX + TW - 2 + t * TW;
            const right = p.v >= 0;
            a.k = right ? 150 : 520;
            a.d = right ? 21 : 38;
            b.k = right ? 520 : 150;
            b.d = right ? 38 : 21;
            a.set(ta).step(dt);
            b.set(tb).step(dt);
            const w = Math.max(TH, b.x - a.x);
            if (pill.current) {
                pill.current.style.transform = `translateX(${a.x.toFixed(2)}px)`;
                pill.current.style.width = `${w.toFixed(2)}px`;
            }
            if (clip.current)
                clip.current.style.clipPath = `inset(0 ${(W - a.x - w).toFixed(2)}px 0 ${a.x.toFixed(2)}px round ${TH / 2}px)`;
            if (tr.current)
                tr.current.style.transform = `translateX(${(-p.x * VW).toFixed(2)}px)`;
            BARS.forEach((row, i) => {
                const d = i - p.x, here = Math.abs(i - Math.round(p.to)) < 0.5;
                const vl = vls.current[i], ch = chs.current[i];
                if (vl)
                    vl.style.transform = `translateX(${(d * 26).toFixed(2)}px)`; // the chart and its number lag the page: depth
                if (ch)
                    ch.style.transform = `translateX(${(d * 42).toFixed(2)}px)`;
                row.forEach((h, j) => {
                    const s = hs[i][j];
                    s.set(here && Math.abs(d) < 0.7 && c.now > arrived[i] + j * 0.045 ? h / 10 : 0.12); // bars rise left to right as the page arrives
                    s.step(dt);
                    const el = bars.current[i][j];
                    if (el)
                        el.style.transform = `scaleY(${Math.max(0.02, s.x).toFixed(4)})`;
                });
            });
        };
        c.demo(async (g) => {
            const tab = (i) => [TX + TW * i + TW / 2, TY + TH / 2];
            await g.wait(800);
            await g.tap(...tab(2));
            await g.wait(1300);
            await g.tap(...tab(0));
            await g.wait(1300);
            await g.to(118, 70, 500);
            await g.down();
            await g.drag([[96, 71], [58, 72]], 260);
            await g.up();
            await g.wait(1300); // a swipe with momentum
            await g.tap(...tab(3));
            await g.wait(1400);
            await g.to(W * 0.5, H - 3, 600);
            await g.wait(500);
        });
    });
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("div", { className: "tb a", children: TABS.map((t, i) => (0, jsx_runtime_1.jsx)("span", { style: { left: TX + i * TW }, children: L(...t) }, i)) }), (0, jsx_runtime_1.jsx)("span", { ref: pill, className: "pill" }), (0, jsx_runtime_1.jsx)("div", { ref: clip, className: "tb b", children: TABS.map((t, i) => (0, jsx_runtime_1.jsx)("span", { style: { left: TX + i * TW }, children: L(...t) }, i)) }), (0, jsx_runtime_1.jsx)("div", { className: "vp", children: (0, jsx_runtime_1.jsx)("div", { ref: tr, className: "tr", children: BARS.map((row, i) => ((0, jsx_runtime_1.jsxs)("div", { className: "pg", style: { left: i * VW }, children: [(0, jsx_runtime_1.jsx)("span", { ref: el => { vls.current[i] = el; }, className: "vl", children: VAL[i] }), (0, jsx_runtime_1.jsx)("div", { ref: el => { chs.current[i] = el; }, className: "ch", children: row.map((_, j) => (0, jsx_runtime_1.jsx)("i", { ref: el => { bars.current[i][j] = el; } }, j)) })] }, i))) }) })] }));
}
const buildElasticTabs = (s) => (0, w7_1.mount)(s, W, H, 'et10 dm10', ElasticTabs);
exports.buildElasticTabs = buildElasticTabs;
builders.buildElasticTabs = exports.buildElasticTabs;
}
// @card buildSnapCarousel
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildSnapCarousel = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 07·27 Snap Carousel 吸附轮播 — Breadth. A row of cards slides sideways under your finger, with the next one
   peeking in. Flick it and it glides on, then stops square on the card the flick would carry it to; past the
   first or last card it gives like rubber. Cards away from the middle settle back a little smaller and dimmer.
   The page dots below don't jump, they stretch: the indicator reaches toward the next dot and then pulls its
   tail in. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const N = 5, CW = 96, CH = 70, GAP = 9, STEP = CW + GAP, CY = 16, DY = CY + CH + 14;
const DOT = 4, DG = 6, DX = (W - (N * DOT + (N - 1) * DG)) / 2;
const ICONS = ['heart', 'star', 'cloud', 'bolt', 'bell'];
/** name, value, detail (en / zh) */
const INFO = [
    [['Heart rate', '心率'], ['58 bpm', '58 次/分'], ['Resting · lowest this week', '静息 · 本周最低']],
    [['Top album', '最常听专辑'], ['Afterglow', '余晖'], ['Lumen · 41 plays', 'Lumen · 播放 41 次']],
    [['Tomorrow', '明天'], ['18° · rain', '18° · 有雨'], ['Take an umbrella', '记得带伞']],
    [['Battery', '电池'], ['82%', '82%'], ['About 9 hours left', '约可用 9 小时']],
    [['Reminders', '提醒'], ['3 today', '今天 3 项'], ['Next: call Mia at 2:00', '下一项：2:00 给 Mia 打电话']],
];
W7.css(`
.sc10 .cd { position: absolute; left: ${(W - CW) / 2}px; top: ${CY}px; width: ${CW}px; height: ${CH}px; border-radius: 8px; will-change: transform, filter;
  background: linear-gradient(160deg, #3a3a3a, #222); box-shadow: inset 0 .75px 0 rgba(255,255,255,.07), 0 4px 10px rgba(0,0,0,.45); }
.sc10 .cd .ic { position: absolute; left: 10px; top: 10px; width: 20px; height: 20px; border-radius: 6px; background: #4d4d4d; color: #f0f0f0; display: grid; place-items: center; }
.sc10 .cd .nm5 { position: absolute; left: 36px; top: 15px; }
.sc10 .cd .vl5 { position: absolute; left: 10px; top: 36px; font-size: 13px; font-weight: 700; color: #f2f2f2; letter-spacing: -.2px; white-space: nowrap; }
.sc10 .cd .dt5 { position: absolute; left: 10px; top: 55px; }
.sc10 .dot { position: absolute; top: ${DY}px; width: ${DOT}px; height: ${DOT}px; border-radius: 2px; background: #3a3a3a; }
.sc10 .wm { position: absolute; top: ${DY}px; left: 0; height: ${DOT}px; border-radius: 2px; background: #e6e6e6; will-change: transform, width; }
`);
function SnapCarousel({ c }) {
    (0, w7_1.useLang)();
    const els = (0, react_1.useRef)([]), wm = (0, react_1.useRef)(null);
    (0, w7_1.useEngine)(c, () => {
        const p = (0, dim_1.spring)(0, [170, 21]); // position in cards
        const a = new dim_1.Spring(DX), b = new dim_1.Spring(DX + DOT);
        let grab = null;
        const tr = new dim_1.Track();
        c.h.down = (q) => { if (q.y < CY - 4 || q.y > DY + 8)
            return; grab = { x0: q.x, p0: p.x }; tr.reset(); tr.push(q.x, 0, c.now); };
        c.h.move = (q) => { if (!grab)
            return; p.snap((0, dim_1.rubber)(grab.p0 - (q.x - grab.x0) / STEP, 0, N - 1, 0.3)); tr.push(q.x, 0, c.now); };
        c.h.up = (q) => {
            if (!grab)
                return;
            const moved = Math.abs(q.x - grab.x0) > 3;
            grab = null;
            if (!moved && q.y > DY - 6) {
                p.set((0, dim_1.clamp)(Math.round((q.x - DX) / (DOT + DG)), 0, N - 1));
                return;
            } // tap a dot
            const v = -tr.vel().x / STEP;
            p.v = v;
            p.set((0, dim_1.clamp)(Math.round(p.x + (0, dim_1.project)(v)), Math.round(p.x) - 2, Math.round(p.x) + 2)); // a flick goes at most two cards
            p.set((0, dim_1.clamp)(p.to, 0, N - 1));
        };
        c.h.wheel = dy => p.set((0, dim_1.clamp)(Math.round(p.to) + Math.sign(dy), 0, N - 1));
        c.frame = dt => {
            if (!grab)
                p.step(dt);
            els.current.forEach((el, i) => {
                if (!el)
                    return;
                const d = i - p.x, k = Math.min(1, Math.abs(d));
                el.style.transform = `translateX(${(0, dim_1.f)(d * STEP)}px) scale(${(0, dim_1.f)(1 - k * 0.1, 4)})`;
                el.style.filter = `brightness(${(0, dim_1.f)(1 - k * 0.4, 3)})`;
            });
            // the dots: the edge on the side of travel is stiff, the other soft, so the indicator stretches
            const at = DX + (0, dim_1.clamp)(p.x, 0, N - 1) * (DOT + DG), fwd = p.v >= 0;
            a.k = fwd ? 140 : 420;
            a.d = fwd ? 22 : 38;
            b.k = fwd ? 420 : 140;
            b.d = fwd ? 38 : 22;
            a.set(at);
            b.set(at + DOT);
            a.step(dt);
            b.step(dt);
            if (wm.current) {
                wm.current.style.transform = `translateX(${(0, dim_1.f)(Math.min(a.x, b.x - DOT))}px)`;
                wm.current.style.width = `${(0, dim_1.f)(Math.max(DOT, b.x - a.x))}px`;
            }
        };
        c.demo(async (g) => {
            const y = CY + CH / 2;
            p.set(0);
            await g.wait(900);
            await g.to(110, y, 500);
            await g.down();
            await g.drag([[50, y]], 700);
            await g.wait(100);
            await g.up();
            await g.wait(1000);
            await g.to(110, y, 400);
            await g.down();
            await g.drag([[80, y]], 140);
            await g.up();
            await g.wait(1300); // a flick: two on
            await g.to(120, y, 400);
            await g.down();
            await g.drag([[30, y]], 700);
            await g.wait(150);
            await g.up();
            await g.wait(900);
            await g.to(110, y, 400);
            await g.down();
            await g.drag([[50, y]], 600);
            await g.wait(200);
            await g.up();
            await g.wait(1000); // past the end: rubber
            await g.tap(DX + 1, DY + 2);
            await g.wait(1500); // first dot: all the way back
            await g.to(W * 0.5, H - 3, 600);
            await g.wait(400);
        });
    });
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [ICONS.map((ic, i) => ((0, jsx_runtime_1.jsxs)("div", { ref: el => { els.current[i] = el; }, className: "cd", children: [(0, jsx_runtime_1.jsx)("span", { className: "ic", dangerouslySetInnerHTML: { __html: icon(ic, 11, { sw: 1.9 }) } }), (0, jsx_runtime_1.jsx)("span", { className: "nm5 tx1", children: L(...INFO[i][0]) }), (0, jsx_runtime_1.jsx)("span", { className: "vl5", children: L(...INFO[i][1]) }), (0, jsx_runtime_1.jsx)("span", { className: "dt5 tx2", children: L(...INFO[i][2]) })] }, ic))), ICONS.map((_, i) => (0, jsx_runtime_1.jsx)("i", { className: "dot", style: { left: DX + i * (DOT + DG) } }, i)), (0, jsx_runtime_1.jsx)("i", { ref: wm, className: "wm" })] }));
}
const buildSnapCarousel = (s) => (0, w7_1.mount)(s, W, H, 'sc10 dm10', SnapCarousel);
exports.buildSnapCarousel = buildSnapCarousel;
builders.buildSnapCarousel = exports.buildSnapCarousel;
}
// @card buildSwipeActions
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildSwipeActions = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 07·28 Swipe Actions 滑动操作 — Breadth. Swipe a row to the left and two round actions grow out from behind it,
   one after the other. Let go there and the row rests open; tap anywhere to close it. Keep pulling and the last
   action reaches across to fill the whole gap (the other gives way) - let go then and the row is deleted: it
   slides off, and the space it leaves closes up on a spring. A moment later it comes back. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const RX = 10, RW = 130, RH = 26, Y0 = 16, GAP = 6, OPEN = 58, FULL = 92, BD = 20;
const ROWS = [
    { ic: 'file', t: ['Q3 report.pdf', '第三季度报告.pdf'], s: ['2.4 MB · from Mia', '2.4 MB · 来自 Mia'], at: ['9:41', '9:41'] },
    { ic: 'bookmark', t: ['Lisbon trip', '里斯本行程'], s: ['12 saved places', '已收藏 12 个地点'], at: ['Mon', '周一'] },
    { ic: 'cloud', t: ['Photo backup', '照片备份'], s: ['Synced 2 min ago', '2 分钟前已同步'], at: ['Now', '刚刚'] },
];
W7.css(`
.sa10 .rr { position: absolute; left: ${RX}px; width: ${RW}px; height: ${RH}px; will-change: transform, height, opacity; }
.sa10 .fr { position: absolute; inset: 0; border-radius: 7px; background: linear-gradient(180deg, #2e2e2e, #252525); display: flex; align-items: center; gap: 7px; padding: 0 8px;
  will-change: transform; box-shadow: inset 0 .75px 0 rgba(255,255,255,.06), 0 1.5px 4px rgba(0,0,0,.4); z-index: 2; }
.sa10 .fr .ic { width: 13px; height: 13px; border-radius: 4px; background: #444; color: #e6e6e6; display: grid; place-items: center; flex: none; }
.sa10 .fr .tx { display: grid; gap: 1.5px; min-width: 0; flex: 1; }
.sa10 .fr .tx b { font-size: 6.8px; font-weight: 600; color: #ececec; white-space: nowrap; }
.sa10 .fr .tx em { font-style: normal; font-size: 5.6px; color: #a0a0a0; white-space: nowrap; }
.sa10 .fr .at { align-self: flex-start; margin-top: 6px; font-size: 5.4px; color: #8a8a8a; }
.sa10 .fr u { display: block; height: 2.5px; border-radius: 1.2px; background: #a6a6a6; text-decoration: none; }
.sa10 .fr u + u { background: #5e5e5e; }
.sa10 .ac { position: absolute; top: ${(RH - BD) / 2}px; height: ${BD}px; border-radius: ${BD / 2}px; display: grid; place-items: center; will-change: transform, width, left, opacity; }
.sa10 .ac.pn { background: #5a5a5a; color: #f0f0f0; width: ${BD}px; }
.sa10 .ac.del { background: #ececec; color: #161616; width: ${BD}px; }
`);
function SwipeActions({ c }) {
    (0, w7_1.useLang)();
    const rr = (0, react_1.useRef)([]), fr = (0, react_1.useRef)([]);
    const pin = (0, react_1.useRef)([]), del = (0, react_1.useRef)([]);
    (0, w7_1.useEngine)(c, () => {
        const rs = ROWS.map(() => ({ x: (0, dim_1.spring)(0, [260, 24]), h: (0, dim_1.spring)(1, [220, 24]), gone: 0 }));
        const full = ROWS.map(() => (0, dim_1.spring)(0, [380, 22]));
        let grab = null;
        const tr = new dim_1.Track();
        const rowY = (i) => { let y = Y0; for (let k = 0; k < i; k++)
            y += (RH + GAP) * Math.max(0, rs[k].h.x); return y; };
        const closeAll = (but = -1) => rs.forEach((r, i) => { if (i !== but && !r.gone)
            r.x.set(0); });
        c.h.down = (p) => {
            const i = rs.findIndex((r, k) => !r.gone && p.y >= rowY(k) && p.y <= rowY(k) + RH && p.x >= RX && p.x <= RX + RW);
            if (i < 0) {
                closeAll();
                grab = null;
                return;
            }
            grab = { i, x0: p.x, s0: rs[i].x.x, moved: false };
            tr.reset();
            tr.push(p.x, 0, c.now);
        };
        c.h.move = (p) => {
            if (!grab)
                return;
            if (Math.abs(p.x - grab.x0) > 4)
                grab.moved = true;
            if (!grab.moved)
                return;
            const raw = grab.s0 + (p.x - grab.x0);
            rs[grab.i].x.snap(raw > 0 ? raw * 0.2 : raw < -RW * 0.86 ? -RW * 0.86 + (raw + RW * 0.86) * 0.25 : raw);
            tr.push(p.x, 0, c.now);
        };
        c.h.up = () => {
            if (!grab)
                return;
            const { i, moved } = grab, r = rs[i];
            grab = null;
            if (!moved) {
                closeAll();
                return;
            }
            const v = tr.vel().x;
            if (-r.x.x > FULL) {
                r.gone = c.now;
                r.x.v = v;
                r.x.set(-RW - 30);
                r.h.set(0);
            } // deleted: off it goes, and the gap closes
            else if (-r.x.x > OPEN * 0.5 || v < -300) {
                closeAll(i);
                r.x.set(-OPEN);
            }
            else
                r.x.set(0);
        };
        c.frame = dt => {
            rs.forEach((r, i) => {
                if (r.gone && c.now - r.gone > 1.6) {
                    r.gone = 0;
                    r.x.snap(0);
                    r.h.set(1);
                } // it comes back
                if (!(grab?.moved && grab.i === i))
                    r.x.step(dt);
                r.h.step(dt);
                const reveal = Math.max(0, -r.x.x), isFull = reveal > FULL || (r.gone > 0 && reveal > 40);
                full[i].set(isFull ? 1 : 0);
                full[i].step(dt);
                const el = rr.current[i];
                if (!el)
                    return;
                const hk = (0, dim_1.clamp)(r.h.x, 0, 1);
                el.style.transform = `translateY(${(0, dim_1.f)(rowY(i))}px)`;
                el.style.opacity = (0, dim_1.f)(r.gone ? hk : 1, 3);
                const fe = fr.current[i];
                if (fe)
                    fe.style.transform = `translateX(${(0, dim_1.f)(r.x.x)}px)`;
                const fu = full[i].x;
                // two actions grow out one after the other; at full the delete stretches across the gap
                const k1 = (0, dim_1.clamp)((reveal - 6) / 24, 0, 1), k2 = (0, dim_1.clamp)((reveal - 26) / 24, 0, 1);
                const pe = pin.current[i], de = del.current[i];
                if (pe) {
                    pe.style.left = `${(0, dim_1.f)(RW - reveal + 6)}px`;
                    pe.style.transform = `scale(${(0, dim_1.f)(k2 * (1 - fu), 3)})`;
                    pe.style.opacity = (0, dim_1.f)(k2 * (1 - fu), 3);
                }
                if (de) {
                    const w = (0, dim_1.mix)(BD, Math.max(BD, reveal - 10), fu);
                    de.style.width = `${(0, dim_1.f)(w)}px`;
                    de.style.left = `${(0, dim_1.f)((0, dim_1.mix)(RW - reveal + 6 + 26, RW - w - 4, fu))}px`;
                    de.style.transform = `scale(${(0, dim_1.f)(Math.max(k1, fu), 3)})`;
                    de.style.opacity = (0, dim_1.f)(Math.max(k1, fu), 3);
                }
            });
        };
        c.demo(async (g) => {
            const y = (i) => rowY(i) + RH / 2;
            await g.wait(900);
            await g.to(110, y(0), 500);
            await g.down();
            await g.drag([[60, y(0)]], 600);
            await g.wait(100);
            await g.up();
            await g.wait(1100); // rests open
            await g.tap(75, 108);
            await g.wait(800); // tap away: closes
            await g.to(120, y(1), 500);
            await g.down();
            await g.drag([[50, y(1)], [14, y(1)]], 1000);
            await g.wait(300);
            await g.up();
            await g.wait(1400); // pulled all the way: deleted
            await g.wait(1200);
            await g.to(W * 0.5, H - 3, 600);
            await g.wait(400);
        });
    });
    return ((0, jsx_runtime_1.jsx)(jsx_runtime_1.Fragment, { children: ROWS.map((r, i) => ((0, jsx_runtime_1.jsxs)("div", { ref: el => { rr.current[i] = el; }, className: "rr", style: { top: 0 }, children: [(0, jsx_runtime_1.jsx)("span", { ref: el => { pin.current[i] = el; }, className: "ac pn", dangerouslySetInnerHTML: { __html: icon('bookmark', 8, { sw: 2.2 }) } }), (0, jsx_runtime_1.jsx)("span", { ref: el => { del.current[i] = el; }, className: "ac del", dangerouslySetInnerHTML: { __html: icon('trash', 8, { sw: 2.2 }) } }), (0, jsx_runtime_1.jsxs)("div", { ref: el => { fr.current[i] = el; }, className: "fr", children: [(0, jsx_runtime_1.jsx)("span", { className: "ic", dangerouslySetInnerHTML: { __html: icon(r.ic, 7, { sw: 2.2 }) } }), (0, jsx_runtime_1.jsxs)("span", { className: "tx", children: [(0, jsx_runtime_1.jsx)("b", { children: L(...r.t) }), (0, jsx_runtime_1.jsx)("em", { children: L(...r.s) })] }), (0, jsx_runtime_1.jsx)("span", { className: "at", children: L(...r.at) })] })] }, i))) }));
}
const buildSwipeActions = (s) => (0, w7_1.mount)(s, W, H, 'sa10 dm10', SwipeActions);
exports.buildSwipeActions = buildSwipeActions;
builders.buildSwipeActions = exports.buildSwipeActions;
}
// @card buildRangeSlider
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildRangeSlider = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 07·29 Range Slider 区间滑块 — Breadth. Two handles choose a range over a little histogram. Grab a handle and it
   swells; move it and it squashes along the direction it's going, the faster the more. The handles push each
   other rather than crossing. The bars inside the range light up one by one as the edge passes them, each on
   its own small spring, so the selection sweeps rather than switches. Tap the track and the nearer handle
   comes to you. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const TX = 18, TW = 114, TY = 88, KR = 7, GAPV = 0.1;
const N = 22, BW = TW / N;
const HIST = Array.from({ length: N }, (_, i) => 0.18 + 0.82 * Math.exp(-(((i - 9) / 5.2) ** 2)) * (0.75 + 0.25 * Math.sin(i * 2.1) ** 2) + (i > 15 ? 0.12 * Math.exp(-(((i - 18) / 1.6) ** 2)) : 0));
/** a handle position 0..1 as a price, in steps of 50 */
const price = (t) => (Math.round((200 + Math.max(0, Math.min(1, t)) * 2800) / 50) * 50).toLocaleString('en-US');
W7.css(`
.rs10 .bar { position: absolute; bottom: ${H - TY + 10}px; width: ${BW - 1.6}px; border-radius: 1.5px 1.5px .5px .5px; will-change: background, transform; transform-origin: 50% 100%; }
.rs10 .tk { position: absolute; left: ${TX}px; top: ${TY - 1}px; width: ${TW}px; height: 2px; border-radius: 1px; background: #333; }
.rs10 .sel { position: absolute; top: ${TY - 1}px; height: 2px; border-radius: 1px; background: #e2e2e2; will-change: left, width; }
.rs10 .kn { position: absolute; left: 0; top: ${TY - KR}px; width: ${KR * 2}px; height: ${KR * 2}px; border-radius: 50%; background: linear-gradient(170deg, #fafafa, #d4d4d4); will-change: transform, box-shadow; }
.rs10 .hd6 { position: absolute; left: ${TX}px; top: 7px; }
.rs10 .rg6 { position: absolute; right: ${W - TX - TW}px; top: 6px; font-size: 7.6px; font-weight: 700; color: #f0f0f0; font-variant-numeric: tabular-nums; }
.rs10 .ax6 { position: absolute; top: ${TY + 11}px; }
`);
function RangeSlider({ c }) {
    (0, w7_1.useLang)();
    const rg = (0, react_1.useRef)(null);
    const bars = (0, react_1.useRef)([]), sel = (0, react_1.useRef)(null), kns = (0, react_1.useRef)([]);
    (0, w7_1.useEngine)(c, () => {
        const v = [(0, dim_1.spring)(0.22, [300, 26]), (0, dim_1.spring)(0.68, [300, 26])];
        const big = [(0, dim_1.spring)(0, [380, 18]), (0, dim_1.spring)(0, [380, 18])];
        const lit = HIST.map((_, i) => (0, dim_1.spring)(i / N >= 0.22 && i / N < 0.68 ? 1 : 0, [180, 16]));
        const prev = [v[0].x, v[1].x], sq = [new dim_1.Spring(0, 260, 20), new dim_1.Spring(0, 260, 20)];
        let held = -1;
        const val = (x) => (0, dim_1.clamp)((x - TX) / TW, 0, 1);
        const setV = (i, t) => {
            v[i].set(t);
            if (i === 0 && v[1].to - t < GAPV)
                v[1].set(Math.min(1, t + GAPV)); // they push each other
            if (i === 1 && t - v[0].to < GAPV)
                v[0].set(Math.max(0, t - GAPV));
            if (v[1].to - v[0].to < GAPV) {
                if (i === 0)
                    v[0].set(v[1].to - GAPV);
                else
                    v[1].set(v[0].to + GAPV);
            }
        };
        c.h.down = (p) => {
            if (p.y < 20 || p.y > TY + 16)
                return;
            const t = val(p.x);
            held = Math.abs(t - v[0].to) <= Math.abs(t - v[1].to) ? 0 : 1;
            big[held].set(1);
            if (Math.abs(t - v[held].to) * TW > KR + 2)
                setV(held, t); // tap the track: the nearer handle comes
        };
        c.h.move = (p) => { if (held >= 0)
            setV(held, val(p.x)); };
        c.h.up = () => { if (held >= 0)
            big[held].set(0); held = -1; };
        c.frame = dt => {
            v.forEach((s, i) => {
                s.step(dt);
                big[i].step(dt);
                const vel = (s.x - prev[i]) / Math.max(dt, 0.001) * TW;
                prev[i] = s.x;
                sq[i].set((0, dim_1.clamp)(Math.abs(vel) / 900, 0, 0.35));
                sq[i].step(dt);
                const k = kns.current[i];
                if (!k)
                    return;
                const sc = 1 + big[i].x * 0.35, st = sq[i].x;
                k.style.transform = `translateX(${(0, dim_1.f)(TX + s.x * TW - KR)}px) scale(${(0, dim_1.f)(sc * (1 + st), 3)}, ${(0, dim_1.f)(sc * (1 - st * 0.6), 3)})`;
                k.style.boxShadow = (0, dim_1.elev)(0.45 + big[i].x * 0.6);
            });
            if (rg.current) {
                const t = `¥${price(v[0].x)} – ¥${price(v[1].x)}`;
                if (rg.current.textContent !== t)
                    rg.current.textContent = t;
            }
            if (sel.current) {
                sel.current.style.left = `${(0, dim_1.f)(TX + v[0].x * TW)}px`;
                sel.current.style.width = `${(0, dim_1.f)(Math.max(0, (v[1].x - v[0].x) * TW))}px`;
            }
            lit.forEach((s, i) => {
                const mid = (i + 0.5) / N;
                s.set(mid >= v[0].x && mid <= v[1].x ? 1 : 0);
                s.step(dt);
                const el = bars.current[i];
                if (!el)
                    return;
                const k = (0, dim_1.clamp)(s.x, -0.2, 1.2), g = Math.round(62 + (0, dim_1.clamp)(k, 0, 1) * 170);
                el.style.background = `rgb(${g},${g},${g})`;
                el.style.transform = `scaleY(${(0, dim_1.f)(0.92 + k * 0.08, 3)})`;
            });
        };
        c.demo(async (g) => {
            const x = (t) => TX + t * TW;
            await g.wait(900);
            await g.to(x(v[1].x), TY, 500);
            await g.down();
            await g.drag([[x(0.92), TY]], 600);
            await g.wait(150);
            await g.up();
            await g.wait(800);
            await g.to(x(v[0].x), TY, 500);
            await g.down();
            await g.drag([[x(0.55), TY + 1]], 260);
            await g.wait(200);
            await g.drag([[x(0.86), TY]], 500);
            await g.wait(200);
            await g.up();
            await g.wait(900); // it pushes the other
            await g.to(x(v[0].x), TY, 400);
            await g.down();
            await g.drag([[x(0.1), TY]], 240);
            await g.wait(150);
            await g.up();
            await g.wait(800);
            await g.tap(x(0.45), TY);
            await g.wait(1200);
            await g.to(W * 0.5, H - 3, 600);
            await g.wait(400);
        });
    });
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [HIST.map((h, i) => (0, jsx_runtime_1.jsx)("i", { ref: el => { bars.current[i] = el; }, className: "bar", style: { left: TX + i * BW + 0.8, height: h * 54 } }, i)), (0, jsx_runtime_1.jsx)("span", { className: "hd6 tx1", children: L('Price a night', '每晚价格') }), (0, jsx_runtime_1.jsx)("span", { ref: rg, className: "rg6" }), (0, jsx_runtime_1.jsx)("span", { className: "ax6 tx3", style: { left: TX }, children: "\u00A5200" }), (0, jsx_runtime_1.jsx)("span", { className: "ax6 tx3", style: { right: W - TX - TW }, children: "\u00A53,000+" }), (0, jsx_runtime_1.jsx)("i", { className: "tk" }), (0, jsx_runtime_1.jsx)("i", { ref: sel, className: "sel" }), [0, 1].map(i => (0, jsx_runtime_1.jsx)("i", { ref: el => { kns.current[i] = el; }, className: "kn" }, i))] }));
}
const buildRangeSlider = (s) => (0, w7_1.mount)(s, W, H, 'rs10 dm10', RangeSlider);
exports.buildRangeSlider = buildRangeSlider;
builders.buildRangeSlider = exports.buildRangeSlider;
}
// @card buildGooeySwitch
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildGooeySwitch = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 07·30 Elastic Switch 弹性开关 — Breadth. One big switch. Press and the knob spreads under your finger toward the
   side it will go; let go and it travels as two edges on two springs, the leading edge stiff and the trailing edge
   soft, so it stretches across the track and then gathers itself at the far end. The track fills in behind the knob,
   in step with it. Drag the knob and it follows you, and where (and how fast) you let go
   decides the side. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const TW = 84, TH = 42, TX = (W - TW) / 2, TY = 50, PAD = 4, KD = TH - PAD * 2;
const L0 = PAD, L1 = TW - PAD - KD; // knob left edge, off and on
W7.css(`
.gs10 .trk { position: absolute; left: ${TX}px; top: ${TY}px; width: ${TW}px; height: ${TH}px; border-radius: ${TH / 2}px; overflow: hidden;
  background: #232323; box-shadow: inset 0 1px 3px rgba(0,0,0,.7), inset 0 0 0 .6px rgba(255,255,255,.05); }
.gs10 .fl { position: absolute; left: 0; top: 0; bottom: 0; border-radius: ${TH / 2}px; background: linear-gradient(180deg, #f2f2f2, #d2d2d2); will-change: width, opacity; }
.gs10 .kb { position: absolute; top: ${TY + PAD}px; left: ${TX}px; height: ${KD}px; border-radius: ${KD / 2}px; will-change: transform, width, background; }
.gs10 .kb i { position: absolute; left: 50%; top: 50%; width: 6px; height: 6px; margin: -3px 0 0 -3px; border-radius: 50%; will-change: background, transform; }
.gs10 .ttl { position: absolute; left: 0; right: 0; top: 16px; text-align: center; font-size: 8.4px; }
.gs10 .dsc { position: absolute; left: 0; right: 0; top: 29px; text-align: center; will-change: opacity, transform; }
`);
function GooeySwitch({ c }) {
    (0, w7_1.useLang)();
    const kb = (0, react_1.useRef)(null), fl = (0, react_1.useRef)(null), dot = (0, react_1.useRef)(null);
    const ds = (0, react_1.useRef)([]);
    (0, w7_1.useEngine)(c, () => {
        const a = new dim_1.Spring(L0), b = new dim_1.Spring(L0 + KD); // the knob's two edges
        const press = (0, dim_1.spring)(0, [420, 24]);
        let on = false, grab = null;
        const tr = new dim_1.Track();
        const go = (o) => {
            on = o;
            // leading edge stiff, trailing edge soft: it stretches, then gathers
            if (o) {
                b.k = 520;
                b.d = 34;
                a.k = 150;
                a.d = 19;
            }
            else {
                a.k = 520;
                a.d = 34;
                b.k = 150;
                b.d = 19;
            }
            a.set(o ? L1 : L0);
            b.set((o ? L1 : L0) + KD);
        };
        const inside = (p) => p.x > TX - 6 && p.x < TX + TW + 6 && p.y > TY - 8 && p.y < TY + TH + 8;
        c.h.down = p => { if (!inside(p))
            return; grab = { x0: p.x, a0: a.x, moved: false }; press.set(1); tr.reset(); tr.push(p.x, 0, c.now); };
        c.h.move = p => {
            if (!grab)
                return;
            if (Math.abs(p.x - grab.x0) > 4)
                grab.moved = true;
            if (grab.moved) {
                const x = (0, dim_1.clamp)(grab.a0 + p.x - grab.x0, L0 - 3, L1 + 3);
                a.set(x);
                b.set(x + KD);
                a.k = b.k = 600;
                a.d = b.d = 40;
            }
            tr.push(p.x, 0, c.now);
        };
        c.h.up = () => {
            if (!grab)
                return;
            press.set(0);
            if (!grab.moved)
                go(!on);
            else {
                const v = tr.vel().x;
                go(a.x + v * 0.12 > (L0 + L1) / 2);
            }
            grab = null;
        };
        c.frame = dt => {
            a.step(dt);
            b.step(dt);
            press.step(dt);
            const t = (0, dim_1.clamp)((a.x + b.x - KD - 2 * L0) / 2 / (L1 - L0), 0, 1); // 0 off, 1 on
            // pressed, the knob spreads toward the side it's going to
            const sp = press.x * 7;
            const left = Math.min(a.x, b.x - KD) - (on ? sp : 0), right = Math.max(b.x, a.x + KD) + (on ? 0 : sp);
            if (kb.current) {
                kb.current.style.transform = `translateX(${(0, dim_1.f)(left)}px)`;
                kb.current.style.width = `${(0, dim_1.f)(right - left)}px`;
                const g = Math.round(222 - t * 196);
                kb.current.style.background = `rgb(${g},${g},${g})`;
                kb.current.style.boxShadow = (0, dim_1.elev)(0.45 + press.x * 0.3);
            }
            if (dot.current) {
                const g = Math.round(90 + t * 150);
                dot.current.style.background = `rgb(${g},${g},${g})`;
                dot.current.style.transform = `scale(${(0, dim_1.f)(1 - press.x * 0.3, 3)})`;
            }
            if (fl.current) {
                fl.current.style.width = `${(0, dim_1.f)(right + PAD)}px`;
                fl.current.style.opacity = (0, dim_1.f)(t, 3);
            }
            ds.current.forEach((el, i) => {
                if (!el)
                    return;
                const k = i ? t : 1 - t;
                el.style.opacity = (0, dim_1.f)((0, dim_1.clamp)((k - 0.5) * 4, 0, 1), 3);
                el.style.transform = `translateY(${(0, dim_1.f)((1 - k) * (i ? 5 : -5))}px)`;
            });
        };
        c.demo(async (g) => {
            if (on)
                go(false);
            const cy = TY + TH / 2;
            await g.wait(900);
            await g.tap(W / 2, cy, 160);
            await g.wait(1200);
            await g.tap(W / 2, cy, 160);
            await g.wait(1200);
            await g.to(TX + L0 + KD / 2, cy, 400);
            await g.down();
            await g.wait(200);
            await g.drag([[TX + L0 + KD / 2 + 22, cy]], 600);
            await g.wait(200);
            await g.up();
            await g.wait(1000); // dragged past half: on
            await g.to(TX + L1 + KD / 2, cy, 400);
            await g.down();
            await g.drag([[TX + L1 + KD / 2 - 12, cy]], 120);
            await g.up();
            await g.wait(1200); // a short flick: off
            await g.to(W * 0.5, H - 3, 600);
            await g.wait(400);
        });
    });
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("span", { className: "ttl tx1", children: L('Do Not Disturb', '勿扰模式') }), (0, jsx_runtime_1.jsx)("span", { ref: el => { ds.current[0] = el; }, className: "dsc tx2", children: L('Calls and alerts will ring', '来电和提醒会正常响铃') }), (0, jsx_runtime_1.jsx)("span", { ref: el => { ds.current[1] = el; }, className: "dsc tx2", style: { opacity: 0 }, children: L('Silenced until 7:00', '静音至 7:00') }), (0, jsx_runtime_1.jsx)("div", { className: "trk", children: (0, jsx_runtime_1.jsx)("div", { ref: fl, className: "fl" }) }), (0, jsx_runtime_1.jsx)("div", { ref: kb, className: "kb", children: (0, jsx_runtime_1.jsx)("i", { ref: dot }) })] }));
}
const buildGooeySwitch = (s) => (0, w7_1.mount)(s, W, H, 'gs10 dm10', GooeySwitch);
exports.buildGooeySwitch = buildGooeySwitch;
builders.buildGooeySwitch = exports.buildGooeySwitch;
}
// @card buildExpandSearch
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildExpandSearch = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 07·31 Expanding Search 展开搜索 — Breadth. A row of four round buttons. Tap search and it widens leftward into a
   field across the whole row, while the other buttons slide out of its way one after another, nearest first,
   shrinking as they go. The magnifier turns into a close mark, a caret blinks, and results drop in below as you
   type. Close it and everything returns in reverse, the far button last. In the zoom viewer you can type. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const RX = 14, RW = 122, BD = 22, BY = 30;
const ICONS = ['home', 'star', 'bell'];
const bxOf = (i) => RX + i * ((RW - BD) / 3); // 0..3, search is 3
const RES = [
    ['file', ['Spring physics.pdf', '弹簧物理.pdf'], ['Files', '文件']],
    ['play', ['Spring playlist', '春日歌单'], ['Music', '音乐']],
    ['star', ['Springfield trip', 'Springfield 之旅'], ['Photos', '照片']],
];
W7.css(`
.es10 .rb { position: absolute; top: ${BY}px; width: ${BD}px; height: ${BD}px; border-radius: 50%; background: #2c2c2c; color: #d8d8d8; display: grid; place-items: center; will-change: transform, opacity; }
.es10 .sfld { position: absolute; top: ${BY}px; right: ${W - RX - RW}px; height: ${BD}px; border-radius: ${BD / 2}px; background: linear-gradient(180deg, #f2f2f2, #dcdcdc);
  color: #151515; will-change: width, box-shadow; overflow: hidden; }
.es10 .sfld .mg { position: absolute; right: 0; top: 0; width: ${BD}px; height: ${BD}px; display: grid; place-items: center; }
.es10 .sfld .mg span { position: absolute; display: flex; will-change: transform, opacity; }
.es10 .sfld .q { position: absolute; left: 10px; top: 0; line-height: ${BD}px; font-size: 7.4px; color: #1a1a1a; white-space: pre; will-change: opacity; }
.es10 .sfld .cr { display: inline-block; width: .8px; height: 8px; margin-left: .6px; vertical-align: -1.2px; background: #1a1a1a; }
.es10 .res { position: absolute; left: ${RX}px; width: ${RW}px; height: 16px; border-radius: 5px; background: #242424; display: flex; align-items: center; gap: 6px; padding: 0 7px; will-change: transform, opacity; }
.es10 .res .ic { width: 10px; height: 10px; border-radius: 3px; background: #3a3a3a; color: #dcdcdc; flex: none; display: grid; place-items: center; }
.es10 .res .tx1 { font-size: 6.2px; font-weight: 500; }
.es10 .res .tx3 { margin-left: auto; }
.es10 .sfld .q[data-e="1"]::after { content: attr(data-ph); color: #8a8a8a; margin-left: 1px; }
`);
function ExpandSearch({ c }) {
    (0, w7_1.useLang)();
    const bs = (0, react_1.useRef)([]), fld = (0, react_1.useRef)(null), mg = (0, react_1.useRef)(null), xx = (0, react_1.useRef)(null);
    const q = (0, react_1.useRef)(null), cr = (0, react_1.useRef)(null), rs = (0, react_1.useRef)([]);
    (0, w7_1.useEngine)(c, () => {
        const w = (0, dim_1.spring)(BD, [230, 22]), turn = (0, dim_1.spring)(0, [260, 18]);
        const gone = ICONS.map(() => (0, dim_1.spring)(0, [260, 20]));
        const res = [0, 1, 2].map(() => (0, dim_1.spring)(0, [240, 20]));
        let open = false, text = '', due = [];
        const draw = () => { if (q.current?.firstChild) {
            q.current.firstChild.textContent = text;
            q.current.dataset.e = text ? '0' : '1';
        } };
        const set = (o) => {
            open = o;
            w.set(o ? RW : BD);
            turn.set(o ? 1 : 0);
            due = ICONS.map((_, i) => c.now + (o ? (2 - i) : i) * 0.05); // nearest first out; far one last back
            if (!o) {
                text = '';
                draw();
            }
        };
        const onField = (p) => p.y > BY - 4 && p.y < BY + BD + 4 && p.x > RX + RW - w.x - 2 && p.x < RX + RW + 2;
        c.h.up = (p) => {
            const onMg = p.y > BY - 4 && p.y < BY + BD + 4 && p.x > RX + RW - BD - 2 && p.x < RX + RW + 2;
            if (onMg)
                set(!open);
            else if (open && !onField(p))
                set(false);
        };
        c.h.key = k => {
            if (!open) {
                if (k === '/') {
                    set(true);
                    return true;
                }
                return false;
            }
            if (k === 'Escape') {
                set(false);
                return true;
            }
            if (k === 'Backspace') {
                text = text.slice(0, -1);
                draw();
                return true;
            }
            if (k.length === 1 && text.length < 18) {
                text += k;
                draw();
                return true;
            }
            return false;
        };
        c.frame = dt => {
            due.forEach((d, i) => { if (d && c.now >= d) {
                gone[i].set(open ? 1 : 0);
                due[i] = 0;
            } });
            w.step(dt);
            turn.step(dt);
            gone.forEach((s, i) => {
                s.step(dt);
                const el = bs.current[i];
                if (!el)
                    return;
                const k = s.x;
                el.style.transform = `translateX(${(0, dim_1.f)(bxOf(i) - k * (22 + i * 10))}px) scale(${(0, dim_1.f)((0, dim_1.clamp)(1 - k * 0.7, 0.05, 1.2), 3)})`;
                el.style.opacity = (0, dim_1.f)((0, dim_1.clamp)(1 - k * 1.3, 0, 1), 3);
            });
            const t = (0, dim_1.clamp)((w.x - BD) / (RW - BD), 0, 1.1);
            if (fld.current) {
                fld.current.style.width = `${(0, dim_1.f)(w.x)}px`;
                fld.current.style.boxShadow = (0, dim_1.elev)(0.3 + t * 0.4);
            }
            if (mg.current) {
                mg.current.style.opacity = (0, dim_1.f)(1 - (0, dim_1.clamp)(turn.x * 1.6, 0, 1), 3);
                mg.current.style.transform = `rotate(${(0, dim_1.f)(turn.x * 90)}deg) scale(${(0, dim_1.f)(1 - turn.x * 0.4, 3)})`;
            }
            if (xx.current) {
                xx.current.style.opacity = (0, dim_1.f)((0, dim_1.clamp)(turn.x * 1.6 - 0.6, 0, 1), 3);
                xx.current.style.transform = `rotate(${(0, dim_1.f)((1 - turn.x) * -90)}deg)`;
            }
            if (q.current)
                q.current.style.opacity = (0, dim_1.f)((0, dim_1.clamp)((t - 0.7) / 0.3, 0, 1), 3);
            if (cr.current)
                cr.current.style.opacity = open && Math.floor(c.now * 2.2) % 2 === 0 ? '1' : '0';
            const n = open ? Math.min(3, Math.ceil(text.length / 2)) : 0; // results arrive as you type
            res.forEach((s, i) => {
                s.set(i < n ? 1 : 0);
                s.step(dt);
                const el = rs.current[i];
                if (!el)
                    return;
                el.style.opacity = (0, dim_1.f)((0, dim_1.clamp)(s.x, 0, 1), 3);
                el.style.transform = `translateY(${(0, dim_1.f)((1 - s.x) * -8)}px)`;
            });
        };
        c.demo(async (g) => {
            if (open)
                set(false);
            await g.wait(900);
            await g.tap(RX + RW - BD / 2, BY + BD / 2);
            await g.wait(800);
            await g.type(s => { text = s; draw(); }, 'springs', 9);
            await g.wait(1400);
            await g.type(s => { text = 'springs'.slice(0, 7 - s.length); draw(); }, 'xxxx', 14);
            await g.wait(500);
            await g.tap(RX + RW - BD / 2, BY + BD / 2);
            await g.wait(1300);
            await g.to(W * 0.5, H - 3, 600);
            await g.wait(400);
        });
    });
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [ICONS.map((ic, i) => (0, jsx_runtime_1.jsx)("span", { ref: el => { bs.current[i] = el; }, className: "rb", style: { left: 0 }, dangerouslySetInnerHTML: { __html: icon(ic, 10, { sw: 2 }) } }, ic)), [0, 1, 2].map(i => ((0, jsx_runtime_1.jsxs)("div", { ref: el => { rs.current[i] = el; }, className: "res", style: { top: BY + BD + 8 + i * 20, opacity: 0 }, children: [(0, jsx_runtime_1.jsx)("span", { className: "ic", dangerouslySetInnerHTML: { __html: icon(RES[i][0], 6, { sw: 2.3 }) } }), (0, jsx_runtime_1.jsx)("span", { className: "tx1", children: L(...RES[i][1]) }), (0, jsx_runtime_1.jsx)("span", { className: "tx3", children: L(...RES[i][2]) })] }, i))), (0, jsx_runtime_1.jsxs)("div", { ref: fld, className: "sfld", style: { width: BD }, children: [(0, jsx_runtime_1.jsxs)("span", { ref: q, className: "q", "data-e": "1", "data-ph": L('Search', '搜索'), children: [(0, jsx_runtime_1.jsx)("span", {}), (0, jsx_runtime_1.jsx)("i", { ref: cr, className: "cr" })] }), (0, jsx_runtime_1.jsxs)("span", { className: "mg", children: [(0, jsx_runtime_1.jsx)("span", { ref: mg, dangerouslySetInnerHTML: { __html: icon('search', 10, { sw: 2.2 }) } }), (0, jsx_runtime_1.jsx)("span", { ref: xx, dangerouslySetInnerHTML: { __html: icon('close', 9, { sw: 2.4 }) }, style: { opacity: 0 } })] })] })] }));
}
const buildExpandSearch = (s) => (0, w7_1.mount)(s, W, H, 'es10 dm10', ExpandSearch);
exports.buildExpandSearch = buildExpandSearch;
builders.buildExpandSearch = exports.buildExpandSearch;
}
// @card buildSplitDivider
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildSplitDivider = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 07·32 Split View 分栏 — Breadth. Two panes share the width. Drag the divider and they trade space; the tiles in
   the right pane reflow into more or fewer columns as it widens or narrows, each tile gliding to its new place
   on its own spring instead of jumping. Let go and the divider settles on the nearest of three resting points,
   chosen with the speed of your throw; fling it hard to an edge and that pane folds away entirely. Tap the
   divider to bring a folded pane back. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const FX = 8, FY = 10, FW = 134, FH = 102, DW = 6;
const STOPS = [0, 0.34, 0.5, 0.66, 1];
const T = 17, TG = 5, NT = 9;
const FOLDERS = [
    ['download', 'Inbox', '收件箱', '12'], ['star', 'Starred', '星标', '3'], ['plane', 'Sent', '已发送', ''], ['file', 'Drafts', '草稿', '2'], ['bookmark', 'Archive', '归档', ''], ['trash', 'Trash', '废纸篓', ''],
];
/** photo thumbnails: a sky and a ground in different light */
const TONES = ['linear-gradient(180deg, #6a6a6a 0 45%, #2e2e2e 45%)', 'radial-gradient(circle at 70% 30%, #d8d8d8 0 12%, #4a4a4a 13% 100%)', 'linear-gradient(160deg, #505050, #1e1e1e)',
    'linear-gradient(180deg, #3a3a3a 0 60%, #7a7a7a 60%)', 'radial-gradient(circle at 35% 60%, #8a8a8a 0 25%, #2a2a2a 26%)', 'linear-gradient(200deg, #9a9a9a, #333 70%)'];
W7.css(`
.sv10 .fr { position: absolute; left: ${FX}px; top: ${FY}px; width: ${FW}px; height: ${FH}px; border-radius: 8px; background: #0e0e0e; overflow: hidden; box-shadow: inset 0 0 0 .6px #232323; }
.sv10 .pa { position: absolute; top: 0; bottom: 0; overflow: hidden; will-change: width, left; }
.sv10 .pa.l { left: 0; background: linear-gradient(180deg, #232323, #1c1c1c); }
.sv10 .pa.r { background: linear-gradient(180deg, #1c1c1c, #181818); }
.sv10 .pa.l .rw { position: absolute; left: 7px; height: 12px; gap: 5px; display: flex; align-items: center; gap: 5px; white-space: nowrap; }
.sv10 .pa.l .rw .ic { display: flex; color: #bdbdbd; flex: none; }
.sv10 .pa.l .rw .tx1 { font-size: 6.2px; font-weight: 500; }
.sv10 .pa.l .rw .tx3 { margin-left: 2px; }
.sv10 .tl { position: absolute; left: 0; top: 0; width: ${T}px; height: ${T}px; border-radius: 4px; background: linear-gradient(160deg, #3a3a3a, #2a2a2a); will-change: transform, opacity; }
.sv10 .dv { position: absolute; left: 0; top: ${FY}px; width: ${DW}px; height: ${FH}px; will-change: transform; display: grid; place-items: center; z-index: 3; }
.sv10 .dv i { width: 2.4px; border-radius: 1.2px; background: #8a8a8a; will-change: height, background; }
`);
function SplitDivider({ c }) {
    (0, w7_1.useLang)();
    const lp = (0, react_1.useRef)(null), rp = (0, react_1.useRef)(null), dv = (0, react_1.useRef)(null), gr = (0, react_1.useRef)(null);
    const tls = (0, react_1.useRef)([]);
    (0, w7_1.useEngine)(c, () => {
        const s = (0, dim_1.spring)(0.5, [200, 22]), grip = (0, dim_1.spring)(0, [400, 22]);
        const tx = [], ty = [];
        for (let i = 0; i < NT; i++) {
            tx.push((0, dim_1.spring)(0, [210, 20]));
            ty.push((0, dim_1.spring)(0, [210, 20]));
        }
        let grab = null, cols = 0, last = 0.5;
        const tr = new dim_1.Track();
        const dx = () => FX + s.x * (FW - DW);
        c.h.down = (p) => { if (Math.abs(p.x - dx() - DW / 2) > 9 || p.y < FY || p.y > FY + FH)
            return; grab = { x0: p.x, s0: s.x, moved: false }; grip.set(1); tr.reset(); tr.push(p.x, 0, c.now); };
        c.h.move = (p) => {
            if (!grab)
                return;
            if (Math.abs(p.x - grab.x0) > 3)
                grab.moved = true;
            if (grab.moved)
                s.snap((0, dim_1.rubber)(grab.s0 + (p.x - grab.x0) / (FW - DW), 0.12, 0.88, 0.4));
            tr.push(p.x, 0, c.now);
        };
        c.h.up = () => {
            if (!grab)
                return;
            grip.set(0);
            const v = tr.vel().x / (FW - DW);
            if (!grab.moved) {
                if (s.to === 0 || s.to === 1)
                    s.set(last);
                grab = null;
                return;
            } // a tap brings a folded pane back
            const aim = s.x + v * 0.18;
            let to = STOPS.slice(1, 4).reduce((a, b) => (Math.abs(b - aim) < Math.abs(a - aim) ? b : a));
            if (aim < 0.08 && v < -1.2)
                to = 0;
            else if (aim > 0.92 && v > 1.2)
                to = 1; // flung hard to an edge: that pane folds away
            if (to > 0 && to < 1)
                last = to;
            s.v = v;
            s.set(to);
            grab = null;
        };
        c.frame = dt => {
            if (!grab?.moved)
                s.step(dt);
            grip.step(dt);
            const x = (0, dim_1.clamp)(s.x, -0.02, 1.02) * (FW - DW);
            if (lp.current)
                lp.current.style.width = `${(0, dim_1.f)(Math.max(0, x))}px`;
            if (rp.current) {
                rp.current.style.left = `${(0, dim_1.f)(x + DW)}px`;
                rp.current.style.width = `${(0, dim_1.f)(Math.max(0, FW - x - DW))}px`;
            }
            if (dv.current)
                dv.current.style.transform = `translateX(${(0, dim_1.f)(FX + x)}px)`;
            if (gr.current) {
                gr.current.style.height = `${(0, dim_1.f)(16 + grip.x * 10)}px`;
                const g = Math.round(138 + grip.x * 100);
                gr.current.style.background = `rgb(${g},${g},${g})`;
            }
            // the right pane's tiles reflow into as many columns as fit
            const rw = FW - x - DW, nc = Math.max(1, Math.floor((rw - 8 + TG) / (T + TG)));
            if (nc !== cols) {
                const first = cols === 0;
                cols = nc;
                for (let i = 0; i < NT; i++) {
                    const X = 7 + (i % nc) * (T + TG), Y = 7 + Math.floor(i / nc) * (T + TG);
                    if (first) {
                        tx[i].snap(X);
                        ty[i].snap(Y);
                    }
                    else {
                        tx[i].set(X);
                        ty[i].set(Y);
                    }
                }
            }
            tls.current.forEach((el, i) => {
                tx[i].step(dt);
                ty[i].step(dt);
                if (!el)
                    return;
                el.style.transform = `translate(${(0, dim_1.f)(tx[i].x)}px, ${(0, dim_1.f)(ty[i].x)}px)`;
                el.style.opacity = ty[i].x > FH - 8 ? '0' : '1';
            });
        };
        c.demo(async (g) => {
            s.set(0.5);
            last = 0.5;
            const y = FY + FH / 2;
            await g.wait(900);
            await g.to(dx() + DW / 2, y, 500);
            await g.down();
            await g.drag([[dx() + DW / 2 - 24, y]], 700);
            await g.wait(150);
            await g.up();
            await g.wait(1000); // to a third
            await g.to(dx() + DW / 2, y, 400);
            await g.down();
            await g.drag([[dx() + DW / 2 + 50, y]], 800);
            await g.wait(150);
            await g.up();
            await g.wait(1000); // to two thirds
            await g.to(dx() + DW / 2, y, 400);
            await g.down();
            await g.drag([[dx() + DW / 2 - 70, y]], 150, u => u);
            await g.up();
            await g.wait(1200); // flung left: folded
            await g.tap(dx() + DW / 2, y);
            await g.wait(1300); // tap: back
            await g.to(W * 0.5, H - 3, 600);
            await g.wait(400);
        });
    });
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsxs)("div", { className: "fr", children: [(0, jsx_runtime_1.jsx)("div", { ref: lp, className: "pa l", children: FOLDERS.map(([ic, en, zh, n], i) => (0, jsx_runtime_1.jsxs)("div", { className: "rw", style: { top: 8 + i * 15 }, children: [(0, jsx_runtime_1.jsx)("span", { className: "ic", dangerouslySetInnerHTML: { __html: icon(ic, 7, { sw: 2.2 }) } }), (0, jsx_runtime_1.jsx)("span", { className: "tx1", children: L(en, zh) }), n && (0, jsx_runtime_1.jsx)("span", { className: "tx3", children: n })] }, i)) }), (0, jsx_runtime_1.jsx)("div", { ref: rp, className: "pa r", children: Array.from({ length: NT }, (_, i) => (0, jsx_runtime_1.jsx)("i", { ref: el => { tls.current[i] = el; }, className: "tl", style: { background: TONES[i % TONES.length] } }, i)) })] }), (0, jsx_runtime_1.jsx)("div", { ref: dv, className: "dv", children: (0, jsx_runtime_1.jsx)("i", { ref: gr }) })] }));
}
const buildSplitDivider = (s) => (0, w7_1.mount)(s, W, H, 'sv10 dm10', SplitDivider);
exports.buildSplitDivider = buildSplitDivider;
builders.buildSplitDivider = exports.buildSplitDivider;
}
// @card buildChipFlow
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildChipFlow = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 07·33 Chip Flow 标签流 — Breadth. Chips of different widths flow across the card and wrap onto new lines. Tap a
   chip and it shrinks away; the chips after it slide back to fill the space, the ones that change lines crossing
   up to the end of the line above, each on its own spring. Tap the plus and a new chip grows in at the end,
   nudging the plus along (or down a line). The layout is worked out in code; the springs carry everything
   between layouts. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const X0 = 12, X1 = 138, Y0 = 24, CH = 16, GX = 5, GY = 6;
const ICONS = ['heart', 'star', 'bolt', 'cloud', 'bell', 'mic', 'bookmark', 'home', 'file', 'user', 'play', 'copy'];
const TAGS = [['Design', '设计'], ['Travel', '旅行'], ['Food', '美食'], ['Music', '音乐'], ['Books', '读书'], ['Film', '电影'],
    ['Running', '跑步'], ['Coffee', '咖啡'], ['Photography', '摄影'], ['Gardening', '园艺'], ['Code', '编程'], ['Art', '艺术']];
const POOL = 12;
W7.css(`
.cf10 .ch { position: absolute; left: 0; top: 0; height: ${CH}px; border-radius: ${CH / 2}px; background: #2c2c2c; display: flex; align-items: center; gap: 4px; padding: 0 7px 0 5px;
  color: #dadada; will-change: transform, opacity; box-shadow: inset 0 .75px 0 rgba(255,255,255,.06); }
.cf10 .ch b { font-size: 6px; font-weight: 500; white-space: nowrap; }
.cf10 .hd5 { position: absolute; left: 12px; top: 8px; }
.cf10 .ch.on { background: #e8e8e8; color: #151515; }
.cf10 .pl { position: absolute; left: 0; top: 0; width: ${CH}px; height: ${CH}px; border-radius: 50%; box-shadow: inset 0 0 0 .8px #4a4a4a; color: #bbb; display: grid; place-items: center; will-change: transform; }
`);
function ChipFlow({ c }) {
    (0, w7_1.useLang)();
    const els = (0, react_1.useRef)([]), pl = (0, react_1.useRef)(null);
    (0, w7_1.useEngine)(c, () => {
        let chips = [];
        const px = (0, dim_1.spring)(0, [220, 20]), py = (0, dim_1.spring)(0, [220, 20]), ps = (0, dim_1.spring)(1, [400, 16]);
        let nextId = 0;
        const make = () => {
            const id = nextId++ % POOL;
            const k = { id, x: (0, dim_1.spring)(0, [210, 20]), y: (0, dim_1.spring)(0, [210, 20]), s: (0, dim_1.spring)(0, [300, 17]), out: false };
            k.s.set(1);
            return k;
        };
        const wd = (id) => els.current[id]?.offsetWidth || 30; // measured, so it fits either language
        const layout = () => {
            let x = X0, y = Y0;
            const live = chips.filter(k => !k.out);
            live.forEach(k => {
                const w = wd(k.id);
                if (x + w > X1) {
                    x = X0;
                    y += CH + GY;
                }
                k.x.set(x);
                k.y.set(y);
                x += w + GX;
            });
            if (x + CH > X1) {
                x = X0;
                y += CH + GY;
            }
            px.set(x);
            py.set(y);
            return { x, y };
        };
        const reset = () => {
            chips = [];
            nextId = 0;
            for (let i = 0; i < 8; i++)
                chips.push(make());
            layout();
            chips.forEach(k => { k.x.snap(k.x.to); k.y.snap(k.y.to); k.s.snap(1); });
            px.snap(px.to);
            py.snap(py.to);
        };
        reset();
        document.addEventListener('langchange', () => setTimeout(layout, 30));
        const hit = (p) => chips.find(k => !k.out && p.x >= k.x.x && p.x <= k.x.x + wd(k.id) && p.y >= k.y.x && p.y <= k.y.x + CH);
        c.h.up = (p) => {
            if (Math.hypot(p.x - px.x - CH / 2, p.y - py.x - CH / 2) < CH / 2 + 3) {
                if (chips.filter(k => !k.out).length >= POOL - 1)
                    return;
                const used = new Set(chips.map(k => k.id));
                let id = 0;
                while (used.has(id))
                    id++;
                const k = { id, x: (0, dim_1.spring)(px.x), y: (0, dim_1.spring)(py.x), s: (0, dim_1.spring)(0, [300, 17]), out: false };
                k.s.set(1);
                k.x.k = k.y.k = 210;
                k.x.d = k.y.d = 20;
                chips.push(k);
                layout();
                ps.v = -6;
                return;
            }
            const k = hit(p);
            if (!k)
                return;
            k.out = true;
            k.s.set(0);
            layout();
        };
        c.frame = dt => {
            chips = chips.filter(k => !(k.out && k.s.x < 0.02));
            px.step(dt);
            py.step(dt);
            ps.step(dt);
            const seen = new Set();
            chips.forEach(k => {
                k.x.step(dt);
                k.y.step(dt);
                k.s.step(dt);
                const el = els.current[k.id];
                if (!el)
                    return;
                seen.add(k.id);
                el.style.transform = `translate(${(0, dim_1.f)(k.x.x)}px, ${(0, dim_1.f)(k.y.x)}px) scale(${(0, dim_1.f)((0, dim_1.clamp)(k.s.x, 0, 1.2), 3)})`;
                el.style.opacity = (0, dim_1.f)((0, dim_1.clamp)(k.s.x * 1.5, 0, 1), 3);
                el.style.visibility = 'visible';
                el.style.zIndex = k.out ? '0' : '1';
            });
            els.current.forEach((el, i) => { if (el && !seen.has(i))
                el.style.visibility = 'hidden'; });
            if (pl.current)
                pl.current.style.transform = `translate(${(0, dim_1.f)(px.x)}px, ${(0, dim_1.f)(py.x)}px) scale(${(0, dim_1.f)(ps.x, 3)})`;
        };
        c.demo(async (g) => {
            reset();
            const ctr = (i) => { const k = chips.filter(q => !q.out)[i]; return [k.x.to + wd(k.id) / 2, k.y.to + CH / 2]; };
            await g.wait(900);
            await g.tap(...ctr(1));
            await g.wait(1000);
            await g.tap(...ctr(3));
            await g.wait(1000);
            await g.tap(px.to + CH / 2, py.to + CH / 2);
            await g.wait(900);
            await g.tap(px.to + CH / 2, py.to + CH / 2);
            await g.wait(900);
            await g.tap(px.to + CH / 2, py.to + CH / 2);
            await g.wait(900);
            await g.tap(...ctr(0));
            await g.wait(1200);
            await g.to(W * 0.5, H - 3, 600);
            await g.wait(500);
        });
    });
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("span", { className: "hd5 tx1", children: L('Your interests', '你的兴趣') }), TAGS.map((t, i) => ((0, jsx_runtime_1.jsxs)("div", { ref: el => { els.current[i] = el; }, className: `ch${i % 5 === 2 ? ' on' : ''}`, style: { visibility: 'hidden' }, children: [(0, jsx_runtime_1.jsx)("span", { dangerouslySetInnerHTML: { __html: icon(ICONS[i], 7, { sw: 2.2 }) }, style: { display: 'flex' } }), (0, jsx_runtime_1.jsx)("b", { children: L(...t) })] }, i))), (0, jsx_runtime_1.jsx)("div", { ref: pl, className: "pl", dangerouslySetInnerHTML: { __html: icon('plus', 8, { sw: 2.4 }) } })] }));
}
const buildChipFlow = (s) => (0, w7_1.mount)(s, W, H, 'cf10 dm10', ChipFlow);
exports.buildChipFlow = buildChipFlow;
builders.buildChipFlow = exports.buildChipFlow;
}
// @card buildRulerDial
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildRulerDial = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 07·34 Ruler Dial 刻度尺 — Breadth. A ruler you scrub sideways under a fixed needle. Ticks near the needle stand
   taller and brighter, like a lens passing over them, so your eye stays at the centre. Drag it and it follows;
   flick it and it runs on and slows, then lands exactly on a whole number (chosen at release from the flick).
   Past the ends it gives like rubber. The number above rolls to the new value. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const PX = 6.5, MAX = 100, CX = W / 2, BASE = 86, POOL = 27;
W7.css(`
.rd10 .ctx { position: absolute; left: 0; right: 0; text-align: center; }
.rd10 .val { position: absolute; left: 0; right: 0; top: 16px; height: 24px; text-align: center; font-size: 19px; font-weight: 700; color: #f2f2f2;
  font-variant-numeric: tabular-nums; letter-spacing: -.3px; overflow: hidden; line-height: 24px; }
.rd10 .val .g7-r { position: absolute; left: 0; right: 0; }
.rd10 .tk { position: absolute; left: 0; top: 0; width: 1.2px; margin-left: -.6px; border-radius: .6px; transform-origin: 50% 100%; will-change: transform, height, background; }
.rd10 .nm { position: absolute; left: 0; top: ${BASE + 6}px; width: 20px; margin-left: -10px; text-align: center; font-size: 5.6px; color: #6a6a6a; font-variant-numeric: tabular-nums; will-change: transform, opacity; }
.rd10 .ndl { position: absolute; left: ${CX - 1}px; top: ${BASE - 34}px; width: 2px; height: 38px; border-radius: 1px; background: #f4f4f4; box-shadow: 0 0 6px rgba(255,255,255,.35); }
.rd10 .rl { position: absolute; inset: 0; -webkit-mask-image: linear-gradient(90deg, transparent 2%, #000 24%, #000 76%, transparent 98%); mask-image: linear-gradient(90deg, transparent 2%, #000 24%, #000 76%, transparent 98%); }
`);
function RulerDial({ c }) {
    (0, w7_1.useLang)();
    const tks = (0, react_1.useRef)([]), nms = (0, react_1.useRef)([]), val = (0, react_1.useRef)(null);
    (0, w7_1.useEngine)(c, () => {
        const v = (0, dim_1.spring)(42, [130, 21]);
        let grab = null, shown = '';
        const tr = new dim_1.Track();
        c.h.down = (p) => { if (p.y < 40)
            return; grab = { x0: p.x, v0: v.x }; tr.reset(); tr.push(p.x, 0, c.now); };
        c.h.move = (p) => { if (!grab)
            return; v.snap((0, dim_1.rubber)(grab.v0 - (p.x - grab.x0) / PX, 0, MAX, 0.3)); tr.push(p.x, 0, c.now); };
        c.h.up = () => {
            if (!grab)
                return;
            grab = null;
            const vel = -tr.vel().x / PX;
            v.v = vel;
            v.set((0, dim_1.clamp)(Math.round(v.x + (0, dim_1.project)(vel) * 1.2), 0, MAX));
        };
        c.h.wheel = dy => v.set((0, dim_1.clamp)(Math.round(v.to) + Math.sign(dy), 0, MAX));
        c.frame = dt => {
            if (!grab)
                v.step(dt);
            const base = Math.round(v.x) - Math.floor(POOL / 2);
            for (let k = 0; k < POOL; k++) {
                const i = base + k, el = tks.current[k], nm = nms.current[k];
                const x = CX + (i - v.x) * PX, d = (x - CX) / 26, lens = Math.exp(-d * d);
                const ok = i >= 0 && i <= MAX;
                if (el) {
                    el.style.visibility = ok ? 'visible' : 'hidden';
                    const h = (i % 10 === 0 ? 15 : i % 5 === 0 ? 11 : 7) * (1 + lens * 0.7);
                    el.style.height = `${(0, dim_1.f)(h)}px`;
                    el.style.transform = `translate(${(0, dim_1.f)(x)}px, ${(0, dim_1.f)(BASE - h)}px)`;
                    const g = Math.round((i % 5 === 0 ? 100 : 70) + lens * 140);
                    el.style.background = `rgb(${g},${g},${g})`;
                }
                if (nm) {
                    const show = ok && i % 10 === 0;
                    nm.style.visibility = show ? 'visible' : 'hidden';
                    if (show) {
                        if (nm.textContent !== String(i))
                            nm.textContent = String(i);
                        nm.style.transform = `translateX(${(0, dim_1.f)(x)}px)`;
                        nm.style.opacity = (0, dim_1.f)(0.5 + lens * 0.5, 3);
                    }
                }
            }
            const s = String((0, dim_1.clamp)(Math.round(v.x), 0, MAX));
            if (s !== shown && val.current) {
                const dir = Number(s) > Number(shown || 0) ? 1 : -1;
                shown = s;
                W7.roll(val.current, s, dir);
            }
        };
        c.demo(async (g) => {
            await g.wait(900);
            await g.to(100, 80, 500);
            await g.down();
            await g.drag([[60, 80]], 900);
            await g.wait(150);
            await g.up();
            await g.wait(1000);
            await g.to(60, 80, 400);
            await g.down();
            await g.drag([[110, 80]], 160, u => u);
            await g.up();
            await g.wait(1800); // a flick: it runs on
            await g.to(110, 80, 400);
            await g.down();
            await g.drag([[40, 80]], 200, u => u);
            await g.up();
            await g.wait(1800);
            await g.to(W * 0.5, H - 3, 600);
            await g.wait(400);
        });
    });
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("span", { className: "ctx tx3", style: { top: 7 }, children: L('Focus timer', '专注计时') }), (0, jsx_runtime_1.jsx)("div", { ref: val, className: "val" }), (0, jsx_runtime_1.jsx)("span", { className: "ctx tx3", style: { top: 40 }, children: L('minutes', '分钟') }), (0, jsx_runtime_1.jsxs)("div", { className: "rl", children: [Array.from({ length: POOL }, (_, k) => (0, jsx_runtime_1.jsx)("i", { ref: el => { tks.current[k] = el; }, className: "tk" }, k)), Array.from({ length: POOL }, (_, k) => (0, jsx_runtime_1.jsx)("span", { ref: el => { nms.current[k] = el; }, className: "nm" }, k))] }), (0, jsx_runtime_1.jsx)("span", { className: "ndl" })] }));
}
const buildRulerDial = (s) => (0, w7_1.mount)(s, W, H, 'rd10 dm10', RulerDial);
exports.buildRulerDial = buildRulerDial;
builders.buildRulerDial = exports.buildRulerDial;
}
// @card buildStepper
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildStepper = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 07·35 Stepper 计数器 — Breadth. A number between a minus and a plus. Tap plus and the number is nudged right as it
   counts up (the new digit rolls in from below); tap minus and it's nudged left. Or grab the number itself and
   pull it sideways: it stretches toward the side you pull, held back like rubber, and counts in that direction,
   faster the further you pull. Let go and it springs back to the middle. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const PW = 110, PH = 34, PX = (W - PW) / 2, PY = (H - PH) / 2, KW = 44, KH = 26;
W7.css(`
.st10 .bd { position: absolute; left: ${PX}px; top: ${PY}px; width: ${PW}px; height: ${PH}px; border-radius: ${PH / 2}px; background: #1f1f1f; box-shadow: inset 0 1px 3px rgba(0,0,0,.6), inset 0 0 0 .6px rgba(255,255,255,.05); }
.st10 .ctx { position: absolute; left: 0; right: 0; text-align: center; }
.st10 .sg { position: absolute; top: ${PY}px; width: ${PH}px; height: ${PH}px; display: grid; place-items: center; color: #9a9a9a; will-change: transform, color; }
.st10 .kn { position: absolute; left: ${W / 2 - KW / 2}px; top: ${PY + (PH - KH) / 2}px; width: ${KW}px; height: ${KH}px; border-radius: ${KH / 2}px;
  background: linear-gradient(180deg, #f2f2f2, #d6d6d6); will-change: transform, width; }
.st10 .nm10 { position: absolute; left: ${W / 2 - KW / 2}px; top: ${PY + (PH - KH) / 2}px; width: ${KW}px; height: ${KH}px; overflow: hidden; text-align: center;
  line-height: ${KH}px; font-size: 13px; font-weight: 700; color: #141414; font-variant-numeric: tabular-nums; will-change: transform; }
.st10 .nm10 .g7-r { position: absolute; left: 0; right: 0; }
`);
function Stepper({ c }) {
    (0, w7_1.useLang)();
    const kn = (0, react_1.useRef)(null), num = (0, react_1.useRef)(null), sgs = (0, react_1.useRef)([]);
    (0, w7_1.useEngine)(c, () => {
        const x = (0, dim_1.spring)(0, [320, 14]), sm = [(0, dim_1.spring)(0, [500, 20]), (0, dim_1.spring)(0, [500, 20])];
        let n = 7, grab = null, next = 0;
        const show = (dir) => { if (num.current)
            W7.roll(num.current, String(n), dir); };
        const step = (d) => {
            const was = n;
            n = (0, dim_1.clamp)(n + d, 1, 12);
            if (n === was) {
                if (!grab?.on)
                    x.v += d * 40;
                return;
            } // at a limit: a small refusal
            show(d);
            if (!grab?.on)
                x.v += d * 120;
        };
        show(1);
        const onKnob = (p) => Math.abs(p.x - W / 2) < KW / 2 + 2 && Math.abs(p.y - (PY + PH / 2)) < PH / 2;
        const side = (p) => (p.y > PY - 4 && p.y < PY + PH + 4 ? (p.x < PX + PH ? -1 : p.x > PX + PW - PH ? 1 : 0) : 0);
        c.h.down = p => {
            if (onKnob(p)) {
                grab = { x0: p.x, moved: false, on: true };
                next = c.now + 0.3;
                return;
            }
            const s = side(p);
            if (s) {
                sm[s < 0 ? 0 : 1].set(1);
                grab = { x0: p.x, moved: false, on: false };
            }
        };
        c.h.move = p => {
            if (!grab?.on)
                return;
            const d = p.x - grab.x0;
            if (Math.abs(d) > 3)
                grab.moved = true;
            x.snap(d * 0.5 / (1 + Math.abs(d) / 50)); // held back like rubber
        };
        c.h.up = p => {
            sm.forEach(s => s.set(0));
            if (!grab)
                return;
            if (!grab.on) {
                const s = side(p);
                if (s)
                    step(s);
            }
            x.set(0);
            grab = null;
        };
        c.frame = dt => {
            if (grab?.on && grab.moved && Math.abs(x.x) > 8 && c.now >= next) { // pulled: counts, faster the further
                step(Math.sign(x.x));
                next = c.now + (0, dim_1.clamp)(0.42 - Math.abs(x.x) * 0.014, 0.08, 0.4);
            }
            if (!grab?.on)
                x.step(dt);
            sm.forEach(s => s.step(dt));
            const s = x.x, stretch = Math.min(Math.abs(s) * 0.5, 14);
            if (kn.current) {
                kn.current.style.width = `${(0, dim_1.f)(KW + stretch)}px`;
                kn.current.style.transform = `translateX(${(0, dim_1.f)(s - (s < 0 ? stretch : 0))}px)`;
                kn.current.style.boxShadow = (0, dim_1.elev)(0.4 + Math.min(1, Math.abs(s) / 20) * 0.4);
            }
            if (num.current)
                num.current.style.transform = `translateX(${(0, dim_1.f)(s * 1.08)}px)`;
            sgs.current.forEach((el, i) => {
                if (!el)
                    return;
                const k = sm[i].x, pull = (i ? 1 : -1) * Math.max(0, (i ? s : -s) - 4) / 20;
                const g = Math.round(150 + (0, dim_1.clamp)(k + Math.abs(pull), 0, 1) * 90);
                el.style.color = `rgb(${g},${g},${g})`;
                el.style.transform = `scale(${(0, dim_1.f)(1 - k * 0.15 + Math.abs(pull) * 0.2, 3)})`;
            });
        };
        c.demo(async (g) => {
            const pl = PX + PW - PH / 2, mn = PX + PH / 2, cy = PY + PH / 2;
            await g.wait(900);
            await g.tap(pl, cy);
            await g.wait(450);
            await g.tap(pl, cy);
            await g.wait(450);
            await g.tap(pl, cy);
            await g.wait(800);
            await g.tap(mn, cy);
            await g.wait(800);
            await g.to(W / 2, cy, 400);
            await g.down();
            await g.drag([[W / 2 + 34, cy]], 600);
            await g.wait(1400);
            await g.drag([[W / 2 + 60, cy + 2]], 400);
            await g.wait(900);
            await g.up();
            await g.wait(900); // pulled right: counts up, faster
            await g.to(W / 2, cy, 400);
            await g.down();
            await g.drag([[W / 2 - 46, cy]], 600);
            await g.wait(1600);
            await g.up();
            await g.wait(1000);
            await g.to(W * 0.5, H - 3, 600);
            await g.wait(400);
        });
    });
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("span", { className: "ctx tx1", style: { top: PY - 24 }, children: L('Guests', '入住人数') }), (0, jsx_runtime_1.jsx)("span", { className: "ctx tx3", style: { top: PY - 14 }, children: L('Up to 12 · Kyoto house', '最多 12 人 · 京都小屋') }), (0, jsx_runtime_1.jsx)("span", { className: "bd" }), (0, jsx_runtime_1.jsx)("span", { ref: el => { sgs.current[0] = el; }, className: "sg", style: { left: PX }, dangerouslySetInnerHTML: { __html: icon('minus', 11, { sw: 2.4 }) } }), (0, jsx_runtime_1.jsx)("span", { ref: el => { sgs.current[1] = el; }, className: "sg", style: { left: PX + PW - PH }, dangerouslySetInnerHTML: { __html: icon('plus', 11, { sw: 2.4 }) } }), (0, jsx_runtime_1.jsx)("div", { ref: kn, className: "kn" }), (0, jsx_runtime_1.jsx)("div", { ref: num, className: "nm10" })] }));
}
const buildStepper = (s) => (0, w7_1.mount)(s, W, H, 'st10 dm10', Stepper);
exports.buildStepper = buildStepper;
builders.buildStepper = exports.buildStepper;
}
// @card buildSlideConfirm
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildSlideConfirm = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 07·36 Slide to Confirm 滑动确认 — Breadth. A knob at the start of a long track, with chevrons that shimmer toward
   the far end. Drag the knob along: the track fills behind it and the chevrons fade as you go. Let go short and
   it springs back with a small bounce off the start. Reach the end (or throw it most of the way) and it locks:
   the knob swells, its arrow turns into a tick, and the filled track breathes once. Then it resets. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const TW = 128, TH = 32, TX = (W - TW) / 2, TY = (H - TH) / 2, PAD = 3, KD = TH - PAD * 2, END = TW - PAD * 2 - KD;
W7.css(`
.sl10 .trk { position: absolute; left: ${TX}px; top: ${TY}px; width: ${TW}px; height: ${TH}px; border-radius: ${TH / 2}px; background: #1f1f1f; overflow: hidden;
  box-shadow: inset 0 1px 3px rgba(0,0,0,.6), inset 0 0 0 .6px rgba(255,255,255,.05); will-change: transform; }
.sl10 .fl { position: absolute; left: 0; top: 0; bottom: 0; border-radius: ${TH / 2}px; background: linear-gradient(180deg, #3e3e3e, #303030); will-change: width, background; }
.sl10 .cv { position: absolute; left: ${KD + 14}px; right: 12px; top: 0; bottom: 0; display: flex; align-items: center; justify-content: center; gap: 2px; will-change: opacity; }
.sl10 .cv span { display: flex; color: #8a8a8a; will-change: opacity; }
.sl10 .cv .tx2 { color: #c8c8c8; margin-right: 3px; }
.sl10 .pd { position: absolute; left: 0; right: 0; top: 0; bottom: 0; display: flex; align-items: center; justify-content: center; padding-right: ${KD}px; font-size: 6.4px; font-weight: 700; color: #151515; opacity: 0; will-change: opacity; }
.sl10 .ctx { position: absolute; left: 0; right: 0; text-align: center; }
.sl10 .kb { position: absolute; left: ${TX + PAD}px; top: ${TY + PAD}px; width: ${KD}px; height: ${KD}px; border-radius: 50%; background: linear-gradient(170deg, #f6f6f6, #d4d4d4);
  color: #151515; display: grid; place-items: center; will-change: transform, box-shadow; }
.sl10 .kb span { position: absolute; display: flex; will-change: transform, opacity; }
`);
function SlideConfirm({ c }) {
    (0, w7_1.useLang)();
    const pd = (0, react_1.useRef)(null);
    const trk = (0, react_1.useRef)(null), fl = (0, react_1.useRef)(null), cv = (0, react_1.useRef)(null), kb = (0, react_1.useRef)(null);
    const ar = (0, react_1.useRef)(null), ck = (0, react_1.useRef)(null), chs = (0, react_1.useRef)([]);
    (0, w7_1.useEngine)(c, () => {
        const x = (0, dim_1.spring)(0, [260, 14]), lock = (0, dim_1.spring)(0, [240, 16]), breathe = (0, dim_1.spring)(1, [200, 9]), held = (0, dim_1.spring)(0, [400, 22]);
        let grab = null, doneAt = 0;
        const tr = new dim_1.Track();
        c.h.down = (p) => {
            if (doneAt || Math.abs(p.x - (TX + PAD + x.x + KD / 2)) > KD / 2 + 5 || Math.abs(p.y - (TY + TH / 2)) > TH / 2 + 4)
                return;
            grab = { x0: p.x, k0: x.x };
            held.set(1);
            tr.reset();
            tr.push(p.x, 0, c.now);
        };
        c.h.move = (p) => {
            if (!grab)
                return;
            const raw = grab.k0 + p.x - grab.x0;
            x.snap(raw < 0 ? raw * 0.2 : raw > END ? END + (raw - END) * 0.15 : raw);
            tr.push(p.x, 0, c.now);
        };
        c.h.up = () => {
            if (!grab)
                return;
            grab = null;
            held.set(0);
            const v = tr.vel().x;
            if (x.x + (0, dim_1.project)(v) * 0.6 > END * 0.92) {
                x.v = v;
                x.set(END);
                doneAt = c.now;
                lock.set(1);
                breathe.v = 2.2;
            } // locks
            else {
                x.v = Math.min(v, 0);
                x.set(0);
            }
        };
        c.frame = dt => {
            if (doneAt && c.now - doneAt > 1.8) {
                doneAt = 0;
                lock.set(0);
                x.set(0);
            }
            if (!grab)
                x.step(dt);
            lock.step(dt);
            breathe.step(dt);
            held.step(dt);
            const t = (0, dim_1.clamp)(x.x / END, 0, 1), k = (0, dim_1.clamp)(lock.x, 0, 1.2);
            if (kb.current) {
                kb.current.style.transform = `translateX(${(0, dim_1.f)(x.x)}px) scale(${(0, dim_1.f)(1 + held.x * 0.06 + (lock.x - (0, dim_1.clamp)(lock.x, 0, 1)) * 0.5 + k * 0.04, 3)})`;
                kb.current.style.boxShadow = (0, dim_1.elev)(0.45 + held.x * 0.4);
            }
            if (fl.current) {
                fl.current.style.width = `${(0, dim_1.f)(PAD + x.x + KD + PAD)}px`;
                const g = Math.round(48 + k * 180);
                fl.current.style.background = k > 0.02 ? `rgb(${g},${g},${g})` : '';
            }
            if (trk.current)
                trk.current.style.transform = `scale(${(0, dim_1.f)(breathe.x, 4)})`;
            if (pd.current)
                pd.current.style.opacity = (0, dim_1.f)((0, dim_1.clamp)(k * 2 - 0.8, 0, 1), 3);
            if (cv.current)
                cv.current.style.opacity = (0, dim_1.f)((0, dim_1.clamp)(1 - t * 1.8, 0, 1), 3);
            chs.current.forEach((el, i) => { if (el)
                el.style.opacity = (0, dim_1.f)(0.25 + 0.75 * Math.max(0, Math.sin(c.now * 4 - i * 0.9)) ** 3, 3); }); // a shimmer running toward the end
            if (ar.current) {
                ar.current.style.opacity = (0, dim_1.f)((0, dim_1.clamp)(1 - k * 2, 0, 1), 3);
                ar.current.style.transform = `rotate(${(0, dim_1.f)(k * 40)}deg) scale(${(0, dim_1.f)(1 - k * 0.4, 3)})`;
            }
            if (ck.current) {
                ck.current.style.opacity = (0, dim_1.f)((0, dim_1.clamp)(k * 2 - 0.6, 0, 1), 3);
                ck.current.style.transform = `rotate(${(0, dim_1.f)((1 - k) * -40)}deg) scale(${(0, dim_1.f)(0.6 + k * 0.4, 3)})`;
            }
        };
        c.demo(async (g) => {
            const cy = TY + TH / 2, kx = () => TX + PAD + x.x + KD / 2;
            await g.wait(900);
            await g.to(kx(), cy, 500);
            await g.down();
            await g.drag([[kx() + 50, cy]], 800);
            await g.wait(200);
            await g.up();
            await g.wait(1100); // short: back it goes
            await g.to(kx(), cy, 400);
            await g.down();
            await g.drag([[kx() + 60, cy], [kx() + END + 6, cy + 1]], 1000);
            await g.wait(150);
            await g.up();
            await g.wait(2400); // to the end: locks
            await g.to(kx(), cy, 400);
            await g.down();
            await g.drag([[kx() + 80, cy]], 220, u => u);
            await g.up();
            await g.wait(2400); // a throw most of the way
            await g.to(W * 0.5, H - 3, 600);
            await g.wait(400);
        });
    });
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("span", { className: "ctx tx1", style: { top: TY - 24 }, children: L('Kyoto · 3 nights', '京都 · 3 晚') }), (0, jsx_runtime_1.jsx)("span", { className: "ctx tx3", style: { top: TY - 14 }, children: L('20–23 Dec · 2 guests', '12月20–23日 · 2 位客人') }), (0, jsx_runtime_1.jsxs)("div", { ref: trk, className: "trk", children: [(0, jsx_runtime_1.jsx)("div", { ref: fl, className: "fl" }), (0, jsx_runtime_1.jsxs)("div", { ref: cv, className: "cv", children: [(0, jsx_runtime_1.jsx)("span", { className: "tx2", children: L('Slide to pay ¥3,840', '滑动支付 ¥3,840') }), [0, 1].map(i => (0, jsx_runtime_1.jsx)("span", { ref: el => { chs.current[i] = el; }, dangerouslySetInnerHTML: { __html: icon('chevR', 7, { sw: 2.4 }) } }, i))] }), (0, jsx_runtime_1.jsx)("span", { ref: pd, className: "pd", children: L('Paid', '已支付') })] }), (0, jsx_runtime_1.jsxs)("div", { ref: kb, className: "kb", children: [(0, jsx_runtime_1.jsx)("span", { ref: ar, dangerouslySetInnerHTML: { __html: icon('arrow', 11, { sw: 2.4 }) } }), (0, jsx_runtime_1.jsx)("span", { ref: ck, dangerouslySetInnerHTML: { __html: icon('check', 12, { sw: 2.6 }) }, style: { opacity: 0 } })] })] }));
}
const buildSlideConfirm = (s) => (0, w7_1.mount)(s, W, H, 'sl10 dm10', SlideConfirm);
exports.buildSlideConfirm = buildSlideConfirm;
builders.buildSlideConfirm = exports.buildSlideConfirm;
}
// @card end
export {builders};
