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
var DawnRuntime=(()=>{var Md=Object.create;var La=Object.defineProperty;var Dd=Object.getOwnPropertyDescriptor;var Ud=Object.getOwnPropertyNames;var Cd=Object.getPrototypeOf,Hd=Object.prototype.hasOwnProperty;var Rd=(l,t,u)=>t in l?La(l,t,{enumerable:!0,configurable:!0,writable:!0,value:u}):l[t]=u;var ot=(l,t)=>()=>(t||l((t={exports:{}}).exports,t),t.exports),$n=(l,t)=>{for(var u in t)La(l,u,{get:t[u],enumerable:!0})},F0=(l,t,u,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of Ud(t))!Hd.call(l,n)&&n!==u&&La(l,n,{get:()=>t[n],enumerable:!(a=Dd(t,n))||a.enumerable});return l};var jt=(l,t,u)=>(u=l!=null?Md(Cd(l)):{},F0(t||!l||!l.__esModule?La(u,"default",{value:l,enumerable:!0}):u,l)),Yd=l=>F0(La({},"__esModule",{value:!0}),l);var Ka=(l,t,u)=>Rd(l,typeof t!="symbol"?t+"":t,u);var co=ot(N=>{"use strict";var Vf=Symbol.for("react.transitional.element"),pd=Symbol.for("react.portal"),qd=Symbol.for("react.fragment"),xd=Symbol.for("react.strict_mode"),Bd=Symbol.for("react.profiler"),Gd=Symbol.for("react.consumer"),Xd=Symbol.for("react.context"),Qd=Symbol.for("react.forward_ref"),Zd=Symbol.for("react.suspense"),jd=Symbol.for("react.memo"),lo=Symbol.for("react.lazy"),Vd=Symbol.for("react.activity"),Ld=Symbol.for("react.view_transition"),$0=Symbol.iterator;function Kd(l){return l===null||typeof l!="object"?null:(l=$0&&l[$0]||l["@@iterator"],typeof l=="function"?l:null)}var to={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},uo=Object.assign,ao={};function Ju(l,t,u){this.props=l,this.context=t,this.refs=ao,this.updater=u||to}Ju.prototype.isReactComponent={};Ju.prototype.setState=function(l,t){if(typeof l!="object"&&typeof l!="function"&&l!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,l,t,"setState")};Ju.prototype.forceUpdate=function(l){this.updater.enqueueForceUpdate(this,l,"forceUpdate")};function no(){}no.prototype=Ju.prototype;function Lf(l,t,u){this.props=l,this.context=t,this.refs=ao,this.updater=u||to}var Kf=Lf.prototype=new no;Kf.constructor=Lf;uo(Kf,Ju.prototype);Kf.isPureReactComponent=!0;var k0=Array.isArray;function jf(){}var K={H:null,A:null,T:null,S:null},eo=Object.prototype.hasOwnProperty;function Jf(l,t,u){var a=u.ref;return{$$typeof:Vf,type:l,key:t,ref:a!==void 0?a:null,props:u}}function Jd(l,t){return Jf(l.type,t,l.props)}function wf(l){return typeof l=="object"&&l!==null&&l.$$typeof===Vf}function wd(l){var t={"=":"=0",":":"=2"};return"$"+l.replace(/[=:]/g,function(u){return t[u]})}var I0=/\/+/g;function Zf(l,t){return typeof l=="object"&&l!==null&&l.key!=null?wd(""+l.key):t.toString(36)}function Wd(l){switch(l.status){case"fulfilled":return l.value;case"rejected":throw l.reason;default:switch(typeof l.status=="string"?l.then(jf,jf):(l.status="pending",l.then(function(t){l.status==="pending"&&(l.status="fulfilled",l.value=t)},function(t){l.status==="pending"&&(l.status="rejected",l.reason=t)})),l.status){case"fulfilled":return l.value;case"rejected":throw l.reason}}throw l}function Ku(l,t,u,a,n){var e=typeof l;(e==="undefined"||e==="boolean")&&(l=null);var f=!1;if(l===null)f=!0;else switch(e){case"bigint":case"string":case"number":f=!0;break;case"object":switch(l.$$typeof){case Vf:case pd:f=!0;break;case lo:return f=l._init,Ku(f(l._payload),t,u,a,n)}}if(f)return n=n(l),f=a===""?"."+Zf(l,0):a,k0(n)?(u="",f!=null&&(u=f.replace(I0,"$&/")+"/"),Ku(n,t,u,"",function(v){return v})):n!=null&&(wf(n)&&(n=Jd(n,u+(n.key==null||l&&l.key===n.key?"":(""+n.key).replace(I0,"$&/")+"/")+f)),t.push(n)),1;f=0;var i=a===""?".":a+":";if(k0(l))for(var c=0;c<l.length;c++)a=l[c],e=i+Zf(a,c),f+=Ku(a,t,u,e,n);else if(c=Kd(l),typeof c=="function")for(l=c.call(l),c=0;!(a=l.next()).done;)a=a.value,e=i+Zf(a,c++),f+=Ku(a,t,u,e,n);else if(e==="object"){if(typeof l.then=="function")return Ku(Wd(l),t,u,a,n);throw t=String(l),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(l).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return f}function kn(l,t,u){if(l==null)return l;var a=[],n=0;return Ku(l,a,"","",function(e){return t.call(u,e,n++)}),a}function Fd(l){if(l._status===-1){var t=l._result,u=t();u.then(function(a){(l._status===0||l._status===-1)&&(l._status=1,l._result=a,u.status===void 0&&(u.status="fulfilled",u.value=a))},function(a){(l._status===0||l._status===-1)&&(l._status=2,l._result=a,u.status===void 0&&(u.status="rejected",u.reason=a))}),l._status===-1&&(l._status=0,l._result=u)}if(l._status===1)return l._result.default;throw l._result}var P0=typeof reportError=="function"?reportError:function(l){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof l=="object"&&l!==null&&typeof l.message=="string"?String(l.message):String(l),error:l});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",l);return}console.error(l)};function fo(l){var t=K.T,u={};u.types=t!==null?t.types:null,K.T=u;try{var a=l(),n=K.S;n!==null&&n(u,a),typeof a=="object"&&a!==null&&typeof a.then=="function"&&a.then(jf,P0)}catch(e){P0(e)}finally{t!==null&&u.types!==null&&(t.types=u.types),K.T=t}}function io(l){var t=K.T;if(t!==null){var u=t.types;u===null?t.types=[l]:u.indexOf(l)===-1&&u.push(l)}else fo(io.bind(null,l))}var $d={map:kn,forEach:function(l,t,u){kn(l,function(){t.apply(this,arguments)},u)},count:function(l){var t=0;return kn(l,function(){t++}),t},toArray:function(l){return kn(l,function(t){return t})||[]},only:function(l){if(!wf(l))throw Error("React.Children.only expected to receive a single React element child.");return l}};N.Activity=Vd;N.Children=$d;N.Component=Ju;N.Fragment=qd;N.Profiler=Bd;N.PureComponent=Lf;N.StrictMode=xd;N.Suspense=Zd;N.ViewTransition=Ld;N.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=K;N.__COMPILER_RUNTIME={__proto__:null,c:function(l){return K.H.useMemoCache(l)}};N.addTransitionType=io;N.cache=function(l){return function(){return l.apply(null,arguments)}};N.cacheSignal=function(){return null};N.cloneElement=function(l,t,u){if(l==null)throw Error("The argument must be a React element, but you passed "+l+".");var a=uo({},l.props),n=l.key;if(t!=null)for(e in t.key!==void 0&&(n=""+t.key),t)!eo.call(t,e)||e==="key"||e==="__self"||e==="__source"||e==="ref"&&t.ref===void 0||(a[e]=t[e]);var e=arguments.length-2;if(e===1)a.children=u;else if(1<e){for(var f=Array(e),i=0;i<e;i++)f[i]=arguments[i+2];a.children=f}return Jf(l.type,n,a)};N.createContext=function(l){return l={$$typeof:Xd,_currentValue:l,_currentValue2:l,_threadCount:0,Provider:null,Consumer:null},l.Provider=l,l.Consumer={$$typeof:Gd,_context:l},l};N.createElement=function(l,t,u){var a,n={},e=null;if(t!=null)for(a in t.key!==void 0&&(e=""+t.key),t)eo.call(t,a)&&a!=="key"&&a!=="__self"&&a!=="__source"&&(n[a]=t[a]);var f=arguments.length-2;if(f===1)n.children=u;else if(1<f){for(var i=Array(f),c=0;c<f;c++)i[c]=arguments[c+2];n.children=i}if(l&&l.defaultProps)for(a in f=l.defaultProps,f)n[a]===void 0&&(n[a]=f[a]);return Jf(l,e,n)};N.createRef=function(){return{current:null}};N.forwardRef=function(l){return{$$typeof:Qd,render:l}};N.isValidElement=wf;N.lazy=function(l){return{$$typeof:lo,_payload:{_status:-1,_result:l},_init:Fd}};N.memo=function(l,t){return{$$typeof:jd,type:l,compare:t===void 0?null:t}};N.startTransition=fo;N.unstable_useCacheRefresh=function(){return K.H.useCacheRefresh()};N.use=function(l){return K.H.use(l)};N.useActionState=function(l,t,u){return K.H.useActionState(l,t,u)};N.useCallback=function(l,t){return K.H.useCallback(l,t)};N.useContext=function(l){return K.H.useContext(l)};N.useDebugValue=function(){};N.useDeferredValue=function(l,t){return K.H.useDeferredValue(l,t)};N.useEffect=function(l,t){return K.H.useEffect(l,t)};N.useEffectEvent=function(l){return K.H.useEffectEvent(l)};N.useId=function(){return K.H.useId()};N.useImperativeHandle=function(l,t,u){return K.H.useImperativeHandle(l,t,u)};N.useInsertionEffect=function(l,t){return K.H.useInsertionEffect(l,t)};N.useLayoutEffect=function(l,t){return K.H.useLayoutEffect(l,t)};N.useMemo=function(l,t){return K.H.useMemo(l,t)};N.useOptimistic=function(l,t){return K.H.useOptimistic(l,t)};N.useReducer=function(l,t,u){return K.H.useReducer(l,t,u)};N.useRef=function(l){return K.H.useRef(l)};N.useState=function(l){return K.H.useState(l)};N.useSyncExternalStore=function(l,t,u){return K.H.useSyncExternalStore(l,t,u)};N.useTransition=function(){return K.H.useTransition()};N.version="19.3.1"});var Ja=ot((C2,oo)=>{"use strict";oo.exports=co()});var mo=ot(In=>{"use strict";var kd=Symbol.for("react.transitional.element"),Id=Symbol.for("react.fragment");function vo(l,t,u){var a=null;if(u!==void 0&&(a=""+u),t.key!==void 0&&(a=""+t.key),"key"in t){u={};for(var n in t)n!=="key"&&(u[n]=t[n])}else u=t;return t=u.ref,{$$typeof:kd,type:l,key:a,ref:t!==void 0?t:null,props:u}}In.Fragment=Id;In.jsx=vo;In.jsxs=vo});var wu=ot((R2,yo)=>{"use strict";yo.exports=mo()});var Oo=ot(F=>{"use strict";function kf(l,t){var u=l.length;l.push(t);l:for(;0<u;){var a=u-1>>>1,n=l[a];if(0<Pn(n,t))l[a]=t,l[u]=n,u=a;else break l}}function vt(l){return l.length===0?null:l[0]}function te(l){if(l.length===0)return null;var t=l[0],u=l.pop();if(u!==t){l[0]=u;l:for(var a=0,n=l.length,e=n>>>1;a<e;){var f=2*(a+1)-1,i=l[f],c=f+1,v=l[c];if(0>Pn(i,u))c<n&&0>Pn(v,i)?(l[a]=v,l[c]=u,a=c):(l[a]=i,l[f]=u,a=f);else if(c<n&&0>Pn(v,u))l[a]=v,l[c]=u,a=c;else break l}}return t}function Pn(l,t){var u=l.sortIndex-t.sortIndex;return u!==0?u:l.id-t.id}F.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(ho=performance,F.unstable_now=function(){return ho.now()}):(Wf=Date,go=Wf.now(),F.unstable_now=function(){return Wf.now()-go});var ho,Wf,go,At=[],Vt=[],Pd=1,Kl=null,Tl=3,If=!1,wa=!1,Wa=!1,Pf=!1,ro=typeof setTimeout=="function"?setTimeout:null,To=typeof clearTimeout=="function"?clearTimeout:null,so=typeof setImmediate<"u"?setImmediate:null;function le(l){for(var t=vt(Vt);t!==null;){if(t.callback===null)te(Vt);else if(t.startTime<=l)te(Vt),t.sortIndex=t.expirationTime,kf(At,t);else break;t=vt(Vt)}}function li(l){if(Wa=!1,le(l),!wa)if(vt(At)!==null)wa=!0,Fu||(Fu=!0,Wu());else{var t=vt(Vt);t!==null&&ti(li,t.startTime-l)}}var Fu=!1,Fa=-1,Eo=5,bo=-1;function zo(){return Pf?!0:!(F.unstable_now()-bo<Eo)}function Ff(){if(Pf=!1,Fu){var l=F.unstable_now();bo=l;var t=!0;try{l:{wa=!1,Wa&&(Wa=!1,To(Fa),Fa=-1),If=!0;var u=Tl;try{t:{for(le(l),Kl=vt(At);Kl!==null&&!(Kl.expirationTime>l&&zo());){var a=Kl.callback;if(typeof a=="function"){Kl.callback=null,Tl=Kl.priorityLevel;var n=a(Kl.expirationTime<=l);if(l=F.unstable_now(),typeof n=="function"){Kl.callback=n,le(l),t=!0;break t}Kl===vt(At)&&te(At),le(l)}else te(At);Kl=vt(At)}if(Kl!==null)t=!0;else{var e=vt(Vt);e!==null&&ti(li,e.startTime-l),t=!1}}break l}finally{Kl=null,Tl=u,If=!1}t=void 0}}finally{t?Wu():Fu=!1}}}var Wu;typeof so=="function"?Wu=function(){so(Ff)}:typeof MessageChannel<"u"?($f=new MessageChannel,So=$f.port2,$f.port1.onmessage=Ff,Wu=function(){So.postMessage(null)}):Wu=function(){ro(Ff,0)};var $f,So;function ti(l,t){Fa=ro(function(){l(F.unstable_now())},t)}F.unstable_IdlePriority=5;F.unstable_ImmediatePriority=1;F.unstable_LowPriority=4;F.unstable_NormalPriority=3;F.unstable_Profiling=null;F.unstable_UserBlockingPriority=2;F.unstable_cancelCallback=function(l){l.callback=null};F.unstable_forceFrameRate=function(l){0>l||125<l?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Eo=0<l?Math.floor(1e3/l):5};F.unstable_getCurrentPriorityLevel=function(){return Tl};F.unstable_next=function(l){switch(Tl){case 1:case 2:case 3:var t=3;break;default:t=Tl}var u=Tl;Tl=t;try{return l()}finally{Tl=u}};F.unstable_requestPaint=function(){Pf=!0};F.unstable_runWithPriority=function(l,t){switch(l){case 1:case 2:case 3:case 4:case 5:break;default:l=3}var u=Tl;Tl=l;try{return t()}finally{Tl=u}};F.unstable_scheduleCallback=function(l,t,u){var a=F.unstable_now();switch(typeof u=="object"&&u!==null?(u=u.delay,u=typeof u=="number"&&0<u?a+u:a):u=a,l){case 1:var n=-1;break;case 2:n=250;break;case 5:n=1073741823;break;case 4:n=1e4;break;default:n=5e3}return n=u+n,l={id:Pd++,callback:t,priorityLevel:l,startTime:u,expirationTime:n,sortIndex:-1},u>a?(l.sortIndex=u,kf(Vt,l),vt(At)===null&&l===vt(Vt)&&(Wa?(To(Fa),Fa=-1):Wa=!0,ti(li,u-a))):(l.sortIndex=n,kf(At,l),wa||If||(wa=!0,Fu||(Fu=!0,Wu()))),l};F.unstable_shouldYield=zo;F.unstable_wrapCallback=function(l){var t=Tl;return function(){var u=Tl;Tl=t;try{return l.apply(this,arguments)}finally{Tl=u}}}});var Ao=ot((p2,_o)=>{"use strict";_o.exports=Oo()});var Do=ot(El=>{"use strict";var lh=Ja();function Mo(l){var t="https://react.dev/errors/"+l;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var u=2;u<arguments.length;u++)t+="&args[]="+encodeURIComponent(arguments[u])}return"Minified React error #"+l+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Lt(){}var zl={d:{f:Lt,r:function(){throw Error(Mo(522))},D:Lt,C:Lt,L:Lt,m:Lt,X:Lt,S:Lt,M:Lt},p:0,findDOMNode:null},th=Symbol.for("react.portal"),uh=Symbol.for("react.recoverable"),No=Symbol.for("react.optimistic_key");function ah(l,t,u){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:th,key:a==null?null:a===No?No:""+a,children:l,containerInfo:t,implementation:u}}var $a=lh.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function ue(l,t){if(l==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}El.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=zl;El.browser=function(l){return{$$typeof:uh,_reason:l}};El.createPortal=function(l,t){var u=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(Mo(299));return ah(l,t,null,u)};El.flushSync=function(l){var t=$a.T,u=zl.p;try{if($a.T=null,zl.p=2,l)return l()}finally{$a.T=t,zl.p=u,zl.d.f()}};El.preconnect=function(l,t){typeof l=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,zl.d.C(l,t))};El.prefetchDNS=function(l){typeof l=="string"&&zl.d.D(l)};El.preinit=function(l,t){if(typeof l=="string"&&t&&typeof t.as=="string"){var u=t.as,a=ue(u,t.crossOrigin),n=typeof t.integrity=="string"?t.integrity:void 0,e=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;u==="style"?zl.d.S(l,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:a,integrity:n,fetchPriority:e}):u==="script"&&zl.d.X(l,{crossOrigin:a,integrity:n,fetchPriority:e,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};El.preinitModule=function(l,t){if(typeof l=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var u=ue(t.as,t.crossOrigin);zl.d.M(l,{crossOrigin:u,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&zl.d.M(l)};El.preload=function(l,t){if(typeof l=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var u=t.as,a=ue(u,t.crossOrigin);zl.d.L(l,u,{crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};El.preloadModule=function(l,t){if(typeof l=="string")if(t){var u=ue(t.as,t.crossOrigin);zl.d.m(l,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:u,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else zl.d.m(l)};El.requestFormReset=function(l){zl.d.r(l)};El.unstable_batchedUpdates=function(l,t){return l(t)};El.useFormState=function(l,t,u){return $a.H.useFormState(l,t,u)};El.useFormStatus=function(){return $a.H.useHostTransitionStatus()};El.version="19.3.1"});var Ho=ot((x2,Co)=>{"use strict";function Uo(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Uo)}catch(l){console.error(l)}}Uo(),Co.exports=Do()});var Sd=ot(Gf=>{"use strict";var il=Ao(),sv=Ja(),nh=Ho();function r(l){var t="https://react.dev/errors/"+l;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var u=2;u<arguments.length;u++)t+="&args[]="+encodeURIComponent(arguments[u])}return"Minified React error #"+l+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Sv(l){return!(!l||l.nodeType!==1&&l.nodeType!==9&&l.nodeType!==11)}function Gn(l){for(var t=l,u=t;u&&!u.alternate;)t=u,(t.flags&4098)!==0&&(l=t.return),u=t.return;for(;t.return;)t=t.return;return t.tag===3?l:null}function rv(l){if(l.tag===13){var t=l.memoizedState;if(t===null&&(l=l.alternate,l!==null&&(t=l.memoizedState)),t!==null)return t.dehydrated}return null}function Tv(l){if(l.tag===31){var t=l.memoizedState;if(t===null&&(l=l.alternate,l!==null&&(t=l.memoizedState)),t!==null)return t.dehydrated}return null}function Ro(l){if(Gn(l)!==l)throw Error(r(188))}function eh(l){var t=l.alternate;if(!t){if(t=Gn(l),t===null)throw Error(r(188));return t!==l?null:l}for(var u=l,a=t;;){var n=u.return;if(n===null)break;var e=n.alternate;if(e===null){if(a=n.return,a!==null){u=a;continue}break}if(n.child===e.child){for(e=n.child;e;){if(e===u)return Ro(n),l;if(e===a)return Ro(n),t;e=e.sibling}throw Error(r(188))}if(u.return!==a.return)u=n,a=e;else{for(var f=!1,i=n.child;i;){if(i===u){f=!0,u=n,a=e;break}if(i===a){f=!0,a=n,u=e;break}i=i.sibling}if(!f){for(i=e.child;i;){if(i===u){f=!0,u=e,a=n;break}if(i===a){f=!0,a=e,u=n;break}i=i.sibling}if(!f)throw Error(r(189))}}if(u.alternate!==a)throw Error(r(190))}if(u.tag!==3)throw Error(r(188));return u.stateNode.current===u?l:t}function Ev(l){var t=l.tag;if(t===5||t===26||t===27||t===6)return l;for(l=l.child;l!==null;){if(t=Ev(l),t!==null)return t;l=l.sibling}return null}function Rl(l,t,u,a,n,e){for(;l!==null;){if((l.tag===5||l.tag===27||l.tag===6)&&u(l,a,n,e)||(l.tag!==22||l.memoizedState===null)&&(t||l.tag!==5&&l.tag!==27)&&Rl(l.child,t,u,a,n,e))return!0;l=l.sibling}return!1}function Qu(l){for(l=l.return;l!==null;){if(l.tag===3||l.tag===5||l.tag===27)return l;l=l.return}return null}function Yo(l){var t=!1;for(l=l.return;l!==null&&(l.tag===4&&(t=!0),!(l.tag===3||l.tag===5||l.tag===27));)l=l.return;return t}function bv(l){var t=[null,null],u=Qu(l);return u===null||zv(t,l,u.child,{foundSelf:!1}),t}function zv(l,t,u,a){for(;u!==null;){if(u===t)a.foundSelf=!0;else if(u.tag===5||u.tag===27||u.tag===6){if(a.foundSelf)return l[1]=u,!0;l[0]=u}else if((u.tag!==22||u.memoizedState===null)&&zv(l,t,u.child,a))return!0;u=u.sibling}return!1}function fl(l){switch(l.tag){case 5:case 27:case 6:return l.stateNode;case 3:return l.stateNode.containerInfo;default:throw Error(r(559))}}var ua=null,Yi=null;function fh(l,t,u){return l===u?!0:l===t?(ua=l,!0):!1}function ih(l,t,u){return l===u?(Yi=l,!1):l===t?(Yi!==null&&(ua=l),!0):!1}function po(l){if(l===null)return null;do l=l===null?null:l.return;while(l&&l.tag!==5&&l.tag!==27&&l.tag!==3);return l||null}function pi(l,t,u){for(var a=0,n=l;n;n=u(n))a++;n=0;for(var e=t;e;e=u(e))n++;for(;0<a-n;)l=u(l),a--;for(;0<n-a;)t=u(t),n--;for(;a--;){if(l===t||t!==null&&l===t.alternate)return l;l=u(l),t=u(t)}return null}var L=Object.assign,ch=Symbol.for("react.element"),ae=Symbol.for("react.transitional.element"),an=Symbol.for("react.portal"),aa=Symbol.for("react.fragment"),Ov=Symbol.for("react.strict_mode"),qi=Symbol.for("react.profiler"),_v=Symbol.for("react.consumer"),st=Symbol.for("react.context"),Lc=Symbol.for("react.forward_ref"),xi=Symbol.for("react.suspense"),Bi=Symbol.for("react.suspense_list"),Kc=Symbol.for("react.memo"),Wt=Symbol.for("react.lazy");Symbol.for("react.scope");var Gi=Symbol.for("react.activity"),oh=Symbol.for("react.legacy_hidden");Symbol.for("react.tracing_marker");var vh=Symbol.for("react.memo_cache_sentinel"),Xi=Symbol.for("react.view_transition"),mh=Symbol.for("react.recoverable"),qo=Symbol.iterator;function ka(l){return l===null||typeof l!="object"?null:(l=qo&&l[qo]||l["@@iterator"],typeof l=="function"?l:null)}var yh=Symbol.for("react.client.reference");function Qi(l){if(l==null)return null;if(typeof l=="function")return l.$$typeof===yh?null:l.displayName||l.name||null;if(typeof l=="string")return l;switch(l){case aa:return"Fragment";case qi:return"Profiler";case Ov:return"StrictMode";case xi:return"Suspense";case Bi:return"SuspenseList";case Gi:return"Activity";case Xi:return"ViewTransition"}if(typeof l=="object")switch(l.$$typeof){case an:return"Portal";case st:return l.displayName||"Context";case _v:return(l._context.displayName||"Context")+".Consumer";case Lc:var t=l.render;return l=l.displayName,l||(l=t.displayName||t.name||"",l=l!==""?"ForwardRef("+l+")":"ForwardRef"),l;case Kc:return t=l.displayName||null,t!==null?t:Qi(l.type)||"Memo";case Wt:t=l._payload,l=l._init;try{return Qi(l(t))}catch{}}return null}var nn=Array.isArray,_=sv.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,B=nh.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Mu={pending:!1,data:null,method:null,action:null},Zi=[],na=-1;function Ot(l){return{current:l}}function gl(l){0>na||(l.current=Zi[na],Zi[na]=null,na--)}function W(l,t){na++,Zi[na]=l.current,l.current=t}var Et=Ot(null),zn=Ot(null),au=Ot(null),Ve=Ot(null);function Le(l,t){switch(W(au,t),W(zn,l),W(Et,null),t.nodeType){case 9:case 11:l=(l=t.documentElement)&&(l=l.namespaceURI)?F1(l):0;break;default:if(l=t.tagName,t=t.namespaceURI)t=F1(t),l=Jy(t,l);else switch(l){case"svg":l=1;break;case"math":l=2;break;default:l=0}}gl(Et),W(Et,l)}function _a(){gl(Et),gl(zn),gl(au)}function ji(l){var t=l.memoizedState;t!==null&&(pa._currentValue=t.memoizedState,W(Ve,l)),t=Et.current;var u=Jy(t,l.type);t!==u&&(W(zn,l),W(Et,u))}function Ke(l){zn.current===l&&(gl(Et),gl(zn)),Ve.current===l&&(gl(Ve),pa._currentValue=Mu)}var ui,xo;function Jt(l){if(ui===void 0)try{throw Error()}catch(u){var t=u.stack.trim().match(/\n( *(at )?)/);ui=t&&t[1]||"",xo=-1<u.stack.indexOf(`
    at`)?" (<anonymous>)":-1<u.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ui+l+xo}var ai=!1;function ni(l,t){if(!l||ai)return"";ai=!0;var u=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(t){var S=function(){throw Error()};if(Object.defineProperty(S.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(S,[])}catch(T){var m=T}Reflect.construct(l,[],S)}else{try{S.call()}catch(T){m=T}S=!1;try{var h=Object.getOwnPropertyDescriptor(l.prototype,"props");Object.defineProperty(l.prototype,"props",{configurable:!0,set:function(){throw Error()}}),S=!0,new l}finally{S&&(h!==void 0?Object.defineProperty(l.prototype,"props",h):delete l.prototype.props)}}}else{try{throw Error()}catch(T){m=T}(S=l())&&typeof S.catch=="function"&&S.catch(function(){})}}catch(T){if(T&&m&&typeof T.stack=="string")return[T.stack,m.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var n=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");n&&n.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var e=a.DetermineComponentFrameRoot(),f=e[0],i=e[1];if(f&&i){var c=f.split(`
`),v=i.split(`
`);for(n=a=0;a<c.length&&!c[a].includes("DetermineComponentFrameRoot");)a++;for(;n<v.length&&!v[n].includes("DetermineComponentFrameRoot");)n++;if(a===c.length||n===v.length)for(a=c.length-1,n=v.length-1;1<=a&&0<=n&&c[a]!==v[n];)n--;for(;1<=a&&0<=n;a--,n--)if(c[a]!==v[n]){if(a!==1||n!==1)do if(a--,n--,0>n||c[a]!==v[n]){var g=`
`+c[a].replace(" at new "," at ");return l.displayName&&g.includes("<anonymous>")&&(g=g.replace("<anonymous>",l.displayName)),g}while(1<=a&&0<=n);break}}}finally{ai=!1,Error.prepareStackTrace=u}return(u=l?l.displayName||l.name:"")?Jt(u):""}function dh(l,t){switch(l.tag){case 26:case 27:case 5:return Jt(l.type);case 16:return Jt("Lazy");case 13:return l.child!==t&&t!==null?Jt("Suspense Fallback"):Jt("Suspense");case 19:return Jt("SuspenseList");case 0:case 15:return ni(l.type,!1);case 11:return ni(l.type.render,!1);case 1:return ni(l.type,!0);case 31:return Jt("Activity");case 30:return Jt("ViewTransition");default:return""}}function Bo(l){try{var t="",u=null;do t+=dh(l,u),u=l,l=l.return;while(l);return t}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var Vi=Object.prototype.hasOwnProperty,Jc=il.unstable_scheduleCallback,ei=il.unstable_cancelCallback,hh=il.unstable_shouldYield,gh=il.unstable_requestPaint,Xl=il.unstable_now,sh=il.unstable_getCurrentPriorityLevel,Av=il.unstable_ImmediatePriority,Nv=il.unstable_UserBlockingPriority,Je=il.unstable_NormalPriority,Sh=il.unstable_LowPriority,Mv=il.unstable_IdlePriority,rh=il.log,Th=il.unstable_setDisableYieldValue,Xn=null,Ql=null;function kt(l){if(typeof rh=="function"&&Th(l),Ql&&typeof Ql.setStrictMode=="function")try{Ql.setStrictMode(Xn,l)}catch{}}var Zl=Math.clz32?Math.clz32:zh,Eh=Math.log,bh=Math.LN2;function zh(l){return l>>>=0,l===0?32:31-(Eh(l)/bh|0)|0}var ne=256,ee=262144,fe=4194304;function zu(l){var t=l&42;if(t!==0)return t;switch(l&-l){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return l&-l;case 262144:case 524288:case 1048576:case 2097152:return l&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return l&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return l}}function Tf(l,t,u){var a=l.pendingLanes;if(a===0)return 0;var n=0,e=l.suspendedLanes,f=l.pingedLanes;l=l.warmLanes;var i=a&134217727;return i!==0?(a=i&~e,a!==0?n=zu(a):(f&=i,f!==0?n=zu(f):u||(u=i&~l,u!==0&&(n=zu(u))))):(i=a&~e,i!==0?n=zu(i):f!==0?n=zu(f):u||(u=a&~l,u!==0&&(n=zu(u)))),n===0?0:t!==0&&t!==n&&(t&e)===0&&(e=n&-n,u=t&-t,e>=u||e===32&&(u&4194048)!==0)?t:n}function Qn(l,t){return(l.pendingLanes&~(l.suspendedLanes&~l.pingedLanes)&t)===0}function Dv(l,t){(t&8)!==0&&(t|=t&32);var u=l.entangledLanes;if(u!==0)for(l=l.entanglements,u&=t;0<u;){var a=31-Zl(u),n=1<<a;t|=l[a],u&=~n}return t}function Oh(l,t){switch(l){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Uv(){var l=fe;return fe<<=1,(fe&62914560)===0&&(fe=4194304),l}function fi(l){for(var t=[],u=0;31>u;u++)t.push(l);return t}function Zn(l,t){l.pendingLanes|=t,t!==268435456&&(l.suspendedLanes=0,l.pingedLanes=0,l.warmLanes=0)}function _h(l,t,u,a,n,e){var f=l.pendingLanes;l.pendingLanes=u,l.suspendedLanes=0,l.pingedLanes=0,l.warmLanes=0,l.expiredLanes&=u,l.entangledLanes&=u,l.errorRecoveryDisabledLanes&=u,l.shellSuspendCounter=0;var i=l.entanglements,c=l.expirationTimes,v=l.hiddenUpdates;for(u=f&~u;0<u;){var g=31-Zl(u),S=1<<g;i[g]=0,c[g]=-1;var m=v[g];if(m!==null)for(v[g]=null,g=0;g<m.length;g++){var h=m[g];h!==null&&(h.lane&=-536870913)}u&=~S}a!==0&&Cv(l,a,0),e!==0&&n===0&&l.tag!==0&&(l.suspendedLanes|=e&~(f&~t))}function Cv(l,t,u){l.pendingLanes|=t,l.suspendedLanes&=~t;var a=31-Zl(t);l.entangledLanes|=t,l.entanglements[a]=l.entanglements[a]|1073741824|u&261930}function Hv(l,t){var u=l.entangledLanes|=t;for(l=l.entanglements;u;){var a=31-Zl(u),n=1<<a;n&t|l[a]&t&&(l[a]|=t),u&=~n}}function Rv(l,t){var u=t&-t;return u=(u&42)!==0?1:wc(u),(u&(l.suspendedLanes|t))!==0?0:u}function wc(l){switch(l){case 2:l=1;break;case 8:l=4;break;case 32:l=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:l=128;break;case 268435456:l=134217728;break;default:l=0}return l}function Wc(l){return l&=-l,2<l?8<l?(l&134217727)!==0?32:268435456:8:2}function Yv(){var l=B.p;return l!==0?l:(l=window.event,l===void 0?32:hd(l.type))}function Go(l,t){var u=B.p;try{return B.p=l,t()}finally{B.p=u}}var Gt=Math.random().toString(36).slice(2),dl="__reactFiber$"+Gt,Yl="__reactProps$"+Gt,Ba="__reactContainer$"+Gt,Xo="__reactEvents$"+Gt,Ah="__reactListeners$"+Gt,Nh="__reactHandles$"+Gt,Qo="__reactResources$"+Gt,jn="__reactMarker$"+Gt,we="__reactLoad$"+Gt;function Ef(l){delete l[dl],delete l[Yl],delete l[Ah],delete l[Nh]}function Au(l){var t;if(t=l[dl])return t;for(var u=l.parentNode;u;){if(t=u[Ba]||u[dl]){if(u=t.alternate,t.child!==null||u!==null&&u.child!==null)for(l=av(l);l!==null;){if(u=l[dl])return u;l=av(l)}return t}l=u,u=l.parentNode}return null}function Ga(l){if(l=l[dl]||l[Ba]){var t=l.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return l}return null}function en(l){var t=l.tag;if(t===5||t===26||t===27||t===6)return l.stateNode;throw Error(r(33))}function ha(l){var t=l[Qo];return t||(t=l[Qo]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function vl(l){l[jn]=!0}function pv(l){l[we]=void 0}var qv=new Set,xv={};function Zu(l,t){Aa(l,t),Aa(l+"Capture",t)}function Aa(l,t){for(xv[l]=t,l=0;l<t.length;l++)qv.add(t[l])}var Mh=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Zo={},jo={};function Dh(l){return Vi.call(jo,l)?!0:Vi.call(Zo,l)?!1:Mh.test(l)?jo[l]=!0:(Zo[l]=!0,!1)}var q=!1;function Vo(){var l=q;return q=!1,l}function _e(l,t,u){if(Dh(t))if(u===null)l.removeAttribute(t);else{switch(typeof u){case"undefined":case"function":case"symbol":l.removeAttribute(t);return;case"boolean":var a=t.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){l.removeAttribute(t);return}}l.setAttribute(t,u)}}function ie(l,t,u){if(u===null)l.removeAttribute(t);else{switch(typeof u){case"undefined":case"function":case"symbol":case"boolean":l.removeAttribute(t);return}l.setAttribute(t,u)}}function Nt(l,t,u,a){if(a===null)l.removeAttribute(u);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":l.removeAttribute(u);return}l.setAttributeNS(t,u,a)}}function ql(l){switch(typeof l){case"bigint":case"boolean":case"number":case"string":case"undefined":return l;case"object":return l;default:return""}}function Bv(l){var t=l.type;return(l=l.nodeName)&&l.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Uh(l,t,u){var a=Object.getOwnPropertyDescriptor(l.constructor.prototype,t);if(!l.hasOwnProperty(t)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var n=a.get,e=a.set;return Object.defineProperty(l,t,{configurable:!0,get:function(){return n.call(this)},set:function(f){u=""+f,e.call(this,f)}}),Object.defineProperty(l,t,{enumerable:a.enumerable}),{getValue:function(){return u},setValue:function(f){u=""+f},stopTracking:function(){l._valueTracker=null,delete l[t]}}}}function Li(l){if(!l._valueTracker){var t=Bv(l)?"checked":"value";l._valueTracker=Uh(l,t,""+l[t])}}function Gv(l){if(!l)return!1;var t=l._valueTracker;if(!t)return!0;var u=t.getValue(),a="";return l&&(a=Bv(l)?l.checked?"true":"false":l.value),l=a,l!==u?(t.setValue(l),!0):!1}var Ch=/[\n"\\]/g;function $l(l){return l.replace(Ch,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Ki(l,t,u,a,n,e,f,i){l.name="",f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"?l.type=f:l.removeAttribute("type"),t!=null?f==="number"?(t===0&&l.value===""||l.value!=t)&&(l.value=""+ql(t)):l.value!==""+ql(t)&&(l.value=""+ql(t)):f!=="submit"&&f!=="reset"||l.removeAttribute("value"),t!=null?f==="number"&&l.value==t?ii(l,ql(l.value)):ii(l,ql(t)):u!=null?ii(l,ql(u)):a!=null&&l.removeAttribute("value"),n==null&&e!=null&&(l.defaultChecked=!!e),n!=null&&(l.checked=n&&typeof n!="function"&&typeof n!="symbol"),i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"?l.name=""+ql(i):l.removeAttribute("name")}function Xv(l,t,u,a,n,e,f,i){if(e!=null&&typeof e!="function"&&typeof e!="symbol"&&typeof e!="boolean"&&(l.type=e),t!=null||u!=null){if(!(e!=="submit"&&e!=="reset"||t!=null)){Li(l);return}u=u!=null?""+ql(u):"",t=t!=null?""+ql(t):u,i||t===l.value||(l.value=t),l.defaultValue=t}a=a??n,a=typeof a!="function"&&typeof a!="symbol"&&!!a,l.checked=i?l.checked:!!a,l.defaultChecked=!!a,f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(l.name=f),Li(l)}function ii(l,t){l.defaultValue!==""+t&&(l.defaultValue=""+t)}function ga(l,t,u,a){if(l=l.options,t){t={};for(var n=0;n<u.length;n++)t["$"+u[n]]=!0;for(u=0;u<l.length;u++)n=t.hasOwnProperty("$"+l[u].value),l[u].selected!==n&&(l[u].selected=n),n&&a&&(l[u].defaultSelected=!0)}else{for(u=""+ql(u),t=null,n=0;n<l.length;n++){if(l[n].value===u){l[n].selected=!0,a&&(l[n].defaultSelected=!0);return}t!==null||l[n].disabled||(t=l[n])}t!==null&&(t.selected=!0)}}function Qv(l,t,u){if(t!=null&&(t=""+ql(t),t!==l.value&&(l.value=t),u==null)){l.defaultValue!==t&&(l.defaultValue=t);return}l.defaultValue=u!=null?""+ql(u):""}function Zv(l,t,u,a){if(t==null){if(a!=null){if(u!=null)throw Error(r(92));if(nn(a)){if(1<a.length)throw Error(r(93));a=a[0]}u=a}u==null&&(u=""),t=u}u=ql(t),l.defaultValue=u,a=l.textContent,a===u&&a!==""&&a!==null&&(l.value=a),Li(l)}function Na(l,t){if(t){var u=l.firstChild;if(u&&u===l.lastChild&&u.nodeType===3){u.nodeValue=t;return}}l.textContent=t}var Hh=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Lo(l,t,u){var a=t.indexOf("--")===0;u==null||typeof u=="boolean"||u===""?a?l.setProperty(t,""):t==="float"?l.cssFloat="":l[t]="":a?l.setProperty(t,u):typeof u!="number"||u===0||Hh.has(t)?t==="float"?l.cssFloat=u:l[t]=(""+u).trim():l[t]=u+"px"}function jv(l,t,u){if(t!=null&&typeof t!="object")throw Error(r(62));if(l=l.style,u!=null){for(var a in u)!u.hasOwnProperty(a)||t!=null&&t.hasOwnProperty(a)||(a.indexOf("--")===0?l.setProperty(a,""):a==="float"?l.cssFloat="":l[a]="",q=!0);for(var n in t)a=t[n],t.hasOwnProperty(n)&&u[n]!==a&&(Lo(l,n,a),q=!0)}else for(var e in t)t.hasOwnProperty(e)&&Lo(l,e,t[e])}function Fc(l){if(l.indexOf("-")===-1)return!1;switch(l){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Rh=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Yh=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ae(l){return Yh.test(""+l)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":l}function St(){}var Ji=null;function $c(l){return l=l.target||l.srcElement||window,l.correspondingUseElement&&(l=l.correspondingUseElement),l.nodeType===3?l.parentNode:l}var ea=null,sa=null;function Ko(l){var t=Ga(l);if(t&&(l=t.stateNode)){var u=l[Yl]||null;l:switch(l=t.stateNode,t.type){case"input":if(Ki(l,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name),t=u.name,u.type==="radio"&&t!=null){for(u=l;u.parentNode;)u=u.parentNode;for(u=u.querySelectorAll('input[name="'+$l(""+t)+'"][type="radio"]'),t=0;t<u.length;t++){var a=u[t];if(a!==l&&a.form===l.form){var n=a[Yl]||null;if(!n)throw Error(r(90));Ki(a,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name)}}for(t=0;t<u.length;t++)a=u[t],a.form===l.form&&Gv(a)}break l;case"textarea":Qv(l,u.value,u.defaultValue);break l;case"select":t=u.value,t!=null&&ga(l,!!u.multiple,t,!1)}}}var ci=!1;function Vv(l,t,u){if(ci)return l(t,u);ci=!0;try{var a=l(t);return a}finally{if(ci=!1,(ea!==null||sa!==null)&&(pf(),ea&&(t=ea,l=sa,sa=ea=null,Ko(t),l)))for(t=0;t<l.length;t++)Ko(l[t])}}function On(l,t){var u=l.stateNode;if(u===null)return null;var a=u[Yl]||null;if(a===null)return null;u=a[t];l:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(l=l.type,a=!(l==="button"||l==="input"||l==="select"||l==="textarea")),l=!a;break l;default:l=!1}if(l)return null;if(u&&typeof u!="function")throw Error(r(231,t,typeof u));return u}var Rt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),wi=!1;if(Rt)try{$u={},Object.defineProperty($u,"passive",{get:function(){wi=!0}}),window.addEventListener("test",$u,$u),window.removeEventListener("test",$u,$u)}catch{wi=!1}var $u,It=null,kc=null,Ne=null;function Lv(){if(Ne)return Ne;var l,t=kc,u=t.length,a,n="value"in It?It.value:It.textContent,e=n.length;for(l=0;l<u&&t[l]===n[l];l++);var f=u-l;for(a=1;a<=f&&t[u-a]===n[e-a];a++);return Ne=n.slice(l,1<a?1-a:void 0)}function Me(l){var t=l.keyCode;return"charCode"in l?(l=l.charCode,l===0&&t===13&&(l=13)):l=t,l===10&&(l=13),32<=l||l===13?l:0}function ce(){return!0}function Jo(){return!1}function Nl(l){function t(u,a,n,e,f){this._reactName=u,this._targetInst=n,this.type=a,this.nativeEvent=e,this.target=f,this.currentTarget=null;for(var i in l)l.hasOwnProperty(i)&&(u=l[i],this[i]=u?u(e):e[i]);return this.isDefaultPrevented=(e.defaultPrevented!=null?e.defaultPrevented:e.returnValue===!1)?ce:Jo,this.isPropagationStopped=Jo,this}return L(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var u=this.nativeEvent;u&&(u.preventDefault?u.preventDefault():typeof u.returnValue!="unknown"&&(u.returnValue=!1),this.isDefaultPrevented=ce)},stopPropagation:function(){var u=this.nativeEvent;u&&(u.stopPropagation?u.stopPropagation():typeof u.cancelBubble!="unknown"&&(u.cancelBubble=!0),this.isPropagationStopped=ce)},persist:function(){},isPersistent:ce}),t}var ru={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(l){return l.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},bf=Nl(ru),Vn=L({},ru,{view:0,detail:0}),ph=Nl(Vn),oi,vi,Ia,zf=L({},Vn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ic,button:0,buttons:0,relatedTarget:function(l){return l.relatedTarget===void 0?l.fromElement===l.srcElement?l.toElement:l.fromElement:l.relatedTarget},movementX:function(l){return"movementX"in l?l.movementX:(l!==Ia&&(Ia&&l.type==="mousemove"?(oi=l.screenX-Ia.screenX,vi=l.screenY-Ia.screenY):vi=oi=0,Ia=l),oi)},movementY:function(l){return"movementY"in l?l.movementY:vi}}),wo=Nl(zf),qh=L({},zf,{dataTransfer:0}),xh=Nl(qh),Bh=L({},Vn,{relatedTarget:0}),mi=Nl(Bh),Gh=L({},ru,{animationName:0,elapsedTime:0,pseudoElement:0}),Xh=Nl(Gh),Qh=L({},ru,{clipboardData:function(l){return"clipboardData"in l?l.clipboardData:window.clipboardData}}),Zh=Nl(Qh),jh=L({},ru,{data:0}),Wo=Nl(jh),Vh={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Lh={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Kh={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Jh(l){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(l):(l=Kh[l])?!!t[l]:!1}function Ic(){return Jh}var wh=L({},Vn,{key:function(l){if(l.key){var t=Vh[l.key]||l.key;if(t!=="Unidentified")return t}return l.type==="keypress"?(l=Me(l),l===13?"Enter":String.fromCharCode(l)):l.type==="keydown"||l.type==="keyup"?Lh[l.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ic,charCode:function(l){return l.type==="keypress"?Me(l):0},keyCode:function(l){return l.type==="keydown"||l.type==="keyup"?l.keyCode:0},which:function(l){return l.type==="keypress"?Me(l):l.type==="keydown"||l.type==="keyup"?l.keyCode:0}}),Wh=Nl(wh),Fh=L({},zf,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Fo=Nl(Fh),$h=L({},ru,{submitter:0}),kh=Nl($h),Ih=L({},Vn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ic}),Ph=Nl(Ih),lg=L({},ru,{propertyName:0,elapsedTime:0,pseudoElement:0}),tg=Nl(lg),ug=L({},zf,{deltaX:function(l){return"deltaX"in l?l.deltaX:"wheelDeltaX"in l?-l.wheelDeltaX:0},deltaY:function(l){return"deltaY"in l?l.deltaY:"wheelDeltaY"in l?-l.wheelDeltaY:"wheelDelta"in l?-l.wheelDelta:0},deltaZ:0,deltaMode:0}),ag=Nl(ug),ng=L({},ru,{newState:0,oldState:0,source:0}),eg=Nl(ng),fg=[9,13,27,32],Pc=Rt&&"CompositionEvent"in window,on=null;Rt&&"documentMode"in document&&(on=document.documentMode);var ig=Rt&&"TextEvent"in window&&!on,Kv=Rt&&(!Pc||on&&8<on&&11>=on),$o=" ",ko=!1;function Jv(l,t){switch(l){case"keyup":return fg.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function wv(l){return l=l.detail,typeof l=="object"&&"data"in l?l.data:null}var fa=!1;function cg(l,t){switch(l){case"compositionend":return wv(t);case"keypress":return t.which!==32?null:(ko=!0,$o);case"textInput":return l=t.data,l===$o&&ko?null:l;default:return null}}function og(l,t){if(fa)return l==="compositionend"||!Pc&&Jv(l,t)?(l=Lv(),Ne=kc=It=null,fa=!1,l):null;switch(l){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Kv&&t.locale!=="ko"?null:t.data;default:return null}}var vg={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Io(l){var t=l&&l.nodeName&&l.nodeName.toLowerCase();return t==="input"?!!vg[l.type]:t==="textarea"}function Wv(l,t,u,a){ea?sa?sa.push(a):sa=[a]:ea=a,t=sf(t,"onChange"),0<t.length&&(u=new bf("onChange","change",null,u,a),l.push({event:u,listeners:t}))}var vn=null,_n=null;function mg(l){Vy(l,0)}function Of(l){var t=en(l);if(Gv(t))return l}function Po(l,t){if(l==="change")return t}var Fv=!1;Rt&&(Rt?(ve="oninput"in document,ve||(yi=document.createElement("div"),yi.setAttribute("oninput","return;"),ve=typeof yi.oninput=="function"),oe=ve):oe=!1,Fv=oe&&(!document.documentMode||9<document.documentMode));var oe,ve,yi;function l1(){vn&&(vn.detachEvent("onpropertychange",$v),_n=vn=null)}function $v(l){if(l.propertyName==="value"&&Of(_n)){var t=[];Wv(t,_n,l,$c(l)),Vv(mg,t)}}function yg(l,t,u){l==="focusin"?(l1(),vn=t,_n=u,vn.attachEvent("onpropertychange",$v)):l==="focusout"&&l1()}function dg(l){if(l==="selectionchange"||l==="keyup"||l==="keydown")return Of(_n)}function hg(l,t){if(l==="click")return Of(t)}function gg(l,t){if(l==="input"||l==="change")return Of(t)}function sg(l,t){return l===t&&(l!==0||1/l===1/t)||l!==l&&t!==t}var Vl=typeof Object.is=="function"?Object.is:sg;function An(l,t){if(Vl(l,t))return!0;if(typeof l!="object"||l===null||typeof t!="object"||t===null)return!1;var u=Object.keys(l),a=Object.keys(t);if(u.length!==a.length)return!1;for(a=0;a<u.length;a++){var n=u[a];if(!Vi.call(t,n)||!Vl(l[n],t[n]))return!1}return!0}function Wi(l){if(l=l||(typeof document<"u"?document:void 0),typeof l>"u")return null;try{return l.activeElement||l.body}catch{return l.body}}function t1(l){for(;l&&l.firstChild;)l=l.firstChild;return l}function u1(l,t){var u=t1(l);l=0;for(var a;u;){if(u.nodeType===3){if(a=l+u.textContent.length,l<=t&&a>=t)return{node:u,offset:t-l};l=a}l:{for(;u;){if(u.nextSibling){u=u.nextSibling;break l}u=u.parentNode}u=void 0}u=t1(u)}}function kv(l,t){return l&&t?l===t?!0:l&&l.nodeType===3?!1:t&&t.nodeType===3?kv(l,t.parentNode):"contains"in l?l.contains(t):l.compareDocumentPosition?!!(l.compareDocumentPosition(t)&16):!1:!1}function Iv(l){l=l!=null&&l.ownerDocument!=null&&l.ownerDocument.defaultView!=null?l.ownerDocument.defaultView:window;for(var t=Wi(l.document);t instanceof l.HTMLIFrameElement;){try{var u=typeof t.contentWindow.location.href=="string"}catch{u=!1}if(u)l=t.contentWindow;else break;t=Wi(l.document)}return t}function l0(l){var t=l&&l.nodeName&&l.nodeName.toLowerCase();return t&&(t==="input"&&(l.type==="text"||l.type==="search"||l.type==="tel"||l.type==="url"||l.type==="password")||t==="textarea"||l.contentEditable==="true")}var Sg=Rt&&"documentMode"in document&&11>=document.documentMode,ia=null,Fi=null,mn=null,$i=!1;function a1(l,t,u){var a=u.window===u?u.document:u.nodeType===9?u:u.ownerDocument;$i||ia==null||ia!==Wi(a)||(a=ia,"selectionStart"in a&&l0(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),mn&&An(mn,a)||(mn=a,a=sf(Fi,"onSelect"),0<a.length&&(t=new bf("onSelect","select",null,t,u),l.push({event:t,listeners:a}),t.target=ia)))}function Eu(l,t){var u={};return u[l.toLowerCase()]=t.toLowerCase(),u["Webkit"+l]="webkit"+t,u["Moz"+l]="moz"+t,u}var ca={animationend:Eu("Animation","AnimationEnd"),animationiteration:Eu("Animation","AnimationIteration"),animationstart:Eu("Animation","AnimationStart"),transitionrun:Eu("Transition","TransitionRun"),transitionstart:Eu("Transition","TransitionStart"),transitioncancel:Eu("Transition","TransitionCancel"),transitionend:Eu("Transition","TransitionEnd")},di={},Pv={};Rt&&(Pv=document.createElement("div").style,"AnimationEvent"in window||(delete ca.animationend.animation,delete ca.animationiteration.animation,delete ca.animationstart.animation),"TransitionEvent"in window||delete ca.transitionend.transition);function ju(l){if(di[l])return di[l];if(!ca[l])return l;var t=ca[l],u;for(u in t)if(t.hasOwnProperty(u)&&u in Pv)return di[l]=t[u];return l}var lm=ju("animationend"),tm=ju("animationiteration"),um=ju("animationstart"),rg=ju("transitionrun"),Tg=ju("transitionstart"),Eg=ju("transitioncancel"),am=ju("transitionend"),nm=new Map,ki="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");ki.push("scrollEnd");function it(l,t){nm.set(l,t),Zu(t,[l])}var bg=0;function Yt(l,t){if(l.name!=null&&l.name!=="auto")return l.name;if(t.autoName!==null)return t.autoName;l=ft.identifierPrefix;var u=bg++;return l="_"+l+"t_"+u.toString(32)+"_",t.autoName=l}function n1(l){if(l==null||typeof l=="string")return l;var t=null,u=Oa;if(u!==null)for(var a=0;a<u.length;a++){var n=l[u[a]];if(n!=null){if(n==="none")return"none";t=t==null?n:t+(" "+n)}}return t??l.default}function Xt(l,t){return l=n1(l),t=n1(t),t==null?l==="auto"?null:l:t==="auto"?null:t}var We=typeof reportError=="function"?reportError:function(l){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof l=="object"&&l!==null&&typeof l.message=="string"?String(l.message):String(l),error:l});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",l);return}console.error(l)},wl=[],oa=0,t0=0;function _f(){for(var l=oa,t=t0=oa=0;t<l;){var u=wl[t];wl[t++]=null;var a=wl[t];wl[t++]=null;var n=wl[t];wl[t++]=null;var e=wl[t];if(wl[t++]=null,a!==null&&n!==null){var f=a.pending;f===null?n.next=n:(n.next=f.next,f.next=n),a.pending=n}e!==0&&em(u,n,e)}}function Af(l,t,u,a){wl[oa++]=l,wl[oa++]=t,wl[oa++]=u,wl[oa++]=a,t0|=a,l.lanes|=a,l=l.alternate,l!==null&&(l.lanes|=a)}function u0(l,t,u,a){return Af(l,t,u,a),Fe(l)}function Vu(l,t){return Af(l,null,null,t),Fe(l)}function em(l,t,u){l.lanes|=u;var a=l.alternate;a!==null&&(a.lanes|=u);for(var n=!1,e=l.return;e!==null;)e.childLanes|=u,a=e.alternate,a!==null&&(a.childLanes|=u),e.tag===22&&(l=e.stateNode,l===null||l._visibility&1||(n=!0)),l=e,e=e.return;return l.tag===3?(e=l.stateNode,n&&t!==null&&(n=31-Zl(u),l=e.hiddenUpdates,a=l[n],a===null?l[n]=[t]:a.push(t),t.lane=u|536870912),e):null}function Fe(l){if(50<bn)throw bn=0,Be=null,Error(r(185));for(var t=l.return;t!==null;)l=t,t=l.return;return l.tag===3?l.stateNode:null}var va={};function zg(l,t,u,a){this.tag=l,this.key=u,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Cl(l,t,u,a){return new zg(l,t,u,a)}function a0(l){return l=l.prototype,!(!l||!l.isReactComponent)}function Ct(l,t){var u=l.alternate;return u===null?(u=Cl(l.tag,t,l.key,l.mode),u.elementType=l.elementType,u.type=l.type,u.stateNode=l.stateNode,u.alternate=l,l.alternate=u):(u.pendingProps=t,u.type=l.type,u.flags=0,u.subtreeFlags=0,u.deletions=null),u.flags=l.flags&1206910976,u.childLanes=l.childLanes,u.lanes=l.lanes,u.child=l.child,u.memoizedProps=l.memoizedProps,u.memoizedState=l.memoizedState,u.updateQueue=l.updateQueue,t=l.dependencies,u.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},u.sibling=l.sibling,u.index=l.index,u.ref=l.ref,u.refCleanup=l.refCleanup,u}function fm(l,t){l.flags&=1206910978;var u=l.alternate;return u===null?(l.childLanes=0,l.lanes=t,l.child=null,l.subtreeFlags=0,l.memoizedProps=null,l.memoizedState=null,l.updateQueue=null,l.dependencies=null,l.stateNode=null):(l.childLanes=u.childLanes,l.lanes=u.lanes,l.child=u.child,l.subtreeFlags=0,l.deletions=null,l.memoizedProps=u.memoizedProps,l.memoizedState=u.memoizedState,l.updateQueue=u.updateQueue,l.type=u.type,t=u.dependencies,l.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),l}function De(l,t,u,a,n,e){var f=0;if(a=l,typeof a=="function")a0(a)&&(f=1);else if(typeof a=="string")f=Ws(l,u,Et.current)?26:l==="html"||l==="head"||l==="body"?27:5;else l:switch(a){case Gi:return l=Cl(31,u,t,n),l.elementType=Gi,l.lanes=e,l;case aa:return Du(u.children,n,e,t);case Ov:f=8,n|=24;break;case qi:return l=Cl(12,u,t,n|2),l.elementType=qi,l.lanes=e,l;case xi:return l=Cl(13,u,t,n),l.elementType=xi,l.lanes=e,l;case Bi:return l=Cl(19,u,t,n),l.elementType=Bi,l.lanes=e,l;case oh:case Xi:return l=n|32,l=Cl(30,u,t,l),l.elementType=Xi,l.lanes=e,l.stateNode={autoName:null,paired:null,clones:null,ref:null},l;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case st:f=10;break l;case _v:f=9;break l;case Lc:f=11;break l;case Kc:f=14;break l;case Wt:f=16,a=null;break l}f=29,u=Error(r(130,l===null?"null":typeof l,"")),a=null}return t=Cl(f,u,t,n),t.elementType=l,t.type=a,t.lanes=e,t}function Du(l,t,u,a){return l=Cl(7,l,a,t),l.lanes=u,l}function hi(l,t,u){return l=Cl(6,l,null,t),l.lanes=u,l}function im(l){var t=Cl(18,null,null,0);return t.stateNode=l,t}function gi(l,t,u){return t=Cl(4,l.children!==null?l.children:[],l.key,t),t.lanes=u,t.stateNode={containerInfo:l.containerInfo,pendingChildren:null,implementation:l.implementation},t}var e1=new WeakMap;function kl(l,t){if(typeof l=="object"&&l!==null){var u=e1.get(l);return u!==void 0?u:(t={value:l,source:t,stack:Bo(t)},e1.set(l,t),t)}return{value:l,source:t,stack:Bo(t)}}var ma=[],ya=0,$e=null,Nn=0,Wl=[],Fl=0,du=null,rt=1,Tt="";function Dt(l,t){ma[ya++]=Nn,ma[ya++]=$e,$e=l,Nn=t}function cm(l,t,u){Wl[Fl++]=rt,Wl[Fl++]=Tt,Wl[Fl++]=du,du=l;var a=rt;l=Tt;var n=32-Zl(a)-1;a&=~(1<<n),u+=1;var e=32-Zl(t)+n;if(30<e){var f=n-n%5;e=(a&(1<<f)-1).toString(32),a>>=f,n-=f,rt=1<<32-Zl(t)+n|u<<n|a,Tt=e+l}else rt=1<<e|u<<n|a,Tt=l}function Nf(l){l.return!==null&&(Dt(l,1),cm(l,1,0))}function n0(l){for(;l===$e;)$e=ma[--ya],ma[ya]=null,Nn=ma[--ya],ma[ya]=null;for(;l===du;)du=Wl[--Fl],Wl[Fl]=null,Tt=Wl[--Fl],Wl[Fl]=null,rt=Wl[--Fl],Wl[Fl]=null}function om(l,t){Wl[Fl++]=rt,Wl[Fl++]=Tt,Wl[Fl++]=du,rt=t.id,Tt=t.overflow,du=l}var ml=null,w=null,U=!1,nu=null,Il=!1,Ii=Error(r(519));function hu(l){var t=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Mn(kl(t,l)),Ii}function f1(l){var t=l.stateNode,u=l.type,a=l.memoizedProps;switch(t[dl]=l,t[Yl]=a,u){case"dialog":C("cancel",t),C("close",t);break;case"iframe":case"object":case"embed":C("load",t);break;case"video":case"audio":for(u=0;u<Hn.length;u++)C(Hn[u],t);break;case"source":C("error",t);break;case"img":case"image":case"link":C("error",t),C("load",t);break;case"details":C("toggle",t);break;case"input":C("invalid",t),Xv(t,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":C("invalid",t);break;case"textarea":C("invalid",t),Zv(t,a.value,a.defaultValue,a.children)}u=a.children,typeof u!="string"&&typeof u!="number"&&typeof u!="bigint"||t.textContent===""+u||a.suppressHydrationWarning===!0||Ky(t.textContent,u)?(a.popover!=null&&(C("beforetoggle",t),C("toggle",t)),a.onScroll!=null&&C("scroll",t),a.onScrollEnd!=null&&C("scrollend",t),a.onClick!=null&&(t.onclick=St),t=!0):t=!1,t||hu(l,!0)}function ke(l){for(ml=l.return;ml;)switch(ml.tag){case 5:case 31:case 13:Il=!1;return;case 27:case 3:Il=!0;return;default:ml=ml.return}}function ku(l){if(l!==ml)return!1;if(!U)return ke(l),U=!0,!1;var t=l.tag,u;if((u=t!==3&&t!==27)&&((u=t===5)&&(u=l.type,u=!(u!=="form"&&u!=="button")||xc(l.type,l.memoizedProps)),u=!u),u&&w&&hu(l),ke(l),t===13){if(l=l.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(r(317));w=uv(l)}else if(t===31){if(l=l.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(r(317));w=uv(l)}else t===27?(t=w,Tu(l.type)?(l=Qc,Qc=null,w=l):w=t):w=ml?Pl(l.stateNode.nextSibling):null;return!0}function Ru(){w=ml=null,U=!1}function si(){var l=nu;return l!==null&&(Dl===null?Dl=l:Dl.push.apply(Dl,l),nu=null),l}function Mn(l){nu===null?nu=[l]:nu.push(l)}var Pi=Ot(null),Lu=null,Ut=null;function Pt(l,t,u){W(Pi,t._currentValue),t._currentValue=u}function Ht(l){l._currentValue=Pi.current,gl(Pi)}function Ue(l,t,u){for(;l!==null;){var a=l.alternate;if((l.childLanes&t)!==t?(l.childLanes|=t,a!==null&&(a.childLanes|=t)):a!==null&&(a.childLanes&t)!==t&&(a.childLanes|=t),l===u)break;l=l.return}}function lc(l,t,u,a){var n=l.child;for(n!==null&&(n.return=l);n!==null;){var e=n.dependencies;if(e!==null){var f=n.child;e=e.firstContext;l:for(;e!==null;){var i=e;e=n;for(var c=0;c<t.length;c++)if(i.context===t[c]){e.lanes|=u,i=e.alternate,i!==null&&(i.lanes|=u),Ue(e.return,u,l),a||(f=null);break l}e=i.next}}else if(n.tag===18){if(f=n.return,f===null)throw Error(r(341));f.lanes|=u,e=f.alternate,e!==null&&(e.lanes|=u),Ue(f,u,l),f=null}else n.tag===13&&n.memoizedState!==null&&n.memoizedState.dehydrated===null?(n.lanes|=u,f=n.alternate,f!==null&&(f.lanes|=u),Ue(n.return,u,l),f=n.child,f=f!==null?f.sibling:null):f=n.child;if(f!==null)f.return=n;else for(f=n;f!==null;){if(f===l){f=null;break}if(n=f.sibling,n!==null){n.return=f.return,f=n;break}f=f.return}n=f}}function Yu(l,t,u,a){l=null;for(var n=t,e=!1;n!==null;){if(!e){if((n.flags&524288)!==0)e=!0;else if((n.flags&262144)!==0)break}if(n.tag===10){var f=n.alternate;if(f===null)throw Error(r(387));if(f=f.memoizedProps,f!==null){var i=n.type;Vl(n.pendingProps.value,f.value)||(l!==null?l.push(i):l=[i])}}else if(n===Ve.current){if(f=n.alternate,f===null)throw Error(r(387));f.memoizedState.memoizedState!==n.memoizedState.memoizedState&&(l!==null?l.push(pa):l=[pa])}n=n.return}return l!==null&&lc(t,l,u,a),t.flags|=262144,l!==null}function Ie(l){for(l=l.firstContext;l!==null;){if(!Vl(l.context._currentValue,l.memoizedValue))return!0;l=l.next}return!1}function pu(l){Lu=l,Ut=null,l=l.dependencies,l!==null&&(l.firstContext=null)}function hl(l){return vm(Lu,l)}function me(l,t){return Lu===null&&pu(l),vm(l,t)}function vm(l,t){var u=t._currentValue;if(t={context:t,memoizedValue:u,next:null},Ut===null){if(l===null)throw Error(r(308));Ut=t,l.dependencies={lanes:0,firstContext:t},l.flags|=524288}else Ut=Ut.next=t;return u}var Og=typeof AbortController<"u"?AbortController:function(){var l=[],t=this.signal={aborted:!1,addEventListener:function(u,a){l.push(a)}};this.abort=function(){t.aborted=!0,l.forEach(function(u){return u()})}},_g=il.unstable_scheduleCallback,Ag=il.unstable_NormalPriority,al={$$typeof:st,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function e0(){return{controller:new Og,data:new Map,refCount:0}}function Ln(l){l.refCount--,l.refCount===0&&_g(Ag,function(){l.controller.abort()})}function i1(l,t){if((l.pendingLanes&4194048)!==0){var u=l.transitionTypes;for(u===null&&(u=l.transitionTypes=[]),l=0;l<t.length;l++){var a=t[l];u.indexOf(a)===-1&&u.push(a)}}}var fn=null;function Ng(l){var t=l.transitionTypes;return l.transitionTypes=null,t}var yn=null,tc=0,qu=0,Sa=null;function Mg(l,t){if(yn===null){var u=yn=[];tc=0,qu=Y0(),Sa={status:"pending",value:void 0,then:function(a){u.push(a)}}}return tc++,t.then(c1,c1),t}function c1(){if(--tc===0&&(fn=null,yn!==null)){Sa!==null&&(Sa.status="fulfilled");var l=yn;yn=null,qu=0,Sa=null;for(var t=0;t<l.length;t++)(0,l[t])()}}function Dg(l,t){var u=[],a={status:"pending",value:null,reason:null,then:function(n){u.push(n)}};return l.then(function(){a.status="fulfilled",a.value=t;for(var n=0;n<u.length;n++)(0,u[n])(t)},function(n){for(a.status="rejected",a.reason=n,n=0;n<u.length;n++)(0,u[n])(void 0)}),a}var o1=_.S;_.S=function(l,t){if(Dy=Xl(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&Mg(l,t),fn!==null)for(var u=Ha;u!==null;)i1(u,fn),u=u.next;if(u=l.types,u!==null){for(var a=Ha;a!==null;)i1(a,u),a=a.next;if(qu!==0){a=fn,a===null&&(a=fn=[]);for(var n=0;n<u.length;n++){var e=u[n];a.indexOf(e)===-1&&a.push(e)}}}o1!==null&&o1(l,t)};var Uu=Ot(null);function f0(){var l=Uu.current;return l!==null?l:V.pooledCache}function Ce(l,t){t===null?W(Uu,Uu.current):W(Uu,t.pool)}function mm(){var l=f0();return l===null?null:{parent:al._currentValue,pool:l}}var Xa=Error(r(460)),i0=Error(r(474)),Mf=Error(r(542)),Pe={then:function(){}};function v1(l){return l=l.status,l==="fulfilled"||l==="rejected"}function ym(l,t,u){switch(u=l[u],u===void 0?l.push(t):u!==t&&(t.then(St,St),t=u),t.status){case"fulfilled":return t.value;case"rejected":throw l=t.reason,y1(l),l===void 0&&!("reason"in t)?Error(r(600)):l;default:if(typeof t.status=="string")t.then(St,St);else{if(l=V,l!==null&&100<l.shellSuspendCounter)throw Error(r(482));l=t,l.status="pending",l.then(function(a){if(t.status==="pending"){var n=t;n.status="fulfilled",n.value=a}},function(a){if(t.status==="pending"){var n=t;n.status="rejected",n.reason=a}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw l=t.reason,y1(l),l}throw Cu=t,Xa}}function Ou(l){try{var t=l._init;return t(l._payload)}catch(u){throw u!==null&&typeof u=="object"&&typeof u.then=="function"?(Cu=u,Xa):u}}var Cu=null;function m1(){if(Cu===null)throw Error(r(459));var l=Cu;return Cu=null,l}function y1(l){if(l===Xa||l===Mf)throw Error(r(483))}var ra=null,Dn=0;function ye(l){var t=Dn;return Dn+=1,ra===null&&(ra=[]),ym(ra,l,t)}function Kt(l,t){t=t.props.ref,l.ref=t!==void 0?t:null}function de(l,t){throw t.$$typeof===ch?Error(r(525)):(l=Object.prototype.toString.call(t),Error(r(31,l==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":l)))}function dm(l){function t(y,o){if(l){var d=y.deletions;d===null?(y.deletions=[o],y.flags|=16):d.push(o)}}function u(y,o){if(!l)return null;for(;o!==null;)t(y,o),o=o.sibling;return null}function a(y){for(var o=new Map;y!==null;)y.key===null?o.set(y.index,y):o.set(y.key,y),y=y.sibling;return o}function n(y,o){return y=Ct(y,o),y.index=0,y.sibling=null,y}function e(y,o,d){return y.index=d,l?(d=y.alternate,d!==null?(d=d.index,d<o?(y.flags|=2,o):d):(y.flags|=134217730,o)):(y.flags|=1048576,o)}function f(y){return l&&y.alternate===null&&(y.flags|=134217730),y}function i(y,o,d,s){return o===null||o.tag!==6?(o=hi(d,y.mode,s),o.return=y,o):(o=n(o,d),o.return=y,o)}function c(y,o,d,s){var E=d.type;return E===aa?(y=g(y,o,d.props.children,s,d.key),Kt(y,d),y):o!==null&&(o.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Wt&&Ou(E)===o.type)?(o=n(o,d.props),Kt(o,d),o.return=y,o):(o=De(d.type,d.key,d.props,null,y.mode,s),Kt(o,d),o.return=y,o)}function v(y,o,d,s){return o===null||o.tag!==4||o.stateNode.containerInfo!==d.containerInfo||o.stateNode.implementation!==d.implementation?(o=gi(d,y.mode,s),o.return=y,o):(o=n(o,d.children||[]),o.return=y,o)}function g(y,o,d,s,E){return o===null||o.tag!==7?(o=Du(d,y.mode,s,E),o.return=y,o):(o=n(o,d),o.return=y,o)}function S(y,o,d){if(typeof o=="string"&&o!==""||typeof o=="number"||typeof o=="bigint")return o=hi(""+o,y.mode,d),o.return=y,o;if(typeof o=="object"&&o!==null){switch(o.$$typeof){case ae:return d=De(o.type,o.key,o.props,null,y.mode,d),Kt(d,o),d.return=y,d;case an:return o=gi(o,y.mode,d),o.return=y,o;case Wt:return o=Ou(o),S(y,o,d)}if(nn(o)||ka(o))return o=Du(o,y.mode,d,null),o.return=y,o;if(typeof o.then=="function")return S(y,ye(o),d);if(o.$$typeof===st)return S(y,me(y,o),d);de(y,o)}return null}function m(y,o,d,s){var E=o!==null?o.key:null;if(typeof d=="string"&&d!==""||typeof d=="number"||typeof d=="bigint")return E!==null?null:i(y,o,""+d,s);if(typeof d=="object"&&d!==null){switch(d.$$typeof){case ae:return d.key===E?c(y,o,d,s):null;case an:return d.key===E?v(y,o,d,s):null;case Wt:return d=Ou(d),m(y,o,d,s)}if(nn(d)||ka(d))return E!==null?null:g(y,o,d,s,null);if(typeof d.then=="function")return m(y,o,ye(d),s);if(d.$$typeof===st)return m(y,o,me(y,d),s);de(y,d)}return null}function h(y,o,d,s,E){if(typeof s=="string"&&s!==""||typeof s=="number"||typeof s=="bigint")return y=y.get(d)||null,i(o,y,""+s,E);if(typeof s=="object"&&s!==null){switch(s.$$typeof){case ae:return y=y.get(s.key===null?d:s.key)||null,c(o,y,s,E);case an:return y=y.get(s.key===null?d:s.key)||null,v(o,y,s,E);case Wt:return s=Ou(s),h(y,o,d,s,E)}if(nn(s)||ka(s))return y=y.get(d)||null,g(o,y,s,E,null);if(typeof s.then=="function")return h(y,o,d,ye(s),E);if(s.$$typeof===st)return h(y,o,d,me(o,s),E);de(o,s)}return null}function T(y,o,d,s){for(var E=null,R=null,z=o,O=o=0,tl=null;z!==null&&O<d.length;O++){z.index>O?(tl=z,z=null):tl=z.sibling;var p=m(y,z,d[O],s);if(p===null){z===null&&(z=tl);break}l&&z&&p.alternate===null&&t(y,z),o=e(p,o,O),R===null?E=p:R.sibling=p,R=p,z=tl}if(O===d.length)return u(y,z),U&&Dt(y,O),E;if(z===null){for(;O<d.length;O++)z=S(y,d[O],s),z!==null&&(o=e(z,o,O),R===null?E=z:R.sibling=z,R=z);return U&&Dt(y,O),E}for(z=a(z);O<d.length;O++)tl=h(z,y,O,d[O],s),tl!==null&&(l&&(p=tl.alternate,p!==null&&z.delete(p.key===null?O:p.key)),o=e(tl,o,O),R===null?E=tl:R.sibling=tl,R=tl);return l&&z.forEach(function(Zt){return t(y,Zt)}),U&&Dt(y,O),E}function b(y,o,d,s){if(d==null)throw Error(r(151));for(var E=null,R=null,z=o,O=o=0,tl=null,p=d.next();z!==null&&!p.done;O++,p=d.next()){z.index>O?(tl=z,z=null):tl=z.sibling;var Zt=m(y,z,p.value,s);if(Zt===null){z===null&&(z=tl);break}l&&z&&Zt.alternate===null&&t(y,z),o=e(Zt,o,O),R===null?E=Zt:R.sibling=Zt,R=Zt,z=tl}if(p.done)return u(y,z),U&&Dt(y,O),E;if(z===null){for(;!p.done;O++,p=d.next())p=S(y,p.value,s),p!==null&&(o=e(p,o,O),R===null?E=p:R.sibling=p,R=p);return U&&Dt(y,O),E}for(z=a(z);!p.done;O++,p=d.next())p=h(z,y,O,p.value,s),p!==null&&(l&&(tl=p.alternate,tl!==null&&z.delete(tl.key===null?O:tl.key)),o=e(p,o,O),R===null?E=p:R.sibling=p,R=p);return l&&z.forEach(function(Nd){return t(y,Nd)}),U&&Dt(y,O),E}function M(y,o,d,s){if(typeof d=="object"&&d!==null&&d.type===aa&&d.key===null&&d.props.ref===void 0&&(d=d.props.children),typeof d=="object"&&d!==null){switch(d.$$typeof){case ae:l:{for(var E=d.key;o!==null;){if(o.key===E){if(E=d.type,E===aa){if(o.tag===7){u(y,o.sibling),s=n(o,d.props.children),Kt(s,d),s.return=y,y=s;break l}}else if(o.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Wt&&Ou(E)===o.type){u(y,o.sibling),s=n(o,d.props),Kt(s,d),s.return=y,y=s;break l}u(y,o);break}else t(y,o);o=o.sibling}d.type===aa?(s=Du(d.props.children,y.mode,s,d.key),Kt(s,d),s.return=y,y=s):(s=De(d.type,d.key,d.props,null,y.mode,s),Kt(s,d),s.return=y,y=s)}return f(y);case an:l:{for(E=d.key;o!==null;){if(o.key===E)if(o.tag===4&&o.stateNode.containerInfo===d.containerInfo&&o.stateNode.implementation===d.implementation){u(y,o.sibling),s=n(o,d.children||[]),s.return=y,y=s;break l}else{u(y,o);break}else t(y,o);o=o.sibling}s=gi(d,y.mode,s),s.return=y,y=s}return f(y);case Wt:return d=Ou(d),M(y,o,d,s)}if(nn(d))return T(y,o,d,s);if(ka(d)){if(E=ka(d),typeof E!="function")throw Error(r(150));return d=E.call(d),b(y,o,d,s)}if(typeof d.then=="function")return M(y,o,ye(d),s);if(d.$$typeof===st)return M(y,o,me(y,d),s);de(y,d)}return typeof d=="string"&&d!==""||typeof d=="number"||typeof d=="bigint"?(d=""+d,o!==null&&o.tag===6?(u(y,o.sibling),s=n(o,d),s.return=y,y=s):(u(y,o),s=hi(d,y.mode,s),s.return=y,y=s),f(y)):u(y,o)}return function(y,o,d,s){try{Dn=0;var E=M(y,o,d,s);return ra=null,E}catch(z){if(z===Xa||z===Mf)throw z;var R=Cl(29,z,null,y.mode);return R.lanes=s,R.return=y,R}finally{}}}var xu=dm(!0),hm=dm(!1),Ft=!1;function c0(l){l.updateQueue={baseState:l.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function uc(l,t){l=l.updateQueue,t.updateQueue===l&&(t.updateQueue={baseState:l.baseState,firstBaseUpdate:l.firstBaseUpdate,lastBaseUpdate:l.lastBaseUpdate,shared:l.shared,callbacks:null})}function eu(l){return{lane:l,tag:0,payload:null,callback:null,next:null}}function fu(l,t,u){var a=l.updateQueue;if(a===null)return null;if(a=a.shared,(x&2)!==0){var n=a.pending;return n===null?t.next=t:(t.next=n.next,n.next=t),a.pending=t,t=Fe(l),em(l,null,u),t}return Af(l,a,t,u),Fe(l)}function dn(l,t,u){if(t=t.updateQueue,t!==null&&(t=t.shared,(u&4194048)!==0)){var a=t.lanes;a&=l.pendingLanes,u|=a,t.lanes=u,Hv(l,u)}}function Si(l,t){var u=l.updateQueue,a=l.alternate;if(a!==null&&(a=a.updateQueue,u===a)){var n=null,e=null;if(u=u.firstBaseUpdate,u!==null){do{var f={lane:u.lane,tag:u.tag,payload:u.payload,callback:null,next:null};e===null?n=e=f:e=e.next=f,u=u.next}while(u!==null);e===null?n=e=t:e=e.next=t}else n=e=t;u={baseState:a.baseState,firstBaseUpdate:n,lastBaseUpdate:e,shared:a.shared,callbacks:a.callbacks},l.updateQueue=u;return}l=u.lastBaseUpdate,l===null?u.firstBaseUpdate=t:l.next=t,u.lastBaseUpdate=t}var ac=!1;function hn(){if(ac){var l=Sa;if(l!==null)throw l}}function gn(l,t,u,a){ac=!1;var n=l.updateQueue;Ft=!1;var e=n.firstBaseUpdate,f=n.lastBaseUpdate,i=n.shared.pending;if(i!==null){n.shared.pending=null;var c=i,v=c.next;c.next=null,f===null?e=v:f.next=v,f=c;var g=l.alternate;g!==null&&(g=g.updateQueue,i=g.lastBaseUpdate,i!==f&&(i===null?g.firstBaseUpdate=v:i.next=v,g.lastBaseUpdate=c))}if(e!==null){var S=n.baseState;f=0,g=v=c=null,i=e;do{var m=i.lane&-536870913,h=m!==i.lane;if(h?(Y&m)===m:(a&m)===m){m!==0&&m===qu&&(ac=!0),g!==null&&(g=g.next={lane:0,tag:i.tag,payload:i.payload,callback:null,next:null});l:{var T=l,b=i;m=t;var M=u;switch(b.tag){case 1:if(T=b.payload,typeof T=="function"){S=T.call(M,S,m);break l}S=T;break l;case 3:T.flags=T.flags&-65537|128;case 0:if(T=b.payload,m=typeof T=="function"?T.call(M,S,m):T,m==null)break l;S=L({},S,m);break l;case 2:Ft=!0}}m=i.callback,m!==null&&(l.flags|=64,h&&(l.flags|=8192),h=n.callbacks,h===null?n.callbacks=[m]:h.push(m))}else h={lane:m,tag:i.tag,payload:i.payload,callback:i.callback,next:null},g===null?(v=g=h,c=S):g=g.next=h,f|=m;if(i=i.next,i===null){if(i=n.shared.pending,i===null)break;h=i,i=h.next,h.next=null,n.lastBaseUpdate=h,n.shared.pending=null}}while(!0);g===null&&(c=S),n.baseState=c,n.firstBaseUpdate=v,n.lastBaseUpdate=g,e===null&&(n.shared.lanes=0),Su|=f,l.lanes=f,l.memoizedState=S}}function gm(l,t){if(typeof l!="function")throw Error(r(191,l));l.call(t)}function sm(l,t){var u=l.callbacks;if(u!==null)for(l.callbacks=null,l=0;l<u.length;l++)gm(u[l],t)}var gu=Ot(null),lf=Ot(0);function d1(l,t){l=Bt,W(lf,l),W(gu,t),Bt=l|t.baseLanes}function nc(){W(lf,Bt),W(gu,gu.current)}function o0(){Bt=lf.current,gl(gu),gl(lf)}var rl=Ot(null),bl=null;function iu(l){var t=l.alternate;W(sl,sl.current&1),W(rl,l),bl===null&&(t===null||gu.current!==null||t.memoizedState!==null)&&(bl=l)}function ec(l){W(sl,sl.current),W(rl,l),bl===null&&(bl=l)}function Sm(l){l.tag===22?(W(sl,sl.current),W(rl,l),bl===null&&(bl=l)):cu()}function cu(){W(sl,sl.current),W(rl,rl.current)}function xl(l){gl(rl),bl===l&&(bl=null),gl(sl)}var sl=Ot(0);function Un(l,t){W(rl,rl.current),W(sl,t)}function v0(l){gl(sl),gl(rl),bl===l&&(bl=null)}function tf(l){for(var t=l;t!==null;){if(t.tag===13){var u=t.memoizedState;if(u!==null&&(u=u.dehydrated,u===null||Xc(u)||B0(u)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===l)break;for(;t.sibling===null;){if(t.return===null||t.return===l)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var pt=0,D=null,j=null,ul=null,uf=!1,Ta=!1,Bu=!1,af=0,Cn=0,Ea=null,Ug=0;function I(){throw Error(r(321))}function m0(l,t){if(t===null)return!1;for(var u=0;u<t.length&&u<l.length;u++)if(!Vl(l[u],t[u]))return!1;return!0}function y0(l,t,u,a,n,e){return pt=e,D=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,_.H=l===null||l.memoizedState===null?Wm:Fm,Bu=!1,e=u(a,n),Bu=!1,Ta&&(e=Tm(t,u,a,n)),rm(l),e}function rm(l){_.H=nf;var t=j!==null&&j.next!==null;if(pt=0,ul=j=D=null,uf=!1,Cn=0,Ea=null,t)throw Error(r(300));l===null||nl||(l=l.dependencies,l!==null&&Ie(l)&&(nl=!0))}function Tm(l,t,u,a){D=l;var n=0;do{if(Ta&&(Ea=null),Cn=0,Ta=!1,25<=n)throw Error(r(301));if(n+=1,ul=j=null,l.updateQueue!=null){var e=l.updateQueue;e.lastEffect=null,e.events=null,e.stores=null,e.memoCache!=null&&(e.memoCache.index=0)}_.H=Bg,e=t(u,a)}while(Ta);return e}function Cg(){var l=_.H,t=l.useState()[0];return t=typeof t.then=="function"?Kn(t):t,l=l.useState()[0],(j!==null?j.memoizedState:null)!==l&&(D.flags|=1024),t}function d0(){var l=af!==0;return af=0,l}function h0(l,t,u){t.updateQueue=l.updateQueue,t.flags&=-2053,l.lanes&=~u}function g0(l){if(uf){for(l=l.memoizedState;l!==null;){var t=l.queue;t!==null&&(t.pending=null),l=l.next}uf=!1}pt=0,ul=j=D=null,Ta=!1,Cn=af=0,Ea=null}function Al(){var l={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ul===null?D.memoizedState=ul=l:ul=ul.next=l,ul}function ll(){if(j===null){var l=D.alternate;l=l!==null?l.memoizedState:null}else l=j.next;var t=ul===null?D.memoizedState:ul.next;if(t!==null)ul=t,j=l;else{if(l===null)throw D.alternate===null?Error(r(467)):Error(r(310));j=l,l={memoizedState:j.memoizedState,baseState:j.baseState,baseQueue:j.baseQueue,queue:j.queue,next:null},ul===null?D.memoizedState=ul=l:ul=ul.next=l}return ul}function Df(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Kn(l){var t=Cn;return Cn+=1,Ea===null&&(Ea=[]),l=ym(Ea,l,t),t=D,(ul===null?t.memoizedState:ul.next)===null&&(t=t.alternate,_.H=t===null||t.memoizedState===null?Wm:Fm),l}function Uf(l){if(l!==null&&typeof l=="object"){if(typeof l.then=="function")return Kn(l);if(l.$$typeof===mh)return;if(l.$$typeof===st)return hl(l)}throw Error(r(438,String(l)))}function s0(l){var t=null,u=D.updateQueue;if(u!==null&&(t=u.memoCache),t==null){var a=D.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(t={data:a.data.map(function(n){return n.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),u===null&&(u=Df(),D.updateQueue=u),u.memoCache=t,u=t.data[t.index],u===void 0)for(u=t.data[t.index]=Array(l),a=0;a<l;a++)u[a]=vh;return t.index++,u}function qt(l,t){return typeof t=="function"?t(l):t}function He(l){var t=ll();return S0(t,j,l)}function S0(l,t,u){var a=l.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=u;var n=l.baseQueue,e=a.pending;if(e!==null){if(n!==null){var f=n.next;n.next=e.next,e.next=f}t.baseQueue=n=e,a.pending=null}if(e=l.baseState,n===null)l.memoizedState=e;else{t=n.next;var i=f=null,c=null,v=t,g=!1;do{var S=v.lane&-536870913;if(S!==v.lane?(Y&S)===S:(pt&S)===S){var m=v.revertLane;if(m===0)c!==null&&(c=c.next={lane:0,revertLane:0,gesture:null,action:v.action,hasEagerState:v.hasEagerState,eagerState:v.eagerState,next:null}),S===qu&&(g=!0);else if((pt&m)===m){v=v.next,m===qu&&(g=!0);continue}else S={lane:0,revertLane:v.revertLane,gesture:null,action:v.action,hasEagerState:v.hasEagerState,eagerState:v.eagerState,next:null},c===null?(i=c=S,f=e):c=c.next=S,D.lanes|=m,Su|=m;S=v.action,Bu&&u(e,S),e=v.hasEagerState?v.eagerState:u(e,S)}else m={lane:S,revertLane:v.revertLane,gesture:v.gesture,action:v.action,hasEagerState:v.hasEagerState,eagerState:v.eagerState,next:null},c===null?(i=c=m,f=e):c=c.next=m,D.lanes|=S,Su|=S;v=v.next}while(v!==null&&v!==t);if(c===null?f=e:c.next=i,!Vl(e,l.memoizedState)&&(nl=!0,g&&(u=Sa,u!==null)))throw u;l.memoizedState=e,l.baseState=f,l.baseQueue=c,a.lastRenderedState=e}return n===null&&(a.lanes=0),[l.memoizedState,a.dispatch]}function ri(l){var t=ll(),u=t.queue;if(u===null)throw Error(r(311));u.lastRenderedReducer=l;var a=u.dispatch,n=u.pending,e=t.memoizedState;if(n!==null){u.pending=null;var f=n=n.next;do e=l(e,f.action),f=f.next;while(f!==n);Vl(e,t.memoizedState)||(nl=!0),t.memoizedState=e,t.baseQueue===null&&(t.baseState=e),u.lastRenderedState=e}return[e,a]}function Em(l,t,u){var a=D,n=ll(),e=U;if(e){if(u===void 0)throw Error(r(407));u=u()}else u=t();var f=!Vl((j||n).memoizedState,u);if(f&&(n.memoizedState=u,nl=!0),n=n.queue,r0(Om.bind(null,a,n,l),[l]),l=n.getSnapshot!==t||f||ul!==null&&(ul.memoizedState.tag&1)!==0,Ma(l?9:8,{destroy:void 0},zm.bind(null,a,n,u,t),null),l){if(a.flags|=2048,V===null)throw Error(r(349));e||(pt&127)!==0||bm(a,t,u)}return u}function bm(l,t,u){l.flags|=16384,l={getSnapshot:t,value:u},t=D.updateQueue,t===null?(t=Df(),D.updateQueue=t,t.stores=[l]):(u=t.stores,u===null?t.stores=[l]:u.push(l))}function zm(l,t,u,a){t.value=u,t.getSnapshot=a,_m(t)&&Am(l)}function Om(l,t,u){return u(function(){_m(t)&&Am(l)})}function _m(l){var t=l.getSnapshot;l=l.value;try{var u=t();return!Vl(l,u)}catch{return!0}}function Am(l){var t=Vu(l,2);t!==null&&Hl(t,l,2)}function fc(l){var t=Al();if(typeof l=="function"){var u=l;if(l=u(),Bu){kt(!0);try{u()}finally{kt(!1)}}}return t.memoizedState=t.baseState=l,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:qt,lastRenderedState:l},t}function Nm(l,t,u,a){return l.baseState=u,S0(l,j,typeof a=="function"?a:qt)}function Hg(l,t,u,a,n){if(Hf(l))throw Error(r(485));if(l=t.action,l!==null){var e={payload:n,action:l,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(f){e.listeners.push(f)}};_.T!==null?u(!0):e.isTransition=!1,a(e),u=t.pending,u===null?(e.next=t.pending=e,Mm(t,e)):(e.next=u.next,t.pending=u.next=e)}}function Mm(l,t){var u=t.action,a=t.payload,n=l.state;if(t.isTransition){var e=_.T,f={};f.types=e!==null?e.types:null,_.T=f;try{var i=u(n,a),c=_.S;c!==null&&c(f,i),h1(l,t,i)}catch(v){ic(l,t,v)}finally{e!==null&&f.types!==null&&(e.types=f.types),_.T=e}}else try{e=u(n,a),h1(l,t,e)}catch(v){ic(l,t,v)}}function h1(l,t,u){u!==null&&typeof u=="object"&&typeof u.then=="function"?u.then(function(a){g1(l,t,a)},function(a){return ic(l,t,a)}):g1(l,t,u)}function g1(l,t,u){t.status="fulfilled",t.value=u,Dm(t),l.state=u,t=l.pending,t!==null&&(u=t.next,u===t?l.pending=null:(u=u.next,t.next=u,Mm(l,u)))}function ic(l,t,u){var a=l.pending;if(l.pending=null,a!==null){a=a.next;do t.status="rejected",t.reason=u,Dm(t),t=t.next;while(t!==a)}l.action=null}function Dm(l){l=l.listeners;for(var t=0;t<l.length;t++)(0,l[t])()}function Um(l,t){return t}function s1(l,t){if(U){var u=V.formState;if(u!==null){l:{var a=D;if(U){if(w){t:{for(var n=w,e=Il;n.nodeType!==8;){if(!e){n=null;break t}if(n=Pl(n.nextSibling),n===null){n=null;break t}}e=n.data,n=e==="F!"||e==="F"?n:null}if(n){w=Pl(n.nextSibling),a=n.data==="F!";break l}}hu(a)}a=!1}a&&(t=u[0])}}return u=Al(),u.memoizedState=u.baseState=t,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Um,lastRenderedState:t},u.queue=a,u=Km.bind(null,D,a),a.dispatch=u,a=fc(!1),e=z0.bind(null,D,!1,a.queue),a=Al(),n={state:t,dispatch:null,action:l,pending:null},a.queue=n,u=Hg.bind(null,D,n,e,u),n.dispatch=u,a.memoizedState=l,[t,u,!1]}function S1(l){var t=ll();return Cm(t,j,l)}function Cm(l,t,u){if(t=S0(l,t,Um)[0],l=He(qt)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var a=Kn(t)}catch(f){throw f===Xa?Mf:f}else a=t;t=ll();var n=t.queue,e=n.dispatch;return u!==t.memoizedState&&(D.flags|=2048,Ma(9,{destroy:void 0},Rg.bind(null,n,u),null)),[a,e,l]}function Rg(l,t){l.action=t}function r1(l){var t=ll(),u=j;if(u!==null)return Cm(t,u,l);ll(),t=t.memoizedState,u=ll();var a=u.queue.dispatch;return u.memoizedState=l,[t,a,!1]}function Ma(l,t,u,a){return l={tag:l,create:u,deps:a,inst:t,next:null},t=D.updateQueue,t===null&&(t=Df(),D.updateQueue=t),u=t.lastEffect,u===null?t.lastEffect=l.next=l:(a=u.next,u.next=l,l.next=a,t.lastEffect=l),l}function Hm(){return ll().memoizedState}function Re(l,t,u,a){var n=Al();D.flags|=l,n.memoizedState=Ma(1|t,{destroy:void 0},u,a===void 0?null:a)}function Cf(l,t,u,a){var n=ll();a=a===void 0?null:a;var e=n.memoizedState.inst;j!==null&&a!==null&&m0(a,j.memoizedState.deps)?n.memoizedState=Ma(t,e,u,a):(D.flags|=l,n.memoizedState=Ma(1|t,e,u,a))}function T1(l,t){Re(8390656,8,l,t)}function r0(l,t){Cf(2048,8,l,t)}function Yg(l){D.flags|=4;var t=D.updateQueue;if(t===null)t=Df(),D.updateQueue=t,t.events=[l];else{var u=t.events;u===null?t.events=[l]:u.push(l)}}function Rm(l){var t=ll().memoizedState;return Yg({ref:t,nextImpl:l}),function(){if((x&2)!==0)throw Error(r(440));return t.impl.apply(void 0,arguments)}}function Ym(l,t){return Cf(4,2,l,t)}function pm(l,t){return Cf(4,4,l,t)}function qm(l,t){if(typeof t=="function"){l=l();var u=t(l);return function(){typeof u=="function"?u():t(null)}}if(t!=null)return l=l(),t.current=l,function(){t.current=null}}function xm(l,t,u){u=u!=null?u.concat([l]):null,Cf(4,4,qm.bind(null,t,l),u)}function T0(){}function Bm(l,t){var u=ll();t=t===void 0?null:t;var a=u.memoizedState;return t!==null&&m0(t,a[1])?a[0]:(u.memoizedState=[l,t],l)}function Gm(l,t){var u=ll();t=t===void 0?null:t;var a=u.memoizedState;if(t!==null&&m0(t,a[1]))return a[0];if(a=l(),Bu){kt(!0);try{l()}finally{kt(!1)}}return u.memoizedState=[a,t],a}function E0(l,t,u){return u===void 0||(pt&1073741824)!==0&&(Y&261930)===0?l.memoizedState=t:(l.memoizedState=u,l=Cy(),D.lanes|=l,Su|=l,u)}function Xm(l,t,u,a){return Vl(u,t)?u:gu.current!==null?(l=E0(l,u,a),Vl(l,t)||(nl=!0),l):(pt&106)===0||(pt&1073741824)!==0&&(Y&261930)===0?(nl=!0,l.memoizedState=u):(l=Cy(),D.lanes|=l,Su|=l,t)}function Qm(l,t,u,a,n){var e=B.p;B.p=e!==0&&8>e?e:8;var f=_.T,i={};i.types=f!==null?f.types:null,_.T=i,z0(l,!1,t,u);try{var c=n(),v=_.S;if(v!==null&&v(i,c),c!==null&&typeof c=="object"&&typeof c.then=="function"){var g=Dg(c,a);sn(l,t,g,jl(l))}else sn(l,t,a,jl(l))}catch(S){sn(l,t,{then:function(){},status:"rejected",reason:S},jl())}finally{B.p=e,f!==null&&i.types!==null&&(f.types=i.types),_.T=f}}function pg(){}function cc(l,t,u,a){if(l.tag!==5)throw Error(r(476));var n=Zm(l).queue;Qm(l,n,t,Mu,u===null?pg:function(){return jm(l),u(a)})}function Zm(l){var t=l.memoizedState;if(t!==null)return t;t={memoizedState:Mu,baseState:Mu,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:qt,lastRenderedState:Mu},next:null};var u={};return t.next={memoizedState:u,baseState:u,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:qt,lastRenderedState:u},next:null},l.memoizedState=t,l=l.alternate,l!==null&&(l.memoizedState=t),t}function jm(l){var t=Zm(l);t.next===null&&(t=l.alternate.memoizedState),sn(l,t.next.queue,{},jl())}function b0(){return hl(pa)}function Vm(){return ll().memoizedState}function Lm(){return ll().memoizedState}function qg(l){for(var t=l.return;t!==null;){switch(t.tag){case 24:case 3:var u=jl();l=eu(u);var a=fu(t,l,u);a!==null&&(Hl(a,t,u),dn(a,t,u)),t={cache:e0()},l.payload=t;return}t=t.return}}function xg(l,t,u){var a=jl();u={lane:a,revertLane:0,gesture:null,action:u,hasEagerState:!1,eagerState:null,next:null},Hf(l)?Jm(t,u):(u=u0(l,t,u,a),u!==null&&(Hl(u,l,a),wm(u,t,a)))}function Km(l,t,u){var a=jl();sn(l,t,u,a)}function sn(l,t,u,a){var n={lane:a,revertLane:0,gesture:null,action:u,hasEagerState:!1,eagerState:null,next:null};if(Hf(l))Jm(t,n);else{var e=l.alternate;if(l.lanes===0&&(e===null||e.lanes===0)&&(e=t.lastRenderedReducer,e!==null))try{var f=t.lastRenderedState,i=e(f,u);if(n.hasEagerState=!0,n.eagerState=i,Vl(i,f))return Af(l,t,n,0),V===null&&_f(),!1}catch{}finally{}if(u=u0(l,t,n,a),u!==null)return Hl(u,l,a),wm(u,t,a),!0}return!1}function z0(l,t,u,a){if(a={lane:2,revertLane:Y0(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Hf(l)){if(t)throw Error(r(479))}else t=u0(l,u,a,2),t!==null&&Hl(t,l,2)}function Hf(l){var t=l.alternate;return l===D||t!==null&&t===D}function Jm(l,t){Ta=uf=!0;var u=l.pending;u===null?t.next=t:(t.next=u.next,u.next=t),l.pending=t}function wm(l,t,u){if((u&4194048)!==0){var a=t.lanes;a&=l.pendingLanes,u|=a,t.lanes=u,Hv(l,u)}}var nf={readContext:hl,use:Uf,useCallback:I,useContext:I,useEffect:I,useImperativeHandle:I,useLayoutEffect:I,useInsertionEffect:I,useMemo:I,useReducer:I,useRef:I,useState:I,useDebugValue:I,useDeferredValue:I,useTransition:I,useSyncExternalStore:I,useId:I,useHostTransitionStatus:I,useFormState:I,useActionState:I,useOptimistic:I,useMemoCache:I,useCacheRefresh:I,useEffectEvent:I},Wm={readContext:hl,use:Uf,useCallback:function(l,t){return Al().memoizedState=[l,t===void 0?null:t],l},useContext:hl,useEffect:T1,useImperativeHandle:function(l,t,u){u=u!=null?u.concat([l]):null,Re(4194308,4,qm.bind(null,t,l),u)},useLayoutEffect:function(l,t){return Re(4194308,4,l,t)},useInsertionEffect:function(l,t){Re(4,2,l,t)},useMemo:function(l,t){var u=Al();t=t===void 0?null:t;var a=l();if(Bu){kt(!0);try{l()}finally{kt(!1)}}return u.memoizedState=[a,t],a},useReducer:function(l,t,u){var a=Al();if(u!==void 0){var n=u(t);if(Bu){kt(!0);try{u(t)}finally{kt(!1)}}}else n=t;return a.memoizedState=a.baseState=n,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:l,lastRenderedState:n},a.queue=l,l=l.dispatch=xg.bind(null,D,l),[a.memoizedState,l]},useRef:function(l){var t=Al();return l={current:l},t.memoizedState=l},useState:function(l){l=fc(l);var t=l.queue,u=Km.bind(null,D,t);return t.dispatch=u,[l.memoizedState,u]},useDebugValue:T0,useDeferredValue:function(l,t){var u=Al();return E0(u,l,t)},useTransition:function(){var l=fc(!1);return l=Qm.bind(null,D,l.queue,!0,!1),Al().memoizedState=l,[!1,l]},useSyncExternalStore:function(l,t,u){var a=D,n=Al();if(U){if(u===void 0)throw Error(r(407));u=u()}else{if(u=t(),V===null)throw Error(r(349));(Y&127)!==0||bm(a,t,u)}n.memoizedState=u;var e={value:u,getSnapshot:t};return n.queue=e,T1(Om.bind(null,a,e,l),[l]),a.flags|=2048,Ma(9,{destroy:void 0},zm.bind(null,a,e,u,t),null),u},useId:function(){var l=Al(),t=V.identifierPrefix;if(U){var u=Tt,a=rt;u=(a&~(1<<32-Zl(a)-1)).toString(32)+u,t="_"+t+"R_"+u,u=af++,0<u&&(t+="H"+u.toString(32)),t+="_"}else u=Ug++,t="_"+t+"r_"+u.toString(32)+"_";return l.memoizedState=t},useHostTransitionStatus:b0,useFormState:s1,useActionState:s1,useOptimistic:function(l){var t=Al();t.memoizedState=t.baseState=l;var u={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=u,t=z0.bind(null,D,!0,u),u.dispatch=t,[l,t]},useMemoCache:s0,useCacheRefresh:function(){return Al().memoizedState=qg.bind(null,D)},useEffectEvent:function(l){var t=Al(),u={impl:l};return t.memoizedState=u,function(){if((x&2)!==0)throw Error(r(440));return u.impl.apply(void 0,arguments)}}},Fm={readContext:hl,use:Uf,useCallback:Bm,useContext:hl,useEffect:r0,useImperativeHandle:xm,useInsertionEffect:Ym,useLayoutEffect:pm,useMemo:Gm,useReducer:He,useRef:Hm,useState:function(){return He(qt)},useDebugValue:T0,useDeferredValue:function(l,t){var u=ll();return Xm(u,j.memoizedState,l,t)},useTransition:function(){var l=He(qt)[0],t=ll().memoizedState;return[typeof l=="boolean"?l:Kn(l),t]},useSyncExternalStore:Em,useId:Vm,useHostTransitionStatus:b0,useFormState:S1,useActionState:S1,useOptimistic:function(l,t){var u=ll();return Nm(u,j,l,t)},useMemoCache:s0,useCacheRefresh:Lm,useEffectEvent:Rm},Bg={readContext:hl,use:Uf,useCallback:Bm,useContext:hl,useEffect:r0,useImperativeHandle:xm,useInsertionEffect:Ym,useLayoutEffect:pm,useMemo:Gm,useReducer:ri,useRef:Hm,useState:function(){return ri(qt)},useDebugValue:T0,useDeferredValue:function(l,t){var u=ll();return j===null?E0(u,l,t):Xm(u,j.memoizedState,l,t)},useTransition:function(){var l=ri(qt)[0],t=ll().memoizedState;return[typeof l=="boolean"?l:Kn(l),t]},useSyncExternalStore:Em,useId:Vm,useHostTransitionStatus:b0,useFormState:r1,useActionState:r1,useOptimistic:function(l,t){var u=ll();return j!==null?Nm(u,j,l,t):(u.baseState=l,[l,u.queue.dispatch])},useMemoCache:s0,useCacheRefresh:Lm,useEffectEvent:Rm};function Ti(l,t,u,a){t=l.memoizedState,u=u(a,t),u=u==null?t:L({},t,u),l.memoizedState=u,l.lanes===0&&(l.updateQueue.baseState=u)}var oc={enqueueSetState:function(l,t,u){l=l._reactInternals;var a=jl(),n=eu(a);n.payload=t,u!=null&&(n.callback=u),t=fu(l,n,a),t!==null&&(Hl(t,l,a),dn(t,l,a))},enqueueReplaceState:function(l,t,u){l=l._reactInternals;var a=jl(),n=eu(a);n.tag=1,n.payload=t,u!=null&&(n.callback=u),t=fu(l,n,a),t!==null&&(Hl(t,l,a),dn(t,l,a))},enqueueForceUpdate:function(l,t){l=l._reactInternals;var u=jl(),a=eu(u);a.tag=2,t!=null&&(a.callback=t),t=fu(l,a,u),t!==null&&(Hl(t,l,u),dn(t,l,u))}};function E1(l,t,u,a,n,e,f){return l=l.stateNode,typeof l.shouldComponentUpdate=="function"?l.shouldComponentUpdate(a,e,f):t.prototype&&t.prototype.isPureReactComponent?!An(u,a)||!An(n,e):!0}function b1(l,t,u,a){l=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(u,a),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(u,a),t.state!==l&&oc.enqueueReplaceState(t,t.state,null)}function Gu(l,t){var u=t;if("ref"in t){u={};for(var a in t)a!=="ref"&&(u[a]=t[a])}if(l=l.defaultProps){u===t&&(u=L({},u));for(var n in l)u[n]===void 0&&(u[n]=l[n])}return u}function $m(l){We(l)}function km(l){console.error(l)}function Im(l){We(l)}function ef(l,t){try{var u=l.onUncaughtError;u(t.value,{componentStack:t.stack})}catch(a){setTimeout(function(){throw a})}}function z1(l,t,u){try{var a=l.onCaughtError;a(u.value,{componentStack:u.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(n){setTimeout(function(){throw n})}}function vc(l,t,u){return u=eu(u),u.tag=3,u.payload={element:null},u.callback=function(){ef(l,t)},u}function Pm(l){return l=eu(l),l.tag=3,l}function ly(l,t,u,a){var n=u.type.getDerivedStateFromError;if(typeof n=="function"){var e=a.value;l.payload=function(){return n(e)},l.callback=function(){z1(t,u,a)}}var f=u.stateNode;f!==null&&typeof f.componentDidCatch=="function"&&(l.callback=function(){z1(t,u,a),typeof n!="function"&&(ou===null?ou=new Set([this]):ou.add(this));var i=a.stack;this.componentDidCatch(a.value,{componentStack:i!==null?i:""})})}function Gg(l,t,u,a,n){if(u.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(t=u.alternate,t!==null&&Yu(t,u,n,!0),u=rl.current,u!==null){switch(u.tag){case 31:case 13:case 19:return bl===null?hf():u.alternate===null&&P===0&&(P=3),u.flags&=-257,u.flags|=65536,u.lanes=n,a===Pe?u.flags|=16384:(t=u.updateQueue,t===null?u.updateQueue=new Set([a]):t.add(a),Ni(l,a,n)),!1;case 22:return u.flags|=65536,a===Pe?u.flags|=16384:(t=u.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([a])},u.updateQueue=t):(u=t.retryQueue,u===null?t.retryQueue=new Set([a]):u.add(a)),Ni(l,a,n)),!1}throw Error(r(435,u.tag))}return Ni(l,a,n),hf(),!1}if(U)return t=rl.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=n,a!==Ii&&(l=Error(r(422),{cause:a}),Mn(kl(l,u)))):(a!==Ii&&(t=Error(r(423),{cause:a}),Mn(kl(t,u))),l=l.current.alternate,l.flags|=65536,n&=-n,l.lanes|=n,a=kl(a,u),n=vc(l.stateNode,a,n),Si(l,n),P!==4&&(P=2)),!1;var e=Error(r(520),{cause:a});if(e=kl(e,u),En===null?En=[e]:En.push(e),P!==4&&(P=2),t===null)return!0;a=kl(a,u),u=t;do{switch(u.tag){case 3:return u.flags|=65536,l=n&-n,u.lanes|=l,l=vc(u.stateNode,a,l),Si(u,l),!1;case 1:if(t=u.type,e=u.stateNode,(u.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||e!==null&&typeof e.componentDidCatch=="function"&&(ou===null||!ou.has(e))))return u.flags|=65536,n&=-n,u.lanes|=n,n=Pm(n),ly(n,l,u,a),Si(u,n),!1;break;case 22:if(u.memoizedState!==null)return u.flags|=65536,!1}u=u.return}while(u!==null);return!1}var O0=Error(r(461)),nl=!1;function el(l,t,u,a){t.child=l===null?hm(t,null,u,a):xu(t,l.child,u,a)}function O1(l,t,u,a,n){u=u.render;var e=t.ref;if("ref"in a){var f={};for(var i in a)i!=="ref"&&(f[i]=a[i])}else f=a;return pu(t),a=y0(l,t,u,f,e,n),i=d0(),l!==null&&!nl?(h0(l,t,n),xt(l,t,n)):(U&&i&&Nf(t),t.flags|=1,el(l,t,a,n),t.child)}function _1(l,t,u,a,n){if(l===null){var e=u.type;return typeof e=="function"&&!a0(e)&&e.defaultProps===void 0&&u.compare===null?(t.tag=15,t.type=e,ty(l,t,e,a,n)):(l=De(u.type,null,a,t,t.mode,n),l.ref=t.ref,l.return=t,t.child=l)}if(e=l.child,!A0(l,n)){var f=e.memoizedProps;if(u=u.compare,u=u!==null?u:An,u(f,a)&&l.ref===t.ref)return xt(l,t,n)}return t.flags|=1,l=Ct(e,a),l.ref=t.ref,l.return=t,t.child=l}function ty(l,t,u,a,n){if(l!==null){var e=l.memoizedProps;if(An(e,a)&&l.ref===t.ref)if(nl=!1,t.pendingProps=a=e,A0(l,n))(l.flags&131072)!==0&&(nl=!0);else return t.lanes=l.lanes,xt(l,t,n)}return mc(l,t,u,a,n)}function uy(l,t,u,a){var n=a.children,e=l!==null?l.memoizedState:null;if(l===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((t.flags&128)!==0){if(e=e!==null?e.baseLanes|u:u,l!==null){for(a=t.child=l.child,n=0;a!==null;)n=n|a.lanes|a.childLanes,a=a.sibling;a=n&~e}else a=0,t.child=null;return A1(l,t,e,u,a)}if((u&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},l!==null&&Ce(t,e!==null?e.cachePool:null),e!==null?d1(t,e):nc(),Sm(t);else return a=t.lanes=536870912,A1(l,t,e!==null?e.baseLanes|u:u,u,a)}else e!==null?(Ce(t,e.cachePool),d1(t,e),cu(),t.memoizedState=null):(l!==null&&Ce(t,null),nc(),cu());return el(l,t,n,u),t.child}function Sn(l,t){return l!==null&&l.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function A1(l,t,u,a,n){var e=f0();return e=e===null?null:{parent:al._currentValue,pool:e},t.memoizedState={baseLanes:u,cachePool:e},l!==null&&Ce(t,null),nc(),Sm(t),l!==null&&Yu(l,t,a,!0),t.childLanes=n,null}function Ye(l,t){return t=Rf({mode:t.mode,children:t.children},l.mode),t.ref=l.ref,l.child=t,t.return=l,t}function N1(l,t,u){return xu(t,l.child,null,u),l=Ye(t,t.pendingProps),l.flags|=2,xl(t),t.memoizedState=null,l}function Xg(l,t,u){var a=t.pendingProps,n=(t.flags&128)!==0;if(t.flags&=-129,l===null){if(U){if(a.mode==="hidden")return l=Ye(t,a),t.lanes=536870912,l.memoizedState={baseLanes:0,cachePool:null},Sn(null,l);if(ec(t),(l=w)?(l=ud(l,Il),l=l!==null&&l.data==="&"?l:null,l!==null&&(t.memoizedState={dehydrated:l,treeContext:du!==null?{id:rt,overflow:Tt}:null,retryLane:536870912,hydrationErrors:null},u=im(l),u.return=t,t.child=u,ml=t,w=null)):l=null,l===null)throw hu(t);return t.lanes=536870912,null}return Ye(t,a)}var e=l.memoizedState;if(e!==null){var f=e.dehydrated;if(ec(t),n)if(t.flags&256)t.flags&=-257,t=N1(l,t,u);else if(t.memoizedState!==null)t.child=l.child,t.flags|=128,t=null;else throw Error(r(558));else if(nl||Yu(l,t,u,!1),n=(u&l.childLanes)!==0,nl||n){if(gu.current===null){if(a=V,a!==null&&(f=Rv(a,u),f!==0&&f!==e.retryLane))throw e.retryLane=f,Vu(l,f),Hl(a,l,f),O0;hf()}t=N1(l,t,u)}else l=e.treeContext,w=Pl(f.nextSibling),ml=t,U=!0,nu=null,Il=!1,l!==null&&om(t,l),t=Ye(t,a),t.flags|=134221824;return t}return l=Ct(l.child,{mode:a.mode,children:a.children}),l.ref=t.ref,t.child=l,l.return=t,l}function Pu(l,t){var u=t.ref;if(u===null)l!==null&&l.ref!==null&&(t.flags|=4194816);else{if(typeof u!="function"&&typeof u!="object")throw Error(r(284));(l===null||l.ref!==u)&&(t.flags|=4194816)}}function mc(l,t,u,a,n){return pu(t),u=y0(l,t,u,a,void 0,n),a=d0(),l!==null&&!nl?(h0(l,t,n),xt(l,t,n)):(U&&a&&Nf(t),t.flags|=1,el(l,t,u,n),t.child)}function M1(l,t,u,a,n,e){return pu(t),t.updateQueue=null,u=Tm(t,a,u,n),rm(l),a=d0(),l!==null&&!nl?(h0(l,t,e),xt(l,t,e)):(U&&a&&Nf(t),t.flags|=1,el(l,t,u,e),t.child)}function D1(l,t,u,a,n){if(pu(t),t.stateNode===null){var e=va,f=u.contextType;typeof f=="object"&&f!==null&&(e=hl(f)),e=new u(a,e),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=oc,t.stateNode=e,e._reactInternals=t,e=t.stateNode,e.props=a,e.state=t.memoizedState,e.refs={},c0(t),f=u.contextType,e.context=typeof f=="object"&&f!==null?hl(f):va,e.state=t.memoizedState,f=u.getDerivedStateFromProps,typeof f=="function"&&(Ti(t,u,f,a),e.state=t.memoizedState),typeof u.getDerivedStateFromProps=="function"||typeof e.getSnapshotBeforeUpdate=="function"||typeof e.UNSAFE_componentWillMount!="function"&&typeof e.componentWillMount!="function"||(f=e.state,typeof e.componentWillMount=="function"&&e.componentWillMount(),typeof e.UNSAFE_componentWillMount=="function"&&e.UNSAFE_componentWillMount(),f!==e.state&&oc.enqueueReplaceState(e,e.state,null),gn(t,a,e,n),hn(),e.state=t.memoizedState),typeof e.componentDidMount=="function"&&(t.flags|=4194308),a=!0}else if(l===null){e=t.stateNode;var i=t.memoizedProps,c=Gu(u,i);e.props=c;var v=e.context,g=u.contextType;f=va,typeof g=="object"&&g!==null&&(f=hl(g));var S=u.getDerivedStateFromProps;g=typeof S=="function"||typeof e.getSnapshotBeforeUpdate=="function",i=t.pendingProps!==i,g||typeof e.UNSAFE_componentWillReceiveProps!="function"&&typeof e.componentWillReceiveProps!="function"||(i||v!==f)&&b1(t,e,a,f),Ft=!1;var m=t.memoizedState;e.state=m,gn(t,a,e,n),hn(),v=t.memoizedState,i||m!==v||Ft?(typeof S=="function"&&(Ti(t,u,S,a),v=t.memoizedState),(c=Ft||E1(t,u,c,a,m,v,f))?(g||typeof e.UNSAFE_componentWillMount!="function"&&typeof e.componentWillMount!="function"||(typeof e.componentWillMount=="function"&&e.componentWillMount(),typeof e.UNSAFE_componentWillMount=="function"&&e.UNSAFE_componentWillMount()),typeof e.componentDidMount=="function"&&(t.flags|=4194308)):(typeof e.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=a,t.memoizedState=v),e.props=a,e.state=v,e.context=f,a=c):(typeof e.componentDidMount=="function"&&(t.flags|=4194308),a=!1)}else{e=t.stateNode,uc(l,t),f=t.memoizedProps,g=Gu(u,f),e.props=g,S=t.pendingProps,m=e.context,v=u.contextType,c=va,typeof v=="object"&&v!==null&&(c=hl(v)),i=u.getDerivedStateFromProps,(v=typeof i=="function"||typeof e.getSnapshotBeforeUpdate=="function")||typeof e.UNSAFE_componentWillReceiveProps!="function"&&typeof e.componentWillReceiveProps!="function"||(f!==S||m!==c)&&b1(t,e,a,c),Ft=!1,m=t.memoizedState,e.state=m,gn(t,a,e,n),hn();var h=t.memoizedState;f!==S||m!==h||Ft||l!==null&&l.dependencies!==null&&Ie(l.dependencies)?(typeof i=="function"&&(Ti(t,u,i,a),h=t.memoizedState),(g=Ft||E1(t,u,g,a,m,h,c)||l!==null&&l.dependencies!==null&&Ie(l.dependencies))?(v||typeof e.UNSAFE_componentWillUpdate!="function"&&typeof e.componentWillUpdate!="function"||(typeof e.componentWillUpdate=="function"&&e.componentWillUpdate(a,h,c),typeof e.UNSAFE_componentWillUpdate=="function"&&e.UNSAFE_componentWillUpdate(a,h,c)),typeof e.componentDidUpdate=="function"&&(t.flags|=4),typeof e.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof e.componentDidUpdate!="function"||f===l.memoizedProps&&m===l.memoizedState||(t.flags|=4),typeof e.getSnapshotBeforeUpdate!="function"||f===l.memoizedProps&&m===l.memoizedState||(t.flags|=1024),t.memoizedProps=a,t.memoizedState=h),e.props=a,e.state=h,e.context=c,a=g):(typeof e.componentDidUpdate!="function"||f===l.memoizedProps&&m===l.memoizedState||(t.flags|=4),typeof e.getSnapshotBeforeUpdate!="function"||f===l.memoizedProps&&m===l.memoizedState||(t.flags|=1024),a=!1)}return e=a,Pu(l,t),a=(t.flags&128)!==0,e||a?(e=t.stateNode,u=a&&typeof u.getDerivedStateFromError!="function"?null:e.render(),t.flags|=1,l!==null&&a?(t.child=xu(t,l.child,null,n),t.child=xu(t,null,u,n)):el(l,t,u,n),t.memoizedState=e.state,l=t.child):l=xt(l,t,n),l}function U1(l,t,u,a){return Ru(),t.flags|=256,el(l,t,u,a),t.child}var yc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function dc(l){return{baseLanes:l,cachePool:mm()}}function hc(l,t,u){return l=l!==null?l.childLanes&~u:0,t&&(l|=Gl),l}function ay(l,t,u){var a=t.pendingProps,n=!1,e=(t.flags&128)!==0,f;if((f=e)||(f=l!==null&&l.memoizedState===null?!1:(sl.current&2)!==0),f&&(n=!0,t.flags&=-129),f=(t.flags&32)!==0,t.flags&=-33,l===null){if(U){if(n?iu(t):cu(),(l=w)?(l=ud(l,Il),l=l!==null&&l.data!=="&"?l:null,l!==null&&(t.memoizedState={dehydrated:l,treeContext:du!==null?{id:rt,overflow:Tt}:null,retryLane:536870912,hydrationErrors:null},u=im(l),u.return=t,t.child=u,ml=t,w=null)):l=null,l===null)throw hu(t);return B0(l)?t.lanes=32:t.lanes=536870912,null}return e=a.children,a=a.fallback,n?(cu(),n=t.mode,e=Rf({mode:"hidden",children:e},n),a=Du(a,n,u,null),e.return=t,a.return=t,e.sibling=a,t.child=e,a=t.child,a.memoizedState=dc(u),a.childLanes=hc(l,f,u),t.memoizedState=yc,Sn(null,a)):(iu(t),_0(t,e))}var i=l.memoizedState;if(i!==null){var c=i.dehydrated;if(c!==null)return Qg(l,t,e,f,a,c,i,u)}return n?(cu(),n=a.fallback,e=t.mode,i=l.child,c=i.sibling,a=Ct(i,{mode:"hidden",children:a.children}),a.subtreeFlags=i.subtreeFlags&1206910976,c!==null?n=Ct(c,n):(n=Du(n,e,u,null),n.flags|=2),n.return=t,a.return=t,a.sibling=n,t.child=a,Sn(null,a),a=t.child,n=l.child.memoizedState,n===null?n=dc(u):(e=n.cachePool,e!==null?(i=al._currentValue,e=e.parent!==i?{parent:i,pool:i}:e):e=mm(),n={baseLanes:n.baseLanes|u,cachePool:e}),a.memoizedState=n,a.childLanes=hc(l,f,u),t.memoizedState=yc,Sn(l.child,a)):(iu(t),u=l.child,l=u.sibling,u=Ct(u,{mode:"visible",children:a.children}),u.return=t,u.sibling=null,l!==null&&(f=t.deletions,f===null?(t.deletions=[l],t.flags|=16):f.push(l)),t.child=u,t.memoizedState=null,u)}function _0(l,t){return t=Rf({mode:"visible",children:t},l.mode),t.return=l,l.child=t}function Rf(l,t){return l=Cl(22,l,null,t),l.lanes=0,l}function he(l,t,u){return xu(t,l.child,null,u),l=_0(t,t.pendingProps.children),l.flags|=2,t.memoizedState=null,l}function Qg(l,t,u,a,n,e,f,i){if(u)return t.flags&256?(iu(t),t.flags&=-257,he(l,t,i)):t.memoizedState!==null?(cu(),t.child=l.child,t.flags|=128,null):(cu(),e=n.fallback,f=t.mode,n=Rf({mode:"visible",children:n.children},f),e=Du(e,f,i,null),e.flags|=2,n.return=t,e.return=t,n.sibling=e,t.child=n,xu(t,l.child,null,i),n=t.child,n.memoizedState=dc(i),n.childLanes=hc(l,a,i),t.memoizedState=yc,Sn(null,n));if(iu(t),B0(e)){if(a=e.nextSibling&&e.nextSibling.dataset,a)var c=a.dgst;return a=c,a!==""&&(n=Error(r(419)),n.stack="",n.digest=a,Mn({value:n,source:null,stack:null})),he(l,t,i)}if(nl||Yu(l,t,i,!1),a=(i&l.childLanes)!==0,nl||a){if(gu.current!==null)return he(l,t,i);if(a=V,a!==null&&(n=Rv(a,i),n!==0&&n!==f.retryLane))throw f.retryLane=n,Vu(l,n),Hl(a,l,n),O0;return Xc(e)||hf(),he(l,t,i)}return Xc(e)?(t.flags|=192,t.child=l.child,null):(l=f.treeContext,w=Pl(e.nextSibling),ml=t,U=!0,nu=null,Il=!1,l!==null&&om(t,l),t=_0(t,n.children),t.flags|=134221824,t)}function C1(l,t,u){l.lanes|=t;var a=l.alternate;a!==null&&(a.lanes|=t),Ue(l.return,t,u)}function H1(l){for(var t=null;l!==null;){var u=l.alternate;u!==null&&tf(u)===null&&(t=l),l=l.sibling}return t}function ge(l,t,u,a,n,e){var f=l.memoizedState;f===null?l.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:a,tail:u,tailMode:n,treeForkCount:e}:(f.isBackwards=t,f.rendering=null,f.renderingStartTime=0,f.last=a,f.tail=u,f.tailMode=n,f.treeForkCount=e)}function Ei(l){var t=l.child;for(l.child=null;t!==null;){var u=t.sibling;t.sibling=l.child,l.child=t,t=u}}function gc(l,t,u){var a=t.pendingProps,n=a.revealOrder,e=a.tail;a=a.children;var f=sl.current;if(t.flags&128)return Un(t,f),null;var i=(f&2)!==0;if(i?(f=f&1|2,t.flags|=128):f&=1,Un(t,f),n==="backwards"&&l!==null?(Ei(l),el(l,t,a,u),Ei(l)):el(l,t,a,u),a=U?Nn:0,!i&&l!==null&&(l.flags&128)!==0)l:for(l=t.child;l!==null;){if(l.tag===13)l.memoizedState!==null&&C1(l,u,t);else if(l.tag===19)C1(l,u,t);else if(l.child!==null){l.child.return=l,l=l.child;continue}if(l===t)break l;for(;l.sibling===null;){if(l.return===null||l.return===t)break l;l=l.return}l.sibling.return=l.return,l=l.sibling}switch(n){case"backwards":u=H1(t.child),u===null?(n=t.child,t.child=null):(n=u.sibling,u.sibling=null,Ei(t)),ge(t,!0,n,null,e,a);break;case"unstable_legacy-backwards":for(u=null,n=t.child,t.child=null;n!==null;){if(l=n.alternate,l!==null&&tf(l)===null){t.child=n;break}l=n.sibling,n.sibling=u,u=n,n=l}ge(t,!0,u,null,e,a);break;case"together":ge(t,!1,null,null,void 0,a);break;case"independent":t.memoizedState=null;break;default:u=H1(t.child),u===null?(n=t.child,t.child=null):(n=u.sibling,u.sibling=null),ge(t,!1,n,u,e,a)}return t.child}function R1(l,t,u){var a=t.pendingProps;return Pt(t,t.type,a.value),el(l,t,a.children,u),t.child}function xt(l,t,u){if(l!==null&&(t.dependencies=l.dependencies),Su|=t.lanes,(u&t.childLanes)===0)if(l!==null){if(Yu(l,t,u,!1),(u&t.childLanes)===0)return null}else return null;if(l!==null&&t.child!==l.child)throw Error(r(153));if(t.child!==null){for(l=t.child,u=Ct(l,l.pendingProps),t.child=u,u.return=t;l.sibling!==null;)l=l.sibling,u=u.sibling=Ct(l,l.pendingProps),u.return=t;u.sibling=null}return t.child}function A0(l,t){return(l.lanes&t)!==0?!0:(l=l.dependencies,!!(l!==null&&Ie(l)))}function Zg(l,t,u){switch(t.tag){case 3:Le(t,t.stateNode.containerInfo),Pt(t,al,l.memoizedState.cache),Ru();break;case 27:case 5:ji(t);break;case 4:Le(t,t.stateNode.containerInfo);break;case 10:Pt(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,ec(t),null;break;case 13:var a=t.memoizedState;if(a!==null){if(a.dehydrated!==null)return iu(t),t.flags|=128,null;a=Yu(l,t,u,!1);var n=t.child.childLanes;return a||(u&n)!==0?ay(l,t,u):(iu(t),l=xt(l,t,u),l!==null?l.sibling:null)}iu(t);break;case 19:if(t.flags&128)return gc(l,t,u);if(n=(l.flags&128)!==0,a=(u&t.childLanes)!==0,a||(Yu(l,t,u,!1),a=(u&t.childLanes)!==0),n){if(a)return gc(l,t,u);t.flags|=128}if(n=t.memoizedState,n!==null&&(n.rendering=null,n.tail=null,n.lastEffect=null),Un(t,sl.current),a)break;return null;case 22:return t.lanes=0,uy(l,t,u,t.pendingProps);case 24:Pt(t,al,l.memoizedState.cache)}return xt(l,t,u)}function ny(l,t,u){if(l!==null)if(l.memoizedProps!==t.pendingProps)nl=!0;else{if(!A0(l,u)&&(t.flags&128)===0)return nl=!1,Zg(l,t,u);nl=(l.flags&131072)!==0}else nl=!1,U&&(t.flags&1048576)!==0&&cm(t,Nn,t.index);switch(t.lanes=0,t.tag){case 16:l:{var a=t.pendingProps;if(l=Ou(t.elementType),t.type=l,typeof l=="function")a0(l)?(a=Gu(l,a),t.tag=1,t=D1(null,t,l,a,u)):(t.tag=0,t=mc(null,t,l,a,u));else{if(l!=null){var n=l.$$typeof;if(n===Lc){t.tag=11,t=O1(null,t,l,a,u);break l}else if(n===Kc){t.tag=14,t=_1(null,t,l,a,u);break l}else if(n===st){t.tag=10,t.type=l,t=R1(null,t,u);break l}}throw t=Qi(l)||l,Error(r(306,t,""))}}return t;case 0:return mc(l,t,t.type,t.pendingProps,u);case 1:return a=t.type,n=Gu(a,t.pendingProps),D1(l,t,a,n,u);case 3:l:{if(Le(t,t.stateNode.containerInfo),l===null)throw Error(r(387));a=t.pendingProps;var e=t.memoizedState;n=e.element,uc(l,t),gn(t,a,null,u);var f=t.memoizedState;if(a=f.cache,Pt(t,al,a),a!==e.cache&&lc(t,[al],u,!0),hn(),a=f.element,e.isDehydrated)if(e={element:a,isDehydrated:!1,cache:f.cache},t.updateQueue.baseState=e,t.memoizedState=e,t.flags&256){t=U1(l,t,a,u);break l}else if(a!==n){n=kl(Error(r(424)),t),Mn(n),t=U1(l,t,a,u);break l}else{switch(l=t.stateNode.containerInfo,l.nodeType){case 9:l=l.body;break;default:l=l.nodeName==="HTML"?l.ownerDocument.body:l}for(w=Pl(l.firstChild),ml=t,U=!0,nu=null,Il=!0,u=hm(t,null,a,u),t.child=u;u;)u.flags=u.flags&-3|134221824,u=u.sibling}else{if(Ru(),a===n){t=xt(l,t,u);break l}el(l,t,a,u)}t=t.child}return t;case 26:return Pu(l,t),l===null?(u=ev(t.type,null,t.pendingProps,null))?t.memoizedState=u:U||(t.stateNode=wy(t.type,t.pendingProps,au.current,t)):t.memoizedState=ev(t.type,l.memoizedProps,t.pendingProps,l.memoizedState),null;case 27:return ji(t),l===null&&U&&(a=t.stateNode=ad(t.type,t.pendingProps,au.current),ml=t,Il=!0,n=w,Tu(t.type)?(Qc=n,w=Pl(a.firstChild)):w=n),el(l,t,t.pendingProps.children,u),Pu(l,t),l===null&&(t.flags|=4194304),t.child;case 5:return l===null&&U&&((n=a=w)&&(a=Ys(a,t.type,t.pendingProps,Il),a!==null?(t.stateNode=a,ml=t,w=Pl(a.firstChild),Il=!1,n=!0):n=!1),n||hu(t)),ji(t),n=t.type,e=t.pendingProps,f=l!==null?l.memoizedProps:null,a=e.children,xc(n,e)?a=null:f!==null&&xc(n,f)&&(t.flags|=32),t.memoizedState!==null&&(n=y0(l,t,Cg,null,null,u),pa._currentValue=n),Pu(l,t),el(l,t,a,u),t.child;case 6:return l===null&&U&&((l=u=w)&&(u=ps(u,t.pendingProps,Il),u!==null?(t.stateNode=u,ml=t,w=null,l=!0):l=!1),l||hu(t)),null;case 13:return ay(l,t,u);case 4:return Le(t,t.stateNode.containerInfo),a=t.pendingProps,l===null?t.child=xu(t,null,a,u):el(l,t,a,u),t.child;case 11:return O1(l,t,t.type,t.pendingProps,u);case 7:return a=t.pendingProps,Pu(l,t),el(l,t,a,u),t.child;case 8:return el(l,t,t.pendingProps.children,u),t.child;case 12:return el(l,t,t.pendingProps.children,u),t.child;case 10:return R1(l,t,u);case 9:return n=t.type._context,a=t.pendingProps.children,pu(t),n=hl(n),a=a(n),t.flags|=1,el(l,t,a,u),t.child;case 14:return _1(l,t,t.type,t.pendingProps,u);case 15:return ty(l,t,t.type,t.pendingProps,u);case 19:return gc(l,t,u);case 31:return Xg(l,t,u);case 22:return uy(l,t,u,t.pendingProps);case 24:return pu(t),a=hl(al),l===null?(n=f0(),n===null&&(n=V,e=e0(),n.pooledCache=e,e.refCount++,e!==null&&(n.pooledCacheLanes|=u),n=e),t.memoizedState={parent:a,cache:n},c0(t),Pt(t,al,n)):((l.lanes&u)!==0&&(uc(l,t),gn(t,null,null,u),hn()),n=l.memoizedState,e=t.memoizedState,n.parent!==a?(n={parent:a,cache:a},t.memoizedState=n,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=n),Pt(t,al,a)):(a=e.cache,Pt(t,al,a),a!==n.cache&&lc(t,[al],u,!0))),el(l,t,t.pendingProps.children,u),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=t.pendingProps,a.name!=null&&a.name!=="auto"?t.flags|=l===null?18882560:18874368:U&&Nf(t),l!==null&&l.memoizedProps.name!==a.name?t.flags|=4194816:Pu(l,t),el(l,t,a.children,u),t.child;case 29:throw t.pendingProps}throw Error(r(156,t.tag))}function Mt(l){l.flags|=4}function bi(l,t,u,a,n){var e;if((e=(l.mode&32)!==0)&&(e=u===null?cv(t,a):cv(t,a)&&(a.src!==u.src||a.srcSet!==u.srcSet)),e){if(l.flags|=16777216,(n&335544128)===n)if(l.stateNode.complete)l.flags|=8192;else if(Yy())l.flags|=8192;else throw Cu=Pe,i0}else l.flags&=-16777217}function Y1(l,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)l.flags&=-16777217;else if(l.flags|=16777216,!id(t))if(Yy())l.flags|=8192;else throw Cu=Pe,i0}function se(l,t){t!==null&&(l.flags|=4),l.flags&16384&&(t=l.tag!==22?Uv():536870912,l.lanes|=t,Da|=t)}function Pa(l,t){if(!U)switch(l.tailMode){case"visible":break;case"collapsed":for(var u=l.tail,a=null;u!==null;)u.alternate!==null&&(a=u),u=u.sibling;a===null?t||l.tail===null?l.tail=null:l.tail.sibling=null:a.sibling=null;break;default:for(t=l.tail,u=null;t!==null;)t.alternate!==null&&(u=t),t=t.sibling;u===null?l.tail=null:u.sibling=null}}function J(l){var t=l.alternate!==null&&l.alternate.child===l.child,u=0,a=0;if(t)for(var n=l.child;n!==null;)u|=n.lanes|n.childLanes,a|=n.subtreeFlags&1206910976,a|=n.flags&1206910976,n.return=l,n=n.sibling;else for(n=l.child;n!==null;)u|=n.lanes|n.childLanes,a|=n.subtreeFlags,a|=n.flags,n.return=l,n=n.sibling;return l.subtreeFlags|=a,l.childLanes=u,t}function jg(l,t,u){var a=t.pendingProps;switch(n0(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return J(t),null;case 1:return J(t),null;case 3:return u=t.stateNode,a=null,l!==null&&(a=l.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),Ht(al),_a(),u.pendingContext&&(u.context=u.pendingContext,u.pendingContext=null),(l===null||l.child===null)&&(ku(t)?Mt(t):l===null||l.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,si())),J(t),null;case 26:var n=t.type,e=t.memoizedState;return l===null?(Mt(t),e!==null?(J(t),Y1(t,e)):(J(t),bi(t,n,null,a,u))):e?e!==l.memoizedState?(Mt(t),J(t),Y1(t,e)):(J(t),t.flags&=-16777217):(l=l.memoizedProps,l!==a&&Mt(t),J(t),bi(t,n,l,a,u)),null;case 27:if(Ke(t),u=au.current,n=t.type,l!==null&&t.stateNode!=null)l.memoizedProps!==a&&Mt(t);else{if(!a){if(t.stateNode===null)throw Error(r(166));return J(t),t.subtreeFlags&=-33554433,null}l=Et.current,ku(t)?f1(t,l):(l=ad(n,a,u),t.stateNode=l,Mt(t))}return J(t),t.subtreeFlags&=-33554433,null;case 5:if(Ke(t),n=t.type,l!==null&&t.stateNode!=null)l.memoizedProps!==a&&Mt(t);else{if(!a){if(t.stateNode===null)throw Error(r(166));return J(t),t.subtreeFlags&=-33554433,null}if(e=Et.current,ku(t))f1(t,e);else{var f=Yn(au.current);switch(e){case 1:e=f.createElementNS("http://www.w3.org/2000/svg",n);break;case 2:e=f.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;default:switch(n){case"svg":e=f.createElementNS("http://www.w3.org/2000/svg",n);break;case"math":e=f.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;case"script":e=f.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild);break;case"select":e=typeof a.is=="string"?f.createElement("select",{is:a.is}):f.createElement("select"),a.multiple?e.multiple=!0:a.size&&(e.size=a.size);break;default:e=typeof a.is=="string"?f.createElement(n,{is:a.is}):f.createElement(n)}}e[dl]=t,e[Yl]=a;l:for(f=t.child;f!==null;){if(f.tag===5||f.tag===6)e.appendChild(f.stateNode);else if(f.tag!==4&&f.tag!==27&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===t)break l;for(;f.sibling===null;){if(f.return===null||f.return===t)break l;f=f.return}f.sibling.return=f.return,f=f.sibling}t.stateNode=e;l:switch(Sl(e,n,a),n){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break l;case"img":a=!0;break l;default:a=!1}a&&Mt(t)}}return J(t),t.subtreeFlags&=-33554433,bi(t,t.type,l===null?null:l.memoizedProps,t.pendingProps,u),null;case 6:if(l&&t.stateNode!=null)l.memoizedProps!==a&&Mt(t);else{if(typeof a!="string"&&t.stateNode===null)throw Error(r(166));if(l=au.current,ku(t)){if(l=t.stateNode,u=t.memoizedProps,a=null,n=ml,n!==null)switch(n.tag){case 27:case 5:a=n.memoizedProps}l[dl]=t,l=!!(l.nodeValue===u||a!==null&&a.suppressHydrationWarning===!0||Ky(l.nodeValue,u)),l||hu(t,!0)}else l=Yn(l).createTextNode(a),l[dl]=t,t.stateNode=l}return J(t),null;case 31:if(u=t.memoizedState,l===null||l.memoizedState!==null){if(a=ku(t),u!==null){if(l===null){if(!a)throw Error(r(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(r(557));l[dl]=t}else Ru(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;J(t),l=!1}else u=si(),l!==null&&l.memoizedState!==null&&(l.memoizedState.hydrationErrors=u),l=!0;if(!l)return t.flags&256?(xl(t),t):(xl(t),null);if((t.flags&128)!==0)throw Error(r(558))}return J(t),null;case 13:if(a=t.memoizedState,l===null||l.memoizedState!==null&&l.memoizedState.dehydrated!==null){if(n=ku(t),a!==null&&a.dehydrated!==null){if(l===null){if(!n)throw Error(r(318));if(n=t.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(r(317));n[dl]=t}else Ru(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;J(t),n=!1}else n=si(),l!==null&&l.memoizedState!==null&&(l.memoizedState.hydrationErrors=n),n=!0;if(!n)return t.flags&256?(xl(t),t):(xl(t),null)}return xl(t),(t.flags&128)!==0?(t.lanes=u,t):(u=a!==null,l=l!==null&&l.memoizedState!==null,u&&(a=t.child,n=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(n=a.alternate.memoizedState.cachePool.pool),e=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(e=a.memoizedState.cachePool.pool),e!==n&&(a.flags|=2048)),u!==l&&u&&(t.child.flags|=8192),se(t,t.updateQueue),J(t),null);case 4:return _a(),l===null&&p0(t.stateNode.containerInfo),t.flags|=67108864,J(t),null;case 10:return Ht(t.type),J(t),null;case 19:if(v0(t),a=t.memoizedState,a===null)return J(t),null;if(n=(t.flags&128)!==0,e=a.rendering,e===null)if(n)Pa(a,!1);else{if(P!==0||l!==null&&(l.flags&128)!==0)for(l=t.child;l!==null;){if(e=tf(l),e!==null){for(t.flags|=128,Pa(a,!1),l=e.updateQueue,t.updateQueue=l,se(t,l),t.subtreeFlags=0,l=u,u=t.child;u!==null;)fm(u,l),u=u.sibling;return Un(t,sl.current&1|2),U&&Dt(t,a.treeForkCount),t.child}l=l.sibling}a.tail!==null&&Xl()>yf&&(t.flags|=128,n=!0,Pa(a,!1),t.lanes=4194304)}else{if(!n)if(l=tf(e),l!==null){if(t.flags|=128,n=!0,l=l.updateQueue,t.updateQueue=l,se(t,l),Pa(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!e.alternate&&!U)return J(t),null}else 2*Xl()-a.renderingStartTime>yf&&u!==536870912&&(t.flags|=128,n=!0,Pa(a,!1),t.lanes=4194304);a.isBackwards?(e.sibling=t.child,t.child=e):(l=a.last,l!==null?l.sibling=e:t.child=e,a.last=e)}if(a.tail!==null){l=a.tail;l:{for(u=l;u!==null;){if(u.alternate!==null){u=!1;break l}u=u.sibling}u=!0}return a.rendering=l,a.tail=l.sibling,a.renderingStartTime=Xl(),l.sibling=null,e=sl.current,e=n?e&1|2:e&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!u||U?Un(t,e):(u=e,W(rl,t),W(sl,u),bl===null&&(bl=t)),U&&Dt(t,a.treeForkCount),l}return J(t),null;case 22:case 23:return xl(t),o0(),a=t.memoizedState!==null,l!==null?l.memoizedState!==null!==a&&(t.flags|=8192):a&&(t.flags|=8192),a?(u&536870912)!==0&&(t.flags&128)===0&&(J(t),t.subtreeFlags&6&&(t.flags|=8192)):J(t),u=t.updateQueue,u!==null&&se(t,u.retryQueue),u=null,l!==null&&l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(u=l.memoizedState.cachePool.pool),a=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),a!==u&&(t.flags|=2048),l!==null&&gl(Uu),null;case 24:return u=null,l!==null&&(u=l.memoizedState.cache),t.memoizedState.cache!==u&&(t.flags|=2048),Ht(al),J(t),null;case 25:return null;case 30:return t.flags|=33554432,J(t),null}throw Error(r(156,t.tag))}function Vg(l,t){switch(n0(t),t.tag){case 1:return l=t.flags,l&65536?(t.flags=l&-65537|128,t):null;case 3:return Ht(al),_a(),l=t.flags,(l&65536)!==0&&(l&128)===0?(t.flags=l&-65537|128,t):null;case 26:case 27:case 5:return Ke(t),null;case 31:if(t.memoizedState!==null){if(xl(t),t.alternate===null)throw Error(r(340));Ru()}return l=t.flags,l&65536?(t.flags=l&-65537|128,t):null;case 13:if(xl(t),l=t.memoizedState,l!==null&&l.dehydrated!==null){if(t.alternate===null)throw Error(r(340));Ru()}return l=t.flags,l&65536?(t.flags=l&-65537|128,t):null;case 19:return v0(t),l=t.flags,l&65536?(t.flags=l&-65537|128,l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null),t.flags|=4,t):null;case 4:return _a(),null;case 10:return Ht(t.type),null;case 22:case 23:return xl(t),o0(),l!==null&&gl(Uu),l=t.flags,l&65536?(t.flags=l&-65537|128,t):null;case 24:return Ht(al),null;case 25:return null;default:return null}}function ey(l,t){switch(n0(t),t.tag){case 3:Ht(al),_a();break;case 26:case 27:case 5:Ke(t);break;case 4:_a();break;case 31:t.memoizedState!==null&&xl(t);break;case 13:xl(t);break;case 19:v0(t);break;case 10:Ht(t.type);break;case 22:case 23:xl(t),o0(),l!==null&&gl(Uu);break;case 24:Ht(al)}}function Jn(l,t){try{var u=t.updateQueue,a=u!==null?u.lastEffect:null;if(a!==null){var n=a.next;u=n;do{if((u.tag&l)===l){a=void 0;var e=u.create,f=u.inst;a=e(),f.destroy=a}u=u.next}while(u!==n)}}catch(i){Z(t,t.return,i)}}function su(l,t,u){try{var a=t.updateQueue,n=a!==null?a.lastEffect:null;if(n!==null){var e=n.next;a=e;do{if((a.tag&l)===l){var f=a.inst,i=f.destroy;if(i!==void 0){f.destroy=void 0,n=t;var c=u,v=i;try{v()}catch(g){Z(n,c,g)}}}a=a.next}while(a!==e)}}catch(g){Z(t,t.return,g)}}function fy(l){var t=l.updateQueue;if(t!==null){var u=l.stateNode;try{sm(t,u)}catch(a){Z(l,l.return,a)}}}function iy(l,t,u){u.props=Gu(l.type,l.memoizedProps),u.state=l.memoizedState;try{u.componentWillUnmount()}catch(a){Z(l,t,a)}}function ht(l,t){try{var u=l.ref;if(u!==null){switch(l.tag){case 26:case 27:case 5:var a=l.stateNode;break;case 30:var n=l.stateNode,e=Yt(l.memoizedProps,n);(n.ref===null||n.ref.name!==e)&&(n.ref=ky(e)),a=n.ref;break;case 7:if(l.stateNode===null){var f=new Ll(l);Rl(l.child,!1,Hs,f,void 0,void 0),l.stateNode=f}a=l.stateNode;break;default:a=l.stateNode}typeof u=="function"?l.refCleanup=u(a):u.current=a}}catch(i){Z(l,t,i)}}function yl(l,t){var u=l.ref,a=l.refCleanup;if(u!==null)if(typeof a=="function")try{a()}catch(n){Z(l,t,n)}finally{l.refCleanup=null,l=l.alternate,l!=null&&(l.refCleanup=null)}else if(typeof u=="function")try{u(null)}catch(n){Z(l,t,n)}else u.current=null}function ff(l,t){if((l.tag===5||l.tag===27||l.tag===6)&&l.alternate===null&&t!==null)for(var u=0;u<t.length;u++)td(l.stateNode,t[u])}function p1(l){for(var t=l.return;t!==null&&(M0(t)&&td(l.stateNode,t.stateNode),!N0(t));)t=t.return}function rn(l){for(var t=l.return;t!==null&&(M0(t)&&Rs(l.stateNode,t.stateNode),!N0(t));)t=t.return}function N0(l){return l.tag===5||l.tag===3||l.tag===27}function M0(l){return l&&l.tag===7&&l.stateNode!==null}function sc(l){var t=l.type,u=l.memoizedProps,a=l.stateNode;try{l:switch(t){case"button":case"input":case"select":case"textarea":u.autoFocus&&a.focus();break l;case"img":u.src?a.src=u.src:u.srcSet&&(a.srcset=u.srcSet)}}catch(n){Z(l,l.return,n)}}function zi(l,t,u){try{var a=l.stateNode;ds(a,l.type,u,t),a[Yl]=t}catch(n){Z(l,l.return,n)}}function cy(l){return l.tag===5||l.tag===3||l.tag===26||l.tag===27&&Tu(l.type)||l.tag===4}function Oi(l){l:for(;;){for(;l.sibling===null;){if(l.return===null||cy(l.return))return null;l=l.return}for(l.sibling.return=l.return,l=l.sibling;l.tag!==5&&l.tag!==6&&l.tag!==18;){if(l.tag===27&&Tu(l.type)||l.flags&2||l.child===null||l.tag===4)continue l;l.child.return=l,l=l.child}if(!(l.flags&2))return l.stateNode}}function Sc(l,t,u,a){var n=l.tag;if(n===5||n===6)n=l.stateNode,t?(u.nodeType===9?u.body:u.nodeName==="HTML"?u.ownerDocument.body:u).insertBefore(n,t):(t=u.nodeType===9?u.body:u.nodeName==="HTML"?u.ownerDocument.body:u,t.appendChild(n),u=u._reactRootContainer,u!=null||t.onclick!==null||(t.onclick=St)),ff(l,a),q=!0;else if(n!==4&&(n===27&&(ff(l,a),a=null,Tu(l.type)&&(u=l.stateNode,t=null)),l=l.child,l!==null))for(Sc(l,t,u,a),l=l.sibling;l!==null;)Sc(l,t,u,a),l=l.sibling}function cf(l,t,u,a){var n=l.tag;if(n===5||n===6)n=l.stateNode,t?u.insertBefore(n,t):u.appendChild(n),ff(l,a),q=!0;else if(n!==4&&(n===27&&(ff(l,a),a=null,Tu(l.type)&&(u=l.stateNode)),l=l.child,l!==null))for(cf(l,t,u,a),l=l.sibling;l!==null;)cf(l,t,u,a),l=l.sibling}function oy(l){var t=l.stateNode,u=l.memoizedProps;try{for(var a=l.type,n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Sl(t,a,u),t[dl]=l,t[Yl]=u}catch(e){Z(l,l.return,e)}}var of=!1,Bl=null;function q1(l){(l.tag===30||(l.subtreeFlags&33554432)!==0)&&(of=!0)}var gt=null;function x1(){var l=gt;return gt=null,l}var Ul=0;function Qa(l,t,u,a,n){return Ul=0,vy(l.child,t,u,a,n)}function vy(l,t,u,a,n){for(var e=!1;l!==null;){if(l.tag===5){var f=l.stateNode;if(a!==null){var i=Bc(f);a.push(i),i.view&&(e=!0)}else e||Bc(f).view&&(e=!0);of=!0,Wy(f,Ul===0?t:t+"_"+Ul,u),Ul++}else(l.tag!==22||l.memoizedState===null)&&(l.tag===30&&n||vy(l.child,t,u,a,n)&&(e=!0));l=l.sibling}return e}function zt(l,t){for(;l!==null;)l.tag===5?Fy(l.stateNode,l.memoizedProps):(l.tag!==22||l.memoizedState===null)&&(l.tag===30&&t||zt(l.child,t)),l=l.sibling}function pe(l){if((l.subtreeFlags&18874368)!==0)for(l=l.child;l!==null;){if((l.tag!==22||l.memoizedState===null)&&(pe(l),l.tag===30&&(l.flags&18874368)!==0&&l.stateNode.paired)){var t=l.memoizedProps;if(t.name==null||t.name==="auto")throw Error(r(544));var u=t.name;t=Xt(t.default,t.share),t!=="none"&&(Qa(l,u,t,null,!1)||zt(l.child,!1))}l=l.sibling}}function rc(l,t){if(l.tag===30){var u=l.stateNode,a=l.memoizedProps,n=Yt(a,u),e=Xt(a.default,u.paired?a.share:a.enter);e!=="none"?Qa(l,n,e,null,!1)?(pe(l),u.paired||t||Ua(l,a.onEnter)):zt(l.child,!1):pe(l)}else if((l.subtreeFlags&33554432)!==0)for(l=l.child;l!==null;)rc(l,t),l=l.sibling;else pe(l)}function Tc(l){if(Bl!==null&&Bl.size!==0){var t=Bl;if((l.subtreeFlags&18874368)!==0)for(l=l.child;l!==null;){if(l.tag!==22||l.memoizedState===null){if(l.tag===30&&(l.flags&18874368)!==0){var u=l.memoizedProps,a=u.name;if(a!=null&&a!=="auto"){var n=t.get(a);if(n!==void 0){var e=Xt(u.default,u.share);if(e!=="none"&&(Qa(l,a,e,null,!1)?(e=l.stateNode,n.paired=e,e.paired=n,Ua(l,u.onShare)):zt(l.child,!1)),t.delete(a),t.size===0)break}}}Tc(l)}l=l.sibling}}}function Ec(l){if(l.tag===30){var t=l.memoizedProps,u=Yt(t,l.stateNode),a=Bl!==null?Bl.get(u):void 0,n=Xt(t.default,a!==void 0?t.share:t.exit);n!=="none"&&(Qa(l,u,n,null,!1)?a!==void 0?(n=l.stateNode,a.paired=n,n.paired=a,Bl.delete(u),Ua(l,t.onShare)):Ua(l,t.onExit):zt(l.child,!1)),Bl!==null&&Tc(l)}else if((l.subtreeFlags&33554432)!==0)for(l=l.child;l!==null;)Ec(l),l=l.sibling;else Bl!==null&&Tc(l)}function my(l){for(l=l.child;l!==null;){if(l.tag===30){var t=l.memoizedProps,u=Yt(t,l.stateNode);t=Xt(t.default,t.update),l.flags&=-5,t!=="none"&&Qa(l,u,t,l.memoizedState=[],!1)}else(l.subtreeFlags&33554432)!==0&&my(l);l=l.sibling}}function bc(l){if((l.subtreeFlags&18874368)!==0)for(l=l.child;l!==null;){if(l.tag!==22||l.memoizedState===null){if(l.tag===30&&(l.flags&18874368)!==0){var t=l.stateNode;t.paired!==null&&(t.paired=null,zt(l.child,!1))}bc(l)}l=l.sibling}}function qe(l){if(l.tag===30)l.stateNode.paired=null,zt(l.child,!1),bc(l);else if((l.subtreeFlags&33554432)!==0)for(l=l.child;l!==null;)qe(l),l=l.sibling;else bc(l)}function yy(l){for(l=l.child;l!==null;)l.tag===30?zt(l.child,!1):(l.subtreeFlags&33554432)!==0&&yy(l),l=l.sibling}function D0(l,t,u,a,n,e,f){for(var i=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(e!==null&&Ul<e.length){var v=e[Ul],g=Bc(c);(v.view||g.view)&&(i=!0);var S;if(S=(l.flags&4)===0)if(g.clip)S=!0;else{S=v.rect;var m=g.rect;S=S.y!==m.y||S.x!==m.x||S.height!==m.height||S.width!==m.width}S&&(l.flags|=4),g.abs?g=!v.abs:(v=v.rect,g=g.rect,g=v.height!==g.height||v.width!==g.width),g&&(l.flags|=32)}else l.flags|=32;(l.flags&4)!==0&&Wy(c,Ul===0?u:u+"_"+Ul,n),i&&(l.flags&4)!==0||(gt===null&&(gt=[]),gt.push(c,Ul===0?a:a+"_"+Ul,t.memoizedProps)),Ul++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&f?l.flags|=t.flags&32:D0(l,t.child,u,a,n,e,f)&&(i=!0));t=t.sibling}return i}function dy(l,t){for(l=l.child;l!==null;){if(l.tag===30){var u=l.memoizedProps,a=l.stateNode,n=Yt(u,a),e=Xt(u.default,u.update);if(t){a=a.clones;var f=a===null?null:a.map(Ts)}else f=l.memoizedState,l.memoizedState=null;a=l;var i=l.child;Ul=0,n=D0(a,i,n,n,e,f,!1),(l.flags&4)!==0&&n&&(t||Ua(l,u.onUpdate))}else(l.subtreeFlags&33554432)!==0&&dy(l,t);l=l.sibling}}var cl=!1,G=!1,mt=!1,_i=!1,B1=typeof WeakSet=="function"?WeakSet:Set,ol=null,yt=!1,cn=!1,vf=!1,zc=!1;function Lg(l,t,u){if(l=l.containerInfo,pc=qa,l=Iv(l),l0(l)){if("selectionStart"in l)var a={start:l.selectionStart,end:l.selectionEnd};else l:{a=(a=l.ownerDocument)&&a.defaultView||window;var n=a.getSelection&&a.getSelection();if(n&&n.rangeCount!==0){a=n.anchorNode;var e=n.anchorOffset,f=n.focusNode;n=n.focusOffset;try{a.nodeType,f.nodeType}catch{a=null;break l}var i=0,c=-1,v=-1,g=0,S=0,m=l,h=null;t:for(;;){for(var T;m!==a||e!==0&&m.nodeType!==3||(c=i+e),m!==f||n!==0&&m.nodeType!==3||(v=i+n),m.nodeType===3&&(i+=m.nodeValue.length),(T=m.firstChild)!==null;)h=m,m=T;for(;;){if(m===l)break t;if(h===a&&++g===e&&(c=i),h===f&&++S===n&&(v=i),(T=m.nextSibling)!==null)break;m=h,h=m.parentNode}m=T}a=c===-1||v===-1?null:{start:c,end:v}}else a=null}a=a||{start:0,end:0}}else a=null;for(qc={focusedElem:l,selectionRange:a},qa=!1,u=(u&335544064)===u,ol=t,t=u?9270:1024;ol!==null;){if(l=ol,u&&(a=l.deletions,a!==null))for(e=0;e<a.length;e++)u&&Ec(a[e]);if(l.alternate===null&&(l.flags&2)!==0)u&&q1(l),Se(u);else{if(l.tag===22){if(a=l.alternate,l.memoizedState!==null){a!==null&&a.memoizedState===null&&u&&Ec(a),Se(u);continue}else if(a!==null&&a.memoizedState!==null){u&&q1(l),Se(u);continue}}a=l.child,(l.subtreeFlags&t)!==0&&a!==null?(a.return=l,ol=a):(u&&my(l),Se(u))}}Bl=null}function Se(l){for(;ol!==null;){var t=ol,u=l,a=t.alternate,n=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((n&1024)!==0&&a!==null){u=void 0,n=a.memoizedProps,a=a.memoizedState;var e=t.stateNode;try{var f=Gu(t.type,n);u=e.getSnapshotBeforeUpdate(f,a),e.__reactInternalSnapshotBeforeUpdate=u}catch(i){Z(t,t.return,i)}}break;case 3:if((n&1024)!==0){if(a=t.stateNode.containerInfo,u=a.nodeType,u===9)Gc(a);else if(u===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":Gc(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:u&&a!==null&&(u=Yt(a.memoizedProps,a.stateNode),n=t.memoizedProps,n=Xt(n.default,n.update),n!=="none"&&Qa(a,u,n,a.memoizedState=[],!0));break;default:if((n&1024)!==0)throw Error(r(163))}if(a=t.sibling,a!==null){a.return=t.return,ol=a;break}ol=t.return}}function hy(l,t,u){var a=u.flags;switch(u.tag){case 0:case 11:case 15:dt(l,u),a&4&&Jn(5,u);break;case 1:if(dt(l,u),a&4)if(l=u.stateNode,t===null)try{l.componentDidMount()}catch(f){Z(u,u.return,f)}else{var n=Gu(u.type,t.memoizedProps);t=t.memoizedState;try{l.componentDidUpdate(n,t,l.__reactInternalSnapshotBeforeUpdate)}catch(f){Z(u,u.return,f)}}a&64&&fy(u),a&512&&ht(u,u.return);break;case 3:if(dt(l,u),a&64&&(l=u.updateQueue,l!==null)){if(t=null,u.child!==null)switch(u.child.tag){case 27:case 5:t=u.child.stateNode;break;case 1:t=u.child.stateNode}try{sm(l,t)}catch(f){Z(u,u.return,f)}}break;case 27:t===null&&a&4&&oy(u);case 26:case 5:dt(l,u),t===null&&a&4&&sc(u),a&512&&ht(u,u.return);break;case 12:dt(l,u);break;case 31:dt(l,u),a&4&&ry(l,u);break;case 13:dt(l,u),a&4&&Ty(l,u),a&64&&(l=u.memoizedState,l!==null&&(l=l.dehydrated,l!==null&&(u=us.bind(null,u),qs(l,u))));break;case 22:if(a=u.memoizedState!==null||cl,!a){var e=t!==null&&t.memoizedState!==null||G;t=cl,n=G,cl=a,(G=e)&&!n?(a=2,(u.subtreeFlags&8772)!==0&&(a|=1),at(l,u,a)):dt(l,u),cl=t,G=n}break;case 30:dt(l,u),a&512&&ht(u,u.return);break;case 7:a&512&&ht(u,u.return);default:dt(l,u)}}function Oc(l,t){for(l=l.child;l!==null;)gy(l,t),l=l.sibling}function gy(l,t){switch(l.tag){case 5:case 26:try{var u=l.stateNode;if(t){var a=u.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var n=l.stateNode,e=l.memoizedProps.style,f=e!=null&&e.hasOwnProperty("display")?e.display:null;n.style.display=f==null||typeof f=="boolean"?"":(""+f).trim()}}catch(c){Z(l,l.return,c)}_c(l,t);break;case 6:try{l.stateNode.nodeValue=t?"":l.memoizedProps,q=!0}catch(c){Z(l,l.return,c)}break;case 18:try{var i=l.stateNode;t?P1(i,!0):P1(l.stateNode,!1)}catch(c){Z(l,l.return,c)}break;case 22:case 23:l.memoizedState===null&&Oc(l,t);break;default:Oc(l,t)}}function _c(l,t){if(l.subtreeFlags&67108864)for(l=l.child;l!==null;){l:{var u=l,a=t;switch(u.tag){case 4:gy(u,a);break l;case 22:u.memoizedState===null&&_c(u,a);break l;default:_c(u,a)}}l=l.sibling}}function sy(l){var t=l.alternate;t!==null&&(l.alternate=null,sy(t)),l.child=null,l.deletions=null,l.sibling=null,l.tag===5&&(t=l.stateNode,t!==null&&Ef(t)),l.stateNode=null,l.return=null,l.dependencies=null,l.memoizedProps=null,l.memoizedState=null,l.pendingProps=null,l.stateNode=null,l.updateQueue=null}var $=null,Ml=!1;function ut(l,t,u){for(u=u.child;u!==null;)Sy(l,t,u),u=u.sibling}function Sy(l,t,u){if(Ql&&typeof Ql.onCommitFiberUnmount=="function")try{Ql.onCommitFiberUnmount(Xn,u)}catch{}switch(u.tag){case 26:G||yl(u,t),ut(l,t,u),u.memoizedState?u.memoizedState.count--:u.stateNode&&!G&&(u=u.stateNode,u.parentNode.removeChild(u));break;case 27:G||yl(u,t),rn(u);var a=$,n=Ml;Tu(u.type)&&($=u.stateNode,Ml=!1),ut(l,t,u),nd(u.stateNode,u.type,u.memoizedProps),$=a,Ml=n;break;case 5:G||yl(u,t),rn(u);case 6:if(u.tag===6&&rn(u),a=$,n=Ml,$=null,ut(l,t,u),$=a,Ml=n,$!==null)if(Ml)try{($.nodeType===9?$.body:$.nodeName==="HTML"?$.ownerDocument.body:$).removeChild(u.stateNode),q=!0}catch(e){Z(u,t,e)}else try{$.removeChild(u.stateNode),q=!0}catch(e){Z(u,t,e)}break;case 18:$!==null&&(Ml?(l=$,I1(l.nodeType===9?l.body:l.nodeName==="HTML"?l.ownerDocument.body:l,u.stateNode),xa(l)):I1($,u.stateNode));break;case 4:a=$,n=Ml,$=u.stateNode.containerInfo,Ml=!0,ut(l,t,u),$=a,Ml=n;break;case 0:case 11:case 14:case 15:su(2,u,t),G||su(4,u,t),ut(l,t,u);break;case 1:G||(yl(u,t),a=u.stateNode,typeof a.componentWillUnmount=="function"&&iy(u,t,a)),ut(l,t,u);break;case 21:ut(l,t,u);break;case 22:G=(a=G)||u.memoizedState!==null,ut(l,t,u),G=a;break;case 30:yl(u,t),ut(l,t,u);break;case 7:G||yl(u,t),ut(l,t,u);break;default:ut(l,t,u)}}function ry(l,t){if(t.memoizedState===null&&(l=t.alternate,l!==null&&(l=l.memoizedState,l!==null))){l=l.dehydrated;try{xa(l)}catch(u){Z(t,t.return,u)}}}function Ty(l,t){if(t.memoizedState===null&&(l=t.alternate,l!==null&&(l=l.memoizedState,l!==null&&(l=l.dehydrated,l!==null))))try{xa(l)}catch(u){Z(t,t.return,u)}}function Kg(l){switch(l.tag){case 31:case 13:case 19:var t=l.stateNode;return t===null&&(t=l.stateNode=new B1),t;case 22:return l=l.stateNode,t=l._retryCache,t===null&&(t=l._retryCache=new B1),t;default:throw Error(r(435,l.tag))}}function re(l,t){var u=Kg(l);t.forEach(function(a){if(!u.has(a)){u.add(a);var n=as.bind(null,l,a);a.then(n,n)}})}function Ol(l,t,u){var a=t.deletions;if(a!==null)for(var n=0;n<a.length;n++){var e=a[n],f=l,i=t,c=i;l:for(;c!==null;){switch(c.tag){case 27:if(Tu(c.type)){$=c.stateNode,Ml=!1;break l}break;case 5:$=c.stateNode,Ml=!1;break l;case 3:case 4:$=c.stateNode.containerInfo,Ml=!0;break l}c=c.return}if($===null)throw Error(r(160));Sy(f,i,e),$=null,Ml=!1,f=e.alternate,f!==null&&(f.return=null),e.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Ey(t,l,u),t=t.sibling}var nt=null;function Ey(l,t,u){var a=l.alternate,n=l.flags;switch(l.tag){case 0:case 11:case 14:case 15:if(n&4&&(a=l.updateQueue,a=a!==null?a.events:null,a!==null))for(var e=0;e<a.length;e++){var f=a[e];f.ref.impl=f.nextImpl}Ol(t,l,u),_l(l),n&4&&(su(3,l,l.return),Jn(3,l),su(5,l,l.return));break;case 1:Ol(t,l,u),_l(l),n&512&&(G||a===null||yl(a,a.return)),n&64&&cl&&(l=l.updateQueue,l!==null&&(t=l.callbacks,t!==null&&(u=l.shared.hiddenCallbacks,l.shared.hiddenCallbacks=u===null?t:u.concat(t))));break;case 26:if(e=nt,Ol(t,l,u),_l(l),n&512&&(G||a===null||yl(a,a.return)),n&4)if(n=a!==null?a.memoizedState:null,u=l.memoizedState,a===null)if(u===null)if(l.stateNode===null)if(cl)l.stateNode=wy(l.type,l.memoizedProps,t.containerInfo,l);else{l:{t=l.type,u=l.memoizedProps,n=e.ownerDocument||e;t:switch(t){case"title":a=n.getElementsByTagName("title")[0],(!a||a[jn]||a[dl]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=n.createElement(t),n.head.insertBefore(a,n.querySelector("head > title"))),Sl(a,t,u),a[dl]=l,vl(a),t=a;break l;case"link":if(e=iv("link","href",n).get(t+(u.href||""))){for(f=0;f<e.length;f++)if(a=e[f],a.getAttribute("href")===(u.href==null||u.href===""?null:u.href)&&a.getAttribute("rel")===(u.rel==null?null:u.rel)&&a.getAttribute("title")===(u.title==null?null:u.title)&&a.getAttribute("crossorigin")===(u.crossOrigin==null?null:u.crossOrigin)){e.splice(f,1);break t}}a=n.createElement(t),Sl(a,t,u),n.head.appendChild(a);break;case"meta":if(e=iv("meta","content",n).get(t+(u.content||""))){for(f=0;f<e.length;f++)if(a=e[f],a.getAttribute("content")===(u.content==null?null:""+u.content)&&a.getAttribute("name")===(u.name==null?null:u.name)&&a.getAttribute("property")===(u.property==null?null:u.property)&&a.getAttribute("http-equiv")===(u.httpEquiv==null?null:u.httpEquiv)&&a.getAttribute("charset")===(u.charSet==null?null:u.charSet)){e.splice(f,1);break t}}a=n.createElement(t),Sl(a,t,u),n.head.appendChild(a);break;default:throw Error(r(468,t))}a[dl]=l,vl(a),t=a}l.stateNode=t}else cl||Zc(e,l.type,l.stateNode);else l.stateNode=fv(e,u,l.memoizedProps);else n!==u?(n===null?(t=a.stateNode,t===null||G||t.parentNode.removeChild(t)):n.count--,u===null?cl||Zc(e,l.type,l.stateNode):fv(e,u,l.memoizedProps)):u===null&&l.stateNode!==null&&zi(l,l.memoizedProps,a.memoizedProps);break;case 27:Ol(t,l,u),_l(l),n&512&&(G||a===null||yl(a,a.return)),a!==null&&n&4&&zi(l,l.memoizedProps,a.memoizedProps);break;case 5:if(e=mt,mt=!1,Ol(t,l,u),mt=e,_l(l),n&512&&(G||a===null||yl(a,a.return)),l.flags&32){t=l.stateNode;try{Na(t,""),q=!0}catch(g){Z(l,l.return,g)}}n&4&&l.stateNode!=null&&(t=l.memoizedProps,zi(l,t,a!==null?a.memoizedProps:t)),n&1024&&(_i=!0);break;case 6:if(Ol(t,l,u),_l(l),n&4){if(l.stateNode===null)throw Error(r(162));t=l.memoizedProps,u=l.stateNode;try{u.nodeValue=t,q=!0}catch(g){Z(l,l.return,g)}}break;case 3:if(q=!1,Xe=null,e=nt,nt=pn(t.containerInfo),Ol(t,l,u),nt=e,_l(l),n&4&&a!==null&&a.memoizedState.isDehydrated)try{xa(t.containerInfo)}catch(g){Z(l,l.return,g)}_i&&(_i=!1,by(l)),q=!1;break;case 4:n=mt,mt=cl,a=Vo(),e=nt,nt=pn(l.stateNode.containerInfo),Ol(t,l,u),_l(l),nt=e,q&&cn&&(vf=!0),q=a,mt=n;break;case 12:Ol(t,l,u),_l(l);break;case 31:Ol(t,l,u),_l(l),n&4&&(t=l.updateQueue,t!==null&&(l.updateQueue=null,re(l,t)));break;case 13:Ol(t,l,u),_l(l),l.child.flags&8192&&l.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Yf=Xl()),n&4&&(t=l.updateQueue,t!==null&&(l.updateQueue=null,re(l,t)));break;case 22:e=l.memoizedState!==null,f=a!==null&&a.memoizedState!==null;var i=cl,c=G,v=mt;cl=i||e,mt=v||e,G=c||f,Ol(t,l,u),G=c,mt=v,cl=i,_l(l),n&8192&&(t=l.stateNode,t._visibility=e?t._visibility&-2:t._visibility|1,!e||a===null||f||cl||G||(t=f||G,u=cl,a=G,cl=e||cl,G=t,wt(l,2),cl=u,G=a),!e&&mt||Oc(l,e)),n&4&&(t=l.updateQueue,t!==null&&(u=t.retryQueue,u!==null&&(t.retryQueue=null,re(l,u))));break;case 19:Ol(t,l,u),_l(l),n&4&&(t=l.updateQueue,t!==null&&(l.updateQueue=null,re(l,t)));break;case 30:n&512&&(G||a===null||yl(a,a.return)),n=Vo(),e=cn,f=(u&335544064)===u,i=l.memoizedProps,cn=f&&Xt(i.default,i.update)!=="none",Ol(t,l,u),_l(l),f&&a!==null&&q&&(l.flags|=4),cn=e,q=n;break;case 21:break;case 7:n&512&&(G||a===null||yl(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=l);default:Ol(t,l,u),_l(l)}}function _l(l){var t=l.flags;if(t&2){try{for(var u,a=l.return;a!==null;){if(cy(a)){u=a;break}a=a.return}a=null;for(var n=l.return;n!==null;){if(M0(n)){var e=n.stateNode;a===null?a=[e]:a.push(e)}if(N0(n))break;n=n.return}var f=a;if(u==null)throw Error(r(160));switch(u.tag){case 27:var i=u.stateNode,c=Oi(l);cf(l,c,i,f);break;case 5:var v=u.stateNode;u.flags&32&&(Na(v,""),u.flags&=-33);var g=Oi(l);cf(l,g,v,f);break;case 3:case 4:var S=u.stateNode.containerInfo,m=Oi(l);Sc(l,m,S,f);break;default:throw Error(r(161))}}catch(h){Z(l,l.return,h)}l.flags&=-3}t&4096&&(l.flags&=-4097)}function by(l){if(l.subtreeFlags&1024)for(l=l.child;l!==null;){var t=l;by(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,qa=!0,t.reset(),qa=!1),l=l.sibling}}function Iu(l,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)zy(t,l),t=t.sibling;else dy(t,!1)}function zy(l,t){var u=l.alternate;if(u===null)rc(l,!1);else switch(l.tag){case 3:if(zc=yt=!1,x1(),Iu(t,l),!yt&&!vf){if(l=gt,l!==null)for(var a=0;a<l.length;a+=3){u=l[a];var n=l[a+1];Fy(u,l[a+2]),u=u.ownerDocument.documentElement,u!==null&&u.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+n+")"})}l=t.containerInfo,l=l.nodeType===9?l.documentElement:l.ownerDocument.documentElement,l!==null&&l.style.viewTransitionName===""&&(l.style.viewTransitionName="none",l.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),l.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),zc=!0}gt=null;break;case 5:Iu(t,l);break;case 4:a=yt,yt=!1,Iu(t,l),yt&&(vf=!0),yt=a;break;case 22:l.memoizedState===null&&(u.memoizedState!==null?rc(l,!1):Iu(t,l));break;case 30:a=yt,n=x1(),yt=!1,Iu(t,l),yt&&(l.flags|=4);var e=l.memoizedProps,f=l.stateNode;t=Yt(e,f),f=Yt(u.memoizedProps,f);var i=Xt(e.default,e.update);i==="none"?t=!1:(e=u.memoizedState,u.memoizedState=null,u=l.child,Ul=0,t=D0(l,u,t,f,i,e,!0),Ul!==(e===null?0:e.length)&&(l.flags|=32)),(l.flags&4)!==0&&t?(Ua(l,l.memoizedProps.onUpdate),gt=n):n!==null&&(n.push.apply(n,gt),gt=n),yt=(l.flags&32)!==0?!0:a;break;default:Iu(t,l)}}function dt(l,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)hy(l,t.alternate,t),t=t.sibling}function wt(l,t){for(l=l.child;l!==null;){var u=l,a=t;switch(u.tag){case 0:case 11:case 14:case 15:su(4,u,u.return),wt(u,a);break;case 1:yl(u,u.return);var n=u.stateNode;typeof n.componentWillUnmount=="function"&&iy(u,u.return,n),wt(u,a);break;case 27:(a&2)!==0&&nd(u.stateNode,u.type,u.memoizedProps);case 5:yl(u,u.return),u.tag!==5&&u.tag!==27||rn(u),wt(u,a);break;case 6:rn(u);break;case 26:yl(u,u.return),n=u.stateNode,u.memoizedState!==null||n===null||G||n.parentNode.removeChild(n),wt(u,a);break;case 22:u.memoizedState===null&&wt(u,a);break;case 30:yl(u,u.return),wt(u,a);break;case 7:yl(u,u.return);default:wt(u,a)}l=l.sibling}}function at(l,t,u){for(u=(t.subtreeFlags&8772)!==0?u:u&-2,t=t.child;t!==null;){var a=t.alternate,n=l,e=t,f=e.flags,i=(u&1)!==0;switch(e.tag){case 0:case 11:case 15:at(n,e,u),Jn(4,e);break;case 1:if(at(n,e,u),a=e,n=a.stateNode,typeof n.componentDidMount=="function")try{n.componentDidMount()}catch(g){Z(a,a.return,g)}if(a=e,n=a.updateQueue,n!==null){var c=a.stateNode;try{var v=n.shared.hiddenCallbacks;if(v!==null)for(n.shared.hiddenCallbacks=null,n=0;n<v.length;n++)gm(v[n],c)}catch(g){Z(a,a.return,g)}}i&&f&64&&fy(e),ht(e,e.return);break;case 27:(u&2)!==0&&oy(e);case 5:e.tag!==5&&e.tag!==27||p1(e),at(n,e,u),i&&a===null&&f&4&&sc(e),ht(e,e.return);break;case 6:p1(e);break;case 26:c=e.stateNode,e.memoizedState!==null||c===null||cl||Zc(pn(c.ownerDocument),e.type,c),at(n,e,u),i&&a===null&&f&4&&sc(e),ht(e,e.return);break;case 12:at(n,e,u);break;case 31:at(n,e,u),i&&f&4&&ry(n,e);break;case 13:at(n,e,u),i&&f&4&&Ty(n,e);break;case 22:e.memoizedState===null&&at(n,e,u),ht(e,e.return);break;case 30:at(n,e,u),ht(e,e.return);break;case 7:ht(e,e.return);default:at(n,e,u)}t=t.sibling}}function U0(l,t){var u=null;l!==null&&l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(u=l.memoizedState.cachePool.pool),l=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(l=t.memoizedState.cachePool.pool),l!==u&&(l!=null&&l.refCount++,u!=null&&Ln(u))}function C0(l,t){l=null,t.alternate!==null&&(l=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==l&&(t.refCount++,l!=null&&Ln(l))}function Jl(l,t,u,a){var n=(u&335544064)===u;if(t.subtreeFlags&(n?10262:10256))for(t=t.child;t!==null;)Oy(l,t,u,a),t=t.sibling;else n&&yy(t)}function Oy(l,t,u,a){var n=(u&335544064)===u;n&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&qe(t);var e=t.flags;switch(t.tag){case 0:case 11:case 15:Jl(l,t,u,a),e&2048&&Jn(9,t);break;case 1:Jl(l,t,u,a);break;case 3:Jl(l,t,u,a),n&&zc&&(l=l.containerInfo,l=l.nodeType===9?l.body:l.nodeName==="HTML"?l.ownerDocument.body:l,l.style.viewTransitionName==="root"&&(l.style.viewTransitionName=""),l=l.ownerDocument.documentElement,l!==null&&l.style.viewTransitionName==="none"&&(l.style.viewTransitionName="")),e&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Ln(e)));break;case 12:if(e&2048){Jl(l,t,u,a),e=t.stateNode;try{var f=t.memoizedProps,i=f.id,c=f.onPostCommit;typeof c=="function"&&c(i,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(v){Z(t,t.return,v)}}else Jl(l,t,u,a);break;case 31:Jl(l,t,u,a);break;case 13:Jl(l,t,u,a);break;case 23:break;case 22:f=t.stateNode,i=t.alternate,t.memoizedState!==null?(n&&i!==null&&i.memoizedState===null&&qe(i),f._visibility&2?Jl(l,t,u,a):Tn(l,t)):(n&&i!==null&&i.memoizedState!==null&&qe(t),f._visibility&2?Jl(l,t,u,a):(f._visibility|=2,la(l,t,u,a,(t.subtreeFlags&10256)!==0||!1))),e&2048&&U0(i,t);break;case 24:Jl(l,t,u,a),e&2048&&C0(t.alternate,t);break;case 30:n&&(e=t.alternate,e!==null&&(zt(e.child,!0),zt(t.child,!0))),Jl(l,t,u,a);break;default:Jl(l,t,u,a)}}function la(l,t,u,a,n){for(n=n&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var e=l,f=t,i=u,c=a,v=f.flags;switch(f.tag){case 0:case 11:case 15:la(e,f,i,c,n),Jn(8,f);break;case 23:break;case 22:var g=f.stateNode;f.memoizedState!==null?g._visibility&2?la(e,f,i,c,n):Tn(e,f):(g._visibility|=2,la(e,f,i,c,n)),n&&v&2048&&U0(f.alternate,f);break;case 24:la(e,f,i,c,n),n&&v&2048&&C0(f.alternate,f);break;default:la(e,f,i,c,n)}t=t.sibling}}function Tn(l,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var u=l,a=t,n=a.flags;switch(a.tag){case 22:Tn(u,a),n&2048&&U0(a.alternate,a);break;case 24:Tn(u,a),n&2048&&C0(a.alternate,a);break;default:Tn(u,a)}t=t.sibling}}var _u=8192;function bu(l,t,u){if(l.subtreeFlags&_u)for(l=l.child;l!==null;)_y(l,t,u),l=l.sibling}function _y(l,t,u){switch(l.tag){case 26:bu(l,t,u),l.flags&_u&&(l.memoizedState!==null?Fs(u,nt,l.memoizedState,l.memoizedProps):(l=l.stateNode,(t&335544128)===t&&ov(u,l)));break;case 5:bu(l,t,u),l.flags&_u&&(l=l.stateNode,(t&335544128)===t&&ov(u,l));break;case 3:case 4:var a=nt;nt=pn(l.stateNode.containerInfo),bu(l,t,u),nt=a;break;case 22:l.memoizedState===null&&(a=l.alternate,a!==null&&a.memoizedState!==null?(a=_u,_u=16777216,bu(l,t,u),_u=a):bu(l,t,u));break;case 30:if((l.flags&_u)!==0&&(a=l.memoizedProps.name,a!=null&&a!=="auto")){var n=l.stateNode;n.paired=null,Bl===null&&(Bl=new Map),Bl.set(a,n)}bu(l,t,u);break;default:bu(l,t,u)}}function Ay(l){var t=l.alternate;if(t!==null&&(l=t.child,l!==null)){t.child=null;do t=l.sibling,l.sibling=null,l=t;while(l!==null)}}function ln(l){var t=l.deletions;if((l.flags&16)!==0){if(t!==null)for(var u=0;u<t.length;u++){var a=t[u];ol=a,My(a,l)}Ay(l)}if(l.subtreeFlags&10256)for(l=l.child;l!==null;)Ny(l),l=l.sibling}function Ny(l){switch(l.tag){case 0:case 11:case 15:ln(l),l.flags&2048&&su(9,l,l.return);break;case 3:ln(l);break;case 12:ln(l);break;case 22:var t=l.stateNode;l.memoizedState!==null&&t._visibility&2&&(l.return===null||l.return.tag!==13)?(t._visibility&=-3,xe(l)):ln(l);break;default:ln(l)}}function xe(l){var t=l.deletions;if((l.flags&16)!==0){if(t!==null)for(var u=0;u<t.length;u++){var a=t[u];ol=a,My(a,l)}Ay(l)}for(l=l.child;l!==null;){switch(t=l,t.tag){case 0:case 11:case 15:su(8,t,t.return),xe(t);break;case 22:u=t.stateNode,u._visibility&2&&(u._visibility&=-3,xe(t));break;default:xe(t)}l=l.sibling}}function My(l,t){for(;ol!==null;){var u=ol;switch(u.tag){case 0:case 11:case 15:su(8,u,t);break;case 23:case 22:if(u.memoizedState!==null&&u.memoizedState.cachePool!==null){var a=u.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:Ln(u.memoizedState.cache)}if(a=u.child,a!==null)a.return=u,ol=a;else l:for(u=l;ol!==null;){a=ol;var n=a.sibling,e=a.return;if(sy(a),a===u){ol=null;break l}if(n!==null){n.return=e,ol=n;break l}ol=e}}}var Jg={getCacheForType:function(l){var t=hl(al),u=t.data.get(l);return u===void 0&&(u=l(),t.data.set(l,u)),u},cacheSignal:function(){return hl(al).controller.signal}},wg=typeof WeakMap=="function"?WeakMap:Map,x=0,V=null,H=null,Y=0,X=0,pl=null,lu=!1,Za=!1,H0=!1,Bt=0,P=0,Su=0,Hu=0,mf=0,Gl=0,Da=0,En=null,Dl=null,Ac=!1,Yf=0,Dy=0,yf=1/0,df=null,ou=null,k=0,ft=null,Xu=null,bt=0,Nc=0,Mc=null,Uy=null,ba=null,za=null,Oa=null,bn=0,Be=null;function jl(){return(x&2)!==0&&Y!==0?Y&-Y:_.T!==null?Y0():Yv()}function Cy(){if(Gl===0)if((Y&536870912)===0||U){var l=ee;ee<<=1,(ee&3932160)===0&&(ee=262144),Gl=l}else Gl=536870912;return l=rl.current,l!==null&&(l.flags|=32),Gl}function Ua(l,t){if(t!=null){var u=l.stateNode,a=u.ref;a===null&&(a=u.ref=ky(Yt(l.memoizedProps,u))),za===null&&(za=[]),za.push(t.bind(null,a))}}function Hl(l,t,u){(l===V&&(X===2||X===9)||l.cancelPendingCommit!==null)&&(Ca(l,0),tu(l,Y,Gl,!1)),Zn(l,u),((x&2)===0||l!==V)&&(l===V&&((x&2)===0&&(Hu|=u),P===4&&tu(l,Y,Gl,!1)),_t(l))}function Hy(l,t,u){if((x&6)!==0)throw Error(r(327));var a=!u&&(t&127)===0&&(t&l.expiredLanes)===0||Qn(l,t),n=a?$g(l,t):Ai(l,t,!0),e=a;do{if(n===0){Za&&!a&&tu(l,t,0,!1);break}else{if(u=l.current.alternate,e&&!Wg(u)){n=Ai(l,t,!1),e=!1;continue}if(n===2){if(e=t,l.errorRecoveryDisabledLanes&e)var f=0;else f=l.pendingLanes&-536870913,f=f!==0?f:f&536870912?536870912:0;if(f!==0){t=f;l:{var i=l;n=En;var c=i.current.memoizedState.isDehydrated;if(c&&(Ca(i,f).flags|=256),f=Ai(i,f,!1),f!==2&&f!==6){if(H0&&!c){i.errorRecoveryDisabledLanes|=e,Hu|=e,n=4;break l}e=Dl,Dl=n,e!==null&&(Dl===null?Dl=e:Dl.push.apply(Dl,e))}n=f}if(e=!1,n!==2)continue}}if(n===1){Ca(l,0),tu(l,t,0,!0);break}l:{switch(a=l,e=n,e){case 0:case 1:throw Error(r(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:tu(a,t,Gl,!lu);break l;case 2:Dl=null;break;case 3:case 5:break;default:throw Error(r(329))}if((t&62914560)===t&&(n=Yf+300-Xl(),10<n)){if(tu(a,t,Gl,!lu),Tf(a,0,!0)!==0)break l;bt=t,a.timeoutHandle=q0(G1.bind(null,a,u,Dl,df,Ac,t,Gl,Hu,Da,lu,e,"Throttled",-0,0),n);break l}G1(a,u,Dl,df,Ac,t,Gl,Hu,Da,lu,e,null,-0,0)}}break}while(!0);_t(l)}function G1(l,t,u,a,n,e,f,i,c,v,g,S,m,h){l.timeoutHandle=-1;var T=t.subtreeFlags,b=(e&335544064)===e;if(S=null,(b||T&8192||(T&16785408)===16785408)&&(S={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:St},Bl=null,_y(t,e,S),b&&(T=S,b=l.containerInfo,b=(b.nodeType===9?b:b.ownerDocument).__reactViewTransition,b!=null&&(T.count++,T.waitingForViewTransition=!0,T=qn.bind(T),b.finished.then(T,T))),T=(e&62914560)===e?Yf-Xl():(e&4194048)===e?Dy-Xl():0,T=$s(S,T),T!==null)){bt=e,l.cancelPendingCommit=T(Q1.bind(null,l,t,e,u,a,n,f,i,c,v,g,S,null,m,h)),tu(l,e,f,!v);return}Q1(l,t,e,u,a,n,f,i,c,v,g,S)}function Wg(l){for(var t=l;;){var u=t.tag;if((u===0||u===11||u===15)&&t.flags&16384&&(u=t.updateQueue,u!==null&&(u=u.stores,u!==null)))for(var a=0;a<u.length;a++){var n=u[a],e=n.getSnapshot;n=n.value;try{if(!Vl(e(),n))return!1}catch{return!1}}if(u=t.child,t.subtreeFlags&16384&&u!==null)u.return=t,t=u;else{if(t===l)break;for(;t.sibling===null;){if(t.return===null||t.return===l)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function tu(l,t,u,a){t=Dv(l,t),t&=~mf,t&=~Hu,l.suspendedLanes|=t,l.pingedLanes&=~t,a&&(l.warmLanes|=t),a=l.expirationTimes;for(var n=t;0<n;){var e=31-Zl(n),f=1<<e;a[e]=-1,n&=~f}u!==0&&Cv(l,u,t)}function pf(){return(x&6)===0?(wn(0,!1),!1):!0}function R0(){if(H!==null){if(X===0)var l=H.return;else l=H,Ut=Lu=null,g0(l),ra=null,Dn=0,l=H;for(;l!==null;)ey(l.alternate,l),l=l.return;H=null}}function Ca(l,t){var u=l.timeoutHandle;return u!==-1&&(l.timeoutHandle=-1,ss(u)),u=l.cancelPendingCommit,u!==null&&(l.cancelPendingCommit=null,u()),bt=0,R0(),V=l,H=u=Ct(l.current,null),Y=t,X=0,pl=null,lu=!1,Za=Qn(l,t),H0=!1,Da=Gl=mf=Hu=Su=P=0,Dl=En=null,Ac=!1,Bt=Dv(l,t),_f(),u}function Ry(l,t){D=null,_.H=nf,t===Xa||t===Mf?(t=m1(),X=3):t===i0?(t=m1(),X=4):X=t===O0?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,pl=t,H===null&&(P=1,ef(l,kl(t,l.current)))}function Yy(){var l=rl.current;return l===null?!0:(Y&4194048)===Y?bl===null:(Y&62914560)===Y||(Y&536870912)!==0?l===bl:!1}function py(){var l=_.H;return _.H=nf,l===null?nf:l}function qy(){var l=_.A;return _.A=Jg,l}function hf(){P=4,lu||(Y&4194048)!==Y&&rl.current!==null||(Za=!0),(Su&134217727)===0&&(Hu&134217727)===0||V===null||tu(V,Y,Gl,!1)}function Ai(l,t,u){var a=x;x|=2;var n=py(),e=qy();(V!==l||Y!==t)&&(df=null,Ca(l,t)),t=!1;var f=P;l:do try{if(X!==0&&H!==null){var i=H,c=pl;switch(X){case 8:R0(),f=6;break l;case 3:case 2:case 9:case 6:rl.current===null&&(t=!0);var v=X;if(X=0,pl=null,da(l,i,c,v),u&&Za){f=0;break l}break;default:v=X,X=0,pl=null,da(l,i,c,v)}}Fg(),f=P;break}catch(g){Ry(l,g)}while(!0);return t&&l.shellSuspendCounter++,Ut=Lu=null,x=a,_.H=n,_.A=e,H===null&&(V=null,Y=0,_f()),f}function Fg(){for(;H!==null;)xy(H)}function $g(l,t){var u=x;x|=2;var a=py(),n=qy();V!==l||Y!==t?(df=null,yf=Xl()+500,Ca(l,t)):Za=Qn(l,t);l:do try{if(X!==0&&H!==null){t=H;var e=pl;t:switch(X){case 1:X=0,pl=null,da(l,t,e,1);break;case 2:case 9:if(v1(e)){X=0,pl=null,X1(t);break}t=function(){X!==2&&X!==9||V!==l||(X=7),_t(l)},e.then(t,t);break l;case 3:X=7;break l;case 4:X=5;break l;case 7:v1(e)?(X=0,pl=null,X1(t)):(X=0,pl=null,da(l,t,e,7));break;case 5:var f=null;switch(H.tag){case 26:f=H.memoizedState;case 5:case 27:var i=H;if(f?id(f):i.stateNode.complete){X=0,pl=null;var c=i.sibling;if(c!==null)H=c;else{var v=i.return;v!==null?(H=v,qf(v)):H=null}break t}}X=0,pl=null,da(l,t,e,5);break;case 6:X=0,pl=null,da(l,t,e,6);break;case 8:R0(),P=6;break l;default:throw Error(r(462))}}kg();break}catch(g){Ry(l,g)}while(!0);return Ut=Lu=null,_.H=a,_.A=n,x=u,H!==null?0:(V=null,Y=0,_f(),P)}function kg(){for(;H!==null&&!hh();)xy(H)}function xy(l){var t=ny(l.alternate,l,Bt);l.memoizedProps=l.pendingProps,t===null?qf(l):H=t}function X1(l){var t=l,u=t.alternate;switch(t.tag){case 15:case 0:t=M1(u,t,t.pendingProps,t.type,void 0,Y);break;case 11:t=M1(u,t,t.pendingProps,t.type.render,t.ref,Y);break;case 5:g0(t);var a=t;a===ml&&(U?(ke(a),a.tag===5&&a.stateNode!=null&&(w=a.stateNode)):(ke(a),U=!0));default:ey(u,t),t=H=fm(t,Bt),t=ny(u,t,Bt)}l.memoizedProps=l.pendingProps,t===null?qf(l):H=t}function da(l,t,u,a){Ut=Lu=null,g0(t),ra=null,Dn=0;var n=t.return;try{if(Gg(l,n,t,u,Y)){P=1,ef(l,kl(u,l.current)),H=null;return}}catch(e){if(n!==null)throw H=n,e;P=1,ef(l,kl(u,l.current)),H=null;return}t.flags&32768?(U||a===1?l=!0:Za||(Y&536870912)!==0?l=!1:(lu=l=!0,(a===2||a===9||a===3||a===6)&&(a=rl.current,a!==null&&a.tag===13&&(a.flags|=16384))),By(t,l)):qf(t)}function qf(l){var t=l;do{if((t.flags&32768)!==0){By(t,lu);return}l=t.return;var u=jg(t.alternate,t,Bt);if(u!==null){H=u;return}if(t=t.sibling,t!==null){H=t;return}H=t=l}while(t!==null);P===0&&(P=5)}function By(l,t){do{var u=Vg(l.alternate,l);if(u!==null){u.flags&=32767,H=u;return}if(u=l.return,u!==null&&(u.flags|=32768,u.subtreeFlags=0,u.deletions=null),!t&&(l=l.sibling,l!==null)){H=l;return}H=l=u}while(l!==null);P=6,H=null}function Q1(l,t,u,a,n,e,f,i,c,v,g,S){l.cancelPendingCommit=null;do xf();while(k!==0);if((x&6)!==0)throw Error(r(327));if(t!==null){if(t===l.current)throw Error(r(177));l===V&&(H=V=null,Y=0),Xu=t,ft=l,bt=u,Mc=n,Uy=a,Ig(l,t,u,f,i,c,S)}}function Ig(l,t,u,a,n,e,f){var i=t.lanes|t.childLanes;if(Nc=i,i|=t0,_h(l,u,i,a,n,e),za=null,(u&335544064)===u?(Oa=Ng(l),a=10262):(Oa=null,a=10256),(t.subtreeFlags&a)!==0||(t.flags&a)!==0?(l.callbackNode=null,l.callbackPriority=0,ns(Je,function(){return Hc(),null})):(l.callbackNode=null,l.callbackPriority=0),of=!1,a=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||a){a=_.T,_.T=null,n=B.p,B.p=2,e=x,x|=4;try{Lg(l,t,u)}finally{x=e,B.p=n,_.T=a}}k=1,of?ba=zs(f,l.containerInfo,Oa,Dc,Uc,ls,Cc,Hc,Pg,null,null):(Dc(),Uc(),Cc())}function Pg(l){if(k!==0){var t=ft.onRecoverableError;t(l,{componentStack:null})}}function ls(){k===3&&(k=0,zy(Xu,ft),k=4)}function Dc(){if(k===1){k=0;var l=ft,t=Xu,u=bt,a=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||a){a=_.T,_.T=null;var n=B.p;B.p=2;var e=x;x|=4;try{cn=vf=!1,Ey(t,l,u),u=qc;var f=Iv(l.containerInfo),i=u.focusedElem,c=u.selectionRange;if(f!==i&&i&&i.ownerDocument&&kv(i.ownerDocument.documentElement,i)){if(c!==null&&l0(i)){var v=c.start,g=c.end;if(g===void 0&&(g=v),"selectionStart"in i)i.selectionStart=v,i.selectionEnd=Math.min(g,i.value.length);else{var S=i.ownerDocument||document,m=S&&S.defaultView||window;if(m.getSelection){var h=m.getSelection(),T=i.textContent.length,b=Math.min(c.start,T),M=c.end===void 0?b:Math.min(c.end,T);!h.extend&&b>M&&(f=M,M=b,b=f);var y=u1(i,b),o=u1(i,M);if(y&&o&&(h.rangeCount!==1||h.anchorNode!==y.node||h.anchorOffset!==y.offset||h.focusNode!==o.node||h.focusOffset!==o.offset)){var d=S.createRange();d.setStart(y.node,y.offset),h.removeAllRanges(),b>M?(h.addRange(d),h.extend(o.node,o.offset)):(d.setEnd(o.node,o.offset),h.addRange(d))}}}}for(S=[],h=i;h=h.parentNode;)h.nodeType===1&&S.push({element:h,left:h.scrollLeft,top:h.scrollTop});for(typeof i.focus=="function"&&i.focus(),i=0;i<S.length;i++){var s=S[i];s.element.scrollLeft=s.left,s.element.scrollTop=s.top}}qa=!!pc,qc=pc=null}finally{x=e,B.p=n,_.T=a}}l.current=t,k=2}}function Uc(){if(k===2){k=0;var l=ft,t=Xu,u=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||u){u=_.T,_.T=null;var a=B.p;B.p=2;var n=x;x|=4;try{hy(l,t.alternate,t)}finally{x=n,B.p=a,_.T=u}}k=3}}function Cc(){if(k===4||k===3){k=0;var l=ba;ba=null,gh();var t=ft,u=Xu,a=bt,n=Uy,e=(a&335544064)===a?10262:10256;if((u.subtreeFlags&e)!==0||(u.flags&e)!==0?k=5:(k=0,Xu=ft=null,Gy(t,t.pendingLanes)),e=t.pendingLanes,e===0&&(ou=null),Wc(a),u=u.stateNode,Ql&&typeof Ql.onCommitFiberRoot=="function")try{Ql.onCommitFiberRoot(Xn,u,void 0,(u.current.flags&128)===128)}catch{}if(n!==null){u=_.T,e=B.p,B.p=2,_.T=null;try{for(var f=t.onRecoverableError,i=0;i<n.length;i++){var c=n[i];f(c.value,{componentStack:c.stack})}}finally{_.T=u,B.p=e}}if(n=za,f=Oa,Oa=null,n!==null&&(za=null,f===null&&(f=[]),l!==null))for(c=0;c<n.length;c++)u=(0,n[c])(f),u!==void 0&&l.finished.finally(u);(bt&3)!==0&&xf(),_t(t),e=t.pendingLanes,(a&261930)!==0&&(e&42)!==0?t===Be?bn++:(bn=0,Be=t):(bn=0,Be=null),wn(0,!1)}}function Gy(l,t){(l.pooledCacheLanes&=t)===0&&(t=l.pooledCache,t!=null&&(l.pooledCache=null,Ln(t)))}function xf(){return ba!==null&&(ba.skipTransition(),ba=null),Dc(),Uc(),Cc(),Hc()}function Hc(){if(k!==5)return!1;var l=ft,t=Nc;Nc=0;var u=Wc(bt),a=_.T,n=B.p;try{B.p=32>u?32:u,_.T=null,u=Mc,Mc=null;var e=ft,f=bt;if(k=0,Xu=ft=null,bt=0,(x&6)!==0)throw Error(r(331));var i=x;if(x|=4,Ny(e.current),Oy(e,e.current,f,u),x=i,wn(0,!1),Ql&&typeof Ql.onPostCommitFiberRoot=="function")try{Ql.onPostCommitFiberRoot(Xn,e)}catch{}return!0}finally{B.p=n,_.T=a,Gy(l,t)}}function Z1(l,t,u){t=kl(u,t),t=vc(l.stateNode,t,2),l=fu(l,t,2),l!==null&&(Zn(l,2),_t(l))}function Z(l,t,u){if(l.tag===3)Z1(l,l,u);else for(;t!==null;){if(t.tag===3){Z1(t,l,u);break}else if(t.tag===1){var a=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(ou===null||!ou.has(a))){l=kl(u,l),u=Pm(2),a=fu(t,u,2),a!==null&&(ly(u,a,t,l),Zn(a,2),_t(a));break}}t=t.return}}function Ni(l,t,u){var a=l.pingCache;if(a===null){a=l.pingCache=new wg;var n=new Set;a.set(t,n)}else n=a.get(t),n===void 0&&(n=new Set,a.set(t,n));n.has(u)||(H0=!0,n.add(u),l=ts.bind(null,l,t,u),t.then(l,l))}function ts(l,t,u){var a=l.pingCache;a!==null&&a.delete(t),l.pingedLanes|=l.suspendedLanes&u,l.warmLanes&=~u,V===l&&(Y&u)===u&&((P===4||P===3&&(Y&62914560)===Y&&300>Xl()-Yf)&&(x&2)===0?Ca(l,0):mf|=u,Da===Y&&(Da=0)),_t(l)}function Xy(l,t){t===0&&(t=Uv()),l=Vu(l,t),l!==null&&(Zn(l,t),_t(l))}function us(l){var t=l.memoizedState,u=0;t!==null&&(u=t.retryLane),Xy(l,u)}function as(l,t){var u=0;switch(l.tag){case 31:case 13:var a=l.stateNode,n=l.memoizedState;n!==null&&(u=n.retryLane);break;case 19:a=l.stateNode;break;case 22:a=l.stateNode._retryCache;break;default:throw Error(r(314))}a!==null&&a.delete(t),Xy(l,u)}function ns(l,t){return Jc(l,t)}var Ha=null,ta=null,Rc=!1,gf=!1,Mi=!1,uu=0;function _t(l){l!==ta&&l.next===null&&(ta===null?Ha=ta=l:ta=ta.next=l),gf=!0,Rc||(Rc=!0,fs())}function wn(l,t){if(!Mi&&gf){Mi=!0;do for(var u=!1,a=Ha;a!==null;){if(!t)if(l!==0){var n=a.pendingLanes;if(n===0)var e=0;else{var f=a.suspendedLanes,i=a.pingedLanes;e=(1<<31-Zl(42|l)+1)-1,e&=n&~(f&~i),e=e&201326741?e&201326741|1:e?e|2:0}e!==0&&(u=!0,j1(a,e))}else e=Y,e=Tf(a,a===V?e:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(e&3)===0||Qn(a,e)||(u=!0,j1(a,e));a=a.next}while(u);Mi=!1}}function es(){Qy()}function Qy(){gf=Rc=!1;var l=0;uu!==0&&gs()&&(l=uu);for(var t=Xl(),u=null,a=Ha;a!==null;){var n=a.next,e=Zy(a,t);e===0?(a.next=null,u===null?Ha=n:u.next=n,n===null&&(ta=u)):(u=a,(l!==0||(e&3)!==0)&&(gf=!0)),a=n}k!==0&&k!==5||wn(l,!1),uu!==0&&(uu=0)}function Zy(l,t){for(var u=l.suspendedLanes,a=l.pingedLanes,n=l.expirationTimes,e=l.pendingLanes&-62914561;0<e;){var f=31-Zl(e),i=1<<f,c=n[f];c===-1?((i&u)===0||(i&a)!==0)&&(n[f]=Oh(i,t)):c<=t&&(l.expiredLanes|=i),e&=~i}if(t=V,u=Y,u=Tf(l,l===t?u:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),a=l.callbackNode,u===0||l===t&&(X===2||X===9)||l.cancelPendingCommit!==null)return a!==null&&a!==null&&ei(a),l.callbackNode=null,l.callbackPriority=0;if((u&3)===0||Qn(l,u)){if(t=u&-u,t===l.callbackPriority)return t;switch(a!==null&&ei(a),Wc(u)){case 2:case 8:u=Nv;break;case 32:u=Je;break;case 268435456:u=Mv;break;default:u=Je}return a=jy.bind(null,l),u=Jc(u,a),l.callbackPriority=t,l.callbackNode=u,t}return a!==null&&a!==null&&ei(a),l.callbackPriority=2,l.callbackNode=null,2}function jy(l,t){if(k!==0&&k!==5)return l.callbackNode=null,l.callbackPriority=0,null;var u=l.callbackNode;if(xf()&&l.callbackNode!==u)return null;var a=Y;return a=Tf(l,l===V?a:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),a===0?null:(Hy(l,a,t),Zy(l,Xl()),l.callbackNode!=null&&l.callbackNode===u?jy.bind(null,l):null)}function j1(l,t){if(xf())return null;Hy(l,t,!0)}function fs(){Ss(function(){(x&6)!==0?Jc(Av,es):Qy()})}function Y0(){if(uu===0){var l=qu;l===0&&(l=ne,ne<<=1,(ne&261888)===0&&(ne=256)),uu=l}return uu}function V1(l){return l==null||typeof l=="symbol"||typeof l=="boolean"?null:typeof l=="function"?l:Ae(l)}function is(l,t,u,a,n){if(t==="submit"&&u&&u.stateNode===n){var e=V1((n[Yl]||null).action),f=a.submitter;f&&(t=(t=f[Yl]||null)?V1(t.formAction):f.getAttribute("formAction"),t!==null&&(e=t,f=null));var i=new bf("action","action",null,a,n);l.push({event:i,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(uu!==0){var c=new FormData(n,f);cc(u,{pending:!0,data:c,method:n.method,action:e},null,c)}}else typeof e=="function"&&(i.preventDefault(),c=new FormData(n,f),cc(u,{pending:!0,data:c,method:n.method,action:e},e,c))},currentTarget:n}]})}}for(Te=0;Te<ki.length;Te++)Ee=ki[Te],L1=Ee.toLowerCase(),K1=Ee[0].toUpperCase()+Ee.slice(1),it(L1,"on"+K1);var Ee,L1,K1,Te;it(lm,"onAnimationEnd");it(tm,"onAnimationIteration");it(um,"onAnimationStart");it("dblclick","onDoubleClick");it("focusin","onFocus");it("focusout","onBlur");it(rg,"onTransitionRun");it(Tg,"onTransitionStart");it(Eg,"onTransitionCancel");it(am,"onTransitionEnd");Aa("onMouseEnter",["mouseout","mouseover"]);Aa("onMouseLeave",["mouseout","mouseover"]);Aa("onPointerEnter",["pointerout","pointerover"]);Aa("onPointerLeave",["pointerout","pointerover"]);Zu("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Zu("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Zu("onBeforeInput",["compositionend","keypress","textInput","paste"]);Zu("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Zu("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Zu("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Hn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),cs=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Hn));function Vy(l,t){t=(t&4)!==0;for(var u=0;u<l.length;u++){var a=l[u],n=a.event;a=a.listeners;l:{var e=void 0;if(t)for(var f=a.length-1;0<=f;f--){var i=a[f],c=i.instance,v=i.currentTarget;if(i=i.listener,c!==e&&n.isPropagationStopped())break l;e=i,n.currentTarget=v;try{e(n)}catch(g){We(g)}n.currentTarget=null,e=c}else for(f=0;f<a.length;f++){if(i=a[f],c=i.instance,v=i.currentTarget,i=i.listener,c!==e&&n.isPropagationStopped())break l;e=i,n.currentTarget=v;try{e(n)}catch(g){We(g)}n.currentTarget=null,e=c}}}}function C(l,t){var u=t[Xo];u===void 0&&(u=t[Xo]=new Set);var a=l+"__bubble";u.has(a)||(Ly(t,l,2,!1),u.add(a))}function Di(l,t,u){var a=0;t&&(a|=4),Ly(u,l,a,t)}var be="_reactListening"+Math.random().toString(36).slice(2);function p0(l){if(!l[be]){l[be]=!0,qv.forEach(function(u){u!=="selectionchange"&&(cs.has(u)||Di(u,!1,l),Di(u,!0,l))});var t=l.nodeType===9?l:l.ownerDocument;t===null||t[be]||(t[be]=!0,Di("selectionchange",!1,t))}}function Ly(l,t,u,a){switch(hd(t)){case 2:var n=l2;break;case 8:n=t2;break;default:n=Z0}u=n.bind(null,t,u,l),n=void 0,!wi||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(n=!0),a?n!==void 0?l.addEventListener(t,u,{capture:!0,passive:n}):l.addEventListener(t,u,!0):n!==void 0?l.addEventListener(t,u,{passive:n}):l.addEventListener(t,u,!1)}function Ui(l,t,u,a,n){var e=a;if((t&1)===0&&(t&2)===0&&a!==null)l:for(;;){if(a===null)return;var f=a.tag;if(f===3||f===4){var i=a.stateNode.containerInfo;if(i===n)break;if(f===4)for(f=a.return;f!==null;){var c=f.tag;if((c===3||c===4)&&f.stateNode.containerInfo===n)return;f=f.return}for(;i!==null;){if(f=Au(i),f===null)return;if(c=f.tag,c===5||c===6||c===26||c===27){a=e=f;continue l}i=i.parentNode}}a=a.return}Vv(function(){var v=e,g=$c(u),S=[];l:{var m=nm.get(l);if(m!==void 0){var h=bf,T=l;switch(l){case"keypress":if(Me(u)===0)break l;case"keydown":case"keyup":h=Wh;break;case"focusin":T="focus",h=mi;break;case"focusout":T="blur",h=mi;break;case"beforeblur":case"afterblur":h=mi;break;case"click":if(u.button===2)break l;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=wo;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=xh;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=Ph;break;case lm:case tm:case um:h=Xh;break;case am:h=tg;break;case"scroll":case"scrollend":h=ph;break;case"wheel":h=ag;break;case"copy":case"cut":case"paste":h=Zh;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=Fo;break;case"submit":h=kh;break;case"toggle":case"beforetoggle":h=eg}var b=(t&4)!==0,M=!b&&(l==="scroll"||l==="scrollend"),y=b?m!==null?m+"Capture":null:m;b=[];for(var o=v,d;o!==null;){var s=o;if(d=s.stateNode,s=s.tag,s!==5&&s!==26&&s!==27||d===null||y===null||(s=On(o,y),s!=null&&b.push(Rn(o,s,d))),M)break;o=o.return}0<b.length&&(m=new h(m,T,null,u,g),S.push({event:m,listeners:b}))}}if((t&7)===0){l:{if(h=l==="mouseover"||l==="pointerover",m=l==="mouseout"||l==="pointerout",h&&u!==Ji&&(T=u.relatedTarget||u.fromElement)&&(Au(T)||T[Ba]))break l;(m||h)&&(T=g.window===g?g:(h=g.ownerDocument)?h.defaultView||h.parentWindow:window,m?(h=u.relatedTarget||u.toElement,m=v,h=h?Au(h):null,h!==null&&(M=Gn(h),b=h.tag,h!==M||b!==5&&b!==27&&b!==6)&&(h=null)):(m=null,h=v),m!==h&&(b=wo,s="onMouseLeave",y="onMouseEnter",o="mouse",(l==="pointerout"||l==="pointerover")&&(b=Fo,s="onPointerLeave",y="onPointerEnter",o="pointer"),M=m==null?T:en(m),d=h==null?T:en(h),T=new b(s,o+"leave",m,u,g),T.target=M,T.relatedTarget=d,s=null,Au(g)===v&&(b=new b(y,o+"enter",h,u,g),b.target=d,b.relatedTarget=M,s=b),M=s,b=m&&h?pi(m,h,os):null,m!==null&&J1(S,T,m,b,!1),h!==null&&M!==null&&J1(S,M,h,b,!0)))}l:{if(m=v?en(v):window,h=m.nodeName&&m.nodeName.toLowerCase(),h==="select"||h==="input"&&m.type==="file")var E=Po;else if(Io(m))if(Fv)E=gg;else{E=dg;var R=yg}else h=m.nodeName,!h||h.toLowerCase()!=="input"||m.type!=="checkbox"&&m.type!=="radio"?v&&Fc(v.elementType)&&(E=Po):E=hg;if(E&&(E=E(l,v))){Wv(S,E,u,g);break l}R&&R(l,m,v)}switch(R=v?en(v):window,l){case"focusin":(Io(R)||R.contentEditable==="true")&&(ia=R,Fi=v,mn=null);break;case"focusout":mn=Fi=ia=null;break;case"mousedown":$i=!0;break;case"contextmenu":case"mouseup":case"dragend":$i=!1,a1(S,u,g);break;case"selectionchange":if(Sg)break;case"keydown":case"keyup":a1(S,u,g)}var z;if(Pc)l:{switch(l){case"compositionstart":var O="onCompositionStart";break l;case"compositionend":O="onCompositionEnd";break l;case"compositionupdate":O="onCompositionUpdate";break l}O=void 0}else fa?Jv(l,u)&&(O="onCompositionEnd"):l==="keydown"&&u.keyCode===229&&(O="onCompositionStart");O&&(Kv&&u.locale!=="ko"&&(fa||O!=="onCompositionStart"?O==="onCompositionEnd"&&fa&&(z=Lv()):(It=g,kc="value"in It?It.value:It.textContent,fa=!0)),R=sf(v,O),0<R.length&&(O=new Wo(O,l,null,u,g),S.push({event:O,listeners:R}),z?O.data=z:(z=wv(u),z!==null&&(O.data=z)))),(z=ig?cg(l,u):og(l,u))&&(O=sf(v,"onBeforeInput"),0<O.length&&(R=new Wo("onBeforeInput","beforeinput",null,u,g),S.push({event:R,listeners:O}),R.data=z)),is(S,l,v,u,g)}Vy(S,t)})}function Rn(l,t,u){return{instance:l,listener:t,currentTarget:u}}function sf(l,t){for(var u=t+"Capture",a=[];l!==null;){var n=l,e=n.stateNode;if(n=n.tag,n!==5&&n!==26&&n!==27||e===null||(n=On(l,u),n!=null&&a.unshift(Rn(l,n,e)),n=On(l,t),n!=null&&a.push(Rn(l,n,e))),l.tag===3)return a;l=l.return}return[]}function os(l){if(l===null)return null;do l=l.return;while(l&&l.tag!==5&&l.tag!==27);return l||null}function J1(l,t,u,a,n){for(var e=t._reactName,f=[];u!==null&&u!==a;){var i=u,c=i.alternate,v=i.stateNode;if(i=i.tag,c!==null&&c===a)break;i!==5&&i!==26&&i!==27||v===null||(c=v,n?(v=On(u,e),v!=null&&f.unshift(Rn(u,v,c))):n||(v=On(u,e),v!=null&&f.push(Rn(u,v,c)))),u=u.return}f.length!==0&&l.push({event:t,listeners:f})}var vs=/\r\n?/g,ms=/\u0000|\uFFFD/g;function w1(l){return(typeof l=="string"?l:""+l).replace(vs,`
`).replace(ms,"")}function Ky(l,t){return t=w1(t),w1(l)===t}function Q(l,t,u,a,n,e){switch(u){case"children":if(typeof a=="string")t==="body"||t==="textarea"&&a===""||Na(l,a);else if(typeof a=="number"||typeof a=="bigint")t!=="body"&&Na(l,""+a);else return;break;case"className":ie(l,"class",a);break;case"tabIndex":ie(l,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":ie(l,u,a);break;case"style":jv(l,a,e);return;case"data":if(t!=="object"){ie(l,"data",a);break}case"src":case"href":if(a===""&&(t!=="a"||u!=="href")){l.removeAttribute(u);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){l.removeAttribute(u);break}a=Ae(a),l.setAttribute(u,a);break;case"action":case"formAction":if(typeof a=="function"){l.setAttribute(u,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof e=="function"&&(u==="formAction"?(t!=="input"&&Q(l,t,"name",n.name,n,null),Q(l,t,"formEncType",n.formEncType,n,null),Q(l,t,"formMethod",n.formMethod,n,null),Q(l,t,"formTarget",n.formTarget,n,null)):(Q(l,t,"encType",n.encType,n,null),Q(l,t,"method",n.method,n,null),Q(l,t,"target",n.target,n,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){l.removeAttribute(u);break}a=Ae(a),l.setAttribute(u,a);break;case"onClick":a!=null&&(l.onclick=St);return;case"onScroll":a!=null&&C("scroll",l);return;case"onScrollEnd":a!=null&&C("scrollend",l);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(r(61));if(u=a.__html,u!=null){if(n.children!=null)throw Error(r(60));e?.__html!==u&&(l.innerHTML=u)}}break;case"multiple":l.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":l.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){l.removeAttribute("xlink:href");break}u=Ae(a),l.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",u);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?l.setAttribute(u,a):l.removeAttribute(u);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?l.setAttribute(u,""):l.removeAttribute(u);break;case"capture":case"download":a===!0?l.setAttribute(u,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?l.setAttribute(u,a):l.removeAttribute(u);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?l.setAttribute(u,a):l.removeAttribute(u);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?l.removeAttribute(u):l.setAttribute(u,a);break;case"popover":C("beforetoggle",l),C("toggle",l),_e(l,"popover",a);break;case"xlinkActuate":Nt(l,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":Nt(l,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":Nt(l,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":Nt(l,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":Nt(l,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":Nt(l,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":Nt(l,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":Nt(l,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":Nt(l,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":_e(l,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<u.length)||u[0]!=="o"&&u[0]!=="O"||u[1]!=="n"&&u[1]!=="N")u=Rh.get(u)||u,_e(l,u,a);else return}q=!0}function Yc(l,t,u,a,n,e){switch(u){case"style":jv(l,a,e);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(r(61));if(u=a.__html,u!=null){if(n.children!=null)throw Error(r(60));e?.__html!==u&&(l.innerHTML=u)}}break;case"children":if(typeof a=="string")Na(l,a);else if(typeof a=="number"||typeof a=="bigint")Na(l,""+a);else return;break;case"onScroll":a!=null&&C("scroll",l);return;case"onScrollEnd":a!=null&&C("scrollend",l);return;case"onClick":a!=null&&(l.onclick=St);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!xv.hasOwnProperty(u))l:{if(u[0]==="o"&&u[1]==="n"&&(n=u.endsWith("Capture"),e=u.slice(2,n?u.length-7:void 0),t=l[Yl]||null,t=t!=null?t[u]:null,typeof t=="function"&&l.removeEventListener(e,t,n),typeof a=="function")){typeof t!="function"&&t!==null&&(u in l?l[u]=null:l.hasAttribute(u)&&l.removeAttribute(u)),l.addEventListener(e,a,n);break l}q=!0,u in l?l[u]=a:a===!0?l.setAttribute(u,""):_e(l,u,a)}return}q=!0}function Sl(l,t,u){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":C("error",l),C("load",l);var a=!1,n=!1,e;for(e in u)if(u.hasOwnProperty(e)){var f=u[e];if(f!=null)switch(e){case"src":a=!0;break;case"srcSet":n=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,t));default:Q(l,t,e,f,u,null)}}n&&Q(l,t,"srcSet",u.srcSet,u,null),a&&Q(l,t,"src",u.src,u,null);return;case"input":C("invalid",l);var i=e=f=n=null,c=null,v=null;for(a in u)if(u.hasOwnProperty(a)){var g=u[a];if(g!=null)switch(a){case"name":n=g;break;case"type":f=g;break;case"checked":c=g;break;case"defaultChecked":v=g;break;case"value":e=g;break;case"defaultValue":i=g;break;case"children":case"dangerouslySetInnerHTML":if(g!=null)throw Error(r(137,t));break;default:Q(l,t,a,g,u,null)}}Xv(l,e,i,c,v,f,n,!1);return;case"select":C("invalid",l),a=f=e=null;for(n in u)if(u.hasOwnProperty(n)&&(i=u[n],i!=null))switch(n){case"value":e=i;break;case"defaultValue":f=i;break;case"multiple":a=i;default:Q(l,t,n,i,u,null)}t=e,u=f,l.multiple=!!a,t!=null?ga(l,!!a,t,!1):u!=null&&ga(l,!!a,u,!0);return;case"textarea":C("invalid",l),e=n=a=null;for(f in u)if(u.hasOwnProperty(f)&&(i=u[f],i!=null))switch(f){case"value":a=i;break;case"defaultValue":n=i;break;case"children":e=i;break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(r(91));break;default:Q(l,t,f,i,u,null)}Zv(l,a,n,e);return;case"option":for(c in u)if(u.hasOwnProperty(c)&&(a=u[c],a!=null))switch(c){case"selected":l.selected=a&&typeof a!="function"&&typeof a!="symbol";break;default:Q(l,t,c,a,u,null)}return;case"dialog":C("beforetoggle",l),C("toggle",l),C("cancel",l),C("close",l);break;case"iframe":case"object":C("load",l);break;case"video":case"audio":for(a=0;a<Hn.length;a++)C(Hn[a],l);break;case"image":C("error",l),C("load",l);break;case"details":C("toggle",l);break;case"embed":case"source":case"link":C("error",l),C("load",l);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(v in u)if(u.hasOwnProperty(v)&&(a=u[v],a!=null))switch(v){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,t));default:Q(l,t,v,a,u,null)}return;default:if(Fc(t)){for(g in u)u.hasOwnProperty(g)&&(a=u[g],a!==void 0&&Yc(l,t,g,a,u,void 0));return}}for(i in u)u.hasOwnProperty(i)&&(a=u[i],a!=null&&Q(l,t,i,a,u,null))}var ys={};function ds(l,t,u,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var n=null,e=null,f=null,i=null,c=null,v=null,g=null;for(h in u){var S=u[h];if(u.hasOwnProperty(h)&&S!=null)switch(h){case"checked":break;case"value":break;case"defaultValue":c=S;default:a.hasOwnProperty(h)||Q(l,t,h,null,a,S)}}for(var m in a){var h=a[m];if(S=u[m],a.hasOwnProperty(m)&&(h!=null||S!=null))switch(m){case"type":h!==S&&(q=!0),e=h;break;case"name":h!==S&&(q=!0),n=h;break;case"checked":h!==S&&(q=!0),v=h;break;case"defaultChecked":h!==S&&(q=!0),g=h;break;case"value":h!==S&&(q=!0),f=h;break;case"defaultValue":h!==S&&(q=!0),i=h;break;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(r(137,t));break;default:h!==S&&Q(l,t,m,h,a,S)}}Ki(l,f,i,c,v,g,e,n);return;case"select":h=f=i=m=null;for(e in u)if(c=u[e],u.hasOwnProperty(e)&&c!=null)switch(e){case"value":break;case"multiple":h=c;default:a.hasOwnProperty(e)||Q(l,t,e,null,a,c)}for(n in a)if(e=a[n],c=u[n],a.hasOwnProperty(n)&&(e!=null||c!=null))switch(n){case"value":e!==c&&(q=!0),m=e;break;case"defaultValue":e!==c&&(q=!0),i=e;break;case"multiple":e!==c&&(q=!0),f=e;default:e!==c&&Q(l,t,n,e,a,c)}t=i,u=f,a=h,m!=null?ga(l,!!u,m,!1):!!a!=!!u&&(t!=null?ga(l,!!u,t,!0):ga(l,!!u,u?[]:"",!1));return;case"textarea":h=m=null;for(i in u)if(n=u[i],u.hasOwnProperty(i)&&n!=null&&!a.hasOwnProperty(i))switch(i){case"value":break;case"children":break;default:Q(l,t,i,null,a,n)}for(f in a)if(n=a[f],e=u[f],a.hasOwnProperty(f)&&(n!=null||e!=null))switch(f){case"value":n!==e&&(q=!0),m=n;break;case"defaultValue":n!==e&&(q=!0),h=n;break;case"children":break;case"dangerouslySetInnerHTML":if(n!=null)throw Error(r(91));break;default:n!==e&&Q(l,t,f,n,a,e)}Qv(l,m,h);return;case"option":for(var T in u)if(m=u[T],u.hasOwnProperty(T)&&m!=null&&!a.hasOwnProperty(T))switch(T){case"selected":l.selected=!1;break;default:Q(l,t,T,null,a,m)}for(c in a)if(m=a[c],h=u[c],a.hasOwnProperty(c)&&m!==h&&(m!=null||h!=null))switch(c){case"selected":m!==h&&(q=!0),l.selected=m&&typeof m!="function"&&typeof m!="symbol";break;default:Q(l,t,c,m,a,h)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var b in u)m=u[b],u.hasOwnProperty(b)&&m!=null&&!a.hasOwnProperty(b)&&Q(l,t,b,null,a,m);for(v in a)if(m=a[v],h=u[v],a.hasOwnProperty(v)&&m!==h&&(m!=null||h!=null))switch(v){case"children":case"dangerouslySetInnerHTML":if(m!=null)throw Error(r(137,t));break;default:Q(l,t,v,m,a,h)}return;default:if(Fc(t)){for(var M in u)m=u[M],u.hasOwnProperty(M)&&m!==void 0&&!a.hasOwnProperty(M)&&Yc(l,t,M,void 0,a,m);for(g in a)m=a[g],h=u[g],!a.hasOwnProperty(g)||m===h||m===void 0&&h===void 0||Yc(l,t,g,m,a,h);return}}for(var y in u)m=u[y],u.hasOwnProperty(y)&&m!=null&&!a.hasOwnProperty(y)&&Q(l,t,y,null,a,m);for(S in a)m=a[S],h=u[S],!a.hasOwnProperty(S)||m===h||m==null&&h==null||Q(l,t,S,m,a,h)}function W1(l){switch(l){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function hs(){if(typeof performance.getEntriesByType=="function"){for(var l=0,t=0,u=performance.getEntriesByType("resource"),a=0;a<u.length;a++){var n=u[a],e=n.transferSize,f=n.initiatorType,i=n.duration;if(e&&i&&W1(f)){for(f=0,i=n.responseEnd,a+=1;a<u.length;a++){var c=u[a],v=c.startTime;if(v>i)break;var g=c.transferSize,S=c.initiatorType;g&&W1(S)&&(c=c.responseEnd,f+=g*(c<i?1:(i-v)/(c-v)))}if(--a,t+=8*(e+f)/(n.duration/1e3),l++,10<l)break}}if(0<l)return t/l/1e6}return navigator.connection&&(l=navigator.connection.downlink,typeof l=="number")?l:5}var pc=null,qc=null;function Yn(l){return l.nodeType===9?l:l.ownerDocument}function F1(l){switch(l){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Jy(l,t){if(l===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return l===1&&t==="foreignObject"?0:l}function wy(l,t,u,a){return u=Yn(u).createElement(l),u[dl]=a,u[Yl]=t,Sl(u,l,t),vl(u),u}function xc(l,t){return l==="textarea"||l==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Ci=null;function gs(){var l=window.event;return l&&l.type==="popstate"?l===Ci?!1:(Ci=l,!0):(Ci=null,!1)}var q0=typeof setTimeout=="function"?setTimeout:void 0,ss=typeof clearTimeout=="function"?clearTimeout:void 0,$1=typeof Promise=="function"?Promise:void 0,k1=typeof requestAnimationFrame=="function"?requestAnimationFrame:q0,Ss=typeof queueMicrotask=="function"?queueMicrotask:typeof $1<"u"?function(l){return $1.resolve(null).then(l).catch(rs)}:q0;function rs(l){setTimeout(function(){throw l})}function Tu(l){return l==="head"}function I1(l,t){var u=t,a=0;do{var n=u.nextSibling;if(l.removeChild(u),n&&n.nodeType===8)if(u=n.data,u==="/$"||u==="/&"){if(a===0){l.removeChild(n),xa(t);return}a--}else if(u==="$"||u==="$?"||u==="$~"||u==="$!"||u==="&")a++;else if(u==="html")Ri(l.ownerDocument.documentElement);else if(u==="head"){u=l.ownerDocument.head,Ri(u);for(var e=u.firstChild;e;){var f=e.nextSibling,i=e.nodeName;e[jn]||i==="SCRIPT"||i==="STYLE"||i==="LINK"&&e.rel.toLowerCase()==="stylesheet"||u.removeChild(e),e=f}}else u==="body"&&Ri(l.ownerDocument.body);u=n}while(u);xa(t)}function P1(l,t){var u=l;l=0;do{var a=u.nextSibling;if(u.nodeType===1?t?(u._stashedDisplay=u.style.display,u.style.display="none"):(u.style.display=u._stashedDisplay||"",u.getAttribute("style")===""&&u.removeAttribute("style")):u.nodeType===3&&(t?(u._stashedText=u.nodeValue,u.nodeValue=""):u.nodeValue=u._stashedText||""),a&&a.nodeType===8)if(u=a.data,u==="/$"){if(l===0)break;l--}else u!=="$"&&u!=="$?"&&u!=="$~"&&u!=="$!"||l++;u=a}while(u)}function Wy(l,t,u){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,l.style.viewTransitionName=t,u!=null&&(l.style.viewTransitionClass=u),u=getComputedStyle(l),u.display==="inline"){if(t=l.getClientRects(),t.length===1)var a=1;else for(var n=a=0;n<t.length;n++){var e=t[n];0<e.width&&0<e.height&&a++}a===1&&(l=l.style,l.display=t.length===1?"inline-block":"block",l.marginTop="-"+u.paddingTop,l.marginBottom="-"+u.paddingBottom)}}function Fy(l,t){l=l.style,t=t.style;var u=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;l.viewTransitionName=u==null||typeof u=="boolean"?"":(""+u).trim(),u=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,l.viewTransitionClass=u==null||typeof u=="boolean"?"":(""+u).trim(),l.display==="inline-block"&&(t==null?l.display=l.margin="":(u=t.display,l.display=u==null||typeof u=="boolean"?"":u,u=t.margin,u!=null?l.margin=u:(u=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],l.marginTop=u==null||typeof u=="boolean"?"":u,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],l.marginBottom=t==null||typeof t=="boolean"?"":t)))}function $y(l,t,u){return u=u.ownerDocument.defaultView,{rect:l,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=l.bottom&&0<=l.right&&l.top<=u.innerHeight&&l.left<=u.innerWidth}}function Bc(l){var t=l.getBoundingClientRect(),u=getComputedStyle(l);return $y(t,u,l)}function Ts(l){var t=l.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var u=getComputedStyle(l);return $y(t,u,l)}function Es(l){return l.documentElement.clientHeight}function bs(l){this.addEventListener("load",l),this.addEventListener("error",l)}function zs(l,t,u,a,n,e,f,i,c){var v=t.nodeType===9?t:t.ownerDocument;try{var g=v.startViewTransition({update:function(){var m=v.defaultView,h=m.navigation&&m.navigation.transition,T=v.fonts.status;a();var b=[];if(T==="loaded"&&(Es(v),v.fonts.status==="loading"&&b.push(v.fonts.ready)),T=b.length,l!==null)for(var M=l.suspenseyImages,y=0,o=0;o<M.length;o++){var d=M[o];if(!d.complete){var s=d.getBoundingClientRect();if(0<s.bottom&&0<s.right&&s.top<m.innerHeight&&s.left<m.innerWidth){if(y+=cd(d),y>Qe){b.length=T;break}d=new Promise(bs.bind(d)),b.push(d)}}}if(0<b.length)return m=Promise.race([Promise.all(b),new Promise(function(E){return setTimeout(E,500)})]).then(n,n),(h?Promise.allSettled([h.finished,m]):m).then(e,e);if(n(),h)return h.finished.then(e,e);e()},types:u});v.__reactViewTransition=g;var S=[];return g.ready.then(function(){for(var m=v.documentElement.getAnimations({subtree:!0}),h=0;h<m.length;h++){var T=m[h],b=T.effect,M=b.pseudoElement;if(M!=null&&M.startsWith("::view-transition")){S.push(T),T=b.getKeyframes();for(var y=M=void 0,o=!0,d=0;d<T.length;d++){var s=T[d],E=s.width;if(M===void 0)M=E;else if(M!==E){o=!1;break}if(E=s.height,y===void 0)y=E;else if(y!==E){o=!1;break}delete s.width,delete s.height,s.transform==="none"&&delete s.transform}o&&M!==void 0&&y!==void 0&&(b.setKeyframes(T),o=getComputedStyle(b.target,b.pseudoElement),o.width!==M||o.height!==y)&&(o=T[0],o.width=M,o.height=y,o=T[T.length-1],o.width=M,o.height=y,b.setKeyframes(T))}}f()},function(m){v.__reactViewTransition===g&&(v.__reactViewTransition=null);try{if(typeof m=="object"&&m!==null)switch(m.name){case"InvalidStateError":(m.message==="View transition was skipped because document visibility state is hidden."||m.message==="Skipping view transition because document visibility state has become hidden."||m.message==="Skipping view transition because viewport size changed."||m.message==="Transition was aborted because of invalid state")&&(m=null)}m!==null&&c(m)}finally{a(),n(),f()}}),g.finished.finally(function(){for(var m=0;m<S.length;m++)S[m].cancel();v.__reactViewTransition===g&&(v.__reactViewTransition=null),i()}),g}catch{return a(),n(),f(),null}}function Nu(l,t){this._scope=document.documentElement,this._selector="::view-transition-"+l+"("+t+")"}Nu.prototype.animate=function(l,t){return t=typeof t=="number"?{duration:t}:L({},t),t.pseudoElement=this._selector,this._scope.animate(l,t)};Nu.prototype.getAnimations=function(){for(var l=this._scope,t=this._selector,u=l.getAnimations({subtree:!0}),a=[],n=0;n<u.length;n++){var e=u[n].effect;e!==null&&e.target===l&&e.pseudoElement===t&&a.push(u[n])}return a};Nu.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function ky(l){return{name:l,group:new Nu("group",l),imagePair:new Nu("image-pair",l),old:new Nu("old",l),new:new Nu("new",l)}}function Ll(l){this._fragmentFiber=l,this._observers=this._eventListeners=null}Ll.prototype.addEventListener=function(l,t,u){var a=null,n=null;if(!(u!=null&&typeof u!="boolean"&&(a=u.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var e=this._eventListeners;if(Iy(e,l,t,u)===-1){var f=this,i=t;u!=null&&typeof u!="boolean"&&u.once===!0&&(i=function(c){f.removeEventListener(l,t,u),typeof t=="function"?t.call(this,c):t.handleEvent(c)}),a!==null&&(n=f.removeEventListener.bind(f,l,t,u),a.addEventListener("abort",n,{once:!0}),n=a.removeEventListener.bind(a,"abort",n)),a=Ra(u),e.push({type:l,listener:t,optionsOrUseCapture:u,attachedListener:i,cleanup:n}),Rl(this._fragmentFiber.child,!1,Os,l,i,a)}this._eventListeners=e}};function Os(l,t,u,a){return fl(l).addEventListener(t,u,a),!1}Ll.prototype.removeEventListener=function(l,t,u){var a=this._eventListeners;if(a!==null&&(t=Iy(a,l,t,u),t!==-1)){var n=a[t];u=n.attachedListener;var e=n.cleanup;n=Ra(n.optionsOrUseCapture),Rl(this._fragmentFiber.child,!1,_s,l,u,n),a.splice(t,1),e!==null&&e()}};function _s(l,t,u,a){return fl(l).removeEventListener(t,u,a),!1}function Ra(l){return l!=null&&typeof l!="boolean"&&(l.once===!0||l.signal instanceof AbortSignal)?{capture:l.capture,passive:l.passive}:l}function lv(l){return l==null?"c=0":typeof l=="boolean"?"c="+(l?"1":"0"):"c="+(l.capture?"1":"0")}function Iy(l,t,u,a){if(l.length===0)return-1;a=lv(a);for(var n=0;n<l.length;n++){var e=l[n];if(e.type===t&&e.listener===u&&lv(e.optionsOrUseCapture)===a)return n}return-1}Ll.prototype.dispatchEvent=function(l){var t=Qu(this._fragmentFiber);if(t===null)return!0;t=fl(t);var u=this._eventListeners;if(u!==null&&0<u.length||!l.bubbles){var a=t.nodeType===9?t.createComment(""):document.createTextNode("");if(u)for(var n=0;n<u.length;n++){var e=u[n];a.addEventListener(e.type,e.attachedListener,Ra(e.optionsOrUseCapture))}if(t.appendChild(a),l=a.dispatchEvent(l),u)for(n=0;n<u.length;n++)e=u[n],a.removeEventListener(e.type,e.attachedListener,Ra(e.optionsOrUseCapture));return t.removeChild(a),l}return t.dispatchEvent(l)};Ll.prototype.focus=function(l){Rl(this._fragmentFiber.child,!0,Py,l,void 0,void 0)};function Py(l,t){return l.tag===6?!1:(l=fl(l),xs(l,t))}Ll.prototype.focusLast=function(l){var t=[];Rl(this._fragmentFiber.child,!0,x0,t,void 0,void 0);for(var u=t.length-1;0<=u&&!Py(t[u],l);u--);};function x0(l,t){return t.push(l),!1}Ll.prototype.blur=function(){var l=Qu(this._fragmentFiber);l!==null&&(l=fl(l),l=Yn(l).activeElement,l!==null&&Rl(this._fragmentFiber.child,!1,As,l,void 0,void 0))};function As(l,t){return l.tag===6?!1:(l=fl(l),l===t||l.contains(t)?(t.blur(),!0):!1)}Ll.prototype.observeUsing=function(l){this._observers===null&&(this._observers=new Set),this._observers.add(l),Rl(this._fragmentFiber.child,!1,Ns,l,void 0,void 0)};function Ns(l,t){return l.tag===6||(l=fl(l),t.observe(l)),!1}Ll.prototype.unobserveUsing=function(l){var t=this._observers;if(t!==null&&t.has(l)){t.delete(l),Rl(this._fragmentFiber.child,!1,Ms,l,void 0,void 0);for(var u=t=0;u<et.length;u++){var a=et[u];a.fragmentInstance===this&&a.observer===l?l.unobserve(a.instance):et[t++]=a}et.length=t}};function Ms(l,t){return l.tag===6||(l=fl(l),t.unobserve(l)),!1}var et=[],Hi=!1;function Ds(l,t,u){et.push({fragmentInstance:l,observer:t,instance:u}),Hi||(Hi=!0,Bs(function(){Hi=!1;var a=et;et=[];for(var n=0;n<a.length;n++){var e=a[n];e.observer.unobserve(e.instance)}}))}Ll.prototype.getClientRects=function(){var l=[];return Rl(this._fragmentFiber.child,!1,Us,l,void 0,void 0),l};function Us(l,t){if(l.tag===6){l=l.stateNode;var u=l.ownerDocument.createRange();u.selectNodeContents(l),t.push.apply(t,u.getClientRects())}else l=fl(l),t.push.apply(t,l.getClientRects());return!1}Ll.prototype.getRootNode=function(l){var t=Qu(this._fragmentFiber);return t===null?this:fl(t).getRootNode(l)};Ll.prototype.compareDocumentPosition=function(l){var t=Qu(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var u=[];Rl(this._fragmentFiber.child,!1,x0,u,void 0,void 0);var a=fl(t);if(u.length===0){if(u=a,Yo(this._fragmentFiber)){l:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break l}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(u=t)}t=this._fragmentFiber;var n=a=u.compareDocumentPosition(l);return u===l?n=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(u=bv(t)[1],u===null?n=Node.DOCUMENT_POSITION_PRECEDING:(l=fl(u).compareDocumentPosition(l),n=l===0||l&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),n|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=fl(u[0]),n=fl(u[u.length-1]);var e=Yo(this._fragmentFiber)?t.parentElement:a;if(e==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=e.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,e=e.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY;var f=t.compareDocumentPosition(l),i=n.compareDocumentPosition(l),c=f&Node.DOCUMENT_POSITION_CONTAINED_BY||i&Node.DOCUMENT_POSITION_CONTAINED_BY;return i=a&&e&&f&Node.DOCUMENT_POSITION_FOLLOWING&&i&Node.DOCUMENT_POSITION_PRECEDING,t=a&&t===l||e&&n===l||c||i?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&t===l||!e&&n===l?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:f,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Cs(t,this._fragmentFiber,u[0],u[u.length-1],l)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Cs(l,t,u,a,n){var e=Au(n);if(l&Node.DOCUMENT_POSITION_CONTAINED_BY){if(u=!!e)l:{for(;e!==null;){if(e.tag===7&&(e===t||e.alternate===t)){u=!0;break l}e=e.return}u=!1}return u}if(l&Node.DOCUMENT_POSITION_CONTAINS){if(e===null)return e=n.ownerDocument,n===e||n===e.documentElement||n===e.body;l:{for(e=t,t=Qu(t);e!==null;){if(!(e.tag!==5&&e.tag!==3&&e.tag!==27||e!==t&&e.alternate!==t)){e=!0;break l}e=e.return}e=!1}return e}return l&Node.DOCUMENT_POSITION_PRECEDING?((t=!!e)&&!(t=e===u)&&(t=pi(u,e,po),t===null?t=!1:(Rl(t,!0,fh,e,u),e=ua,ua=null,t=e!==null)),t):l&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!e)&&!(t=e===a)&&(t=pi(a,e,po),t===null?t=!1:(Rl(t,!0,ih,e,a),e=ua,Yi=ua=null,t=e!==null)),t):!1}function tv(l,t){var u=l.ownerDocument.createRange();u.selectNodeContents(l),l=u.getBoundingClientRect(),window.scrollTo(window.scrollX+l.left,t?window.scrollY+l.top:window.scrollY+l.bottom-window.innerHeight)}Ll.prototype.scrollIntoView=function(l){if(typeof l=="object")throw Error(r(566));var t=[];Rl(this._fragmentFiber.child,!1,x0,t,void 0,void 0);var u=l!==!1;if(t.length===0){var a=bv(this._fragmentFiber);if(a=u?a[1]||a[0]||Qu(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){l=fl(a),tv(l,u);return}if(a=fl(a),a.nodeType!==9){if(a.nodeType===11){u="host"in a?a.host:null,u!==null&&u.scrollIntoView(l);return}a.scrollIntoView(l)}}for(a=u?t.length-1:0;a!==(u?-1:t.length);){var n=t[a];n.tag===6?(n=fl(n),tv(n,u)):fl(n).scrollIntoView(l),a+=u?-1:1}};function Hs(l,t){return l=fl(l),ld(l,t),!1}function ld(l,t){l.reactFragments==null&&(l.reactFragments=new Set),l.reactFragments.add(t)}function td(l,t){var u=t._eventListeners;if(u!==null)for(var a=0;a<u.length;a++){var n=u[a];l.addEventListener(n.type,n.attachedListener,Ra(n.optionsOrUseCapture))}l.nodeType!==3&&(u=t._observers,u!==null&&u.forEach(function(e){for(var f=0,i=0;i<et.length;i++){var c=et[i];(c.fragmentInstance!==t||c.observer!==e||c.instance!==l)&&(et[f++]=c)}et.length=f,e.observe(l)}),ld(l,t))}function Rs(l,t){var u=t._eventListeners;if(u!==null)for(var a=0;a<u.length;a++){var n=u[a];l.removeEventListener(n.type,n.attachedListener,Ra(n.optionsOrUseCapture))}l.nodeType!==3&&(u=t._observers,u!==null&&u.forEach(function(e){typeof e.rootMargin=="string"?Ds(t,e,l):e.unobserve(l)}),l.reactFragments!=null&&l.reactFragments.delete(t))}function Gc(l){var t=l.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var u=t;switch(t=t.nextSibling,u.nodeName){case"HTML":case"HEAD":case"BODY":Gc(u),Ef(u);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(u.rel.toLowerCase()==="stylesheet")continue}l.removeChild(u)}}function Ys(l,t,u,a){for(;l.nodeType===1;){var n=u;if(l.nodeName.toLowerCase()!==t.toLowerCase()){if(!a&&(l.nodeName!=="INPUT"||l.type!=="hidden"))break}else if(a){if(!l[jn])switch(t){case"meta":if(!l.hasAttribute("itemprop"))break;return l;case"link":if(e=l.getAttribute("rel"),e==="stylesheet"&&l.hasAttribute("data-precedence"))break;if(e!==n.rel||l.getAttribute("href")!==(n.href==null||n.href===""?null:n.href)||l.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin)||l.getAttribute("title")!==(n.title==null?null:n.title))break;return l;case"style":if(l.hasAttribute("data-precedence"))break;return l;case"script":if(e=l.getAttribute("src"),(e!==(n.src==null?null:n.src)||l.getAttribute("type")!==(n.type==null?null:n.type)||l.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin))&&e&&l.hasAttribute("async")&&!l.hasAttribute("itemprop"))break;return l;default:return l}}else if(t==="input"&&l.type==="hidden"){var e=n.name==null?null:""+n.name;if(n.type==="hidden"&&l.getAttribute("name")===e)return l}else return l;if(l=Pl(l.nextSibling),l===null)break}return null}function ps(l,t,u){if(t==="")return null;for(;l.nodeType!==3;)if((l.nodeType!==1||l.nodeName!=="INPUT"||l.type!=="hidden")&&!u||(l=Pl(l.nextSibling),l===null))return null;return l}function ud(l,t){for(;l.nodeType!==8;)if((l.nodeType!==1||l.nodeName!=="INPUT"||l.type!=="hidden")&&!t||(l=Pl(l.nextSibling),l===null))return null;return l}function Xc(l){return l.data==="$?"||l.data==="$~"}function B0(l){return l.data==="$!"||l.data==="$?"&&l.ownerDocument.readyState!=="loading"}function qs(l,t){var u=l.ownerDocument;if(l.data==="$~")l._reactRetry=t;else if(l.data!=="$?"||u.readyState!=="loading")t();else{var a=function(){t(),u.removeEventListener("DOMContentLoaded",a)};u.addEventListener("DOMContentLoaded",a),l._reactRetry=a}}function Pl(l){for(;l!=null;l=l.nextSibling){var t=l.nodeType;if(t===1||t===3)break;if(t===8){if(t=l.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return l}var Qc=null;function uv(l){l=l.nextSibling;for(var t=0;l;){if(l.nodeType===8){var u=l.data;if(u==="/$"||u==="/&"){if(t===0)return Pl(l.nextSibling);t--}else u!=="$"&&u!=="$!"&&u!=="$?"&&u!=="$~"&&u!=="&"||t++}l=l.nextSibling}return null}function av(l){l=l.previousSibling;for(var t=0;l;){if(l.nodeType===8){var u=l.data;if(u==="$"||u==="$!"||u==="$?"||u==="$~"||u==="&"){if(t===0)return l;t--}else u!=="/$"&&u!=="/&"||t++}l=l.previousSibling}return null}function xs(l,t){function u(){a=!0}if(l.ownerDocument.activeElement===l)return!0;var a=!1;try{l.ownerDocument.addEventListener("focus",u,!0),(l.focus||HTMLElement.prototype.focus).call(l,t)}finally{l.ownerDocument.removeEventListener("focus",u,!0)}return a}function Bs(l){k1(function(){k1(function(t){return l(t)})})}function ad(l,t,u){switch(t=Yn(u),l){case"html":if(l=t.documentElement,!l)throw Error(r(452));return l;case"head":if(l=t.head,!l)throw Error(r(453));return l;case"body":if(l=t.body,!l)throw Error(r(454));return l;default:throw Error(r(451))}}function nd(l,t,u){for(var a in u){var n=u[a];u.hasOwnProperty(a)&&n!=null&&Q(l,t,a,null,ys,n)}u.dangerouslySetInnerHTML!=null&&(l.textContent=""),l.onclick===St&&(l.onclick=null),Ef(l)}function Ri(l){for(var t=l.attributes;t.length;)l.removeAttributeNode(t[0]);Ef(l)}var lt=new Map,nv=new Set;function pn(l){if(typeof l.getRootNode=="function"){var t=l.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return l.nodeType===9?l:l.ownerDocument}var Qt=B.d;B.d={f:Gs,r:Xs,D:Qs,C:Zs,L:js,m:Vs,X:Ks,S:Ls,M:Js};function Gs(){var l=Qt.f(),t=pf();return l||t}function Xs(l){var t=Ga(l);t!==null&&t.tag===5&&t.type==="form"?jm(t):Qt.r(l)}var ja=typeof document>"u"?null:document;function ed(l,t,u){var a=ja;if(a&&typeof t=="string"&&t){var n=$l(t);n='link[rel="'+l+'"][href="'+n+'"]',typeof u=="string"&&(n+='[crossorigin="'+u+'"]'),nv.has(n)||(nv.add(n),l={rel:l,crossOrigin:u,href:t},a.querySelector(n)===null&&(t=a.createElement("link"),Sl(t,"link",l),vl(t),a.head.appendChild(t)))}}function Qs(l){Qt.D(l),ed("dns-prefetch",l,null)}function Zs(l,t){Qt.C(l,t),ed("preconnect",l,t)}function js(l,t,u){Qt.L(l,t,u);var a=ja;if(a&&l&&t){var n='link[rel="preload"][as="'+$l(t)+'"]';t==="image"&&u&&u.imageSrcSet?(n+='[imagesrcset="'+$l(u.imageSrcSet)+'"]',typeof u.imageSizes=="string"&&(n+='[imagesizes="'+$l(u.imageSizes)+'"]')):n+='[href="'+$l(l)+'"]';var e=n;switch(t){case"style":e=Ya(l);break;case"script":e=Va(l)}if(!(lt.has(e)||(l=L({rel:"preload",href:t==="image"&&u&&u.imageSrcSet?void 0:l,as:t},u),lt.set(e,l),a.querySelector(n)!==null||t==="style"&&a.querySelector(Wn(e))||t==="script"&&a.querySelector(Fn(e))))){var f=a.createElement("link");Sl(f,"link",l),t==="style"&&(f[we]=!0,f.onload=f.onerror=function(){pv(f)}),vl(f),a.head.appendChild(f)}}}function Vs(l,t){Qt.m(l,t);var u=ja;if(u&&l){var a=t&&typeof t.as=="string"?t.as:"script",n='link[rel="modulepreload"][as="'+$l(a)+'"][href="'+$l(l)+'"]',e=n;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":e=Va(l)}if(!lt.has(e)&&(l=L({rel:"modulepreload",href:l},t),lt.set(e,l),u.querySelector(n)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(u.querySelector(Fn(e)))return}a=u.createElement("link"),Sl(a,"link",l),vl(a),u.head.appendChild(a)}}}function Ls(l,t,u){Qt.S(l,t,u);var a=ja;if(a&&l){var n=ha(a).hoistableStyles,e=Ya(l);t=t||"default";var f=n.get(e);if(!f){var i={loading:0,preload:null};if(f=a.querySelector(Wn(e)))i.loading=5;else{l=L({rel:"stylesheet",href:l,"data-precedence":t},u),(u=lt.get(e))&&G0(l,u);var c=f=a.createElement("link");vl(c),Sl(c,"link",l),c._p=new Promise(function(v,g){c.onload=v,c.onerror=g}),c.addEventListener("load",function(){i.loading|=1}),c.addEventListener("error",function(){i.loading|=2}),i.loading|=4,Ge(f,t,a)}f={type:"stylesheet",instance:f,count:1,state:i},n.set(e,f)}}}function Ks(l,t){Qt.X(l,t);var u=ja;if(u&&l){var a=ha(u).hoistableScripts,n=Va(l),e=a.get(n);e||(e=u.querySelector(Fn(n)),e||(l=L({src:l,async:!0},t),(t=lt.get(n))&&X0(l,t),e=u.createElement("script"),vl(e),Sl(e,"link",l),u.head.appendChild(e)),e={type:"script",instance:e,count:1,state:null},a.set(n,e))}}function Js(l,t){Qt.M(l,t);var u=ja;if(u&&l){var a=ha(u).hoistableScripts,n=Va(l),e=a.get(n);e||(e=u.querySelector(Fn(n)),e||(l=L({src:l,async:!0,type:"module"},t),(t=lt.get(n))&&X0(l,t),e=u.createElement("script"),vl(e),Sl(e,"link",l),u.head.appendChild(e)),e={type:"script",instance:e,count:1,state:null},a.set(n,e))}}function ev(l,t,u,a){var n=(n=au.current)?pn(n):null;if(!n)throw Error(r(446));switch(l){case"meta":case"title":return null;case"style":return typeof u.precedence=="string"&&typeof u.href=="string"?(u=Ya(u.href),t=ha(n).hoistableStyles,a=t.get(u),a||(a={type:"style",instance:null,count:0,state:null},t.set(u,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(u.rel==="stylesheet"&&typeof u.href=="string"&&typeof u.precedence=="string"){l=Ya(u.href);var e=ha(n).hoistableStyles,f=e.get(l);if(f||(n=n.ownerDocument||n,f={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},e.set(l,f),(e=n.querySelector(Wn(l)))?e._p||(f.instance=e,f.state.loading=5):(e=lt.get(l),e||(e={rel:"preload",as:"style",href:u.href,crossOrigin:u.crossOrigin,integrity:u.integrity,media:u.media,hrefLang:u.hrefLang,referrerPolicy:u.referrerPolicy},lt.set(l,e)),ws(n,l,e,f.state))),t&&a===null)throw Error(r(528,""));return f}if(t&&a!==null)throw Error(r(529,""));return null;case"script":return t=u.async,u=u.src,typeof u=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(u=Va(u),t=ha(n).hoistableScripts,a=t.get(u),a||(a={type:"script",instance:null,count:0,state:null},t.set(u,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,l))}}function Ya(l){return'href="'+$l(l)+'"'}function Wn(l){return'link[rel="stylesheet"]['+l+"]"}function fd(l){return L({},l,{"data-precedence":l.precedence,precedence:null})}function ws(l,t,u,a){if(t=l.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[we]!==!0){a.loading=1;return}}else t=l.createElement("link"),t[we]=!0,t.onload=t.onerror=pv.bind(null,t),Sl(t,"link",u),vl(t),l.head.appendChild(t);a.preload=t,t.addEventListener("load",function(){return a.loading|=1}),t.addEventListener("error",function(){return a.loading|=2})}function Va(l){return'[src="'+$l(l)+'"]'}function Fn(l){return"script[async]"+l}function fv(l,t,u){if(t.count++,t.instance===null)switch(t.type){case"style":var a=l.querySelector('style[data-href~="'+$l(u.href)+'"]');if(a)return t.instance=a,vl(a),a;var n=L({},u,{"data-href":u.href,"data-precedence":u.precedence,href:null,precedence:null});return a=(l.ownerDocument||l).createElement("style"),vl(a),Sl(a,"style",n),Ge(a,u.precedence,l),t.instance=a;case"stylesheet":n=Ya(u.href);var e=l.querySelector(Wn(n));if(e)return t.state.loading|=4,t.instance=e,vl(e),e;a=fd(u),(n=lt.get(n))&&G0(a,n),e=(l.ownerDocument||l).createElement("link"),vl(e);var f=e;return f._p=new Promise(function(i,c){f.onload=i,f.onerror=c}),Sl(e,"link",a),t.state.loading|=4,Ge(e,u.precedence,l),t.instance=e;case"script":return e=Va(u.src),(n=l.querySelector(Fn(e)))?(t.instance=n,vl(n),n):(a=u,(n=lt.get(e))&&(a=L({},u),X0(a,n)),l=l.ownerDocument||l,n=l.createElement("script"),vl(n),Sl(n,"link",a),l.head.appendChild(n),t.instance=n);case"void":return null;default:throw Error(r(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(a=t.instance,t.state.loading|=4,Ge(a,u.precedence,l));return t.instance}function Ge(l,t,u){for(var a=u.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),n=a.length?a[a.length-1]:null,e=n,f=0;f<a.length;f++){var i=a[f];if(i.dataset.precedence===t)e=i;else if(e!==n)break}e?e.parentNode.insertBefore(l,e.nextSibling):(t=u.nodeType===9?u.head:u,t.insertBefore(l,t.firstChild))}function G0(l,t){l.crossOrigin==null&&(l.crossOrigin=t.crossOrigin),l.referrerPolicy==null&&(l.referrerPolicy=t.referrerPolicy),l.title==null&&(l.title=t.title)}function X0(l,t){l.crossOrigin==null&&(l.crossOrigin=t.crossOrigin),l.referrerPolicy==null&&(l.referrerPolicy=t.referrerPolicy),l.integrity==null&&(l.integrity=t.integrity)}var Xe=null;function iv(l,t,u){if(Xe===null){var a=new Map,n=Xe=new Map;n.set(u,a)}else n=Xe,a=n.get(u),a||(a=new Map,n.set(u,a));if(a.has(l))return a;for(a.set(l,null),u=u.getElementsByTagName(l),n=0;n<u.length;n++){var e=u[n];if(!(e[jn]||e[dl]||l==="link"&&e.getAttribute("rel")==="stylesheet")&&e.namespaceURI!=="http://www.w3.org/2000/svg"){var f=e.getAttribute(t)||"";f=l+f;var i=a.get(f);i?i.push(e):a.set(f,[e])}}return a}function Zc(l,t,u){l=l.ownerDocument||l,l.head.insertBefore(u,t==="title"?l.querySelector("head > title"):null)}function Ws(l,t,u){if(u===1||t.itemProp!=null)return!1;switch(l){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return l=t.disabled,typeof t.precedence=="string"&&l==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function cv(l,t){return l==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function id(l){return!(l.type==="stylesheet"&&(l.state.loading&3)===0)}function cd(l){return(l.width||100)*(l.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function ov(l,t){typeof t.decode=="function"&&(l.imgCount++,t.complete||(l.imgBytes+=cd(t),l.suspenseyImages.push(t)),l=ks.bind(l),t.decode().then(l,l))}function Fs(l,t,u,a){if(u.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(u.state.loading&4)===0){if(u.instance===null){var n=Ya(a.href),e=t.querySelector(Wn(n));if(e){t=e._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(l.count++,l=qn.bind(l),t.then(l,l)),u.state.loading|=4,u.instance=e,vl(e);return}e=t.ownerDocument||t,a=fd(a),(n=lt.get(n))&&G0(a,n),e=e.createElement("link"),vl(e);var f=e;f._p=new Promise(function(i,c){f.onload=i,f.onerror=c}),Sl(e,"link",a),u.instance=e}l.stylesheets===null&&(l.stylesheets=new Map),l.stylesheets.set(u,t),(t=u.state.preload)&&(u.state.loading&3)===0&&(l.count++,u=qn.bind(l),t.addEventListener("load",u),t.addEventListener("error",u))}}var Qe=0;function $s(l,t){return l.stylesheets&&l.count===0&&Ze(l,l.stylesheets),0<l.count||0<l.imgCount?function(u){var a=setTimeout(function(){if(l.stylesheets&&Ze(l,l.stylesheets),l.unsuspend){var e=l.unsuspend;l.unsuspend=null,e()}},6e4+t);0<l.imgBytes&&Qe===0&&(Qe=62500*hs());var n=setTimeout(function(){if(l.waitingForImages=!1,l.count===0&&(l.stylesheets&&Ze(l,l.stylesheets),l.unsuspend)){var e=l.unsuspend;l.unsuspend=null,e()}},(l.imgBytes>Qe?50:800)+t);return l.unsuspend=u,function(){l.unsuspend=null,clearTimeout(a),clearTimeout(n)}}:null}function od(l){if(l.count===0&&(l.imgCount===0||!l.waitingForImages)){if(l.stylesheets)Ze(l,l.stylesheets);else if(l.unsuspend){var t=l.unsuspend;l.unsuspend=null,t()}}}function qn(){this.count--,od(this)}function ks(){this.imgCount--,od(this)}var Sf=null;function Ze(l,t){l.stylesheets=null,l.unsuspend!==null&&(l.count++,Sf=new Map,t.forEach(Is,l),Sf=null,qn.call(l))}function Is(l,t){if(!(t.state.loading&4)){var u=Sf.get(l);if(u)var a=u.get(null);else{u=new Map,Sf.set(l,u);for(var n=l.querySelectorAll("link[data-precedence],style[data-precedence]"),e=0;e<n.length;e++){var f=n[e];(f.nodeName==="LINK"||f.getAttribute("media")!=="not all")&&(u.set(f.dataset.precedence,f),a=f)}a&&u.set(null,a)}n=t.instance,f=n.getAttribute("data-precedence"),e=u.get(f)||a,e===a&&u.set(null,n),u.set(f,n),this.count++,a=qn.bind(this),n.addEventListener("load",a),n.addEventListener("error",a),e?e.parentNode.insertBefore(n,e.nextSibling):(l=l.nodeType===9?l.head:l,l.insertBefore(n,l.firstChild)),t.state.loading|=4}}var pa={$$typeof:st,Provider:null,Consumer:null,_currentValue:Mu,_currentValue2:Mu,_threadCount:0};function Ps(l,t,u,a,n,e,f,i,c){this.tag=1,this.containerInfo=l,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=fi(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=fi(0),this.hiddenUpdates=fi(null),this.identifierPrefix=a,this.onUncaughtError=n,this.onCaughtError=e,this.onRecoverableError=f,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function vd(l,t,u,a,n,e,f,i,c,v,g,S){return l=new Ps(l,t,u,f,c,v,g,S,i),t=1,e===!0&&(t|=24),e=Cl(3,null,null,t),l.current=e,e.stateNode=l,t=e0(),t.refCount++,l.pooledCache=t,t.refCount++,e.memoizedState={element:a,isDehydrated:u,cache:t},c0(e),l}function md(l){return l?(l=va,l):va}function yd(l,t,u,a,n,e){n=md(n),a.context===null?a.context=n:a.pendingContext=n,a=eu(t),a.payload={element:u},e=e===void 0?null:e,e!==null&&(a.callback=e),u=fu(l,a,t),u!==null&&(Hl(u,l,t),dn(u,l,t))}function vv(l,t){if(l=l.memoizedState,l!==null&&l.dehydrated!==null){var u=l.retryLane;l.retryLane=u!==0&&u<t?u:t}}function Q0(l,t){vv(l,t),(l=l.alternate)&&vv(l,t)}function dd(l){if(l.tag===13||l.tag===31){var t=Vu(l,67108864);t!==null&&Hl(t,l,67108864),Q0(l,67108864)}}function mv(l){if(l.tag===13||l.tag===31){var t=jl();t=wc(t);var u=Vu(l,t);u!==null&&Hl(u,l,t),Q0(l,t)}}var qa=!0;function l2(l,t,u,a){var n=_.T;_.T=null;var e=B.p;try{B.p=2,Z0(l,t,u,a)}finally{B.p=e,_.T=n}}function t2(l,t,u,a){var n=_.T;_.T=null;var e=B.p;try{B.p=8,Z0(l,t,u,a)}finally{B.p=e,_.T=n}}function Z0(l,t,u,a){if(qa){var n=jc(a);if(n===null)Ui(l,t,a,rf,u),yv(l,a);else if(a2(n,l,t,u,a))a.stopPropagation();else if(yv(l,a),t&4&&-1<u2.indexOf(l)){for(;n!==null;){var e=Ga(n);if(e!==null)switch(e.tag){case 3:if(e=e.stateNode,e.current.memoizedState.isDehydrated){var f=zu(e.pendingLanes);if(f!==0){var i=e;for(i.pendingLanes|=2,i.entangledLanes|=2;f;){var c=1<<31-Zl(f);i.entanglements[1]|=c,f&=~c}_t(e),(x&6)===0&&(yf=Xl()+500,wn(0,!1))}}break;case 31:case 13:i=Vu(e,2),i!==null&&Hl(i,e,2),pf(),Q0(e,2)}if(e=jc(a),e===null&&Ui(l,t,a,rf,u),e===n)break;n=e}n!==null&&a.stopPropagation()}else Ui(l,t,a,null,u)}}function jc(l){return l=$c(l),j0(l)}var rf=null;function j0(l){if(rf=null,l=Au(l),l!==null){var t=Gn(l);if(t===null)l=null;else{var u=t.tag;if(u===13){if(l=rv(t),l!==null)return l;l=null}else if(u===31){if(l=Tv(t),l!==null)return l;l=null}else if(u===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;l=null}else t!==l&&(l=null)}}return rf=l,null}function hd(l){switch(l){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(sh()){case Av:return 2;case Nv:return 8;case Je:case Sh:return 32;case Mv:return 268435456;default:return 32}default:return 32}}var Vc=!1,vu=null,mu=null,yu=null,xn=new Map,Bn=new Map,$t=[],u2="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function yv(l,t){switch(l){case"focusin":case"focusout":vu=null;break;case"dragenter":case"dragleave":mu=null;break;case"mouseover":case"mouseout":yu=null;break;case"pointerover":case"pointerout":xn.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Bn.delete(t.pointerId)}}function tn(l,t,u,a,n,e){return l===null||l.nativeEvent!==e?(l={blockedOn:t,domEventName:u,eventSystemFlags:a,nativeEvent:e,targetContainers:[n]},t!==null&&(t=Ga(t),t!==null&&dd(t)),l):(l.eventSystemFlags|=a,t=l.targetContainers,n!==null&&t.indexOf(n)===-1&&t.push(n),l)}function a2(l,t,u,a,n){switch(t){case"focusin":return vu=tn(vu,l,t,u,a,n),!0;case"dragenter":return mu=tn(mu,l,t,u,a,n),!0;case"mouseover":return yu=tn(yu,l,t,u,a,n),!0;case"pointerover":var e=n.pointerId;return xn.set(e,tn(xn.get(e)||null,l,t,u,a,n)),!0;case"gotpointercapture":return e=n.pointerId,Bn.set(e,tn(Bn.get(e)||null,l,t,u,a,n)),!0}return!1}function gd(l){var t=Au(l.target);if(t!==null){var u=Gn(t);if(u!==null){if(t=u.tag,t===13){if(t=rv(u),t!==null){l.blockedOn=t,Go(l.priority,function(){mv(u)});return}}else if(t===31){if(t=Tv(u),t!==null){l.blockedOn=t,Go(l.priority,function(){mv(u)});return}}else if(t===3&&u.stateNode.current.memoizedState.isDehydrated){l.blockedOn=u.tag===3?u.stateNode.containerInfo:null;return}}}l.blockedOn=null}function je(l){if(l.blockedOn!==null)return!1;for(var t=l.targetContainers;0<t.length;){var u=jc(l.nativeEvent);if(u===null){u=l.nativeEvent;var a=new u.constructor(u.type,u);Ji=a,u.target.dispatchEvent(a),Ji=null}else return t=Ga(u),t!==null&&dd(t),l.blockedOn=u,!1;t.shift()}return!0}function dv(l,t,u){je(l)&&u.delete(t)}function n2(){Vc=!1,vu!==null&&je(vu)&&(vu=null),mu!==null&&je(mu)&&(mu=null),yu!==null&&je(yu)&&(yu=null),xn.forEach(dv),Bn.forEach(dv)}function ze(l,t){l.blockedOn===t&&(l.blockedOn=null,Vc||(Vc=!0,il.unstable_scheduleCallback(il.unstable_NormalPriority,n2)))}var Oe=null;function hv(l){Oe!==l&&(Oe=l,il.unstable_scheduleCallback(il.unstable_NormalPriority,function(){Oe===l&&(Oe=null);for(var t=0;t<l.length;t+=3){var u=l[t],a=l[t+1],n=l[t+2];if(typeof a!="function"){if(j0(a||u)===null)continue;break}var e=Ga(u);e!==null&&(l.splice(t,3),t-=3,cc(e,{pending:!0,data:n,method:u.method,action:a},a,n))}}))}function xa(l){function t(c){return ze(c,l)}vu!==null&&ze(vu,l),mu!==null&&ze(mu,l),yu!==null&&ze(yu,l),xn.forEach(t),Bn.forEach(t);for(var u=0;u<$t.length;u++){var a=$t[u];a.blockedOn===l&&(a.blockedOn=null)}for(;0<$t.length&&(u=$t[0],u.blockedOn===null);)gd(u),u.blockedOn===null&&$t.shift();if(u=(l.ownerDocument||l).$$reactFormReplay,u!=null)for(a=0;a<u.length;a+=3){var n=u[a],e=u[a+1],f=n[Yl]||null;if(typeof e=="function")f||hv(u);else if(f){var i=null;if(e&&e.hasAttribute("formAction")){if(n=e,f=e[Yl]||null)i=f.formAction;else if(j0(n)!==null)continue}else i=f.action;typeof i=="function"?u[a+1]=i:(u.splice(a,3),a-=3),hv(u)}}}function sd(){function l(e){e.canIntercept&&e.info==="react-transition"&&e.intercept({handler:function(){return new Promise(function(f){return n=f})},focusReset:"manual",scroll:"manual"})}function t(){n!==null&&(n(),n=null),a||setTimeout(u,20)}function u(){if(!a&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,n=null;return navigation.addEventListener("navigate",l),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(u,100),function(){a=!0,navigation.removeEventListener("navigate",l),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),n!==null&&(n(),n=null)}}}function V0(l){this._internalRoot=l}Bf.prototype.render=V0.prototype.render=function(l){var t=this._internalRoot;if(t===null)throw Error(r(409));var u=t.current,a=jl();yd(u,a,l,t,null,null)};Bf.prototype.unmount=V0.prototype.unmount=function(){var l=this._internalRoot;if(l!==null){this._internalRoot=null;var t=l.containerInfo;yd(l.current,2,null,l,null,null),pf(),t[Ba]=null}};function Bf(l){this._internalRoot=l}Bf.prototype.unstable_scheduleHydration=function(l){if(l){var t=Yv();l={blockedOn:null,target:l,priority:t};for(var u=0;u<$t.length&&t!==0&&t<$t[u].priority;u++);$t.splice(u,0,l),u===0&&gd(l)}};var gv=sv.version;if(gv!=="19.3.1")throw Error(r(527,gv,"19.3.1"));B.findDOMNode=function(l){var t=l._reactInternals;if(t===void 0)throw typeof l.render=="function"?Error(r(188)):(l=Object.keys(l).join(","),Error(r(268,l)));return l=eh(t),l=l!==null?Ev(l):null,l=l===null?null:l.stateNode,l};var e2={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:_,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(un=__REACT_DEVTOOLS_GLOBAL_HOOK__,!un.isDisabled&&un.supportsFiber))try{Xn=un.inject(e2),Ql=un}catch{}var un;Gf.createRoot=function(l,t){if(!Sv(l))throw Error(r(299));var u=!1,a="",n=$m,e=km,f=Im;return t!=null&&(t.unstable_strictMode===!0&&(u=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onUncaughtError!==void 0&&(n=t.onUncaughtError),t.onCaughtError!==void 0&&(e=t.onCaughtError),t.onRecoverableError!==void 0&&(f=t.onRecoverableError)),t=vd(l,1,!1,null,null,u,a,null,n,e,f,sd),l[Ba]=t.current,p0(l),new V0(t)};Gf.hydrateRoot=function(l,t,u){if(!Sv(l))throw Error(r(299));var a=!1,n="",e=$m,f=km,i=Im,c=null;return u!=null&&(u.unstable_strictMode===!0&&(a=!0),u.identifierPrefix!==void 0&&(n=u.identifierPrefix),u.onUncaughtError!==void 0&&(e=u.onUncaughtError),u.onCaughtError!==void 0&&(f=u.onCaughtError),u.onRecoverableError!==void 0&&(i=u.onRecoverableError),u.formState!==void 0&&(c=u.formState)),t=vd(l,1,!0,t,u??null,a,n,c,e,f,i,sd),t.context=md(null),u=t.current,a=jl(),a=wc(a),n=eu(a),n.callback=null,fu(u,n,a),u=a,t.current.lanes=u,Zn(t,u),_t(t),l[Ba]=t.current,p0(l),new Bf(t)};Gf.version="19.3.1"});var Ed=ot((G2,Td)=>{"use strict";function rd(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(rd)}catch(l){console.error(l)}}rd(),Td.exports=Sd()});var M2={};$n(M2,{modules:()=>N2});var _2=jt(Ja()),A2=jt(wu());var L0={};$n(L0,{Status:()=>m2,atLines:()=>h2,holdWhileTyping:()=>v2,lineRects:()=>zd,mount:()=>f2,tc:()=>d2,useEngine:()=>o2,useLang:()=>c2,useModel:()=>i2,wireTaps:()=>y2});var ct=jt(Ja(),1),bd=jt(Ed(),1),K0=jt(wu(),1);function f2(l,t,u,a,n){let e=W7.mk(l,t,u,a),f=document.createElement("div");f.style.cssText="position:absolute;inset:0",e.add(f),(0,bd.createRoot)(f).render((0,K0.jsx)(n,{c:e}))}function i2(l){let t=(0,ct.useRef)(null);t.current===null&&(t.current=l());let[,u]=(0,ct.useState)(0),a=()=>u(n=>n+1);return[t.current,a]}function c2(){let[,l]=(0,ct.useState)(0);(0,ct.useEffect)(()=>{let t=()=>l(u=>u+1);return document.addEventListener("langchange",t),()=>document.removeEventListener("langchange",t)},[])}function o2(l,t){(0,ct.useLayoutEffect)(t,[])}function v2(l){let t=document.activeElement;t&&t!==l.root&&l.root.contains(t)&&l.takeover()}function m2({text:l,className:t}){let u=(0,ct.useRef)(null);return(0,ct.useLayoutEffect)(()=>{u.current&&W7.roll(u.current,l,1)},[l]),(0,K0.jsx)("span",{ref:u,className:`${t} g7s`})}function y2(l,t,u,a,n,e){let f=c=>e?.(c)??l.at(c,"[data-t]")?.dataset.t??null,i=c=>{let v=f(c);v!==t.hov&&(t.hov=v,u())};l.h.hover=i,l.h.move=i,l.h.down=(c,v)=>{i(c),t.prs=t.hov,n?.(c,v),u()},l.h.up=c=>{i(c);let v=t.prs;t.prs=null,v&&v===t.hov&&a(v,c),u()},l.h.leave=()=>{t.hov=null,u()}}var d2=(l,t)=>`${l.hov===t?" hov":""}${l.prs===t?" prs":""}`;function zd(l,t){let u=l.root.getBoundingClientRect(),a=l.W/u.width;return[...t.getClientRects()].map(n=>({x:(n.left-u.left)*a,y:(n.top-u.top)*a,w:n.width*a,h:n.height*a}))}function h2(l,t,u){for(let a of l.root.querySelectorAll(u))if(zd(l,a).some(n=>t.x>=n.x&&t.x<=n.x+n.w&&t.y>=n.y&&t.y<=n.y+n.h))return a;return null}var w0={};$n(w0,{LIVE:()=>Od,SNAP:()=>g2,SOFT:()=>s2,Spring:()=>Xf,Track:()=>J0,clamp:()=>_d,elev:()=>z2,f:()=>T2,mix:()=>E2,project:()=>r2,rubber:()=>b2,spring:()=>S2});var Xf=class{constructor(t,u=170,a=26){this.k=u;this.d=a;Ka(this,"x");Ka(this,"v",0);Ka(this,"to");this.x=this.to=t}set(t){return this.to=t,this}snap(t){return this.x=this.to=t,this.v=0,this}step(t){let u=Math.max(1,Math.ceil(t/.004)),a=t/u;for(let n=0;n<u;n++){let e=-this.k*(this.x-this.to)-this.d*this.v;this.v+=e*a,this.x+=this.v*a}return this.x}get rest(){return Math.abs(this.x-this.to)<.002&&Math.abs(this.v)<.002}},g2=[420,34],Od=[240,17],s2=[110,19],S2=(l,t=Od)=>new Xf(l,t[0],t[1]),J0=class{constructor(){Ka(this,"pts",[])}push(t,u,a){for(this.pts.push({x:t,y:u,t:a});this.pts.length>6;)this.pts.shift()}reset(){this.pts=[]}vel(){let t=this.pts;if(t.length<2)return{x:0,y:0};let u=t[t.length-1],a=t[0];for(let e of t)if(u.t-e.t<=.08){a=e;break}let n=Math.max(.016,u.t-a.t);return{x:(u.x-a.x)/n,y:(u.y-a.y)/n}}},r2=l=>l*.16,_d=(l,t,u)=>Math.max(t,Math.min(u,l)),T2=(l,t=2)=>l.toFixed(t),E2=(l,t,u)=>l+(t-l)*u,b2=(l,t,u,a=.35)=>l<t?t-(t-l)*a/(1+(t-l)*.02):l>u?u+(l-u)*a/(1+(l-u)*.02):l;function z2(l){let t=_d(l,0,1.4);return`0 ${(.4+t*7).toFixed(2)}px ${(1+t*16).toFixed(2)}px rgba(0,0,0,${(.28+t*.3).toFixed(3)}), 0 ${(.3+t*1.2).toFixed(2)}px ${(.8+t*2.4).toFixed(2)}px rgba(0,0,0,${(.45-t*.2).toFixed(3)}), inset 0 .75px 0 rgba(255,255,255,${(.05+t*.05).toFixed(3)})`}W7.css(`
.dm00 { background: radial-gradient(130% 100% at 28% -10%, #202020 0%, #141414 45%, #0c0c0c 100%); }
.dm00 .sf { position: absolute; border-radius: 6px; background: linear-gradient(180deg, #2a2a2a, #222); }
.dm00 .sf.lt { background: linear-gradient(180deg, #f2f2f2, #dcdcdc); color: #111; }
.dm00 .tx1 { font-size: 6.8px; font-weight: 600; color: #ededed; white-space: nowrap; letter-spacing: .1px; }
.dm00 .tx2 { font-size: 5.6px; color: #a0a0a0; white-space: nowrap; }
.dm00 .tx3 { font-size: 5.2px; color: #8a8a8a; white-space: nowrap; font-variant-numeric: tabular-nums; }
.dm00 .ltx .tx1, .dm00 .tx1.dk { color: #151515; }
.dm00 .ltx .tx2, .dm00 .tx2.dk { color: #5e5e5e; }
.dm00 .ltx .tx3, .dm00 .tx3.dk { color: #707070; }
.dm00 .cap {position: absolute; left: 0; right: 0; bottom: 7px; text-align: center; font-size: 5.6px; letter-spacing: .6px; color: #6e6e6e; text-transform: uppercase; }
`);var W0={};$n(W0,{PH:()=>Ad,PW:()=>Qf,Photo:()=>O2,SPOT:()=>tt});var A=jt(wu(),1),Qf=160,Ad=110,tt={sun:[46,38],tree:[24,66],walker:[121,80]},O2=({p:l})=>(0,A.jsxs)(A.Fragment,{children:[(0,A.jsxs)("defs",{children:[(0,A.jsxs)("linearGradient",{id:`${l}sk`,x1:"0",y1:"0",x2:"0",y2:"1",children:[(0,A.jsx)("stop",{offset:"0",stopColor:"#bdbdbd"}),(0,A.jsx)("stop",{offset:".62",stopColor:"#e6e6e6"})]}),(0,A.jsxs)("radialGradient",{id:`${l}gl`,children:[(0,A.jsx)("stop",{offset:"0",stopColor:"#fff",stopOpacity:".75"}),(0,A.jsx)("stop",{offset:"1",stopColor:"#fff",stopOpacity:"0"})]}),(0,A.jsxs)("linearGradient",{id:`${l}r1`,x1:"0",y1:"0",x2:"0",y2:"1",children:[(0,A.jsx)("stop",{offset:"0",stopColor:"#9c9c9c"}),(0,A.jsx)("stop",{offset:"1",stopColor:"#d4d4d4"})]}),(0,A.jsxs)("linearGradient",{id:`${l}r2`,x1:"0",y1:"0",x2:"0",y2:"1",children:[(0,A.jsx)("stop",{offset:"0",stopColor:"#5e5e5e"}),(0,A.jsx)("stop",{offset:"1",stopColor:"#a6a6a6"})]}),(0,A.jsxs)("linearGradient",{id:`${l}r3`,x1:"0",y1:"0",x2:"0",y2:"1",children:[(0,A.jsx)("stop",{offset:"0",stopColor:"#2a2a2a"}),(0,A.jsx)("stop",{offset:"1",stopColor:"#4a4a4a"})]}),(0,A.jsxs)("linearGradient",{id:`${l}wt`,x1:"0",y1:"0",x2:"0",y2:"1",children:[(0,A.jsx)("stop",{offset:"0",stopColor:"#7a7a7a"}),(0,A.jsx)("stop",{offset:"1",stopColor:"#262626"})]}),(0,A.jsxs)("linearGradient",{id:`${l}ms`,x1:"0",y1:"0",x2:"0",y2:"1",children:[(0,A.jsx)("stop",{offset:"0",stopColor:"#fff",stopOpacity:"0"}),(0,A.jsx)("stop",{offset:".5",stopColor:"#fff",stopOpacity:".5"}),(0,A.jsx)("stop",{offset:"1",stopColor:"#fff",stopOpacity:"0"})]})]}),(0,A.jsx)("rect",{width:Qf,height:Ad,fill:`url(#${l}sk)`}),(0,A.jsx)("circle",{cx:tt.sun[0],cy:tt.sun[1],r:24,fill:`url(#${l}gl)`}),(0,A.jsx)("circle",{cx:tt.sun[0],cy:tt.sun[1],r:8,fill:"#fbfbfb"}),(0,A.jsx)("path",{d:"M0 62 C14 56 22 46 34 48 S56 36 72 30 S94 44 108 40 S134 30 160 44 V110 H0Z",fill:`url(#${l}r1)`}),(0,A.jsx)("rect",{y:50,width:Qf,height:22,fill:`url(#${l}ms)`}),(0,A.jsx)("path",{d:"M0 72 C18 64 30 60 46 64 S74 54 92 58 S122 52 140 60 S156 62 160 62 V110 H0Z",fill:`url(#${l}r2)`}),(0,A.jsx)("path",{d:"M0 84 C20 76 36 78 52 80 S88 74 100 80 S128 87 160 81 V110 H0Z",fill:`url(#${l}r3)`}),(0,A.jsx)("rect",{y:86,width:Qf,height:24,fill:`url(#${l}wt)`}),(0,A.jsx)("path",{d:`M${tt.sun[0]-9} 92 h18 M${tt.sun[0]-6} 96 h12 M${tt.sun[0]-3} 100 h6`,stroke:"#f2f2f2",strokeOpacity:".6",strokeWidth:"1.1",strokeLinecap:"round"}),(0,A.jsxs)("g",{transform:`translate(${tt.tree[0]} ${tt.tree[1]})`,fill:"#161616",children:[(0,A.jsx)("path",{d:"M0 -16 L6 -6 H3 L8 2 H-8 L-3 -6 H-6Z"}),(0,A.jsx)("rect",{x:-1,y:2,width:2,height:8})]}),(0,A.jsxs)("g",{transform:`translate(${tt.walker[0]} ${tt.walker[1]})`,fill:"#0e0e0e",children:[(0,A.jsx)("circle",{cy:-9.5,r:2.2}),(0,A.jsx)("path",{d:"M-2.6 -7 H2.6 L3.2 1 H-3.2Z"}),(0,A.jsx)("rect",{x:-2.4,y:1,width:1.8,height:6}),(0,A.jsx)("rect",{x:.6,y:1,width:1.8,height:6}),(0,A.jsx)("rect",{x:2.6,y:-6.5,width:2.6,height:5.5,rx:.8,fill:"#e8e8e8"})]})]});var N2={react:_2,"react/jsx-runtime":A2,"../kit/w7":L0,"../kit/dim":w0,"../kit/photo":W0};return Yd(M2);})();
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
// @card buildEasingCurve
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildEasingCurve = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 000·01 Easing Curve 缓动曲线 — Making. A cubic Bézier editor. Drag either handle and the curve bends; a dot runs
   along it while, on the right, a square slides and a circle grows with that exact easing, so you can see what the
   numbers mean. Tap a preset and the handles spring to it. The CSS value underneath updates as you go. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const GX = 14, GY = 20, GW = 62, GH = 48; // the unit square of the curve
const px = (u) => GX + u * GW, py = (v) => GY + GH - v * GH;
const PRE = [
    { n: ['Ease', '缓和'], p: [0.25, 0.1, 0.25, 1] }, { n: ['Out', '减速'], p: [0, 0, 0.2, 1] }, { n: ['Back', '回弹'], p: [0.34, 1.56, 0.64, 1] },
];
const CHY = 96, CHW = 38, CHX = (i) => 12 + i * (CHW + 4);
/** y at time x for the curve (0,0) (x1,y1) (x2,y2) (1,1) */
function ease(x, x1, y1, x2, y2) {
    const bx = (s) => 3 * (1 - s) ** 2 * s * x1 + 3 * (1 - s) * s * s * x2 + s ** 3;
    const by = (s) => 3 * (1 - s) ** 2 * s * y1 + 3 * (1 - s) * s * s * y2 + s ** 3;
    let lo = 0, hi = 1, s = x;
    for (let k = 0; k < 24; k++) {
        s = (lo + hi) / 2;
        if (bx(s) < x)
            lo = s;
        else
            hi = s;
    }
    return by(s);
}
W7.css(`
.ec00 svg.cv { position: absolute; inset: 0; overflow: visible; }
.ec00 .hd0 { position: absolute; width: 7px; height: 7px; margin: -3.5px 0 0 -3.5px; border-radius: 50%; background: #f2f2f2; box-shadow: 0 0 0 2px rgba(255,255,255,.12), 0 1px 3px rgba(0,0,0,.6); will-change: transform; }
.ec00 .trk { position: absolute; left: 90px; width: 48px; height: 1px; background: #333; }
.ec00 .sq { position: absolute; left: 0; top: 0; width: 10px; height: 10px; border-radius: 2.5px; background: linear-gradient(160deg, #f4f4f4, #cfcfcf); will-change: transform; }
.ec00 .ci { position: absolute; left: 105px; top: 56px; width: 18px; height: 18px; border-radius: 50%; background: radial-gradient(circle at 35% 30%, #f4f4f4, #9a9a9a); will-change: transform; }
.ec00 .lb0 { position: absolute; left: 90px; }
.ec00 .chp { position: absolute; top: ${CHY}px; width: ${CHW}px; height: 12px; border-radius: 6px; text-align: center; line-height: 12px; font-size: 5.8px;
  color: #bdbdbd; box-shadow: inset 0 0 0 .7px #3a3a3a; will-change: background, color; }
.ec00 .chp.on { background: #ececec; color: #151515; box-shadow: none; }
.ec00 .css0 { position: absolute; left: 12px; top: 112px; font-family: ui-monospace, Menlo, Consolas, monospace; font-size: 5px; color: #8a8a8a; }
`);
function EasingCurve({ c }) {
    (0, w7_1.useLang)();
    const path = (0, react_1.useRef)(null), l1 = (0, react_1.useRef)(null), l2 = (0, react_1.useRef)(null), dot = (0, react_1.useRef)(null);
    const h1 = (0, react_1.useRef)(null), h2 = (0, react_1.useRef)(null), sq = (0, react_1.useRef)(null), ci = (0, react_1.useRef)(null);
    const css = (0, react_1.useRef)(null), chips = (0, react_1.useRef)([]);
    (0, w7_1.useEngine)(c, () => {
        const p = PRE[0].p.map(v => (0, dim_1.spring)(v, [230, 22]));
        let grab = -1, cur = 0, t0 = 0;
        const pick = (i) => { cur = i; PRE[i].p.forEach((v, k) => p[k].set(v)); t0 = c.now; };
        c.h.down = (q) => {
            const d1 = Math.hypot(q.x - px(p[0].x), q.y - py(p[1].x)), d2 = Math.hypot(q.x - px(p[2].x), q.y - py(p[3].x));
            if (Math.min(d1, d2) < 9) {
                grab = d1 <= d2 ? 0 : 2;
                cur = -1;
                return;
            }
            const i = PRE.findIndex((_, k) => q.y > CHY - 3 && q.y < CHY + 15 && q.x > CHX(k) && q.x < CHX(k) + CHW);
            if (i >= 0)
                pick(i);
        };
        c.h.move = (q) => {
            if (grab < 0)
                return;
            p[grab].snap((0, dim_1.clamp)((q.x - GX) / GW, 0, 1));
            p[grab + 1].snap((0, dim_1.clamp)((GY + GH - q.y) / GH, -0.35, 1.45));
        };
        c.h.up = () => { if (grab >= 0)
            t0 = c.now; grab = -1; };
        c.frame = dt => {
            p.forEach((s, k) => { if (!(grab >= 0 && (k === grab || k === grab + 1)))
                s.step(dt); });
            const [x1, y1, x2, y2] = p.map(s => s.x);
            let d = `M${px(0)} ${py(0)}`;
            for (let k = 1; k <= 40; k++) {
                const s = k / 40;
                const bx = 3 * (1 - s) ** 2 * s * x1 + 3 * (1 - s) * s * s * x2 + s ** 3, by = 3 * (1 - s) ** 2 * s * y1 + 3 * (1 - s) * s * s * y2 + s ** 3;
                d += `L${(0, dim_1.f)(px(bx))} ${(0, dim_1.f)(py(by))}`;
            }
            path.current?.setAttribute('d', d);
            l1.current?.setAttribute('x2', (0, dim_1.f)(px(x1)));
            l1.current?.setAttribute('y2', (0, dim_1.f)(py(y1)));
            l2.current?.setAttribute('x2', (0, dim_1.f)(px(x2)));
            l2.current?.setAttribute('y2', (0, dim_1.f)(py(y2)));
            if (h1.current)
                h1.current.style.transform = `translate(${(0, dim_1.f)(px(x1))}px, ${(0, dim_1.f)(py(y1))}px)`;
            if (h2.current)
                h2.current.style.transform = `translate(${(0, dim_1.f)(px(x2))}px, ${(0, dim_1.f)(py(y2))}px)`;
            // one run: 1.1 s of motion, then a rest
            const tt = ((c.now - t0) % 1.7) / 1.1, u = (0, dim_1.clamp)(tt, 0, 1), e = ease(u, x1, y1, x2, y2);
            dot.current?.setAttribute('cx', (0, dim_1.f)(px(u)));
            dot.current?.setAttribute('cy', (0, dim_1.f)(py(e)));
            if (sq.current)
                sq.current.style.transform = `translate(${(0, dim_1.f)(90 + e * 38)}px, 30px)`;
            if (ci.current)
                ci.current.style.transform = `scale(${(0, dim_1.f)(Math.max(0.02, 0.2 + e * 0.8), 3)})`;
            if (css.current)
                css.current.textContent = `cubic-bezier(${[x1, y1, x2, y2].map(v => v.toFixed(2).replace(/^(-?)0\./, '$1.')).join(', ')})`;
            chips.current.forEach((el, i) => el?.classList.toggle('on', i === cur));
        };
        c.demo(async (g) => {
            pick(0);
            await g.wait(1600);
            await g.tap(CHX(2) + CHW / 2, CHY + 6);
            await g.wait(2200);
            await g.to(px(p[2].x), py(p[3].x), 500);
            await g.down();
            await g.drag([[px(0.9), py(0.15)]], 900);
            await g.up();
            await g.wait(2000);
            await g.to(px(p[0].x), py(p[1].x), 500);
            await g.down();
            await g.drag([[px(0.05), py(0.9)]], 800);
            await g.up();
            await g.wait(2000);
            await g.tap(CHX(1) + CHW / 2, CHY + 6);
            await g.wait(2000);
            await g.to(W * 0.5, H - 3, 600);
            await g.wait(400);
        });
    });
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsxs)("svg", { className: "cv", viewBox: `0 0 ${W} ${H}`, width: W, height: H, children: [(0, jsx_runtime_1.jsx)("rect", { x: GX, y: GY, width: GW, height: GH, fill: "none", stroke: "#2c2c2c", strokeWidth: 0.6 }), (0, jsx_runtime_1.jsx)("line", { x1: px(0), y1: py(0), x2: px(1), y2: py(1), stroke: "#2c2c2c", strokeWidth: 0.6, strokeDasharray: "1.5 2" }), (0, jsx_runtime_1.jsx)("line", { ref: l1, x1: px(0), y1: py(0), stroke: "#7a7a7a", strokeWidth: 0.7 }), (0, jsx_runtime_1.jsx)("line", { ref: l2, x1: px(1), y1: py(1), stroke: "#7a7a7a", strokeWidth: 0.7 }), (0, jsx_runtime_1.jsx)("path", { ref: path, fill: "none", stroke: "#f0f0f0", strokeWidth: 1.4, strokeLinecap: "round" }), (0, jsx_runtime_1.jsx)("circle", { ref: dot, r: 2, fill: "#fff" })] }), (0, jsx_runtime_1.jsx)("div", { ref: h1, className: "hd0", style: { left: 0, top: 0 } }), (0, jsx_runtime_1.jsx)("div", { ref: h2, className: "hd0", style: { left: 0, top: 0 } }), (0, jsx_runtime_1.jsx)("i", { className: "trk", style: { top: 35 } }), (0, jsx_runtime_1.jsx)("div", { ref: sq, className: "sq" }), (0, jsx_runtime_1.jsx)("span", { className: "lb0 tx3", style: { top: 42 }, children: L('Move', '位移') }), (0, jsx_runtime_1.jsx)("div", { ref: ci, className: "ci" }), (0, jsx_runtime_1.jsx)("span", { className: "lb0 tx3", style: { top: 78 }, children: L('Scale', '缩放') }), PRE.map((pr, i) => (0, jsx_runtime_1.jsx)("div", { ref: el => { chips.current[i] = el; }, className: "chp", style: { left: CHX(i) }, children: L(...pr.n) }, i)), (0, jsx_runtime_1.jsx)("div", { ref: css, className: "css0" })] }));
}
const buildEasingCurve = (s) => (0, w7_1.mount)(s, W, H, 'ec00 dm00', EasingCurve);
exports.buildEasingCurve = buildEasingCurve;
builders.buildEasingCurve = exports.buildEasingCurve;
}
// @card buildSpringTuner
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildSpringTuner = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 000·02 Spring Tuner 弹簧调参 — Making. The spring itself as a control: a pad where across is stiffness and down is
   damping. Move the puck and a square on the right drops onto its floor with that spring, again and again, while
   the graph below draws the motion it will make (its overshoot, its settling) for the values under the puck. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const PX0 = 10, PY0 = 16, PS = 60; // the pad
const DX = 84, DW = 56, TOPY = 14, FLOOR = 56; // the drop
const GX = 84, GY = 68, GW = 56, GH = 34; // the graph
const kOf = (u) => 60 + u * 540, zOf = (v) => 0.08 + v * 1.12;
W7.css(`
.tu00 .pad { position: absolute; left: ${PX0}px; top: ${PY0}px; width: ${PS}px; height: ${PS}px; border-radius: 6px; background: #181818;
  box-shadow: inset 0 0 0 .6px #2e2e2e; background-image: radial-gradient(circle, #343434 .6px, transparent .8px); background-size: 7.5px 7.5px; background-position: 3.75px 3.75px; }
.tu00 .pk { position: absolute; left: 0; top: 0; width: 9px; height: 9px; margin: -4.5px 0 0 -4.5px; border-radius: 50%; background: #f2f2f2;
  box-shadow: 0 0 0 3px rgba(255,255,255,.1), 0 2px 4px rgba(0,0,0,.6); will-change: transform; }
.tu00 .ax { position: absolute; font-size: 4.8px; color: #6a6a6a; letter-spacing: .2px; }
.tu00 .fl { position: absolute; left: ${DX}px; top: ${FLOOR}px; width: ${DW}px; height: .8px; background: #555; }
.tu00 .bx { position: absolute; left: ${DX + DW / 2 - 6}px; top: 0; width: 12px; height: 12px; border-radius: 3px; background: linear-gradient(160deg, #f4f4f4, #c8c8c8); will-change: transform; }
.tu00 svg { position: absolute; left: ${GX}px; top: ${GY}px; overflow: visible; }
.tu00 .val { position: absolute; left: ${PX0}px; top: ${PY0 + PS + 8}px; font-family: ui-monospace, Menlo, Consolas, monospace; font-size: 5.6px; color: #d8d8d8; }
`);
function SpringTuner({ c }) {
    (0, w7_1.useLang)();
    const pk = (0, react_1.useRef)(null), bx = (0, react_1.useRef)(null), val = (0, react_1.useRef)(null);
    const line = (0, react_1.useRef)(null), dot = (0, react_1.useRef)(null);
    (0, w7_1.useEngine)(c, () => {
        const u = (0, dim_1.spring)(0.35, [260, 26]), v = (0, dim_1.spring)(0.2, [260, 26]);
        let grab = false, dropAt = 0, last = '';
        const box = new dim_1.Spring(0, 240, 10);
        const params = () => { const k = kOf(u.x), z = zOf(v.x); return { k, z, d: 2 * z * Math.sqrt(k) }; };
        const set = (q) => { u.set((0, dim_1.clamp)((q.x - PX0) / PS, 0, 1)); v.set((0, dim_1.clamp)((q.y - PY0) / PS, 0, 1)); };
        c.h.down = q => { if (q.x > PX0 - 4 && q.x < PX0 + PS + 4 && q.y > PY0 - 4 && q.y < PY0 + PS + 4) {
            grab = true;
            set(q);
        } };
        c.h.move = q => { if (grab)
            set(q); };
        c.h.up = () => { if (grab) {
            grab = false;
            dropAt = c.now - 10;
        } };
        c.frame = dt => {
            u.step(dt);
            v.step(dt);
            const { k, z, d } = params();
            box.k = k;
            box.d = d;
            if (c.now - dropAt > 1.7) {
                dropAt = c.now;
                box.snap(0);
                box.set(1);
            } // drop again
            box.step(dt);
            if (bx.current)
                bx.current.style.transform = `translateY(${(0, dim_1.f)(TOPY + box.x * (FLOOR - TOPY - 12))}px)`;
            if (pk.current)
                pk.current.style.transform = `translate(${(0, dim_1.f)(PX0 + u.x * PS)}px, ${(0, dim_1.f)(PY0 + v.x * PS)}px)`;
            // the step response for these values, drawn once per change
            const key = `${k.toFixed(0)}|${z.toFixed(3)}`;
            if (key !== last) {
                last = key;
                const s = new dim_1.Spring(0, k, d);
                s.set(1);
                const pts = [];
                for (let i = 0; i <= 60; i++) {
                    pts.push(`${(0, dim_1.f)(i / 60 * GW)},${(0, dim_1.f)(GH - (0, dim_1.clamp)(s.x, -0.2, 1.8) * GH * 0.62)}`);
                    s.step(1.6 / 60);
                }
                line.current?.setAttribute('points', pts.join(' '));
                if (val.current)
                    val.current.textContent = `k ${k.toFixed(0)}  ·  ζ ${z.toFixed(2)}`;
            }
            const tt = (0, dim_1.clamp)((c.now - dropAt) / 1.6, 0, 1);
            dot.current?.setAttribute('cx', (0, dim_1.f)(tt * GW));
            dot.current?.setAttribute('cy', (0, dim_1.f)(GH - (0, dim_1.clamp)(box.x, -0.2, 1.8) * GH * 0.62));
        };
        c.demo(async (g) => {
            await g.wait(2000);
            await g.to(PX0 + 0.35 * PS, PY0 + 0.2 * PS, 400);
            await g.down();
            await g.drag([[PX0 + 0.8 * PS, PY0 + 0.05 * PS]], 700);
            await g.up();
            await g.wait(2600); // stiff, barely damped: bouncy
            await g.down();
            await g.drag([[PX0 + 0.25 * PS, PY0 + 0.85 * PS]], 800);
            await g.up();
            await g.wait(2600); // soft, heavily damped: slow
            await g.down();
            await g.drag([[PX0 + 0.55 * PS, PY0 + 0.4 * PS]], 700);
            await g.up();
            await g.wait(2400);
            await g.to(W * 0.5, H - 3, 600);
            await g.wait(400);
        });
    });
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("div", { className: "pad" }), (0, jsx_runtime_1.jsx)("div", { ref: pk, className: "pk" }), (0, jsx_runtime_1.jsx)("span", { className: "ax", style: { left: PX0, top: PY0 - 8 }, children: L('Bouncy', '弹') }), (0, jsx_runtime_1.jsx)("span", { className: "ax", style: { left: PX0, top: PY0 + PS + 1.5 }, children: L('Calm', '稳') }), (0, jsx_runtime_1.jsx)("span", { className: "ax", style: { left: PX0 + PS - 22, top: PY0 - 8, width: 22, textAlign: 'right' }, children: L('Stiff →', '硬 →') }), (0, jsx_runtime_1.jsx)("div", { ref: val, className: "val" }), (0, jsx_runtime_1.jsx)("div", { ref: bx, className: "bx" }), (0, jsx_runtime_1.jsx)("i", { className: "fl" }), (0, jsx_runtime_1.jsxs)("svg", { width: GW, height: GH, children: [(0, jsx_runtime_1.jsx)("line", { x1: 0, x2: GW, y1: GH - GH * 0.62, y2: GH - GH * 0.62, stroke: "#3a3a3a", strokeWidth: 0.6, strokeDasharray: "1.5 2" }), (0, jsx_runtime_1.jsx)("line", { x1: 0, x2: GW, y1: GH, y2: GH, stroke: "#2a2a2a", strokeWidth: 0.6 }), (0, jsx_runtime_1.jsx)("polyline", { ref: line, fill: "none", stroke: "#e8e8e8", strokeWidth: 1.1, strokeLinejoin: "round" }), (0, jsx_runtime_1.jsx)("circle", { ref: dot, r: 1.8, fill: "#fff" })] }), (0, jsx_runtime_1.jsx)("span", { className: "tx3", style: { position: 'absolute', left: GX, top: GY + GH + 4 }, children: L('1.6 s of motion', '1.6 秒内的运动') })] }));
}
const buildSpringTuner = (s) => (0, w7_1.mount)(s, W, H, 'tu00 dm00', SpringTuner);
exports.buildSpringTuner = buildSpringTuner;
builders.buildSpringTuner = exports.buildSpringTuner;
}
// @card buildGradientStops
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildGradientStops = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 000·03 Gradient Stops 渐变色标 — Making. A gradient editor. Drag a colour stop along the bar and the preview
   follows; tap the bar to add a stop with the colour that was already there; pull a stop down off the bar and it
   lets go and disappears. Turn the dial and the gradient's angle swings round on a spring. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const BX = 12, BW = 126, BY = 64, BH = 8; // the stop bar
const DCX = 128, DCY = 100, DR = 9; // the angle dial
const POOL = 6;
const hex = (c) => '#' + c.map(v => Math.round(v).toString(16).padStart(2, '0')).join('');
const at = (stops, t) => {
    const l = stops.filter(s => !s.gone).sort((a, b) => a.p.x - b.p.x);
    if (t <= l[0].p.x)
        return l[0].c;
    for (let i = 0; i + 1 < l.length; i++)
        if (t <= l[i + 1].p.x) {
            const u = (t - l[i].p.x) / Math.max(1e-3, l[i + 1].p.x - l[i].p.x);
            return l[i].c.map((v, k) => v + (l[i + 1].c[k] - v) * u);
        }
    return l[l.length - 1].c;
};
W7.css(`
.gr00 .pre { position: absolute; left: 12px; top: 10px; width: 126px; height: 44px; border-radius: 7px; box-shadow: 0 3px 10px rgba(0,0,0,.5); will-change: background; }
.gr00 .bar { position: absolute; left: ${BX}px; top: ${BY}px; width: ${BW}px; height: ${BH}px; border-radius: 4px; box-shadow: inset 0 0 0 .6px rgba(255,255,255,.15); will-change: background; }
.gr00 .stp { position: absolute; left: 0; top: 0; width: 9px; height: 11px; margin-left: -4.5px; will-change: transform, opacity; }
.gr00 .stp i { position: absolute; inset: 0; border-radius: 2.5px 2.5px 4.5px 4.5px; border: 1.4px solid #f4f4f4; box-shadow: 0 1.5px 3px rgba(0,0,0,.6); }
.gr00 .stp b { position: absolute; left: 50%; top: -3px; width: 0; height: 0; margin-left: -2.5px; border: 2.5px solid transparent; border-bottom-color: #f4f4f4; border-top: 0; }
.gr00 .dial { position: absolute; left: ${DCX - DR}px; top: ${DCY - DR}px; width: ${DR * 2}px; height: ${DR * 2}px; border-radius: 50%; box-shadow: inset 0 0 0 1px #4a4a4a; }
.gr00 .ndl { position: absolute; left: ${DR - 0.75}px; top: 2px; width: 1.5px; height: ${DR - 2}px; border-radius: 1px; background: #f0f0f0; transform-origin: 50% 100%; will-change: transform; }
.gr00 .info { position: absolute; left: 12px; top: 88px; display: grid; gap: 2px; }
`);
function GradientStops({ c }) {
    (0, w7_1.useLang)();
    const pre = (0, react_1.useRef)(null), bar = (0, react_1.useRef)(null), ndl = (0, react_1.useRef)(null);
    const els = (0, react_1.useRef)([]), info = (0, react_1.useRef)(null), sub = (0, react_1.useRef)(null);
    (0, w7_1.useEngine)(c, () => {
        const INIT = [[0, [255, 122, 89]], [0.5, [255, 211, 110]], [1, [91, 140, 255]]];
        let stops = [];
        const ang = (0, dim_1.spring)(120, [200, 20]);
        let grab = null, turning = false;
        const make = (p, col, pop = false) => {
            const used = new Set(stops.map(q => q.id));
            let id = 0;
            while (used.has(id))
                id++;
            const s = { id, p: (0, dim_1.spring)(p, [320, 26]), s: (0, dim_1.spring)(pop ? 0 : 1, [380, 16]), drop: (0, dim_1.spring)(0, [300, 24]), c: col, gone: false };
            s.s.set(1);
            return s;
        };
        const reset = () => { stops = []; INIT.forEach(([p, col]) => stops.push(make(p, col))); ang.set(120); };
        reset();
        const live = () => stops.filter(s => !s.gone);
        c.h.down = (q) => {
            if (Math.hypot(q.x - DCX, q.y - DCY) < DR + 5) {
                turning = true;
                return;
            }
            const hit = live().find(s => Math.abs(q.x - (BX + s.p.x * BW)) < 6 && q.y > BY - 2 && q.y < BY + BH + 16);
            if (hit) {
                grab = { s: hit, x0: q.x, p0: hit.p.x };
                hit.s.set(1.25);
                return;
            }
            if (q.y > BY - 3 && q.y < BY + BH + 3 && q.x > BX && q.x < BX + BW && live().length < POOL) { // add a stop with the colour already there
                const t = (q.x - BX) / BW, ns = make(t, at(stops, t), true);
                stops.push(ns);
                grab = { s: ns, x0: q.x, p0: t };
            }
        };
        c.h.move = (q) => {
            if (turning) {
                ang.set((Math.atan2(q.x - DCX, -(q.y - DCY)) * 180 / Math.PI + 360) % 360);
                return;
            }
            if (!grab)
                return;
            grab.s.p.snap((0, dim_1.clamp)(grab.p0 + (q.x - grab.x0) / BW, 0, 1));
            grab.s.drop.snap((0, dim_1.clamp)(q.y - (BY + BH + 6), 0, 40)); // pulled down off the bar
        };
        c.h.up = () => {
            turning = false;
            if (!grab)
                return;
            const s = grab.s;
            grab = null;
            s.s.set(1);
            if (s.drop.x > 16 && live().length > 2) {
                s.gone = true;
                s.s.set(0);
            }
            else
                s.drop.set(0);
        };
        c.frame = dt => {
            ang.step(dt);
            stops = stops.filter(s => !(s.gone && s.s.x < 0.02));
            stops.forEach(s => { if (!(grab && grab.s === s)) {
                s.p.step(dt);
                s.drop.step(dt);
            } s.s.step(dt); });
            const l = live().sort((a, b) => a.p.x - b.p.x);
            const list = l.map(s => `${hex(s.c)} ${(0, dim_1.f)(s.p.x * 100, 1)}%`).join(', ');
            if (pre.current)
                pre.current.style.background = `linear-gradient(${(0, dim_1.f)(ang.x, 1)}deg, ${list})`;
            if (bar.current)
                bar.current.style.background = `linear-gradient(90deg, ${list})`;
            if (ndl.current)
                ndl.current.style.transform = `rotate(${(0, dim_1.f)(ang.x, 1)}deg)`;
            const seen = new Set();
            stops.forEach(s => {
                const el = els.current[s.id];
                if (!el)
                    return;
                seen.add(s.id);
                el.style.visibility = 'visible';
                el.style.transform = `translate(${(0, dim_1.f)(BX + s.p.x * BW)}px, ${(0, dim_1.f)(BY + BH + 3 + s.drop.x)}px) scale(${(0, dim_1.f)((0, dim_1.clamp)(s.s.x, 0, 1.4), 3)})`;
                el.style.opacity = (0, dim_1.f)((0, dim_1.clamp)(1 - s.drop.x / 30, 0.2, 1) * (0, dim_1.clamp)(s.s.x * 2, 0, 1), 3);
                el.firstChild.style.background = hex(s.c);
            });
            els.current.forEach((el, i) => { if (el && !seen.has(i))
                el.style.visibility = 'hidden'; });
            const t = `linear-gradient(${Math.round(ang.x)}°)`;
            if (info.current && info.current.textContent !== t)
                info.current.textContent = t;
            const n = l.length, st = L(`${n} colour stops`, `${n} 个色标`);
            if (sub.current && sub.current.textContent !== st)
                sub.current.textContent = st;
        };
        c.demo(async (g) => {
            reset();
            const sx = (p) => BX + p * BW;
            await g.wait(1200);
            await g.to(sx(0.5), BY + BH + 7, 500);
            await g.down();
            await g.drag([[sx(0.28), BY + BH + 7]], 800);
            await g.up();
            await g.wait(900); // move the middle stop
            await g.tap(sx(0.72), BY + 4);
            await g.wait(900); // add one
            await g.to(sx(0.72), BY + BH + 7, 300);
            await g.down();
            await g.drag([[sx(0.74), BY + BH + 34]], 600);
            await g.up();
            await g.wait(900); // pull it off
            await g.to(DCX, DCY - DR, 400);
            await g.down();
            await g.drag([[DCX + DR, DCY], [DCX, DCY + DR], [DCX - DR, DCY]], 1100);
            await g.up();
            await g.wait(1300); // turn the angle
            await g.to(W * 0.5, H - 3, 600);
            await g.wait(400);
        });
    });
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("div", { ref: pre, className: "pre" }), (0, jsx_runtime_1.jsx)("div", { ref: bar, className: "bar" }), Array.from({ length: POOL }, (_, i) => (0, jsx_runtime_1.jsxs)("div", { ref: el => { els.current[i] = el; }, className: "stp", style: { visibility: 'hidden' }, children: [(0, jsx_runtime_1.jsx)("i", {}), (0, jsx_runtime_1.jsx)("b", {})] }, i)), (0, jsx_runtime_1.jsxs)("div", { className: "info", children: [(0, jsx_runtime_1.jsx)("span", { ref: info, className: "tx1", style: { fontFamily: 'ui-monospace, Menlo, Consolas, monospace', fontWeight: 500 } }), (0, jsx_runtime_1.jsx)("span", { ref: sub, className: "tx3" })] }), (0, jsx_runtime_1.jsx)("div", { className: "dial", children: (0, jsx_runtime_1.jsx)("i", { ref: ndl, className: "ndl" }) })] }));
}
const buildGradientStops = (s) => (0, w7_1.mount)(s, W, H, 'gr00 dm00', GradientStops);
exports.buildGradientStops = buildGradientStops;
builders.buildGradientStops = exports.buildGradientStops;
}
// @card buildContrastCheck
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildContrastCheck = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 11·04 Contrast Check 对比度检查 — Making. Text on a background, both in grey, and a slider for each. The contrast
   ratio is worked out live (WCAG relative luminance) and shown large; the AA and AAA badges tick or cross as you go,
   with a small pop when they change. Pull the text towards the background and the sample really fades out. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const SX = 30, SW = 108, SY = [96, 110]; // the two sliders
const grey = (l) => Math.round(l / 100 * 255);
const lum = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
const css = (g) => `rgb(${g},${g},${g})`;
W7.css(`
.cc00 .pv0 { position: absolute; left: 8px; top: 8px; width: 134px; height: 52px; border-radius: 8px; overflow: hidden; display: flex; align-items: center; gap: 10px; padding: 0 12px; box-sizing: border-box; box-shadow: inset 0 0 0 .6px rgba(255,255,255,.12); }
.cc00 .aa { font-size: 26px; font-weight: 700; letter-spacing: -.6px; line-height: 1; }
.cc00 .smp { font-size: 7.4px; line-height: 1.45; font-weight: 500; }
.cc00 .rt { position: absolute; left: 9px; top: 66px; font-size: 16px; font-weight: 700; color: #f2f2f2; font-variant-numeric: tabular-nums; letter-spacing: -.4px; line-height: 18px; }
.cc00 .rt small { font-size: 10px; color: #8a8a8a; font-weight: 600; margin-left: 1px; }
.cc00 .bdg { position: absolute; top: 69px; height: 13px; padding: 0 6px 0 4px; border-radius: 6.5px; display: flex; align-items: center; gap: 3px; font-size: 6px; font-weight: 700; letter-spacing: .3px; will-change: transform; }
.cc00 .bdg i { width: 7px; height: 7px; border-radius: 50%; position: relative; flex: none; }
.cc00 .bdg.ok { background: #ececec; color: #151515; }
.cc00 .bdg.ok i { background: #151515; }
.cc00 .bdg.ok i::after { content: ''; position: absolute; left: 2.3px; top: 1.1px; width: 1.4px; height: 3px; border: solid #ececec; border-width: 0 1px 1px 0; transform: rotate(45deg); }
.cc00 .bdg.no { box-shadow: inset 0 0 0 .8px #4a4a4a; color: #8a8a8a; }
.cc00 .bdg.no i::before, .cc00 .bdg.no i::after { content: ''; position: absolute; left: 3px; top: .8px; width: 1px; height: 5.4px; background: #8a8a8a; transform: rotate(45deg); }
.cc00 .bdg.no i::after { transform: rotate(-45deg); }
.cc00 .sl0 { position: absolute; left: ${SX}px; width: ${SW}px; height: 5px; margin-top: -2.5px; border-radius: 2.5px; background: linear-gradient(90deg, #000, #fff); box-shadow: inset 0 0 0 .5px #444; }
.cc00 .kn0 { position: absolute; left: 0; top: 0; width: 12px; height: 12px; margin: -6px 0 0 -6px; border-radius: 50%; border: 1.6px solid #f2f2f2; box-shadow: 0 1px 3px rgba(0,0,0,.7); will-change: transform, background; }
.cc00 .sll { position: absolute; left: 9px; width: 16px; height: 11px; margin-top: -5.5px; border-radius: 3px; display: grid; place-items: center; font-size: 7px; font-weight: 700; line-height: 1; }
.cc00 .sll.t { color: #e8e8e8; box-shadow: inset 0 0 0 .7px #4a4a4a; }
.cc00 .sll.b { background: #4a4a4a; }
`);
function ContrastCheck({ c }) {
    (0, w7_1.useLang)();
    const pv = (0, react_1.useRef)(null), rt = (0, react_1.useRef)(null), aa = (0, react_1.useRef)(null), smp = (0, react_1.useRef)(null);
    const bdg = (0, react_1.useRef)([]), kn = (0, react_1.useRef)([]);
    (0, w7_1.useEngine)(c, () => {
        const lt = (0, dim_1.spring)(94, [260, 26]), lb = (0, dim_1.spring)(14, [260, 26]);
        const pop = [new dim_1.Spring(1, 420, 14), new dim_1.Spring(1, 420, 14)];
        let grab = -1;
        const pass = [true, true];
        const val = (x) => (0, dim_1.clamp)((x - SX) / SW, 0, 1) * 100;
        c.h.down = (q) => { const i = SY.findIndex(y => Math.abs(q.y - y) < 7); if (i >= 0 && q.x > SX - 8) {
            grab = i;
            (i ? lb : lt).set(val(q.x));
        } };
        c.h.move = (q) => { if (grab >= 0)
            (grab ? lb : lt).set(val(q.x)); };
        c.h.up = () => { grab = -1; };
        c.frame = dt => {
            lt.step(dt);
            lb.step(dt);
            pop.forEach(p => p.step(dt));
            const gt = grey(lt.x), gb = grey(lb.x);
            const L1 = lum(gt), L2 = lum(gb), ratio = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
            if (pv.current)
                pv.current.style.background = css(gb);
            if (aa.current)
                aa.current.style.color = css(gt);
            if (smp.current)
                smp.current.style.color = css(gt);
            if (rt.current)
                rt.current.textContent = ratio.toFixed(2);
            [4.5, 7].forEach((th, i) => {
                const ok = ratio >= th;
                if (ok !== pass[i]) {
                    pass[i] = ok;
                    pop[i].v = ok ? 7 : -4;
                }
                const el = bdg.current[i];
                if (!el)
                    return;
                el.className = `bdg ${ok ? 'ok' : 'no'}`;
                el.style.transform = `scale(${(0, dim_1.f)(pop[i].x, 3)})`;
            });
            [lt.x, lb.x].forEach((v, i) => {
                const el = kn.current[i];
                if (!el)
                    return;
                el.style.transform = `translate(${(0, dim_1.f)(SX + v / 100 * SW)}px, ${SY[i]}px)`;
                el.style.background = css(i ? gb : gt);
            });
        };
        c.demo(async (g) => {
            lt.set(94);
            lb.set(14);
            const x = (v) => SX + v / 100 * SW;
            await g.wait(1200);
            await g.to(x(lt.x), SY[0], 500);
            await g.down();
            await g.drag([[x(52), SY[0]]], 1100);
            await g.wait(300);
            await g.drag([[x(34), SY[0]]], 700);
            await g.up();
            await g.wait(1300); // text towards the background: both fail
            await g.to(x(lb.x), SY[1], 500);
            await g.down();
            await g.drag([[x(92), SY[1]]], 1300);
            await g.up();
            await g.wait(1200); // a light background: they pass again
            await g.to(x(lt.x), SY[0], 500);
            await g.down();
            await g.drag([[x(6), SY[0]]], 900);
            await g.up();
            await g.wait(1400);
            await g.to(W * 0.5, H - 3, 600);
            await g.wait(400);
        });
    });
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsxs)("div", { ref: pv, className: "pv0", children: [(0, jsx_runtime_1.jsx)("span", { ref: aa, className: "aa", children: "Aa" }), (0, jsx_runtime_1.jsxs)("span", { ref: smp, className: "smp", children: [L('Morning light', '晨光落在'), (0, jsx_runtime_1.jsx)("br", {}), L('on the window', '窗台上')] })] }), (0, jsx_runtime_1.jsxs)("div", { className: "rt", children: [(0, jsx_runtime_1.jsx)("span", { ref: rt }), (0, jsx_runtime_1.jsx)("small", { children: " : 1" })] }), (0, jsx_runtime_1.jsxs)("span", { ref: el => { bdg.current[0] = el; }, className: "bdg ok", style: { left: 78 }, children: [(0, jsx_runtime_1.jsx)("i", {}), "AA"] }), (0, jsx_runtime_1.jsxs)("span", { ref: el => { bdg.current[1] = el; }, className: "bdg ok", style: { left: 109 }, children: [(0, jsx_runtime_1.jsx)("i", {}), "AAA"] }), SY.map((y, i) => (0, jsx_runtime_1.jsxs)(react_1.default.Fragment, { children: [(0, jsx_runtime_1.jsx)("span", { className: `sll ${i ? 'b' : 't'}`, style: { top: y }, title: i ? L('Background', '背景') : L('Text', '文字'), children: i ? '' : 'T' }), (0, jsx_runtime_1.jsx)("i", { className: "sl0", style: { top: y } }), (0, jsx_runtime_1.jsx)("i", { ref: el => { kn.current[i] = el; }, className: "kn0" })] }, i))] }));
}
const buildContrastCheck = (s) => (0, w7_1.mount)(s, W, H, 'cc00 dm00', ContrastCheck);
exports.buildContrastCheck = buildContrastCheck;
builders.buildContrastCheck = exports.buildContrastCheck;
}
// @card buildLightShadow
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildLightShadow = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 000·05 Light & Shadow 光源投影 — Making. Drag the light around an object standing on a floor. Its shadow falls away
   from the light: long and soft when the light is low and far, short and crisp when it is high and close. The
   object's own shading turns to face the light, the floor brightens under it, and the angles read out above. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const OX = 75, FLOOR = 94, OW = 28, OH = 38;
W7.css(`
.ls00 .flr { position: absolute; left: 0; right: 0; top: ${FLOOR}px; bottom: 0; background: linear-gradient(180deg, #1c1c1c, #101010); will-change: background; }
.ls00 .hz { position: absolute; left: 8px; right: 8px; top: ${FLOOR}px; height: .6px; background: #2e2e2e; }
.ls00 .shd0 { position: absolute; left: 0; top: ${FLOOR - 4}px; height: 8px; border-radius: 50%; background: #000; will-change: transform, width, filter, opacity; }
.ls00 .ct { position: absolute; left: ${OX - OW / 2 - 1}px; top: ${FLOOR - 2}px; width: ${OW + 2}px; height: 4px; border-radius: 50%; background: rgba(0,0,0,.9); filter: blur(1px); }
.ls00 .obj { position: absolute; left: ${OX - OW / 2}px; top: ${FLOOR - OH}px; width: ${OW}px; height: ${OH}px; border-radius: 13px 13px 4px 4px; will-change: background; }
.ls00 .lt0 { position: absolute; left: 0; top: 0; width: 10px; height: 10px; margin: -5px 0 0 -5px; border-radius: 50%;
  background: radial-gradient(circle, #fff 0 40%, #e7e7e7 70%, rgba(231,231,231,0) 72%); box-shadow: 0 0 10px 4px rgba(236,236,236,.35); will-change: transform; }
.ls00 .ray { position: absolute; left: 0; top: 0; height: .6px; background: linear-gradient(90deg, rgba(236,236,236,.45), rgba(236,236,236,0)); transform-origin: 0 50%; will-change: transform, width; }
.ls00 .rd { position: absolute; left: 10px; top: 8px; display: grid; gap: 2px; }
`);
function LightShadow({ c }) {
    (0, w7_1.useLang)();
    const lt = (0, react_1.useRef)(null), shd = (0, react_1.useRef)(null), obj = (0, react_1.useRef)(null), flr = (0, react_1.useRef)(null);
    const ray = (0, react_1.useRef)(null), el = (0, react_1.useRef)(null), az = (0, react_1.useRef)(null);
    (0, w7_1.useEngine)(c, () => {
        const lx = (0, dim_1.spring)(40, [160, 20]), ly = (0, dim_1.spring)(30, [160, 20]);
        let grab = false;
        const set = (q) => { lx.set((0, dim_1.clamp)(q.x, 8, 142)); ly.set((0, dim_1.clamp)(q.y, 10, FLOOR - 10)); };
        c.h.down = (q) => { if (Math.hypot(q.x - lx.x, q.y - ly.x) < 14 || q.y < FLOOR - OH - 4) {
            grab = true;
            set(q);
        } };
        c.h.move = (q) => { if (grab)
            set(q); };
        c.h.up = () => { grab = false; };
        c.frame = dt => {
            lx.step(dt);
            ly.step(dt);
            const dx = lx.x - OX, h = Math.max(6, FLOOR - ly.x), dist = Math.hypot(dx, h);
            const off = (0, dim_1.clamp)(-dx * (OH * 0.9) / h, -70, 70); // the shadow falls away from the light
            const w = OW + Math.abs(off) * 1.15;
            if (lt.current)
                lt.current.style.transform = `translate(${(0, dim_1.f)(lx.x)}px, ${(0, dim_1.f)(ly.x)}px)`;
            if (shd.current) {
                shd.current.style.width = `${(0, dim_1.f)(w)}px`;
                shd.current.style.transform = `translateX(${(0, dim_1.f)(OX - w / 2 + off / 2)}px)`;
                shd.current.style.filter = `blur(${(0, dim_1.f)(1 + dist / 22, 2)}px)`;
                shd.current.style.opacity = (0, dim_1.f)((0, dim_1.clamp)(0.95 - dist / 210, 0.3, 0.9), 3);
            }
            const a = Math.atan2(dx, -(h + OH / 2)) * 180 / Math.PI;
            if (obj.current)
                obj.current.style.background = `linear-gradient(${(0, dim_1.f)(a + 180, 1)}deg, #e7e7e7 0%, #969696 45%, #383838 100%)`;
            if (flr.current)
                flr.current.style.background = `radial-gradient(60px 18px at ${(0, dim_1.f)(lx.x)}px 0px, rgba(255,236,190,${(0, dim_1.f)((0, dim_1.clamp)(0.22 - dist / 700, 0.04, 0.2), 3)}), rgba(0,0,0,0)), linear-gradient(180deg, #1c1c1c, #101010)`;
            if (ray.current) {
                const rx = OX - lx.x, ry = FLOOR - OH / 2 - ly.x;
                ray.current.style.width = `${(0, dim_1.f)(Math.hypot(rx, ry) - 12)}px`;
                ray.current.style.transform = `translate(${(0, dim_1.f)(lx.x)}px, ${(0, dim_1.f)(ly.x)}px) rotate(${(0, dim_1.f)(Math.atan2(ry, rx) * 180 / Math.PI, 1)}deg)`;
            }
            const elev = `${Math.round(Math.atan2(h, Math.abs(dx)) * 180 / Math.PI)}°`;
            if (el.current)
                el.current.textContent = L(`Light height ${elev}`, `光源高度 ${elev}`);
            if (az.current)
                az.current.textContent = L(`Shadow length ${Math.round(Math.abs(off) + OW)} px`, `影长 ${Math.round(Math.abs(off) + OW)} px`);
        };
        c.demo(async (g) => {
            await g.wait(1000);
            await g.to(lx.x, ly.x, 500);
            await g.down();
            await g.path(u => [20 + u * 110, 70 - Math.sin(u * Math.PI) * 56], 3600, u => u);
            await g.wait(300); // over the top, like the sun
            await g.drag([[128, 80]], 700);
            await g.wait(500); // low and to the side: a long shadow
            await g.drag([[84, 22]], 900);
            await g.up();
            await g.wait(1200); // high and close: short and crisp
            await g.to(W * 0.5, H - 3, 600);
            await g.wait(500);
        });
    });
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("div", { ref: flr, className: "flr" }), (0, jsx_runtime_1.jsx)("i", { className: "hz" }), (0, jsx_runtime_1.jsx)("div", { ref: shd, className: "shd0" }), (0, jsx_runtime_1.jsx)("i", { className: "ct" }), (0, jsx_runtime_1.jsx)("i", { ref: ray, className: "ray" }), (0, jsx_runtime_1.jsx)("div", { ref: obj, className: "obj" }), (0, jsx_runtime_1.jsx)("div", { ref: lt, className: "lt0" }), (0, jsx_runtime_1.jsxs)("div", { className: "rd", children: [(0, jsx_runtime_1.jsx)("span", { ref: el, className: "tx2", style: { color: '#d0d0d0' } }), (0, jsx_runtime_1.jsx)("span", { ref: az, className: "tx3" })] })] }));
}
const buildLightShadow = (s) => (0, w7_1.mount)(s, W, H, 'ls00 dm00', LightShadow);
exports.buildLightShadow = buildLightShadow;
builders.buildLightShadow = exports.buildLightShadow;
}
// @card buildFocalPoint
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildFocalPoint = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 11·06 Focal Point 焦点裁切 — Making. One photo, three crops (16:9, 1:1, 9:16) for the places it will be used. Drag
   the focal point on the photo and every crop slides to keep that point in frame, each on its own spring, clamped
   so it never shows past the photo's edge. The area each crop takes is outlined on the photo too, so you see what
   each one keeps. Put the point on the walker and all three crops find the walker. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const photo_1 = require("../kit/photo");
const W = 150, H = 122;
const MX = 8, MY = 8, MW = 134, MH = 66; // the photo on the card (it is cropped a little top and bottom)
const VY = (photo_1.PH - photo_1.PW * MH / MW) / 2; // the slice of the photo that shows, in photo units
const VH = photo_1.PW * MH / MW;
const CY = 82, CH = 30;
const CROPS = [{ a: 16 / 9, n: '16:9' }, { a: 1, n: '1:1' }, { a: 9 / 16, n: '9:16' }].map(cr => ({ ...cr, w: CH * cr.a }));
const GAP = 8, CX0 = (W - CROPS.reduce((s, c) => s + c.w, 0) - GAP * 2) / 2;
let acc = CX0;
const CX = CROPS.map(c => { const x = acc; acc += c.w + GAP; return x; });
W7.css(`
.fo00 svg { position: absolute; border-radius: 5px; overflow: hidden; }
.fo00 .fr0 { position: absolute; border-radius: 5px; box-shadow: inset 0 0 0 .7px rgba(255,255,255,.22); pointer-events: none; }
.fo00 .ol { position: absolute; left: 0; top: 0; border: .8px dashed rgba(255,255,255,.85); border-radius: 2px; pointer-events: none; will-change: transform; box-sizing: border-box; }
.fo00 .ol.o0 { border-style: solid; border-color: rgba(255,255,255,.55); }
.fo00 .fpt { position: absolute; left: 0; top: 0; width: 13px; height: 13px; margin: -6.5px 0 0 -6.5px; border-radius: 50%; border: 1.5px solid #fff; box-shadow: 0 0 0 1px rgba(0,0,0,.45), 0 1px 4px rgba(0,0,0,.6); will-change: transform; }
.fo00 .fpt::after { content: ''; position: absolute; left: 3.75px; top: 3.75px; width: 2.5px; height: 2.5px; border-radius: 50%; background: #fff; }
.fo00 .cl { position: absolute; top: ${CY + CH + 2}px; font-size: 5.6px; color: #9a9a9a; text-align: center; font-variant-numeric: tabular-nums; }
`);
function FocalPoint({ c }) {
    (0, w7_1.useLang)();
    const fpt = (0, react_1.useRef)(null), crops = (0, react_1.useRef)([]), ols = (0, react_1.useRef)([]);
    (0, w7_1.useEngine)(c, () => {
        const fx = (0, dim_1.spring)(80, [300, 28]), fy = (0, dim_1.spring)(55, [300, 28]); // the point, in photo units
        const cx = CROPS.map(() => (0, dim_1.spring)(80, [150, 17])), cy = CROPS.map(() => (0, dim_1.spring)(55, [150, 17]));
        let grab = false;
        const toPhoto = (q) => [(q.x - MX) / MW * photo_1.PW, VY + (q.y - MY) / MH * VH];
        const set = (q) => { const [x, y] = toPhoto(q); fx.set((0, dim_1.clamp)(x, 4, photo_1.PW - 4)); fy.set((0, dim_1.clamp)(y, VY + 3, VY + VH - 3)); };
        c.h.down = (q) => { if (q.x > MX - 4 && q.x < MX + MW + 4 && q.y > MY - 4 && q.y < MY + MH + 4) {
            grab = true;
            set(q);
        } };
        c.h.move = (q) => { if (grab)
            set(q); };
        c.h.up = () => { grab = false; };
        c.frame = dt => {
            fx.step(dt);
            fy.step(dt);
            const sx = MW / photo_1.PW; // photo units → card px
            if (fpt.current)
                fpt.current.style.transform = `translate(${(0, dim_1.f)(MX + fx.x * sx)}px, ${(0, dim_1.f)(MY + (fy.x - VY) * sx)}px)`;
            CROPS.forEach((cr, i) => {
                const cw = Math.min(photo_1.PW, photo_1.PH * cr.a) * 0.5, ch = cw / cr.a; // each crop shows half of what would fit
                cx[i].set((0, dim_1.clamp)(fx.x - cw / 2, 0, photo_1.PW - cw));
                cy[i].set((0, dim_1.clamp)(fy.x - ch / 2, 0, photo_1.PH - ch));
                cx[i].step(dt);
                cy[i].step(dt);
                crops.current[i]?.setAttribute('viewBox', `${(0, dim_1.f)(cx[i].x)} ${(0, dim_1.f)(cy[i].x)} ${(0, dim_1.f)(cw)} ${(0, dim_1.f)(ch)}`);
                const ol = ols.current[i];
                if (ol) { // the same crop, outlined on the photo
                    const top = (0, dim_1.clamp)(cy[i].x - VY, 0, VH), bot = (0, dim_1.clamp)(cy[i].x + ch - VY, 0, VH);
                    ol.style.width = `${(0, dim_1.f)(cw * sx)}px`;
                    ol.style.height = `${(0, dim_1.f)(Math.max(0, bot - top) * sx)}px`;
                    ol.style.transform = `translate(${(0, dim_1.f)(MX + cx[i].x * sx)}px, ${(0, dim_1.f)(MY + top * sx)}px)`;
                }
            });
        };
        c.demo(async (g) => {
            const at = ([sx, sy]) => [MX + sx / photo_1.PW * MW, MY + (sy - VY) / VH * MH];
            await g.wait(1200);
            await g.to(...at([fx.x, fy.x]), 500);
            await g.down();
            await g.drag([at(photo_1.SPOT.walker)], 1100);
            await g.up();
            await g.wait(1700); // the walker
            await g.down();
            await g.drag([at(photo_1.SPOT.tree)], 1300);
            await g.up();
            await g.wait(1700); // the tree
            await g.down();
            await g.drag([at(photo_1.SPOT.sun)], 900);
            await g.up();
            await g.wait(1500); // the sun
            await g.to(W * 0.5, H - 3, 600);
            await g.wait(400);
        });
    });
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("svg", { style: { left: MX, top: MY }, width: MW, height: MH, viewBox: `0 ${VY} ${photo_1.PW} ${VH}`, children: (0, jsx_runtime_1.jsx)(photo_1.Photo, { p: "fo00m" }) }), (0, jsx_runtime_1.jsx)("i", { className: "fr0", style: { left: MX, top: MY, width: MW, height: MH } }), CROPS.map((cr, i) => (0, jsx_runtime_1.jsx)("i", { ref: el => { ols.current[i] = el; }, className: `ol o${i}` }, `o${i}`)), (0, jsx_runtime_1.jsx)("div", { ref: fpt, className: "fpt" }), CROPS.map((cr, i) => ((0, jsx_runtime_1.jsxs)(react_1.default.Fragment, { children: [(0, jsx_runtime_1.jsx)("svg", { ref: el => { crops.current[i] = el; }, style: { left: CX[i], top: CY }, width: cr.w, height: CH, preserveAspectRatio: "xMidYMid slice", children: (0, jsx_runtime_1.jsx)(photo_1.Photo, { p: `fo00c${i}` }) }), (0, jsx_runtime_1.jsx)("i", { className: "fr0", style: { left: CX[i], top: CY, width: cr.w, height: CH } }), (0, jsx_runtime_1.jsx)("span", { className: "cl", style: { left: CX[i], width: cr.w }, children: cr.n })] }, cr.n)))] }));
}
const buildFocalPoint = (s) => (0, w7_1.mount)(s, W, H, 'fo00 dm00', FocalPoint);
exports.buildFocalPoint = buildFocalPoint;
builders.buildFocalPoint = exports.buildFocalPoint;
}
// @card buildTypeScale
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildTypeScale = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 000·07 Type Scale 字号阶梯 — Making. A modular type scale. Pick a ratio and the whole ladder of styles re-sets
   itself: every size is the body size times the ratio raised to its step, so the gaps grow together. Each line
   springs to its new size while the lines below move to make room, and the pixel value rolls to the new number. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const RATIOS = [1.125, 1.25, 1.333, 1.5];
const CY0 = 7, CW = 31, CX = (i) => 10 + i * (CW + 2);
const BASE = 5.1, Y0 = 24;
const STYLE = [['Display', '清晨'], ['Heading', '标题'], ['Title', '小标题'], ['Subtitle', '副标题'], ['Body text', '正文内容']];
W7.css(`
.ty00 .rch { position: absolute; top: ${CY0}px; width: ${CW}px; height: 11px; border-radius: 5.5px; text-align: center; line-height: 11px; font-size: 5.4px;
  color: #a8a8a8; font-variant-numeric: tabular-nums; box-shadow: inset 0 0 0 .7px #353535; }
.ty00 .rch.on { background: #ececec; color: #151515; box-shadow: none; }
.ty00 .ln0 { position: absolute; left: 10px; top: 0; white-space: nowrap; line-height: 1.12; color: #ececec; font-weight: 600; letter-spacing: -.01em; will-change: transform, font-size; }
.ty00 .ln0.b { font-weight: 400; color: #bdbdbd; letter-spacing: 0; }
.ty00 .pxv { position: absolute; right: 10px; top: 0; display: grid; justify-items: end; font-size: 5px; color: #7a7a7a; font-variant-numeric: tabular-nums; will-change: transform; }
.ty00 .gd0 { position: absolute; left: 10px; right: 10px; height: .5px; background: #262626; will-change: transform; }
`);
function TypeScale({ c }) {
    (0, w7_1.useLang)();
    const lns = (0, react_1.useRef)([]), pxs = (0, react_1.useRef)([]), gds = (0, react_1.useRef)([]);
    const chips = (0, react_1.useRef)([]);
    (0, w7_1.useEngine)(c, () => {
        let cur = 1;
        const sz = STYLE.map((_, i) => (0, dim_1.spring)(BASE * RATIOS[cur] ** (4 - i), [210, 19]));
        const shown = STYLE.map(() => '');
        const pick = (k) => { cur = k; sz.forEach((s, i) => s.set(BASE * RATIOS[k] ** (4 - i))); };
        c.h.up = (q) => { const k = RATIOS.findIndex((_, i) => q.x > CX(i) && q.x < CX(i) + CW && q.y > CY0 - 3 && q.y < CY0 + 14); if (k >= 0)
            pick(k); };
        c.frame = dt => {
            let y = Y0;
            sz.forEach((s, i) => {
                s.step(dt);
                const el = lns.current[i], px = pxs.current[i], gd = gds.current[i];
                if (el) {
                    el.style.fontSize = `${(0, dim_1.f)(Math.max(1, s.x), 3)}px`;
                    el.style.transform = `translateY(${(0, dim_1.f)(y)}px)`;
                }
                const h = s.x * 1.12;
                if (px) {
                    px.style.transform = `translateY(${(0, dim_1.f)(y + h - 7)}px)`;
                    const t = `${Math.round(16 * RATIOS[cur] ** (4 - i))} px`;
                    if (t !== shown[i]) {
                        shown[i] = t;
                        W7.roll(px, t, 1);
                    }
                }
                if (gd)
                    gd.style.transform = `translateY(${(0, dim_1.f)(y + h + 1)}px)`;
                y += h + 3;
            });
            chips.current.forEach((el, i) => el?.classList.toggle('on', i === cur));
        };
        c.demo(async (g) => {
            pick(1);
            await g.wait(1300);
            for (const k of [3, 0, 2, 1]) {
                await g.tap(CX(k) + CW / 2, CY0 + 5);
                await g.wait(1500);
            }
            await g.to(W * 0.5, H - 3, 600);
            await g.wait(400);
        });
    });
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [RATIOS.map((r, i) => (0, jsx_runtime_1.jsx)("div", { ref: el => { chips.current[i] = el; }, className: "rch", style: { left: CX(i) }, children: r }, r)), STYLE.map((s, i) => ((0, jsx_runtime_1.jsxs)(react_1.default.Fragment, { children: [(0, jsx_runtime_1.jsx)("div", { ref: el => { lns.current[i] = el; }, className: `ln0${i === 4 ? ' b' : ''}`, children: L(...s) }), (0, jsx_runtime_1.jsx)("span", { ref: el => { pxs.current[i] = el; }, className: "pxv" }), (0, jsx_runtime_1.jsx)("i", { ref: el => { gds.current[i] = el; }, className: "gd0" })] }, i)))] }));
}
const buildTypeScale = (s) => (0, w7_1.mount)(s, W, H, 'ty00 dm00', TypeScale);
exports.buildTypeScale = buildTypeScale;
builders.buildTypeScale = exports.buildTypeScale;
}
// @card buildColourWheel
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildColourWheel = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 000·08 Colour Wheel 色相环 — Making. A hue ring around a saturation–brightness square. Drag round the ring to
   choose the hue (the square re-tints under you), or inside the square for how vivid and how bright. The swatch,
   its HEX and RGB, and a five-colour palette built from it (its neighbours on the wheel) all follow on springs. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const CX = 44, CY = 60, RO = 35, RI = 27, SQ = 34;
const hsv = (h, s, v) => {
    const k = (n) => (n + h / 60) % 6, g = (n) => v - v * s * Math.max(0, Math.min(k(n), 4 - k(n), 1));
    return [g(5) * 255, g(3) * 255, g(1) * 255];
};
const hex = (c) => '#' + c.map(v => Math.round(v).toString(16).padStart(2, '0')).join('').toUpperCase();
W7.css(`
.cw00 .ring { position: absolute; left: ${CX - RO}px; top: ${CY - RO}px; width: ${RO * 2}px; height: ${RO * 2}px; border-radius: 50%;
  background: conic-gradient(hsl(0,95%,55%), hsl(60,95%,55%), hsl(120,95%,50%), hsl(180,95%,50%), hsl(240,95%,60%), hsl(300,95%,58%), hsl(360,95%,55%));
  -webkit-mask: radial-gradient(circle, transparent ${RI - 0.5}px, #000 ${RI}px); mask: radial-gradient(circle, transparent ${RI - 0.5}px, #000 ${RI}px); }
.cw00 .sv { position: absolute; left: ${CX - SQ / 2}px; top: ${CY - SQ / 2}px; width: ${SQ}px; height: ${SQ}px; border-radius: 3px; will-change: background; }
.cw00 .hk { position: absolute; left: 0; top: 0; width: 9px; height: 9px; margin: -4.5px 0 0 -4.5px; border-radius: 50%; border: 1.6px solid #fff; box-shadow: 0 0 0 .6px rgba(0,0,0,.5), 0 1px 3px rgba(0,0,0,.6); will-change: transform, background; }
.cw00 .sw0 { position: absolute; left: 92px; top: 14px; width: 48px; height: 30px; border-radius: 6px; box-shadow: 0 3px 9px rgba(0,0,0,.5); will-change: background; }
.cw00 .hx { position: absolute; left: 92px; top: 50px; display: grid; gap: 2px; }
.cw00 .hx .tx1 { font-family: ui-monospace, Menlo, Consolas, monospace; letter-spacing: .4px; }
.cw00 .pal { position: absolute; left: 92px; top: 86px; display: flex; gap: 2px; }
.cw00 .pal i { width: 8.4px; height: 14px; border-radius: 2px; will-change: background; }
`);
function ColourWheel({ c }) {
    (0, w7_1.useLang)();
    const sv = (0, react_1.useRef)(null), hk = (0, react_1.useRef)(null), sk = (0, react_1.useRef)(null), sw = (0, react_1.useRef)(null);
    const hx = (0, react_1.useRef)(null), rgbt = (0, react_1.useRef)(null), pal = (0, react_1.useRef)([]);
    (0, w7_1.useEngine)(c, () => {
        const h = (0, dim_1.spring)(220, [240, 24]), s = (0, dim_1.spring)(0.65, [260, 26]), v = (0, dim_1.spring)(0.95, [260, 26]);
        const ph = [-40, -20, 0, 20, 40].map(d => (0, dim_1.spring)(220 + d, [160, 16]));
        let mode = null;
        const ang = (q) => (Math.atan2(q.x - CX, -(q.y - CY)) * 180 / Math.PI + 360) % 360;
        const setH = (q) => { const a = ang(q); let d = a - (h.to % 360); d = ((d + 540) % 360) - 180; h.set(h.to + d); }; // the short way round
        const setSV = (q) => { s.set((0, dim_1.clamp)((q.x - (CX - SQ / 2)) / SQ, 0, 1)); v.set((0, dim_1.clamp)(1 - (q.y - (CY - SQ / 2)) / SQ, 0, 1)); };
        c.h.down = (q) => {
            const r = Math.hypot(q.x - CX, q.y - CY);
            if (r > RI - 3 && r < RO + 5) {
                mode = 'ring';
                setH(q);
            }
            else if (Math.abs(q.x - CX) < SQ / 2 + 3 && Math.abs(q.y - CY) < SQ / 2 + 3) {
                mode = 'sq';
                setSV(q);
            }
        };
        c.h.move = (q) => { if (mode === 'ring')
            setH(q);
        else if (mode === 'sq')
            setSV(q); };
        c.h.up = () => { mode = null; };
        c.frame = dt => {
            h.step(dt);
            s.step(dt);
            v.step(dt);
            const hh = ((h.x % 360) + 360) % 360, col = hsv(hh, s.x, v.x);
            if (sv.current)
                sv.current.style.background = `linear-gradient(to top, #000, rgba(0,0,0,0)), linear-gradient(to right, #fff, hsl(${(0, dim_1.f)(hh, 1)},100%,50%))`;
            const a = hh * Math.PI / 180, rr = (RO + RI) / 2;
            if (hk.current) {
                hk.current.style.transform = `translate(${(0, dim_1.f)(CX + Math.sin(a) * rr)}px, ${(0, dim_1.f)(CY - Math.cos(a) * rr)}px)`;
                hk.current.style.background = `hsl(${(0, dim_1.f)(hh, 1)},95%,55%)`;
            }
            if (sk.current) {
                sk.current.style.transform = `translate(${(0, dim_1.f)(CX - SQ / 2 + s.x * SQ)}px, ${(0, dim_1.f)(CY - SQ / 2 + (1 - v.x) * SQ)}px)`;
                sk.current.style.background = hex(col);
            }
            if (sw.current)
                sw.current.style.background = hex(col);
            const t = hex(col);
            if (hx.current && hx.current.textContent !== t)
                hx.current.textContent = t;
            if (rgbt.current)
                rgbt.current.textContent = `rgb ${col.map(x => Math.round(x)).join(' ')}`;
            ph.forEach((p, i) => {
                p.set(h.x + (i - 2) * 20);
                p.step(dt);
                const el = pal.current[i];
                if (el)
                    el.style.background = hex(hsv(((p.x % 360) + 360) % 360, s.x, v.x));
            });
        };
        c.demo(async (g) => {
            const ringAt = (deg) => [CX + Math.sin(deg * Math.PI / 180) * (RO + RI) / 2, CY - Math.cos(deg * Math.PI / 180) * (RO + RI) / 2];
            await g.wait(1200);
            await g.to(...ringAt(220), 500);
            await g.down();
            await g.path(u => ringAt(220 + u * 200), 1800, u => u);
            await g.up();
            await g.wait(900); // round the ring
            await g.to(CX - SQ / 2 + 0.65 * SQ, CY - SQ / 2 + 0.05 * SQ, 500);
            await g.down();
            await g.drag([[CX - SQ / 2 + 0.95 * SQ, CY - SQ / 2 + 0.1 * SQ], [CX - SQ / 2 + 0.35 * SQ, CY - SQ / 2 + 0.45 * SQ]], 1400);
            await g.up();
            await g.wait(1000);
            await g.to(...ringAt(60), 600);
            await g.down();
            await g.path(u => ringAt(60 + u * 160), 1200, u => u);
            await g.up();
            await g.wait(1300);
            await g.to(W * 0.5, H - 3, 600);
            await g.wait(400);
        });
    });
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("div", { className: "ring" }), (0, jsx_runtime_1.jsx)("div", { ref: sv, className: "sv" }), (0, jsx_runtime_1.jsx)("i", { ref: hk, className: "hk" }), (0, jsx_runtime_1.jsx)("i", { ref: sk, className: "hk" }), (0, jsx_runtime_1.jsx)("div", { ref: sw, className: "sw0" }), (0, jsx_runtime_1.jsxs)("div", { className: "hx", children: [(0, jsx_runtime_1.jsx)("span", { ref: hx, className: "tx1" }), (0, jsx_runtime_1.jsx)("span", { ref: rgbt, className: "tx3" })] }), (0, jsx_runtime_1.jsx)("span", { className: "tx3", style: { position: 'absolute', left: 92, top: 76 }, children: L('Neighbours', '邻近色') }), (0, jsx_runtime_1.jsx)("div", { className: "pal", children: [0, 1, 2, 3, 4].map(i => (0, jsx_runtime_1.jsx)("i", { ref: el => { pal.current[i] = el; } }, i)) })] }));
}
const buildColourWheel = (s) => (0, w7_1.mount)(s, W, H, 'cw00 dm00', ColourWheel);
exports.buildColourWheel = buildColourWheel;
builders.buildColourWheel = exports.buildColourWheel;
}
// @card buildFillHandle
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildFillHandle = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 000·09 Fill Handle 填充柄 — Making. A spreadsheet's fill handle. Select two cells that start a pattern (1, 2 or
   Mon, Tue), then drag the small square at the selection's corner down: each cell fills with the next value of the
   series as the edge passes it, and a tag beside the handle shows what the next cell will get. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const GX = 22, GY = 18, CWS = [46, 52], RH = 11, ROWS = 8;
const colX = (c) => GX + (c ? CWS[0] : 0);
const DAYS_EN = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], DAYS_ZH = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];
const val = (col, r) => (col === 0 ? String(10 * (r + 1)) : L(DAYS_EN[r % 7], DAYS_ZH[r % 7]));
W7.css(`
.fh00 .hdr { position: absolute; top: ${GY - 9}px; height: 9px; text-align: center; font-size: 5px; color: #7a7a7a; background: #1b1b1b; line-height: 9px; box-shadow: inset 0 -.5px 0 #2e2e2e; }
.fh00 .rn { position: absolute; left: 8px; width: 13px; height: ${RH}px; text-align: right; padding-right: 3px; font-size: 5px; color: #6a6a6a; line-height: ${RH}px; }
.fh00 .cel { position: absolute; height: ${RH}px; line-height: ${RH}px; padding: 0 4px; font-size: 6px; color: #e6e6e6; box-shadow: inset -.5px -.5px 0 #262626; will-change: opacity, transform; }
.fh00 .cel.n { text-align: right; font-variant-numeric: tabular-nums; }
.fh00 .sel { position: absolute; left: 0; top: 0; box-shadow: inset 0 0 0 1.3px #f2f2f2; background: rgba(255,255,255,.06); border-radius: 1px; will-change: transform, width, height; }
.fh00 .hnd { position: absolute; left: 0; top: 0; width: 5px; height: 5px; margin: -2.5px 0 0 -2.5px; background: #f2f2f2; box-shadow: 0 0 0 1px #111; will-change: transform; }
.fh00 .tag { position: absolute; left: 0; top: 0; height: 10px; padding: 0 5px; border-radius: 3px; background: #ececec; color: #151515; font-size: 5.4px; line-height: 10px; font-weight: 600; white-space: nowrap; will-change: transform, opacity; }
`);
function FillHandle({ c }) {
    (0, w7_1.useLang)();
    const cells = (0, react_1.useRef)([[], []]), sel = (0, react_1.useRef)(null), hnd = (0, react_1.useRef)(null), tag = (0, react_1.useRef)(null);
    (0, w7_1.useEngine)(c, () => {
        let filled = [2, 2], col = 0, a = 0, b = 1; // filled rows per column; the selection
        const sx = (0, dim_1.spring)(colX(0)), sy = (0, dim_1.spring)(GY), sw = (0, dim_1.spring)(CWS[0]), sh = (0, dim_1.spring)(RH * 2);
        const pop = Array.from({ length: 2 }, () => Array.from({ length: ROWS }, () => (0, dim_1.spring)(1, [400, 14])));
        const tg = (0, dim_1.spring)(0, [300, 24]);
        let mode = null, fillTo = 1, tagText = '';
        const rowAt = (y) => (0, dim_1.clamp)(Math.floor((y - GY) / RH), 0, ROWS - 1);
        const colAt = (x) => (x < colX(1) ? 0 : 1);
        const place = () => { sx.set(colX(col)); sy.set(GY + a * RH); sw.set(CWS[col]); sh.set((b - a + 1) * RH); };
        const reset = () => { filled = [2, 2]; col = 0; a = 0; b = 1; place(); };
        c.h.down = (q) => {
            const hx = colX(col) + CWS[col], hy = GY + (mode === 'fill' ? fillTo + 1 : b + 1) * RH;
            if (Math.hypot(q.x - hx, q.y - hy) < 6) {
                mode = 'fill';
                fillTo = b;
                tg.set(1);
                return;
            }
            if (q.x < GX || q.x > GX + CWS[0] + CWS[1] || q.y < GY || q.y > GY + ROWS * RH)
                return;
            mode = 'sel';
            col = colAt(q.x);
            a = b = rowAt(q.y);
            place();
        };
        c.h.move = (q) => {
            if (mode === 'sel') {
                const r = rowAt(q.y);
                a = Math.min(a, r);
                b = Math.max(b, r);
                place();
            }
            if (mode === 'fill') {
                const r = Math.max(b, rowAt(q.y - 2));
                if (r !== fillTo) {
                    for (let k = filled[col]; k <= r; k++) {
                        pop[col][k].snap(0.6);
                        pop[col][k].set(1);
                    } // a cell fills as the edge passes it
                    fillTo = r;
                    filled[col] = Math.max(filled[col], r + 1);
                }
                sh.set((fillTo - a + 1) * RH);
                tagText = fillTo + 1 < ROWS ? val(col, fillTo + 1) : '';
            }
        };
        c.h.up = () => { if (mode === 'fill') {
            b = fillTo;
            tg.set(0);
        } mode = null; };
        c.frame = dt => {
            [sx, sy, sw, sh, tg].forEach(s => s.step(dt));
            if (sel.current) {
                sel.current.style.transform = `translate(${(0, dim_1.f)(sx.x)}px, ${(0, dim_1.f)(sy.x)}px)`;
                sel.current.style.width = `${(0, dim_1.f)(sw.x)}px`;
                sel.current.style.height = `${(0, dim_1.f)(sh.x)}px`;
            }
            if (hnd.current)
                hnd.current.style.transform = `translate(${(0, dim_1.f)(sx.x + sw.x)}px, ${(0, dim_1.f)(sy.x + sh.x)}px)`;
            if (tag.current) {
                tag.current.style.opacity = (0, dim_1.f)(tag.current.textContent ? tg.x : 0, 3);
                tag.current.style.transform = `translate(${(0, dim_1.f)(sx.x + sw.x + 5)}px, ${(0, dim_1.f)(sy.x + sh.x - 5)}px) scale(${(0, dim_1.f)(0.8 + 0.2 * tg.x, 3)})`;
                if (tag.current.textContent !== tagText)
                    tag.current.textContent = tagText;
            }
            [0, 1].forEach(cl => cells.current[cl].forEach((el, r) => {
                if (!el)
                    return;
                const p = pop[cl][r];
                p.step(dt);
                const on = r < filled[cl];
                el.style.opacity = on ? '1' : '0';
                el.style.transform = `scale(${(0, dim_1.f)(p.x, 3)})`;
                const t = val(cl, r);
                if (el.textContent !== t)
                    el.textContent = t;
            }));
        };
        c.demo(async (g) => {
            reset();
            tagText = '';
            const cy = (r) => GY + r * RH + RH / 2;
            await g.wait(1000);
            await g.to(colX(0) + 20, cy(0), 500);
            await g.down();
            await g.drag([[colX(0) + 20, cy(1)]], 300);
            await g.up();
            await g.wait(500); // select 10, 20
            await g.to(colX(0) + CWS[0], GY + 2 * RH, 400);
            await g.down();
            await g.drag([[colX(0) + CWS[0] + 1, GY + 8 * RH - 2]], 1500);
            await g.wait(300);
            await g.up();
            await g.wait(900);
            await g.to(colX(1) + 20, cy(0), 500);
            await g.down();
            await g.drag([[colX(1) + 20, cy(1)]], 300);
            await g.up();
            await g.wait(500); // Mon, Tue
            await g.to(colX(1) + CWS[1], GY + 2 * RH, 400);
            await g.down();
            await g.drag([[colX(1) + CWS[1] + 1, GY + 8 * RH - 2]], 1500);
            await g.wait(300);
            await g.up();
            await g.wait(1500);
            await g.to(W * 0.5, H - 3, 600);
            await g.wait(300);
        });
    });
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("div", { className: "hdr", style: { left: 8, width: 14 } }), ['A', 'B'].map((n, i) => (0, jsx_runtime_1.jsx)("div", { className: "hdr", style: { left: colX(i), width: CWS[i] }, children: n }, n)), Array.from({ length: ROWS }, (_, r) => (0, jsx_runtime_1.jsx)("span", { className: "rn", style: { top: GY + r * RH }, children: r + 1 }, r)), [0, 1].map(cl => Array.from({ length: ROWS }, (_, r) => ((0, jsx_runtime_1.jsx)("div", { ref: el => { cells.current[cl][r] = el; }, className: `cel${cl ? '' : ' n'}`, style: { left: colX(cl), top: GY + r * RH, width: CWS[cl], transformOrigin: '50% 50%' } }, `${cl}-${r}`)))), (0, jsx_runtime_1.jsx)("div", { ref: sel, className: "sel" }), (0, jsx_runtime_1.jsx)("i", { ref: hnd, className: "hnd" }), (0, jsx_runtime_1.jsx)("div", { ref: tag, className: "tag" })] }));
}
const buildFillHandle = (s) => (0, w7_1.mount)(s, W, H, 'fh00 dm00', FillHandle);
exports.buildFillHandle = buildFillHandle;
builders.buildFillHandle = exports.buildFillHandle;
}
// @card buildColumnResize
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildColumnResize = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 000·10 Column Resize 列宽拖拽 — Making. A table whose column edges you can drag. Cells too narrow for their text
   cut it off with an ellipsis instead of wrapping, a tag shows the width while you drag, and double-tapping an
   edge fits the column to its widest cell on a spring. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const TX = 8, TY = 16, HH = 13, RH = 15, MINW = 16;
const HEAD = [['Name', '姓名'], ['Role', '职位'], ['City', '城市']];
const ROWS = [
    [['Mia Chen', 'Mia Chen'], ['Designer', '设计师'], ['Lisbon', '里斯本']],
    [['Leonardo Alvarez', 'Leonardo Alvarez'], ['Engineering Manager', '工程经理'], ['São Paulo', '圣保罗']],
    [['Ana Sousa', 'Ana Sousa'], ['Writer', '文字编辑'], ['Porto', '波尔图']],
    [['Kai Nakamura', 'Kai Nakamura'], ['Product Lead', '产品负责人'], ['Kyoto', '京都']],
];
W7.css(`
.rz00 .tbl { position: absolute; left: ${TX}px; top: ${TY}px; right: 8px; height: ${HH + RH * ROWS.length}px; overflow: hidden; border-radius: 5px; background: #171717; box-shadow: inset 0 0 0 .6px #2a2a2a; }
.rz00 .cl0 { position: absolute; top: 0; bottom: 0; left: 0; will-change: transform, width; }
.rz00 .cl0 > span { display: block; height: ${RH}px; line-height: ${RH}px; padding: 0 5px; font-size: 6px; color: #d6d6d6; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; box-shadow: inset 0 -.5px 0 #242424; }
.rz00 .cl0 > span.h { height: ${HH}px; line-height: ${HH}px; font-size: 5.4px; color: #8a8a8a; background: #1e1e1e; letter-spacing: .3px; }
.rz00 .cl0 > span i { font-style: normal; }
.rz00 .eg { position: absolute; top: 0; bottom: 0; width: 7px; margin-left: -3.5px; will-change: transform; }
.rz00 .eg::after { content: ''; position: absolute; left: 3px; top: 0; bottom: 0; width: 1px; background: #2e2e2e; }
.rz00 .eg.on::after { background: #f2f2f2; }
.rz00 .wt { position: absolute; top: 4px; height: 9px; padding: 0 4px; margin-left: -12px; border-radius: 3px; background: #ececec; color: #151515; font-size: 5px; line-height: 9px; font-weight: 600; font-variant-numeric: tabular-nums; will-change: transform, opacity; }
.rz00 .nt { position: absolute; left: ${TX}px; top: ${TY + HH + RH * ROWS.length + 8}px; }
`);
function ColumnResize({ c }) {
    (0, w7_1.useLang)();
    const cols = (0, react_1.useRef)([]), egs = (0, react_1.useRef)([]), wt = (0, react_1.useRef)(null);
    (0, w7_1.useEngine)(c, () => {
        const INIT = [44, 46, 42];
        const w = INIT.map(v => (0, dim_1.spring)(v, [260, 24]));
        const tag = (0, dim_1.spring)(0, [320, 24]);
        let grab = null, lastTap = { i: -1, t: -9 }, shown = -1;
        const edgeX = (i) => TX + w.slice(0, i + 1).reduce((s, q) => s + q.x, 0);
        const fit = (i) => {
            const el = cols.current[i];
            if (!el)
                return;
            const max = Math.max(...[...el.children].map(ch => ch.firstElementChild.offsetWidth + 10));
            w[i].set((0, dim_1.clamp)(max, MINW, 110));
        };
        c.h.down = (q) => {
            if (q.y < TY || q.y > TY + HH + RH * ROWS.length)
                return;
            const i = [0, 1, 2].find(k => Math.abs(q.x - edgeX(k)) < 5);
            if (i === undefined)
                return;
            if (lastTap.i === i && c.now - lastTap.t < 0.6) {
                fit(i);
                lastTap = { i: -1, t: -9 };
                return;
            } // double-tap: fit
            lastTap = { i, t: c.now };
            grab = { i, x0: q.x, w0: w[i].x };
            shown = i;
            tag.set(1);
        };
        c.h.move = (q) => { if (grab)
            w[grab.i].snap((0, dim_1.clamp)(grab.w0 + q.x - grab.x0, MINW, 110)); };
        c.h.up = () => { grab = null; tag.set(0); };
        c.frame = dt => {
            w.forEach((s, i) => { if (!(grab && grab.i === i))
                s.step(dt); });
            tag.step(dt);
            let x = 0;
            w.forEach((s, i) => {
                const el = cols.current[i];
                if (el) {
                    el.style.transform = `translateX(${(0, dim_1.f)(x)}px)`;
                    el.style.width = `${(0, dim_1.f)(s.x)}px`;
                }
                x += s.x;
                const eg = egs.current[i];
                if (eg) {
                    eg.style.transform = `translateX(${(0, dim_1.f)(x)}px)`;
                    eg.classList.toggle('on', !!grab && grab.i === i);
                }
            });
            if (wt.current && shown >= 0) {
                wt.current.style.opacity = (0, dim_1.f)(tag.x, 3);
                wt.current.style.transform = `translateX(${(0, dim_1.f)(edgeX(shown) - TX)}px) translateY(${(0, dim_1.f)((1 - tag.x) * 3)}px)`;
                const t = `${Math.round(w[shown].x)} px`;
                if (wt.current.textContent !== t)
                    wt.current.textContent = t;
            }
        };
        c.demo(async (g) => {
            INIT.forEach((v, i) => w[i].set(v));
            const my = TY + HH + 20;
            await g.wait(1200);
            await g.to(edgeX(0), my, 500);
            await g.down();
            await g.drag([[edgeX(0) - 18, my]], 800);
            await g.wait(300);
            await g.up();
            await g.wait(800); // names get cut off
            await g.to(edgeX(0), my, 300);
            await g.tap(edgeX(0), my, 60);
            await g.wait(120);
            await g.tap(edgeX(0), my, 60);
            await g.wait(1300); // double-tap: fit
            await g.to(edgeX(1), my, 500);
            await g.down();
            await g.drag([[edgeX(1) + 16, my]], 900);
            await g.wait(300);
            await g.up();
            await g.wait(1000);
            await g.to(W * 0.5, H - 3, 600);
            await g.wait(400);
        });
    });
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsxs)("div", { className: "tbl", children: [HEAD.map((h, i) => ((0, jsx_runtime_1.jsxs)("div", { ref: el => { cols.current[i] = el; }, className: "cl0", children: [(0, jsx_runtime_1.jsx)("span", { className: "h", children: (0, jsx_runtime_1.jsx)("i", { children: L(...h) }) }), ROWS.map((r, k) => (0, jsx_runtime_1.jsx)("span", { children: (0, jsx_runtime_1.jsx)("i", { children: L(...r[i]) }) }, k))] }, i))), HEAD.map((_, i) => (0, jsx_runtime_1.jsx)("div", { ref: el => { egs.current[i] = el; }, className: "eg" }, i)), (0, jsx_runtime_1.jsx)("div", { ref: wt, className: "wt", style: { opacity: 0 } })] }), (0, jsx_runtime_1.jsx)("span", { className: "nt tx3", children: L('Drag an edge · double-tap to fit', '拖动边线 · 双击自适应') })] }));
}
const buildColumnResize = (s) => (0, w7_1.mount)(s, W, H, 'rz00 dm00', ColumnResize);
exports.buildColumnResize = buildColumnResize;
builders.buildColumnResize = exports.buildColumnResize;
}
// @card buildSmartGuides
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildSmartGuides = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 000·11 Smart Guides 对齐参考线 — Making. Drag a shape among others on a canvas. When one of its edges or its
   centre lines up with another shape's, it snaps there and a guide line appears joining the two; when it sits
   level with a neighbour, the gap between them is measured. The guides come and go with the alignment. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const CX0 = 8, CY0 = 10, CW = 134, CH = 102, SNAP = 3.5;
W7.css(`
.gd00 .cnv { position: absolute; left: ${CX0}px; top: ${CY0}px; width: ${CW}px; height: ${CH}px; border-radius: 6px; background: #151515;
  background-image: radial-gradient(circle, #262626 .6px, transparent .8px); background-size: 8px 8px; box-shadow: inset 0 0 0 .6px #262626; }
.gd00 .shp { position: absolute; left: 0; top: 0; will-change: transform, box-shadow; }
.gd00 .shp.s0 { border-radius: 4px; background: linear-gradient(160deg, #e8e8e8, #bdbdbd); }
.gd00 .shp.s1 { border-radius: 50%; background: linear-gradient(160deg, #5c5c5c, #3a3a3a); }
.gd00 .shp.s2 { border-radius: 4px; background: linear-gradient(160deg, #3e3e3e, #2a2a2a); box-shadow: inset 0 0 0 .6px #555; }
.gd00 .shp.on { outline: 1px solid #f2f2f2; outline-offset: 1.5px; }
.gd00 .gl { position: absolute; left: 0; top: 0; background: #f2f2f2; will-change: transform, width, height, opacity; }
.gd00 .ds0 { position: absolute; left: 0; top: 0; height: 8px; padding: 0 3px; margin: -4px 0 0 -8px; border-radius: 2px; background: #f2f2f2; color: #111; font-size: 5px; line-height: 8px; font-weight: 700; will-change: transform, opacity; }
.gd00 .dl { position: absolute; left: 0; top: 0; height: .8px; background: #f2f2f2; will-change: transform, width, opacity; }
`);
function SmartGuides({ c }) {
    (0, w7_1.useLang)();
    const shp = (0, react_1.useRef)([]), gv = (0, react_1.useRef)(null), gh = (0, react_1.useRef)(null);
    const ds = (0, react_1.useRef)(null), dl = (0, react_1.useRef)(null);
    (0, w7_1.useEngine)(c, () => {
        const INIT = [[18, 24], [98, 20], [58, 76]];
        const sh = [{ w: 30, h: 22, round: false }, { w: 24, h: 24, round: true }, { w: 42, h: 18, round: false }].map((s, i) => ({ ...s, x: (0, dim_1.spring)(INIT[i][0], [420, 34]), y: (0, dim_1.spring)(INIT[i][1], [420, 34]) }));
        const vg = { on: (0, dim_1.spring)(0, [400, 30]), a: 0, b: 0, at: 0 }, hg = { on: (0, dim_1.spring)(0, [400, 30]), a: 0, b: 0, at: 0 };
        const dist = { on: (0, dim_1.spring)(0, [400, 30]), x0: 0, x1: 0, y: 0 };
        let grab = null;
        const hit = (q) => [2, 1, 0].find(i => q.x >= sh[i].x.x && q.x <= sh[i].x.x + sh[i].w && q.y >= sh[i].y.x && q.y <= sh[i].y.x + sh[i].h);
        c.h.down = (q) => { const i = hit(q); if (i !== undefined)
            grab = { i, dx: q.x - sh[i].x.x, dy: q.y - sh[i].y.x }; };
        c.h.move = (q) => {
            if (!grab)
                return;
            const m = sh[grab.i];
            let x = q.x - grab.dx, y = q.y - grab.dy;
            let bx = null, by = null;
            sh.forEach((o, j) => {
                if (j === grab.i)
                    return;
                const ox = [o.x.x, o.x.x + o.w / 2, o.x.x + o.w], mx = [0, m.w / 2, m.w]; // left, centre, right
                for (const a of ox)
                    for (const d of mx) {
                        const diff = a - (x + d);
                        if (Math.abs(diff) < SNAP && (!bx || Math.abs(diff) < Math.abs(bx.d)))
                            bx = { d: diff, snap: a, o: j };
                    }
                const oy = [o.y.x, o.y.x + o.h / 2, o.y.x + o.h], my = [0, m.h / 2, m.h];
                for (const a of oy)
                    for (const d of my) {
                        const diff = a - (y + d);
                        if (Math.abs(diff) < SNAP && (!by || Math.abs(diff) < Math.abs(by.d)))
                            by = { d: diff, snap: a, o: j };
                    }
            });
            const BX = bx, BY = by;
            if (BX)
                x += BX.d;
            if (BY)
                y += BY.d;
            m.x.set(x);
            m.y.set(y);
            vg.on.set(BX ? 1 : 0);
            hg.on.set(BY ? 1 : 0);
            if (BX) {
                const o = sh[BX.o];
                vg.at = BX.snap;
                vg.a = Math.min(o.y.x, y) - 4;
                vg.b = Math.max(o.y.x + o.h, y + m.h) + 4;
            }
            if (BY) {
                const o = sh[BY.o];
                hg.at = BY.snap;
                hg.a = Math.min(o.x.x, x) - 4;
                hg.b = Math.max(o.x.x + o.w, x + m.w) + 4;
                const left = o.x.x < x ? o : null; // the gap to that neighbour
                dist.x0 = left ? o.x.x + o.w : x + m.w;
                dist.x1 = left ? x : o.x.x;
                dist.y = y + m.h / 2;
                dist.on.set(dist.x1 - dist.x0 > 6 ? 1 : 0);
            }
            else
                dist.on.set(0);
        };
        c.h.up = () => { grab = null; vg.on.set(0); hg.on.set(0); dist.on.set(0); };
        c.frame = dt => {
            sh.forEach((s, i) => {
                s.x.step(dt);
                s.y.step(dt);
                const el = shp.current[i];
                if (!el)
                    return;
                el.style.transform = `translate(${(0, dim_1.f)(CX0 + s.x.x)}px, ${(0, dim_1.f)(CY0 + s.y.x)}px)`;
                el.classList.toggle('on', grab?.i === i);
            });
            vg.on.step(dt);
            hg.on.step(dt);
            dist.on.step(dt);
            if (gv.current) {
                gv.current.style.opacity = (0, dim_1.f)(vg.on.x, 3);
                gv.current.style.transform = `translate(${(0, dim_1.f)(CX0 + vg.at - 0.4)}px, ${(0, dim_1.f)(CY0 + vg.a)}px)`;
                gv.current.style.height = `${(0, dim_1.f)(Math.max(0, vg.b - vg.a))}px`;
            }
            if (gh.current) {
                gh.current.style.opacity = (0, dim_1.f)(hg.on.x, 3);
                gh.current.style.transform = `translate(${(0, dim_1.f)(CX0 + hg.a)}px, ${(0, dim_1.f)(CY0 + hg.at - 0.4)}px)`;
                gh.current.style.width = `${(0, dim_1.f)(Math.max(0, hg.b - hg.a))}px`;
            }
            if (dl.current) {
                dl.current.style.opacity = (0, dim_1.f)(dist.on.x, 3);
                dl.current.style.transform = `translate(${(0, dim_1.f)(CX0 + dist.x0)}px, ${(0, dim_1.f)(CY0 + dist.y + 6)}px)`;
                dl.current.style.width = `${(0, dim_1.f)(Math.max(0, dist.x1 - dist.x0))}px`;
            }
            if (ds.current) {
                ds.current.style.opacity = (0, dim_1.f)(dist.on.x, 3);
                ds.current.style.transform = `translate(${(0, dim_1.f)(CX0 + (dist.x0 + dist.x1) / 2)}px, ${(0, dim_1.f)(CY0 + dist.y + 11)}px)`;
                const t = String(Math.round(dist.x1 - dist.x0));
                if (ds.current.textContent !== t)
                    ds.current.textContent = t;
            }
        };
        c.demo(async (g) => {
            sh.forEach((s, i) => { s.x.set(INIT[i][0]); s.y.set(INIT[i][1]); });
            const ctr = (i) => [CX0 + sh[i].x.to + sh[i].w / 2, CY0 + sh[i].y.to + sh[i].h / 2];
            await g.wait(1100);
            await g.to(...ctr(0), 500);
            await g.down();
            await g.drag([[CX0 + 58 + 15 + 6, CY0 + 50], [CX0 + 58 + 15 + 1, CY0 + 52]], 1100);
            await g.wait(500); // left edges line up with the long bar
            await g.drag([[CX0 + 70, CY0 + 20 + 11 + 2]], 900);
            await g.wait(700);
            await g.up();
            await g.wait(500); // level with the circle: the gap is measured
            await g.to(...ctr(1), 400);
            await g.down();
            await g.drag([[CX0 + 79 + 1, CY0 + 60], [CX0 + 79, CY0 + 52]], 1000);
            await g.wait(600);
            await g.up();
            await g.wait(900); // the circle centres on the bar
            await g.to(W * 0.5, H - 3, 600);
            await g.wait(400);
        });
    });
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("div", { className: "cnv" }), ['s0', 's1', 's2'].map((k, i) => (0, jsx_runtime_1.jsx)("div", { ref: el => { shp.current[i] = el; }, className: `shp ${k}`, style: { width: [30, 24, 42][i], height: [22, 24, 18][i] } }, k)), (0, jsx_runtime_1.jsx)("i", { ref: gv, className: "gl", style: { width: 0.8, opacity: 0 } }), (0, jsx_runtime_1.jsx)("i", { ref: gh, className: "gl", style: { height: 0.8, opacity: 0 } }), (0, jsx_runtime_1.jsx)("i", { ref: dl, className: "dl", style: { opacity: 0 } }), (0, jsx_runtime_1.jsx)("div", { ref: ds, className: "ds0", style: { opacity: 0 } })] }));
}
const buildSmartGuides = (s) => (0, w7_1.mount)(s, W, H, 'gd00 dm00', SmartGuides);
exports.buildSmartGuides = buildSmartGuides;
builders.buildSmartGuides = exports.buildSmartGuides;
}
// @card buildLayerOrder
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildLayerOrder = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 11·12 Layer Order 图层顺序 — Making. Three overlapping objects on a canvas and their layer list. Select one and
   bring it forward or send it back: it lifts off the canvas and passes through the others to its new depth (the
   stacking changes half way, as it would in the air), and its row in the list slides to its new place. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const photo_1 = require("../kit/photo");
const W = 150, H = 122;
const CX0 = 8, CY0 = 10, CW = 82, CH = 102;
const PX0 = 96, PY0 = 18, RH0 = 16, PW = 46;
const OBJ = [
    { n: ['Photo', '照片'], x: 10, y: 14, w: 50, h: 40, ic: 'cloud' },
    { n: ['Caption', '文字'], x: 26, y: 40, w: 48, h: 30, ic: 'file' },
    { n: ['Badge', '徽章'], x: 44, y: 22, w: 28, h: 28, ic: 'star' },
];
const BTN = [{ ic: 'up', n: ['Forward', '上移'], d: 1 }, { ic: 'chevron', n: ['Back', '下移'], d: -1 }];
W7.css(`
.lo00 .cnv { position: absolute; left: ${CX0}px; top: ${CY0}px; width: ${CW}px; height: ${CH}px; border-radius: 6px; background: #151515; box-shadow: inset 0 0 0 .6px #262626; }
.lo00 .ob { position: absolute; left: 0; top: 0; will-change: transform, box-shadow, z-index; }
.lo00 .ob.o0 { border-radius: 4px; overflow: hidden; }
.lo00 .ob.o0 svg { display: block; }
.lo00 .ob.o1 { border-radius: 4px; background: #efefef; color: #151515; padding: 5px 6px; display: grid; align-content: start; gap: 2px; }
.lo00 .ob.o2 { border-radius: 50%; background: #111; box-shadow: inset 0 0 0 1.4px #f2f2f2; display: grid; place-items: center; color: #f2f2f2; }
.lo00 .ob.sel { outline: 1px dashed #f2f2f2; outline-offset: 2px; }
.lo00 .pnl { position: absolute; left: ${PX0 - 2}px; top: ${PY0 - 10}px; width: ${PW + 4}px; height: ${RH0 * 3 + 14}px; border-radius: 6px; background: #181818; box-shadow: inset 0 0 0 .6px #262626; }
.lo00 .lr { position: absolute; left: ${PX0}px; top: 0; width: ${PW}px; height: ${RH0 - 2}px; border-radius: 4px; display: flex; align-items: center; gap: 4px; padding: 0 4px; will-change: transform, background; }
.lo00 .lr.sel { background: #ececec; }
.lo00 .lr.sel .tx2 { color: #151515; }
.lo00 .lr .ii { display: flex; color: #9a9a9a; }
.lo00 .lr.sel .ii { color: #333; }
.lo00 .bn0 { position: absolute; top: ${PY0 + RH0 * 3 + 10}px; width: ${PW / 2 - 1}px; height: 22px; border-radius: 5px; background: #222; box-shadow: inset 0 0 0 .6px #333;
  display: grid; justify-items: center; align-content: center; gap: 1px; color: #e0e0e0; will-change: transform; }
.lo00 .bn0 .tx3 { font-size: 5.4px; }
`);
function LayerOrder({ c }) {
    (0, w7_1.useLang)();
    const obs = (0, react_1.useRef)([]), rows = (0, react_1.useRef)([]), bns = (0, react_1.useRef)([]);
    (0, w7_1.useEngine)(c, () => {
        let order = [0, 1, 2], sel = 1; // order[0] is the bottom layer
        const z = OBJ.map((_, i) => (0, dim_1.spring)(i, [150, 17]));
        const lift = OBJ.map(() => (0, dim_1.spring)(0, [220, 20]));
        const ry = OBJ.map((_, i) => (0, dim_1.spring)(PY0 + (2 - i) * RH0, [260, 22]));
        const press = BTN.map(() => (0, dim_1.spring)(1, [500, 18]));
        const place = () => order.forEach((id, k) => { z[id].set(k); ry[id].set(PY0 + (2 - k) * RH0); });
        const move = (d) => {
            const k = order.indexOf(sel), to = k + d;
            if (to < 0 || to > 2)
                return;
            order.splice(k, 1);
            order.splice(to, 0, sel);
            place();
            lift[sel].v = 9; // it rises, passes, settles
        };
        c.h.up = (q) => {
            const b = BTN.findIndex((_, i) => q.x > PX0 + i * (PW / 2 + 1) && q.x < PX0 + i * (PW / 2 + 1) + PW / 2 && q.y > PY0 + RH0 * 3 + 8 && q.y < PY0 + RH0 * 3 + 34);
            if (b >= 0) {
                press[b].snap(0.9);
                press[b].set(1);
                move(BTN[b].d);
                return;
            }
            const r = OBJ.findIndex((_, i) => q.x > PX0 && q.x < PX0 + PW && Math.abs(q.y - (ry[i].x + RH0 / 2 - 1)) < RH0 / 2);
            if (r >= 0) {
                sel = r;
                return;
            }
            const hit = [...order].reverse().find(i => { const o = OBJ[i]; return q.x > CX0 + o.x && q.x < CX0 + o.x + o.w && q.y > CY0 + o.y && q.y < CY0 + o.y + o.h; });
            if (hit !== undefined)
                sel = hit;
        };
        c.frame = dt => {
            const zs = z.map(s => { s.step(dt); return s.x; });
            const rank = OBJ.map((_, i) => zs.filter(v => v < zs[i]).length); // the stacking follows the moving depth
            OBJ.forEach((o, i) => {
                lift[i].step(dt);
                ry[i].step(dt);
                const el = obs.current[i];
                if (el) {
                    const l = Math.max(0, lift[i].x);
                    el.style.zIndex = String(rank[i] + 1);
                    el.style.transform = `translate(${(0, dim_1.f)(CX0 + o.x - l * 2)}px, ${(0, dim_1.f)(CY0 + o.y - l * 3)}px) scale(${(0, dim_1.f)(1 + l * 0.06, 3)})`;
                    el.style.boxShadow = (0, dim_1.elev)(0.25 + l * 0.9 + zs[i] * 0.12);
                    el.classList.toggle('sel', i === sel);
                }
                const r = rows.current[i];
                if (r) {
                    r.style.transform = `translateY(${(0, dim_1.f)(ry[i].x)}px)`;
                    r.classList.toggle('sel', i === sel);
                }
            });
            press.forEach((p, i) => { p.step(dt); const b = bns.current[i]; if (b)
                b.style.transform = `scale(${(0, dim_1.f)(p.x, 3)})`; });
        };
        c.demo(async (g) => {
            order = [0, 1, 2];
            sel = 1;
            place();
            const bx = (i) => PX0 + i * (PW / 2 + 1) + PW / 4, by = PY0 + RH0 * 3 + 21;
            await g.wait(1000);
            await g.tap(CX0 + 18, CY0 + 22);
            await g.wait(600); // the photo, at the bottom
            await g.tap(bx(0), by);
            await g.wait(1000);
            await g.tap(bx(0), by);
            await g.wait(1300); // now on top
            await g.tap(PX0 + PW / 2, ry[2].x + RH0 / 2 - 1);
            await g.wait(600); // the badge, from the list
            await g.tap(bx(1), by);
            await g.wait(900);
            await g.tap(bx(1), by);
            await g.wait(1300);
            await g.to(W * 0.5, H - 3, 600);
            await g.wait(400);
        });
    });
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("div", { className: "cnv" }), OBJ.map((o, i) => ((0, jsx_runtime_1.jsxs)("div", { ref: el => { obs.current[i] = el; }, className: `ob o${i}`, style: { width: o.w, height: o.h }, children: [i === 0 && (0, jsx_runtime_1.jsx)("svg", { width: o.w, height: o.h, viewBox: `20 20 ${photo_1.PW * 0.6} ${photo_1.PW * 0.6 * o.h / o.w}`, preserveAspectRatio: "xMidYMid slice", children: (0, jsx_runtime_1.jsx)(photo_1.Photo, { p: "lo00p" }) }), i === 1 && (0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("span", { className: "tx1 dk", style: { fontSize: 6.4 }, children: L('Hello, Kyoto', '你好，京都') }), (0, jsx_runtime_1.jsx)("span", { className: "tx3 dk", children: L('3 nights · Dec', '12月 · 3 晚') })] }), i === 2 && (0, jsx_runtime_1.jsx)("span", { style: { display: 'flex' }, dangerouslySetInnerHTML: { __html: icon('star', 12, { sw: 2 }) } })] }, i))), (0, jsx_runtime_1.jsx)("div", { className: "pnl" }), (0, jsx_runtime_1.jsx)("span", { className: "tx3", style: { position: 'absolute', left: PX0, top: PY0 - 8 }, children: L('Layers', '图层') }), OBJ.map((o, i) => ((0, jsx_runtime_1.jsxs)("div", { ref: el => { rows.current[i] = el; }, className: "lr", children: [(0, jsx_runtime_1.jsx)("span", { className: "ii", dangerouslySetInnerHTML: { __html: icon(o.ic, 6.5, { sw: 2.2 }) } }), (0, jsx_runtime_1.jsx)("span", { className: "tx2", children: L(...o.n) })] }, i))), BTN.map((b, i) => ((0, jsx_runtime_1.jsxs)("div", { ref: el => { bns.current[i] = el; }, className: "bn0", style: { left: PX0 + i * (PW / 2 + 1) }, children: [(0, jsx_runtime_1.jsx)("span", { style: { display: 'flex' }, dangerouslySetInnerHTML: { __html: icon(b.ic, 7, { sw: 2.4 }) } }), (0, jsx_runtime_1.jsx)("span", { className: "tx3", children: L(...b.n) })] }, i)))] }));
}
const buildLayerOrder = (s) => (0, w7_1.mount)(s, W, H, 'lo00 dm00', LayerOrder);
exports.buildLayerOrder = buildLayerOrder;
builders.buildLayerOrder = exports.buildLayerOrder;
}
// @card buildChartCrosshair
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildChartCrosshair = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 000·13 Chart Crosshair 图表十字线 — Data. A month of visitors as a line. Move over it and a crosshair snaps to the
   nearest day: a dot rides the line, a faint level line runs to the axis, and a tooltip with the date and value
   follows on a spring. Near the right edge the tooltip flips to the other side so it never leaves the chart. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const X0 = 14, X1 = 140, Y0 = 26, Y1 = 98, N = 30;
const DATA = Array.from({ length: N }, (_, i) => Math.round(1800 + 700 * Math.sin(i * 0.33) + 380 * Math.sin(i * 0.9 + 1) + i * 28 + (i === 21 ? 650 : 0)));
const MAX = Math.max(...DATA) * 1.08, MIN = Math.min(...DATA) * 0.8;
const xi = (i) => X0 + (i / (N - 1)) * (X1 - X0), yv = (v) => Y1 - ((v - MIN) / (MAX - MIN)) * (Y1 - Y0);
const LINE = DATA.map((v, i) => `${i ? 'L' : 'M'}${(0, dim_1.f)(xi(i))} ${(0, dim_1.f)(yv(v))}`).join('');
W7.css(`
.ch00 svg.cv { position: absolute; inset: 0; overflow: visible; }
.ch00 .hd1 { position: absolute; left: ${X0}px; top: 7px; display: grid; gap: 1.5px; }
.ch00 .tip { position: absolute; left: 0; top: 0; padding: 3px 5px; border-radius: 4px; background: #efefef; display: grid; gap: 1px; white-space: nowrap; will-change: transform, opacity; box-shadow: 0 3px 8px rgba(0,0,0,.5); }
.ch00 .tip b { font-size: 7px; color: #111; font-variant-numeric: tabular-nums; }
.ch00 .tip span { font-size: 5px; color: #666; }
.ch00 .ax1 { position: absolute; top: ${Y1 + 5}px; font-size: 5px; color: #6e6e6e; transform: translateX(-50%); }
`);
function ChartCrosshair({ c }) {
    (0, w7_1.useLang)();
    const vl = (0, react_1.useRef)(null), hl = (0, react_1.useRef)(null), dot = (0, react_1.useRef)(null), tip = (0, react_1.useRef)(null);
    const tv = (0, react_1.useRef)(null), td = (0, react_1.useRef)(null), grp = (0, react_1.useRef)(null);
    (0, w7_1.useEngine)(c, () => {
        const x = (0, dim_1.spring)(xi(N - 1), [380, 30]), y = (0, dim_1.spring)(yv(DATA[N - 1]), [380, 30]), on = (0, dim_1.spring)(0, [260, 24]), side = (0, dim_1.spring)(1, [260, 24]);
        let idx = N - 1;
        const look = (q) => {
            if (q.x < X0 - 6 || q.x > X1 + 6 || q.y < Y0 - 14 || q.y > Y1 + 8) {
                on.set(0);
                return;
            }
            idx = (0, dim_1.clamp)(Math.round((q.x - X0) / (X1 - X0) * (N - 1)), 0, N - 1);
            x.set(xi(idx));
            y.set(yv(DATA[idx]));
            on.set(1);
            side.set(xi(idx) > X1 - 44 ? -1 : 1);
        };
        c.h.hover = look;
        c.h.move = look;
        c.h.down = look;
        c.h.leave = () => on.set(0);
        c.frame = dt => {
            [x, y, on, side].forEach(s => s.step(dt));
            grp.current?.setAttribute('opacity', (0, dim_1.f)(on.x, 3));
            vl.current?.setAttribute('x1', (0, dim_1.f)(x.x));
            vl.current?.setAttribute('x2', (0, dim_1.f)(x.x));
            hl.current?.setAttribute('y1', (0, dim_1.f)(y.x));
            hl.current?.setAttribute('y2', (0, dim_1.f)(y.x));
            hl.current?.setAttribute('x2', (0, dim_1.f)(x.x));
            dot.current?.setAttribute('cx', (0, dim_1.f)(x.x));
            dot.current?.setAttribute('cy', (0, dim_1.f)(y.x));
            if (tip.current) {
                const w = tip.current.offsetWidth, tx = side.x > 0 ? x.x + 6 : x.x - 6 - w;
                tip.current.style.opacity = (0, dim_1.f)(on.x, 3);
                tip.current.style.transform = `translate(${(0, dim_1.f)(mixSide(tx, x.x, side.x, w))}px, ${(0, dim_1.f)((0, dim_1.clamp)(y.x - 26, 12, Y1 - 24))}px) scale(${(0, dim_1.f)(0.9 + 0.1 * on.x, 3)})`;
            }
            const v = DATA[idx].toLocaleString('en-US');
            if (tv.current && tv.current.textContent !== v)
                tv.current.textContent = v;
            const d = L(`Dec ${idx + 1} · visitors`, `12月${idx + 1}日 · 访客`);
            if (td.current && td.current.textContent !== d)
                td.current.textContent = d;
        };
        /** the tooltip slides between the two sides instead of jumping */
        const mixSide = (_tx, cx, s, w) => { const r = cx + 6, l = cx - 6 - w; return l + (r - l) * (s + 1) / 2; };
        c.demo(async (g) => {
            await g.wait(900);
            await g.to(X0 + 4, yv(DATA[0]), 500);
            await g.path(u => [X0 + 4 + u * (X1 - X0 - 8), Y0 + 30 + Math.sin(u * 6) * 10], 3800, u => u);
            await g.wait(400);
            await g.to(xi(21), yv(DATA[21]), 700);
            await g.wait(1200); // the peak
            await g.to(xi(8), Y0 + 40, 700);
            await g.wait(900);
            await g.to(W * 0.5, H + 6, 600);
            await g.wait(800);
        });
    });
    const total = DATA.reduce((a, b) => a + b, 0);
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsxs)("div", { className: "hd1", children: [(0, jsx_runtime_1.jsx)("span", { className: "tx1", children: L('Visitors', '访客') }), (0, jsx_runtime_1.jsx)("span", { className: "tx3", children: L(`${(total / 1000).toFixed(1)}k this month`, `本月 ${(total / 10000).toFixed(1)} 万`) })] }), (0, jsx_runtime_1.jsxs)("svg", { className: "cv", viewBox: `0 0 ${W} ${H}`, width: W, height: H, children: [(0, jsx_runtime_1.jsx)("defs", { children: (0, jsx_runtime_1.jsxs)("linearGradient", { id: "ch00a", x1: "0", y1: "0", x2: "0", y2: "1", children: [(0, jsx_runtime_1.jsx)("stop", { offset: "0", stopColor: "#fff", stopOpacity: 0.18 }), (0, jsx_runtime_1.jsx)("stop", { offset: "1", stopColor: "#fff", stopOpacity: 0 })] }) }), [0, 1, 2, 3].map(k => (0, jsx_runtime_1.jsx)("line", { x1: X0, x2: X1, y1: Y0 + k * (Y1 - Y0) / 3, y2: Y0 + k * (Y1 - Y0) / 3, stroke: "#232323", strokeWidth: 0.5 }, k)), (0, jsx_runtime_1.jsx)("path", { d: `${LINE}L${X1} ${Y1}L${X0} ${Y1}Z`, fill: "url(#ch00a)" }), (0, jsx_runtime_1.jsx)("path", { d: LINE, fill: "none", stroke: "#ececec", strokeWidth: 1.2, strokeLinejoin: "round" }), (0, jsx_runtime_1.jsxs)("g", { ref: grp, opacity: 0, children: [(0, jsx_runtime_1.jsx)("line", { ref: vl, y1: Y0 - 6, y2: Y1, stroke: "#9a9a9a", strokeWidth: 0.6, strokeDasharray: "1.5 1.5" }), (0, jsx_runtime_1.jsx)("line", { ref: hl, x1: X0, stroke: "#5a5a5a", strokeWidth: 0.5, strokeDasharray: "1.5 1.5" }), (0, jsx_runtime_1.jsx)("circle", { ref: dot, r: 2.6, fill: "#111", stroke: "#fff", strokeWidth: 1.3 })] })] }), [0, 14, 29].map(i => (0, jsx_runtime_1.jsx)("span", { className: "ax1", style: { left: xi(i) }, children: L(`Dec ${i + 1}`, `12月${i + 1}日`) }, i)), (0, jsx_runtime_1.jsxs)("div", { ref: tip, className: "tip", style: { opacity: 0 }, children: [(0, jsx_runtime_1.jsx)("b", { ref: tv }), (0, jsx_runtime_1.jsx)("span", { ref: td })] })] }));
}
const buildChartCrosshair = (s) => (0, w7_1.mount)(s, W, H, 'ch00 dm00', ChartCrosshair);
exports.buildChartCrosshair = buildChartCrosshair;
builders.buildChartCrosshair = exports.buildChartCrosshair;
}
// @card buildDonutDrill
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildDonutDrill = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 000·14 Donut Drill-down 环图下钻 — Data. A month's spending as a donut. Tap a category and its slice opens to fill
   the whole ring while the others close up; then it divides into its own parts. The centre and the legend follow
   it down, and a breadcrumb shows where you are. Tap the centre (or the breadcrumb) to climb back out. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const CX = 52, CY = 66, R0 = 22, R1 = 36;
const DATA = [
    { n: ['Food', '餐饮'], v: 3800, kids: [{ n: ['Groceries', '买菜'], v: 1900 }, { n: ['Cafés', '咖啡'], v: 1100 }, { n: ['Restaurants', '餐馆'], v: 800 }] },
    { n: ['Travel', '出行'], v: 2600, kids: [{ n: ['Flights', '机票'], v: 1600 }, { n: ['Hotels', '酒店'], v: 700 }, { n: ['Taxis', '打车'], v: 300 }] },
    { n: ['Home', '居家'], v: 2200, kids: [{ n: ['Rent', '房租'], v: 1500 }, { n: ['Bills', '水电'], v: 450 }, { n: ['Furniture', '家具'], v: 250 }] },
    { n: ['Other', '其他'], v: 1400, kids: [{ n: ['Gifts', '礼物'], v: 600 }, { n: ['Books', '书'], v: 450 }, { n: ['Misc', '杂项'], v: 350 }] },
];
const SHADE = ['#ececec', '#b4b4b4', '#7c7c7c', '#4e4e4e'];
const yuan = (v) => '¥' + v.toLocaleString('en-US');
const arc = (a0, a1) => {
    if (a1 - a0 < 0.0005)
        return '';
    const g = Math.min(0.006, (a1 - a0) / 3), s = (a0 + g) * 2 * Math.PI - Math.PI / 2, e = (a1 - g) * 2 * Math.PI - Math.PI / 2, big = a1 - a0 - 2 * g > 0.5 ? 1 : 0;
    if (a1 - a0 > 0.999)
        return `M${CX} ${CY - R1}A${R1} ${R1} 0 1 1 ${CX - 0.01} ${CY - R1}L${CX - 0.01} ${CY - R0}A${R0} ${R0} 0 1 0 ${CX} ${CY - R0}Z`;
    const p = (r, a) => `${(0, dim_1.f)(CX + r * Math.cos(a))} ${(0, dim_1.f)(CY + r * Math.sin(a))}`;
    return `M${p(R1, s)}A${R1} ${R1} 0 ${big} 1 ${p(R1, e)}L${p(R0, e)}A${R0} ${R0} 0 ${big} 0 ${p(R0, s)}Z`;
};
const cum = (l) => { const t = l.reduce((a, b) => a + b.v, 0); let s = 0; return l.map(n => { const a = s / t; s += n.v; return [a, s / t]; }); };
W7.css(`
.dd00 svg { position: absolute; inset: 0; }
.dd00 .ctr { position: absolute; left: ${CX - 20}px; top: ${CY - 9}px; width: 40px; text-align: center; display: grid; gap: 1px; }
.dd00 .ctr b { font-size: 7.4px; color: #f2f2f2; font-variant-numeric: tabular-nums; }
.dd00 .crumb { position: absolute; left: 12px; top: 8px; }
.dd00 .lg { position: absolute; left: 98px; top: 0; display: flex; align-items: center; gap: 4px; will-change: transform, opacity; }
.dd00 .lg i { width: 6px; height: 6px; border-radius: 1.5px; flex: none; }
.dd00 .lg .tt { display: grid; gap: 0; }
`);
function DonutDrill({ c }) {
    (0, w7_1.useLang)();
    const paths = (0, react_1.useRef)([]), lgs = (0, react_1.useRef)([]);
    const ctrB = (0, react_1.useRef)(null), ctrS = (0, react_1.useRef)(null), crumb = (0, react_1.useRef)(null);
    (0, w7_1.useEngine)(c, () => {
        // eight arcs: 0–3 the categories, 4–7 the parts of the open one (only 3 used)
        const a0 = Array.from({ length: 8 }, () => (0, dim_1.spring)(0, [190, 22])), a1 = Array.from({ length: 8 }, () => (0, dim_1.spring)(0, [190, 22]));
        const op = Array.from({ length: 8 }, (_, i) => (0, dim_1.spring)(i < 4 ? 1 : 0, [220, 26]));
        let open = -1, due = 0, hover = -1;
        const root = cum(DATA);
        const showRoot = () => root.forEach(([s, e], i) => { a0[i].set(s); a1[i].set(e); op[i].set(1); });
        showRoot();
        root.forEach(([s, e], i) => { a0[i].snap(s); a1[i].snap(e); });
        const drill = (i) => {
            open = i;
            due = c.now + 0.32;
            root.forEach((_, k) => { if (k === i) {
                a0[k].set(0);
                a1[k].set(1);
            }
            else {
                const edge = k < i ? 0 : 1;
                a0[k].set(edge);
                a1[k].set(edge);
            } });
        };
        const back = () => {
            if (open < 0)
                return;
            for (let k = 4; k < 8; k++) {
                op[k].set(0);
            }
            showRoot();
            open = -1;
            due = 0;
        };
        const which = (q) => {
            const r = Math.hypot(q.x - CX, q.y - CY);
            if (r < R0 - 2 || r > R1 + 4)
                return -2 + (r < R0 - 2 ? 1 : 0); // -1 centre, -2 outside
            const a = ((Math.atan2(q.y - CY, q.x - CX) + Math.PI / 2) / (2 * Math.PI) + 1) % 1;
            for (let k = open < 0 ? 0 : 4; k < (open < 0 ? 4 : 7); k++)
                if (a >= a0[k].to && a < a1[k].to)
                    return k;
            return -2;
        };
        c.h.hover = (q) => { hover = which(q); };
        c.h.leave = () => { hover = -2; };
        c.h.up = (q) => {
            const k = which(q);
            if ((k === -1 || (q.y < 18 && q.x < 70)) && open >= 0) {
                back();
                return;
            }
            if (open < 0 && k >= 0 && k < 4)
                drill(k);
        };
        c.frame = dt => {
            if (due && c.now >= due && open >= 0) { // the open slice divides into its parts
                due = 0;
                cum(DATA[open].kids).forEach(([s, e], j) => { a0[4 + j].snap(0); a1[4 + j].snap(0); a0[4 + j].set(s); a1[4 + j].set(e); op[4 + j].snap(1); });
                op[open].set(0);
            }
            for (let k = 0; k < 8; k++) {
                a0[k].step(dt);
                a1[k].step(dt);
                op[k].step(dt);
                const p = paths.current[k];
                if (!p)
                    continue;
                p.setAttribute('d', arc((0, dim_1.clamp)(a0[k].x, 0, 1), (0, dim_1.clamp)(a1[k].x, 0, 1)));
                p.setAttribute('opacity', (0, dim_1.f)((0, dim_1.clamp)(op[k].x, 0, 1) * (hover >= 0 && hover !== k ? 0.55 : 1), 3));
                p.setAttribute('fill', SHADE[k % 4]);
            }
            const list = open < 0 ? DATA : DATA[open].kids;
            const total = list.reduce((a, b) => a + b.v, 0);
            const hv = hover >= 0 ? list[hover % 4] : null;
            const bt = yuan(hv ? hv.v : total), st = hv ? L(...hv.n) : open < 0 ? L('This month', '本月') : L(...DATA[open].n);
            if (ctrB.current && ctrB.current.textContent !== bt)
                ctrB.current.textContent = bt;
            if (ctrS.current && ctrS.current.textContent !== st)
                ctrS.current.textContent = st;
            const cr = open < 0 ? L('All spending', '全部支出') : `${L('All', '全部')}  ›  ${L(...DATA[open].n)}`;
            if (crumb.current && crumb.current.textContent !== cr)
                crumb.current.textContent = cr;
            lgs.current.forEach((el, j) => {
                if (!el)
                    return;
                const n = list[j];
                el.style.opacity = n ? '1' : '0';
                el.style.transform = `translateY(${36 + j * 15}px)`;
                if (n) {
                    el.children[0].style.background = SHADE[j];
                    const t1 = el.children[1].children[0], t2 = el.children[1].children[1];
                    if (t1.textContent !== L(...n.n))
                        t1.textContent = L(...n.n);
                    const am = yuan(n.v);
                    if (t2.textContent !== am)
                        t2.textContent = am;
                }
            });
        };
        c.demo(async (g) => {
            back();
            const at = (frac) => { const a = frac * 2 * Math.PI - Math.PI / 2; return [CX + 29 * Math.cos(a), CY + 29 * Math.sin(a)]; };
            await g.wait(1000);
            await g.to(...at(0.2), 500);
            await g.wait(700);
            await g.tap(...at(0.2));
            await g.wait(1500); // Food opens
            await g.to(...at(0.62), 600);
            await g.wait(800);
            await g.tap(CX, CY);
            await g.wait(1200); // back out
            await g.tap(...at(0.5));
            await g.wait(1600); // Travel
            await g.tap(CX, CY);
            await g.wait(1000);
            await g.to(W * 0.5, H + 6, 600);
            await g.wait(400);
        });
    });
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("svg", { viewBox: `0 0 ${W} ${H}`, width: W, height: H, children: Array.from({ length: 8 }, (_, k) => (0, jsx_runtime_1.jsx)("path", { ref: el => { paths.current[k] = el; } }, k)) }), (0, jsx_runtime_1.jsxs)("div", { className: "ctr", children: [(0, jsx_runtime_1.jsx)("b", { ref: ctrB }), (0, jsx_runtime_1.jsx)("span", { ref: ctrS, className: "tx3" })] }), (0, jsx_runtime_1.jsx)("span", { ref: crumb, className: "crumb tx2" }), [0, 1, 2, 3].map(j => (0, jsx_runtime_1.jsxs)("div", { ref: el => { lgs.current[j] = el; }, className: "lg", children: [(0, jsx_runtime_1.jsx)("i", {}), (0, jsx_runtime_1.jsxs)("span", { className: "tt", children: [(0, jsx_runtime_1.jsx)("span", { className: "tx2", style: { color: '#d0d0d0' } }), (0, jsx_runtime_1.jsx)("span", { className: "tx3" })] })] }, j))] }));
}
const buildDonutDrill = (s) => (0, w7_1.mount)(s, W, H, 'dd00 dm00', DonutDrill);
exports.buildDonutDrill = buildDonutDrill;
builders.buildDonutDrill = exports.buildDonutDrill;
}
// @card buildRankChange
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildRankChange = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 000·15 Rank Change 排名变动 — Data. A weekly steps leaderboard that refreshes. When the numbers change, the rows
   trade places in one motion: a row that climbs lifts above the others as it passes, one that drops sinks under,
   the scores roll to their new values and a ▲ or ▼ says how far each moved. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const RX = 8, RW = 134, RY = 24, RH = 17, RG = 1.5;
const PEOPLE = ['Mia', 'Leo', 'Ana', 'Kai', 'Zoe'];
const ROUNDS = [
    [64210, 61880, 58430, 55120, 49870],
    [66120, 64950, 71240, 56800, 52310],
    [70980, 69010, 73350, 68120, 54900],
    [71320, 76880, 74010, 70450, 69930],
];
const BTN = { x: 112, y: 7, w: 30, h: 11 };
W7.css(`
.rk00 .rw1 { position: absolute; left: ${RX}px; top: 0; width: ${RW}px; height: ${RH}px; border-radius: 5px; background: linear-gradient(180deg, #262626, #202020);
  display: flex; align-items: center; gap: 6px; padding: 0 7px 0 5px; will-change: transform, box-shadow, z-index; }
.rk00 .rw1 .rn1 { width: 7px; text-align: center; font-size: 6px; font-weight: 700; color: #8a8a8a; font-variant-numeric: tabular-nums; }
.rk00 .rw1 .avt { width: 11px; height: 11px; border-radius: 50%; display: grid; place-items: center; font-size: 5px; font-weight: 700; color: #151515; flex: none; }
.rk00 .rw1 .sc { margin-left: auto; display: grid; justify-items: end; font-size: 6.4px; font-weight: 600; color: #ececec; font-variant-numeric: tabular-nums; min-width: 34px; }
.rk00 .rw1 .mv { width: 14px; font-size: 5px; font-weight: 700; text-align: right; will-change: opacity; }
.rk00 .ub { position: absolute; left: ${BTN.x}px; top: ${BTN.y}px; width: ${BTN.w}px; height: ${BTN.h}px; border-radius: 5.5px; box-shadow: inset 0 0 0 .7px #444; color: #cfcfcf;
  font-size: 5.4px; text-align: center; line-height: ${BTN.h}px; will-change: transform; }
.rk00 .hd2 { position: absolute; left: ${RX}px; top: 6px; display: grid; gap: 1px; }
`);
function RankChange({ c }) {
    (0, w7_1.useLang)();
    const rows = (0, react_1.useRef)([]), scs = (0, react_1.useRef)([]), rns = (0, react_1.useRef)([]);
    const mvs = (0, react_1.useRef)([]), ub = (0, react_1.useRef)(null);
    (0, w7_1.useEngine)(c, () => {
        let round = 0, rank = PEOPLE.map((_, i) => i), moved = PEOPLE.map(() => 0), at = -9;
        const y = PEOPLE.map((_, i) => (0, dim_1.spring)(RY + i * (RH + RG), [150, 18]));
        const lift = PEOPLE.map(() => (0, dim_1.spring)(0, [200, 20]));
        const press = (0, dim_1.spring)(1, [500, 18]);
        const shown = PEOPLE.map(() => '');
        const order = (r) => PEOPLE.map((_, i) => i).sort((a, b) => ROUNDS[r][b] - ROUNDS[r][a]);
        const apply = (r, snap = false) => {
            const o = order(r);
            PEOPLE.forEach((_, i) => {
                const nr = o.indexOf(i);
                moved[i] = rank[i] - nr;
                rank[i] = nr;
                y[i].set(RY + nr * (RH + RG));
                if (snap)
                    y[i].snap(y[i].to);
                if (moved[i] !== 0 && !snap)
                    lift[i].v = moved[i] > 0 ? 7 : -4; // climbers rise over, fallers sink under
            });
            at = c.now;
        };
        apply(0, true);
        moved = PEOPLE.map(() => 0);
        const update = () => { round = (round + 1) % ROUNDS.length; apply(round); };
        c.h.up = (q) => { if (q.x > BTN.x - 3 && q.x < BTN.x + BTN.w + 3 && q.y > BTN.y - 3 && q.y < BTN.y + BTN.h + 3) {
            press.snap(0.88);
            press.set(1);
            update();
        } };
        c.frame = dt => {
            press.step(dt);
            if (ub.current)
                ub.current.style.transform = `scale(${(0, dim_1.f)(press.x, 3)})`;
            PEOPLE.forEach((_, i) => {
                y[i].step(dt);
                lift[i].step(dt);
                const el = rows.current[i];
                if (!el)
                    return;
                const l = lift[i].x;
                el.style.transform = `translateY(${(0, dim_1.f)(y[i].x)}px) scale(${(0, dim_1.f)(1 + Math.max(0, l) * 0.04, 4)})`;
                el.style.zIndex = String(l > 0.05 ? 10 : l < -0.05 ? 1 : 5);
                el.style.boxShadow = (0, dim_1.elev)(0.2 + Math.max(0, l) * 0.8);
                el.style.filter = l < -0.05 ? `brightness(${(0, dim_1.f)(1 + l * 0.25, 3)})` : '';
                const sc = ROUNDS[round][i].toLocaleString('en-US');
                const s = scs.current[i];
                if (s && shown[i] !== sc) {
                    const up = !!shown[i] && ROUNDS[round][i] > ROUNDS[(round + ROUNDS.length - 1) % ROUNDS.length][i];
                    shown[i] = sc;
                    W7.roll(s, sc, up ? 1 : -1);
                }
                const rn = rns.current[i];
                if (rn && rn.textContent !== String(rank[i] + 1))
                    rn.textContent = String(rank[i] + 1);
                const mv = mvs.current[i];
                if (mv) {
                    const t = moved[i] > 0 ? `▲${moved[i]}` : moved[i] < 0 ? `▼${-moved[i]}` : '';
                    if (mv.textContent !== t)
                        mv.textContent = t;
                    mv.style.color = moved[i] > 0 ? '#f0f0f0' : '#7a7a7a';
                    mv.style.opacity = (0, dim_1.f)(Math.max(0, 1 - Math.max(0, c.now - at - 1.6) / 0.5), 3);
                }
            });
        };
        c.demo(async (g) => {
            await g.wait(1600);
            for (let k = 0; k < 3; k++) {
                await g.tap(BTN.x + BTN.w / 2, BTN.y + BTN.h / 2);
                await g.wait(2300);
            }
            await g.tap(BTN.x + BTN.w / 2, BTN.y + BTN.h / 2);
            await g.wait(1800);
            await g.to(W * 0.5, H - 3, 600);
            await g.wait(400);
        });
    });
    const tint = ['#cbcbcb', '#bdbdbd', '#d3d3d3', '#bfbfbf', '#d6d6d6'];
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsxs)("div", { className: "hd2", children: [(0, jsx_runtime_1.jsx)("span", { className: "tx1", children: L('Steps this week', '本周步数') }), (0, jsx_runtime_1.jsx)("span", { className: "tx3", children: L('Friends', '好友') })] }), (0, jsx_runtime_1.jsx)("div", { ref: ub, className: "ub", children: L('Update', '刷新') }), PEOPLE.map((p, i) => ((0, jsx_runtime_1.jsxs)("div", { ref: el => { rows.current[i] = el; }, className: "rw1", children: [(0, jsx_runtime_1.jsx)("span", { ref: el => { rns.current[i] = el; }, className: "rn1" }), (0, jsx_runtime_1.jsx)("span", { className: "avt", style: { background: tint[i] }, children: p[0] }), (0, jsx_runtime_1.jsx)("span", { className: "tx1", style: { fontWeight: 500 }, children: p }), (0, jsx_runtime_1.jsx)("span", { ref: el => { scs.current[i] = el; }, className: "sc" }), (0, jsx_runtime_1.jsx)("span", { ref: el => { mvs.current[i] = el; }, className: "mv" })] }, p)))] }));
}
const buildRankChange = (s) => (0, w7_1.mount)(s, W, H, 'rk00 dm00', RankChange);
exports.buildRankChange = buildRankChange;
builders.buildRankChange = exports.buildRankChange;
}
// @card buildContributionMap
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildContributionMap = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 000·16 Contribution Map 贡献热力 — Data. Four months of activity as a grid of days, darker for quiet days and
   brighter for busy ones. Move over it: the day under you grows, its week lights faintly, and a tooltip with the
   count and the date glides to it, flipping below when it would run off the top. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const WEEKS = 18, CS = 5.4, ST = 6.7, GX = 24, GY = 34;
const LV = ['#1f1f1f', '#3d3d3d', '#6a6a6a', '#a8a8a8', '#ececec'];
// 18 weeks ending Sun 13 Dec 2026; day 0 = Mon 10 Aug 2026
const START = Date.UTC(2026, 7, 10);
const COUNT = Array.from({ length: WEEKS * 7 }, (_, k) => {
    const w = Math.floor(k / 7), d = k % 7, h = Math.sin(k * 12.9898 + 4.1) * 43758.5453;
    const r = h - Math.floor(h), weekend = d >= 5 ? 0.35 : 1, sprint = w >= 9 && w <= 12 ? 1.6 : 1;
    return Math.max(0, Math.round((r * r * 9 - 1.2) * weekend * sprint));
});
const lvl = (n) => (n === 0 ? 0 : n < 3 ? 1 : n < 6 ? 2 : n < 9 ? 3 : 4);
const MON_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DOW_EN = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], DOW_ZH = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];
const dateOf = (k) => new Date(START + k * 864e5);
W7.css(`
.cm00 .dy0 { position: absolute; left: 0; top: 0; width: ${CS}px; height: ${CS}px; border-radius: 1.2px; will-change: transform; }
.cm00 .wk { position: absolute; top: ${GY - 2}px; width: ${ST}px; height: ${ST * 7 + 1}px; margin-left: -.65px; border-radius: 2px; background: rgba(255,255,255,.07); will-change: transform, opacity; }
.cm00 .ml { position: absolute; top: ${GY - 9}px; font-size: 5px; color: #7a7a7a; }
.cm00 .dl0 { position: absolute; left: 4px; font-size: 4.6px; color: #6a6a6a; }
.cm00 .tp { position: absolute; left: 0; top: 0; padding: 2.5px 5px; border-radius: 3.5px; background: #efefef; white-space: nowrap; display: grid; gap: 1px; box-shadow: 0 3px 8px rgba(0,0,0,.6); will-change: transform, opacity; }
.cm00 .tp b { font-size: 6.4px; color: #111; }
.cm00 .tp span { font-size: 4.8px; color: #666; }
.cm00 .lgd { position: absolute; left: ${GX}px; top: ${GY + ST * 7 + 8}px; display: flex; align-items: center; gap: 2px; }
.cm00 .lgd i { width: 5px; height: 5px; border-radius: 1px; }
.cm00 .hd3 { position: absolute; left: ${GX}px; top: 6px; display: grid; gap: 1.5px; }
`);
function ContributionMap({ c }) {
    (0, w7_1.useLang)();
    const cells = (0, react_1.useRef)([]), wk = (0, react_1.useRef)(null), tp = (0, react_1.useRef)(null);
    const tb = (0, react_1.useRef)(null), ts = (0, react_1.useRef)(null);
    (0, w7_1.useEngine)(c, () => {
        const tx = (0, dim_1.spring)(0, [340, 30]), ty = (0, dim_1.spring)(0, [340, 30]), on = (0, dim_1.spring)(0, [260, 24]), wx = (0, dim_1.spring)(GX, [340, 30]);
        const grow = COUNT.map(() => (0, dim_1.spring)(1, [400, 20]));
        let cur = -1;
        const look = (q) => {
            const w = Math.floor((q.x - GX + 0.6) / ST), d = Math.floor((q.y - GY + 0.6) / ST);
            if (w < 0 || w >= WEEKS || d < 0 || d > 6) {
                cur = -1;
                on.set(0);
                return;
            }
            const k = w * 7 + d;
            if (k !== cur) {
                if (cur >= 0)
                    grow[cur].set(1);
                cur = k;
                grow[k].set(1.45);
            }
            on.set(1);
            wx.set(GX + w * ST);
            const cx = GX + w * ST + CS / 2, cy = GY + d * ST;
            tx.set(cx);
            ty.set(cy);
        };
        c.h.hover = look;
        c.h.move = look;
        c.h.down = look;
        c.h.leave = () => { if (cur >= 0)
            grow[cur].set(1); cur = -1; on.set(0); };
        c.frame = dt => {
            [tx, ty, on, wx].forEach(s => s.step(dt));
            grow.forEach((g, k) => {
                if (Math.abs(g.x - g.to) < 1e-3 && Math.abs(g.v) < 1e-3 && g.x === 1)
                    return;
                g.step(dt);
                const el = cells.current[k];
                if (el)
                    el.style.transform = `translate(${(0, dim_1.f)(GX + Math.floor(k / 7) * ST)}px, ${(0, dim_1.f)(GY + (k % 7) * ST)}px) scale(${(0, dim_1.f)(g.x, 3)})`;
            });
            if (wk.current) {
                wk.current.style.opacity = (0, dim_1.f)(on.x, 3);
                wk.current.style.transform = `translateX(${(0, dim_1.f)(wx.x)}px)`;
            }
            if (tp.current) {
                const w = tp.current.offsetWidth, hgt = tp.current.offsetHeight;
                const below = ty.x - hgt - 4 < 22; // it would cover the title: show it below
                const x = (0, dim_1.clamp)(tx.x - w / 2, 4, W - 4 - w), y = below ? ty.x + CS + 4 : ty.x - hgt - 4;
                tp.current.style.opacity = (0, dim_1.f)(on.x, 3);
                tp.current.style.transform = `translate(${(0, dim_1.f)(x)}px, ${(0, dim_1.f)(y)}px) scale(${(0, dim_1.f)(0.9 + 0.1 * on.x, 3)})`;
            }
            if (cur >= 0) {
                const n = COUNT[cur], d = dateOf(cur);
                const b = L(n === 1 ? '1 contribution' : `${n} contributions`, `${n} 次贡献`);
                const s = L(`${DOW_EN[cur % 7]} ${d.getUTCDate()} ${MON_EN[d.getUTCMonth()]}`, `${d.getUTCMonth() + 1}月${d.getUTCDate()}日 ${DOW_ZH[cur % 7]}`);
                if (tb.current && tb.current.textContent !== b)
                    tb.current.textContent = b;
                if (ts.current && ts.current.textContent !== s)
                    ts.current.textContent = s;
            }
        };
        c.demo(async (g) => {
            await g.wait(1000);
            await g.to(GX + 2, GY + 2 * ST + 2, 500);
            await g.path(u => [GX + 2 + u * (WEEKS - 1) * ST, GY + 2 + (3 + 2.6 * Math.sin(u * 9)) * ST], 4200, u => u);
            await g.wait(500);
            await g.to(GX + 10 * ST + 2, GY + 0 * ST + 2, 700);
            await g.wait(900); // the top row: the tooltip flips below
            await g.to(GX + 11 * ST + 2, GY + 3 * ST + 2, 500);
            await g.wait(900);
            await g.to(W * 0.5, H + 6, 600);
            await g.wait(800);
        });
    });
    const total = COUNT.reduce((a, b) => a + b, 0);
    const months = [];
    for (let w = 0; w < WEEKS; w++) {
        const m = dateOf(w * 7).getUTCMonth();
        if (!months.length || months[months.length - 1].m !== m)
            months.push({ w, m });
    }
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsxs)("div", { className: "hd3", children: [(0, jsx_runtime_1.jsx)("span", { className: "tx1", children: L(`${total.toLocaleString('en-US')} contributions`, `${total.toLocaleString('en-US')} 次贡献`) }), (0, jsx_runtime_1.jsx)("span", { className: "tx3", children: L('in the last four months', '最近四个月') })] }), months.map(({ w, m }) => (0, jsx_runtime_1.jsx)("span", { className: "ml", style: { left: GX + w * ST }, children: L(MON_EN[m], `${m + 1}月`) }, w)), [0, 2, 4].map(d => (0, jsx_runtime_1.jsx)("span", { className: "dl0", style: { top: GY + d * ST - 0.5 }, children: L(DOW_EN[d], DOW_ZH[d]) }, d)), (0, jsx_runtime_1.jsx)("i", { ref: wk, className: "wk", style: { opacity: 0 } }), COUNT.map((n, k) => (0, jsx_runtime_1.jsx)("i", { ref: el => { cells.current[k] = el; }, className: "dy0", style: { background: LV[lvl(n)], transform: `translate(${GX + Math.floor(k / 7) * ST}px, ${GY + (k % 7) * ST}px)` } }, k)), (0, jsx_runtime_1.jsxs)("div", { className: "lgd", children: [(0, jsx_runtime_1.jsx)("span", { className: "tx3", style: { marginRight: 2 }, children: L('Less', '少') }), LV.map(v => (0, jsx_runtime_1.jsx)("i", { style: { background: v } }, v)), (0, jsx_runtime_1.jsx)("span", { className: "tx3", style: { marginLeft: 2 }, children: L('More', '多') })] }), (0, jsx_runtime_1.jsxs)("div", { ref: tp, className: "tp", style: { opacity: 0 }, children: [(0, jsx_runtime_1.jsx)("b", { ref: tb }), (0, jsx_runtime_1.jsx)("span", { ref: ts })] })] }));
}
const buildContributionMap = (s) => (0, w7_1.mount)(s, W, H, 'cm00 dm00', ContributionMap);
exports.buildContributionMap = buildContributionMap;
builders.buildContributionMap = exports.buildContributionMap;
}
// @card buildMapClusters
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildMapClusters = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 000·17 Map Clusters 地图聚合 — Data. Cafés on a city map. Zoomed out, nearby pins gather into bubbles with a
   count. Tap a bubble and the map zooms in on it while the bubble splits: its pins spring out to where they really
   are, one after another. Zoom out with − and they gather back into their bubble. Pins stay the same size as the
   map scales. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const MX = 8, MY = 8, MW = 134, MH = 106;
const CL = [
    { x: 38, y: 34, pins: [[28, 26], [44, 28], [36, 40], [48, 40], [30, 46], [42, 22]] },
    { x: 98, y: 44, pins: [[92, 38], [104, 36], [100, 52], [110, 46]] },
    { x: 66, y: 84, pins: [[58, 80], [72, 78], [66, 92]] },
];
const ZOOM = 2.4;
W7.css(`
.mc00 .mv0 { position: absolute; left: ${MX}px; top: ${MY}px; width: ${MW}px; height: ${MH}px; border-radius: 7px; overflow: hidden; background: #1c1c1c; box-shadow: inset 0 0 0 .6px #2a2a2a; }
.mc00 .mp { position: absolute; left: 0; top: 0; width: ${MW}px; height: ${MH}px; transform-origin: 0 0; will-change: transform; }
.mc00 .bb { position: absolute; left: 0; top: 0; width: 18px; height: 18px; margin: -9px 0 0 -9px; border-radius: 50%; background: #ececec; color: #111; display: grid; place-items: center;
  font-size: 6.4px; font-weight: 700; box-shadow: 0 0 0 3px rgba(236,236,236,.18), 0 2px 5px rgba(0,0,0,.6); will-change: transform, opacity; }
.mc00 .pn0 { position: absolute; left: 0; top: 0; width: 7px; height: 7px; margin: -7px 0 0 -3.5px; border-radius: 50% 50% 50% 0; transform-origin: 50% 100%; background: #f2f2f2;
  box-shadow: 0 1px 2px rgba(0,0,0,.6); will-change: transform, opacity; }
.mc00 .pn0::after { content: ''; position: absolute; left: 2.2px; top: 2.2px; width: 2.6px; height: 2.6px; border-radius: 50%; background: #1c1c1c; }
.mc00 .zb { position: absolute; left: ${MX + MW - 16}px; width: 12px; height: 12px; border-radius: 3px; background: #2a2a2a; box-shadow: inset 0 0 0 .6px #3a3a3a; color: #ddd; display: grid; place-items: center; }
.mc00 .lab { position: absolute; left: 6px; top: 5px; }
`);
function MapClusters({ c }) {
    (0, w7_1.useLang)();
    const mp = (0, react_1.useRef)(null), bbs = (0, react_1.useRef)([]), pins = (0, react_1.useRef)(CL.map(() => []));
    const lab = (0, react_1.useRef)(null);
    (0, w7_1.useEngine)(c, () => {
        const z = (0, dim_1.spring)(0, [140, 20]), cx = (0, dim_1.spring)(MW / 2, [140, 20]), cy = (0, dim_1.spring)(MH / 2, [140, 20]);
        const split = CL.map(c0 => c0.pins.map(() => (0, dim_1.spring)(0, [240, 17])));
        let open = -1, due = [];
        const zoomTo = (i) => {
            open = i;
            z.set(1);
            cx.set(CL[i].x);
            cy.set(CL[i].y);
            due = CL[i].pins.map((_, k) => c.now + 0.15 + k * 0.05);
        };
        const out = () => { if (open < 0)
            return; split[open].forEach(s => s.set(0)); open = -1; due = []; z.set(0); cx.set(MW / 2); cy.set(MH / 2); };
        const toScreen = (x, y) => {
            const s = 1 + (ZOOM - 1) * z.x, ox = MW / 2 - cx.x * s, oy = MH / 2 - cy.x * s;
            return [MX + ox + x * s, MY + oy + y * s];
        };
        c.h.up = (q) => {
            if (q.x > MX + MW - 17 && q.x < MX + MW - 3) {
                if (q.y > MY + MH - 32 && q.y < MY + MH - 19) {
                    if (open < 0)
                        zoomTo(0);
                    return;
                }
                if (q.y > MY + MH - 17 && q.y < MY + MH - 3) {
                    out();
                    return;
                }
            }
            if (open < 0) {
                const i = CL.findIndex(cl => { const [x, y] = toScreen(cl.x, cl.y); return Math.hypot(q.x - x, q.y - y) < 12; });
                if (i >= 0)
                    zoomTo(i);
            }
        };
        c.frame = dt => {
            z.step(dt);
            cx.step(dt);
            cy.step(dt);
            due.forEach((d, k) => { if (d && c.now >= d && open >= 0) {
                split[open][k].set(1);
                due[k] = 0;
            } });
            const s = 1 + (ZOOM - 1) * z.x;
            if (mp.current)
                mp.current.style.transform = `translate(${(0, dim_1.f)(MW / 2 - cx.x * s)}px, ${(0, dim_1.f)(MH / 2 - cy.x * s)}px) scale(${(0, dim_1.f)(s, 4)})`;
            CL.forEach((cl, i) => {
                const [bx, by] = toScreen(cl.x, cl.y);
                const sp = split[i].map(q => { q.step(dt); return q.x; });
                const gone = Math.max(0, ...sp);
                const bb = bbs.current[i];
                if (bb) {
                    bb.style.transform = `translate(${(0, dim_1.f)(bx - MX)}px, ${(0, dim_1.f)(by - MY)}px) scale(${(0, dim_1.f)((0, dim_1.clamp)(1 - gone * 1.2, 0, 1) * (open >= 0 && open !== i ? 0.85 : 1), 3)})`;
                    bb.style.opacity = (0, dim_1.f)((0, dim_1.clamp)(1 - gone * 1.4, 0, 1), 3);
                }
                cl.pins.forEach(([px, py], k) => {
                    const el = pins.current[i][k];
                    if (!el)
                        return;
                    const [tx, ty] = toScreen(px, py), u = (0, dim_1.clamp)(sp[k], -0.2, 1.3);
                    el.style.transform = `translate(${(0, dim_1.f)(bx - MX + (tx - bx) * u)}px, ${(0, dim_1.f)(by - MY + (ty - by) * u)}px) rotate(-45deg) scale(${(0, dim_1.f)((0, dim_1.clamp)(u * 1.4, 0, 1), 3)})`;
                    el.style.opacity = (0, dim_1.f)((0, dim_1.clamp)(u * 3, 0, 1), 3);
                });
            });
            const t = open < 0 ? L('13 cafés nearby', '附近 13 家咖啡馆') : L(`${CL[open].pins.length} cafés here`, `这里有 ${CL[open].pins.length} 家`);
            if (lab.current && lab.current.textContent !== t)
                lab.current.textContent = t;
        };
        c.demo(async (g) => {
            out();
            const sb = (i) => toScreen(CL[i].x, CL[i].y);
            await g.wait(1200);
            await g.tap(...sb(0));
            await g.wait(2000);
            await g.tap(MX + MW - 10, MY + MH - 10);
            await g.wait(1300); // −
            await g.tap(...sb(1));
            await g.wait(1900);
            await g.tap(MX + MW - 10, MY + MH - 10);
            await g.wait(1200);
            await g.to(W * 0.5, H - 3, 600);
            await g.wait(400);
        });
    });
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsxs)("div", { className: "mv0", children: [(0, jsx_runtime_1.jsx)("div", { ref: mp, className: "mp", children: (0, jsx_runtime_1.jsxs)("svg", { width: MW, height: MH, viewBox: `0 0 ${MW} ${MH}`, children: [(0, jsx_runtime_1.jsx)("path", { d: "M-4 70 C 30 60, 50 78, 80 66 S 120 52, 140 58", fill: "none", stroke: "#2e2e2e", strokeWidth: 9 }), (0, jsx_runtime_1.jsx)("rect", { x: 78, y: 74, width: 30, height: 22, rx: 4, fill: "#262626" }), [18, 40, 62, 84, 106, 124].map(x => (0, jsx_runtime_1.jsx)("line", { x1: x, y1: 0, x2: x - 6, y2: MH, stroke: "#2c2c2c", strokeWidth: 1.4 }, x)), [14, 32, 50, 88].map(y => (0, jsx_runtime_1.jsx)("line", { x1: 0, y1: y, x2: MW, y2: y + 4, stroke: "#2c2c2c", strokeWidth: 1.4 }, y)), (0, jsx_runtime_1.jsx)("line", { x1: 0, y1: 22, x2: MW, y2: 96, stroke: "#373737", strokeWidth: 2.4 })] }) }), CL.map((cl, i) => cl.pins.map((_, k) => (0, jsx_runtime_1.jsx)("i", { ref: el => { pins.current[i][k] = el; }, className: "pn0", style: { opacity: 0 } }, `${i}-${k}`))), CL.map((cl, i) => (0, jsx_runtime_1.jsx)("div", { ref: el => { bbs.current[i] = el; }, className: "bb", children: cl.pins.length }, i)), (0, jsx_runtime_1.jsx)("span", { ref: lab, className: "lab tx2", style: { color: '#d8d8d8' } })] }), (0, jsx_runtime_1.jsx)("div", { className: "zb", style: { top: MY + MH - 32 }, dangerouslySetInnerHTML: { __html: icon('plus', 7, { sw: 2.4 }) } }), (0, jsx_runtime_1.jsx)("div", { className: "zb", style: { top: MY + MH - 16 }, dangerouslySetInnerHTML: { __html: icon('minus', 7, { sw: 2.4 }) } })] }));
}
const buildMapClusters = (s) => (0, w7_1.mount)(s, W, H, 'mc00 dm00', MapClusters);
exports.buildMapClusters = buildMapClusters;
builders.buildMapClusters = exports.buildMapClusters;
}
// @card buildElevationProfile
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildElevationProfile = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 000·18 Elevation Profile 海拔剖面 — Data. A hike's height profile under its route on a small map. Run along the
   profile: a line and a dot mark the spot, the same spot travels along the route on the map, and the distance,
   height and how steep it is right there read out above (the grade, signed, with an arrow). */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const N = 80, KM = 6.4;
const ELEV = Array.from({ length: N }, (_, i) => { const t = i / (N - 1); return 860 + 420 * Math.sin(t * Math.PI * 0.95) ** 1.6 + 60 * Math.sin(t * 17) + 30 * Math.sin(t * 41 + 1); });
const EMIN = Math.min(...ELEV), EMAX = Math.max(...ELEV);
const PX0 = 10, PX1 = 140, PY0 = 66, PY1 = 104;
const xp = (i) => PX0 + (i / (N - 1)) * (PX1 - PX0), yp = (e) => PY1 - ((e - EMIN) / (EMAX - EMIN)) * (PY1 - PY0 - 4);
const PROF = ELEV.map((e, i) => `${i ? 'L' : 'M'}${(0, dim_1.f)(xp(i))} ${(0, dim_1.f)(yp(e))}`).join('');
// the route on the map: a winding path, sampled at the same N points
const ROUTE = Array.from({ length: N }, (_, i) => { const t = i / (N - 1); return [8 + 48 * t + 5 * Math.sin(t * 9), 40 - 28 * t + 5 * Math.sin(t * 6 + 0.5)]; });
const RPATH = ROUTE.map(([x, y], i) => `${i ? 'L' : 'M'}${(0, dim_1.f)(x)} ${(0, dim_1.f)(y)}`).join('');
W7.css(`
.ep00 svg { position: absolute; inset: 0; overflow: visible; }
.ep00 .mapb { position: absolute; left: 8px; top: 8px; width: 64px; height: 50px; border-radius: 6px; background: #1c1c1c; box-shadow: inset 0 0 0 .6px #2a2a2a; }
.ep00 .st0 { position: absolute; left: 80px; top: 10px; display: grid; gap: 2px; }
.ep00 .st0 .big { font-size: 11px; font-weight: 700; color: #f2f2f2; font-variant-numeric: tabular-nums; letter-spacing: -.2px; }
.ep00 .st0 .gr0 { font-size: 6.4px; font-weight: 600; color: #e0e0e0; font-variant-numeric: tabular-nums; }
`);
function ElevationProfile({ c }) {
    (0, w7_1.useLang)();
    const vl = (0, react_1.useRef)(null), pd = (0, react_1.useRef)(null), md = (0, react_1.useRef)(null), done = (0, react_1.useRef)(null);
    const big = (0, react_1.useRef)(null), el = (0, react_1.useRef)(null), gr = (0, react_1.useRef)(null);
    (0, w7_1.useEngine)(c, () => {
        const x = (0, dim_1.spring)(N - 1, [300, 28]);
        const look = (q) => { if (q.y > PY0 - 14 && q.y < PY1 + 8 && q.x > PX0 - 4 && q.x < PX1 + 4) {
            x.set((0, dim_1.clamp)((q.x - PX0) / (PX1 - PX0) * (N - 1), 0, N - 1));
        } };
        c.h.hover = look;
        c.h.move = look;
        c.h.down = look;
        c.frame = dt => {
            x.step(dt);
            const i = (0, dim_1.clamp)(x.x, 0, N - 1), k = Math.floor(i), u = i - k, k2 = Math.min(N - 1, k + 1);
            const e = ELEV[k] + (ELEV[k2] - ELEV[k]) * u;
            const rx = ROUTE[k][0] + (ROUTE[k2][0] - ROUTE[k][0]) * u, ry = ROUTE[k][1] + (ROUTE[k2][1] - ROUTE[k][1]) * u;
            const X = PX0 + (i / (N - 1)) * (PX1 - PX0), Y = yp(e);
            vl.current?.setAttribute('x1', (0, dim_1.f)(X));
            vl.current?.setAttribute('x2', (0, dim_1.f)(X));
            vl.current?.setAttribute('y1', (0, dim_1.f)(Y));
            pd.current?.setAttribute('cx', (0, dim_1.f)(X));
            pd.current?.setAttribute('cy', (0, dim_1.f)(Y));
            md.current?.setAttribute('cx', (0, dim_1.f)(8 + rx));
            md.current?.setAttribute('cy', (0, dim_1.f)(8 + ry));
            done.current?.setAttribute('d', ROUTE.slice(0, k + 1).map(([a, b], j) => `${j ? 'L' : 'M'}${(0, dim_1.f)(8 + a)} ${(0, dim_1.f)(8 + b)}`).join('') + `L${(0, dim_1.f)(8 + rx)} ${(0, dim_1.f)(8 + ry)}`);
            const a = Math.max(0, k - 2), b = Math.min(N - 1, k + 2); // grade over a short stretch
            const grade = ((ELEV[b] - ELEV[a]) / ((b - a) / (N - 1) * KM * 1000)) * 100;
            const km = `${(i / (N - 1) * KM).toFixed(1)} km`;
            if (big.current && big.current.textContent !== km)
                big.current.textContent = km;
            const et = L(`${Math.round(e).toLocaleString('en-US')} m high`, `海拔 ${Math.round(e).toLocaleString('en-US')} 米`);
            if (el.current && el.current.textContent !== et)
                el.current.textContent = et;
            const gt = `${grade >= 0 ? '↗' : '↘'} ${Math.abs(grade).toFixed(0)}% ${grade >= 0 ? L('climb', '上坡') : L('descent', '下坡')}`;
            if (gr.current && gr.current.textContent !== gt)
                gr.current.textContent = gt;
        };
        c.demo(async (g) => {
            x.set(0);
            await g.wait(1000);
            await g.to(PX0 + 2, PY0 + 10, 500);
            await g.down();
            await g.drag([[PX0 + 70, PY0 + 8]], 2600);
            await g.wait(500);
            await g.drag([[PX1 - 2, PY0 + 18]], 1900);
            await g.wait(400);
            await g.drag([[PX0 + 46, PY0 + 12]], 900);
            await g.up();
            await g.wait(1200);
            await g.to(W * 0.5, H - 3, 600);
            await g.wait(400);
        });
    });
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("div", { className: "mapb" }), (0, jsx_runtime_1.jsxs)("svg", { viewBox: `0 0 ${W} ${H}`, width: W, height: H, children: [(0, jsx_runtime_1.jsx)("defs", { children: (0, jsx_runtime_1.jsxs)("linearGradient", { id: "ep00a", x1: "0", y1: "0", x2: "0", y2: "1", children: [(0, jsx_runtime_1.jsx)("stop", { offset: "0", stopColor: "#fff", stopOpacity: 0.22 }), (0, jsx_runtime_1.jsx)("stop", { offset: "1", stopColor: "#fff", stopOpacity: 0.02 })] }) }), (0, jsx_runtime_1.jsx)("path", { d: "M10 30 C 30 20, 46 40, 70 28", fill: "none", stroke: "#2d2d2d", strokeWidth: 4 }), (0, jsx_runtime_1.jsx)("path", { d: RPATH, transform: "translate(8 8)", fill: "none", stroke: "#5a5a5a", strokeWidth: 1.2, strokeDasharray: "2 1.6", strokeLinecap: "round" }), (0, jsx_runtime_1.jsx)("path", { ref: done, fill: "none", stroke: "#f2f2f2", strokeWidth: 1.4, strokeLinecap: "round", strokeLinejoin: "round" }), (0, jsx_runtime_1.jsx)("circle", { cx: 8 + ROUTE[0][0], cy: 8 + ROUTE[0][1], r: 1.8, fill: "#8a8a8a" }), (0, jsx_runtime_1.jsx)("path", { d: "M0 -3 L2.6 1.6 L-2.6 1.6 Z", transform: `translate(${8 + ROUTE[N - 1][0]} ${8 + ROUTE[N - 1][1] - 1})`, fill: "#f2f2f2" }), (0, jsx_runtime_1.jsx)("circle", { ref: md, r: 2.6, fill: "#111", stroke: "#fff", strokeWidth: 1.3 }), (0, jsx_runtime_1.jsx)("path", { d: `${PROF}L${PX1} ${PY1}L${PX0} ${PY1}Z`, fill: "url(#ep00a)" }), (0, jsx_runtime_1.jsx)("path", { d: PROF, fill: "none", stroke: "#e8e8e8", strokeWidth: 1.1, strokeLinejoin: "round" }), (0, jsx_runtime_1.jsx)("line", { x1: PX0, x2: PX1, y1: PY1, y2: PY1, stroke: "#333", strokeWidth: 0.6 }), (0, jsx_runtime_1.jsx)("line", { ref: vl, y2: PY1, stroke: "#bdbdbd", strokeWidth: 0.6, strokeDasharray: "1.5 1.5" }), (0, jsx_runtime_1.jsx)("circle", { ref: pd, r: 2.4, fill: "#111", stroke: "#fff", strokeWidth: 1.2 })] }), (0, jsx_runtime_1.jsxs)("div", { className: "st0", children: [(0, jsx_runtime_1.jsx)("span", { ref: big, className: "big" }), (0, jsx_runtime_1.jsx)("span", { ref: el, className: "tx2" }), (0, jsx_runtime_1.jsx)("span", { ref: gr, className: "gr0" }), (0, jsx_runtime_1.jsx)("span", { className: "tx3", children: L('Lion’s Head loop', '狮头山环线') })] }), (0, jsx_runtime_1.jsx)("span", { className: "tx3", style: { position: 'absolute', left: PX0, top: PY1 + 4 }, children: "0 km" }), (0, jsx_runtime_1.jsxs)("span", { className: "tx3", style: { position: 'absolute', left: PX1 - 22, top: PY1 + 4, width: 22, textAlign: 'right' }, children: [KM, " km"] })] }));
}
const buildElevationProfile = (s) => (0, w7_1.mount)(s, W, H, 'ep00 dm00', ElevationProfile);
exports.buildElevationProfile = buildElevationProfile;
builders.buildElevationProfile = exports.buildElevationProfile;
}
// @card buildGanttBars
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildGanttBars = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 000·19 Gantt Bars 甘特排期 — Data. Four tasks on a two-week grid, each waiting for the one before (the arrows).
   Drag a bar to move it or its right end to stretch it; it snaps to whole days when you let go. If it now ends
   after the next task starts, that task is pushed along, and the push carries down the chain. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const GX = 40, DW = 7.8, DAYS = 13, GY = 24, RH = 21, BH = 11;
const TASKS = [
    { n: ['Research', '调研'], s: 0, d: 2 }, { n: ['Design', '设计'], s: 2, d: 3 }, { n: ['Build', '开发'], s: 5, d: 4 }, { n: ['Launch', '上线'], s: 9, d: 1 },
];
const DL_EN = 'MTWTFSS', DL_ZH = '一二三四五六日';
const dx = (d) => GX + d * DW;
W7.css(`
.gt00 .col { position: absolute; top: ${GY - 4}px; width: ${DW}px; height: ${RH * 4 + 2}px; }
.gt00 .col.we { background: rgba(255,255,255,.025); }
.gt00 .dh { position: absolute; top: ${GY - 12}px; width: ${DW}px; text-align: center; font-size: 4.6px; color: #6a6a6a; }
.gt00 .tn { position: absolute; left: 8px; width: 30px; font-size: 5.6px; color: #bdbdbd; white-space: nowrap; }
.gt00 .gbar { position: absolute; left: 0; top: 0; height: ${BH}px; border-radius: 3px; background: linear-gradient(180deg, #e6e6e6, #c4c4c4); will-change: transform, width;
  box-shadow: 0 1px 3px rgba(0,0,0,.5); display: flex; align-items: center; justify-content: flex-end; padding-right: 2px; }
.gt00 .gbar.on { background: linear-gradient(180deg, #ffffff, #dcdcdc); box-shadow: 0 0 0 1px rgba(255,255,255,.35), 0 2px 6px rgba(0,0,0,.6); }
.gt00 .gbar i { width: 1.4px; height: 5px; border-radius: 1px; background: rgba(0,0,0,.25); }
.gt00 .gbar b { position: absolute; left: 4px; font-size: 4.6px; color: #333; font-weight: 600; font-variant-numeric: tabular-nums; }
.gt00 svg { position: absolute; inset: 0; overflow: visible; }
.gt00 .today { position: absolute; left: ${dx(3.5)}px; top: ${GY - 6}px; width: .8px; height: ${RH * 4 + 4}px; background: rgba(255,255,255,.35); }
`);
function GanttBars({ c }) {
    (0, w7_1.useLang)();
    const bars = (0, react_1.useRef)([]), arrows = (0, react_1.useRef)([]), lens = (0, react_1.useRef)([]);
    (0, w7_1.useEngine)(c, () => {
        const s = TASKS.map(t => (0, dim_1.spring)(t.s, [220, 22])), d = TASKS.map(t => (0, dim_1.spring)(t.d, [220, 22]));
        let grab = null;
        /** each later task starts where it was, or when the one before it ends, whichever is later */
        const push = (i, end, base) => {
            for (let k = i + 1; k < TASKS.length; k++) {
                const st = Math.max(base[k], end);
                s[k].set(st);
                end = st + d[k].to;
            }
        };
        const reset = () => TASKS.forEach((t, i) => { s[i].set(t.s); d[i].set(t.d); });
        c.h.down = (q) => {
            const i = Math.floor((q.y - GY + 4) / RH);
            if (i < 0 || i >= TASKS.length)
                return;
            const x0 = dx(s[i].x), x1 = dx(s[i].x + d[i].x), base = s.map(q2 => q2.to);
            if (Math.abs(q.x - x1) < 4)
                grab = { i, mode: 'end', x0: q.x, v0: d[i].x, base };
            else if (q.x > x0 - 2 && q.x < x1)
                grab = { i, mode: 'move', x0: q.x, v0: s[i].x, base };
        };
        c.h.move = (q) => {
            if (!grab)
                return;
            const i = grab.i;
            const v = grab.v0 + (q.x - grab.x0) / DW;
            if (grab.mode === 'end')
                d[i].snap((0, dim_1.clamp)(v, 0.6, DAYS - s[i].x));
            else
                s[i].snap((0, dim_1.clamp)(v, i ? s[i - 1].to + d[i - 1].to : 0, DAYS - d[i].x));
            push(i, s[i].x + d[i].x, grab.base); // the push follows live
        };
        c.h.up = () => {
            if (!grab)
                return;
            const i = grab.i;
            if (grab.mode === 'end')
                d[i].set(Math.max(1, Math.round(d[i].x)));
            else
                s[i].set(Math.round(s[i].x));
            push(i, s[i].to + d[i].to, grab.base);
            grab = null;
        };
        c.frame = dt => {
            TASKS.forEach((_, i) => {
                if (!(grab && grab.i === i)) {
                    s[i].step(dt);
                    d[i].step(dt);
                }
                else {
                    if (grab.mode === 'end')
                        s[i].step(dt);
                    else
                        d[i].step(dt);
                }
                const el = bars.current[i];
                if (!el)
                    return;
                el.style.transform = `translate(${(0, dim_1.f)(dx(s[i].x))}px, ${(0, dim_1.f)(GY + i * RH)}px)`;
                el.style.width = `${(0, dim_1.f)(Math.max(3, d[i].x * DW - 1))}px`;
                el.classList.toggle('on', grab?.i === i);
                const ln = lens.current[i];
                const t = L(`${Math.round(d[i].x)}d`, `${Math.round(d[i].x)}天`);
                if (ln && ln.textContent !== t)
                    ln.textContent = t;
                if (i > 0) { // the arrow from the previous task's end to this one's start
                    const ax = dx(s[i - 1].x + d[i - 1].x) - 1, ay = GY + (i - 1) * RH + BH / 2, bxx = dx(s[i].x), byy = GY + i * RH + BH / 2;
                    const mx = ax + 3;
                    arrows.current[i]?.setAttribute('d', `M${(0, dim_1.f)(ax)} ${(0, dim_1.f)(ay)} H${(0, dim_1.f)(mx)} V${(0, dim_1.f)(byy)} H${(0, dim_1.f)(bxx - 1.5)}`);
                }
            });
        };
        c.demo(async (g) => {
            reset();
            const by = (i) => GY + i * RH + BH / 2;
            await g.wait(1300);
            await g.to(dx(TASKS[1].s + TASKS[1].d) - 1, by(1), 500);
            await g.down();
            await g.drag([[dx(TASKS[1].s + TASKS[1].d + 2.2), by(1)]], 1100);
            await g.wait(200);
            await g.up();
            await g.wait(1300); // Design takes two more days: Build and Launch move
            await g.to(dx(0) + 6, by(0), 600);
            await g.down();
            await g.drag([[dx(1.1) + 6, by(0)]], 700);
            await g.up();
            await g.wait(1300); // Research starts a day later
            await g.to(W * 0.5, H - 3, 600);
            await g.wait(500);
        });
    });
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [Array.from({ length: DAYS }, (_, k) => (0, jsx_runtime_1.jsxs)(react_1.default.Fragment, { children: [(0, jsx_runtime_1.jsx)("i", { className: `col${k % 7 >= 5 ? ' we' : ''}`, style: { left: dx(k) } }), (0, jsx_runtime_1.jsx)("span", { className: "dh", style: { left: dx(k) }, children: L(DL_EN[k % 7], DL_ZH[k % 7]) })] }, k)), (0, jsx_runtime_1.jsx)("i", { className: "today" }), TASKS.map((t, i) => (0, jsx_runtime_1.jsx)("span", { className: "tn", style: { top: GY + i * RH + 2 }, children: L(...t.n) }, i)), (0, jsx_runtime_1.jsxs)("svg", { viewBox: `0 0 ${W} ${H}`, width: W, height: H, children: [(0, jsx_runtime_1.jsx)("defs", { children: (0, jsx_runtime_1.jsx)("marker", { id: "gt00m", markerWidth: "4", markerHeight: "4", refX: "3", refY: "2", orient: "auto", children: (0, jsx_runtime_1.jsx)("path", { d: "M0 0L4 2L0 4Z", fill: "#8a8a8a" }) }) }), TASKS.map((_, i) => i > 0 && (0, jsx_runtime_1.jsx)("path", { ref: el => { arrows.current[i] = el; }, fill: "none", stroke: "#6a6a6a", strokeWidth: 0.7, markerEnd: "url(#gt00m)" }, i))] }), TASKS.map((_, i) => (0, jsx_runtime_1.jsxs)("div", { ref: el => { bars.current[i] = el; }, className: "gbar", children: [(0, jsx_runtime_1.jsx)("b", { ref: el => { lens.current[i] = el; } }), (0, jsx_runtime_1.jsx)("i", {})] }, i)), (0, jsx_runtime_1.jsx)("span", { className: "tx3", style: { position: 'absolute', left: dx(3.5) - 10, top: GY + RH * 4 + 2 }, children: L('Today', '今天') })] }));
}
const buildGanttBars = (s) => (0, w7_1.mount)(s, W, H, 'gt00 dm00', GanttBars);
exports.buildGanttBars = buildGanttBars;
builders.buildGanttBars = exports.buildGanttBars;
}
// @card buildSeatMap
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildSeatMap = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 000·20 Seat Map 选座 — Data. A cinema's seats, curved toward the screen, with an aisle. Tap a free seat and it
   pops white; tap it again to give it back. A taken seat refuses with a shake. The footer lists your seats by row
   and number and adds up the price, rolling to each new total. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const ROWS = 'ABCDEF', COLS = 10, SX = 13, SY = 28, PX = 12.4, PY = 11, SW = 8.6, SH = 7.4, PRICE = 48;
const sx = (k) => SX + k * PX + (k >= 5 ? 4 : 0), sy = (r, k) => SY + r * PY - Math.abs(k - 4.5) ** 2 * 0.12;
const TAKEN = new Set(['A3', 'A4', 'B4', 'B5', 'B6', 'C1', 'C2', 'D5', 'D6', 'D7', 'E9', 'E10', 'F3', 'F4', 'F5', 'F6']);
W7.css(`
.sm00 .scr { position: absolute; left: 22px; top: 8px; width: 106px; height: 8px; border-top: 1.6px solid #d8d8d8; border-radius: 50% 50% 0 0 / 100% 100% 0 0; opacity: .8; }
.sm00 .scl { position: absolute; left: 0; right: 0; top: 13px; text-align: center; font-size: 4.6px; letter-spacing: 1.6px; color: #7a7a7a; }
.sm00 .st1 { position: absolute; left: 0; top: 0; width: ${SW}px; height: ${SH}px; border-radius: 2.6px 2.6px 1.4px 1.4px; will-change: transform, background; }
.sm00 .st1.fr { box-shadow: inset 0 0 0 .8px #6a6a6a; }
.sm00 .st1.tk { background: #2a2a2a; }
.sm00 .st1.me { background: #f4f4f4; box-shadow: 0 0 6px rgba(255,255,255,.35); }
.sm00 .rl { position: absolute; left: 4px; font-size: 4.6px; color: #5a5a5a; }
.sm00 .ft { position: absolute; left: 10px; right: 10px; top: 98px; height: 18px; border-radius: 5px; background: #1e1e1e; display: flex; align-items: center; padding: 0 6px; gap: 6px; }
.sm00 .ft .sel1 { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.sm00 .ft .pr { display: grid; justify-items: end; font-size: 7px; font-weight: 700; color: #f2f2f2; font-variant-numeric: tabular-nums; min-width: 26px; }
`);
function SeatMap({ c }) {
    (0, w7_1.useLang)();
    const seats = (0, react_1.useRef)([]), sel = (0, react_1.useRef)(null), pr = (0, react_1.useRef)(null);
    (0, w7_1.useEngine)(c, () => {
        const mine = [];
        const pop = Array.from({ length: 60 }, () => (0, dim_1.spring)(1, [480, 14]));
        const shake = Array.from({ length: 60 }, () => new dim_1.Spring(0, 900, 12));
        let shownP = '';
        const id = (r, k) => `${ROWS[r]}${k + 1}`;
        const tap = (r, k) => {
            const s = id(r, k), n = r * COLS + k;
            if (TAKEN.has(s)) {
                shake[n].v = 160;
                return;
            } // taken: it shakes its head
            const at = mine.indexOf(s);
            if (at >= 0) {
                mine.splice(at, 1);
                pop[n].snap(0.8);
            }
            else {
                mine.push(s);
                pop[n].snap(0.6);
            }
            pop[n].set(1);
        };
        c.h.up = (q) => {
            for (let r = 0; r < ROWS.length; r++)
                for (let k = 0; k < COLS; k++) {
                    const x = sx(k), y = sy(r, k);
                    if (q.x > x - 1.5 && q.x < x + SW + 1.5 && q.y > y - 1.5 && q.y < y + SH + 1.5) {
                        tap(r, k);
                        return;
                    }
                }
        };
        c.frame = dt => {
            for (let r = 0; r < ROWS.length; r++)
                for (let k = 0; k < COLS; k++) {
                    const n = r * COLS + k, el = seats.current[n];
                    if (!el)
                        continue;
                    pop[n].step(dt);
                    shake[n].step(dt);
                    const s = id(r, k);
                    el.className = `st1 ${TAKEN.has(s) ? 'tk' : mine.includes(s) ? 'me' : 'fr'}`;
                    el.style.transform = `translate(${(0, dim_1.f)(sx(k) + shake[n].x)}px, ${(0, dim_1.f)(sy(r, k))}px) scale(${(0, dim_1.f)(pop[n].x, 3)})`;
                }
            const sorted = [...mine].sort();
            const t = sorted.length ? `${sorted.join(' ')} · ${L(sorted.length === 1 ? '1 seat' : `${sorted.length} seats`, `${sorted.length} 个座位`)}` : L('Choose your seats', '请选择座位');
            if (sel.current && sel.current.textContent !== t)
                sel.current.textContent = t;
            const p = `¥${mine.length * PRICE}`;
            if (pr.current && p !== shownP) {
                const up = mine.length * PRICE > parseInt(shownP.slice(1) || '0');
                shownP = p;
                W7.roll(pr.current, p, up ? 1 : -1);
            }
        };
        c.demo(async (g) => {
            mine.length = 0;
            const at = (s) => { const r = ROWS.indexOf(s[0]), k = Number(s.slice(1)) - 1; return [sx(k) + SW / 2, sy(r, k) + SH / 2]; };
            await g.wait(1100);
            for (const s of ['E5', 'E6']) {
                await g.tap(...at(s));
                await g.wait(600);
            }
            await g.tap(...at('D6'));
            await g.wait(800); // taken
            await g.tap(...at('E7'));
            await g.wait(700);
            await g.tap(...at('E5'));
            await g.wait(1300); // given back
            await g.to(W * 0.5, H + 6, 600);
            await g.wait(700);
        });
    });
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("i", { className: "scr" }), (0, jsx_runtime_1.jsx)("span", { className: "scl", children: L('SCREEN', '银幕') }), Array.from(ROWS).map((r, i) => (0, jsx_runtime_1.jsx)("span", { className: "rl", style: { top: SY + i * PY + 0.5 }, children: r }, r)), Array.from({ length: ROWS.length * COLS }, (_, n) => (0, jsx_runtime_1.jsx)("i", { ref: el => { seats.current[n] = el; }, className: "st1 fr" }, n)), (0, jsx_runtime_1.jsxs)("div", { className: "ft", children: [(0, jsx_runtime_1.jsx)("span", { ref: sel, className: "sel1 tx2", style: { color: '#d0d0d0' } }), (0, jsx_runtime_1.jsx)("span", { ref: pr, className: "pr" })] })] }));
}
const buildSeatMap = (s) => (0, w7_1.mount)(s, W, H, 'sm00 dm00', SeatMap);
exports.buildSeatMap = buildSeatMap;
builders.buildSeatMap = exports.buildSeatMap;
}
// @card buildDeliveryTrack
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildDeliveryTrack = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 000·21 Delivery Track 配送追踪 — Data. An order on its way. The courier moves along the route from the café to
   your door; the road behind turns solid, the ETA counts down, and the steps below tick off as each is reached.
   On arrival the home pin bounces and a tick appears. Tap the courier to see who's bringing it. Then it starts over. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const MX = 8, MY = 8, MW = 134, MH = 68;
const ROUTE = 'M18 54 L18 40 Q18 34 24 34 L58 34 Q64 34 64 28 L64 20 Q64 14 70 14 L104 14 Q110 14 110 20 L110 40 Q110 46 116 46 L122 46';
const RIDE = 9, HOLD = 2.4, MIN = 12;
const STEPS = [{ at: 0, n: ['Picked up', '已取餐'] }, { at: 0.12, n: ['On the way', '配送中'] }, { at: 0.78, n: ['Nearby', '快到了'] }, { at: 1, n: ['Delivered', '已送达'] }];
W7.css(`
.dl00 .mapc { position: absolute; left: ${MX}px; top: ${MY}px; width: ${MW}px; height: ${MH}px; border-radius: 7px; overflow: hidden; background: #1c1c1c; box-shadow: inset 0 0 0 .6px #2a2a2a; }
.dl00 .mapc svg { position: absolute; inset: 0; }
.dl00 .eta { position: absolute; left: ${MX + 5}px; top: ${MY + 5}px; height: 13px; padding: 0 6px; border-radius: 6.5px; background: #ececec; color: #151515; display: flex; align-items: center; gap: 3px;
  font-size: 6px; font-weight: 700; }
.dl00 .eta .g7-r { display: inline-block; }
.dl00 .eta .ev { display: grid; min-width: 9px; justify-items: end; }
.dl00 .cour { position: absolute; left: 0; top: 0; width: 9px; height: 9px; margin: -4.5px 0 0 -4.5px; border-radius: 50%; background: #fff; box-shadow: 0 0 0 2.5px rgba(255,255,255,.18); will-change: transform; }
.dl00 .halo { position: absolute; left: 0; top: 0; width: 9px; height: 9px; margin: -4.5px 0 0 -4.5px; border-radius: 50%; box-shadow: 0 0 0 1px rgba(255,255,255,.6); will-change: transform, opacity; }
.dl00 .pcard { position: absolute; left: 0; top: 0; padding: 3px 6px; border-radius: 4px; background: #efefef; display: grid; gap: 1px; white-space: nowrap; box-shadow: 0 3px 8px rgba(0,0,0,.6); will-change: transform, opacity; }
.dl00 .stp1 { position: absolute; top: 86px; width: 30px; text-align: center; display: grid; justify-items: center; gap: 4px; }
.dl00 .stp1 i { width: 6px; height: 6px; border-radius: 50%; box-shadow: inset 0 0 0 1px #5a5a5a; will-change: background, transform; }
.dl00 .stp1 span { font-size: 5px; color: #7a7a7a; white-space: nowrap; }
.dl00 .rail { position: absolute; left: 25px; top: 88.6px; width: 100px; height: .8px; background: #333; }
.dl00 .railf { position: absolute; left: 25px; top: 88.6px; height: .8px; background: #f0f0f0; will-change: width; }
`);
function DeliveryTrack({ c }) {
    (0, w7_1.useLang)();
    const done = (0, react_1.useRef)(null), cour = (0, react_1.useRef)(null), halo = (0, react_1.useRef)(null), ev = (0, react_1.useRef)(null), eu = (0, react_1.useRef)(null);
    const home = (0, react_1.useRef)(null), tick = (0, react_1.useRef)(null), card = (0, react_1.useRef)(null), railf = (0, react_1.useRef)(null);
    const dots = (0, react_1.useRef)([]), labs = (0, react_1.useRef)([]);
    (0, w7_1.useEngine)(c, () => {
        let t0 = c.now, len = 0, shown = '';
        const info = (0, dim_1.spring)(0, [300, 24]), bounce = (0, dim_1.spring)(0, [420, 12]), dp = STEPS.map(() => (0, dim_1.spring)(0, [400, 16]));
        let reached = STEPS.map(() => false), landed = false;
        const pos = () => { const u = (0, dim_1.clamp)((c.now - t0) / RIDE, 0, 1); return u < 0.5 ? 2 * u * u : 1 - (-2 * u + 2) ** 2 / 2; }; // eases out of the café and into your street
        const pt = (u) => { const p = done.current; if (!p)
            return { x: 0, y: 0 }; if (!len)
            len = p.getTotalLength(); return p.getPointAtLength(u * len); };
        c.h.up = (q) => { const u = pos(), p = pt(u); if (Math.hypot(q.x - (MX + p.x), q.y - (MY + p.y)) < 10)
            info.set(info.to ? 0 : 1);
        else
            info.set(0); };
        c.frame = dt => {
            if (c.now - t0 > RIDE + HOLD) {
                t0 = c.now;
                reached = STEPS.map(() => false);
                landed = false;
                dp.forEach(s => s.snap(0));
                info.set(0);
            }
            const u = pos(), p = pt(u);
            if (done.current && len) {
                done.current.style.strokeDasharray = `${(0, dim_1.f)(u * len)} ${(0, dim_1.f)(len)}`;
            }
            if (cour.current)
                cour.current.style.transform = `translate(${(0, dim_1.f)(MX + p.x)}px, ${(0, dim_1.f)(MY + p.y)}px)`;
            const ph = (c.now * 1.2) % 1;
            if (halo.current) {
                halo.current.style.transform = `translate(${(0, dim_1.f)(MX + p.x)}px, ${(0, dim_1.f)(MY + p.y)}px) scale(${(0, dim_1.f)(1 + ph * 1.8, 3)})`;
                halo.current.style.opacity = (0, dim_1.f)((1 - ph) * (u < 1 ? 1 : 0), 3);
            }
            const m = Math.max(0, Math.ceil(MIN * (1 - u)));
            const t = u >= 1 ? '✓' : String(m);
            if (ev.current && t !== shown) {
                shown = t;
                W7.roll(ev.current, t, -1);
            }
            if (eu.current) {
                const s = u >= 1 ? L('Arrived', '已送达') : L('min', '分钟');
                if (eu.current.textContent !== s)
                    eu.current.textContent = s;
            }
            STEPS.forEach((s, i) => { if (!reached[i] && u >= s.at - 1e-6) {
                reached[i] = true;
                dp[i].set(1);
                dp[i].v = 8;
            } });
            dp.forEach((s, i) => {
                s.step(dt);
                const d = dots.current[i];
                if (d) {
                    d.style.background = s.x > 0.5 ? '#f2f2f2' : 'transparent';
                    d.style.transform = `scale(${(0, dim_1.f)(0.8 + 0.3 * s.x, 3)})`;
                }
                const lb = labs.current[i];
                if (lb)
                    lb.style.color = reached[i] ? '#d6d6d6' : '#6a6a6a';
            });
            const last = reached.lastIndexOf(true);
            if (railf.current)
                railf.current.style.width = `${(0, dim_1.f)(Math.max(0, last) / 3 * 100)}px`;
            if (u >= 1 && !landed) {
                landed = true;
                bounce.v = -60;
            }
            bounce.step(dt);
            info.step(dt);
            home.current?.setAttribute('transform', `translate(122 ${(0, dim_1.f)(40 + bounce.x * 1.5)})`);
            if (tick.current)
                tick.current.style.opacity = u >= 1 ? '1' : '0';
            if (card.current) {
                card.current.style.opacity = (0, dim_1.f)(info.x, 3);
                card.current.style.transform = `translate(${(0, dim_1.f)((0, dim_1.clamp)(MX + p.x - 26, 4, W - 60))}px, ${(0, dim_1.f)(MY + p.y - 28)}px) scale(${(0, dim_1.f)(0.85 + 0.15 * info.x, 3)})`;
            }
        };
        c.demo(async (g) => {
            t0 = c.now;
            info.set(0);
            await g.wait(3600);
            const p = pt(pos());
            await g.tap(MX + p.x, MY + p.y);
            await g.wait(1800);
            await g.tap(70, 100);
            await g.wait(4500);
            await g.to(W * 0.5, H + 6, 600);
            await g.wait(600);
        });
    });
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("div", { className: "mapc", children: (0, jsx_runtime_1.jsxs)("svg", { viewBox: `0 0 ${MW} ${MH}`, width: MW, height: MH, children: [[10, 34, 58, 88, 116].map(x => (0, jsx_runtime_1.jsx)("line", { x1: x + 8, y1: 0, x2: x + 8, y2: MH, stroke: "#282828", strokeWidth: 3 }, x)), [14, 34, 46].map(y => (0, jsx_runtime_1.jsx)("line", { x1: 0, y1: y, x2: MW, y2: y, stroke: "#282828", strokeWidth: 3 }, y)), (0, jsx_runtime_1.jsx)("path", { d: ROUTE, fill: "none", stroke: "#4e4e4e", strokeWidth: 1.6, strokeDasharray: "2.4 2", strokeLinecap: "round" }), (0, jsx_runtime_1.jsx)("path", { ref: done, d: ROUTE, fill: "none", stroke: "#f2f2f2", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }), (0, jsx_runtime_1.jsxs)("g", { transform: "translate(18 57)", children: [(0, jsx_runtime_1.jsx)("rect", { x: -5, y: -5, width: 10, height: 8, rx: 2, fill: "#3a3a3a" }), (0, jsx_runtime_1.jsx)("path", { d: "M-3 -1 H3", stroke: "#bbb", strokeWidth: 0.9 })] }), (0, jsx_runtime_1.jsxs)("g", { ref: home, children: [(0, jsx_runtime_1.jsx)("path", { d: "M0 -8 C -4.4 -8 -5.6 -3.6 -3.6 -0.8 L0 4 L3.6 -0.8 C 5.6 -3.6 4.4 -8 0 -8 Z", fill: "#ececec" }), (0, jsx_runtime_1.jsx)("path", { ref: tick, d: "M-2 -3.6 L-0.4 -2 L2.2 -5", fill: "none", stroke: "#151515", strokeWidth: 1.1, strokeLinecap: "round" })] })] }) }), (0, jsx_runtime_1.jsx)("i", { ref: halo, className: "halo" }), (0, jsx_runtime_1.jsx)("div", { ref: cour, className: "cour" }), (0, jsx_runtime_1.jsxs)("div", { className: "eta", children: [(0, jsx_runtime_1.jsx)("span", { ref: ev, className: "ev" }), (0, jsx_runtime_1.jsx)("span", { ref: eu })] }), (0, jsx_runtime_1.jsxs)("div", { ref: card, className: "pcard", style: { opacity: 0 }, children: [(0, jsx_runtime_1.jsxs)("span", { className: "tx1 dk", children: ["Leo \u00B7 ", L('e-bike', '电动车')] }), (0, jsx_runtime_1.jsx)("span", { className: "tx3 dk", children: L('4.9 ★ · 1,204 deliveries', '4.9 ★ · 已送 1,204 单') })] }), (0, jsx_runtime_1.jsx)("i", { className: "rail" }), (0, jsx_runtime_1.jsx)("i", { ref: railf, className: "railf" }), STEPS.map((s, i) => (0, jsx_runtime_1.jsxs)("div", { className: "stp1", style: { left: 10 + i * (100 / 3) }, children: [(0, jsx_runtime_1.jsx)("i", { ref: el => { dots.current[i] = el; } }), (0, jsx_runtime_1.jsx)("span", { ref: el => { labs.current[i] = el; }, children: L(...s.n) })] }, i))] }));
}
const buildDeliveryTrack = (s) => (0, w7_1.mount)(s, W, H, 'dl00 dm00', DeliveryTrack);
exports.buildDeliveryTrack = buildDeliveryTrack;
builders.buildDeliveryTrack = exports.buildDeliveryTrack;
}
// @card buildServingsScaler
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildServingsScaler = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 000·22 Servings Scaler 份量换算 — Data. A recipe that rescales itself. Choose how many people it's for and every
   amount is worked out again and rolls to its new value, the ones that grow rolling up and the ones that shrink
   rolling down. Amounts stay in sensible units: grams rounded to fives, eggs to halves, spoons in quarters. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const OPTS = [1, 2, 4, 6], CHX = (i) => 84 + i * 14.5, CHY = 10;
const ING = [
    { n: ['Flour', '面粉'], per2: 200, kind: 'g' }, { n: ['Milk', '牛奶'], per2: 300, kind: 'ml' }, { n: ['Eggs', '鸡蛋'], per2: 2, kind: 'egg' },
    { n: ['Butter', '黄油'], per2: 30, kind: 'g' }, { n: ['Sugar', '糖'], per2: 1.5, kind: 'tbsp' }, { n: ['Baking powder', '泡打粉'], per2: 0.75, kind: 'tbsp' },
];
const FR = { 0: '', 0.25: '¼', 0.5: '½', 0.75: '¾' };
const fmt = (v, kind) => {
    if (kind === 'g' || kind === 'ml')
        return `${Math.max(5, Math.round(v / 5) * 5)} ${kind === 'g' ? L('g', '克') : L('ml', '毫升')}`;
    const step = kind === 'egg' ? 0.5 : 0.25, q = Math.max(step, Math.round(v / step) * step), w = Math.floor(q), fr = FR[+(q - w).toFixed(2)];
    const num = `${w || (fr ? '' : '0')}${fr}`;
    return kind === 'egg' ? L(`${num} ${q > 1 ? 'eggs' : 'egg'}`, `${num} 个`) : L(`${num} tbsp`, `${num} 汤匙`);
};
W7.css(`
.sv00 .hd4 { position: absolute; left: 10px; top: 8px; display: grid; gap: 1.5px; }
.sv00 .sch { position: absolute; top: ${CHY}px; width: 13px; height: 13px; border-radius: 50%; text-align: center; line-height: 13px; font-size: 6px; font-weight: 600; color: #b8b8b8;
  box-shadow: inset 0 0 0 .7px #3a3a3a; will-change: transform; }
.sv00 .sch.on { background: #ececec; color: #151515; box-shadow: none; }
.sv00 .ppl { position: absolute; left: 84px; top: 26px; }
.sv00 .ing { position: absolute; left: 10px; right: 10px; height: 13px; display: flex; align-items: center; box-shadow: inset 0 -.5px 0 #262626; }
.sv00 .ing .am { margin-left: auto; display: grid; justify-items: end; font-size: 6.4px; font-weight: 600; color: #ececec; font-variant-numeric: tabular-nums; }
`);
function ServingsScaler({ c }) {
    (0, w7_1.useLang)();
    const chips = (0, react_1.useRef)([]), ams = (0, react_1.useRef)([]), ppl = (0, react_1.useRef)(null);
    (0, w7_1.useEngine)(c, () => {
        let n = 2, prev = 2;
        const pop = OPTS.map(() => (0, dim_1.spring)(1, [480, 16]));
        const shown = ING.map(() => '');
        c.h.up = (q) => {
            const i = OPTS.findIndex((_, k) => Math.hypot(q.x - (CHX(k) + 6.5), q.y - (CHY + 6.5)) < 9);
            if (i >= 0 && OPTS[i] !== n) {
                prev = n;
                n = OPTS[i];
                pop[i].snap(0.8);
                pop[i].set(1);
            }
        };
        c.frame = dt => {
            pop.forEach((p, i) => { p.step(dt); const el = chips.current[i]; if (el) {
                el.style.transform = `scale(${(0, dim_1.f)(p.x, 3)})`;
                el.classList.toggle('on', OPTS[i] === n);
            } });
            ING.forEach((g, i) => {
                const t = fmt(g.per2 * n / 2, g.kind), el = ams.current[i];
                if (el && t !== shown[i]) {
                    const first = !shown[i];
                    shown[i] = t;
                    if (first)
                        W7.setText(el, t);
                    else
                        W7.roll(el, t, n > prev ? 1 : -1);
                }
            });
            const p = L(n === 1 ? 'for 1 person' : `for ${n} people`, `${n} 人份`);
            if (ppl.current && ppl.current.textContent !== p)
                ppl.current.textContent = p;
        };
        c.demo(async (g) => {
            const at = (i) => [CHX(i) + 6.5, CHY + 6.5];
            await g.wait(1300);
            for (const i of [2, 3, 0, 1]) {
                await g.tap(...at(i));
                await g.wait(1500);
            }
            await g.to(W * 0.5, H - 3, 600);
            await g.wait(400);
        });
    });
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsxs)("div", { className: "hd4", children: [(0, jsx_runtime_1.jsx)("span", { className: "tx1", style: { fontSize: 8 }, children: L('Pancakes', '松饼') }), (0, jsx_runtime_1.jsx)("span", { className: "tx3", children: L('15 min · easy', '15 分钟 · 简单') })] }), OPTS.map((o, i) => (0, jsx_runtime_1.jsx)("div", { ref: el => { chips.current[i] = el; }, className: "sch", style: { left: CHX(i) }, children: o }, o)), (0, jsx_runtime_1.jsx)("span", { ref: ppl, className: "ppl tx3" }), ING.map((g, i) => (0, jsx_runtime_1.jsxs)("div", { className: "ing", style: { top: 38 + i * 13.5 }, children: [(0, jsx_runtime_1.jsx)("span", { className: "tx2", children: L(...g.n) }), (0, jsx_runtime_1.jsx)("span", { ref: el => { ams.current[i] = el; }, className: "am" })] }, i))] }));
}
const buildServingsScaler = (s) => (0, w7_1.mount)(s, W, H, 'sv00 dm00', ServingsScaler);
exports.buildServingsScaler = buildServingsScaler;
builders.buildServingsScaler = exports.buildServingsScaler;
}
// @card buildFunnel
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildFunnel = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 000·23 Funnel 转化漏斗 — Data. Visits narrowing to paying customers, as centred bars. Move over a stage: it
   brightens, the others step back, the people lost before it fall away from the bar's edges as little dots, and a
   line says how many and what share. Switch between 7 and 30 days and the bars re-size one after another while
   the numbers roll. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const CXM = 75, MAXW = 128, Y0 = 26, RH = 17, BH = 13;
const ST = [['Visits', '访问'], ['Sign-ups', '注册'], ['Trials', '试用'], ['Paid', '付费']];
const DATA = [[12400, 3100, 1240, 410], [48900, 13700, 5900, 2210]];
const SEG = { x: 98, y: 7, w: 44, h: 11 };
const DOTS = 10;
W7.css(`
.fn00 .fb { position: absolute; left: 0; top: 0; height: ${BH}px; border-radius: 3px; background: linear-gradient(180deg, #e6e6e6, #bcbcbc); will-change: transform, width, filter; }
.fn00 .fl1 { position: absolute; left: 10px; height: ${BH}px; display: flex; align-items: center; pointer-events: none; mix-blend-mode: difference; }
.fn00 .fv { position: absolute; right: 10px; height: ${BH}px; display: grid; align-items: center; justify-items: end; font-size: 6px; font-weight: 700; color: #f0f0f0; font-variant-numeric: tabular-nums; mix-blend-mode: difference; }
.fn00 .sg { position: absolute; left: ${SEG.x}px; top: ${SEG.y}px; width: ${SEG.w}px; height: ${SEG.h}px; border-radius: 5.5px; box-shadow: inset 0 0 0 .7px #3a3a3a; display: flex; }
.fn00 .sg span { flex: 1; text-align: center; font-size: 5.2px; line-height: ${SEG.h}px; color: #9a9a9a; border-radius: 5.5px; }
.fn00 .sg span.on { background: #ececec; color: #151515; }
.fn00 .drp { position: absolute; left: 0; top: 0; width: 2px; height: 2px; border-radius: 50%; background: #bdbdbd; will-change: transform, opacity; }
.fn00 .note { position: absolute; left: 10px; top: 100px; }
`);
function Funnel({ c }) {
    (0, w7_1.useLang)();
    const bars = (0, react_1.useRef)([]), vals = (0, react_1.useRef)([]), segs = (0, react_1.useRef)([]);
    const drops = (0, react_1.useRef)([]), note = (0, react_1.useRef)(null);
    (0, w7_1.useEngine)(c, () => {
        let per = 0, hover = -1, due = [];
        const w = DATA[0].map(v => (0, dim_1.spring)(0, [200, 20]));
        const dim = ST.map(() => (0, dim_1.spring)(0, [260, 26]));
        const shown = ST.map(() => '');
        const widths = (p) => DATA[p].map(v => Math.max(14, MAXW * Math.sqrt(v / DATA[p][0])));
        const go = (p) => { per = p; due = ST.map((_, i) => c.now + i * 0.07); };
        go(0);
        const look = (q) => { const i = Math.floor((q.y - Y0 + 1) / RH); hover = i >= 0 && i < ST.length && q.y < Y0 + ST.length * RH ? i : -1; };
        c.h.hover = look;
        c.h.move = look;
        c.h.leave = () => { hover = -1; };
        c.h.up = (q) => { if (q.y > SEG.y - 3 && q.y < SEG.y + SEG.h + 3 && q.x > SEG.x && q.x < SEG.x + SEG.w)
            go(q.x < SEG.x + SEG.w / 2 ? 0 : 1);
        else
            look(q); };
        c.frame = dt => {
            const tw = widths(per);
            due.forEach((d, i) => { if (d && c.now >= d) {
                w[i].set(tw[i]);
                due[i] = 0;
            } });
            ST.forEach((_, i) => {
                w[i].step(dt);
                dim[i].set(hover >= 0 && hover !== i ? 1 : 0);
                dim[i].step(dt);
                const el = bars.current[i];
                if (el) {
                    el.style.transform = `translate(${(0, dim_1.f)(CXM - w[i].x / 2)}px, ${(0, dim_1.f)(Y0 + i * RH)}px)`;
                    el.style.width = `${(0, dim_1.f)(Math.max(0, w[i].x))}px`;
                    el.style.filter = `brightness(${(0, dim_1.f)(1 - dim[i].x * 0.5 + (hover === i ? 0.08 : 0), 3)})`;
                }
                const v = DATA[per][i].toLocaleString('en-US'), ve = vals.current[i];
                if (ve && v !== shown[i]) {
                    const up = !!shown[i] && per === 1;
                    const first = !shown[i];
                    shown[i] = v;
                    if (first)
                        W7.setText(ve, v);
                    else
                        W7.roll(ve, v, up ? 1 : -1);
                }
            });
            segs.current.forEach((s, i) => s?.classList.toggle('on', i === per));
            // the people lost before the hovered stage fall away from its edges
            drops.current.forEach((d, k) => {
                if (!d)
                    return;
                if (hover < 1) {
                    d.style.opacity = '0';
                    return;
                }
                const ph = ((c.now * 0.9 + k / DOTS) % 1), side = k % 2 ? 1 : -1;
                const x = CXM + side * (w[hover].x / 2 + 3 + ((k * 7) % 11) * 0.8 * (w[hover - 1].x - w[hover].x) / MAXW * 4);
                d.style.opacity = (0, dim_1.f)((1 - ph) * 0.9, 3);
                d.style.transform = `translate(${(0, dim_1.f)(x)}px, ${(0, dim_1.f)(Y0 + hover * RH - 4 + ph * 14)}px)`;
            });
            const n = hover >= 1 ? DATA[per][hover - 1] - DATA[per][hover] : 0;
            const t = hover >= 1 ? L(`${n.toLocaleString('en-US')} left before ${ST[hover][0].toLowerCase()} · −${Math.round(n / DATA[per][hover - 1] * 100)}%`, `${ST[hover][1]}前流失 ${n.toLocaleString('en-US')} · −${Math.round(n / DATA[per][hover - 1] * 100)}%`)
                : hover === 0 ? L('Everyone who came', '所有来访者') : L(`${((DATA[per][3] / DATA[per][0]) * 100).toFixed(1)}% of visits end up paying`, `${((DATA[per][3] / DATA[per][0]) * 100).toFixed(1)}% 的访问最终付费`);
            if (note.current && note.current.textContent !== t)
                note.current.textContent = t;
        };
        c.demo(async (g) => {
            go(0);
            await g.wait(1300);
            for (let i = 0; i < 4; i++) {
                await g.to(CXM + 10, Y0 + i * RH + BH / 2, 500);
                await g.wait(900);
            }
            await g.tap(SEG.x + SEG.w * 0.75, SEG.y + SEG.h / 2);
            await g.wait(1200);
            await g.to(CXM - 10, Y0 + 2 * RH + BH / 2, 600);
            await g.wait(1300);
            await g.tap(SEG.x + SEG.w * 0.25, SEG.y + SEG.h / 2);
            await g.wait(1000);
            await g.to(W * 0.5, H + 6, 600);
            await g.wait(500);
        });
    });
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("div", { style: { position: 'absolute', left: 10, top: 7, display: 'grid', gap: 1.5 }, children: (0, jsx_runtime_1.jsx)("span", { className: "tx1", children: L('Conversion', '转化') }) }), (0, jsx_runtime_1.jsx)("div", { className: "sg", children: [L('7 days', '7 天'), L('30 days', '30 天')].map((t, i) => (0, jsx_runtime_1.jsx)("span", { ref: el => { segs.current[i] = el; }, children: t }, i)) }), ST.map((s, i) => ((0, jsx_runtime_1.jsxs)(react_1.default.Fragment, { children: [(0, jsx_runtime_1.jsx)("div", { ref: el => { bars.current[i] = el; }, className: "fb" }), (0, jsx_runtime_1.jsx)("span", { className: "fl1 tx2", style: { top: Y0 + i * RH, color: '#f0f0f0' }, children: L(...s) }), (0, jsx_runtime_1.jsx)("span", { ref: el => { vals.current[i] = el; }, className: "fv", style: { top: Y0 + i * RH } })] }, i))), Array.from({ length: DOTS }, (_, k) => (0, jsx_runtime_1.jsx)("i", { ref: el => { drops.current[k] = el; }, className: "drp", style: { opacity: 0 } }, k)), (0, jsx_runtime_1.jsx)("span", { ref: note, className: "note tx2" })] }));
}
const buildFunnel = (s) => (0, w7_1.mount)(s, W, H, 'fn00 dm00', Funnel);
exports.buildFunnel = buildFunnel;
builders.buildFunnel = exports.buildFunnel;
}
// @card buildFareCalendar
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildFareCalendar = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 000·24 Fare Calendar 低价日历 — Data. A month of flight prices, one under each date; the cheapest days glow.
   Tap a departure day, then a return day: a band stretches between them on a spring and the round-trip total adds
   up below. A third tap starts a new trip. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const GX = 10, GY = 24, CW = 18.6, CH = 15.6, FIRST = 1, DAYS = 31; // Dec 2026 starts on a Tuesday (column 1, Mon first)
const PRICE = Array.from({ length: DAYS }, (_, i) => {
    const dow = (FIRST + i) % 7, h = Math.sin(i * 7.31 + 2) * 1000;
    const r = h - Math.floor(h);
    return Math.round((620 + r * 520 + (dow >= 4 ? 260 : 0) + (i > 17 && i < 26 ? 340 : 0)) / 10) * 10;
});
const CHEAP = new Set([...PRICE.keys()].sort((a, b) => PRICE[a] - PRICE[b]).slice(0, 5));
const cell = (d) => { const k = d + FIRST; return { x: GX + (k % 7) * CW, y: GY + Math.floor(k / 7) * CH }; };
const DOW_EN = 'MTWTFSS', DOW_ZH = '一二三四五六日';
W7.css(`
.fc00 .mh { position: absolute; left: ${GX}px; top: 6px; }
.fc00 .wd { position: absolute; top: ${GY - 8}px; width: ${CW}px; text-align: center; font-size: 4.6px; color: #6a6a6a; }
.fc00 .dc { position: absolute; width: ${CW}px; height: ${CH}px; display: grid; justify-items: center; align-content: center; gap: 0; z-index: 2; }
.fc00 .dc b { font-size: 6px; font-weight: 600; color: #d8d8d8; line-height: 1.1; }
.fc00 .dc span { font-size: 4.6px; color: #6e6e6e; font-variant-numeric: tabular-nums; line-height: 1.1; }
.fc00 .dc.ch span { color: #f2f2f2; }
.fc00 .dc.ch::after { content: ''; position: absolute; right: 3px; top: 3px; width: 2px; height: 2px; border-radius: 50%; background: #f2f2f2; box-shadow: 0 0 3px #fff; }
.fc00 .dc.end b, .fc00 .dc.end span { color: #111; }
.fc00 .band { position: absolute; left: 0; top: 0; height: ${CH - 3}px; border-radius: 6px; background: rgba(255,255,255,.12); will-change: transform, width, opacity; }
.fc00 .ep { position: absolute; left: 0; top: 0; width: ${CW - 2}px; height: ${CH - 2}px; border-radius: 5px; background: #ececec; will-change: transform, opacity; }
.fc00 .sum { position: absolute; left: 10px; right: 10px; top: 106px; display: flex; justify-content: space-between; align-items: center; }
.fc00 .sum .tot { display: grid; justify-items: end; font-size: 7px; font-weight: 700; color: #f2f2f2; font-variant-numeric: tabular-nums; }
`);
function FareCalendar({ c }) {
    (0, w7_1.useLang)();
    const dcs = (0, react_1.useRef)([]), bands = (0, react_1.useRef)([]), eps = (0, react_1.useRef)([]);
    const route = (0, react_1.useRef)(null), tot = (0, react_1.useRef)(null);
    (0, w7_1.useEngine)(c, () => {
        let a = -1, b = -1, shown = '';
        const reach = (0, dim_1.spring)(0, [160, 20]); // how far the band has grown from departure to return (0–1)
        const ep = [(0, dim_1.spring)(0, [420, 16]), (0, dim_1.spring)(0, [420, 16])];
        c.h.up = (q) => {
            const k = Math.floor((q.y - GY) / CH) * 7 + Math.floor((q.x - GX) / CW) - FIRST;
            if (q.x < GX || q.x > GX + 7 * CW || k < 0 || k >= DAYS)
                return;
            if (a < 0 || b >= 0 || k <= a) {
                a = k;
                b = -1;
                reach.snap(0);
                ep[0].snap(0.5);
                ep[0].set(1);
                ep[1].set(0);
            }
            else {
                b = k;
                reach.set(1);
                ep[1].snap(0.5);
                ep[1].set(1);
            }
        };
        c.frame = dt => {
            reach.step(dt);
            ep.forEach(s => s.step(dt));
            // the band: one piece per calendar row between the two days
            const end = b >= 0 ? a + (b - a) * (0, dim_1.clamp)(reach.x, 0, 1) : a;
            for (let r = 0; r < 5; r++) {
                const el = bands.current[r];
                if (!el)
                    continue;
                if (a < 0 || b < 0) {
                    el.style.opacity = '0';
                    continue;
                }
                const r0 = Math.floor((a + FIRST) / 7), r1 = Math.floor((end + FIRST) / 7);
                if (r < r0 || r > r1) {
                    el.style.opacity = '0';
                    continue;
                }
                const c0 = r === r0 ? (a + FIRST) % 7 : 0, c1 = r === r1 ? (end + FIRST) - r * 7 : 6;
                el.style.opacity = '1';
                el.style.transform = `translate(${(0, dim_1.f)(GX + c0 * CW + 1)}px, ${(0, dim_1.f)(GY + r * CH + 1.5)}px)`;
                el.style.width = `${(0, dim_1.f)(Math.max(0, (c1 - c0) * CW + CW - 2))}px`;
            }
            [a, b].forEach((d, i) => {
                const el = eps.current[i];
                if (!el)
                    return;
                if (d < 0) {
                    el.style.opacity = '0';
                    return;
                }
                const p = cell(d);
                el.style.opacity = '1';
                el.style.transform = `translate(${(0, dim_1.f)(p.x + 1)}px, ${(0, dim_1.f)(p.y + 1)}px) scale(${(0, dim_1.f)(ep[i].x, 3)})`;
            });
            dcs.current.forEach((el, d) => el?.classList.toggle('end', d === a || d === b));
            const fmt = (d) => L(`${d + 1} Dec`, `12月${d + 1}日`);
            const rt = a < 0 ? L('Pick a departure day', '选择出发日期') : b < 0 ? L(`${fmt(a)} → pick a return`, `${fmt(a)} → 选择返程`) : `${fmt(a)} → ${fmt(b)}`;
            if (route.current && route.current.textContent !== rt)
                route.current.textContent = rt;
            const t = a >= 0 && b >= 0 ? `¥${(PRICE[a] + PRICE[b]).toLocaleString('en-US')}` : a >= 0 ? `¥${PRICE[a].toLocaleString('en-US')}` : '';
            if (tot.current && t !== shown) {
                shown = t;
                W7.roll(tot.current, t, 1);
            }
        };
        c.demo(async (g) => {
            a = -1;
            b = -1;
            const at = (d) => { const p = cell(d); return [p.x + CW / 2, p.y + CH / 2]; };
            await g.wait(1200);
            await g.tap(...at(4));
            await g.wait(800);
            await g.tap(...at(11));
            await g.wait(2000);
            await g.tap(...at(18));
            await g.wait(700);
            await g.tap(...at(27));
            await g.wait(2000);
            await g.to(W * 0.5, H + 6, 600);
            await g.wait(500);
        });
    });
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("span", { className: "mh tx1", children: L('December 2026 · Lisbon → Kyoto', '2026年12月 · 里斯本 → 京都') }), Array.from(DOW_EN).map((d, i) => (0, jsx_runtime_1.jsx)("span", { className: "wd", style: { left: GX + i * CW }, children: L(d, DOW_ZH[i]) }, i)), [0, 1, 2, 3, 4].map(r => (0, jsx_runtime_1.jsx)("i", { ref: el => { bands.current[r] = el; }, className: "band", style: { opacity: 0 } }, r)), [0, 1].map(i => (0, jsx_runtime_1.jsx)("i", { ref: el => { eps.current[i] = el; }, className: "ep", style: { opacity: 0 } }, i)), PRICE.map((p, d) => { const q = cell(d); return (0, jsx_runtime_1.jsxs)("div", { ref: el => { dcs.current[d] = el; }, className: `dc${CHEAP.has(d) ? ' ch' : ''}`, style: { left: q.x, top: q.y }, children: [(0, jsx_runtime_1.jsx)("b", { children: d + 1 }), (0, jsx_runtime_1.jsx)("span", { children: p })] }, d); }), (0, jsx_runtime_1.jsxs)("div", { className: "sum", children: [(0, jsx_runtime_1.jsx)("span", { ref: route, className: "tx2" }), (0, jsx_runtime_1.jsx)("span", { ref: tot, className: "tot" })] })] }));
}
const buildFareCalendar = (s) => (0, w7_1.mount)(s, W, H, 'fc00 dm00', FareCalendar);
exports.buildFareCalendar = buildFareCalendar;
builders.buildFareCalendar = exports.buildFareCalendar;
}
// @card buildBeforeAfter
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildBeforeAfter = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 11·25 Before / After 前后对比 — Media. One black-and-white photo, flat and misty before its edit, deep and clear after, on either side of a divider. Drag the
   divider (or tap anywhere) and it glides there; the original is revealed on its left, the edit on its right. Each
   label fades as the divider closes in on it, so it never sits on the line. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const photo_1 = require("../kit/photo");
const W = 150, H = 122;
const X0 = 8, Y0 = 8, IW = 134, IH = 106;
/** the block's photograph, cropped to the frame */
const Shot = ({ p }) => ((0, jsx_runtime_1.jsx)("svg", { width: IW, height: IH, viewBox: `0 0 ${photo_1.PW} ${photo_1.PH}`, preserveAspectRatio: "xMidYMid slice", children: (0, jsx_runtime_1.jsx)(photo_1.Photo, { p: p }) }));
W7.css(`
.ba00 .ph1 { position: absolute; left: ${X0}px; top: ${Y0}px; width: ${IW}px; height: ${IH}px; border-radius: 7px; overflow: hidden; }
.ba00 .bf { position: absolute; inset: 0; filter: contrast(.42) brightness(1.16) blur(.25px);   /* the flat, misty original */ will-change: clip-path; }
.ba00 .dv1 { position: absolute; top: 0; bottom: 0; left: 0; width: 1.2px; margin-left: -.6px; background: #fff; box-shadow: 0 0 4px rgba(0,0,0,.5); will-change: transform; }
.ba00 .kn1 { position: absolute; left: 0; top: ${IH / 2 - 9}px; width: 18px; height: 18px; margin-left: -9px; border-radius: 50%; background: #fff; color: #222; display: flex; align-items: center; justify-content: center; gap: 0;
  box-shadow: 0 2px 6px rgba(0,0,0,.5); will-change: transform; }
.ba00 .tg1 { position: absolute; top: 6px; height: 11px; padding: 0 5px; border-radius: 5.5px; background: rgba(0,0,0,.45); color: #fff; font-size: 5.4px; line-height: 11px; letter-spacing: .3px; will-change: opacity; backdrop-filter: blur(2px); }
`);
function BeforeAfter({ c }) {
    (0, w7_1.useLang)();
    const bf = (0, react_1.useRef)(null), dv = (0, react_1.useRef)(null), kn = (0, react_1.useRef)(null), tb = (0, react_1.useRef)(null), ta = (0, react_1.useRef)(null);
    (0, w7_1.useEngine)(c, () => {
        const x = (0, dim_1.spring)(IW * 0.5, [260, 24]), press = (0, dim_1.spring)(1, [420, 18]);
        let grab = false;
        const set = (q) => x.set((0, dim_1.clamp)(q.x - X0, 0, IW));
        c.h.down = (q) => { if (q.y > Y0 && q.y < Y0 + IH) {
            grab = true;
            set(q);
            press.set(1.15);
        } };
        c.h.move = (q) => { if (grab)
            set(q); };
        c.h.up = () => { grab = false; press.set(1); };
        c.frame = dt => {
            x.step(dt);
            press.step(dt);
            if (bf.current)
                bf.current.style.clipPath = `inset(0 ${(0, dim_1.f)(IW - x.x)}px 0 0)`;
            if (dv.current)
                dv.current.style.transform = `translateX(${(0, dim_1.f)(x.x)}px)`;
            if (kn.current)
                kn.current.style.transform = `translateX(${(0, dim_1.f)(x.x)}px) scale(${(0, dim_1.f)(press.x, 3)})`;
            if (tb.current)
                tb.current.style.opacity = (0, dim_1.f)((0, dim_1.clamp)((x.x - 34) / 18, 0, 1), 3);
            if (ta.current)
                ta.current.style.opacity = (0, dim_1.f)((0, dim_1.clamp)((IW - x.x - 40) / 18, 0, 1), 3);
        };
        c.demo(async (g) => {
            x.set(IW * 0.5);
            await g.wait(1000);
            await g.to(X0 + IW * 0.5, Y0 + IH / 2, 500);
            await g.down();
            await g.drag([[X0 + IW * 0.15, Y0 + IH / 2 + 2]], 900);
            await g.wait(400);
            await g.drag([[X0 + IW * 0.88, Y0 + IH / 2 - 2]], 1400);
            await g.wait(400);
            await g.drag([[X0 + IW * 0.55, Y0 + IH / 2]], 800);
            await g.up();
            await g.wait(800);
            await g.tap(X0 + IW * 0.3, Y0 + IH * 0.7);
            await g.wait(1200);
            await g.to(W * 0.5, H + 6, 600);
            await g.wait(500);
        });
    });
    return ((0, jsx_runtime_1.jsxs)("div", { className: "ph1", children: [(0, jsx_runtime_1.jsx)(Shot, { p: "ba00a" }), (0, jsx_runtime_1.jsx)("div", { ref: bf, className: "bf", children: (0, jsx_runtime_1.jsx)(Shot, { p: "ba00b" }) }), (0, jsx_runtime_1.jsx)("span", { ref: tb, className: "tg1", style: { left: 6 }, children: L('Before', '原图') }), (0, jsx_runtime_1.jsx)("span", { ref: ta, className: "tg1", style: { right: 6 }, children: L('After', '修图后') }), (0, jsx_runtime_1.jsx)("i", { ref: dv, className: "dv1" }), (0, jsx_runtime_1.jsxs)("div", { ref: kn, className: "kn1", children: [(0, jsx_runtime_1.jsx)("span", { style: { display: 'flex' }, dangerouslySetInnerHTML: { __html: icon('chevL', 6, { sw: 2.6 }) } }), (0, jsx_runtime_1.jsx)("span", { style: { display: 'flex' }, dangerouslySetInnerHTML: { __html: icon('chevR', 6, { sw: 2.6 }) } })] })] }));
}
const buildBeforeAfter = (s) => (0, w7_1.mount)(s, W, H, 'ba00 dm00', BeforeAfter);
exports.buildBeforeAfter = buildBeforeAfter;
builders.buildBeforeAfter = exports.buildBeforeAfter;
}
// @card buildKaraokeLyrics
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildKaraokeLyrics = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 000·26 Karaoke Lyrics 逐字歌词 — Media. Lyrics that follow the song. The current line is large and fills with light
   word by word (character by character in Chinese) as each is sung; when the line ends, the list glides up and the
   next one grows into its place. Tap any line to jump the song there. (The lyrics are written for this card.) */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const LINE_S = 2.6, LY = 58, LG = 15;
const EN = ['Morning light on the window', 'Coffee steam and a quiet street', 'Every step I take is slower', 'Every word you say is sweet', 'Hold the door, the day is waiting', 'We have nowhere else to be'];
const ZH = ['晨光落在窗台上', '咖啡的热气飘过安静的街', '我的脚步慢了下来', '你说的每句话都很甜', '扶住门，这一天在等我们', '我们哪儿也不用去'];
const TOTAL = EN.length * LINE_S;
const toks = (i) => (LANG === 'zh' ? Array.from(ZH[i]) : EN[i].split(' ').map((w, k, a) => (k < a.length - 1 ? w + ' ' : w)));
W7.css(`
.kl00 .art { position: absolute; left: 10px; top: 8px; width: 18px; height: 18px; border-radius: 4px; background: linear-gradient(135deg, #d5d5d5, #8e8e8e 60%, #5d5d5d); }
.kl00 .song { position: absolute; left: 33px; top: 8px; display: grid; gap: 1.5px; }
.kl00 .lyr { position: absolute; left: 0; right: 0; top: 30px; height: 64px; overflow: hidden;
  -webkit-mask-image: linear-gradient(180deg, transparent, #000 25%, #000 75%, transparent); mask-image: linear-gradient(180deg, transparent, #000 25%, #000 75%, transparent); }
.kl00 .ly { position: absolute; left: 10px; right: 10px; top: 0; white-space: nowrap; transform-origin: 0 50%; will-change: transform, opacity; font-weight: 700; font-size: 7px; }
.kl00 .ly s { text-decoration: none; color: transparent; -webkit-background-clip: text; background-clip: text;
  background-image: linear-gradient(90deg, #fff 0 50%, #555 50% 100%); background-size: 200% 100%; background-position: 100% 0; }
.kl00 .pb { position: absolute; left: 10px; right: 10px; top: 104px; height: 1.6px; border-radius: 1px; background: #2e2e2e; }
.kl00 .pf { position: absolute; left: 0; top: 0; bottom: 0; border-radius: 1px; background: #ececec; will-change: width; }
.kl00 .tm1 { position: absolute; top: 109px; font-size: 4.8px; color: #7a7a7a; font-variant-numeric: tabular-nums; }
`);
function KaraokeLyrics({ c }) {
    (0, w7_1.useLang)();
    const lines = (0, react_1.useRef)([]), pf = (0, react_1.useRef)(null), tm = (0, react_1.useRef)(null);
    const words = (0, react_1.useRef)(EN.map(() => []));
    (0, w7_1.useEngine)(c, () => {
        let t = 0, last = c.now;
        const scroll = (0, dim_1.spring)(0, [170, 22]);
        c.h.up = (q) => {
            if (q.y < 30 || q.y > 94)
                return;
            const cur = Math.floor(t / LINE_S), i = (0, dim_1.clamp)(cur + Math.round((q.y - (LY - 4)) / LG), 0, EN.length - 1);
            t = i * LINE_S + 0.01; // jump the song to that line
        };
        c.frame = () => {
            const dt = Math.min(0.05, c.now - last);
            last = c.now;
            t = (t + dt) % TOTAL;
            const cur = Math.floor(t / LINE_S), u = (t - cur * LINE_S) / (LINE_S * 0.86);
            scroll.set(cur);
            scroll.step(dt);
            lines.current.forEach((el, i) => {
                if (!el)
                    return;
                let d = i - scroll.x;
                if (d < -2.5)
                    d += EN.length; // it loops: the first lines come round again below
                const near = (0, dim_1.clamp)(1 - Math.abs(d), 0, 1);
                el.style.transform = `translateY(${(0, dim_1.f)(LY - 30 + d * LG - 5)}px) scale(${(0, dim_1.f)(0.78 + 0.22 * near, 4)})`;
                el.style.opacity = (0, dim_1.f)((0, dim_1.clamp)(1 - Math.abs(d) * 0.38, 0, 1), 3);
                const ws = words.current[i], n = ws.filter(Boolean).length;
                ws.forEach((w, k) => {
                    if (!w)
                        return;
                    const p = i < cur ? 1 : i > cur ? 0 : (0, dim_1.clamp)(u * n - k, 0, 1); // each word fills in its turn
                    w.style.backgroundPosition = `${(0, dim_1.f)(100 - p * 50, 2)}% 0`;
                });
            });
            if (pf.current)
                pf.current.style.width = `${(0, dim_1.f)(t / TOTAL * 100, 2)}%`;
            const s = Math.floor(36 + t), tt = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
            if (tm.current && tm.current.textContent !== tt)
                tm.current.textContent = tt;
        };
        c.demo(async (g) => {
            await g.wait(6000);
            await g.tap(70, LY + LG);
            await g.wait(4000); // the next line
            await g.tap(70, LY - LG);
            await g.wait(5000);
            await g.to(W * 0.5, H + 6, 600);
            await g.wait(600);
        });
    });
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("i", { className: "art" }), (0, jsx_runtime_1.jsxs)("div", { className: "song", children: [(0, jsx_runtime_1.jsx)("span", { className: "tx1", children: L('Morning Light', '晨光') }), (0, jsx_runtime_1.jsx)("span", { className: "tx3", children: "Lumen" })] }), (0, jsx_runtime_1.jsx)("div", { className: "lyr", children: EN.map((_, i) => (0, jsx_runtime_1.jsx)("div", { ref: el => { lines.current[i] = el; }, className: "ly", children: toks(i).map((w, k) => (0, jsx_runtime_1.jsx)("s", { ref: el => { words.current[i][k] = el; }, children: w }, k)) }, i)) }), (0, jsx_runtime_1.jsx)("div", { className: "pb", children: (0, jsx_runtime_1.jsx)("i", { ref: pf, className: "pf" }) }), (0, jsx_runtime_1.jsx)("span", { ref: tm, className: "tm1", style: { left: 10 } }), (0, jsx_runtime_1.jsx)("span", { className: "tm1", style: { right: 10 }, children: "0:52" })] }));
}
const buildKaraokeLyrics = (s) => (0, w7_1.mount)(s, W, H, 'kl00 dm00', KaraokeLyrics);
exports.buildKaraokeLyrics = buildKaraokeLyrics;
builders.buildKaraokeLyrics = exports.buildKaraokeLyrics;
}
// @card buildTranscriptSync
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildTranscriptSync = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 000·27 Transcript Sync 字幕同步 — Media. A podcast's transcript that follows the audio. A soft highlight glides
   from word to word as each is spoken (it travels, it doesn't jump), words already said are bright and the rest
   wait in grey. Tap any word and playback jumps there; the play button pauses and resumes. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const TX = 10, TY = 26, TW = 130;
const EN = [['Mia', 'I used to rush every morning. Now I make coffee slowly and let the light come in.'], ['Leo', 'It sounds like a small change, but it changes the whole day.']];
const ZH = [['Mia', '我以前每天早上都很赶。现在我慢慢煮咖啡，让光照进来。'], ['Leo', '听起来只是个小改变，却改变了一整天。']];
const tokens = () => (LANG === 'zh' ? ZH : EN).map(([who, s]) => ({ who, w: LANG === 'zh' ? Array.from(s) : s.split(' ').map(x => x + ' ') }));
const PER = () => (LANG === 'zh' ? 0.2 : 0.34);
W7.css(`
.ts00 .top1 { position: absolute; left: ${TX}px; right: 10px; top: 7px; display: flex; align-items: center; gap: 6px; }
.ts00 .pp { width: 14px; height: 14px; border-radius: 50%; background: #ececec; color: #151515; display: grid; place-items: center; flex: none; will-change: transform; }
.ts00 .txt { position: absolute; left: ${TX}px; top: ${TY}px; width: ${TW}px; font-size: 6.4px; line-height: 1.75; color: #6a6a6a; }
.ts00 .txt p { margin: 0 0 3px; }
.ts00 .txt b { color: #a8a8a8; font-weight: 600; margin-right: 3px; }
.ts00 .txt span { position: relative; z-index: 1; transition: none; }
.ts00 .txt span.said { color: #e8e8e8; }
.ts00 .hl { position: absolute; left: 0; top: 0; border-radius: 3px; background: rgba(255,255,255,.16); box-shadow: inset 0 -1.2px 0 #f2f2f2; will-change: transform, width, height; }
.ts00 .pb1 { position: absolute; left: 10px; right: 10px; top: 108px; height: 1.6px; border-radius: 1px; background: #2e2e2e; }
.ts00 .pf1 { position: absolute; left: 0; top: 0; bottom: 0; border-radius: 1px; background: #ececec; will-change: width; }
`);
function TranscriptSync({ c }) {
    (0, w7_1.useLang)();
    const words = (0, react_1.useRef)([]), hl = (0, react_1.useRef)(null), pf = (0, react_1.useRef)(null), pp = (0, react_1.useRef)(null);
    const tm = (0, react_1.useRef)(null), ico = (0, react_1.useRef)(null);
    (0, w7_1.useEngine)(c, () => {
        let t = 0, playing = true, last = c.now, cur = -1, lang = '';
        const hx = (0, dim_1.spring)(0, [320, 28]), hy = (0, dim_1.spring)(0, [320, 28]), hw = (0, dim_1.spring)(10, [320, 28]), hh = (0, dim_1.spring)(10, [320, 28]), press = (0, dim_1.spring)(1, [500, 18]);
        const count = () => words.current.filter(Boolean).length;
        c.h.up = (q) => {
            if (q.y < 22 && q.x < 30) {
                playing = !playing;
                press.snap(0.85);
                press.set(1);
                return;
            }
            const i = words.current.findIndex(w => { if (!w)
                return false; const x = TX + w.offsetLeft, y = TY + w.offsetTop; return q.x >= x && q.x <= x + w.offsetWidth && q.y >= y && q.y <= y + w.offsetHeight; });
            if (i >= 0)
                t = i * PER() + 0.001; // jump there
        };
        c.frame = () => {
            const dt = Math.min(0.05, c.now - last);
            last = c.now;
            if (LANG !== lang) {
                lang = LANG;
                t = 0;
                cur = -1;
            }
            const n = count(), total = n * PER() + 1.2;
            if (playing)
                t = (t + dt) % total;
            const i = Math.min(n - 1, Math.floor(t / PER()));
            if (i !== cur) {
                cur = i;
                words.current.forEach((w, k) => w?.classList.toggle('said', k <= i));
                const w = words.current[i];
                if (w) {
                    hx.set(w.offsetLeft - 1);
                    hy.set(w.offsetTop + 1);
                    hw.set(w.offsetWidth + (LANG === 'zh' ? 2 : -1));
                    hh.set(w.offsetHeight - 2);
                }
            }
            [hx, hy, hw, hh, press].forEach(s => s.step(dt));
            if (hl.current) {
                hl.current.style.transform = `translate(${(0, dim_1.f)(hx.x)}px, ${(0, dim_1.f)(hy.x)}px)`;
                hl.current.style.width = `${(0, dim_1.f)(Math.max(2, hw.x))}px`;
                hl.current.style.height = `${(0, dim_1.f)(hh.x)}px`;
            }
            if (pf.current)
                pf.current.style.width = `${(0, dim_1.f)((0, dim_1.clamp)(t / total, 0, 1) * 100, 2)}%`;
            if (pp.current)
                pp.current.style.transform = `scale(${(0, dim_1.f)(press.x, 3)})`;
            if (ico.current) {
                const k = playing ? 'pause' : 'play';
                if (ico.current.dataset.k !== k) {
                    ico.current.dataset.k = k;
                    ico.current.innerHTML = icon(k, 7, { sw: 2.4 });
                }
            }
            const s = Math.floor(754 + t), tt = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
            if (tm.current && tm.current.textContent !== tt)
                tm.current.textContent = tt;
        };
        c.demo(async (g) => {
            await g.wait(4200);
            const w = words.current[3];
            if (w) {
                await g.tap(TX + w.offsetLeft + w.offsetWidth / 2, TY + w.offsetTop + w.offsetHeight / 2);
            }
            await g.wait(2400);
            await g.tap(17, 14);
            await g.wait(1300);
            await g.tap(17, 14);
            await g.wait(2800); // pause, play
            await g.to(W * 0.5, H + 6, 600);
            await g.wait(600);
        });
    });
    const toks = tokens();
    let k = 0;
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsxs)("div", { className: "top1", children: [(0, jsx_runtime_1.jsx)("div", { ref: pp, className: "pp", children: (0, jsx_runtime_1.jsx)("span", { ref: ico, style: { display: 'flex' } }) }), (0, jsx_runtime_1.jsxs)("span", { style: { display: 'grid', gap: 1 }, children: [(0, jsx_runtime_1.jsx)("span", { className: "tx1", children: L('Slow Mornings · Ep. 42', '慢早晨 · 第 42 期') }), (0, jsx_runtime_1.jsx)("span", { ref: tm, className: "tx3" })] })] }), (0, jsx_runtime_1.jsxs)("div", { className: "txt", children: [(0, jsx_runtime_1.jsx)("i", { ref: hl, className: "hl" }), toks.map((p, j) => (0, jsx_runtime_1.jsxs)("p", { children: [(0, jsx_runtime_1.jsx)("b", { children: p.who }), p.w.map(w => { const id = k++; return (0, jsx_runtime_1.jsx)("span", { ref: el => { words.current[id] = el; }, children: w }, id); })] }, `${LANG}${j}`))] }), (0, jsx_runtime_1.jsx)("div", { className: "pb1", children: (0, jsx_runtime_1.jsx)("i", { ref: pf, className: "pf1" }) })] }));
}
const buildTranscriptSync = (s) => (0, w7_1.mount)(s, W, H, 'ts00 dm00', TranscriptSync);
exports.buildTranscriptSync = buildTranscriptSync;
builders.buildTranscriptSync = exports.buildTranscriptSync;
}
// @card buildChapterBar
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildChapterBar = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 000·28 Chapter Bar 章节进度 — Media. A video's progress bar divided into its chapters. Move along the bar: the
   chapter under you thickens and its title and start time float above it; the playhead's knob appears. Tap to
   jump. The chapter now playing names itself in the corner of the picture, and the slide behind the speaker
   changes with it. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const VX = 8, VY = 8, VW = 134, VH = 76, BX = 8, BW = 134, BY = 92, GAP = 1.6, DUR = 480;
const CH = [{ n: ['Why slow mornings', '为什么要慢'], len: 0.2 }, { n: ['Setting up', '准备工作'], len: 0.3 }, { n: ['The first cup', '第一杯咖啡'], len: 0.3 }, { n: ['Out the door', '出门'], len: 0.2 }];
const START = CH.map((_, i) => CH.slice(0, i).reduce((a, b) => a + b.len, 0));
const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
W7.css(`
.cb00 .vid { position: absolute; left: ${VX}px; top: ${VY}px; width: ${VW}px; height: ${VH}px; border-radius: 6px; overflow: hidden; background: linear-gradient(180deg, #232323, #151515); }
.cb00 .slide { position: absolute; left: 62px; top: 12px; width: 58px; height: 36px; border-radius: 3px; background: #2e2e2e; display: grid; align-content: center; justify-items: center; gap: 3px; }
.cb00 .slide b { font-size: 6px; color: #f0f0f0; font-weight: 700; white-space: nowrap; }
.cb00 .slide .sl1 { display: grid; place-items: center; }
.cb00 .who { position: absolute; left: 22px; bottom: 0; width: 30px; height: 44px; }
.cb00 .who i { position: absolute; left: 9px; top: 6px; width: 12px; height: 12px; border-radius: 50%; background: #5a5a5a; }
.cb00 .who s { position: absolute; left: 2px; top: 19px; width: 26px; height: 30px; border-radius: 12px 12px 0 0; background: #4a4a4a; text-decoration: none; }
.cb00 .cap1 { position: absolute; left: ${VX + 6}px; top: ${VY + 6}px; height: 11px; padding: 0 5px; border-radius: 3px; background: rgba(0,0,0,.55); color: #f2f2f2; font-size: 5.4px; line-height: 11px; display: grid; overflow: hidden; }
.cb00 .seg { position: absolute; top: ${BY}px; height: 3px; margin-top: -1.5px; border-radius: 1.5px; background: #3a3a3a; overflow: hidden; will-change: transform; transform-origin: 50% 50%; }
.cb00 .seg i { position: absolute; left: 0; top: 0; bottom: 0; background: #ececec; will-change: width; }
.cb00 .knb { position: absolute; left: 0; top: ${BY - 4}px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: #fff; box-shadow: 0 1px 3px rgba(0,0,0,.6); will-change: transform; }
.cb00 .ctip { position: absolute; left: 0; top: ${BY - 24}px; padding: 2px 5px; border-radius: 3.5px; background: #efefef; white-space: nowrap; display: grid; gap: 0; box-shadow: 0 3px 8px rgba(0,0,0,.6); will-change: transform, opacity; }
.cb00 .ctip b { font-size: 5.8px; color: #111; }
.cb00 .ctip span { font-size: 4.8px; color: #666; }
.cb00 .ctl { position: absolute; left: ${BX}px; right: 8px; top: ${BY + 8}px; display: flex; align-items: center; gap: 6px; color: #e0e0e0; }
`);
function ChapterBar({ c }) {
    (0, w7_1.useLang)();
    const segs = (0, react_1.useRef)([]), fills = (0, react_1.useRef)([]), knb = (0, react_1.useRef)(null), tip = (0, react_1.useRef)(null);
    const tb = (0, react_1.useRef)(null), ts = (0, react_1.useRef)(null), cap = (0, react_1.useRef)(null), slide = (0, react_1.useRef)(null), tm = (0, react_1.useRef)(null);
    (0, w7_1.useEngine)(c, () => {
        let t = 0.08, last = c.now, over = -1, ovx = 0, curCh = -1;
        const th = CH.map(() => (0, dim_1.spring)(1, [380, 22])), on = (0, dim_1.spring)(0, [280, 24]), tx = (0, dim_1.spring)(BX + 30, [320, 28]);
        const segX = (i) => BX + START[i] * BW + (i ? GAP / 2 : 0), segW = (i) => CH[i].len * BW - GAP;
        const look = (q) => {
            if (Math.abs(q.y - BY) > 9 || q.x < BX - 2 || q.x > BX + BW + 2) {
                over = -1;
                on.set(0);
                return;
            }
            const u = (0, dim_1.clamp)((q.x - BX) / BW, 0, 1);
            over = START.findIndex((s, i) => u >= s && u <= s + CH[i].len);
            ovx = q.x;
            on.set(1);
            tx.set(segX(over) + segW(over) / 2);
        };
        c.h.hover = look;
        c.h.move = look;
        c.h.leave = () => { over = -1; on.set(0); };
        c.h.up = (q) => { if (Math.abs(q.y - BY) < 9)
            t = (0, dim_1.clamp)((q.x - BX) / BW, 0, 0.999); };
        c.frame = () => {
            const dt = Math.min(0.05, c.now - last);
            last = c.now;
            t = (t + dt / 60) % 1; // a minute of the card is the whole talk
            CH.forEach((ch, i) => {
                th[i].set(over === i ? 2.2 : 1);
                th[i].step(dt);
                const el = segs.current[i];
                if (el) {
                    el.style.left = `${(0, dim_1.f)(segX(i))}px`;
                    el.style.width = `${(0, dim_1.f)(segW(i))}px`;
                    el.style.transform = `scaleY(${(0, dim_1.f)(th[i].x, 3)})`;
                }
                const fl = fills.current[i];
                if (fl)
                    fl.style.width = `${(0, dim_1.f)((0, dim_1.clamp)((t - START[i]) / ch.len, 0, 1) * 100, 2)}%`;
            });
            on.step(dt);
            tx.step(dt);
            if (knb.current)
                knb.current.style.transform = `translateX(${(0, dim_1.f)(BX + (over >= 0 ? (ovx - BX) : t * BW))}px) scale(${(0, dim_1.f)(0.5 + 0.5 * on.x, 3)})`;
            if (tip.current) {
                const w = tip.current.offsetWidth;
                tip.current.style.opacity = (0, dim_1.f)(on.x, 3);
                tip.current.style.transform = `translate(${(0, dim_1.f)((0, dim_1.clamp)(tx.x - w / 2, 4, W - 4 - w))}px, ${(0, dim_1.f)((1 - on.x) * 4)}px)`;
                if (over >= 0) {
                    const b = `${String(over + 1).padStart(2, '0')} · ${L(...CH[over].n)}`, s = mmss(START[over] * DUR);
                    if (tb.current && tb.current.textContent !== b)
                        tb.current.textContent = b;
                    if (ts.current && ts.current.textContent !== s)
                        ts.current.textContent = s;
                }
            }
            const ci = START.reduce((a, s, i) => (t >= s ? i : a), 0);
            const cl = `${String(ci + 1).padStart(2, '0')} · ${L(...CH[ci].n)}`;
            if (ci !== curCh || (cap.current && (cap.current.lastChild?.textContent ?? '') !== cl)) {
                if (cap.current)
                    W7.roll(cap.current, cl, ci > curCh ? 1 : -1);
                if (slide.current)
                    W7.roll(slide.current, L(...CH[ci].n), 1);
                curCh = ci;
            }
            const tt = `${mmss(t * DUR)} / ${mmss(DUR)}`;
            if (tm.current && tm.current.textContent !== tt)
                tm.current.textContent = tt;
        };
        c.demo(async (g) => {
            await g.wait(1200);
            await g.to(BX + 4, BY, 500);
            await g.path(u => [BX + 4 + u * (BW - 8), BY + Math.sin(u * 8) * 1.5], 3200, u => u);
            await g.wait(300);
            await g.to(segX(2) + segW(2) * 0.2, BY, 700);
            await g.wait(800);
            await g.tap(segX(2) + segW(2) * 0.05, BY);
            await g.wait(1600); // jump to chapter 3
            await g.to(W * 0.5, H + 6, 600);
            await g.wait(1200);
        });
    });
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsxs)("div", { className: "vid", children: [(0, jsx_runtime_1.jsxs)("div", { className: "slide", children: [(0, jsx_runtime_1.jsx)("b", { ref: slide, className: "sl1" }), (0, jsx_runtime_1.jsx)("span", { style: { display: 'flex', color: '#9a9a9a' }, dangerouslySetInnerHTML: { __html: icon('play', 8, { sw: 2 }) } })] }), (0, jsx_runtime_1.jsxs)("div", { className: "who", children: [(0, jsx_runtime_1.jsx)("i", {}), (0, jsx_runtime_1.jsx)("s", {})] })] }), (0, jsx_runtime_1.jsx)("div", { ref: cap, className: "cap1" }), CH.map((_, i) => (0, jsx_runtime_1.jsx)("div", { ref: el => { segs.current[i] = el; }, className: "seg", children: (0, jsx_runtime_1.jsx)("i", { ref: el => { fills.current[i] = el; } }) }, i)), (0, jsx_runtime_1.jsx)("i", { ref: knb, className: "knb" }), (0, jsx_runtime_1.jsxs)("div", { ref: tip, className: "ctip", style: { opacity: 0 }, children: [(0, jsx_runtime_1.jsx)("b", { ref: tb }), (0, jsx_runtime_1.jsx)("span", { ref: ts })] }), (0, jsx_runtime_1.jsxs)("div", { className: "ctl", children: [(0, jsx_runtime_1.jsx)("span", { style: { display: 'flex' }, dangerouslySetInnerHTML: { __html: icon('pause', 7, { sw: 2.4 }) } }), (0, jsx_runtime_1.jsx)("span", { ref: tm, className: "tx3" })] })] }));
}
const buildChapterBar = (s) => (0, w7_1.mount)(s, W, H, 'cb00 dm00', ChapterBar);
exports.buildChapterBar = buildChapterBar;
builders.buildChapterBar = exports.buildChapterBar;
}
// @card buildScrubPreview
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildScrubPreview = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 11·29 Scrub Preview 拖动预览 — Media. A timelapse of a day in a city. Move along the progress bar and a small
   frame from that moment rides above your pointer (dawn, noon, dusk or night, with its time), lagging a little
   behind like a card on a string and staying inside the edges. Tap to jump there; the video carries on from it. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const VX = 8, VY = 8, VW = 134, VH = 72, BX = 8, BW = 134, BY = 92, TW = 46, TH = 26;
const SKY = [46, 150, 200, 222, 150, 44, 14].map(v => [v, v, v]); // a day in greys: dawn → noon → night
const skyAt = (u) => { const p = u * (SKY.length - 1), i = Math.min(SKY.length - 2, Math.floor(p)), k = p - i; return SKY[i].map((v, j) => Math.round((0, dim_1.mix)(v, SKY[i + 1][j], k))); };
const FAR = [[0, 34, 10, 38], [11, 26, 8, 46], [20, 38, 12, 34], [34, 20, 7, 52], [44, 32, 12, 40], [58, 36, 9, 36], [70, 18, 6, 54], [78, 30, 12, 42], [94, 34, 10, 38], [106, 22, 8, 50], [116, 36, 10, 36], [127, 28, 7, 44]];
const BLD = [[4, 40, 18, 32], [24, 30, 14, 42], [40, 46, 20, 26], [62, 24, 16, 48], [80, 38, 22, 34], [104, 28, 14, 44], [120, 44, 14, 28]];
/** paint the city at day fraction u (0 = 5 am … 1 = 11 pm) */
function paint(r, u) {
    r.sky?.setAttribute('fill', `rgb(${skyAt(u).join(',')})`);
    const a = (0, dim_1.clamp)((u - 0.05) / 0.7, 0, 1) * Math.PI;
    r.sun?.setAttribute('cx', (0, dim_1.f)(10 + a / Math.PI * 114));
    r.sun?.setAttribute('cy', (0, dim_1.f)(60 - Math.sin(a) * 46));
    r.sun?.setAttribute('opacity', (0, dim_1.f)((0, dim_1.clamp)(Math.sin(a) * 3, 0, 1), 3));
    r.moon?.setAttribute('opacity', (0, dim_1.f)((0, dim_1.clamp)((u - 0.78) * 6, 0, 1), 3));
    r.win?.setAttribute('opacity', (0, dim_1.f)((0, dim_1.clamp)((u - 0.68) * 4, 0, 1) * 0.9 + 0.08, 3));
}
const City = ({ r }) => ((0, jsx_runtime_1.jsxs)("svg", { viewBox: "0 0 134 72", preserveAspectRatio: "xMidYMid slice", width: "100%", height: "100%", children: [(0, jsx_runtime_1.jsx)("rect", { ref: el => { r.sky = el; }, width: "134", height: "72" }), (0, jsx_runtime_1.jsx)("circle", { ref: el => { r.sun = el; }, r: "7", fill: "#fafafa" }), (0, jsx_runtime_1.jsx)("circle", { ref: el => { r.moon = el; }, cx: "104", cy: "16", r: "5", fill: "#e8e8e8" }), (0, jsx_runtime_1.jsx)("defs", { children: (0, jsx_runtime_1.jsxs)("linearGradient", { id: "sr00h", x1: "0", y1: "0", x2: "0", y2: "1", children: [(0, jsx_runtime_1.jsx)("stop", { offset: ".35", stopColor: "#fff", stopOpacity: "0" }), (0, jsx_runtime_1.jsx)("stop", { offset: "1", stopColor: "#fff", stopOpacity: ".22" })] }) }), FAR.map(([x, y, w, h], i) => (0, jsx_runtime_1.jsx)("rect", { x: x, y: y, width: w, height: h, fill: "#000", opacity: ".3" }, `f${i}`)), (0, jsx_runtime_1.jsx)("rect", { width: "134", height: "72", fill: "url(#sr00h)" }), BLD.map(([x, y, w, h], i) => (0, jsx_runtime_1.jsx)("rect", { x: x, y: y + 6, width: w, height: h, fill: "#111" }, i)), (0, jsx_runtime_1.jsx)("g", { ref: el => { r.win = el; }, fill: "#f2f2f2", children: BLD.flatMap(([x, y, w, h], i) => Array.from({ length: Math.floor(h / 7) }, (_, k) => (0, jsx_runtime_1.jsx)("rect", { x: x + 3 + ((i + k) % 2) * (w - 9), y: y + 10 + k * 7, width: 3, height: 2.4 }, `${i}-${k}`))) })] }));
const clock = (u) => { const m = Math.round((5 + u * 18) * 60); return `${String(Math.floor(m / 60) % 24).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; };
W7.css(`
.sr00 .vid1 { position: absolute; left: ${VX}px; top: ${VY}px; width: ${VW}px; height: ${VH}px; border-radius: 6px; overflow: hidden; }
.sr00 .bar1 { position: absolute; left: ${BX}px; top: ${BY - 1}px; width: ${BW}px; height: 2.4px; border-radius: 1.2px; background: #333; }
.sr00 .bar1 i { position: absolute; left: 0; top: 0; bottom: 0; border-radius: 1.2px; background: #ececec; will-change: width; }
.sr00 .ghost1 { position: absolute; left: ${BX}px; top: ${BY - 1}px; height: 2.4px; background: rgba(255,255,255,.3); will-change: width, opacity; }
.sr00 .th { position: absolute; left: 0; top: ${BY - TH - 14}px; width: ${TW}px; display: grid; gap: 2px; justify-items: center; will-change: transform, opacity; }
.sr00 .th .fr1 { width: ${TW}px; height: ${TH}px; border-radius: 4px; overflow: hidden; box-shadow: 0 0 0 1.2px #fff, 0 4px 10px rgba(0,0,0,.6); }
.sr00 .th b { font-size: 5.4px; color: #f2f2f2; font-variant-numeric: tabular-nums; }
.sr00 .cl1 { position: absolute; left: ${BX}px; right: 8px; top: ${BY + 7}px; display: flex; justify-content: space-between; }
`);
function ScrubPreview({ c }) {
    (0, w7_1.useLang)();
    const main = (0, react_1.useRef)({ sky: null, sun: null, moon: null, win: null }).current, thumb = (0, react_1.useRef)({ sky: null, sun: null, moon: null, win: null }).current;
    const fill = (0, react_1.useRef)(null), gh = (0, react_1.useRef)(null), th = (0, react_1.useRef)(null), tt = (0, react_1.useRef)(null), now = (0, react_1.useRef)(null);
    (0, w7_1.useEngine)(c, () => {
        let t = 0.1, last = c.now, hu = 0;
        const on = (0, dim_1.spring)(0, [280, 24]), tx = (0, dim_1.spring)(BX + BW / 2, [140, 16]); // the frame trails the pointer
        const look = (q) => { if (Math.abs(q.y - BY) < 12 && q.x > BX - 3 && q.x < BX + BW + 3) {
            hu = (0, dim_1.clamp)((q.x - BX) / BW, 0, 1);
            on.set(1);
            tx.set((0, dim_1.clamp)(q.x, BX + TW / 2, BX + BW - TW / 2));
        }
        else
            on.set(0); };
        c.h.hover = look;
        c.h.move = look;
        c.h.leave = () => on.set(0);
        c.h.up = (q) => { if (Math.abs(q.y - BY) < 12)
            t = (0, dim_1.clamp)((q.x - BX) / BW, 0, 0.999); };
        c.frame = () => {
            const dt = Math.min(0.05, c.now - last);
            last = c.now;
            t = (t + dt / 24) % 1;
            on.step(dt);
            tx.step(dt);
            paint(main, t);
            paint(thumb, hu);
            if (fill.current)
                fill.current.style.width = `${(0, dim_1.f)(t * 100, 2)}%`;
            if (gh.current) {
                gh.current.style.width = `${(0, dim_1.f)(hu * BW)}px`;
                gh.current.style.opacity = (0, dim_1.f)(on.x, 3);
            }
            if (th.current) {
                th.current.style.opacity = (0, dim_1.f)(on.x, 3);
                th.current.style.transform = `translate(${(0, dim_1.f)(tx.x - TW / 2)}px, ${(0, dim_1.f)((1 - on.x) * 6)}px) scale(${(0, dim_1.f)(0.9 + 0.1 * on.x, 3)})`;
            }
            const a = clock(hu);
            if (tt.current && tt.current.textContent !== a)
                tt.current.textContent = a;
            const b = clock(t);
            if (now.current && now.current.textContent !== b)
                now.current.textContent = b;
        };
        c.demo(async (g) => {
            await g.wait(1200);
            await g.to(BX + 6, BY, 500);
            await g.path(u => [BX + 6 + u * (BW - 12), BY + Math.sin(u * 7) * 2], 4200, u => u);
            await g.wait(300);
            await g.to(BX + BW * 0.3, BY, 900);
            await g.wait(600);
            await g.tap(BX + BW * 0.3, BY);
            await g.wait(1500);
            await g.to(W * 0.5, H + 6, 600);
            await g.wait(1000);
        });
    });
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("div", { className: "vid1", children: (0, jsx_runtime_1.jsx)(City, { r: main }) }), (0, jsx_runtime_1.jsx)("div", { className: "bar1", children: (0, jsx_runtime_1.jsx)("i", { ref: fill }) }), (0, jsx_runtime_1.jsx)("div", { ref: gh, className: "ghost1" }), (0, jsx_runtime_1.jsxs)("div", { ref: th, className: "th", style: { opacity: 0 }, children: [(0, jsx_runtime_1.jsx)("div", { className: "fr1", children: (0, jsx_runtime_1.jsx)(City, { r: thumb }) }), (0, jsx_runtime_1.jsx)("b", { ref: tt })] }), (0, jsx_runtime_1.jsxs)("div", { className: "cl1", children: [(0, jsx_runtime_1.jsx)("span", { ref: now, className: "tx3" }), (0, jsx_runtime_1.jsx)("span", { className: "tx3", children: L('A day in Lisbon · timelapse', '里斯本的一天 · 延时') })] })] }));
}
const buildScrubPreview = (s) => (0, w7_1.mount)(s, W, H, 'sr00 dm00', ScrubPreview);
exports.buildScrubPreview = buildScrubPreview;
builders.buildScrubPreview = exports.buildScrubPreview;
}
// @card buildPlaybackSpeed
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildPlaybackSpeed = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 000·30 Playback Speed 倍速 — Media. A podcast's waveform streaming past the playhead. Pick a speed and the waveform
   squeezes or stretches on a spring (more speech fits in the same width at 2×) while it streams faster or slower,
   the time left rolls to its new value, and a note says how much time you save. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const SPEEDS = [0.75, 1, 1.5, 2], LEFT = 42 * 60 + 10;
const WX = 8, WW = 134, WY = 58, PH = 40, NB = 190;
const AMP = Array.from({ length: 400 }, (_, i) => { const h = Math.sin(i * 12.9898) * 43758.5; const r = h - Math.floor(h); const word = Math.sin(i * 0.55) > -0.35 ? 1 : 0.18; return 0.15 + r * 0.85 * word; });
const CHX = (i) => 14 + i * 31, CHY = 92, CHW = 28;
const mmss = (s) => { s = Math.round(s); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
W7.css(`
.ps00 .hd5 { position: absolute; left: 10px; top: 8px; display: grid; gap: 1.5px; }
.ps00 .left1 { position: absolute; right: 10px; top: 8px; display: grid; justify-items: end; gap: 1px; }
.ps00 .left1 .lv { display: grid; justify-items: end; font-size: 8px; font-weight: 700; color: #f2f2f2; font-variant-numeric: tabular-nums; }
.ps00 .wf { position: absolute; left: ${WX}px; top: ${WY - 18}px; width: ${WW}px; height: 36px; overflow: hidden; -webkit-mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent); mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent); }
.ps00 .wb { position: absolute; left: 0; top: 18px; width: 1.4px; border-radius: .7px; will-change: transform, height, background; }
.ps00 .phd { position: absolute; left: ${WX + PH}px; top: ${WY - 20}px; width: 1px; height: 40px; background: #f2f2f2; }
.ps00 .spd { position: absolute; top: ${CHY}px; width: ${CHW}px; height: 13px; border-radius: 6.5px; text-align: center; line-height: 13px; font-size: 6px; font-weight: 600; color: #b0b0b0;
  box-shadow: inset 0 0 0 .7px #3a3a3a; font-variant-numeric: tabular-nums; will-change: transform; }
.ps00 .spd.on { background: #ececec; color: #151515; box-shadow: none; }
.ps00 .save { position: absolute; left: 0; right: 0; top: ${CHY + 18}px; text-align: center; will-change: opacity; }
`);
function PlaybackSpeed({ c }) {
    (0, w7_1.useLang)();
    const bars = (0, react_1.useRef)([]), chips = (0, react_1.useRef)([]), lv = (0, react_1.useRef)(null), save = (0, react_1.useRef)(null);
    (0, w7_1.useEngine)(c, () => {
        let cur = 1, pos = 0, last = c.now, shown = '';
        const gap = (0, dim_1.spring)(1.5, [170, 18]), pop = SPEEDS.map(() => (0, dim_1.spring)(1, [480, 16]));
        c.h.up = (q) => { const i = SPEEDS.findIndex((_, k) => q.x > CHX(k) && q.x < CHX(k) + CHW && q.y > CHY - 3 && q.y < CHY + 16); if (i >= 0) {
            cur = i;
            gap.set(1.5 / SPEEDS[i]);
            pop[i].snap(0.85);
            pop[i].set(1);
        } };
        c.frame = () => {
            const dt = Math.min(0.05, c.now - last);
            last = c.now;
            gap.step(dt);
            pop.forEach(p => p.step(dt));
            pos += dt * 7 * SPEEDS[cur]; // samples per second, at this speed
            const step = gap.x, first = Math.floor(pos - PH / step);
            bars.current.forEach((el, k) => {
                if (!el)
                    return;
                const i = first + k, x = PH + (i - pos) * step;
                if (x < -4 || x > WW + 4) {
                    el.style.visibility = 'hidden';
                    return;
                }
                el.style.visibility = 'visible';
                const a = AMP[((i % AMP.length) + AMP.length) % AMP.length], h = 2 + a * 28;
                el.style.height = `${(0, dim_1.f)(h)}px`;
                el.style.transform = `translate(${(0, dim_1.f)(x)}px, ${(0, dim_1.f)(-h / 2)}px)`;
                el.style.background = x < PH ? '#e6e6e6' : '#4e4e4e';
            });
            chips.current.forEach((el, i) => { if (el) {
                el.classList.toggle('on', i === cur);
                el.style.transform = `scale(${(0, dim_1.f)(pop[i].x, 3)})`;
            } });
            const t = mmss(LEFT / SPEEDS[cur]);
            if (lv.current && t !== shown) {
                const up = !!shown && LEFT / SPEEDS[cur] > parseInt(shown) * 60;
                shown = t;
                W7.roll(lv.current, t, up ? 1 : -1);
            }
            if (save.current) {
                const d = LEFT - LEFT / SPEEDS[cur];
                const s = d > 1 ? L(`Saves ${Math.round(d / 60)} min · voices keep their pitch`, `节省 ${Math.round(d / 60)} 分钟 · 音调不变`) : d < -1 ? L(`${Math.round(-d / 60)} min longer · easier to follow`, `多 ${Math.round(-d / 60)} 分钟 · 更易听清`) : L('Normal speed', '正常速度');
                if (save.current.textContent !== s)
                    save.current.textContent = s;
            }
        };
        c.demo(async (g) => {
            await g.wait(1500);
            for (const i of [2, 3, 0, 1]) {
                await g.tap(CHX(i) + CHW / 2, CHY + 6);
                await g.wait(1700);
            }
            await g.to(W * 0.5, H - 3, 600);
            await g.wait(300);
        });
    });
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsxs)("div", { className: "hd5", children: [(0, jsx_runtime_1.jsx)("span", { className: "tx1", children: L('Slow Mornings', '慢早晨') }), (0, jsx_runtime_1.jsx)("span", { className: "tx3", children: L('Ep. 42 · with Leo', '第 42 期 · 嘉宾 Leo') })] }), (0, jsx_runtime_1.jsxs)("div", { className: "left1", children: [(0, jsx_runtime_1.jsx)("span", { className: "lv", children: (0, jsx_runtime_1.jsx)("span", { ref: lv, style: { display: 'grid', justifyItems: 'end' } }) }), (0, jsx_runtime_1.jsx)("span", { className: "tx3", children: L('left', '剩余') })] }), (0, jsx_runtime_1.jsx)("div", { className: "wf", children: Array.from({ length: NB }, (_, k) => (0, jsx_runtime_1.jsx)("i", { ref: el => { bars.current[k] = el; }, className: "wb" }, k)) }), (0, jsx_runtime_1.jsx)("i", { className: "phd" }), SPEEDS.map((s, i) => (0, jsx_runtime_1.jsxs)("div", { ref: el => { chips.current[i] = el; }, className: "spd", style: { left: CHX(i) }, children: [s, "\u00D7"] }, s)), (0, jsx_runtime_1.jsx)("span", { ref: save, className: "save tx3" })] }));
}
const buildPlaybackSpeed = (s) => (0, w7_1.mount)(s, W, H, 'ps00 dm00', PlaybackSpeed);
exports.buildPlaybackSpeed = buildPlaybackSpeed;
builders.buildPlaybackSpeed = exports.buildPlaybackSpeed;
}
// @card buildThreadCollapse
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildThreadCollapse = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 000·31 Thread Collapse 楼层折叠 — Media. A comment thread whose replies hang from thin guide lines. Tap a guide
   and that whole branch folds up into a "2 replies" pill while everything below closes the gap; tap the pill and
   it unfolds again. Folding an outer branch hides the inner ones with it, and they come back as they were. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const X0 = 10, Y0 = 8, RH = 20, IND = 11, AV = 9;
const NODES = [
    { who: 'Mia', d: 0, text: ['Can we ship on Friday?', '周五能上线吗？'], kids: [1, 4], tint: '#cbcbcb' },
    { who: 'Leo', d: 1, text: ['If the tests pass tonight.', '今晚测试过了就行。'], kids: [2, 3], tint: '#bdbdbd' },
    { who: 'Ana', d: 2, text: ['All green.', '全部通过了。'], kids: [], tint: '#d3d3d3' },
    { who: 'Kai', d: 2, text: ['Then Friday it is.', '那就周五。'], kids: [], tint: '#bfbfbf' },
    { who: 'Zoe', d: 1, text: ['I’ll write the notes.', '我来写更新说明。'], kids: [], tint: '#d6d6d6' },
];
const count = (i) => NODES[i].kids.reduce((a, k) => a + 1 + count(k), 0);
W7.css(`
.th00 .cm { position: absolute; left: 0; top: 0; display: flex; gap: 5px; align-items: flex-start; will-change: transform, opacity; }
.th00 .cm .av1 { width: ${AV}px; height: ${AV}px; border-radius: 50%; display: grid; place-items: center; font-size: 4.6px; font-weight: 700; color: #151515; flex: none; }
.th00 .cm .bd1 { display: grid; gap: 1px; }
.th00 .gde { position: absolute; left: 0; top: 0; width: 1px; border-radius: .5px; background: #3a3a3a; transform-origin: 50% 0; will-change: transform, height, background; }
.th00 .gde.hv { background: #bdbdbd; }
.th00 .pil { position: absolute; left: 0; top: 0; height: 11px; padding: 0 6px; border-radius: 5.5px; background: #262626; box-shadow: inset 0 0 0 .6px #3a3a3a; color: #d6d6d6;
  font-size: 5.4px; line-height: 11px; white-space: nowrap; will-change: transform, opacity; }
`);
function ThreadCollapse({ c }) {
    (0, w7_1.useLang)();
    const cms = (0, react_1.useRef)([]), gds = (0, react_1.useRef)([]), pills = (0, react_1.useRef)([]);
    (0, w7_1.useEngine)(c, () => {
        const open = NODES.map(() => (0, dim_1.spring)(1, [230, 24]));
        const pos = NODES.map(() => ({ x: 0, y: 0, vis: 1, guide: 0 }));
        let hover = -1;
        /** lay a node and its branch out from y; returns the height used */
        const lay = (i, y, vis) => {
            const n = NODES[i];
            pos[i] = { x: X0 + n.d * IND, y, vis, guide: 0 };
            let h = RH;
            if (n.kids.length) {
                const o = (0, dim_1.clamp)(open[i].x, 0, 1);
                let kh = 0;
                for (const k of n.kids)
                    kh += lay(k, y + RH + kh * o, vis * o);
                const lastKid = n.kids[n.kids.length - 1];
                pos[i].guide = (pos[lastKid].y - y - AV) * o + 2;
                h += kh * o + (1 - o) * 13; // folded: room for the pill
            }
            return h;
        };
        const guideAt = (q) => NODES.findIndex((n, i) => n.kids.length && pos[i].vis > 0.5 && Math.abs(q.x - (pos[i].x + AV / 2)) < 4 && q.y > pos[i].y + AV && q.y < pos[i].y + AV + Math.max(10, pos[i].guide));
        const pillAt = (q) => NODES.findIndex((n, i) => n.kids.length && open[i].to === 0 && pos[i].vis > 0.5 && q.x > pos[i].x + AV + 4 && q.x < pos[i].x + 70 && q.y > pos[i].y + RH - 3 && q.y < pos[i].y + RH + 11);
        c.h.hover = (q) => { hover = guideAt(q); };
        c.h.leave = () => { hover = -1; };
        c.h.up = (q) => {
            const p = pillAt(q);
            if (p >= 0) {
                open[p].set(1);
                return;
            }
            const g = guideAt(q);
            if (g >= 0)
                open[g].set(0);
        };
        c.frame = dt => {
            open.forEach(s => s.step(dt));
            lay(0, Y0, 1);
            NODES.forEach((n, i) => {
                const p = pos[i], el = cms.current[i];
                if (el) {
                    el.style.transform = `translate(${(0, dim_1.f)(p.x)}px, ${(0, dim_1.f)(p.y)}px)`;
                    el.style.opacity = (0, dim_1.f)((0, dim_1.clamp)(p.vis * 1.4 - 0.4, 0, 1), 3);
                    el.style.visibility = p.vis < 0.02 ? 'hidden' : 'visible';
                }
                const g = gds.current[i];
                if (g) {
                    g.style.transform = `translate(${(0, dim_1.f)(p.x + AV / 2 - 0.5)}px, ${(0, dim_1.f)(p.y + AV + 2)}px)`;
                    g.style.height = `${(0, dim_1.f)(Math.max(0, p.guide))}px`;
                    g.style.opacity = (0, dim_1.f)(p.vis, 3);
                    g.classList.toggle('hv', hover === i);
                }
                const pl = pills.current[i];
                if (pl) {
                    const o = n.kids.length ? 1 - (0, dim_1.clamp)(open[i].x, 0, 1) : 0;
                    pl.style.opacity = (0, dim_1.f)(o * p.vis, 3);
                    pl.style.transform = `translate(${(0, dim_1.f)(p.x + AV + 5)}px, ${(0, dim_1.f)(p.y + RH - 3 + (1 - o) * -4)}px)`;
                }
            });
        };
        c.demo(async (g) => {
            open.forEach(s => s.set(1));
            await g.wait(1400);
            lay(0, Y0, 1);
            await g.tap(pos[1].x + AV / 2, pos[1].y + AV + 8);
            await g.wait(1300); // fold Leo's branch
            await g.tap(pos[0].x + AV / 2, pos[0].y + AV + 6);
            await g.wait(1300); // fold the whole thread
            await g.tap(pos[0].x + AV + 20, pos[0].y + RH + 2);
            await g.wait(1300); // open it: Leo's stays folded
            await g.tap(pos[1].x + AV + 20, pos[1].y + RH + 2);
            await g.wait(1500);
            await g.to(W * 0.5, H - 3, 600);
            await g.wait(400);
        });
    });
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [NODES.map((n, i) => (0, jsx_runtime_1.jsx)("i", { ref: el => { gds.current[i] = el; }, className: "gde" }, `g${i}`)), NODES.map((n, i) => ((0, jsx_runtime_1.jsxs)("div", { ref: el => { cms.current[i] = el; }, className: "cm", children: [(0, jsx_runtime_1.jsx)("span", { className: "av1", style: { background: n.tint }, children: n.who[0] }), (0, jsx_runtime_1.jsxs)("span", { className: "bd1", children: [(0, jsx_runtime_1.jsx)("span", { className: "tx1", style: { fontSize: 6, fontWeight: 600 }, children: n.who }), (0, jsx_runtime_1.jsx)("span", { className: "tx2", style: { color: '#c8c8c8' }, children: L(...n.text) })] })] }, i))), NODES.map((n, i) => n.kids.length ? (0, jsx_runtime_1.jsx)("div", { ref: el => { pills.current[i] = el; }, className: "pil", style: { opacity: 0 }, children: L(`+ ${count(i)} replies`, `+ ${count(i)} 条回复`) }, `p${i}`) : null)] }));
}
const buildThreadCollapse = (s) => (0, w7_1.mount)(s, W, H, 'th00 dm00', ThreadCollapse);
exports.buildThreadCollapse = buildThreadCollapse;
builders.buildThreadCollapse = exports.buildThreadCollapse;
}
// @card buildSelectionToolbar
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildSelectionToolbar = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 000·32 Selection Toolbar 划词工具条 — Media. Select words in a paragraph by dragging across them and a small toolbar
   rises over the selection (bold, highlight, comment), following it as it grows. Highlight wipes a marker across
   the words from left to right; comment drops a note marker in the margin beside that line; bold thickens them. Tap
   anywhere else and the selection lets go. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const TX = 10, TY = 30, TW = 118;
const EN = 'Good interfaces feel calm. They answer before you ask, and they never make you wait twice for the same thing.';
const ZH = '好的界面让人平静。它在你开口之前就回答，也从不让你为同一件事等第二次。';
const toks = () => (LANG === 'zh' ? Array.from(ZH) : EN.split(' ').map((w, i, a) => (i < a.length - 1 ? w + ' ' : w)));
W7.css(`
.sl00 .hd6 { position: absolute; left: ${TX}px; top: 8px; display: grid; gap: 1.5px; }
.sl00 .par { position: absolute; left: ${TX}px; top: ${TY}px; width: ${TW}px; font-size: 7.2px; line-height: 1.8; color: #d6d6d6; user-select: none; }
.sl00 .par span { position: relative; border-radius: 1px; background-repeat: no-repeat; background-image: linear-gradient(#c2c2c2, #c2c2c2); background-size: 0% 72%; background-position: 0 60%; }
.sl00 .par span.sel { background-color: rgba(159,159,159,.35); }
.sl00 .par span.hi { color: #111; }
.sl00 .par span.bo { font-weight: 700; color: #fff; }
.sl00 .tb1 { position: absolute; left: 0; top: 0; height: 15px; padding: 0 3px; border-radius: 7.5px; background: #f2f2f2; display: flex; align-items: center; gap: 1px;
  box-shadow: 0 4px 10px rgba(0,0,0,.6); transform-origin: 50% 100%; will-change: transform, opacity; }
.sl00 .tb1 i { width: 15px; height: 11px; border-radius: 5.5px; display: grid; place-items: center; color: #151515; font-style: normal; font-size: 7px; font-weight: 800; }
.sl00 .tb1 i.pr { background: #d6d6d6; }
.sl00 .tb1::after { content: ''; position: absolute; left: 50%; bottom: -2.5px; margin-left: -3px; border: 3px solid transparent; border-top-color: #f2f2f2; border-bottom: 0; }
.sl00 .nt1 { position: absolute; left: ${TX + TW + 3}px; top: 0; width: 10px; height: 9px; border-radius: 2px 2px 2px 0; background: #c2c2c2; color: #111; font-size: 5px; font-weight: 700; text-align: center; line-height: 9px; will-change: transform, opacity; }
`);
function SelectionToolbar({ c }) {
    (0, w7_1.useLang)();
    const words = (0, react_1.useRef)([]), tb = (0, react_1.useRef)(null), btns = (0, react_1.useRef)([]), note = (0, react_1.useRef)(null);
    (0, w7_1.useEngine)(c, () => {
        let a = -1, b = -1, drag = null, lang = '';
        const hi = new Map(), bold = new Set(); // word → when its highlight started
        const on = (0, dim_1.spring)(0, [300, 22]), tx = (0, dim_1.spring)(60, [300, 28]), ty = (0, dim_1.spring)(30, [300, 28]), nt = (0, dim_1.spring)(0, [400, 14]);
        let noteY = 0;
        const press = [0, 0, 0];
        const wAt = (q) => words.current.findIndex(w => { if (!w)
            return false; const x = TX + w.offsetLeft, y = TY + w.offsetTop; return q.x >= x - 0.5 && q.x <= x + w.offsetWidth + 0.5 && q.y >= y && q.y <= y + w.offsetHeight; });
        const range = () => { const lo = Math.min(a, b), hi2 = Math.max(a, b); return Array.from({ length: hi2 - lo + 1 }, (_, k) => lo + k); };
        const btnAt = (q) => { if (on.x < 0.5 || !tb.current)
            return -1; const x0 = tx.x - tb.current.offsetWidth / 2; return q.y > ty.x - 15 && q.y < ty.x ? Math.floor((q.x - x0 - 3) / 16) : -1; };
        c.h.down = (q) => {
            const bi = btnAt(q);
            if (bi >= 0 && bi < 3 && a >= 0) {
                press[bi] = c.now;
                const r = range();
                if (bi === 0)
                    r.forEach(i => (bold.has(i) ? bold.delete(i) : bold.add(i)));
                if (bi === 1)
                    r.forEach((i, k) => hi.set(i, c.now + k * 0.06)); // the marker wipes word by word
                if (bi === 2) {
                    const w = words.current[r[0]];
                    if (w) {
                        noteY = TY + w.offsetTop + 2;
                        nt.snap(0);
                        nt.set(1);
                    }
                }
                a = b = -1;
                on.set(0);
                return;
            }
            const i = wAt(q);
            a = b = i;
            drag = i;
            if (i < 0)
                on.set(0);
        };
        c.h.move = (q) => { if (drag !== null && drag >= 0) {
            const i = wAt(q);
            if (i >= 0)
                b = i;
        } };
        c.h.up = () => { drag = null; if (a >= 0)
            on.set(1); };
        c.frame = dt => {
            if (LANG !== lang) {
                lang = LANG;
                a = b = -1;
                hi.clear();
                bold.clear();
                on.set(0);
                nt.snap(0);
            }
            const sel = a >= 0 ? new Set(range()) : new Set();
            words.current.forEach((w, i) => {
                if (!w)
                    return;
                w.classList.toggle('sel', sel.has(i));
                const h0 = hi.get(i);
                const p = h0 === undefined ? 0 : (0, dim_1.clamp)((c.now - h0) / 0.18, 0, 1);
                w.style.backgroundSize = `${(0, dim_1.f)(p * 100, 1)}% 72%`;
                w.classList.toggle('hi', p > 0.5);
                w.classList.toggle('bo', bold.has(i));
            });
            if (a >= 0) { // the toolbar sits over the middle of the selection's first line
                const r = range(), fw = words.current[r[0]], firstTop = fw ? fw.offsetTop : 0;
                const line = r.map(i => words.current[i]).filter((w) => !!w && w.offsetTop === firstTop);
                const x0 = TX + line[0].offsetLeft, x1 = TX + line[line.length - 1].offsetLeft + line[line.length - 1].offsetWidth;
                tx.set((0, dim_1.clamp)((x0 + x1) / 2, 30, W - 30));
                ty.set(TY + firstTop - 2);
            }
            [on, tx, ty, nt].forEach(s => s.step(dt));
            if (tb.current) {
                const w = tb.current.offsetWidth;
                tb.current.style.opacity = (0, dim_1.f)(on.x, 3);
                tb.current.style.transform = `translate(${(0, dim_1.f)(tx.x - w / 2)}px, ${(0, dim_1.f)(ty.x - 15)}px) scale(${(0, dim_1.f)(0.7 + 0.3 * on.x, 3)})`;
            }
            btns.current.forEach((el, i) => el?.classList.toggle('pr', c.now - press[i] < 0.2));
            if (note.current) {
                note.current.style.opacity = (0, dim_1.f)((0, dim_1.clamp)(nt.x, 0, 1), 3);
                note.current.style.transform = `translateY(${(0, dim_1.f)(noteY)}px) scale(${(0, dim_1.f)(nt.x, 3)})`;
            }
        };
        c.demo(async (g) => {
            a = b = -1;
            hi.clear();
            bold.clear();
            nt.snap(0);
            on.set(0);
            const ctr = (i) => { const w = words.current[i]; return [TX + w.offsetLeft + w.offsetWidth / 2, TY + w.offsetTop + w.offsetHeight / 2]; };
            const zh = LANG === 'zh';
            await g.wait(1100);
            await g.to(...ctr(zh ? 4 : 2), 500);
            await g.down();
            await g.drag([ctr(zh ? 7 : 3)], 600);
            await g.up();
            await g.wait(700); // "feel calm"
            await g.tap(tx.x, ty.x - 8);
            await g.wait(900); // highlight
            await g.to(...ctr(zh ? 13 : 5), 500);
            await g.down();
            await g.drag([ctr(zh ? 18 : 8)], 700);
            await g.up();
            await g.wait(700);
            await g.tap(tx.x + 16, ty.x - 8);
            await g.wait(900); // comment
            await g.to(...ctr(zh ? 24 : 13), 500);
            await g.down();
            await g.drag([ctr(zh ? 27 : 14)], 400);
            await g.up();
            await g.wait(600);
            await g.tap(tx.x - 16, ty.x - 8);
            await g.wait(1300); // bold
            await g.to(W * 0.5, H - 3, 600);
            await g.wait(400);
        });
    });
    let k = 0;
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsxs)("div", { className: "hd6", children: [(0, jsx_runtime_1.jsx)("span", { className: "tx1", children: L('Design notes', '设计笔记') }), (0, jsx_runtime_1.jsx)("span", { className: "tx3", children: L('Select words to format them', '划选文字来标记') })] }), (0, jsx_runtime_1.jsx)("div", { className: "par", children: toks().map(w => { const id = k++; return (0, jsx_runtime_1.jsx)("span", { ref: el => { words.current[id] = el; }, children: w }, id); }) }, LANG), (0, jsx_runtime_1.jsxs)("div", { ref: tb, className: "tb1", style: { opacity: 0 }, children: [(0, jsx_runtime_1.jsx)("i", { ref: el => { btns.current[0] = el; }, children: "B" }), (0, jsx_runtime_1.jsx)("i", { ref: el => { btns.current[1] = el; }, children: (0, jsx_runtime_1.jsx)("svg", { width: "8", height: "8", viewBox: "0 0 8 8", children: (0, jsx_runtime_1.jsx)("path", { d: "M1.5 6.5 L3 5 L6 2 L7 3 L4 6 L2.5 7.5 Z", fill: "#c2c2c2", stroke: "#151515", strokeWidth: ".7" }) }) }), (0, jsx_runtime_1.jsx)("i", { ref: el => { btns.current[2] = el; }, children: (0, jsx_runtime_1.jsx)("svg", { width: "8", height: "8", viewBox: "0 0 8 8", children: (0, jsx_runtime_1.jsx)("path", { d: "M1 1.5 H7 V5.5 H3.5 L1.8 7 V5.5 H1 Z", fill: "none", stroke: "#151515", strokeWidth: ".9", strokeLinejoin: "round" }) }) })] }), (0, jsx_runtime_1.jsx)("div", { ref: note, className: "nt1", style: { opacity: 0 }, children: "1" })] }));
}
const buildSelectionToolbar = (s) => (0, w7_1.mount)(s, W, H, 'sl00 dm00', SelectionToolbar);
exports.buildSelectionToolbar = buildSelectionToolbar;
builders.buildSelectionToolbar = exports.buildSelectionToolbar;
}
// @card buildTextSize
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildTextSize = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 000·33 Text Size 字号预览 — Media. Choose a reading size from five steps and the article re-flows live under it,
   the size easing between steps so the lines visibly re-wrap rather than jump. The marker slides to the chosen
   step, and a readout says the size and how many screens the article now takes. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const AX = 10, AY = 8, AW = 130, AH = 80;
const SIZES = [5, 6, 7, 8.4, 10], PXS = [13, 15, 17, 20, 24];
const SX = (i) => 22 + i * 18, SY = 100;
W7.css(`
.tz00 .art1 { position: absolute; left: ${AX}px; top: ${AY}px; width: ${AW}px; height: ${AH}px; overflow: hidden; border-radius: 6px; background: #ececec; padding: 7px 8px; color: #1a1a1a;
  -webkit-mask-image: linear-gradient(180deg, #000 82%, transparent); mask-image: linear-gradient(180deg, #000 82%, transparent); }
.tz00 .art1 h4 { margin: 0 0 .35em; font-size: 1.45em; line-height: 1.15; font-weight: 700; }
.tz00 .art1 p { margin: 0; line-height: 1.5; color: #333; }
.tz00 .aa1 { position: absolute; top: ${SY - 6}px; width: 14px; text-align: center; color: #c8c8c8; font-weight: 600; line-height: 12px; }
.tz00 .mk1 { position: absolute; left: 0; top: ${SY + 8}px; width: 10px; height: 2px; margin-left: -5px; border-radius: 1px; background: #f2f2f2; will-change: transform; }
.tz00 .rd1 { position: absolute; right: 10px; top: ${SY - 3}px; display: grid; justify-items: end; gap: 1px; }
`);
function TextSize({ c }) {
    (0, w7_1.useLang)();
    const art = (0, react_1.useRef)(null), mk = (0, react_1.useRef)(null), px = (0, react_1.useRef)(null), scr = (0, react_1.useRef)(null);
    (0, w7_1.useEngine)(c, () => {
        let cur = 1, grab = false;
        const s = (0, dim_1.spring)(SIZES[1], [180, 20]), m = (0, dim_1.spring)(SX(1), [300, 24]);
        const pick = (q) => { let best = 0; SIZES.forEach((_, i) => { if (Math.abs(q.x - SX(i)) < Math.abs(q.x - SX(best)))
            best = i; }); cur = best; s.set(SIZES[best]); m.set(SX(best)); };
        c.h.down = (q) => { if (q.y > SY - 10 && q.y < SY + 14 && q.x < SX(4) + 12) {
            grab = true;
            pick(q);
        } };
        c.h.move = (q) => { if (grab)
            pick(q); };
        c.h.up = () => { grab = false; };
        c.frame = dt => {
            s.step(dt);
            m.step(dt);
            if (art.current)
                art.current.style.fontSize = `${(0, dim_1.f)(s.x, 3)}px`;
            if (mk.current)
                mk.current.style.transform = `translateX(${(0, dim_1.f)(m.x)}px)`;
            const t = `${PXS[cur]} px`;
            if (px.current && px.current.textContent !== t)
                px.current.textContent = t;
            if (art.current && scr.current) {
                const n = Math.max(1, Math.ceil(art.current.scrollHeight / (AH * 0.92)));
                const st = L(n === 1 ? 'fits on 1 screen' : `${n} screens`, `共 ${n} 屏`);
                if (scr.current.textContent !== st)
                    scr.current.textContent = st;
            }
        };
        c.demo(async (g) => {
            await g.wait(1300);
            for (const i of [3, 4, 0, 2, 1]) {
                await g.tap(SX(i), SY);
                await g.wait(1300);
            }
            await g.to(W * 0.5, H - 3, 600);
            await g.wait(400);
        });
    });
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsxs)("div", { ref: art, className: "art1", children: [(0, jsx_runtime_1.jsx)("h4", { children: L('Slow mornings', '慢一点的早晨') }), (0, jsx_runtime_1.jsx)("p", { children: L('Before the phone, before the news, there is the window. Make the coffee by hand and let the light come in. The day will still be there in ten minutes, and you will meet it better.', '在拿起手机、看新闻之前，先看看窗外。亲手煮一杯咖啡，让光照进来。十分钟后，这一天依然在那里，而你会以更好的状态迎接它。') })] }), SIZES.map((sz, i) => (0, jsx_runtime_1.jsx)("span", { className: "aa1", style: { left: SX(i) - 7, fontSize: 4 + i * 1.6 }, children: "A" }, i)), (0, jsx_runtime_1.jsx)("i", { ref: mk, className: "mk1" }), (0, jsx_runtime_1.jsxs)("div", { className: "rd1", children: [(0, jsx_runtime_1.jsx)("span", { ref: px, className: "tx1" }), (0, jsx_runtime_1.jsx)("span", { ref: scr, className: "tx3" })] })] }));
}
const buildTextSize = (s) => (0, w7_1.mount)(s, W, H, 'tz00 dm00', TextSize);
exports.buildTextSize = buildTextSize;
builders.buildTextSize = exports.buildTextSize;
}
// @card buildCookieChoices
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildCookieChoices = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 000·34 Cookie Choices 隐私选择 — Media. A consent panel that treats you fairly: the necessary cookies are explained
   and locked on, the others each say what they do and default to off, and "Reject all" is exactly as easy as
   "Accept all". Choose and the toggles flip one after another, then the panel shrinks into a small badge in the
   corner that remembers your choice; tap the badge to change it. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const PX0 = 10, PY0 = 8, PW = 130, PH = 106;
const ROWS = [
    { n: ['Necessary', '必要'], d: ['Sign-in and your basket. Always on.', '登录和购物车，始终开启。'], lock: true },
    { n: ['Analytics', '统计'], d: ['Counts visits, never who you are.', '只统计访问量，不识别你。'] },
    { n: ['Ads', '广告'], d: ['Shows ads based on what you browse.', '根据浏览记录推荐广告。'] },
];
const RY = (i) => PY0 + 26 + i * 19;
const BY = PY0 + PH - 20;
W7.css(`
.ck00 .pnl1 { position: absolute; left: ${PX0}px; top: ${PY0}px; width: ${PW}px; height: ${PH}px; border-radius: 8px; background: linear-gradient(180deg, #f4f4f4, #e2e2e2); transform-origin: 6px ${PH - 6}px;
  box-shadow: 0 6px 16px rgba(0,0,0,.55); will-change: transform, opacity; overflow: hidden; }
.ck00 .row1 { position: absolute; left: 8px; right: 8px; display: flex; align-items: center; gap: 6px; }
.ck00 .row1 .tt1 { display: grid; gap: 1px; flex: 1; min-width: 0; }
.ck00 .tg2 { width: 16px; height: 9px; border-radius: 4.5px; flex: none; position: relative; will-change: background; }
.ck00 .tg2 i { position: absolute; left: 1px; top: 1px; width: 7px; height: 7px; border-radius: 50%; background: #fff; box-shadow: 0 .5px 1.5px rgba(0,0,0,.35); will-change: transform; }
.ck00 .lck { font-size: 4.8px; color: #777; flex: none; }
.ck00 .btn4 { position: absolute; top: ${PH - 20}px; height: 13px; width: 55px; border-radius: 6.5px; font-size: 5.6px; font-weight: 600; text-align: center; line-height: 13px; will-change: transform; }
.ck00 .btn4.a { left: 8px; background: #1c1c1c; color: #f2f2f2; }
.ck00 .btn4.b { right: 8px; background: #1c1c1c; color: #f2f2f2; }
.ck00 .bdg1 { position: absolute; left: 12px; top: ${H - 22}px; height: 14px; padding: 0 7px 0 5px; border-radius: 7px; background: #ececec; color: #151515; display: flex; align-items: center; gap: 4px;
  font-size: 5.4px; font-weight: 600; box-shadow: 0 3px 8px rgba(0,0,0,.5); transform-origin: 0 50%; will-change: transform, opacity; }
.ck00 .bdg1 s { width: 7px; height: 7px; border-radius: 50%; background: radial-gradient(circle at 30% 30%, #afafaf, #7d7d7d); text-decoration: none; }
`);
function CookieChoices({ c }) {
    (0, w7_1.useLang)();
    const pnl = (0, react_1.useRef)(null), tgs = (0, react_1.useRef)([]), bdg = (0, react_1.useRef)(null), bt = (0, react_1.useRef)(null);
    const btns = (0, react_1.useRef)([]);
    (0, w7_1.useEngine)(c, () => {
        const val = [true, false, false];
        const k = val.map(v => (0, dim_1.spring)(v ? 1 : 0, [420, 26]));
        const open = (0, dim_1.spring)(1, [200, 20]), press = [(0, dim_1.spring)(1, [500, 18]), (0, dim_1.spring)(1, [500, 18])];
        let due = [], closeAt = 0;
        const all = (v) => { due = [1, 2].map((i, n) => ({ i, v, at: c.now + n * 0.12 })); closeAt = c.now + 0.55; };
        c.h.up = (q) => {
            if (open.to < 0.5) {
                if (q.y > H - 26) {
                    open.set(1);
                }
                return;
            }
            if (q.y > BY - 2 && q.y < BY + 15) {
                if (q.x < PX0 + 66) {
                    press[0].snap(0.9);
                    press[0].set(1);
                    all(false);
                }
                else {
                    press[1].snap(0.9);
                    press[1].set(1);
                    all(true);
                }
                return;
            }
            const i = ROWS.findIndex((r, n) => !r.lock && Math.abs(q.y - (RY(n) + 7)) < 8);
            if (i >= 0) {
                val[i] = !val[i];
                k[i].set(val[i] ? 1 : 0);
            }
        };
        c.frame = dt => {
            due = due.filter(d => { if (c.now >= d.at) {
                val[d.i] = d.v;
                k[d.i].set(d.v ? 1 : 0);
                return false;
            } return true; });
            if (closeAt && c.now >= closeAt) {
                closeAt = 0;
                open.set(0);
            }
            k.forEach((s, i) => {
                s.step(dt);
                const el = tgs.current[i];
                if (!el)
                    return;
                const g = Math.round(200 - s.x * 172);
                el.style.background = `rgb(${g},${g},${g})`;
                el.firstChild.style.transform = `translateX(${(0, dim_1.f)(s.x * 7)}px)`;
            });
            open.step(dt);
            press.forEach(p => p.step(dt));
            const o = (0, dim_1.clamp)(open.x, 0, 1.1);
            if (pnl.current) {
                pnl.current.style.opacity = (0, dim_1.f)((0, dim_1.clamp)(o * 1.6 - 0.3, 0, 1), 3);
                pnl.current.style.transform = `scale(${(0, dim_1.f)(0.12 + 0.88 * o, 4)})`;
                pnl.current.style.visibility = o < 0.02 ? 'hidden' : 'visible';
            }
            if (bdg.current) {
                bdg.current.style.opacity = (0, dim_1.f)((0, dim_1.clamp)(1 - o * 2, 0, 1), 3);
                bdg.current.style.transform = `scale(${(0, dim_1.f)(0.6 + 0.4 * (0, dim_1.clamp)(1 - o, 0, 1), 3)})`;
            }
            btns.current.forEach((b, i) => { if (b)
                b.style.transform = `scale(${(0, dim_1.f)(press[i].x, 3)})`; });
            const n = val.filter(Boolean).length, t = L(`Cookies · ${n} of 3 on`, `Cookie · 已开 ${n}/3`);
            if (bt.current && bt.current.textContent !== t)
                bt.current.textContent = t;
        };
        c.demo(async (g) => {
            open.set(1);
            [1, 2].forEach(i => { val[i] = false; k[i].set(0); });
            await g.wait(1300);
            await g.tap(PX0 + PW - 16, RY(1) + 7);
            await g.wait(700); // analytics on
            await g.tap(PX0 + 36, BY + 6);
            await g.wait(1700); // reject all: off, off, then the badge
            await g.tap(40, H - 15);
            await g.wait(1300); // the badge: open again
            await g.tap(PX0 + PW - 36, BY + 6);
            await g.wait(1800); // accept all
            await g.tap(40, H - 15);
            await g.wait(1000);
            await g.to(W * 0.5, H - 3, 600);
            await g.wait(300);
        });
    });
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsxs)("div", { ref: bdg, className: "bdg1", style: { opacity: 0 }, children: [(0, jsx_runtime_1.jsx)("s", {}), (0, jsx_runtime_1.jsx)("span", { ref: bt })] }), (0, jsx_runtime_1.jsxs)("div", { ref: pnl, className: "pnl1 ltx", children: [(0, jsx_runtime_1.jsxs)("div", { style: { position: 'absolute', left: 8, top: 7, display: 'grid', gap: 1.5 }, children: [(0, jsx_runtime_1.jsx)("span", { className: "tx1", style: { fontSize: 7.6 }, children: L('Your privacy', '你的隐私') }), (0, jsx_runtime_1.jsx)("span", { className: "tx3", children: L('Choose what this site may remember.', '选择这个网站可以记住什么。') })] }), ROWS.map((r, i) => ((0, jsx_runtime_1.jsxs)("div", { className: "row1", style: { top: RY(i) - PY0 }, children: [(0, jsx_runtime_1.jsxs)("span", { className: "tt1", children: [(0, jsx_runtime_1.jsx)("span", { className: "tx1", style: { fontSize: 6.2 }, children: L(...r.n) }), (0, jsx_runtime_1.jsx)("span", { className: "tx3", style: { whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }, children: L(...r.d) })] }), r.lock ? (0, jsx_runtime_1.jsx)("span", { className: "lck", children: L('Always', '始终') }) : null, (0, jsx_runtime_1.jsx)("span", { ref: el => { tgs.current[i] = el; }, className: "tg2", style: { opacity: r.lock ? 0.45 : 1 }, children: (0, jsx_runtime_1.jsx)("i", {}) })] }, i))), (0, jsx_runtime_1.jsx)("div", { ref: el => { btns.current[0] = el; }, className: "btn4 a", children: L('Reject all', '全部拒绝') }), (0, jsx_runtime_1.jsx)("div", { ref: el => { btns.current[1] = el; }, className: "btn4 b", children: L('Accept all', '全部接受') })] })] }));
}
const buildCookieChoices = (s) => (0, w7_1.mount)(s, W, H, 'ck00 dm00', CookieChoices);
exports.buildCookieChoices = buildCookieChoices;
builders.buildCookieChoices = exports.buildCookieChoices;
}
// @card buildSpin360
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildSpin360 = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 000·35 360° Spin 360° 旋转 — Media. A product you can turn round: a ceramic mug. Drag sideways and it turns under
   your finger; let go and it keeps turning, slowing with friction. The handle swings from side to side and passes
   behind the body, the printed mark slides across the front and narrows at the edges, and a note appears for
   whichever feature is facing you. A strip of 24 ticks shows which of the turn's frames you're on. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const CX = 75, TOP = 34, BW = 44, BH = 50, R = BW / 2;
const NOTES = [{ at: 90, n: ['Wide handle', '宽握把'], side: 1 }, { at: 270, n: ['Hand-glazed mark', '手工釉面标'], side: -1 }];
W7.css(`
.sn00 .bdy { position: absolute; left: ${CX - R}px; top: ${TOP}px; width: ${BW}px; height: ${BH}px; border-radius: 3px 3px 9px 9px; z-index: 2;
  background: linear-gradient(90deg, #6b6b6b 0%, #d4d4d4 28%, #ececec 42%, #c3c3c3 70%, #5b5b5b 100%); }
.sn00 .rim { position: absolute; left: ${CX - R}px; top: ${TOP - 5}px; width: ${BW}px; height: 10px; border-radius: 50%; z-index: 3; background: #e4e4e4; box-shadow: inset 0 0 0 1.2px #c9c9c9; }
.sn00 .rim i { position: absolute; left: 3px; right: 3px; top: 2.4px; bottom: 2px; border-radius: 50%; background: radial-gradient(ellipse at 50% 70%, #2c2c2c, #434343); }
.sn00 .hdl { position: absolute; left: 0; top: ${TOP + 10}px; height: 26px; border: 4px solid #cecece; border-left-color: transparent; border-radius: 0 13px 13px 0; will-change: transform, width, z-index; }
.sn00 .mark { position: absolute; left: 0; top: ${TOP + 16}px; width: 16px; height: 16px; margin-left: -8px; border-radius: 50%; z-index: 2; border: 1.4px solid #656565;
  display: grid; place-items: center; font-size: 5px; font-weight: 800; color: #656565; letter-spacing: .3px; will-change: transform, opacity; }
.sn00 .shd2 { position: absolute; left: ${CX - 30}px; top: ${TOP + BH - 3}px; width: 60px; height: 8px; border-radius: 50%; background: radial-gradient(closest-side, rgba(0,0,0,.7), rgba(0,0,0,0)); }
.sn00 .nt2 { position: absolute; top: ${TOP + 4}px; display: flex; align-items: center; gap: 3px; white-space: nowrap; will-change: opacity, transform; z-index: 4; }
.sn00 .nt2 b { width: 3px; height: 3px; border-radius: 50%; background: #fff; box-shadow: 0 0 0 2px rgba(255,255,255,.2); }
.sn00 .nt2 i { width: 12px; height: .6px; background: #bdbdbd; }
.sn00 .tks { position: absolute; left: 21px; top: 98px; display: flex; gap: 2px; }
.sn00 .tks i { width: 2.5px; height: 5px; border-radius: 1px; background: #3a3a3a; will-change: background, transform; }
.sn00 .deg { position: absolute; left: 0; right: 0; top: 108px; text-align: center; }
`);
function Spin360({ c }) {
    (0, w7_1.useLang)();
    const hdl = (0, react_1.useRef)(null), mark = (0, react_1.useRef)(null), nts = (0, react_1.useRef)([]), tks = (0, react_1.useRef)([]), deg = (0, react_1.useRef)(null);
    (0, w7_1.useEngine)(c, () => {
        let a = 30, v = 0, grab = null;
        const tr = new dim_1.Track();
        c.h.down = (q) => { if (q.y > TOP - 14 && q.y < TOP + BH + 10) {
            grab = { x0: q.x, a0: a };
            v = 0;
            tr.reset();
            tr.push(q.x, 0, c.now);
        } };
        c.h.move = (q) => { if (!grab)
            return; a = grab.a0 - (q.x - grab.x0) * 2.4; tr.push(q.x, 0, c.now); };
        c.h.up = () => { if (!grab)
            return; grab = null; v = -tr.vel().x * 2.4; };
        c.frame = dt => {
            if (!grab) {
                a += v * dt;
                v *= Math.exp(-dt * 1.6);
                if (Math.abs(v) < 6)
                    v = 0;
            }
            const r = a * Math.PI / 180;
            // the handle sits at angle 90° on the mug: x = R·sin, in front when cos > 0
            const hs = Math.sin(r + Math.PI / 2), hc = Math.cos(r + Math.PI / 2);
            if (hdl.current) {
                const w = 3 + 12 * Math.abs(hs);
                hdl.current.style.width = `${(0, dim_1.f)(w)}px`;
                hdl.current.style.transform = `translateX(${(0, dim_1.f)(hs >= 0 ? CX + R * hs - 3 : CX + R * hs - w + 3)}px) scaleX(${hs >= 0 ? 1 : -1})`;
                hdl.current.style.zIndex = hc > 0 ? '3' : '1';
                hdl.current.style.filter = `brightness(${(0, dim_1.f)(0.75 + 0.25 * hc, 3)})`;
            }
            const ms = Math.sin(r - Math.PI / 2), mc = Math.cos(r - Math.PI / 2); // the mark faces 270°
            if (mark.current) {
                mark.current.style.transform = `translateX(${(0, dim_1.f)(CX + R * 0.8 * ms)}px) scaleX(${(0, dim_1.f)(Math.max(0.05, mc), 3)})`;
                mark.current.style.opacity = (0, dim_1.f)((0, dim_1.clamp)(mc * 3, 0, 1), 3);
            }
            NOTES.forEach((n, i) => {
                const el = nts.current[i];
                if (!el)
                    return;
                const vis = (0, dim_1.clamp)((Math.abs(Math.sin(r - n.at * Math.PI / 180 + Math.PI / 2)) - 0.82) * 6, 0, 1) * (n.side > 0 ? (hs > 0 ? 1 : 0) : (mc > 0 ? 1 : 0));
                el.style.opacity = (0, dim_1.f)(vis, 3);
                el.style.transform = `translateY(${(0, dim_1.f)((1 - vis) * 4)}px)`;
            });
            const fr = ((Math.round(a / 15) % 24) + 24) % 24;
            tks.current.forEach((t, i) => { if (t) {
                t.style.background = i === fr ? '#f2f2f2' : '#3a3a3a';
                t.style.transform = `scaleY(${i === fr ? 1.5 : 1})`;
            } });
            const d = `${(((Math.round(a) % 360) + 360) % 360)}°`;
            if (deg.current && deg.current.textContent !== d)
                deg.current.textContent = d;
        };
        c.demo(async (g) => {
            await g.wait(1000);
            await g.to(CX + 20, TOP + 24, 500);
            await g.down();
            await g.drag([[CX - 18, TOP + 26]], 1200);
            await g.up();
            await g.wait(1200);
            await g.to(CX - 20, TOP + 24, 500);
            await g.down();
            await g.drag([[CX + 30, TOP + 22]], 200, u => u);
            await g.up();
            await g.wait(3000); // a flick: it spins and slows
            await g.to(W * 0.5, H + 6, 600);
            await g.wait(600);
        });
    });
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("i", { className: "shd2" }), (0, jsx_runtime_1.jsx)("div", { ref: hdl, className: "hdl" }), (0, jsx_runtime_1.jsx)("div", { className: "bdy" }), (0, jsx_runtime_1.jsx)("div", { className: "rim", children: (0, jsx_runtime_1.jsx)("i", {}) }), (0, jsx_runtime_1.jsx)("div", { ref: mark, className: "mark", children: "DW" }), (0, jsx_runtime_1.jsxs)("div", { ref: el => { nts.current[0] = el; }, className: "nt2", style: { left: CX + R + 10, opacity: 0 }, children: [(0, jsx_runtime_1.jsx)("b", {}), (0, jsx_runtime_1.jsx)("i", {}), (0, jsx_runtime_1.jsx)("span", { className: "tx2", style: { color: '#e0e0e0' }, children: L(...NOTES[0].n) })] }), (0, jsx_runtime_1.jsxs)("div", { ref: el => { nts.current[1] = el; }, className: "nt2", style: { right: CX + R - 4 > 0 ? W - CX + 4 : 0, top: TOP + 34, opacity: 0, flexDirection: 'row-reverse' }, children: [(0, jsx_runtime_1.jsx)("b", {}), (0, jsx_runtime_1.jsx)("i", {}), (0, jsx_runtime_1.jsx)("span", { className: "tx2", style: { color: '#e0e0e0' }, children: L(...NOTES[1].n) })] }), (0, jsx_runtime_1.jsx)("span", { className: "tx1", style: { position: 'absolute', left: 10, top: 8 }, children: L('Ceramic mug', '陶瓷马克杯') }), (0, jsx_runtime_1.jsx)("span", { className: "tx3", style: { position: 'absolute', left: 10, top: 17 }, children: L('Drag to turn', '拖动旋转') }), (0, jsx_runtime_1.jsx)("div", { className: "tks", children: Array.from({ length: 24 }, (_, i) => (0, jsx_runtime_1.jsx)("i", { ref: el => { tks.current[i] = el; } }, i)) }), (0, jsx_runtime_1.jsx)("span", { ref: deg, className: "deg tx3" })] }));
}
const buildSpin360 = (s) => (0, w7_1.mount)(s, W, H, 'sn00 dm00', Spin360);
exports.buildSpin360 = buildSpin360;
builders.buildSpin360 = exports.buildSpin360;
}
// @card buildContentsFollow
{
const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildContentsFollow = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
/* 000·36 Contents Follow 目录跟随 — Media. A long article beside its table of contents. Scroll the article (drag or
   wheel; it carries on with momentum) and the contents follow: the marker slides to the section you're reading
   and stretches to its line, which lights up. Tap a heading in the contents and the article glides to it. */
const react_1 = require("react");
const w7_1 = require("../kit/w7");
const dim_1 = require("../kit/dim");
const W = 150, H = 122;
const TX = 10, TY = 14, TL = 15, AX = 56, AY = 8, AW = 86, AH = 106;
const SEC = [
    { h: ['Begin slowly', '慢慢开始'], p: ['Leave the phone in the other room. The first ten minutes of the day are yours, so spend them on something with no screen.', '把手机放在另一个房间。一天的头十分钟属于你，花在没有屏幕的事情上。'] },
    { h: ['Let the light in', '让光进来'], p: ['Open the curtains before anything else. Daylight tells your body the day has started, better than any alarm.', '先拉开窗帘。日光比任何闹钟都更能告诉身体：新的一天开始了。'] },
    { h: ['Make the coffee by hand', '亲手煮咖啡'], p: ['Grind, pour, wait. The four minutes it takes are the point: they give your thoughts time to arrive.', '研磨、冲泡、等待。这四分钟本身就是意义，让思绪慢慢到来。'] },
    { h: ['Walk before work', '上班前走一走'], p: ['A short walk around the block, no podcast. You will notice the street, and you will start the work already awake.', '绕街区走一小圈，不听播客。你会留意到街道，开始工作时已经完全清醒。'] },
];
W7.css(`
.cf00 .toc { position: absolute; left: ${TX}px; top: ${TY}px; width: 42px; }
.cf00 .toc span { position: absolute; left: 6px; width: 38px; font-size: 5.2px; line-height: 1.3; color: #6e6e6e; will-change: color; }
.cf00 .toc span.on { color: #f2f2f2; }
.cf00 .rail1 { position: absolute; left: 0; top: 0; width: 1px; height: ${TL * 4}px; background: #2a2a2a; }
.cf00 .mk2 { position: absolute; left: -.5px; top: 0; width: 2px; border-radius: 1px; background: #f2f2f2; will-change: transform, height; }
.cf00 .vp1 { position: absolute; left: ${AX}px; top: ${AY}px; width: ${AW}px; height: ${AH}px; overflow: hidden; border-radius: 6px; background: #171717; box-shadow: inset 0 0 0 .6px #262626; }
.cf00 .doc { position: absolute; left: 0; top: 0; width: ${AW}px; padding: 6px 7px 40px; will-change: transform; }
.cf00 .doc h5 { margin: 6px 0 3px; font-size: 7px; line-height: 1.2; color: #f0f0f0; }
.cf00 .doc h5:first-child { margin-top: 0; }
.cf00 .doc p { margin: 0 0 4px; font-size: 5.4px; line-height: 1.6; color: #9a9a9a; }
.cf00 .sb { position: absolute; right: 2px; top: 0; width: 1.6px; border-radius: 1px; background: #5a5a5a; will-change: transform, height; }
`);
function ContentsFollow({ c }) {
    (0, w7_1.useLang)();
    const doc = (0, react_1.useRef)(null), hs = (0, react_1.useRef)([]), tocs = (0, react_1.useRef)([]);
    const mk = (0, react_1.useRef)(null), sb = (0, react_1.useRef)(null);
    (0, w7_1.useEngine)(c, () => {
        const y = (0, dim_1.spring)(0, [150, 22]), my = (0, dim_1.spring)(0, [260, 24]), mh = (0, dim_1.spring)(8, [260, 24]);
        let grab = null;
        const tr = new dim_1.Track();
        const max = () => Math.max(0, (doc.current?.offsetHeight ?? AH) - AH);
        const top = (i) => (hs.current[i]?.offsetTop ?? 0) - 4;
        c.h.down = (q) => { if (q.x > AX && q.x < AX + AW && q.y > AY && q.y < AY + AH) {
            grab = { y0: q.y, s0: y.x };
            tr.reset();
            tr.push(0, q.y, c.now);
        } };
        c.h.move = (q) => { if (!grab)
            return; y.snap((0, dim_1.clamp)(grab.s0 - (q.y - grab.y0), -12, max() + 12)); tr.push(0, q.y, c.now); };
        c.h.up = (q) => {
            if (grab) {
                const v = -tr.vel().y;
                y.v = v;
                y.set((0, dim_1.clamp)(y.x + (0, dim_1.project)(v), 0, max()));
                grab = null;
                return;
            }
            const i = SEC.findIndex((_, k) => q.x > TX - 2 && q.x < TX + 46 && q.y > TY + k * TL - 2 && q.y < TY + k * TL + TL - 2);
            if (i >= 0)
                y.set((0, dim_1.clamp)(top(i), 0, max()));
        };
        c.h.wheel = dy => y.set((0, dim_1.clamp)(y.to + Math.sign(dy) * 24, 0, max()));
        c.frame = dt => {
            if (!grab)
                y.step(dt);
            if (doc.current)
                doc.current.style.transform = `translateY(${(0, dim_1.f)(-y.x)}px)`;
            let cur = 0;
            SEC.forEach((_, i) => { if (top(i) <= y.x + 14)
                cur = i; });
            if (y.x >= max() - 2)
                cur = SEC.length - 1;
            const el = tocs.current[cur];
            if (el) {
                my.set(el.offsetTop);
                mh.set(el.offsetHeight);
            }
            my.step(dt);
            mh.step(dt);
            if (mk.current) {
                mk.current.style.transform = `translateY(${(0, dim_1.f)(my.x)}px)`;
                mk.current.style.height = `${(0, dim_1.f)(mh.x)}px`;
            }
            tocs.current.forEach((t, i) => t?.classList.toggle('on', i === cur));
            if (sb.current && doc.current) {
                const hgt = doc.current.offsetHeight, bh = AH * AH / hgt;
                sb.current.style.height = `${(0, dim_1.f)(bh)}px`;
                sb.current.style.transform = `translateY(${(0, dim_1.f)((0, dim_1.clamp)(y.x / Math.max(1, max()), 0, 1) * (AH - bh))}px)`;
            }
        };
        c.demo(async (g) => {
            y.set(0);
            await g.wait(1200);
            await g.to(AX + 40, AY + 80, 500);
            await g.down();
            await g.drag([[AX + 40, AY + 30]], 900);
            await g.up();
            await g.wait(1200);
            await g.down();
            await g.drag([[AX + 40, AY + 60]], 160, u => u);
            await g.wait(30);
            await g.drag([[AX + 40, AY + 20]], 140, u => u);
            await g.up();
            await g.wait(1400);
            await g.tap(TX + 20, TY + 2 * TL + 3);
            await g.wait(1300);
            await g.tap(TX + 20, TY + 0 * TL + 3);
            await g.wait(1300);
            await g.to(W * 0.5, H - 3, 600);
            await g.wait(400);
        });
    });
    return ((0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("span", { className: "tx3", style: { position: 'absolute', left: TX, top: 4 }, children: L('Contents', '目录') }), (0, jsx_runtime_1.jsxs)("div", { className: "toc", children: [(0, jsx_runtime_1.jsx)("i", { className: "rail1" }), (0, jsx_runtime_1.jsx)("i", { ref: mk, className: "mk2" }), SEC.map((s, i) => (0, jsx_runtime_1.jsx)("span", { ref: el => { tocs.current[i] = el; }, style: { top: i * TL }, children: L(...s.h) }, i))] }), (0, jsx_runtime_1.jsxs)("div", { className: "vp1", children: [(0, jsx_runtime_1.jsx)("div", { ref: doc, className: "doc", children: SEC.map((s, i) => (0, jsx_runtime_1.jsxs)(react_1.default.Fragment, { children: [(0, jsx_runtime_1.jsx)("h5", { ref: el => { hs.current[i] = el; }, children: L(...s.h) }), (0, jsx_runtime_1.jsx)("p", { children: L(...s.p) })] }, i)) }), (0, jsx_runtime_1.jsx)("i", { ref: sb, className: "sb" })] })] }));
}
const buildContentsFollow = (s) => (0, w7_1.mount)(s, W, H, 'cf00 dm00', ContentsFollow);
exports.buildContentsFollow = buildContentsFollow;
builders.buildContentsFollow = exports.buildContentsFollow;
}
// @card end
export {builders};
