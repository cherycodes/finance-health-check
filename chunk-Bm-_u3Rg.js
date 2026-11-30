import{n as m,r as p,t as R}from"./chunk-ChTHe1Yx.js";import{t as ne}from"./chunk-sMVU-9Ag.js";import{i as w,r as te}from"./chunk-D3nVKjM1.js";import"./chunk-DGhxOCRg.js";import{n as I,r as _,t as A}from"./chunk-C8w7nQP6.js";import{n as D,t as C}from"./chunk-C69sZ91i.js";import{t as i}from"./chunk-Cs7ZSlHc.js";import{t as N}from"./chunk-TfVvltMh.js";import{a as bt,c as se,i as Ze,n as Qn,o as fn,r as Xe,s as gt,t as $n$1}from"./chunk-G6jmxnFB.js";import{l as se$1,n as Ht,o as _$1,t as E,u as ti}from"./chunk-fK2KMr7c.js";import{b as w$1,f as fe,g as nn$1,l as V,o as N$1,s as Qt}from"./chunk-Bc6u5lxo.js";import{I as oe,_ as We,h as Tt,o as He,r as Bt,u as Nt,v as Y}from"./chunk-CIzsOY_8.js";import{a as ln$1,c as wn$1,i as gn,l as xe,n as P,o as mn$1,s as pn,t as In$1,u as yn}from"./chunk-C5cPpV9g.js";import"./chunk-BS3-cwF8.js";import{_ as wt,c as U,d as Xe$1,m as lo$1,n as Bo$1,p as _t,r as De,s as Te,y as zo$1}from"./chunk-CdkOkmrV.js";import{C as un,S as st,a as He$1,c as Ot,d as Ut,o as Ke,p as Xt,t as Ae$1,u as Re}from"./chunk-6ui8a6Rf.js";import{B as aw,I as _f,R as a0,St as ww,c as Ct,p as En,st as po$1,z as ar$1}from"./chunk-f_4pvKJk.js";import{A as GC,An as fI,Ar as xm,At as Sv,B as Hv,Br as zm,Bt as Um,Dr as xT,E as FT,En as eB,Fn as hy,G as JV,Gn as mS,Gt as Vi,Hr as r,Ht as Uv,I as HT,It as Ub,Jn as ne$1,Jt as WC,Kr as v,L as Hb,Ln as jS,Lr as zb,Lt as Ud,Mn as fo$1,N as Gm,Nr as yS,Nt as Ta,O as Fm,On as ea,Or as xf,Pn as ht$1,Pt as Tm,Q as LT,Qn as os,R as Hf,Rt as Uf,Sn as bo$1,Sr as wm,Ut as Vb,V as IC,Vt as Ur$1,Xn as nn$2,Xt as Wm,Yn as nm,Z as Kg,_n as bT,an as ZC,ar as rm,at as Mm,b as Cm,bn as bm,br as vT,cr as sm,ct as NT,dr as tm,dt as Nv,er as oy,et as Ll,f as Bb,g as C$1,hr as um,i as $u,j as Gb,k as Fs,kt as Sn,lr as tB,lt as Nm,mr as ue,n as $T,nr as qC,o as AT,on as Zb,p as Bl,pn as aT,pt as OT,q as Js,qn as nB,qr as w$2,r as $m,rn as Yb,rr as qb,s as Af,sn as Zm,st as NI,t as $C,tn as YC,ur as tb,v as CT,vr as v$1,wn as ce,xr as wT,xt as Qb,yn as be,zn as jb,zt as Ul}from"./main-3IID6GZS.js";var ia=v((Cn,Rn)=>{"use strict";((n,t)=>{typeof define==`function`&&define.amd?define([],t):typeof Rn==`object`&&typeof Cn<`u`?Rn.exports=t():n.Papa=t()})(Cn,function n(){var t=typeof self<`u`?self:typeof window<`u`?window:t!==void 0?t:{},e=!t.document&&!!t.postMessage,i=t.IS_PAPA_WORKER||!1,r={},m=0,s={};function h(d){return d.charCodeAt(0)===65279?d.slice(1):d}function g(d){this._handle=null,this._finished=!1,this._completed=!1,this._halted=!1,this._input=null,this._baseIndex=0,this._partialLine=``,this._rowCount=0,this._start=0,this._nextChunk=null,this.isFirstChunk=!0,this._completeResults={data:[],errors:[],meta:{}},function(l){var u=ee(l);u.chunkSize=parseInt(u.chunkSize),l.step||l.chunk||(u.chunkSize=null),this._handle=new f(u),(this._handle.streamer=this)._config=u}.call(this,d),this.parseChunk=function(l,u){var M=parseInt(this._config.skipFirstNLines)||0;if(this.isFirstChunk&&0<M){let X=this._config.newline;X||(E=this._config.quoteChar||`"`,X=this._handle.guessLineEndings(l,E)),l=[...l.split(X).slice(M)].join(X)}this.isFirstChunk&&ie(this._config.beforeFirstChunk)&&(E=this._config.beforeFirstChunk(l))!==void 0&&(l=E),this.isFirstChunk=!1,this._halted=!1;var M=this._partialLine+l,E=(this._partialLine=``,this._handle.parse(M,this._baseIndex,!this._finished));if(!this._handle.paused()&&!this._handle.aborted()){if(l=E.meta.cursor,M=(this._finished||(this._partialLine=M.substring(l-this._baseIndex),this._baseIndex=l),E&&E.data&&(this._rowCount+=E.data.length),this._finished||this._config.preview&&this._rowCount>=this._config.preview),i)t.postMessage({results:E,workerId:s.WORKER_ID,finished:M});else if(ie(this._config.chunk)&&!u){if(this._config.chunk(E,this._handle),this._handle.paused()||this._handle.aborted())return void(this._halted=!0);this._completeResults=E=void 0}return this._config.step||this._config.chunk||(this._completeResults.data=this._completeResults.data.concat(E.data),this._completeResults.errors=this._completeResults.errors.concat(E.errors),this._completeResults.meta=E.meta),this._completed||!M||!ie(this._config.complete)||E&&E.meta.aborted||(this._config.complete(this._completeResults,this._input),this._completed=!0),M||E&&E.meta.paused||this._nextChunk(),E}this._halted=!0},this._sendError=function(l){ie(this._config.error)?this._config.error(l):i&&this._config.error&&t.postMessage({workerId:s.WORKER_ID,error:l,finished:!1})}}function P(d){var l;(d=d||{}).chunkSize||(d.chunkSize=s.RemoteChunkSize),g.call(this,d),this._nextChunk=e?function(){this._readChunk(),this._chunkLoaded()}:function(){this._readChunk()},this.stream=function(u){this._input=u,this._nextChunk()},this._readChunk=function(){if(this._finished)this._chunkLoaded();else{if(l=new XMLHttpRequest,this._config.withCredentials&&(l.withCredentials=this._config.withCredentials),e||(l.onload=xe(this._chunkLoaded,this),l.onerror=xe(this._chunkError,this)),l.ontimeout=xe(this._chunkTimeout,this),l.open(this._config.downloadRequestBody?`POST`:`GET`,this._input,!e),this._config.downloadTimeout&&!e&&(l.timeout=this._config.downloadTimeout),this._config.downloadRequestHeaders){var u,M=this._config.downloadRequestHeaders;for(u in M)l.setRequestHeader(u,M[u])}var E;this._config.chunkSize&&(E=this._start+this._config.chunkSize-1,l.setRequestHeader(`Range`,`bytes=`+this._start+`-`+E));try{l.send(this._config.downloadRequestBody)}catch(X){this._chunkError(X.message)}e&&l.status===0&&this._chunkError()}},this._chunkLoaded=function(){l.readyState===4&&(l.status<200||400<=l.status?this._chunkError():(this._start+=this._config.chunkSize||l.responseText.length,this._finished=!this._config.chunkSize||this._start>=(u=>(u=u.getResponseHeader(`Content-Range`))!==null?parseInt(u.substring(u.lastIndexOf(`/`)+1)):-1)(l),this.parseChunk(l.responseText)))},this._chunkError=function(u){u=l.statusText||u,this._sendError(new Error(u))},this._chunkTimeout=function(){this._chunkError(`Request timed out after `+this._config.downloadTimeout+`ms`)}}function R(d){(d=d||{}).chunkSize||(d.chunkSize=s.LocalChunkSize),g.call(this,d);var l,u,M=typeof FileReader<`u`;this.stream=function(E){this._input=E,u=E.slice||E.webkitSlice||E.mozSlice,M?((l=new FileReader).onload=xe(this._chunkLoaded,this),l.onerror=xe(this._chunkError,this)):l=new FileReaderSync,this._nextChunk()},this._nextChunk=function(){this._finished||this._config.preview&&!(this._rowCount<this._config.preview)||this._readChunk()},this._readChunk=function(){var E=this._input,X=(this._config.chunkSize&&(X=Math.min(this._start+this._config.chunkSize,this._input.size),E=u.call(E,this._start,X)),l.readAsText(E,this._config.encoding));M||this._chunkLoaded({target:{result:X}})},this._chunkLoaded=function(E){this._start+=this._config.chunkSize,this._finished=!this._config.chunkSize||this._start>=this._input.size,this.parseChunk(E.target.result)},this._chunkError=function(){this._sendError(l.error)}}function x(d){var l;g.call(this,d=d||{}),this.stream=function(u){return l=u,this._nextChunk()},this._nextChunk=function(){var u,M;if(!this._finished)return u=this._config.chunkSize,l=u?(M=l.substring(0,u),l.substring(u)):(M=l,``),this._finished=!l,this.parseChunk(M)}}function O(d){g.call(this,d=d||{});var l=[],u=!0,M=!1;this.pause=function(){g.prototype.pause.apply(this,arguments),this._input.pause()},this.resume=function(){g.prototype.resume.apply(this,arguments),this._input.resume()},this.stream=function(E){this._input=E,this._input.on(`data`,this._streamData),this._input.on(`end`,this._streamEnd),this._input.on(`error`,this._streamError)},this._checkIsFinished=function(){M&&l.length===1&&(this._finished=!0)},this._nextChunk=function(){this._checkIsFinished(),l.length?this.parseChunk(l.shift()):u=!0},this._streamData=xe(function(E){try{l.push(typeof E==`string`?E:E.toString(this._config.encoding)),u&&(u=!1,this._checkIsFinished(),this.parseChunk(l.shift()))}catch(X){this._streamError(X)}},this),this._streamError=xe(function(E){this._streamCleanUp(),this._sendError(E)},this),this._streamEnd=xe(function(){this._streamCleanUp(),M=!0,this._streamData(``)},this),this._streamCleanUp=xe(function(){this._input.removeListener(`data`,this._streamData),this._input.removeListener(`end`,this._streamEnd),this._input.removeListener(`error`,this._streamError)},this)}function f(d){var l,u,M,E,X=Math.pow(2,53),be=-X,Oe=/^\s*-?(\d+\.?|\.\d+|\d+\.\d+)([eE][-+]?\d+)?\s*$/,Ne=/^((\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d\.\d+([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z)))$/,Z=this,Te=0,w=0,fe=!1,F=!1,G=[],v={data:[],errors:[],meta:{}};function ge(V){return d.skipEmptyLines===`greedy`?V.join(``).trim()===``:V.length===1&&V[0].length===0}function J(){if(v&&M&&(Ie(`Delimiter`,`UndetectableDelimiter`,`Unable to auto-detect delimiting character; defaulted to '`+s.DefaultDelimiter+`'`),M=!1),d.skipEmptyLines&&(v.data=v.data.filter(function(oe){return!ge(oe)})),ae()){let oe=function(ve){G.push(ve)};if(v)if(Array.isArray(v.data[0])){for(var V=0;ae()&&V<v.data.length;V++)v.data[V].forEach(oe);v.data.splice(0,1)}else v.data.forEach(oe)}function b(oe,ve){for(var _e=d.header?{}:[],W=0;W<oe.length;W++){var U=W,S=oe[W],S=((j,he)=>(Re=>(d.dynamicTypingFunction&&d.dynamicTyping[Re]===void 0&&(d.dynamicTyping[Re]=d.dynamicTypingFunction(Re)),(d.dynamicTyping[Re]||d.dynamicTyping)===!0))(j)?he===`true`||he===`TRUE`||he!==`false`&&he!==`FALSE`&&((Re=>{if(Oe.test(Re)&&(Re=parseFloat(Re),be<Re&&Re<X))return 1})(he)?parseFloat(he):Ne.test(he)?new Date(he):he===``?null:he):he)(U=d.header?W>=G.length?`__parsed_extra`:G[W]:U,S=d.transform?d.transform(S,U):S);U===`__parsed_extra`?(_e[U]=_e[U]||[],_e[U].push(S)):_e[U]=S}return d.header&&(W>G.length?Ie(`FieldMismatch`,`TooManyFields`,`Too many fields: expected `+G.length+` fields but parsed `+W,w+ve):W<G.length&&Ie(`FieldMismatch`,`TooFewFields`,`Too few fields: expected `+G.length+` fields but parsed `+W,w+ve)),_e}var me;v&&(d.header||d.dynamicTyping||d.transform)&&(me=1,!v.data.length||Array.isArray(v.data[0])?(v.data=v.data.map(b),me=v.data.length):v.data=b(v.data,0),d.header&&v.meta&&(v.meta.fields=G),w+=me)}function ae(){return d.header&&G.length===0}function Ie(V,b,me,z){V={type:V,code:b,message:me},z!==void 0&&(V.row=z),v.errors.push(V)}ie(d.step)&&(E=d.step,d.step=function(V){v=V,ae()?J():(J(),v.data.length!==0&&(Te+=V.data.length,d.preview&&Te>d.preview?u.abort():(v.data=v.data[0],E(v,Z))))}),this.parse=function(V,b,me){var z=d.quoteChar||`"`,z=(d.newline||(d.newline=this.guessLineEndings(V,z)),M=!1,d.delimiter?ie(d.delimiter)&&(d.delimiter=d.delimiter(V),v.meta.delimiter=d.delimiter):((z=((oe,ve,_e,W,U)=>{var S,j,he,Re;U=U||[`,`,`	`,`|`,`;`,s.RECORD_SEP,s.UNIT_SEP];for(var ut=0;ut<U.length;ut++){for(var qe,Gt=U[ut],we=0,Ke=0,Me=0,$e=(he=void 0,new Q({comments:W,delimiter:Gt,newline:ve,preview:10}).parse(oe)),nt=0;nt<$e.data.length;nt++)_e&&ge($e.data[nt])?Me++:(qe=$e.data[nt].length,Ke+=qe,he===void 0?he=qe:0<qe&&(we+=Math.abs(qe-he),he=qe));0<$e.data.length&&(Ke/=$e.data.length-Me),1.99<Ke&&(j===void 0||we<j||we===j&&Re<Ke)&&(j=we,S=Gt,Re=Ke)}return{successful:!!(d.delimiter=S),bestDelimiter:S}})(V,d.newline,d.skipEmptyLines,d.comments,d.delimitersToGuess)).successful?d.delimiter=z.bestDelimiter:(M=!0,d.delimiter=s.DefaultDelimiter),v.meta.delimiter=d.delimiter),ee(d));return z.header=ae(),d.preview&&d.header&&z.preview++,l=V,u=new Q(z),v=u.parse(l,b,me),J(),fe?{meta:{paused:!0}}:v||{meta:{paused:!1}}},this.paused=function(){return fe},this.pause=function(){fe=!0,u.abort(),l=ie(d.chunk)?``:l.substring(u.getCharIndex())},this.resume=function(){Z.streamer._halted?(fe=!1,Z.streamer.parseChunk(l,!0)):setTimeout(Z.resume,3)},this.aborted=function(){return F},this.abort=function(){F=!0,u.abort(),v.meta.aborted=!0,ie(d.complete)&&d.complete(v),l=``},this.guessLineEndings=function(oe,z){oe=oe.substring(0,1048576);var z=new RegExp(N(z)+`([^]*?)`+N(z),`gm`),me=(oe=oe.replace(z,``)).split(`\r`),z=oe.split(`
`),oe=1<z.length&&z[0].length<me[0].length;if(me.length===1||oe)return`
`;for(var ve=0,_e=0;_e<me.length;_e++)me[_e][0]===`
`&&ve++;return ve>=me.length/2?`\r
`:`\r`}}function N(d){return d.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`)}function Q(d){var l=(d=d||{}).delimiter,u=d.newline,M=d.comments,E=d.step,X=d.preview,be=d.fastMode,Oe=null,Ne=!1,Z=d.quoteChar==null?`"`:d.quoteChar,Te=Z;if(d.escapeChar!==void 0&&(Te=d.escapeChar),(typeof l!=`string`||-1<s.BAD_DELIMITERS.indexOf(l))&&(l=`,`),M===l)throw new Error(`Comment character same as delimiter`);M===!0?M=`#`:(typeof M!=`string`||-1<s.BAD_DELIMITERS.indexOf(M))&&(M=!1),u!==`
`&&u!==`\r`&&u!==`\r
`&&(u=`
`);var w=0,fe=!1;this.parse=function(F,G,v){if(typeof F!=`string`)throw new Error(`Input must be a string`);var ge=F.length,J=l.length,ae=u.length,Ie=M.length,V=ie(E),b=[],me=[],z=[],oe=w=0;if(!F)return we();if(be||be!==!1&&F.indexOf(Z)===-1){for(var ve=F.split(u),_e=0;_e<ve.length;_e++){if(z=ve[_e],w+=z.length,_e!==ve.length-1)w+=u.length;else if(v)return we();if(!M||z.substring(0,Ie)!==M){if(V){if(b=[],Re(z.split(l)),Ke(),fe)return we()}else Re(z.split(l));if(X&&X<=_e)return b=b.slice(0,X),we(!0)}}return we()}for(var W=F.indexOf(l,w),U=F.indexOf(u,w),S=new RegExp(N(Te)+N(Z),`g`),j=F.indexOf(Z,w);;)if(F[w]===Z)for(j=w,w++;;){if((j=F.indexOf(Z,j+1))===-1)return v||me.push({type:`Quotes`,code:`MissingQuotes`,message:`Quoted field unterminated`,row:b.length,index:w}),qe();if(j===ge-1)return qe(F.substring(w,j).replace(S,Z));if(Z===Te&&F[j+1]===Te)j++;else if(Z===Te||j===0||F[j-1]!==Te){W!==-1&&W<j+1&&(W=F.indexOf(l,j+1));var he=ut((U=U!==-1&&U<j+1?F.indexOf(u,j+1):U)===-1?W:Math.min(W,U));if(F.substr(j+1+he,J)===l){z.push(F.substring(w,j).replace(S,Z)),F[w=j+1+he+J]!==Z&&(j=F.indexOf(Z,w)),W!==-1&&W<w&&(W=F.indexOf(l,w)),U!==-1&&U<w&&(U=F.indexOf(u,w));break}if(he=ut(U),F.substring(j+1+he,j+1+he+ae)===u){if(z.push(F.substring(w,j).replace(S,Z)),Gt(j+1+he+ae),W!==-1&&W<w&&(W=F.indexOf(l,w)),j=F.indexOf(Z,w),V&&(Ke(),fe))return we();if(X&&b.length>=X)return we(!0);break}me.push({type:`Quotes`,code:`InvalidQuotes`,message:`Trailing quote on quoted field is malformed`,row:b.length,index:w}),j++}}else if(M&&z.length===0&&F.substring(w,w+Ie)===M){if(U===-1)return we();w=U+ae,U=F.indexOf(u,w),W!==-1&&W<w&&(W=F.indexOf(l,w))}else if(W!==-1&&(W<U||U===-1))z.push(F.substring(w,W)),w=W+J,W=F.indexOf(l,w);else{if(U===-1)break;if(z.push(F.substring(w,U)),Gt(U+ae),V&&(Ke(),fe))return we();if(X&&b.length>=X)return we(!0)}return qe();function Re(Me){b.push(Me),oe=w}function ut(Me){var $e=0;return $e=Me!==-1&&(Me=F.substring(j+1,Me))&&Me.trim()===``?Me.length:$e}function qe(Me){return v||(Me===void 0&&(Me=F.substring(w)),z.push(Me),w=ge,Re(z),V&&Ke()),we()}function Gt(Me){w=Me,Re(z),z=[],U=F.indexOf(u,w)}function we(Me){if(d.header&&!G&&b.length&&!Ne){var $e=b[0],nt=Object.create(null),_n=new Set($e);let Un=!1;for(let gt=0;gt<$e.length;gt++){let je=h($e[gt]);if(nt[je=ie(d.transformHeader)?d.transformHeader(je,gt):je]){let Ut,zn=nt[je];for(;Ut=je+`_`+zn,zn++,_n.has(Ut););_n.add(Ut),$e[gt]=Ut,nt[je]++,Un=!0,(Oe=Oe===null?{}:Oe)[Ut]=je}else nt[je]=1,$e[gt]=je;_n.add(je)}Un&&console.warn(`Duplicate headers found and renamed.`),Ne=!0}return{data:b,errors:me,meta:{delimiter:l,linebreak:u,aborted:fe,truncated:!!Me,cursor:oe+(G||0),renamedHeaders:Oe}}}function Ke(){E(we()),b=[],me=[]}},this.abort=function(){fe=!0},this.getCharIndex=function(){return w}}function Fe(d){var l=d.data,u=r[l.workerId],M=!1;if(l.error)u.userError(l.error,l.file);else if(l.results&&l.results.data){var E={abort:function(){M=!0,se(l.workerId,{data:[],errors:[],meta:{aborted:!0}})},pause:Pe,resume:Pe};if(ie(u.userStep)){for(var X=0;X<l.results.data.length&&(u.userStep({data:l.results.data[X],errors:l.results.errors,meta:l.results.meta},E),!M);X++);delete l.results}else ie(u.userChunk)&&(u.userChunk(l.results,E,l.file),delete l.results)}l.finished&&!M&&se(l.workerId,l.results)}function se(d,l){var u=r[d];ie(u.userComplete)&&u.userComplete(l),u.terminate(),delete r[d]}function Pe(){throw new Error(`Not implemented.`)}function ee(d){if(typeof d!=`object`||d===null)return d;var l,u=Array.isArray(d)?[]:{};for(l in d)u[l]=ee(d[l]);return u}function xe(d,l){return function(){d.apply(l,arguments)}}function ie(d){return typeof d==`function`}return s.parse=function(d,l){var u=(l=l||{}).dynamicTyping||!1;if(ie(u)&&(l.dynamicTypingFunction=u,u={}),l.dynamicTyping=u,l.transform=!!ie(l.transform)&&l.transform,l.downloadTimeout!==void 0){var u=parseInt(l.downloadTimeout);if(isNaN(u))throw new Error(`Config downloadTimeout value (`+l.downloadTimeout+`) not parsable by parseInt(val).`);l.downloadTimeout=u}if(!l.worker||!s.WORKERS_SUPPORTED)return u=null,s.NODE_STREAM_INPUT,typeof d==`string`?(d=h(d),u=new(l.download?P:x)(l)):d.readable===!0&&ie(d.read)&&ie(d.on)?u=new O(l):(t.File&&d instanceof File||d instanceof Object)&&(u=new R(l)),u.stream(d);(u=(()=>{var M;return!!s.WORKERS_SUPPORTED&&(M=(()=>{var E=t.URL||t.webkitURL||null,X=n.toString();return s.BLOB_URL||(s.BLOB_URL=E.createObjectURL(new Blob([`var global = (function() { if (typeof self !== 'undefined') { return self; } if (typeof window !== 'undefined') { return window; } if (typeof global !== 'undefined') { return global; } return {}; })(); global.IS_PAPA_WORKER=true; `,`(`,X,`)();`],{type:`text/javascript`})))})(),(M=new t.Worker(M)).onmessage=Fe,M.id=m++,r[M.id]=M)})()).userStep=l.step,u.userChunk=l.chunk,u.userComplete=l.complete,u.userError=l.error,l.step=ie(l.step),l.chunk=ie(l.chunk),l.complete=ie(l.complete),l.error=ie(l.error),delete l.worker,u.postMessage({input:d,config:l,workerId:u.id})},s.unparse=function(d,l){var u=!1,M=!0,E=`,`,X=`\r
`,be=`"`,Oe=be+be,Ne=!1,Z=null,Te=!1,w=((()=>{if(typeof l==`object`){if(typeof l.delimiter!=`string`||s.BAD_DELIMITERS.filter(function(G){return l.delimiter.indexOf(G)!==-1}).length||(E=l.delimiter),typeof l.quotes!=`boolean`&&typeof l.quotes!=`function`&&!Array.isArray(l.quotes)||(u=l.quotes),typeof l.skipEmptyLines!=`boolean`&&typeof l.skipEmptyLines!=`string`||(Ne=l.skipEmptyLines),typeof l.newline==`string`&&(X=l.newline),typeof l.quoteChar==`string`&&(be=l.quoteChar,Oe=be+be),typeof l.header==`boolean`&&(M=l.header),Array.isArray(l.columns)){if(l.columns.length===0)throw new Error(`Option columns is empty`);Z=l.columns}l.escapeChar!==void 0&&(Oe=l.escapeChar+be),l.escapeFormulae instanceof RegExp?Te=l.escapeFormulae:typeof l.escapeFormulae==`boolean`&&l.escapeFormulae&&(Te=/^[=+\-@\t\r].*$/)}})(),new RegExp(N(be),`g`));if(typeof d==`string`&&(d=JSON.parse(d)),Array.isArray(d)){if(!d.length)return fe(Z,d,Ne);if(Array.isArray(d[0]))return fe(null,d,Ne);if(typeof d[0]==`object`)return fe(Z||Object.keys(d[0]),d,Ne)}else if(typeof d==`object`)return typeof d.data==`string`&&(d.data=JSON.parse(d.data)),Array.isArray(d.data)&&(d.fields||(d.fields=d.meta&&d.meta.fields||Z),d.fields||(d.fields=Array.isArray(d.data[0])?d.fields:typeof d.data[0]==`object`?Object.keys(d.data[0]):[]),Array.isArray(d.data[0])||typeof d.data[0]==`object`||(d.data=[d.data])),fe(d.fields||[],d.data||[],Ne);throw new Error(`Unable to serialize unrecognized input`);function fe(G,v,ge){var J=``,ae=(typeof G==`string`&&(G=JSON.parse(G)),typeof v==`string`&&(v=JSON.parse(v)),Array.isArray(G)&&0<G.length),Ie=!Array.isArray(v[0]);if(ae&&M){for(var V=0;V<G.length;V++)0<V&&(J+=E),J+=F(G[V],V);0<v.length&&(J+=X)}for(var b=0;b<v.length;b++){var me=(ae?G:v[b]).length,z=!1,oe=ae?Object.keys(v[b]).length===0:v[b].length===0;if(ge&&!ae&&(z=ge===`greedy`?v[b].join(``).trim()===``:v[b].length===1&&(v[b][0]==null||v[b][0].length===0)),ge===`greedy`&&ae){for(var ve=[],_e=0;_e<me;_e++){var W=Ie?G[_e]:_e;ve.push(v[b][W])}z=ve.join(``).trim()===``}if(!z){for(var U=0;U<me;U++){0<U&&!oe&&(J+=E);var S=ae&&Ie?G[U]:U;J+=F(v[b][S],U)}b<v.length-1&&(!ge||0<me&&!oe)&&(J+=X)}}return J}function F(G,v){var ge,J,ae;return G==null?``:G.constructor===Date?isNaN(G.getTime())?``:G.toISOString():(ae=!1,ge=G.toString(),Te&&typeof G!=`number`&&typeof G!=`bigint`&&typeof G!=`boolean`&&Te.test(ge)&&(G=ge=`'`+ge,ae=!0),J=ge.replace(w,Oe),(ae=ae||u===!0||typeof u==`function`&&u(G,v)||Array.isArray(u)&&u[v]||((Ie,V)=>{for(var b=0;b<V.length;b++)if(-1<Ie.indexOf(V[b]))return!0;return!1})(J,s.BAD_DELIMITERS)||-1<J.indexOf(E)||-1<ge.indexOf(be)||J.charAt(0)===` `||J.charAt(J.length-1)===` `)?be+J+be:J)}},s.RECORD_SEP=``,s.UNIT_SEP=``,s.BYTE_ORDER_MARK=`﻿`,s.BAD_DELIMITERS=[`\r`,`
`,`"`,s.BYTE_ORDER_MARK],s.WORKERS_SUPPORTED=!e&&!!t.Worker,s.NODE_STREAM_INPUT=1,s.LocalChunkSize=10485760,s.RemoteChunkSize=5242880,s.DefaultDelimiter=`,`,s.Parser=Q,s.ParserHandle=f,s.NetworkStreamer=P,s.FileStreamer=R,s.StringStreamer=x,s.ReadableStreamStreamer=O,i&&(t.onmessage=function(d){d=d.data,s.WORKER_ID===void 0&&d&&(s.WORKER_ID=d.workerId),typeof d.input==`string`?t.postMessage({workerId:s.WORKER_ID,results:s.parse(d.input,d.config),finished:!0}):(t.File&&d.input instanceof File||d.input instanceof Object)&&(d=s.parse(d.input,d.config))&&t.postMessage({workerId:s.WORKER_ID,results:d,finished:!0})}),(P.prototype=Object.create(g.prototype)).constructor=P,(R.prototype=Object.create(g.prototype)).constructor=R,(x.prototype=Object.create(x.prototype)).constructor=x,(O.prototype=Object.create(g.prototype)).constructor=O,s})});var Mn=w$2(ia());function aa(n){let t=n.charCodeAt(0)===65279?n.slice(1):n,e=Mn.default.parse(t,{header:!0,skipEmptyLines:`greedy`,transformHeader:s=>s.trim(),transform:s=>s.trim()}),i=e.meta.fields??[];return{headers:i,rows:e.data.map(s=>{let h={};for(let g of i)h[g]=s[g]??``;return h}),cells:Mn.default.parse(t,{skipEmptyLines:`greedy`,transform:s=>s.trim()}).data.slice(1)}}function Pn(n){return n.map(t=>t.trim().toLowerCase()).join(`|`)}var Sa={record_type:[`record_type`,`record type`],date:[`date`,`transaction date`,`posted date`,`posting date`,`trans date`],description:[`description`,`name`,`merchant`,`payee`,`memo`,`details`],amount:[`amount`,`transaction amount`,`value`],category:[`category`,`categories`],account:[`account`,`account name`,`account_name`],notes:[`notes`,`note`],account_type:[`account_type`,`account type`]};function oa(n,t){let e={},i=/* @__PURE__ */ new Set,r=new Map(n.map(s=>[s.trim().toLowerCase(),s]));for(let s of E){let g=(Sa[s]??[s]).map(P=>r.get(P)).find(P=>P!==void 0&&!i.has(P));g!==void 0&&(e[s]=g,i.add(g))}let m=(s,h)=>{if(e[s]!==void 0)return;let g=n.find(P=>{if(i.has(P))return!1;let R=t.map(x=>x[P]??``).filter(x=>x!==``);return R.length>0&&R.every(h)});g!==void 0&&(e[s]=g,i.add(g))};return m(`date`,s=>aw(s)!==null),m(`amount`,s=>ww(s)!==null),{columns:e,flipSign:!1}}function ra(n,t,e){let i=h=>t.columns[h],r=e.map(h=>h.trim().toUpperCase()).filter(h=>h!==``),m=0,s=0;for(let h of n){let g=(h[i(`category`)??``]??``).trim().toLowerCase(),P=(h[i(`description`)??``]??``).toUpperCase(),R=g===`income`||r.some(O=>P.includes(O)),x=ww(h[i(`amount`)??``]??``);!R||x===null||(m++,x<0&&s++)}return m===0?0:s/m}function xn(n,t){return n.map(e=>{let i={};for(let r of E){let m=t.columns[r];i[r]=m===void 0?``:(e[m]??``).trim()}return i.record_type===``&&(i.record_type=`transaction`),t.flipSign&&(i.amount=Ea(i.amount)),i})}function Ea(n){let t=ww(n);if(t===null)return n;let e=-t,i=Math.abs(e),r=`${Math.trunc(i/100)}.${String(i%100).padStart(2,`0`)}`;return e<0?`-`+r:r}var va=(n,t)=>t.id;function Ca(n,t){if(n&1&&(Fs(0,`p`,14),wm(1,1),rm(2,`strong`,15),Cm(),Ll()),n&2){let e=Ub(2);NI(2),bm(e.rows().length),Bb(1)}}function Ra(n,t){if(n&1&&(Fs(0,`p`,14),wm(1,2),rm(2,`strong`,15),Cm(),Ll()),n&2){let e=Ub(2);NI(2),bm(e.rows().length),Bb(1)}}function Ma(n,t){if(n&1&&(Fs(0,`h2`,12),Bl(1),jb(2,0),ea(),vT(3,` `),rm(4,`app-info-tooltip`,13),Ll(),$C(5,Ca,3,1,`p`,14)(6,Ra,3,1,`p`,14)),n&2){let e=Ub();NI(5),GC(e.rows().length===1?5:6)}}function Pa(n,t){n&1&&(Fs(0,`h2`,16),Bl(1),jb(2,3),ea(),vT(3,` `),rm(4,`app-info-tooltip`,17),Ll(),Fs(5,`p`,14),jb(6,4),Ll())}function xa(n,t){n&1&&(Bl(0),jb(1,5),ea())}function Ia(n,t){n&1&&(Bl(0),jb(1,6),ea())}function wa(n,t){n&1&&(Bl(0),jb(1,7),ea()),n&2&&(NI(),bm(t),Bb(1))}function Oa(n,t){n&1&&(Bl(0),jb(1,8),ea())}function Na(n,t){if(n&1){let e=tb();Fs(0,`li`,11)(1,`span`,18),$C(2,wa,2,1,`ng-container`)(3,Oa,2,0,`ng-container`),Ll(),Fs(4,`span`,19),vT(5),Fs(6,`span`,14),vT(7),Ll()(),Fs(8,`span`,20),vT(9),OT(10,`money`),Ll(),Fs(11,`app-category-select`,21),Tm(`picked`,function(r){let m=Af(e).$implicit,s=Ub();return xf(s.set(m.id,r))}),Ll()()}if(n&2){let e,i=t.$implicit,r=Ub();NI(2),GC((e=r.rowNumbers()[i.id])?2:3,e),NI(3),Ul(` `,i.description,` `),NI(2),$m(`· `,i.date,` · `,i.account),NI(2),Um(FT(10,8,i.amount)),NI(2),nm(`label`,r.categoryFor(i.description))(`placeholder`,i.category?null:r.noCategory)(`value`,r.picks()[i.id]??i.category)}}var tn=class n{rows=eB.required();guessed=eB(!1);rowNumbers=eB({});picks=tB({});noCategory=$localize`No category yet`;set(t,e){let i=r({},this.picks()),r$1=this.rows().find(m=>m.id===t)?.category;e&&e!==r$1?i[t]=e:delete i[t],this.picks.set(i)}categoryFor(t){return $localize`Category for ${t}`}static ɵfac=function(e){return new(e||n)};static ɵcmp=IC({type:n,selectors:[[`app-bank-categories`]],inputs:{rows:[1,`rows`],guessed:[1,`guessed`],rowNumbers:[1,`rowNumbers`],picks:[1,`picks`]},outputs:{picks:`picksChange`},decls:11,vars:6,consts:()=>{let t;t=$localize`These rows came with no category, so the app chose one from its built-in list of common shops, payroll words and bank words. Nothing is sent anywhere.`;let e;e=$localize`Categories the app chose`;let i;i=$localize`${`�#2�`}:START_TAG_STRONG:${`�0�`}:INTERPOLATION:${`�/#2�`}:CLOSE_TAG_STRONG: transaction got a category from the app's built-in list. Change any that are wrong here, or later on the Transactions screen, where they are marked "category chosen by the app". Your choice is remembered for next time. `;let r;r=$localize`${`�#2�`}:START_TAG_STRONG:${`�0�`}:INTERPOLATION:${`�/#2�`}:CLOSE_TAG_STRONG: transactions got a category from the app's built-in list. Change any that are wrong here, or later on the Transactions screen, where they are marked "category chosen by the app". Your choice is remembered for next time. `;let m;m=$localize`These rows came with no category, and neither your earlier choices nor the app's built-in list matched them.`;let s;s=$localize`Choose a category`;let h;h=$localize` Optional. A row left without a category counts as Uncategorized. Next time the same description comes in, it gets the category you pick here. `;let g;g=$localize`Show them`;let P;P=$localize`Rows with no category`;let R;R=$localize`Row ${`�0�`}:INTERPOLATION:`;let x;return x=$localize`:A row that came from a bank connection, not a file:Bank`,[e,i,r,s,h,g,P,R,x,[1,`panel`],[3,`open`],[`data-row`,`needs-category`],[`id`,`guessed-cat-title`],[`text`,t,`section`,`8.12.11`],[1,`muted`,`small`],[`data-metric`,`guessed-count`],[`id`,`bank-cat-title`],[`text`,m,`section`,`8.12.8`],[`data-field`,`row-number`,1,`row-no`,`muted`,`small`],[1,`what`],[1,`amount`],[`dataInput`,`bank-category`,3,`picked`,`label`,`placeholder`,`value`]]},template:function(e,i){e&1&&(Fs(0,`section`,9),$C(1,Ma,7,1)(2,Pa,7,0),Fs(3,`details`,10)(4,`summary`),$C(5,xa,2,0,`ng-container`)(6,Ia,2,0,`ng-container`),vT(7),Ll(),Fs(8,`ul`),ZC(9,Na,12,10,`li`,11,va),Ll()()()),e&2&&(tm(`data-panel`,i.guessed()?`guessed-categories`:`bank-categories`)(`aria-labelledby`,i.guessed()?`guessed-cat-title`:`bank-cat-title`),NI(),GC(i.guessed()?1:2),NI(2),nm(`open`,!i.guessed()),NI(2),GC(i.guessed()?5:6),NI(2),Ul(` (`,i.rows().length,`) `),NI(2),YC(i.rows()))},dependencies:[te,N,i],styles:[`[_nghost-%COMP%]{display:block}ul[_ngcontent-%COMP%]{list-style:none;margin:0;padding:0}li[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;align-items:center;gap:.375rem 1rem;padding:.5rem 0;border-top:1px solid var(--%NS%app-border)}.row-no[_ngcontent-%COMP%]{flex:0 0 4rem}.what[_ngcontent-%COMP%]{flex:1 1 14rem;min-width:0}.amount[_ngcontent-%COMP%]{font-variant-numeric:tabular-nums}select[_ngcontent-%COMP%]{max-width:100%}summary[_ngcontent-%COMP%]{cursor:pointer;padding:.25rem 0}`]})};var nn=(()=>{class n{labelPosition=`after`;static ɵfac=function(i){return new(i||n)};static ɵcmp=(function(){return IC({type:n,selectors:[[``,`mat-internal-form-field`,``]],hostAttrs:[1,`mdc-form-field`,`mat-internal-form-field`],hostVars:2,hostBindings:function(r,m){r&2&&Fm(`mdc-form-field--align-end`,m.labelPosition===`before`)},inputs:{labelPosition:`labelPosition`},ngContentSelectors:[`*`],decls:1,vars:0,template:function(r,m){r&1&&(zb(),Gb(0))},styles:[`.mat-internal-form-field {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  display: inline-flex;
  align-items: center;
  vertical-align: middle;
}
.mat-internal-form-field > label, .mat-internal-form-field > .mat-internal-form-field-label {
  margin-left: 0;
  margin-right: auto;
  padding-left: 4px;
  padding-right: 0;
  order: 0;
}
[dir=rtl] .mat-internal-form-field > label, [dir=rtl] .mat-internal-form-field > .mat-internal-form-field-label {
  margin-left: auto;
  margin-right: 0;
  padding-left: 0;
  padding-right: 4px;
}

.mdc-form-field--align-end > label, .mdc-form-field--align-end > .mat-internal-form-field-label {
  margin-left: auto;
  margin-right: 0;
  padding-left: 0;
  padding-right: 4px;
  order: -1;
}
[dir=rtl] .mdc-form-field--align-end .mdc-form-field--align-end label, [dir=rtl] .mdc-form-field--align-end .mdc-form-field--align-end .mat-internal-form-field-label {
  margin-left: 0;
  margin-right: auto;
  padding-left: 4px;
  padding-right: 0;
}
`],encapsulation:2})})()}return n})();var In={color:`accent`,clickAction:`check-indeterminate`,disabledInteractive:!1};var Aa=new C$1(`mat-checkbox-default-options`,{providedIn:`root`,factory:()=>In});var Ae=(function(n){return n[n.Init=0]=`Init`,n[n.Checked=1]=`Checked`,n[n.Unchecked=2]=`Unchecked`,n[n.Indeterminate=3]=`Indeterminate`,n})(Ae||{});var wn=class{source;checked};var ht=(()=>{class n{_elementRef=v$1(Sn);_changeDetectorRef=v$1(hy);_ngZone=v$1(ue);_animationsDisabled=U();_options=v$1(Aa,{optional:!0});_injector=v$1(ce);_signalFormField=null;focus(){this._inputElement.nativeElement.focus()}_createChangeEvent(e){let i=new wn;return i.source=this,i.checked=e,i}_getAnimationTargetElement(){return this._inputElement?.nativeElement}_animationClasses={uncheckedToChecked:`mdc-checkbox--anim-unchecked-checked`,uncheckedToIndeterminate:`mdc-checkbox--anim-unchecked-indeterminate`,checkedToUnchecked:`mdc-checkbox--anim-checked-unchecked`,checkedToIndeterminate:`mdc-checkbox--anim-checked-indeterminate`,indeterminateToChecked:`mdc-checkbox--anim-indeterminate-checked`,indeterminateToUnchecked:`mdc-checkbox--anim-indeterminate-unchecked`};ariaLabel=``;ariaLabelledby=null;ariaDescribedby;ariaExpanded;ariaControls;ariaOwns;_uniqueId;id;get inputId(){return`${this.id||this._uniqueId}-input`}required=!1;labelPosition=`after`;name=null;change=new ht$1;indeterminateChange=new ht$1;value;disableRipple=!1;_inputElement;tabIndex;color;disabledInteractive;_onTouched=()=>{};_currentAnimationClass=``;_currentCheckState=Ae.Init;_controlValueAccessorChangeFn=()=>{};_validatorChangeFn=()=>{};constructor(){v$1(He$1).load(Te);let e=v$1(new oy(`tabindex`),{optional:!0});this._options=this._options||In,this.color=this._options.color||In.color,this.tabIndex=e==null?0:parseInt(e)||0,this.id=this._uniqueId=v$1(Re).getId(`mat-mdc-checkbox-`),this.disabledInteractive=this._options?.disabledInteractive??!1}ngOnChanges(e){e.required&&this._validatorChangeFn()}ngOnInit(){this._signalFormField=this._injector.get(fn,void 0,{optional:!0,self:!0})}ngAfterViewInit(){this._syncIndeterminate(this.indeterminate)}get checked(){return this._checked}set checked(e){e!=this.checked&&(this._checked=e,this._changeDetectorRef.markForCheck())}_checked=!1;get disabled(){return this._disabled}set disabled(e){e!==this.disabled&&(this._disabled=e,this._changeDetectorRef.markForCheck())}_disabled=!1;get indeterminate(){return this._indeterminate()}set indeterminate(e){let i=e!=this._indeterminate();this._indeterminate.set(e),i&&(e?this._transitionCheckState(Ae.Indeterminate):this._transitionCheckState(this.checked?Ae.Checked:Ae.Unchecked),this.indeterminateChange.emit(e)),this._syncIndeterminate(e)}_indeterminate=os(!1);_isRippleDisabled(){return this.disableRipple||this.disabled}_onLabelTextChange(){this._changeDetectorRef.detectChanges()}writeValue(e){this.checked=!!e}registerOnChange(e){this._controlValueAccessorChangeFn=e}registerOnTouched(e){this._onTouched=e}setDisabledState(e){this.disabled=e}validate(e){return this.required&&e.value!==!0&&!this._signalFormField?{required:!0}:null}registerOnValidatorChange(e){this._validatorChangeFn=e}_transitionCheckState(e){let i=this._currentCheckState,r=this._getAnimationTargetElement();if(!(i===e||!r)&&(this._currentAnimationClass&&r.classList.remove(this._currentAnimationClass),this._currentAnimationClass=this._getAnimationClassForCheckStateTransition(i,e),this._currentCheckState=e,this._currentAnimationClass.length>0)){r.classList.add(this._currentAnimationClass);let m=this._currentAnimationClass;this._ngZone.runOutsideAngular(()=>{setTimeout(()=>{r.classList.remove(m)},1e3)})}}_emitChangeEvent(){this._controlValueAccessorChangeFn(this.checked),this.change.emit(this._createChangeEvent(this.checked)),this._inputElement&&(this._inputElement.nativeElement.checked=this.checked)}toggle(){this.checked=!this.checked,this._controlValueAccessorChangeFn(this.checked)}_handleInputClick(){let e=this._options?.clickAction;!this.disabled&&e!==`noop`?(this.indeterminate&&e!==`check`&&Promise.resolve().then(()=>{this._indeterminate.set(!1),this.indeterminateChange.emit(!1)}),this._checked=!this._checked,this._transitionCheckState(this._checked?Ae.Checked:Ae.Unchecked),this._emitChangeEvent()):(this.disabled&&this.disabledInteractive||!this.disabled&&e===`noop`)&&(this._inputElement.nativeElement.checked=this.checked,this._inputElement.nativeElement.indeterminate=this.indeterminate)}_onInteractionEvent(e){e.stopPropagation()}_onBlur(){Promise.resolve().then(()=>{this._onTouched(),this._changeDetectorRef.markForCheck()})}_getAnimationClassForCheckStateTransition(e,i){if(this._animationsDisabled)return``;switch(e){case Ae.Init:if(i===Ae.Checked)return this._animationClasses.uncheckedToChecked;if(i==Ae.Indeterminate)return this._checked?this._animationClasses.checkedToIndeterminate:this._animationClasses.uncheckedToIndeterminate;break;case Ae.Unchecked:return i===Ae.Checked?this._animationClasses.uncheckedToChecked:this._animationClasses.uncheckedToIndeterminate;case Ae.Checked:return i===Ae.Unchecked?this._animationClasses.checkedToUnchecked:this._animationClasses.checkedToIndeterminate;case Ae.Indeterminate:return i===Ae.Checked?this._animationClasses.indeterminateToChecked:this._animationClasses.indeterminateToUnchecked}return``}_syncIndeterminate(e){let i=this._inputElement;i&&(i.nativeElement.indeterminate=e)}_onInputClick(){this._handleInputClick()}_preventBubblingFromLabel(e){e.target&&this._inputElement&&e.target!==this._inputElement.nativeElement&&e.stopPropagation()}static ɵfac=function(i){return new(i||n)};static ɵcmp=(function(){let e=[`input`];return IC({type:n,selectors:[[`mat-checkbox`]],viewQuery:function(m,s){if(m&1&&Nm(e,5),m&2){let h;qb(h=Zb())&&(s._inputElement=h.first)}},hostAttrs:[1,`mat-mdc-checkbox`],hostVars:16,hostBindings:function(m,s){m&2&&(um(`id`,s.id),tm(`tabindex`,null)(`aria-label`,null)(`aria-labelledby`,null),aT(s.color?`mat-`+s.color:`mat-accent`),Fm(`_mat-animation-noopable`,s._animationsDisabled)(`mdc-checkbox--disabled`,s.disabled)(`mat-mdc-checkbox-disabled`,s.disabled)(`mat-mdc-checkbox-checked`,s.checked)(`mat-mdc-checkbox-disabled-interactive`,s.disabledInteractive))},inputs:{ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],ariaDescribedby:[0,`aria-describedby`,`ariaDescribedby`],ariaExpanded:[2,`aria-expanded`,`ariaExpanded`,mS],ariaControls:[0,`aria-controls`,`ariaControls`],ariaOwns:[0,`aria-owns`,`ariaOwns`],id:`id`,required:[2,`required`,`required`,mS],labelPosition:`labelPosition`,name:`name`,value:`value`,disableRipple:[2,`disableRipple`,`disableRipple`,mS],tabIndex:[2,`tabIndex`,`tabIndex`,r=>r==null?void 0:yS(r)],color:`color`,disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,mS],checked:[2,`checked`,`checked`,mS],disabled:[2,`disabled`,`disabled`,mS],indeterminate:[2,`indeterminate`,`indeterminate`,mS]},outputs:{change:`change`,indeterminateChange:`indeterminateChange`},exportAs:[`matCheckbox`],features:[NT([{provide:w$1,useExisting:Vi(()=>n),multi:!0},{provide:N$1,useExisting:n,multi:!0}]),$u],ngContentSelectors:[`*`],decls:15,vars:23,consts:[[`checkbox`,``],[`input`,``],[`label`,``],[`mat-internal-form-field`,``,3,`click`,`labelPosition`,`for`],[1,`mdc-checkbox`],[`aria-hidden`,`true`,1,`mat-mdc-checkbox-touch-target`],[`type`,`checkbox`,1,`mdc-checkbox__native-control`,3,`blur`,`click`,`change`,`checked`,`indeterminate`,`disabled`,`id`,`required`,`tabIndex`],[`aria-hidden`,`true`,1,`mdc-checkbox__ripple`],[`aria-hidden`,`true`,1,`mdc-checkbox__background`],[`focusable`,`false`,`viewBox`,`0 0 24 24`,1,`mdc-checkbox__checkmark`],[`fill`,`none`,`d`,`M1.73,12.91 8.1,19.28 22.79,4.59`,1,`mdc-checkbox__checkmark-path`],[1,`mdc-checkbox__mixedmark`],[`mat-ripple`,``,`aria-hidden`,`true`,1,`mat-mdc-checkbox-ripple`,`mat-focus-indicator`,3,`matRippleTrigger`,`matRippleDisabled`,`matRippleCentered`],[1,`mat-internal-form-field-label`,`mdc-label`]],template:function(m,s){if(m&1&&(zb(),Fs(0,`label`,3),Tm(`click`,function(g){return s._preventBubblingFromLabel(g)}),Fs(1,`span`,4,0),rm(3,`span`,5),Fs(4,`input`,6,1),Tm(`blur`,function(){return s._onBlur()})(`click`,function(){return s._onInputClick()})(`change`,function(g){return s._onInteractionEvent(g)}),Ll(),rm(6,`span`,7),Fs(7,`span`,8),Hf(),Fs(8,`svg`,9),rm(9,`path`,10),Ll(),Uf(),rm(10,`span`,11),Ll(),rm(11,`span`,12),Ll(),Fs(12,`span`,13,2),Gb(14),Ll()()),m&2){let h=Qb(2);nm(`labelPosition`,s.labelPosition)(`for`,s.inputId),NI(4),Fm(`mdc-checkbox--selected`,s.checked),nm(`checked`,s.checked)(`indeterminate`,s.indeterminate)(`disabled`,s.disabled&&!s.disabledInteractive)(`id`,s.inputId)(`required`,s.required)(`tabIndex`,s.disabled&&!s.disabledInteractive?-1:s.tabIndex),tm(`aria-label`,s.ariaLabel||null)(`aria-labelledby`,s.ariaLabelledby)(`aria-describedby`,s.ariaDescribedby)(`aria-checked`,s.indeterminate?`mixed`:null)(`aria-controls`,s.ariaControls)(`aria-disabled`,s.disabled&&s.disabledInteractive?!0:null)(`aria-expanded`,s.ariaExpanded)(`aria-owns`,s.ariaOwns)(`name`,s.name)(`value`,s.value),NI(7),nm(`matRippleTrigger`,h)(`matRippleDisabled`,s.disableRipple||s.disabled)(`matRippleCentered`,!0)}},dependencies:[lo$1,nn],styles:[`.mdc-checkbox {
  display: inline-block;
  position: relative;
  flex: 0 0 18px;
  box-sizing: content-box;
  width: 18px;
  height: 18px;
  line-height: 0;
  white-space: nowrap;
  cursor: pointer;
  vertical-align: bottom;
  padding: calc((var(--%NS%mat-checkbox-state-layer-size, 40px) - 18px) / 2);
  margin: calc((var(--%NS%mat-checkbox-state-layer-size, 40px) - var(--%NS%mat-checkbox-state-layer-size, 40px)) / 2);
}
.mdc-checkbox:hover > .mdc-checkbox__ripple {
  opacity: var(--%NS%mat-checkbox-unselected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
  background-color: var(--%NS%mat-checkbox-unselected-hover-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mdc-checkbox:hover > .mat-mdc-checkbox-ripple > .mat-ripple-element {
  background-color: var(--%NS%mat-checkbox-unselected-hover-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mdc-checkbox .mdc-checkbox__native-control:focus + .mdc-checkbox__ripple {
  opacity: var(--%NS%mat-checkbox-unselected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
  background-color: var(--%NS%mat-checkbox-unselected-focus-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mdc-checkbox .mdc-checkbox__native-control:focus ~ .mat-mdc-checkbox-ripple .mat-ripple-element {
  background-color: var(--%NS%mat-checkbox-unselected-focus-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mdc-checkbox:active > .mdc-checkbox__native-control + .mdc-checkbox__ripple {
  opacity: var(--%NS%mat-checkbox-unselected-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
  background-color: var(--%NS%mat-checkbox-unselected-pressed-state-layer-color, var(--%NS%mat-sys-primary));
}
.mdc-checkbox:active > .mdc-checkbox__native-control ~ .mat-mdc-checkbox-ripple .mat-ripple-element {
  background-color: var(--%NS%mat-checkbox-unselected-pressed-state-layer-color, var(--%NS%mat-sys-primary));
}
.mdc-checkbox:hover > .mdc-checkbox__native-control:checked + .mdc-checkbox__ripple {
  opacity: var(--%NS%mat-checkbox-selected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
  background-color: var(--%NS%mat-checkbox-selected-hover-state-layer-color, var(--%NS%mat-sys-primary));
}
.mdc-checkbox:hover > .mdc-checkbox__native-control:checked ~ .mat-mdc-checkbox-ripple .mat-ripple-element {
  background-color: var(--%NS%mat-checkbox-selected-hover-state-layer-color, var(--%NS%mat-sys-primary));
}
.mdc-checkbox .mdc-checkbox__native-control:focus:checked + .mdc-checkbox__ripple {
  opacity: var(--%NS%mat-checkbox-selected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
  background-color: var(--%NS%mat-checkbox-selected-focus-state-layer-color, var(--%NS%mat-sys-primary));
}
.mdc-checkbox .mdc-checkbox__native-control:focus:checked ~ .mat-mdc-checkbox-ripple .mat-ripple-element {
  background-color: var(--%NS%mat-checkbox-selected-focus-state-layer-color, var(--%NS%mat-sys-primary));
}
.mdc-checkbox:active > .mdc-checkbox__native-control:checked + .mdc-checkbox__ripple {
  opacity: var(--%NS%mat-checkbox-selected-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
  background-color: var(--%NS%mat-checkbox-selected-pressed-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mdc-checkbox:active > .mdc-checkbox__native-control:checked ~ .mat-mdc-checkbox-ripple .mat-ripple-element {
  background-color: var(--%NS%mat-checkbox-selected-pressed-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox .mdc-checkbox__native-control ~ .mat-mdc-checkbox-ripple .mat-ripple-element,
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox .mdc-checkbox__native-control + .mdc-checkbox__ripple {
  background-color: var(--%NS%mat-checkbox-unselected-hover-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mdc-checkbox .mdc-checkbox__native-control {
  position: absolute;
  margin: 0;
  padding: 0;
  opacity: 0;
  cursor: inherit;
  z-index: 1;
  width: var(--%NS%mat-checkbox-state-layer-size, 40px);
  height: var(--%NS%mat-checkbox-state-layer-size, 40px);
  top: calc((var(--%NS%mat-checkbox-state-layer-size, 40px) - var(--%NS%mat-checkbox-state-layer-size, 40px)) / 2);
  right: calc((var(--%NS%mat-checkbox-state-layer-size, 40px) - var(--%NS%mat-checkbox-state-layer-size, 40px)) / 2);
  left: calc((var(--%NS%mat-checkbox-state-layer-size, 40px) - var(--%NS%mat-checkbox-state-layer-size, 40px)) / 2);
}

.mdc-checkbox--disabled {
  cursor: default;
  pointer-events: none;
}

.mdc-checkbox__background {
  display: inline-flex;
  position: absolute;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 18px;
  height: 18px;
  border: 2px solid currentColor;
  border-radius: 2px;
  background-color: transparent;
  pointer-events: none;
  will-change: background-color, border-color;
  transition: background-color 90ms cubic-bezier(0.4, 0, 0.6, 1), border-color 90ms cubic-bezier(0.4, 0, 0.6, 1);
  -webkit-print-color-adjust: exact;
  color-adjust: exact;
  border-color: var(--%NS%mat-checkbox-unselected-icon-color, var(--%NS%mat-sys-on-surface-variant));
  top: calc((var(--%NS%mat-checkbox-state-layer-size, 40px) - 18px) / 2);
  left: calc((var(--%NS%mat-checkbox-state-layer-size, 40px) - 18px) / 2);
}

.mdc-checkbox__native-control:enabled:checked ~ .mdc-checkbox__background,
.mdc-checkbox__native-control:enabled:indeterminate ~ .mdc-checkbox__background {
  border-color: var(--%NS%mat-checkbox-selected-icon-color, var(--%NS%mat-sys-primary));
  background-color: var(--%NS%mat-checkbox-selected-icon-color, var(--%NS%mat-sys-primary));
}

.mdc-checkbox--disabled .mdc-checkbox__background {
  border-color: var(--%NS%mat-checkbox-disabled-unselected-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mdc-checkbox--disabled .mdc-checkbox__background {
    border-color: GrayText;
  }
}

.mdc-checkbox__native-control:disabled:checked ~ .mdc-checkbox__background,
.mdc-checkbox__native-control:disabled:indeterminate ~ .mdc-checkbox__background {
  background-color: var(--%NS%mat-checkbox-disabled-selected-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  border-color: transparent;
}
@media (forced-colors: active) {
  .mdc-checkbox__native-control:disabled:checked ~ .mdc-checkbox__background,
  .mdc-checkbox__native-control:disabled:indeterminate ~ .mdc-checkbox__background {
    border-color: GrayText;
  }
}

.mdc-checkbox:hover > .mdc-checkbox__native-control:not(:checked) ~ .mdc-checkbox__background,
.mdc-checkbox:hover > .mdc-checkbox__native-control:not(:indeterminate) ~ .mdc-checkbox__background {
  border-color: var(--%NS%mat-checkbox-unselected-hover-icon-color, var(--%NS%mat-sys-on-surface));
  background-color: transparent;
}

.mdc-checkbox:hover > .mdc-checkbox__native-control:checked ~ .mdc-checkbox__background,
.mdc-checkbox:hover > .mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background {
  border-color: var(--%NS%mat-checkbox-selected-hover-icon-color, var(--%NS%mat-sys-primary));
  background-color: var(--%NS%mat-checkbox-selected-hover-icon-color, var(--%NS%mat-sys-primary));
}

.mdc-checkbox__native-control:focus:focus:not(:checked) ~ .mdc-checkbox__background,
.mdc-checkbox__native-control:focus:focus:not(:indeterminate) ~ .mdc-checkbox__background {
  border-color: var(--%NS%mat-checkbox-unselected-focus-icon-color, var(--%NS%mat-sys-on-surface));
}

.mdc-checkbox__native-control:focus:focus:checked ~ .mdc-checkbox__background,
.mdc-checkbox__native-control:focus:focus:indeterminate ~ .mdc-checkbox__background {
  border-color: var(--%NS%mat-checkbox-selected-focus-icon-color, var(--%NS%mat-sys-primary));
  background-color: var(--%NS%mat-checkbox-selected-focus-icon-color, var(--%NS%mat-sys-primary));
}

.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox:hover > .mdc-checkbox__native-control ~ .mdc-checkbox__background,
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox .mdc-checkbox__native-control:focus ~ .mdc-checkbox__background,
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__background {
  border-color: var(--%NS%mat-checkbox-disabled-unselected-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox:hover > .mdc-checkbox__native-control ~ .mdc-checkbox__background,
  .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox .mdc-checkbox__native-control:focus ~ .mdc-checkbox__background,
  .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__background {
    border-color: GrayText;
  }
}
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__native-control:checked ~ .mdc-checkbox__background,
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background {
  background-color: var(--%NS%mat-checkbox-disabled-selected-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  border-color: transparent;
}

.mdc-checkbox__checkmark {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  width: 100%;
  opacity: 0;
  transition: opacity 180ms cubic-bezier(0.4, 0, 0.6, 1);
  color: var(--%NS%mat-checkbox-selected-checkmark-color, var(--%NS%mat-sys-on-primary));
}
@media (forced-colors: active) {
  .mdc-checkbox__checkmark {
    color: CanvasText;
  }
}

.mdc-checkbox--disabled .mdc-checkbox__checkmark, .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__checkmark {
  color: var(--%NS%mat-checkbox-disabled-selected-checkmark-color, var(--%NS%mat-sys-surface));
}
@media (forced-colors: active) {
  .mdc-checkbox--disabled .mdc-checkbox__checkmark, .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__checkmark {
    color: GrayText;
  }
}

.mdc-checkbox__checkmark-path {
  transition: stroke-dashoffset 180ms cubic-bezier(0.4, 0, 0.6, 1);
  stroke: currentColor;
  stroke-width: 3.12px;
  stroke-dashoffset: 29.7833385;
  stroke-dasharray: 29.7833385;
}

.mdc-checkbox__mixedmark {
  width: 100%;
  height: 0;
  transform: scaleX(0) rotate(0deg);
  border-width: 1px;
  border-style: solid;
  opacity: 0;
  transition: opacity 90ms cubic-bezier(0.4, 0, 0.6, 1), transform 90ms cubic-bezier(0.4, 0, 0.6, 1);
  border-color: var(--%NS%mat-checkbox-selected-checkmark-color, var(--%NS%mat-sys-on-primary));
}
@media (forced-colors: active) {
  .mdc-checkbox__mixedmark {
    margin: 0 1px;
  }
}

.mdc-checkbox--disabled .mdc-checkbox__mixedmark, .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__mixedmark {
  border-color: var(--%NS%mat-checkbox-disabled-selected-checkmark-color, var(--%NS%mat-sys-surface));
}
@media (forced-colors: active) {
  .mdc-checkbox--disabled .mdc-checkbox__mixedmark, .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__mixedmark {
    border-color: GrayText;
  }
}

.mdc-checkbox--anim-unchecked-checked .mdc-checkbox__background,
.mdc-checkbox--anim-unchecked-indeterminate .mdc-checkbox__background,
.mdc-checkbox--anim-checked-unchecked .mdc-checkbox__background,
.mdc-checkbox--anim-indeterminate-unchecked .mdc-checkbox__background {
  animation-duration: 180ms;
  animation-timing-function: linear;
}

.mdc-checkbox--anim-unchecked-checked .mdc-checkbox__checkmark-path {
  animation: mdc-checkbox-unchecked-checked-checkmark-path 180ms linear;
  transition: none;
}

.mdc-checkbox--anim-unchecked-indeterminate .mdc-checkbox__mixedmark {
  animation: mdc-checkbox-unchecked-indeterminate-mixedmark 90ms linear;
  transition: none;
}

.mdc-checkbox--anim-checked-unchecked .mdc-checkbox__checkmark-path {
  animation: mdc-checkbox-checked-unchecked-checkmark-path 90ms linear;
  transition: none;
}

.mdc-checkbox--anim-checked-indeterminate .mdc-checkbox__checkmark {
  animation: mdc-checkbox-checked-indeterminate-checkmark 90ms linear;
  transition: none;
}
.mdc-checkbox--anim-checked-indeterminate .mdc-checkbox__mixedmark {
  animation: mdc-checkbox-checked-indeterminate-mixedmark 90ms linear;
  transition: none;
}

.mdc-checkbox--anim-indeterminate-checked .mdc-checkbox__checkmark {
  animation: mdc-checkbox-indeterminate-checked-checkmark 500ms linear;
  transition: none;
}
.mdc-checkbox--anim-indeterminate-checked .mdc-checkbox__mixedmark {
  animation: mdc-checkbox-indeterminate-checked-mixedmark 500ms linear;
  transition: none;
}

.mdc-checkbox--anim-indeterminate-unchecked .mdc-checkbox__mixedmark {
  animation: mdc-checkbox-indeterminate-unchecked-mixedmark 300ms linear;
  transition: none;
}

.mdc-checkbox__native-control:checked ~ .mdc-checkbox__background,
.mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background {
  transition: border-color 90ms cubic-bezier(0, 0, 0.2, 1), background-color 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mdc-checkbox__native-control:checked ~ .mdc-checkbox__background > .mdc-checkbox__checkmark > .mdc-checkbox__checkmark-path,
.mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background > .mdc-checkbox__checkmark > .mdc-checkbox__checkmark-path {
  stroke-dashoffset: 0;
}

.mdc-checkbox__native-control:checked ~ .mdc-checkbox__background > .mdc-checkbox__checkmark {
  transition: opacity 180ms cubic-bezier(0, 0, 0.2, 1), transform 180ms cubic-bezier(0, 0, 0.2, 1);
  opacity: 1;
}
.mdc-checkbox__native-control:checked ~ .mdc-checkbox__background > .mdc-checkbox__mixedmark {
  transform: scaleX(1) rotate(-45deg);
}

.mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background > .mdc-checkbox__checkmark {
  transform: rotate(45deg);
  opacity: 0;
  transition: opacity 90ms cubic-bezier(0.4, 0, 0.6, 1), transform 90ms cubic-bezier(0.4, 0, 0.6, 1);
}
.mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background > .mdc-checkbox__mixedmark {
  transform: scaleX(1) rotate(0deg);
  opacity: 1;
}

@keyframes mdc-checkbox-unchecked-checked-checkmark-path {
  0%, 50% {
    stroke-dashoffset: 29.7833385;
  }
  50% {
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  100% {
    stroke-dashoffset: 0;
  }
}
@keyframes mdc-checkbox-unchecked-indeterminate-mixedmark {
  0%, 68.2% {
    transform: scaleX(0);
  }
  68.2% {
    animation-timing-function: cubic-bezier(0, 0, 0, 1);
  }
  100% {
    transform: scaleX(1);
  }
}
@keyframes mdc-checkbox-checked-unchecked-checkmark-path {
  from {
    animation-timing-function: cubic-bezier(0.4, 0, 1, 1);
    opacity: 1;
    stroke-dashoffset: 0;
  }
  to {
    opacity: 0;
    stroke-dashoffset: -29.7833385;
  }
}
@keyframes mdc-checkbox-checked-indeterminate-checkmark {
  from {
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    transform: rotate(0deg);
    opacity: 1;
  }
  to {
    transform: rotate(45deg);
    opacity: 0;
  }
}
@keyframes mdc-checkbox-indeterminate-checked-checkmark {
  from {
    animation-timing-function: cubic-bezier(0.14, 0, 0, 1);
    transform: rotate(45deg);
    opacity: 0;
  }
  to {
    transform: rotate(360deg);
    opacity: 1;
  }
}
@keyframes mdc-checkbox-checked-indeterminate-mixedmark {
  from {
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    transform: rotate(-45deg);
    opacity: 0;
  }
  to {
    transform: rotate(0deg);
    opacity: 1;
  }
}
@keyframes mdc-checkbox-indeterminate-checked-mixedmark {
  from {
    animation-timing-function: cubic-bezier(0.14, 0, 0, 1);
    transform: rotate(0deg);
    opacity: 1;
  }
  to {
    transform: rotate(315deg);
    opacity: 0;
  }
}
@keyframes mdc-checkbox-indeterminate-unchecked-mixedmark {
  0% {
    animation-timing-function: linear;
    transform: scaleX(1);
    opacity: 1;
  }
  32.8%, 100% {
    transform: scaleX(0);
    opacity: 0;
  }
}
.mat-mdc-checkbox {
  display: inline-block;
  position: relative;
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mat-mdc-checkbox-touch-target,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__native-control,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__ripple,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mat-mdc-checkbox-ripple::before,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__background,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__background > .mdc-checkbox__checkmark,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__background > .mdc-checkbox__checkmark > .mdc-checkbox__checkmark-path,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__background > .mdc-checkbox__mixedmark {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-checkbox label {
  cursor: pointer;
}
.mat-mdc-checkbox .mat-internal-form-field {
  color: var(--%NS%mat-checkbox-label-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-checkbox-label-text-font, var(--%NS%mat-sys-body-medium-font));
  line-height: var(--%NS%mat-checkbox-label-text-line-height, var(--%NS%mat-sys-body-medium-line-height));
  font-size: var(--%NS%mat-checkbox-label-text-size, var(--%NS%mat-sys-body-medium-size));
  letter-spacing: var(--%NS%mat-checkbox-label-text-tracking, var(--%NS%mat-sys-body-medium-tracking));
  font-weight: var(--%NS%mat-checkbox-label-text-weight, var(--%NS%mat-sys-body-medium-weight));
}
.mat-mdc-checkbox.mat-mdc-checkbox-disabled.mat-mdc-checkbox-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-checkbox.mat-mdc-checkbox-disabled.mat-mdc-checkbox-disabled-interactive input {
  cursor: default;
}
.mat-mdc-checkbox.mat-mdc-checkbox-disabled label {
  cursor: default;
}
.mat-mdc-checkbox.mat-mdc-checkbox-disabled .mat-internal-form-field-label {
  color: var(--%NS%mat-checkbox-disabled-label-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mat-mdc-checkbox.mat-mdc-checkbox-disabled .mat-internal-form-field-label {
    color: GrayText;
  }
}
.mat-mdc-checkbox .mat-internal-form-field-label:empty {
  display: none;
}
.mat-mdc-checkbox .mdc-checkbox__ripple {
  opacity: 0;
}

.mat-mdc-checkbox .mat-mdc-checkbox-ripple,
.mdc-checkbox__ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
}
.mat-mdc-checkbox .mat-mdc-checkbox-ripple:not(:empty),
.mdc-checkbox__ripple:not(:empty) {
  transform: translateZ(0);
}

.mat-mdc-checkbox-ripple .mat-ripple-element {
  opacity: 0.1;
}

.mat-mdc-checkbox-touch-target {
  position: absolute;
  top: 50%;
  left: 50%;
  height: var(--%NS%mat-checkbox-touch-target-size, 48px);
  width: var(--%NS%mat-checkbox-touch-target-size, 48px);
  transform: translate(-50%, -50%);
  display: var(--%NS%mat-checkbox-touch-target-display, block);
}

.mat-mdc-checkbox .mat-mdc-checkbox-ripple::before {
  border-radius: 50%;
}

.mdc-checkbox__native-control:focus-visible ~ .mat-focus-indicator::before {
  content: "";
}
`],encapsulation:2})})()}return n})();var $t=(()=>{class n{static ɵfac=function(i){return new(i||n)};static ɵmod=Js({type:n});static ɵinj=Ur$1({imports:[ht,Ae$1]})}return n})();var Wt=class{_multiple;_emitChanges;compareWith;_selection=/* @__PURE__ */ new Set;_deselectedToEmit=[];_selectedToEmit=[];_selected=null;get selected(){return this._selected||(this._selected=Array.from(this._selection.values())),this._selected}changed=new ne$1;bulk={select:t=>this._select(t),deselect:t=>this._deselect(t),setSelection:t=>this._setSelection(t)};constructor(t=!1,e,i=!0,r){this._multiple=t,this._emitChanges=i,this.compareWith=r,e&&e.length&&(t?e.forEach(m=>this._markSelected(m)):this._markSelected(e[0]),this._selectedToEmit.length=0)}select(...t){return this._select(t)}deselect(...t){return this._deselect(t)}setSelection(...t){return this._setSelection(t)}toggle(t){return this.isSelected(t)?this.deselect(t):this.select(t)}clear(t=!0){this._unmarkAll();let e=this._hasQueuedChanges();return t&&this._emitChangeEvent(),e}isSelected(t){return this._selection.has(this._getConcreteValue(t))}isEmpty(){return this._selection.size===0}hasValue(){return!this.isEmpty()}sort(t){this._multiple&&this.selected&&this._selected.sort(t)}isMultipleSelection(){return this._multiple}_select(t){this._verifyValueAssignment(t),t.forEach(i=>this._markSelected(i));let e=this._hasQueuedChanges();return this._emitChangeEvent(),e}_deselect(t){this._verifyValueAssignment(t),t.forEach(i=>this._unmarkSelected(i));let e=this._hasQueuedChanges();return this._emitChangeEvent(),e}_setSelection(t){this._verifyValueAssignment(t);let e=this.selected,i=new Set(t.map(m=>this._getConcreteValue(m)));t.forEach(m=>this._markSelected(m)),e.filter(m=>!i.has(this._getConcreteValue(m,i))).forEach(m=>this._unmarkSelected(m));let r=this._hasQueuedChanges();return this._emitChangeEvent(),r}_emitChangeEvent(){this._selected=null,(this._selectedToEmit.length||this._deselectedToEmit.length)&&(this.changed.next({source:this,added:this._selectedToEmit,removed:this._deselectedToEmit}),this._deselectedToEmit=[],this._selectedToEmit=[])}_markSelected(t){t=this._getConcreteValue(t),this.isSelected(t)||(this._multiple||this._unmarkAll(),this.isSelected(t)||this._selection.add(t),this._emitChanges&&this._selectedToEmit.push(t))}_unmarkSelected(t){t=this._getConcreteValue(t),this.isSelected(t)&&(this._selection.delete(t),this._emitChanges&&this._deselectedToEmit.push(t))}_unmarkAll(){this.isEmpty()||this._selection.forEach(t=>this._unmarkSelected(t))}_verifyValueAssignment(t){t.length>1&&this._multiple}_hasQueuedChanges(){return!!(this._deselectedToEmit.length||this._selectedToEmit.length)}_getConcreteValue(t,e){if(this.compareWith){e=e??this._selection;for(let i of e)if(this.compareWith(t,i))return i;return t}else return t}};var ca=(()=>{class n{_animationsDisabled=U();state=`unchecked`;disabled=!1;appearance=`full`;static ɵfac=function(i){return new(i||n)};static ɵcmp=IC({type:n,selectors:[[`mat-pseudo-checkbox`]],hostAttrs:[1,`mat-pseudo-checkbox`],hostVars:12,hostBindings:function(i,r){i&2&&Fm(`mat-pseudo-checkbox-indeterminate`,r.state===`indeterminate`)(`mat-pseudo-checkbox-checked`,r.state===`checked`)(`mat-pseudo-checkbox-disabled`,r.disabled)(`mat-pseudo-checkbox-minimal`,r.appearance===`minimal`)(`mat-pseudo-checkbox-full`,r.appearance===`full`)(`_mat-animation-noopable`,r._animationsDisabled)},inputs:{state:`state`,disabled:`disabled`,appearance:`appearance`},decls:0,vars:0,template:function(i,r){},styles:[`.mat-pseudo-checkbox {
  border-radius: 2px;
  cursor: pointer;
  display: inline-block;
  vertical-align: middle;
  box-sizing: border-box;
  position: relative;
  flex-shrink: 0;
  transition: border-color 90ms cubic-bezier(0, 0, 0.2, 0.1), background-color 90ms cubic-bezier(0, 0, 0.2, 0.1);
}
.mat-pseudo-checkbox::after {
  position: absolute;
  opacity: 0;
  content: "";
  border-bottom: 2px solid currentColor;
  transition: opacity 90ms cubic-bezier(0, 0, 0.2, 0.1);
}
.mat-pseudo-checkbox._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-pseudo-checkbox._mat-animation-noopable::after {
  transition: none;
}

.mat-pseudo-checkbox-disabled {
  cursor: default;
}

.mat-pseudo-checkbox-indeterminate::after {
  left: 1px;
  opacity: 1;
  border-radius: 2px;
}

.mat-pseudo-checkbox-checked::after {
  left: 1px;
  border-left: 2px solid currentColor;
  transform: rotate(-45deg);
  opacity: 1;
  box-sizing: content-box;
}

.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-checked::after, .mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-indeterminate::after {
  color: var(--%NS%mat-pseudo-checkbox-minimal-selected-checkmark-color, var(--%NS%mat-sys-primary));
}
.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-checked.mat-pseudo-checkbox-disabled::after, .mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-indeterminate.mat-pseudo-checkbox-disabled::after {
  color: var(--%NS%mat-pseudo-checkbox-minimal-disabled-selected-checkmark-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mat-pseudo-checkbox-full {
  border-color: var(--%NS%mat-pseudo-checkbox-full-unselected-icon-color, var(--%NS%mat-sys-on-surface-variant));
  border-width: 2px;
  border-style: solid;
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-disabled {
  border-color: var(--%NS%mat-pseudo-checkbox-full-disabled-unselected-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate {
  background-color: var(--%NS%mat-pseudo-checkbox-full-selected-icon-color, var(--%NS%mat-sys-primary));
  border-color: transparent;
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked::after, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate::after {
  color: var(--%NS%mat-pseudo-checkbox-full-selected-checkmark-color, var(--%NS%mat-sys-on-primary));
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked.mat-pseudo-checkbox-disabled, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate.mat-pseudo-checkbox-disabled {
  background-color: var(--%NS%mat-pseudo-checkbox-full-disabled-selected-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked.mat-pseudo-checkbox-disabled::after, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate.mat-pseudo-checkbox-disabled::after {
  color: var(--%NS%mat-pseudo-checkbox-full-disabled-selected-checkmark-color, var(--%NS%mat-sys-surface));
}

.mat-pseudo-checkbox {
  width: 18px;
  height: 18px;
}

.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-checked::after {
  width: 14px;
  height: 6px;
  transform-origin: center;
  top: -4.2426406871px;
  left: 0;
  bottom: 0;
  right: 0;
  margin: auto;
}
.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-indeterminate::after {
  top: 8px;
  width: 16px;
}

.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked::after {
  width: 10px;
  height: 4px;
  transform-origin: center;
  top: -2.8284271247px;
  left: 0;
  bottom: 0;
  right: 0;
  margin: auto;
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate::after {
  top: 6px;
  width: 12px;
}
`],encapsulation:2})}return n})();var An=new C$1(`MAT_OPTION_PARENT_COMPONENT`);var Fn=new C$1(`MatOptgroup`);var Nn=class{source;isUserInput;constructor(t,e=!1){this.source=t,this.isUserInput=e}};var Dt=(()=>{class n{_element=v$1(Sn);_changeDetectorRef=v$1(hy);_parent=v$1(An,{optional:!0});group=v$1(Fn,{optional:!0});_signalDisableRipple=!1;_selected=!1;_active=!1;_mostRecentViewValue=``;get multiple(){return this._parent&&this._parent.multiple}get selected(){return this._selected}value;id=v$1(Re).getId(`mat-option-`);get disabled(){return this.group&&this.group.disabled||this._disabled()}set disabled(e){this._disabled.set(e)}_disabled=os(!1);get disableRipple(){return this._signalDisableRipple?this._parent.disableRipple():!!this._parent?.disableRipple}get hideSingleSelectionIndicator(){return!!(this._parent&&this._parent.hideSingleSelectionIndicator)}onSelectionChange=new ht$1;_text;_stateChanges=new ne$1;constructor(){let e=v$1(He$1);e.load(Te),e.load(st),this._signalDisableRipple=!!this._parent&&fo$1(this._parent.disableRipple)}get active(){return this._active}get viewValue(){return(this._text?.nativeElement.textContent||``).trim()}select(e=!0){this._selected||(this._selected=!0,this._changeDetectorRef.markForCheck(),e&&this._emitSelectionChangeEvent())}deselect(e=!0){this._selected&&(this._selected=!1,this._changeDetectorRef.markForCheck(),e&&this._emitSelectionChangeEvent())}focus(e,i){let r=this._getHostElement();typeof r.focus==`function`&&r.focus(i)}setActiveStyles(){this._active||(this._active=!0,this._changeDetectorRef.markForCheck())}setInactiveStyles(){this._active&&(this._active=!1,this._changeDetectorRef.markForCheck())}getLabel(){return this.viewValue}_handleKeydown(e){(e.keyCode===13||e.keyCode===32)&&!un(e)&&(this._selectViaInteraction(),e.preventDefault())}_selectViaInteraction(){this.disabled||(this._selected=this.multiple?!this._selected:!0,this._changeDetectorRef.markForCheck(),this._emitSelectionChangeEvent(!0))}_getTabIndex(){return this.disabled?`-1`:`0`}_getHostElement(){return this._element.nativeElement}ngAfterViewChecked(){if(this._selected){let e=this.viewValue;e!==this._mostRecentViewValue&&(this._mostRecentViewValue&&this._stateChanges.next(),this._mostRecentViewValue=e)}}ngOnDestroy(){this._stateChanges.complete()}_emitSelectionChangeEvent(e=!1){this.onSelectionChange.emit(new Nn(this,e))}static ɵfac=function(i){return new(i||n)};static ɵcmp=(function(){let e=[`text`],i=[[[`mat-icon`]],`*`],r=[`mat-icon`,`*`];function m(g,P){if(g&1&&rm(0,`mat-pseudo-checkbox`,1),g&2){let R=Ub();nm(`disabled`,R.disabled)(`state`,R.selected?`checked`:`unchecked`)}}function s(g,P){if(g&1&&rm(0,`mat-pseudo-checkbox`,3),g&2){let R=Ub();nm(`disabled`,R.disabled)}}function h(g,P){if(g&1&&(Fs(0,`span`,4),vT(1),Ll()),g&2){let R=Ub();NI(),Ul(`(`,R.group.label,`)`)}}return IC({type:n,selectors:[[`mat-option`]],viewQuery:function(P,R){if(P&1&&Nm(e,7),P&2){let x;qb(x=Zb())&&(R._text=x.first)}},hostAttrs:[`role`,`option`,1,`mat-mdc-option`,`mdc-list-item`],hostVars:11,hostBindings:function(P,R){P&1&&Tm(`click`,function(){return R._selectViaInteraction()})(`keydown`,function(O){return R._handleKeydown(O)}),P&2&&(um(`id`,R.id),tm(`aria-selected`,R.selected)(`aria-disabled`,R.disabled.toString()),Fm(`mdc-list-item--selected`,R.selected)(`mat-mdc-option-multiple`,R.multiple)(`mat-mdc-option-active`,R.active)(`mdc-list-item--disabled`,R.disabled))},inputs:{value:`value`,id:`id`,disabled:[2,`disabled`,`disabled`,mS]},outputs:{onSelectionChange:`onSelectionChange`},exportAs:[`matOption`],ngContentSelectors:r,decls:8,vars:5,consts:[[`text`,``],[`aria-hidden`,`true`,1,`mat-mdc-option-pseudo-checkbox`,3,`disabled`,`state`],[1,`mdc-list-item__primary-text`],[`state`,`checked`,`aria-hidden`,`true`,`appearance`,`minimal`,1,`mat-mdc-option-pseudo-checkbox`,3,`disabled`],[1,`cdk-visually-hidden`],[`aria-hidden`,`true`,`mat-ripple`,``,1,`mat-mdc-option-ripple`,`mat-focus-indicator`,3,`matRippleTrigger`,`matRippleDisabled`]],template:function(P,R){P&1&&(zb(i),$C(0,m,1,2,`mat-pseudo-checkbox`,1),Gb(1),Fs(2,`span`,2,0),Gb(4,1),Ll(),$C(5,s,1,1,`mat-pseudo-checkbox`,3),$C(6,h,2,1,`span`,4),rm(7,`div`,5)),P&2&&(GC(R.multiple?0:-1),NI(5),GC(!R.multiple&&R.selected&&!R.hideSingleSelectionIndicator?5:-1),NI(),GC(R.group&&R.group._inert?6:-1),NI(),nm(`matRippleTrigger`,R._getHostElement())(`matRippleDisabled`,R.disabled||R.disableRipple))},dependencies:[ca,lo$1],styles:[`.mat-mdc-option {
  -webkit-user-select: none;
  user-select: none;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  display: flex;
  position: relative;
  align-items: center;
  justify-content: flex-start;
  overflow: hidden;
  min-height: 48px;
  padding: 0 16px;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  color: var(--%NS%mat-option-label-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-option-label-text-font, var(--%NS%mat-sys-label-large-font));
  line-height: var(--%NS%mat-option-label-text-line-height, var(--%NS%mat-sys-label-large-line-height));
  font-size: var(--%NS%mat-option-label-text-size, var(--%NS%mat-sys-body-large-size));
  letter-spacing: var(--%NS%mat-option-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  font-weight: var(--%NS%mat-option-label-text-weight, var(--%NS%mat-sys-body-large-weight));
}
.mat-mdc-option:hover:not(.mdc-list-item--disabled) {
  background-color: var(--%NS%mat-option-hover-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-hover-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-option:focus.mdc-list-item, .mat-mdc-option.mat-mdc-option-active.mdc-list-item {
  background-color: var(--%NS%mat-option-focus-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-focus-state-layer-opacity) * 100%), transparent));
  outline: 0;
}
.mat-mdc-option.mdc-list-item--%NS%selected:not(.mdc-list-item--disabled):not(.mat-mdc-option-active, .mat-mdc-option-multiple, :focus, :hover) {
  background-color: var(--%NS%mat-option-selected-state-layer-color, var(--%NS%mat-sys-secondary-container));
}
.mat-mdc-option.mdc-list-item--%NS%selected:not(.mdc-list-item--disabled):not(.mat-mdc-option-active, .mat-mdc-option-multiple, :focus, :hover) .mdc-list-item__primary-text {
  color: var(--%NS%mat-option-selected-state-label-text-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-option .mat-pseudo-checkbox {
  --%NS%mat-pseudo-checkbox-minimal-selected-checkmark-color: var(--%NS%mat-option-selected-state-label-text-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-option.mdc-list-item {
  align-items: center;
  background: transparent;
}
.mat-mdc-option.mdc-list-item--disabled {
  cursor: default;
  pointer-events: none;
}
.mat-mdc-option.mdc-list-item--disabled .mat-mdc-option-pseudo-checkbox, .mat-mdc-option.mdc-list-item--disabled .mdc-list-item__primary-text, .mat-mdc-option.mdc-list-item--disabled > mat-icon {
  opacity: 0.38;
}
.mat-mdc-optgroup .mat-mdc-option:not(.mat-mdc-option-multiple) {
  padding-left: 32px;
}
[dir=rtl] .mat-mdc-optgroup .mat-mdc-option:not(.mat-mdc-option-multiple) {
  padding-left: 16px;
  padding-right: 32px;
}
.mat-mdc-option .mat-icon,
.mat-mdc-option .mat-pseudo-checkbox-full {
  margin-right: 16px;
  flex-shrink: 0;
}
[dir=rtl] .mat-mdc-option .mat-icon,
[dir=rtl] .mat-mdc-option .mat-pseudo-checkbox-full {
  margin-right: 0;
  margin-left: 16px;
}
.mat-mdc-option .mat-pseudo-checkbox-minimal {
  margin-left: 16px;
  flex-shrink: 0;
}
[dir=rtl] .mat-mdc-option .mat-pseudo-checkbox-minimal {
  margin-right: 16px;
  margin-left: 0;
}
.mat-mdc-option .mat-mdc-option-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}
.mat-mdc-option .mdc-list-item__primary-text {
  white-space: normal;
  font-size: inherit;
  font-weight: inherit;
  letter-spacing: inherit;
  line-height: inherit;
  font-family: inherit;
  text-decoration: inherit;
  text-transform: inherit;
  margin-right: auto;
}
[dir=rtl] .mat-mdc-option .mdc-list-item__primary-text {
  margin-right: 0;
  margin-left: auto;
}
@media (forced-colors: active) {
  .mat-mdc-option.mdc-list-item--%NS%selected:not(:has(.mat-mdc-option-pseudo-checkbox))::after {
    content: "";
    position: absolute;
    top: 50%;
    right: 16px;
    transform: translateY(-50%);
    width: 10px;
    height: 0;
    border-bottom: solid 10px;
    border-radius: 10px;
  }
  [dir=rtl] .mat-mdc-option.mdc-list-item--%NS%selected:not(:has(.mat-mdc-option-pseudo-checkbox))::after {
    right: auto;
    left: 16px;
  }
}

.mat-mdc-option-multiple {
  --%NS%mat-list-list-item-selected-container-color: var(--%NS%mat-list-list-item-container-color, transparent);
}

.mat-mdc-option-active .mat-focus-indicator::before {
  content: "";
}
`],encapsulation:2})})()}return n})();function sa(n,t,e){if(e.length){let i=t.toArray(),r=e.toArray(),m=0;for(let s=0;s<n+1;s++)i[s].group&&i[s].group===r[m]&&m++;return m}return 0}function la(n,t,e,i){return n<e?n:n+t>e+i?Math.max(0,n-i+t):e}var da=(()=>{class n{static ɵfac=function(i){return new(i||n)};static ɵmod=Js({type:n});static ɵinj=Ur$1({imports:[Ae$1]})}return n})();var $n=(()=>{class n{static ɵfac=function(i){return new(i||n)};static ɵmod=Js({type:n});static ɵinj=Ur$1({imports:[De,da,Dt,Ae$1]})}return n})();var Ga=new C$1(`mat-select-scroll-strategy`,{providedIn:`root`,factory:()=>{let n=v$1(ce);return()=>Bt(n)}});var Ua=new C$1(`MAT_SELECT_CONFIG`);var za=new C$1(`MatSelectTrigger`);var Dn=class{source;value;constructor(t,e){this.source=t,this.value=e}};var pa=(()=>{class n{_viewportRuler=v$1(Y);_changeDetectorRef=v$1(hy);_elementRef=v$1(Sn);_dir=v$1(Ke,{optional:!0});_idGenerator=v$1(Re);_renderer=v$1(bo$1);_parentFormField=v$1(bt,{optional:!0});ngControl=v$1(V,{self:!0,optional:!0});_liveAnnouncer=v$1(Xe$1);_defaultOptions=v$1(Ua,{optional:!0});_animationsDisabled=U();_popoverLocation;_initialized=new ne$1;_cleanupDetach;options;optionGroups;customTrigger;_positions=[{originX:`start`,originY:`bottom`,overlayX:`start`,overlayY:`top`},{originX:`end`,originY:`bottom`,overlayX:`end`,overlayY:`top`},{originX:`start`,originY:`top`,overlayX:`start`,overlayY:`bottom`,panelClass:`mat-mdc-select-panel-above`},{originX:`end`,originY:`top`,overlayX:`end`,overlayY:`bottom`,panelClass:`mat-mdc-select-panel-above`}];_scrollOptionIntoView(e){let i=this.options.toArray()[e];if(i){let r=this.panel.nativeElement,m=sa(e,this.options,this.optionGroups),s=i._getHostElement();e===0&&m===1?r.scrollTop=0:r.scrollTop=la(s.offsetTop,s.offsetHeight,r.scrollTop,r.offsetHeight)}}_positioningSettled(){this._scrollOptionIntoView(this._keyManager.activeItemIndex||0)}_getChangeEvent(e){return new Dn(this,e)}_scrollStrategyFactory=v$1(Ga);_panelOpen=!1;_compareWith=(e,i)=>e===i;_uid=this._idGenerator.getId(`mat-select-`);_triggerAriaLabelledBy=null;_previousControl;_destroy=new ne$1;_errorStateTracker;stateChanges=new ne$1;disableAutomaticLabeling=!0;userAriaDescribedBy;_selectionModel;_keyManager;_preferredOverlayOrigin;_overlayWidth;_onChange=()=>{};_onTouched=()=>{};_valueId=this._idGenerator.getId(`mat-select-value-`);_scrollStrategy;_overlayPanelClass=this._defaultOptions?.overlayPanelClass||``;get focused(){return this._focused||this._panelOpen}_focused=!1;controlType=`mat-select`;trigger;panel;_overlayDir;panelClass;disabled=!1;get disableRipple(){return this._disableRipple()}set disableRipple(e){this._disableRipple.set(e)}_disableRipple=os(!1);tabIndex=0;get hideSingleSelectionIndicator(){return this._hideSingleSelectionIndicator}set hideSingleSelectionIndicator(e){this._hideSingleSelectionIndicator=e,this._syncParentProperties()}_hideSingleSelectionIndicator=this._defaultOptions?.hideSingleSelectionIndicator??!1;get placeholder(){return this._placeholder}set placeholder(e){this._placeholder=e,this.stateChanges.next()}_placeholder;get required(){return this._required??this.ngControl?.control?.hasValidator(fe.required)??!1}set required(e){this._required=e,this.stateChanges.next()}_required;get multiple(){return this._multiple}set multiple(e){this._selectionModel,this._multiple=e}_multiple=!1;disableOptionCentering=this._defaultOptions?.disableOptionCentering??!1;get compareWith(){return this._compareWith}set compareWith(e){this._compareWith=e,this._selectionModel&&this._initializeSelection()}get value(){return this._value}set value(e){this._assignValue(e)&&this._onChange(e)}_value;ariaLabel=``;ariaLabelledby;get errorStateMatcher(){return this._errorStateTracker.matcher}set errorStateMatcher(e){this._errorStateTracker.matcher=e}typeaheadDebounceInterval;sortComparator;get id(){return this._id}set id(e){this._id=e||this._uid,this.stateChanges.next()}_id;get errorState(){return this._errorStateTracker.errorState}set errorState(e){this._errorStateTracker.errorState=e}panelWidth=this._defaultOptions&&typeof this._defaultOptions.panelWidth<`u`?this._defaultOptions.panelWidth:`auto`;canSelectNullableOptions=this._defaultOptions?.canSelectNullableOptions??!1;optionSelectionChanges=Sv(()=>{let e=this.options;return e?e.changes.pipe(Hv(e),Ud(()=>Nv(...e.map(i=>i.onSelectionChange)))):this._initialized.pipe(Ud(()=>this.optionSelectionChanges))});openedChange=new ht$1;_openedStream=this.openedChange.pipe(nn$2(e=>e),be(()=>{}));_closedStream=this.openedChange.pipe(nn$2(e=>!e),be(()=>{}));selectionChange=new ht$1;valueChange=new ht$1;constructor(){let e=v$1(Qn),i=v$1(Qt,{optional:!0}),r=v$1(nn$1,{optional:!0}),m=v$1(new oy(`tabindex`),{optional:!0}),s=v$1(Nt,{optional:!0}),h=v$1(fn,{optional:!0,self:!0});this.ngControl&&(this.ngControl.valueAccessor=this),this._defaultOptions?.typeaheadDebounceInterval!=null&&(this.typeaheadDebounceInterval=this._defaultOptions.typeaheadDebounceInterval),this._errorStateTracker=new Ze(e,h||this.ngControl,r,i,this.stateChanges),this._scrollStrategy=this._scrollStrategyFactory(),this.tabIndex=m==null?0:parseInt(m)||0,this._popoverLocation=s?.usePopover===!1?null:`inline`,this.id=this.id}ngOnInit(){this._selectionModel=new Wt(this.multiple),this.stateChanges.next(),this._viewportRuler.change().pipe(Uv(this._destroy)).subscribe(()=>{this.panelOpen&&(this._overlayWidth=this._getOverlayWidth(this._preferredOverlayOrigin),this._changeDetectorRef.detectChanges())})}ngAfterContentInit(){this._initialized.next(),this._initialized.complete(),this._initKeyManager(),this._selectionModel.changed.pipe(Uv(this._destroy)).subscribe(e=>{e.added.forEach(i=>i.select()),e.removed.forEach(i=>i.deselect())}),this.options.changes.pipe(Hv(null),Uv(this._destroy)).subscribe(()=>{this._resetOptions(),this._initializeSelection()})}ngDoCheck(){let e=this._getTriggerAriaLabelledby(),i=this.ngControl;if(e!==this._triggerAriaLabelledBy){let r=this._elementRef.nativeElement;this._triggerAriaLabelledBy=e,e?r.setAttribute(`aria-labelledby`,e):r.removeAttribute(`aria-labelledby`)}i&&(this._previousControl!==i.control&&(this._previousControl!==void 0&&i.disabled!==null&&i.disabled!==this.disabled&&(this.disabled=i.disabled),this._previousControl=i.control),this.updateErrorState())}ngOnChanges(e){(e.disabled||e.userAriaDescribedBy)&&this.stateChanges.next(),e.typeaheadDebounceInterval&&this._keyManager&&this._keyManager.withTypeAhead(this.typeaheadDebounceInterval),e.panelClass&&this.panelClass instanceof Set&&(this.panelClass=Array.from(this.panelClass))}ngOnDestroy(){this._cleanupDetach?.(),this._keyManager?.destroy(),this._destroy.next(),this._destroy.complete(),this.stateChanges.complete()}toggle(){this.panelOpen?this.close():this.open()}open(){this._canOpen()&&(this._parentFormField&&(this._preferredOverlayOrigin=this._parentFormField.getConnectedOverlayOrigin()),this._cleanupDetach?.(),this._overlayWidth=this._getOverlayWidth(this._preferredOverlayOrigin),this._panelOpen=!0,this._overlayDir.positionChange.pipe(Ta(1)).subscribe(()=>{this._changeDetectorRef.detectChanges(),this._positioningSettled()}),this._overlayDir.attachOverlay(),this._keyManager.withHorizontalOrientation(null),this._highlightCorrectOption(),this._changeDetectorRef.markForCheck(),this.stateChanges.next(),Promise.resolve().then(()=>this.openedChange.emit(!0)))}close(){this._panelOpen&&(this._panelOpen=!1,this._exitAndDetach(),this._keyManager.withHorizontalOrientation(this._isRtl()?`rtl`:`ltr`),this._changeDetectorRef.markForCheck(),this._onTouched(),this.stateChanges.next(),Promise.resolve().then(()=>this.openedChange.emit(!1)))}_exitAndDetach(){if(this._animationsDisabled||!this.panel){this._detachOverlay();return}this._cleanupDetach?.(),this._cleanupDetach=()=>{i(),clearTimeout(r),this._cleanupDetach=void 0};let e=this.panel.nativeElement,i=this._renderer.listen(e,`animationend`,m=>{m.animationName===`_mat-select-exit`&&(this._cleanupDetach?.(),this._detachOverlay())}),r=setTimeout(()=>{this._cleanupDetach?.(),this._detachOverlay()},200);e.classList.add(`mat-select-panel-exit`)}_detachOverlay(){this._overlayDir.detachOverlay(),this._changeDetectorRef.markForCheck()}writeValue(e){this._assignValue(e)}registerOnChange(e){this._onChange=e}registerOnTouched(e){this._onTouched=e}setDisabledState(e){this.disabled=e,this._changeDetectorRef.markForCheck(),this.stateChanges.next()}get panelOpen(){return this._panelOpen}get selected(){return this.multiple?this._selectionModel?.selected||[]:this._selectionModel?.selected[0]}get triggerValue(){if(this.empty)return``;if(this._multiple){let e=this._selectionModel.selected.map(i=>i.viewValue);return this._isRtl()&&e.reverse(),e.join(`, `)}return this._selectionModel.selected[0].viewValue}updateErrorState(){this._errorStateTracker.updateErrorState()}_isRtl(){return this._dir?this._dir.value===`rtl`:!1}_handleKeydown(e){this.disabled||(this.panelOpen?this._handleOpenKeydown(e):this._handleClosedKeydown(e))}_handleClosedKeydown(e){let i=e.keyCode,r=i===40||i===38||i===37||i===39,m=i===13||i===32,s=this._keyManager;if(!s.isTyping()&&m&&!un(e)||(this.multiple||e.altKey)&&r)e.preventDefault(),this.open();else if(!this.multiple){let h=this.selected;s.onKeydown(e);let g=this.selected;g&&h!==g&&this._liveAnnouncer.announce(g.viewValue,1e4)}}_handleOpenKeydown(e){let i=this._keyManager,r=e.keyCode,m=r===40||r===38,s=i.isTyping();if(m&&e.altKey)e.preventDefault(),this.close();else if(!s&&(r===13||r===32)&&i.activeItem&&!un(e))e.preventDefault(),i.activeItem._selectViaInteraction();else if(!s&&this._multiple&&r===65&&e.ctrlKey){e.preventDefault();let h=this.options.some(g=>!g.disabled&&!g.selected);this.options.forEach(g=>{g.disabled||(h?g.select():g.deselect())})}else{let h=i.activeItemIndex;i.onKeydown(e),this._multiple&&m&&e.shiftKey&&i.activeItem&&i.activeItemIndex!==h&&i.activeItem._selectViaInteraction()}}_handleOverlayKeydown(e){e.keyCode===27&&!un(e)&&(e.preventDefault(),this.close())}_onFocus(){this.disabled||(this._focused=!0,this.stateChanges.next())}_onBlur(){this._focused=!1,this._keyManager?.cancelTypeahead(),!this.disabled&&!this.panelOpen&&(this._onTouched(),this._changeDetectorRef.markForCheck(),this.stateChanges.next())}get empty(){return!this._selectionModel||this._selectionModel.isEmpty()}_initializeSelection(){Promise.resolve().then(()=>{this.ngControl&&(this._value=this.ngControl.value),this._setSelectionByValue(this._value),this.stateChanges.next()})}_setSelectionByValue(e){if(this.options.forEach(i=>i.setInactiveStyles()),this._selectionModel.clear(),this.multiple&&e)e.forEach(i=>this._selectOptionByValue(i)),this._sortValues();else{let i=this._selectOptionByValue(e);i?this._keyManager.updateActiveItem(i):this.panelOpen||this._keyManager.updateActiveItem(-1)}this._changeDetectorRef.markForCheck()}_selectOptionByValue(e){let i=this.options.find(r=>{if(this._selectionModel.isSelected(r))return!1;try{return(r.value!=null||this.canSelectNullableOptions)&&this._compareWith(r.value,e)}catch{return!1}});return i&&this._selectionModel.select(i),i}_assignValue(e){return e!==this._value||this._multiple&&Array.isArray(e)?(this.options&&this._setSelectionByValue(e),this._value=e,!0):!1}_skipPredicate=e=>this.panelOpen?!1:e.disabled;_getOverlayWidth(e){return this.panelWidth===`auto`?(e instanceof Tt?e.elementRef:e||this._elementRef).nativeElement.getBoundingClientRect().width:this.panelWidth===null?``:this.panelWidth}_syncParentProperties(){if(this.options)for(let e of this.options)e._changeDetectorRef.markForCheck()}_initKeyManager(){this._keyManager=new wt(this.options).withTypeAhead(this.typeaheadDebounceInterval).withVerticalOrientation().withHorizontalOrientation(this._isRtl()?`rtl`:`ltr`).withHomeAndEnd().withPageUpDown().withAllowedModifierKeys([`shiftKey`]).skipPredicate(this._skipPredicate),this._keyManager.tabOut.subscribe(()=>{this.panelOpen&&(!this.multiple&&this._keyManager.activeItem&&this._keyManager.activeItem._selectViaInteraction(),this.focus(),this.close())}),this._keyManager.change.subscribe(()=>{this._panelOpen&&this.panel?this._scrollOptionIntoView(this._keyManager.activeItemIndex||0):!this._panelOpen&&!this.multiple&&this._keyManager.activeItem&&this._keyManager.activeItem._selectViaInteraction()})}_resetOptions(){let e=Nv(this.options.changes,this._destroy);this.optionSelectionChanges.pipe(Uv(e)).subscribe(i=>{this._onSelect(i.source,i.isUserInput),i.isUserInput&&!this.multiple&&this._panelOpen&&(this.close(),this.focus())}),Nv(...this.options.map(i=>i._stateChanges)).pipe(Uv(e)).subscribe(()=>{this._changeDetectorRef.detectChanges(),this.stateChanges.next()})}_onSelect(e,i){let r=this._selectionModel.isSelected(e);!this.canSelectNullableOptions&&e.value==null&&!this._multiple?(e.deselect(),this._selectionModel.clear(),this.value!=null&&this._propagateChanges(e.value)):(r!==e.selected&&(e.selected?this._selectionModel.select(e):this._selectionModel.deselect(e)),i&&this._keyManager.setActiveItem(e),this.multiple&&(this._sortValues(),i&&this.focus())),r!==this._selectionModel.isSelected(e)&&this._propagateChanges(),this.stateChanges.next()}_sortValues(){if(this.multiple){let e=this.options.toArray();this._selectionModel.sort((i,r)=>this.sortComparator?this.sortComparator(i,r,e):e.indexOf(i)-e.indexOf(r)),this.stateChanges.next()}}_propagateChanges(e){let i;this.multiple?i=this.selected.map(r=>r.value):i=this.selected?this.selected.value:e,this._value=i,this.valueChange.emit(i),this._onChange(i),this.selectionChange.emit(this._getChangeEvent(i)),this._changeDetectorRef.markForCheck()}_highlightCorrectOption(){if(this._keyManager)if(this.empty){let e=-1;for(let i=0;i<this.options.length;i++)if(!this.options.get(i).disabled){e=i;break}this._keyManager.setActiveItem(e)}else this._keyManager.setActiveItem(this._selectionModel.selected[0])}_canOpen(){return!this._panelOpen&&!this.disabled&&this.options?.length>0&&!!this._overlayDir}focus(e){this._elementRef.nativeElement.focus(e)}_getPanelAriaLabelledby(){if(this.ariaLabel)return null;let e=this._parentFormField?.getLabelId()||null,i=e?e+` `:``;return this.ariaLabelledby?i+this.ariaLabelledby:e}_getAriaActiveDescendant(){return this.panelOpen&&this._keyManager&&this._keyManager.activeItem?this._keyManager.activeItem.id:null}_getTriggerAriaLabelledby(){if(this.ariaLabel)return null;let e=this._parentFormField?.getLabelId()||``;return this.ariaLabelledby&&(e+=` `+this.ariaLabelledby),e||(e=this._valueId),e}get describedByIds(){return this._elementRef.nativeElement.getAttribute(`aria-describedby`)?.split(` `)||[]}setDescribedByIds(e){let i=this._elementRef.nativeElement;e.length?i.setAttribute(`aria-describedby`,e.join(` `)):i.removeAttribute(`aria-describedby`)}onContainerClick(e){let i=Xt(e);i&&(i.tagName===`MAT-OPTION`||i.classList.contains(`cdk-overlay-backdrop`)||i.closest(`.mat-mdc-select-panel`))||(this.focus(),this.open())}get shouldLabelFloat(){return this.panelOpen||!this.empty||this.focused&&!!this.placeholder}static ɵfac=function(i){return new(i||n)};static ɵcmp=(function(){let e=[`trigger`],i=[`panel`],r=[[[`mat-select-trigger`]],`*`],m=[`mat-select-trigger`,`*`];function s(x,O){if(x&1&&(Fs(0,`span`,4),vT(1),Ll()),x&2){let f=Ub();NI(),Um(f.placeholder)}}function h(x,O){x&1&&Gb(0)}function g(x,O){if(x&1&&(Fs(0,`span`,11),vT(1),Ll()),x&2){let f=Ub(2);NI(),Um(f.triggerValue)}}function P(x,O){if(x&1&&(Fs(0,`span`,5),$C(1,h,1,0)(2,g,2,1,`span`,11),Ll()),x&2){let f=Ub();NI(),GC(f.customTrigger?1:2)}}function R(x,O){if(x&1){let f=tb();Fs(0,`div`,12,1),Tm(`keydown`,function(Q){Af(f);let Fe=Ub();return xf(Fe._handleKeydown(Q))}),Gb(2,1),Ll()}if(x&2){let f=Ub();aT(f.panelClass),Fm(`mat-select-panel-animations-enabled`,!f._animationsDisabled)(`mat-primary`,f._parentFormField?.color===`primary`)(`mat-accent`,f._parentFormField?.color===`accent`)(`mat-warn`,f._parentFormField?.color===`warn`)(`mat-undefined`,!f._parentFormField?.color),tm(`id`,f.id+`-panel`)(`aria-multiselectable`,f.multiple)(`aria-label`,f.ariaLabel||null)(`aria-labelledby`,f._getPanelAriaLabelledby())}}return IC({type:n,selectors:[[`mat-select`]],contentQueries:function(O,f,N){if(O&1&&Mm(N,za,5)(N,Dt,5)(N,Fn,5),O&2){let Q;qb(Q=Zb())&&(f.customTrigger=Q.first),qb(Q=Zb())&&(f.options=Q),qb(Q=Zb())&&(f.optionGroups=Q)}},viewQuery:function(O,f){if(O&1&&Nm(e,5)(i,5)(We,5),O&2){let N;qb(N=Zb())&&(f.trigger=N.first),qb(N=Zb())&&(f.panel=N.first),qb(N=Zb())&&(f._overlayDir=N.first)}},hostAttrs:[`role`,`combobox`,`aria-haspopup`,`listbox`,1,`mat-mdc-select`],hostVars:21,hostBindings:function(O,f){O&1&&Tm(`keydown`,function(Q){return f._handleKeydown(Q)})(`focus`,function(){return f._onFocus()})(`blur`,function(){return f._onBlur()}),O&2&&(tm(`id`,f.id)(`tabindex`,f.disabled?-1:f.tabIndex)(`aria-controls`,f.panelOpen?f.id+`-panel`:null)(`aria-expanded`,f.panelOpen)(`aria-label`,f.ariaLabel||null)(`aria-required`,f.required.toString())(`aria-disabled`,f.disabled.toString())(`aria-invalid`,f.errorState)(`aria-activedescendant`,f._getAriaActiveDescendant()),Fm(`mat-mdc-select-disabled`,f.disabled)(`mat-mdc-select-invalid`,f.errorState)(`mat-mdc-select-required`,f.required)(`mat-mdc-select-empty`,f.empty)(`mat-mdc-select-multiple`,f.multiple)(`mat-select-open`,f.panelOpen))},inputs:{userAriaDescribedBy:[0,`aria-describedby`,`userAriaDescribedBy`],panelClass:`panelClass`,disabled:[2,`disabled`,`disabled`,mS],disableRipple:[2,`disableRipple`,`disableRipple`,mS],tabIndex:[2,`tabIndex`,`tabIndex`,x=>x==null?0:yS(x)],hideSingleSelectionIndicator:[2,`hideSingleSelectionIndicator`,`hideSingleSelectionIndicator`,mS],placeholder:`placeholder`,required:[2,`required`,`required`,mS],multiple:[2,`multiple`,`multiple`,mS],disableOptionCentering:[2,`disableOptionCentering`,`disableOptionCentering`,mS],compareWith:`compareWith`,value:`value`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],errorStateMatcher:`errorStateMatcher`,typeaheadDebounceInterval:[2,`typeaheadDebounceInterval`,`typeaheadDebounceInterval`,yS],sortComparator:`sortComparator`,id:`id`,panelWidth:`panelWidth`,canSelectNullableOptions:[2,`canSelectNullableOptions`,`canSelectNullableOptions`,mS]},outputs:{openedChange:`openedChange`,_openedStream:`opened`,_closedStream:`closed`,selectionChange:`selectionChange`,valueChange:`valueChange`},exportAs:[`matSelect`],features:[NT([{provide:gt,useExisting:n},{provide:An,useExisting:n}]),$u],ngContentSelectors:m,decls:11,vars:10,consts:[[`fallbackOverlayOrigin`,`cdkOverlayOrigin`,`trigger`,``],[`panel`,``],[`cdk-overlay-origin`,``,1,`mat-mdc-select-trigger`,3,`click`],[1,`mat-mdc-select-value`],[1,`mat-mdc-select-placeholder`,`mat-mdc-select-min-line`],[1,`mat-mdc-select-value-text`],[1,`mat-mdc-select-arrow-wrapper`],[1,`mat-mdc-select-arrow`],[`viewBox`,`0 0 24 24`,`width`,`24px`,`height`,`24px`,`focusable`,`false`,`aria-hidden`,`true`],[`d`,`M7 10l5 5 5-5z`],[`cdk-connected-overlay`,``,`cdkConnectedOverlayHasBackdrop`,``,`cdkConnectedOverlayBackdropClass`,`cdk-overlay-transparent-backdrop`,3,`detach`,`backdropClick`,`overlayKeydown`,`cdkConnectedOverlayDisableClose`,`cdkConnectedOverlayPanelClass`,`cdkConnectedOverlayScrollStrategy`,`cdkConnectedOverlayOrigin`,`cdkConnectedOverlayPositions`,`cdkConnectedOverlayWidth`,`cdkConnectedOverlayFlexibleDimensions`,`cdkConnectedOverlayUsePopover`],[1,`mat-mdc-select-min-line`],[`role`,`listbox`,`tabindex`,`-1`,1,`mat-mdc-select-panel`,`mdc-menu-surface`,`mdc-menu-surface--open`,3,`keydown`]],template:function(O,f){if(O&1&&(zb(r),Fs(0,`div`,2,0),Tm(`click`,function(){return f.open()}),Fs(3,`div`,3),$C(4,s,2,1,`span`,4)(5,P,3,1,`span`,5),Ll(),Fs(6,`div`,6)(7,`div`,7),Hf(),Fs(8,`svg`,8),rm(9,`path`,9),Ll()()()(),Kg(10,R,3,16,`ng-template`,10),Tm(`detach`,function(){return f.close()})(`backdropClick`,function(){return f.close()})(`overlayKeydown`,function(Q){return f._handleOverlayKeydown(Q)})),O&2){let N=Qb(1);NI(3),tm(`id`,f._valueId),NI(),GC(f.empty?4:5),NI(6),nm(`cdkConnectedOverlayDisableClose`,!0)(`cdkConnectedOverlayPanelClass`,f._overlayPanelClass)(`cdkConnectedOverlayScrollStrategy`,f._scrollStrategy)(`cdkConnectedOverlayOrigin`,f._preferredOverlayOrigin||N)(`cdkConnectedOverlayPositions`,f._positions)(`cdkConnectedOverlayWidth`,f._overlayWidth)(`cdkConnectedOverlayFlexibleDimensions`,!0)(`cdkConnectedOverlayUsePopover`,f._popoverLocation)}},dependencies:[Tt,We],styles:[`@keyframes _mat-select-enter {
  from {
    opacity: 0;
    transform: scaleY(0.8);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes _mat-select-exit {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
.mat-mdc-select {
  display: inline-block;
  width: 100%;
  outline: none;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  color: var(--%NS%mat-select-enabled-trigger-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-select-trigger-text-font, var(--%NS%mat-sys-body-large-font));
  line-height: var(--%NS%mat-select-trigger-text-line-height, var(--%NS%mat-sys-body-large-line-height));
  font-size: var(--%NS%mat-select-trigger-text-size, var(--%NS%mat-sys-body-large-size));
  font-weight: var(--%NS%mat-select-trigger-text-weight, var(--%NS%mat-sys-body-large-weight));
  letter-spacing: var(--%NS%mat-select-trigger-text-tracking, var(--%NS%mat-sys-body-large-tracking));
}

div.mat-mdc-select-panel {
  box-shadow: var(--%NS%mat-select-container-elevation-shadow, 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12));
}

.mat-mdc-select-disabled {
  color: var(--%NS%mat-select-disabled-trigger-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-select-disabled .mat-mdc-select-placeholder {
  color: var(--%NS%mat-select-disabled-trigger-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-select-trigger {
  display: inline-flex;
  align-items: center;
  cursor: pointer;
  position: relative;
  box-sizing: border-box;
  width: 100%;
}
.mat-mdc-select-disabled .mat-mdc-select-trigger {
  -webkit-user-select: none;
  user-select: none;
  cursor: default;
}

.mat-mdc-select-value {
  width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mat-mdc-select-value-text {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.mat-mdc-select-arrow-wrapper {
  height: 24px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
}
.mat-form-field-appearance-fill .mdc-text-field--no-label .mat-mdc-select-arrow-wrapper {
  transform: none;
}

.mat-mdc-form-field .mat-mdc-select.mat-mdc-select-invalid .mat-mdc-select-arrow,
.mat-form-field-invalid:not(.mat-form-field-disabled) .mat-mdc-form-field-infix::after {
  color: var(--%NS%mat-select-invalid-arrow-color, var(--%NS%mat-sys-error));
}

.mat-mdc-select-arrow {
  width: 10px;
  height: 5px;
  position: relative;
  color: var(--%NS%mat-select-enabled-arrow-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-form-field.mat-focused .mat-mdc-select-arrow {
  color: var(--%NS%mat-select-focused-arrow-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-form-field .mat-mdc-select.mat-mdc-select-disabled .mat-mdc-select-arrow {
  color: var(--%NS%mat-select-disabled-arrow-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-select-open .mat-mdc-select-arrow {
  transform: rotate(180deg);
}
.mat-form-field-animations-enabled .mat-mdc-select-arrow {
  transition: transform 80ms linear;
}
.mat-mdc-select-arrow svg {
  fill: currentColor;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}
@media (forced-colors: active) {
  .mat-mdc-select-arrow svg {
    fill: CanvasText;
  }
  .mat-mdc-select-disabled .mat-mdc-select-arrow svg {
    fill: GrayText;
  }
}

div.mat-mdc-select-panel {
  width: 100%;
  max-height: 275px;
  outline: 0;
  overflow: auto;
  padding: 8px 0;
  box-sizing: border-box;
  transform-origin: top center;
  border-radius: 0 0 4px 4px;
  position: relative;
  background-color: var(--%NS%mat-select-panel-background-color, var(--%NS%mat-sys-surface-container));
}
.mat-mdc-select-panel-above div.mat-mdc-select-panel {
  border-radius: 4px 4px 0 0;
  transform-origin: bottom center;
}
@media (forced-colors: active) {
  div.mat-mdc-select-panel {
    outline: solid 1px;
  }
}

.mat-select-panel-animations-enabled {
  animation: _mat-select-enter 120ms cubic-bezier(0, 0, 0.2, 1) forwards;
}
.mat-select-panel-animations-enabled.mat-select-panel-exit {
  animation: _mat-select-exit 100ms linear forwards;
}

.mat-mdc-select-placeholder {
  transition: color 400ms 133.3333333333ms cubic-bezier(0.25, 0.8, 0.25, 1);
  color: var(--%NS%mat-select-placeholder-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-form-field:not(.mat-form-field-animations-enabled) .mat-mdc-select-placeholder, ._mat-animation-noopable .mat-mdc-select-placeholder {
  transition: none;
}
.mat-form-field-hide-placeholder .mat-mdc-select-placeholder {
  color: transparent;
  -webkit-text-fill-color: transparent;
  transition: none;
  display: block;
}

.mat-mdc-form-field-type-mat-select:not(.mat-form-field-disabled) .mat-mdc-text-field-wrapper {
  cursor: pointer;
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-fill .mat-mdc-floating-label {
  max-width: calc(100% - 18px);
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-fill .mdc-floating-label--float-above {
  max-width: calc(100% / 0.75 - 24px);
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-outline .mdc-notched-outline__notch {
  max-width: calc(100% - 60px);
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-outline .mdc-text-field--label-floating .mdc-notched-outline__notch {
  max-width: calc(100% - 24px);
}

.mat-mdc-select-min-line:empty::before {
  content: " ";
  white-space: pre;
  width: 1px;
  display: inline-block;
  visibility: hidden;
}

.mat-form-field-appearance-fill .mat-mdc-select-arrow-wrapper {
  transform: var(--%NS%mat-select-arrow-transform, translateY(-8px));
}
`],encapsulation:2})})()}return n})();var ha=(()=>{class n{static ɵfac=function(i){return new(i||n)};static ɵmod=Js({type:n});static ɵinj=Ur$1({imports:[He,$n,Ae$1,oe,$n$1,$n]})}return n})();var Xa=(n,t)=>t.field;function Wa(n,t){if(n&1&&(Fs(0,`mat-option`,15),vT(1),Ll()),n&2){let e=t.$implicit;nm(`value`,e),NI(),Um(e)}}function Ba(n,t){if(n&1){let e=tb();Fs(0,`mat-form-field`,8)(1,`mat-label`),vT(2),Ll(),Fs(3,`mat-select`,13),Tm(`valueChange`,function(r){let m=Af(e).$implicit,s=Ub();return xf(s.setColumn(m.field,r))}),Fs(4,`mat-option`,14),jb(5,4),Ll(),ZC(6,Wa,2,2,`mat-option`,15,qC),Ll()()}if(n&2){let e=t.$implicit,i=Ub();NI(2),$m(``,e.label,``,e.required?` *`:``),NI(),nm(`value`,i.columns()[e.field]??``),NI(3),YC(i.headers())}}function qa(n,t){if(n&1){let e=tb();Fs(0,`div`,9)(1,`p`),jb(2,5),Ll(),Fs(3,`mat-checkbox`,16),Tm(`change`,function(r){Af(e);let m=Ub();return xf(m.flipSign.set(r.checked))}),jb(4,6),Ll()()}if(n&2){let e=Ub();NI(3),nm(`checked`,e.flipSign())}}var ua=[{field:`date`,label:$localize`:A column of the CSV file:Date`,required:!0},{field:`description`,label:$localize`:A column of the CSV file:Description (merchant)`,required:!0},{field:`amount`,label:$localize`:A column of the CSV file:Amount`,required:!0},{field:`category`,label:$localize`:A column of the CSV file:Category`,required:!1},{field:`account`,label:$localize`:A column of the CSV file:Account`,required:!1},{field:`account_type`,label:$localize`:A column of the CSV file:Account type`,required:!1},{field:`link`,label:$localize`:A column of the CSV file:Link (debt or income name)`,required:!1},{field:`notes`,label:$localize`:A column of the CSV file:Notes`,required:!1}];var Ka=.8;var rn=class n{headers=eB.required();rows=eB.required();initial=eB.required();incomeNames=eB([]);confirmed=JV();cancelled=JV();fields=ua;columns=$T(()=>r({},this.initial().columns));flipSign=$T(()=>this.initial().flipSign);complete=HT(()=>ua.every(t=>!t.required||this.columns()[t.field]));proposeFlip=HT(()=>ra(this.rows(),{columns:this.columns(),flipSign:!1},this.incomeNames())>=Ka);setColumn(t,e){this.columns.update(i=>{let r$2=r({},i);return e?r$2[t]=e:delete r$2[t],r$2})}confirm(){this.confirmed.emit({columns:this.columns(),flipSign:this.proposeFlip()&&this.flipSign()})}static ɵfac=function(e){return new(e||n)};static ɵcmp=IC({type:n,selectors:[[`app-column-mapper`]],inputs:{headers:[1,`headers`],rows:[1,`rows`],initial:[1,`initial`],incomeNames:[1,`incomeNames`]},outputs:{confirmed:`confirmed`,cancelled:`cancelled`},decls:13,vars:2,consts:()=>{let t;t=$localize`Match your columns`;let e;e=$localize` This file is not in the template format. Pick which of its columns holds each value. Your choice is remembered for files with the same columns. `;let i;i=$localize` Use these columns `;let r;r=$localize`:Closes a dialog without doing anything: Cancel `;let m;m=$localize`(not in this file)`;let s;s=$localize` Most income rows in this file are negative. This file seems to use positive = money out (some budgeting apps do). Flip signs? `;let h;return h=$localize` Yes, flip signs so money out is negative `,[t,e,i,r,m,s,h,[1,`grid`],[`appearance`,`outline`],[`role`,`status`,1,`sign`],[1,`actions`],[`mat-flat-button`,``,`type`,`button`,3,`click`,`disabled`],[`mat-button`,``,`type`,`button`,3,`click`],[3,`valueChange`,`value`],[`value`,``],[3,`value`],[3,`change`,`checked`]]},template:function(e,i){e&1&&(Fs(0,`h2`),jb(1,0),Ll(),Fs(2,`p`),jb(3,1),Ll(),Fs(4,`div`,7),ZC(5,Ba,8,3,`mat-form-field`,8,Xa),Ll(),$C(7,qa,5,1,`div`,9),Fs(8,`div`,10)(9,`button`,11),Tm(`click`,function(){return i.confirm()}),jb(10,2),Ll(),Fs(11,`button`,12),Tm(`click`,function(){return i.cancelled.emit()}),jb(12,3),Ll()()),e&2&&(NI(5),YC(i.fields),NI(2),GC(i.proposeFlip()?7:-1),NI(2),nm(`disabled`,!i.complete()))},dependencies:[Bo$1,zo$1,$t,ht,$n$1,Xe,se,ha,pa,Dt],styles:[`.grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fill,minmax(16rem,1fr));gap:0 1rem}.sign[_ngcontent-%COMP%]{padding:.75rem 1rem;border-radius:.5rem;background:var(--%NS%mat-sys-secondary-container);color:var(--%NS%mat-sys-on-secondary-container);margin-bottom:1rem}.actions[_ngcontent-%COMP%]{display:flex;gap:.5rem}`]})};var ja=new C$1(`mat-slide-toggle-default-options`,{providedIn:`root`,factory:()=>({disableToggleValue:!1,hideIcon:!1,disabledInteractive:!1})});var cn=class{source;checked;constructor(t,e){this.source=t,this.checked=e}};var Ln=(()=>{class n{_elementRef=v$1(Sn);_focusMonitor=v$1(_t);_changeDetectorRef=v$1(hy);defaults=v$1(ja);_injector=v$1(ce);_signalFormField=null;_onChange=e=>{};_onTouched=()=>{};_validatorOnChange=()=>{};_uniqueId;_checked=!1;_createChangeEvent(e){return new cn(this,e)}_labelId;get buttonId(){return`${this.id||this._uniqueId}-button`}_switchElement;focus(){this._switchElement.nativeElement.focus()}_noopAnimations=U();_focused=!1;name=null;id;labelPosition=`after`;ariaLabel=null;ariaLabelledby=null;ariaDescribedby;required=!1;color;disabled=!1;fullWidth=!1;disableRipple=!1;tabIndex=0;get checked(){return this._checked}set checked(e){this._checked=e,this._changeDetectorRef.markForCheck()}hideIcon;disabledInteractive;change=new ht$1;toggleChange=new ht$1;get inputId(){return`${this.id||this._uniqueId}-input`}constructor(){v$1(He$1).load(Te);let e=v$1(new oy(`tabindex`),{optional:!0}),i=this.defaults;this.tabIndex=e==null?0:parseInt(e)||0,this.color=i.color||`accent`,this.id=this._uniqueId=v$1(Re).getId(`mat-mdc-slide-toggle-`),this.hideIcon=i.hideIcon??!1,this.disabledInteractive=i.disabledInteractive??!1,this._labelId=this._uniqueId+`-label`}ngOnInit(){this._signalFormField=this._injector.get(fn,void 0,{optional:!0,self:!0})}ngAfterContentInit(){this._focusMonitor.monitor(this._elementRef,!0).subscribe(e=>{e===`keyboard`||e===`program`?(this._focused=!0,this._changeDetectorRef.markForCheck()):e||Promise.resolve().then(()=>{this._focused=!1,this._onTouched(),this._changeDetectorRef.markForCheck()})})}ngOnChanges(e){e.required&&this._validatorOnChange()}ngOnDestroy(){this._focusMonitor.stopMonitoring(this._elementRef)}writeValue(e){this.checked=!!e}registerOnChange(e){this._onChange=e}registerOnTouched(e){this._onTouched=e}validate(e){return this.required&&e.value!==!0&&!this._signalFormField?{required:!0}:null}registerOnValidatorChange(e){this._validatorOnChange=e}setDisabledState(e){this.disabled=e,this._changeDetectorRef.markForCheck()}toggle(){this.checked=!this.checked,this._onChange(this.checked)}_emitChangeEvent(){this._onChange(this.checked),this.change.emit(this._createChangeEvent(this.checked))}_handleClick(){this.disabled||(this.toggleChange.emit(),this.defaults.disableToggleValue||(this.checked=!this.checked,this._onChange(this.checked),this.change.emit(new cn(this,this.checked))))}_getAriaLabelledBy(){return this.ariaLabelledby?this.ariaLabelledby:this.ariaLabel?null:this._labelId}static ɵfac=function(i){return new(i||n)};static ɵcmp=(function(){let e=[`switch`],i=[`*`];function r(m,s){m&1&&(Fs(0,`span`,11),Hf(),Fs(1,`svg`,13),rm(2,`path`,14),Ll(),Fs(3,`svg`,15),rm(4,`path`,16),Ll()())}return IC({type:n,selectors:[[`mat-slide-toggle`]],viewQuery:function(s,h){if(s&1&&Nm(e,5),s&2){let g;qb(g=Zb())&&(h._switchElement=g.first)}},hostAttrs:[1,`mat-mdc-slide-toggle`],hostVars:15,hostBindings:function(s,h){s&2&&(um(`id`,h.id),tm(`tabindex`,null)(`aria-label`,null)(`name`,null)(`aria-labelledby`,null),aT(h.color?`mat-`+h.color:``),Fm(`mat-mdc-slide-toggle-focused`,h._focused)(`mat-mdc-slide-toggle-checked`,h.checked)(`mat-slide-toggle-full-width`,h.fullWidth)(`_mat-animation-noopable`,h._noopAnimations))},inputs:{name:`name`,id:`id`,labelPosition:`labelPosition`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],ariaDescribedby:[0,`aria-describedby`,`ariaDescribedby`],required:[2,`required`,`required`,mS],color:`color`,disabled:[2,`disabled`,`disabled`,mS],fullWidth:[2,`fullWidth`,`fullWidth`,mS],disableRipple:[2,`disableRipple`,`disableRipple`,mS],tabIndex:[2,`tabIndex`,`tabIndex`,m=>m==null?0:yS(m)],checked:[2,`checked`,`checked`,mS],hideIcon:[2,`hideIcon`,`hideIcon`,mS],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,mS]},outputs:{change:`change`,toggleChange:`toggleChange`},exportAs:[`matSlideToggle`],features:[NT([{provide:w$1,useExisting:Vi(()=>n),multi:!0},{provide:N$1,useExisting:n,multi:!0}]),$u],ngContentSelectors:i,decls:14,vars:27,consts:[[`switch`,``],[`mat-internal-form-field`,``,3,`labelPosition`],[`role`,`switch`,`type`,`button`,1,`mdc-switch`,3,`click`,`tabIndex`,`disabled`],[1,`mat-mdc-slide-toggle-touch-target`],[1,`mdc-switch__track`],[1,`mdc-switch__handle-track`],[1,`mdc-switch__handle`],[1,`mdc-switch__shadow`],[1,`mdc-elevation-overlay`],[1,`mdc-switch__ripple`],[`mat-ripple`,``,1,`mat-mdc-slide-toggle-ripple`,`mat-focus-indicator`,3,`matRippleTrigger`,`matRippleDisabled`,`matRippleCentered`],[1,`mdc-switch__icons`],[1,`mdc-label`,3,`click`,`for`],[`viewBox`,`0 0 24 24`,`aria-hidden`,`true`,1,`mdc-switch__icon`,`mdc-switch__icon--on`],[`d`,`M19.69,5.23L8.96,15.96l-4.23-4.23L2.96,13.5l6,6L21.46,7L19.69,5.23z`],[`viewBox`,`0 0 24 24`,`aria-hidden`,`true`,1,`mdc-switch__icon`,`mdc-switch__icon--off`],[`d`,`M20 13H4v-2h16v2z`]],template:function(s,h){if(s&1&&(zb(),Fs(0,`div`,1)(1,`button`,2,0),Tm(`click`,function(){return h._handleClick()}),rm(3,`div`,3)(4,`span`,4),Fs(5,`span`,5)(6,`span`,6)(7,`span`,7),rm(8,`span`,8),Ll(),Fs(9,`span`,9),rm(10,`span`,10),Ll(),$C(11,r,5,0,`span`,11),Ll()()(),Fs(12,`label`,12),Tm(`click`,function(P){return P.stopPropagation()}),Gb(13),Ll()()),s&2){let g=Qb(2);nm(`labelPosition`,h.labelPosition),NI(),Fm(`mdc-switch--selected`,h.checked)(`mdc-switch--unselected`,!h.checked)(`mdc-switch--checked`,h.checked)(`mdc-switch--disabled`,h.disabled)(`mat-mdc-slide-toggle-disabled-interactive`,h.disabledInteractive),nm(`tabIndex`,h.disabled&&!h.disabledInteractive?-1:h.tabIndex)(`disabled`,h.disabled&&!h.disabledInteractive),tm(`id`,h.buttonId)(`name`,h.name)(`aria-label`,h.ariaLabel)(`aria-labelledby`,h._getAriaLabelledBy())(`aria-describedby`,h.ariaDescribedby)(`aria-required`,h.required||null)(`aria-checked`,h.checked)(`aria-disabled`,h.disabled&&h.disabledInteractive?`true`:null),NI(9),nm(`matRippleTrigger`,g)(`matRippleDisabled`,h.disableRipple||h.disabled)(`matRippleCentered`,!0),NI(),GC(h.hideIcon?-1:11),NI(),nm(`for`,h.buttonId),tm(`id`,h._labelId)}},dependencies:[lo$1,nn],styles:[`.mdc-switch {
  align-items: center;
  background: none;
  border: none;
  cursor: pointer;
  display: inline-flex;
  flex-shrink: 0;
  margin: 0;
  outline: none;
  overflow: visible;
  padding: 0;
  position: relative;
  width: var(--%NS%mat-slide-toggle-track-width, 52px);
}
.mdc-switch.mdc-switch--disabled {
  cursor: default;
  pointer-events: none;
}
.mdc-switch.mat-mdc-slide-toggle-disabled-interactive {
  pointer-events: auto;
}

.mdc-switch__track {
  overflow: hidden;
  position: relative;
  width: 100%;
  height: var(--%NS%mat-slide-toggle-track-height, 32px);
  border-radius: var(--%NS%mat-slide-toggle-track-shape, var(--%NS%mat-sys-corner-full));
}
.mdc-switch--disabled.mdc-switch .mdc-switch__track {
  opacity: var(--%NS%mat-slide-toggle-disabled-track-opacity, 0.12);
}
.mdc-switch__track::before, .mdc-switch__track::after {
  border: 1px solid transparent;
  border-radius: inherit;
  box-sizing: border-box;
  content: "";
  height: 100%;
  left: 0;
  position: absolute;
  width: 100%;
  border-width: var(--%NS%mat-slide-toggle-track-outline-width, 2px);
  border-color: var(--%NS%mat-slide-toggle-track-outline-color, var(--%NS%mat-sys-outline));
}
.mdc-switch--selected .mdc-switch__track::before, .mdc-switch--selected .mdc-switch__track::after {
  border-width: var(--%NS%mat-slide-toggle-selected-track-outline-width, 2px);
  border-color: var(--%NS%mat-slide-toggle-selected-track-outline-color, transparent);
}
.mdc-switch--disabled .mdc-switch__track::before, .mdc-switch--disabled .mdc-switch__track::after {
  border-width: var(--%NS%mat-slide-toggle-disabled-unselected-track-outline-width, 2px);
  border-color: var(--%NS%mat-slide-toggle-disabled-unselected-track-outline-color, var(--%NS%mat-sys-on-surface));
}
@media (forced-colors: active) {
  .mdc-switch__track {
    border-color: currentColor;
  }
}
.mdc-switch__track::before {
  transition: transform 75ms 0ms cubic-bezier(0, 0, 0.2, 1);
  transform: translateX(0);
  background: var(--%NS%mat-slide-toggle-unselected-track-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch--selected .mdc-switch__track::before {
  transition: transform 75ms 0ms cubic-bezier(0.4, 0, 0.6, 1);
  transform: translateX(100%);
}
[dir=rtl] .mdc-switch--selected .mdc-switch--selected .mdc-switch__track::before {
  transform: translateX(-100%);
}
.mdc-switch--selected .mdc-switch__track::before {
  opacity: var(--%NS%mat-slide-toggle-hidden-track-opacity, 0);
  transition: var(--%NS%mat-slide-toggle-hidden-track-transition, opacity 75ms);
}
.mdc-switch--unselected .mdc-switch__track::before {
  opacity: var(--%NS%mat-slide-toggle-visible-track-opacity, 1);
  transition: var(--%NS%mat-slide-toggle-visible-track-transition, opacity 75ms);
}
.mdc-switch:enabled:hover:not(:focus):not(:active) .mdc-switch__track::before {
  background: var(--%NS%mat-slide-toggle-unselected-hover-track-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch:enabled:focus:not(:active) .mdc-switch__track::before {
  background: var(--%NS%mat-slide-toggle-unselected-focus-track-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch:enabled:active .mdc-switch__track::before {
  background: var(--%NS%mat-slide-toggle-unselected-pressed-track-color, var(--%NS%mat-sys-surface-variant));
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:hover:not(:focus):not(:active) .mdc-switch__track::before, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:focus:not(:active) .mdc-switch__track::before, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:active .mdc-switch__track::before, .mdc-switch.mdc-switch--disabled .mdc-switch__track::before {
  background: var(--%NS%mat-slide-toggle-disabled-unselected-track-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch__track::after {
  transform: translateX(-100%);
  background: var(--%NS%mat-slide-toggle-selected-track-color, var(--%NS%mat-sys-primary));
}
[dir=rtl] .mdc-switch__track::after {
  transform: translateX(100%);
}
.mdc-switch--selected .mdc-switch__track::after {
  transform: translateX(0);
}
.mdc-switch--selected .mdc-switch__track::after {
  opacity: var(--%NS%mat-slide-toggle-visible-track-opacity, 1);
  transition: var(--%NS%mat-slide-toggle-visible-track-transition, opacity 75ms);
}
.mdc-switch--unselected .mdc-switch__track::after {
  opacity: var(--%NS%mat-slide-toggle-hidden-track-opacity, 0);
  transition: var(--%NS%mat-slide-toggle-hidden-track-transition, opacity 75ms);
}
.mdc-switch:enabled:hover:not(:focus):not(:active) .mdc-switch__track::after {
  background: var(--%NS%mat-slide-toggle-selected-hover-track-color, var(--%NS%mat-sys-primary));
}
.mdc-switch:enabled:focus:not(:active) .mdc-switch__track::after {
  background: var(--%NS%mat-slide-toggle-selected-focus-track-color, var(--%NS%mat-sys-primary));
}
.mdc-switch:enabled:active .mdc-switch__track::after {
  background: var(--%NS%mat-slide-toggle-selected-pressed-track-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:hover:not(:focus):not(:active) .mdc-switch__track::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:focus:not(:active) .mdc-switch__track::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:active .mdc-switch__track::after, .mdc-switch.mdc-switch--disabled .mdc-switch__track::after {
  background: var(--%NS%mat-slide-toggle-disabled-selected-track-color, var(--%NS%mat-sys-on-surface));
}

.mdc-switch__handle-track {
  height: 100%;
  pointer-events: none;
  position: absolute;
  top: 0;
  transition: transform 75ms 0ms cubic-bezier(0.4, 0, 0.2, 1);
  left: 0;
  right: auto;
  transform: translateX(0);
  width: calc(100% - var(--%NS%mat-slide-toggle-handle-width));
}
[dir=rtl] .mdc-switch__handle-track {
  left: auto;
  right: 0;
}
.mdc-switch--selected .mdc-switch__handle-track {
  transform: translateX(100%);
}
[dir=rtl] .mdc-switch--selected .mdc-switch__handle-track {
  transform: translateX(-100%);
}

.mdc-switch__handle {
  display: flex;
  pointer-events: auto;
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  left: 0;
  right: auto;
  transition: width 75ms cubic-bezier(0.4, 0, 0.2, 1), height 75ms cubic-bezier(0.4, 0, 0.2, 1), margin 75ms cubic-bezier(0.4, 0, 0.2, 1);
  width: var(--%NS%mat-slide-toggle-handle-width);
  height: var(--%NS%mat-slide-toggle-handle-height);
  border-radius: var(--%NS%mat-slide-toggle-handle-shape, var(--%NS%mat-sys-corner-full));
}
[dir=rtl] .mdc-switch__handle {
  left: auto;
  right: 0;
}
.mat-mdc-slide-toggle .mdc-switch--unselected .mdc-switch__handle {
  width: var(--%NS%mat-slide-toggle-unselected-handle-size, 16px);
  height: var(--%NS%mat-slide-toggle-unselected-handle-size, 16px);
  margin: var(--%NS%mat-slide-toggle-unselected-handle-horizontal-margin, 0 8px);
}
.mat-mdc-slide-toggle .mdc-switch--unselected .mdc-switch__handle:has(.mdc-switch__icons) {
  margin: var(--%NS%mat-slide-toggle-unselected-with-icon-handle-horizontal-margin, 0 4px);
}
.mat-mdc-slide-toggle .mdc-switch--selected .mdc-switch__handle {
  width: var(--%NS%mat-slide-toggle-selected-handle-size, 24px);
  height: var(--%NS%mat-slide-toggle-selected-handle-size, 24px);
  margin: var(--%NS%mat-slide-toggle-selected-handle-horizontal-margin, 0 24px);
}
.mat-mdc-slide-toggle .mdc-switch--selected .mdc-switch__handle:has(.mdc-switch__icons) {
  margin: var(--%NS%mat-slide-toggle-selected-with-icon-handle-horizontal-margin, 0 24px);
}
.mat-mdc-slide-toggle .mdc-switch__handle:has(.mdc-switch__icons) {
  width: var(--%NS%mat-slide-toggle-with-icon-handle-size, 24px);
  height: var(--%NS%mat-slide-toggle-with-icon-handle-size, 24px);
}
.mat-mdc-slide-toggle .mdc-switch:active:not(.mdc-switch--disabled) .mdc-switch__handle {
  width: var(--%NS%mat-slide-toggle-pressed-handle-size, 28px);
  height: var(--%NS%mat-slide-toggle-pressed-handle-size, 28px);
}
.mat-mdc-slide-toggle .mdc-switch--%NS%selected:active:not(.mdc-switch--disabled) .mdc-switch__handle {
  margin: var(--%NS%mat-slide-toggle-selected-pressed-handle-horizontal-margin, 0 22px);
}
.mat-mdc-slide-toggle .mdc-switch--%NS%unselected:active:not(.mdc-switch--disabled) .mdc-switch__handle {
  margin: var(--%NS%mat-slide-toggle-unselected-pressed-handle-horizontal-margin, 0 2px);
}
.mdc-switch--disabled.mdc-switch--selected .mdc-switch__handle::after {
  opacity: var(--%NS%mat-slide-toggle-disabled-selected-handle-opacity, 1);
}
.mdc-switch--disabled.mdc-switch--unselected .mdc-switch__handle::after {
  opacity: var(--%NS%mat-slide-toggle-disabled-unselected-handle-opacity, 0.38);
}
.mdc-switch__handle::before, .mdc-switch__handle::after {
  border: 1px solid transparent;
  border-radius: inherit;
  box-sizing: border-box;
  content: "";
  width: 100%;
  height: 100%;
  left: 0;
  position: absolute;
  top: 0;
  transition: background-color 75ms 0ms cubic-bezier(0.4, 0, 0.2, 1), border-color 75ms 0ms cubic-bezier(0.4, 0, 0.2, 1);
  z-index: -1;
}
@media (forced-colors: active) {
  .mdc-switch__handle::before, .mdc-switch__handle::after {
    border-color: currentColor;
  }
}
.mdc-switch--%NS%selected:enabled .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-selected-handle-color, var(--%NS%mat-sys-on-primary));
}
.mdc-switch--%NS%selected:enabled:hover:not(:focus):not(:active) .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-selected-hover-handle-color, var(--%NS%mat-sys-primary-container));
}
.mdc-switch--%NS%selected:enabled:focus:not(:active) .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-selected-focus-handle-color, var(--%NS%mat-sys-primary-container));
}
.mdc-switch--%NS%selected:enabled:active .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-selected-pressed-handle-color, var(--%NS%mat-sys-primary-container));
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled.mdc-switch--%NS%selected:hover:not(:focus):not(:active) .mdc-switch__handle::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled.mdc-switch--%NS%selected:focus:not(:active) .mdc-switch__handle::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled.mdc-switch--%NS%selected:active .mdc-switch__handle::after, .mdc-switch--selected.mdc-switch--disabled .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-disabled-selected-handle-color, var(--%NS%mat-sys-surface));
}
.mdc-switch--%NS%unselected:enabled .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-unselected-handle-color, var(--%NS%mat-sys-outline));
}
.mdc-switch--%NS%unselected:enabled:hover:not(:focus):not(:active) .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-unselected-hover-handle-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-switch--%NS%unselected:enabled:focus:not(:active) .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-unselected-focus-handle-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-switch--%NS%unselected:enabled:active .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-unselected-pressed-handle-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-switch--unselected.mdc-switch--disabled .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-disabled-unselected-handle-color, var(--%NS%mat-sys-on-surface));
}
.mdc-switch__handle::before {
  background: var(--%NS%mat-slide-toggle-handle-surface-color);
}

.mdc-switch__shadow {
  border-radius: inherit;
  bottom: 0;
  left: 0;
  position: absolute;
  right: 0;
  top: 0;
}
.mdc-switch:enabled .mdc-switch__shadow {
  box-shadow: var(--%NS%mat-slide-toggle-handle-elevation-shadow);
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:hover:not(:focus):not(:active) .mdc-switch__shadow, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:focus:not(:active) .mdc-switch__shadow, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:active .mdc-switch__shadow, .mdc-switch.mdc-switch--disabled .mdc-switch__shadow {
  box-shadow: var(--%NS%mat-slide-toggle-disabled-handle-elevation-shadow);
}

.mdc-switch__ripple {
  left: 50%;
  position: absolute;
  top: 50%;
  transform: translate(-50%, -50%);
  z-index: -1;
  width: var(--%NS%mat-slide-toggle-state-layer-size, 40px);
  height: var(--%NS%mat-slide-toggle-state-layer-size, 40px);
}
.mdc-switch__ripple::after {
  content: "";
  opacity: 0;
}
.mdc-switch--disabled .mdc-switch__ripple::after {
  display: none;
}
.mat-mdc-slide-toggle-disabled-interactive .mdc-switch__ripple::after {
  display: block;
}
.mdc-switch:hover .mdc-switch__ripple::after {
  transition: 75ms opacity cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:enabled:focus .mdc-switch__ripple::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:enabled:active .mdc-switch__ripple::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:enabled:hover:not(:focus) .mdc-switch__ripple::after, .mdc-switch--%NS%unselected:enabled:hover:not(:focus) .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-unselected-hover-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-slide-toggle-unselected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mdc-switch--%NS%unselected:enabled:focus .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-unselected-focus-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-slide-toggle-unselected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mdc-switch--%NS%unselected:enabled:active .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-unselected-pressed-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-slide-toggle-unselected-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
  transition: opacity 75ms linear;
}
.mdc-switch--%NS%selected:enabled:hover:not(:focus) .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-selected-hover-state-layer-color, var(--%NS%mat-sys-primary));
  opacity: var(--%NS%mat-slide-toggle-selected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mdc-switch--%NS%selected:enabled:focus .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-selected-focus-state-layer-color, var(--%NS%mat-sys-primary));
  opacity: var(--%NS%mat-slide-toggle-selected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mdc-switch--%NS%selected:enabled:active .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-selected-pressed-state-layer-color, var(--%NS%mat-sys-primary));
  opacity: var(--%NS%mat-slide-toggle-selected-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
  transition: opacity 75ms linear;
}

.mdc-switch__icons {
  position: relative;
  height: 100%;
  width: 100%;
  z-index: 1;
  transform: translateZ(0);
}
.mdc-switch--disabled.mdc-switch--unselected .mdc-switch__icons {
  opacity: var(--%NS%mat-slide-toggle-disabled-unselected-icon-opacity, 0.38);
}
.mdc-switch--disabled.mdc-switch--selected .mdc-switch__icons {
  opacity: var(--%NS%mat-slide-toggle-disabled-selected-icon-opacity, 0.38);
}

.mdc-switch__icon {
  bottom: 0;
  left: 0;
  margin: auto;
  position: absolute;
  right: 0;
  top: 0;
  opacity: 0;
  transition: opacity 30ms 0ms cubic-bezier(0.4, 0, 1, 1);
}
.mdc-switch--unselected .mdc-switch__icon {
  width: var(--%NS%mat-slide-toggle-unselected-icon-size, 16px);
  height: var(--%NS%mat-slide-toggle-unselected-icon-size, 16px);
  fill: var(--%NS%mat-slide-toggle-unselected-icon-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch--unselected.mdc-switch--disabled .mdc-switch__icon {
  fill: var(--%NS%mat-slide-toggle-disabled-unselected-icon-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch--selected .mdc-switch__icon {
  width: var(--%NS%mat-slide-toggle-selected-icon-size, 16px);
  height: var(--%NS%mat-slide-toggle-selected-icon-size, 16px);
  fill: var(--%NS%mat-slide-toggle-selected-icon-color, var(--%NS%mat-sys-on-primary-container));
}
.mdc-switch--selected.mdc-switch--disabled .mdc-switch__icon {
  fill: var(--%NS%mat-slide-toggle-disabled-selected-icon-color, var(--%NS%mat-sys-on-surface));
}

.mdc-switch--selected .mdc-switch__icon--on,
.mdc-switch--unselected .mdc-switch__icon--off {
  opacity: 1;
  transition: opacity 45ms 30ms cubic-bezier(0, 0, 0.2, 1);
}

.mat-mdc-slide-toggle {
  -webkit-user-select: none;
  user-select: none;
  display: inline-block;
  -webkit-tap-highlight-color: transparent;
  outline: 0;
}
.mat-mdc-slide-toggle .mat-icon {
  min-height: fit-content;
  flex-shrink: 0;
}
.mat-mdc-slide-toggle .mat-mdc-slide-toggle-ripple,
.mat-mdc-slide-toggle .mdc-switch__ripple::after {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
}
.mat-mdc-slide-toggle .mat-mdc-slide-toggle-ripple:not(:empty),
.mat-mdc-slide-toggle .mdc-switch__ripple::after:not(:empty) {
  transform: translateZ(0);
}
.mat-mdc-slide-toggle.mat-mdc-slide-toggle-focused .mat-focus-indicator::before {
  content: "";
}
.mat-mdc-slide-toggle .mat-internal-form-field {
  color: var(--%NS%mat-slide-toggle-label-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-slide-toggle-label-text-font, var(--%NS%mat-sys-body-medium-font));
  line-height: var(--%NS%mat-slide-toggle-label-text-line-height, var(--%NS%mat-sys-body-medium-line-height));
  font-size: var(--%NS%mat-slide-toggle-label-text-size, var(--%NS%mat-sys-body-medium-size));
  letter-spacing: var(--%NS%mat-slide-toggle-label-text-tracking, var(--%NS%mat-sys-body-medium-tracking));
  font-weight: var(--%NS%mat-slide-toggle-label-text-weight, var(--%NS%mat-sys-body-medium-weight));
}
.mat-mdc-slide-toggle .mat-ripple-element {
  opacity: 0.12;
}
.mat-mdc-slide-toggle .mat-focus-indicator::before {
  border-radius: 50%;
}
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__handle-track,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__icon,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__handle::before,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__handle::after,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__track::before,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__track::after {
  transition: none;
}
.mat-mdc-slide-toggle .mdc-switch:enabled + .mdc-label {
  cursor: pointer;
}
.mat-mdc-slide-toggle .mdc-switch--disabled + label {
  color: var(--%NS%mat-slide-toggle-disabled-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-slide-toggle label:empty {
  display: none;
}

.mat-slide-toggle-full-width {
  width: 100%;
}
.mat-slide-toggle-full-width .mat-internal-form-field {
  width: 100%;
  justify-content: space-between;
}
.mat-slide-toggle-full-width .mat-internal-form-field label {
  margin: 0;
  flex-grow: 1;
  text-align: end;
}
.mat-slide-toggle-full-width .mdc-form-field--align-end label {
  text-align: start;
}

.mat-mdc-slide-toggle-touch-target {
  position: absolute;
  top: 50%;
  left: 50%;
  height: var(--%NS%mat-slide-toggle-touch-target-size, 48px);
  width: 100%;
  transform: translate(-50%, -50%);
  display: var(--%NS%mat-slide-toggle-touch-target-display, block);
}
[dir=rtl] .mat-mdc-slide-toggle-touch-target {
  left: auto;
  right: 50%;
  transform: translate(50%, -50%);
}
`],encapsulation:2})})()}return n})();var ba=(()=>{class n{static ɵfac=function(i){return new(i||n)};static ɵmod=Js({type:n});static ɵinj=Ur$1({imports:[Ln,Ae$1]})}return n})();var Ya=(n,t)=>t.id;function Qa(n,t){if(n&1&&vT(0),n&2){let e=Ub().$implicit;Ul(` `,e.rowNumber,` `)}}function Za(n,t){n&1&&(Bl(0),jb(1,8),ea())}function Ja(n,t){if(n&1&&(Fs(0,`span`,20),vT(1,`!`),Ll()),n&2){let e=t;nm(`title`,e),tm(`aria-label`,e)}}function eo(n,t){if(n&1){let e=tb();Fs(0,`app-category-select`,23),Tm(`picked`,function(r){Af(e);let m=Ub().$implicit,s=Ub(2);return xf(s.set(m,r))}),Ll()}if(n&2){let e=Ub().$implicit,i=Ub(2);nm(`label`,i.categoryFor(e.label))(`placeholder`,e.category?null:i.noCategory)(`value`,i.picks()[e.id]??e.category)}}function to(n,t){if(n&1&&(Fs(0,`tr`,19)(1,`td`),$C(2,Qa,1,1)(3,Za,2,0,`ng-container`),$C(4,Ja,2,2,`span`,20),Ll(),Fs(5,`td`),vT(6),Ll(),Fs(7,`td`),vT(8),Ll(),Fs(9,`td`),vT(10),Ll(),Fs(11,`td`,21),vT(12),OT(13,`money`),Ll(),Fs(14,`td`),vT(15),Ll(),Fs(16,`td`),$C(17,eo,1,3,`app-category-select`,22),Ll()()),n&2){let e,i=t.$implicit,r=Ub(2);Fm(`highlight`,r.highlighted()===i.id),nm(`id`,`row-`+i.id),tm(`data-row-id`,i.id)(`data-flagged`,r.flags().has(i.id)?`true`:null),NI(2),GC(i.rowNumber!==void 0?2:3),NI(2),GC((e=r.flags().get(i.id))?4:-1,e),NI(2),Um(i.type),NI(2),Um(i.date??``),NI(2),Um(i.label),NI(2),Um(FT(13,13,i.amount)),NI(3),Um(i.account??``),NI(2),GC(i.type===`transaction`?17:-1)}}function no(n,t){if(n&1){let e=tb();Fs(0,`div`,18)(1,`button`,24),Tm(`click`,function(){Af(e);let r=Ub(2);return xf(r.page.set(r.page()-1))}),jb(2,9),Ll(),Fs(3,`span`,25),jb(4,10),Ll(),Fs(5,`button`,26),Tm(`click`,function(){Af(e);let r=Ub(2);return xf(r.page.set(r.page()+1))}),jb(6,11),Ll()()}if(n&2){let e=Ub(2);NI(),nm(`disabled`,e.page()===0),NI(3),bm(e.page()+1)(e.pageCount()),Bb(4),NI(),nm(`disabled`,e.page()>=e.pageCount()-1)}}function io(n,t){if(n&1&&(Fs(0,`div`,13)(1,`table`,14)(2,`thead`)(3,`tr`)(4,`th`,15),jb(5,1),Ll(),Fs(6,`th`,15),jb(7,2),Ll(),Fs(8,`th`,15),jb(9,3),Ll(),Fs(10,`th`,15),jb(11,4),Ll(),Fs(12,`th`,16),jb(13,5),Ll(),Fs(14,`th`,15),jb(15,6),Ll(),Fs(16,`th`,15),jb(17,7),Ll()()(),Fs(18,`tbody`),ZC(19,to,18,15,`tr`,17,Ya),Ll()()(),$C(21,no,7,4,`div`,18)),n&2){let e=Ub();NI(19),YC(e.pageRows()),NI(2),GC(e.pageCount()>1?21:-1)}}var sn=50;var Lt=class n{rows=eB.required();warnings=eB([]);picks=tB({});open=os(!1);page=os(0);highlighted=os(null);noCategory=$localize`No category yet`;host=v$1(Sn);injector=v$1(ce);timer;flags=HT(()=>{let t=/* @__PURE__ */ new Map;for(let e of this.warnings()){if(!e.recordId)continue;let i=t.get(e.recordId);t.set(e.recordId,i?`${i} ${e.message}`:e.message)}return t});pageCount=HT(()=>Math.max(1,Math.ceil(this.rows().length/sn)));pageRows=HT(()=>{let t=Math.min(this.page(),this.pageCount()-1)*sn;return this.rows().slice(t,t+sn)});show(t){let e=this.rows().findIndex(i=>i.id===t);e<0||(this.open.set(!0),this.page.set(Math.floor(e/sn)),this.highlighted.set(t),fI(()=>{let i=this.host.nativeElement.querySelector(`[data-row-id="${CSS.escape(t)}"]`);if(!i)return;let r=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;i.scrollIntoView({block:`center`,behavior:r?`auto`:`smooth`}),i.focus({preventScroll:!0})},{injector:this.injector}),clearTimeout(this.timer),this.timer=setTimeout(()=>this.highlighted.set(null),3e3))}set(t,e){let i=r({},this.picks());e&&e!==t.category?i[t.id]=e:delete i[t.id],this.picks.set(i)}categoryFor(t){return $localize`Category for ${t}`}static ɵfac=function(e){return new(e||n)};static ɵcmp=IC({type:n,selectors:[[`app-import-rows`]],inputs:{rows:[1,`rows`],warnings:[1,`warnings`],picks:[1,`picks`]},outputs:{picks:`picksChange`},decls:4,vars:3,consts:()=>{let t;t=$localize`All rows in this file (${`�0�`}:INTERPOLATION:)`;let e;e=$localize`All rows in this file`;let i;i=$localize`Row`;let r;r=$localize`Type`;let m;m=$localize`Date`;let s;s=$localize`What`;let h;h=$localize`Amount`;let g;g=$localize`Account`;let P;P=$localize`Category`;let R;R=$localize`:A row that came from a bank connection, not a file:Bank`;let x;x=$localize` Previous `;let O;O=$localize`Page ${`�0�`}:INTERPOLATION: of ${`�1�`}:INTERPOLATION_1:`;let f;return f=$localize` Next `,[t,i,r,m,s,h,g,P,R,x,O,f,[`data-section`,`rows`,3,`toggle`,`open`],[1,`scroll`],[`aria-label`,e],[`scope`,`col`],[`scope`,`col`,1,`num`],[`tabindex`,`-1`,3,`id`,`highlight`],[1,`pager`],[`tabindex`,`-1`,3,`id`],[`role`,`img`,1,`mark`,3,`title`],[1,`num`],[`dataInput`,`row-category`,3,`label`,`placeholder`,`value`],[`dataInput`,`row-category`,3,`picked`,`label`,`placeholder`,`value`],[`type`,`button`,`data-action`,`rows-previous`,1,`mat-mdc-button`,3,`click`,`disabled`],[`data-field`,`rows-page`],[`type`,`button`,`data-action`,`rows-next`,1,`mat-mdc-button`,3,`click`,`disabled`]]},template:function(e,i){e&1&&(Fs(0,`details`,12),Tm(`toggle`,function(m){return i.open.set(m.target.open)}),Fs(1,`summary`),jb(2,0),Ll(),$C(3,io,22,1),Ll()),e&2&&(nm(`open`,i.open()),NI(2),bm(i.rows().length),Bb(2),NI(),GC(i.open()?3:-1))},dependencies:[te,i],styles:[`[_nghost-%COMP%]{display:block}summary[_ngcontent-%COMP%]{cursor:pointer;padding:.25rem 0}.scroll[_ngcontent-%COMP%]{overflow-x:auto}table[_ngcontent-%COMP%]{border-collapse:collapse;width:100%}th[_ngcontent-%COMP%], td[_ngcontent-%COMP%]{text-align:left;padding:.25rem .75rem .25rem 0;vertical-align:top}tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]{border-top:1px solid var(--%NS%app-border)}tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:focus{outline:2px solid var(--%NS%mat-sys-primary);outline-offset:-2px}tr.highlight[_ngcontent-%COMP%]{background:var(--%NS%mat-sys-tertiary-container);color:var(--%NS%mat-sys-on-tertiary-container)}.num[_ngcontent-%COMP%]{text-align:right;font-variant-numeric:tabular-nums}.mark[_ngcontent-%COMP%]{display:inline-block;min-width:1.25rem;text-align:center;font-weight:700;border-radius:50%;background:var(--%NS%mat-sys-error-container);color:var(--%NS%mat-sys-on-error-container)}.pager[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.75rem;margin-top:.5rem}select[_ngcontent-%COMP%]{max-width:100%}`]})};var ao=(n,t)=>t.file.id;var oo=(n,t)=>t.id;var ro=(n,t)=>t.field;function co(n,t){if(n&1&&(vT(0),OT(1,`categoryName`)),n&2){let e=Ub().$implicit;Ul(` `,FT(1,1,e.saved.category),` `)}}function so(n,t){n&1&&(Bl(0),jb(1,7),ea())}function lo(n,t){if(n&1&&(vT(0),OT(1,`categoryName`)),n&2){let e=Ub().$implicit;Ul(` `,FT(1,1,e.file.category),` `)}}function mo(n,t){n&1&&(Bl(0),jb(1,8),ea())}function _o(n,t){if(n&1){let e=tb();Fs(0,`tr`)(1,`td`)(2,`mat-checkbox`,19),Tm(`change`,function(r){let m=Af(e).$implicit,s=Ub(2);return xf(s.toggle(m.file.id,r.checked))}),Vb(3,14),Ll()(),Fs(4,`td`),vT(5),Ll(),Fs(6,`td`),vT(7),Ll(),Fs(8,`td`,20),vT(9),OT(10,`money`),$C(11,co,2,3)(12,so,2,0,`ng-container`),Ll(),Fs(13,`td`),vT(14),OT(15,`money`),$C(16,lo,2,3)(17,mo,2,0,`ng-container`),Ll()()}if(n&2){let e=t.$implicit,i=Ub(2);tm(`data-correction`,e.kind),NI(2),bm(e.saved.description)(e.saved.date),Bb(3),nm(`checked`,!i.declined().has(e.file.id)),NI(3),Um(e.saved.date),NI(2),Um(e.saved.description),NI(2),Ul(` `,FT(10,10,e.saved.amount),` · `),NI(2),GC(e.saved.category?11:12),NI(3),Ul(` `,FT(15,12,e.file.amount),` · `),NI(2),GC(e.file.category?16:17)}}function po(n,t){if(n&1&&(Fs(0,`h4`),jb(1,0),Ll(),Fs(2,`p`),jb(3,1),Ll(),Fs(4,`div`,16)(5,`table`,17)(6,`thead`)(7,`tr`)(8,`th`,18),jb(9,2),Ll(),Fs(10,`th`,18),jb(11,3),Ll(),Fs(12,`th`,18),jb(13,4),Ll(),Fs(14,`th`,18),jb(15,5),Ll(),Fs(16,`th`,18),jb(17,6),Ll()()(),Fs(18,`tbody`),ZC(19,_o,18,14,`tr`,null,ao),Ll()()()),n&2){Ub();let e=bT(0);NI(),bm(e.corrections.length),Bb(1),NI(18),YC(e.corrections)}}function ho(n,t){if(n&1&&(Fs(0,`div`),vT(1),Fs(2,`span`,20),vT(3),Ll(),vT(4),Ll()),n&2){let e=t.$implicit;NI(),Ul(` `,e.field,`: `),NI(2),Um(e.before),NI(),Ul(` `,e.after,` `)}}function uo(n,t){if(n&1){let e=tb();Fs(0,`tr`)(1,`td`)(2,`mat-checkbox`,19),Tm(`change`,function(r){let m=Af(e).$implicit,s=Ub(2);return xf(s.toggle(m.id,r.checked))}),Vb(3,15),Ll()(),Fs(4,`td`),vT(5),Ll(),Fs(6,`td`),ZC(7,ho,5,3,`div`,null,ro),Ll()()}if(n&2){let e=t.$implicit,i=Ub(2);tm(`data-change`,e.id),NI(2),bm(e.label),Bb(3),nm(`checked`,!i.declined().has(e.id)),NI(3),Um(e.label),NI(2),YC(e.fields)}}function go(n,t){if(n&1&&(Fs(0,`h4`),jb(1,9),Ll(),Fs(2,`p`),jb(3,10),Ll(),Fs(4,`div`,16)(5,`table`,21)(6,`thead`)(7,`tr`)(8,`th`,18),jb(9,11),Ll(),Fs(10,`th`,18),jb(11,12),Ll(),Fs(12,`th`,18),jb(13,13),Ll()()(),Fs(14,`tbody`),ZC(15,uo,9,4,`tr`,null,oo),Ll()()()),n&2){Ub();let e=bT(0);NI(),bm(e.recordChanges.length),Bb(1),NI(14),YC(e.recordChanges)}}var ln=class n{preview=eB.required();declined=eB.required();declinedChange=JV();toggle(t,e){let i=new Set(this.declined());e?i.delete(t):i.add(t),this.declinedChange.emit(i)}static ɵfac=function(e){return new(e||n)};static ɵcmp=IC({type:n,selectors:[[`app-import-updates`]],inputs:{preview:[1,`preview`],declined:[1,`declined`]},outputs:{declinedChange:`declinedChange`},decls:3,vars:3,consts:()=>{let t;t=$localize`Corrections to saved transactions`;let e;e=$localize`Corrections to transactions you already have (${`�0�`}:INTERPOLATION:)`;let i;i=$localize` These rows match a saved transaction but the file has a different amount or category. The saved transaction will be corrected. Untick one to leave it as it is; an unticked row with a different amount is then saved as a separate transaction. `;let r;r=$localize`Correct`;let m;m=$localize`Date`;let s;s=$localize`Description`;let h;h=$localize`You have`;let g;g=$localize`The file says`;let P;P=$localize`Correct ${`�0�`}:INTERPOLATION: on ${`�1�`}:INTERPOLATION_1:`;let R;R=$localize`no category`;let x;x=$localize`no category`;let O;O=$localize`Changes to saved records`;let f;f=$localize`Changes to what you already have (${`�0�`}:INTERPOLATION:)`;let N;N=$localize` The file has different values for these. They will be updated. Untick one to keep what you have. `;let Q;Q=$localize`Update`;let Fe;Fe=$localize`What`;let se;se=$localize`Change`;let Pe;return Pe=$localize`Update ${`�0�`}:INTERPOLATION:`,[e,i,r,m,s,h,g,R,x,f,N,Q,Fe,se,[`aria-label`,P],[`aria-label`,Pe],[1,`list`],[`aria-label`,t,`data-list`,`corrections`],[`scope`,`col`],[3,`change`,`checked`,6,`aria-label`],[1,`was`],[`aria-label`,O,`data-list`,`record-changes`]]},template:function(e,i){if(e&1&&(Zm(0),$C(1,po,21,1),$C(2,go,17,1)),e&2){let r=CT(i.preview());NI(),GC(r.corrections.length>0?1:-1),NI(),GC(r.recordChanges.length>0?2:-1)}},dependencies:[$t,ht,w,i],styles:[`.list[_ngcontent-%COMP%]{max-height:22rem;overflow:auto}table[_ngcontent-%COMP%]{border-collapse:collapse;width:100%}th[_ngcontent-%COMP%], td[_ngcontent-%COMP%]{padding:.25rem .5rem;text-align:left;vertical-align:top}.was[_ngcontent-%COMP%]{text-decoration:line-through;color:var(--%NS%mat-sys-on-surface-variant)}h4[_ngcontent-%COMP%]{margin:1rem 0 .25rem;font:var(--%NS%mat-sys-title-small)}`]})};var bo=(n,t)=>t.id;function fo(n,t){if(n&1){let e=tb();Fs(0,`tr`)(1,`td`)(2,`mat-checkbox`,14),Tm(`change`,function(r){let m=Af(e).$implicit,s=Ub();return xf(s.toggle(m.id,r.checked))}),Vb(3,6),Ll()(),Fs(4,`td`),vT(5),Ll(),Fs(6,`td`),vT(7),Ll(),Fs(8,`td`),vT(9),Ll(),Fs(10,`td`,15),vT(11),OT(12,`money`),Ll()()}if(n&2){let e=t.$implicit,i=Ub();NI(2),bm(e.description)(e.date),Bb(3),nm(`checked`,i.kept().has(e.id)),NI(3),Um(e.date),NI(2),Um(e.account),NI(2),Um(e.description),NI(2),Um(FT(12,7,e.amount))}}var dn=class n{sort=new D({date:t=>t.date,account:t=>t.account,description:t=>t.description,amount:t=>t.amount});duplicates=eB.required();kept=eB.required();keptChange=JV();toggle(t,e){let i=new Set(this.kept());e?i.add(t):i.delete(t),this.keptChange.emit(i)}static ɵfac=function(e){return new(e||n)};static ɵcmp=IC({type:n,selectors:[[`app-reimport-duplicates`]],inputs:{duplicates:[1,`duplicates`],kept:[1,`kept`]},outputs:{keptChange:`keptChange`},decls:19,vars:5,consts:()=>{let t;t=$localize`Likely duplicates`;let e;e=$localize` ${`�0�`}:INTERPOLATION: transactions match ones you already have (same date, account, description and amount). They will be skipped. Tick any that are real new transactions. `;let i;i=$localize`Keep`;let r;r=$localize`Date`;let m;m=$localize`Account`;let s;s=$localize`Description`;let h;h=$localize` Amount `;let g;return g=$localize`Keep ${`�0�`}:INTERPOLATION: on ${`�1�`}:INTERPOLATION_1:`,[e,i,r,m,s,h,[`aria-label`,g],[1,`list`],[`aria-label`,t],[`scope`,`col`],[`scope`,`col`,`app-sort`,``,`sortKey`,`date`,3,`sort`],[`scope`,`col`,`app-sort`,``,`sortKey`,`account`,3,`sort`],[`scope`,`col`,`app-sort`,``,`sortKey`,`description`,3,`sort`],[`scope`,`col`,`app-sort`,``,`sortKey`,`amount`,`first`,`desc`,1,`amount`,3,`sort`],[3,`change`,`checked`,6,`aria-label`],[1,`amount`]]},template:function(e,i){e&1&&(Fs(0,`p`),jb(1,0),Ll(),Fs(2,`div`,7)(3,`table`,8)(4,`thead`)(5,`tr`)(6,`th`,9),jb(7,1),Ll(),Fs(8,`th`,10),jb(9,2),Ll(),Fs(10,`th`,11),jb(11,3),Ll(),Fs(12,`th`,12),jb(13,4),Ll(),Fs(14,`th`,13),jb(15,5),Ll()()(),Fs(16,`tbody`),ZC(17,fo,13,9,`tr`,null,bo),Ll()()()),e&2&&(NI(),bm(i.duplicates().length),Bb(1),NI(7),nm(`sort`,i.sort),NI(2),nm(`sort`,i.sort),NI(2),nm(`sort`,i.sort),NI(2),nm(`sort`,i.sort),NI(3),YC(i.sort.apply(i.duplicates())))},dependencies:[Bo$1,$t,ht,C,i],styles:[`.list[_ngcontent-%COMP%]{max-height:20rem;overflow:auto}.amount[_ngcontent-%COMP%]{text-align:right;font-variant-numeric:tabular-nums}table[_ngcontent-%COMP%]{border-collapse:collapse;width:100%}td[_ngcontent-%COMP%]{padding:.125rem .5rem}`]})};var yo=(n,t)=>t.type;var ko=(n,t)=>t.account+t.windowStart;var To=(n,t)=>t.account;var Gn=(n,t)=>t.id;var So=(n,t)=>t.returned.id;var Eo=(n,t)=>t.income.id;var vo=(n,t)=>t.rowNumber;function Co(n,t){n&1&&(Fs(0,`p`,44),vT(1),Ll()),n&2&&(NI(),Um(t))}function Ro(n,t){if(n&1){let e=tb();Fs(0,`mat-card`,45)(1,`mat-card-content`)(2,`h3`),jb(3,10),Ll(),Fs(4,`p`,64),jb(5,11),Ll(),Fs(6,`app-import-updates`,65),Tm(`declinedChange`,function(r){Af(e);let m=Ub();return xf(m.declinedChange.emit(r))}),Ll()()()}if(n&2){let e=Ub();NI(5),bm(e.preview().duplicates.length)(e.preview().duplicates.length)(e.preview().transactionsToSave)(e.preview().duplicates.length)(e.preview().corrections.length+e.preview().recordChanges.length)(e.preview().transactionsToSave),Bb(5),NI(),nm(`preview`,e.preview())(`declined`,e.declined())}}function Mo(n,t){if(n&1&&(Fs(0,`tr`)(1,`th`,49),vT(2),Ll(),Fs(3,`td`,50),vT(4),Ll()()),n&2){let e=t.$implicit;tm(`data-count`,e.type),NI(2),Um(e.label),NI(2),Um(e.count)}}function Po(n,t){if(n&1){let e=tb();Fs(0,`mat-card`,51)(1,`mat-card-content`)(2,`h3`),jb(3,12),Ll(),Fs(4,`p`),jb(5,13),Ll(),Fs(6,`mat-slide-toggle`,66),Tm(`change`,function(r){Af(e);let m=Ub();return xf(m.removeDoubleFeedChange.emit(r.checked))}),jb(7,14),Ll()()()}if(n&2){let e=t.$implicit,i=Ub();NI(5),bm(e.weeks)(e.weeks)(e.removed)(e.account)(e.windowStart)(e.cutoff)(e.weeks)(e.removed),Bb(5),NI(),nm(`checked`,i.removeDoubleFeed())}}function xo(n,t){if(n&1){let e=tb();Fs(0,`mat-card`,52)(1,`mat-card-content`)(2,`h3`),jb(3,15),Ll(),Fs(4,`app-reimport-duplicates`,67),Tm(`keptChange`,function(r){Af(e);let m=Ub();return xf(m.keptDuplicatesChange.emit(r))}),Ll()()()}if(n&2){let e=Ub();NI(4),nm(`duplicates`,e.preview().duplicates)(`kept`,e.keptDuplicates())}}function Io(n,t){if(n&1&&(Fs(0,`li`),vT(1),OT(2,`money`),Ll()),n&2){let e=t.$implicit;NI(),zm(``,e.date,` `,e.description,` `,FT(2,3,e.amount))}}function wo(n,t){if(n&1&&(Fs(0,`p`),jb(1,18),Ll(),Fs(2,`ul`),ZC(3,Io,3,5,`li`,null,Gn),Ll()),n&2){let e=t.$implicit;NI(),bm(e.account)(e.start),Bb(1),NI(),tm(`data-list`,`bank-covered-`+e.account),NI(),YC(e.rows)}}function Oo(n,t){if(n&1){let e=tb();Fs(0,`mat-card`,53)(1,`mat-card-content`)(2,`h3`),jb(3,16),Ll(),ZC(4,wo,5,3,null,null,To),Fs(6,`mat-slide-toggle`,68),Tm(`change`,function(r){Af(e);let m=Ub();return xf(m.importBankCoveredChange.emit(r.checked))}),jb(7,17),Ll()()()}if(n&2){let e=Ub();NI(3),bm(e.bankCoveredCount()),Bb(3),NI(),YC(e.preview().bankCovered),NI(2),nm(`checked`,e.importBankCovered())}}function No(n,t){if(n&1&&(Fs(0,`li`),jb(1,21),OT(2,`money`),OT(3,`money`),Ll()),n&2){let e=t.$implicit;NI(3),bm(e.returned.date)(e.returned.description)(FT(2,5,e.returned.amount))(e.original.date)(FT(3,7,e.original.amount)),Bb(1)}}function Ao(n,t){if(n&1&&(Fs(0,`li`),jb(1,22),OT(2,`money`),Ll()),n&2){let e=t.$implicit;NI(2),bm(e.date)(e.description)(FT(2,3,e.amount)),Bb(1)}}function Fo(n,t){if(n&1&&(Fs(0,`mat-card`,54)(1,`mat-card-content`)(2,`h3`),jb(3,19),Ll(),Fs(4,`p`),jb(5,20),Ll(),Fs(6,`ul`),ZC(7,No,4,9,`li`,null,So),ZC(9,Ao,3,5,`li`,null,Gn),Ll()()()),n&2){let e=Ub();NI(7),YC(e.preview().returnedPayments),NI(2),YC(e.preview().unmatchedReturns)}}function $o(n,t){if(n&1&&(Fs(0,`li`),vT(1),OT(2,`money`),Ll()),n&2){let e=t.$implicit;NI(),zm(``,e.date,` `,e.description,` `,FT(2,3,e.amount))}}function Do(n,t){if(n&1&&(Fs(0,`mat-card`,55)(1,`mat-card-content`)(2,`h3`),jb(3,23),Ll(),Fs(4,`p`),jb(5,24),Ll(),Fs(6,`ul`),ZC(7,$o,3,5,`li`,null,Gn),Ll()()()),n&2){let e=Ub();NI(7),YC(e.preview().refunds)}}function Lo(n,t){if(n&1&&(Fs(0,`li`),jb(1,27),OT(2,`money`),Ll()),n&2){let e=t.$implicit;NI(2),bm(e.income.date)(e.income.description)(FT(2,6,e.income.amount))(e.transfer.date)(e.transfer.description)(e.transfer.account),Bb(1)}}function Go(n,t){if(n&1&&(Fs(0,`mat-card`,56)(1,`mat-card-content`)(2,`h3`),jb(3,25),Ll(),Fs(4,`p`),jb(5,26),Ll(),Fs(6,`ul`),ZC(7,Lo,3,8,`li`,null,Eo),Ll()()()),n&2){let e=Ub();NI(7),YC(e.preview().mirrors)}}function Uo(n,t){if(n&1&&vT(0),n&2){let e=Ub().$implicit;Ul(` `,e.rowNumber,` `)}}function zo(n,t){n&1&&(Bl(0),jb(1,34),ea())}function Vo(n,t){if(n&1){let e=tb();Fs(0,`button`,76),Tm(`click`,function(){Af(e);let r=Ub().$implicit,m=Ub(2);return xf(m.showRow(r.recordId))}),jb(1,35),Ll()}}function Xo(n,t){if(n&1&&(Fs(0,`tr`,74)(1,`td`),$C(2,Uo,1,1)(3,zo,2,0,`ng-container`),Ll(),Fs(4,`td`),vT(5),Ll(),Fs(6,`td`),vT(7),Ll(),Fs(8,`td`),$C(9,Vo,2,0,`button`,75),Ll()()),n&2){let e=t.$implicit,i=Ub(2);NI(2),GC(e.rowNumber!==void 0?2:3),NI(3),Um(i.whatOf(e.recordId)),NI(2),Um(e.message),NI(2),GC(e.recordId?9:-1)}}function Wo(n,t){if(n&1&&(Fs(0,`mat-card`,57)(1,`mat-card-content`)(2,`h3`),jb(3,28),Ll(),Fs(4,`p`),jb(5,29),Ll(),Fs(6,`table`,69)(7,`thead`)(8,`tr`)(9,`th`,70),jb(10,30),Ll(),Fs(11,`th`,71),jb(12,31),Ll(),Fs(13,`th`,72),jb(14,32),Ll(),Fs(15,`th`,71)(16,`span`,73),jb(17,33),Ll()()()(),Fs(18,`tbody`),ZC(19,Xo,10,4,`tr`,74,WC),Ll()()()()),n&2){let e=Ub();NI(3),bm(e.preview().warnings.length),Bb(3),NI(6),nm(`sort`,e.warningSort),NI(4),nm(`sort`,e.warningSort),NI(6),YC(e.warningSort.apply(e.preview().warnings))}}function Bo(n,t){if(n&1){let e=tb();Fs(0,`mat-card`,58)(1,`mat-card-content`)(2,`app-import-rows`,77),Wm(`picksChange`,function(r){Af(e);let m=Ub();return wT(m.picks,r)||(m.picks=r),xf(r)}),Ll()()()}if(n&2){let e=Ub();NI(2),nm(`rows`,e.preview().rows)(`warnings`,e.preview().warnings),Gm(`picks`,e.picks)}}function qo(n,t){if(n&1&&vT(0),n&2){let e=Ub().$implicit;Ul(` `,e.recordType,` `)}}function Ko(n,t){n&1&&(Bl(0),jb(1,42),ea())}function jo(n,t){if(n&1&&(Fs(0,`tr`)(1,`td`),vT(2),Ll(),Fs(3,`td`),$C(4,qo,1,1)(5,Ko,2,0,`ng-container`),Ll(),Fs(6,`td`),vT(7),Ll(),Fs(8,`td`),vT(9),Ll()()),n&2){let e=t.$implicit;NI(2),Um(e.rowNumber),NI(2),GC(e.recordType?4:5),NI(3),Um(e.what),NI(2),Um(e.reason)}}function Ho(n,t){if(n&1&&(Fs(0,`mat-card`,59)(1,`mat-card-content`)(2,`h3`),jb(3,36),Ll(),Fs(4,`p`),jb(5,37),Ll(),Fs(6,`table`,78)(7,`thead`)(8,`tr`)(9,`th`,70),jb(10,38),Ll(),Fs(11,`th`,79),jb(12,39),Ll(),Fs(13,`th`,71),jb(14,40),Ll(),Fs(15,`th`,80),jb(16,41),Ll()()(),Fs(17,`tbody`),ZC(18,jo,10,4,`tr`,null,vo),Ll()()()()),n&2){let e=Ub();NI(3),bm(e.preview().skipped.length),Bb(3),NI(6),nm(`sort`,e.skippedSort),NI(2),nm(`sort`,e.skippedSort),NI(4),nm(`sort`,e.skippedSort),NI(3),YC(e.skippedSort.apply(e.preview().skipped))}}var Yo={transaction:$localize`:Kind of row in a CSV file:Transaction rows`,debt:$localize`:Kind of row in a CSV file:Debts`,income:$localize`:Kind of row in a CSV file:Income sources`,deduction:$localize`:Kind of row in a CSV file:Payroll deductions`,bill:$localize`:Kind of row in a CSV file:Bills`,balance:$localize`:Kind of row in a CSV file:Cash balances`,schedule:$localize`:Kind of row in a CSV file:Payment schedule changes`,windfall:$localize`:Kind of row in a CSV file:Windfalls`};var mn=class n{warningSort=new D({row:t=>t.rowNumber,message:t=>t.message});skippedSort=new D({row:t=>t.rowNumber,type:t=>t.recordType,reason:t=>t.reason});picks=tB({});rowsTable=nB(Lt);preview=eB.required();notice=eB(null);removeDoubleFeed=eB.required();keptDuplicates=eB.required();declined=eB(/* @__PURE__ */ new Set);declinedChange=JV();removeDoubleFeedChange=JV();keptDuplicatesChange=JV();importBankCovered=eB(!1);importBankCoveredChange=JV();confirmed=JV();cancelled=JV();rowsById=HT(()=>new Map(this.preview().rows.map(t=>[t.id,t])));whatOf(t){let e=t?this.rowsById().get(t):void 0;return e?xe(e):``}showRow(t){this.rowsTable()?.show(t)}countRows=HT(()=>Object.entries(this.preview().counts).map(([t,e])=>({type:t,count:e,label:Yo[t]??t})));bankCoveredCount=HT(()=>this.preview().bankCovered.reduce((t,e)=>t+e.rows.length,0));toSave=HT(()=>{let t=this.declined(),e=this.preview().corrections.filter(r=>r.kind===`amount`&&t.has(r.file.id)).length,i=this.importBankCovered()?this.bankCoveredCount():0;return this.preview().transactionsToSave+this.keptDuplicates().size+e+i});static ɵfac=function(e){return new(e||n)};static ɵcmp=IC({type:n,selectors:[[`app-import-preview`]],viewQuery:function(e,i){e&1&&xm(i.rowsTable,Lt,5),e&2&&Yb()},inputs:{picks:[1,`picks`],preview:[1,`preview`],notice:[1,`notice`],removeDoubleFeed:[1,`removeDoubleFeed`],keptDuplicates:[1,`keptDuplicates`],declined:[1,`declined`],importBankCovered:[1,`importBankCovered`]},outputs:{picks:`picksChange`,declinedChange:`declinedChange`,removeDoubleFeedChange:`removeDoubleFeedChange`,keptDuplicatesChange:`keptDuplicatesChange`,importBankCoveredChange:`importBankCoveredChange`,confirmed:`confirmed`,cancelled:`cancelled`},decls:55,vars:21,consts:()=>{let t;t=$localize`Records per type`;let e;e=$localize`Totals`;let i;i=$localize` Nothing is saved yet. Look over the preview, then press ${`�#2�`}:START_TAG_STRONG:Confirm${`�/#2�`}:CLOSE_TAG_STRONG: at the bottom of the window to import. `;let r;r=$localize`What is in the file`;let m;m=$localize`Totals`;let s;s=$localize`Income`;let h;h=$localize`Spending`;let g;g=$localize`Debt`;let P;P=$localize` Income leaves out money moved from your own accounts. Spending is money out less refunds, leaving out transfers, card payments, returned payments and loan statements. Debt is the sum of the debt balances in the file. `;let R;R=$localize`{VAR_PLURAL, plural, =1 {1 transaction will be saved.} other {{INTERPOLATION} transactions will be saved.}}`,R=Hb(R,{INTERPOLATION:`�1�`,VAR_PLURAL:`�0�`});let x;x=$localize` ${R}:ICU@@2604519014464367128: `;let O;O=$localize`Confirm`;let f;f=$localize`:Closes a dialog without doing anything: Cancel `;let N;N=$localize`Updating your data`;let Q;Q=$localize`{VAR_PLURAL_2, plural, =1 {{VAR_PLURAL, plural, =1 {What you already have stays. This file adds {START_TAG_STRONG}1{CLOSE_TAG_STRONG} new transaction; {INTERPOLATION} already saved is skipped; and {INTERPOLATION_1} will be corrected.} other {What you already have stays. This file adds {START_TAG_STRONG}1{CLOSE_TAG_STRONG} new transaction; {INTERPOLATION} already saved are skipped; and {INTERPOLATION_1} will be corrected.}}} other {{VAR_PLURAL_1, plural, =1 {What you already have stays. This file adds {START_TAG_STRONG}{INTERPOLATION_2}{CLOSE_TAG_STRONG} new transactions; {INTERPOLATION} already saved is skipped; and {INTERPOLATION_1} will be corrected.} other {What you already have stays. This file adds {START_TAG_STRONG}{INTERPOLATION_2}{CLOSE_TAG_STRONG} new transactions; {INTERPOLATION} already saved are skipped; and {INTERPOLATION_1} will be corrected.}}}}`,Q=Hb(Q,{CLOSE_TAG_STRONG:`</strong>`,INTERPOLATION:`�3�`,INTERPOLATION_1:`�4�`,INTERPOLATION_2:`�5�`,START_TAG_STRONG:`<strong>`,VAR_PLURAL:`�0�`,VAR_PLURAL_1:`�1�`,VAR_PLURAL_2:`�2�`});let Fe;Fe=$localize` ${Q}:ICU@@488057365159253509: `;let se;se=$localize`Rows imported twice`;let Pe;Pe=$localize`{VAR_PLURAL_2, plural, =1 {{INTERPOLATION}: from {INTERPOLATION_1} to the day before {INTERPOLATION_2} ({VAR_PLURAL, plural, =1 {1 week} other {{INTERPOLATION_3} weeks}}) most rows appear twice. 1 copy will be removed.} other {{INTERPOLATION}: from {INTERPOLATION_1} to the day before {INTERPOLATION_2} ({VAR_PLURAL_1, plural, =1 {1 week} other {{INTERPOLATION_3} weeks}}) most rows appear twice. {INTERPOLATION_4} copies will be removed.}}`,Pe=Hb(Pe,{INTERPOLATION:`�3�`,INTERPOLATION_1:`�4�`,INTERPOLATION_2:`�5�`,INTERPOLATION_3:`�6�`,INTERPOLATION_4:`�7�`,VAR_PLURAL:`�0�`,VAR_PLURAL_1:`�1�`,VAR_PLURAL_2:`�2�`});let ee;ee=$localize` ${Pe}:ICU@@8857912880632126738: `;let xe;xe=$localize` Remove the copies `;let ie;ie=$localize`Already imported`;let d;d=$localize`Already coming from your bank (${`�0�`}:INTERPOLATION:)`;let l;l=$localize` Import them anyway `;let u;u=$localize` These rows are on ${`�0�`}:INTERPOLATION: from ${`�1�`}:INTERPOLATION_1:, when your bank connection starts. They are left out so nothing is counted twice. `;let M;M=$localize`Returned payments`;let E;E=$localize`A payment that bounced cancels out with the original payment.`;let X;X=$localize` ${`�0�`}:INTERPOLATION: ${`�1�`}:INTERPOLATION_1: ${`�2�`}:INTERPOLATION_2: matches ${`�3�`}:INTERPOLATION_3: ${`�4�`}:INTERPOLATION_4: `;let be;be=$localize` ${`�0�`}:INTERPOLATION: ${`�1�`}:INTERPOLATION_1: ${`�2�`}:INTERPOLATION_2:: no matching payment found `;let Oe;Oe=$localize`Refunds`;let Ne;Ne=$localize`Refunds reduce spending on the line they belong to.`;let Z;Z=$localize`May be your own money coming back`;let Te;Te=$localize` These deposits follow a transfer out of the same amount, so they are not counted as income. `;let w;w=$localize` ${`�0�`}:INTERPOLATION: ${`�1�`}:INTERPOLATION_1: ${`�2�`}:INTERPOLATION_2: after ${`�3�`}:INTERPOLATION_3: ${`�4�`}:INTERPOLATION_4: on ${`�5�`}:INTERPOLATION_5: `;let fe;fe=$localize`Flagged rows`;let F;F=$localize`Check these rows (${`�0�`}:INTERPOLATION:)`;let G;G=$localize`They will be imported, but something looks off.`;let v;v=$localize` Row `;let ge;ge=$localize`What`;let J;J=$localize` What to check `;let ae;ae=$localize`Show row`;let Ie;Ie=$localize`:A row that came from a bank connection, not a file:Bank`;let V;V=$localize` Show row `;let b;b=$localize`Skipped rows`;let me;me=$localize`Skipped rows (${`�0�`}:INTERPOLATION:)`;let z;z=$localize`These rows are not imported. Fix them in the CSV and import again.`;let oe;oe=$localize` Row `;let ve;ve=$localize` Record type `;let _e;_e=$localize`What`;let W;W=$localize` Reason `;let U;return U=$localize`(no type)`,[i,r,m,s,h,g,P,x,O,f,N,Fe,se,ee,xe,ie,d,l,u,M,E,X,be,Oe,Ne,Z,Te,w,F,G,v,ge,J,ae,Ie,V,me,z,oe,ve,_e,W,U,[`data-note`,`not-saved`,1,`lead`],[`role`,`status`,1,`notice`],[`appearance`,`outlined`,`data-section`,`update`],[`appearance`,`outlined`],[`aria-label`,t],[`aria-label`,e],[`scope`,`row`],[1,`num`],[`appearance`,`outlined`,`data-section`,`double-feed`],[`appearance`,`outlined`,`data-section`,`duplicates`],[`appearance`,`outlined`,`data-section`,`bank-covered`],[`appearance`,`outlined`,`data-section`,`returns`],[`appearance`,`outlined`,`data-section`,`refunds`],[`appearance`,`outlined`,`data-section`,`mirrors`],[`appearance`,`outlined`,`data-section`,`warnings`],[`appearance`,`outlined`,`data-section`,`all-rows`],[`appearance`,`outlined`,`data-section`,`skipped`],[1,`confirm-bar`],[1,`actions`],[`mat-flat-button`,``,`type`,`button`,3,`click`],[`mat-button`,``,`type`,`button`,3,`click`],[`data-note`,`update-summary`],[3,`declinedChange`,`preview`,`declined`],[3,`change`,`checked`],[3,`keptChange`,`duplicates`,`kept`],[`data-input`,`import-bank-covered`,3,`change`,`checked`],[`aria-label`,fe],[`scope`,`col`,`app-sort`,``,`sortKey`,`row`,3,`sort`],[`scope`,`col`],[`scope`,`col`,`app-sort`,``,`sortKey`,`message`,3,`sort`],[1,`visually-hidden`],[`data-warning`,``],[`mat-button`,``,`type`,`button`,`data-action`,`show-row`],[`mat-button`,``,`type`,`button`,`data-action`,`show-row`,3,`click`],[3,`picksChange`,`rows`,`warnings`,`picks`],[`aria-label`,b],[`scope`,`col`,`app-sort`,``,`sortKey`,`type`,3,`sort`],[`scope`,`col`,`app-sort`,``,`sortKey`,`reason`,3,`sort`]]},template:function(e,i){if(e&1&&(Fs(0,`p`,43),wm(1,0),rm(2,`strong`),Cm(),Ll(),$C(3,Co,2,1,`p`,44),$C(4,Ro,7,8,`mat-card`,45),Fs(5,`mat-card`,46)(6,`mat-card-content`)(7,`h3`),jb(8,1),Ll(),Fs(9,`table`,47)(10,`tbody`),ZC(11,Mo,5,3,`tr`,null,yo),Ll()(),Fs(13,`h3`),jb(14,2),Ll(),Fs(15,`table`,48)(16,`tbody`)(17,`tr`)(18,`th`,49),jb(19,3),Ll(),Fs(20,`td`,50),vT(21),OT(22,`money`),Ll()(),Fs(23,`tr`)(24,`th`,49),jb(25,4),Ll(),Fs(26,`td`,50),vT(27),OT(28,`money`),Ll()(),Fs(29,`tr`)(30,`th`,49),jb(31,5),Ll(),Fs(32,`td`,50),vT(33),OT(34,`money`),Ll()()()(),Fs(35,`p`),jb(36,6),Ll()()(),ZC(37,Po,8,9,`mat-card`,51,ko),$C(39,xo,5,2,`mat-card`,52),$C(40,Oo,8,2,`mat-card`,53),$C(41,Fo,11,0,`mat-card`,54),$C(42,Do,9,0,`mat-card`,55),$C(43,Go,9,0,`mat-card`,56),$C(44,Wo,21,3,`mat-card`,57),$C(45,Bo,3,3,`mat-card`,58),$C(46,Ho,20,4,`mat-card`,59),Fs(47,`div`,60)(48,`p`),jb(49,7),Ll(),Fs(50,`div`,61)(51,`button`,62),Tm(`click`,function(){return i.confirmed.emit()}),jb(52,8),Ll(),Fs(53,`button`,63),Tm(`click`,function(){return i.cancelled.emit()}),jb(54,9),Ll()()()),e&2){let r;NI(3),GC((r=i.notice())?3:-1,r),NI(),GC(i.preview().updating?4:-1),NI(7),YC(i.countRows()),NI(10),Um(FT(22,15,i.preview().totals.income)),NI(6),Um(FT(28,17,i.preview().totals.spending)),NI(6),Um(FT(34,19,i.preview().totals.debt)),NI(4),YC(i.preview().doubleFeed.windows),NI(2),GC(i.preview().duplicates.length>0?39:-1),NI(),GC(i.bankCoveredCount()>0?40:-1),NI(),GC(i.preview().returnedPayments.length>0||i.preview().unmatchedReturns.length>0?41:-1),NI(),GC(i.preview().refunds.length>0?42:-1),NI(),GC(i.preview().mirrors.length>0?43:-1),NI(),GC(i.preview().warnings.length>0?44:-1),NI(),GC(i.preview().rows.length>0?45:-1),NI(),GC(i.preview().skipped.length>0?46:-1),NI(3),bm(i.toSave())(i.toSave()),Bb(49)}},dependencies:[Bo$1,zo$1,A,I,_,ba,Ln,C,Lt,ln,dn,i],styles:[`[_nghost-%COMP%]{display:flex;flex-direction:column;gap:1rem}table[_ngcontent-%COMP%]{border-collapse:collapse}th[_ngcontent-%COMP%], td[_ngcontent-%COMP%]{text-align:left;padding:.125rem .75rem .125rem 0;vertical-align:top}.num[_ngcontent-%COMP%]{text-align:right;font-variant-numeric:tabular-nums}.notice[_ngcontent-%COMP%]{padding:.5rem 1rem;border-radius:.5rem;background:var(--%NS%mat-sys-secondary-container);color:var(--%NS%mat-sys-on-secondary-container)}.lead[_ngcontent-%COMP%]{margin:0}.confirm-bar[_ngcontent-%COMP%]{position:sticky;bottom:0;z-index:1;display:flex;flex-wrap:wrap;align-items:center;gap:.5rem 1rem;margin:0 -.5rem;padding:.75rem .5rem;background:var(--%NS%app-bg);border-top:1px solid var(--%NS%app-border)}.confirm-bar[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{flex:1 1 12rem;margin:0;font-weight:500}.actions[_ngcontent-%COMP%]{display:flex;gap:.5rem}h3[_ngcontent-%COMP%]{margin:0 0 .5rem}`]})};var Qo=()=>({});var Zo=n=>({columns:n,flipSign:!1});var Jo=(n,t)=>t.bank;function er(n,t){n&1&&(Fs(0,`p`),jb(1,3),Ll(),Fs(2,`a`,43),jb(3,4),Ll())}function tr(n,t){n&1&&(Fs(0,`p`,46),jb(1,8),Ll())}function nr(n,t){n&1&&sm(0)}function ir(n,t){if(n&1&&Kg(0,nr,1,0,`ng-container`,58),n&2){Ub(3);let e=Qb(5);nm(`ngTemplateOutlet`,e)}}function ar(n,t){n&1&&(Fs(0,`p`,49)(1,`mat-icon`,59),vT(2,`info`),Ll(),Fs(3,`span`),wm(4,9),rm(5,`strong`),Cm(),Ll()()),n&2&&(NI(5),bm(t),Bb(4))}function or(n,t){if(n&1){let e=tb();Fs(0,`button`,60),Tm(`click`,function(){Af(e);let r=Ub(3);return xf(r.importSample())}),Bl(1),jb(2,10),ea(),Ll()}}function rr(n,t){n&1&&(Fs(0,`span`,64),jb(1,14),Ll())}function cr(n,t){if(n&1){let e=tb();Fs(0,`section`,56)(1,`h2`,61),jb(2,11),Ll(),Fs(3,`p`,62),jb(4,12),Ll(),Fs(5,`button`,63),Tm(`click`,function(){Af(e);let r=Ub(3);return xf(r.refreshBank())}),Fs(6,`mat-icon`,53),vT(7,`sync`),Ll(),Bl(8),jb(9,13),ea(),Ll(),$C(10,rr,2,0,`span`,64),Ll()}if(n&2){let e=Ub(3);NI(5),nm(`disabled`,e.bank.busy()),NI(5),GC(e.bank.busy()?10:-1)}}function sr(n,t){if(n&1&&(Fs(0,`span`,67),jb(1,18),Ll()),n&2){let e=Ub(4);NI(),bm(e.plaidWait()),Bb(1)}}function lr(n,t){n&1&&(Fs(0,`span`,64),jb(1,19),Ll())}function dr(n,t){if(n&1&&(Fs(0,`p`,68),vT(1),Ll()),n&2){let e=Ub(4);NI(),Um(e.mayStillBeComing)}}function mr(n,t){if(n&1){let e=tb();Fs(0,`section`,57)(1,`h2`,65),jb(2,15),Ll(),Fs(3,`p`,62),jb(4,16),Ll(),Fs(5,`button`,66),Tm(`click`,function(){Af(e);let r=Ub(3);return xf(r.refreshPlaid())}),Fs(6,`mat-icon`,53),vT(7,`sync`),Ll(),Bl(8),jb(9,17),ea(),Ll(),$C(10,sr,2,1,`span`,67),$C(11,lr,2,0,`span`,64),$C(12,dr,2,1,`p`,68),Ll()}if(n&2){let e=Ub(3);NI(5),nm(`disabled`,e.plaid.busy()||e.plaidWait()>0),NI(5),GC(e.plaidWait()>0?10:-1),NI(),GC(e.plaid.busy()?11:-1),NI(),GC(e.plaidHistoryPending()?12:-1)}}function _r(n,t){n&1&&sm(0)}function pr(n,t){if(n&1&&Kg(0,_r,1,0,`ng-container`,58),n&2){Ub(3);let e=Qb(5);nm(`ngTemplateOutlet`,e)}}function hr(n,t){if(n&1){let e=tb();$C(0,tr,2,0,`p`,46),$C(1,ir,1,1,`ng-container`),Fs(2,`p`,47),wm(3,5),rm(4,`a`,48),Cm(),Ll(),$C(5,ar,6,1,`p`,49),Fs(6,`div`,50),Tm(`dragover`,function(r){Af(e);let m=Ub(2);return xf(m.onDragOver(r))})(`dragleave`,function(){Af(e);let r=Ub(2);return xf(r.dragging.set(!1))})(`drop`,function(r){Af(e);let m=Ub(2);return xf(m.onDrop(r))}),Fs(7,`p`),jb(8,6),Ll(),Fs(9,`div`,51)(10,`button`,52),Tm(`click`,function(){Af(e);let r=Qb(17);return xf(r.click())}),Fs(11,`mat-icon`,53),vT(12,`upload_file`),Ll(),Bl(13),jb(14,7),ea(),Ll(),$C(15,or,3,0,`button`,54),Ll(),Fs(16,`input`,55,1),Tm(`change`,function(r){Af(e);let m=Ub(2);return xf(m.onFileInput(r))}),Ll()(),$C(18,cr,11,2,`section`,56),$C(19,mr,13,4,`section`,57),$C(20,pr,1,1,`ng-container`)}if(n&2){let e,i=Ub(2);GC(i.store.isSample()?0:-1),NI(),GC(i.bankFirst()?1:-1),NI(4),GC((e=i.latestSaved())?5:-1,e),NI(),Fm(`over`,i.dragging()),NI(9),GC(i.store.isSample()?15:-1),NI(3),GC(i.bank.mapped()?18:-1),NI(),GC(i.plaid.mapped()?19:-1),NI(),GC(i.bankFirst()?-1:20)}}function ur(n,t){if(n&1){let e=tb();Fs(0,`app-column-mapper`,69),Tm(`confirmed`,function(r){Af(e);let m=Ub(2);return xf(m.onMapped(r))})(`cancelled`,function(){Af(e);let r=Ub(2);return xf(r.reset())}),Ll()}if(n&2){let e=Ub(2);nm(`headers`,e.headers())(`rows`,e.rawRows().slice(0,50))(`initial`,e.mapping()??xT(5,Zo,AT(4,Qo)))(`incomeNames`,e.incomeNames())}}function gr(n,t){n&1&&(Fs(0,`p`,70),vT(1),Ll()),n&2&&(NI(),Um(t))}function br(n,t){if(n&1&&(Fs(0,`li`),vT(1),Ll()),n&2){let e=t.$implicit;NI(),Um(e)}}function fr(n,t){if(n&1&&(Fs(0,`div`,75)(1,`mat-icon`,59),vT(2,`info`),Ll(),Fs(3,`div`)(4,`p`),jb(5,21),Ll(),Fs(6,`ul`),ZC(7,br,2,1,`li`,null,qC),Ll()()()),n&2){let e=Ub();NI(7),YC(e.messages)}}function yr(n,t){n&1&&(Fs(0,`h2`,74),jb(1,20),Ll(),$C(2,fr,9,0,`div`,75)),n&2&&(NI(2),GC(t.messages.length>0?2:-1))}function kr(n,t){if(n&1&&(Fs(0,`li`)(1,`strong`),vT(2),Ll(),vT(3),Ll()),n&2){let e=t.$implicit;NI(2),Um(e.bank),NI(),Ul(`: `,e.message,` `)}}function Tr(n,t){if(n&1&&(Fs(0,`div`,76)(1,`mat-icon`,59),vT(2,`info`),Ll(),Fs(3,`div`)(4,`p`),jb(5,23),Ll(),Fs(6,`ul`),ZC(7,kr,4,2,`li`,null,Jo),Ll()()()),n&2){let e=Ub();NI(7),YC(e.failures)}}function Sr(n,t){if(n&1&&(Fs(0,`p`,77)(1,`mat-icon`,59),vT(2,`info`),Ll(),Fs(3,`span`),jb(4,24),Ll()()),n&2){let e=Ub();NI(4),bm(e.changedAtBank)(e.changedAtBank),Bb(4)}}function Er(n,t){if(n&1&&(Fs(0,`p`,78)(1,`mat-icon`,59),vT(2,`schedule`),Ll(),Fs(3,`span`),vT(4),Ll()()),n&2){let e=t.$implicit;NI(4),Um(e)}}function vr(n,t){if(n&1&&(Fs(0,`h2`,74),jb(1,22),Ll(),$C(2,Tr,9,0,`div`,76),$C(3,Sr,5,2,`p`,77),ZC(4,Er,5,1,`p`,78,qC)),n&2){let e=t;NI(2),GC(e.failures.length>0?2:-1),NI(),GC(e.changedAtBank>0?3:-1),NI(),YC(e.notes)}}function Cr(n,t){if(n&1&&(Fs(0,`h2`),jb(1,25),Ll()),n&2){let e=Ub(4);NI(),bm(e.fileName()),Bb(1)}}function Rr(n,t){if(n&1){let e=tb();Fs(0,`app-bank-categories`,79),Wm(`picksChange`,function(r){Af(e);let m=Ub(4);return wT(m.categoryPicks,r)||(m.categoryPicks=r),xf(r)}),Ll()}if(n&2){let e=Ub(4);nm(`rows`,e.needsCategory())(`rowNumbers`,e.rowNumbers()),Gm(`picks`,e.categoryPicks)}}function Mr(n,t){if(n&1){let e=tb();Fs(0,`app-bank-categories`,80),Wm(`picksChange`,function(r){Af(e);let m=Ub(4);return wT(m.categoryPicks,r)||(m.categoryPicks=r),xf(r)}),Ll()}if(n&2){let e=Ub(4);nm(`rows`,e.guessedCategory())(`rowNumbers`,e.rowNumbers())(`guessed`,!0),Gm(`picks`,e.categoryPicks)}}function Pr(n,t){if(n&1){let e=tb();$C(0,yr,3,1)(1,vr,6,2)(2,Cr,2,1,`h2`),$C(3,Rr,1,3,`app-bank-categories`,71),$C(4,Mr,1,4,`app-bank-categories`,72),Fs(5,`app-import-preview`,73),Wm(`picksChange`,function(r){Af(e);let m=Ub(3);return wT(m.categoryPicks,r)||(m.categoryPicks=r),xf(r)}),Tm(`declinedChange`,function(r){Af(e);let m=Ub(3);return xf(m.declined.set(r))})(`removeDoubleFeedChange`,function(r){Af(e);let m=Ub(3);return xf(m.setRemoveDoubleFeed(r))})(`keptDuplicatesChange`,function(r){Af(e);let m=Ub(3);return xf(m.keptDuplicates.set(r))})(`importBankCoveredChange`,function(r){Af(e);let m=Ub(3);return xf(m.importBankCovered.set(r))})(`confirmed`,function(){Af(e);let r=Ub(3);return xf(r.confirm())})(`cancelled`,function(){Af(e);let r=Ub(3);return xf(r.cancelPreview())}),Ll()}if(n&2){let e,i=Ub(3);GC((e=i.bankSync())?0:(e=i.plaidSync())?1:2,e),NI(3),GC(i.needsCategory().length>0?3:-1),NI(),GC(i.guessedCategory().length>0?4:-1),NI(),Gm(`picks`,i.categoryPicks),nm(`preview`,t.preview)(`notice`,i.notice())(`removeDoubleFeed`,i.removeDoubleFeed())(`keptDuplicates`,i.keptDuplicates())(`declined`,i.declined())(`importBankCovered`,i.importBankCovered())}}function xr(n,t){if(n&1&&($C(0,gr,2,1,`p`,70),$C(1,Pr,6,10)),n&2){let e,i,r=Ub(2);GC((e=r.refresher.note())?0:-1,e),NI(),GC((i=r.prepared())?1:-1,i)}}function Ir(n,t){if(n&1){let e=tb();Fs(0,`div`,82)(1,`button`,92),Tm(`click`,function(){Af(e);let r=Ub(3);return xf(r.nextBank())}),jb(2,33),Ll()()}}function wr(n,t){n&1&&(Bl(0),jb(1,34),ea())}function Or(n,t){n&1&&(Bl(0),jb(1,35),ea())}function Nr(n,t){if(n&1&&(Fs(0,`div`,83)(1,`a`,93),$C(2,wr,2,0,`ng-container`)(3,Or,2,0,`ng-container`),Ll()()),n&2){let e=t,i=Ub(3);NI(),nm(`routerLink`,i.backUrl(e)),NI(),GC(e===`checkin`?2:3)}}function Ar(n,t){if(n&1){let e=tb();Fs(0,`p`,81),vT(1),Ll(),$C(2,Ir,3,0,`div`,82)(3,Nr,4,2,`div`,83),Fs(4,`section`,84)(5,`h2`,85),jb(6,26),Ll(),Fs(7,`ol`)(8,`li`),wm(9,27),rm(10,`a`,86),Cm(),Ll(),Fs(11,`li`),wm(12,28),rm(13,`a`,87),Cm(),Ll(),Fs(14,`li`),wm(15,29),rm(16,`a`,88),Cm(),Ll(),Fs(17,`li`),wm(18,30),rm(19,`a`,89),Cm(),Ll()(),Fs(20,`div`,90)(21,`a`,91),jb(22,31),Ll(),Fs(23,`button`,60),Tm(`click`,function(){Af(e);let r=Ub(2);return xf(r.reset())}),jb(24,32),Ll()()()}if(n&2){let e,i=Ub(2);NI(),Um(i.savedMessage()),NI(),GC(i.hasNextBank()?2:(e=i.from())?3:-1,e)}}function Fr(n,t){n&1&&(Fs(0,`p`,45),vT(1),Ll()),n&2&&(NI(),Um(t))}function $r(n,t){if(n&1&&($C(0,hr,21,9)(1,ur,1,7,`app-column-mapper`,44)(2,xr,2,2)(3,Ar,25,2),$C(4,Fr,2,1,`p`,45)),n&2){let e,i,r=Ub();GC((e=r.step())===`pick`?0:e===`map`?1:e===`preview`?2:e===`done`?3:-1),NI(4),GC((i=r.error())?4:-1,i)}}function Dr(n,t){n&1&&(Bl(0),jb(1,36),ea())}function Lr(n,t){n&1&&(Bl(0),jb(1,37),ea())}function Gr(n,t){n&1&&(Bl(0),jb(1,38),ea())}function Ur(n,t){n&1&&(Fs(0,`p`,62),jb(1,39),Ll())}function zr(n,t){n&1&&(Fs(0,`p`,62),jb(1,40),Ll())}function Vr(n,t){n&1&&(Bl(0),jb(1,41),ea())}function Xr(n,t){n&1&&(Bl(0),jb(1,42),ea())}function Wr(n,t){if(n&1&&(Fs(0,`section`,95)(1,`h2`,96)(2,`mat-icon`,59),vT(3,`account_balance`),Ll(),$C(4,Dr,2,0,`ng-container`)(5,Lr,2,0,`ng-container`)(6,Gr,2,0,`ng-container`),Ll(),$C(7,Ur,2,0,`p`,62)(8,zr,2,0,`p`,62),Fs(9,`a`,97)(10,`mat-icon`,53),vT(11,`link`),Ll(),$C(12,Vr,2,0,`ng-container`)(13,Xr,2,0,`ng-container`),Ll()()),n&2){let e=Ub(2);Fm(`first`,e.bankFirst()),NI(4),GC(e.bank.connected()?4:e.bankFirst()?5:6),NI(3),GC(e.bank.connected()?7:8),NI(2),nm(`matButton`,e.bankFirst()?`filled`:`outlined`),NI(3),GC(e.bank.connected()?12:13)}}function Br(n,t){if(n&1&&$C(0,Wr,14,6,`section`,94),n&2){let e=Ub();GC(!e.bank.mapped()&&!e.plaid.mapped()&&!e.store.isSample()?0:-1)}}var qr=`Bank connection (SimpleFIN)`;var Kr=`Bank connection (Plaid)`;var jr=$localize`This file uses the older template (v1). It was imported; the newer columns (account type, link, credit limit and others) are empty.`;var fa=class n{store=v$1(_f);route=v$1(Ct);router=v$1(En);bank=v$1(ne);plaid=v$1(se$1);plaidWait=ti();refresher=v$1(m);from=os(null);hasNextBank=os(!1);backUrl=t=>p[t];step=os(`pick`);dragging=os(!1);error=os(null);fileName=os(``);headers=os([]);rawRows=os([]);rawCells=os([]);notice=os(null);mapping=os(null);newMappingSignature=os(null);templateRows=os([]);removeDoubleFeed=os(!0);prepared=os(null);keptDuplicates=os(/* @__PURE__ */ new Set);importBankCovered=os(!1);plaidHistoryPending=HT(()=>this.plaid.items().some(t=>t.historyPending));mayStillBeComing=_$1.mayStillBeComing;declined=os(/* @__PURE__ */ new Set);latestSaved=HT(()=>(this.store.data()?.transactions??[]).reduce((t,e)=>e.date>t?e.date:t,``));bankFirst=HT(()=>this.latestSaved()===``&&!this.store.isSample());savedMessage=os(``);bankSync=os(null);plaidSync=os(null);needsCategory=HT(()=>{let t=this.prepared();return t?gn(t):[]});rowNumbers=HT(()=>Object.fromEntries((this.prepared()?.preview.rows??[]).map(t=>[t.id,t.rowNumber])));guessedCategory=HT(()=>{let t=this.prepared();return t?yn(t):[]});categoryPicks=os({});incomeNames=HT(()=>this.store.data()?.incomes.map(t=>t.name)??[]);ngOnInit(){let t=this.route.snapshot.queryParamMap.get(`from`);this.from.set(R(t)?t:null);let e=this.bank.takePending();if(e){this.startBankImport(e),this.hasNextBank.set(this.plaid.hasPending());return}let i=this.plaid.takePending();if(i){this.startPlaidImport(i);return}this.store.isSample()&&this.route.snapshot.queryParamMap.has(`sample`)&&this.importSample()}startBankImport(t){this.reset(),this.fileName.set(qr),this.bankSync.set(t),this.templateRows.set(t.rows),this.prepare()}startPlaidImport(t){this.reset(),this.fileName.set(Kr),this.plaidSync.set(t),this.templateRows.set(t.rows),this.prepare()}nextBank(){let t=this.plaid.takePending();this.hasNextBank.set(!1),t&&this.startPlaidImport(t)}cancelPreview(){let t=this.from();if(this.refresher.clearNote(),!t)return this.reset();this.bank.setPending(null),this.plaid.setPending(null),this.router.navigateByUrl(p[t])}async refreshPlaid(){this.error.set(null);let t=await this.plaid.refresh();if(!t.ok){this.error.set(t.message);return}this.startPlaidImport(t.value)}async refreshBank(){this.error.set(null);let t=await this.bank.sync();if(!t.ok){this.error.set(t.message);return}this.startBankImport(t.value)}onDragOver(t){t.preventDefault(),this.dragging.set(!0)}async onDrop(t){t.preventDefault(),this.dragging.set(!1);let e=t.dataTransfer?.files[0];e&&await this.readFile(e)}async onFileInput(t){let e=t.target,i=e.files?.[0];e.value=``,i&&await this.readFile(i)}async importSample(){let{csv:t}=await In$1();this.start(t,wn$1)}onMapped(t){this.mapping.set(t),this.newMappingSignature.set(Pn(this.headers())),this.templateRows.set(xn(this.rawRows(),t)),this.prepare()}setRemoveDoubleFeed(t){this.removeDoubleFeed.set(t),this.prepare()}confirm(){this.refresher.clearNote();let t=this.prepared();if(!t)return;let e=ln$1(t),i=this.keptDuplicates(),r=this.importBankCovered()?P(t.preview.bankCovered):[],m=/* @__PURE__ */ new Set([...i,...r]);e.skipTransactionIds=e.skipTransactionIds.filter(se=>!m.has(se));let s=this.declined();e.declinedCorrections=t.preview.corrections.map(se=>se.file.id).filter(se=>s.has(se)),e.keepExisting=t.preview.recordChanges.map(se=>se.id).filter(se=>s.has(se));let h=this.newMappingSignature(),g=this.mapping();h&&g&&(e.mapping={signature:h,mapping:g});let P$1=this.bankSync(),R=P$1?`simplefin`:this.plaidSync()?`plaid`:`csv`,x=Object.entries(this.categoryPicks()),O=(/* @__PURE__ */ new Date()).toISOString();this.store.update(se=>{let Pe=pn(se,t,e,this.fileName(),ya(),R);for(let[ee,xe]of x)Pe=a0(Pe,ee,{category:xe},O);return Pe}),P$1&&this.bank.markSynced(P$1.end,P$1.balanceDates);let f=this.plaidSync();f&&this.plaid.confirm(f);let N=t.preview.corrections.filter(se=>se.kind===`amount`&&s.has(se.file.id)).length,Q=t.preview.transactionsToSave+i.size+N+r.length,Fe=t.preview.corrections.length+t.preview.recordChanges.length-s.size;this.savedMessage.set((Q===1?$localize`Imported ${this.fileName()}\: 1 transaction saved.`:$localize`Imported ${this.fileName()}\: ${Q} transactions saved.`)+(Fe>0?` `+$localize`${Fe} corrected.`:``)),this.step.set(`done`),this.prepared.set(null),this.bankSync.set(null),this.plaidSync.set(null),this.categoryPicks.set({})}reset(){this.step.set(`pick`),this.error.set(null),this.notice.set(null),this.mapping.set(null),this.newMappingSignature.set(null),this.prepared.set(null),this.removeDoubleFeed.set(!0),this.keptDuplicates.set(/* @__PURE__ */ new Set),this.declined.set(/* @__PURE__ */ new Set),this.importBankCovered.set(!1),this.bankSync.set(null),this.plaidSync.set(null),this.categoryPicks.set({}),this.rawCells.set([]),this.route.snapshot.queryParamMap.has(`sample`)&&this.router.navigate([],{queryParams:{}})}async readFile(t){try{this.start(await t.text(),t.name)}catch(e){this.error.set(ar$1(e,`import`))}}start(t,e){this.reset();let{headers:i,rows:r,cells:m}=aa(t);if(i.length===0||r.length===0){this.error.set($localize`That file has no header row or no data rows.`);return}this.fileName.set(e),this.headers.set(i),this.rawRows.set(r),this.rawCells.set(m);let s=Ht(i);if(s!==`unknown`){this.notice.set(s===`v1`?jr:null),this.templateRows.set(r),this.prepare();return}let h=this.store.data()?.columnMappings[Pn(i)];if(h){this.mapping.set(h),this.templateRows.set(xn(r,h)),this.prepare();return}this.mapping.set(oa(i,r.slice(0,20))),this.step.set(`map`)}prepare(){let t=this.store.data();if(!t)return;let e={importId:crypto.randomUUID(),newId:()=>crypto.randomUUID(),importDate:ya()};this.prepared.set(mn$1(this.templateRows(),t,e,{removeDoubleFeed:this.removeDoubleFeed(),guessedRows:this.plaidSync()?.guessedRows,leaveOutBankRows:!this.bankSync()&&!this.plaidSync(),bank:!!this.bankSync()||!!this.plaidSync(),rawCells:this.rawCells()})),this.keptDuplicates.set(/* @__PURE__ */ new Set),this.importBankCovered.set(!1),this.declined.set(/* @__PURE__ */ new Set),this.step.set(`preview`)}static ɵfac=function(e){return new(e||n)};static ɵcmp=IC({type:n,selectors:[[`app-import-page`]],decls:6,vars:1,consts:()=>{let t;t=$localize`:Screen title:Import`;let e;e=$localize`Open or create a data file first.`;let i;i=$localize`Go to Welcome`;let r;r=$localize` Import the CSV your AI assistant made from your statements. Nothing leaves this device. No CSV yet? ${`�#4�`}:START_LINK:Help shows how to make one${`�/#4�`}:CLOSE_LINK:, step by step. `;let m;m=$localize`Drop a CSV file here, or`;let s;s=$localize`Choose CSV file`;let h;h=$localize` You are trying the sample, so nothing you import here is saved. To use your own data, choose Close file in the menu at the top right, then create a data file. `;let g;g=$localize` You already have transactions up to ${`�#5�`}:START_TAG_STRONG:${`�0�`}:INTERPOLATION:${`�/#5�`}:CLOSE_TAG_STRONG:. To update, import a file with only what is newer: everything saved stays, rows you already have are skipped, and corrections to old rows are shown before anything is saved. `;let P;P=$localize`Import the sample file`;let R;R=$localize`From your bank connection`;let x;x=$localize` Fetch new transactions and balances from SimpleFIN. You see the same preview as for a CSV before anything is saved. `;let O;O=$localize`Refresh from bank`;let f;f=$localize`Asking SimpleFIN…`;let N;N=$localize`From Plaid`;let Q;Q=$localize` Fetch new transactions and balances from every bank connected with Plaid. You see the same preview as for a CSV before anything is saved. `;let Fe;Fe=$localize`Refresh from Plaid`;let se;se=$localize` Opens again in ${`�0�`}:INTERPOLATION: seconds. `;let Pe;Pe=$localize`Asking Plaid…`;let ee;ee=$localize`From your bank connection`;let xe;xe=$localize`SimpleFIN says:`;let ie;ie=$localize`From your bank connection`;let d;d=$localize`These banks didn't sync. Nothing was changed for them:`;let l;l=$localize`{VAR_PLURAL, plural, =1 {1 transaction was} other {{INTERPOLATION} transactions were}}`,l=Hb(l,{INTERPOLATION:`�1�`,VAR_PLURAL:`�0�`});let u;u=$localize` ${l}:ICU@@2059463843892353373: changed or removed at your bank. Transactions already saved in your file are left as they are. `;let M;M=$localize`Preview: ${`�0�`}:INTERPOLATION:`;let E;E=$localize`What to do next`;let X;X=$localize`${`�#10�`}:START_LINK:Dashboard${`�/#10�`}:CLOSE_LINK:: see your health check and confirm anything the app was unsure about. `;let be;be=$localize`${`�#13�`}:START_LINK:Budget${`�/#13�`}:CLOSE_LINK:: adjust the monthly target for each line.`;let Oe;Oe=$localize`${`�#16�`}:START_LINK:Debts${`�/#16�`}:CLOSE_LINK:: choose a payoff strategy and see your debt-free month. `;let Ne;Ne=$localize`${`�#19�`}:START_LINK:Check-in${`�/#19�`}:CLOSE_LINK:: add the weekly check-ins to your calendar. `;let Z;Z=$localize`Go to Dashboard`;let Te;Te=$localize` Import another file `;let w;w=$localize` Review the rows from your other bank `;let fe;fe=$localize`Back to Check-in`;let F;F=$localize`Back to Dashboard`;let G;G=$localize`Finish connecting your bank`;let v;v=$localize`Connect your bank: the easiest way in`;let ge;ge=$localize`Or connect your bank`;let J;J=$localize` Your bank is connected but no account is chosen yet. Choose which accounts to import, and new transactions and balances come in with one click. `;let ae;ae=$localize` Skip the CSV: bring in transactions and balances straight from your bank with Plaid (recommended) or SimpleFIN. The app never sees your bank login, you still see a preview before anything is saved, and one button keeps them up to date. Your data file needs a passphrase first. `;let Ie;Ie=$localize`Choose accounts`;let V;return V=$localize`Connect bank`,[[`bankOffer`,``],[`picker`,``],t,e,i,r,m,s,h,g,P,R,x,O,f,N,Q,Fe,se,Pe,ee,xe,ie,d,u,M,E,X,be,Oe,Ne,Z,Te,w,fe,F,G,v,ge,J,ae,Ie,V,[`mat-flat-button`,``,`routerLink`,`/welcome`],[3,`headers`,`rows`,`initial`,`incomeNames`],[`role`,`alert`,1,`error`],[`role`,`note`,1,`sample-note`],[1,`page-intro`],[`routerLink`,`/help`],[`role`,`note`,`data-note`,`update-hint`,1,`callout`],[1,`drop`,3,`dragover`,`dragleave`,`drop`],[1,`row`],[`mat-flat-button`,``,`type`,`button`,3,`click`],[1,`material-icons`],[`mat-stroked-button`,``,`type`,`button`],[`type`,`file`,`accept`,`.csv,text/csv`,`hidden`,``,3,`change`],[`data-panel`,`bank-refresh`,`aria-labelledby`,`bank-refresh`,1,`panel`,`bank`],[`data-panel`,`plaid-refresh`,`aria-labelledby`,`plaid-refresh`,1,`panel`,`bank`],[4,`ngTemplateOutlet`],[`aria-hidden`,`true`,1,`material-icons`],[`mat-stroked-button`,``,`type`,`button`,3,`click`],[`id`,`bank-refresh`],[1,`muted`,`small`],[`mat-stroked-button`,``,`type`,`button`,`data-action`,`refresh-bank`,3,`click`,`disabled`],[`role`,`status`,1,`muted`,`small`],[`id`,`plaid-refresh`],[`mat-stroked-button`,``,`type`,`button`,`data-action`,`refresh-plaid`,3,`click`,`disabled`],[`data-field`,`refresh-wait`,1,`muted`,`small`],[`data-field`,`history-pending`,1,`muted`,`small`],[3,`confirmed`,`cancelled`,`headers`,`rows`,`initial`,`incomeNames`],[`role`,`alert`,`data-field`,`refresh-note`,1,`callout`,`warn`],[3,`rows`,`rowNumbers`,`picks`],[3,`rows`,`rowNumbers`,`guessed`,`picks`],[3,`picksChange`,`declinedChange`,`removeDoubleFeedChange`,`keptDuplicatesChange`,`importBankCoveredChange`,`confirmed`,`cancelled`,`picks`,`preview`,`notice`,`removeDoubleFeed`,`keptDuplicates`,`declined`,`importBankCovered`],[`data-field`,`preview-source`],[`role`,`note`,`data-list`,`simplefin-messages`,1,`callout`,`warn`],[`role`,`note`,`data-list`,`plaid-failures`,1,`callout`,`warn`],[`role`,`note`,`data-note`,`changed-at-bank`,1,`callout`],[`role`,`note`,`data-note`,`plaid-note`,1,`callout`,`warn`],[3,`picksChange`,`rows`,`rowNumbers`,`picks`],[3,`picksChange`,`rows`,`rowNumbers`,`guessed`,`picks`],[`role`,`status`],[`data-field`,`next-bank`,1,`row`,`start`],[`data-field`,`refresh-back`,1,`row`,`start`],[`aria-labelledby`,`next`,1,`panel`,`next`],[`id`,`next`],[`routerLink`,`/dashboard`],[`routerLink`,`/budget`],[`routerLink`,`/debts`],[`routerLink`,`/checkin`],[1,`row`,`start`],[`mat-flat-button`,``,`routerLink`,`/dashboard`],[`mat-flat-button`,``,`type`,`button`,`data-action`,`next-bank`,3,`click`],[`mat-flat-button`,``,`data-action`,`refresh-back`,3,`routerLink`],[`data-panel`,`bank-offer`,`aria-labelledby`,`bank-offer`,1,`panel`,`bank`,3,`first`],[`data-panel`,`bank-offer`,`aria-labelledby`,`bank-offer`,1,`panel`,`bank`],[`id`,`bank-offer`],[`routerLink`,`/bank`,`data-action`,`go-bank`,3,`matButton`]]},template:function(e,i){e&1&&(Fs(0,`h1`),jb(1,2),Ll(),$C(2,er,4,0)(3,$r,5,2),Kg(4,Br,1,1,`ng-template`,null,0,LT)),e&2&&(NI(2),GC(i.store.isOpen()?3:2))},dependencies:[jS,Bo$1,zo$1,A,Ut,Ot,po$1,rn,mn,tn],styles:[`[_nghost-%COMP%]{display:block;max-width:56rem;margin:0 auto}.drop[_ngcontent-%COMP%]{border:2px dashed var(--%NS%mat-sys-outline);border-radius:.75rem;padding:2rem;text-align:center}.drop.over[_ngcontent-%COMP%]{border-color:var(--%NS%mat-sys-primary);background:var(--%NS%mat-sys-primary-container)}.row[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:.5rem;justify-content:center}.row.start[_ngcontent-%COMP%]{justify-content:flex-start}.next[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-title-medium)}.next[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]{margin-bottom:.375rem}.error[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-error)}.sample-note[_ngcontent-%COMP%]{padding:.625rem 1rem;border-radius:.75rem;background:var(--%NS%app-warn-bg);color:var(--%NS%app-warn-fg)}.drop[_ngcontent-%COMP%]{background:var(--%NS%app-surface)}.bank[_ngcontent-%COMP%]{margin-top:1.25rem}.bank.first[_ngcontent-%COMP%]{margin:0 0 1.5rem}.bank[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{margin-right:.75rem}.bank[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.5rem}app-bank-categories[_ngcontent-%COMP%]{margin-bottom:1.25rem}`]})};function ya(){let n=/* @__PURE__ */ new Date,t=e=>String(e).padStart(2,`0`);return`${n.getFullYear()}-${t(n.getMonth()+1)}-${t(n.getDate())}`}export{fa as ImportPage};