(()=>{var Zp=Object.create;var Su=Object.defineProperty;var Jp=Object.getOwnPropertyDescriptor;var Kp=Object.getOwnPropertyNames;var Qp=Object.getPrototypeOf,em=Object.prototype.hasOwnProperty;var tm=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var nm=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Kp(e))!em.call(n,s)&&s!==t&&Su(n,s,{get:()=>e[s],enumerable:!(i=Jp(e,s))||i.enumerable});return n};var im=(n,e,t)=>(t=n!=null?Zp(Qp(n)):{},nm(e||!n||!n.__esModule?Su(t,"default",{value:n,enumerable:!0}):t,n));var Eu=tm((rc,ac)=>{(function(n,e){typeof rc=="object"&&typeof ac<"u"?ac.exports=e():typeof define=="function"&&define.amd?define(e):(n=typeof globalThis<"u"?globalThis:n||self,n.polygonClipping=e())})(rc,(function(){"use strict";function n(N,u){var h={label:0,sent:function(){if(E[0]&1)throw E[1];return E[1]},trys:[],ops:[]},v,T,E,k;return k={next:F(0),throw:F(1),return:F(2)},typeof Symbol=="function"&&(k[Symbol.iterator]=function(){return this}),k;function F(D){return function(ee){return U([D,ee])}}function U(D){if(v)throw new TypeError("Generator is already executing.");for(;h;)try{if(v=1,T&&(E=D[0]&2?T.return:D[0]?T.throw||((E=T.return)&&E.call(T),0):T.next)&&!(E=E.call(T,D[1])).done)return E;switch(T=0,E&&(D=[D[0]&2,E.value]),D[0]){case 0:case 1:E=D;break;case 4:return h.label++,{value:D[1],done:!1};case 5:h.label++,T=D[1],D=[0];continue;case 7:D=h.ops.pop(),h.trys.pop();continue;default:if(E=h.trys,!(E=E.length>0&&E[E.length-1])&&(D[0]===6||D[0]===2)){h=0;continue}if(D[0]===3&&(!E||D[1]>E[0]&&D[1]<E[3])){h.label=D[1];break}if(D[0]===6&&h.label<E[1]){h.label=E[1],E=D;break}if(E&&h.label<E[2]){h.label=E[2],h.ops.push(D);break}E[2]&&h.ops.pop(),h.trys.pop();continue}D=u.call(N,h)}catch(ee){D=[6,ee],T=0}finally{v=E=0}if(D[0]&5)throw D[1];return{value:D[0]?D[1]:void 0,done:!0}}}var e=(function(){function N(u,h){this.next=null,this.key=u,this.data=h,this.left=null,this.right=null}return N})();function t(N,u){return N>u?1:N<u?-1:0}function i(N,u,h){for(var v=new e(null,null),T=v,E=v;;){var k=h(N,u.key);if(k<0){if(u.left===null)break;if(h(N,u.left.key)<0){var F=u.left;if(u.left=F.right,F.right=u,u=F,u.left===null)break}E.left=u,E=u,u=u.left}else if(k>0){if(u.right===null)break;if(h(N,u.right.key)>0){var F=u.right;if(u.right=F.left,F.left=u,u=F,u.right===null)break}T.right=u,T=u,u=u.right}else break}return T.right=u.left,E.left=u.right,u.left=v.right,u.right=v.left,u}function s(N,u,h,v){var T=new e(N,u);if(h===null)return T.left=T.right=null,T;h=i(N,h,v);var E=v(N,h.key);return E<0?(T.left=h.left,T.right=h,h.left=null):E>=0&&(T.right=h.right,T.left=h,h.right=null),T}function r(N,u,h){var v=null,T=null;if(u){u=i(N,u,h);var E=h(u.key,N);E===0?(v=u.left,T=u.right):E<0?(T=u.right,u.right=null,v=u):(v=u.left,u.left=null,T=u)}return{left:v,right:T}}function a(N,u,h){return u===null?N:(N===null||(u=i(N.key,u,h),u.left=N),u)}function o(N,u,h,v,T){if(N){v(""+u+(h?"\u2514\u2500\u2500 ":"\u251C\u2500\u2500 ")+T(N)+`
`);var E=u+(h?"    ":"\u2502   ");N.left&&o(N.left,E,!1,v,T),N.right&&o(N.right,E,!0,v,T)}}var c=(function(){function N(u){u===void 0&&(u=t),this._root=null,this._size=0,this._comparator=u}return N.prototype.insert=function(u,h){return this._size++,this._root=s(u,h,this._root,this._comparator)},N.prototype.add=function(u,h){var v=new e(u,h);this._root===null&&(v.left=v.right=null,this._size++,this._root=v);var T=this._comparator,E=i(u,this._root,T),k=T(u,E.key);return k===0?this._root=E:(k<0?(v.left=E.left,v.right=E,E.left=null):k>0&&(v.right=E.right,v.left=E,E.right=null),this._size++,this._root=v),this._root},N.prototype.remove=function(u){this._root=this._remove(u,this._root,this._comparator)},N.prototype._remove=function(u,h,v){var T;if(h===null)return null;h=i(u,h,v);var E=v(u,h.key);return E===0?(h.left===null?T=h.right:(T=i(u,h.left,v),T.right=h.right),this._size--,T):h},N.prototype.pop=function(){var u=this._root;if(u){for(;u.left;)u=u.left;return this._root=i(u.key,this._root,this._comparator),this._root=this._remove(u.key,this._root,this._comparator),{key:u.key,data:u.data}}return null},N.prototype.findStatic=function(u){for(var h=this._root,v=this._comparator;h;){var T=v(u,h.key);if(T===0)return h;T<0?h=h.left:h=h.right}return null},N.prototype.find=function(u){return this._root&&(this._root=i(u,this._root,this._comparator),this._comparator(u,this._root.key)!==0)?null:this._root},N.prototype.contains=function(u){for(var h=this._root,v=this._comparator;h;){var T=v(u,h.key);if(T===0)return!0;T<0?h=h.left:h=h.right}return!1},N.prototype.forEach=function(u,h){for(var v=this._root,T=[],E=!1;!E;)v!==null?(T.push(v),v=v.left):T.length!==0?(v=T.pop(),u.call(h,v),v=v.right):E=!0;return this},N.prototype.range=function(u,h,v,T){for(var E=[],k=this._comparator,F=this._root,U;E.length!==0||F;)if(F)E.push(F),F=F.left;else{if(F=E.pop(),U=k(F.key,h),U>0)break;if(k(F.key,u)>=0&&v.call(T,F))return this;F=F.right}return this},N.prototype.keys=function(){var u=[];return this.forEach(function(h){var v=h.key;return u.push(v)}),u},N.prototype.values=function(){var u=[];return this.forEach(function(h){var v=h.data;return u.push(v)}),u},N.prototype.min=function(){return this._root?this.minNode(this._root).key:null},N.prototype.max=function(){return this._root?this.maxNode(this._root).key:null},N.prototype.minNode=function(u){if(u===void 0&&(u=this._root),u)for(;u.left;)u=u.left;return u},N.prototype.maxNode=function(u){if(u===void 0&&(u=this._root),u)for(;u.right;)u=u.right;return u},N.prototype.at=function(u){for(var h=this._root,v=!1,T=0,E=[];!v;)if(h)E.push(h),h=h.left;else if(E.length>0){if(h=E.pop(),T===u)return h;T++,h=h.right}else v=!0;return null},N.prototype.next=function(u){var h=this._root,v=null;if(u.right){for(v=u.right;v.left;)v=v.left;return v}for(var T=this._comparator;h;){var E=T(u.key,h.key);if(E===0)break;E<0?(v=h,h=h.left):h=h.right}return v},N.prototype.prev=function(u){var h=this._root,v=null;if(u.left!==null){for(v=u.left;v.right;)v=v.right;return v}for(var T=this._comparator;h;){var E=T(u.key,h.key);if(E===0)break;E<0?h=h.left:(v=h,h=h.right)}return v},N.prototype.clear=function(){return this._root=null,this._size=0,this},N.prototype.toList=function(){return p(this._root)},N.prototype.load=function(u,h,v){h===void 0&&(h=[]),v===void 0&&(v=!1);var T=u.length,E=this._comparator;if(v&&x(u,h,0,T-1,E),this._root===null)this._root=l(u,h,0,T),this._size=T;else{var k=m(this.toList(),d(u,h),E);T=this._size+T,this._root=f({head:k},0,T)}return this},N.prototype.isEmpty=function(){return this._root===null},Object.defineProperty(N.prototype,"size",{get:function(){return this._size},enumerable:!0,configurable:!0}),Object.defineProperty(N.prototype,"root",{get:function(){return this._root},enumerable:!0,configurable:!0}),N.prototype.toString=function(u){u===void 0&&(u=function(v){return String(v.key)});var h=[];return o(this._root,"",!0,function(v){return h.push(v)},u),h.join("")},N.prototype.update=function(u,h,v){var T=this._comparator,E=r(u,this._root,T),k=E.left,F=E.right;T(u,h)<0?F=s(h,v,F,T):k=s(h,v,k,T),this._root=a(k,F,T)},N.prototype.split=function(u){return r(u,this._root,this._comparator)},N.prototype[Symbol.iterator]=function(){var u,h,v;return n(this,function(T){switch(T.label){case 0:u=this._root,h=[],v=!1,T.label=1;case 1:return v?[3,6]:u===null?[3,2]:(h.push(u),u=u.left,[3,5]);case 2:return h.length===0?[3,4]:(u=h.pop(),[4,u]);case 3:return T.sent(),u=u.right,[3,5];case 4:v=!0,T.label=5;case 5:return[3,1];case 6:return[2]}})},N})();function l(N,u,h,v){var T=v-h;if(T>0){var E=h+Math.floor(T/2),k=N[E],F=u[E],U=new e(k,F);return U.left=l(N,u,h,E),U.right=l(N,u,E+1,v),U}return null}function d(N,u){for(var h=new e(null,null),v=h,T=0;T<N.length;T++)v=v.next=new e(N[T],u[T]);return v.next=null,h.next}function p(N){for(var u=N,h=[],v=!1,T=new e(null,null),E=T;!v;)u?(h.push(u),u=u.left):h.length>0?(u=E=E.next=h.pop(),u=u.right):v=!0;return E.next=null,T.next}function f(N,u,h){var v=h-u;if(v>0){var T=u+Math.floor(v/2),E=f(N,u,T),k=N.head;return k.left=E,N.head=N.head.next,k.right=f(N,T+1,h),k}return null}function m(N,u,h){for(var v=new e(null,null),T=v,E=N,k=u;E!==null&&k!==null;)h(E.key,k.key)<0?(T.next=E,E=E.next):(T.next=k,k=k.next),T=T.next;return E!==null?T.next=E:k!==null&&(T.next=k),v.next}function x(N,u,h,v,T){if(!(h>=v)){for(var E=N[h+v>>1],k=h-1,F=v+1;;){do k++;while(T(N[k],E)<0);do F--;while(T(N[F],E)>0);if(k>=F)break;var U=N[k];N[k]=N[F],N[F]=U,U=u[k],u[k]=u[F],u[F]=U}x(N,u,h,F,T),x(N,u,F+1,v,T)}}let S=(N,u)=>N.ll.x<=u.x&&u.x<=N.ur.x&&N.ll.y<=u.y&&u.y<=N.ur.y,_=(N,u)=>{if(u.ur.x<N.ll.x||N.ur.x<u.ll.x||u.ur.y<N.ll.y||N.ur.y<u.ll.y)return null;let h=N.ll.x<u.ll.x?u.ll.x:N.ll.x,v=N.ur.x<u.ur.x?N.ur.x:u.ur.x,T=N.ll.y<u.ll.y?u.ll.y:N.ll.y,E=N.ur.y<u.ur.y?N.ur.y:u.ur.y;return{ll:{x:h,y:T},ur:{x:v,y:E}}},g=Number.EPSILON;g===void 0&&(g=Math.pow(2,-52));let M=g*g,C=(N,u)=>{if(-g<N&&N<g&&-g<u&&u<g)return 0;let h=N-u;return h*h<M*N*u?0:N<u?-1:1};class w{constructor(){this.reset()}reset(){this.xRounder=new P,this.yRounder=new P}round(u,h){return{x:this.xRounder.round(u),y:this.yRounder.round(h)}}}class P{constructor(){this.tree=new c,this.round(0)}round(u){let h=this.tree.add(u),v=this.tree.prev(h);if(v!==null&&C(h.key,v.key)===0)return this.tree.remove(u),v.key;let T=this.tree.next(h);return T!==null&&C(h.key,T.key)===0?(this.tree.remove(u),T.key):u}}let I=new w,y=11102230246251565e-32,b=134217729,O=(3+8*y)*y;function L(N,u,h,v,T){let E,k,F,U,D=u[0],ee=v[0],A=0,V=0;ee>D==ee>-D?(E=D,D=u[++A]):(E=ee,ee=v[++V]);let H=0;if(A<N&&V<h)for(ee>D==ee>-D?(k=D+E,F=E-(k-D),D=u[++A]):(k=ee+E,F=E-(k-ee),ee=v[++V]),E=k,F!==0&&(T[H++]=F);A<N&&V<h;)ee>D==ee>-D?(k=E+D,U=k-E,F=E-(k-U)+(D-U),D=u[++A]):(k=E+ee,U=k-E,F=E-(k-U)+(ee-U),ee=v[++V]),E=k,F!==0&&(T[H++]=F);for(;A<N;)k=E+D,U=k-E,F=E-(k-U)+(D-U),D=u[++A],E=k,F!==0&&(T[H++]=F);for(;V<h;)k=E+ee,U=k-E,F=E-(k-U)+(ee-U),ee=v[++V],E=k,F!==0&&(T[H++]=F);return(E!==0||H===0)&&(T[H++]=E),H}function G(N,u){let h=u[0];for(let v=1;v<N;v++)h+=u[v];return h}function $(N){return new Float64Array(N)}let J=(3+16*y)*y,z=(2+12*y)*y,Y=(9+64*y)*y*y,K=$(4),j=$(8),de=$(12),ne=$(16),ae=$(4);function ue(N,u,h,v,T,E,k){let F,U,D,ee,A,V,H,ie,te,ce,ge,ze,fe,Ee,Fe,he,Ge,st,yt=N-T,Rt=h-T,It=u-E,Tt=v-E;Ee=yt*Tt,V=b*yt,H=V-(V-yt),ie=yt-H,V=b*Tt,te=V-(V-Tt),ce=Tt-te,Fe=ie*ce-(Ee-H*te-ie*te-H*ce),he=It*Rt,V=b*It,H=V-(V-It),ie=It-H,V=b*Rt,te=V-(V-Rt),ce=Rt-te,Ge=ie*ce-(he-H*te-ie*te-H*ce),ge=Fe-Ge,A=Fe-ge,K[0]=Fe-(ge+A)+(A-Ge),ze=Ee+ge,A=ze-Ee,fe=Ee-(ze-A)+(ge-A),ge=fe-he,A=fe-ge,K[1]=fe-(ge+A)+(A-he),st=ze+ge,A=st-ze,K[2]=ze-(st-A)+(ge-A),K[3]=st;let mn=G(4,K),Mn=z*k;if(mn>=Mn||-mn>=Mn||(A=N-yt,F=N-(yt+A)+(A-T),A=h-Rt,D=h-(Rt+A)+(A-T),A=u-It,U=u-(It+A)+(A-E),A=v-Tt,ee=v-(Tt+A)+(A-E),F===0&&U===0&&D===0&&ee===0)||(Mn=Y*k+O*Math.abs(mn),mn+=yt*ee+Tt*F-(It*D+Rt*U),mn>=Mn||-mn>=Mn))return mn;Ee=F*Tt,V=b*F,H=V-(V-F),ie=F-H,V=b*Tt,te=V-(V-Tt),ce=Tt-te,Fe=ie*ce-(Ee-H*te-ie*te-H*ce),he=U*Rt,V=b*U,H=V-(V-U),ie=U-H,V=b*Rt,te=V-(V-Rt),ce=Rt-te,Ge=ie*ce-(he-H*te-ie*te-H*ce),ge=Fe-Ge,A=Fe-ge,ae[0]=Fe-(ge+A)+(A-Ge),ze=Ee+ge,A=ze-Ee,fe=Ee-(ze-A)+(ge-A),ge=fe-he,A=fe-ge,ae[1]=fe-(ge+A)+(A-he),st=ze+ge,A=st-ze,ae[2]=ze-(st-A)+(ge-A),ae[3]=st;let Un=L(4,K,4,ae,j);Ee=yt*ee,V=b*yt,H=V-(V-yt),ie=yt-H,V=b*ee,te=V-(V-ee),ce=ee-te,Fe=ie*ce-(Ee-H*te-ie*te-H*ce),he=It*D,V=b*It,H=V-(V-It),ie=It-H,V=b*D,te=V-(V-D),ce=D-te,Ge=ie*ce-(he-H*te-ie*te-H*ce),ge=Fe-Ge,A=Fe-ge,ae[0]=Fe-(ge+A)+(A-Ge),ze=Ee+ge,A=ze-Ee,fe=Ee-(ze-A)+(ge-A),ge=fe-he,A=fe-ge,ae[1]=fe-(ge+A)+(A-he),st=ze+ge,A=st-ze,ae[2]=ze-(st-A)+(ge-A),ae[3]=st;let Wi=L(Un,j,4,ae,de);Ee=F*ee,V=b*F,H=V-(V-F),ie=F-H,V=b*ee,te=V-(V-ee),ce=ee-te,Fe=ie*ce-(Ee-H*te-ie*te-H*ce),he=U*D,V=b*U,H=V-(V-U),ie=U-H,V=b*D,te=V-(V-D),ce=D-te,Ge=ie*ce-(he-H*te-ie*te-H*ce),ge=Fe-Ge,A=Fe-ge,ae[0]=Fe-(ge+A)+(A-Ge),ze=Ee+ge,A=ze-Ee,fe=Ee-(ze-A)+(ge-A),ge=fe-he,A=fe-ge,ae[1]=fe-(ge+A)+(A-he),st=ze+ge,A=st-ze,ae[2]=ze-(st-A)+(ge-A),ae[3]=st;let ys=L(Wi,de,4,ae,ne);return ne[ys-1]}function Ce(N,u,h,v,T,E){let k=(u-E)*(h-T),F=(N-T)*(v-E),U=k-F,D=Math.abs(k+F);return Math.abs(U)>=J*D?U:-ue(N,u,h,v,T,E,D)}let Oe=(N,u)=>N.x*u.y-N.y*u.x,oe=(N,u)=>N.x*u.x+N.y*u.y,Se=(N,u,h)=>{let v=Ce(N.x,N.y,u.x,u.y,h.x,h.y);return v>0?-1:v<0?1:0},Ae=N=>Math.sqrt(oe(N,N)),$e=(N,u,h)=>{let v={x:u.x-N.x,y:u.y-N.y},T={x:h.x-N.x,y:h.y-N.y};return Oe(T,v)/Ae(T)/Ae(v)},_e=(N,u,h)=>{let v={x:u.x-N.x,y:u.y-N.y},T={x:h.x-N.x,y:h.y-N.y};return oe(T,v)/Ae(T)/Ae(v)},Ne=(N,u,h)=>u.y===0?null:{x:N.x+u.x/u.y*(h-N.y),y:h},ut=(N,u,h)=>u.x===0?null:{x:h,y:N.y+u.y/u.x*(h-N.x)},Be=(N,u,h,v)=>{if(u.x===0)return ut(h,v,N.x);if(v.x===0)return ut(N,u,h.x);if(u.y===0)return Ne(h,v,N.y);if(v.y===0)return Ne(N,u,h.y);let T=Oe(u,v);if(T==0)return null;let E={x:h.x-N.x,y:h.y-N.y},k=Oe(E,u)/T,F=Oe(E,v)/T,U=N.x+F*u.x,D=h.x+k*v.x,ee=N.y+F*u.y,A=h.y+k*v.y,V=(U+D)/2,H=(ee+A)/2;return{x:V,y:H}};class qe{static compare(u,h){let v=qe.comparePoints(u.point,h.point);return v!==0?v:(u.point!==h.point&&u.link(h),u.isLeft!==h.isLeft?u.isLeft?1:-1:re.compare(u.segment,h.segment))}static comparePoints(u,h){return u.x<h.x?-1:u.x>h.x?1:u.y<h.y?-1:u.y>h.y?1:0}constructor(u,h){u.events===void 0?u.events=[this]:u.events.push(this),this.point=u,this.isLeft=h}link(u){if(u.point===this.point)throw new Error("Tried to link already linked events");let h=u.point.events;for(let v=0,T=h.length;v<T;v++){let E=h[v];this.point.events.push(E),E.point=this.point}this.checkForConsuming()}checkForConsuming(){let u=this.point.events.length;for(let h=0;h<u;h++){let v=this.point.events[h];if(v.segment.consumedBy===void 0)for(let T=h+1;T<u;T++){let E=this.point.events[T];E.consumedBy===void 0&&v.otherSE.point.events===E.otherSE.point.events&&v.segment.consume(E.segment)}}}getAvailableLinkedEvents(){let u=[];for(let h=0,v=this.point.events.length;h<v;h++){let T=this.point.events[h];T!==this&&!T.segment.ringOut&&T.segment.isInResult()&&u.push(T)}return u}getLeftmostComparator(u){let h=new Map,v=T=>{let E=T.otherSE;h.set(T,{sine:$e(this.point,u.point,E.point),cosine:_e(this.point,u.point,E.point)})};return(T,E)=>{h.has(T)||v(T),h.has(E)||v(E);let{sine:k,cosine:F}=h.get(T),{sine:U,cosine:D}=h.get(E);return k>=0&&U>=0?F<D?1:F>D?-1:0:k<0&&U<0?F<D?-1:F>D?1:0:U<k?-1:U>k?1:0}}}let et=0;class re{static compare(u,h){let v=u.leftSE.point.x,T=h.leftSE.point.x,E=u.rightSE.point.x,k=h.rightSE.point.x;if(k<v)return 1;if(E<T)return-1;let F=u.leftSE.point.y,U=h.leftSE.point.y,D=u.rightSE.point.y,ee=h.rightSE.point.y;if(v<T){if(U<F&&U<D)return 1;if(U>F&&U>D)return-1;let A=u.comparePoint(h.leftSE.point);if(A<0)return 1;if(A>0)return-1;let V=h.comparePoint(u.rightSE.point);return V!==0?V:-1}if(v>T){if(F<U&&F<ee)return-1;if(F>U&&F>ee)return 1;let A=h.comparePoint(u.leftSE.point);if(A!==0)return A;let V=u.comparePoint(h.rightSE.point);return V<0?1:V>0?-1:1}if(F<U)return-1;if(F>U)return 1;if(E<k){let A=h.comparePoint(u.rightSE.point);if(A!==0)return A}if(E>k){let A=u.comparePoint(h.rightSE.point);if(A<0)return 1;if(A>0)return-1}if(E!==k){let A=D-F,V=E-v,H=ee-U,ie=k-T;if(A>V&&H<ie)return 1;if(A<V&&H>ie)return-1}return E>k?1:E<k||D<ee?-1:D>ee?1:u.id<h.id?-1:u.id>h.id?1:0}constructor(u,h,v,T){this.id=++et,this.leftSE=u,u.segment=this,u.otherSE=h,this.rightSE=h,h.segment=this,h.otherSE=u,this.rings=v,this.windings=T}static fromRing(u,h,v){let T,E,k,F=qe.comparePoints(u,h);if(F<0)T=u,E=h,k=1;else if(F>0)T=h,E=u,k=-1;else throw new Error(`Tried to create degenerate segment at [${u.x}, ${u.y}]`);let U=new qe(T,!0),D=new qe(E,!1);return new re(U,D,[v],[k])}replaceRightSE(u){this.rightSE=u,this.rightSE.segment=this,this.rightSE.otherSE=this.leftSE,this.leftSE.otherSE=this.rightSE}bbox(){let u=this.leftSE.point.y,h=this.rightSE.point.y;return{ll:{x:this.leftSE.point.x,y:u<h?u:h},ur:{x:this.rightSE.point.x,y:u>h?u:h}}}vector(){return{x:this.rightSE.point.x-this.leftSE.point.x,y:this.rightSE.point.y-this.leftSE.point.y}}isAnEndpoint(u){return u.x===this.leftSE.point.x&&u.y===this.leftSE.point.y||u.x===this.rightSE.point.x&&u.y===this.rightSE.point.y}comparePoint(u){if(this.isAnEndpoint(u))return 0;let h=this.leftSE.point,v=this.rightSE.point,T=this.vector();if(h.x===v.x)return u.x===h.x?0:u.x<h.x?1:-1;let E=(u.y-h.y)/T.y,k=h.x+E*T.x;if(u.x===k)return 0;let F=(u.x-h.x)/T.x,U=h.y+F*T.y;return u.y===U?0:u.y<U?-1:1}getIntersection(u){let h=this.bbox(),v=u.bbox(),T=_(h,v);if(T===null)return null;let E=this.leftSE.point,k=this.rightSE.point,F=u.leftSE.point,U=u.rightSE.point,D=S(h,F)&&this.comparePoint(F)===0,ee=S(v,E)&&u.comparePoint(E)===0,A=S(h,U)&&this.comparePoint(U)===0,V=S(v,k)&&u.comparePoint(k)===0;if(ee&&D)return V&&!A?k:!V&&A?U:null;if(ee)return A&&E.x===U.x&&E.y===U.y?null:E;if(D)return V&&k.x===F.x&&k.y===F.y?null:F;if(V&&A)return null;if(V)return k;if(A)return U;let H=Be(E,this.vector(),F,u.vector());return H===null||!S(T,H)?null:I.round(H.x,H.y)}split(u){let h=[],v=u.events!==void 0,T=new qe(u,!0),E=new qe(u,!1),k=this.rightSE;this.replaceRightSE(E),h.push(E),h.push(T);let F=new re(T,k,this.rings.slice(),this.windings.slice());return qe.comparePoints(F.leftSE.point,F.rightSE.point)>0&&F.swapEvents(),qe.comparePoints(this.leftSE.point,this.rightSE.point)>0&&this.swapEvents(),v&&(T.checkForConsuming(),E.checkForConsuming()),h}swapEvents(){let u=this.rightSE;this.rightSE=this.leftSE,this.leftSE=u,this.leftSE.isLeft=!0,this.rightSE.isLeft=!1;for(let h=0,v=this.windings.length;h<v;h++)this.windings[h]*=-1}consume(u){let h=this,v=u;for(;h.consumedBy;)h=h.consumedBy;for(;v.consumedBy;)v=v.consumedBy;let T=re.compare(h,v);if(T!==0){if(T>0){let E=h;h=v,v=E}if(h.prev===v){let E=h;h=v,v=E}for(let E=0,k=v.rings.length;E<k;E++){let F=v.rings[E],U=v.windings[E],D=h.rings.indexOf(F);D===-1?(h.rings.push(F),h.windings.push(U)):h.windings[D]+=U}v.rings=null,v.windings=null,v.consumedBy=h,v.leftSE.consumedBy=h.leftSE,v.rightSE.consumedBy=h.rightSE}}prevInResult(){return this._prevInResult!==void 0?this._prevInResult:(this.prev?this.prev.isInResult()?this._prevInResult=this.prev:this._prevInResult=this.prev.prevInResult():this._prevInResult=null,this._prevInResult)}beforeState(){if(this._beforeState!==void 0)return this._beforeState;if(!this.prev)this._beforeState={rings:[],windings:[],multiPolys:[]};else{let u=this.prev.consumedBy||this.prev;this._beforeState=u.afterState()}return this._beforeState}afterState(){if(this._afterState!==void 0)return this._afterState;let u=this.beforeState();this._afterState={rings:u.rings.slice(0),windings:u.windings.slice(0),multiPolys:[]};let h=this._afterState.rings,v=this._afterState.windings,T=this._afterState.multiPolys;for(let F=0,U=this.rings.length;F<U;F++){let D=this.rings[F],ee=this.windings[F],A=h.indexOf(D);A===-1?(h.push(D),v.push(ee)):v[A]+=ee}let E=[],k=[];for(let F=0,U=h.length;F<U;F++){if(v[F]===0)continue;let D=h[F],ee=D.poly;if(k.indexOf(ee)===-1)if(D.isExterior)E.push(ee);else{k.indexOf(ee)===-1&&k.push(ee);let A=E.indexOf(D.poly);A!==-1&&E.splice(A,1)}}for(let F=0,U=E.length;F<U;F++){let D=E[F].multiPoly;T.indexOf(D)===-1&&T.push(D)}return this._afterState}isInResult(){if(this.consumedBy)return!1;if(this._isInResult!==void 0)return this._isInResult;let u=this.beforeState().multiPolys,h=this.afterState().multiPolys;switch(be.type){case"union":{let v=u.length===0,T=h.length===0;this._isInResult=v!==T;break}case"intersection":{let v,T;u.length<h.length?(v=u.length,T=h.length):(v=h.length,T=u.length),this._isInResult=T===be.numMultiPolys&&v<T;break}case"xor":{let v=Math.abs(u.length-h.length);this._isInResult=v%2===1;break}case"difference":{let v=T=>T.length===1&&T[0].isSubject;this._isInResult=v(u)!==v(h);break}default:throw new Error(`Unrecognized operation type found ${be.type}`)}return this._isInResult}}class pe{constructor(u,h,v){if(!Array.isArray(u)||u.length===0)throw new Error("Input geometry is not a valid Polygon or MultiPolygon");if(this.poly=h,this.isExterior=v,this.segments=[],typeof u[0][0]!="number"||typeof u[0][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let T=I.round(u[0][0],u[0][1]);this.bbox={ll:{x:T.x,y:T.y},ur:{x:T.x,y:T.y}};let E=T;for(let k=1,F=u.length;k<F;k++){if(typeof u[k][0]!="number"||typeof u[k][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let U=I.round(u[k][0],u[k][1]);U.x===E.x&&U.y===E.y||(this.segments.push(re.fromRing(E,U,this)),U.x<this.bbox.ll.x&&(this.bbox.ll.x=U.x),U.y<this.bbox.ll.y&&(this.bbox.ll.y=U.y),U.x>this.bbox.ur.x&&(this.bbox.ur.x=U.x),U.y>this.bbox.ur.y&&(this.bbox.ur.y=U.y),E=U)}(T.x!==E.x||T.y!==E.y)&&this.segments.push(re.fromRing(E,T,this))}getSweepEvents(){let u=[];for(let h=0,v=this.segments.length;h<v;h++){let T=this.segments[h];u.push(T.leftSE),u.push(T.rightSE)}return u}}class xe{constructor(u,h){if(!Array.isArray(u))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");this.exteriorRing=new pe(u[0],this,!0),this.bbox={ll:{x:this.exteriorRing.bbox.ll.x,y:this.exteriorRing.bbox.ll.y},ur:{x:this.exteriorRing.bbox.ur.x,y:this.exteriorRing.bbox.ur.y}},this.interiorRings=[];for(let v=1,T=u.length;v<T;v++){let E=new pe(u[v],this,!1);E.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=E.bbox.ll.x),E.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=E.bbox.ll.y),E.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=E.bbox.ur.x),E.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=E.bbox.ur.y),this.interiorRings.push(E)}this.multiPoly=h}getSweepEvents(){let u=this.exteriorRing.getSweepEvents();for(let h=0,v=this.interiorRings.length;h<v;h++){let T=this.interiorRings[h].getSweepEvents();for(let E=0,k=T.length;E<k;E++)u.push(T[E])}return u}}class Ie{constructor(u,h){if(!Array.isArray(u))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");try{typeof u[0][0][0]=="number"&&(u=[u])}catch{}this.polys=[],this.bbox={ll:{x:Number.POSITIVE_INFINITY,y:Number.POSITIVE_INFINITY},ur:{x:Number.NEGATIVE_INFINITY,y:Number.NEGATIVE_INFINITY}};for(let v=0,T=u.length;v<T;v++){let E=new xe(u[v],this);E.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=E.bbox.ll.x),E.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=E.bbox.ll.y),E.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=E.bbox.ur.x),E.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=E.bbox.ur.y),this.polys.push(E)}this.isSubject=h}getSweepEvents(){let u=[];for(let h=0,v=this.polys.length;h<v;h++){let T=this.polys[h].getSweepEvents();for(let E=0,k=T.length;E<k;E++)u.push(T[E])}return u}}class le{static factory(u){let h=[];for(let v=0,T=u.length;v<T;v++){let E=u[v];if(!E.isInResult()||E.ringOut)continue;let k=null,F=E.leftSE,U=E.rightSE,D=[F],ee=F.point,A=[];for(;k=F,F=U,D.push(F),F.point!==ee;)for(;;){let V=F.getAvailableLinkedEvents();if(V.length===0){let te=D[0].point,ce=D[D.length-1].point;throw new Error(`Unable to complete output ring starting at [${te.x}, ${te.y}]. Last matching segment found ends at [${ce.x}, ${ce.y}].`)}if(V.length===1){U=V[0].otherSE;break}let H=null;for(let te=0,ce=A.length;te<ce;te++)if(A[te].point===F.point){H=te;break}if(H!==null){let te=A.splice(H)[0],ce=D.splice(te.index);ce.unshift(ce[0].otherSE),h.push(new le(ce.reverse()));continue}A.push({index:D.length,point:F.point});let ie=F.getLeftmostComparator(k);U=V.sort(ie)[0].otherSE;break}h.push(new le(D))}return h}constructor(u){this.events=u;for(let h=0,v=u.length;h<v;h++)u[h].segment.ringOut=this;this.poly=null}getGeom(){let u=this.events[0].point,h=[u];for(let D=1,ee=this.events.length-1;D<ee;D++){let A=this.events[D].point,V=this.events[D+1].point;Se(A,u,V)!==0&&(h.push(A),u=A)}if(h.length===1)return null;let v=h[0],T=h[1];Se(v,u,T)===0&&h.shift(),h.push(h[0]);let E=this.isExteriorRing()?1:-1,k=this.isExteriorRing()?0:h.length-1,F=this.isExteriorRing()?h.length:-1,U=[];for(let D=k;D!=F;D+=E)U.push([h[D].x,h[D].y]);return U}isExteriorRing(){if(this._isExteriorRing===void 0){let u=this.enclosingRing();this._isExteriorRing=u?!u.isExteriorRing():!0}return this._isExteriorRing}enclosingRing(){return this._enclosingRing===void 0&&(this._enclosingRing=this._calcEnclosingRing()),this._enclosingRing}_calcEnclosingRing(){let u=this.events[0];for(let T=1,E=this.events.length;T<E;T++){let k=this.events[T];qe.compare(u,k)>0&&(u=k)}let h=u.segment.prevInResult(),v=h?h.prevInResult():null;for(;;){if(!h)return null;if(!v)return h.ringOut;if(v.ringOut!==h.ringOut)return v.ringOut.enclosingRing()!==h.ringOut?h.ringOut:h.ringOut.enclosingRing();h=v.prevInResult(),v=h?h.prevInResult():null}}}class Je{constructor(u){this.exteriorRing=u,u.poly=this,this.interiorRings=[]}addInterior(u){this.interiorRings.push(u),u.poly=this}getGeom(){let u=[this.exteriorRing.getGeom()];if(u[0]===null)return null;for(let h=0,v=this.interiorRings.length;h<v;h++){let T=this.interiorRings[h].getGeom();T!==null&&u.push(T)}return u}}class Ue{constructor(u){this.rings=u,this.polys=this._composePolys(u)}getGeom(){let u=[];for(let h=0,v=this.polys.length;h<v;h++){let T=this.polys[h].getGeom();T!==null&&u.push(T)}return u}_composePolys(u){let h=[];for(let v=0,T=u.length;v<T;v++){let E=u[v];if(!E.poly)if(E.isExteriorRing())h.push(new Je(E));else{let k=E.enclosingRing();k.poly||h.push(new Je(k)),k.poly.addInterior(E)}}return h}}class nt{constructor(u){let h=arguments.length>1&&arguments[1]!==void 0?arguments[1]:re.compare;this.queue=u,this.tree=new c(h),this.segments=[]}process(u){let h=u.segment,v=[];if(u.consumedBy)return u.isLeft?this.queue.remove(u.otherSE):this.tree.remove(h),v;let T=u.isLeft?this.tree.add(h):this.tree.find(h);if(!T)throw new Error(`Unable to find segment #${h.id} [${h.leftSE.point.x}, ${h.leftSE.point.y}] -> [${h.rightSE.point.x}, ${h.rightSE.point.y}] in SweepLine tree.`);let E=T,k=T,F,U;for(;F===void 0;)E=this.tree.prev(E),E===null?F=null:E.key.consumedBy===void 0&&(F=E.key);for(;U===void 0;)k=this.tree.next(k),k===null?U=null:k.key.consumedBy===void 0&&(U=k.key);if(u.isLeft){let D=null;if(F){let A=F.getIntersection(h);if(A!==null&&(h.isAnEndpoint(A)||(D=A),!F.isAnEndpoint(A))){let V=this._splitSafely(F,A);for(let H=0,ie=V.length;H<ie;H++)v.push(V[H])}}let ee=null;if(U){let A=U.getIntersection(h);if(A!==null&&(h.isAnEndpoint(A)||(ee=A),!U.isAnEndpoint(A))){let V=this._splitSafely(U,A);for(let H=0,ie=V.length;H<ie;H++)v.push(V[H])}}if(D!==null||ee!==null){let A=null;D===null?A=ee:ee===null?A=D:A=qe.comparePoints(D,ee)<=0?D:ee,this.queue.remove(h.rightSE),v.push(h.rightSE);let V=h.split(A);for(let H=0,ie=V.length;H<ie;H++)v.push(V[H])}v.length>0?(this.tree.remove(h),v.push(u)):(this.segments.push(h),h.prev=F)}else{if(F&&U){let D=F.getIntersection(U);if(D!==null){if(!F.isAnEndpoint(D)){let ee=this._splitSafely(F,D);for(let A=0,V=ee.length;A<V;A++)v.push(ee[A])}if(!U.isAnEndpoint(D)){let ee=this._splitSafely(U,D);for(let A=0,V=ee.length;A<V;A++)v.push(ee[A])}}}this.tree.remove(h)}return v}_splitSafely(u,h){this.tree.remove(u);let v=u.rightSE;this.queue.remove(v);let T=u.split(h);return T.push(v),u.consumedBy===void 0&&this.tree.add(u),T}}let at=typeof process<"u"&&process.env.POLYGON_CLIPPING_MAX_QUEUE_SIZE||1e6,ve=typeof process<"u"&&process.env.POLYGON_CLIPPING_MAX_SWEEPLINE_SEGMENTS||1e6;class B{run(u,h,v){be.type=u,I.reset();let T=[new Ie(h,!0)];for(let A=0,V=v.length;A<V;A++)T.push(new Ie(v[A],!1));if(be.numMultiPolys=T.length,be.type==="difference"){let A=T[0],V=1;for(;V<T.length;)_(T[V].bbox,A.bbox)!==null?V++:T.splice(V,1)}if(be.type==="intersection")for(let A=0,V=T.length;A<V;A++){let H=T[A];for(let ie=A+1,te=T.length;ie<te;ie++)if(_(H.bbox,T[ie].bbox)===null)return[]}let E=new c(qe.compare);for(let A=0,V=T.length;A<V;A++){let H=T[A].getSweepEvents();for(let ie=0,te=H.length;ie<te;ie++)if(E.insert(H[ie]),E.size>at)throw new Error("Infinite loop when putting segment endpoints in a priority queue (queue size too big).")}let k=new nt(E),F=E.size,U=E.pop();for(;U;){let A=U.key;if(E.size===F){let H=A.segment;throw new Error(`Unable to pop() ${A.isLeft?"left":"right"} SweepEvent [${A.point.x}, ${A.point.y}] from segment #${H.id} [${H.leftSE.point.x}, ${H.leftSE.point.y}] -> [${H.rightSE.point.x}, ${H.rightSE.point.y}] from queue.`)}if(E.size>at)throw new Error("Infinite loop when passing sweep line over endpoints (queue size too big).");if(k.segments.length>ve)throw new Error("Infinite loop when passing sweep line over endpoints (too many sweep line segments).");let V=k.process(A);for(let H=0,ie=V.length;H<ie;H++){let te=V[H];te.consumedBy===void 0&&E.insert(te)}F=E.size,U=E.pop()}I.reset();let D=le.factory(k.segments);return new Ue(D).getGeom()}}let be=new B;var Me={union:function(N){for(var u=arguments.length,h=new Array(u>1?u-1:0),v=1;v<u;v++)h[v-1]=arguments[v];return be.run("union",N,h)},intersection:function(N){for(var u=arguments.length,h=new Array(u>1?u-1:0),v=1;v<u;v++)h[v-1]=arguments[v];return be.run("intersection",N,h)},xor:function(N){for(var u=arguments.length,h=new Array(u>1?u-1:0),v=1;v<u;v++)h[v-1]=arguments[v];return be.run("xor",N,h)},difference:function(N){for(var u=arguments.length,h=new Array(u>1?u-1:0),v=1;v<u;v++)h[v-1]=arguments[v];return be.run("difference",N,h)}};return Me}))});var Aa=[{id:"cor1710",nombre:"COR-1710 \xB7 35,7 \xD7 18,4 mm",origen:"catalogo",insunits:4,orientacion:{ladoInt:"L",ladoCarp:"B"},loops:[{pts:[[34.7,1,0],[34.7,17.4,0],[10.4,17.4,0],[10.4,1,0]],closed:!0},{pts:[[9.4,9.6536,0],[9.4,.5,.414214],[9.9,0,0],[35.2,0,.414214],[35.7,.5,0],[35.7,17.9,.414214],[35.2,18.4,0],[.5,18.4,.414214],[0,17.9,0],[0,15.9,.414214],[.5,15.4,.414214],[1,15.9,0],[1,17.4,0],[9.4,17.4,0],[9.4,10.3464,.57735]],closed:!0}]}],Mu=n=>Aa.find(e=>e.id===n)||null,sc={1:25.4,2:304.8,4:1,5:10,6:1e3};function sm(n,e,t){let i=4*Math.atan(t),s=e[0]-n[0],r=e[1]-n[1],a=Math.hypot(s,r);if(a<1e-12||Math.abs(t)<1e-9)return[[e[0],e[1]]];let o=a/(2*Math.sin(i/2)),c=o*Math.cos(i/2),l=(n[0]+e[0])/2-r/a*c,d=(n[1]+e[1])/2+s/a*c,p=Math.atan2(n[1]-d,n[0]-l),f=Math.max(2,Math.ceil(Math.abs(i)/(Math.PI/24))),m=Math.abs(o),x=[];for(let S=1;S<=f;S++){let _=p+i*S/f;x.push([l+m*Math.cos(_),d+m*Math.sin(_)])}return x[x.length-1]=[e[0],e[1]],x}function bu(n){let e=n.pts,t=[[e[0][0],e[0][1]]];for(let r=0;r<e.length&&!(r+1>=e.length&&!n.closed);r++)t.push(...sm(e[r],e[(r+1)%e.length],e[r][2]||0));let i=t[0],s=t[t.length-1];return Math.hypot(i[0]-s[0],i[1]-s[1])<1e-9&&t.pop(),t}var rm=im(Eu(),1);var vs={L:[-1,0],R:[1,0],T:[0,1],B:[0,-1]},oc=n=>{let e=0;for(let t=0;t<n.length;t++){let i=n[t],s=n[(t+1)%n.length];e+=i[0]*s[1]-s[0]*i[1]}return e/2},dr=n=>Math.abs(oc(n));function Au(n,e){let t=!1;for(let i=0,s=e.length-1;i<e.length;s=i++){let r=e[i],a=e[s];r[1]>n[1]!=a[1]>n[1]&&n[0]<(a[0]-r[0])*(n[1]-r[1])/(a[1]-r[1])+r[0]&&(t=!t)}return t}function am(n){let e=1/0,t=1/0,i=-1/0,s=-1/0;for(let r of n)for(let a of r)e=Math.min(e,a[0]),t=Math.min(t,a[1]),i=Math.max(i,a[0]),s=Math.max(s,a[1]);return{x0:e,y0:t,x1:i,y1:s}}var Ta=n=>Math.round(n*1e4)/1e4;var Ss=new Map;function Tu(n,{ladoInt:e="L",ladoCarp:t="B",unidades:i="auto"}={}){let s=`${n.id}|${e}|${t}|${i}`;if(Ss.has(s))return Ss.get(s);let r=[],a=i==="auto"?sc[n.insunits]||1:Number(i)||1;i==="auto"&&n.origen==="dxf"&&!sc[n.insunits]&&r.push("El DXF no declara unidades: se toma mil\xEDmetros.");let o=n.loops.map(y=>bu(y).map(b=>[b[0]*a,b[1]*a])).filter(y=>y.length>2&&dr(y)>1e-6).sort((y,b)=>dr(b)-dr(y));if(!o.length)throw new Error("el perfil no tiene contornos cerrados con \xE1rea");let c=o[0],l=o.slice(1).filter(y=>Au(om(y),c)&&Au(y[0],c)),d=o.length-1-l.length;d>0&&r.push(`Se ignoran ${d} contorno(s) fuera del perfil principal (cotas, textos o piezas sueltas).`);let p=vs[e]||vs.L,f=vs[t]||vs.B;p[0]*f[0]+p[1]*f[1]!==0&&(r.push("La cara interior y la de la carpinter\xEDa deben ser perpendiculares: se toma la carpinter\xEDa abajo (o a la izquierda)."),f=p[0]!==0?vs.B:vs.L);let m=[-p[0],-p[1]],x=[-f[0],-f[1]],S=y=>y.map(b=>[b[0]*m[0]+b[1]*m[1],b[0]*x[0]+b[1]*x[1]]),_=S(c),g=l.map(S),M=am([_]),C=y=>y.map(b=>[Ta(b[0]-M.x0),Ta(b[1]-M.y0)]);_=C(_),g=g.map(C),oc(_)<0&&_.reverse(),g.forEach(y=>{oc(y)>0&&y.reverse()});let w=Ta(M.x1-M.x0),P=Ta(M.y1-M.y0);(w>200||P>200)&&r.push(`El perfil mide ${w.toFixed(1)} \xD7 ${P.toFixed(1)} mm: revisa las unidades del DXF.`),(w<5||P<5)&&r.push(`El perfil mide ${w.toFixed(1)} \xD7 ${P.toFixed(1)} mm: revisa las unidades del DXF (\xBFest\xE1 en metros o pulgadas?).`);let I={exterior:_,huecos:g,D:w,H:P,avisos:r,areaAcero:dr(_)-g.reduce((y,b)=>y+dr(b),0)};for(Ss.set(s,I);Ss.size>20;)Ss.delete(Ss.keys().next().value);return I}function om(n){let e=0,t=0;for(let i of n)e+=i[0],t+=i[1];return[e/n.length,t/n.length]}var oi=230,ji={P:[210,250,270],L:[25,35,45],testero:[15,9]},lm=[{P:210,L:35},{P:210,L:45}],Yi={holgura:.5,ligamento:6},Ru=()=>null;function Cu(n){Ru=n}function Iu(n){if(!n)return null;let e=Mu(n)||Ru(n);if(!e)return null;let t=Tu(e,e.orientacion||{});return{id:n,nombre:e.nombre,po:t,xP:t.D+Yi.holgura,yP:t.H+Yi.holgura}}var cm=n=>(Math.round(n*10)/10).toString().replace(".",",");function cc({premarco:n,L:e,lamina:t=0}){if(!n)return[];let i;try{i=Iu(n)}catch(a){return["Premarco no v\xE1lido: "+a.message]}if(!i)return["El premarco de esta l\xEDnea no est\xE1 en este navegador: s\xFAbelo en el presupuestador de fundas de premarco o elige otro."];let s=Number(t)||0;return e+9-s-i.xP>=Yi.ligamento?[]:[`Premarco ${i.nombre} (${cm(i.po.D)} mm de fondo): no cabe bajo la pared interior. Hacen falta \u2265 ${Yi.ligamento} mm de EPS entre el alojamiento y la c\xE1mara del rollo; usa una pared interior \u2265 ${Math.ceil(i.xP+Yi.ligamento+s-9)} mm${s?" o una l\xE1mina m\xE1s fina":""}.`]}var gn=Math.PI/180,ln={lado:25,e:.5,pliegue:5},ot={y1:11.9226,y2:10.7679,prof:10,rLabio:3,rFondo:1,holgura:.5},zt=class{constructor(e,t){this.segs=[],this.x=e,this.y=t,this.x0=e,this.y0=t}L(e,t){return Math.hypot(e-this.x,t-this.y)>1e-9&&this.segs.push({t:"L",x0:this.x,y0:this.y,x1:e,y1:t}),this.x=e,this.y=t,this}A(e,t,i,s,r){let a=Math.atan2(this.y-t,this.x-e);if(Math.abs(Math.hypot(this.x-e,this.y-t)-i)>1e-6)throw new Error("Arco: el punto inicial no est\xE1 sobre la circunferencia");return this.segs.push({t:"A",cx:e,cy:t,r:i,a0:a,a1:s,ccw:r}),this.x=e+i*Math.cos(s),this.y=t+i*Math.sin(s),this}S(e){for(let t of e){let i=Pu(t);Math.hypot(i[0]-this.x,i[1]-this.y)>1e-6&&this.L(i[0],i[1]),this.segs.push(t);let s=Lu(t);this.x=s[0],this.y=s[1]}return this}cerrar(){return this.L(this.x0,this.y0),this.segs}};function Pu(n){return n.t==="L"?[n.x0,n.y0]:[n.cx+n.r*Math.cos(n.a0),n.cy+n.r*Math.sin(n.a0)]}function Lu(n){return n.t==="L"?[n.x1,n.y1]:[n.cx+n.r*Math.cos(n.a1),n.cy+n.r*Math.sin(n.a1)]}function Ra(n){let e=2*Math.PI;if(n.ccw){let i=(n.a1-n.a0)%e;return i<=1e-12&&(i+=e),i}let t=(n.a0-n.a1)%e;return t<=1e-12&&(t+=e),-t}function wa(n,e,t){let i=a=>a.t==="L"?{t:"L",x0:2*e-a.x0,y0:a.y0,x1:2*e-a.x1,y1:a.y1}:{t:"A",cx:2*e-a.cx,cy:a.cy,r:a.r,a0:Math.PI-a.a0,a1:Math.PI-a.a1,ccw:!a.ccw},s=a=>a.t==="L"?{t:"L",x0:a.x1,y0:a.y1,x1:a.x0,y1:a.y0}:{...a,a0:a.a1,a1:a.a0,ccw:!a.ccw},r=n.map(i);return t?r.reverse().map(s):r}function Ai(n,e,t,i){return new zt(n,e).L(t,e).L(t,i).L(n,i).cerrar()}function Zi(n,e){return!lm.some(t=>t.P===n&&t.L===e)}function Nu({P:n,L:e,H:t=oi}){return ji.P.includes(n)&&ji.L.includes(e)&&t===oi&&Zi(n,e)}var hc={P:[180,300],L:[20,100],H:[200,300]},wu=2;function uc({P:n,L:e,H:t=oi,lamina:i=0}){let s=[],r=hc;for(let[p,f,m]of[["P",n,"Profundidad"],["L",e,"Pared interior"],["H",t,"Altura"]])(!Number.isFinite(f)||f<r[p][0]||f>r[p][1])&&s.push(`${m}: entre ${r[p][0]} y ${r[p][1]} mm`);if(s.length)return s;let a=(n-e-15)/2,o=e+9,c=e+a,l=t-22-a;if(a<50)s.push(`C\xE1mara del rollo demasiado peque\xF1a: \xD8 ${2*a} mm (m\xEDnimo 100 mm). Aumenta la profundidad o reduce la pared interior.`);else{let p=Math.hypot(o-c,20-l);if(p<=a+1)s.push("La c\xE1mara del rollo invade el arranque de las paredes: aumenta la altura o reduce el \xD8 de la c\xE1mara.");else{let f=Math.atan2(20-l,o-c)-Math.acos(a/p);l+a*Math.sin(f)<=21&&s.push("Geometr\xEDa no v\xE1lida: la cara de la pared no sube hacia la c\xE1mara. Aumenta la altura.")}}let d=Number(i)||0;return d>0&&o-d-24<wu&&s.push(`L\xE1mina ac\xFAstica de ${d} mm: con pared interior de ${e} mm no queda EPS junto al perfil T. Usa una pared interior \u2265 ${15+d+wu} mm o una l\xE1mina m\xE1s fina.`),s}var dc=[3,4,5],hm=4,Ca=["paredInt","tapa","perfilTInt","laminaAcustica"],Ti={claves:["recSup","recInt","recExt"],min:10,max:200},lc=n=>Number.isFinite(Number(n))&&Number(n)>0?Number(n):0;function wi({P:n,L:e,H:t=oi,lamina:i=0,recSup:s=0,recInt:r=0,recExt:a=0,premarco:o=""}){let c=[...uc({P:n,L:e,H:t,lamina:i}),...cc({premarco:o,L:e,lamina:i})],l=dc.includes(Number(i))?Number(i):0;if(c.length)throw new Error(c.join(" \xB7 "));let d=e+9,p=n-24,f=(n-e-15)/2,m=e+f,x=t-22-f,S=t-20,_=t-40,g=o?Iu(o):null,M=g?g.xP:0,C=g?g.yP:0,w=d,P=20,I=w-m,y=P-x,b=Math.hypot(I,y),O=Math.atan2(y,I)-Math.acos(f/b),L=Math.acos((d-m)/f),G=new zt(d,20);G.L(m+f*Math.cos(O),x+f*Math.sin(O)),G.A(m,x,f,L,!1),G.L(d,S-ot.y1);let $=G.segs.length;G.A(d-ot.rLabio,S-ot.y1,ot.rLabio,120*gn,!0),G.L(d-9+ot.rFondo*Math.cos(-60*gn),S-ot.y2+ot.rFondo*Math.sin(-60*gn)),G.A(d-9,S-ot.y2,ot.rFondo,-180*gn,!1),G.L(d-ot.prof,S+ot.y2),G.A(d-9,S+ot.y2,ot.rFondo,60*gn,!1),G.L(d-ot.rLabio+ot.rLabio*Math.cos(240*gn),S+ot.y1+ot.rLabio*Math.sin(240*gn)),G.A(d-ot.rLabio,S+ot.y1,ot.rLabio,0,!0);let J=G.segs,z=J.slice($),Y=ot.holgura,K=ot.rLabio+Y,j=ot.rFondo-Y,de=new zt(d+Y,S+ot.y1);de.A(d-ot.rLabio,S+ot.y1,K,240*gn,!1),de.L(d-9+j*Math.cos(60*gn),S+ot.y2+j*Math.sin(60*gn)),de.A(d-9,S+ot.y2,j,180*gn,!0),de.L(d-9-j,S-ot.y2),de.A(d-9,S-ot.y2,j,300*gn,!0),de.L(d-ot.rLabio+K*Math.cos(120*gn),S-ot.y1+K*Math.sin(120*gn)),de.A(d-ot.rLabio,S-ot.y1,K,0,!1);let ne=de.segs,ae=Me=>{let N=[[0,0],[24,0],[24,1],[13.3,1],[13.3,28.1],[15.65,28.1],[15.65,39.5],[8.35,39.5],[8.35,28.1],[10.7,28.1],[10.7,1],[0,1]].map(([h,v])=>[Me(h),v]),u=new zt(...N[0]);return N.slice(1).forEach(h=>u.L(...h)),u.cerrar()},ue=Me=>[[10.7,1],[10.7,28.1],[8.35,28.1],[8.35,39.5],[15.65,39.5],[15.65,28.1],[13.3,28.1],[13.3,1]].map(([N,u])=>[Me(N),u]),Ce=null,Oe=null,oe=0,Se=_+hm;if(l>0){let Me=Math.cos(O-Math.PI/2),N=Math.sin(O-Math.PI/2),u=[m+(f+l)*Math.cos(O),x+(f+l)*Math.sin(O)],h=(d-l-u[0])/Me,v=[d-l,u[1]+h*N],T=Math.acos((d-l-m)/(f+l)),E=x+(f+l)*Math.sin(T),k=x+f*Math.sin(L);if(!(v[1]>0&&v[1]<u[1]&&E<_&&k<_&&Se<S-ot.y1-1))throw new Error("L\xE1mina ac\xFAstica: geometr\xEDa no v\xE1lida para esta secci\xF3n");Ce=new zt(d-l,0).L(d,0).L(d,20).L(m+f*Math.cos(O),x+f*Math.sin(O)).A(m,x,f,L,!1).L(d,Se).L(d-l,Se).L(d-l,E).A(m,x,f+l,O,!0).L(...v).cerrar(),oe=20+Math.hypot(m+f*Math.cos(O)-d,x+f*Math.sin(O)-20)+f*Math.abs(Ra({t:"A",a0:O,a1:L,ccw:!1}))+(Se-k),Oe=new zt(d-l,0).L(...v).L(...u).A(m,x,f+l,T,!1).L(d-l,Se).L(d,Se).L(d,S-ot.y1).segs}let Ae=new zt(0,t-40.5);g?Ae.L(0,C).L(M,C).L(M,0):(Ae.L(0,1),ue(Me=>Me).forEach(Me=>Ae.L(...Me)),Ae.L(24,1).L(24,0)),l>0?Ae.S(Oe).S(z):Ae.L(d,0).L(d,20).S(J),Ae.L(d,t).L(9.5,t).L(9.5,t-40.5);let $e=Ae.cerrar(),_e=wa(J,m,!0),Ne=new zt(n,1).L(n,t-30).L(n-1,t-30).L(n-1,t-1).L(p,t-1).L(p,S+ot.y1).S(_e).L(p,1);ue(Me=>n-Me).reverse().forEach(Me=>Ne.L(...Me));let ut=Ne.cerrar(),Be=Math.sqrt(f*f-(_-x)**2),qe=new zt(d+Y,_).L(m-Be,_);qe.A(m,x,f,Math.atan2(_-x,Be),!1),qe.L(p-Y,_).L(p-Y,S-ot.y1).S(wa(ne,m,!0)).L(p-Y,t-1).L(p-6,t-1).L(p-6,t).L(d+Y,t).L(d+Y,S+ot.y1).S(ne);let et=qe.cerrar(),{lado:re,e:pe,pliegue:xe}=ln,Ie=new zt(n-re,t).L(n,t).L(n,t-re).L(n-2*pe,t-re).L(n-2*pe,t-re+xe).L(n-pe,t-re+xe).L(n-pe,t-pe).L(n-re+xe,t-pe).L(n-re+xe,t-2*pe).L(n-re,t-2*pe).cerrar(),le=new zt(M,0).L(p,0).L(p,20).S(wa(J,m,!1)).L(p,t).L(9.5,t).L(9.5,t-40.5).L(0,t-40.5);g&&le.L(0,C).L(M,C);let Je=le.cerrar(),Ue=[{id:"paredInt",nombre:"Pared interior",material:"EPS",capa:"EPS_PARED_INTERIOR",contorno:$e},{id:"paredExt",nombre:"Pared exterior",material:"EPS",capa:"EPS_PARED_EXTERIOR",contorno:ut},{id:"tapa",nombre:"Tapa superior",material:"EPS",capa:"EPS_TAPA",contorno:et},{id:"inserto",nombre:"Inserto superior OSB 9 \xD7 40",material:"OSB",capa:"OSB_INSERTO",contorno:Ai(0,t-40,9,t)},...g?[]:[{id:"perfilTInt",nombre:"Perfil T acero galvanizado 0,5 mm \xB7 lado interior",material:"ACERO",capa:"ACERO_PERFIL_T",contorno:ae(Me=>Me),islas:[Ai(9,28.75,15,38.85)],alojamiento:!0}],{id:"perfilTExt",nombre:"Perfil T acero galvanizado 0,5 mm \xB7 lado exterior",material:"ACERO",capa:"ACERO_PERFIL_T",contorno:ae(Me=>n-Me),islas:[Ai(n-15,28.75,n-9,38.85)],alojamiento:!0},...Ce?[{id:"laminaAcustica",nombre:`L\xE1mina ac\xFAstica de alta densidad ${l} mm`,material:"ACUSTICA",capa:"LAMINA_ACUSTICA",contorno:Ce,espesor:l}]:[],{id:"angulo",nombre:`\xC1ngulo de refuerzo ${ln.lado} \xD7 ${ln.lado} acero galvanizado ${ln.e} mm`,material:"ACERO",capa:"ACERO_ANGULO",contorno:Ie}],nt=Me=>{let N=new zt(...Me[0]);return Me.slice(1).forEach(u=>N.L(...u)),N.cerrar()};g&&Ue.push({id:"premarco",nombre:`Premarco ${g.nombre} (de obra, no se suministra)`,material:"ACERO",capa:"PREMARCO",deObra:!0,sinBorde:!0,islasAire:!0,contorno:nt(g.po.exterior),islas:g.po.huecos.map(nt)});let at=Math.atan2(_-x,Be),B=new zt(d,0).L(p,0).L(p,20).L(2*m-(m+f*Math.cos(O)),x+f*Math.sin(O)).A(m,x,f,Math.PI-L,!0).L(p,_).L(m+Be,_).A(m,x,f,Math.PI-at,!0).L(d,_).L(d,x+f*Math.sin(L)).A(m,x,f,O,!0).L(d,20).cerrar(),be=Me=>new zt(d,_).L(d,S-ot.y1).S(z).L(d,Me).L(d+Y,Me).L(d+Y,S+ot.y1).S(ne).L(d+Y,_).cerrar(),Ve=[be(t),wa(be(t-1),m,!0),Ai(p-6,t-1,n-re,t),new zt(n-re+xe,t-pe).L(n-pe,t-pe).L(n-pe,t-re+xe).L(n-2*pe,t-re+xe).L(n-2*pe,t-2*pe).L(n-re+xe,t-2*pe).cerrar(),Ai(n-1,t-30,n,t-re),Ai(9,t-40.5,9.5,t),Ai(0,t-40.5,9,t-40),...g?[Ai(0,0,M,C)]:[]],ke={sup:lc(s),int:lc(r),ext:lc(a)},me=t+ke.sup;if(ke.sup||ke.int||ke.ext){let Me=[];for(let v of[...Ue.filter(T=>!T.sinBorde).flatMap(T=>[T.contorno,...T.islas||[]]),B,...Ve])for(let T of v)Me.push(Pu(T),Lu(T));let N=(v,T,E,k)=>[...new Set(Me.filter(F=>Math.abs(F[v]-T)<1e-9).map(F=>F[1-v]).filter(F=>F>E+1e-9&&F<k-1e-9))].sort((F,U)=>F-U),u=[];if(ke.sup){let v=new zt(0,t);N(1,t,0,n).forEach(T=>v.L(T,t)),u.push({id:"recSup",nombre:`Recrecido superior \xB7 taco EPS grafitado ${ke.sup} mm`,material:"NEOPOR",capa:"EPS_RECRECIDO",recrecido:"sup",espesor:ke.sup,contorno:v.L(n,t).L(n,me).L(0,me).cerrar()})}let h=v=>{let T=N(0,v,0,me);return ke.sup&&!T.includes(t)&&T.push(t),T.sort((E,k)=>E-k)};if(ke.int){let v=new zt(-ke.int,0).L(0,0);h(0).forEach(T=>v.L(0,T)),u.push({id:"recInt",nombre:`Recrecido interior \xB7 taco EPS grafitado ${ke.int} mm`,material:"NEOPOR",capa:"EPS_RECRECIDO",recrecido:"int",espesor:ke.int,contorno:v.L(0,me).L(-ke.int,me).cerrar()})}if(ke.ext){let v=new zt(n,0).L(n+ke.ext,0).L(n+ke.ext,me).L(n,me);h(n).reverse().forEach(T=>v.L(n,T)),u.push({id:"recExt",nombre:`Recrecido exterior \xB7 taco EPS grafitado ${ke.ext} mm`,material:"NEOPOR",capa:"EPS_RECRECIDO",recrecido:"ext",espesor:ke.ext,contorno:v.cerrar()})}Ue.push(...u)}let gt={x0:ke.int?-ke.int:0,x1:n+ke.ext,y0:0,y1:me,ancho:n+ke.int+ke.ext,alto:me};return{P:n,L:e,H:t,a:d,b:p,rollo:{cx:m,cy:x,r:f,D:2*f},piezas:Ue,testero:Je,abertura:{x0:d,x1:p},aire:{camara:B,holguras:Ve},lamina:{espesor:l,desarrollo:oe,yMax:l?Se:0},rec:ke,envolvente:gt,catalogo:Nu({P:n,L:e,H:t}),premarco:g?{id:g.id,nombre:g.nombre,D:g.po.D,H:g.po.H,xP:M,yP:C}:null}}function bn(n,e=.5){let t=[];for(let i of n){if(i.t==="L"){t.push([i.x0,i.y0]);continue}let s=Ra(i),r=Math.max(2,Math.ceil(Math.abs(s)*i.r/e));for(let a=0;a<r;a++){let o=i.a0+s*a/r;t.push([i.cx+i.r*Math.cos(o),i.cy+i.r*Math.sin(o)])}}return t}function fc(n){let e=0;for(let t=0;t<n.length;t++){let[i,s]=n[t],[r,a]=n[(t+1)%n.length];e+=i*a-r*s}return e/2}function Ia(n,e=.2){return Math.abs(fc(bn(n.contorno,e)))}var pc=[12.5,15],mc=[1,2],Pa={estandar:{nombre:"Placa de yeso laminado est\xE1ndar (tipo A)",corto:"est\xE1ndar",lambda:.25,masa:{12.5:8.6,15:10.5}},acustica:{nombre:"Placa de yeso ac\xFAstica de alta densidad",corto:"ac\xFAstica alta densidad",lambda:.27,masa:{12.5:12.8,15:15.5}}},um=n=>String(n).replace(".",",");function Ji(n,e={}){if(!n||!n.pyl)return null;let t={...Pa};for(let[c,l]of Object.entries(e||{}))t[c]={...t[c]||{},...l,masa:{...(t[c]||{}).masa||{},...(l||{}).masa||{}}};let i=t[n.pylTipo]?n.pylTipo:"estandar",s=t[i],r=pc.includes(Number(n.pylEspesor))?Number(n.pylEspesor):12.5,a=mc.includes(Number(n.pylCapas))?Number(n.pylCapas):1,o=(s.masa||{})[r]??0;return{tipo:i,capas:a,espesor:r,lambda:s.lambda,nombre:s.nombre,masa:a*o,masaPlaca:o,espesorTotal:a*r,texto:`${a===2?"2 \xD7 ":""}${um(r)} mm ${s.corto||s.nombre}`,clave:`${i}:${a}x${r}:${s.lambda}`}}var Du=[["EPS_PARED_INTERIOR",1,"CONTINUOUS"],["EPS_PARED_EXTERIOR",5,"CONTINUOUS"],["EPS_TAPA",3,"CONTINUOUS"],["OSB_INSERTO",30,"CONTINUOUS"],["ACERO_PERFIL_T",6,"CONTINUOUS"],["ACERO_ANGULO",6,"CONTINUOUS"],["PREMARCO",9,"CONTINUOUS"],["LAMINA_ACUSTICA",14,"CONTINUOUS"],["EPS_RECRECIDO",8,"CONTINUOUS"],["PYL_OBRA",8,"CONTINUOUS"],["EJE_ROLLO",4,"DASHED"],["COTAS",2,"CONTINUOUS"],["TEXTO",7,"CONTINUOUS"]],Nt=n=>(Math.abs(n)<1e-9?0:n).toFixed(4),Ou=n=>{let e=n*180/Math.PI%360;return e<0&&(e+=360),e},La=class{constructor(){this.e=[],this.min=[1/0,1/0],this.max=[-1/0,-1/0],this.ox=0}ext(e,t){this.min=[Math.min(this.min[0],e),Math.min(this.min[1],t)],this.max=[Math.max(this.max[0],e),Math.max(this.max[1],t)]}linea(e,t,i,s,r){t+=this.ox,s+=this.ox,this.ext(t,i),this.ext(s,r),this.e.push("0","LINE","8",e,"10",Nt(t),"20",Nt(i),"30","0.0","11",Nt(s),"21",Nt(r),"31","0.0")}arco(e,t,i,s,r,a){t+=this.ox,this.ext(t-s,i-s),this.ext(t+s,i+s),this.e.push("0","ARC","8",e,"10",Nt(t),"20",Nt(i),"30","0.0","40",Nt(s),"50",Ou(r).toFixed(6),"51",Ou(a).toFixed(6))}circulo(e,t,i,s){t+=this.ox,this.ext(t-s,i-s),this.ext(t+s,i+s),this.e.push("0","CIRCLE","8",e,"10",Nt(t),"20",Nt(i),"30","0.0","40",Nt(s))}texto(e,t,i,s,r,a=!1,o=0){t+=this.ox,this.ext(t,i);let c=["0","TEXT","8",e,"10",Nt(t),"20",Nt(i),"30","0.0","40",Nt(s),"1",r];o&&c.push("50",o.toFixed(3)),a&&c.push("72","1","11",Nt(t),"21",Nt(i),"31","0.0"),this.e.push(...c)}contorno(e,t){for(let i of t)i.t==="L"?this.linea(e,i.x0,i.y0,i.x1,i.y1):Ra(i)>0?this.arco(e,i.cx,i.cy,i.r,i.a0,i.a1):this.arco(e,i.cx,i.cy,i.r,i.a1,i.a0)}cota(e,t,i,s,r,a=3.5){let o="COTAS";if(r==="h"){let l=i,[d,p]=e,[f,m]=t;this.linea(o,d,p,d,l+Math.sign(l-p)*2),this.linea(o,f,m,f,l+Math.sign(l-m)*2),this.linea(o,d,l,f,l),this.linea(o,d-2/2,l-2/2,d+2/2,l+2/2),this.linea(o,f-2/2,l-2/2,f+2/2,l+2/2),this.texto(o,(d+f)/2,l+1.5,a,s,!0)}else{let l=i,[d,p]=e,[f,m]=t;this.linea(o,d,p,l+Math.sign(l-d)*2,p),this.linea(o,f,m,l+Math.sign(l-f)*2,m),this.linea(o,l,p,l,m),this.linea(o,l-2/2,p-2/2,l+2/2,p+2/2),this.linea(o,l-2/2,m-2/2,l+2/2,m+2/2),this.texto(o,l-1.5,(p+m)/2,a,s,!0,90)}}documento(){let t=this.min.map(a=>a-5),i=this.max.map(a=>a+5),s=["0","SECTION","2","HEADER","9","$ACADVER","1","AC1009","9","$DWGCODEPAGE","3","ANSI_1252","9","$INSBASE","10","0.0","20","0.0","30","0.0","9","$EXTMIN","10",Nt(t[0]),"20",Nt(t[1]),"30","0.0","9","$EXTMAX","10",Nt(i[0]),"20",Nt(i[1]),"30","0.0","9","$LIMMIN","10",Nt(t[0]),"20",Nt(t[1]),"9","$LIMMAX","10",Nt(i[0]),"20",Nt(i[1]),"9","$LTSCALE","40","5.0","0","ENDSEC"],r=["0","SECTION","2","TABLES","0","TABLE","2","LTYPE","70","2","0","LTYPE","2","CONTINUOUS","70","0","3","Solid line","72","65","73","0","40","0.0","0","LTYPE","2","DASHED","70","0","3","__ __ __","72","65","73","2","40","0.75","49","0.5","49","-0.25","0","ENDTAB","0","TABLE","2","LAYER","70",String(Du.length+1),"0","LAYER","2","0","70","0","62","7","6","CONTINUOUS",...Du.flatMap(([a,o,c])=>["0","LAYER","2",a,"70","0","62",String(o),"6",c]),"0","ENDTAB","0","TABLE","2","STYLE","70","1","0","STYLE","2","STANDARD","70","0","40","0.0","41","1.0","50","0.0","71","0","42","2.5","3","txt","4","","0","ENDTAB","0","ENDSEC"];return[...s,...r,"0","SECTION","2","ENTITIES",...this.e,"0","ENDSEC","0","EOF"].join(`\r
`)+`\r
`}};function Uu(n){let e=new Uint8Array(n.length);for(let t=0;t<n.length;t++){let i=n.charCodeAt(t);e[t]=i<256?i:63}return e}function Fu(n,e,t={}){let i=new La;return Bu(i,n,e,t),i.documento()}function gc(n,e={}){let t=new La,i=0;for(let{sec:s,cfg:r,titulo:a}of n){let o=s.envolvente||{x0:0,x1:s.P};t.ox=i+20-o.x0,Bu(t,s,r,{...e,titulo:a}),i+=o.x1-o.x0+20+330}return t.documento()}function Bu(n,e,t,{cotas:i=!0,pyl:s=!0,titulo:r=""}={}){for(let _ of e.piezas){n.contorno(_.capa,_.contorno);for(let g of _.islas||[])n.contorno(_.capa,g)}let a=s?Ji(t,t.catalogoPlacas):null,o=e.envolvente||{x0:0,x1:e.P,y1:e.H},c=e.rec||{},l=o.y1;if(a){for(let _=0;_<a.capas;_++){let g=o.x0-_*a.espesor,M=o.x0-(_+1)*a.espesor;n.linea("PYL_OBRA",g,0,M,0),n.linea("PYL_OBRA",M,0,M,l),n.linea("PYL_OBRA",M,l,g,l)}n.texto("TEXTO",o.x0-a.espesorTotal/2,l/2,3,`PYL ${a.texto} (obra, solo c\xE1lculo)`,!0,90)}let{cx:d,cy:p,r:f}=e.rollo;if(n.circulo("EJE_ROLLO",d,p,f),n.linea("EJE_ROLLO",d-6,p,d+6,p),n.linea("EJE_ROLLO",d,p-6,d,p+6),n.texto("TEXTO",d,p-14,4,`\xD8 c\xE1mara rollo ${Bn(2*f)}`,!0),i){let{P:_,H:g,L:M}=e;n.cota([0,0],[_,0],-22,`${Bn(_)}`,"h"),n.cota([o.x1,0],[o.x1,g],o.x1+22,`${Bn(g)}`,"v"),(c.sup||c.int||c.ext)&&(n.cota([o.x0,0],[o.x1,0],-34,`total ${Bn(o.x1-o.x0)}`,"h"),n.cota([o.x1,0],[o.x1,l],o.x1+36,`total ${Bn(l)}`,"v"),c.sup&&n.cota([o.x1,g],[o.x1,l],o.x1+22,`${Bn(c.sup)}`,"v",3)),n.cota([0,p],[M,p],p+16,`${Bn(M)}`,"h",3),n.cota([_-15,p],[_,p],p+16,"15","h",3),n.cota([e.a,0],[e.b,0],-10,`abertura ${Bn(e.b-e.a)}`,"h",3)}n.texto("TEXTO",o.x0+2,l+10,5,"INTERIOR"),n.texto("TEXTO",o.x1-28,l+10,5,"EXTERIOR");let m=t.ancho+t.apoyoIzq+t.apoyoDer,x=[`AISLANTECH - Caj\xF3n t\xFAnel a medida - SECCI\xD3N TRANSVERSAL${r?" - "+r:""}`,`Profundidad ${e.P} mm \xB7 Pared interior ${e.L} mm \xB7 Altura ${e.H} mm \xB7 \xD8 c\xE1mara ${Bn(2*f)} mm`,`Longitud ${m} mm (hueco ${t.ancho} + apoyos ${t.apoyoIzq} / ${t.apoyoDer}) \xB7 Testeros OSB ${t.testero} mm`,`${t.referencia?"Ref.: "+t.referencia+" \xB7 ":""}Unidades: mm \xB7 Escala 1:1 \xB7 ${t.fecha||""}`];(c.sup||c.int||c.ext)&&x.splice(3,0,`Recrecidos EPS grafitado: superior ${c.sup||0} \xB7 interior ${c.int||0} \xB7 exterior ${c.ext||0} mm \xB7 secci\xF3n total ${Bn(o.x1-o.x0)} \xD7 ${Bn(l)} mm`),e.lamina&&e.lamina.espesor&&x.splice(3,0,`L\xE1mina ac\xFAstica de alta densidad ${e.lamina.espesor} mm en la cara de la pared interior (lado del rollo)`),e.catalogo||x.push("CONFIGURACI\xD3N PERSONALIZADA - pendiente de revisi\xF3n t\xE9cnica");let S=c.sup||c.int||c.ext?-46:-40;x.forEach((_,g)=>n.texto("TEXTO",o.x0,S-g*7,4,_))}function Bn(n){return Number.isInteger(n)?String(n):n.toFixed(1).replace(".",",")}var dm="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz_$";function tn(){let n=new Uint8Array(16);globalThis.crypto.getRandomValues(n),n[6]=n[6]&15|64,n[8]=n[8]&63|128;let e=0n;for(let i of n)e=e<<8n|BigInt(i);let t="";for(let i=0;i<22;i++)t=dm[Number(e&63n)]+t,e>>=6n;return t}function Ut(n){if(n==null)return"$";let e="";for(let t of String(n)){let i=t.codePointAt(0);t==="'"?e+="''":t==="\\"?e+="\\\\":i>=32&&i<=126?e+=t:i<=65535?e+="\\X2\\"+i.toString(16).toUpperCase().padStart(4,"0")+"\\X0\\":e+="\\X4\\"+i.toString(16).toUpperCase().padStart(8,"0")+"\\X0\\"}return`'${e}'`}function St(n){if(!Number.isFinite(n))throw new Error("IFC: n\xFAmero no v\xE1lido");let e=(Math.abs(n)<1e-9?0:n).toPrecision(12).replace(/0+$/,"").replace(/\.$/,".");return!e.includes(".")&&!e.includes("e")&&(e+="."),e.replace("e","E").replace(/\.E/,".E")}var _c=class{constructor(){this.l=[]}add(e){return this.l.push(e),`#${this.l.length}`}texto(e){return["ISO-10303-21;","HEADER;",...e,"ENDSEC;","DATA;",...this.l.map((t,i)=>`#${i+1}=${t};`),"ENDSEC;","END-ISO-10303-21;",""].join(`
`)}},fm={EPS:[.894,.906,.918],OSB:[.788,.635,.153],ACERO:[.663,.702,.741],ACUSTICA:[.365,.251,.216],NEOPOR:[.655,.678,.706]},pm={EPS:".INSULATION.",OSB:".USERDEFINED.",ACERO:".USERDEFINED.",ACUSTICA:".USERDEFINED.",NEOPOR:".INSULATION."},mm={EPS:"$",OSB:"'Tablero OSB'",ACERO:"'Pieza de acero galvanizado'",ACUSTICA:"'L\xE1mina ac\xFAstica'",NEOPOR:"'Recrecido'"};function zu(n,e={}){let t=new _c,i=e.lambdaFijos||{OSB:.13,ACERO:50},s=e.fecha||new Date,r=Math.floor(s.getTime()/1e3),a=(ve,B,be)=>t.add(`IFCCARTESIANPOINT((${St(ve)},${St(B)},${St(be)}))`),o=(ve,B)=>t.add(`IFCCARTESIANPOINT((${St(ve)},${St(B)}))`),c=(ve,B,be)=>t.add(`IFCDIRECTION((${St(ve)},${St(B)},${St(be)}))`),l=a(0,0,0),d=c(0,0,1),p=c(1,0,0),f=c(0,-1,0),m=(ve=l,B="$",be="$")=>t.add(`IFCAXIS2PLACEMENT3D(${ve},${B},${be})`),x=t.add("IFCORGANIZATION($,'AISLANTECH',$,$,$)"),S=t.add(`IFCPERSON($,${Ut("Presupuestador web")},$,$,$,$,$,$)`),_=t.add(`IFCPERSONANDORGANIZATION(${S},${x},$)`),g=t.add(`IFCAPPLICATION(${x},'2',${Ut("Presupuestador caj\xF3n t\xFAnel AISLANTECH")},'aislantech-cajon')`),M=t.add(`IFCOWNERHISTORY(${_},${g},$,.ADDED.,${r},$,$,${r})`),C=t.add("IFCSIUNIT(*,.LENGTHUNIT.,.MILLI.,.METRE.)"),w=t.add("IFCSIUNIT(*,.AREAUNIT.,$,.SQUARE_METRE.)"),P=t.add("IFCSIUNIT(*,.VOLUMEUNIT.,$,.CUBIC_METRE.)"),I=t.add("IFCSIUNIT(*,.PLANEANGLEUNIT.,$,.RADIAN.)"),y=t.add("IFCSIUNIT(*,.MASSUNIT.,.KILO.,.GRAM.)"),b=t.add("IFCSIUNIT(*,.THERMODYNAMICTEMPERATUREUNIT.,$,.DEGREE_CELSIUS.)"),O=t.add("IFCSIUNIT(*,.POWERUNIT.,$,.WATT.)"),L=t.add("IFCSIUNIT(*,.LENGTHUNIT.,$,.METRE.)"),G=t.add("IFCSIUNIT(*,.THERMODYNAMICTEMPERATUREUNIT.,$,.KELVIN.)"),$=(ve,B)=>t.add(`IFCDERIVEDUNITELEMENT(${ve},${B})`),J=t.add(`IFCDERIVEDUNIT((${$(O,1)},${$(L,-1)},${$(G,-1)}),.THERMALCONDUCTANCEUNIT.,$)`),z=t.add(`IFCDERIVEDUNIT((${$(O,1)},${$(L,-2)},${$(G,-1)}),.THERMALTRANSMITTANCEUNIT.,$)`),Y=t.add("IFCSIUNIT(*,.PRESSUREUNIT.,$,.PASCAL.)"),K=t.add("IFCSIUNIT(*,.TIMEUNIT.,$,.SECOND.)"),j=t.add(`IFCDERIVEDUNIT((${$(L,1)},${$(K,-1)}),.LINEARVELOCITYUNIT.,$)`),de=t.add("IFCMONETARYUNIT('EUR')"),ne=t.add(`IFCUNITASSIGNMENT((${[C,w,P,I,y,b,J,z,Y,K,j,de].join(",")}))`),ae=t.add(`IFCGEOMETRICREPRESENTATIONCONTEXT($,'Model',3,1.E-05,${m()},$)`),ue=t.add(`IFCGEOMETRICREPRESENTATIONSUBCONTEXT('Body','Model',*,*,*,*,${ae},$,.MODEL_VIEW.,$)`),Ce=t.add(`IFCPROJECT('${tn()}',${M},${Ut(e.nombreProyecto||"Presupuesto caj\xF3n t\xFAnel")},${Ut("Generado por el presupuestador de caj\xF3n t\xFAnel a medida de AISLANTECH")},$,$,$,(${ae}),${ne})`),Oe=t.add(`IFCLOCALPLACEMENT($,${m()})`),oe=t.add(`IFCSITE('${tn()}',${M},'Emplazamiento',$,$,${Oe},$,$,.ELEMENT.,$,$,$,$,$)`),Se=t.add(`IFCLOCALPLACEMENT(${Oe},${m()})`),Ae=t.add(`IFCBUILDING('${tn()}',${M},'Edificio',$,$,${Se},$,$,.ELEMENT.,$,$,$)`),$e=t.add(`IFCLOCALPLACEMENT(${Se},${m()})`),_e=t.add(`IFCBUILDINGSTOREY('${tn()}',${M},'Planta',$,$,${$e},$,$,.ELEMENT.,0.)`);t.add(`IFCRELAGGREGATES('${tn()}',${M},$,$,${Ce},(${oe}))`),t.add(`IFCRELAGGREGATES('${tn()}',${M},$,$,${oe},(${Ae}))`),t.add(`IFCRELAGGREGATES('${tn()}',${M},$,$,${Ae},(${_e}))`);let Ne=new Map,ut=new Map,Be=(ve,B,be,Ve,ke)=>{let me=`${ve}|${B}|${be}`;if(Ne.has(me))return Ne.get(me);let gt=t.add(`IFCMATERIAL(${Ut(B)},$,${Ut(Ve)})`),Me=[`IFCPROPERTYSINGLEVALUE('ThermalConductivity',$,IFCTHERMALCONDUCTIVITYMEASURE(${St(be)}),$)`].map(u=>t.add(u));t.add(`IFCMATERIALPROPERTIES('Pset_MaterialThermal',$,(${Me.join(",")}),${gt})`),ke&&t.add(`IFCMATERIALPROPERTIES('Pset_MaterialCommon',$,(${t.add(`IFCPROPERTYSINGLEVALUE('MassDensity',$,IFCMASSDENSITYMEASURE(${St(ke)}),$)`)}),${gt})`);let N={m:gt,piezas:[],clave:ve};return Ne.set(me,N),N},qe=ve=>{if(ut.has(ve))return ut.get(ve);let[B,be,Ve]=fm[ve]||[.7,.7,.7],ke=t.add(`IFCSURFACESTYLE(${Ut(ve)},.BOTH.,(${t.add(`IFCSURFACESTYLESHADING(${t.add(`IFCCOLOURRGB($,${St(B)},${St(be)},${St(Ve)})`)},0.)`)}))`);return ut.set(ve,ke),ke},et=ve=>{let be=bn(ve,.5).map(([Ve,ke])=>o(Ve,ke));return be.push(be[0]),t.add(`IFCPOLYLINE((${be.join(",")}))`)},re=(ve,B,be,Ve)=>t.add(`IFCPOLYLINE((${[o(ve,B),o(be,B),o(be,Ve),o(ve,Ve),o(ve,B)].join(",")}))`),pe=(ve,B,be)=>t.add(`IFCEXTRUDEDAREASOLID(${ve},${m(a(0,be,0),f,p)},${c(0,0,1)},${St(be-B)})`),xe=(ve,B,be)=>B&&B.length?t.add(`IFCARBITRARYPROFILEDEFWITHVOIDS(.AREA.,${Ut(be)},${et(ve)},(${B.map(et).join(",")}))`):t.add(`IFCARBITRARYCLOSEDPROFILEDEF(.AREA.,${Ut(be)},${et(ve)})`),Ie=(ve,B)=>{for(let be of ve)t.add(`IFCSTYLEDITEM(${be},(${qe(B)}),$)`);return t.add(`IFCPRODUCTDEFINITIONSHAPE($,$,(${t.add(`IFCSHAPEREPRESENTATION(${ue},'Body','SweptSolid',(${ve.join(",")}))`)}))`)},le=(ve,B,be)=>t.add(`IFCPROPERTYSINGLEVALUE(${Ut(ve)},${be?Ut(be):"$"},${B},$)`),Je=(ve,B,be)=>{let Ve=t.add(`IFCPROPERTYSET('${tn()}',${M},${Ut(ve)},$,(${be.join(",")}))`);t.add(`IFCRELDEFINESBYPROPERTIES('${tn()}',${M},$,$,(${B.join(",")}),${Ve})`)},Ue=[],nt=0;n.forEach((ve,B)=>{let{sec:be,cfg:Ve,pre:ke,termico:me}=ve,gt=Ve.ancho+Ve.apoyoIzq+Ve.apoyoDer,Me=Ve.testero,N=0,u=gt,h=["Caj\xF3n t\xFAnel",ve.titulo,Ve.referencia].filter(Boolean).join(" \xB7 "),v=t.add(`IFCLOCALPLACEMENT(${$e},${m(a(nt,0,0))})`),T=be.envolvente||{x0:0,x1:be.P,y1:be.H},E=be.rec||{},k=!!(E.sup||E.int||E.ext);nt+=T.x1-T.x0+600;let F=`P ${be.P} \xD7 H ${be.H} \xD7 L ${gt} mm \xB7 pared interior ${be.L} mm \xB7 \xD8 c\xE1mara ${+be.rollo.D.toFixed(1)} mm${k?` \xB7 recrecidos sup. ${E.sup||0} / int. ${E.int||0} / ext. ${E.ext||0} mm (total ${T.x1-T.x0} \xD7 ${T.y1})`:""}`,U=t.add(`IFCELEMENTASSEMBLY('${tn()}',${M},${Ut(h)},${Ut(F)},${Ut("Caj\xF3n t\xFAnel de persiana")},${v},$,${Ut(Ve.referencia||null)},.FACTORY.,.USERDEFINED.)`);Ue.push(U);let D=[],ee=(he,Ge,st,yt,Rt=null)=>{let It=t.add(`IFCLOCALPLACEMENT(${v},${m()})`),Tt=t.add(`IFCBUILDINGELEMENTPART('${tn()}',${M},${Ut(he)},${Ut(Rt)},${mm[Ge]},${It},${Ie(yt,Ge)},$,${pm[Ge]})`);return D.push(Tt),st.piezas.push(Tt),Tt},A=ve.lamina||{};for(let he of be.piezas){let Ge=Ca.includes(he.id),st=[pe(xe(he.contorno,he.islas,he.nombre),Ge?N+Me:N,Ge?u-Me:u)],yt;if(he.material==="EPS")yt=Be("EPS",ve.matEPS.nombre,ve.matEPS.lambda,"Aislamiento",ve.matEPS.densidad);else if(he.material==="NEOPOR"){let Rt=ve.matRec||ve.matEPS;yt=Be("NEOPOR",Rt.nombre,Rt.lambda,"Aislamiento",Rt.densidad)}else he.material==="OSB"?yt=Be("OSB","Tablero OSB",i.OSB,"Madera"):he.material==="ACUSTICA"?yt=Be("ACUSTICA",`${A.nombre||"L\xE1mina ac\xFAstica de alta densidad"} (\u03BB provisional)`,A.lambda??.25,"Ac\xFAstico"):yt=Be("ACERO","Acero galvanizado",i.ACERO,"Acero",7850);if(he.id==="angulo"){let{lado:Rt,e:It}=ln,Tt=be.P,mn=be.H,Mn=(Un,Wi,ys,Ma)=>t.add(`IFCEXTRUDEDAREASOLID(${t.add(`IFCARBITRARYCLOSEDPROFILEDEF(.AREA.,$,${re(Un,Wi,ys,Ma)})`)},${m()},${d},${St(mn)})`);st.push(Mn(Tt,N,Tt+It,N+Rt),Mn(Tt-Rt,N-It,Tt+It,N),Mn(Tt,u-Rt,Tt+It,u),Mn(Tt-Rt,u,Tt+It,u+It))}ee(he.nombre,he.material,yt,st,he.alojamiento?"Geometr\xEDa del alojamiento del perfil; la chapa de 0,5 mm va plegada dentro":null)}let V=Be("OSB","Tablero OSB",i.OSB,"Madera"),H=()=>t.add(`IFCARBITRARYCLOSEDPROFILEDEF(.AREA.,'Testero',${et(be.testero)})`);ee(`Testero izquierdo OSB ${Me} mm`,"OSB",V,[pe(H(),N,N+Me)]),ee(`Testero derecho OSB ${Me} mm`,"OSB",V,[pe(H(),u-Me,u)]),t.add(`IFCRELAGGREGATES('${tn()}',${M},$,$,${U},(${D.join(",")}))`);let ie=he=>`IFCPOSITIVELENGTHMEASURE(${St(he)})`,te=he=>`IFCLABEL(${Ut(he)})`,ce=he=>`IFCTEXT(${Ut(he)})`,ge=[le("Fabricante",te("AISLANTECH")),le("Producto",te("Caj\xF3n t\xFAnel a medida")),le("Referencia",te(Ve.referencia||"\u2014")),le("TipoSeccion",te(be.catalogo?"Cat\xE1logo":"Personalizada (requiere revisi\xF3n t\xE9cnica)")),le("Profundidad",ie(be.P)),le("Altura",ie(be.H)),le("ParedInterior",ie(be.L),"Espesor m\xEDnimo de la pared interior frente al rollo"),le("ParedExterior",ie(15),"Espesor m\xEDnimo de la pared exterior frente al rollo"),le("Longitud",ie(gt)),le("AnchoHueco",ie(Ve.ancho)),le("ApoyoIzquierdo",ie(Ve.apoyoIzq)),le("ApoyoDerecho",ie(Ve.apoyoDer)),le("DiametroCamaraRollo",ie(be.rollo.D)),le("AberturaInferior",ie(be.b-be.a)),le("Testeros",te(`2 \xD7 OSB ${Me} mm`)),le("MaterialAislante",te(ve.matEPS.nombre)),le("LambdaAislante",`IFCTHERMALCONDUCTIVITYMEASURE(${St(ve.matEPS.lambda)})`),le("PerfilesT",te("2 \xD7 perfil T de acero galvanizado plegado 0,5 mm")),le("AnguloRefuerzo",te(`${ln.lado} \xD7 ${ln.lado} mm acero galvanizado ${ln.e} mm con pliegues de ${ln.pliegue} mm`)),le("LaminaAcustica",te(be.lamina&&be.lamina.espesor?`${A.nombre||"L\xE1mina ac\xFAstica de alta densidad"} ${be.lamina.espesor} mm (cara del rollo, pared interior)`:"Sin l\xE1mina")),le("Recrecidos",te(k?`${(ve.matRec||ve.matEPS).nombre}: superior ${E.sup||0} \xB7 interior ${E.int||0} \xB7 exterior ${E.ext||0} mm`:"Sin recrecidos"),"Tacos pegados al caj\xF3n en toda su longitud"),...k?[le("AnchoTotalSeccion",ie(T.x1-T.x0),"Profundidad con recrecidos"),le("AltoTotalSeccion",ie(T.y1),"Altura con recrecido superior")]:[],le("PlacaYesoEnCalculo",`IFCBOOLEAN(${ve.placa?".T.":".F."})`,"Placa de yeso de obra considerada solo en el c\xE1lculo; no se suministra"),...ve.placa?[le("PlacaYeso",te(`${ve.placa.texto} \xB7 ${ve.placa.masa} kg/m\xB2 \xB7 \u03BB ${ve.placa.lambda}`),"Obra; no forma parte del suministro")]:[],le("Cantidad",`IFCCOUNTMEASURE(${Math.max(1,Math.floor(Ve.cantidad||1))})`)];ke&&ge.push(le("PrecioUnitarioSinIVA",`IFCMONETARYMEASURE(${St(ke.unidad)})`,"Orientativo, sujeto a revisi\xF3n t\xE9cnica")),Je("Pset_AislantechCajonTunel",[U],ge);let ze=e.condiciones||{},fe=me?[le("ThermalTransmittance",`IFCTHERMALTRANSMITTANCEMEASURE(${St(+me.U.toFixed(3))})`,"Usb del caj\xF3n aislado (EN ISO 10077-2)"),le("L2D",`IFCREAL(${St(+me.L2D.toFixed(4))})`,"Coeficiente de acoplamiento t\xE9rmico 2D, W/(m\xB7K)"),le("fRsi",`IFCPOSITIVERATIOMEASURE(${St(+me.fRsi.toFixed(3))})`,`EN ISO 13788 \xB7 Rsi 0,25 \xB7 criterio \u2265 ${me.fRsiMin??ze.fRsiMin??.7}`),le("CumpleFRsi",`IFCBOOLEAN(${me.cumpleFRsi?".T.":".F."})`),le("TsiMin",`IFCTHERMODYNAMICTEMPERATUREMEASURE(${St(+me.tsiMin.toFixed(2))})`,`\u03B8i ${me.ti} \xB0C / \u03B8e ${me.te} \xB0C`),le("Metodo",ce(`Diferencias finitas 2D, n\xFAcleo Aislantherm ${me.version||e.nucleo||""}; caj\xF3n aislado, base y coronaci\xF3n adiab\xE1ticas`))]:[le("Estado",te("Sin calcular"),"Calcula la t\xE9rmica en el presupuestador antes de exportar")];Je("Pset_AislantechCajonTermico",[U],fe);let Ee=ve.persiana;if(Ee){let he=yt=>`IFCBOOLEAN(${yt?".T.":".F."})`,Ge=Ee.viento,st=[le("AltoHueco",ie(Ee.alto)),le("SistemaLama",te(Ee.sistema)),le("DiametroEje",ie(Ee.eje)),le("DiametroRollo",ie(+Ee.D.toFixed(1)),"Persiana subida, \u221A(eje\xB2 + k \xB7 alto); estimaci\xF3n"),le("RolloCabeEnCamara",he(Ee.cabe)),le("Estado",te({ok:"Cumple",panos:`Necesita ${Ge&&Ge.panos} pa\xF1os`,consultar:"Fuera de la tabla ensayada: consultar","no-cabe":"El rollo no cabe en la c\xE1mara"}[Ee.estado]))];Ge&&st.push(le("ZonaEolica",te(Ge.zona),"CTE DB-SE-AE, Anejo D, Figura D.1"),le("VelocidadBasica",`IFCLINEARVELOCITYMEASURE(${St(Ge.vb)})`),le("GradoAspereza",te(Ge.entorno)),le("AlturaReferencia",ie(Ge.altura*1e3),"Altura del hueco m\xE1s alto de la obra"),le("PresionViento",`IFCPRESSUREMEASURE(${St(Math.round(Ge.pa))})`,`p = \xBD\xB71,25\xB7vb\xB2\xB7ce\xB7Cp, Cp ${ve.cp??.18}`),le("ClaseVientoRequerida",te(Ge.clase||"< V2"),"UNE-EN 13659"),...Ge.fuera?[]:[le("AnchoMaximoPano",ie(Math.round(Ge.anchoMax))),le("NumeroPanos",`IFCCOUNTMEASURE(${Ge.panos})`)]),Ee.estado!=="ok"&&Ee.alternativa&&st.push(le("SistemaAlternativo",te(`${Ee.alternativa.sistema} \xB7 eje \xD8 ${Ee.alternativa.eje}`))),Je("Pset_AislantechPersiana",[U],st)}let Fe=ke&&ke.medidas;if(Fe){let he=[t.add(`IFCQUANTITYLENGTH('Longitud',$,$,${St(gt)},$)`),t.add(`IFCQUANTITYVOLUME('VolumenAislante',$,$,${St(Fe.volEPS)},$)`),t.add(`IFCQUANTITYAREA('SuperficieTesteros',$,$,${St(Fe.m2Testeros)},$)`),t.add(`IFCQUANTITYLENGTH('LongitudPerfilesT',$,$,${St(Fe.mlPerfiles*1e3)},$)`),t.add(`IFCQUANTITYLENGTH('LongitudAngulo',$,$,${St(Fe.mlAngulo*1e3)},$)`)];Fe.m2Lamina>0&&he.push(t.add(`IFCQUANTITYAREA('SuperficieLaminaAcustica',$,$,${St(Fe.m2Lamina)},$)`)),Fe.volRecrecido>0&&he.push(t.add(`IFCQUANTITYVOLUME('VolumenRecrecidos',$,$,${St(Fe.volRecrecido)},$)`));let Ge=t.add(`IFCELEMENTQUANTITY('${tn()}',${M},'Qto_AislantechCajonTunel',$,$,(${he.join(",")}))`);t.add(`IFCRELDEFINESBYPROPERTIES('${tn()}',${M},$,$,(${U}),${Ge})`)}}),t.add(`IFCRELCONTAINEDINSPATIALSTRUCTURE('${tn()}',${M},$,$,(${Ue.join(",")}),${_e})`);for(let{m:ve,piezas:B}of Ne.values())B.length&&t.add(`IFCRELASSOCIATESMATERIAL('${tn()}',${M},$,$,(${B.join(",")}),${ve})`);let at=s.toISOString().slice(0,19);return t.texto(["FILE_DESCRIPTION(('ViewDefinition [ReferenceView_V1.2]'),'2;1');",`FILE_NAME(${Ut(e.nombreArchivo||"cajon_tunel.ifc")},'${at}',(''),('AISLANTECH'),'Presupuestador cajon tunel','Presupuestador cajon tunel AISLANTECH','');`,"FILE_SCHEMA(('IFC4'));"])}var gm={densidadEPS:20,densidadOSB:600,pyl_kg_m2:8.6,densidadLamina:1600,A0:10,masaMinimaFiable:5},ku=n=>Math.max(0,n<=150?16.6*Math.log10(n)+5:36.5*Math.log10(n)-38.5);function Na(n,e,t={}){let i={...gm,...t},s=n.H,r=s-40,a=n.piezas.find(P=>P.id==="paredInt"),o=Ia(a)/s,c=n.rec&&n.rec.int||0,l=(i.densidadRecrecido??i.densidadEPS)*c/1e3,d=i.densidadEPS*o/1e3+l,p=e.pyl?i.masaPlaca??i.pyl_kg_m2:0,f=n.lamina&&n.lamina.espesor||0,m=i.densidadLamina*f/1e3,x=d+m+p,S=d+i.densidadOSB*9/1e3+p,_=(f&&n.lamina.yMax?n.lamina.yMax:r)/s,g=ku(x),M=ku(S),C=-10*Math.log10(_*10**(-g/10)+(1-_)*10**(-M/10)),w=s*(e.ancho+e.apoyoIzq+e.apoyoDer)/1e6;return{RA:C,rInf:g,rSup:M,mInf:x,mSup:S,S:w,Dne:C+10*Math.log10(i.A0/w),fiable:x>=i.masaMinimaFiable,lamina:f,pyl:!!e.pyl,mPyl:p,mRec:l}}var Vu="Valor orientativo, calculado por inferencia: ley de masa emp\xEDrica del DB-HR (RA = 16,6\xB7log m + 5) sobre la pared interior del caj\xF3n y normalizaci\xF3n a 10 m\xB2 para elementos peque\xF1os. No es un ensayo: no sustituye al Dn,e,w (C; Ctr) medido seg\xFAn UNE-EN ISO 10140-2 y UNE-EN ISO 717-1, ni sirve para justificar el DB-HR, que pide el Dn,e,Atr de ensayo. No tiene en cuenta rendijas, juntas, testeros, transmisiones por la obra ni la rigidez del EPS. En la pr\xE1ctica, la estanqueidad de las juntas suele decidir el aislamiento real.";function zn(n,e){return(n.materiales||[]).find(t=>t.id===e)||(n.materiales||[])[0]}function xc(n){return zn(n,(n.recrecido||{}).material||"eps_g")}function _m(n,e){let t=e.ancho+e.apoyoIzq+e.apoyoDer,i=e.testero,s={};for(let l of n.piezas)s[l.id]=Ia(l);let r=n.piezas.filter(l=>l.recrecido),a=Math.abs(fc(bn(n.testero,.2))),o=t-2*i,c=l=>l/1e9;return{longitud:t,volEPS:c(s.paredExt*t+(s.paredInt+s.tapa)*o),mlInserto:t/1e3,nPerfiles:n.piezas.some(l=>l.id==="perfilTInt")?2:1,mlPerfiles:(t+(n.piezas.some(l=>l.id==="perfilTInt")?o:0))/1e3,mlAngulo:(t+2*n.H)/1e3,m2Testeros:2*a/1e6,volRecrecido:c(r.reduce((l,d)=>l+s[d.id],0)*t),mlRecrecido:r.length*t/1e3,m2Lamina:n.lamina&&n.lamina.espesor?n.lamina.desarrollo*o/1e6:0,areaSeccion:{...s,testero:a}}}function Da(n,e,t){let i=_m(n,e),s=zn(t,e.material),r=Math.max(1,Math.floor(e.cantidad||1)),a=[],o=(f,m,x,S)=>a.push({concepto:f,cant:m,ud:x,precio:S,importe:m*S});if(o(`${s.nombre} (paredes y tapa)`,i.volEPS,"m\xB3",s.precio_m3??t.eps_m3),o("Inserto OSB 9 \xD7 40 mm",i.mlInserto,"m",t.osbInserto_ml),o(`Perfiles T acero galvanizado 0,5 mm (${i.nPerfiles} ud${i.nPerfiles>1?"s":""}.)`,i.mlPerfiles,"m",t.perfilT_ml??t.pvcPerfil_ml),o(`\xC1ngulo de refuerzo ${ln.lado} \xD7 ${ln.lado} acero galvanizado`,i.mlAngulo,"m",t.angulo_ml??0),o(`Testeros OSB ${e.testero} mm (2 uds.)`,i.m2Testeros,"m\xB2",t.testero_m2[e.testero]),o("Corte CNC y montaje",i.longitud/1e3,"m",t.manoObra_ml),o("Preparaci\xF3n de pedido",1,"ud",t.fijoUnidad),i.m2Lamina>0){let f=t.laminaAcustica||{},m=n.lamina.espesor;o(`${f.nombre||"L\xE1mina ac\xFAstica de alta densidad"} ${m} mm`,i.m2Lamina,"m\xB2",(f.precio_m2||{})[m]??0)}if(i.volRecrecido>0){let f=xc(t),m=n.rec,x=[m.sup&&`sup. ${m.sup}`,m.int&&`int. ${m.int}`,m.ext&&`ext. ${m.ext}`].filter(Boolean).join(" \xB7 ");o(`Recrecidos ${f.nombre} (${x} mm)`,i.volRecrecido,"m\xB3",f.precio_m3??t.eps_m3),o("Corte y pegado de recrecidos",i.mlRecrecido,"m",t.recrecido_ml??0)}let c=a.reduce((f,m)=>f+m.importe,0),l=!n.catalogo&&t.recargoPersonalizada>0?t.recargoPersonalizada:0,d=Ms(c*t.coeficienteVenta*(1+l)),p=Ms(d*r);return{medidas:i,lineas:a,coste:c,recargo:l,unidad:d,cantidad:r,base:p,moneda:t.moneda}}function Gu(n,e){let t=a=>typeof a=="number"&&Number.isFinite(a)?a:void 0,i={eps_g:t(e.eps_g_m3),eps:t(e.eps_m3)};n.materiales=(n.materiales||[]).map(a=>i[a.id]!==void 0?{...a,precio_m3:i[a.id]}:a);for(let a of["osbInserto_ml","perfilT_ml","angulo_ml","manoObra_ml","fijoUnidad","recrecido_ml","coeficienteVenta","recargoPersonalizada","portesPedido"])t(e[a])!==void 0&&(n[a]=e[a]);n.testero_m2={...n.testero_m2,...t(e.testero15_m2)!==void 0?{15:e.testero15_m2}:{},...t(e.testero9_m2)!==void 0?{9:e.testero9_m2}:{}};let s=n.laminaAcustica||(n.laminaAcustica={precio_m2:{}}),r={};for(let a of[3,4,5])t(e[`lamina${a}_m2`])!==void 0&&(r[a]=e[`lamina${a}_m2`]);return s.precio_m2={...s.precio_m2||{},...r},n}function Hu(n,e,t){let i=!n.length||t==="taller"?0:e.portesPedido??0,s=Ms(n.reduce((r,a)=>r+a,0));return{subtotal:s,portes:i,...Oa([s,i],e)}}function Oa(n,e){let t=Ms(n.reduce((s,r)=>s+r,0)),i=Ms(t*e.iva);return{base:t,iva:i,total:Ms(t+i)}}var Ms=n=>Math.round(n*100)/100;function yc(n,e){let t=[],i=(o,c,l,d)=>{(!Number.isFinite(o)||o<l||o>d)&&t.push(`${c}: entre ${l} y ${d} mm`)};i(n.ancho,"Ancho del hueco",e.anchoMin,e.anchoMax),i(n.apoyoIzq,"Apoyo izquierdo",e.apoyoMin,e.apoyoMax),i(n.apoyoDer,"Apoyo derecho",e.apoyoMin,e.apoyoMax);let s=n.ancho+n.apoyoIzq+n.apoyoDer;Number.isFinite(s)&&s>e.longitudMax&&t.push(`Longitud total ${s} mm: supera el m\xE1ximo de fabricaci\xF3n (${e.longitudMax} mm)`);let r=e.recrecidoMin??Ti.min,a=e.recrecidoMax??Ti.max;for(let[o,c]of[["recSup","Recrecido superior"],["recInt","Recrecido interior"],["recExt","Recrecido exterior"]]){let l=n[o]??0;l===0||Number.isFinite(l)&&l>=r&&l<=a||t.push(`${c}: 0 (sin recrecido) o entre ${r} y ${a} mm`)}return n.personalizada?t.push(...uc(n)):Zi(n.P,n.L)||t.push(`Profundidad ${n.P} mm con pared interior ${n.L} mm: combinaci\xF3n no disponible en cat\xE1logo`),t.push(...cc(n)),n.cantidad>=1&&n.cantidad<=e.cantidadMax||t.push(`Cantidad: entre 1 y ${e.cantidadMax}`),t}var xm={EPS:"#e4e7ea",OSB:"#d8b43a",ACERO:"#6f7b86",ACUSTICA:"#5d4037",NEOPOR:"#b0b6bd"},Ri=n=>(Number.isInteger(n)?n:+n.toFixed(1)).toString().replace(".",",");function Ua(n,e,t){let i=Ji(e,t),s=i?i.espesorTotal:0,{P:r,H:a}=n,o=n.envolvente||{x0:0,x1:r,y1:a},c=n.rec||{},l=!!(c.sup||c.int||c.ext),d=42,p=i?s+2:0,f=l?22:0,m=o.y1,x=[o.x0-d-p,-d,o.x1-o.x0+2*d+p+f,m+2*d+8+f],S=y=>m-y,_=y=>"M"+bn(y,.4).map(([b,O])=>`${b.toFixed(2)},${S(O).toFixed(2)}`).join("L")+"Z",g=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x.join(" ")}" class="svg-seccion" role="img" aria-label="Secci\xF3n transversal del caj\xF3n">`;if(g+='<defs><pattern id="tramaPyl" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="4" stroke="#bbb" stroke-width="1"/></pattern></defs>',i)for(let y=0;y<i.capas;y++)g+=`<rect x="${o.x0-(y+1)*i.espesor}" y="0" width="${i.espesor}" height="${m}" fill="url(#tramaPyl)" stroke="#999" stroke-width=".5"><title>Placa de yeso ${i.texto} (obra; solo c\xE1lculo, no se suministra)</title></rect>`;let{cx:M,cy:C,r:w}=n.rollo;for(let y of n.piezas){g+=`<path d="${_(y.contorno)}" fill="${xm[y.material]}" stroke="#333" stroke-width=".45"><title>${y.nombre} (${y.material})</title></path>`;for(let b of y.islas||[])g+=`<path d="${_(b)}" fill="none" stroke="#333" stroke-width=".3"/>`}g+=`<circle cx="${M}" cy="${S(C)}" r="${w}" fill="none" stroke="#1976d2" stroke-width=".5" stroke-dasharray="4 2"/>`,g+=`<text x="${M}" y="${S(C)+4}" class="t-diam" text-anchor="middle">\xD8 ${Ri(2*w)}</text>`;let P=(y,b,O,L)=>`<g class="cota"><line x1="${y}" y1="${O}" x2="${b}" y2="${O}"/><line x1="${y}" y1="${O-4}" x2="${y}" y2="${O+4}"/><line x1="${b}" y1="${O-4}" x2="${b}" y2="${O+4}"/><text x="${(y+b)/2}" y="${O-3}" text-anchor="middle">${L}</text></g>`,I=(y,b,O,L)=>`<g class="cota"><line x1="${O}" y1="${y}" x2="${O}" y2="${b}"/><line x1="${O-4}" y1="${y}" x2="${O+4}" y2="${y}"/><line x1="${O-4}" y1="${b}" x2="${O+4}" y2="${b}"/><text x="${O+5}" y="${(y+b)/2}" transform="rotate(90 ${O+5} ${(y+b)/2})" text-anchor="middle">${L}</text></g>`;return g+=P(0,r,S(0)+26,Ri(r)),g+=I(S(a),S(0),o.x1+18,Ri(a)),l&&(g+=P(o.x0,o.x1,S(0)+46,"total "+Ri(o.x1-o.x0)),g+=I(S(m),S(0),o.x1+40,"total "+Ri(m)),c.sup&&(g+=I(S(m),S(a),o.x1+18,Ri(c.sup)))),g+=P(0,n.L,S(C)-8,Ri(n.L)),g+=P(n.a,n.b,S(0)+12,"abertura "+Ri(n.b-n.a)),g+=`<text x="${o.x0}" y="${-d+16}" class="t-lado int">INTERIOR</text><text x="${o.x1}" y="${-d+16}" text-anchor="end" class="t-lado ext">EXTERIOR</text>`,g+"</svg>"}var ki={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Vi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Td=0,ih=1,wd=2;var ia=1,Rd=2,Js=3,Gi=0,fn=1,Dn=2,os=0,Ks=1,sh=2,rh=3,ah=4,Cd=5;var ls=100,Id=101,Pd=102,Ld=103,Nd=104,Dd=200,Od=201,Ud=202,Fd=203,oh=204,lh=205,Bd=206,zd=207,kd=208,Vd=209,Gd=210,Hd=211,$d=212,Wd=213,Xd=214,fo=0,po=1,mo=2,Bs=3,go=4,_o=5,xo=6,yo=7,ch=0,qd=1,Yd=2,ni=0,hh=1,uh=2,dh=3,fh=4,ph=5,mh=6,gh=7;var _h=300,cs=301,Qs=302,Ko=303,Qo=304,vo=1e3,Jn=1001,So=1002,Yt=1003,jd=1004;var sa=1005;var un=1006,el=1007;var vi=1008;var xn=1009,xh=1010,yh=1011,er=1012,tl=1013,$n=1014,Wn=1015,Xn=1016,nl=1017,il=1018,hs=1020,vh=35902,Sh=35899,Mh=1021,bh=1022,qn=1023,gi=1026,Si=1027,Eh=1028,sl=1029,Hi=1030,rl=1031;var al=1033,ra=33776,aa=33777,oa=33778,la=33779,ol=35840,ll=35841,cl=35842,hl=35843,ul=36196,dl=37492,fl=37496,pl=37488,ml=37489,ca=37490,gl=37491,_l=37808,xl=37809,yl=37810,vl=37811,Sl=37812,Ml=37813,bl=37814,El=37815,Al=37816,Tl=37817,wl=37818,Rl=37819,Cl=37820,Il=37821,Pl=36492,Ll=36494,Nl=36495,Dl=36283,Ol=36284,ha=36285,Ul=36286;var br=2300,Mo=2301,ho=2302,Wc=2303,Xc=2400,qc=2401,Yc=2402;var Zd=3200;var Fl=0,Jd=1,Mi="",Tn="srgb",Er="srgb-linear",Ar="linear",bt="srgb";var uo=7680;var Kd=519,Qd=512,ef=513,tf=514,Ah=515,nf=516,sf=517,Th=518,wh=519,rf=35044;var Rh="300 es",Ln=2e3,zs=2001;function ym(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function vm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Tr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function af(){let n=Tr("canvas");return n.style.display="block",n}var $u={},ks=null;function Ch(...n){let e="THREE."+n.shift();ks?ks("log",e,...n):console.log(e,...n)}function of(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ze(...n){n=of(n);let e="THREE."+n.shift();if(ks)ks("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ke(...n){n=of(n);let e="THREE."+n.shift();if(ks)ks("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function yr(...n){let e=n.join(" ");e in $u||($u[e]=!0,Ze(...n))}function lf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var cf={[fo]:fo,[mo]:xo,[go]:go,[Bs]:_o,[po]:po,[xo]:mo,[yo]:yo,[_o]:Bs},Hn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wu=1234567,Us=Math.PI/180,Vs=180/Math.PI;function us(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]+"-"+nn[e&255]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[t&63|128]+nn[t>>8&255]+"-"+nn[t>>16&255]+nn[t>>24&255]+nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]).toLowerCase()}function lt(n,e,t){return Math.max(e,Math.min(t,n))}function Ih(n,e){return(n%e+e)%e}function Sm(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Mm(n,e,t){return n!==e?(t-n)/(e-n):0}function vr(n,e,t){return(1-t)*n+t*e}function bm(n,e,t,i){return vr(n,e,1-Math.exp(-t*i))}function Em(n,e=1){return e-Math.abs(Ih(n,e*2)-e)}function Am(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Tm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function wm(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Rm(n,e){return n+Math.random()*(e-n)}function Cm(n){return n*(.5-Math.random())}function Im(n){n!==void 0&&(Wu=n);let e=Wu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Pm(n){return n*Us}function Lm(n){return n*Vs}function Nm(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Dm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ph(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Om(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),d=a((e+i)/2),p=r((e-i)/2),f=a((e-i)/2),m=r((i-e)/2),x=a((i-e)/2);switch(s){case"XYX":n.set(o*d,c*p,c*f,o*l);break;case"YZY":n.set(c*f,o*d,c*p,o*l);break;case"ZXZ":n.set(c*p,c*f,o*d,o*l);break;case"XZX":n.set(o*d,c*x,c*m,o*l);break;case"YXY":n.set(c*m,o*d,c*x,o*l);break;case"ZYZ":n.set(c*x,c*m,o*d,o*l);break;default:Ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Lh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hf(n,e){if(e.constructor===Float32Array)return n;let t=Lh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function uf(n,e){if(e.constructor===Float32Array)return n;let t=Lh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var ua={DEG2RAD:Us,RAD2DEG:Vs,generateUUID:us,clamp:lt,euclideanModulo:Ih,mapLinear:Sm,inverseLerp:Mm,lerp:vr,damp:bm,pingpong:Em,smoothstep:Am,smootherstep:Tm,randInt:wm,randFloat:Rm,randFloatSpread:Cm,seededRandom:Im,degToRad:Pm,radToDeg:Lm,isPowerOfTwo:Nm,ceilPowerOfTwo:Dm,floorPowerOfTwo:Ph,setQuaternionFromProperEuler:Om,normalize:uf,denormalize:hf},Bh=class Bh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Bh.prototype.isVector2=!0;var ye=Bh,wn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],d=i[s+2],p=i[s+3],f=r[a+0],m=r[a+1],x=r[a+2],S=r[a+3];if(p!==S||c!==f||l!==m||d!==x){let _=c*f+l*m+d*x+p*S;_<0&&(f=-f,m=-m,x=-x,S=-S,_=-_);let g=1-o;if(_<.9995){let M=Math.acos(_),C=Math.sin(M);g=Math.sin(g*M)/C,o=Math.sin(o*M)/C,c=c*g+f*o,l=l*g+m*o,d=d*g+x*o,p=p*g+S*o}else{c=c*g+f*o,l=l*g+m*o,d=d*g+x*o,p=p*g+S*o;let M=1/Math.sqrt(c*c+l*l+d*d+p*p);c*=M,l*=M,d*=M,p*=M}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],d=i[s+3],p=r[a],f=r[a+1],m=r[a+2],x=r[a+3];return e[t]=o*x+d*p+c*m-l*f,e[t+1]=c*x+d*f+l*p-o*m,e[t+2]=l*x+d*m+o*f-c*p,e[t+3]=d*x-o*p-c*f-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),d=o(s/2),p=o(r/2),f=c(i/2),m=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=f*d*p+l*m*x,this._y=l*m*p-f*d*x,this._z=l*d*x+f*m*p,this._w=l*d*p-f*m*x;break;case"YXZ":this._x=f*d*p+l*m*x,this._y=l*m*p-f*d*x,this._z=l*d*x-f*m*p,this._w=l*d*p+f*m*x;break;case"ZXY":this._x=f*d*p-l*m*x,this._y=l*m*p+f*d*x,this._z=l*d*x+f*m*p,this._w=l*d*p-f*m*x;break;case"ZYX":this._x=f*d*p-l*m*x,this._y=l*m*p+f*d*x,this._z=l*d*x-f*m*p,this._w=l*d*p+f*m*x;break;case"YZX":this._x=f*d*p+l*m*x,this._y=l*m*p+f*d*x,this._z=l*d*x-f*m*p,this._w=l*d*p-f*m*x;break;case"XZY":this._x=f*d*p-l*m*x,this._y=l*m*p-f*d*x,this._z=l*d*x+f*m*p,this._w=l*d*p+f*m*x;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],d=t[6],p=t[10],f=i+o+p;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(d-c)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(i>o&&i>p){let m=2*Math.sqrt(1+i-o-p);this._w=(d-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(o>p){let m=2*Math.sqrt(1+o-i-p);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+d)/m}else{let m=2*Math.sqrt(1+p-i-o);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(c+d)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,d=t._w;return this._x=i*d+a*o+s*l-r*c,this._y=s*d+a*c+r*o-i*l,this._z=r*d+a*l+i*c-s*o,this._w=a*d-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),d=Math.sin(l);c=Math.sin(c*l)/d,t=Math.sin(t*l)/d,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},zh=class zh{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),d=2*(o*t-r*s),p=2*(r*i-a*t);return this.x=t+c*l+a*p-o*d,this.y=i+c*d+o*l-r*p,this.z=s+c*p+r*d-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return vc.copy(this).projectOnVector(e),this.sub(vc)}reflect(e){return this.sub(vc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};zh.prototype.isVector3=!0;var X=zh,vc=new X,Xu=new wn,kh=class kh{constructor(e,t,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=c,d[6]=i,d[7]=a,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],d=i[4],p=i[7],f=i[2],m=i[5],x=i[8],S=s[0],_=s[3],g=s[6],M=s[1],C=s[4],w=s[7],P=s[2],I=s[5],y=s[8];return r[0]=a*S+o*M+c*P,r[3]=a*_+o*C+c*I,r[6]=a*g+o*w+c*y,r[1]=l*S+d*M+p*P,r[4]=l*_+d*C+p*I,r[7]=l*g+d*w+p*y,r[2]=f*S+m*M+x*P,r[5]=f*_+m*C+x*I,r[8]=f*g+m*w+x*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8];return t*a*d-t*o*l-i*r*d+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],p=d*a-o*l,f=o*c-d*r,m=l*r-a*c,x=t*p+i*f+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=p*S,e[1]=(s*l-d*i)*S,e[2]=(o*i-s*a)*S,e[3]=f*S,e[4]=(d*t-s*c)*S,e[5]=(s*r-o*t)*S,e[6]=m*S,e[7]=(i*c-l*t)*S,e[8]=(a*t-i*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return yr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sc.makeScale(e,t)),this}rotate(e){return yr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sc.makeRotation(-e)),this}translate(e,t){return yr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};kh.prototype.isMatrix3=!0;var tt=kh,Sc=new tt,qu=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yu=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Um(){let n={enabled:!0,workingColorSpace:Er,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===bt&&(s.r=mi(s.r),s.g=mi(s.g),s.b=mi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===bt&&(s.r=Fs(s.r),s.g=Fs(s.g),s.b=Fs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Mi?Ar:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Er]:{primaries:e,whitePoint:i,transfer:Ar,toXYZ:qu,fromXYZ:Yu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:e,whitePoint:i,transfer:bt,toXYZ:qu,fromXYZ:Yu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}}),n}var pt=Um();function mi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Fs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var bs,bo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{bs===void 0&&(bs=Tr("canvas")),bs.width=e.width,bs.height=e.height;let s=bs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=bs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Tr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=mi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(mi(t[i]/255)*255):t[i]=mi(t[i]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Fm=0,Gs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=us(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Mc(s[a].image)):r.push(Mc(s[a]))}else r=Mc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Mc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?bo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}var Bm=0,bc=new X,_n=class n extends Hn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Jn,s=Jn,r=un,a=vi,o=qn,c=xn,l=n.DEFAULT_ANISOTROPY,d=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=us(),this.name="",this.source=new Gs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bc).x}get height(){return this.source.getSize(bc).y}get depth(){return this.source.getSize(bc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_h)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vo:e.x=e.x-Math.floor(e.x);break;case Jn:e.x=e.x<0?0:1;break;case So:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vo:e.y=e.y-Math.floor(e.y);break;case Jn:e.y=e.y<0?0:1;break;case So:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=_h;_n.DEFAULT_ANISOTROPY=1;var Vh=class Vh{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],d=c[4],p=c[8],f=c[1],m=c[5],x=c[9],S=c[2],_=c[6],g=c[10];if(Math.abs(d-f)<.01&&Math.abs(p-S)<.01&&Math.abs(x-_)<.01){if(Math.abs(d+f)<.1&&Math.abs(p+S)<.1&&Math.abs(x+_)<.1&&Math.abs(l+m+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(l+1)/2,w=(m+1)/2,P=(g+1)/2,I=(d+f)/4,y=(p+S)/4,b=(x+_)/4;return C>w&&C>P?C<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(C),s=I/i,r=y/i):w>P?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=I/s,r=b/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=y/r,s=b/r),this.set(i,s,r,t),this}let M=Math.sqrt((_-x)*(_-x)+(p-S)*(p-S)+(f-d)*(f-d));return Math.abs(M)<.001&&(M=1),this.x=(_-x)/M,this.y=(p-S)/M,this.z=(f-d)/M,this.w=Math.acos((l+m+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Vh.prototype.isVector4=!0;var Pt=Vh,Eo=class extends Hn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new _n({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Gs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends Eo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},wr=class extends _n{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ao=class extends _n{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Jo=class Jo{constructor(e,t,i,s,r,a,o,c,l,d,p,f,m,x,S,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,d,p,f,m,x,S,_)}set(e,t,i,s,r,a,o,c,l,d,p,f,m,x,S,_){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=d,g[10]=p,g[14]=f,g[3]=m,g[7]=x,g[11]=S,g[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Jo().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Es.setFromMatrixColumn(e,0).length(),r=1/Es.setFromMatrixColumn(e,1).length(),a=1/Es.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),d=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let f=a*d,m=a*p,x=o*d,S=o*p;t[0]=c*d,t[4]=-c*p,t[8]=l,t[1]=m+x*l,t[5]=f-S*l,t[9]=-o*c,t[2]=S-f*l,t[6]=x+m*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*d,m=c*p,x=l*d,S=l*p;t[0]=f+S*o,t[4]=x*o-m,t[8]=a*l,t[1]=a*p,t[5]=a*d,t[9]=-o,t[2]=m*o-x,t[6]=S+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*d,m=c*p,x=l*d,S=l*p;t[0]=f-S*o,t[4]=-a*p,t[8]=x+m*o,t[1]=m+x*o,t[5]=a*d,t[9]=S-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*d,m=a*p,x=o*d,S=o*p;t[0]=c*d,t[4]=x*l-m,t[8]=f*l+S,t[1]=c*p,t[5]=S*l+f,t[9]=m*l-x,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,m=a*l,x=o*c,S=o*l;t[0]=c*d,t[4]=S-f*p,t[8]=x*p+m,t[1]=p,t[5]=a*d,t[9]=-o*d,t[2]=-l*d,t[6]=m*p+x,t[10]=f-S*p}else if(e.order==="XZY"){let f=a*c,m=a*l,x=o*c,S=o*l;t[0]=c*d,t[4]=-p,t[8]=l*d,t[1]=f*p+S,t[5]=a*d,t[9]=m*p-x,t[2]=x*p-m,t[6]=o*d,t[10]=S*p+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zm,e,km)}lookAt(e,t,i){let s=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),Ci.crossVectors(i,En),Ci.lengthSq()===0&&(Math.abs(i.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Ci.crossVectors(i,En)),Ci.normalize(),Fa.crossVectors(En,Ci),s[0]=Ci.x,s[4]=Fa.x,s[8]=En.x,s[1]=Ci.y,s[5]=Fa.y,s[9]=En.y,s[2]=Ci.z,s[6]=Fa.z,s[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],d=i[1],p=i[5],f=i[9],m=i[13],x=i[2],S=i[6],_=i[10],g=i[14],M=i[3],C=i[7],w=i[11],P=i[15],I=s[0],y=s[4],b=s[8],O=s[12],L=s[1],G=s[5],$=s[9],J=s[13],z=s[2],Y=s[6],K=s[10],j=s[14],de=s[3],ne=s[7],ae=s[11],ue=s[15];return r[0]=a*I+o*L+c*z+l*de,r[4]=a*y+o*G+c*Y+l*ne,r[8]=a*b+o*$+c*K+l*ae,r[12]=a*O+o*J+c*j+l*ue,r[1]=d*I+p*L+f*z+m*de,r[5]=d*y+p*G+f*Y+m*ne,r[9]=d*b+p*$+f*K+m*ae,r[13]=d*O+p*J+f*j+m*ue,r[2]=x*I+S*L+_*z+g*de,r[6]=x*y+S*G+_*Y+g*ne,r[10]=x*b+S*$+_*K+g*ae,r[14]=x*O+S*J+_*j+g*ue,r[3]=M*I+C*L+w*z+P*de,r[7]=M*y+C*G+w*Y+P*ne,r[11]=M*b+C*$+w*K+P*ae,r[15]=M*O+C*J+w*j+P*ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],d=e[2],p=e[6],f=e[10],m=e[14],x=e[3],S=e[7],_=e[11],g=e[15],M=c*m-l*f,C=o*m-l*p,w=o*f-c*p,P=a*m-l*d,I=a*f-c*d,y=a*p-o*d;return t*(S*M-_*C+g*w)-i*(x*M-_*P+g*I)+s*(x*C-S*P+g*y)-r*(x*w-S*I+_*y)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],d=e[10];return t*(a*d-o*l)-i*(r*d-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],p=e[9],f=e[10],m=e[11],x=e[12],S=e[13],_=e[14],g=e[15],M=t*o-i*a,C=t*c-s*a,w=t*l-r*a,P=i*c-s*o,I=i*l-r*o,y=s*l-r*c,b=d*S-p*x,O=d*_-f*x,L=d*g-m*x,G=p*_-f*S,$=p*g-m*S,J=f*g-m*_,z=M*J-C*$+w*G+P*L-I*O+y*b;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/z;return e[0]=(o*J-c*$+l*G)*Y,e[1]=(s*$-i*J-r*G)*Y,e[2]=(S*y-_*I+g*P)*Y,e[3]=(f*I-p*y-m*P)*Y,e[4]=(c*L-a*J-l*O)*Y,e[5]=(t*J-s*L+r*O)*Y,e[6]=(_*w-x*y-g*C)*Y,e[7]=(d*y-f*w+m*C)*Y,e[8]=(a*$-o*L+l*b)*Y,e[9]=(i*L-t*$-r*b)*Y,e[10]=(x*I-S*w+g*M)*Y,e[11]=(p*w-d*I-m*M)*Y,e[12]=(o*O-a*G-c*b)*Y,e[13]=(t*G-i*O+s*b)*Y,e[14]=(S*C-x*P-_*M)*Y,e[15]=(d*P-p*C+f*M)*Y,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,d=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,d*o+i,d*c-s*a,0,l*c-s*o,d*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,d=a+a,p=o+o,f=r*l,m=r*d,x=r*p,S=a*d,_=a*p,g=o*p,M=c*l,C=c*d,w=c*p,P=i.x,I=i.y,y=i.z;return s[0]=(1-(S+g))*P,s[1]=(m+w)*P,s[2]=(x-C)*P,s[3]=0,s[4]=(m-w)*I,s[5]=(1-(f+g))*I,s[6]=(_+M)*I,s[7]=0,s[8]=(x+C)*y,s[9]=(_-M)*y,s[10]=(1-(f+S))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Es.set(s[0],s[1],s[2]).length(),o=Es.set(s[4],s[5],s[6]).length(),c=Es.set(s[8],s[9],s[10]).length();r<0&&(a=-a),kn.copy(this);let l=1/a,d=1/o,p=1/c;return kn.elements[0]*=l,kn.elements[1]*=l,kn.elements[2]*=l,kn.elements[4]*=d,kn.elements[5]*=d,kn.elements[6]*=d,kn.elements[8]*=p,kn.elements[9]*=p,kn.elements[10]*=p,t.setFromRotationMatrix(kn),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,s,r,a,o=Ln,c=!1){let l=this.elements,d=2*r/(t-e),p=2*r/(i-s),f=(t+e)/(t-e),m=(i+s)/(i-s),x,S;if(c)x=r/(a-r),S=a*r/(a-r);else if(o===Ln)x=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===zs)x=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=p,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=S,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Ln,c=!1){let l=this.elements,d=2/(t-e),p=2/(i-s),f=-(t+e)/(t-e),m=-(i+s)/(i-s),x,S;if(c)x=1/(a-r),S=a/(a-r);else if(o===Ln)x=-2/(a-r),S=-(a+r)/(a-r);else if(o===zs)x=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=p,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=x,l[14]=S,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Jo.prototype.isMatrix4=!0;var Et=Jo,Es=new X,kn=new Et,zm=new X(0,0,0),km=new X(1,1,1),Ci=new X,Fa=new X,En=new X,ju=new Et,Zu=new wn,_i=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],d=s[9],p=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(lt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-lt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(lt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,m),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ju.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ju,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zu.setFromEuler(this),this.setFromQuaternion(Zu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_i.DEFAULT_ORDER="XYZ";var Hs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Vm=0,Ju=new X,As=new wn,li=new Et,Ba=new X,fr=new X,Gm=new X,Hm=new wn,Ku=new X(1,0,0),Qu=new X(0,1,0),ed=new X(0,0,1),td={type:"added"},$m={type:"removed"},Ts={type:"childadded",child:null},Ec={type:"childremoved",child:null},Gt=class n extends Hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new X,t=new _i,i=new wn,s=new X(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Et},normalMatrix:{value:new tt}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return As.setFromAxisAngle(e,t),this.quaternion.multiply(As),this}rotateOnWorldAxis(e,t){return As.setFromAxisAngle(e,t),this.quaternion.premultiply(As),this}rotateX(e){return this.rotateOnAxis(Ku,e)}rotateY(e){return this.rotateOnAxis(Qu,e)}rotateZ(e){return this.rotateOnAxis(ed,e)}translateOnAxis(e,t){return Ju.copy(e).applyQuaternion(this.quaternion),this.position.add(Ju.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ku,e)}translateY(e){return this.translateOnAxis(Qu,e)}translateZ(e){return this.translateOnAxis(ed,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ba.copy(e):Ba.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(fr,Ba,this.up):li.lookAt(Ba,fr,this.up),this.quaternion.setFromRotationMatrix(li),s&&(li.extractRotation(s.matrixWorld),As.setFromRotationMatrix(li),this.quaternion.premultiply(As.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(td),Ts.child=e,this.dispatchEvent(Ts),Ts.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($m),Ec.child=e,this.dispatchEvent(Ec),Ec.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),li.multiply(e.parent.matrixWorld)),e.applyMatrix4(li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(td),Ts.child=e,this.dispatchEvent(Ts),Ts.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,e,Gm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,Hm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){let p=c[l];r(e.shapes,p)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),d=a(e.images),p=a(e.shapes),f=a(e.skeletons),m=a(e.animations),x=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),d.length>0&&(i.images=d),p.length>0&&(i.shapes=p),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){let c=[];for(let l in o){let d=o[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Gt.DEFAULT_UP=new X(0,1,0);Gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pi=class extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wm={type:"move"},$s=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let S of e.hand.values()){let _=t.getJointPose(S,i),g=this._getHandJoint(l,S);_!==null&&(g.matrix.fromArray(_.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=_.radius),g.visible=_!==null}let d=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],f=d.position.distanceTo(p.position),m=.02,x=.005;l.inputState.pinching&&f>m+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=m-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Wm)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new pi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},za={h:0,s:0,l:0};function Ac(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ct=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=pt.workingColorSpace){return this.r=e,this.g=t,this.b=i,pt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=pt.workingColorSpace){if(e=Ih(e,1),t=lt(t,0,1),i=lt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Ac(a,r,e+1/3),this.g=Ac(a,r,e),this.b=Ac(a,r,e-1/3)}return pt.colorSpaceToWorking(this,s),this}setStyle(e,t=Tn){function i(r){r!==void 0&&parseFloat(r)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tn){let i=df[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mi(e.r),this.g=mi(e.g),this.b=mi(e.b),this}copyLinearToSRGB(e){return this.r=Fs(e.r),this.g=Fs(e.g),this.b=Fs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tn){return pt.workingToColorSpace(sn.copy(this),e),Math.round(lt(sn.r*255,0,255))*65536+Math.round(lt(sn.g*255,0,255))*256+Math.round(lt(sn.b*255,0,255))}getHexString(e=Tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(sn.copy(this),t);let i=sn.r,s=sn.g,r=sn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,d=(o+a)/2;if(o===a)c=0,l=0;else{let p=a-o;switch(l=d<=.5?p/(a+o):p/(2-a-o),a){case i:c=(s-r)/p+(s<r?6:0);break;case s:c=(r-i)/p+2;break;case r:c=(i-s)/p+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(sn.copy(this),t),e.r=sn.r,e.g=sn.g,e.b=sn.b,e}getStyle(e=Tn){pt.workingToColorSpace(sn.copy(this),e);let t=sn.r,i=sn.g,s=sn.b;return e!==Tn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ii),this.setHSL(Ii.h+e,Ii.s+t,Ii.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ii),e.getHSL(za);let i=vr(Ii.h,za.h,t),s=vr(Ii.s,za.s,t),r=vr(Ii.l,za.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new ct;ct.NAMES=df;var Rr=class extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _i,this.environmentIntensity=1,this.environmentRotation=new _i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Vn=new X,ci=new X,Tc=new X,hi=new X,ws=new X,Rs=new X,nd=new X,wc=new X,Rc=new X,Cc=new X,Ic=new Pt,Pc=new Pt,Lc=new Pt,fi=class n{constructor(e=new X,t=new X,i=new X){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Vn.subVectors(e,t),s.cross(Vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Vn.subVectors(s,t),ci.subVectors(i,t),Tc.subVectors(e,t);let a=Vn.dot(Vn),o=Vn.dot(ci),c=Vn.dot(Tc),l=ci.dot(ci),d=ci.dot(Tc),p=a*l-o*o;if(p===0)return r.set(0,0,0),null;let f=1/p,m=(l*c-o*d)*f,x=(a*d-o*c)*f;return r.set(1-m-x,x,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,hi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,hi.x),c.addScaledVector(a,hi.y),c.addScaledVector(o,hi.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return Ic.setScalar(0),Pc.setScalar(0),Lc.setScalar(0),Ic.fromBufferAttribute(e,t),Pc.fromBufferAttribute(e,i),Lc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ic,r.x),a.addScaledVector(Pc,r.y),a.addScaledVector(Lc,r.z),a}static isFrontFacing(e,t,i,s){return Vn.subVectors(i,t),ci.subVectors(e,t),Vn.cross(ci).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vn.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),Vn.cross(ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;ws.subVectors(s,i),Rs.subVectors(r,i),wc.subVectors(e,i);let c=ws.dot(wc),l=Rs.dot(wc);if(c<=0&&l<=0)return t.copy(i);Rc.subVectors(e,s);let d=ws.dot(Rc),p=Rs.dot(Rc);if(d>=0&&p<=d)return t.copy(s);let f=c*p-d*l;if(f<=0&&c>=0&&d<=0&&c-d>0)return a=c/(c-d),t.copy(i).addScaledVector(ws,a);Cc.subVectors(e,r);let m=ws.dot(Cc),x=Rs.dot(Cc);if(x>=0&&m<=x)return t.copy(r);let S=m*l-c*x;if(S<=0&&l>=0&&x<=0)return o=l/(l-x),t.copy(i).addScaledVector(Rs,o);let _=d*x-m*p;if(_<=0&&p-d>=0&&m-x>=0)return nd.subVectors(r,s),o=(p-d)/(p-d+(m-x)),t.copy(s).addScaledVector(nd,o);let g=1/(_+S+f);return a=S*g,o=f*g,t.copy(i).addScaledVector(ws,a).addScaledVector(Rs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ei=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Gn):Gn.fromBufferAttribute(r,a),Gn.applyMatrix4(e.matrixWorld),this.expandByPoint(Gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ka.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ka.copy(i.boundingBox)),ka.applyMatrix4(e.matrixWorld),this.union(ka)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Gn),Gn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pr),Va.subVectors(this.max,pr),Cs.subVectors(e.a,pr),Is.subVectors(e.b,pr),Ps.subVectors(e.c,pr),Pi.subVectors(Is,Cs),Li.subVectors(Ps,Is),Ki.subVectors(Cs,Ps);let t=[0,-Pi.z,Pi.y,0,-Li.z,Li.y,0,-Ki.z,Ki.y,Pi.z,0,-Pi.x,Li.z,0,-Li.x,Ki.z,0,-Ki.x,-Pi.y,Pi.x,0,-Li.y,Li.x,0,-Ki.y,Ki.x,0];return!Nc(t,Cs,Is,Ps,Va)||(t=[1,0,0,0,1,0,0,0,1],!Nc(t,Cs,Is,Ps,Va))?!1:(Ga.crossVectors(Pi,Li),t=[Ga.x,Ga.y,Ga.z],Nc(t,Cs,Is,Ps,Va))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ui=[new X,new X,new X,new X,new X,new X,new X,new X],Gn=new X,ka=new ei,Cs=new X,Is=new X,Ps=new X,Pi=new X,Li=new X,Ki=new X,pr=new X,Va=new X,Ga=new X,Qi=new X;function Nc(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Qi.fromArray(n,r);let o=s.x*Math.abs(Qi.x)+s.y*Math.abs(Qi.y)+s.z*Math.abs(Qi.z),c=e.dot(Qi),l=t.dot(Qi),d=i.dot(Qi);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}var kt=new X,Ha=new ye,Xm=0,Qn=class extends Hn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=rf,this.updateRanges=[],this.gpuType=Wn,this.version=0,this._normalizationScale=e!==void 0?Lh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ha.fromBufferAttribute(this,t),Ha.applyMatrix3(e),this.setXY(t,Ha.x,Ha.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):hf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):uf(e,this.array)}};var Cr=class extends Qn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ir=class extends Qn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ot=class extends Qn{constructor(e,t,i){super(new Float32Array(e),t,i)}},qm=new ei,mr=new X,Dc=new X,ns=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):qm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mr.subVectors(e,this.center);let t=mr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(mr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mr.copy(e.center).add(Dc)),this.expandByPoint(mr.copy(e.center).sub(Dc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ym=0,Pn=new Et,Oc=new Gt,Ls=new X,An=new ei,gr=new ei,qt=new X,dn=class n extends Hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ym(e)?Ir:Cr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new tt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Pn.makeRotationFromQuaternion(e),this.applyMatrix4(Pn),this}rotateX(e){return Pn.makeRotationX(e),this.applyMatrix4(Pn),this}rotateY(e){return Pn.makeRotationY(e),this.applyMatrix4(Pn),this}rotateZ(e){return Pn.makeRotationZ(e),this.applyMatrix4(Pn),this}translate(e,t,i){return Pn.makeTranslation(e,t,i),this.applyMatrix4(Pn),this}scale(e,t,i){return Pn.makeScale(e,t,i),this.applyMatrix4(Pn),this}lookAt(e){return Oc.lookAt(e),Oc.updateMatrix(),this.applyMatrix4(Oc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ls).negate(),this.translate(Ls.x,Ls.y,Ls.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ot(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];An.setFromBufferAttribute(r),this.morphTargetsRelative?(qt.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(qt),qt.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(qt)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ns);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){let i=this.boundingSphere.center;if(An.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];gr.setFromBufferAttribute(o),this.morphTargetsRelative?(qt.addVectors(An.min,gr.min),An.expandByPoint(qt),qt.addVectors(An.max,gr.max),An.expandByPoint(qt)):(An.expandByPoint(gr.min),An.expandByPoint(gr.max))}An.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)qt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(qt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)qt.fromBufferAttribute(o,l),c&&(Ls.fromBufferAttribute(e,l),qt.add(Ls)),s=Math.max(s,i.distanceToSquared(qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Qn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let O=0;O<i.count;O++)o[O]=new X,c[O]=new X;let d=new X,p=new X,f=new X,m=new ye,x=new ye,S=new ye,_=new X,g=new X;function M(O,L,G){l[O]=l[L]=l[G]=1,d.fromBufferAttribute(i,O),p.fromBufferAttribute(i,L),f.fromBufferAttribute(i,G),m.fromBufferAttribute(r,O),x.fromBufferAttribute(r,L),S.fromBufferAttribute(r,G),p.sub(d),f.sub(d),x.sub(m),S.sub(m);let $=1/(x.x*S.y-S.x*x.y);isFinite($)&&(_.copy(p).multiplyScalar(S.y).addScaledVector(f,-x.y).multiplyScalar($),g.copy(f).multiplyScalar(x.x).addScaledVector(p,-S.x).multiplyScalar($),o[O].add(_),o[L].add(_),o[G].add(_),c[O].add(g),c[L].add(g),c[G].add(g))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let O=0,L=C.length;O<L;++O){let G=C[O],$=G.start,J=G.count;for(let z=$,Y=$+J;z<Y;z+=3)M(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let w=new X,P=new X,I=new X,y=new X;function b(O){I.fromBufferAttribute(s,O),y.copy(I);let L=o[O];w.copy(L),w.sub(I.multiplyScalar(I.dot(L))).normalize(),P.crossVectors(y,L);let $=P.dot(c[O])<0?-1:1;a.setXYZW(O,w.x,w.y,w.z,$)}for(let O=0,L=i.count;O<L;++O)l[O]&&b(O);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Qn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);let s=new X,r=new X,a=new X,o=new X,c=new X,l=new X,d=new X,p=new X;if(e)for(let f=0,m=e.count;f<m;f+=3){let x=e.getX(f+0),S=e.getX(f+1),_=e.getX(f+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,S),a.fromBufferAttribute(t,_),d.subVectors(a,r),p.subVectors(s,r),d.cross(p),o.fromBufferAttribute(i,x),c.fromBufferAttribute(i,S),l.fromBufferAttribute(i,_),o.add(d),c.add(d),l.add(d),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(S,c.x,c.y,c.z),i.setXYZ(_,l.x,l.y,l.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),d.subVectors(a,r),p.subVectors(s,r),d.cross(p),i.setXYZ(f+0,d.x,d.y,d.z),i.setXYZ(f+1,d.x,d.y,d.z),i.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)qt.fromBufferAttribute(e,t),qt.normalize(),e.setXYZ(t,qt.x,qt.y,qt.z)}toNonIndexed(){function e(o,c){let l=o.array,d=o.itemSize,p=o.normalized,f=new l.constructor(c.length*d),m=0,x=0;for(let S=0,_=c.length;S<_;S++){o.isInterleavedBufferAttribute?m=c[S]*o.data.stride+o.offset:m=c[S]*d;for(let g=0;g<d;g++)f[x++]=l[m++]}return new Qn(f,d,p)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let d=0,p=l.length;d<p;d++){let f=l[d],m=e(f,i);c.push(m)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],d=[];for(let p=0,f=l.length;p<f;p++){let m=l[p];d.push(m.toJSON(e.data))}d.length>0&&(s[c]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let d=s[l];this.setAttribute(l,d.clone(t))}let r=e.morphAttributes;for(let l in r){let d=[],p=r[l];for(let f=0,m=p.length;f<m;f++)d.push(p[f].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,d=a.length;l<d;l++){let p=a[l];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Uc=new X,jm=new X,Zm=new tt,cn=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Uc.subVectors(i,t).cross(jm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Uc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Zm.getNormalMatrix(e),s=this.coplanarPoint(Uc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Jm=0,xi=class extends Hn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=us(),this.name="",this.type="Material",this.blending=Ks,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oh,this.blendDst=lh,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ct(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=uo,this.stencilZFail=uo,this.stencilZPass=uo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ct().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new cn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ye().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ye().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var di=new X,Fc=new X,$a=new X,Wa=new X,Di=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(di.copy(this.origin).addScaledVector(this.direction,t),di.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Fc.copy(e).add(t).multiplyScalar(.5),$a.copy(t).sub(e).normalize(),Wa.copy(this.origin).sub(Fc);let r=e.distanceTo(t)*.5,a=-this.direction.dot($a),o=Wa.dot(this.direction),c=-Wa.dot($a),l=Wa.lengthSq(),d=Math.abs(1-a*a),p,f,m,x;if(d>0)if(p=a*c-o,f=a*o-c,x=r*d,p>=0)if(f>=-x)if(f<=x){let S=1/d;p*=S,f*=S,m=p*(p+a*f+2*o)+f*(a*p+f+2*c)+l}else f=r,p=Math.max(0,-(a*f+o)),m=-p*p+f*(f+2*c)+l;else f=-r,p=Math.max(0,-(a*f+o)),m=-p*p+f*(f+2*c)+l;else f<=-x?(p=Math.max(0,-(-a*r+o)),f=p>0?-r:Math.min(Math.max(-r,-c),r),m=-p*p+f*(f+2*c)+l):f<=x?(p=0,f=Math.min(Math.max(-r,-c),r),m=f*(f+2*c)+l):(p=Math.max(0,-(a*r+o)),f=p>0?r:Math.min(Math.max(-r,-c),r),m=-p*p+f*(f+2*c)+l);else f=a>0?-r:r,p=Math.max(0,-(a*f+o)),m=-p*p+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Fc).addScaledVector($a,f),m}intersectSphere(e,t){if(e.radius<0)return null;di.subVectors(e.center,this.origin);let i=di.dot(this.direction),s=di.dot(di)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,d=1/this.direction.y,p=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),d>=0?(r=(e.min.y-f.y)*d,a=(e.max.y-f.y)*d):(r=(e.max.y-f.y)*d,a=(e.min.y-f.y)*d),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-f.z)*p,c=(e.max.z-f.z)*p):(o=(e.max.z-f.z)*p,c=(e.min.z-f.z)*p),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,di)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,d=o.z,p=e.x-a.x,f=e.y-a.y,m=e.z-a.z,x=t.x-a.x,S=t.y-a.y,_=t.z-a.z,g=i.x-a.x,M=i.y-a.y,C=i.z-a.z,w=Math.abs(c),P=Math.abs(l),I=Math.abs(d),y,b,O,L,G,$,J,z,Y,K,j,de;if(w>=P&&w>=I?(O=c,$=p,Y=x,de=g,c>=0?(y=l,b=d,L=f,G=m,J=S,z=_,K=M,j=C):(y=d,b=l,L=m,G=f,J=_,z=S,K=C,j=M)):P>=I?(O=l,$=f,Y=S,de=M,l>=0?(y=d,b=c,L=m,G=p,J=_,z=x,K=C,j=g):(y=c,b=d,L=p,G=m,J=x,z=_,K=g,j=C)):(O=d,$=m,Y=_,de=C,d>=0?(y=c,b=l,L=p,G=f,J=x,z=S,K=g,j=M):(y=l,b=c,L=f,G=p,J=S,z=x,K=M,j=g)),O===0)return null;let ne=y/O,ae=b/O,ue=1/O,Ce=L-ne*$,Oe=G-ae*$,oe=J-ne*Y,Se=z-ae*Y,Ae=K-ne*de,$e=j-ae*de,_e=Ae*Se-$e*oe,Ne=Ce*$e-Oe*Ae,ut=oe*Oe-Se*Ce;if(s){if(_e<0||Ne<0||ut<0)return null}else if((_e<0||Ne<0||ut<0)&&(_e>0||Ne>0||ut>0))return null;let Be=_e+Ne+ut;if(Be===0)return null;let qe=ue*(_e*$+Ne*Y+ut*de);return(Be>0?qe<0:qe>0)?null:this.at(qe/Be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ws=class extends xi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.combine=ch,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},id=new Et,es=new Di,Xa=new ns,sd=new X,qa=new X,Ya=new X,ja=new X,Bc=new X,Za=new X,rd=new X,Ja=new X,Nn=class extends Gt{constructor(e=new dn,t=new Ws){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Za.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let d=o[c],p=r[c];d!==0&&(Bc.fromBufferAttribute(p,e),a?Za.addScaledVector(Bc,d):Za.addScaledVector(Bc.sub(t),d))}t.add(Za)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Xa.copy(i.boundingSphere),Xa.applyMatrix4(r),es.copy(e.ray).recast(e.near),!(Xa.containsPoint(es.origin)===!1&&(es.intersectSphere(Xa,sd)===null||es.origin.distanceToSquared(sd)>(e.far-e.near)**2))&&(id.copy(r).invert(),es.copy(e.ray).applyMatrix4(id),!(i.boundingBox!==null&&es.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,es)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,p=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,S=f.length;x<S;x++){let _=f[x],g=a[_.materialIndex],M=Math.max(_.start,m.start),C=Math.min(o.count,Math.min(_.start+_.count,m.start+m.count));for(let w=M,P=C;w<P;w+=3){let I=o.getX(w),y=o.getX(w+1),b=o.getX(w+2);s=Ka(this,g,e,i,l,d,p,I,y,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=_.materialIndex,t.push(s))}}else{let x=Math.max(0,m.start),S=Math.min(o.count,m.start+m.count);for(let _=x,g=S;_<g;_+=3){let M=o.getX(_),C=o.getX(_+1),w=o.getX(_+2);s=Ka(this,a,e,i,l,d,p,M,C,w),s&&(s.faceIndex=Math.floor(_/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,S=f.length;x<S;x++){let _=f[x],g=a[_.materialIndex],M=Math.max(_.start,m.start),C=Math.min(c.count,Math.min(_.start+_.count,m.start+m.count));for(let w=M,P=C;w<P;w+=3){let I=w,y=w+1,b=w+2;s=Ka(this,g,e,i,l,d,p,I,y,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=_.materialIndex,t.push(s))}}else{let x=Math.max(0,m.start),S=Math.min(c.count,m.start+m.count);for(let _=x,g=S;_<g;_+=3){let M=_,C=_+1,w=_+2;s=Ka(this,a,e,i,l,d,p,M,C,w),s&&(s.faceIndex=Math.floor(_/3),t.push(s))}}}};function Km(n,e,t,i,s,r,a,o){let c;if(e.side===fn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===Gi,o),c===null)return null;Ja.copy(o),Ja.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Ja);return l<t.near||l>t.far?null:{distance:l,point:Ja.clone(),object:n}}function Ka(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,qa),n.getVertexPosition(c,Ya),n.getVertexPosition(l,ja);let d=Km(n,e,t,i,qa,Ya,ja,rd);if(d){let p=new X;fi.getBarycoord(rd,qa,Ya,ja,p),s&&(d.uv=fi.getInterpolatedAttribute(s,o,c,l,p,new ye)),r&&(d.uv1=fi.getInterpolatedAttribute(r,o,c,l,p,new ye)),a&&(d.normal=fi.getInterpolatedAttribute(a,o,c,l,p,new X),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new X,materialIndex:0};fi.getNormal(qa,Ya,ja,f.normal),d.face=f,d.barycoord=p}return d}var To=class extends _n{constructor(e=null,t=1,i=1,s,r,a,o,c,l=Yt,d=Yt,p,f){super(null,a,o,c,l,d,s,r,p,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ts=new ns,Qm=new ye(.5,.5),Qa=new X,Oi=class{constructor(e=new cn,t=new cn,i=new cn,s=new cn,r=new cn,a=new cn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ln,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],d=r[4],p=r[5],f=r[6],m=r[7],x=r[8],S=r[9],_=r[10],g=r[11],M=r[12],C=r[13],w=r[14],P=r[15];if(s[0].setComponents(l-a,m-d,g-x,P-M).normalize(),s[1].setComponents(l+a,m+d,g+x,P+M).normalize(),s[2].setComponents(l+o,m+p,g+S,P+C).normalize(),s[3].setComponents(l-o,m-p,g-S,P-C).normalize(),i)s[4].setComponents(c,f,_,w).normalize(),s[5].setComponents(l-c,m-f,g-_,P-w).normalize();else if(s[4].setComponents(l-c,m-f,g-_,P-w).normalize(),t===Ln)s[5].setComponents(l+c,m+f,g+_,P+w).normalize();else if(t===zs)s[5].setComponents(c,f,_,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(e){ts.center.set(0,0,0);let t=Qm.distanceTo(e.center);return ts.radius=.7071067811865476+t,ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Qa.x=s.normal.x>0?e.max.x:e.min.x,Qa.y=s.normal.y>0?e.max.y:e.min.y,Qa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Qa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ad=new Et,wo=class n{constructor(){this.coordinateSystem=Ln,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];ad.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Oi),i[s].setFromProjectionMatrix(ad,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Oi),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Xs=class extends xi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ro=new X,Co=new X,od=new Et,_r=new Di,eo=new ns,zc=new X,ld=new X,is=class extends Gt{constructor(e=new dn,t=new Xs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Ro.fromBufferAttribute(t,s-1),Co.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Ro.distanceTo(Co);e.setAttribute("lineDistance",new Ot(i,1))}else Ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),eo.copy(i.boundingSphere),eo.applyMatrix4(s),eo.radius+=r,e.ray.intersectsSphere(eo)===!1)return;od.copy(s).invert(),_r.copy(e.ray).applyMatrix4(od);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,d=i.index,f=i.attributes.position;if(d!==null){let m=Math.max(0,a.start),x=Math.min(d.count,a.start+a.count);for(let S=m,_=x-1;S<_;S+=l){let g=d.getX(S),M=d.getX(S+1),C=to(this,e,_r,c,g,M,S);C&&t.push(C)}if(this.isLineLoop){let S=d.getX(x-1),_=d.getX(m),g=to(this,e,_r,c,S,_,x-1);g&&t.push(g)}}else{let m=Math.max(0,a.start),x=Math.min(f.count,a.start+a.count);for(let S=m,_=x-1;S<_;S+=l){let g=to(this,e,_r,c,S,S+1,S);g&&t.push(g)}if(this.isLineLoop){let S=to(this,e,_r,c,x-1,m,x-1);S&&t.push(S)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function to(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(Ro.fromBufferAttribute(o,s),Co.fromBufferAttribute(o,r),t.distanceSqToSegment(Ro,Co,zc,ld)>i)return;zc.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(zc);if(!(l<e.near||l>e.far))return{distance:l,point:ld.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var cd=new X,hd=new X,Pr=class extends is{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)cd.fromBufferAttribute(t,s),hd.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+cd.distanceTo(hd);e.setAttribute("lineDistance",new Ot(i,1))}else Ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Lr=class extends is{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}};var Nr=class extends _n{constructor(e=[],t=cs,i,s,r,a,o,c,l,d){super(e,t,i,s,r,a,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var yi=class extends _n{constructor(e,t,i=$n,s,r,a,o=Yt,c=Yt,l,d=gi,p=1){if(d!==gi&&d!==Si)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:p};super(f,s,r,a,o,c,d,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Gs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Dr=class extends yi{constructor(e,t=$n,i=cs,s,r,a=Yt,o=Yt,c,l=gi){let d={width:e,height:e,depth:1},p=[d,d,d,d,d,d];super(e,e,t,i,s,r,a,o,c,l),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Or=class extends _n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ui=class n extends dn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],d=[],p=[],f=0,m=0;x("z","y","x",-1,-1,i,t,e,a,r,0),x("z","y","x",1,-1,i,t,-e,a,r,1),x("x","z","y",1,1,e,i,t,s,a,2),x("x","z","y",1,-1,e,i,-t,s,a,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Ot(l,3)),this.setAttribute("normal",new Ot(d,3)),this.setAttribute("uv",new Ot(p,2));function x(S,_,g,M,C,w,P,I,y,b,O){let L=w/y,G=P/b,$=w/2,J=P/2,z=I/2,Y=y+1,K=b+1,j=0,de=0,ne=new X;for(let ae=0;ae<K;ae++){let ue=ae*G-J;for(let Ce=0;Ce<Y;Ce++){let Oe=Ce*L-$;ne[S]=Oe*M,ne[_]=ue*C,ne[g]=z,l.push(ne.x,ne.y,ne.z),ne[S]=0,ne[_]=0,ne[g]=I>0?1:-1,d.push(ne.x,ne.y,ne.z),p.push(Ce/y),p.push(1-ae/b),j+=1}}for(let ae=0;ae<b;ae++)for(let ue=0;ue<y;ue++){let Ce=f+ue+Y*ae,Oe=f+ue+Y*(ae+1),oe=f+(ue+1)+Y*(ae+1),Se=f+(ue+1)+Y*ae;c.push(Ce,Oe,Se),c.push(Oe,oe,Se),de+=6}o.addGroup(m,de,O),m+=de,f+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ur=class n extends dn{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let d=[],p=[],f=[],m=[],x=0,S=[],_=i/2,g=0;M(),a===!1&&(e>0&&C(!0),t>0&&C(!1)),this.setIndex(d),this.setAttribute("position",new Ot(p,3)),this.setAttribute("normal",new Ot(f,3)),this.setAttribute("uv",new Ot(m,2));function M(){let w=new X,P=new X,I=0,y=(t-e)/i;for(let b=0;b<=r;b++){let O=[],L=b/r,G=L*(t-e)+e;for(let $=0;$<=s;$++){let J=$/s,z=J*c+o,Y=Math.sin(z),K=Math.cos(z);P.x=G*Y,P.y=-L*i+_,P.z=G*K,p.push(P.x,P.y,P.z),w.set(Y,y,K).normalize(),f.push(w.x,w.y,w.z),m.push(J,1-L),O.push(x++)}S.push(O)}for(let b=0;b<s;b++)for(let O=0;O<r;O++){let L=S[O][b],G=S[O+1][b],$=S[O+1][b+1],J=S[O][b+1];(e>0||O!==0)&&(d.push(L,G,J),I+=3),(t>0||O!==r-1)&&(d.push(G,$,J),I+=3)}l.addGroup(g,I,0),g+=I}function C(w){let P=x,I=new ye,y=new X,b=0,O=w===!0?e:t,L=w===!0?1:-1;for(let $=1;$<=s;$++)p.push(0,_*L,0),f.push(0,L,0),m.push(.5,.5),x++;let G=x;for(let $=0;$<=s;$++){let z=$/s*c+o,Y=Math.cos(z),K=Math.sin(z);y.x=O*K,y.y=_*L,y.z=O*Y,p.push(y.x,y.y,y.z),f.push(0,L,0),I.x=Y*.5+.5,I.y=K*.5*L+.5,m.push(I.x,I.y),x++}for(let $=0;$<s;$++){let J=P+$,z=G+$;w===!0?d.push(z,z+1,J):d.push(z+1,z,J),b+=3}l.addGroup(g,b,w===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var no=new X,io=new X,kc=new X,so=new fi,Fr=class extends dn{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Us*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],d=["a","b","c"],p=new Array(3),f=new Map,m=[];for(let x=0;x<c;x+=3){a?(l[0]=a.getX(x),l[1]=a.getX(x+1),l[2]=a.getX(x+2)):(l[0]=x,l[1]=x+1,l[2]=x+2);let{a:S,b:_,c:g}=so;if(S.fromBufferAttribute(o,l[0]),_.fromBufferAttribute(o,l[1]),g.fromBufferAttribute(o,l[2]),so.getNormal(kc),p[0]=`${Math.round(S.x*s)},${Math.round(S.y*s)},${Math.round(S.z*s)}`,p[1]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,p[2]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,!(p[0]===p[1]||p[1]===p[2]||p[2]===p[0]))for(let M=0;M<3;M++){let C=(M+1)%3,w=p[M],P=p[C],I=so[d[M]],y=so[d[C]],b=`${w}_${P}`,O=`${P}_${w}`,L=f.get(O);L?(kc.dot(L.normal)<=r&&(m.push(I.x,I.y,I.z),m.push(y.x,y.y,y.z)),f.set(O,null)):f.has(b)||f.set(b,{index0:l[M],index1:l[C],normal:kc.clone()})}}for(let x of f.values())if(x){let{index0:S,index1:_}=x;no.fromBufferAttribute(o,S),io.fromBufferAttribute(o,_),m.push(no.x,no.y,no.z),m.push(io.x,io.y,io.z)}this.setAttribute("position",new Ot(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let d=i[s],f=i[s+1]-d,m=(a-d)/f;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new ye:new X);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new X,s=[],r=[],a=[],o=new X,c=new Et;for(let m=0;m<=e;m++){let x=m/e;s[m]=this.getTangentAt(x,new X)}r[0]=new X,a[0]=new X;let l=Number.MAX_VALUE,d=Math.abs(s[0].x),p=Math.abs(s[0].y),f=Math.abs(s[0].z);d<=l&&(l=d,i.set(1,0,0)),p<=l&&(l=p,i.set(0,1,0)),f<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(lt(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(o,x))}a[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(lt(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(m=-m);for(let x=1;x<=e;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],m*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},qs=class extends Cn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ye){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let d=Math.cos(this.aRotation),p=Math.sin(this.aRotation),f=c-this.aX,m=l-this.aY;c=f*d-m*p+this.aX,l=f*p+m*d+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Io=class extends qs{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Nh(){let n=0,e=0,t=0,i=0;function s(r,a,o,c){n=r,e=o,t=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,d,p){let f=(a-r)/l-(o-r)/(l+d)+(o-a)/d,m=(o-a)/d-(c-a)/(d+p)+(c-o)/p;f*=d,m*=d,s(a,o,f,m)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var ud=new X,dd=new X,Vc=new Nh,Gc=new Nh,Hc=new Nh,Po=class extends Cn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new X){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,d;this.closed||o>0?l=s[(o-1)%r]:(dd.subVectors(s[0],s[1]).add(s[0]),l=dd);let p=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?d=s[(o+2)%r]:(ud.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=ud),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(p),m),S=Math.pow(p.distanceToSquared(f),m),_=Math.pow(f.distanceToSquared(d),m);S<1e-4&&(S=1),x<1e-4&&(x=S),_<1e-4&&(_=S),Vc.initNonuniformCatmullRom(l.x,p.x,f.x,d.x,x,S,_),Gc.initNonuniformCatmullRom(l.y,p.y,f.y,d.y,x,S,_),Hc.initNonuniformCatmullRom(l.z,p.z,f.z,d.z,x,S,_)}else this.curveType==="catmullrom"&&(Vc.initCatmullRom(l.x,p.x,f.x,d.x,this.tension),Gc.initCatmullRom(l.y,p.y,f.y,d.y,this.tension),Hc.initCatmullRom(l.z,p.z,f.z,d.z,this.tension));return i.set(Vc.calc(c),Gc.calc(c),Hc.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new X().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function fd(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,c=n*o;return(2*t-2*i+r+a)*c+(-3*t+3*i-2*r-a)*o+r*n+t}function eg(n,e){let t=1-n;return t*t*e}function tg(n,e){return 2*(1-n)*n*e}function ng(n,e){return n*n*e}function Sr(n,e,t,i){return eg(n,e)+tg(n,t)+ng(n,i)}function ig(n,e){let t=1-n;return t*t*t*e}function sg(n,e){let t=1-n;return 3*t*t*n*e}function rg(n,e){return 3*(1-n)*n*n*e}function ag(n,e){return n*n*n*e}function Mr(n,e,t,i,s){return ig(n,e)+sg(n,t)+rg(n,i)+ag(n,s)}var Br=class extends Cn{constructor(e=new ye,t=new ye,i=new ye,s=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ye){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Mr(e,s.x,r.x,a.x,o.x),Mr(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Lo=class extends Cn{constructor(e=new X,t=new X,i=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new X){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Mr(e,s.x,r.x,a.x,o.x),Mr(e,s.y,r.y,a.y,o.y),Mr(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},zr=class extends Cn{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},No=class extends Cn{constructor(e=new X,t=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new X){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new X){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},kr=class extends Cn{constructor(e=new ye,t=new ye,i=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ye){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Sr(e,s.x,r.x,a.x),Sr(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Do=class extends Cn{constructor(e=new X,t=new X,i=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new X){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Sr(e,s.x,r.x,a.x),Sr(e,s.y,r.y,a.y),Sr(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vr=class extends Cn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],d=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return i.set(fd(o,c.x,l.x,d.x,p.x),fd(o,c.y,l.y,d.y,p.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ye().fromArray(s))}return this}},jc=Object.freeze({__proto__:null,ArcCurve:Io,CatmullRomCurve3:Po,CubicBezierCurve:Br,CubicBezierCurve3:Lo,EllipseCurve:qs,LineCurve:zr,LineCurve3:No,QuadraticBezierCurve:kr,QuadraticBezierCurve3:Do,SplineCurve:Vr}),Oo=class extends Cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let d=c[l];i&&i.equals(d)||(t.push(d),i=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new jc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ss=class extends Oo{constructor(e){super(),this.type="Path",this.currentPoint=new ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new zr(this.currentPoint.clone(),new ye(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new kr(this.currentPoint.clone(),new ye(e,t),new ye(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Br(this.currentPoint.clone(),new ye(e,t),new ye(i,s),new ye(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Vr(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,c){let l=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+l,t+d,i,s,r,a,o,c),this}absellipse(e,t,i,s,r,a,o,c){let l=new qs(e,t,i,s,r,a,o,c);if(this.curves.length>0){let p=l.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(l);let d=l.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},rs=class extends ss{constructor(e){super(e),this.uuid=us(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new ss().fromJSON(s))}return this}};function og(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=ff(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(i&&(r=dg(n,e,r,t)),n.length>80*t){o=n[0],c=n[1];let d=o,p=c;for(let f=t;f<s;f+=t){let m=n[f],x=n[f+1];m<o&&(o=m),x<c&&(c=x),m>d&&(d=m),x>p&&(p=x)}l=Math.max(d-o,p-c),l=l!==0?32767/l:0}return Gr(r,a,t,o,c,l,0),a}function ff(n,e,t,i,s){let r;if(s===bg(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=pd(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=pd(a/i|0,n[a],n[a+1],r);return r&&Ys(r,r.next)&&($r(r),r=r.next),r}function as(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Ys(t,t.next)||Dt(t.prev,t,t.next)===0)){if($r(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Gr(n,e,t,i,s,r,a){if(!n)return;!a&&r&&_g(n,i,s,r);let o=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?cg(n,i,s,r):lg(n)){e.push(c.i,n.i,l.i),$r(n),n=l.next,o=l.next;continue}if(n=l,n===o){a?a===1?(n=hg(as(n),e),Gr(n,e,t,i,s,r,2)):a===2&&ug(n,e,t,i,s,r):Gr(as(n),e,t,i,s,r,1);break}}}function lg(n){let e=n.prev,t=n,i=n.next;if(Dt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,c=t.y,l=i.y,d=Math.min(s,r,a),p=Math.min(o,c,l),f=Math.max(s,r,a),m=Math.max(o,c,l),x=i.next;for(;x!==e;){if(x.x>=d&&x.x<=f&&x.y>=p&&x.y<=m&&xr(s,o,r,c,a,l,x.x,x.y)&&Dt(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function cg(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Dt(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,d=s.y,p=r.y,f=a.y,m=Math.min(o,c,l),x=Math.min(d,p,f),S=Math.max(o,c,l),_=Math.max(d,p,f),g=Zc(m,x,e,t,i),M=Zc(S,_,e,t,i),C=n.prevZ,w=n.nextZ;for(;C&&C.z>=g&&w&&w.z<=M;){if(C.x>=m&&C.x<=S&&C.y>=x&&C.y<=_&&C!==s&&C!==a&&xr(o,d,c,p,l,f,C.x,C.y)&&Dt(C.prev,C,C.next)>=0||(C=C.prevZ,w.x>=m&&w.x<=S&&w.y>=x&&w.y<=_&&w!==s&&w!==a&&xr(o,d,c,p,l,f,w.x,w.y)&&Dt(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;C&&C.z>=g;){if(C.x>=m&&C.x<=S&&C.y>=x&&C.y<=_&&C!==s&&C!==a&&xr(o,d,c,p,l,f,C.x,C.y)&&Dt(C.prev,C,C.next)>=0)return!1;C=C.prevZ}for(;w&&w.z<=M;){if(w.x>=m&&w.x<=S&&w.y>=x&&w.y<=_&&w!==s&&w!==a&&xr(o,d,c,p,l,f,w.x,w.y)&&Dt(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function hg(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Ys(i,s)&&mf(i,t,t.next,s)&&Hr(i,s)&&Hr(s,i)&&(e.push(i.i,t.i,s.i),$r(t),$r(t.next),t=n=s),t=t.next}while(t!==n);return as(t)}function ug(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&vg(a,o)){let c=gf(a,o);a=as(a,a.next),c=as(c,c.next),Gr(a,e,t,i,s,r,0),Gr(c,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function dg(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,c=r<a-1?e[r+1]*i:n.length,l=ff(n,o,c,i,!1);l===l.next&&(l.steiner=!0),s.push(yg(l))}s.sort(fg);for(let r=0;r<s.length;r++)t=pg(s[r],t);return t}function fg(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function pg(n,e){let t=mg(n,e);if(!t)return e;let i=gf(t,n);return as(i,i.next),as(t,t.next)}function mg(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(Ys(n,t))return t;do{if(Ys(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let p=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=i&&p>r&&(r=p,a=t.x<t.next.x?t:t.next,p===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,d=1/0;t=a;do{if(i>=t.x&&t.x>=c&&i!==t.x&&pf(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){let p=Math.abs(s-t.y)/(i-t.x);Hr(t,n)&&(p<d||p===d&&(t.x>a.x||t.x===a.x&&gg(a,t)))&&(a=t,d=p)}t=t.next}while(t!==o);return a}function gg(n,e){return Dt(n.prev,n,e.prev)<0&&Dt(e.next,n,n.next)<0}function _g(n,e,t,i){let s=n;do s.z===0&&(s.z=Zc(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,xg(s)}function xg(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Zc(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function yg(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function pf(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function xr(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&pf(n,e,t,i,s,r,a,o)}function vg(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Sg(n,e)&&(Hr(n,e)&&Hr(e,n)&&Mg(n,e)&&(Dt(n.prev,n,e.prev)||Dt(n,e.prev,e))||Ys(n,e)&&Dt(n.prev,n,n.next)>0&&Dt(e.prev,e,e.next)>0)}function Dt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ys(n,e){return n.x===e.x&&n.y===e.y}function mf(n,e,t,i){let s=ao(Dt(n,e,t)),r=ao(Dt(n,e,i)),a=ao(Dt(t,i,n)),o=ao(Dt(t,i,e));return!!(s!==r&&a!==o||s===0&&ro(n,t,e)||r===0&&ro(n,i,e)||a===0&&ro(t,n,i)||o===0&&ro(t,e,i))}function ro(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function ao(n){return n>0?1:n<0?-1:0}function Sg(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&mf(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Hr(n,e){return Dt(n.prev,n,n.next)<0?Dt(n,e,n.next)>=0&&Dt(n,n.prev,e)>=0:Dt(n,e,n.prev)<0||Dt(n,n.next,e)<0}function Mg(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function gf(n,e){let t=Jc(n.i,n.x,n.y),i=Jc(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function pd(n,e,t,i){let s=Jc(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function $r(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Jc(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function bg(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Kc=class{static triangulate(e,t,i=2){return og(e,t,i)}},Kn=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];md(e),gd(i,e);let a=e.length;t.forEach(md);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,gd(i,t[c]);let o=Kc.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function md(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function gd(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Wr=class n extends dn{constructor(e=new rs([new ye(.5,.5),new ye(-.5,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new Ot(s,3)),this.setAttribute("uv",new Ot(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:m-.1,S=t.bevelOffset!==void 0?t.bevelOffset:0,_=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:Eg,C,w=!1,P,I,y,b;if(g){C=g.getSpacedPoints(d),w=!0,f=!1;let re=g.isCatmullRomCurve3?g.closed:!1;P=g.computeFrenetFrames(d,re),I=new X,y=new X,b=new X}f||(_=0,m=0,x=0,S=0);let O=o.extractPoints(l),L=O.shape,G=O.holes;if(!Kn.isClockWise(L)){L=L.reverse();for(let re=0,pe=G.length;re<pe;re++){let xe=G[re];Kn.isClockWise(xe)&&(G[re]=xe.reverse())}}function J(re){let xe=10000000000000001e-36,Ie=re[0];for(let le=1;le<=re.length;le++){let Je=le%re.length,Ue=re[Je],nt=Ue.x-Ie.x,at=Ue.y-Ie.y,ve=nt*nt+at*at,B=Math.max(Math.abs(Ue.x),Math.abs(Ue.y),Math.abs(Ie.x),Math.abs(Ie.y)),be=xe*B*B;if(ve<=be){re.splice(Je,1),le--;continue}Ie=Ue}}J(L),G.forEach(J);let z=G.length,Y=L;for(let re=0;re<z;re++){let pe=G[re];L=L.concat(pe)}function K(re,pe,xe){return pe||Ke("ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(pe,xe)}let j=L.length;function de(re,pe,xe){let Ie,le,Je,Ue=re.x-pe.x,nt=re.y-pe.y,at=xe.x-re.x,ve=xe.y-re.y,B=Ue*Ue+nt*nt,be=Ue*ve-nt*at;if(Math.abs(be)>Number.EPSILON){let Ve=Math.sqrt(B),ke=Math.sqrt(at*at+ve*ve),me=pe.x-nt/Ve,gt=pe.y+Ue/Ve,Me=xe.x-ve/ke,N=xe.y+at/ke,u=((Me-me)*ve-(N-gt)*at)/(Ue*ve-nt*at);Ie=me+Ue*u-re.x,le=gt+nt*u-re.y;let h=Ie*Ie+le*le;if(h<=2)return new ye(Ie,le);Je=Math.sqrt(h/2)}else{let Ve=!1;Ue>Number.EPSILON?at>Number.EPSILON&&(Ve=!0):Ue<-Number.EPSILON?at<-Number.EPSILON&&(Ve=!0):Math.sign(nt)===Math.sign(ve)&&(Ve=!0),Ve?(Ie=-nt,le=Ue,Je=Math.sqrt(B)):(Ie=Ue,le=nt,Je=Math.sqrt(B/2))}return new ye(Ie/Je,le/Je)}let ne=[];for(let re=0,pe=Y.length,xe=pe-1,Ie=re+1;re<pe;re++,xe++,Ie++)xe===pe&&(xe=0),Ie===pe&&(Ie=0),ne[re]=de(Y[re],Y[xe],Y[Ie]);let ae=[],ue,Ce=ne.concat();for(let re=0,pe=z;re<pe;re++){let xe=G[re];ue=[];for(let Ie=0,le=xe.length,Je=le-1,Ue=Ie+1;Ie<le;Ie++,Je++,Ue++)Je===le&&(Je=0),Ue===le&&(Ue=0),ue[Ie]=de(xe[Ie],xe[Je],xe[Ue]);ae.push(ue),Ce=Ce.concat(ue)}let Oe;if(_===0)Oe=Kn.triangulateShape(Y,G);else{let re=[],pe=[];for(let xe=0;xe<_;xe++){let Ie=xe/_,le=m*Math.cos(Ie*Math.PI/2),Je=x*Math.sin(Ie*Math.PI/2)+S;for(let Ue=0,nt=Y.length;Ue<nt;Ue++){let at=K(Y[Ue],ne[Ue],Je);Ne(at.x,at.y,-le),Ie===0&&re.push(at)}for(let Ue=0,nt=z;Ue<nt;Ue++){let at=G[Ue];ue=ae[Ue];let ve=[];for(let B=0,be=at.length;B<be;B++){let Ve=K(at[B],ue[B],Je);Ne(Ve.x,Ve.y,-le),Ie===0&&ve.push(Ve)}Ie===0&&pe.push(ve)}}Oe=Kn.triangulateShape(re,pe)}let oe=Oe.length,Se=x+S;for(let re=0;re<j;re++){let pe=f?K(L[re],Ce[re],Se):L[re];w?(y.copy(P.normals[0]).multiplyScalar(pe.x),I.copy(P.binormals[0]).multiplyScalar(pe.y),b.copy(C[0]).add(y).add(I),Ne(b.x,b.y,b.z)):Ne(pe.x,pe.y,0)}for(let re=1;re<=d;re++)for(let pe=0;pe<j;pe++){let xe=f?K(L[pe],Ce[pe],Se):L[pe];w?(y.copy(P.normals[re]).multiplyScalar(xe.x),I.copy(P.binormals[re]).multiplyScalar(xe.y),b.copy(C[re]).add(y).add(I),Ne(b.x,b.y,b.z)):Ne(xe.x,xe.y,p/d*re)}for(let re=_-1;re>=0;re--){let pe=re/_,xe=m*Math.cos(pe*Math.PI/2),Ie=x*Math.sin(pe*Math.PI/2)+S;for(let le=0,Je=Y.length;le<Je;le++){let Ue=K(Y[le],ne[le],Ie);Ne(Ue.x,Ue.y,p+xe)}for(let le=0,Je=G.length;le<Je;le++){let Ue=G[le];ue=ae[le];for(let nt=0,at=Ue.length;nt<at;nt++){let ve=K(Ue[nt],ue[nt],Ie);w?Ne(ve.x,ve.y+C[d-1].y,C[d-1].x+xe):Ne(ve.x,ve.y,p+xe)}}}Ae(),$e();function Ae(){let re=s.length/3;if(f){let pe=0,xe=j*pe;for(let Ie=0;Ie<oe;Ie++){let le=Oe[Ie];ut(le[2]+xe,le[1]+xe,le[0]+xe)}pe=d+_*2,xe=j*pe;for(let Ie=0;Ie<oe;Ie++){let le=Oe[Ie];ut(le[0]+xe,le[1]+xe,le[2]+xe)}}else{for(let pe=0;pe<oe;pe++){let xe=Oe[pe];ut(xe[2],xe[1],xe[0])}for(let pe=0;pe<oe;pe++){let xe=Oe[pe];ut(xe[0]+j*d,xe[1]+j*d,xe[2]+j*d)}}i.addGroup(re,s.length/3-re,0)}function $e(){let re=s.length/3,pe=0;_e(Y,pe),pe+=Y.length;for(let xe=0,Ie=G.length;xe<Ie;xe++){let le=G[xe];_e(le,pe),pe+=le.length}i.addGroup(re,s.length/3-re,1)}function _e(re,pe){let xe=re.length;for(;--xe>=0;){let Ie=xe,le=xe-1;le<0&&(le=re.length-1);for(let Je=0,Ue=d+_*2;Je<Ue;Je++){let nt=j*Je,at=j*(Je+1),ve=pe+Ie+nt,B=pe+le+nt,be=pe+le+at,Ve=pe+Ie+at;Be(ve,B,be,Ve)}}}function Ne(re,pe,xe){c.push(re),c.push(pe),c.push(xe)}function ut(re,pe,xe){qe(re),qe(pe),qe(xe);let Ie=s.length/3,le=M.generateTopUV(i,s,Ie-3,Ie-2,Ie-1);et(le[0]),et(le[1]),et(le[2])}function Be(re,pe,xe,Ie){qe(re),qe(pe),qe(Ie),qe(pe),qe(xe),qe(Ie);let le=s.length/3,Je=M.generateSideWallUV(i,s,le-6,le-3,le-2,le-1);et(Je[0]),et(Je[1]),et(Je[3]),et(Je[1]),et(Je[2]),et(Je[3])}function qe(re){s.push(c[re*3+0]),s.push(c[re*3+1]),s.push(c[re*3+2])}function et(re){r.push(re.x),r.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Ag(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new jc[s.type]().fromJSON(s)),new n(i,e.options)}},Eg={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],c=e[i*3+1],l=e[s*3],d=e[s*3+1];return[new ye(r,a),new ye(o,c),new ye(l,d)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[i*3],d=e[i*3+1],p=e[i*3+2],f=e[s*3],m=e[s*3+1],x=e[s*3+2],S=e[r*3],_=e[r*3+1],g=e[r*3+2];return Math.abs(o-d)<Math.abs(a-l)?[new ye(a,1-c),new ye(l,1-p),new ye(f,1-x),new ye(S,1-g)]:[new ye(o,1-c),new ye(d,1-p),new ye(m,1-x),new ye(_,1-g)]}};function Ag(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Xr=class n extends dn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,d=c+1,p=e/o,f=t/c,m=[],x=[],S=[],_=[];for(let g=0;g<d;g++){let M=g*f-a;for(let C=0;C<l;C++){let w=C*p-r;x.push(w,-M,0),S.push(0,0,1),_.push(C/o),_.push(1-g/c)}}for(let g=0;g<c;g++)for(let M=0;M<o;M++){let C=M+l*g,w=M+l*(g+1),P=M+1+l*(g+1),I=M+1+l*g;m.push(C,w,I),m.push(w,P,I)}this.setIndex(m),this.setAttribute("position",new Ot(x,3)),this.setAttribute("normal",new Ot(S,3)),this.setAttribute("uv",new Ot(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var qr=class n extends dn{constructor(e=new rs([new ye(0,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let d=0;d<e.length;d++)l(e[d]),this.addGroup(o,c,d),o+=c,c=0;this.setIndex(i),this.setAttribute("position",new Ot(s,3)),this.setAttribute("normal",new Ot(r,3)),this.setAttribute("uv",new Ot(a,2));function l(d){let p=s.length/3,f=d.extractPoints(t),m=f.shape,x=f.holes;Kn.isClockWise(m)===!1&&(m=m.reverse());for(let _=0,g=x.length;_<g;_++){let M=x[_];Kn.isClockWise(M)===!0&&(x[_]=M.reverse())}let S=Kn.triangulateShape(m,x);for(let _=0,g=x.length;_<g;_++){let M=x[_];m=m.concat(M)}for(let _=0,g=m.length;_<g;_++){let M=m[_];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let _=0,g=S.length;_<g;_++){let M=S[_],C=M[0]+p,w=M[1]+p,P=M[2]+p;i.push(C,w,P),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Tg(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};function Tg(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}function ds(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(_d(s))s.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(_d(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function rn(n){let e={};for(let t=0;t<n.length;t++){let i=ds(n[t]);for(let s in i)e[s]=i[s]}return e}function _d(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function wg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Dh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}var _f={clone:ds,merge:rn},Rg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ti=class extends xi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rg,this.fragmentShader=Cg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ds(e.uniforms),this.uniformsGroups=wg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new ct().setHex(s.value);break;case"v2":this.uniforms[i].value=new ye().fromArray(s.value);break;case"v3":this.uniforms[i].value=new X().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Pt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new tt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Et().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Uo=class extends ti{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Yr=class extends xi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fl,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Fo=class extends xi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Bo=class extends xi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ns(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function oo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Fi=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},zo=class extends Fi{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xc,endingEnd:Xc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case qc:r=e,o=2*t-i;break;case Yc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case qc:a=e,c=2*i-t;break;case Yc:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,d=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,m=this._weightNext,x=(i-t)/(s-t),S=x*x,_=S*x,g=-f*_+2*f*S-f*x,M=(1+f)*_+(-1.5-2*f)*S+(-.5+f)*x+1,C=(-1-m)*_+(1.5+m)*S+.5*x,w=m*_-m*S;for(let P=0;P!==o;++P)r[P]=g*a[d+P]+M*a[l+P]+C*a[c+P]+w*a[p+P];return r}},ko=class extends Fi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=(i-t)/(s-t),p=1-d;for(let f=0;f!==o;++f)r[f]=a[l+f]*p+a[c+f]*d;return r}},Vo=class extends Fi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Go=class extends Fi{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=this.inTangents,p=this.outTangents;if(!d||!p){let x=(i-t)/(s-t),S=1-x;for(let _=0;_!==o;++_)r[_]=a[l+_]*S+a[c+_]*x;return r}let f=o*2,m=e-1;for(let x=0;x!==o;++x){let S=a[l+x],_=a[c+x],g=m*f+x*2,M=p[g],C=p[g+1],w=e*f+x*2,P=d[w],I=d[w+1],y=Pg(i,t,M,P,s);r[x]=xf(y,S,C,I,_)}return r}};function xf(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Ig(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Pg(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=xf(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let c=Ig(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var In=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ns(t,this.TimeBufferType),this.values=Ns(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ns(e.times,Array),values:Ns(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),oo(e.settings)&&(i.settings={inTangents:Ns(e.settings.inTangents,Array),outTangents:Ns(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Go(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case br:t=this.InterpolantFactoryMethodDiscrete;break;case Mo:t=this.InterpolantFactoryMethodLinear;break;case ho:t=this.InterpolantFactoryMethodSmooth;break;case Wc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ze("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return br;case this.InterpolantFactoryMethodLinear:return Mo;case this.InterpolantFactoryMethodSmooth:return ho;case this.InterpolantFactoryMethodBezier:return Wc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;oo(this.settings)&&(xd(this.settings.inTangents,e),xd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;oo(this.settings)&&(yd(this.settings.inTangents,e),yd(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ke("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){Ke("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Ke("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&vm(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Ke("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ho,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],d=e[o+1];if(l!==d&&(o!==1||l!==e[0]))if(s)c=!0;else{let p=o*i,f=p-i,m=p+i;for(let x=0;x!==i;++x){let S=t[p+x];if(S!==t[f+x]||S!==t[m+x]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let p=o*i,f=a*i;for(let m=0;m!==i;++m)t[f+m]=t[p+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,oo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function xd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function yd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=Mo;var Bi=class extends In{constructor(e,t,i){super(e,t,i)}};Bi.prototype.ValueTypeName="bool";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=br;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ho=class extends In{constructor(e,t,i,s){super(e,t,i,s)}};Ho.prototype.ValueTypeName="color";var $o=class extends In{constructor(e,t,i,s){super(e,t,i,s)}};$o.prototype.ValueTypeName="number";var Wo=class extends Fi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let d=l+o;l!==d;l+=4)wn.slerpFlat(r,0,a,l-o,a,l,c);return r}},jr=class extends In{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Wo(this.times,this.values,this.getValueSize(),e)}};jr.prototype.ValueTypeName="quaternion";jr.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends In{constructor(e,t,i){super(e,t,i)}};zi.prototype.ValueTypeName="string";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=br;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Xo=class extends In{constructor(e,t,i,s){super(e,t,i,s)}};Xo.prototype.ValueTypeName="vector";var qo=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,p){return l.push(d,p),this},this.removeHandler=function(d){let p=l.indexOf(d);return p!==-1&&l.splice(p,2),this},this.getHandler=function(d){for(let p=0,f=l.length;p<f;p+=2){let m=l[p],x=l[p+1];if(m.global&&(m.lastIndex=0),m.test(d))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},yf=new qo,Yo=class{constructor(e){this.manager=e!==void 0?e:yf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Yo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zr=class extends Gt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ct(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Jr=class extends Zr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ct(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},$c=new Et,vd=new X,Sd=new X,jo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.mapType=xn,this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Oi,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;vd.setFromMatrixPosition(e.matrixWorld),t.position.copy(vd),Sd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){$c.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix($c,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===zs||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply($c)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},lo=new X,co=new wn,Zn=new X,Kr=class extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(lo,co,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lo,co,Zn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(lo,co,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lo,co,Zn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ni=new X,Md=new ye,bd=new ye,hn=class extends Kr{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Vs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Us*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vs*2*Math.atan(Math.tan(Us*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z)}getViewSize(e,t){return this.getViewBounds(e,Md,bd),t.subVectors(bd,Md)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Us*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Qr=class extends Kr{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Qc=class extends jo{constructor(){super(new Qr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ea=class extends Zr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.shadow=new Qc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ds=-90,Os=1,js=class extends Gt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hn(Ds,Os,e,t);s.layers=this.layers,this.add(s);let r=new hn(Ds,Os,e,t);r.layers=this.layers,this.add(r);let a=new hn(Ds,Os,e,t);a.layers=this.layers,this.add(a);let o=new hn(Ds,Os,e,t);o.layers=this.layers,this.add(o);let c=new hn(Ds,Os,e,t);c.layers=this.layers,this.add(c);let l=new hn(Ds,Os,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Ln)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===zs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,d]=this.children,p=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=S,e.setRenderTarget(i,5,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(p,f,m),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Zo=class extends hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Oh="\\[\\]\\.:\\/",Lg=new RegExp("["+Oh+"]","g"),Uh="[^"+Oh+"]",Ng="[^"+Oh.replace("\\.","")+"]",Dg=/((?:WC+[\/:])*)/.source.replace("WC",Uh),Og=/(WCOD+)?/.source.replace("WCOD",Ng),Ug=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uh),Fg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uh),Bg=new RegExp("^"+Dg+Og+Ug+Fg+"$"),zg=["material","materials","bones","map"],eh=class{constructor(e,t,i){let s=i||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ct=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Lg,"")}static parseTrackName(e){let t=Bg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);zg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===l){l=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Ke("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=eh;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var JS=new Float32Array(1);var Ed=new Et,ta=class{constructor(e,t,i=0,s=1/0){this.ray=new Di(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Hs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ke("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ed.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ed),this}intersectObject(e,t=!0,i=[]){return th(e,this,i,t),i.sort(Ad),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)th(e[s],this,i,t);return i.sort(Ad),i}};function Ad(n,e){return n.distance-e.distance}function th(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)th(r[a],e,t,!0)}}var Zs=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=lt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(lt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Gh=class Gh{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Gh.prototype.isMatrix2=!0;var nh=Gh;var na=class extends Hn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Fh(n,e,t,i){let s=kg(i);switch(t){case Mh:return n*e;case Eh:return n*e/s.components*s.byteLength;case sl:return n*e/s.components*s.byteLength;case Hi:return n*e*2/s.components*s.byteLength;case rl:return n*e*2/s.components*s.byteLength;case bh:return n*e*3/s.components*s.byteLength;case qn:return n*e*4/s.components*s.byteLength;case al:return n*e*4/s.components*s.byteLength;case ra:case aa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case oa:case la:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ll:case hl:return Math.max(n,16)*Math.max(e,8)/4;case ol:case cl:return Math.max(n,8)*Math.max(e,8)/2;case ul:case dl:case pl:case ml:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case fl:case ca:case gl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _l:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case xl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case yl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case vl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Sl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ml:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case bl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case El:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Al:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Tl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case wl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Rl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Cl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Il:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Pl:case Ll:case Nl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Dl:case Ol:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ha:case Ul:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function kg(n){switch(n){case xn:case xh:return{byteLength:1,components:1};case er:case yh:case Xn:return{byteLength:2,components:1};case nl:case il:return{byteLength:2,components:4};case $n:case tl:case Wn:return{byteLength:4,components:1};case vh:case Sh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Vf(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Gg(n){let e=new WeakMap;function t(o,c){let l=o.array,d=o.usage,p=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,d),o.onUploadCallback();let m;if(l instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=n.SHORT;else if(l instanceof Uint32Array)m=n.UNSIGNED_INT;else if(l instanceof Int32Array)m=n.INT;else if(l instanceof Int8Array)m=n.BYTE;else if(l instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,c,l){let d=c.array,p=c.updateRanges;if(n.bindBuffer(l,o),p.length===0)n.bufferSubData(l,0,d);else{p.sort((m,x)=>m.start-x.start);let f=0;for(let m=1;m<p.length;m++){let x=p[f],S=p[m];S.start<=x.start+x.count+1?x.count=Math.max(x.count,S.start+S.count-x.start):(++f,p[f]=S)}p.length=f+1;for(let m=0,x=p.length;m<x;m++){let S=p[m];n.bufferSubData(l,S.start*d.BYTES_PER_ELEMENT,d,S.start,S.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Hg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$g=`#ifdef USE_ALPHAHASH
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
#endif`,Wg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jg=`#ifdef USE_AOMAP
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
#endif`,Zg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jg=`#ifdef USE_BATCHING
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
#endif`,Kg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,e0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,t0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,n0=`#ifdef USE_IRIDESCENCE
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
#endif`,i0=`#ifdef USE_BUMPMAP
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
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,a0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,l0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,c0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,h0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,u0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,d0=`#define PI 3.141592653589793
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
} // validated`,f0=`vec3 transformedNormal = objectNormal;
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
#endif`,p0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,m0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,g0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,x0="gl_FragColor = linearToOutputTexel( gl_FragColor );",y0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,v0=`#ifdef USE_ENVMAP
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
#endif`,S0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,M0=`#ifdef USE_ENVMAP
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
#endif`,b0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,E0=`#ifdef USE_ENVMAP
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
#endif`,A0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,T0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,w0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,R0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,C0=`#ifdef USE_GRADIENTMAP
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
}`,I0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,P0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,L0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,N0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,D0=`#ifdef USE_ENVMAP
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
#endif`,O0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,U0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,F0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,B0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,z0=`PhysicalMaterial material;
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
#endif`,k0=`uniform sampler2D dfgLUT;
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
}`,V0=`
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
#endif`,G0=`#if defined( RE_IndirectDiffuse )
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
#endif`,H0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,W0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,X0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,q0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Y0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,j0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Z0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,J0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,K0=`#if defined( USE_POINTS_UV )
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
#endif`,Q0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,e_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,t_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,n_=`#if defined( USE_MORPHCOLORS )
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
#endif`,i_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s_=`#ifdef USE_MORPHTARGETS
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
#endif`,r_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,o_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,l_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,u_=`#ifdef USE_NORMALMAP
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
#endif`,d_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,f_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,p_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,m_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,g_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,__=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,x_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,y_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,v_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,S_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,M_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,b_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,E_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,A_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,w_=`float getShadowMask() {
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
}`,R_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,C_=`#ifdef USE_SKINNING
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
#endif`,I_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,P_=`#ifdef USE_SKINNING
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
#endif`,L_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,N_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,D_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,O_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,U_=`#ifdef USE_TRANSMISSION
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
#endif`,F_=`#ifdef USE_TRANSMISSION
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
#endif`,B_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,G_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,H_=`uniform sampler2D t2D;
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
}`,$_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W_=`uniform float backgroundBlurriness;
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
}`,X_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y_=`#include <common>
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
}`,j_=`#if DEPTH_PACKING == 3200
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
}`,Z_=`#define DISTANCE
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
}`,J_=`#define DISTANCE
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
}`,K_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Q_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ex=`uniform float scale;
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
}`,tx=`uniform vec3 diffuse;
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
}`,nx=`#include <common>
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
}`,ix=`uniform vec3 diffuse;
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
}`,sx=`#define LAMBERT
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
}`,rx=`#define LAMBERT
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
}`,ax=`#define MATCAP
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
}`,ox=`#define MATCAP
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
}`,lx=`#define NORMAL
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
}`,cx=`#define NORMAL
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
}`,hx=`#define PHONG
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
}`,ux=`#define PHONG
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
}`,dx=`#define STANDARD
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
}`,fx=`#define STANDARD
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
}`,px=`#define TOON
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
}`,mx=`#define TOON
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
}`,gx=`uniform float size;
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
}`,_x=`uniform vec3 diffuse;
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
}`,xx=`#include <common>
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
}`,yx=`uniform vec3 color;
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
}`,vx=`uniform float rotation;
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
}`,Sx=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:Hg,alphahash_pars_fragment:$g,alphamap_fragment:Wg,alphamap_pars_fragment:Xg,alphatest_fragment:qg,alphatest_pars_fragment:Yg,aomap_fragment:jg,aomap_pars_fragment:Zg,batching_pars_vertex:Jg,batching_vertex:Kg,begin_vertex:Qg,beginnormal_vertex:e0,bsdfs:t0,iridescence_fragment:n0,bumpmap_pars_fragment:i0,clipping_planes_fragment:s0,clipping_planes_pars_fragment:r0,clipping_planes_pars_vertex:a0,clipping_planes_vertex:o0,color_fragment:l0,color_pars_fragment:c0,color_pars_vertex:h0,color_vertex:u0,common:d0,defaultnormal_vertex:f0,displacementmap_pars_vertex:p0,displacementmap_vertex:m0,emissivemap_fragment:g0,emissivemap_pars_fragment:_0,colorspace_fragment:x0,colorspace_pars_fragment:y0,envmap_fragment:v0,envmap_common_pars_fragment:S0,envmap_pars_fragment:M0,envmap_pars_vertex:b0,envmap_physical_pars_fragment:D0,envmap_vertex:E0,fog_vertex:A0,fog_pars_vertex:T0,fog_fragment:w0,fog_pars_fragment:R0,gradientmap_pars_fragment:C0,lightmap_pars_fragment:I0,lights_lambert_fragment:P0,lights_lambert_pars_fragment:L0,lights_pars_begin:N0,lights_toon_fragment:O0,lights_toon_pars_fragment:U0,lights_phong_fragment:F0,lights_phong_pars_fragment:B0,lights_physical_fragment:z0,lights_physical_pars_fragment:k0,lights_fragment_begin:V0,lights_fragment_maps:G0,lights_fragment_end:H0,lightprobes_pars_fragment:$0,logdepthbuf_fragment:W0,logdepthbuf_pars_fragment:X0,logdepthbuf_pars_vertex:q0,logdepthbuf_vertex:Y0,map_fragment:j0,map_pars_fragment:Z0,map_particle_fragment:J0,map_particle_pars_fragment:K0,metalnessmap_fragment:Q0,metalnessmap_pars_fragment:e_,morphinstance_vertex:t_,morphcolor_vertex:n_,morphnormal_vertex:i_,morphtarget_pars_vertex:s_,morphtarget_vertex:r_,normal_fragment_begin:a_,normal_fragment_maps:o_,normal_pars_fragment:l_,normal_pars_vertex:c_,normal_vertex:h_,normalmap_pars_fragment:u_,clearcoat_normal_fragment_begin:d_,clearcoat_normal_fragment_maps:f_,clearcoat_pars_fragment:p_,iridescence_pars_fragment:m_,opaque_fragment:g_,packing:__,premultiplied_alpha_fragment:x_,project_vertex:y_,dithering_fragment:v_,dithering_pars_fragment:S_,roughnessmap_fragment:M_,roughnessmap_pars_fragment:b_,shadowmap_pars_fragment:E_,shadowmap_pars_vertex:A_,shadowmap_vertex:T_,shadowmask_pars_fragment:w_,skinbase_vertex:R_,skinning_pars_vertex:C_,skinning_vertex:I_,skinnormal_vertex:P_,specularmap_fragment:L_,specularmap_pars_fragment:N_,tonemapping_fragment:D_,tonemapping_pars_fragment:O_,transmission_fragment:U_,transmission_pars_fragment:F_,uv_pars_fragment:B_,uv_pars_vertex:z_,uv_vertex:k_,worldpos_vertex:V_,background_vert:G_,background_frag:H_,backgroundCube_vert:$_,backgroundCube_frag:W_,cube_vert:X_,cube_frag:q_,depth_vert:Y_,depth_frag:j_,distance_vert:Z_,distance_frag:J_,equirect_vert:K_,equirect_frag:Q_,linedashed_vert:ex,linedashed_frag:tx,meshbasic_vert:nx,meshbasic_frag:ix,meshlambert_vert:sx,meshlambert_frag:rx,meshmatcap_vert:ax,meshmatcap_frag:ox,meshnormal_vert:lx,meshnormal_frag:cx,meshphong_vert:hx,meshphong_frag:ux,meshphysical_vert:dx,meshphysical_frag:fx,meshtoon_vert:px,meshtoon_frag:mx,points_vert:gx,points_frag:_x,shadow_vert:xx,shadow_frag:yx,sprite_vert:vx,sprite_frag:Sx},Pe={common:{diffuse:{value:new ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new ct(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},si={basic:{uniforms:rn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:rn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new ct(0)},envMapIntensity:{value:1}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:rn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new ct(0)},specular:{value:new ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:rn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:rn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new ct(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:rn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:rn([Pe.points,Pe.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:rn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:rn([Pe.common,Pe.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:rn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:rn([Pe.sprite,Pe.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distance:{uniforms:rn([Pe.common,Pe.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distance_vert,fragmentShader:ht.distance_frag},shadow:{uniforms:rn([Pe.lights,Pe.fog,{color:{value:new ct(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};si.physical={uniforms:rn([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new ct(0)},specularColor:{value:new ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};var Bl={r:0,b:0,g:0},Mx=new Et,Gf=new tt;Gf.set(-1,0,0,0,1,0,0,0,1);function bx(n,e,t,i,s,r){let a=new ct(0),o=s===!0?0:1,c,l,d=null,p=0,f=null;function m(M){let C=M.isScene===!0?M.background:null;if(C&&C.isTexture){let w=M.backgroundBlurriness>0;C=e.get(C,w)}return C}function x(M){let C=!1,w=m(M);w===null?_(a,o):w&&w.isColor&&(_(w,1),C=!0);let P=n.xr.getEnvironmentBlendMode();P==="additive"?t.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||C)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(M,C){let w=m(C);w&&w.isCubeTexture?(l===void 0&&(l=new Nn(new Ui(1,1,1),new ti({name:"BackgroundCubeMaterial",uniforms:ds(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(P,I,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=w,l.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Mx.makeRotationFromEuler(C.backgroundRotation)).transpose(),w.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Gf),l.material.toneMapped=pt.getTransfer(w.colorSpace)!==bt,(d!==w||p!==w.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,d=w,p=w.version,f=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new Nn(new Xr(2,2),new ti({name:"BackgroundMaterial",uniforms:ds(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.toneMapped=pt.getTransfer(w.colorSpace)!==bt,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(d!==w||p!==w.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,d=w,p=w.version,f=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function _(M,C){M.getRGB(Bl,Dh(n)),t.buffers.color.setClear(Bl.r,Bl.g,Bl.b,C,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,C=1){a.set(M),o=C,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,_(a,o)},render:x,addToRenderList:S,dispose:g}}function Ex(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(G,$,J,z,Y){let K=!1,j=p(G,z,J,$);r!==j&&(r=j,l(r.object)),K=m(G,z,J,Y),K&&x(G,z,J,Y),Y!==null&&e.update(Y,n.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,w(G,$,J,z),Y!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function c(){return n.createVertexArray()}function l(G){return n.bindVertexArray(G)}function d(G){return n.deleteVertexArray(G)}function p(G,$,J,z){let Y=z.wireframe===!0,K=i[$.id];K===void 0&&(K={},i[$.id]=K);let j=G.isInstancedMesh===!0?G.id:0,de=K[j];de===void 0&&(de={},K[j]=de);let ne=de[J.id];ne===void 0&&(ne={},de[J.id]=ne);let ae=ne[Y];return ae===void 0&&(ae=f(c()),ne[Y]=ae),ae}function f(G){let $=[],J=[],z=[];for(let Y=0;Y<t;Y++)$[Y]=0,J[Y]=0,z[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:$,enabledAttributes:J,attributeDivisors:z,object:G,attributes:{},index:null}}function m(G,$,J,z){let Y=r.attributes,K=$.attributes,j=0,de=J.getAttributes();for(let ne in de)if(de[ne].location>=0){let ue=Y[ne],Ce=K[ne];if(Ce===void 0&&(ne==="instanceMatrix"&&G.instanceMatrix&&(Ce=G.instanceMatrix),ne==="instanceColor"&&G.instanceColor&&(Ce=G.instanceColor)),ue===void 0||ue.attribute!==Ce||Ce&&ue.data!==Ce.data)return!0;j++}return r.attributesNum!==j||r.index!==z}function x(G,$,J,z){let Y={},K=$.attributes,j=0,de=J.getAttributes();for(let ne in de)if(de[ne].location>=0){let ue=K[ne];ue===void 0&&(ne==="instanceMatrix"&&G.instanceMatrix&&(ue=G.instanceMatrix),ne==="instanceColor"&&G.instanceColor&&(ue=G.instanceColor));let Ce={};Ce.attribute=ue,ue&&ue.data&&(Ce.data=ue.data),Y[ne]=Ce,j++}r.attributes=Y,r.attributesNum=j,r.index=z}function S(){let G=r.newAttributes;for(let $=0,J=G.length;$<J;$++)G[$]=0}function _(G){g(G,0)}function g(G,$){let J=r.newAttributes,z=r.enabledAttributes,Y=r.attributeDivisors;J[G]=1,z[G]===0&&(n.enableVertexAttribArray(G),z[G]=1),Y[G]!==$&&(n.vertexAttribDivisor(G,$),Y[G]=$)}function M(){let G=r.newAttributes,$=r.enabledAttributes;for(let J=0,z=$.length;J<z;J++)$[J]!==G[J]&&(n.disableVertexAttribArray(J),$[J]=0)}function C(G,$,J,z,Y,K,j){j===!0?n.vertexAttribIPointer(G,$,J,Y,K):n.vertexAttribPointer(G,$,J,z,Y,K)}function w(G,$,J,z){S();let Y=z.attributes,K=J.getAttributes(),j=$.defaultAttributeValues;for(let de in K){let ne=K[de];if(ne.location>=0){let ae=Y[de];if(ae===void 0&&(de==="instanceMatrix"&&G.instanceMatrix&&(ae=G.instanceMatrix),de==="instanceColor"&&G.instanceColor&&(ae=G.instanceColor)),ae!==void 0){let ue=ae.normalized,Ce=ae.itemSize,Oe=e.get(ae);if(Oe===void 0)continue;let oe=Oe.buffer,Se=Oe.type,Ae=Oe.bytesPerElement,$e=Se===n.INT||Se===n.UNSIGNED_INT||ae.gpuType===tl;if(ae.isInterleavedBufferAttribute){let _e=ae.data,Ne=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,ut=ae.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let Be=0;Be<ne.locationSize;Be++)g(ne.location+Be,_e.meshPerAttribute);G.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Be=0;Be<ne.locationSize;Be++)_(ne.location+Be);n.bindBuffer(n.ARRAY_BUFFER,oe);for(let Be=0;Be<ne.locationSize;Be++)C(ne.location+Be,Ce/ne.locationSize,Se,ue,Ne*Ae,(ut+Ce/ne.locationSize*Be)*Ae,$e)}else{if(ae.isInstancedBufferAttribute){for(let _e=0;_e<ne.locationSize;_e++)g(ne.location+_e,ae.meshPerAttribute);G.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let _e=0;_e<ne.locationSize;_e++)_(ne.location+_e);n.bindBuffer(n.ARRAY_BUFFER,oe);for(let _e=0;_e<ne.locationSize;_e++)C(ne.location+_e,Ce/ne.locationSize,Se,ue,Ce*Ae,Ce/ne.locationSize*_e*Ae,$e)}}else if(j!==void 0){let ue=j[de];if(ue!==void 0)switch(ue.length){case 2:n.vertexAttrib2fv(ne.location,ue);break;case 3:n.vertexAttrib3fv(ne.location,ue);break;case 4:n.vertexAttrib4fv(ne.location,ue);break;default:n.vertexAttrib1fv(ne.location,ue)}}}}M()}function P(){O();for(let G in i){let $=i[G];for(let J in $){let z=$[J];for(let Y in z){let K=z[Y];for(let j in K)d(K[j].object),delete K[j];delete z[Y]}}delete i[G]}}function I(G){if(i[G.id]===void 0)return;let $=i[G.id];for(let J in $){let z=$[J];for(let Y in z){let K=z[Y];for(let j in K)d(K[j].object),delete K[j];delete z[Y]}}delete i[G.id]}function y(G){for(let $ in i){let J=i[$];for(let z in J){let Y=J[z];if(Y[G.id]===void 0)continue;let K=Y[G.id];for(let j in K)d(K[j].object),delete K[j];delete Y[G.id]}}}function b(G){for(let $ in i){let J=i[$],z=G.isInstancedMesh===!0?G.id:0,Y=J[z];if(Y!==void 0){for(let K in Y){let j=Y[K];for(let de in j)d(j[de].object),delete j[de];delete Y[K]}delete J[z],Object.keys(J).length===0&&delete i[$]}}}function O(){L(),a=!0,r!==s&&(r=s,l(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:O,resetDefaultState:L,dispose:P,releaseStatesOfGeometry:I,releaseStatesOfObject:b,releaseStatesOfProgram:y,initAttributes:S,enableAttribute:_,disableUnusedAttributes:M}}function Ax(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,d){d!==0&&(n.drawArraysInstanced(i,c,l,d),t.update(l,i,d))}function o(c,l,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,d);let f=0;for(let m=0;m<d;m++)f+=l[m];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Tx(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==qn&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let b=y===Xn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==xn&&y!==Wn&&!b&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",d=c(l);d!==l&&(Ze("WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),C=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=n.getParameter(n.MAX_SAMPLES),I=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:x,maxTextureSize:S,maxCubemapSize:_,maxAttributes:g,maxVertexUniforms:M,maxVaryings:C,maxFragmentUniforms:w,maxSamples:P,samples:I}}function wx(n){let e=this,t=null,i=0,s=!1,r=!1,a=new cn,o=new tt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let m=p.length!==0||f||i!==0||s;return s=f,i=p.length,m},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,f){t=d(p,f,0)},this.setState=function(p,f,m){let x=p.clippingPlanes,S=p.clipIntersection,_=p.clipShadows,g=n.get(p);if(!s||x===null||x.length===0||r&&!_)r?d(null):l();else{let M=r?0:i,C=M*4,w=g.clippingState||null;c.value=w,w=d(x,f,C,m);for(let P=0;P!==C;++P)w[P]=t[P];g.clippingState=w,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(p,f,m,x){let S=p!==null?p.length:0,_=null;if(S!==0){if(_=c.value,x!==!0||_===null){let g=m+S*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(_===null||_.length<g)&&(_=new Float32Array(g));for(let C=0,w=m;C!==S;++C,w+=4)a.copy(p[C]).applyMatrix4(M,o),a.normal.toArray(_,w),_[w+3]=a.constant}c.value=_,c.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,_}}var pa=class extends Rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Nr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ui(5,5,5),r=new ti({name:"CubemapFromEquirect",uniforms:ds(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:fn,blending:os});r.uniforms.tEquirect.value=t;let a=new Nn(s,r),o=t.minFilter;return t.minFilter===vi&&(t.minFilter=un),new js(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},vf=256,Rx=3,Cx=20,Hf=256,$f=16,Ix=3,Px=new X,Lx=new ct,kl=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new js(1,10,null),this._boxMesh=new Nn(new Ui(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=Px}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);let p=c.autoClear,f=c.autoClearColor,m=c.autoClearDepth,x=c.autoClearStencil,S=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,S===null&&(e.background=c.getClearColor(Lx));let _=new js(i,s,d);return _.position.copy(o),_.update(c,e),c.autoClear=p,c.autoClearColor=f,c.autoClearDepth=m,c.autoClearStencil=x,e.background=S,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(vf,Ph(e))}_fromTexture(e,t){e.mapping===cs||e.mapping===Qs?this._setSize(e.image.length===0?vf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Sf(e,!1,!1),i=Math.log2(e)-Rx;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Sf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===cs||e.mapping===Qs?(this._cubemapMaterial===null&&(this._cubemapMaterial=bf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Mf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Nx(),this._integrationMaterial=Dx());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/$f);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Ix)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(Hf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ox());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function Sf(n,e,t){return new pa(n,{minFilter:vi,generateMipmaps:e,type:Xn,colorSpace:Er,depthBuffer:t})}function ma(n,e,t){return new ti({name:n,uniforms:e,vertexShader:ht.cube_vert,fragmentShader:t,side:fn,blending:os,depthTest:!1,depthWrite:!1})}function Nx(){return ma("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Hf}u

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
	`)}function Dx(){return ma("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$f}},`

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
	`)}function Ox(){return ma("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Cx}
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
	`)}function Mf(){return ma("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function bf(){return ma("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ux(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,m=!1){return f==null?null:m?a(f):r(f)}function r(f){if(f&&f.isTexture){let m=f.mapping;if(m===Ko||m===Qo)if(e.has(f)){let x=e.get(f).texture;return o(x,f.mapping)}else{let x=f.image;if(x&&x.height>0){let S=new pa(x.height);return S.fromEquirectangularTexture(n,f),e.set(f,S),f.addEventListener("dispose",l),o(S.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let m=f.mapping,x=m===Ko||m===Qo,S=m===cs||m===Qs;if(x||S){let _=t.get(f),g=_!==void 0?_.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new kl(n)),_=x?i.fromEquirectangular(f,_):i.fromCubemap(f,_),_.texture.pmremVersion=f.pmremVersion,t.set(f,_),_.texture;if(_!==void 0)return _.texture;{let M=f.image;return x&&M&&M.height>0||S&&M&&c(M)?(i===null&&(i=new kl(n)),_=x?i.fromEquirectangular(f):i.fromCubemap(f),_.texture.pmremVersion=f.pmremVersion,t.set(f,_),f.addEventListener("dispose",d),_.texture):null}}}return f}function o(f,m){return m===Ko?f.mapping=cs:m===Qo&&(f.mapping=Qs),f}function c(f){let m=0,x=6;for(let S=0;S<x;S++)f[S]!==void 0&&m++;return m===x}function l(f){let m=f.target;m.removeEventListener("dispose",l);let x=e.get(m);x!==void 0&&(e.delete(m),x.dispose())}function d(f){let m=f.target;m.removeEventListener("dispose",d);let x=t.get(m);x!==void 0&&(t.delete(m),x.dispose())}function p(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function Fx(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&yr("WebGLRenderer: "+i+" extension not supported."),s}}}function Bx(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){c(x.target)}function c(x){x.index!==null&&e.remove(x.index);for(let _ in x.attributes)e.remove(x.attributes[_]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let S=r.get(x);S&&(e.remove(S),r.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function l(x,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),t.memory.geometries++),S}function d(x){let S=x.attributes;for(let _ in S)e.update(S[_],n.ARRAY_BUFFER)}function p(x){let S=x.index,_=x.attributes.position,g=0;if(_===void 0)return;let M=S!==null?S.array.length:_.array.length/3-1,C=_.count>=65535?Ir:Cr,w=new C(Math.ceil(M/3)*6,1),P=w.array;if(S!==null){let y=S.array;g=S.version;for(let b=0,O=0;b<M;b+=3){let L=y[b+0],G=y[b+1],$=y[b+2];P[O++]=L,P[O++]=G,P[O++]=G,P[O++]=$,P[O++]=$,P[O++]=L}}else{g=_.version;for(let y=0,b=0;y<M;y+=3){let O=y+0,L=y+1,G=y+2;P[b++]=O,P[b++]=L,P[b++]=L,P[b++]=G,P[b++]=G,P[b++]=O}}w.version=g;let I=r.get(x);I&&e.remove(I),r.set(x,w)}function f(x){let S=r.get(x);if(S){let _=x.index;_!==null&&S.version<_.version&&p(x)}else p(x);return r.get(x)}function m(){for(let x in s){let S=s[x].deref();S!==void 0&&c(S)}}return{get:l,update:d,getWireframeAttribute:f,dispose:m}}function zx(n,e,t){let i;function s(p){i=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function c(p,f){n.drawElements(i,f,r,p*a),t.update(f,i,1)}function l(p,f,m){m!==0&&(n.drawElementsInstanced(i,f,r,p*a,m),t.update(f,i,m))}function d(p,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,p,0,m);let S=0;for(let _=0;_<m;_++)S+=f[_];t.update(S,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d}function kx(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Ke("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Vx(n,e,t){let i=new WeakMap,s=new Pt;function r(a,o,c){let l=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=d!==void 0?d.length:0,f=i.get(o);if(f===void 0||f.count!==p){let O=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",O)};f!==void 0&&f.texture.dispose();let m=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],C=0;m===!0&&(C=1),x===!0&&(C=2),S===!0&&(C=3);let w=o.attributes.position.count*C,P=1;w>e.maxTextureSize&&(P=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let I=new Float32Array(w*P*4*p),y=new wr(I,w,P,p);y.type=Wn,y.needsUpdate=!0;let b=C*4;for(let L=0;L<p;L++){let G=_[L],$=g[L],J=M[L],z=w*P*4*L;for(let Y=0;Y<G.count;Y++){let K=Y*b;m===!0&&(s.fromBufferAttribute(G,Y),I[z+K+0]=s.x,I[z+K+1]=s.y,I[z+K+2]=s.z,I[z+K+3]=0),x===!0&&(s.fromBufferAttribute($,Y),I[z+K+4]=s.x,I[z+K+5]=s.y,I[z+K+6]=s.z,I[z+K+7]=0),S===!0&&(s.fromBufferAttribute(J,Y),I[z+K+8]=s.x,I[z+K+9]=s.y,I[z+K+10]=s.z,I[z+K+11]=J.itemSize===4?s.w:1)}}f={count:p,texture:y,size:new ye(w,P)},i.set(o,f),o.addEventListener("dispose",O)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let m=0;for(let S=0;S<l.length;S++)m+=l[S];let x=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Gx(n,e,t,i,s){let r=new WeakMap;function a(l){let d=s.render.frame,p=l.geometry,f=e.get(l,p);if(r.get(f)!==d&&(e.update(f),r.set(f,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==d&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,d))),l.isSkinnedMesh){let m=l.skeleton;r.get(m)!==d&&(m.update(),r.set(m,d))}return f}function o(){r=new WeakMap}function c(l){let d=l.target;d.removeEventListener("dispose",c),i.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}var Hx={[hh]:"LINEAR_TONE_MAPPING",[uh]:"REINHARD_TONE_MAPPING",[dh]:"CINEON_TONE_MAPPING",[fh]:"ACES_FILMIC_TONE_MAPPING",[mh]:"AGX_TONE_MAPPING",[gh]:"NEUTRAL_TONE_MAPPING",[ph]:"CUSTOM_TONE_MAPPING"};function $x(n,e,t,i,s,r){let a=new Rn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,d=new dn;d.setAttribute("position",new Ot([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Ot([0,2,0,0,2,0],2));let p=new Uo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Nn(d,p),m=new Qr(-1,1,1,-1,0,1),x=null,S=null,_=!1,g,M=null,C=[],w=!1;this.setSize=function(P,I){a.setSize(P,I),o!==null&&o.setSize(P,I),c!==null&&c.setSize(P,I);for(let y=0;y<C.length;y++){let b=C[y];b.setSize&&b.setSize(P,I)}},this.setEffects=function(P){C=P,w=C.length>0&&C[0].isRenderPass===!0;let I=a.width,y=a.height;C.length>0&&o===null&&(o=new Rn(I,y,{type:Xn,depthBuffer:!1,stencilBuffer:!1}),c=new Rn(I,y,{type:Xn,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&C.some(O=>O.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&l===null&&(l=new yi(I,y),r===!0&&(l.format=Si,l.type=hs)),a.dispose(),a.depthTexture=b?l:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let O=0;O<C.length;O++){let L=C[O];L.setSize&&L.setSize(I,y),b&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(l)}},this.begin=function(P,I){if(_||P.toneMapping===ni&&C.length===0)return!1;if(M=I,I!==null){let y=I.width,b=I.height;(a.width!==y||a.height!==b)&&this.setSize(y,b)}return w===!1&&P.setRenderTarget(a),g=P.toneMapping,P.toneMapping=ni,!0},this.hasRenderPass=function(){return w},this.end=function(P,I){P.toneMapping=g,_=!0;let y=a,b=o;for(let O=0;O<C.length;O++){let L=C[O];L.enabled!==!1&&(L.render(P,b,y,I),L.needsSwap!==!1&&(y=b,b=b===o?c:o))}if(x!==P.outputColorSpace||S!==P.toneMapping){x=P.outputColorSpace,S=P.toneMapping,p.defines={},pt.getTransfer(x)===bt&&(p.defines.SRGB_TRANSFER="");let O=Hx[S];O&&(p.defines[O]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=y.texture,P.setRenderTarget(M),P.render(f,m),M=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),d.dispose(),p.dispose()}}var Wf=new _n,Xf=new yi(1,1),qf=new Dr(1),Yf=new wr,jf=new Ao,Zf=new Nr,Ef=[],Af=[],Tf=new Float32Array(16),wf=new Float32Array(9),Rf=new Float32Array(4);function nr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Ef[s];if(r===void 0&&(r=new Float32Array(s),Ef[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Ht(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function $t(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Gl(n,e){let t=Af[e];t===void 0&&(t=new Int32Array(e),Af[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Wx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Xx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2fv(this.addr,e),$t(t,e)}}function qx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;n.uniform3fv(this.addr,e),$t(t,e)}}function Yx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4fv(this.addr,e),$t(t,e)}}function jx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Ht(t,i))return;Rf.set(i),n.uniformMatrix2fv(this.addr,!1,Rf),$t(t,i)}}function Zx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Ht(t,i))return;wf.set(i),n.uniformMatrix3fv(this.addr,!1,wf),$t(t,i)}}function Jx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Ht(t,i))return;Tf.set(i),n.uniformMatrix4fv(this.addr,!1,Tf),$t(t,i)}}function Kx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Qx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2iv(this.addr,e),$t(t,e)}}function ey(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;n.uniform3iv(this.addr,e),$t(t,e)}}function ty(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4iv(this.addr,e),$t(t,e)}}function ny(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function iy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2uiv(this.addr,e),$t(t,e)}}function sy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;n.uniform3uiv(this.addr,e),$t(t,e)}}function ry(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4uiv(this.addr,e),$t(t,e)}}function Hl(n){return n.version===0&&(n.compareFunction=wh,n.needsUpdate=!0),n}function ay(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Hl(Xf):r=Wf,t.setTexture2D(e||r,s)}function oy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||jf,s)}function ly(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Hl(qf):r=Zf,t.setTextureCube(e||r,s)}function cy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Yf,s)}function hy(n){switch(n){case 5126:return Wx;case 35664:return Xx;case 35665:return qx;case 35666:return Yx;case 35674:return jx;case 35675:return Zx;case 35676:return Jx;case 5124:case 35670:return Kx;case 35667:case 35671:return Qx;case 35668:case 35672:return ey;case 35669:case 35673:return ty;case 5125:return ny;case 36294:return iy;case 36295:return sy;case 36296:return ry;case 35678:case 36198:case 36298:case 36306:case 35682:return ay;case 35679:case 36299:case 36307:return oy;case 35680:case 36300:case 36308:case 36293:return ly;case 36289:case 36303:case 36311:case 36292:return cy}}function uy(n,e){n.uniform1fv(this.addr,e)}function dy(n,e){let t=nr(e,this.size,2);n.uniform2fv(this.addr,t)}function fy(n,e){let t=nr(e,this.size,3);n.uniform3fv(this.addr,t)}function py(n,e){let t=nr(e,this.size,4);n.uniform4fv(this.addr,t)}function my(n,e){let t=nr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function gy(n,e){let t=nr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function _y(n,e){let t=nr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function xy(n,e){n.uniform1iv(this.addr,e)}function yy(n,e){n.uniform2iv(this.addr,e)}function vy(n,e){n.uniform3iv(this.addr,e)}function Sy(n,e){n.uniform4iv(this.addr,e)}function My(n,e){n.uniform1uiv(this.addr,e)}function by(n,e){n.uniform2uiv(this.addr,e)}function Ey(n,e){n.uniform3uiv(this.addr,e)}function Ay(n,e){n.uniform4uiv(this.addr,e)}function Ty(n,e,t){let i=this.cache,s=e.length,r=Gl(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Hl(Xf):a=Wf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function wy(n,e,t){let i=this.cache,s=e.length,r=Gl(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||jf,r[a])}function Ry(n,e,t){let i=this.cache,s=e.length,r=Gl(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Hl(qf):a=Zf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Cy(n,e,t){let i=this.cache,s=e.length,r=Gl(t,s);Ht(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Yf,r[a])}function Iy(n){switch(n){case 5126:return uy;case 35664:return dy;case 35665:return fy;case 35666:return py;case 35674:return my;case 35675:return gy;case 35676:return _y;case 5124:case 35670:return xy;case 35667:case 35671:return yy;case 35668:case 35672:return vy;case 35669:case 35673:return Sy;case 5125:return My;case 36294:return by;case 36295:return Ey;case 36296:return Ay;case 35678:case 36198:case 36298:case 36306:case 35682:return Ty;case 35679:case 36299:case 36307:return wy;case 35680:case 36300:case 36308:case 36293:return Ry;case 36289:case 36303:case 36311:case 36292:return Cy}}var Wh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=hy(t.type)}},Xh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Iy(t.type)}},qh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Hh=/(\w+)(\])?(\[|\.)?/g;function Cf(n,e){n.seq.push(e),n.map[e.id]=e}function Py(n,e,t){let i=n.name,s=i.length;for(Hh.lastIndex=0;;){let r=Hh.exec(i),a=Hh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Cf(t,l===void 0?new Wh(o,n,e):new Xh(o,n,e));break}else{let p=t.map[o];p===void 0&&(p=new qh(o),Cf(t,p)),t=p}}}var tr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Py(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function If(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Ly=37297,Ny=0;function Dy(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Pf=new tt;function Oy(n){pt._getMatrix(Pf,pt.workingColorSpace,n);let e=`mat3( ${Pf.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(n)){case Ar:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Lf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Dy(n.getShaderSource(e),o)}else return r}function Uy(n,e){let t=Oy(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Fy={[hh]:"Linear",[uh]:"Reinhard",[dh]:"Cineon",[fh]:"ACESFilmic",[mh]:"AgX",[gh]:"Neutral",[ph]:"Custom"};function By(n,e){let t=Fy[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var zl=new X;function zy(){pt.getLuminanceCoefficients(zl);let n=zl.x.toFixed(4),e=zl.y.toFixed(4),t=zl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ky(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fa).join(`
`)}function Vy(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Gy(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function fa(n){return n!==""}function Nf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Df(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Hy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yh(n){return n.replace(Hy,$y)}function $y(n,e){let t=ht[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Yh(t)}var Wy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Of(n){return n.replace(Wy,Xy)}function Xy(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Uf(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var qy={[ia]:"SHADOWMAP_TYPE_PCF",[Js]:"SHADOWMAP_TYPE_VSM"};function Yy(n){return qy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var jy={[Qs]:"ENVMAP_MODE_REFRACTION"};function Zy(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":jy[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Jy={[ch]:"ENVMAP_BLENDING_MULTIPLY",[qd]:"ENVMAP_BLENDING_MIX",[Yd]:"ENVMAP_BLENDING_ADD"};function Ky(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Jy[n.combine]||"ENVMAP_BLENDING_NONE"}function Qy(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Yy(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=Zy(t),p=Ky(t),f=ky(t),m=Vy(r),x=s.createProgram(),S,_,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(fa).join(`
`),S.length>0&&(S+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(fa).join(`
`),_.length>0&&(_+=`
`)):(S=[Uf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fa).join(`
`),_=[Uf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ni?"#define TONE_MAPPING":"",t.toneMapping!==ni?ht.tonemapping_pars_fragment:"",t.toneMapping!==ni?By("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,Uy("linearToOutputTexel",t.outputColorSpace),zy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fa).join(`
`)),a=Yh(a),a=Nf(a,t),a=Df(a,t),o=Yh(o),o=Nf(o,t),o=Df(o,t),a=Of(a),o=Of(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,S=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,_=["#define varying in",t.glslVersion===Rh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Rh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let M=g+S+a,C=g+_+o,w=If(s,s.VERTEX_SHADER,M),P=If(s,s.FRAGMENT_SHADER,C);s.attachShader(x,w),s.attachShader(x,P),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function I(L){if(n.debug.checkShaderErrors){let G=s.getProgramInfoLog(x)||"",$=s.getShaderInfoLog(w)||"",J=s.getShaderInfoLog(P)||"",z=G.trim(),Y=$.trim(),K=J.trim(),j=!0,de=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,w,P);else{let ne=Lf(s,w,"vertex"),ae=Lf(s,P,"fragment");Ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+z+`
`+ne+`
`+ae)}else z!==""?Ze("WebGLProgram: Program Info Log:",z):(Y===""||K==="")&&(de=!1);de&&(L.diagnostics={runnable:j,programLog:z,vertexShader:{log:Y,prefix:S},fragmentShader:{log:K,prefix:_}})}s.deleteShader(w),s.deleteShader(P),y=new tr(s,x),b=Gy(s,x)}let y;this.getUniforms=function(){return y===void 0&&I(this),y};let b;this.getAttributes=function(){return b===void 0&&I(this),b};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(x,Ly)),O},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ny++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=P,this}var ev=0,jh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Zh(e),t.set(e,i)),i}},Zh=class{constructor(e){this.id=ev++,this.code=e,this.usedTimes=0}};function tv(n){return n===Hi||n===ca||n===ha}function nv(n,e,t,i,s,r){let a=new Hs,o=new jh,c=new Set,l=[],d=new Map,p=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(y){return c.add(y),y===0?"uv":`uv${y}`}function x(y,b,O,L,G,$){let J=L.fog,z=G.geometry,Y=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?L.environment:null,K=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,j=e.get(y.envMap||Y,K),de=f[y.type],ne=i.precision;y.precision!==null&&(ne=i.getMaxPrecision(y.precision),ne!==y.precision&&Ze("WebGLProgram.getParameters:",y.precision,"not supported, using",ne,"instead."));let ae=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ue=ae!==void 0?ae.length:0,Ce=0;z.morphAttributes.position!==void 0&&(Ce=1),z.morphAttributes.normal!==void 0&&(Ce=2),z.morphAttributes.color!==void 0&&(Ce=3);let Oe,oe,Se,Ae;if(de){let he=si[de];Oe=he.vertexShader,oe=he.fragmentShader}else{Oe=y.vertexShader,oe=y.fragmentShader;let he=o.getVertexShaderStage(y),Ge=o.getFragmentShaderStage(y);o.update(y,he,Ge),Se=he.id,Ae=Ge.id}let $e=n.getRenderTarget(),_e=n.state.buffers.depth.getReversed(),Ne=G.isInstancedMesh===!0,ut=G.isBatchedMesh===!0,Be=!!y.map,qe=!!y.matcap,et=!!j,re=et&&j.isPMREMTexture===!0,pe=!!y.aoMap,xe=!!y.lightMap,Ie=!!y.bumpMap&&y.wireframe===!1,le=!!y.normalMap,Je=!!y.displacementMap,Ue=!!y.emissiveMap,nt=!!y.metalnessMap,at=!!y.roughnessMap,ve=y.anisotropy>0,B=y.clearcoat>0,be=y.diffuseRoughness>0,Ve=y.dispersion>0,ke=y.retroreflectivity>0,me=y.iridescence>0,gt=y.sheen>0,Me=y.transmission>0,N=ve&&!!y.anisotropyMap,u=B&&!!y.clearcoatMap,h=B&&!!y.clearcoatNormalMap,v=B&&!!y.clearcoatRoughnessMap,T=be&&!!y.diffuseRoughnessMap,E=me&&!!y.iridescenceMap,k=me&&!!y.iridescenceThicknessMap,F=gt&&!!y.sheenColorMap,U=gt&&!!y.sheenRoughnessMap,D=!!y.specularMap,ee=!!y.specularColorMap,A=!!y.specularIntensityMap,V=Me&&!!y.transmissionMap,H=Me&&!!y.thicknessMap,ie=!!y.gradientMap,te=!!y.alphaMap,ce=y.alphaTest>0,ge=!!y.alphaHash,ze=!!y.extensions,fe=ni;y.toneMapped&&($e===null||$e.isXRRenderTarget===!0)&&(fe=n.toneMapping);let Ee=re?j.isCompressedCubeTexture?j.image[0].mipmaps:j.mipmaps:null,Fe={shaderID:de,shaderType:y.type,shaderName:y.name,vertexShader:Oe,fragmentShader:oe,defines:y.defines,customVertexShaderID:Se,customFragmentShaderID:Ae,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:ne,batching:ut,batchingColor:ut&&G._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&G.instanceColor!==null,instancingMorph:Ne&&G.morphTexture!==null,outputColorSpace:$e===null?n.outputColorSpace:$e.isXRRenderTarget===!0?$e.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Be,matcap:qe,envMap:et,envMapMode:et&&j.mapping,envMapPMREM:re,envMapMaxLod:re?Ee.length-1:null,envMapSize:re?Ee[0].width:null,aoMap:pe,lightMap:xe,bumpMap:Ie,normalMap:le,displacementMap:Je,emissiveMap:Ue,normalMapObjectSpace:le&&y.normalMapType===Jd,normalMapTangentSpace:le&&y.normalMapType===Fl,packedNormalMap:le&&y.normalMapType===Fl&&tv(y.normalMap.format),metalnessMap:nt,roughnessMap:at,anisotropy:ve,anisotropyMap:N,clearcoat:B,clearcoatMap:u,clearcoatNormalMap:h,clearcoatRoughnessMap:v,diffuseRoughness:be,diffuseRoughnessMap:T,dispersion:Ve,retroreflection:ke,iridescence:me,iridescenceMap:E,iridescenceThicknessMap:k,sheen:gt,sheenColorMap:F,sheenRoughnessMap:U,specularMap:D,specularColorMap:ee,specularIntensityMap:A,transmission:Me,transmissionMap:V,thicknessMap:H,gradientMap:ie,opaque:y.transparent===!1&&y.blending===Ks&&y.alphaToCoverage===!1,alphaMap:te,alphaTest:ce,alphaHash:ge,combine:y.combine,mapUv:Be&&m(y.map.channel),aoMapUv:pe&&m(y.aoMap.channel),lightMapUv:xe&&m(y.lightMap.channel),bumpMapUv:Ie&&m(y.bumpMap.channel),normalMapUv:le&&m(y.normalMap.channel),displacementMapUv:Je&&m(y.displacementMap.channel),emissiveMapUv:Ue&&m(y.emissiveMap.channel),metalnessMapUv:nt&&m(y.metalnessMap.channel),roughnessMapUv:at&&m(y.roughnessMap.channel),anisotropyMapUv:N&&m(y.anisotropyMap.channel),clearcoatMapUv:u&&m(y.clearcoatMap.channel),clearcoatNormalMapUv:h&&m(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:v&&m(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:T&&m(y.diffuseRoughnessMap.channel),iridescenceMapUv:E&&m(y.iridescenceMap.channel),iridescenceThicknessMapUv:k&&m(y.iridescenceThicknessMap.channel),sheenColorMapUv:F&&m(y.sheenColorMap.channel),sheenRoughnessMapUv:U&&m(y.sheenRoughnessMap.channel),specularMapUv:D&&m(y.specularMap.channel),specularColorMapUv:ee&&m(y.specularColorMap.channel),specularIntensityMapUv:A&&m(y.specularIntensityMap.channel),transmissionMapUv:V&&m(y.transmissionMap.channel),thicknessMapUv:H&&m(y.thicknessMap.channel),alphaMapUv:te&&m(y.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(le||ve),vertexNormals:!!z.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!z.attributes.uv&&(Be||te),fog:!!J,useFog:y.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||z.attributes.normal===void 0&&le===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:_e,skinning:G.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:Ce,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:$.filter(he=>he.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&O.length>0,shadowMapType:n.shadowMap.type,toneMapping:fe,decodeVideoTexture:Be&&y.map.isVideoTexture===!0&&pt.getTransfer(y.map.colorSpace)===bt,decodeVideoTextureEmissive:Ue&&y.emissiveMap.isVideoTexture===!0&&pt.getTransfer(y.emissiveMap.colorSpace)===bt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Dn,flipSided:y.side===fn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ze&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&y.extensions.multiDraw===!0||ut)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Fe.vertexUv1s=c.has(1),Fe.vertexUv2s=c.has(2),Fe.vertexUv3s=c.has(3),c.clear(),Fe}function S(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let O in y.defines)b.push(O),b.push(y.defines[O]);return y.isRawShaderMaterial===!1&&(_(b,y),g(b,y),b.push(n.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function _(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapPMREM),y.push(b.envMapMaxLod),y.push(b.envMapSize),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.diffuseRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.numSunLights),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numSunLightShadows),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.numLightProbeGrids),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function g(y,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function M(y){let b=f[y.type],O;if(b){let L=si[b];O=_f.clone(L.uniforms)}else O=y.uniforms;return O}function C(y,b){let O=d.get(b);return O!==void 0?++O.usedTimes:(O=new Qy(n,b,y,s),l.push(O),d.set(b,O)),O}function w(y){if(--y.usedTimes===0){let b=l.indexOf(y);l[b]=l[l.length-1],l.pop(),d.delete(y.cacheKey),y.destroy()}}function P(y){o.remove(y)}function I(){o.dispose()}return{getParameters:x,getProgramCacheKey:S,getUniforms:M,acquireProgram:C,releaseProgram:w,releaseShaderCache:P,programs:l,dispose:I}}function iv(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function sv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Ff(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Bf(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f){let m=0;return f.isInstancedMesh&&(m+=2),f.isSkinnedMesh&&(m+=1),m}function o(f,m,x,S,_,g){let M=n[e];return M===void 0?(M={id:f.id,object:f,geometry:m,material:x,materialVariant:a(f),groupOrder:S,renderOrder:f.renderOrder,z:_,group:g},n[e]=M):(M.id=f.id,M.object=f,M.geometry=m,M.material=x,M.materialVariant=a(f),M.groupOrder=S,M.renderOrder=f.renderOrder,M.z=_,M.group=g),e++,M}function c(f,m,x,S,_,g,M){M.reversedDepth===!0&&(_=-_);let C=o(f,m,x,S,_,g);x.transmission>0?i.push(C):x.transparent===!0?s.push(C):t.push(C)}function l(f,m,x,S,_,g){let M=o(f,m,x,S,_,g);x.transmission>0?i.unshift(M):x.transparent===!0?s.unshift(M):t.unshift(M)}function d(f,m){t.length>1&&t.sort(f||sv),i.length>1&&i.sort(m||Ff),s.length>1&&s.sort(m||Ff)}function p(){for(let f=e,m=n.length;f<m;f++){let x=n[f];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:p,sort:d}}function rv(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Bf,n.set(i,[a])):s>=r.length?(a=new Bf,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function av(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new X,color:new ct};break;case"SpotLight":t={position:new X,direction:new X,color:new ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new ct,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new ct,groundColor:new ct};break;case"RectAreaLight":t={color:new ct,position:new X,halfWidth:new X,halfHeight:new X};break}return n[e.id]=t,t}}}function ov(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var lv=0;function cv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function hv(n){let e=new av,t=ov(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new X);let s=new X,r=new Et,a=new Et;function o(l){let d=0,p=0,f=0;for(let $=0;$<9;$++)i.probe[$].set(0,0,0);let m=0,x=0,S=0,_=0,g=0,M=0,C=0,w=0,P=0,I=0,y=0,b=0,O=0,L=0;l.sort(cv);for(let $=0,J=l.length;$<J;$++){let z=l[$],Y=z.color,K=z.intensity,j=z.distance,de=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===Hi?de=z.shadow.map.texture:de=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)d+=Y.r*K,p+=Y.g*K,f+=Y.b*K;else if(z.isLightProbe){for(let ne=0;ne<9;ne++)i.probe[ne].addScaledVector(z.sh.coefficients[ne],K);L++}else if(z.isSunLight){let ne=e.get(z);if(ne.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let ae=z.shadow,ue=t.get(z);ue.shadowIntensity=ae.intensity,ue.shadowBias=ae.bias,ue.shadowNormalBias=ae.normalBias,ue.shadowRadius=ae.radius,ue.shadowMapSize.copy(ae.mapSize).multiply(ae.getFrameExtents()),i.sunShadow[x]=ue,i.sunShadowMap[x]=de;let Ce=ae.getViewportCount();for(let Oe=0;Oe<Ce;Oe++)i.sunShadowMatrix[S+Oe]=ae.getMatrix(Oe),i.sunShadowCascade[S+Oe]=ae._cascadeData[Oe];S+=Ce,x++}i.sun[m]=ne,m++}else if(z.isDirectionalLight){let ne=e.get(z);if(ne.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let ae=z.shadow,ue=t.get(z);ue.shadowIntensity=ae.intensity,ue.shadowBias=ae.bias,ue.shadowNormalBias=ae.normalBias,ue.shadowRadius=ae.radius,ue.shadowMapSize=ae.mapSize,i.directionalShadow[_]=ue,i.directionalShadowMap[_]=de,i.directionalShadowMatrix[_]=z.shadow.matrix,P++}i.directional[_]=ne,_++}else if(z.isSpotLight){let ne=e.get(z);ne.position.setFromMatrixPosition(z.matrixWorld),ne.color.copy(Y).multiplyScalar(K),ne.distance=j,ne.coneCos=Math.cos(z.angle),ne.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),ne.decay=z.decay,i.spot[M]=ne;let ae=z.shadow;if(z.map&&(i.spotLightMap[b]=z.map,b++,ae.updateMatrices(z),z.castShadow&&O++),i.spotLightMatrix[M]=ae.matrix,z.castShadow){let ue=t.get(z);ue.shadowIntensity=ae.intensity,ue.shadowBias=ae.bias,ue.shadowNormalBias=ae.normalBias,ue.shadowRadius=ae.radius,ue.shadowMapSize=ae.mapSize,i.spotShadow[M]=ue,i.spotShadowMap[M]=de,y++}M++}else if(z.isRectAreaLight){let ne=e.get(z);ne.color.copy(Y).multiplyScalar(K),ne.halfWidth.set(z.width*.5,0,0),ne.halfHeight.set(0,z.height*.5,0),i.rectArea[C]=ne,C++}else if(z.isPointLight){let ne=e.get(z);if(ne.color.copy(z.color).multiplyScalar(z.intensity),ne.distance=z.distance,ne.decay=z.decay,z.castShadow){let ae=z.shadow,ue=t.get(z);ue.shadowIntensity=ae.intensity,ue.shadowBias=ae.bias,ue.shadowNormalBias=ae.normalBias,ue.shadowRadius=ae.radius,ue.shadowMapSize=ae.mapSize,ue.shadowCameraNear=ae.camera.near,ue.shadowCameraFar=ae.camera.far,i.pointShadow[g]=ue,i.pointShadowMap[g]=de,i.pointShadowMatrix[g]=z.shadow.matrix,I++}i.point[g]=ne,g++}else if(z.isHemisphereLight){let ne=e.get(z);ne.skyColor.copy(z.color).multiplyScalar(K),ne.groundColor.copy(z.groundColor).multiplyScalar(K),i.hemi[w]=ne,w++}}C>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Pe.LTC_FLOAT_1,i.rectAreaLTC2=Pe.LTC_FLOAT_2):(i.rectAreaLTC1=Pe.LTC_HALF_1,i.rectAreaLTC2=Pe.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=p,i.ambient[2]=f;let G=i.hash;(G.sunLength!==m||G.directionalLength!==_||G.pointLength!==g||G.spotLength!==M||G.rectAreaLength!==C||G.hemiLength!==w||G.numSunShadows!==x||G.numDirectionalShadows!==P||G.numPointShadows!==I||G.numSpotShadows!==y||G.numSpotMaps!==b||G.numLightProbes!==L)&&(i.sun.length=m,i.directional.length=_,i.spot.length=M,i.rectArea.length=C,i.point.length=g,i.hemi.length=w,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=P,i.directionalShadowMap.length=P,i.directionalShadowMatrix.length=P,i.pointShadow.length=I,i.pointShadowMap.length=I,i.pointShadowMatrix.length=I,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+b-O,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=O,i.numLightProbes=L,G.sunLength=m,G.directionalLength=_,G.pointLength=g,G.spotLength=M,G.rectAreaLength=C,G.hemiLength=w,G.numSunShadows=x,G.numDirectionalShadows=P,G.numPointShadows=I,G.numSpotShadows=y,G.numSpotMaps=b,G.numLightProbes=L,i.version=lv++)}function c(l,d){let p=0,f=0,m=0,x=0,S=0,_=0,g=d.matrixWorldInverse;for(let M=0,C=l.length;M<C;M++){let w=l[M];if(w.isSunLight){let P=i.sun[p];P.direction.setFromMatrixPosition(w.matrixWorld),P.direction.transformDirection(g),p++}else if(w.isDirectionalLight){let P=i.directional[f];P.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(g),f++}else if(w.isSpotLight){let P=i.spot[x];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(g),P.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(g),x++}else if(w.isRectAreaLight){let P=i.rectArea[S];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(g),a.identity(),r.copy(w.matrixWorld),r.premultiply(g),a.extractRotation(r),P.halfWidth.set(w.width*.5,0,0),P.halfHeight.set(0,w.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),S++}else if(w.isPointLight){let P=i.point[m];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(g),m++}else if(w.isHemisphereLight){let P=i.hemi[_];P.direction.setFromMatrixPosition(w.matrixWorld),P.direction.transformDirection(g),_++}}}return{setup:o,setupView:c,state:i}}function zf(n){let e=new hv(n),t=[],i=[],s=[];function r(p){d.camera=p,t.length=0,i.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):t.push(p)}function o(p){i.push(p)}function c(){e.setup(t),s.sort((p,f)=>p.priority-f.priority||p.id-f.id)}function l(p){e.setupView(t,p)}let d={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function uv(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new zf(n),e.set(s,[o])):r>=a.length?(o=new zf(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var dv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fv=`uniform sampler2D shadow_pass;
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
}`,pv=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],mv=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],kf=new Et,da=new X,$h=new X;function gv(n,e,t){let i=new Oi,s=new ye,r=new ye,a=new Pt,o=new Fo,c=new Bo,l={},d=t.maxTextureSize,p={[Gi]:fn,[fn]:Gi,[Dn]:Dn},f=new ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:dv,fragmentShader:fv}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let x=new dn;x.setAttribute("position",new Qn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Nn(x,f),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ia;let g=this.type;this.render=function(I,y,b){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||I.length===0)return;this.type===Rd&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ia);let O=n.getRenderTarget(),L=n.getActiveCubeFace(),G=n.getActiveMipmapLevel(),$=n.state;$.setBlending(os),$.buffers.depth.getReversed()===!0?$.buffers.color.setClear(0,0,0,0):$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);let J=g!==this.type;J&&y.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(Y=>Y.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,Y=I.length;z<Y;z++){let K=I[z],j=K.shadow;if(j===void 0){Ze("WebGLShadowMap:",K,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let de=j.getFrameExtents();s.multiply(de),r.copy(j.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/de.x),s.x=r.x*de.x,j.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/de.y),s.y=r.y*de.y,j.mapSize.y=r.y));let ne=n.state.buffers.depth.getReversed();if(j.camera._reversedDepth=ne,j.map===null||J===!0){if(j.map!==null&&(j.map.depthTexture!==null&&(j.map.depthTexture.dispose(),j.map.depthTexture=null),j.map.dispose()),this.type===Js){if(K.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new Rn(s.x,s.y,{format:Hi,type:Xn,minFilter:un,magFilter:un,generateMipmaps:!1}),j.map.texture.name=K.name+".shadowMap",j.map.depthTexture=new yi(s.x,s.y,Wn),j.map.depthTexture.name=K.name+".shadowMapDepth",j.map.depthTexture.format=gi,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Yt,j.map.depthTexture.magFilter=Yt}else K.isPointLight?(j.map=new pa(s.x),j.map.depthTexture=new Dr(s.x,$n)):(j.map=new Rn(s.x,s.y),j.map.depthTexture=new yi(s.x,s.y,$n)),j.map.depthTexture.name=K.name+".shadowMap",j.map.depthTexture.format=gi,this.type===ia?(j.map.depthTexture.compareFunction=ne?Th:Ah,j.map.depthTexture.minFilter=un,j.map.depthTexture.magFilter=un):(j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Yt,j.map.depthTexture.magFilter=Yt);j.camera.updateProjectionMatrix()}j.map.isWebGLCubeRenderTarget!==!0&&(j.map.width!==s.x||j.map.height!==s.y)&&j.map.setSize(s.x,s.y);let ae=j.map.isWebGLCubeRenderTarget?6:j.getViewportCount();K.isPointLight!==!0&&j.updateMatrices(K,b);let ue=(j.camera.layers.mask&4294967294)!==0?j.camera.layers:b.layers;for(let Ce=0;Ce<ae;Ce++){let Oe=j.getCamera(Ce);if(K.isPointLight){let oe=j.camera,Se=j.matrix,Ae=K.distance||oe.far;Ae!==oe.far&&(oe.far=Ae,oe.updateProjectionMatrix()),da.setFromMatrixPosition(K.matrixWorld),oe.position.copy(da),$h.copy(oe.position),$h.add(pv[Ce]),oe.up.copy(mv[Ce]),oe.lookAt($h),oe.updateMatrixWorld(),Se.makeTranslation(-da.x,-da.y,-da.z),kf.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),j._frustum.setFromProjectionMatrix(kf,oe.coordinateSystem,oe.reversedDepth)}if(j.map.isWebGLCubeRenderTarget)n.setRenderTarget(j.map,Ce),n.clear();else{Ce===0&&(n.setRenderTarget(j.map),n.clear());let oe=j.getViewport(Ce);a.set(r.x*oe.x,r.y*oe.y,r.x*oe.z,r.y*oe.w),$.viewport(a)}i=j.getFrustum(Ce),w(y,b,Oe,K,ue,this.type)}j.isPointLightShadow!==!0&&this.type===Js&&M(j,b),j.needsUpdate=!1}g=this.type,_.needsUpdate=!1,n.setRenderTarget(O,L,G)};function M(I,y){let b=e.update(S);f.defines.VSM_SAMPLES!==I.blurSamples&&(f.defines.VSM_SAMPLES=I.blurSamples,m.defines.VSM_SAMPLES=I.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),I.mapPass===null?I.mapPass=new Rn(s.x,s.y,{format:Hi,type:Xn}):(I.mapPass.width!==I.map.width||I.mapPass.height!==I.map.height)&&I.mapPass.setSize(I.map.width,I.map.height),f.uniforms.shadow_pass.value=I.map.depthTexture,f.uniforms.resolution.value.set(I.map.width,I.map.height),f.uniforms.radius.value=I.radius,n.setRenderTarget(I.mapPass),n.clear(),n.renderBufferDirect(y,null,b,f,S,null),m.uniforms.shadow_pass.value=I.mapPass.texture,m.uniforms.resolution.value.set(I.map.width,I.map.height),m.uniforms.radius.value=I.radius,n.setRenderTarget(I.map),n.clear(),n.renderBufferDirect(y,null,b,m,S,null)}function C(I,y,b,O){let L=null,G=b.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(G!==void 0)L=G;else if(L=b.isPointLight===!0?c:o,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let $=L.uuid,J=y.uuid,z=l[$];z===void 0&&(z={},l[$]=z);let Y=z[J];Y===void 0&&(Y=L.clone(),z[J]=Y,y.addEventListener("dispose",P)),L=Y}if(L.visible=y.visible,L.wireframe=y.wireframe,O===Js?L.side=y.shadowSide!==null?y.shadowSide:y.side:L.side=y.shadowSide!==null?y.shadowSide:p[y.side],L.alphaMap=y.alphaMap,L.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,L.map=y.map,L.clipShadows=y.clipShadows,L.clippingPlanes=y.clippingPlanes,L.clipIntersection=y.clipIntersection,L.displacementMap=y.displacementMap,L.displacementScale=y.displacementScale,L.displacementBias=y.displacementBias,L.wireframeLinewidth=y.wireframeLinewidth,L.linewidth=y.linewidth,b.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let $=n.properties.get(L);$.light=b}return L}function w(I,y,b,O,L,G){if(I.visible===!1)return;if(I.layers.test(L)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&G===Js)&&(!I.frustumCulled||I.intersectsFrustum(i))){I.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,I.matrixWorld);let z=e.update(I),Y=I.material;if(Array.isArray(Y)){let K=z.groups;for(let j=0,de=K.length;j<de;j++){let ne=K[j],ae=Y[ne.materialIndex];if(ae&&ae.visible){let ue=C(I,ae,O,G);I.onBeforeShadow(n,I,y,b,z,ue,ne),n.renderBufferDirect(b,null,z,ue,I,ne),I.onAfterShadow(n,I,y,b,z,ue,ne)}}}else if(Y.visible){let K=C(I,Y,O,G);I.onBeforeShadow(n,I,y,b,z,K,null),n.renderBufferDirect(b,null,z,K,I,null),I.onAfterShadow(n,I,y,b,z,K,null)}}let J=I.children;for(let z=0,Y=J.length;z<Y;z++)w(J[z],y,b,O,L,G)}function P(I){I.target.removeEventListener("dispose",P);for(let b in l){let O=l[b],L=I.target.uuid;L in O&&(O[L].dispose(),delete O[L])}}}function _v(n,e){function t(){let A=!1,V=new Pt,H=null,ie=new Pt(0,0,0,0);return{setMask:function(te){H!==te&&!A&&(n.colorMask(te,te,te,te),H=te)},setLocked:function(te){A=te},setClear:function(te,ce,ge,ze,fe){fe===!0&&(te*=ze,ce*=ze,ge*=ze),V.set(te,ce,ge,ze),ie.equals(V)===!1&&(n.clearColor(te,ce,ge,ze),ie.copy(V))},reset:function(){A=!1,H=null,ie.set(-1,0,0,0)}}}function i(){let A=!1,V=!1,H=null,ie=null,te=null;return{setReversed:function(ce){if(V!==ce){let ge=e.get("EXT_clip_control");ce?ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.ZERO_TO_ONE_EXT):ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.NEGATIVE_ONE_TO_ONE_EXT),V=ce;let ze=te;te=null,this.setClear(ze)}},getReversed:function(){return V},setTest:function(ce){ce?_e(n.DEPTH_TEST):Ne(n.DEPTH_TEST)},setMask:function(ce){H!==ce&&!A&&(n.depthMask(ce),H=ce)},setFunc:function(ce){if(V&&(ce=cf[ce]),ie!==ce){switch(ce){case fo:n.depthFunc(n.NEVER);break;case po:n.depthFunc(n.ALWAYS);break;case mo:n.depthFunc(n.LESS);break;case Bs:n.depthFunc(n.LEQUAL);break;case go:n.depthFunc(n.EQUAL);break;case _o:n.depthFunc(n.GEQUAL);break;case xo:n.depthFunc(n.GREATER);break;case yo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ie=ce}},setLocked:function(ce){A=ce},setClear:function(ce){te!==ce&&(te=ce,V&&(ce=1-ce),n.clearDepth(ce))},reset:function(){A=!1,H=null,ie=null,te=null,V=!1}}}function s(){let A=!1,V=null,H=null,ie=null,te=null,ce=null,ge=null,ze=null,fe=null;return{setTest:function(Ee){A||(Ee?_e(n.STENCIL_TEST):Ne(n.STENCIL_TEST))},setMask:function(Ee){V!==Ee&&!A&&(n.stencilMask(Ee),V=Ee)},setFunc:function(Ee,Fe,he){(H!==Ee||ie!==Fe||te!==he)&&(n.stencilFunc(Ee,Fe,he),H=Ee,ie=Fe,te=he)},setOp:function(Ee,Fe,he){(ce!==Ee||ge!==Fe||ze!==he)&&(n.stencilOp(Ee,Fe,he),ce=Ee,ge=Fe,ze=he)},setLocked:function(Ee){A=Ee},setClear:function(Ee){fe!==Ee&&(n.clearStencil(Ee),fe=Ee)},reset:function(){A=!1,V=null,H=null,ie=null,te=null,ce=null,ge=null,ze=null,fe=null}}}let r=new t,a=new i,o=new s,c={},l=new WeakMap,d={},p={},f={},m=new WeakMap,x=[],S=null,_=!1,g=null,M=null,C=null,w=null,P=null,I=null,y=null,b=new ct(0,0,0),O=0,L=!1,G=null,$=null,J=null,z=null,Y=null,K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,de=0,ne=n.getParameter(n.VERSION);ne.indexOf("WebGL")!==-1?(de=parseFloat(/^WebGL (\d)/.exec(ne)[1]),j=de>=1):ne.indexOf("OpenGL ES")!==-1&&(de=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),j=de>=2);let ae=null,ue={},Ce=n.getParameter(n.SCISSOR_BOX),Oe=n.getParameter(n.VIEWPORT),oe=new Pt().fromArray(Ce),Se=new Pt().fromArray(Oe);function Ae(A,V,H,ie){let te=new Uint8Array(4),ce=n.createTexture();n.bindTexture(A,ce),n.texParameteri(A,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(A,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ge=0;ge<H;ge++)A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY?n.texImage3D(V,0,n.RGBA,1,1,ie,0,n.RGBA,n.UNSIGNED_BYTE,te):n.texImage2D(V+ge,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,te);return ce}let $e={};$e[n.TEXTURE_2D]=Ae(n.TEXTURE_2D,n.TEXTURE_2D,1),$e[n.TEXTURE_CUBE_MAP]=Ae(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$e[n.TEXTURE_2D_ARRAY]=Ae(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$e[n.TEXTURE_3D]=Ae(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_e(n.DEPTH_TEST),a.setFunc(Bs),Ie(!1),le(ih),_e(n.CULL_FACE),pe(os);function _e(A){d[A]!==!0&&(n.enable(A),d[A]=!0)}function Ne(A){d[A]!==!1&&(n.disable(A),d[A]=!1)}function ut(A,V){return f[A]!==V?(n.bindFramebuffer(A,V),f[A]=V,A===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=V),A===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=V),!0):!1}function Be(A,V){let H=x,ie=!1;if(A){H=m.get(V),H===void 0&&(H=[],m.set(V,H));let te=A.textures;if(H.length!==te.length||H[0]!==n.COLOR_ATTACHMENT0){for(let ce=0,ge=te.length;ce<ge;ce++)H[ce]=n.COLOR_ATTACHMENT0+ce;H.length=te.length,ie=!0}}else H[0]!==n.BACK&&(H[0]=n.BACK,ie=!0);ie&&n.drawBuffers(H)}function qe(A){return S!==A?(n.useProgram(A),S=A,!0):!1}let et={[ls]:n.FUNC_ADD,[Id]:n.FUNC_SUBTRACT,[Pd]:n.FUNC_REVERSE_SUBTRACT};et[Ld]=n.MIN,et[Nd]=n.MAX;let re={[Dd]:n.ZERO,[Od]:n.ONE,[Ud]:n.SRC_COLOR,[oh]:n.SRC_ALPHA,[Gd]:n.SRC_ALPHA_SATURATE,[kd]:n.DST_COLOR,[Bd]:n.DST_ALPHA,[Fd]:n.ONE_MINUS_SRC_COLOR,[lh]:n.ONE_MINUS_SRC_ALPHA,[Vd]:n.ONE_MINUS_DST_COLOR,[zd]:n.ONE_MINUS_DST_ALPHA,[Hd]:n.CONSTANT_COLOR,[$d]:n.ONE_MINUS_CONSTANT_COLOR,[Wd]:n.CONSTANT_ALPHA,[Xd]:n.ONE_MINUS_CONSTANT_ALPHA};function pe(A,V,H,ie,te,ce,ge,ze,fe,Ee){if(A===os){_===!0&&(Ne(n.BLEND),_=!1);return}if(_===!1&&(_e(n.BLEND),_=!0),A!==Cd){if(A!==g||Ee!==L){if((M!==ls||P!==ls)&&(n.blendEquation(n.FUNC_ADD),M=ls,P=ls),Ee)switch(A){case Ks:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case sh:n.blendFunc(n.ONE,n.ONE);break;case rh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ah:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ke("WebGLState: Invalid blending: ",A);break}else switch(A){case Ks:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case sh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case rh:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ah:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",A);break}C=null,w=null,I=null,y=null,b.set(0,0,0),O=0,g=A,L=Ee}return}te=te||V,ce=ce||H,ge=ge||ie,(V!==M||te!==P)&&(n.blendEquationSeparate(et[V],et[te]),M=V,P=te),(H!==C||ie!==w||ce!==I||ge!==y)&&(n.blendFuncSeparate(re[H],re[ie],re[ce],re[ge]),C=H,w=ie,I=ce,y=ge),(ze.equals(b)===!1||fe!==O)&&(n.blendColor(ze.r,ze.g,ze.b,fe),b.copy(ze),O=fe),g=A,L=!1}function xe(A,V){A.side===Dn?Ne(n.CULL_FACE):_e(n.CULL_FACE);let H=A.side===fn;V&&(H=!H),Ie(H),A.blending===Ks&&A.transparent===!1?pe(os):pe(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),a.setFunc(A.depthFunc),a.setTest(A.depthTest),a.setMask(A.depthWrite),r.setMask(A.colorWrite);let ie=A.stencilWrite;o.setTest(ie),ie&&(o.setMask(A.stencilWriteMask),o.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),o.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),Ue(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?_e(n.SAMPLE_ALPHA_TO_COVERAGE):Ne(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(A){G!==A&&(A?n.frontFace(n.CW):n.frontFace(n.CCW),G=A)}function le(A){A!==Td?(_e(n.CULL_FACE),A!==$&&(A===ih?n.cullFace(n.BACK):A===wd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ne(n.CULL_FACE),$=A}function Je(A){A!==J&&(j&&n.lineWidth(A),J=A)}function Ue(A,V,H){A?(_e(n.POLYGON_OFFSET_FILL),(z!==V||Y!==H)&&(z=V,Y=H,a.getReversed()&&(V=-V,H=-H),n.polygonOffset(V,H))):Ne(n.POLYGON_OFFSET_FILL)}function nt(A){A?_e(n.SCISSOR_TEST):Ne(n.SCISSOR_TEST)}function at(A){A===void 0&&(A=n.TEXTURE0+K-1),ae!==A&&(n.activeTexture(A),ae=A)}function ve(A,V,H){H===void 0&&(ae===null?H=n.TEXTURE0+K-1:H=ae);let ie=ue[H];ie===void 0&&(ie={type:void 0,texture:void 0},ue[H]=ie),(ie.type!==A||ie.texture!==V)&&(ae!==H&&(n.activeTexture(H),ae=H),n.bindTexture(A,V||$e[A]),ie.type=A,ie.texture=V)}function B(){let A=ue[ae];A!==void 0&&A.type!==void 0&&(n.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function be(){try{n.compressedTexImage2D(...arguments)}catch(A){Ke("WebGLState:",A)}}function Ve(){try{n.compressedTexImage3D(...arguments)}catch(A){Ke("WebGLState:",A)}}function ke(){try{n.texSubImage2D(...arguments)}catch(A){Ke("WebGLState:",A)}}function me(){try{n.texSubImage3D(...arguments)}catch(A){Ke("WebGLState:",A)}}function gt(){try{n.compressedTexSubImage2D(...arguments)}catch(A){Ke("WebGLState:",A)}}function Me(){try{n.compressedTexSubImage3D(...arguments)}catch(A){Ke("WebGLState:",A)}}function N(){try{n.texStorage2D(...arguments)}catch(A){Ke("WebGLState:",A)}}function u(){try{n.texStorage3D(...arguments)}catch(A){Ke("WebGLState:",A)}}function h(){try{n.texImage2D(...arguments)}catch(A){Ke("WebGLState:",A)}}function v(){try{n.texImage3D(...arguments)}catch(A){Ke("WebGLState:",A)}}function T(A){return p[A]!==void 0?p[A]:n.getParameter(A)}function E(A,V){p[A]!==V&&(n.pixelStorei(A,V),p[A]=V)}function k(A){oe.equals(A)===!1&&(n.scissor(A.x,A.y,A.z,A.w),oe.copy(A))}function F(A){Se.equals(A)===!1&&(n.viewport(A.x,A.y,A.z,A.w),Se.copy(A))}function U(A,V){let H=l.get(V);H===void 0&&(H=new WeakMap,l.set(V,H));let ie=H.get(A);ie===void 0&&(ie=n.getUniformBlockIndex(V,A.name),n.uniformBlockBinding(V,ie,ie),H.set(A,ie))}function D(A,V,H){let te=l.get(V).get(A);c[te]!==H&&(n.bindBufferBase(n.UNIFORM_BUFFER,te,H),c[te]=H)}function ee(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},p={},ae=null,ue={},f={},c={},m=new WeakMap,x=[],S=null,_=!1,g=null,M=null,C=null,w=null,P=null,I=null,y=null,b=new ct(0,0,0),O=0,L=!1,G=null,$=null,J=null,z=null,Y=null,oe.set(0,0,n.canvas.width,n.canvas.height),Se.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_e,disable:Ne,bindFramebuffer:ut,drawBuffers:Be,useProgram:qe,setBlending:pe,setMaterial:xe,setFlipSided:Ie,setCullFace:le,setLineWidth:Je,setPolygonOffset:Ue,setScissorTest:nt,activeTexture:at,bindTexture:ve,unbindTexture:B,compressedTexImage2D:be,compressedTexImage3D:Ve,texImage2D:h,texImage3D:v,pixelStorei:E,getParameter:T,updateUBOMapping:U,uniformBlockBinding:D,texStorage2D:N,texStorage3D:u,texSubImage2D:ke,texSubImage3D:me,compressedTexSubImage2D:gt,compressedTexSubImage3D:Me,scissor:k,viewport:F,reset:ee}}function xv(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ye,d=new WeakMap,p=new Set,f,m=new WeakMap,x=new Set,S=new FinalizationRegistry(u=>x.delete(u)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(u,h){return _?new OffscreenCanvas(u,h):Tr("canvas")}function M(u,h,v){let T=1,E=N(u);if((E.width>v||E.height>v)&&(T=v/Math.max(E.width,E.height)),T<1)if(typeof HTMLImageElement<"u"&&u instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&u instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&u instanceof ImageBitmap||typeof VideoFrame<"u"&&u instanceof VideoFrame){let k=Math.floor(T*E.width),F=Math.floor(T*E.height);f===void 0&&(f=g(k,F));let U=h?g(k,F):f;return U.width=k,U.height=F,U.getContext("2d").drawImage(u,0,0,k,F),Ze("WebGLRenderer: Texture has been resized from ("+E.width+"x"+E.height+") to ("+k+"x"+F+")."),U}else return"data"in u&&Ze("WebGLRenderer: Image in DataTexture is too big ("+E.width+"x"+E.height+")."),u;return u}function C(u){return u.generateMipmaps}function w(u){n.generateMipmap(u)}function P(u){return u.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:u.isWebGL3DRenderTarget?n.TEXTURE_3D:u.isWebGLArrayRenderTarget||u.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function I(u,h,v,T,E,k=!1){if(u!==null){if(n[u]!==void 0)return n[u];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+u+"'")}let F;T&&(F=e.get("EXT_texture_norm16"),F||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let U=h;if(h===n.RED&&(v===n.FLOAT&&(U=n.R32F),v===n.HALF_FLOAT&&(U=n.R16F),v===n.UNSIGNED_BYTE&&(U=n.R8),v===n.UNSIGNED_SHORT&&F&&(U=F.R16_EXT),v===n.SHORT&&F&&(U=F.R16_SNORM_EXT)),h===n.RED_INTEGER&&(v===n.UNSIGNED_BYTE&&(U=n.R8UI),v===n.UNSIGNED_SHORT&&(U=n.R16UI),v===n.UNSIGNED_INT&&(U=n.R32UI),v===n.BYTE&&(U=n.R8I),v===n.SHORT&&(U=n.R16I),v===n.INT&&(U=n.R32I)),h===n.RG&&(v===n.FLOAT&&(U=n.RG32F),v===n.HALF_FLOAT&&(U=n.RG16F),v===n.UNSIGNED_BYTE&&(U=n.RG8),v===n.UNSIGNED_SHORT&&F&&(U=F.RG16_EXT),v===n.SHORT&&F&&(U=F.RG16_SNORM_EXT)),h===n.RG_INTEGER&&(v===n.UNSIGNED_BYTE&&(U=n.RG8UI),v===n.UNSIGNED_SHORT&&(U=n.RG16UI),v===n.UNSIGNED_INT&&(U=n.RG32UI),v===n.BYTE&&(U=n.RG8I),v===n.SHORT&&(U=n.RG16I),v===n.INT&&(U=n.RG32I)),h===n.RGB_INTEGER&&(v===n.UNSIGNED_BYTE&&(U=n.RGB8UI),v===n.UNSIGNED_SHORT&&(U=n.RGB16UI),v===n.UNSIGNED_INT&&(U=n.RGB32UI),v===n.BYTE&&(U=n.RGB8I),v===n.SHORT&&(U=n.RGB16I),v===n.INT&&(U=n.RGB32I)),h===n.RGBA_INTEGER&&(v===n.UNSIGNED_BYTE&&(U=n.RGBA8UI),v===n.UNSIGNED_SHORT&&(U=n.RGBA16UI),v===n.UNSIGNED_INT&&(U=n.RGBA32UI),v===n.BYTE&&(U=n.RGBA8I),v===n.SHORT&&(U=n.RGBA16I),v===n.INT&&(U=n.RGBA32I)),h===n.RGB&&(v===n.UNSIGNED_SHORT&&F&&(U=F.RGB16_EXT),v===n.SHORT&&F&&(U=F.RGB16_SNORM_EXT),v===n.UNSIGNED_INT_5_9_9_9_REV&&(U=n.RGB9_E5),v===n.UNSIGNED_INT_10F_11F_11F_REV&&(U=n.R11F_G11F_B10F)),h===n.RGBA){let D=k?Ar:pt.getTransfer(E);v===n.FLOAT&&(U=n.RGBA32F),v===n.HALF_FLOAT&&(U=n.RGBA16F),v===n.UNSIGNED_BYTE&&(U=D===bt?n.SRGB8_ALPHA8:n.RGBA8),v===n.UNSIGNED_SHORT&&F&&(U=F.RGBA16_EXT),v===n.SHORT&&F&&(U=F.RGBA16_SNORM_EXT),v===n.UNSIGNED_SHORT_4_4_4_4&&(U=n.RGBA4),v===n.UNSIGNED_SHORT_5_5_5_1&&(U=n.RGB5_A1)}return(U===n.R16F||U===n.R32F||U===n.RG16F||U===n.RG32F||U===n.RGBA16F||U===n.RGBA32F)&&e.get("EXT_color_buffer_float"),U}function y(u,h){let v;return u?h===null||h===$n||h===hs?v=n.DEPTH24_STENCIL8:h===Wn?v=n.DEPTH32F_STENCIL8:h===er&&(v=n.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):h===null||h===$n||h===hs?v=n.DEPTH_COMPONENT24:h===Wn?v=n.DEPTH_COMPONENT32F:h===er&&(v=n.DEPTH_COMPONENT16),v}function b(u,h){return C(u)===!0||u.isFramebufferTexture&&u.minFilter!==Yt&&u.minFilter!==un?Math.log2(Math.max(h.width,h.height))+1:u.mipmaps.length>0?u.mipmaps.length:u.isCompressedTexture&&Array.isArray(u.image)?h.mipmaps.length:1}function O(u){let h=new WeakRef(u);i.get(u).__ref=h,x.add(h),S.register(u,h,h)}function L(u){let h=i.get(u).__ref;h!==void 0&&(x.delete(h),S.unregister(h))}function G(u){J(u.target)}function $(u){z(u.target)}function J(u){u.removeEventListener("dispose",G),L(u),K(u),u.isVideoTexture&&d.delete(u),u.isHTMLTexture&&p.delete(u)}function z(u){u.removeEventListener("dispose",$),L(u),de(u)}function Y(){for(let u of x){let h=u.deref();h!==void 0&&(h.isRenderTarget===!0?z(h):J(h))}x.clear(),p.clear()}function K(u){let h=i.get(u);if(h.__webglInit===void 0)return;let v=u.source,T=m.get(v);if(T){let E=T[h.__cacheKey];E.usedTimes--,E.usedTimes===0&&j(u),Object.keys(T).length===0&&m.delete(v)}i.remove(u)}function j(u){let h=i.get(u);n.deleteTexture(h.__webglTexture);let v=u.source,T=m.get(v);delete T[h.__cacheKey],a.memory.textures--}function de(u){let h=i.get(u);h.__depthDisposeCallback&&h.__depthDisposeCallback();let v=u.depthTexture;if(v&&v.renderTarget===u&&J(v),u.isWebGLCubeRenderTarget)for(let E=0;E<6;E++){if(Array.isArray(h.__webglFramebuffer[E]))for(let k=0;k<h.__webglFramebuffer[E].length;k++)n.deleteFramebuffer(h.__webglFramebuffer[E][k]);else n.deleteFramebuffer(h.__webglFramebuffer[E]);h.__webglDepthbuffer&&n.deleteRenderbuffer(h.__webglDepthbuffer[E])}else{if(Array.isArray(h.__webglFramebuffer))for(let E=0;E<h.__webglFramebuffer.length;E++)n.deleteFramebuffer(h.__webglFramebuffer[E]);else n.deleteFramebuffer(h.__webglFramebuffer);if(h.__webglDepthbuffer&&n.deleteRenderbuffer(h.__webglDepthbuffer),h.__webglMultisampledFramebuffer&&n.deleteFramebuffer(h.__webglMultisampledFramebuffer),h.__webglColorRenderbuffer)for(let E=0;E<h.__webglColorRenderbuffer.length;E++)h.__webglColorRenderbuffer[E]&&n.deleteRenderbuffer(h.__webglColorRenderbuffer[E]);h.__webglDepthRenderbuffer&&n.deleteRenderbuffer(h.__webglDepthRenderbuffer)}let T=u.textures;for(let E=0,k=T.length;E<k;E++){let F=i.get(T[E]);F.__webglTexture&&(n.deleteTexture(F.__webglTexture),a.memory.textures--),i.remove(T[E])}i.remove(u)}let ne=0;function ae(){ne=0}function ue(){return ne}function Ce(u){ne=u}function Oe(){let u=ne;return u>=s.maxTextures&&Ze("WebGLTextures: Trying to use "+(u+1)+" texture units while this GPU supports only "+s.maxTextures),ne+=1,u}function oe(u){let h=[];return h.push(u.wrapS),h.push(u.wrapT),h.push(u.wrapR||0),h.push(u.magFilter),h.push(u.minFilter),h.push(u.anisotropy),h.push(u.internalFormat),h.push(u.format),h.push(u.type),h.push(u.generateMipmaps),h.push(u.mipmapsAutoUpdate),h.push(u.premultiplyAlpha),h.push(u.flipY),h.push(u.unpackAlignment),h.push(u.colorSpace),h.join()}function Se(u,h){let v=i.get(u);if(u.isVideoTexture&&gt(u),u.isRenderTargetTexture===!1&&u.isExternalTexture!==!0&&u.version>0&&v.__version!==u.version){let T=u.image;if(T===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(T.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{xe(v,u,h);return}}else u.isExternalTexture&&(v.__webglTexture=u.sourceTexture?u.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,v.__webglTexture,n.TEXTURE0+h)}function Ae(u,h){let v=i.get(u);if(u.isRenderTargetTexture===!1&&u.version>0&&v.__version!==u.version){xe(v,u,h);return}else u.isExternalTexture&&(v.__webglTexture=u.sourceTexture?u.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,v.__webglTexture,n.TEXTURE0+h)}function $e(u,h){let v=i.get(u);if(u.isRenderTargetTexture===!1&&u.version>0&&v.__version!==u.version){xe(v,u,h);return}t.bindTexture(n.TEXTURE_3D,v.__webglTexture,n.TEXTURE0+h)}function _e(u,h){let v=i.get(u);if(u.version>0&&v.__version!==u.version){Ie(v,u,h);return}t.bindTexture(n.TEXTURE_CUBE_MAP,v.__webglTexture,n.TEXTURE0+h)}let Ne={[vo]:n.REPEAT,[Jn]:n.CLAMP_TO_EDGE,[So]:n.MIRRORED_REPEAT},ut={[Yt]:n.NEAREST,[jd]:n.NEAREST_MIPMAP_NEAREST,[sa]:n.NEAREST_MIPMAP_LINEAR,[un]:n.LINEAR,[el]:n.LINEAR_MIPMAP_NEAREST,[vi]:n.LINEAR_MIPMAP_LINEAR},Be={[Qd]:n.NEVER,[wh]:n.ALWAYS,[ef]:n.LESS,[Ah]:n.LEQUAL,[tf]:n.EQUAL,[Th]:n.GEQUAL,[nf]:n.GREATER,[sf]:n.NOTEQUAL};function qe(u,h){if(h.type===Wn&&e.has("OES_texture_float_linear")===!1&&(h.magFilter===un||h.magFilter===el||h.magFilter===sa||h.magFilter===vi||h.minFilter===un||h.minFilter===el||h.minFilter===sa||h.minFilter===vi)&&Ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(u,n.TEXTURE_WRAP_S,Ne[h.wrapS]),n.texParameteri(u,n.TEXTURE_WRAP_T,Ne[h.wrapT]),(u===n.TEXTURE_3D||u===n.TEXTURE_2D_ARRAY)&&n.texParameteri(u,n.TEXTURE_WRAP_R,Ne[h.wrapR]),n.texParameteri(u,n.TEXTURE_MAG_FILTER,ut[h.magFilter]),n.texParameteri(u,n.TEXTURE_MIN_FILTER,ut[h.minFilter]),h.compareFunction&&(n.texParameteri(u,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(u,n.TEXTURE_COMPARE_FUNC,Be[h.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(h.magFilter===Yt||h.minFilter!==sa&&h.minFilter!==vi||h.type===Wn&&e.has("OES_texture_float_linear")===!1)return;if(h.anisotropy>1||i.get(h).__currentAnisotropy){let v=e.get("EXT_texture_filter_anisotropic");n.texParameterf(u,v.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(h.anisotropy,s.getMaxAnisotropy())),i.get(h).__currentAnisotropy=h.anisotropy}}}function et(u,h){let v=!1;u.__webglInit===void 0&&(u.__webglInit=!0,h.addEventListener("dispose",G),O(h));let T=h.source,E=m.get(T);E===void 0&&(E={},m.set(T,E));let k=oe(h);if(k!==u.__cacheKey){E[k]===void 0&&(E[k]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,v=!0),E[k].usedTimes++;let F=E[u.__cacheKey];F!==void 0&&(E[u.__cacheKey].usedTimes--,F.usedTimes===0&&j(h)),u.__cacheKey=k,u.__webglTexture=E[k].texture}return v}function re(u,h,v){return Math.floor(Math.floor(u/v)/h)}function pe(u,h,v,T){let k=u.updateRanges;if(k.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,h.width,h.height,v,T,h.data);else{k.sort((A,V)=>A.start-V.start);let F=0;for(let A=1;A<k.length;A++){let V=k[F],H=k[A],ie=V.start+V.count,te=re(H.start,h.width,4),ce=re(V.start,h.width,4);H.start<=ie+1&&te===ce&&re(H.start+H.count-1,h.width,4)===te?V.count=Math.max(V.count,H.start+H.count-V.start):(++F,k[F]=H)}k.length=F+1;let U=t.getParameter(n.UNPACK_ROW_LENGTH),D=t.getParameter(n.UNPACK_SKIP_PIXELS),ee=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,h.width);for(let A=0,V=k.length;A<V;A++){let H=k[A],ie=Math.floor(H.start/4),te=Math.ceil(H.count/4),ce=ie%h.width,ge=Math.floor(ie/h.width),ze=te,fe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(n.UNPACK_SKIP_ROWS,ge),t.texSubImage2D(n.TEXTURE_2D,0,ce,ge,ze,fe,v,T,h.data)}u.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,U),t.pixelStorei(n.UNPACK_SKIP_PIXELS,D),t.pixelStorei(n.UNPACK_SKIP_ROWS,ee)}}function xe(u,h,v){let T=n.TEXTURE_2D;(h.isDataArrayTexture||h.isCompressedArrayTexture)&&(T=n.TEXTURE_2D_ARRAY),h.isData3DTexture&&(T=n.TEXTURE_3D);let E=et(u,h),k=h.source;t.bindTexture(T,u.__webglTexture,n.TEXTURE0+v);let F=i.get(k);if(k.version!==F.__version||E===!0){if(t.activeTexture(n.TEXTURE0+v),(typeof ImageBitmap<"u"&&h.image instanceof ImageBitmap)===!1){let fe=pt.getPrimaries(pt.workingColorSpace),Ee=h.colorSpace===Mi?null:pt.getPrimaries(h.colorSpace),Fe=h.colorSpace===Mi||fe===Ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,h.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe)}t.pixelStorei(n.UNPACK_ALIGNMENT,h.unpackAlignment);let D=M(h.image,!1,s.maxTextureSize);D=Me(h,D);let ee=r.convert(h.format,h.colorSpace),A=r.convert(h.type),V=I(h.internalFormat,ee,A,h.normalized,h.colorSpace,h.isVideoTexture);qe(T,h);let H,ie=h.mipmaps,te=h.isVideoTexture!==!0,ce=F.__version===void 0||E===!0,ge=k.dataReady,ze=b(h,D);if(h.isDepthTexture)V=y(h.format===Si,h.type),ce&&(te?t.texStorage2D(n.TEXTURE_2D,1,V,D.width,D.height):t.texImage2D(n.TEXTURE_2D,0,V,D.width,D.height,0,ee,A,null));else if(h.isDataTexture)if(ie.length>0){te&&ce&&t.texStorage2D(n.TEXTURE_2D,ze,V,ie[0].width,ie[0].height);for(let fe=0,Ee=ie.length;fe<Ee;fe++)H=ie[fe],te?ge&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,H.width,H.height,ee,A,H.data):t.texImage2D(n.TEXTURE_2D,fe,V,H.width,H.height,0,ee,A,H.data);h.generateMipmaps=!1}else te?(ce&&t.texStorage2D(n.TEXTURE_2D,ze,V,D.width,D.height),ge&&pe(h,D,ee,A)):t.texImage2D(n.TEXTURE_2D,0,V,D.width,D.height,0,ee,A,D.data);else if(h.isCompressedTexture)if(h.isCompressedArrayTexture){te&&ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ze,V,ie[0].width,ie[0].height,D.depth);for(let fe=0,Ee=ie.length;fe<Ee;fe++)if(H=ie[fe],h.format!==qn)if(ee!==null)if(te){if(ge)if(h.layerUpdates.size>0){let Fe=Fh(H.width,H.height,h.format,h.type);for(let he of h.layerUpdates){let Ge=H.data.subarray(he*Fe/H.data.BYTES_PER_ELEMENT,(he+1)*Fe/H.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,he,H.width,H.height,1,ee,Ge)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,H.width,H.height,D.depth,ee,H.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,fe,V,H.width,H.height,D.depth,0,H.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else te?ge&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,H.width,H.height,D.depth,ee,A,H.data):t.texImage3D(n.TEXTURE_2D_ARRAY,fe,V,H.width,H.height,D.depth,0,ee,A,H.data);h.layerUpdates.size>0&&h.clearLayerUpdates()}else{te&&ce&&t.texStorage2D(n.TEXTURE_2D,ze,V,ie[0].width,ie[0].height);for(let fe=0,Ee=ie.length;fe<Ee;fe++)H=ie[fe],h.format!==qn?ee!==null?te?ge&&t.compressedTexSubImage2D(n.TEXTURE_2D,fe,0,0,H.width,H.height,ee,H.data):t.compressedTexImage2D(n.TEXTURE_2D,fe,V,H.width,H.height,0,H.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):te?ge&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,H.width,H.height,ee,A,H.data):t.texImage2D(n.TEXTURE_2D,fe,V,H.width,H.height,0,ee,A,H.data)}else if(h.isDataArrayTexture)if(te){if(ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ze,V,D.width,D.height,D.depth),ge)if(h.layerUpdates.size>0){let fe=Fh(D.width,D.height,h.format,h.type);for(let Ee of h.layerUpdates){let Fe=D.data.subarray(Ee*fe/D.data.BYTES_PER_ELEMENT,(Ee+1)*fe/D.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ee,D.width,D.height,1,ee,A,Fe)}h.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,D.width,D.height,D.depth,ee,A,D.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,V,D.width,D.height,D.depth,0,ee,A,D.data);else if(h.isData3DTexture)te?(ce&&t.texStorage3D(n.TEXTURE_3D,ze,V,D.width,D.height,D.depth),ge&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,D.width,D.height,D.depth,ee,A,D.data)):t.texImage3D(n.TEXTURE_3D,0,V,D.width,D.height,D.depth,0,ee,A,D.data);else if(h.isFramebufferTexture){if(ce)if(te)t.texStorage2D(n.TEXTURE_2D,ze,V,D.width,D.height);else{let fe=D.width,Ee=D.height;for(let Fe=0;Fe<ze;Fe++)t.texImage2D(n.TEXTURE_2D,Fe,V,fe,Ee,0,ee,A,null),fe>>=1,Ee>>=1}}else if(h.isHTMLTexture){if("texElementImage2D"in n){let fe=n.canvas;if(fe.hasAttribute("layoutsubtree")||fe.setAttribute("layoutsubtree","true"),D.parentNode!==fe){fe.appendChild(D),p.add(h),fe.onpaint=Ee=>{let Fe=Ee.changedElements;for(let he of p)Fe.includes(he.image)&&(he.needsUpdate=!0)},fe.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,D);else{let Fe=n.RGBA,he=n.RGBA,Ge=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Fe,he,Ge,D)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ie.length>0){if(te&&ce){let fe=N(ie[0]);t.texStorage2D(n.TEXTURE_2D,ze,V,fe.width,fe.height)}for(let fe=0,Ee=ie.length;fe<Ee;fe++)H=ie[fe],te?ge&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,ee,A,H):t.texImage2D(n.TEXTURE_2D,fe,V,ee,A,H);h.generateMipmaps=!1}else if(te){if(ce){let fe=N(D);t.texStorage2D(n.TEXTURE_2D,ze,V,fe.width,fe.height)}ge&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ee,A,D)}else t.texImage2D(n.TEXTURE_2D,0,V,ee,A,D);C(h)&&h.mipmapsAutoUpdate===!0&&w(T),F.__version=k.version,h.onUpdate&&h.onUpdate(h)}u.__version=h.version}function Ie(u,h,v){if(h.image.length!==6)return;let T=et(u,h),E=h.source;t.bindTexture(n.TEXTURE_CUBE_MAP,u.__webglTexture,n.TEXTURE0+v);let k=i.get(E);if(E.version!==k.__version||T===!0){t.activeTexture(n.TEXTURE0+v);let F=pt.getPrimaries(pt.workingColorSpace),U=h.colorSpace===Mi?null:pt.getPrimaries(h.colorSpace),D=h.colorSpace===Mi||F===U?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,h.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,h.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,D);let ee=h.isCompressedTexture||h.image[0].isCompressedTexture,A=h.image[0]&&h.image[0].isDataTexture,V=[];for(let he=0;he<6;he++)!ee&&!A?V[he]=M(h.image[he],!0,s.maxCubemapSize):V[he]=A?h.image[he].image:h.image[he],V[he]=Me(h,V[he]);let H=V[0],ie=r.convert(h.format,h.colorSpace),te=r.convert(h.type),ce=I(h.internalFormat,ie,te,h.normalized,h.colorSpace),ge=h.isVideoTexture!==!0,ze=k.__version===void 0||T===!0,fe=E.dataReady,Ee=b(h,H);qe(n.TEXTURE_CUBE_MAP,h);let Fe;if(h.isDepthTexture){if(ce=y(h.format===Si,h.type),ze)if(ge)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ce,H.width,H.height);else for(let he=0;he<6;he++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,ce,H.width,H.height,0,ie,te,null)}else if(ee){ge&&ze&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ee,ce,H.width,H.height);for(let he=0;he<6;he++){Fe=V[he].mipmaps;for(let Ge=0;Ge<Fe.length;Ge++){let st=Fe[Ge];h.format!==qn?ie!==null?ge?fe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ge,0,0,st.width,st.height,ie,st.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ge,ce,st.width,st.height,0,st.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ge?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ge,0,0,st.width,st.height,ie,te,st.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ge,ce,st.width,st.height,0,ie,te,st.data)}}}else{if(Fe=h.mipmaps,ge&&ze){Fe.length>0&&Ee++;let he=N(V[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ee,ce,he.width,he.height)}for(let he=0;he<6;he++)if(A){ge?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,V[he].width,V[he].height,ie,te,V[he].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,ce,V[he].width,V[he].height,0,ie,te,V[he].data);for(let Ge=0;Ge<Fe.length;Ge++){let yt=Fe[Ge].image[he].image;ge?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ge+1,0,0,yt.width,yt.height,ie,te,yt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ge+1,ce,yt.width,yt.height,0,ie,te,yt.data)}}else{ge?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,ie,te,V[he]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,ce,ie,te,V[he]);for(let Ge=0;Ge<Fe.length;Ge++){let st=Fe[Ge];ge?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ge+1,0,0,ie,te,st.image[he]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ge+1,ce,ie,te,st.image[he])}}}C(h)&&h.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),k.__version=E.version,h.onUpdate&&h.onUpdate(h)}u.__version=h.version}function le(u,h,v,T,E,k){let F=r.convert(v.format,v.colorSpace),U=r.convert(v.type),D=I(v.internalFormat,F,U,v.normalized,v.colorSpace),ee=i.get(h),A=i.get(v);if(A.__renderTarget=h,!ee.__hasExternalTextures){let V=Math.max(1,h.width>>k),H=Math.max(1,h.height>>k);E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY?t.texImage3D(E,k,D,V,H,h.depth,0,F,U,null):t.texImage2D(E,k,D,V,H,0,F,U,null)}t.bindFramebuffer(n.FRAMEBUFFER,u),me(h)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,T,E,A.__webglTexture,0,ke(h)):(E===n.TEXTURE_2D||E>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&E<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,T,E,A.__webglTexture,k),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Je(u,h,v){if(n.bindRenderbuffer(n.RENDERBUFFER,u),h.depthBuffer){let T=h.depthTexture,E=T&&T.isDepthTexture?T.type:null,k=y(h.stencilBuffer,E),F=h.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;me(h)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ke(h),k,h.width,h.height):v?n.renderbufferStorageMultisample(n.RENDERBUFFER,ke(h),k,h.width,h.height):n.renderbufferStorage(n.RENDERBUFFER,k,h.width,h.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,F,n.RENDERBUFFER,u)}else{let T=h.textures;for(let E=0;E<T.length;E++){let k=T[E],F=r.convert(k.format,k.colorSpace),U=r.convert(k.type),D=I(k.internalFormat,F,U,k.normalized,k.colorSpace);me(h)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ke(h),D,h.width,h.height):v?n.renderbufferStorageMultisample(n.RENDERBUFFER,ke(h),D,h.width,h.height):n.renderbufferStorage(n.RENDERBUFFER,D,h.width,h.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ue(u,h,v){let T=h.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,u),!(h.depthTexture&&h.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let E=i.get(h.depthTexture);E.__renderTarget=h;let k=T?h.depthTexture.image[0]:h.depthTexture.image;(!E.__webglTexture||k.width!==h.width||k.height!==h.height)&&(k.width=h.width,k.height=h.height,h.depthTexture.needsUpdate=!0),T?_e(h.depthTexture,0):Se(h.depthTexture,0);let F=E.__webglTexture,U=ke(h),D=T?n.TEXTURE_CUBE_MAP_POSITIVE_X+v:n.TEXTURE_2D,ee=h.depthTexture.format===Si?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(h.depthTexture.format===gi)me(h)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,D,F,0,U):n.framebufferTexture2D(n.FRAMEBUFFER,ee,D,F,0);else if(h.depthTexture.format===Si)me(h)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,D,F,0,U):n.framebufferTexture2D(n.FRAMEBUFFER,ee,D,F,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function nt(u){let h=i.get(u),v=u.isWebGLCubeRenderTarget===!0;if(h.__boundDepthTexture!==u.depthTexture){let T=u.depthTexture;if(h.__depthDisposeCallback&&h.__depthDisposeCallback(),T){let E=()=>{delete h.__boundDepthTexture,delete h.__depthDisposeCallback,T.removeEventListener("dispose",E)};T.addEventListener("dispose",E),h.__depthDisposeCallback=E}h.__boundDepthTexture=T}if(u.depthTexture&&!h.__autoAllocateDepthBuffer)if(v)for(let T=0;T<6;T++)Ue(h.__webglFramebuffer[T],u,T);else u.texture.mipmaps.length>0?Ue(h.__webglFramebuffer[0],u,0):Ue(h.__webglFramebuffer,u,0);else if(v){h.__webglDepthbuffer=[];for(let T=0;T<6;T++)if(t.bindFramebuffer(n.FRAMEBUFFER,h.__webglFramebuffer[T]),h.__webglDepthbuffer[T]===void 0)h.__webglDepthbuffer[T]=n.createRenderbuffer(),Je(h.__webglDepthbuffer[T],u,!1);else{let E=u.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,k=h.__webglDepthbuffer[T];n.bindRenderbuffer(n.RENDERBUFFER,k),n.framebufferRenderbuffer(n.FRAMEBUFFER,E,n.RENDERBUFFER,k)}}else if(u.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,h.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,h.__webglFramebuffer),h.__webglDepthbuffer===void 0)h.__webglDepthbuffer=n.createRenderbuffer(),Je(h.__webglDepthbuffer,u,!1);else{let E=u.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,k=h.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,k),n.framebufferRenderbuffer(n.FRAMEBUFFER,E,n.RENDERBUFFER,k)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function at(u,h,v){let T=i.get(u);h!==void 0&&le(T.__webglFramebuffer,u,u.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),v!==void 0&&nt(u)}function ve(u){let h=u.texture,v=i.get(u),T=i.get(h);u.addEventListener("dispose",$),O(u);let E=u.textures,k=u.isWebGLCubeRenderTarget===!0,F=E.length>1;if(F||(T.__webglTexture===void 0&&(T.__webglTexture=n.createTexture()),T.__version=h.version,a.memory.textures++),k){v.__webglFramebuffer=[];for(let U=0;U<6;U++)if(h.mipmaps.length>0){v.__webglFramebuffer[U]=[];for(let D=0;D<h.mipmaps.length;D++)v.__webglFramebuffer[U][D]=n.createFramebuffer()}else v.__webglFramebuffer[U]=n.createFramebuffer()}else{if(h.mipmaps.length>0){v.__webglFramebuffer=[];for(let U=0;U<h.mipmaps.length;U++)v.__webglFramebuffer[U]=n.createFramebuffer()}else v.__webglFramebuffer=n.createFramebuffer();if(F)for(let U=0,D=E.length;U<D;U++){let ee=i.get(E[U]);ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture(),a.memory.textures++)}if(u.samples>0&&me(u)===!1){v.__webglMultisampledFramebuffer=n.createFramebuffer(),v.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,v.__webglMultisampledFramebuffer);for(let U=0;U<E.length;U++){let D=E[U];v.__webglColorRenderbuffer[U]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,v.__webglColorRenderbuffer[U]);let ee=r.convert(D.format,D.colorSpace),A=r.convert(D.type),V=I(D.internalFormat,ee,A,D.normalized,D.colorSpace,u.isXRRenderTarget===!0),H=ke(u);n.renderbufferStorageMultisample(n.RENDERBUFFER,H,V,u.width,u.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+U,n.RENDERBUFFER,v.__webglColorRenderbuffer[U])}n.bindRenderbuffer(n.RENDERBUFFER,null),u.depthBuffer&&(v.__webglDepthRenderbuffer=n.createRenderbuffer(),Je(v.__webglDepthRenderbuffer,u,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(k){t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture),qe(n.TEXTURE_CUBE_MAP,h);for(let U=0;U<6;U++)if(h.mipmaps.length>0)for(let D=0;D<h.mipmaps.length;D++)le(v.__webglFramebuffer[U][D],u,h,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+U,D);else le(v.__webglFramebuffer[U],u,h,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+U,0);C(h)?w(n.TEXTURE_CUBE_MAP):h.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,h.mipmaps.length-1),t.unbindTexture()}else if(F){for(let U=0,D=E.length;U<D;U++){let ee=E[U],A=i.get(ee),V=n.TEXTURE_2D;(u.isWebGL3DRenderTarget||u.isWebGLArrayRenderTarget)&&(V=u.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(V,A.__webglTexture),qe(V,ee),le(v.__webglFramebuffer,u,ee,n.COLOR_ATTACHMENT0+U,V,0),C(ee)&&w(V)}t.unbindTexture()}else{let U=n.TEXTURE_2D;if((u.isWebGL3DRenderTarget||u.isWebGLArrayRenderTarget)&&(U=u.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(U,T.__webglTexture),qe(U,h),h.mipmaps.length>0)for(let D=0;D<h.mipmaps.length;D++)le(v.__webglFramebuffer[D],u,h,n.COLOR_ATTACHMENT0,U,D);else le(v.__webglFramebuffer,u,h,n.COLOR_ATTACHMENT0,U,0);C(h)?w(U):h.mipmaps.length>0&&n.texParameteri(U,n.TEXTURE_MAX_LEVEL,h.mipmaps.length-1),t.unbindTexture()}u.depthBuffer&&nt(u)}function B(u){let h=u.textures;for(let v=0,T=h.length;v<T;v++){let E=h[v];if(C(E)&&E.mipmapsAutoUpdate===!0){let k=P(u),F=i.get(E).__webglTexture;t.bindTexture(k,F),w(k),t.unbindTexture()}}}let be=[];function Ve(u){if(u.samples>0){if(me(u)===!1){let h=u.textures,v=u.width,T=u.height,E=n.COLOR_BUFFER_BIT,k=u.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,F=i.get(u),U=h.length>1;if(U)for(let ee=0;ee<h.length;ee++)t.bindFramebuffer(n.FRAMEBUFFER,F.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,F.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,F.__webglMultisampledFramebuffer),u.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,F.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,F.__webglFramebuffer);for(let ee=0;ee<h.length;ee++){if(u.resolveDepthBuffer&&(u.depthBuffer&&(E|=n.DEPTH_BUFFER_BIT),u.stencilBuffer&&u.resolveStencilBuffer&&(E|=n.STENCIL_BUFFER_BIT)),U){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,F.__webglColorRenderbuffer[ee]);let A=i.get(h[ee]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,A,0)}n.blitFramebuffer(0,0,v,T,0,0,v,T,E,n.NEAREST),c===!0&&(be.length=0,be.push(n.COLOR_ATTACHMENT0+ee),u.depthBuffer&&u.storeMultisampledDepthBuffer===!1&&be.push(k),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,be))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),U)for(let ee=0;ee<h.length;ee++){t.bindFramebuffer(n.FRAMEBUFFER,F.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,F.__webglColorRenderbuffer[ee]);let A=i.get(h[ee]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,F.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.TEXTURE_2D,A,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,F.__webglMultisampledFramebuffer)}else if(u.depthBuffer&&u.storeMultisampledDepthBuffer===!1&&c){let h=u.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[h])}}}function ke(u){return Math.min(s.maxSamples,u.samples)}function me(u){let h=i.get(u);return u.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&h.__useRenderToTexture!==!1}function gt(u){let h=a.render.frame;d.get(u)!==h&&(d.set(u,h),u.update())}function Me(u,h){let v=u.colorSpace,T=u.format,E=u.type;return u.isCompressedTexture===!0||u.isVideoTexture===!0||v!==Er&&v!==Mi&&(pt.getTransfer(v)===bt?(T!==qn||E!==xn)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",v)),h}function N(u){return typeof HTMLImageElement<"u"&&u instanceof HTMLImageElement?(l.width=u.naturalWidth||u.width,l.height=u.naturalHeight||u.height):typeof VideoFrame<"u"&&u instanceof VideoFrame?(l.width=u.displayWidth,l.height=u.displayHeight):(l.width=u.width,l.height=u.height),l}this.allocateTextureUnit=Oe,this.resetTextureUnits=ae,this.getTextureUnits=ue,this.setTextureUnits=Ce,this.setTexture2D=Se,this.setTexture2DArray=Ae,this.setTexture3D=$e,this.setTextureCube=_e,this.rebindTextures=at,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Ve,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=le,this.useMultisampledRTT=me,this.dispose=Y}function yv(n,e){function t(i,s=Mi){let r,a=pt.getTransfer(s);if(i===xn)return n.UNSIGNED_BYTE;if(i===nl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===il)return n.UNSIGNED_SHORT_5_5_5_1;if(i===vh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Sh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===xh)return n.BYTE;if(i===yh)return n.SHORT;if(i===er)return n.UNSIGNED_SHORT;if(i===tl)return n.INT;if(i===$n)return n.UNSIGNED_INT;if(i===Wn)return n.FLOAT;if(i===Xn)return n.HALF_FLOAT;if(i===Mh)return n.ALPHA;if(i===bh)return n.RGB;if(i===qn)return n.RGBA;if(i===gi)return n.DEPTH_COMPONENT;if(i===Si)return n.DEPTH_STENCIL;if(i===Eh)return n.RED;if(i===sl)return n.RED_INTEGER;if(i===Hi)return n.RG;if(i===rl)return n.RG_INTEGER;if(i===al)return n.RGBA_INTEGER;if(i===ra||i===aa||i===oa||i===la)if(a===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===la)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ol||i===ll||i===cl||i===hl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ll)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===hl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ul||i===dl||i===fl||i===pl||i===ml||i===ca||i===gl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ul||i===dl)return a===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===fl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===pl)return r.COMPRESSED_R11_EAC;if(i===ml)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ca)return r.COMPRESSED_RG11_EAC;if(i===gl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===_l||i===xl||i===yl||i===vl||i===Sl||i===Ml||i===bl||i===El||i===Al||i===Tl||i===wl||i===Rl||i===Cl||i===Il)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===_l)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===yl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===vl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Sl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ml)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===bl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===El)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Al)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Tl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Rl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Cl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Il)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Pl||i===Ll||i===Nl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Pl)return a===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Nl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Dl||i===Ol||i===ha||i===Ul)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Dl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ol)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ul)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===hs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var vv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sv=`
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

}`,Jh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Or(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ti({vertexShader:vv,fragmentShader:Sv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Nn(new Xr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Kh=class extends Hn{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,d=null,p=null,f=null,m=null,x=null,S=typeof XRWebGLBinding<"u",_=new Jh,g={},M=t.getContextAttributes(),C=null,w=null,P=[],I=[],y=new ye,b=null,O=null,L=new hn;L.viewport=new Pt;let G=new hn;G.viewport=new Pt;let $=[L,G],J=new Zo,z=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(oe){let Se=P[oe];return Se===void 0&&(Se=new $s,P[oe]=Se),Se.getTargetRaySpace()},this.getControllerGrip=function(oe){let Se=P[oe];return Se===void 0&&(Se=new $s,P[oe]=Se),Se.getGripSpace()},this.getHand=function(oe){let Se=P[oe];return Se===void 0&&(Se=new $s,P[oe]=Se),Se.getHandSpace()};function K(oe){let Se=I.indexOf(oe.inputSource);if(Se===-1)return;let Ae=P[Se];Ae!==void 0&&(Ae.update(oe.inputSource,oe.frame,l||a),Ae.dispatchEvent({type:oe.type,data:oe.inputSource}))}function j(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",de);for(let oe=0;oe<P.length;oe++){let Se=I[oe];Se!==null&&(I[oe]=null,P[oe].disconnect(Se))}z=null,Y=null,_.reset();for(let oe in g)delete g[oe];if(e.setRenderTarget(C),m=null,f=null,p=null,s=null,w=null,Oe.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(y.width,y.height,!1),O!==null){let oe=O.camera;oe.fov=O.fov,oe.zoom=O.zoom,oe.updateProjectionMatrix(),O=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(oe){r=oe,i.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(oe){o=oe,i.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(oe){l=oe},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return p===null&&S&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(oe){if(s=oe,s!==null){if(C=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",j),s.addEventListener("inputsourceschange",de),M.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(y),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,$e=null,_e=null;M.depth&&(_e=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=M.stencil?Si:gi,$e=M.stencil?hs:$n);let Ne={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};p=this.getBinding(),f=p.createProjectionLayer(Ne),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),w=new Rn(f.textureWidth,f.textureHeight,{format:qn,type:xn,depthTexture:new yi(f.textureWidth,f.textureHeight,$e,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Ae={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,Ae),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),w=new Rn(m.framebufferWidth,m.framebufferHeight,{format:qn,type:xn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Oe.setContext(s),Oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function de(oe){for(let Se=0;Se<oe.removed.length;Se++){let Ae=oe.removed[Se],$e=I.indexOf(Ae);$e>=0&&(I[$e]=null,P[$e].disconnect(Ae))}for(let Se=0;Se<oe.added.length;Se++){let Ae=oe.added[Se],$e=I.indexOf(Ae);if($e===-1){for(let Ne=0;Ne<P.length;Ne++)if(Ne>=I.length){I.push(Ae),$e=Ne;break}else if(I[Ne]===null){I[Ne]=Ae,$e=Ne;break}if($e===-1)break}let _e=P[$e];_e&&_e.connect(Ae)}}function ne(oe,Se){Se===null?oe.matrixWorld.copy(oe.matrix):oe.matrixWorld.multiplyMatrices(Se.matrixWorld,oe.matrix),oe.matrixWorldInverse.copy(oe.matrixWorld).invert()}this.updateCamera=function(oe){if(s===null)return;let Se=oe.near,Ae=oe.far;_.texture!==null&&(_.depthNear>0&&(Se=_.depthNear),_.depthFar>0&&(Ae=_.depthFar)),J.near=G.near=L.near=Se,J.far=G.far=L.far=Ae,(z!==J.near||Y!==J.far)&&(s.updateRenderState({depthNear:J.near,depthFar:J.far}),z=J.near,Y=J.far),J.layers.mask=oe.layers.mask|6,L.layers.mask=J.layers.mask&-5,G.layers.mask=J.layers.mask&-3;let $e=oe.parent,_e=J.cameras;ne(J,$e);for(let Ne=0;Ne<_e.length;Ne++)ne(_e[Ne],$e);J.projectionMatrix.copy(L.projectionMatrix),J.projectionMatrixInverse.copy(L.projectionMatrixInverse),O===null&&oe.isPerspectiveCamera&&(O={camera:oe,fov:oe.fov,zoom:oe.zoom}),ae(oe,J,$e)};function ae(oe,Se,Ae){Ae===null?oe.matrix.copy(Se.matrixWorld):(oe.matrix.copy(Ae.matrixWorld),oe.matrix.invert(),oe.matrix.multiply(Se.matrixWorld)),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.updateMatrixWorld(!0),oe.projectionMatrix.copy(Se.projectionMatrix),oe.projectionMatrixInverse.copy(Se.projectionMatrixInverse),oe.isPerspectiveCamera&&(oe.fov=Vs*2*Math.atan(1/oe.projectionMatrix.elements[5]),oe.zoom=1)}this.getCamera=function(){return J},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(oe){c=oe,f!==null&&(f.fixedFoveation=oe),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=oe)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(J)},this.getCameraTexture=function(oe){return g[oe]};let ue=null;function Ce(oe,Se){if(d=Se.getViewerPose(l||a),x=Se,d!==null){let Ae=d.views;m!==null&&(e.setRenderTargetFramebuffer(w,m.framebuffer),e.setRenderTarget(w));let $e=!1;Ae.length!==J.cameras.length&&(J.cameras.length=0,$e=!0);for(let Be=0;Be<Ae.length;Be++){let qe=Ae[Be],et=null;if(m!==null)et=m.getViewport(qe);else{let pe=p.getViewSubImage(f,qe);et=pe.viewport,Be===0&&(e.setRenderTargetTextures(w,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(w))}let re=$[Be];re===void 0&&(re=new hn,re.layers.enable(Be),re.viewport=new Pt,$[Be]=re),re.matrix.fromArray(qe.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(qe.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(et.x,et.y,et.width,et.height),Be===0&&(J.matrix.copy(re.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale)),$e===!0&&J.cameras.push(re)}let _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){p=i.getBinding();let Be=p.getDepthInformation(Ae[0]);Be&&Be.isValid&&Be.texture&&_.init(Be,s.renderState)}if(_e&&_e.includes("camera-access")&&S){e.state.unbindTexture(),p=i.getBinding();for(let Be=0;Be<Ae.length;Be++){let qe=Ae[Be].camera;if(qe){let et=g[qe];et||(et=new Or,g[qe]=et);let re=p.getCameraImage(qe);et.sourceTexture=re}}}}for(let Ae=0;Ae<P.length;Ae++){let $e=I[Ae],_e=P[Ae];$e!==null&&_e!==void 0&&_e.update($e,Se,l||a)}ue&&ue(oe,Se),Se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Se}),x=null}let Oe=new Vf;Oe.setAnimationLoop(Ce),this.setAnimationLoop=function(oe){ue=oe},this.dispose=function(){}}},Mv=new Et,Jf=new tt;Jf.set(-1,0,0,0,1,0,0,0,1);function bv(n,e){function t(_,g){_.matrixAutoUpdate===!0&&_.updateMatrix(),g.value.copy(_.matrix)}function i(_,g){g.color.getRGB(_.fogColor.value,Dh(n)),g.isFog?(_.fogNear.value=g.near,_.fogFar.value=g.far):g.isFogExp2&&(_.fogDensity.value=g.density)}function s(_,g,M,C,w){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(_,g):g.isMeshLambertMaterial?(r(_,g),g.envMap&&(_.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(_,g),p(_,g)):g.isMeshPhongMaterial?(r(_,g),d(_,g),g.envMap&&(_.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(_,g),f(_,g),g.isMeshPhysicalMaterial&&m(_,g,w)):g.isMeshMatcapMaterial?(r(_,g),x(_,g)):g.isMeshDepthMaterial?r(_,g):g.isMeshDistanceMaterial?(r(_,g),S(_,g)):g.isMeshNormalMaterial?r(_,g):g.isLineBasicMaterial?(a(_,g),g.isLineDashedMaterial&&o(_,g)):g.isPointsMaterial?c(_,g,M,C):g.isSpriteMaterial?l(_,g):g.isShadowMaterial?(_.color.value.copy(g.color),_.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(_,g){_.opacity.value=g.opacity,g.color&&_.diffuse.value.copy(g.color),g.emissive&&_.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(_.map.value=g.map,t(g.map,_.mapTransform)),g.alphaMap&&(_.alphaMap.value=g.alphaMap,t(g.alphaMap,_.alphaMapTransform)),g.bumpMap&&(_.bumpMap.value=g.bumpMap,t(g.bumpMap,_.bumpMapTransform),_.bumpScale.value=g.bumpScale,g.side===fn&&(_.bumpScale.value*=-1)),g.normalMap&&(_.normalMap.value=g.normalMap,t(g.normalMap,_.normalMapTransform),_.normalScale.value.copy(g.normalScale),g.side===fn&&_.normalScale.value.negate()),g.displacementMap&&(_.displacementMap.value=g.displacementMap,t(g.displacementMap,_.displacementMapTransform),_.displacementScale.value=g.displacementScale,_.displacementBias.value=g.displacementBias),g.emissiveMap&&(_.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,_.emissiveMapTransform)),g.specularMap&&(_.specularMap.value=g.specularMap,t(g.specularMap,_.specularMapTransform)),g.alphaTest>0&&(_.alphaTest.value=g.alphaTest);let M=e.get(g),C=M.envMap,w=M.envMapRotation;C&&(_.envMap.value=C,_.envMapRotation.value.setFromMatrix4(Mv.makeRotationFromEuler(w)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(Jf),_.reflectivity.value=g.reflectivity,_.ior.value=g.ior,_.refractionRatio.value=g.refractionRatio),g.lightMap&&(_.lightMap.value=g.lightMap,_.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,_.lightMapTransform)),g.aoMap&&(_.aoMap.value=g.aoMap,_.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,_.aoMapTransform))}function a(_,g){_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,g.map&&(_.map.value=g.map,t(g.map,_.mapTransform))}function o(_,g){_.dashSize.value=g.dashSize,_.totalSize.value=g.dashSize+g.gapSize,_.scale.value=g.scale}function c(_,g,M,C){_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,_.size.value=g.size*M,_.scale.value=C*.5,g.map&&(_.map.value=g.map,t(g.map,_.uvTransform)),g.alphaMap&&(_.alphaMap.value=g.alphaMap,t(g.alphaMap,_.alphaMapTransform)),g.alphaTest>0&&(_.alphaTest.value=g.alphaTest)}function l(_,g){_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,_.rotation.value=g.rotation,g.map&&(_.map.value=g.map,t(g.map,_.mapTransform)),g.alphaMap&&(_.alphaMap.value=g.alphaMap,t(g.alphaMap,_.alphaMapTransform)),g.alphaTest>0&&(_.alphaTest.value=g.alphaTest)}function d(_,g){_.specular.value.copy(g.specular),_.shininess.value=Math.max(g.shininess,1e-4)}function p(_,g){g.gradientMap&&(_.gradientMap.value=g.gradientMap)}function f(_,g){_.metalness.value=g.metalness,g.metalnessMap&&(_.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,_.metalnessMapTransform)),_.roughness.value=g.roughness,g.roughnessMap&&(_.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,_.roughnessMapTransform)),g.envMap&&(_.envMapIntensity.value=g.envMapIntensity)}function m(_,g,M){_.ior.value=g.ior,g.diffuseRoughness>0&&(_.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),g.sheen>0&&(_.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),_.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(_.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,_.sheenColorMapTransform)),g.sheenRoughnessMap&&(_.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,_.sheenRoughnessMapTransform))),g.clearcoat>0&&(_.clearcoat.value=g.clearcoat,_.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(_.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,_.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(_.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===fn&&_.clearcoatNormalScale.value.negate())),g.dispersion>0&&(_.dispersion.value=g.dispersion),g.retroreflectivity>0&&(_.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(_.iridescence.value=g.iridescence,_.iridescenceIOR.value=g.iridescenceIOR,_.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(_.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,_.iridescenceMapTransform)),g.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),g.transmission>0&&(_.transmission.value=g.transmission,_.transmissionSamplerMap.value=M.texture,_.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(_.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,_.transmissionMapTransform)),_.thickness.value=g.thickness,g.thicknessMap&&(_.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=g.attenuationDistance,_.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(_.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(_.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=g.specularIntensity,_.specularColor.value.copy(g.specularColor),g.specularColorMap&&(_.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,_.specularColorMapTransform)),g.specularIntensityMap&&(_.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,_.specularIntensityMapTransform))}function x(_,g){g.matcap&&(_.matcap.value=g.matcap)}function S(_,g){let M=e.get(g).light;_.referencePosition.value.setFromMatrixPosition(M.matrixWorld),_.nearDistance.value=M.shadow.camera.near,_.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ev(n,e,t,i){let s={},r={};function a(M,C){let w=C.program;i.uniformBlockBinding(M,w,s[M.id])}function o(M,C){let w=s[M.id];w===void 0&&(x(M),w=c(M),s[M.id]=w,M.addEventListener("dispose",_));let P=C.program;i.updateUBOMapping(M,P);let I=e.render.frame;r[M.id]!==I&&(l(M),r[M.id]=I)}function c(M){let C=n.createBuffer(),w=M.__size,P=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,C),n.bufferData(n.UNIFORM_BUFFER,w,P),n.bindBuffer(n.UNIFORM_BUFFER,null),C}function l(M){let C=s[M.id],w=M.uniforms,P=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,C);for(let I=0,y=w.length;I<y;I++){let b=w[I];if(Array.isArray(b))for(let O=0,L=b.length;O<L;O++)d(b[O],I,O,P);else d(b,I,0,P)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(M,C,w,P){if(f(M,C,w,P)===!0){let I=M.__offset,y=M.value;if(Array.isArray(y)){let b=0;for(let O=0;O<y.length;O++){let L=y[O],G=S(L,!0);p(L,M.__data,b),b+=G.storage/Float32Array.BYTES_PER_ELEMENT}}else p(y,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,I,M.__data)}}function p(M,C,w){typeof M=="number"||typeof M=="boolean"?C[w]=M:M.isMatrix3?(C[w]=M.elements[0],C[w+1]=M.elements[1],C[w+2]=M.elements[2],C[w+3]=0,C[w+4]=M.elements[3],C[w+5]=M.elements[4],C[w+6]=M.elements[5],C[w+7]=0,C[w+8]=M.elements[6],C[w+9]=M.elements[7],C[w+10]=M.elements[8],C[w+11]=0):ArrayBuffer.isView(M)?C.set(M.subarray(0,C.length-w),w):M.toArray(C,w)}function f(M,C,w,P){let I=M.value,y=C+"_"+w;if(Array.isArray(I)){P[y]===void 0&&(P[y]=[]);let b=P[y],O=!1;for(let L=0;L<I.length;L++)m(I[L],b,L)===!0&&(O=!0);return O}return m(I,P,y)}function m(M,C,w){if(C[w]===void 0)return typeof M=="number"||typeof M=="boolean"?C[w]=M:ArrayBuffer.isView(M)?C[w]=M.slice():C[w]=M.clone(),!0;{let P=C[w];if(typeof M=="number"||typeof M=="boolean"){if(P!==M)return C[w]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(P.equals(M)===!1)return P.copy(M),!0}}return!1}function x(M){let C=M.uniforms,w=0,P=16;for(let y=0,b=C.length;y<b;y++){let O=Array.isArray(C[y])?C[y]:[C[y]];for(let L=0,G=O.length;L<G;L++){let $=O[L],J=Array.isArray($.value)?$.value:[$.value],z=Array.isArray(C[y])||Array.isArray($.value),Y=w;for(let j=0,de=J.length;j<de;j++){let ne=J[j],ae=S(ne,z),ue=w%P,Ce=ue%ae.boundary,Oe=ue+Ce;w+=Ce,Oe!==0&&P-Oe<ae.storage&&(w+=P-Oe),j===0&&(Y=w),w+=ae.storage}let K=$.type==="int"?Int32Array:$.type==="uint"?Uint32Array:Float32Array;$.__data=new K((w-Y)/Float32Array.BYTES_PER_ELEMENT),$.__offset=Y}}let I=w%P;return I>0&&(w+=P-I),M.__size=w,M.__cache={},this}function S(M,C){let w={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(w.boundary=4,w.storage=4):M.isVector2?(w.boundary=8,w.storage=8):M.isVector3||M.isColor?(w.boundary=16,w.storage=12):M.isVector4?(w.boundary=16,w.storage=16):M.isMatrix3?(w.boundary=16,w.storage=48):M.isMatrix4?(w.boundary=16,w.storage=64):M.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(w.boundary=16,w.storage=M.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",M),C===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function _(M){let C=M.target;C.removeEventListener("dispose",_),n.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function g(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:g}}var Av=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ii=null;function Tv(){return ii===null&&(ii=new To(Av,16,16,Hi,Xn),ii.name="DFG_LUT",ii.minFilter=un,ii.magFilter=un,ii.wrapS=Jn,ii.wrapT=Jn,ii.generateMipmaps=!1,ii.needsUpdate=!0),ii}var Vl=class{constructor(e={}){let{canvas:t=af(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:f=!1,outputBufferType:m=xn}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=a;let S=m,_=new Set([al,rl,sl]),g=new Set([xn,$n,er,hs,nl,il]),M=new Uint32Array(4),C=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]},P=null,I=null,y=[],b=[],O=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,G=!1,$=null,J=null,z=null,Y=null;this._outputColorSpace=Tn;let K=0,j=0,de=null,ne=-1,ae=null,ue=new Pt,Ce=new Pt,Oe=null,oe=new ct(0),Se=0,Ae=t.width,$e=t.height,_e=1,Ne=null,ut=null,Be=new Pt(0,0,Ae,$e),qe=new Pt(0,0,Ae,$e),et=!1,re=new Oi,pe=new wo,xe=!1,Ie=!1,le=new Et,Je=new X,Ue=new Pt,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function ve(){return de===null?_e:1}let B=i;function be(R,W){return t.getContext(R,W)}let Ve,ke,me,gt,Me,N,u,h,v,T,E,k,F,U,D,ee,A,V,H,ie,te,ce,ge;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ee,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",he,!1),B===null){let W="webgl2";if(B=be(W,R),B===null)throw be(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ze()}catch(R){throw t.removeEventListener("webglcontextlost",Ee,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",he,!1),Ke("WebGLRenderer: "+R.message),R}function ze(){Ve=new Fx(B),Ve.init(),te=new yv(B,Ve),ke=new Tx(B,Ve,e,te),me=new _v(B,Ve),ke.reversedDepthBuffer&&f&&me.buffers.depth.setReversed(!0),J=B.createFramebuffer(),z=B.createFramebuffer(),Y=B.createFramebuffer(),gt=new kx(B),Me=new iv,N=new xv(B,Ve,me,Me,ke,te,gt),u=new Ux(L),h=new Gg(B),ce=new Ex(B,h),v=new Bx(B,h,gt,ce),T=new Gx(B,v,h,ce,gt),V=new Vx(B,ke,N),D=new wx(Me),E=new nv(L,u,Ve,ke,ce,D),k=new bv(L,Me),F=new rv,U=new uv(Ve),A=new bx(L,u,me,T,x,c),ee=new gv(L,T,ke),ge=new Ev(B,gt,ke,me),H=new Ax(B,Ve,gt),ie=new zx(B,Ve,gt),gt.programs=E.programs,L.capabilities=ke,L.extensions=Ve,L.properties=Me,L.renderLists=F,L.shadowMap=ee,L.state=me,L.info=gt}S!==xn&&(O=new $x(S,t.width,t.height,o,s,r));let fe=new Kh(L,B);this.xr=fe,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let R=Ve.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Ve.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(R){R!==void 0&&(_e=R,this.setSize(Ae,$e,!1))},this.getSize=function(R){return R.set(Ae,$e)},this.setSize=function(R,W,se=!0){if(fe.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}Ae=R,$e=W,t.width=Math.floor(R*_e),t.height=Math.floor(W*_e),se===!0&&(t.style.width=R+"px",t.style.height=W+"px"),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,R,W)},this.getDrawingBufferSize=function(R){return R.set(Ae*_e,$e*_e).floor()},this.setDrawingBufferSize=function(R,W,se){Ae=R,$e=W,_e=se,t.width=Math.floor(R*se),t.height=Math.floor(W*se),this.setViewport(0,0,R,W)},this.setEffects=function(R){if(S===xn){Ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let W=0;W<R.length;W++)if(R[W].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(ue)},this.getViewport=function(R){return R.copy(Be)},this.setViewport=function(R,W,se,Z){R.isVector4?Be.set(R.x,R.y,R.z,R.w):Be.set(R,W,se,Z),me.viewport(ue.copy(Be).multiplyScalar(ve()).round())},this.getScissor=function(R){return R.copy(qe)},this.setScissor=function(R,W,se,Z){R.isVector4?qe.set(R.x,R.y,R.z,R.w):qe.set(R,W,se,Z),me.scissor(Ce.copy(qe).multiplyScalar(ve()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(R){me.setScissorTest(et=R)},this.setOpaqueSort=function(R){Ne=R},this.setTransparentSort=function(R){ut=R},this.getClearColor=function(R){return R.copy(A.getClearColor())},this.setClearColor=function(){A.setClearColor(...arguments)},this.getClearAlpha=function(){return A.getClearAlpha()},this.setClearAlpha=function(){A.setClearAlpha(...arguments)},this.clear=function(R=!0,W=!0,se=!0){let Z=0;if(R){let Q=!1;if(de!==null){let Re=de.texture.format;Q=_.has(Re)}if(Q){let Re=de.texture.type,He=g.has(Re),we=A.getClearColor(),Le=A.getClearAlpha(),Ye=we.r,rt=we.g,dt=we.b;He?(M[0]=Ye,M[1]=rt,M[2]=dt,M[3]=Le,B.clearBufferuiv(B.COLOR,0,M)):(C[0]=Ye,C[1]=rt,C[2]=dt,C[3]=Le,B.clearBufferiv(B.COLOR,0,C))}else Z|=B.COLOR_BUFFER_BIT}W&&(Z|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&(Z|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&B.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),$=R},this.dispose=function(){t.removeEventListener("webglcontextlost",Ee,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",he,!1),A.dispose(),F.dispose(),U.dispose(),N.dispose(),Me.dispose(),u.dispose(),T.dispose(),v.dispose(),ce.dispose(),ge.dispose(),E.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",mn),fe.removeEventListener("sessionend",Mn),Un.stop()};function Ee(R){R.preventDefault(),Ch("WebGLRenderer: Context Lost."),G=!0}function Fe(){Ch("WebGLRenderer: Context Restored."),G=!1;let R=gt.autoReset,W=ee.enabled,se=ee.autoUpdate,Z=ee.needsUpdate,Q=ee.type;ze(),gt.autoReset=R,ee.enabled=W,ee.autoUpdate=se,ee.needsUpdate=Z,ee.type=Q}function he(R){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Ge(R){let W=R.target;W.removeEventListener("dispose",Ge),st(W)}function st(R){yt(R),Me.remove(R)}function yt(R){let W=Me.get(R).programs;W!==void 0&&(W.forEach(function(se){E.releaseProgram(se)}),R.isShaderMaterial&&E.releaseShaderCache(R))}this.renderBufferDirect=function(R,W,se,Z,Q,Re){W===null&&(W=nt);let He=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,we=qp(R,W,se,Z,Q);me.setMaterial(Z,He);let Le=se.index,Ye=1;if(Z.wireframe===!0){if(Le=v.getWireframeAttribute(se),Le===void 0)return;Ye=2}let rt=se.drawRange,dt=se.attributes.position,We=rt.start*Ye,ft=(rt.start+rt.count)*Ye;Re!==null&&(We=Math.max(We,Re.start*Ye),ft=Math.min(ft,(Re.start+Re.count)*Ye)),Le!==null?(We=Math.max(We,0),ft=Math.min(ft,Le.count)):dt!=null&&(We=Math.max(We,0),ft=Math.min(ft,dt.count));let Bt=ft-We;if(Bt<0||Bt===1/0)return;ce.setup(Q,Z,we,se,Le);let wt,At=H;if(Le!==null&&(wt=h.get(Le),At=ie,At.setIndex(wt)),Q.isMesh)Z.wireframe===!0?(me.setLineWidth(Z.wireframeLinewidth*ve()),At.setMode(B.LINES)):At.setMode(B.TRIANGLES);else if(Q.isLine){let Qt=Z.linewidth;Qt===void 0&&(Qt=1),me.setLineWidth(Qt*ve()),Q.isLineSegments?At.setMode(B.LINES):Q.isLineLoop?At.setMode(B.LINE_LOOP):At.setMode(B.LINE_STRIP)}else Q.isPoints?At.setMode(B.POINTS):Q.isSprite&&At.setMode(B.TRIANGLES);if(Q.isBatchedMesh)if(Ve.get("WEBGL_multi_draw"))At.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let Qt=Q._multiDrawStarts,Xe=Q._multiDrawCounts,on=Q._multiDrawCount,vt=Le?h.get(Le).bytesPerElement:1,Xi=Me.get(Z).currentProgram.getUniforms();for(let en=0;en<on;en++)Xi.setValue(B,"_gl_DrawID",en),At.render(Qt[en]/vt,Xe[en])}else if(Q.isInstancedMesh)At.renderInstances(We,Bt,Q.count);else if(se.isInstancedBufferGeometry){let Qt=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Xe=Math.min(se.instanceCount,Qt);At.renderInstances(We,Bt,Xe)}else At.render(We,Bt)};function Rt(R,W,se,Z){$!==null&&R.isNodeMaterial&&$.setObject(Z,R),xe===!0&&D.setState(R,se,!1),R.transparent===!0&&R.side===Dn&&R.forceSinglePass===!1?(R.side=fn,R.needsUpdate=!0,ur(R,W,Z),R.side=Gi,R.needsUpdate=!0,ur(R,W,Z),R.side=Dn):ur(R,W,Z)}this.compile=function(R,W,se=null){se===null&&(se=R),$!==null&&$.renderStart(R,W,se),I=U.get(se),I.init(W),b.push(I),se.traverseVisible(function(Q){Q.isLight&&Q.layers.test(W.layers)&&(I.pushLight(Q),Q.castShadow&&I.pushShadow(Q))}),R!==se&&R.traverseVisible(function(Q){Q.isLight&&Q.layers.test(W.layers)&&(I.pushLight(Q),Q.castShadow&&I.pushShadow(Q))}),I.setupLights(),$!==null&&$.updateLights(I.state.lightsArray),Ie=this.localClippingEnabled,xe=D.init(this.clippingPlanes,Ie),xe===!0&&D.setGlobalState(this.clippingPlanes,W),$!==null&&ee.render(I.state.shadowsArray,se,W);let Z=new Set;return R.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Re=Q.material;if(Re)if(Array.isArray(Re))for(let He=0;He<Re.length;He++){let we=Re[He];Rt(we,se,W,Q),Z.add(we)}else Rt(Re,se,W,Q),Z.add(Re)}),I=b.pop(),$!==null&&$.renderEnd(),Z},this.compileAsync=function(R,W,se=null){let Z=this.compile(R,W,se);return new Promise(Q=>{function Re(){if(Z.forEach(function(He){let Le=Me.get(He).currentProgram;(Le===void 0||Le.isReady())&&Z.delete(He)}),Z.size===0){Q(R);return}setTimeout(Re,10)}Ve.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let It=null;function Tt(R){It&&It(R)}function mn(){Un.stop()}function Mn(){Un.start()}let Un=new Vf;Un.setAnimationLoop(Tt),typeof self<"u"&&Un.setContext(self),this.setAnimationLoop=function(R){It=R,fe.setAnimationLoop(R),R===null?Un.stop():Un.start()},fe.addEventListener("sessionstart",mn),fe.addEventListener("sessionend",Mn),this.render=function(R,W){if(W!==void 0&&W.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;$!==null&&$.renderStart(R,W);let se=fe.enabled===!0&&fe.isPresenting===!0,Z=O!==null&&(de===null||se)&&O.begin(L,de);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(W),W=fe.getCamera()),R.isScene===!0&&R.onBeforeRender(L,R,W,de),I=U.get(R,b.length),I.init(W),I.state.textureUnits=N.getTextureUnits(),b.push(I),le.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?pe.setFromArrayCamera(W):re.setFromProjectionMatrix(le,Ln,W.reversedDepth),Ie=this.localClippingEnabled,xe=D.init(this.clippingPlanes,Ie),P=F.get(R,y.length),P.init(),y.push(P),this.info.render.frame++,fe.enabled===!0&&fe.isPresenting===!0){let He=L.xr.getDepthSensingMesh();He!==null&&Wi(He,W,-1/0,L.sortObjects)}Wi(R,W,0,L.sortObjects),P.finish(),$!==null&&$.updateLights(I.state.lightsArray),L.sortObjects===!0&&P.sort(Ne,ut),at=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,at&&A.addToRenderList(P,R),this.info.autoReset===!0&&this.info.reset(),xe===!0&&D.beginShadows();let Q=I.state.shadowsArray;if(ee.render(Q,R,W),xe===!0&&D.endShadows(),(Z&&O.hasRenderPass())===!1){let He=P.opaque,we=P.transmissive;if(I.setupLights(),W.isArrayCamera){let Le=W.cameras;if(we.length>0)for(let Ye=0,rt=Le.length;Ye<rt;Ye++){let dt=Le[Ye];Ma(He,we,R,dt)}at&&A.render(R);for(let Ye=0,rt=Le.length;Ye<rt;Ye++){let dt=Le[Ye];ys(P,R,dt,dt.viewport)}}else we.length>0&&Ma(He,we,R,W),at&&A.render(R),ys(P,R,W)}de!==null&&j===0&&(N.updateMultisampleRenderTarget(de),N.updateRenderTargetMipmap(de)),Z&&O.end(L),R.isScene===!0&&R.onAfterRender(L,R,W),ce.resetDefaultState(),ne=-1,ae=null,b.pop(),b.length>0?(I=b[b.length-1],N.setTextureUnits(I.state.textureUnits),xe===!0&&D.setGlobalState(L.clippingPlanes,I.state.camera)):I=null,y.pop(),y.length>0?P=y[y.length-1]:P=null,$!==null&&$.renderEnd()};function Wi(R,W,se,Z){if(R.visible===!1)return;if(R.layers.test(W.layers)){if(R.isGroup)se=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(W);else if(R.isLight)I.pushLight(R),R.castShadow&&I.pushShadow(R);else if(R.isSprite){let He=W.isArrayCamera?pe:re;if(!R.frustumCulled||R.intersectsFrustum(He)){Z&&Ue.setFromMatrixPosition(R.matrixWorld).applyMatrix4(le);let we=T.update(R),Le=R.material;Le.visible&&P.push(R,we,Le,se,Ue.z,null,W)}}else if(R.isMesh||R.isLine||R.isPoints){let He=W.isArrayCamera?pe:re;if(!R.frustumCulled||R.intersectsFrustum(He)){let we=T.update(R),Le=R.material;if(Z&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ue.copy(R.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Ue.copy(we.boundingSphere.center)),Ue.applyMatrix4(R.matrixWorld).applyMatrix4(le)),Array.isArray(Le)){let Ye=we.groups;for(let rt=0,dt=Ye.length;rt<dt;rt++){let We=Ye[rt],ft=Le[We.materialIndex];ft&&ft.visible&&P.push(R,we,ft,se,Ue.z,We,W)}}else Le.visible&&P.push(R,we,Le,se,Ue.z,null,W)}}}let Re=R.children;for(let He=0,we=Re.length;He<we;He++)Wi(Re[He],W,se,Z)}function ys(R,W,se,Z){let{opaque:Q,transmissive:Re,transparent:He}=R;I.setupLightsView(se),xe===!0&&D.setGlobalState(L.clippingPlanes,se),Z&&me.viewport(ue.copy(Z)),Q.length>0&&ba(Q,W,se),Re.length>0&&ba(Re,W,se),He.length>0&&ba(He,W,se),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Ma(R,W,se,Z){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(I.state.transmissionRenderTarget[Z.id]===void 0){let We=Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float");I.state.transmissionRenderTarget[Z.id]=new Rn(1,1,{generateMipmaps:!0,type:We?Xn:xn,minFilter:vi,samples:Math.max(4,ke.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}let Re=I.state.transmissionRenderTarget[Z.id],He=Z.viewport||ue;Re.setSize(He.z*L.transmissionResolutionScale,He.w*L.transmissionResolutionScale);let we=L.getRenderTarget(),Le=L.getActiveCubeFace(),Ye=L.getActiveMipmapLevel();L.setRenderTarget(Re),L.getClearColor(oe),Se=L.getClearAlpha(),Se<1&&L.setClearColor(16777215,.5),L.clear(),at&&A.render(se);let rt=L.toneMapping;L.toneMapping=ni;let dt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),I.setupLightsView(Z),xe===!0&&D.setGlobalState(L.clippingPlanes,Z),ba(R,se,Z),N.updateMultisampleRenderTarget(Re),N.updateRenderTargetMipmap(Re),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let ft=0,Bt=W.length;ft<Bt;ft++){let wt=W[ft],{object:At,geometry:Qt,material:Xe,group:on}=wt;if(Xe.side===Dn&&At.layers.test(Z.layers)){let vt=Xe.side;Xe.side=fn,Xe.needsUpdate=!0,mu(At,se,Z,Qt,Xe,on),Xe.side=vt,Xe.needsUpdate=!0,We=!0}}We===!0&&(N.updateMultisampleRenderTarget(Re),N.updateRenderTargetMipmap(Re))}L.setRenderTarget(we,Le,Ye),L.setClearColor(oe,Se),dt!==void 0&&(Z.viewport=dt),L.toneMapping=rt}function ba(R,W,se){let Z=W.isScene===!0?W.overrideMaterial:null;for(let Q=0,Re=R.length;Q<Re;Q++){let He=R[Q],{object:we,geometry:Le,group:Ye}=He,rt=He.material;rt.allowOverride===!0&&Z!==null&&(rt=Z),we.layers.test(se.layers)&&mu(we,W,se,Le,rt,Ye)}}function mu(R,W,se,Z,Q,Re){$!==null&&Q.isNodeMaterial&&$.setObject(R,Q),R.onBeforeRender(L,W,se,Z,Q,Re),R.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Q.onBeforeRender(L,W,se,Z,R,Re),Q.transparent===!0&&Q.side===Dn&&Q.forceSinglePass===!1?(Q.side=fn,Q.needsUpdate=!0,L.renderBufferDirect(se,W,Z,Q,R,Re),Q.side=Gi,Q.needsUpdate=!0,L.renderBufferDirect(se,W,Z,Q,R,Re),Q.side=Dn):L.renderBufferDirect(se,W,Z,Q,R,Re),R.onAfterRender(L,W,se,Z,Q,Re)}function gu(R){let W=0;for(let se of R)se.texture!==null&&W++;return W}function ur(R,W,se){W.isScene!==!0&&(W=nt);let Z=Me.get(R),Q=I.state.lights,Re=I.state.shadowsArray,He=Q.state.version,we=E.getParameters(R,Q.state,Re,W,se,I.state.lightProbeGridArray),Le=E.getProgramCacheKey(we),Ye=Z.programs;Z.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?W.environment:null,Z.fog=W.fog;let rt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Z.envMap=u.get(R.envMap||Z.environment,rt),Z.envMapRotation=Z.environment!==null&&R.envMap===null?W.environmentRotation:R.envMapRotation,Ye===void 0&&(R.addEventListener("dispose",Ge),Ye=new Map,Z.programs=Ye,Z.programVariants=new Map);let dt=Ye.get(Le);if(dt!==void 0){if(Z.currentProgram===dt&&Z.lightsStateVersion===He)return xu(R,we),dt}else we.uniforms=E.getUniforms(R),$!==null&&R.isNodeMaterial&&$.build(R,se,we),R.onBeforeCompile(we,L),dt=E.acquireProgram(we,Le),Ye.set(Le,dt),Z.uniforms=we.uniforms;let We=Z.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(We.clippingPlanes=D.uniform),xu(R,we),Z.needsLights=jp(R),Z.lightsStateVersion=He,Z.needsLights&&(We.ambientLightColor.value=Q.state.ambient,We.lightProbe.value=Q.state.probe,We.sunLights.value=Q.state.sun,We.sunLightShadows.value=Q.state.sunShadow,We.directionalLights.value=Q.state.directional,We.directionalLightShadows.value=Q.state.directionalShadow,We.spotLights.value=Q.state.spot,We.spotLightShadows.value=Q.state.spotShadow,We.rectAreaLights.value=Q.state.rectArea,We.ltc_1.value=Q.state.rectAreaLTC1,We.ltc_2.value=Q.state.rectAreaLTC2,We.pointLights.value=Q.state.point,We.pointLightShadows.value=Q.state.pointShadow,We.hemisphereLights.value=Q.state.hemi,We.sunShadowMatrix.value=Q.state.sunShadowMatrix,We.sunShadowCascade.value=Q.state.sunShadowCascade,We.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,We.spotLightMatrix.value=Q.state.spotLightMatrix,We.spotLightMap.value=Q.state.spotLightMap,We.pointShadowMatrix.value=Q.state.pointShadowMatrix),Z.numLightProbeGrids=gu(I.state.lightProbeGridArray),Z.currentProgram=dt,Z.uniformsList=null,dt}function Xp(R,W,se,Z,Q){let Re=Me.get(R),He=Re.currentProgram.id+","+Z+","+Q,we=Re.programVariants.get(He);return we===void 0?(we=ur(R,W,se),Re.programVariants.set(He,we)):(Re.currentProgram=we,Re.uniformsList=null,Re.outputColorSpace=Z,Re.toneMapping=Q),we}function _u(R){if(R.uniformsList===null){let W=R.currentProgram.getUniforms();R.uniformsList=tr.seqWithValue(W.seq,R.uniforms)}return R.uniformsList}function xu(R,W){let se=Me.get(R);se.outputColorSpace=W.outputColorSpace,se.batching=W.batching,se.batchingColor=W.batchingColor,se.instancing=W.instancing,se.instancingColor=W.instancingColor,se.instancingMorph=W.instancingMorph,se.skinning=W.skinning,se.morphTargets=W.morphTargets,se.morphNormals=W.morphNormals,se.morphColors=W.morphColors,se.morphTargetsCount=W.morphTargetsCount,se.numClippingPlanes=W.numClippingPlanes,se.numIntersection=W.numClipIntersection,se.vertexAlphas=W.vertexAlphas,se.vertexTangents=W.vertexTangents,se.toneMapping=W.toneMapping}function qp(R,W,se,Z,Q){W.isScene!==!0&&(W=nt),N.resetTextureUnits();let Re=W.fog,He=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?W.environment:null,we=de===null?L.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:pt.workingColorSpace,Le=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Ye=u.get(Z.envMap||He,Le),rt=Z.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,dt=!!se.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),We=!!se.morphAttributes.position,ft=!!se.morphAttributes.normal,Bt=!!se.morphAttributes.color,wt=ni;Z.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(wt=L.toneMapping);let At=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,Qt=At!==void 0?At.length:0,Xe=Me.get(Z),on=I.state.lights;if(xe===!0&&(Ie===!0||R!==ae)){let Lt=R===ae&&Z.id===ne;D.setState(Z,R,Lt)}let vt=!1,Xi=!1;Z.version===Xe.__version?Xe.needsLights&&Xe.lightsStateVersion!==on.state.version||Q.isBatchedMesh&&Xe.batching===!1||!Q.isBatchedMesh&&Xe.batching===!0||Q.isBatchedMesh&&Xe.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Xe.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Xe.instancing===!1||!Q.isInstancedMesh&&Xe.instancing===!0||Q.isSkinnedMesh&&Xe.skinning===!1||!Q.isSkinnedMesh&&Xe.skinning===!0||Q.isInstancedMesh&&Xe.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Xe.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Xe.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Xe.instancingMorph===!1&&Q.morphTexture!==null||Xe.envMap!==Ye||Z.fog===!0&&Xe.fog!==Re||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==D.numPlanes||Xe.numIntersection!==D.numIntersection)||Xe.vertexAlphas!==rt||Xe.vertexTangents!==dt||Xe.morphTargets!==We||Xe.morphNormals!==ft||Xe.morphColors!==Bt||Xe.morphTargetsCount!==Qt||Xe.numLightProbeGrids!==gu(I.state.lightProbeGridArray)?vt=!0:(Xe.outputColorSpace!==we||Xe.toneMapping!==wt)&&(Xi=!0):(vt=!0,Xe.__version=Z.version);let en=Xe.currentProgram;(vt===!0||Xi===!0)&&(en=Xi===!0?Xp(Z,W,Q,we,wt):ur(Z,W,Q),$&&Z.isNodeMaterial&&$.onUpdateProgram(Z,en,Xe));let Ea=!1,Ei=!1,qi=!1,xt=en.getUniforms(),jt=Xe.uniforms;if(me.useProgram(en.program)&&(Ea=!0,Ei=!0,qi=!0),Z.id!==ne&&(ne=Z.id,Ei=!0),Ea||ae!==R){me.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),xt.setValue(B,"projectionMatrix",R.projectionMatrix),xt.setValue(B,"viewMatrix",R.matrixWorldInverse);let Xt=xt.map.cameraPosition;Xt!==void 0&&Xt.setValue(B,Je.setFromMatrixPosition(R.matrixWorld)),ke.logarithmicDepthBuffer&&xt.setValue(B,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&xt.setValue(B,"isOrthographic",R.isOrthographicCamera===!0),ae!==R&&(ae=R,Ei=!0,qi=!0)}if(Xe.needsLights&&(on.state.sunShadowMap.length>0&&xt.setValue(B,"sunShadowMap",on.state.sunShadowMap,N),on.state.directionalShadowMap.length>0&&xt.setValue(B,"directionalShadowMap",on.state.directionalShadowMap,N),on.state.spotShadowMap.length>0&&xt.setValue(B,"spotShadowMap",on.state.spotShadowMap,N),on.state.pointShadowMap.length>0&&xt.setValue(B,"pointShadowMap",on.state.pointShadowMap,N)),Q.isSkinnedMesh){xt.setOptional(B,Q,"bindMatrix"),xt.setOptional(B,Q,"bindMatrixInverse");let Lt=Q.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),xt.setValue(B,"boneTexture",Lt.boneTexture,N))}Q.isBatchedMesh&&(xt.setOptional(B,Q,"batchingTexture"),xt.setValue(B,"batchingTexture",Q._matricesTexture,N),xt.setOptional(B,Q,"batchingIdTexture"),xt.setValue(B,"batchingIdTexture",Q._indirectTexture,N),xt.setOptional(B,Q,"batchingColorTexture"),Q._colorsTexture!==null&&xt.setValue(B,"batchingColorTexture",Q._colorsTexture,N));let Fn=se.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&V.update(Q,se,en),(Ei||Xe.receiveShadow!==Q.receiveShadow)&&(Xe.receiveShadow=Q.receiveShadow,xt.setValue(B,"receiveShadow",Q.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&W.environment!==null&&(jt.envMapIntensity.value=W.environmentIntensity),jt.dfgLUT!==void 0&&(jt.dfgLUT.value=Tv()),Ei){if(xt.setValue(B,"toneMappingExposure",L.toneMappingExposure),Xe.needsLights&&Yp(jt,qi),Re&&Z.fog===!0&&k.refreshFogUniforms(jt,Re),k.refreshMaterialUniforms(jt,Z,_e,$e,I.state.transmissionRenderTarget[R.id]),Xe.needsLights&&Xe.numLightProbeGrids>0){let Lt=w,Xt=0;for(let ai of I.state.lightProbeGridArray)ai.texture!==null&&(Lt.textures[Xt]=ai.texture,Lt.min[Xt]=ai.boundingBox.min,Lt.max[Xt]=ai.boundingBox.max,Lt.resolution[Xt]=ai.resolution,Xt++);for(let ai in Lt)Lt[ai].length=Xt;jt.probesSH.value=Lt.textures,jt.probesMin.value=Lt.min,jt.probesMax.value=Lt.max,jt.probesResolution.value=Lt.resolution}tr.upload(B,_u(Xe),jt,N)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(tr.upload(B,_u(Xe),jt,N),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&xt.setValue(B,"center",Q.center),xt.setValue(B,"modelViewMatrix",Q.modelViewMatrix),xt.setValue(B,"normalMatrix",Q.normalMatrix),xt.setValue(B,"modelMatrix",Q.matrixWorld),Z.uniformsGroups!==void 0){let Lt=Z.uniformsGroups;for(let Xt=0,ai=Lt.length;Xt<ai;Xt++){let vu=Lt[Xt];ge.update(vu,en),ge.bind(vu,en)}}return en}function Yp(R,W){R.ambientLightColor.needsUpdate=W,R.lightProbe.needsUpdate=W,R.sunLights.needsUpdate=W,R.sunLightShadows.needsUpdate=W,R.directionalLights.needsUpdate=W,R.directionalLightShadows.needsUpdate=W,R.pointLights.needsUpdate=W,R.pointLightShadows.needsUpdate=W,R.spotLights.needsUpdate=W,R.spotLightShadows.needsUpdate=W,R.rectAreaLights.needsUpdate=W,R.hemisphereLights.needsUpdate=W}function jp(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return de},this.setRenderTargetTextures=function(R,W,se){let Z=Me.get(R);Z.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Me.get(R.texture).__webglTexture=W,Me.get(R.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:se,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,W){let se=Me.get(R);se.__webglFramebuffer=W,se.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(R,W=0,se=0){de=R,K=W,j=se;let Z=null,Q=!1,Re=!1;if(R){let we=Me.get(R);if(we.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(B.FRAMEBUFFER,we.__webglFramebuffer),ue.copy(R.viewport),Ce.copy(R.scissor),Oe=R.scissorTest,me.viewport(ue),me.scissor(Ce),me.setScissorTest(Oe),ne=-1;return}else if(we.__webglFramebuffer===void 0)N.setupRenderTarget(R);else if(we.__hasExternalTextures)N.rebindTextures(R,Me.get(R.texture).__webglTexture,Me.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let rt=R.depthTexture;if(we.__boundDepthTexture!==rt){if(rt!==null&&Me.has(rt)&&(R.width!==rt.image.width||R.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(R)}}let Le=R.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(Re=!0);let Ye=Me.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ye[W])?Z=Ye[W][se]:Z=Ye[W],Q=!0):R.samples>0&&N.useMultisampledRTT(R)===!1?Z=Me.get(R).__webglMultisampledFramebuffer:Array.isArray(Ye)?Z=Ye[se]:Z=Ye,ue.copy(R.viewport),Ce.copy(R.scissor),Oe=R.scissorTest}else ue.copy(Be).multiplyScalar(_e).floor(),Ce.copy(qe).multiplyScalar(_e).floor(),Oe=et;if(se!==0&&(Z=J),me.bindFramebuffer(B.FRAMEBUFFER,Z)&&me.drawBuffers(R,Z),me.viewport(ue),me.scissor(Ce),me.setScissorTest(Oe),Q){let we=Me.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+W,we.__webglTexture,se)}else if(Re){let we=W;for(let Le=0;Le<R.textures.length;Le++){let Ye=Me.get(R.textures[Le]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Le,Ye.__webglTexture,se,we)}}else if(R!==null&&se!==0){let we=Me.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,we.__webglTexture,se)}ne=-1};function yu(R){let W=Me.get(R);return(W.__readFormat!==R.format||W.__readType!==R.type)&&(W.__readFormat=R.format,W.__readType=R.type,W.__formatReadable=ke.textureFormatReadable(R.format),W.__typeReadable=ke.textureTypeReadable(R.type)),W}this.readRenderTargetPixels=function(R,W,se,Z,Q,Re,He,we=0){if(!(R&&R.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=Me.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&He!==void 0&&(Le=Le[He],Array.isArray(Le)&&(Le=Le[0])),Le){me.bindFramebuffer(B.FRAMEBUFFER,Le);try{let Ye=R.textures[we],rt=Ye.format,dt=Ye.type;R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+we);let We=yu(Ye);if(We.__formatReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(We.__typeReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=R.width-Z&&se>=0&&se<=R.height-Q&&B.readPixels(W,se,Z,Q,te.convert(rt),te.convert(dt),Re)}finally{let Ye=de!==null?Me.get(de).__webglFramebuffer:null;me.bindFramebuffer(B.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(R,W,se,Z,Q,Re,He,we=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=Me.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&He!==void 0&&(Le=Le[He],Array.isArray(Le)&&(Le=Le[0])),Le)if(W>=0&&W<=R.width-Z&&se>=0&&se<=R.height-Q){me.bindFramebuffer(B.FRAMEBUFFER,Le);let Ye=R.textures[we],rt=Ye.format,dt=Ye.type;R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+we);let We=yu(Ye);if(We.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(We.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ft=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ft),B.bufferData(B.PIXEL_PACK_BUFFER,Re.byteLength,B.STREAM_READ),B.readPixels(W,se,Z,Q,te.convert(rt),te.convert(dt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let Bt=de!==null?Me.get(de).__webglFramebuffer:null;me.bindFramebuffer(B.FRAMEBUFFER,Bt);let wt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await lf(B,wt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ft),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Re),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(ft),B.deleteSync(wt),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,W=null,se=0){let Z=Math.pow(2,-se),Q=Math.floor(R.image.width*Z),Re=Math.floor(R.image.height*Z),He=W!==null?W.x:0,we=W!==null?W.y:0;N.setTexture2D(R,0),B.copyTexSubImage2D(B.TEXTURE_2D,se,0,0,He,we,Q,Re),me.unbindTexture()},this.copyTextureToTexture=function(R,W,se=null,Z=null,Q=0,Re=0){let He,we,Le,Ye,rt,dt,We,ft,Bt,wt=R.isCompressedTexture?R.mipmaps[Re]:R.image;if(se!==null)He=se.max.x-se.min.x,we=se.max.y-se.min.y,Le=se.isBox3?se.max.z-se.min.z:1,Ye=se.min.x,rt=se.min.y,dt=se.isBox3?se.min.z:0;else{let xt=Math.pow(2,-Q);He=Math.floor(wt.width*xt),we=Math.floor(wt.height*xt),R.isDataArrayTexture?Le=wt.depth:R.isData3DTexture?Le=Math.floor(wt.depth*xt):Le=1,Ye=0,rt=0,dt=0}Z!==null?(We=Z.x,ft=Z.y,Bt=Z.z):(We=0,ft=0,Bt=0);let At=te.convert(W.format),Qt=te.convert(W.type),Xe;W.isData3DTexture?(N.setTexture3D(W,0),Xe=B.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(N.setTexture2DArray(W,0),Xe=B.TEXTURE_2D_ARRAY):(N.setTexture2D(W,0),Xe=B.TEXTURE_2D),me.activeTexture(B.TEXTURE0),me.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,W.flipY),me.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),me.pixelStorei(B.UNPACK_ALIGNMENT,W.unpackAlignment);let on=me.getParameter(B.UNPACK_ROW_LENGTH),vt=me.getParameter(B.UNPACK_IMAGE_HEIGHT),Xi=me.getParameter(B.UNPACK_SKIP_PIXELS),en=me.getParameter(B.UNPACK_SKIP_ROWS),Ea=me.getParameter(B.UNPACK_SKIP_IMAGES);me.pixelStorei(B.UNPACK_ROW_LENGTH,wt.width),me.pixelStorei(B.UNPACK_IMAGE_HEIGHT,wt.height),me.pixelStorei(B.UNPACK_SKIP_PIXELS,Ye),me.pixelStorei(B.UNPACK_SKIP_ROWS,rt),me.pixelStorei(B.UNPACK_SKIP_IMAGES,dt);let Ei=R.isDataArrayTexture||R.isData3DTexture,qi=W.isDataArrayTexture||W.isData3DTexture;if(R.isDepthTexture){let xt=Me.get(R),jt=Me.get(W),Fn=Me.get(xt.__renderTarget),Lt=Me.get(jt.__renderTarget);me.bindFramebuffer(B.READ_FRAMEBUFFER,Fn.__webglFramebuffer),me.bindFramebuffer(B.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Xt=0;Xt<Le;Xt++)Ei&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Me.get(R).__webglTexture,Q,dt+Xt),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Me.get(W).__webglTexture,Re,Bt+Xt)),B.blitFramebuffer(Ye,rt,Ye+He,rt+we,We,ft,We+He,ft+we,B.DEPTH_BUFFER_BIT,B.NEAREST);me.bindFramebuffer(B.READ_FRAMEBUFFER,null),me.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Q!==0||R.isRenderTargetTexture||Me.has(R)){let xt=Me.get(R),jt=Me.get(W);me.bindFramebuffer(B.READ_FRAMEBUFFER,z),me.bindFramebuffer(B.DRAW_FRAMEBUFFER,Y);for(let Fn=0;Fn<Le;Fn++)Ei?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,xt.__webglTexture,Q,dt+Fn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,xt.__webglTexture,Q),qi?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,jt.__webglTexture,Re,Bt+Fn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,jt.__webglTexture,Re),Q!==0?B.blitFramebuffer(Ye,rt,Ye+He,rt+we,We,ft,We+He,ft+we,B.COLOR_BUFFER_BIT,B.NEAREST):qi?B.copyTexSubImage3D(Xe,Re,We,ft,Bt+Fn,Ye,rt,He,we):B.copyTexSubImage2D(Xe,Re,We,ft,Ye,rt,He,we);me.bindFramebuffer(B.READ_FRAMEBUFFER,null),me.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else qi?R.isDataTexture||R.isData3DTexture?B.texSubImage3D(Xe,Re,We,ft,Bt,He,we,Le,At,Qt,wt.data):W.isCompressedArrayTexture?B.compressedTexSubImage3D(Xe,Re,We,ft,Bt,He,we,Le,At,wt.data):B.texSubImage3D(Xe,Re,We,ft,Bt,He,we,Le,At,Qt,wt):R.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Re,We,ft,He,we,At,Qt,wt.data):R.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Re,We,ft,wt.width,wt.height,At,wt.data):B.texSubImage2D(B.TEXTURE_2D,Re,We,ft,He,we,At,Qt,wt);me.pixelStorei(B.UNPACK_ROW_LENGTH,on),me.pixelStorei(B.UNPACK_IMAGE_HEIGHT,vt),me.pixelStorei(B.UNPACK_SKIP_PIXELS,Xi),me.pixelStorei(B.UNPACK_SKIP_ROWS,en),me.pixelStorei(B.UNPACK_SKIP_IMAGES,Ea),Re===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&B.generateMipmap(Xe),me.unbindTexture()},this.initRenderTarget=function(R){Me.get(R).__webglFramebuffer===void 0&&N.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?N.setTextureCube(R,0):R.isData3DTexture?N.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?N.setTexture2DArray(R,0):N.setTexture2D(R,0),me.unbindTexture()},this.resetState=function(){K=0,j=0,de=null,me.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}};var Kf={type:"change"},eu={type:"start"},ep={type:"end"},$l=new Di,Qf=new cn,wv=Math.cos(70*ua.DEG2RAD),Wt=new X,yn=2*Math.PI,Mt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Qh=1e-6,Wl=class extends na{constructor(e,t=null){super(e,t),this.state=Mt.NONE,this.target=new X,this.cursor=new X,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ki.ROTATE,MIDDLE:ki.DOLLY,RIGHT:ki.PAN},this.touches={ONE:Vi.ROTATE,TWO:Vi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new X,this._lastQuaternion=new wn,this._lastTargetPosition=new X,this._quat=new wn().setFromUnitVectors(e.up,new X(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Zs,this._sphericalDelta=new Zs,this._scale=1,this._panOffset=new X,this._rotateStart=new ye,this._rotateEnd=new ye,this._rotateDelta=new ye,this._panStart=new ye,this._panEnd=new ye,this._panDelta=new ye,this._dollyStart=new ye,this._dollyEnd=new ye,this._dollyDelta=new ye,this._dollyDirection=new X,this._mouse=new ye,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Cv.bind(this),this._onPointerDown=Rv.bind(this),this._onPointerUp=Iv.bind(this),this._onContextMenu=Fv.bind(this),this._onMouseWheel=Nv.bind(this),this._onKeyDown=Dv.bind(this),this._onTouchStart=Ov.bind(this),this._onTouchMove=Uv.bind(this),this._onMouseDown=Pv.bind(this),this._onMouseMove=Lv.bind(this),this._interceptControlDown=Bv.bind(this),this._interceptControlUp=zv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Mt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Kf),this.update(),this.state=Mt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Wt.copy(t).sub(this.target),Wt.applyQuaternion(this._quat),this._spherical.setFromVector3(Wt),this.autoRotate&&this.state===Mt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=yn:i>Math.PI&&(i-=yn),s<-Math.PI?s+=yn:s>Math.PI&&(s-=yn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Wt.setFromSpherical(this._spherical),Wt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Wt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Wt.length();a=this._clampDistance(o*this._scale);let c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let o=new X(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new X(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=Wt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):($l.origin.copy(this.object.position),$l.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot($l.direction))<wv?this.object.lookAt(this.target):(Qf.setFromNormalAndCoplanarPoint(this.object.up,this.target),$l.intersectPlane(Qf,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Qh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Qh||this._lastTargetPosition.distanceToSquared(this.target)>Qh?(this.dispatchEvent(Kf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?yn/60*this.autoRotateSpeed*e:yn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Wt.setFromMatrixColumn(t,0),Wt.multiplyScalar(-e),this._panOffset.add(Wt)}_panUp(e,t){this.screenSpacePanning===!0?Wt.setFromMatrixColumn(t,1):(Wt.setFromMatrixColumn(t,0),Wt.crossVectors(this.object.up,Wt)),Wt.multiplyScalar(e),this._panOffset.add(Wt)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Wt.copy(s).sub(this.target);let r=Wt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(yn*this._rotateDelta.x/t.clientHeight),this._rotateUp(yn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(yn*this._rotateDelta.x/t.clientHeight),this._rotateUp(yn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ye,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function Rv(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Cv(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Iv(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ep),this.state=Mt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Pv(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ki.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Mt.DOLLY;break;case ki.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Mt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Mt.ROTATE}break;case ki.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Mt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Mt.PAN}break;default:this.state=Mt.NONE}this.state!==Mt.NONE&&this.dispatchEvent(eu)}function Lv(n){switch(this.state){case Mt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Mt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Mt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Nv(n){this.enabled===!1||this.enableZoom===!1||this.state!==Mt.NONE||(n.preventDefault(),this.dispatchEvent(eu),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(ep))}function Dv(n){this.enabled!==!1&&this._handleKeyDown(n)}function Ov(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Vi.ROTATE:if(this.enableRotate===!1){this.state=Mt.NONE;break}this._handleTouchStartRotate(n),this.state=Mt.TOUCH_ROTATE;break;case Vi.PAN:if(this.enablePan===!1){this.state=Mt.NONE;break}this._handleTouchStartPan(n),this.state=Mt.TOUCH_PAN;break;default:this.state=Mt.NONE}break;case 2:switch(this.touches.TWO){case Vi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Mt.TOUCH_DOLLY_PAN;break;case Vi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Mt.TOUCH_DOLLY_ROTATE;break;default:this.state=Mt.NONE}break;default:this.state=Mt.NONE}this.state!==Mt.NONE&&this.dispatchEvent(eu)}function Uv(n){switch(this._trackPointer(n),this.state){case Mt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Mt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Mt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Mt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Mt.NONE}}function Fv(n){this.enabled!==!1&&n.preventDefault()}function Bv(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function zv(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Xl=class extends Gt{constructor(e=document.createElement("div")){super(),this.isCSS2DObject=!0,this.element=e,this.element.style.position="absolute",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.center=new ye(.5,.5),this.rotation2D=0,this.addEventListener("removed",function(){this.traverse(function(t){t.element&&t.element instanceof t.element.ownerDocument.defaultView.Element&&t.element.parentNode!==null&&t.element.remove()})})}copy(e,t){return super.copy(e,t),this.element=e.element.cloneNode(!0),this.center=e.center,this.rotation2D=e.rotation2D,this}},ir=new X,tp=new Et,np=new Et,ip=new X,sp=new X,ql=class{constructor(e={}){let t=this,i,s,r,a,o={objects:new WeakMap},c=e.element!==void 0?e.element:document.createElement("div");c.style.overflow="hidden",this.domElement=c,this.sortObjects=!0,this.getSize=function(){return{width:i,height:s}},this.render=function(x,S){x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),S.parent===null&&S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),tp.copy(S.matrixWorldInverse),np.multiplyMatrices(S.projectionMatrix,tp),d(x,x,S),this.sortObjects&&m(x)},this.setSize=function(x,S){i=x,s=S,r=i/2,a=s/2,c.style.width=x+"px",c.style.height=S+"px"};function l(x){x.isCSS2DObject&&(x.element.style.display="none");for(let S=0,_=x.children.length;S<_;S++)l(x.children[S])}function d(x,S,_){if(x.visible===!1){l(x);return}if(x.isCSS2DObject){ir.setFromMatrixPosition(x.matrixWorld),ir.applyMatrix4(np);let g=ir.z>=-1&&ir.z<=1&&x.layers.test(_.layers)===!0,M=x.element;if(M.style.display=g===!0?"":"none",g===!0){x.onBeforeRender(t,S,_);let w=100*x.center.x,P=100*x.center.y;M.style.transformOrigin=`${w}% ${P}%`;let I=-x.rotation2D,y=ir.x*r+r,b=-ir.y*a+a;M.style.transform=`translate(${-w}%, ${-P}%) translate(${y}px, ${b}px) rotate(${I}rad)`,M.parentNode!==c&&c.appendChild(M),x.onAfterRender(t,S,_)}let C={distanceToCameraSquared:p(_,x)};o.objects.set(x,C)}for(let g=0,M=x.children.length;g<M;g++)d(x.children[g],S,_)}function p(x,S){return ip.setFromMatrixPosition(x.matrixWorld),sp.setFromMatrixPosition(S.matrixWorld),ip.distanceToSquared(sp)}function f(x){let S=[];return x.traverseVisible(function(_){_.isCSS2DObject&&S.push(_)}),S}function m(x){let S=f(x).sort(function(g,M){if(g.renderOrder!==M.renderOrder)return M.renderOrder-g.renderOrder;let C=o.objects.get(g).distanceToCameraSquared,w=o.objects.get(M).distanceToCameraSquared;return C-w}),_=S.length;for(let g=0,M=S.length;g<M;g++)S[g].element.style.zIndex=_-g}}};var tu={on:!1,zona:"C",entorno:"IV",altura:10,sistema:"CONF-39-A",eje:60},bi={alto:[300,4e3],altura:[1,200]},ap={I:"I \xB7 borde del mar o de un lago",II:"II \xB7 terreno rural llano sin obst\xE1culos",III:"III \xB7 zona rural con algunos obst\xE1culos",IV:"IV \xB7 zona urbana, industrial o forestal",V:"V \xB7 centro de ciudad con edificios en altura"};function fs(){let n=globalThis.AISLANTECH_VIENTO;if(!n||!n.SISTEMAS)throw new Error("Falta datos/persianas-viento.js");return n}function op(n,e,t=fs()){let i=t.CTE_PARAMS[e];if(!i)return 1;let s=i.k*Math.log(Math.max(n,i.Z)/i.L);return Math.max(s*(s+7*i.k),1)}var kv=(n,e,t,i=fs())=>.5*1.25*n*n*op(e,t,i)*i.CP_PERSIANA;function Vv(n,e=fs()){for(let[t,i]of e.CLASES)if(n>=i)return t;return null}function Gv(n,e,t){let i=n.viento,s=Object.keys(i).map(Number).sort((d,p)=>d-p),r=d=>i[d][t]||0;if(s.length===1)return{ancho:r(s[0]),fuera:e>s[0]};let a=s[0],o=s[s.length-1],c=r(a),l=r(o);return e<=a?{ancho:c,fuera:!1}:e>o?{ancho:null,fuera:!0}:{ancho:c+(l-c)*(e-a)/(o-a),fuera:!1}}var Yl=(n,e,t)=>Math.sqrt(t*t+e*n);function lp(n,e=fs()){let t=e.SISTEMAS[n];return t?{nombre:n,alto:t.cobertura,espesor:t.k*Math.PI/4,k:t.k}:null}var ps=n=>Number.isFinite(n)&&n>=bi.alto[0]&&n<=bi.alto[1];function rp(n,e,t,i,s,r,a,o){let c=Yl(s,n.k,t),l={sistema:e,eje:t,ancho:i,alto:s,D:c,camara:r,cabe:c<=r};if(a.on){let d=o.VB_ZONA[a.zona],p=kv(d,a.altura,a.entorno,o),f=Vv(p,o),m=f||"V2",{ancho:x,fuera:S}=Gv(n,s,m);l.viento={zona:a.zona,vb:d,entorno:a.entorno,altura:a.altura,ce:op(a.altura,a.entorno,o),pa:p,clase:f,claseCalc:m,anchoMax:x,fuera:S,panos:S?null:Math.ceil(i/x)}}return l.estado=l.cabe?l.viento?l.viento.fuera?"consultar":l.viento.panos>1?"panos":"ok":"ok":"no-cabe",l}function cp({ancho:n,alto:e},t,i,s=fs()){let r=s.SISTEMAS[i.sistema];if(!r||!ps(e)||!(n>0)||!(t>0))return null;let a=rp(r,i.sistema,i.eje,n,e,t,i,s);if(a.estado!=="ok")for(let o of[i.eje,...s.EJES.filter(c=>c!==i.eje)]){let c=Object.entries(s.SISTEMAS).map(([l,d])=>rp(d,l,o,n,e,t,i,s)).filter(l=>l.estado==="ok");if(c.length){c.sort((l,d)=>l.D-d.D||l.sistema.localeCompare(d.sistema)),a.alternativa={sistema:c[0].sistema,eje:o,D:c[0].D};break}}return a}var hp={on:!0,alto:1200,cierre:.5};function jl(n){let e=lp(n.sistema)||{nombre:"lama",alto:39,espesor:10*Math.PI/4,k:10},t=n.eje||60;return{D:Yl(n.alto*(1-n.cierre),e.k,t),Dmax:Yl(n.alto,e.k,t),lama:e}}var je={WebGLRenderer:Vl,Scene:Rr,PerspectiveCamera:hn,HemisphereLight:Jr,DirectionalLight:ea,Group:pi,MeshStandardMaterial:Yr,MeshBasicMaterial:Ws,LineBasicMaterial:Xs,DoubleSide:Dn,Raycaster:ta,Vector2:ye,Vector3:X,Shape:rs,Path:ss,ExtrudeGeometry:Wr,ShapeGeometry:qr,Mesh:Nn,LineSegments:Pr,EdgesGeometry:Fr,BoxGeometry:Ui,BufferGeometry:dn,Line:is,LineLoop:Lr,Box3:ei,MathUtils:ua,Plane:cn,Color:ct,CylinderGeometry:Ur},up={EPS:{color:15001578,roughness:.92,metalness:0},OSB:{color:13214247,roughness:.8,metalness:0},ACERO:{color:11121597,roughness:.35,metalness:.6},ACUSTICA:{color:6111287,roughness:.7,metalness:0},NEOPOR:{color:10988980,roughness:.95,metalness:0},PYL:{color:16777215,roughness:.95,metalness:0,transparent:!0,opacity:.55},MURO:{color:11902854,roughness:1,metalness:0,transparent:!0,opacity:.3,depthWrite:!1},FORJADO:{color:10133670,roughness:1,metalness:0,transparent:!0,opacity:.28,depthWrite:!1},MARCO:{color:5988712,roughness:.5,metalness:.2},VIDRIO:{color:10474479,roughness:.05,metalness:0,transparent:!0,opacity:.28,depthWrite:!1},LAMA:{color:14014941,roughness:.5,metalness:.25},LAMA_KO:{color:15037299,roughness:.5,metalness:.1},GUIA:{color:9080983,roughness:.4,metalness:.5}},Hv={EPS:"EPS",OSB:"Tablero OSB",ACERO:"Acero galvanizado 0,5 mm",ACUSTICA:"L\xE1mina ac\xFAstica de alta densidad",NEOPOR:"EPS grafitado (recrecido)",PYL:"Placa de yeso laminado (obra, solo c\xE1lculo)",MURO:"Muro (referencia, solo 3D)",FORJADO:"Forjado (referencia, solo 3D)",MARCO:"Carpinter\xEDa",VIDRIO:"Vidrio",LAMA:"Persiana",LAMA_KO:"Persiana",GUIA:"Gu\xEDa"},Zl=class{constructor(e,t){this.el=e,this.tip=t,this.renderer=new je.WebGLRenderer({antialias:!0,preserveDrawingBuffer:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setClearColor(16251130),this.renderer.localClippingEnabled=!0,this.plano=new je.Plane(new je.Vector3(0,0,1),0),e.appendChild(this.renderer.domElement),this.etq=new ql,this.etq.domElement.className="etiquetas3d",e.appendChild(this.etq.domElement),this.scene=new je.Scene,this.camera=new je.PerspectiveCamera(32,1,1,1e5),this.controls=new Wl(this.camera,this.etq.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.12,this.scene.add(new je.HemisphereLight(16777215,9080726,1.6));let i=new je.DirectionalLight(16777215,1.6);i.position.set(-1500,2500,1800),this.scene.add(i);let s=new je.DirectionalLight(16777215,.5);s.position.set(1500,800,-2e3),this.scene.add(s),this.grupo=new je.Group,this.scene.add(this.grupo),this.mats=Object.fromEntries(Object.entries(up).map(([a,o])=>[a,new je.MeshStandardMaterial({...o,side:je.DoubleSide,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})])),this.matArista=new je.LineBasicMaterial({color:4079166,transparent:!0,opacity:.55}),this.matCorteBorde=new je.LineBasicMaterial({color:1118481}),this.matsCorte=Object.fromEntries(Object.entries(up).map(([a,o])=>[a,new je.MeshBasicMaterial({color:new je.Color(o.color).multiplyScalar(a==="EPS"||a==="NEOPOR"?.86:.9),side:je.DoubleSide,transparent:!!o.transparent,opacity:o.opacity??1})])),this.matCota=new je.LineBasicMaterial({color:1668818}),this.ray=new je.Raycaster,this.ptr=new je.Vector2,this.etq.domElement.addEventListener("pointermove",a=>this.hover(a)),this.etq.domElement.addEventListener("pointerleave",()=>{this.tip&&(this.tip.style.display="none")}),new ResizeObserver(()=>this.redimensionar()).observe(e),this.redimensionar();let r=()=>{this.controls.update(),this.renderer.render(this.scene,this.camera),this.etq.render(this.scene,this.camera),this._raf=requestAnimationFrame(r)};r()}redimensionar(){let e=this.el.clientWidth,t=this.el.clientHeight||400;this.renderer.setSize(e,t),this.etq.setSize(e,t),this.camera.aspect=e/t,this.camera.updateProjectionMatrix()}limpiar(){this.grupo.traverse(e=>{e.geometry&&e.geometry.dispose(),e.element&&e.element.remove()}),this.grupo.clear()}extruir(e,t,i,s,r){let a=bn(e,.6),o=new je.Shape(a.map(([d,p])=>new je.Vector2(d,p))),c=new je.ExtrudeGeometry(o,{depth:i-t,bevelEnabled:!1,curveSegments:1});c.translate(0,0,t);let l=new je.Mesh(c,this.mats[s]);return l.userData={info:r,mat:s,cajon:!0},this.grupo.add(l),["MURO","FORJADO","PYL"].includes(s)||this.grupo.add(new je.LineSegments(new je.EdgesGeometry(c,25),this.matArista)),l}caraCorte(e,t,i,s,r=[]){let a=bn(e,.4).map(([p,f])=>new je.Vector2(p,f)),o=new je.Shape(a),c=new je.ShapeGeometry(o);c.translate(0,0,t);let l=new je.Mesh(c,this.matsCorte[i]);l.userData={info:"Secci\xF3n \xB7 "+s,mat:i},this.grupo.add(l);let d=new je.BufferGeometry().setFromPoints(a.map(p=>new je.Vector3(p.x,p.y,t-.2)));this.grupo.add(new je.LineLoop(d,this.matCorteBorde));for(let p of r){let f=new je.BufferGeometry().setFromPoints(bn(p,.4).map(([m,x])=>new je.Vector3(m,x,t-.2)));this.grupo.add(new je.LineLoop(f,this.matCorteBorde))}}caja(e,t,i,s,r,a,o,c){let l=new je.BoxGeometry(s-e,r-t,a-i);l.translate((e+s)/2,(t+r)/2,(i+a)/2);let d=new je.Mesh(l,this.mats[o]);return d.userData={info:c,mat:o,cajon:o==="PYL"},this.grupo.add(d),d}etiqueta(e,t,i,s,r=""){let a=document.createElement("div");a.className="etq3d "+r,a.textContent=e;let o=new Xl(a);return o.position.set(t,i,s),this.grupo.add(o),o}cota(e,t,i,s=[0,0,0]){let r=new je.BufferGeometry().setFromPoints([new je.Vector3(...e),new je.Vector3(...t)]);this.grupo.add(new je.Line(r,this.matCota));for(let o of[e,t]){let c=new je.BufferGeometry().setFromPoints([new je.Vector3(o[0]-12,o[1],o[2]),new je.Vector3(o[0]+12,o[1],o[2])]);this.grupo.add(new je.Line(c,this.matCota))}let a=e.map((o,c)=>(o+t[c])/2+s[c]);this.etiqueta(i,...a,"cota")}construir(e,t,i){this.limpiar();let s=t.ancho+t.apoyoIzq+t.apoyoDer,r=t.testero,a=-s/2,o=s/2,c=!!i.corte,l=c?Math.min(o-r-1,Math.max(a+r+1,a+s*i.posCorte)):a-1;this.plano.constant=-l,this.zc=c?l:-1/0;let d=c?[this.plano]:[];for(let $ of[...Object.values(this.mats),this.matArista])$.clippingPlanes=d,$.needsUpdate=!0;for(let $ of e.piezas){let J=Ca.includes($.id);this.extruir($.contorno,J?a+r:a,J?o-r:o,$.material,`${$.nombre} \xB7 ${Hv[$.material]}`),c&&this.caraCorte($.contorno,l,$.material,$.nombre,$.islas)}let{lado:p,e:f}=ln,m=e.P,x=`\xC1ngulo de refuerzo ${p} \xD7 ${p} \xB7 Acero galvanizado ${f} mm (arista vertical)`;this.caja(m,0,a,m+f,e.H,a+p,"ACERO",x),this.caja(m-p,0,a-f,m+f,e.H,a,"ACERO",x),this.caja(m,0,o-p,m+f,e.H,o,"ACERO",x),this.caja(m-p,0,o,m+f,e.H,o+f,"ACERO",x),this.extruir(e.testero,a,a+r,"OSB",`Testero izquierdo \xB7 OSB ${r} mm`),this.extruir(e.testero,o-r,o,"OSB",`Testero derecho \xB7 OSB ${r} mm`);let S=e.envolvente||{x0:0,x1:e.P,y1:e.H},_=S.y1,g=i.placa,M=g?g.espesorTotal:0;if(g)for(let $=0;$<g.capas;$++)this.caja(S.x0-($+1)*g.espesor,0,a,S.x0-$*g.espesor,_,o,"PYL",`Placa de yeso ${$+1}/${g.capas}: ${g.espesor} mm ${g.tipo==="acustica"?"ac\xFAstica alta densidad":"est\xE1ndar"} (obra, solo c\xE1lculo)`);this.tPyl=M-S.x0;let C=i.obra||{},w=!!i.muro,P=C.muro>0?C.muro:300,I=C.holgura>=0?C.holgura:20,y=C.canto>0?C.canto:250,b=_+I;if(w){let $=i.ventana,J=$&&$.on?$.alto:320,z=220,Y=-this.tPyl||0,K=Y+P,j=`Muro ${P} mm`;this.caja(Y,-J,a-z,K,0,a+t.apoyoIzq,"MURO",`Jamba izquierda \xB7 ${j}`),this.caja(Y,-J,o-t.apoyoDer,K,0,o+z,"MURO",`Jamba derecha \xB7 ${j}`),this.caja(Y,0,a-z,K,b,a,"MURO",`${j} \xB7 lateral izquierdo`),this.caja(Y,0,o,K,b,o+z,"MURO",`${j} \xB7 lateral derecho`),this.caja(Y-350,b,a-z,K,b+y,o+z,"FORJADO",`Forjado \xB7 canto ${y} mm, a ${I} mm sobre el caj\xF3n`),$&&$.on&&this.caja(Y,-J-150,a-z,K,-J,o+z,"MURO",`Antepecho \xB7 ${j}`)}this.infoVentana=i.ventana&&i.ventana.on?this.ventana(e,t,i.ventana,a,o,r):null;let O=S.x0-30,L=(w?b+y:_)+45;this.cota([O,L,a+t.apoyoIzq],[O,L,o-t.apoyoDer],`Hueco ${t.ancho}`),this.cota([O,L+70,a],[O,L+70,o],`Longitud ${s}`),t.apoyoIzq>0&&this.cota([O,L,a],[O,L,a+t.apoyoIzq],`Apoyo izq. ${t.apoyoIzq}`,[0,28,0]),t.apoyoDer>0&&this.cota([O,L,o-t.apoyoDer],[O,L,o],`Apoyo der. ${t.apoyoDer}`,[0,28,0]);let G=c?(l+o)/2:0;this.etiqueta("INTERIOR",S.x0-40,_/2,G,"lado int"),this.etiqueta("EXTERIOR",S.x1+40,_/2,G,"lado ext"),c&&this.etiqueta(`Secci\xF3n \xB7 \xD8 c\xE1mara ${e.rollo.D} mm`,e.rollo.cx,e.rollo.cy,l-1,"diam"),this.lt=s,this.sec=e,(!this._encuadrado||i.reencuadrar)&&(this.encuadrar(),this._encuadrado=!0)}ventana(e,t,i,s,r,a){let o=i.alto,c=s+t.apoyoIzq,l=r-t.apoyoDer,d=60,p=e.a,f=e.a-Math.min(70,e.a+(this.tPyl||0)),m=(f+p)/2,x=[[f,-d,c,p,0,l,"Carpinter\xEDa \xB7 travesa\xF1o superior"],[f,-o,c,p,-o+d,l,"Carpinter\xEDa \xB7 travesa\xF1o inferior"],[f,-o+d,c,p,-d,c+d,"Carpinter\xEDa \xB7 montante"],[f,-o+d,l-d,p,-d,l,"Carpinter\xEDa \xB7 montante"]],S=l-c>1300,_=(c+l)/2;S&&x.push([f,-o+d,_-40,p,-d,_+40,"Carpinter\xEDa \xB7 montante central"]);for(let[_e,Ne,ut,Be,qe,et,re]of x)this.caja(_e,Ne,ut,Be,qe,et,"MARCO",`${re} (referencia, solo 3D)`).userData.cajon=!0;let g=S?[[c+d,_-40],[_+40,l-d]]:[[c+d,l-d]];for(let[_e,Ne]of g)this.caja(m-12,-o+d,_e,m+12,-d,Ne,"VIDRIO","Acristalamiento (referencia, solo 3D)");let{D:M,lama:C}=jl(i),w=C.espesor,P=e.b-4-11;this.caja(P-11,-o,c,P+11,0,c+30,"GUIA","Gu\xEDa de persiana (referencia)"),this.caja(P-11,-o,l-30,P+11,0,l,"GUIA","Gu\xEDa de persiana (referencia)");let I=o*i.cierre,y=c+12,b=l-12;for(let _e=0;_e>-I+.5;_e-=C.alto){let Ne=Math.max(-I,_e-C.alto+1.5);this.caja(P-w/2,Ne,y,P+w/2,_e,b,"LAMA",`Persiana \xB7 lama ${C.nombre} (referencia)`)}let{cx:O,cy:L,r:G}=e.rollo,$=M/2,J=$<=G,z=r-s-2*a-10,Y=new je.CylinderGeometry(Math.min($,G+15),Math.min($,G+15),z,48);Y.rotateX(Math.PI/2),Y.translate(O,L,(s+r)/2);let K=new je.Mesh(Y,this.mats[J?"LAMA":"LAMA_KO"]);K.userData={info:`Persiana enrollada \xB7 \xD8 estimado ${Math.round(M)} mm${J?"":" \xB7 NO CABE en la c\xE1mara \xD8 "+Math.round(2*G)}`,mat:"LAMA"},this.grupo.add(K);let j=Math.min($,G),de=P-O,ne=-L,ae=Math.hypot(de,ne),ue=Math.atan2(ne,de),Ce=Math.acos(Math.min(1,j/ae)),Oe=[ue+Ce,ue-Ce].map(_e=>[O+j*Math.cos(_e),L+j*Math.sin(_e)]).sort((_e,Ne)=>Ne[0]-_e[0])[0],oe=Math.hypot(Oe[0]-P,Oe[1]),Se=Math.atan2(Oe[1],Oe[0]-P),Ae=new je.BoxGeometry(oe,w,b-y);Ae.rotateZ(Se),Ae.translate((P+Oe[0])/2,Oe[1]/2,(y+b)/2);let $e=new je.Mesh(Ae,this.mats.LAMA);return $e.userData={info:"Persiana \xB7 pa\xF1o hasta el rollo (referencia)",mat:"LAMA"},this.grupo.add($e),{D:M,cabe:J}}encuadrar(){let e=new je.Box3;this.grupo.children.forEach(a=>{a.isMesh&&a.userData.cajon&&e.expandByObject(a)});let t=e.getCenter(new je.Vector3),s=e.getSize(new je.Vector3).length()/2/Math.sin(je.MathUtils.degToRad(this.camera.fov/2))*.78,r=new je.Vector3(-.9,.62,-1.05).normalize();this.camera.position.copy(t).addScaledVector(r,s),this.camera.near=s/100,this.camera.far=s*20,this.camera.updateProjectionMatrix(),this.controls.target.copy(t),this.controls.update()}encuadrarCorte(){if(!this.sec||!Number.isFinite(this.zc))return this.encuadrar();let e=this.sec.envolvente||{x0:0,x1:this.sec.P,y1:this.sec.H},t=new je.Vector3((e.x0+e.x1)/2,e.y1/2,this.zc),i=Math.max(e.x1-e.x0,e.y1)*5.2;this.camera.position.copy(t).addScaledVector(new je.Vector3(-.42,.32,-1).normalize(),i),this.camera.near=i/100,this.camera.far=i*40,this.camera.updateProjectionMatrix(),this.controls.target.copy(t),this.controls.update()}hover(e){if(!this.tip)return;let t=this.etq.domElement.getBoundingClientRect();this.ptr.set((e.clientX-t.left)/t.width*2-1,-((e.clientY-t.top)/t.height)*2+1),this.ray.setFromCamera(this.ptr,this.camera);let i=this.ray.intersectObjects(this.grupo.children.filter(s=>s.isMesh),!1).find(s=>s.point.z>=this.zc-.5);i&&i.object.userData.info?(this.tip.textContent=i.object.userData.info,this.tip.style.display="block",this.tip.style.left=e.clientX+14+"px",this.tip.style.top=e.clientY+12+"px"):this.tip.style.display="none"}captura(){return this.renderer.render(this.scene,this.camera),this.renderer.domElement.toDataURL("image/png")}};var nu=`
// ============================================================================
// AISLANTHERM v2 \xB7 N\xDACLEO DE C\xC1LCULO (sin DOM: se ejecuta en Web Worker y en Node)
// M\xE9todos: ISO 10077-2 (Uf/Usb, cavidades), ISO 13788 / ISO 10211 (fRsi, balance)
// ============================================================================
const AT_VERSION = '2.0.0';
const AT_C = { SIGMA: 5.67e-8, Tm: 283, C1: 0.025, C2: 0.73, C3: 1.14 };

// Valores por defecto de resistencias superficiales (m\xB2K/W)
const AT_RS_U = { ext: 0.04, int: 0.13, intRed: 0.20, vent: 0.13 };     // c\xE1lculo de U (ISO 10077-2)
const AT_RS_FRSI = { ext: 0.04, int: 0.25, intRed: 0.25, vent: 0.13 };  // c\xE1lculo de fRsi (ISO 13788)

// Tipos de contorno
// 1 Exterior (Rse) \xB7 2 Interior medici\xF3n (Rsi) \xB7 3 Adiab\xE1tico \xB7 4 Interior secundario (Rsi, no se mide)
// 5 Interior medici\xF3n reducido (Rsi 0,20) \xB7 6 (interno) cavidad bien ventilada \u2192 ambiente exterior
const AT_INT_TYPES = [2, 4, 5], AT_MEAS_TYPES = [2, 5], AT_EXT_TYPES = [1, 6];

// \u2500\u2500\u2500 \u03BB equivalente de cavidad no ventilada (ISO 10077-2, apdo. cavidades no ventiladas) \u2500\u2500\u2500
// dFlow, bPerp: dimensiones m\xE1ximas (mm) en direcci\xF3n del flujo y perpendicular; area en mm\xB2.
// La cavidad se sustituye por un rect\xE1ngulo equivalente con la misma \xE1rea y la misma relaci\xF3n d/b.
function AT_cavityLambda(dFlow, bPerp, area, emiss, flowDir, dT) {
    const ratio = dFlow / bPerp;
    const d = Math.sqrt(area * ratio), b = Math.sqrt(area / ratio); // mm
    const dm = d / 1000;
    const dTc = (dT === undefined || dT === null) ? 10 : dT;
    let ha;
    if (flowDir === 'down') ha = AT_C.C1 / dm;
    else if (flowDir === 'up') ha = Math.max(AT_C.C1 / dm, AT_C.C3 * Math.cbrt(dTc));
    else ha = (b < 5) ? AT_C.C1 / dm : Math.max(AT_C.C1 / dm, AT_C.C2 * Math.cbrt(dTc));
    const E = 1 / (1 / emiss + 1 / emiss - 1);
    const F = 0.5 * (1 + Math.sqrt(1 + (d / b) * (d / b)) - d / b);
    const hr = 4 * AT_C.SIGMA * Math.pow(AT_C.Tm, 3) * E * F;
    return { d, b, ha, hr, E, F, lambdaEq: dm * (ha + hr) };
}

function AT_polyArea(pts) {
    let a = 0;
    for (let i = 0; i < pts.length; i++) { const p = pts[i], q = pts[(i + 1) % pts.length]; a += p.x * q.y - q.x * p.y; }
    return Math.abs(a / 2);
}

// \u2500\u2500\u2500 Rasterizado por barrido (regla par-impar). El pol\xEDgono m\xE1s peque\xF1o prevalece (islas) \u2500\u2500\u2500
function AT_rasterize(polygons, nx, ny, x0, y0, h) {
    const owner = new Int32Array(nx * ny).fill(-1);
    const order = polygons.map((p, i) => i).sort((a, b) => AT_polyArea(polygons[b].pts) - AT_polyArea(polygons[a].pts));
    for (const pi of order) {
        const pts = polygons[pi].pts; let pyMin = Infinity, pyMax = -Infinity;
        for (const p of pts) { if (p.y < pyMin) pyMin = p.y; if (p.y > pyMax) pyMax = p.y; }
        const iMin = Math.max(0, Math.floor((pyMin - y0) / h - 0.5)), iMax = Math.min(ny - 1, Math.ceil((pyMax - y0) / h - 0.5));
        for (let i = iMin; i <= iMax; i++) {
            const y = y0 + (i + 0.5) * h, xs = [];
            for (let k = 0, l = pts.length - 1; k < pts.length; l = k++) {
                const a = pts[k], b = pts[l];
                if ((a.y > y) !== (b.y > y)) xs.push(a.x + (y - a.y) * (b.x - a.x) / (b.y - a.y));
            }
            xs.sort((u, v) => u - v);
            for (let k = 0; k + 1 < xs.length; k += 2) {
                const jS = Math.max(0, Math.ceil((xs[k] - x0) / h - 0.5)), jE = Math.min(nx - 1, Math.floor((xs[k + 1] - x0) / h - 0.5));
                for (let j = jS; j <= jE; j++) owner[i * nx + j] = pi;
            }
        }
    }
    return owner;
}

// \u2500\u2500\u2500 Resoluci\xF3n del campo de temperaturas \u2500\u2500\u2500
// p = { polygons:[{pts,matIdx}], materials:[{k,kind}], boundaryEdges:[{p1,p2,type}], bounds:{minX,maxX,minY,maxY},
//       res, te, ti, Rs:{ext,int,intRed,vent}, emiss, flowDir:'h'|'up'|'down', dTcav, maxIter, tolT, T0 }
function AT_solve(p, onProgress) {
    const W = p.bounds.maxX - p.bounds.minX, H = p.bounds.maxY - p.bounds.minY;
    const h = Math.max(W, H) / p.res, hm = h / 1000;
    const nx = Math.max(3, Math.ceil(W / h - 1e-9)), ny = Math.max(3, Math.ceil(H / h - 1e-9));
    const x0 = p.bounds.minX, y0 = p.bounds.minY, N = nx * ny;
    const te = p.te, ti = p.ti, dT = ti - te;
    if (Math.abs(dT) < 1e-9) throw new Error('T. interior y T. exterior no pueden ser iguales.');
    const Rs = p.Rs, mats = p.materials;

    // 1) Propietario de cada celda
    const owner = AT_rasterize(p.polygons, nx, ny, x0, y0, h);
    const kGrid = new Float64Array(N), bType = new Uint8Array(N), blocker = new Uint8Array(N);
    let unassigned = 0, badK = 0;
    const cavCells = new Map(); // polyIdx -> [cells]
    for (let c = 0; c < N; c++) {
        const o = owner[c]; if (o < 0) continue;
        const m = mats[p.polygons[o].matIdx] || { kind: 'unassigned' };
        if (m.kind === 'unassigned') { unassigned++; continue; }
        if (m.kind === 'cav_vent') { bType[c] = 6; continue; }
        if (m.kind === 'cav_unvent' || m.kind === 'cav_slight') { if (!cavCells.has(o)) cavCells.set(o, []); cavCells.get(o).push(c); kGrid[c] = -1; continue; }
        if (!(m.k > 0)) { badK++; continue; }
        kGrid[c] = m.k;
    }
    if (badK > 0) throw new Error('Hay \xE1reas con un material s\xF3lido de conductividad \u03BB \u2264 0. Corrige el material.');
    if (unassigned > 0) throw new Error('Hay \xE1reas sin material asignado (gris rayado). Asigna un material a todas las \xE1reas.');

    const cellOf = (x, y) => { const j = Math.floor((x - x0) / h), i = Math.floor((y - y0) / h); return (i >= 0 && i < ny && j >= 0 && j < nx) ? [i, j] : null; };
    const stampEdge = (e, rad, fn) => {
        const steps = Math.ceil(Math.hypot(e.p2.x - e.p1.x, e.p2.y - e.p1.y) / h * 2) || 1;
        for (let s = 0; s <= steps; s++) {
            const c = cellOf(e.p1.x + (s / steps) * (e.p2.x - e.p1.x), e.p1.y + (s / steps) * (e.p2.y - e.p1.y)); if (!c) continue;
            for (let di = -rad; di <= rad; di++) for (let dj = -rad; dj <= rad; dj++) {
                const ni = c[0] + di, nj = c[1] + dj; if (ni >= 0 && ni < ny && nj >= 0 && nj < nx) fn(ni * nx + nj);
            }
        }
    };
    // 2) Bloqueadores adiab\xE1ticos (cortan el aire exterior)
    for (const e of p.boundaryEdges) if (e.type === 3) stampEdge(e, 1, c => { blocker[c] = 1; });

    // 3) Aire exterior (conectado con el borde de la malla)
    const isAirFree = c => owner[c] < 0 && !blocker[c];
    const outer = new Uint8Array(N), q = [];
    const seed = c => { if (isAirFree(c) && !outer[c]) { outer[c] = 1; q.push(c); } };
    for (let i = 0; i < ny; i++) { seed(i * nx); seed(i * nx + nx - 1); }
    for (let j = 0; j < nx; j++) { seed(j); seed((ny - 1) * nx + j); }
    const nb = c => { const i = (c / nx) | 0, j = c - i * nx, r = []; if (j > 0) r.push(c - 1); if (j < nx - 1) r.push(c + 1); if (i > 0) r.push(c - nx); if (i < ny - 1) r.push(c + nx); return r; };
    for (let hd = 0; hd < q.length; hd++) for (const n of nb(q[hd])) seed(n);

    // 4) Huecos cerrados no dibujados \u2192 cavidades no ventiladas autom\xE1ticas
    const autoCav = [];
    const seen = new Uint8Array(N);
    for (let c = 0; c < N; c++) {
        if (owner[c] >= 0 || outer[c] || blocker[c] || seen[c]) continue;
        const cells = [c]; seen[c] = 1;
        for (let hd = 0; hd < cells.length; hd++) for (const n of nb(cells[hd])) if (owner[n] < 0 && !outer[n] && !blocker[n] && !seen[n]) { seen[n] = 1; cells.push(n); }
        autoCav.push(cells);
    }

    // 5) \u03BBeq de cavidades (por pol\xEDgono y autom\xE1ticas), con rect\xE1ngulo equivalente
    const cavities = [];
    const applyCav = (cells, kind, label) => {
        let iMin = Infinity, iMax = -Infinity, jMin = Infinity, jMax = -Infinity;
        for (const c of cells) { const i = (c / nx) | 0, j = c - i * nx; if (i < iMin) iMin = i; if (i > iMax) iMax = i; if (j < jMin) jMin = j; if (j > jMax) jMax = j; }
        const ext_x = (jMax - jMin + 1) * h, ext_y = (iMax - iMin + 1) * h, area = cells.length * h * h;
        const vertical = p.flowDir === 'up' || p.flowDir === 'down';
        const r = AT_cavityLambda(vertical ? ext_y : ext_x, vertical ? ext_x : ext_y, area, p.emiss, p.flowDir, p.dTcav);
        const lam = r.lambdaEq * (kind === 'cav_slight' ? 2 : 1);
        for (const c of cells) kGrid[c] = lam;
        cavities.push({ label, kind, area_mm2: area, dFlow_mm: vertical ? ext_y : ext_x, bPerp_mm: vertical ? ext_x : ext_y, dEq_mm: r.d, bEq_mm: r.b, ha: r.ha, hr: r.hr, lambdaEq: lam });
    };
    for (const [pi, cells] of cavCells) applyCav(cells, mats[p.polygons[pi].matIdx].kind, '\xC1rea ' + (pi + 1));
    autoCav.forEach((cells, i) => { for (const c of cells) bType[c] = 0; applyCav(cells, 'cav_unvent', 'Hueco auto ' + (i + 1)); });

    // 6) Contornos: semillas en el aire exterior cercano a cada arista y propagaci\xF3n
    const bSeed = new Uint8Array(N);
    for (const e of p.boundaryEdges) if (e.type === 1 || e.type === 2 || e.type === 4 || e.type === 5) stampEdge(e, 2, c => { bSeed[c] = e.type; });
    const q2 = [];
    for (let c = 0; c < N; c++) if (bSeed[c] && outer[c]) { bType[c] = bSeed[c]; q2.push(c); }
    for (let hd = 0; hd < q2.length; hd++) {
        const c = q2[hd], t = bType[c];
        for (const n of nb(c)) if (outer[n] && !bType[n] && (bSeed[n] === 0 || bSeed[n] === t)) { bType[n] = t; q2.push(n); }
    }

    // 7) Coeficientes (W/(m\xB7K)) de cada celda conductora con sus 4 vecinos
    const solid = []; for (let c = 0; c < N; c++) if (kGrid[c] > 0) solid.push(c);
    const S = solid.length;
    if (!S) throw new Error('No hay celdas conductoras.');
    const nIdx = new Int32Array(S * 4).fill(-1), G = new Float64Array(S * 4), Tb = new Float64Array(S * 4), bT = new Uint8Array(S * 4);
    const rsOf = t => t === 1 ? Rs.ext : t === 5 ? Rs.intRed : t === 6 ? Rs.vent : Rs.int;
    // Arista del contorno del modelo m\xE1s cercana a una cara (decide el tipo en esquinas y planos de corte)
    const E = p.boundaryEdges, nE = E.length;
    const ebx = new Float64Array(nE * 4), etp = new Uint8Array(nE);
    E.forEach((e, k) => { ebx[k * 4] = e.p1.x; ebx[k * 4 + 1] = e.p1.y; ebx[k * 4 + 2] = e.p2.x; ebx[k * 4 + 3] = e.p2.y; etp[k] = e.type; });
    const bucket = new Map(), bs = 4 * h, key = (a, b) => a + ',' + b;
    for (let k = 0; k < nE; k++) {
        const ax = Math.floor(Math.min(ebx[k * 4], ebx[k * 4 + 2]) / bs), bx = Math.floor(Math.max(ebx[k * 4], ebx[k * 4 + 2]) / bs);
        const ay = Math.floor(Math.min(ebx[k * 4 + 1], ebx[k * 4 + 3]) / bs), by = Math.floor(Math.max(ebx[k * 4 + 1], ebx[k * 4 + 3]) / bs);
        for (let u = ax; u <= bx; u++) for (let v = ay; v <= by; v++) { const kk = key(u, v); if (!bucket.has(kk)) bucket.set(kk, []); bucket.get(kk).push(k); }
    }
    const nearestType = (mx, my) => {
        let best = Infinity, bt = -1; const u0 = Math.floor(mx / bs), v0 = Math.floor(my / bs);
        for (let u = u0 - 1; u <= u0 + 1; u++) for (let v = v0 - 1; v <= v0 + 1; v++) {
            const lst = bucket.get(key(u, v)); if (!lst) continue;
            for (const k of lst) {
                const x1 = ebx[k * 4], y1 = ebx[k * 4 + 1], dx = ebx[k * 4 + 2] - x1, dy = ebx[k * 4 + 3] - y1, l2 = dx * dx + dy * dy;
                const t = l2 > 0 ? Math.max(0, Math.min(1, ((mx - x1) * dx + (my - y1) * dy) / l2)) : 0;
                const dd = Math.hypot(mx - (x1 + t * dx), my - (y1 + t * dy));
                if (dd < best - 1e-12) { best = dd; bt = etp[k]; }
            }
        }
        return best <= h ? bt : -1;
    };
    let nExt = 0, nInt = 0;
    const OFF = [[-0.5, 0], [0.5, 0], [0, -0.5], [0, 0.5]];
    for (let s = 0; s < S; s++) {
        const c = solid[s], i = (c / nx) | 0, j = c - i * nx, k = kGrid[c];
        const ns = [j > 0 ? c - 1 : -1, j < nx - 1 ? c + 1 : -1, i > 0 ? c - nx : -1, i < ny - 1 ? c + nx : -1];
        for (let d = 0; d < 4; d++) {
            const n = ns[d], b = s * 4 + d; if (n < 0) continue;
            if (kGrid[n] > 0) { G[b] = 2 * k * kGrid[n] / (k + kGrid[n]); nIdx[b] = n; continue; }
            let t = bType[n];
            if (t !== 6 && (outer[n] || blocker[n])) {
                const nt = nearestType(x0 + (j + 0.5 + OFF[d][0]) * h, y0 + (i + 0.5 + OFF[d][1]) * h);
                if (nt === 3) t = 0; else if (nt > 0) t = nt; else if (blocker[n]) t = 0;
            }
            if (t) {
                G[b] = hm / (rsOf(t) + hm / (2 * k)); Tb[b] = (t === 1 || t === 6) ? te : ti; bT[b] = t;
                if (t === 1 || t === 6) nExt++; else nInt++;
            }
        }
    }
    if (!nExt) throw new Error('El contorno EXTERIOR no toca ninguna superficie del modelo.');
    if (!nInt) throw new Error('El contorno INTERIOR no toca ninguna superficie del modelo.');

    const fluxes = () => {
        let pin = 0, pout = 0, meas = 0, tsMin = Infinity, tsAt = -1, tsDir = -1;
        for (let s = 0; s < S; s++) for (let d = 0; d < 4; d++) {
            const b = s * 4 + d, t = bT[b]; if (!t) continue;
            const c = solid[s], qv = G[b] * (Tb[b] - T[c]);
            if (t === 1 || t === 6) pout -= qv;
            else {
                pin += qv; if (t === 2 || t === 5) meas += qv;
                const ts = T[c] + qv / (2 * kGrid[c]);
                if (ts < tsMin) { tsMin = ts; tsAt = c; tsDir = d; }
            }
        }
        return { pin, pout, meas, tsMin, tsAt, tsDir };
    };
    // 8) Sistema lineal sim\xE9trico definido positivo \u2192 gradiente conjugado precondicionado (Jacobi)
    //    Criterio: residuo relativo \u2264 tol (1e-10 por defecto) y balance energ\xE9tico < 1e-4 (ISO 10211)
    const T = new Float64Array(N);
    if (p.T0 && p.T0.length === N) T.set(p.T0); else T.fill((te + ti) / 2);
    const sOf = new Int32Array(N).fill(-1); for (let s = 0; s < S; s++) sOf[solid[s]] = s;
    const nS = new Int32Array(S * 4).fill(-1), diag = new Float64Array(S), rhs = new Float64Array(S);
    for (let s = 0; s < S; s++) for (let d = 0; d < 4; d++) {
        const b = s * 4 + d, g = G[b]; if (g === 0) continue;
        diag[s] += g;
        if (nIdx[b] >= 0) nS[b] = sOf[nIdx[b]]; else rhs[s] += g * Tb[b];
    }
    const x = new Float64Array(S); for (let s = 0; s < S; s++) x[s] = T[solid[s]];
    const Ax = (v, out) => {
        for (let s = 0; s < S; s++) {
            const b = s * 4; let acc = diag[s] * v[s];
            for (let d = 0; d < 4; d++) { const n = nS[b + d]; if (n >= 0) acc -= G[b + d] * v[n]; }
            out[s] = acc;
        }
    };
    const r = new Float64Array(S), z = new Float64Array(S), pv = new Float64Array(S), Ap = new Float64Array(S);
    Ax(x, Ap);
    let bn = 0; for (let s = 0; s < S; s++) { r[s] = rhs[s] - Ap[s]; bn += rhs[s] * rhs[s]; }
    bn = Math.sqrt(bn) || 1;
    let rz = 0; for (let s = 0; s < S; s++) { z[s] = r[s] / diag[s]; pv[s] = z[s]; rz += r[s] * z[s]; }
    const maxIter = p.maxIter || 50000, tol = p.tolRes || 1e-10;
    let it = 0, relRes = 1, maxDelta = 0, balance = Infinity, converged = false, fl = null;
    const sync = () => { for (let s = 0; s < S; s++) T[solid[s]] = x[s]; };
    while (it < maxIter) {
        Ax(pv, Ap);
        let pAp = 0; for (let s = 0; s < S; s++) pAp += pv[s] * Ap[s];
        if (!(pAp > 0)) break;
        const alpha = rz / pAp; let rn = 0;
        for (let s = 0; s < S; s++) { x[s] += alpha * pv[s]; r[s] -= alpha * Ap[s]; rn += r[s] * r[s]; }
        it++;
        relRes = Math.sqrt(rn) / bn;
        if (relRes < tol) break;
        let rzN = 0; for (let s = 0; s < S; s++) { z[s] = r[s] / diag[s]; rzN += r[s] * z[s]; }
        const beta = rzN / rz; rz = rzN;
        for (let s = 0; s < S; s++) pv[s] = z[s] + beta * pv[s];
        if (onProgress && it % 100 === 0) onProgress({ iter: it, relRes });
    }
    sync();
    maxDelta = relRes;
    fl = fluxes();
    balance = Math.abs(fl.pin - fl.pout) / ((Math.abs(fl.pin) + Math.abs(fl.pout)) / 2 || 1);
    converged = relRes < tol * 10 && balance < 1e-4;
    let tsX = null, tsY = null;
    if (fl.tsAt >= 0) {
        const i = (fl.tsAt / nx) | 0, j = fl.tsAt - i * nx, off = [[-0.5, 0], [0.5, 0], [0, -0.5], [0, 0.5]][fl.tsDir];
        tsX = x0 + (j + 0.5 + off[0]) * h; tsY = y0 + (i + 0.5 + off[1]) * h;
    }
    return {
        T, kGrid, grid: { nx, ny, h, x0, y0 }, iterations: it, relRes, balance, converged,
        phiIn: fl.pin, phiOut: fl.pout, phiMeas: fl.meas, L2D: fl.meas / dT,
        tsiMin: fl.tsAt >= 0 ? fl.tsMin : ti, tsiMinX: tsX, tsiMinY: tsY,
        fRsi: fl.tsAt >= 0 ? (fl.tsMin - te) / dT : 1, cavities, cells: S
    };
}

// \u2500\u2500\u2500 An\xE1lisis completo: U con Rsi 0,13/0,20 \xB7 fRsi con Rsi 0,25 \xB7 comprobaci\xF3n de malla \u2500\u2500\u2500
function AT_analyze(p, onProgress) {
    const prog = (stage) => (s) => onProgress && onProgress(Object.assign({ stage }, s));
    const rsU = Object.assign({}, AT_RS_U, p.RsU || {}), rsF = Object.assign({}, AT_RS_FRSI, p.RsF || {});
    const u = AT_solve(Object.assign({}, p, { Rs: rsU }), prog('U'));
    const f = AT_solve(Object.assign({}, p, { Rs: rsF, T0: u.T }), prog('fRsi'));
    const out = {
        version: AT_VERSION, L2D: u.L2D, U: p.lp > 0 ? u.L2D / p.lp : null, lp: p.lp,
        fRsi: f.fRsi, tsiMin: f.tsiMin, tsiMinX: f.tsiMinX, tsiMinY: f.tsiMinY,
        fRsi013: u.fRsi, tsiMin013: u.tsiMin,
        conv: { U: { it: u.iterations, relRes: u.relRes, balance: u.balance, ok: u.converged }, F: { it: f.iterations, relRes: f.relRes, balance: f.balance, ok: f.converged } },
        cavities: u.cavities, grid: u.grid, cells: u.cells, T: u.T, kGrid: u.kGrid, TF: f.T,
        rsU, rsF
    };
    if (p.psiRefs && p.psiRefs.length) {
        const sum = p.psiRefs.reduce((a, r) => a + (r.U || 0) * (r.l_mm || 0) / 1000, 0);
        out.psi = u.L2D - sum; out.psiRefSum = sum;
    }
    if (p.meshCheck) {
        const c = AT_solve(Object.assign({}, p, { Rs: rsU, res: Math.max(50, Math.round(p.res / 2)) }), prog('Malla'));
        out.mesh = { resCoarse: Math.round(p.res / 2), L2Dcoarse: c.L2D, change: Math.abs(u.L2D - c.L2D) / Math.abs(u.L2D) };
    }
    return out;
}

// ============================================================================
// BATER\xCDA DE VERIFICACI\xD3N (casos con soluci\xF3n exacta conocida)
// ============================================================================
function AT_rect(x1, y1, x2, y2) { return [{ x: x1, y: y1 }, { x: x2, y: y1 }, { x: x2, y: y2 }, { x: x1, y: y2 }]; }
function AT_edge(x1, y1, x2, y2, type) { return { p1: { x: x1, y: y1 }, p2: { x: x2, y: y2 }, type }; }
function AT_valAt(r, x, y) { const g = r.grid, j = Math.floor((x - g.x0) / g.h), i = Math.floor((y - g.y0) / g.h); return r.T[i * g.nx + j]; }
function AT_interp(r, x, y) { // bilineal entre centros de celda
    const g = r.grid, fx = (x - g.x0) / g.h - 0.5, fy = (y - g.y0) / g.h - 0.5, j = Math.floor(fx), i = Math.floor(fy), a = fx - j, b = fy - i;
    const v = (ii, jj) => r.T[ii * g.nx + jj];
    return (1 - a) * (1 - b) * v(i, j) + a * (1 - b) * v(i, j + 1) + (1 - a) * b * v(i + 1, j) + a * b * v(i + 1, j + 1);
}

function AT_runVerification(onProgress) {
    const out = [];
    const tick = (name) => onProgress && onProgress({ test: name });
    const ZERO = { ext: 1e-9, int: 1e-9, intRed: 1e-9, vent: 1e-9 };

    // V1 \xB7 Muro multicapa 1D: U exacta = 1/(Rsi + \u03A3d/\u03BB + Rse); fRsi exacta = 1 \u2212 U'\xB7Rsi(0,25)
    tick('V1');
    {
        const layers = [{ d: 115, k: 0.87 }, { d: 80, k: 0.039 }, { d: 15, k: 0.13 }];
        const mats = layers.map(l => ({ k: l.k, kind: 'solid' })); let x = 0; const polys = [];
        layers.forEach((l, i) => { polys.push({ pts: AT_rect(x, 0, x + l.d, 200), matIdx: i }); x += l.d; });
        const edges = [AT_edge(0, 0, 0, 200, 1), AT_edge(210, 0, 210, 200, 2), AT_edge(0, 200, 210, 200, 3), AT_edge(0, 0, 210, 0, 3)];
        const base = { polygons: polys, materials: mats, boundaryEdges: edges, bounds: { minX: -10, maxX: 220, minY: -15, maxY: 215 }, res: 460, te: 0, ti: 20, emiss: 0.9, flowDir: 'h', lp: 0.2 };
        const R = layers.reduce((a, l) => a + l.d / 1000 / l.k, 0);
        const Uex = 1 / (0.13 + R + 0.04), U25 = 1 / (0.25 + R + 0.04), fex = 1 - U25 * 0.25;
        const a = AT_analyze(base);
        out.push({ id: 'V1a', name: 'Muro multicapa 1D \xB7 U (Rsi 0,13 / Rse 0,04)', calc: a.U, ref: Uex, unit: 'W/m\xB2K', err: Math.abs(a.U - Uex) / Uex, tol: 0.001, rel: true, balance: a.conv.U.balance });
        out.push({ id: 'V1b', name: 'Muro multicapa 1D \xB7 fRsi (Rsi 0,25)', calc: a.fRsi, ref: fex, unit: '\u2013', err: Math.abs(a.fRsi - fex), tol: 0.002, rel: false, balance: a.conv.F.balance });
        const psiRes = AT_analyze(Object.assign({}, base, { psiRefs: [{ U: Uex, l_mm: 200 }] }));
        out.push({ id: 'V1c', name: '\u03A8 de un muro homog\xE9neo respecto a s\xED mismo (debe ser 0)', calc: psiRes.psi, ref: 0, unit: 'W/mK', err: Math.abs(psiRes.psi), tol: 0.0005, rel: false, balance: psiRes.conv.U.balance });
    }

    // V2 \xB7 Bandas paralelas al flujo con Rs\u22480: L2D exacto = \u03A3 \u03BBi\xB7bi / d
    tick('V2');
    {
        const mats = [{ k: 0.035, kind: 'solid' }, { k: 0.13, kind: 'solid' }];
        const polys = [{ pts: AT_rect(0, 0, 100, 60), matIdx: 0 }, { pts: AT_rect(0, 60, 100, 100), matIdx: 1 }];
        const edges = [AT_edge(0, 0, 0, 100, 1), AT_edge(100, 0, 100, 100, 2), AT_edge(0, 100, 100, 100, 3), AT_edge(0, 0, 100, 0, 3)];
        const r = AT_solve({ polygons: polys, materials: mats, boundaryEdges: edges, bounds: { minX: -10, maxX: 110, minY: -10, maxY: 110 }, res: 480, te: 0, ti: 20, emiss: 0.9, flowDir: 'h', Rs: ZERO });
        const ex = (0.035 * 0.06 + 0.13 * 0.04) / 0.1;
        out.push({ id: 'V2', name: 'Bandas paralelas al flujo (2 materiales, Rs\u22480) \xB7 L2D', calc: r.L2D, ref: ex, unit: 'W/mK', err: Math.abs(r.L2D - ex) / ex, tol: 0.002, rel: true, balance: r.balance });
    }

    // V3 \xB7 Conducci\xF3n 2D pura (Laplace): cuadrado \u03BB=1, cara superior 20 \xB0C, resto 0 \xB0C (Rs\u22480).
    // Soluci\xF3n anal\xEDtica por serie de Fourier; en el centro T = \u0394T/4 exacto. Criterio: |\u0394T| \u2264 0,1 K (como ISO 10211).
    tick('V3');
    {
        const a = 100;
        const polys = [{ pts: AT_rect(0, 0, a, a), matIdx: 0 }];
        const edges = [AT_edge(0, a, a, a, 2), AT_edge(0, 0, a, 0, 1), AT_edge(0, 0, 0, a, 1), AT_edge(a, 0, a, a, 1)];
        const r = AT_solve({ polygons: polys, materials: [{ k: 1, kind: 'solid' }], boundaryEdges: edges, bounds: { minX: -5, maxX: a + 5, minY: -5, maxY: a + 5 }, res: 440, te: 0, ti: 20, emiss: 0.9, flowDir: 'h', Rs: ZERO });
        const series = (x, y) => { let s = 0; for (let n = 1; n < 400; n += 2) { const t = n * Math.PI; s += 4 / t * Math.sin(t * x / a) * Math.exp(t * (y - a) / a) * (1 - Math.exp(-2 * t * y / a)) / (1 - Math.exp(-2 * t)); } return 20 * s; };
        const pts = [[50, 50], [25, 75], [50, 90], [75, 25], [10, 50]];
        let worst = 0, worstP = null;
        for (const [x, y] of pts) { const d = Math.abs(AT_interp(r, x, y) - series(x, y)); if (d > worst) { worst = d; worstP = [x, y]; } }
        out.push({ id: 'V3a', name: 'Laplace 2D \xB7 T en el centro (exacto \u0394T/4 = 5,000 \xB0C)', calc: AT_interp(r, 50, 50), ref: 5, unit: '\xB0C', err: Math.abs(AT_interp(r, 50, 50) - 5), tol: 0.1, rel: false, balance: r.balance });
        out.push({ id: 'V3b', name: 'Laplace 2D \xB7 m\xE1x. desviaci\xF3n en 5 puntos vs serie de Fourier (peor: ' + worstP.join(',') + ' mm)', calc: worst, ref: 0, unit: 'K', err: worst, tol: 0.1, rel: false, balance: r.balance });
    }

    // V4 \xB7 Ecuaciones de cavidad: comprobaci\xF3n de implementaci\xF3n contra c\xE1lculo manual
    tick('V4');
    {
        const cases = [
            { d: 20, b: 40, e: 0.9, dir: 'h', ref: 0.099507 },
            { d: 3, b: 40, e: 0.9, dir: 'h', ref: 0.037162 },
            { d: 40, b: 4, e: 0.9, dir: 'h', ref: 0.113312 },
            { d: 190, b: 190, e: 0.9, dir: 'h', ref: 0.863875 },
            { d: 20, b: 40, e: 0.9, dir: 'up', ref: 0.117173 },
            { d: 20, b: 40, e: 0.9, dir: 'down', ref: 0.093052 }
        ];
        let worst = 0;
        cases.forEach(c => { const r = AT_cavityLambda(c.d, c.b, c.d * c.b, c.e, c.dir, 10); worst = Math.max(worst, Math.abs(r.lambdaEq - c.ref) / c.ref); });
        out.push({ id: 'V4', name: '\u03BBeq de cavidad: 6 casos (horizontal, estrecha, b<5 mm, c\xE1mara \xD8190, ascendente, descendente) vs c\xE1lculo manual', calc: worst, ref: 0, unit: 'err. rel.', err: worst, tol: 0.0001, rel: false, balance: null });
    }

    // V5 \xB7 Cavidad integrada en el solver: OSB 15 | aire 20 mm | OSB 15, flujo horizontal \u2192 serie exacta
    tick('V5');
    {
        const mats = [{ k: 0.13, kind: 'solid' }, { k: 0, kind: 'cav_unvent' }];
        const polys = [{ pts: AT_rect(0, 0, 15, 40), matIdx: 0 }, { pts: AT_rect(15, 0, 35, 40), matIdx: 1 }, { pts: AT_rect(35, 0, 50, 40), matIdx: 0 }];
        const edges = [AT_edge(0, 0, 0, 40, 1), AT_edge(50, 0, 50, 40, 2), AT_edge(0, 40, 50, 40, 3), AT_edge(0, 0, 50, 0, 3)];
        const r = AT_solve({ polygons: polys, materials: mats, boundaryEdges: edges, bounds: { minX: -5, maxX: 55, minY: -10, maxY: 50 }, res: 480, te: 0, ti: 20, emiss: 0.9, flowDir: 'h', dTcav: 10, Rs: AT_RS_U });
        const lam = AT_cavityLambda(20, 40, 800, 0.9, 'h', 10).lambdaEq;
        const Uex = 1 / (0.13 + 0.04 + 2 * 0.015 / 0.13 + 0.02 / lam), L2Dex = Uex * 0.04;
        out.push({ id: 'V5', name: 'Cavidad no ventilada dentro del solver (OSB|aire 20 mm|OSB) \xB7 L2D', calc: r.L2D, ref: L2Dex, unit: 'W/mK', err: Math.abs(r.L2D - L2Dex) / L2Dex, tol: 0.002, rel: true, balance: r.balance });
    }

    // V6 \xB7 Isla (regi\xF3n anidada): un n\xFAcleo de 20\xD720 mm de XPS dentro de madera; debe tomar \u03BB del n\xFAcleo
    tick('V6');
    {
        const mats = [{ k: 0.13, kind: 'solid' }, { k: 0.034, kind: 'solid' }];
        const polys = [{ pts: AT_rect(0, 0, 60, 60), matIdx: 0 }, { pts: AT_rect(20, 20, 40, 40), matIdx: 1 }];
        const edges = [AT_edge(0, 0, 0, 60, 1), AT_edge(60, 0, 60, 60, 2), AT_edge(0, 60, 60, 60, 3), AT_edge(0, 0, 60, 0, 3)];
        const r = AT_solve({ polygons: polys, materials: mats, boundaryEdges: edges, bounds: { minX: -5, maxX: 65, minY: -5, maxY: 65 }, res: 280, te: 0, ti: 20, emiss: 0.9, flowDir: 'h', Rs: AT_RS_U });
        const k = AT_valAt({ T: r.kGrid, grid: r.grid }, 30, 30);
        out.push({ id: 'V6', name: 'Regi\xF3n anidada (isla) toma su propio material \xB7 \u03BB en el centro', calc: k, ref: 0.034, unit: 'W/mK', err: Math.abs(k - 0.034), tol: 1e-9, rel: false, balance: r.balance });
    }

    out.forEach(o => { o.pass = o.err <= o.tol && (o.balance === null || o.balance < 1e-4); });
    return out;
}

if (typeof module !== 'undefined') module.exports = { AT_solve, AT_analyze, AT_cavityLambda, AT_runVerification, AT_rasterize, AT_VERSION };

`;var Wv=12.5,Jl={OSB:.13,ACERO:50,PYL:.25},Xv=25,su={cav_vent:"Bien ventilada (= exterior, Rs 0,13)",cav_slight:"Ligeramente ventilada (2\xB7\u03BBeq)",cav_unvent:"No ventilada (\u03BBeq)"},qv=.25;function fp(n,{mat:e,pyl:t,placa:i,camara:s="cav_vent",lamina:r={},recrecido:a=null}){let o=i||(t?{espesorTotal:Wv,lambda:Jl.PYL,texto:"12,5 mm est\xE1ndar"}:null),c=M=>bn(M,.5).map(([C,w])=>({x:C,y:w})),l=[];for(let M of n.piezas){let C=M.material==="EPS"?"eps":M.alojamiento?"acero_t":M.material.toLowerCase();l.push({pts:c(M.contorno),comp:C,nombre:M.nombre,sinBorde:M.sinBorde});for(let w of M.islas||[])l.push({pts:c(w),comp:M.alojamiento||M.islasAire?"holgura":C,nombre:M.nombre,sinBorde:M.sinBorde})}l.push({pts:c(n.aire.camara),comp:"camara",nombre:"C\xE1mara del rollo"}),n.aire.holguras.forEach(M=>l.push({pts:c(M),comp:"holgura",nombre:"Holgura de junta"}));let d=n.envolvente||{x0:0,y1:n.H},p=d.x0,f=d.y1;if(o){let M=o.espesorTotal,C=[...new Set(l.flatMap(w=>w.pts).filter(w=>Math.abs(w.x-p)<1e-9&&w.y>1e-9&&w.y<f-1e-9).map(w=>w.y))].sort((w,P)=>w-P);l.push({pts:[{x:p-M,y:0},{x:p,y:0},...C.map(w=>({x:p,y:w})),{x:p,y:f},{x:p-M,y:f}],comp:"pyl",nombre:`Placa de yeso laminado ${o.texto}`})}let m=a||e,x={eps:{nombre:e.nombre,k:e.lambda,kind:"solid",color:"#e4e7ea"},osb:{nombre:"Tablero OSB",k:Jl.OSB,kind:"solid",color:"#c9a227"},acero:{nombre:"Acero galvanizado \xB7 \xE1ngulo 0,5 mm",k:Jl.ACERO,kind:"solid",color:"#7f8c8d"},acero_t:{nombre:"Perfil T acero galvanizado 0,5 mm (\u03BB equivalente en alojamiento de 1 mm)",k:Xv,kind:"solid",color:"#566573"},acustica:{nombre:`${r.nombre||"L\xE1mina ac\xFAstica de alta densidad"}`,k:r.lambda??qv,kind:"solid",color:"#5d4037"},neopor:{nombre:`${m.nombre} \xB7 recrecidos`,k:m.lambda,kind:"solid",color:"#b0b6bd"},pyl:{nombre:`Placa de yeso laminado${o?" "+o.texto:""}`,k:o?o.lambda:Jl.PYL,kind:"solid",color:"#eceff1"},camara:{nombre:"C\xE1mara del rollo \xB7 "+su[s],k:0,kind:s,color:"#b3e5fc"},holgura:{nombre:"Holguras de junta \xB7 aire no ventilado (\u03BBeq)",k:0,kind:"cav_unvent",color:"#ecf0f1"}};n.piezas.some(M=>M.material==="ACUSTICA")||delete x.acustica,n.piezas.some(M=>M.material==="NEOPOR")||delete x.neopor;let S=o?o.espesorTotal:0,_=n.envolvente||{ancho:n.P,alto:n.H},g=Math.max(_.ancho+S,_.alto)/Math.max(n.P+S,n.H);return{polys:l,materiales:x,bordes:Yv(l),lp:f,escalaMalla:g}}function Yv(n){let e=new Map,t=r=>Math.round(r*1e3);for(let r of n)r.sinBorde||r.pts.forEach((a,o)=>{let c=r.pts[(o+1)%r.pts.length],l=`${t(a.x)},${t(a.y)}|${t(c.x)},${t(c.y)}`,d=`${t(c.x)},${t(c.y)}|${t(a.x)},${t(a.y)}`;e.has(d)?e.get(d).n++:e.has(l)?e.get(l).n++:e.set(l,{p1:a,p2:c,n:1})});let i=1/0,s=-1/0;return n.forEach(r=>r.pts.forEach(a=>{i=Math.min(i,a.x),s=Math.max(s,a.x)})),[...e.values()].filter(r=>r.n===1).map(r=>{let a=3;return Math.abs(r.p1.x-i)<.001&&Math.abs(r.p2.x-i)<.001?a=2:Math.abs(r.p1.x-s)<.001&&Math.abs(r.p2.x-s)<.001&&(a=1),{p1:r.p1,p2:r.p2,type:a}})}function pp(n,{res:e=600,ti:t=20,te:i=0,mallado:s=!0}={}){let r=Object.keys(n.materiales),a=1/0,o=-1/0,c=1/0,l=-1/0;n.polys.forEach(f=>f.pts.forEach(m=>{a=Math.min(a,m.x),o=Math.max(o,m.x),c=Math.min(c,m.y),l=Math.max(l,m.y)}));let d=(o-a)*.05,p=(l-c)*.05;return{polygons:n.polys.map(f=>({pts:f.pts,matIdx:r.indexOf(f.comp)})),materials:r.map(f=>({k:n.materiales[f].k,kind:n.materiales[f].kind})),boundaryEdges:n.bordes,bounds:{minX:a-d,maxX:o+d,minY:c-p,maxY:l+p},res:Math.round(e*(n.escalaMalla||1)),te:i,ti:t,emiss:.9,flowDir:"h",dTcav:10,lp:n.lp/1e3,meshCheck:s,RsU:{vent:.13},RsF:{vent:.13}}}var iu=null;function jv(){return iu||(iu=URL.createObjectURL(new Blob([nu+`
self.onmessage = function (e) { const m = e.data; try {
  if (m.modo === 'analizar') { const r = AT_analyze(m.params, pr => self.postMessage({ tipo: 'progreso', valor: pr }));
    self.postMessage({ tipo: 'ok', id: m.id, r }, [r.T.buffer, r.TF.buffer, r.kGrid.buffer]); }
  else if (m.modo === 'verificar') { self.postMessage({ tipo: 'ok', id: m.id, r: AT_runVerification() }); }
} catch (err) { self.postMessage({ tipo: 'error', id: m.id, mensaje: (err && err.message) || String(err) }); } };`],{type:"application/javascript"}))),new Worker(iu)}var dp=Promise.resolve();function mp(n,e){let t=()=>new Promise((s,r)=>{let a=jv();a.onmessage=o=>{let c=o.data;if(c.tipo==="progreso"){e&&e(c.valor);return}a.terminate(),c.tipo==="ok"?s(c.r):r(new Error(c.mensaje))},a.onerror=o=>{a.terminate(),r(new Error(o.message||"Error en el c\xE1lculo"))},a.postMessage({modo:"analizar",params:n,id:1})}),i=dp.then(t,t);return dp=i.catch(()=>{}),i}var Kl=(nu.match(/AT_VERSION\s*=\s*'([^']+)'/)||[])[1]||"?";function gp(n,{ti:e,te:t,fRsiMin:i=.7}){return{U:n.U,L2D:n.L2D,fRsi:n.fRsi,tsiMin:n.tsiMin,tsiMinX:n.tsiMinX,tsiMinY:n.tsiMinY,ti:e,te:t,fRsiMin:i,cumpleFRsi:n.fRsi>=i-1e-12,convergido:n.conv.U.ok&&n.conv.F.ok,malla:n.mesh?n.mesh.change:null,res:n.grid?Math.round(Math.max(n.grid.nx,n.grid.ny)):null,version:n.version,fecha:new Date().toISOString()}}function ru(n,e,t,{ti:i,te:s}){let r=n.getContext("2d"),a=n.width,o=n.height,c=1/0,l=-1/0,d=1/0,p=-1/0;t.polys.forEach(b=>b.pts.forEach(O=>{c=Math.min(c,O.x),l=Math.max(l,O.x),d=Math.min(d,O.y),p=Math.max(p,O.y)}));let f=Math.min((a-60)/(l-c),(o-70)/(p-d)),m=(a-(l-c)*f)/2-c*f,x=(o+(p-d)*f)/2+d*f-10,S=b=>m+b*f,_=b=>x-b*f;r.fillStyle="#fff",r.fillRect(0,0,a,o);let g=e.grid,M=e.TF,C=e.kGrid,w=g.h*f;for(let b=0;b<g.ny;b++)for(let O=0;O<g.nx;O++){let L=b*g.nx+O;if(!(C[L]>0))continue;let G=Math.max(0,Math.min(1,(M[L]-s)/(i-s)));r.fillStyle=`hsl(${(1-G)*240},75%,50%)`,r.fillRect(S(g.x0+O*g.h),_(g.y0+(b+1)*g.h),w+.6,w+.6)}r.fillStyle="rgba(160,0,0,0.95)";for(let b=0;b<g.ny;b++)for(let O=0;O<g.nx;O++){let L=b*g.nx+O;C[L]>0&&(O<g.nx-1&&C[L+1]>0&&(M[L]-13)*(M[L+1]-13)<0&&r.fillRect(S(g.x0+(O+1)*g.h)-1,_(g.y0+(b+.5)*g.h)-1,2,2),b<g.ny-1&&C[L+g.nx]>0&&(M[L]-13)*(M[L+g.nx]-13)<0&&r.fillRect(S(g.x0+(O+.5)*g.h)-1,_(g.y0+(b+1)*g.h)-1,2,2))}for(let b of t.polys)r.beginPath(),b.pts.forEach((O,L)=>L?r.lineTo(S(O.x),_(O.y)):r.moveTo(S(O.x),_(O.y))),r.closePath(),b.comp==="camara"&&t.materiales.camara.kind==="cav_vent"&&(r.fillStyle="rgba(179,229,252,0.55)",r.fill()),r.strokeStyle="rgba(0,0,0,0.5)",r.lineWidth=.7,r.stroke();r.lineWidth=4;for(let b of t.bordes)b.type!==3&&(r.strokeStyle=b.type===2?"#d32f2f":"#1976d2",r.beginPath(),r.moveTo(S(b.p1.x),_(b.p1.y)),r.lineTo(S(b.p2.x),_(b.p2.y)),r.stroke());if(r.font="bold 13px Montserrat, sans-serif",r.fillStyle="#d32f2f",r.textAlign="left",r.fillText("INTERIOR",S(c),_(d)+22),r.fillStyle="#1976d2",r.textAlign="right",r.fillText("EXTERIOR",S(l),_(d)+22),r.textAlign="left",e.tsiMinX!==null&&e.tsiMinX!==void 0){let b=S(e.tsiMinX),O=_(e.tsiMinY);r.beginPath(),r.arc(b,O,8,0,7),r.strokeStyle="#fff",r.lineWidth=4,r.stroke(),r.strokeStyle="#d32f2f",r.lineWidth=2,r.stroke();let L=`\u03B8si,min ${e.tsiMin.toFixed(1).replace(".",",")} \xB0C`;r.font="bold 12px Montserrat, sans-serif";let G=r.measureText(L).width;r.fillStyle="rgba(255,255,255,.88)",r.fillRect(b+10,O-20,G+8,17),r.fillStyle="#d32f2f",r.fillText(L,b+14,O-7)}let P=o-16,I=30,y=a-60;for(let b=0;b<y;b++)r.fillStyle=`hsl(${(1-b/y)*240},75%,50%)`,r.fillRect(I+b,P,1,8);r.fillStyle="#555",r.font="11px Open Sans, sans-serif",r.fillText(`${s} \xB0C`,I,P-3),r.textAlign="right",r.fillText(`${i} \xB0C`,I+y,P-3),r.textAlign="center",r.fillText("campo de temperaturas (Rsi 0,25) \xB7 l\xEDnea roja: isoterma 13 \xB0C",a/2,P-3),r.textAlign="left"}var Zv=[["\u2014 Sin asignar \u2014",0,"#e0e0e0","unassigned"],["Cavidad aire NO ventilada (\u03BBeq ISO 10077-2)",0,"#ecf0f1","cav_unvent"],["Cavidad aire ligeramente ventilada (2\xB7\u03BBeq)",0,"#d5dbdb","cav_slight"],["Cavidad aire BIEN ventilada (= exterior)",0,"#b3e5fc","cav_vent"],["Aluminio",160,"#95a5a6","solid"],["Acero (Carbono)",50,"#546e7a","solid"],["Acero Inoxidable",17,"#b0bec5","solid"],["Poliamida 25% FV",.3,"#d35400","solid"],["PVC R\xEDgido",.17,"#9b59b6","solid"],["EPDM / Juntas",.25,"#2c3e50","solid"],["Silicona",.35,"#00bcd4","solid"],["Madera Blanda",.13,"#d3a36a","solid"],["Madera Dura",.18,"#8d6e63","solid"],["Tablero OSB",.13,"#c9a227","solid"],["Vidrio S\xF3dico",1,"#81d4fa","solid"],["Ladrillo Macizo (CTE)",.87,"#d84315","solid"],["Aislante XPS (CTE)",.034,"#f1c40f","solid"],["Aislante EPS (CTE)",.039,"#ffee58","solid"],["Poliuretano PUR (CTE)",.028,"#f39c12","solid"],["Lana Mineral MW (CTE)",.035,"#a1887f","solid"]].map(([n,e,t,i])=>({name:n,k:e,color:t,kind:i}));function _p(n){let e=Zv.map(s=>({...s})),t=(s,r,a,o)=>{let c=e.findIndex(l=>l.kind===a&&(a!=="solid"||Math.abs(l.k-r)<1e-9&&l.name===s));return c<0&&(e.push({name:s,k:r,color:o,kind:a}),c=e.length-1),c},i=n.map(({nombre:s,modelo:r,ti:a=20,te:o=0})=>{let c={};for(let[_,g]of Object.entries(r.materiales))c[_]=g.kind==="solid"?t(`${g.nombre} (\u03BB ${g.k})`,g.k,"solid",g.color):t(null,0,g.kind);let l=r.polys.map(_=>{let g=0;return _.pts.forEach((M,C)=>{let w=_.pts[(C+1)%_.pts.length];g+=M.x*w.y-w.x*M.y}),{pts:_.pts,signedArea:g/2,area:Math.abs(g/2),matIdx:c[_.comp]}}),d=r.bordes.map(_=>({p1:_.p1,p2:_.p2,type:_.type})),p=d.map(()=>[]);for(let _=0;_<d.length;_++)for(let g=_+1;g<d.length;g++){let M=d[_],C=d[g],w=(P,I)=>Math.hypot(P.x-I.x,P.y-I.y);Math.min(w(M.p1,C.p1),w(M.p1,C.p2),w(M.p2,C.p1),w(M.p2,C.p2))<.2&&(p[_].push(g),p[g].push(_))}let f=1/0,m=-1/0,x=1/0,S=-1/0;return l.forEach(_=>_.pts.forEach(g=>{f=Math.min(f,g.x),m=Math.max(m,g.x),x=Math.min(x,g.y),S=Math.max(S,g.y)})),{name:s,polygons:l,boundaryEdges:d,boundaryAdj:p,minX:f,maxX:m,minY:x,maxY:S,cropRect:null,calcBounds:null,zoomLevel:1,offsetX:0,offsetY:0,baseScale:1,T:null,kGrid:null,TF:null,showThermalMap:!1,showIsotherms:!1,lastU:0,lastFlux:0,lastL2D:0,lastFRsi:0,lastTsiMin:0,lastTsiMinX:null,lastTsiMinY:null,lastAlgo:"FDM \xB7 gradiente conjugado (v2)",results:null,settings:{tol:.1,Lp:r.lp,tExt:o,tInt:a,res:Math.round(600*(r.escalaMalla||1)),emiss:.9,flowDir:"h",dTcav:10,rsVent:.13,fRsiMin:.7,meshCheck:!0,psi:[]}}});return{format:"aislantherm",version:Kl,origen:"Presupuestador caj\xF3n t\xFAnel \xB7 AISLANTECH",materials:e,workspaces:i}}var Qe=window.AISLANTECH_TARIFAS;if(!Qe)throw new Error("Falta config/tarifas.js");var Vt=Object.assign({ti:20,te:0,fRsiMin:.7,resolucion:600},Qe.termico||{}),q=n=>document.getElementById(n),Zt=n=>n.toLocaleString("es-ES",{style:"currency",currency:Qe.moneda||"EUR"}),Te=(n,e=0)=>n.toLocaleString("es-ES",{minimumFractionDigits:e,maximumFractionDigits:e}),On=(n,e)=>n==null||!isFinite(n)?"\u2014":Te(n,e),mt=n=>String(n??"").replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Jv=new URLSearchParams(location.search).get("modo")==="interno",yp="aislantech.presupuestador.cajon.v2",Kv="aislantech.aislantherm.importar",Qv="../Aislantherm%20v2.html?importar=presupuestador",vp=()=>new Date().toLocaleDateString("es-ES"),Sp=["ancho","alto","apoyoIzq","apoyoDer","personalizada","P","L","H","testero","material","camara","cantidad","pyl","pylCapas","pylEspesor","pylTipo","lamina","premarco","recSup","recInt","recExt","referencia"],eS=["personalizada","pyl"],tS=["referencia","material","camara","pylTipo","premarco"],lr=()=>({alto:1200,lamina:0,premarco:"",recSup:0,recInt:0,recExt:0,pylCapas:1,pylEspesor:12.5,pylTipo:"estandar",...Qe.porDefecto,H:Qe.porDefecto.H||oi,referencia:""}),ms=Qe.laminaAcustica={nombre:"L\xE1mina ac\xFAstica de alta densidad",lambda:.25,precio_m2:{},...Qe.laminaAcustica||{}},De=iS()||lr(),it=[],vn=null,Ft=null,Yn=new Map;try{let n=JSON.parse(localStorage.getItem(yp));n&&Array.isArray(n.lineas)&&(it=n.lineas)}catch{}var or=()=>{try{localStorage.setItem(yp,JSON.stringify({lineas:it}))}catch{}},Mp="aislantech.presupuestador.cajon.obra",ga={muro:300,holgura:20,canto:250,...Qe.obra||{}};try{Object.assign(ga,JSON.parse(localStorage.getItem(Mp))||{})}catch{}var bp="aislantech.presupuestador.cajon.ventana",ri={...hp,...Qe.ventana||{}};try{Object.assign(ri,JSON.parse(localStorage.getItem(bp))||{})}catch{}var nS=()=>{try{localStorage.setItem(bp,JSON.stringify(ri))}catch{}},Jt=fs(),Ep="aislantech.presupuestador.cajon.persiana";function Ql(n){let e={...tu,...Qe.persiana||{}},t={...e,...n};return t.on=!!t.on,Jt.SISTEMAS[t.sistema]||(t.sistema=e.sistema),t.eje=Number(t.eje),Jt.EJES.includes(t.eje)||(t.eje=e.eje),Jt.VB_ZONA[t.zona]||(t.zona=e.zona),Jt.CTE_PARAMS[t.entorno]||(t.entorno=e.entorno),t.altura=Number(t.altura),t.altura>=bi.altura[0]&&t.altura<=bi.altura[1]||(t.altura=e.altura),t}var _t={...tu};try{_t=Ql(JSON.parse(localStorage.getItem(Ep))||{})}catch{_t=Ql({})}var Ap=()=>{try{localStorage.setItem(Ep,JSON.stringify(_t))}catch{}},tc=(n,e)=>cp({ancho:n.ancho,alto:n.alto},e.rollo.D,_t,Jt),Tp=n=>({...ri,alto:ps(n.alto)?n.alto:ri.alto,sistema:_t.sistema,eje:_t.eje});function iS(){if(!location.hash.slice(1))return null;let n=new URLSearchParams(location.hash.slice(1)),e=lr();for(let t of Sp)n.has(t)&&(e[t]=eS.includes(t)?n.get(t)==="1":tS.includes(t)?n.get(t):Number(n.get(t)));return e}function sS(){let n=new URLSearchParams;for(let e of Sp)n.set(e,typeof De[e]=="boolean"?De[e]?"1":"0":De[e]);history.replaceState(null,"","#"+n.toString())}function ou(n,e,t,i){q(n).innerHTML=t.map(s=>`<label class="opt"><input type="radio" name="${e}" value="${s}"><span>${i(s)}</span></label>`).join("")}ou("optP","P",ji.P,n=>`<b>${n} mm</b><small>profundidad</small>`);ou("optL","L",ji.L,n=>`<b>${n} mm</b><small class="diam"></small>`);ou("optT","testero",ji.testero,n=>`<b>OSB ${n} mm</b><small>${n===15?"est\xE1ndar":"reducido"}</small>`);q("material").innerHTML=(Qe.materiales||[]).map(n=>`<option value="${mt(n.id)}">${mt(n.nombre)} \xB7 \u03BB ${Te(n.lambda,3)}</option>`).join("");var rS=n=>(Aa.find(e=>e.id===n)||nc()[n]||{nombre:n}).nombre,aS="aislantech.presupuestador.premarco.perfiles",nc=()=>{try{return JSON.parse(localStorage.getItem(aS)||"{}")||{}}catch{return{}}};Cu(n=>nc()[n]||null);function wp(){let n=Object.values(nc());q("premarco").innerHTML=`<option value="">Sin premarco (perfil T interior)</option><optgroup label="Cat\xE1logo">${Aa.map(e=>`<option value="${e.id}">${mt(e.nombre)}</option>`).join("")}</optgroup>`+(n.length?`<optgroup label="Subidos en el presupuestador de fundas">${n.map(e=>`<option value="${mt(e.id)}">${mt(e.nombre)}</option>`).join("")}</optgroup>`:"")}wp();q("lamina").innerHTML='<option value="0">Sin l\xE1mina</option>'+dc.map(n=>`<option value="${n}">${n} mm</option>`).join("");var $i=Qe.placasYeso||{},pn=n=>Ji(n,$i);q("pylCapas").innerHTML=mc.map(n=>`<option value="${n}">${n===1?"1 placa":"2 placas"}</option>`).join("");q("pylEspesor").innerHTML=pc.map(n=>`<option value="${n}">${String(n).replace(".",",")} mm</option>`).join("");q("pylTipo").innerHTML=Object.keys({...Pa,...$i}).map(n=>{let e=Ji({pyl:!0,pylTipo:n},$i),t=($i[n]||Pa[n]||{}).corto||e.nombre;return`<option value="${n}" title="${mt(e.nombre)}">${mt(t.charAt(0).toUpperCase()+t.slice(1))} \xB7 \u03BB ${Te(e.lambda,2)}</option>`}).join("");q("camara").innerHTML=Object.entries(su).map(([n,e])=>`<option value="${n}">${e}</option>`).join("");var sr=hc;q("limitesPer").textContent=`Profundidad ${sr.P[0]}\u2013${sr.P[1]} mm \xB7 pared interior ${sr.L[0]}\u2013${sr.L[1]} mm \xB7 altura ${sr.H[0]}\u2013${sr.H[1]} mm. C\xE1mara del rollo \xD8 = profundidad \u2212 pared interior \u2212 15 mm (m\xEDnimo 100 mm). Para m\xE1s profundidad o altura, usa los recrecidos.`;var xp=[Qe.limites.recrecidoMin??Ti.min,Qe.limites.recrecidoMax??Ti.max],Sn=xc(Qe),xs=n=>!!(n.recSup||n.recInt||n.recExt),lu=n=>[n.recSup&&`sup. ${Te(n.recSup)}`,n.recInt&&`int. ${Te(n.recInt)}`,n.recExt&&`ext. ${Te(n.recExt)}`].filter(Boolean).join(" \xB7 ");function ic(){for(let n of["ancho","apoyoIzq","apoyoDer","cantidad","referencia","material","camara"])q(n).value=De[n]??"";q("alto").value=Number.isFinite(De.alto)&&De.alto>0?De.alto:"",q("pyl").checked=!!De.pyl,q("pylCapas").value=String(De.pylCapas||1),q("pylEspesor").value=String(De.pylEspesor||12.5),q("pylTipo").value=De.pylTipo||"estandar",Gp(),q("lamina").value=String(De.lamina||0),wp(),q("premarco").value=De.premarco||"";for(let n of Ti.claves)q(n).value=De[n]>0?De[n]:"";document.querySelector(`input[name="tipoSec"][value="${De.personalizada?"per":"cat"}"]`).checked=!0,q("Pp").value=De.P,q("Lp").value=De.L,q("Hp").value=De.H;for(let n of["P","L","testero"])document.querySelectorAll(`input[name="${n}"]`).forEach(e=>{e.checked=Number(e.value)===De[n]});Rp()}function Rp(){let n=document.querySelector('input[name="tipoSec"]:checked').value==="per";q("secCatalogo").hidden=n,q("secPersonal").hidden=!n}function oS(){let n=i=>{let s=q(i).value.trim();return s===""?NaN:Number(s)},e=document.querySelector('input[name="tipoSec"]:checked').value==="per",t=i=>Number(document.querySelector(`input[name="${i}"]:checked`)?.value);De={ancho:n("ancho"),alto:n("alto"),apoyoIzq:n("apoyoIzq"),apoyoDer:n("apoyoDer"),cantidad:n("cantidad"),referencia:q("referencia").value.trim(),pyl:q("pyl").checked,pylCapas:Number(q("pylCapas").value)||1,pylEspesor:Number(q("pylEspesor").value)||12.5,pylTipo:q("pylTipo").value||"estandar",lamina:Number(q("lamina").value)||0,premarco:q("premarco").value||"",material:q("material").value,camara:q("camara").value,personalizada:e,testero:t("testero"),P:e?n("Pp"):t("P"),L:e?n("Lp"):t("L"),H:e?n("Hp"):oi};for(let i of Ti.claves){let s=n(i);De[i]=Number.isNaN(s)?0:s}}var Cp=n=>zn(Qe,n.material).lambda,gs=n=>[n.P,n.L,n.H,...xs(n)?[`r${n.recSup||0}/${n.recInt||0}/${n.recExt||0}/${Sn.lambda}`]:[],Cp(n),pn(n)?pn(n).clave:0,n.lamina||0,n.lamina?ms.lambda:"",n.premarco||"",n.camara,Vt.ti,Vt.te,Vt.resolucion].join("|");function Ip(n){let e=zn(Qe,n.material);return fp(wi(n),{mat:{nombre:e.nombre,lambda:e.lambda},pyl:n.pyl,placa:pn(n),camara:n.camara,lamina:ms,recrecido:{nombre:Sn.nombre,lambda:Sn.lambda}})}async function va(n,e){let t=gs(n);if(Yn.has(t)&&Yn.get(t).r)return Yn.get(t);let i=Ip(n),s=await mp(pp(i,{res:Vt.resolucion,ti:Vt.ti,te:Vt.te,mallado:!0}),e),r={r:s,modelo:i,resumen:gp(s,{ti:Vt.ti,te:Vt.te,fRsiMin:Vt.fRsiMin})};for(Yn.set(t,r);Yn.size>8;)Yn.delete(Yn.keys().next().value);let a=!1;for(let o of it)gs(o.cfg)===t&&(o.termico={...r.resumen,clave:t},a=!0);return a&&(or(),jn()),r}function cr(n){let e=gs(n);if(Yn.has(e))return Yn.get(e).resumen;let t=it.find(i=>i.termico&&gs(i.cfg)===e);return t?t.termico:null}var lS=n=>n&&n.stage?`${n.stage==="U"?"C\xE1lculo de U":n.stage==="fRsi"?"C\xE1lculo de fRsi":"Comprobaci\xF3n de malla"} \xB7 iteraci\xF3n ${n.iter??""}`:"Calculando\u2026";async function cS(){if(!Ft)return;let n={...Ft.cfg};q("btnTermico").disabled=!0,q("termEstado").textContent="Calculando con Aislantherm v2\u2026";try{await va(n,e=>{q("termEstado").textContent=lS(e)})}catch(e){q("termEstado").innerHTML=`<span class="ko">Error en el c\xE1lculo: ${mt(e.message)}</span>`}finally{q("btnTermico").disabled=!1,xa()}}function Pp(n){if(!n)return"";let e=[];return n.convergido||e.push('<div class="errbox">C\xE1lculo no convergido: no uses estos valores.</div>'),n.malla!==null&&n.malla>=.01&&e.push(`<div class="warn">Malla: L2D var\xEDa ${On(n.malla*100,2)} % (criterio &lt; 1 %).</div>`),`${e.join("")}
    <div class="kpi"><div class="kpi-l">U<sub>sb</sub></div><div class="kpi-v">${On(n.U,3)} <small>W/(m\xB2K)</small></div></div>
    <div class="kpi ${n.cumpleFRsi?"ok":"bad"}"><div class="kpi-l">f<sub>Rsi</sub></div><div class="kpi-v">${On(n.fRsi,3)}</div><div class="kpi-s">${n.cumpleFRsi?"\u2714 cumple":"\u2718 no cumple"} \u2265 ${On(n.fRsiMin,2)}</div></div>
    <div class="kpi"><div class="kpi-l">\u03B8<sub>si,min</sub></div><div class="kpi-v">${On(n.tsiMin,1)} <small>\xB0C</small></div><div class="kpi-s">${n.ti} / ${n.te} \xB0C</div></div>`}function xa(){let n=!!Ft;if(q("btnTermico").disabled=!n,!n){q("termKpis").innerHTML="",q("campo").hidden=!0,["btnInforme","btnAislantherm","btnProyecto"].forEach(s=>{q(s).disabled=!0});return}let e=Ft.cfg,t=Yn.get(gs(e)),i=cr(e);q("termKpis").innerHTML=Pp(i),q("btnInforme").disabled=!i,q("btnAislantherm").disabled=q("btnProyecto").disabled=!1,t&&t.r?(q("campo").hidden=!1,ru(q("campo"),t.r,t.modelo,Vt)):q("campo").hidden=!0,q("btnTermico").disabled||(q("termEstado").innerHTML=i?`Calculado con el n\xFAcleo Aislantherm ${mt(i.version)} \xB7 malla ${i.malla!==null?On(i.malla*100,2)+" %":"\u2014"} \xB7 \u03BB ${Te(Cp(e),3)} (${mt(zn(Qe,e.material).nombre)})`:"Sin calcular para esta configuraci\xF3n. Tarda unos segundos.")}var _s=new Zl(q("visor"),q("tip"));function an({reencuadrar:n=!1}={}){if(oS(),dS(),!De.personalizada&&Number.isFinite(De.P)&&Number.isFinite(De.L)&&!Zi(De.P,De.L)){let c=ji.L.find(l=>Zi(De.P,l));document.querySelectorAll('input[name="L"]').forEach(l=>{l.checked=Number(l.value)===c}),Kt(`Con profundidad ${De.P} mm solo est\xE1 disponible la pared interior de ${c} mm`),De.L=c}document.querySelectorAll('input[name="L"]').forEach(c=>{let l=Number(c.value),d=Zi(De.P,l);c.disabled=!d,c.closest(".opt").classList.toggle("off",!d),c.closest(".opt").querySelector(".diam").textContent=d?`\xD8 c\xE1mara ${De.P-l-15} mm`:"no disponible"});let e=yc(De,Qe.limites),t=De.ancho+De.apoyoIzq+De.apoyoDer;q("longitudTotal").innerHTML=Number.isFinite(t)?`Longitud total del caj\xF3n: <b>${Te(t)} mm</b> (hueco + apoyos)`:"",q("diamCamara").textContent=Number.isFinite(De.P-De.L)?`\xD8 c\xE1mara del rollo: ${Te(De.P-De.L-15,1)} mm \xB7 altura ${Te(De.H)} mm`:"";let i=De.P+(De.recInt||0)+(De.recExt||0),s=De.H+(De.recSup||0);if(q("recNota").textContent=`Primero el superior (ancho = profundidad del caj\xF3n); despu\xE9s interior y exterior, de la base a la coronaci\xF3n del superior. Espesor de ${xp[0]} a ${xp[1]} mm, en ${Sn.nombre} (\u03BB ${Te(Sn.lambda,3)}).`+(xs(De)&&Number.isFinite(i+s)?` Secci\xF3n total: ${Te(i)} \xD7 ${Te(s)} mm.`:""),q("premarcoNota").textContent=De.premarco?`El caj\xF3n apoya en el dintel del premarco, que queda alojado en la base de la pared interior (holgura ${Te(Yi.holgura,1)} mm). Sustituye al perfil T interior. Las jambas del premarco llevan la funda de EPS (presupuestador de fundas, remate superior \xABcaj\xF3n t\xFAnel\xBB).`:"",q("errores").hidden=!e.length,q("errores").innerHTML=e.length?"<b>Revisa:</b><ul>"+e.map(c=>`<li>${mt(c)}</li>`).join("")+"</ul>":"",document.body.classList.toggle("invalido",e.length>0),q("btnDxf").disabled=q("btnIfc").disabled=q("btnAnadir").disabled=e.length>0,e.length){Ft=null,q("precioLinea").textContent="",q("acustica").innerHTML="",q("persianaRes").innerHTML="",xa();return}let r=wi(De),a=Da(r,De,Qe);Ft={sec:r,pre:a,cfg:{...De}};let o=`${a.medidas.longitud}|${r.envolvente.ancho}|${r.envolvente.alto}`;o!==an.clave&&(n=!0,an.clave=o),_s.construir(r,De,{placa:pn(De),muro:q("muro").checked,obra:ga,ventana:Tp(De),reencuadrar:n,corte:q("corte").checked,posCorte:q("posCorte").value/100}),n&&q("corte").checked&&_s.encuadrarCorte(),mS(r),_S(r),q("seccion").innerHTML=Ua(r,De,$i),q("precioLinea").innerHTML=`${r.catalogo?"":'<span class="badge">Personalizada</span> '}Precio de esta l\xEDnea: <b>${Zt(a.unidad)}</b> /ud \xD7 ${a.cantidad} = <b>${Zt(a.base)}</b> + IVA`,xS(r,a),xa(),sS()}var hS="../An%C3%A1lisis%20viento%20persianas.html",uS=Object.keys(Jt.SISTEMAS).sort((n,e)=>Jt.SISTEMAS[e].tipo.localeCompare(Jt.SISTEMAS[n].tipo)||n.localeCompare(e));q("perSistema").innerHTML=["PUR","EX"].map(n=>`<optgroup label="${n==="PUR"?"Conformadas (CONF)":"Extrusionadas (EXTR)"}">${uS.filter(e=>Jt.SISTEMAS[e].tipo===n).map(e=>{let t=Jt.SISTEMAS[e];return`<option value="${e}">${e} \xB7 cobertura ${t.cobertura} mm${t.densidad==="AD"?" \xB7 alta densidad":""}</option>`}).join("")}</optgroup>`).join("");q("perEje").innerHTML=Jt.EJES.map(n=>`<option value="${n}">\xD8 ${n} mm</option>`).join("");q("vientoZona").innerHTML=Object.entries(Jt.VB_ZONA).map(([n,e])=>`<option value="${n}">${n} \xB7 vb ${e} m/s</option>`).join("");q("vientoEntorno").innerHTML=Object.entries(ap).map(([n,e])=>`<option value="${n}">${mt(e)}</option>`).join("");function Lp(){q("perSistema").value=_t.sistema,q("perEje").value=String(_t.eje),q("vientoOn").checked=_t.on,q("vientoZona").value=_t.zona,q("vientoEntorno").value=_t.entorno,q("vientoAltura").value=_t.altura,cu()}function cu(){q("vientoOpciones").classList.toggle("off",!q("vientoOn").checked);for(let n of["vientoZona","vientoEntorno","vientoAltura"])q(n).disabled=!q("vientoOn").checked}function dS(){let n=JSON.stringify(_t),e=Number(q("vientoAltura").value);_t=Ql({..._t,sistema:q("perSistema").value,eje:q("perEje").value,on:q("vientoOn").checked,zona:q("vientoZona").value,entorno:q("vientoEntorno").value,altura:q("vientoAltura").value.trim()!==""&&e>=bi.altura[0]&&e<=bi.altura[1]?e:_t.altura}),cu(),JSON.stringify(_t)!==n&&(Ap(),it.length&&jn())}var Np={ok:"ok",panos:"aviso",consultar:"aviso","no-cabe":"ko"};function Dp(n){if(!n)return"";let e=n.clase?`clase ${n.clase}`:"por debajo de V2 (se comprueba con V2)";return n.fuera?`${e} \xB7 alto fuera de la tabla ensayada: consultar`:`${e} \xB7 ancho m\xE1x. por pa\xF1o ${Te(n.anchoMax)} mm \u2192 ${n.panos===1?"1 pa\xF1o":`${n.panos} pa\xF1os (gu\xEDa intermedia)`}`}var hu=n=>n?`${n.sistema} con eje \xD8 ${n.eje} (rollo \xD8 ${Te(n.D)} mm)`:"ning\xFAn sistema de la tabla cumple: consultar";function fS(n){if(!n)return'<div class="per-chip">Persiana: sin alto del hueco</div>';let e=n.viento,t=`${mt(n.sistema)} \xD8${n.eje} \xB7 rollo \xD8 ${Te(n.D)}/${Te(n.camara)} mm${n.cabe?"":" NO CABE"}${e?` \xB7 viento ${e.clase||"< V2"}${e.fuera?": consultar":e.panos>1?`: ${e.panos} pa\xF1os`:""}`:""}`;return`<div class="per-chip ${Np[n.estado]}">Persiana: ${t}${n.estado!=="ok"?` \xB7 alternativa: ${mt(hu(n.alternativa))}`:""}</div>`}function pS(n,e){let t=[["Persiana (referencia)",`${mt(_t.sistema)} \xB7 eje \xD8 ${_t.eje} mm${ps(e.alto)?` \xB7 alto ${Te(e.alto)} mm`:" \xB7 sin alto del hueco"}`]];if(!n)return t;t.push(["Rollo de la persiana subida",`\xD8 \u2248 ${Te(n.D)} mm = \u221A(eje\xB2 + k \xB7 alto) en c\xE1mara \xD8 ${Te(n.camara,1)} mm \xB7 ${n.cabe?"cabe":'<b class="ko">NO CABE</b>'}`]);let i=n.viento;return t.push(["Viento (UNE-EN 13659 \xB7 CTE DB-SE-AE)",i?`zona ${i.zona} (vb ${i.vb} m/s), entorno ${i.entorno}, z ${Te(i.altura,1)} m \u2192 p \u2248 ${Te(Math.round(i.pa))} Pa \xB7 ${Dp(i)}`:"sin comprobar"]),n.estado!=="ok"&&t.push(["Alternativa que cumple",mt(hu(n.alternativa))]),t}function mS(n){let e=Tp(De),{D:t,Dmax:i}=jl(e),s=i<=n.rollo.D;q("ventanaFila").classList.toggle("off",!ri.on),q("ventanaCierreTxt").textContent=`${Math.round(ri.cierre*100)} %`,q("rolloInfo").className="obra-info"+(s?"":" ko"),q("rolloInfo").textContent=`${_t.sistema} \xB7 eje \xD8 ${_t.eje} \xB7 alto ${Te(e.alto)} mm${ps(De.alto)?"":" (sin alto del hueco: valor de simulaci\xF3n)"}: rollo subido \xD8 \u2248 ${Te(i)} mm en c\xE1mara \xD8 ${Te(n.rollo.D,1)} mm${s?" \xB7 cabe":" \xB7 NO CABE"} (ahora \xD8 \u2248 ${Te(t)} mm).`;let r=tc(De,n),a;if(!r)a=`<p class="note">Indica el alto del hueco (${Te(bi.alto[0])} a ${Te(bi.alto[1])} mm) para comprobar el rollo${_t.on?" y el viento":""} de esta l\xEDnea.</p>`;else{let o=r.viento,c=Np[r.estado],l={ok:"Cumple",panos:`Necesita ${o&&o.panos} pa\xF1os`,consultar:"Consultar al fabricante","no-cabe":"El rollo no cabe en la c\xE1mara"}[r.estado];a=`<div class="per-res ${c}"><b>${l}</b> <small>\xB7 l\xEDnea en edici\xF3n, hueco ${Te(r.ancho)} \xD7 ${Te(r.alto)} mm</small>
      <ul><li>Rollo subido: \xD8 \u2248 ${Te(r.D)} mm (${mt(r.sistema)}, eje \xD8 ${r.eje}) en c\xE1mara \xD8 ${Te(r.camara,1)} mm \xB7 ${r.cabe?"cabe":"<b>no cabe</b>"}</li>
      ${o?`<li>Viento: p \u2248 ${Te(Math.round(o.pa))} Pa (vb ${o.vb} m/s \xB7 c<sub>e</sub> ${Te(o.ce,2)} \xB7 C<sub>p</sub> ${Te(Jt.CP_PERSIANA,2)} \xB7 z ${Te(o.altura,1)} m) \u2192 ${Dp(o)}</li>`:""}
      ${r.estado!=="ok"?`<li>Alternativa: ${mt(hu(r.alternativa))}</li>`:""}</ul></div>`}q("persianaRes").innerHTML=a,q("vientoNota").textContent=_t.on?"Zona seg\xFAn el mapa de la Figura D.1 del CTE (por ejemplo, Bilbao, A Coru\xF1a y Barcelona: C; Zaragoza, Murcia y Vigo: B; Madrid, Sevilla y Val\xE8ncia: A). Ancho m\xE1ximo por pa\xF1o seg\xFAn las tablas del sistema.":"Sin el viento solo se comprueba que el rollo cabe en la c\xE1mara."}function gS(){let n=_t;return`<p class="note"><b>Persiana:</b> ${mt(n.sistema)}, eje \xD8 ${n.eje} mm; rollo \xD8 = \u221A(eje\xB2 + k \xB7 alto). ${n.on?`<b>Viento</b> (orientativo, no cambia el precio): zona ${n.zona} (vb ${Jt.VB_ZONA[n.zona]} m/s), entorno ${n.entorno}, altura del hueco m\xE1s alto ${Te(n.altura,1)} m, C<sub>p</sub> ${Te(Jt.CP_PERSIANA,2)}; clase seg\xFAn UNE-EN 13659 y ancho m\xE1ximo por pa\xF1o seg\xFAn las tablas del sistema. El fabricante de la persiana debe confirmar el sistema.`:"Resistencia al viento no comprobada."}</p>`}document.addEventListener("click",n=>{let e=n.target.closest("#lnkViento");if(!e)return;let i=(it.length?it.map((r,a)=>({c:r.cfg,ref:r.cfg.referencia||`L\xEDnea ${a+1}`})):[{c:De,ref:De.referencia||"Hueco"}]).filter(r=>ps(r.c.alto)&&r.c.ancho>0).map(r=>({ref:r.ref,planta:+(_t.altura/Jt.ALTURA_PLANTA).toFixed(3),ancho:r.c.ancho,alto:r.c.alto})),s={zona:_t.on?_t.zona:null,aspereza:_t.entorno,altura:_t.altura,sistema:_t.sistema,eje:_t.eje,huecos:i};e.href=`${hS}#presupuestador=${encodeURIComponent(JSON.stringify(s))}`});q("vientoOn").addEventListener("change",cu);var au=(n=De)=>{let e=zn(Qe,n.material).densidad,t=pn(n);return{...Qe.acustica||{},...ms.densidad?{densidadLamina:ms.densidad}:{},...e>0?{densidadEPS:e}:{},...t?{masaPlaca:t.masa}:{},...Sn.densidad>0?{densidadRecrecido:Sn.densidad}:{}}},rr=n=>Te(Math.round(n));function _S(n){let e=Na(n,De,au()),t;if(!e.fiable)t=`<div class="kpi"><div class="kpi-l">D<sub>n,e,A</sub> estimado</div><div class="kpi-v">no estimable</div></div>
    <p class="note">La pared interior sola pesa \u2248 ${Te(e.mInf,1)} kg/m\xB2: por debajo de ${Te(5)} kg/m\xB2 la ley de masa no es aplicable. Marca la placa de yeso o a\xF1ade la l\xE1mina ac\xFAstica para obtener una referencia.</p>`;else{let i="";if(!e.lamina)try{let s=wi({...De,lamina:5}),r=Na(s,De,au());i=` \xB7 con l\xE1mina ac\xFAstica de 5 mm \u2248 ${rr(r.Dne)} dB`}catch{}t=`<div class="kpi"><div class="kpi-l">D<sub>n,e,A</sub> estimado</div><div class="kpi-v">\u2248 ${rr(e.Dne)} <small>dB</small></div><div class="kpi-s">solo referencia</div></div>
    <p class="note">Pared interior: R<sub>A</sub> \u2248 ${rr(e.RA)} dBA (franja inferior ${Te(e.mInf,1)} kg/m\xB2 \u2192 ${rr(e.rInf)} dBA; franja superior sin l\xE1mina ${Te(e.mSup,1)} kg/m\xB2 \u2192 ${rr(e.rSup)} dBA) \xB7 cara interior ${Te(e.S,2)} m\xB2${i}.</p>`}return q("acustica").innerHTML=t+`<div class="warn aviso-ac"><b>Solo como referencia.</b> ${mt(Vu)}${e.pyl?"":" Sin la placa de yeso el valor es todav\xEDa menos fiable."}</div>`,e}function xS(n,e){let t=e.medidas,i=De,s=zn(Qe,i.material),r=[["Tipo",n.catalogo?"Cat\xE1logo":"Personalizada \xB7 requiere revisi\xF3n t\xE9cnica"],["Dimensiones (P \xD7 H \xD7 L)",`${Te(n.P,1)} \xD7 ${Te(n.H,1)} \xD7 ${Te(t.longitud)} mm`],["Recrecidos",xs(i)?`${mt(Sn.nombre)} \u03BB ${Te(Sn.lambda,3)}: ${lu(i)} mm \xB7 ${Te(t.volRecrecido,4)} m\xB3 \xB7 secci\xF3n total ${Te(n.envolvente.ancho,1)} \xD7 ${Te(n.envolvente.alto,1)} mm`:"sin recrecidos"],["Hueco / apoyos",`${i.ancho} mm \xB7 izq. ${i.apoyoIzq} mm \xB7 der. ${i.apoyoDer} mm`],["Pared interior (m\xEDnimo frente al rollo)",`${Te(n.L,1)} mm`],["Pared exterior (m\xEDnimo frente al rollo)","15 mm"],["\xD8 c\xE1mara del rollo",`${Te(n.rollo.D,1)} mm`],["Abertura inferior entre paredes",`${Te(n.b-n.a,1)} mm`],["Material",`${s.nombre} \xB7 \u03BB ${Te(s.lambda,3)} W/(m\xB7K)`],["Testeros",`2 \xD7 OSB ${i.testero} mm`],["Volumen de EPS",`${Te(t.volEPS,4)} m\xB3`],["Premarco",n.premarco?`${mt(n.premarco.nombre)} \xB7 ${Te(n.premarco.D,1)} \xD7 ${Te(n.premarco.H,1)} mm \xB7 alojamiento ${Te(n.premarco.xP,1)} \xD7 ${Te(n.premarco.yP,1)} mm en la base de la pared interior \xB7 sustituye al perfil T interior \xB7 de obra, no se suministra`:"sin premarco"],["L\xE1mina ac\xFAstica (cara del rollo, pared interior)",i.lamina?`${mt(ms.nombre)} ${i.lamina} mm \xB7 ${Te(t.m2Lamina,3)} m\xB2 \xB7 \u03BB ${Te(ms.lambda,3)}`:"sin l\xE1mina"],["Atenuaci\xF3n ac\xFAstica (referencia, no ensayada)",(()=>{let a=Na(n,i,au(i));return a.fiable?`D<sub>n,e,A</sub> \u2248 ${rr(a.Dne)} dB (estimaci\xF3n por ley de masa)`:"no estimable sin placa de yeso ni l\xE1mina"})()],...pS(tc(i,n),i),["Cara interior",pn(i)?`placa de yeso ${pn(i).texto} \xB7 ${Te(pn(i).masa,1)} kg/m\xB2 \xB7 \u03BB ${Te(pn(i).lambda,2)} (obra; solo para el c\xE1lculo, no se suministra)`:"sin placa"]];q("datos").innerHTML=r.map(([a,o])=>`<tr><th>${a}</th><td>${o}</td></tr>`).join("")}function Op(n,e){let t=zn(Qe,n.material);return`${n.personalizada?'<span class="badge">Personalizada</span> ':""}P ${Te(n.P,1)} \xB7 H ${Te(n.H,1)} \xB7 pared int. ${Te(n.L,1)} mm<br>
    <small>L ${Te(n.ancho+n.apoyoIzq+n.apoyoDer)} mm (hueco ${n.ancho}${ps(n.alto)?` \xD7 ${n.alto}`:""} + ${n.apoyoIzq}/${n.apoyoDer}) \xB7 ${mt(t.nombre)} \xB7 testeros ${n.testero} mm${xs(n)?` \xB7 recrecidos ${lu(n)} mm`:""}${n.lamina?` \xB7 l\xE1mina ac\xFAstica ${n.lamina} mm`:""}${n.premarco?` \xB7 sobre premarco ${mt(rS(n.premarco))}`:""}${pn(n)?` \xB7 PYL ${pn(n).texto} (c\xE1lculo)`:""}</small>${e===void 0?"":fS(e)}`}function uu(n){try{let e=wi(n.cfg);return{sec:e,pre:Da(e,n.cfg,Qe),err:yc(n.cfg,Qe.limites),per:tc(n.cfg,e)}}catch(e){return{err:[e.message]}}}function jn(){if(q("nLineas").textContent=it.length?`${it.length} l\xEDnea${it.length>1?"s":""}`:"",["btnTermTodas","btnDxfTodas","btnIfcTodas","btnAislanthermTodas","btnImprimir","btnExportar","btnVaciar"].forEach(i=>{q(i).disabled=!it.length}),!it.length){q("lineas").innerHTML='<p class="note">Todav\xEDa no hay l\xEDneas. Configura un caj\xF3n y pulsa \xABA\xF1adir al presupuesto\xBB. Puedes a\xF1adir tantas como ventanas tenga la obra.</p>',ya();return}let n=[],e='<div class="tabla-scroll"><table class="t lineas"><tr><th>#</th><th>Referencia</th><th>Configuraci\xF3n</th><th>T\xE9rmica</th><th class="r">Cant.</th><th class="r">Precio ud.</th><th class="r">Importe</th><th></th></tr>';it.forEach((i,s)=>{let{pre:r,err:a,per:o}=uu(i);r&&!a.length&&n.push(r.base);let c=i.termico&&gs(i.cfg)===i.termico.clave?i.termico:cr(i.cfg)||null,l=c?`<span class="${c.cumpleFRsi?"":"ko"}">U ${On(c.U,3)}<br>f<sub>Rsi</sub> ${On(c.fRsi,3)}</span>`:`<button class="btn btn-out btn-xs" data-acc="term" data-i="${s}" type="button">Calcular</button>`;e+=`<tr class="${vn===s?"editando":""}"><td>${s+1}</td><td>${mt(i.cfg.referencia)||"\u2014"}</td><td>${Op(i.cfg,o)}${a.length?`<div class="ko">${mt(a.join(" \xB7 "))}</div>`:""}</td>
      <td class="term">${l}</td><td class="r">${i.cfg.cantidad}</td><td class="r">${r?Zt(r.unidad):"\u2014"}</td><td class="r"><b>${r?Zt(r.base):"\u2014"}</b></td>
      <td class="acc"><button class="btn btn-out btn-xs" data-acc="editar" data-i="${s}" type="button">Editar</button><button class="btn btn-out btn-xs" data-acc="dup" data-i="${s}" type="button">Duplicar</button><button class="btn btn-out btn-xs" data-acc="dxf" data-i="${s}" type="button">DXF</button><button class="btn btn-out btn-xs" data-acc="ifc" data-i="${s}" type="button">BIM</button><button class="btn btn-out btn-xs" data-acc="informe" data-i="${s}" type="button">Informe</button><button class="btn btn-out btn-xs del" data-acc="borrar" data-i="${s}" type="button" aria-label="Eliminar l\xEDnea ${s+1}">\u2715</button></td></tr>`});let t=Oa(n,Qe);e+=`<tr class="subt"><td colspan="6">Base imponible</td><td class="r">${Zt(t.base)}</td><td></td></tr>
        <tr class="subt"><td colspan="6">IVA ${Te(Qe.iva*100)} %</td><td class="r">${Zt(t.iva)}</td><td></td></tr>
        <tr class="total"><td colspan="6">TOTAL</td><td class="r">${Zt(t.total)}</td><td></td></tr></table></div>`,q("lineas").innerHTML=e,ya()}function yS(){if(!Ft)return;let n=cr(Ft.cfg),e={cfg:{...Ft.cfg},termico:n?{...n,clave:gs(Ft.cfg)}:null};vn!==null?(it[vn]={...it[vn],...e},Kt(`L\xEDnea ${vn+1} actualizada`),hr()):(it.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),...e}),Kt(`L\xEDnea ${it.length} a\xF1adida al presupuesto`),q("referencia").value=""),or(),jn(),an()}function vS(n){vn=n,De={...lr(),...it[n].cfg},ic(),q("modoEdicion").hidden=!1,q("modoEdicion").innerHTML=`Editando la <b>l\xEDnea ${n+1}</b>${it[n].cfg.referencia?" \xB7 "+mt(it[n].cfg.referencia):""}`,q("btnAnadir").textContent=`Guardar cambios en la l\xEDnea ${n+1}`,q("btnCancelar").hidden=!1,an({reencuadrar:!0}),jn(),window.scrollTo({top:0,behavior:"smooth"})}function hr(){vn=null,q("modoEdicion").hidden=!0,q("btnAnadir").textContent="A\xF1adir al presupuesto",q("btnCancelar").hidden=!0,jn()}q("lineas").addEventListener("click",async n=>{let e=n.target.closest("button[data-acc]");if(!e)return;let t=Number(e.dataset.i),i=it[t];if(e.dataset.acc==="editar")vS(t);else if(e.dataset.acc==="dup")it.splice(t+1,0,{...JSON.parse(JSON.stringify(i)),id:Date.now().toString(36)}),or(),jn(),Kt(`L\xEDnea ${t+1} duplicada`);else if(e.dataset.acc==="borrar"){if(!confirm(`\xBFEliminar la l\xEDnea ${t+1}${i.cfg.referencia?" ("+i.cfg.referencia+")":""}?`))return;it.splice(t,1),vn===t?hr():vn!==null&&vn>t&&vn--,or(),jn()}else if(e.dataset.acc==="dxf")du([{cfg:i.cfg,titulo:`L\xEDnea ${t+1}`}]);else if(e.dataset.acc==="ifc")fu([{cfg:i.cfg,titulo:`L\xEDnea ${t+1}`}]);else if(e.dataset.acc==="term"){e.disabled=!0,e.textContent="\u2026";try{await va(i.cfg)}catch(s){Kt("Error: "+s.message)}jn(),xa()}else e.dataset.acc==="informe"&&kp(i.cfg,`L\xEDnea ${t+1}`)});async function SS(){let n=q("btnTermTodas");n.disabled=!0;try{for(let e=0;e<it.length;e++)if(!cr(it[e].cfg)){n.textContent=`Calculando ${e+1}/${it.length}\u2026`;try{await va(it[e].cfg)}catch(t){Kt(`L\xEDnea ${e+1}: ${t.message}`)}}}finally{n.textContent="Calcular t\xE9rmica de todas",n.disabled=!1,jn(),xa()}}function Sa(n,e,t){let i=document.createElement("a");i.href=URL.createObjectURL(new Blob([e],{type:t})),i.download=n,document.body.appendChild(i),i.click(),setTimeout(()=>{URL.revokeObjectURL(i.href),i.remove()},1e3)}var ec=n=>(n||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^\w-]+/g,"_").slice(0,30);function du(n){let e=n.map(({cfg:s,titulo:r})=>({sec:wi(s),cfg:{...s,fecha:vp(),catalogoPlacas:$i},titulo:r})),t,i;if(e.length===1){let{sec:s,cfg:r,titulo:a}=e[0];i=e[0].titulo?gc(e):Fu(s,r),t=`cajon_tunel_P${s.P}_L${s.L}_H${s.H}${xs(r)?`_R${r.recSup||0}-${r.recInt||0}-${r.recExt||0}`:""}_${r.ancho+r.apoyoIzq+r.apoyoDer}mm${r.referencia?"_"+ec(r.referencia):""}${a?"_"+ec(a):""}.dxf`}else i=gc(e),t=`presupuesto_cajon_tunel_${e.length}_lineas.dxf`;Sa(t,Uu(i),"application/dxf"),Kt(`DXF descargado: ${t}`)}function fu(n){let e=n.map(({cfg:a,titulo:o})=>{let c=wi(a),l=zn(Qe,a.material);return{sec:c,cfg:a,pre:Da(c,a,Qe),termico:cr(a),titulo:o,matEPS:{nombre:l.nombre,lambda:l.lambda,densidad:l.densidad},matRec:{nombre:Sn.nombre,lambda:Sn.lambda,densidad:Sn.densidad},lamina:ms,placa:pn(a),persiana:tc(a,c),cp:Jt.CP_PERSIANA}}),t=e.filter(a=>!a.termico).length,i=e[0].cfg,s=e[0].sec,r=e.length===1?`cajon_tunel_P${s.P}_L${s.L}_H${s.H}_${i.ancho+i.apoyoIzq+i.apoyoDer}mm${i.referencia?"_"+ec(i.referencia):""}${e[0].titulo?"_"+ec(e[0].titulo):""}.ifc`:`presupuesto_cajon_tunel_${e.length}_lineas.ifc`;Sa(r,zu(e,{nombreArchivo:r,condiciones:Vt,nucleo:Kl}),"application/x-step"),Kt(`BIM descargado: ${r}${t?` \xB7 ${t===1&&e.length===1?"sin":t+" sin"} resultados t\xE9rmicos (calcula antes para incluirlos)`:""}`)}function Up(n){return _p(n.map(({cfg:e,titulo:t})=>({nombre:`${t?t+" \xB7 ":""}${e.referencia?e.referencia+" \xB7 ":""}P${e.P} L${e.L} H${e.H}${xs(e)?` \xB7 rec. ${e.recSup||0}/${e.recInt||0}/${e.recExt||0}`:""}`,modelo:Ip(e),ti:Vt.ti,te:Vt.te})))}function Fp(n){let e=JSON.stringify(Up(n));try{localStorage.setItem(Kv,e)}catch{Sa("Aislantherm_v2_cajon.json",e,"application/json"),Kt("No se pudo pasar directamente: abre el .json descargado en Aislantherm v2");return}window.open(Qv,"_blank")}function Bp(n,e){q("impresion").className="impresion "+e,q("impresion").innerHTML=n,setTimeout(()=>window.print(),60)}var zp=n=>`<div class="f-cab"><span class="logo">AISLAN<b>TECH</b></span><div><b>${n}</b><br>${vp()}</div></div>`;async function kp(n,e=""){Kt("Preparando el informe t\xE9rmico\u2026");let t;try{t=await va(n)}catch(d){Kt("Error en el c\xE1lculo: "+d.message);return}let i=t.resumen,s=wi(n),r=zn(Qe,n.material),a=document.createElement("canvas");a.width=1100,a.height=900,ru(a,t.r,t.modelo,Vt);let o=t.r,c=Object.values(t.modelo.materiales),l=`${zp("Informe t\xE9rmico \xB7 caj\xF3n t\xFAnel a medida")}
  <h3>${mt(e)}${n.referencia?" \xB7 "+mt(n.referencia):""}</h3>
  <p>${s.catalogo?"Secci\xF3n de cat\xE1logo":"<b>Secci\xF3n personalizada (pendiente de revisi\xF3n t\xE9cnica)</b>"}: profundidad ${Te(s.P,1)} mm, altura ${Te(s.H,1)} mm, pared interior ${Te(s.L,1)} mm, \xD8 c\xE1mara del rollo ${Te(s.rollo.D,1)} mm. Longitud ${Te(n.ancho+n.apoyoIzq+n.apoyoDer)} mm.${xs(n)?` Recrecidos de ${mt(Sn.nombre)} (\u03BB ${Te(Sn.lambda,3)}): ${lu(n)} mm; secci\xF3n total ${Te(s.envolvente.ancho,1)} \xD7 ${Te(s.envolvente.alto,1)} mm.`:""}</p>
  <div class="kpis imp">${Pp(i)}<div class="kpi"><div class="kpi-l">L<sup>2D</sup></div><div class="kpi-v">${On(i.L2D,4)} <small>W/(m\xB7K)</small></div></div></div>
  <div class="f-g"><img src="${a.toDataURL("image/png")}" alt="Campo de temperaturas"><div>${Ua(s,n,$i)}</div></div>
  <h3>Materiales</h3>
  <table class="t">${c.map(d=>`<tr><th>${mt(d.nombre)}</th><td>${d.kind==="solid"?"\u03BB = "+Te(d.k,3)+" W/(m\xB7K)":d.kind==="cav_vent"?"ambiente exterior, Rs = 0,13 m\xB2K/W":d.kind==="cav_slight"?"2 \xB7 \u03BBeq (ISO 10077-2)":"\u03BBeq seg\xFAn ISO 10077-2 (cavidad no ventilada)"}</td></tr>`).join("")}</table>
  <h3>Condiciones y m\xE9todo</h3>
  <table class="t">
    <tr><th>Temperaturas</th><td>\u03B8i = ${Vt.ti} \xB0C \xB7 \u03B8e = ${Vt.te} \xB0C</td></tr>
    <tr><th>U (ISO 10077-2)</th><td>Rsi = 0,13 \xB7 Rse = 0,04 m\xB2K/W \xB7 U = L2D / altura de la cara interior (${Te(s.envolvente.alto,1)} mm)</td></tr>
    <tr><th>fRsi (ISO 13788)</th><td>Rsi = 0,25 m\xB2K/W \xB7 criterio fRsi \u2265 ${Te(Vt.fRsiMin,2)}</td></tr>
    <tr><th>Contornos</th><td>Cara interior: ${pn(n)?`placa de yeso ${mt(pn(n).texto)}, \u03BB ${Te(pn(n).lambda,2)}`:"EPS sin placa"} (Rsi) \xB7 cara exterior (Rse) \xB7 base y coronaci\xF3n adiab\xE1ticas (caj\xF3n aislado)</td></tr>
    <tr><th>C\xE1lculo</th><td>Diferencias finitas 2D, gradiente conjugado \xB7 resoluci\xF3n ${i.res||Vt.resolucion} \xB7 convergencia ${i.convergido?"OK":"NO"} (balance U ${o.conv.U.balance.toExponential(1)}) \xB7 independencia de malla \u0394L2D ${i.malla!==null?On(i.malla*100,2)+" %":"\u2014"} (criterio &lt; 1 %)</td></tr>
    <tr><th>Software</th><td>N\xFAcleo Aislantherm ${mt(Kl)}. Bater\xEDa de verificaci\xF3n con soluciones exactas (muro multicapa, Laplace 2D, \u03BBeq de cavidades, regiones anidadas): 9/9 casos OK.</td></tr>
  </table>
  <p class="note"><b>Alcance.</b> C\xE1lculo del caj\xF3n aislado, con base y coronaci\xF3n adiab\xE1ticas. No incluye el puente t\xE9rmico de su instalaci\xF3n en obra (muro, dintel, carpinter\xEDa, gu\xEDa). Para \u03A8 y el fRsi en obra hay que modelar el encuentro completo en Aislantherm v2. Los \u03BB son ${Qe.ejemplo?"orientativos":"los de la tarifa"}: para documentaci\xF3n oficial usa el \u03BBD declarado (DoP) del material.${s.catalogo?"":" La geometr\xEDa personalizada se genera con las reglas del modelo CAD de cat\xE1logo y debe revisarse antes de fabricar."}</p>`;Bp(l,"informe")}function MS(){let n=[],e="";it.forEach((i,s)=>{let{sec:r,pre:a,per:o}=uu(i);if(!a)return;n.push(a.base);let c=cr(i.cfg);e+=`<tr><td>${s+1}</td><td class="mini">${Ua(r,i.cfg,$i)}</td><td><b>${mt(i.cfg.referencia)||"\u2014"}</b><br>${Op(i.cfg,o)}</td>
      <td>${c?`U ${On(c.U,3)}<br>fRsi ${On(c.fRsi,3)}`:"\u2014"}</td><td class="r">${i.cfg.cantidad}</td><td class="r">${Zt(a.unidad)}</td><td class="r">${Zt(a.base)}</td></tr>`});let t=Oa(n,Qe);Bp(`${zp("Presupuesto \xB7 caj\xF3n t\xFAnel a medida")}
    <table class="t lineas"><tr><th>#</th><th>Secci\xF3n</th><th>Configuraci\xF3n</th><th>T\xE9rmica</th><th class="r">Cant.</th><th class="r">Precio ud.</th><th class="r">Importe</th></tr>${e}
    <tr class="subt"><td colspan="6">Base imponible</td><td class="r">${Zt(t.base)}</td></tr><tr class="subt"><td colspan="6">IVA ${Te(Qe.iva*100)} %</td><td class="r">${Zt(t.iva)}</td></tr>
    <tr class="total"><td colspan="6">TOTAL</td><td class="r">${Zt(t.total)}</td></tr></table>
    <p class="note">${Qe.ejemplo?"<b>TARIFA DE EJEMPLO, sin validez comercial.</b> ":""}Precio orientativo sujeto a revisi\xF3n t\xE9cnica. U y fRsi: caj\xF3n aislado, c\xE1lculo Aislantherm v2 (Rsi 0,13 / 0,25; \u03B8i ${Vt.ti} \xB0C, \u03B8e ${Vt.te} \xB0C). Las l\xEDneas personalizadas requieren revisi\xF3n t\xE9cnica antes de fabricar.</p>${gS()}`,"presupuesto")}function bS(){Sa(`presupuesto_cajon_tunel_${new Date().toISOString().slice(0,10)}.json`,JSON.stringify({formato:"aislantech-presupuesto-cajon",version:2,fecha:new Date().toISOString(),persiana:_t,lineas:it},null,1),"application/json")}function ES(n){let e=new FileReader;e.onload=()=>{try{let t=JSON.parse(e.result);if(t.formato!=="aislantech-presupuesto-cajon"||!Array.isArray(t.lineas))throw new Error("no es un presupuesto de caj\xF3n t\xFAnel");let i=t.lineas.filter(s=>s&&s.cfg).map(s=>({id:s.id||Date.now().toString(36),cfg:{...lr(),...s.cfg},termico:s.termico||null}));if(it.length&&!confirm(`\xBFSustituir las ${it.length} l\xEDneas actuales por las ${i.length} del archivo?`))return;it=i,t.persiana&&(_t=Ql(t.persiana),Ap(),Lp()),hr(),or(),an(),Kt(`${i.length} l\xEDneas cargadas${t.persiana?" (con su persiana y viento)":""}`)}catch(t){Kt("Archivo no v\xE1lido: "+t.message)}},e.readAsText(n)}function Kt(n){let e=q("toast");e.textContent=n,e.classList.add("on"),clearTimeout(Kt._t),Kt._t=setTimeout(()=>e.classList.remove("on"),2800)}q("form").addEventListener("input",n=>{n.target.name!=="tipoSec"&&an()});q("form").addEventListener("change",n=>{n.target.name==="tipoSec"&&(n.target.value==="per"&&(q("Pp").value=De.P,q("Lp").value=De.L,q("Hp").value=De.H||oi),Rp()),an()});q("form").addEventListener("submit",n=>n.preventDefault());q("btnAnadir").addEventListener("click",yS);q("btnCancelar").addEventListener("click",()=>{hr(),De=lr(),ic(),an({reencuadrar:!0})});q("btnDxf").addEventListener("click",()=>Ft&&du([{cfg:Ft.cfg}]));q("btnIfc").addEventListener("click",()=>Ft&&fu([{cfg:Ft.cfg}]));q("btnIfcTodas").addEventListener("click",()=>fu(it.map((n,e)=>({cfg:n.cfg,titulo:`L\xEDnea ${e+1}`}))));q("btnTermico").addEventListener("click",cS);q("btnInforme").addEventListener("click",()=>Ft&&kp(Ft.cfg,vn!==null?`L\xEDnea ${vn+1}`:"Configuraci\xF3n en edici\xF3n"));q("btnAislantherm").addEventListener("click",()=>Ft&&Fp([{cfg:Ft.cfg}]));q("btnProyecto").addEventListener("click",()=>Ft&&Sa("Aislantherm_v2_cajon.json",JSON.stringify(Up([{cfg:Ft.cfg}])),"application/json"));q("btnTermTodas").addEventListener("click",SS);q("btnDxfTodas").addEventListener("click",()=>du(it.map((n,e)=>({cfg:n.cfg,titulo:`L\xEDnea ${e+1}`}))));q("btnAislanthermTodas").addEventListener("click",()=>Fp(it.map((n,e)=>({cfg:n.cfg,titulo:`L\xEDnea ${e+1}`}))));q("btnImprimir").addEventListener("click",MS);q("btnExportar").addEventListener("click",bS);q("fichImportar").addEventListener("change",n=>{n.target.files[0]&&ES(n.target.files[0]),n.target.value=""});q("btnVaciar").addEventListener("click",()=>{confirm("\xBFVaciar el presupuesto? Se eliminan todas las l\xEDneas.")&&(it=[],hr(),or(),jn())});q("muro").addEventListener("change",()=>an());q("corte").addEventListener("change",()=>{q("posCorte").disabled=!q("corte").checked,an(),q("corte").checked?_s.encuadrarCorte():_s.encuadrar()});q("posCorte").addEventListener("input",()=>an());q("btnEncuadrar").addEventListener("click",()=>q("corte").checked?_s.encuadrarCorte():_s.encuadrar());q("btnReiniciar").addEventListener("click",()=>{hr(),De=lr(),ic(),an({reencuadrar:!0})});q("btnEnlace").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(location.href),Kt("Enlace copiado: abre esta misma configuraci\xF3n")}catch{Kt("No se pudo copiar; copia la direcci\xF3n de la barra del navegador")}});var AS={obraMuro:["muro",100,1e3],obraHolgura:["holgura",0,300],obraCanto:["canto",100,600]};for(let[n,[e,t,i]]of Object.entries(AS))q(n).value=ga[e],q(n).addEventListener("input",()=>{let s=Number(q(n).value);if(!(!Number.isFinite(s)||s<t||s>i)){ga[e]=s;try{localStorage.setItem(Mp,JSON.stringify(ga))}catch{}an()}});q("ventana").checked=ri.on;q("ventanaCierre").value=Math.round(ri.cierre*100);function Vp(){ri.on=q("ventana").checked,ri.cierre=Number(q("ventanaCierre").value)/100,nS(),an()}q("ventanaCierre").addEventListener("input",Vp);q("ventana").addEventListener("change",()=>{Vp(),q("corte").checked||_s.encuadrar()});function Gp(){q("pylOpciones").classList.toggle("off",!q("pyl").checked);for(let n of["pylCapas","pylEspesor","pylTipo"])q(n).disabled=!q("pyl").checked}q("pyl").addEventListener("change",Gp);var Hp=()=>q("obraFila").classList.toggle("off",!q("muro").checked);q("muro").addEventListener("change",Hp);var TS=(Qe.servidorPrecios||"").replace(/\/api\/precios-cajon$/,"/api/order-cajon"),wS="2026-12b",pu="aislantech.presupuestador.cajon.cliente",$p=["nombre","email","telefono","direccion","cp","facturacion"],ar=(()=>{try{return JSON.parse(localStorage.getItem(pu))||{}}catch{return{}}})();for(let n of $p)q("c_"+n).value=ar[n]||"",q("c_"+n).addEventListener("input",()=>{ar[n]=q("c_"+n).value;try{localStorage.setItem(pu,JSON.stringify(ar))}catch{}ya()});q("entrega").value=ar.entrega==="taller"?"taller":"envio";q("acepto").addEventListener("change",()=>ya());q("entrega").addEventListener("change",()=>{ar.entrega=q("entrega").value;try{localStorage.setItem(pu,JSON.stringify(ar))}catch{}ya()});function Wp(){let n=it.map(uu),e=n.every(i=>i.pre&&!i.err.length),t=Hu(n.filter(i=>i.pre).map(i=>i.pre.base),Qe,q("entrega").value);return{calc:n,validas:e,t}}function ya(){let{validas:n,t:e}=Wp(),t=q("entrega").value==="taller";document.querySelectorAll(".pedido .envio").forEach(s=>s.classList.toggle("off",t)),q("totalesPedido").innerHTML=`<tr><td>Cajones (${it.length} l\xEDnea${it.length===1?"":"s"})</td><td class="r">${Zt(e.subtotal)}</td></tr>
    <tr><td>${t?"Portes (recogida en taller)":"Portes a Espa\xF1a peninsular"}</td><td class="r">${Zt(e.portes)}</td></tr>
    <tr><td>Base imponible</td><td class="r">${Zt(e.base)}</td></tr><tr><td>IVA ${Te(Qe.iva*100)} %</td><td class="r">${Zt(e.iva)}</td></tr>
    <tr class="total"><td>Total</td><td class="r">${Zt(e.total)}</td></tr>`;let i=it.length?n?Qe.preciosServidor?"":"No se han podido cargar los precios vigentes: recarga la p\xE1gina.":"Corrige las l\xEDneas marcadas en rojo.":"A\xF1ade al menos un caj\xF3n al presupuesto.";q("btnPedido").disabled=!!i||_a,_a||(q("msgPedido").className="note"+(i&&it.length?" ko":""),q("msgPedido").textContent=i||"Pago seguro con tarjeta a trav\xE9s de Redsys. Te enviamos la confirmaci\xF3n por email.")}var RS=n=>/^\d{5}$/.test(n)&&+n.slice(0,2)>=1&&+n.slice(0,2)<=50&&![7,35,38].includes(+n.slice(0,2)),_a=!1;q("btnPedido").addEventListener("click",async()=>{if(_a)return;let n=(d,p=!0)=>{q("msgPedido").className="note"+(p?" ko":""),q("msgPedido").textContent=d};if(vn!==null)return n("Guarda o cancela la l\xEDnea que est\xE1s editando antes de pagar.");let e=Object.fromEntries($p.map(d=>[d,String(q("c_"+d).value||"").trim()])),t=q("entrega").value,i=t==="taller";if(!e.nombre||!e.telefono||!i&&!e.direccion)return n(i?"Completa nombre, email y tel\xE9fono.":"Completa nombre, email, tel\xE9fono y direcci\xF3n de entrega.");if(!/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(e.email))return n("El email no es v\xE1lido.");if(!i&&!RS(e.cp))return n("Solo enviamos a Espa\xF1a peninsular: revisa el c\xF3digo postal (no Baleares, Canarias, Ceuta ni Melilla).");if(!q("acepto").checked)return n("Debes aceptar las condiciones de contrataci\xF3n.");let{calc:s,validas:r,t:a}=Wp();if(!it.length||!r)return n("Revisa las l\xEDneas del presupuesto.");let o=nc(),c={};for(let d of it)d.cfg.premarco&&o[d.cfg.premarco]&&(c[d.cfg.premarco]=o[d.cfg.premarco]);let l=new FormData;l.append("items",JSON.stringify(it.map((d,p)=>({cfg:d.cfg,base:s[p].pre.base})))),l.append("premarcos",JSON.stringify(c)),l.append("cliente",JSON.stringify({nombre:e.nombre,email:e.email,telefono:e.telefono,direccion:i?"":`${e.direccion}, ${e.cp}`,codigoPostal:i?"":e.cp,facturacion:e.facturacion,aceptaCondiciones:!0,versionCondiciones:wS,fechaAceptacion:new Date().toISOString()})),l.append("entrega",t),l.append("total",a.total.toFixed(2)),_a=!0,q("btnPedido").disabled=!0,n("Preparando el pago seguro\u2026",!1);try{let d=await fetch(TS,{method:"POST",body:l}),p=await d.text();if(!d.ok)throw new Error(p||`Error del servidor (${d.status})`);let f=document.createElement("div");f.hidden=!0,f.innerHTML=p,document.body.appendChild(f);let m=f.querySelector("form");if(!m)throw f.remove(),new Error("respuesta sin formulario de pago");n("Redirigiendo a la pasarela de pago\u2026",!1),m.submit()}catch(d){_a=!1,n("No se ha podido iniciar el pago: "+d.message+" Si el problema contin\xFAa, escr\xEDbenos a info@aislantech.es."),q("btnPedido").disabled=!1}});async function CS(){if(!Qe.servidorPrecios)return;let n=new AbortController,e=setTimeout(()=>n.abort(),4e3);try{let t=await fetch(Qe.servidorPrecios,{cache:"no-store",signal:n.signal});if(!t.ok)throw new Error("HTTP "+t.status);let i=await t.json();if(Gu(Qe,i),Qe.preciosServidor=!0,i.origen!=="panel")return;Qe.ejemplo=!1,Qe.origenPrecios="Tarifa vigente"+(i.actualizado?` (actualizada el ${new Date(i.actualizado).toLocaleDateString("es-ES")}).`:".")}catch(t){console.warn("Precios del servidor no disponibles; se usa config/tarifas.js:",t.message)}finally{clearTimeout(e)}}Jv&&document.body.classList.add("interno");q("muro").checked=Qe.porDefecto.muro!==!1;Hp();var IS=(async()=>{await CS(),q("avisoTarifa").hidden=!Qe.ejemplo,q("origenPrecios").textContent=Qe.origenPrecios||"",ic(),Lp(),an({reencuadrar:!0}),jn()})();window.PRESUPUESTADOR={estado:()=>Ft,lineas:()=>it,persiana:()=>_t,actualizar:an,termica:va,cache:Yn,listo:IS,tarifa:Qe};})();
/*! Bundled license information:

polygon-clipping/dist/polygon-clipping.umd.js:
  (**
   * splaytree v3.1.2
   * Fast Splay tree for Node and browser
   *
   * @author Alexander Milevski <info@w8r.name>
   * @license MIT
   * @preserve
   *)
  (*! *****************************************************************************
      Copyright (c) Microsoft Corporation. All rights reserved.
      Licensed under the Apache License, Version 2.0 (the "License"); you may not use
      this file except in compliance with the License. You may obtain a copy of the
      License at http://www.apache.org/licenses/LICENSE-2.0
  
      THIS CODE IS PROVIDED ON AN *AS IS* BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
      KIND, EITHER EXPRESS OR IMPLIED, INCLUDING WITHOUT LIMITATION ANY IMPLIED
      WARRANTIES OR CONDITIONS OF TITLE, FITNESS FOR A PARTICULAR PURPOSE,
      MERCHANTABLITY OR NON-INFRINGEMENT.
  
      See the Apache Version 2.0 License for specific language governing permissions
      and limitations under the License.
      ***************************************************************************** *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
