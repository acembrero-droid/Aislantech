(()=>{var um=Object.create;var Iu=Object.defineProperty;var dm=Object.getOwnPropertyDescriptor;var fm=Object.getOwnPropertyNames;var pm=Object.getPrototypeOf,mm=Object.prototype.hasOwnProperty;var gm=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var _m=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of fm(e))!mm.call(n,s)&&s!==t&&Iu(n,s,{get:()=>e[s],enumerable:!(i=dm(e,s))||i.enumerable});return n};var xm=(n,e,t)=>(t=n!=null?um(pm(n)):{},_m(e||!n||!n.__esModule?Iu(t,"default",{value:n,enumerable:!0}):t,n));var Nu=gm((hc,uc)=>{(function(n,e){typeof hc=="object"&&typeof uc<"u"?uc.exports=e():typeof define=="function"&&define.amd?define(e):(n=typeof globalThis<"u"?globalThis:n||self,n.polygonClipping=e())})(hc,(function(){"use strict";function n(U,u){var h={label:0,sent:function(){if(b[0]&1)throw b[1];return b[1]},trys:[],ops:[]},v,w,b,O;return O={next:F(0),throw:F(1),return:F(2)},typeof Symbol=="function"&&(O[Symbol.iterator]=function(){return this}),O;function F(L){return function(K){return D([L,K])}}function D(L){if(v)throw new TypeError("Generator is already executing.");for(;h;)try{if(v=1,w&&(b=L[0]&2?w.return:L[0]?w.throw||((b=w.return)&&b.call(w),0):w.next)&&!(b=b.call(w,L[1])).done)return b;switch(w=0,b&&(L=[L[0]&2,b.value]),L[0]){case 0:case 1:b=L;break;case 4:return h.label++,{value:L[1],done:!1};case 5:h.label++,w=L[1],L=[0];continue;case 7:L=h.ops.pop(),h.trys.pop();continue;default:if(b=h.trys,!(b=b.length>0&&b[b.length-1])&&(L[0]===6||L[0]===2)){h=0;continue}if(L[0]===3&&(!b||L[1]>b[0]&&L[1]<b[3])){h.label=L[1];break}if(L[0]===6&&h.label<b[1]){h.label=b[1],b=L;break}if(b&&h.label<b[2]){h.label=b[2],h.ops.push(L);break}b[2]&&h.ops.pop(),h.trys.pop();continue}L=u.call(U,h)}catch(K){L=[6,K],w=0}finally{v=b=0}if(L[0]&5)throw L[1];return{value:L[0]?L[1]:void 0,done:!0}}}var e=(function(){function U(u,h){this.next=null,this.key=u,this.data=h,this.left=null,this.right=null}return U})();function t(U,u){return U>u?1:U<u?-1:0}function i(U,u,h){for(var v=new e(null,null),w=v,b=v;;){var O=h(U,u.key);if(O<0){if(u.left===null)break;if(h(U,u.left.key)<0){var F=u.left;if(u.left=F.right,F.right=u,u=F,u.left===null)break}b.left=u,b=u,u=u.left}else if(O>0){if(u.right===null)break;if(h(U,u.right.key)>0){var F=u.right;if(u.right=F.left,F.left=u,u=F,u.right===null)break}w.right=u,w=u,u=u.right}else break}return w.right=u.left,b.left=u.right,u.left=v.right,u.right=v.left,u}function s(U,u,h,v){var w=new e(U,u);if(h===null)return w.left=w.right=null,w;h=i(U,h,v);var b=v(U,h.key);return b<0?(w.left=h.left,w.right=h,h.left=null):b>=0&&(w.right=h.right,w.left=h,h.right=null),w}function r(U,u,h){var v=null,w=null;if(u){u=i(U,u,h);var b=h(u.key,U);b===0?(v=u.left,w=u.right):b<0?(w=u.right,u.right=null,v=u):(v=u.left,u.left=null,w=u)}return{left:v,right:w}}function a(U,u,h){return u===null?U:(U===null||(u=i(U.key,u,h),u.left=U),u)}function o(U,u,h,v,w){if(U){v(""+u+(h?"\u2514\u2500\u2500 ":"\u251C\u2500\u2500 ")+w(U)+`
`);var b=u+(h?"    ":"\u2502   ");U.left&&o(U.left,b,!1,v,w),U.right&&o(U.right,b,!0,v,w)}}var l=(function(){function U(u){u===void 0&&(u=t),this._root=null,this._size=0,this._comparator=u}return U.prototype.insert=function(u,h){return this._size++,this._root=s(u,h,this._root,this._comparator)},U.prototype.add=function(u,h){var v=new e(u,h);this._root===null&&(v.left=v.right=null,this._size++,this._root=v);var w=this._comparator,b=i(u,this._root,w),O=w(u,b.key);return O===0?this._root=b:(O<0?(v.left=b.left,v.right=b,b.left=null):O>0&&(v.right=b.right,v.left=b,b.right=null),this._size++,this._root=v),this._root},U.prototype.remove=function(u){this._root=this._remove(u,this._root,this._comparator)},U.prototype._remove=function(u,h,v){var w;if(h===null)return null;h=i(u,h,v);var b=v(u,h.key);return b===0?(h.left===null?w=h.right:(w=i(u,h.left,v),w.right=h.right),this._size--,w):h},U.prototype.pop=function(){var u=this._root;if(u){for(;u.left;)u=u.left;return this._root=i(u.key,this._root,this._comparator),this._root=this._remove(u.key,this._root,this._comparator),{key:u.key,data:u.data}}return null},U.prototype.findStatic=function(u){for(var h=this._root,v=this._comparator;h;){var w=v(u,h.key);if(w===0)return h;w<0?h=h.left:h=h.right}return null},U.prototype.find=function(u){return this._root&&(this._root=i(u,this._root,this._comparator),this._comparator(u,this._root.key)!==0)?null:this._root},U.prototype.contains=function(u){for(var h=this._root,v=this._comparator;h;){var w=v(u,h.key);if(w===0)return!0;w<0?h=h.left:h=h.right}return!1},U.prototype.forEach=function(u,h){for(var v=this._root,w=[],b=!1;!b;)v!==null?(w.push(v),v=v.left):w.length!==0?(v=w.pop(),u.call(h,v),v=v.right):b=!0;return this},U.prototype.range=function(u,h,v,w){for(var b=[],O=this._comparator,F=this._root,D;b.length!==0||F;)if(F)b.push(F),F=F.left;else{if(F=b.pop(),D=O(F.key,h),D>0)break;if(O(F.key,u)>=0&&v.call(w,F))return this;F=F.right}return this},U.prototype.keys=function(){var u=[];return this.forEach(function(h){var v=h.key;return u.push(v)}),u},U.prototype.values=function(){var u=[];return this.forEach(function(h){var v=h.data;return u.push(v)}),u},U.prototype.min=function(){return this._root?this.minNode(this._root).key:null},U.prototype.max=function(){return this._root?this.maxNode(this._root).key:null},U.prototype.minNode=function(u){if(u===void 0&&(u=this._root),u)for(;u.left;)u=u.left;return u},U.prototype.maxNode=function(u){if(u===void 0&&(u=this._root),u)for(;u.right;)u=u.right;return u},U.prototype.at=function(u){for(var h=this._root,v=!1,w=0,b=[];!v;)if(h)b.push(h),h=h.left;else if(b.length>0){if(h=b.pop(),w===u)return h;w++,h=h.right}else v=!0;return null},U.prototype.next=function(u){var h=this._root,v=null;if(u.right){for(v=u.right;v.left;)v=v.left;return v}for(var w=this._comparator;h;){var b=w(u.key,h.key);if(b===0)break;b<0?(v=h,h=h.left):h=h.right}return v},U.prototype.prev=function(u){var h=this._root,v=null;if(u.left!==null){for(v=u.left;v.right;)v=v.right;return v}for(var w=this._comparator;h;){var b=w(u.key,h.key);if(b===0)break;b<0?h=h.left:(v=h,h=h.right)}return v},U.prototype.clear=function(){return this._root=null,this._size=0,this},U.prototype.toList=function(){return p(this._root)},U.prototype.load=function(u,h,v){h===void 0&&(h=[]),v===void 0&&(v=!1);var w=u.length,b=this._comparator;if(v&&x(u,h,0,w-1,b),this._root===null)this._root=c(u,h,0,w),this._size=w;else{var O=g(this.toList(),d(u,h),b);w=this._size+w,this._root=f({head:O},0,w)}return this},U.prototype.isEmpty=function(){return this._root===null},Object.defineProperty(U.prototype,"size",{get:function(){return this._size},enumerable:!0,configurable:!0}),Object.defineProperty(U.prototype,"root",{get:function(){return this._root},enumerable:!0,configurable:!0}),U.prototype.toString=function(u){u===void 0&&(u=function(v){return String(v.key)});var h=[];return o(this._root,"",!0,function(v){return h.push(v)},u),h.join("")},U.prototype.update=function(u,h,v){var w=this._comparator,b=r(u,this._root,w),O=b.left,F=b.right;w(u,h)<0?F=s(h,v,F,w):O=s(h,v,O,w),this._root=a(O,F,w)},U.prototype.split=function(u){return r(u,this._root,this._comparator)},U.prototype[Symbol.iterator]=function(){var u,h,v;return n(this,function(w){switch(w.label){case 0:u=this._root,h=[],v=!1,w.label=1;case 1:return v?[3,6]:u===null?[3,2]:(h.push(u),u=u.left,[3,5]);case 2:return h.length===0?[3,4]:(u=h.pop(),[4,u]);case 3:return w.sent(),u=u.right,[3,5];case 4:v=!0,w.label=5;case 5:return[3,1];case 6:return[2]}})},U})();function c(U,u,h,v){var w=v-h;if(w>0){var b=h+Math.floor(w/2),O=U[b],F=u[b],D=new e(O,F);return D.left=c(U,u,h,b),D.right=c(U,u,b+1,v),D}return null}function d(U,u){for(var h=new e(null,null),v=h,w=0;w<U.length;w++)v=v.next=new e(U[w],u[w]);return v.next=null,h.next}function p(U){for(var u=U,h=[],v=!1,w=new e(null,null),b=w;!v;)u?(h.push(u),u=u.left):h.length>0?(u=b=b.next=h.pop(),u=u.right):v=!0;return b.next=null,w.next}function f(U,u,h){var v=h-u;if(v>0){var w=u+Math.floor(v/2),b=f(U,u,w),O=U.head;return O.left=b,U.head=U.head.next,O.right=f(U,w+1,h),O}return null}function g(U,u,h){for(var v=new e(null,null),w=v,b=U,O=u;b!==null&&O!==null;)h(b.key,O.key)<0?(w.next=b,b=b.next):(w.next=O,O=O.next),w=w.next;return b!==null?w.next=b:O!==null&&(w.next=O),v.next}function x(U,u,h,v,w){if(!(h>=v)){for(var b=U[h+v>>1],O=h-1,F=v+1;;){do O++;while(w(U[O],b)<0);do F--;while(w(U[F],b)>0);if(O>=F)break;var D=U[O];U[O]=U[F],U[F]=D,D=u[O],u[O]=u[F],u[F]=D}x(U,u,h,F,w),x(U,u,F+1,v,w)}}let S=(U,u)=>U.ll.x<=u.x&&u.x<=U.ur.x&&U.ll.y<=u.y&&u.y<=U.ur.y,_=(U,u)=>{if(u.ur.x<U.ll.x||U.ur.x<u.ll.x||u.ur.y<U.ll.y||U.ur.y<u.ll.y)return null;let h=U.ll.x<u.ll.x?u.ll.x:U.ll.x,v=U.ur.x<u.ur.x?U.ur.x:u.ur.x,w=U.ll.y<u.ll.y?u.ll.y:U.ll.y,b=U.ur.y<u.ur.y?U.ur.y:u.ur.y;return{ll:{x:h,y:w},ur:{x:v,y:b}}},m=Number.EPSILON;m===void 0&&(m=Math.pow(2,-52));let M=m*m,C=(U,u)=>{if(-m<U&&U<m&&-m<u&&u<m)return 0;let h=U-u;return h*h<M*U*u?0:U<u?-1:1};class T{constructor(){this.reset()}reset(){this.xRounder=new I,this.yRounder=new I}round(u,h){return{x:this.xRounder.round(u),y:this.yRounder.round(h)}}}class I{constructor(){this.tree=new l,this.round(0)}round(u){let h=this.tree.add(u),v=this.tree.prev(h);if(v!==null&&C(h.key,v.key)===0)return this.tree.remove(u),v.key;let w=this.tree.next(h);return w!==null&&C(h.key,w.key)===0?(this.tree.remove(u),w.key):u}}let P=new T,y=11102230246251565e-32,E=134217729,z=(3+8*y)*y;function N(U,u,h,v,w){let b,O,F,D,L=u[0],K=v[0],A=0,V=0;K>L==K>-L?(b=L,L=u[++A]):(b=K,K=v[++V]);let H=0;if(A<U&&V<h)for(K>L==K>-L?(O=L+b,F=b-(O-L),L=u[++A]):(O=K+b,F=b-(O-K),K=v[++V]),b=O,F!==0&&(w[H++]=F);A<U&&V<h;)K>L==K>-L?(O=b+L,D=O-b,F=b-(O-D)+(L-D),L=u[++A]):(O=b+K,D=O-b,F=b-(O-D)+(K-D),K=v[++V]),b=O,F!==0&&(w[H++]=F);for(;A<U;)O=b+L,D=O-b,F=b-(O-D)+(L-D),L=u[++A],b=O,F!==0&&(w[H++]=F);for(;V<h;)O=b+K,D=O-b,F=b-(O-D)+(K-D),K=v[++V],b=O,F!==0&&(w[H++]=F);return(b!==0||H===0)&&(w[H++]=b),H}function G(U,u){let h=u[0];for(let v=1;v<U;v++)h+=u[v];return h}function $(U){return new Float64Array(U)}let Z=(3+16*y)*y,k=(2+12*y)*y,j=(9+64*y)*y*y,te=$(4),Y=$(8),fe=$(12),ne=$(16),ae=$(4);function he(U,u,h,v,w,b,O){let F,D,L,K,A,V,H,ie,ee,ce,ge,ze,de,Ae,Fe,ue,Ge,at,yt=U-w,Rt=h-w,It=u-b,Tt=v-b;Ae=yt*Tt,V=E*yt,H=V-(V-yt),ie=yt-H,V=E*Tt,ee=V-(V-Tt),ce=Tt-ee,Fe=ie*ce-(Ae-H*ee-ie*ee-H*ce),ue=It*Rt,V=E*It,H=V-(V-It),ie=It-H,V=E*Rt,ee=V-(V-Rt),ce=Rt-ee,Ge=ie*ce-(ue-H*ee-ie*ee-H*ce),ge=Fe-Ge,A=Fe-ge,te[0]=Fe-(ge+A)+(A-Ge),ze=Ae+ge,A=ze-Ae,de=Ae-(ze-A)+(ge-A),ge=de-ue,A=de-ge,te[1]=de-(ge+A)+(A-ue),at=ze+ge,A=at-ze,te[2]=ze-(at-A)+(ge-A),te[3]=at;let _n=G(4,te),En=k*O;if(_n>=En||-_n>=En||(A=U-yt,F=U-(yt+A)+(A-w),A=h-Rt,L=h-(Rt+A)+(A-w),A=u-It,D=u-(It+A)+(A-b),A=v-Tt,K=v-(Tt+A)+(A-b),F===0&&D===0&&L===0&&K===0)||(En=j*O+z*Math.abs(_n),_n+=yt*K+Tt*F-(It*L+Rt*D),_n>=En||-_n>=En))return _n;Ae=F*Tt,V=E*F,H=V-(V-F),ie=F-H,V=E*Tt,ee=V-(V-Tt),ce=Tt-ee,Fe=ie*ce-(Ae-H*ee-ie*ee-H*ce),ue=D*Rt,V=E*D,H=V-(V-D),ie=D-H,V=E*Rt,ee=V-(V-Rt),ce=Rt-ee,Ge=ie*ce-(ue-H*ee-ie*ee-H*ce),ge=Fe-Ge,A=Fe-ge,ae[0]=Fe-(ge+A)+(A-Ge),ze=Ae+ge,A=ze-Ae,de=Ae-(ze-A)+(ge-A),ge=de-ue,A=de-ge,ae[1]=de-(ge+A)+(A-ue),at=ze+ge,A=at-ze,ae[2]=ze-(at-A)+(ge-A),ae[3]=at;let Bn=N(4,te,4,ae,Y);Ae=yt*K,V=E*yt,H=V-(V-yt),ie=yt-H,V=E*K,ee=V-(V-K),ce=K-ee,Fe=ie*ce-(Ae-H*ee-ie*ee-H*ce),ue=It*L,V=E*It,H=V-(V-It),ie=It-H,V=E*L,ee=V-(V-L),ce=L-ee,Ge=ie*ce-(ue-H*ee-ie*ee-H*ce),ge=Fe-Ge,A=Fe-ge,ae[0]=Fe-(ge+A)+(A-Ge),ze=Ae+ge,A=ze-Ae,de=Ae-(ze-A)+(ge-A),ge=de-ue,A=de-ge,ae[1]=de-(ge+A)+(A-ue),at=ze+ge,A=at-ze,ae[2]=ze-(at-A)+(ge-A),ae[3]=at;let Wi=N(Bn,Y,4,ae,fe);Ae=F*K,V=E*F,H=V-(V-F),ie=F-H,V=E*K,ee=V-(V-K),ce=K-ee,Fe=ie*ce-(Ae-H*ee-ie*ee-H*ce),ue=D*L,V=E*D,H=V-(V-D),ie=D-H,V=E*L,ee=V-(V-L),ce=L-ee,Ge=ie*ce-(ue-H*ee-ie*ee-H*ce),ge=Fe-Ge,A=Fe-ge,ae[0]=Fe-(ge+A)+(A-Ge),ze=Ae+ge,A=ze-Ae,de=Ae-(ze-A)+(ge-A),ge=de-ue,A=de-ge,ae[1]=de-(ge+A)+(A-ue),at=ze+ge,A=at-ze,ae[2]=ze-(at-A)+(ge-A),ae[3]=at;let Ss=N(Wi,fe,4,ae,ne);return ne[Ss-1]}function Ie(U,u,h,v,w,b){let O=(u-b)*(h-w),F=(U-w)*(v-b),D=O-F,L=Math.abs(O+F);return Math.abs(D)>=Z*L?D:-he(U,u,h,v,w,b,L)}let Oe=(U,u)=>U.x*u.y-U.y*u.x,oe=(U,u)=>U.x*u.x+U.y*u.y,Ee=(U,u,h)=>{let v=Ie(U.x,U.y,u.x,u.y,h.x,h.y);return v>0?-1:v<0?1:0},Re=U=>Math.sqrt(oe(U,U)),Ue=(U,u,h)=>{let v={x:u.x-U.x,y:u.y-U.y},w={x:h.x-U.x,y:h.y-U.y};return Oe(w,v)/Re(w)/Re(v)},pe=(U,u,h)=>{let v={x:u.x-U.x,y:u.y-U.y},w={x:h.x-U.x,y:h.y-U.y};return oe(w,v)/Re(w)/Re(v)},De=(U,u,h)=>u.y===0?null:{x:U.x+u.x/u.y*(h-U.y),y:h},dt=(U,u,h)=>u.x===0?null:{x:h,y:U.y+u.y/u.x*(h-U.x)},Be=(U,u,h,v)=>{if(u.x===0)return dt(h,v,U.x);if(v.x===0)return dt(U,u,h.x);if(u.y===0)return De(h,v,U.y);if(v.y===0)return De(U,u,h.y);let w=Oe(u,v);if(w==0)return null;let b={x:h.x-U.x,y:h.y-U.y},O=Oe(b,u)/w,F=Oe(b,v)/w,D=U.x+F*u.x,L=h.x+O*v.x,K=U.y+F*u.y,A=h.y+O*v.y,V=(D+L)/2,H=(K+A)/2;return{x:V,y:H}};class qe{static compare(u,h){let v=qe.comparePoints(u.point,h.point);return v!==0?v:(u.point!==h.point&&u.link(h),u.isLeft!==h.isLeft?u.isLeft?1:-1:le.compare(u.segment,h.segment))}static comparePoints(u,h){return u.x<h.x?-1:u.x>h.x?1:u.y<h.y?-1:u.y>h.y?1:0}constructor(u,h){u.events===void 0?u.events=[this]:u.events.push(this),this.point=u,this.isLeft=h}link(u){if(u.point===this.point)throw new Error("Tried to link already linked events");let h=u.point.events;for(let v=0,w=h.length;v<w;v++){let b=h[v];this.point.events.push(b),b.point=this.point}this.checkForConsuming()}checkForConsuming(){let u=this.point.events.length;for(let h=0;h<u;h++){let v=this.point.events[h];if(v.segment.consumedBy===void 0)for(let w=h+1;w<u;w++){let b=this.point.events[w];b.consumedBy===void 0&&v.otherSE.point.events===b.otherSE.point.events&&v.segment.consume(b.segment)}}}getAvailableLinkedEvents(){let u=[];for(let h=0,v=this.point.events.length;h<v;h++){let w=this.point.events[h];w!==this&&!w.segment.ringOut&&w.segment.isInResult()&&u.push(w)}return u}getLeftmostComparator(u){let h=new Map,v=w=>{let b=w.otherSE;h.set(w,{sine:Ue(this.point,u.point,b.point),cosine:pe(this.point,u.point,b.point)})};return(w,b)=>{h.has(w)||v(w),h.has(b)||v(b);let{sine:O,cosine:F}=h.get(w),{sine:D,cosine:L}=h.get(b);return O>=0&&D>=0?F<L?1:F>L?-1:0:O<0&&D<0?F<L?-1:F>L?1:0:D<O?-1:D>O?1:0}}}let Qe=0;class le{static compare(u,h){let v=u.leftSE.point.x,w=h.leftSE.point.x,b=u.rightSE.point.x,O=h.rightSE.point.x;if(O<v)return 1;if(b<w)return-1;let F=u.leftSE.point.y,D=h.leftSE.point.y,L=u.rightSE.point.y,K=h.rightSE.point.y;if(v<w){if(D<F&&D<L)return 1;if(D>F&&D>L)return-1;let A=u.comparePoint(h.leftSE.point);if(A<0)return 1;if(A>0)return-1;let V=h.comparePoint(u.rightSE.point);return V!==0?V:-1}if(v>w){if(F<D&&F<K)return-1;if(F>D&&F>K)return 1;let A=h.comparePoint(u.leftSE.point);if(A!==0)return A;let V=u.comparePoint(h.rightSE.point);return V<0?1:V>0?-1:1}if(F<D)return-1;if(F>D)return 1;if(b<O){let A=h.comparePoint(u.rightSE.point);if(A!==0)return A}if(b>O){let A=u.comparePoint(h.rightSE.point);if(A<0)return 1;if(A>0)return-1}if(b!==O){let A=L-F,V=b-v,H=K-D,ie=O-w;if(A>V&&H<ie)return 1;if(A<V&&H>ie)return-1}return b>O?1:b<O||L<K?-1:L>K?1:u.id<h.id?-1:u.id>h.id?1:0}constructor(u,h,v,w){this.id=++Qe,this.leftSE=u,u.segment=this,u.otherSE=h,this.rightSE=h,h.segment=this,h.otherSE=u,this.rings=v,this.windings=w}static fromRing(u,h,v){let w,b,O,F=qe.comparePoints(u,h);if(F<0)w=u,b=h,O=1;else if(F>0)w=h,b=u,O=-1;else throw new Error(`Tried to create degenerate segment at [${u.x}, ${u.y}]`);let D=new qe(w,!0),L=new qe(b,!1);return new le(D,L,[v],[O])}replaceRightSE(u){this.rightSE=u,this.rightSE.segment=this,this.rightSE.otherSE=this.leftSE,this.leftSE.otherSE=this.rightSE}bbox(){let u=this.leftSE.point.y,h=this.rightSE.point.y;return{ll:{x:this.leftSE.point.x,y:u<h?u:h},ur:{x:this.rightSE.point.x,y:u>h?u:h}}}vector(){return{x:this.rightSE.point.x-this.leftSE.point.x,y:this.rightSE.point.y-this.leftSE.point.y}}isAnEndpoint(u){return u.x===this.leftSE.point.x&&u.y===this.leftSE.point.y||u.x===this.rightSE.point.x&&u.y===this.rightSE.point.y}comparePoint(u){if(this.isAnEndpoint(u))return 0;let h=this.leftSE.point,v=this.rightSE.point,w=this.vector();if(h.x===v.x)return u.x===h.x?0:u.x<h.x?1:-1;let b=(u.y-h.y)/w.y,O=h.x+b*w.x;if(u.x===O)return 0;let F=(u.x-h.x)/w.x,D=h.y+F*w.y;return u.y===D?0:u.y<D?-1:1}getIntersection(u){let h=this.bbox(),v=u.bbox(),w=_(h,v);if(w===null)return null;let b=this.leftSE.point,O=this.rightSE.point,F=u.leftSE.point,D=u.rightSE.point,L=S(h,F)&&this.comparePoint(F)===0,K=S(v,b)&&u.comparePoint(b)===0,A=S(h,D)&&this.comparePoint(D)===0,V=S(v,O)&&u.comparePoint(O)===0;if(K&&L)return V&&!A?O:!V&&A?D:null;if(K)return A&&b.x===D.x&&b.y===D.y?null:b;if(L)return V&&O.x===F.x&&O.y===F.y?null:F;if(V&&A)return null;if(V)return O;if(A)return D;let H=Be(b,this.vector(),F,u.vector());return H===null||!S(w,H)?null:P.round(H.x,H.y)}split(u){let h=[],v=u.events!==void 0,w=new qe(u,!0),b=new qe(u,!1),O=this.rightSE;this.replaceRightSE(b),h.push(b),h.push(w);let F=new le(w,O,this.rings.slice(),this.windings.slice());return qe.comparePoints(F.leftSE.point,F.rightSE.point)>0&&F.swapEvents(),qe.comparePoints(this.leftSE.point,this.rightSE.point)>0&&this.swapEvents(),v&&(w.checkForConsuming(),b.checkForConsuming()),h}swapEvents(){let u=this.rightSE;this.rightSE=this.leftSE,this.leftSE=u,this.leftSE.isLeft=!0,this.rightSE.isLeft=!1;for(let h=0,v=this.windings.length;h<v;h++)this.windings[h]*=-1}consume(u){let h=this,v=u;for(;h.consumedBy;)h=h.consumedBy;for(;v.consumedBy;)v=v.consumedBy;let w=le.compare(h,v);if(w!==0){if(w>0){let b=h;h=v,v=b}if(h.prev===v){let b=h;h=v,v=b}for(let b=0,O=v.rings.length;b<O;b++){let F=v.rings[b],D=v.windings[b],L=h.rings.indexOf(F);L===-1?(h.rings.push(F),h.windings.push(D)):h.windings[L]+=D}v.rings=null,v.windings=null,v.consumedBy=h,v.leftSE.consumedBy=h.leftSE,v.rightSE.consumedBy=h.rightSE}}prevInResult(){return this._prevInResult!==void 0?this._prevInResult:(this.prev?this.prev.isInResult()?this._prevInResult=this.prev:this._prevInResult=this.prev.prevInResult():this._prevInResult=null,this._prevInResult)}beforeState(){if(this._beforeState!==void 0)return this._beforeState;if(!this.prev)this._beforeState={rings:[],windings:[],multiPolys:[]};else{let u=this.prev.consumedBy||this.prev;this._beforeState=u.afterState()}return this._beforeState}afterState(){if(this._afterState!==void 0)return this._afterState;let u=this.beforeState();this._afterState={rings:u.rings.slice(0),windings:u.windings.slice(0),multiPolys:[]};let h=this._afterState.rings,v=this._afterState.windings,w=this._afterState.multiPolys;for(let F=0,D=this.rings.length;F<D;F++){let L=this.rings[F],K=this.windings[F],A=h.indexOf(L);A===-1?(h.push(L),v.push(K)):v[A]+=K}let b=[],O=[];for(let F=0,D=h.length;F<D;F++){if(v[F]===0)continue;let L=h[F],K=L.poly;if(O.indexOf(K)===-1)if(L.isExterior)b.push(K);else{O.indexOf(K)===-1&&O.push(K);let A=b.indexOf(L.poly);A!==-1&&b.splice(A,1)}}for(let F=0,D=b.length;F<D;F++){let L=b[F].multiPoly;w.indexOf(L)===-1&&w.push(L)}return this._afterState}isInResult(){if(this.consumedBy)return!1;if(this._isInResult!==void 0)return this._isInResult;let u=this.beforeState().multiPolys,h=this.afterState().multiPolys;switch(Se.type){case"union":{let v=u.length===0,w=h.length===0;this._isInResult=v!==w;break}case"intersection":{let v,w;u.length<h.length?(v=u.length,w=h.length):(v=h.length,w=u.length),this._isInResult=w===Se.numMultiPolys&&v<w;break}case"xor":{let v=Math.abs(u.length-h.length);this._isInResult=v%2===1;break}case"difference":{let v=w=>w.length===1&&w[0].isSubject;this._isInResult=v(u)!==v(h);break}default:throw new Error(`Unrecognized operation type found ${Se.type}`)}return this._isInResult}}class ve{constructor(u,h,v){if(!Array.isArray(u)||u.length===0)throw new Error("Input geometry is not a valid Polygon or MultiPolygon");if(this.poly=h,this.isExterior=v,this.segments=[],typeof u[0][0]!="number"||typeof u[0][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let w=P.round(u[0][0],u[0][1]);this.bbox={ll:{x:w.x,y:w.y},ur:{x:w.x,y:w.y}};let b=w;for(let O=1,F=u.length;O<F;O++){if(typeof u[O][0]!="number"||typeof u[O][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let D=P.round(u[O][0],u[O][1]);D.x===b.x&&D.y===b.y||(this.segments.push(le.fromRing(b,D,this)),D.x<this.bbox.ll.x&&(this.bbox.ll.x=D.x),D.y<this.bbox.ll.y&&(this.bbox.ll.y=D.y),D.x>this.bbox.ur.x&&(this.bbox.ur.x=D.x),D.y>this.bbox.ur.y&&(this.bbox.ur.y=D.y),b=D)}(w.x!==b.x||w.y!==b.y)&&this.segments.push(le.fromRing(b,w,this))}getSweepEvents(){let u=[];for(let h=0,v=this.segments.length;h<v;h++){let w=this.segments[h];u.push(w.leftSE),u.push(w.rightSE)}return u}}class me{constructor(u,h){if(!Array.isArray(u))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");this.exteriorRing=new ve(u[0],this,!0),this.bbox={ll:{x:this.exteriorRing.bbox.ll.x,y:this.exteriorRing.bbox.ll.y},ur:{x:this.exteriorRing.bbox.ur.x,y:this.exteriorRing.bbox.ur.y}},this.interiorRings=[];for(let v=1,w=u.length;v<w;v++){let b=new ve(u[v],this,!1);b.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=b.bbox.ll.x),b.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=b.bbox.ll.y),b.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=b.bbox.ur.x),b.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=b.bbox.ur.y),this.interiorRings.push(b)}this.multiPoly=h}getSweepEvents(){let u=this.exteriorRing.getSweepEvents();for(let h=0,v=this.interiorRings.length;h<v;h++){let w=this.interiorRings[h].getSweepEvents();for(let b=0,O=w.length;b<O;b++)u.push(w[b])}return u}}class Me{constructor(u,h){if(!Array.isArray(u))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");try{typeof u[0][0][0]=="number"&&(u=[u])}catch{}this.polys=[],this.bbox={ll:{x:Number.POSITIVE_INFINITY,y:Number.POSITIVE_INFINITY},ur:{x:Number.NEGATIVE_INFINITY,y:Number.NEGATIVE_INFINITY}};for(let v=0,w=u.length;v<w;v++){let b=new me(u[v],this);b.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=b.bbox.ll.x),b.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=b.bbox.ll.y),b.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=b.bbox.ur.x),b.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=b.bbox.ur.y),this.polys.push(b)}this.isSubject=h}getSweepEvents(){let u=[];for(let h=0,v=this.polys.length;h<v;h++){let w=this.polys[h].getSweepEvents();for(let b=0,O=w.length;b<O;b++)u.push(w[b])}return u}}class se{static factory(u){let h=[];for(let v=0,w=u.length;v<w;v++){let b=u[v];if(!b.isInResult()||b.ringOut)continue;let O=null,F=b.leftSE,D=b.rightSE,L=[F],K=F.point,A=[];for(;O=F,F=D,L.push(F),F.point!==K;)for(;;){let V=F.getAvailableLinkedEvents();if(V.length===0){let ee=L[0].point,ce=L[L.length-1].point;throw new Error(`Unable to complete output ring starting at [${ee.x}, ${ee.y}]. Last matching segment found ends at [${ce.x}, ${ce.y}].`)}if(V.length===1){D=V[0].otherSE;break}let H=null;for(let ee=0,ce=A.length;ee<ce;ee++)if(A[ee].point===F.point){H=ee;break}if(H!==null){let ee=A.splice(H)[0],ce=L.splice(ee.index);ce.unshift(ce[0].otherSE),h.push(new se(ce.reverse()));continue}A.push({index:L.length,point:F.point});let ie=F.getLeftmostComparator(O);D=V.sort(ie)[0].otherSE;break}h.push(new se(L))}return h}constructor(u){this.events=u;for(let h=0,v=u.length;h<v;h++)u[h].segment.ringOut=this;this.poly=null}getGeom(){let u=this.events[0].point,h=[u];for(let L=1,K=this.events.length-1;L<K;L++){let A=this.events[L].point,V=this.events[L+1].point;Ee(A,u,V)!==0&&(h.push(A),u=A)}if(h.length===1)return null;let v=h[0],w=h[1];Ee(v,u,w)===0&&h.shift(),h.push(h[0]);let b=this.isExteriorRing()?1:-1,O=this.isExteriorRing()?0:h.length-1,F=this.isExteriorRing()?h.length:-1,D=[];for(let L=O;L!=F;L+=b)D.push([h[L].x,h[L].y]);return D}isExteriorRing(){if(this._isExteriorRing===void 0){let u=this.enclosingRing();this._isExteriorRing=u?!u.isExteriorRing():!0}return this._isExteriorRing}enclosingRing(){return this._enclosingRing===void 0&&(this._enclosingRing=this._calcEnclosingRing()),this._enclosingRing}_calcEnclosingRing(){let u=this.events[0];for(let w=1,b=this.events.length;w<b;w++){let O=this.events[w];qe.compare(u,O)>0&&(u=O)}let h=u.segment.prevInResult(),v=h?h.prevInResult():null;for(;;){if(!h)return null;if(!v)return h.ringOut;if(v.ringOut!==h.ringOut)return v.ringOut.enclosingRing()!==h.ringOut?h.ringOut:h.ringOut.enclosingRing();h=v.prevInResult(),v=h?h.prevInResult():null}}}class Ke{constructor(u){this.exteriorRing=u,u.poly=this,this.interiorRings=[]}addInterior(u){this.interiorRings.push(u),u.poly=this}getGeom(){let u=[this.exteriorRing.getGeom()];if(u[0]===null)return null;for(let h=0,v=this.interiorRings.length;h<v;h++){let w=this.interiorRings[h].getGeom();w!==null&&u.push(w)}return u}}class ke{constructor(u){this.rings=u,this.polys=this._composePolys(u)}getGeom(){let u=[];for(let h=0,v=this.polys.length;h<v;h++){let w=this.polys[h].getGeom();w!==null&&u.push(w)}return u}_composePolys(u){let h=[];for(let v=0,w=u.length;v<w;v++){let b=u[v];if(!b.poly)if(b.isExteriorRing())h.push(new Ke(b));else{let O=b.enclosingRing();O.poly||h.push(new Ke(O)),O.poly.addInterior(b)}}return h}}class st{constructor(u){let h=arguments.length>1&&arguments[1]!==void 0?arguments[1]:le.compare;this.queue=u,this.tree=new l(h),this.segments=[]}process(u){let h=u.segment,v=[];if(u.consumedBy)return u.isLeft?this.queue.remove(u.otherSE):this.tree.remove(h),v;let w=u.isLeft?this.tree.add(h):this.tree.find(h);if(!w)throw new Error(`Unable to find segment #${h.id} [${h.leftSE.point.x}, ${h.leftSE.point.y}] -> [${h.rightSE.point.x}, ${h.rightSE.point.y}] in SweepLine tree.`);let b=w,O=w,F,D;for(;F===void 0;)b=this.tree.prev(b),b===null?F=null:b.key.consumedBy===void 0&&(F=b.key);for(;D===void 0;)O=this.tree.next(O),O===null?D=null:O.key.consumedBy===void 0&&(D=O.key);if(u.isLeft){let L=null;if(F){let A=F.getIntersection(h);if(A!==null&&(h.isAnEndpoint(A)||(L=A),!F.isAnEndpoint(A))){let V=this._splitSafely(F,A);for(let H=0,ie=V.length;H<ie;H++)v.push(V[H])}}let K=null;if(D){let A=D.getIntersection(h);if(A!==null&&(h.isAnEndpoint(A)||(K=A),!D.isAnEndpoint(A))){let V=this._splitSafely(D,A);for(let H=0,ie=V.length;H<ie;H++)v.push(V[H])}}if(L!==null||K!==null){let A=null;L===null?A=K:K===null?A=L:A=qe.comparePoints(L,K)<=0?L:K,this.queue.remove(h.rightSE),v.push(h.rightSE);let V=h.split(A);for(let H=0,ie=V.length;H<ie;H++)v.push(V[H])}v.length>0?(this.tree.remove(h),v.push(u)):(this.segments.push(h),h.prev=F)}else{if(F&&D){let L=F.getIntersection(D);if(L!==null){if(!F.isAnEndpoint(L)){let K=this._splitSafely(F,L);for(let A=0,V=K.length;A<V;A++)v.push(K[A])}if(!D.isAnEndpoint(L)){let K=this._splitSafely(D,L);for(let A=0,V=K.length;A<V;A++)v.push(K[A])}}}this.tree.remove(h)}return v}_splitSafely(u,h){this.tree.remove(u);let v=u.rightSE;this.queue.remove(v);let w=u.split(h);return w.push(v),u.consumedBy===void 0&&this.tree.add(u),w}}let nt=typeof process<"u"&&process.env.POLYGON_CLIPPING_MAX_QUEUE_SIZE||1e6,xe=typeof process<"u"&&process.env.POLYGON_CLIPPING_MAX_SWEEPLINE_SEGMENTS||1e6;class B{run(u,h,v){Se.type=u,P.reset();let w=[new Me(h,!0)];for(let A=0,V=v.length;A<V;A++)w.push(new Me(v[A],!1));if(Se.numMultiPolys=w.length,Se.type==="difference"){let A=w[0],V=1;for(;V<w.length;)_(w[V].bbox,A.bbox)!==null?V++:w.splice(V,1)}if(Se.type==="intersection")for(let A=0,V=w.length;A<V;A++){let H=w[A];for(let ie=A+1,ee=w.length;ie<ee;ie++)if(_(H.bbox,w[ie].bbox)===null)return[]}let b=new l(qe.compare);for(let A=0,V=w.length;A<V;A++){let H=w[A].getSweepEvents();for(let ie=0,ee=H.length;ie<ee;ie++)if(b.insert(H[ie]),b.size>nt)throw new Error("Infinite loop when putting segment endpoints in a priority queue (queue size too big).")}let O=new st(b),F=b.size,D=b.pop();for(;D;){let A=D.key;if(b.size===F){let H=A.segment;throw new Error(`Unable to pop() ${A.isLeft?"left":"right"} SweepEvent [${A.point.x}, ${A.point.y}] from segment #${H.id} [${H.leftSE.point.x}, ${H.leftSE.point.y}] -> [${H.rightSE.point.x}, ${H.rightSE.point.y}] from queue.`)}if(b.size>nt)throw new Error("Infinite loop when passing sweep line over endpoints (queue size too big).");if(O.segments.length>xe)throw new Error("Infinite loop when passing sweep line over endpoints (too many sweep line segments).");let V=O.process(A);for(let H=0,ie=V.length;H<ie;H++){let ee=V[H];ee.consumedBy===void 0&&b.insert(ee)}F=b.size,D=b.pop()}P.reset();let L=se.factory(O.segments);return new ke(L).getGeom()}}let Se=new B;var Pe={union:function(U){for(var u=arguments.length,h=new Array(u>1?u-1:0),v=1;v<u;v++)h[v-1]=arguments[v];return Se.run("union",U,h)},intersection:function(U){for(var u=arguments.length,h=new Array(u>1?u-1:0),v=1;v<u;v++)h[v-1]=arguments[v];return Se.run("intersection",U,h)},xor:function(U){for(var u=arguments.length,h=new Array(u>1?u-1:0),v=1;v<u;v++)h[v-1]=arguments[v];return Se.run("xor",U,h)},difference:function(U){for(var u=arguments.length,h=new Array(u>1?u-1:0),v=1;v<u;v++)h[v-1]=arguments[v];return Se.run("difference",U,h)}};return Pe}))});var Ra=[{id:"cor1710",nombre:"COR-1710 \xB7 35,7 \xD7 18,4 mm",origen:"catalogo",insunits:4,materialPremarco:"acero",orientacion:{ladoInt:"L",ladoCarp:"B"},loops:[{pts:[[34.7,1,0],[34.7,17.4,0],[10.4,17.4,0],[10.4,1,0]],closed:!0},{pts:[[9.4,9.6536,0],[9.4,.5,.414214],[9.9,0,0],[35.2,0,.414214],[35.7,.5,0],[35.7,17.9,.414214],[35.2,18.4,0],[.5,18.4,.414214],[0,17.9,0],[0,15.9,.414214],[.5,15.4,.414214],[1,15.9,0],[1,17.4,0],[9.4,17.4,0],[9.4,10.3464,.57735]],closed:!0}]}],Pu=n=>Ra.find(e=>e.id===n)||null,cc={1:25.4,2:304.8,4:1,5:10,6:1e3};function ym(n,e,t){let i=4*Math.atan(t),s=e[0]-n[0],r=e[1]-n[1],a=Math.hypot(s,r);if(a<1e-12||Math.abs(t)<1e-9)return[[e[0],e[1]]];let o=a/(2*Math.sin(i/2)),l=o*Math.cos(i/2),c=(n[0]+e[0])/2-r/a*l,d=(n[1]+e[1])/2+s/a*l,p=Math.atan2(n[1]-d,n[0]-c),f=Math.max(2,Math.ceil(Math.abs(i)/(Math.PI/24))),g=Math.abs(o),x=[];for(let S=1;S<=f;S++){let _=p+i*S/f;x.push([c+g*Math.cos(_),d+g*Math.sin(_)])}return x[x.length-1]=[e[0],e[1]],x}function Lu(n){let e=n.pts,t=[[e[0][0],e[0][1]]];for(let r=0;r<e.length&&!(r+1>=e.length&&!n.closed);r++)t.push(...ym(e[r],e[(r+1)%e.length],e[r][2]||0));let i=t[0],s=t[t.length-1];return Math.hypot(i[0]-s[0],i[1]-s[1])<1e-9&&t.pop(),t}var vm=xm(Nu(),1);var Ms={L:[-1,0],R:[1,0],T:[0,1],B:[0,-1]},dc=n=>{let e=0;for(let t=0;t<n.length;t++){let i=n[t],s=n[(t+1)%n.length];e+=i[0]*s[1]-s[0]*i[1]}return e/2},fr=n=>Math.abs(dc(n));function Du(n,e){let t=!1;for(let i=0,s=e.length-1;i<e.length;s=i++){let r=e[i],a=e[s];r[1]>n[1]!=a[1]>n[1]&&n[0]<(a[0]-r[0])*(n[1]-r[1])/(a[1]-r[1])+r[0]&&(t=!t)}return t}function Sm(n){let e=1/0,t=1/0,i=-1/0,s=-1/0;for(let r of n)for(let a of r)e=Math.min(e,a[0]),t=Math.min(t,a[1]),i=Math.max(i,a[0]),s=Math.max(s,a[1]);return{x0:e,y0:t,x1:i,y1:s}}var Ca=n=>Math.round(n*1e4)/1e4;var bs=new Map;function Ou(n,{ladoInt:e="L",ladoCarp:t="B",unidades:i="auto"}={}){let s=`${n.id}|${e}|${t}|${i}`;if(bs.has(s))return bs.get(s);let r=[],a=i==="auto"?cc[n.insunits]||1:Number(i)||1;i==="auto"&&n.origen==="dxf"&&!cc[n.insunits]&&r.push("El DXF no declara unidades: se toma mil\xEDmetros.");let o=n.loops.map(y=>Lu(y).map(E=>[E[0]*a,E[1]*a])).filter(y=>y.length>2&&fr(y)>1e-6).sort((y,E)=>fr(E)-fr(y));if(!o.length)throw new Error("el perfil no tiene contornos cerrados con \xE1rea");let l=o[0],c=o.slice(1).filter(y=>Du(Mm(y),l)&&Du(y[0],l)),d=o.length-1-c.length;d>0&&r.push(`Se ignoran ${d} contorno(s) fuera del perfil principal (cotas, textos o piezas sueltas).`);let p=Ms[e]||Ms.L,f=Ms[t]||Ms.B;p[0]*f[0]+p[1]*f[1]!==0&&(r.push("La cara interior y la de la carpinter\xEDa deben ser perpendiculares: se toma la carpinter\xEDa abajo (o a la izquierda)."),f=p[0]!==0?Ms.B:Ms.L);let g=[-p[0],-p[1]],x=[-f[0],-f[1]],S=y=>y.map(E=>[E[0]*g[0]+E[1]*g[1],E[0]*x[0]+E[1]*x[1]]),_=S(l),m=c.map(S),M=Sm([_]),C=y=>y.map(E=>[Ca(E[0]-M.x0),Ca(E[1]-M.y0)]);_=C(_),m=m.map(C),dc(_)<0&&_.reverse(),m.forEach(y=>{dc(y)>0&&y.reverse()});let T=Ca(M.x1-M.x0),I=Ca(M.y1-M.y0);(T>200||I>200)&&r.push(`El perfil mide ${T.toFixed(1)} \xD7 ${I.toFixed(1)} mm: revisa las unidades del DXF.`),(T<5||I<5)&&r.push(`El perfil mide ${T.toFixed(1)} \xD7 ${I.toFixed(1)} mm: revisa las unidades del DXF (\xBFest\xE1 en metros o pulgadas?).`);let P={exterior:_,huecos:m,D:T,H:I,avisos:r,areaAcero:fr(_)-m.reduce((y,E)=>y+fr(E),0)};for(bs.set(s,P);bs.size>20;)bs.delete(bs.keys().next().value);return P}function Mm(n){let e=0,t=0;for(let i of n)e+=i[0],t+=i[1];return[e/n.length,t/n.length]}var oi=230,ji={P:[210,250,270],L:[25,35,45],testero:[15,9]},bm=[{P:210,L:35},{P:210,L:45}],Yi={holgura:.5,ligamento:6},Bu=()=>null;function zu(n){Bu=n}function ku(n){if(!n)return null;let e=Pu(n)||Bu(n);if(!e)return null;let t=Ou(e,e.orientacion||{});return{id:n,nombre:e.nombre,po:t,xP:t.D+Yi.holgura,yP:t.H+Yi.holgura}}var Em=n=>(Math.round(n*10)/10).toString().replace(".",",");function pc({premarco:n,L:e,lamina:t=0}){if(!n)return[];let i;try{i=ku(n)}catch(a){return["Premarco no v\xE1lido: "+a.message]}if(!i)return["El premarco de esta l\xEDnea no est\xE1 en este navegador: s\xFAbelo en el presupuestador de fundas de premarco o elige otro."];let s=Number(t)||0;return e+9-s-i.xP>=Yi.ligamento?[]:[`Premarco ${i.nombre} (${Em(i.po.D)} mm de fondo): no cabe bajo la pared interior. Hacen falta \u2265 ${Yi.ligamento} mm de EPS entre el alojamiento y la c\xE1mara del rollo; usa una pared interior \u2265 ${Math.ceil(i.xP+Yi.ligamento+s-9)} mm${s?" o una l\xE1mina m\xE1s fina":""}.`]}var xn=Math.PI/180,Jt={lado:25,e:.5,pliegue:5},lt={y1:11.9226,y2:10.7679,prof:10,rLabio:3,rFondo:1,holgura:.5},kt=class{constructor(e,t){this.segs=[],this.x=e,this.y=t,this.x0=e,this.y0=t}L(e,t){return Math.hypot(e-this.x,t-this.y)>1e-9&&this.segs.push({t:"L",x0:this.x,y0:this.y,x1:e,y1:t}),this.x=e,this.y=t,this}A(e,t,i,s,r){let a=Math.atan2(this.y-t,this.x-e);if(Math.abs(Math.hypot(this.x-e,this.y-t)-i)>1e-6)throw new Error("Arco: el punto inicial no est\xE1 sobre la circunferencia");return this.segs.push({t:"A",cx:e,cy:t,r:i,a0:a,a1:s,ccw:r}),this.x=e+i*Math.cos(s),this.y=t+i*Math.sin(s),this}S(e){for(let t of e){let i=Vu(t);Math.hypot(i[0]-this.x,i[1]-this.y)>1e-6&&this.L(i[0],i[1]),this.segs.push(t);let s=Gu(t);this.x=s[0],this.y=s[1]}return this}cerrar(){return this.L(this.x0,this.y0),this.segs}};function Vu(n){return n.t==="L"?[n.x0,n.y0]:[n.cx+n.r*Math.cos(n.a0),n.cy+n.r*Math.sin(n.a0)]}function Gu(n){return n.t==="L"?[n.x1,n.y1]:[n.cx+n.r*Math.cos(n.a1),n.cy+n.r*Math.sin(n.a1)]}function Pa(n){let e=2*Math.PI;if(n.ccw){let i=(n.a1-n.a0)%e;return i<=1e-12&&(i+=e),i}let t=(n.a0-n.a1)%e;return t<=1e-12&&(t+=e),-t}function Ia(n,e,t){let i=a=>a.t==="L"?{t:"L",x0:2*e-a.x0,y0:a.y0,x1:2*e-a.x1,y1:a.y1}:{t:"A",cx:2*e-a.cx,cy:a.cy,r:a.r,a0:Math.PI-a.a0,a1:Math.PI-a.a1,ccw:!a.ccw},s=a=>a.t==="L"?{t:"L",x0:a.x1,y0:a.y1,x1:a.x0,y1:a.y0}:{...a,a0:a.a1,a1:a.a0,ccw:!a.ccw},r=n.map(i);return t?r.reverse().map(s):r}function Ai(n,e,t,i){return new kt(n,e).L(t,e).L(t,i).L(n,i).cerrar()}var Uu={estandar:{nombre:"Est\xE1ndar",ext:15,sup:22,tapa:40},grande:{nombre:"Gran formato",ext:22.5,sup:33,tapa:60}},pr=n=>n?Uu.grande:Uu.estandar;function Zi(n,e){return!bm.some(t=>t.P===n&&t.L===e)}function Hu({P:n,L:e,H:t=oi}){return ji.P.includes(n)&&ji.L.includes(e)&&t===oi&&Zi(n,e)}var mc={P:[180,280],L:[20,100],H:[200,280]},La={P:[280,380],L:[20,100],H:[280,380]},Fu=2;function gc({P:n,L:e,H:t=oi,lamina:i=0,grande:s=!1}){let r=[],a=s?La:mc,o=pr(s);for(let[g,x,S]of[["P",n,"Profundidad"],["L",e,"Pared interior"],["H",t,"Altura"]])(!Number.isFinite(x)||x<a[g][0]||x>a[g][1])&&r.push(`${S}: entre ${a[g][0]} y ${a[g][1]} mm`);if(r.length)return r;let l=(n-e-o.ext)/2,c=e+9,d=e+l,p=t-o.sup-l;if(l<50)r.push(`C\xE1mara del rollo demasiado peque\xF1a: \xD8 ${2*l} mm (m\xEDnimo 100 mm). Aumenta la profundidad o reduce la pared interior.`);else{let g=Math.hypot(c-d,20-p);if(g<=l+1)r.push("La c\xE1mara del rollo invade el arranque de las paredes: aumenta la altura o reduce el \xD8 de la c\xE1mara.");else{let x=Math.atan2(20-p,c-d)-Math.acos(l/g);p+l*Math.sin(x)<=21&&r.push("Geometr\xEDa no v\xE1lida: la cara de la pared no sube hacia la c\xE1mara. Aumenta la altura.")}}let f=Number(i)||0;return f>0&&c-f-24<Fu&&r.push(`L\xE1mina ac\xFAstica de ${f} mm: con pared interior de ${e} mm no queda EPS junto al perfil T. Usa una pared interior \u2265 ${15+f+Fu} mm o una l\xE1mina m\xE1s fina.`),r}var _c=[3,4,5],Am=4,Na=["paredInt","tapa","perfilTInt","laminaAcustica"],Ti={claves:["recSup","recInt","recExt"],min:10,max:200},fc=n=>Number.isFinite(Number(n))&&Number(n)>0?Number(n):0;function wi({P:n,L:e,H:t=oi,lamina:i=0,recSup:s=0,recInt:r=0,recExt:a=0,premarco:o="",grande:l=!1}){l=!!l;let c=pr(l),d=[...gc({P:n,L:e,H:t,lamina:i,grande:l}),...pc({premarco:o,L:e,lamina:i})],p=_c.includes(Number(i))?Number(i):0;if(d.length)throw new Error(d.join(" \xB7 "));let f=e+9,g=n-c.ext-9,x=(n-e-c.ext)/2,S=e+x,_=t-c.sup-x,m=t-c.tapa/2,M=t-c.tapa,C=o?ku(o):null,T=C?C.xP:0,I=C?C.yP:0,P=f,y=20,E=P-S,z=y-_,N=Math.hypot(E,z),G=Math.atan2(z,E)-Math.acos(x/N),$=Math.acos((f-S)/x),Z=new kt(f,20);Z.L(S+x*Math.cos(G),_+x*Math.sin(G)),Z.A(S,_,x,$,!1),Z.L(f,m-lt.y1);let k=Z.segs.length;Z.A(f-lt.rLabio,m-lt.y1,lt.rLabio,120*xn,!0),Z.L(f-9+lt.rFondo*Math.cos(-60*xn),m-lt.y2+lt.rFondo*Math.sin(-60*xn)),Z.A(f-9,m-lt.y2,lt.rFondo,-180*xn,!1),Z.L(f-lt.prof,m+lt.y2),Z.A(f-9,m+lt.y2,lt.rFondo,60*xn,!1),Z.L(f-lt.rLabio+lt.rLabio*Math.cos(240*xn),m+lt.y1+lt.rLabio*Math.sin(240*xn)),Z.A(f-lt.rLabio,m+lt.y1,lt.rLabio,0,!0);let j=Z.segs,te=j.slice(k),Y=lt.holgura,fe=lt.rLabio+Y,ne=lt.rFondo-Y,ae=new kt(f+Y,m+lt.y1);ae.A(f-lt.rLabio,m+lt.y1,fe,240*xn,!1),ae.L(f-9+ne*Math.cos(60*xn),m+lt.y2+ne*Math.sin(60*xn)),ae.A(f-9,m+lt.y2,ne,180*xn,!0),ae.L(f-9-ne,m-lt.y2),ae.A(f-9,m-lt.y2,ne,300*xn,!0),ae.L(f-lt.rLabio+fe*Math.cos(120*xn),m-lt.y1+fe*Math.sin(120*xn)),ae.A(f-lt.rLabio,m-lt.y1,fe,0,!1);let he=ae.segs,Ie=u=>{let h=[[0,0],[24,0],[24,1],[13.3,1],[13.3,28.1],[15.65,28.1],[15.65,39.5],[8.35,39.5],[8.35,28.1],[10.7,28.1],[10.7,1],[0,1]].map(([w,b])=>[u(w),b]),v=new kt(...h[0]);return h.slice(1).forEach(w=>v.L(...w)),v.cerrar()},Oe=u=>[[10.7,1],[10.7,28.1],[8.35,28.1],[8.35,39.5],[15.65,39.5],[15.65,28.1],[13.3,28.1],[13.3,1]].map(([h,v])=>[u(h),v]),oe=null,Ee=null,Re=0,Ue=M+Am;if(p>0){let u=Math.cos(G-Math.PI/2),h=Math.sin(G-Math.PI/2),v=[S+(x+p)*Math.cos(G),_+(x+p)*Math.sin(G)],w=(f-p-v[0])/u,b=[f-p,v[1]+w*h],O=Math.acos((f-p-S)/(x+p)),F=_+(x+p)*Math.sin(O),D=_+x*Math.sin($);if(!(b[1]>0&&b[1]<v[1]&&F<M&&D<M&&Ue<m-lt.y1-1))throw new Error("L\xE1mina ac\xFAstica: geometr\xEDa no v\xE1lida para esta secci\xF3n");oe=new kt(f-p,0).L(f,0).L(f,20).L(S+x*Math.cos(G),_+x*Math.sin(G)).A(S,_,x,$,!1).L(f,Ue).L(f-p,Ue).L(f-p,F).A(S,_,x+p,G,!0).L(...b).cerrar(),Re=20+Math.hypot(S+x*Math.cos(G)-f,_+x*Math.sin(G)-20)+x*Math.abs(Pa({t:"A",a0:G,a1:$,ccw:!1}))+(Ue-D),Ee=new kt(f-p,0).L(...b).L(...v).A(S,_,x+p,O,!1).L(f-p,Ue).L(f,Ue).L(f,m-lt.y1).segs}let pe=new kt(0,t-40.5);C?pe.L(0,I).L(T,I).L(T,0):(pe.L(0,1),Oe(u=>u).forEach(u=>pe.L(...u)),pe.L(24,1).L(24,0)),p>0?pe.S(Ee).S(te):pe.L(f,0).L(f,20).S(j),pe.L(f,t).L(9.5,t).L(9.5,t-40.5);let De=pe.cerrar(),dt=Ia(j,S,!0),Be=new kt(n,1).L(n,t-30).L(n-1,t-30).L(n-1,t-1).L(g,t-1).L(g,m+lt.y1).S(dt);g<n-24-1e-9?Be.L(g,0).L(n-24,0).L(n-24,1):Be.L(g,1),Oe(u=>n-u).reverse().forEach(u=>Be.L(...u));let qe=Be.cerrar(),Qe=Math.sqrt(x*x-(M-_)**2),le=new kt(f+Y,M).L(S-Qe,M);le.A(S,_,x,Math.atan2(M-_,Qe),!1),le.L(g-Y,M).L(g-Y,m-lt.y1).S(Ia(he,S,!0)).L(g-Y,t-1).L(g-6,t-1).L(g-6,t).L(f+Y,t).L(f+Y,m+lt.y1).S(he);let ve=le.cerrar(),{lado:me,e:Me,pliegue:se}=Jt,Ke=new kt(n-me,t).L(n,t).L(n,t-me).L(n-2*Me,t-me).L(n-2*Me,t-me+se).L(n-Me,t-me+se).L(n-Me,t-Me).L(n-me+se,t-Me).L(n-me+se,t-2*Me).L(n-me,t-2*Me).cerrar(),ke=new kt(T,0).L(g,0).L(g,20).S(Ia(j,S,!1)).L(g,t).L(9.5,t).L(9.5,t-40.5).L(0,t-40.5);C&&ke.L(0,I).L(T,I);let st=ke.cerrar(),nt=[{id:"paredInt",nombre:"Pared interior",material:"EPS",capa:"EPS_PARED_INTERIOR",contorno:De},{id:"paredExt",nombre:"Pared exterior",material:"EPS",capa:"EPS_PARED_EXTERIOR",contorno:qe},{id:"tapa",nombre:"Tapa superior",material:"EPS",capa:"EPS_TAPA",contorno:ve},{id:"inserto",nombre:"Inserto superior OSB 9 \xD7 40",material:"OSB",capa:"OSB_INSERTO",contorno:Ai(0,t-40,9,t)},...C?[]:[{id:"perfilTInt",nombre:"Perfil T acero galvanizado 0,5 mm \xB7 lado interior",material:"ACERO",capa:"ACERO_PERFIL_T",contorno:Ie(u=>u),islas:[Ai(9,28.75,15,38.85)],alojamiento:!0}],{id:"perfilTExt",nombre:"Perfil T acero galvanizado 0,5 mm \xB7 lado exterior",material:"ACERO",capa:"ACERO_PERFIL_T",contorno:Ie(u=>n-u),islas:[Ai(n-15,28.75,n-9,38.85)],alojamiento:!0},...oe?[{id:"laminaAcustica",nombre:`L\xE1mina ac\xFAstica de alta densidad ${p} mm`,material:"ACUSTICA",capa:"LAMINA_ACUSTICA",contorno:oe,espesor:p}]:[],{id:"angulo",nombre:`\xC1ngulo de refuerzo ${Jt.lado} \xD7 ${Jt.lado} acero galvanizado ${Jt.e} mm`,material:"ACERO",capa:"ACERO_ANGULO",contorno:Ke}],xe=u=>{let h=new kt(...u[0]);return u.slice(1).forEach(v=>h.L(...v)),h.cerrar()};C&&nt.push({id:"premarco",nombre:`Premarco ${C.nombre} (de obra, no se suministra)`,material:"ACERO",capa:"PREMARCO",deObra:!0,sinBorde:!0,islasAire:!0,contorno:xe(C.po.exterior),islas:C.po.huecos.map(xe)});let B=Math.atan2(M-_,Qe),Ve=new kt(f,0).L(g,0).L(g,20).L(2*S-(S+x*Math.cos(G)),_+x*Math.sin(G)).A(S,_,x,Math.PI-$,!0).L(g,M).L(S+Qe,M).A(S,_,x,Math.PI-B,!0).L(f,M).L(f,_+x*Math.sin($)).A(S,_,x,G,!0).L(f,20).cerrar(),rt=u=>new kt(f,M).L(f,m-lt.y1).S(te).L(f,u).L(f+Y,u).L(f+Y,m+lt.y1).S(he).L(f+Y,M).cerrar(),_e=[rt(t),Ia(rt(t-1),S,!0),Ai(g-6,t-1,n-me,t),new kt(n-me+se,t-Me).L(n-Me,t-Me).L(n-Me,t-me+se).L(n-2*Me,t-me+se).L(n-2*Me,t-2*Me).L(n-me+se,t-2*Me).cerrar(),Ai(n-1,t-30,n,t-me),Ai(9,t-40.5,9.5,t),Ai(0,t-40.5,9,t-40),...C?[Ai(0,0,T,I)]:[]],Ye={sup:fc(s),int:fc(r),ext:fc(a)},Pe=t+Ye.sup;if(Ye.sup||Ye.int||Ye.ext){let u=[];for(let b of[...nt.filter(O=>!O.sinBorde).flatMap(O=>[O.contorno,...O.islas||[]]),Ve,..._e])for(let O of b)u.push(Vu(O),Gu(O));let h=(b,O,F,D)=>[...new Set(u.filter(L=>Math.abs(L[b]-O)<1e-9).map(L=>L[1-b]).filter(L=>L>F+1e-9&&L<D-1e-9))].sort((L,K)=>L-K),v=[];if(Ye.sup){let b=new kt(0,t);h(1,t,0,n).forEach(O=>b.L(O,t)),v.push({id:"recSup",nombre:`Recrecido superior \xB7 taco EPS grafitado ${Ye.sup} mm`,material:"NEOPOR",capa:"EPS_RECRECIDO",recrecido:"sup",espesor:Ye.sup,contorno:b.L(n,t).L(n,Pe).L(0,Pe).cerrar()})}let w=b=>{let O=h(0,b,0,Pe);return Ye.sup&&!O.includes(t)&&O.push(t),O.sort((F,D)=>F-D)};if(Ye.int){let b=new kt(-Ye.int,0).L(0,0);w(0).forEach(O=>b.L(0,O)),v.push({id:"recInt",nombre:`Recrecido interior \xB7 taco EPS grafitado ${Ye.int} mm`,material:"NEOPOR",capa:"EPS_RECRECIDO",recrecido:"int",espesor:Ye.int,contorno:b.L(0,Pe).L(-Ye.int,Pe).cerrar()})}if(Ye.ext){let b=new kt(n,0).L(n+Ye.ext,0).L(n+Ye.ext,Pe).L(n,Pe);w(n).reverse().forEach(O=>b.L(n,O)),v.push({id:"recExt",nombre:`Recrecido exterior \xB7 taco EPS grafitado ${Ye.ext} mm`,material:"NEOPOR",capa:"EPS_RECRECIDO",recrecido:"ext",espesor:Ye.ext,contorno:b.cerrar()})}nt.push(...v)}let U={x0:Ye.int?-Ye.int:0,x1:n+Ye.ext,y0:0,y1:Pe,ancho:n+Ye.int+Ye.ext,alto:Pe};return{P:n,L:e,H:t,a:f,b:g,rollo:{cx:S,cy:_,r:x,D:2*x},piezas:nt,testero:st,abertura:{x0:f,x1:g},aire:{camara:Ve,holguras:_e},lamina:{espesor:p,desarrollo:Re,yMax:p?Ue:0},rec:Ye,envolvente:U,grande:l,formato:c,ext:c.ext,yTapa:M,catalogo:!l&&Hu({P:n,L:e,H:t}),premarco:C?{id:C.id,nombre:C.nombre,D:C.po.D,H:C.po.H,xP:T,yP:I}:null}}function nn(n,e=.5){let t=[];for(let i of n){if(i.t==="L"){t.push([i.x0,i.y0]);continue}let s=Pa(i),r=Math.max(2,Math.ceil(Math.abs(s)*i.r/e));for(let a=0;a<r;a++){let o=i.a0+s*a/r;t.push([i.cx+i.r*Math.cos(o),i.cy+i.r*Math.sin(o)])}}return t}function Es(n){let e=0;for(let t=0;t<n.length;t++){let[i,s]=n[t],[r,a]=n[(t+1)%n.length];e+=i*a-r*s}return e/2}function Da(n,e=.2){return Math.abs(Es(nn(n.contorno,e)))}var xc=[12.5,15],yc=[1,2],Oa={estandar:{nombre:"Placa de yeso laminado est\xE1ndar (tipo A)",corto:"est\xE1ndar",lambda:.25,masa:{12.5:8.6,15:10.5}},acustica:{nombre:"Placa de yeso ac\xFAstica de alta densidad",corto:"ac\xFAstica alta densidad",lambda:.27,masa:{12.5:12.8,15:15.5}}},Tm=n=>String(n).replace(".",",");function Ji(n,e={}){if(!n||!n.pyl)return null;let t={...Oa};for(let[l,c]of Object.entries(e||{}))t[l]={...t[l]||{},...c,masa:{...(t[l]||{}).masa||{},...(c||{}).masa||{}}};let i=t[n.pylTipo]?n.pylTipo:"estandar",s=t[i],r=xc.includes(Number(n.pylEspesor))?Number(n.pylEspesor):12.5,a=yc.includes(Number(n.pylCapas))?Number(n.pylCapas):1,o=(s.masa||{})[r]??0;return{tipo:i,capas:a,espesor:r,lambda:s.lambda,nombre:s.nombre,masa:a*o,masaPlaca:o,espesorTotal:a*r,texto:`${a===2?"2 \xD7 ":""}${Tm(r)} mm ${s.corto||s.nombre}`,clave:`${i}:${a}x${r}:${s.lambda}`}}var $u=[["EPS_PARED_INTERIOR",1,"CONTINUOUS"],["EPS_PARED_EXTERIOR",5,"CONTINUOUS"],["EPS_TAPA",3,"CONTINUOUS"],["OSB_INSERTO",30,"CONTINUOUS"],["ACERO_PERFIL_T",6,"CONTINUOUS"],["ACERO_ANGULO",6,"CONTINUOUS"],["PREMARCO",9,"CONTINUOUS"],["LAMINA_ACUSTICA",14,"CONTINUOUS"],["EPS_RECRECIDO",8,"CONTINUOUS"],["PYL_OBRA",8,"CONTINUOUS"],["EJE_ROLLO",4,"DASHED"],["COTAS",2,"CONTINUOUS"],["TEXTO",7,"CONTINUOUS"]],Dt=n=>(Math.abs(n)<1e-9?0:n).toFixed(4),Wu=n=>{let e=n*180/Math.PI%360;return e<0&&(e+=360),e},Ua=class{constructor(){this.e=[],this.min=[1/0,1/0],this.max=[-1/0,-1/0],this.ox=0}ext(e,t){this.min=[Math.min(this.min[0],e),Math.min(this.min[1],t)],this.max=[Math.max(this.max[0],e),Math.max(this.max[1],t)]}linea(e,t,i,s,r){t+=this.ox,s+=this.ox,this.ext(t,i),this.ext(s,r),this.e.push("0","LINE","8",e,"10",Dt(t),"20",Dt(i),"30","0.0","11",Dt(s),"21",Dt(r),"31","0.0")}arco(e,t,i,s,r,a){t+=this.ox,this.ext(t-s,i-s),this.ext(t+s,i+s),this.e.push("0","ARC","8",e,"10",Dt(t),"20",Dt(i),"30","0.0","40",Dt(s),"50",Wu(r).toFixed(6),"51",Wu(a).toFixed(6))}circulo(e,t,i,s){t+=this.ox,this.ext(t-s,i-s),this.ext(t+s,i+s),this.e.push("0","CIRCLE","8",e,"10",Dt(t),"20",Dt(i),"30","0.0","40",Dt(s))}texto(e,t,i,s,r,a=!1,o=0){t+=this.ox,this.ext(t,i);let l=["0","TEXT","8",e,"10",Dt(t),"20",Dt(i),"30","0.0","40",Dt(s),"1",r];o&&l.push("50",o.toFixed(3)),a&&l.push("72","1","11",Dt(t),"21",Dt(i),"31","0.0"),this.e.push(...l)}contorno(e,t){for(let i of t)i.t==="L"?this.linea(e,i.x0,i.y0,i.x1,i.y1):Pa(i)>0?this.arco(e,i.cx,i.cy,i.r,i.a0,i.a1):this.arco(e,i.cx,i.cy,i.r,i.a1,i.a0)}cota(e,t,i,s,r,a=3.5){let o="COTAS";if(r==="h"){let c=i,[d,p]=e,[f,g]=t;this.linea(o,d,p,d,c+Math.sign(c-p)*2),this.linea(o,f,g,f,c+Math.sign(c-g)*2),this.linea(o,d,c,f,c),this.linea(o,d-2/2,c-2/2,d+2/2,c+2/2),this.linea(o,f-2/2,c-2/2,f+2/2,c+2/2),this.texto(o,(d+f)/2,c+1.5,a,s,!0)}else{let c=i,[d,p]=e,[f,g]=t;this.linea(o,d,p,c+Math.sign(c-d)*2,p),this.linea(o,f,g,c+Math.sign(c-f)*2,g),this.linea(o,c,p,c,g),this.linea(o,c-2/2,p-2/2,c+2/2,p+2/2),this.linea(o,c-2/2,g-2/2,c+2/2,g+2/2),this.texto(o,c-1.5,(p+g)/2,a,s,!0,90)}}documento(){let t=this.min.map(a=>a-5),i=this.max.map(a=>a+5),s=["0","SECTION","2","HEADER","9","$ACADVER","1","AC1009","9","$DWGCODEPAGE","3","ANSI_1252","9","$INSBASE","10","0.0","20","0.0","30","0.0","9","$EXTMIN","10",Dt(t[0]),"20",Dt(t[1]),"30","0.0","9","$EXTMAX","10",Dt(i[0]),"20",Dt(i[1]),"30","0.0","9","$LIMMIN","10",Dt(t[0]),"20",Dt(t[1]),"9","$LIMMAX","10",Dt(i[0]),"20",Dt(i[1]),"9","$LTSCALE","40","5.0","0","ENDSEC"],r=["0","SECTION","2","TABLES","0","TABLE","2","LTYPE","70","2","0","LTYPE","2","CONTINUOUS","70","0","3","Solid line","72","65","73","0","40","0.0","0","LTYPE","2","DASHED","70","0","3","__ __ __","72","65","73","2","40","0.75","49","0.5","49","-0.25","0","ENDTAB","0","TABLE","2","LAYER","70",String($u.length+1),"0","LAYER","2","0","70","0","62","7","6","CONTINUOUS",...$u.flatMap(([a,o,l])=>["0","LAYER","2",a,"70","0","62",String(o),"6",l]),"0","ENDTAB","0","TABLE","2","STYLE","70","1","0","STYLE","2","STANDARD","70","0","40","0.0","41","1.0","50","0.0","71","0","42","2.5","3","txt","4","","0","ENDTAB","0","ENDSEC"];return[...s,...r,"0","SECTION","2","ENTITIES",...this.e,"0","ENDSEC","0","EOF"].join(`\r
`)+`\r
`}};function Xu(n){let e=new Uint8Array(n.length);for(let t=0;t<n.length;t++){let i=n.charCodeAt(t);e[t]=i<256?i:63}return e}function qu(n,e,t={}){let i=new Ua;return Yu(i,n,e,t),i.documento()}function vc(n,e={}){let t=new Ua,i=0;for(let{sec:s,cfg:r,titulo:a}of n){let o=s.envolvente||{x0:0,x1:s.P};t.ox=i+20-o.x0,Yu(t,s,r,{...e,titulo:a}),i+=o.x1-o.x0+20+330}return t.documento()}function Yu(n,e,t,{cotas:i=!0,pyl:s=!0,titulo:r=""}={}){for(let _ of e.piezas){n.contorno(_.capa,_.contorno);for(let m of _.islas||[])n.contorno(_.capa,m)}let a=s?Ji(t,t.catalogoPlacas):null,o=e.envolvente||{x0:0,x1:e.P,y1:e.H},l=e.rec||{},c=o.y1;if(a){for(let _=0;_<a.capas;_++){let m=o.x0-_*a.espesor,M=o.x0-(_+1)*a.espesor;n.linea("PYL_OBRA",m,0,M,0),n.linea("PYL_OBRA",M,0,M,c),n.linea("PYL_OBRA",M,c,m,c)}n.texto("TEXTO",o.x0-a.espesorTotal/2,c/2,3,`PYL ${a.texto} (obra, solo c\xE1lculo)`,!0,90)}let{cx:d,cy:p,r:f}=e.rollo;if(n.circulo("EJE_ROLLO",d,p,f),n.linea("EJE_ROLLO",d-6,p,d+6,p),n.linea("EJE_ROLLO",d,p-6,d,p+6),n.texto("TEXTO",d,p-14,4,`\xD8 c\xE1mara rollo ${hn(2*f)}`,!0),i){let{P:_,H:m,L:M}=e;n.cota([0,0],[_,0],-22,`${hn(_)}`,"h"),n.cota([o.x1,0],[o.x1,m],o.x1+22,`${hn(m)}`,"v"),(l.sup||l.int||l.ext)&&(n.cota([o.x0,0],[o.x1,0],-34,`total ${hn(o.x1-o.x0)}`,"h"),n.cota([o.x1,0],[o.x1,c],o.x1+36,`total ${hn(c)}`,"v"),l.sup&&n.cota([o.x1,m],[o.x1,c],o.x1+22,`${hn(l.sup)}`,"v",3)),n.cota([0,p],[M,p],p+16,`${hn(M)}`,"h",3);let C=e.ext??15;n.cota([_-C,p],[_,p],p+16,hn(C),"h",3),n.cota([e.a,0],[e.b,0],-10,`abertura ${hn(e.b-e.a)}`,"h",3)}n.texto("TEXTO",o.x0+2,c+10,5,"INTERIOR"),n.texto("TEXTO",o.x1-28,c+10,5,"EXTERIOR");let g=t.ancho+t.apoyoIzq+t.apoyoDer,x=[`AISLANTECH - Caj\xF3n t\xFAnel a medida - SECCI\xD3N TRANSVERSAL${r?" - "+r:""}`,`Profundidad ${e.P} mm \xB7 Pared interior ${e.L} mm \xB7 Altura ${e.H} mm \xB7 \xD8 c\xE1mara ${hn(2*f)} mm`,`Longitud ${g} mm (hueco ${t.ancho} + apoyos ${t.apoyoIzq} / ${t.apoyoDer}) \xB7 Testeros OSB ${t.testero} mm`,`${t.referencia?"Ref.: "+t.referencia+" \xB7 ":""}Unidades: mm \xB7 Escala 1:1 \xB7 ${t.fecha||""}`];(l.sup||l.int||l.ext)&&x.splice(3,0,`Recrecidos EPS grafitado: superior ${l.sup||0} \xB7 interior ${l.int||0} \xB7 exterior ${l.ext||0} mm \xB7 secci\xF3n total ${hn(o.x1-o.x0)} \xD7 ${hn(c)} mm`),e.lamina&&e.lamina.espesor&&x.splice(3,0,`L\xE1mina ac\xFAstica de alta densidad ${e.lamina.espesor} mm en la cara de la pared interior (lado del rollo)`),e.grande&&x.push(`GRAN FORMATO - tapa ${hn(e.formato.tapa)} mm (m\xEDn. ${hn(e.formato.sup)} sobre el rollo) y pared exterior m\xEDn. ${hn(e.ext)} mm`),e.catalogo||x.push("CONFIGURACI\xD3N PERSONALIZADA - pendiente de revisi\xF3n t\xE9cnica");let S=l.sup||l.int||l.ext?-46:-40;x.forEach((_,m)=>n.texto("TEXTO",o.x0,S-m*7,4,_))}function hn(n){return Number.isInteger(n)?String(n):n.toFixed(1).replace(".",",")}var wm="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz_$";function sn(){let n=new Uint8Array(16);globalThis.crypto.getRandomValues(n),n[6]=n[6]&15|64,n[8]=n[8]&63|128;let e=0n;for(let i of n)e=e<<8n|BigInt(i);let t="";for(let i=0;i<22;i++)t=wm[Number(e&63n)]+t,e>>=6n;return t}function Bt(n){if(n==null)return"$";let e="";for(let t of String(n)){let i=t.codePointAt(0);t==="'"?e+="''":t==="\\"?e+="\\\\":i>=32&&i<=126?e+=t:i<=65535?e+="\\X2\\"+i.toString(16).toUpperCase().padStart(4,"0")+"\\X0\\":e+="\\X4\\"+i.toString(16).toUpperCase().padStart(8,"0")+"\\X0\\"}return`'${e}'`}function St(n){if(!Number.isFinite(n))throw new Error("IFC: n\xFAmero no v\xE1lido");let e=(Math.abs(n)<1e-9?0:n).toPrecision(12).replace(/0+$/,"").replace(/\.$/,".");return!e.includes(".")&&!e.includes("e")&&(e+="."),e.replace("e","E").replace(/\.E/,".E")}var Sc=class{constructor(){this.l=[]}add(e){return this.l.push(e),`#${this.l.length}`}texto(e){return["ISO-10303-21;","HEADER;",...e,"ENDSEC;","DATA;",...this.l.map((t,i)=>`#${i+1}=${t};`),"ENDSEC;","END-ISO-10303-21;",""].join(`
`)}},Rm={EPS:[.894,.906,.918],OSB:[.788,.635,.153],ACERO:[.663,.702,.741],ACUSTICA:[.365,.251,.216],NEOPOR:[.655,.678,.706]},Cm={EPS:".INSULATION.",OSB:".USERDEFINED.",ACERO:".USERDEFINED.",ACUSTICA:".USERDEFINED.",NEOPOR:".INSULATION."},Im={EPS:"$",OSB:"'Tablero OSB'",ACERO:"'Pieza de acero galvanizado'",ACUSTICA:"'L\xE1mina ac\xFAstica'",NEOPOR:"'Recrecido'"};function ju(n,e={}){let t=new Sc,i=e.lambdaFijos||{OSB:.13,ACERO:50},s=e.fecha||new Date,r=Math.floor(s.getTime()/1e3),a=(xe,B,Se)=>t.add(`IFCCARTESIANPOINT((${St(xe)},${St(B)},${St(Se)}))`),o=(xe,B)=>t.add(`IFCCARTESIANPOINT((${St(xe)},${St(B)}))`),l=(xe,B,Se)=>t.add(`IFCDIRECTION((${St(xe)},${St(B)},${St(Se)}))`),c=a(0,0,0),d=l(0,0,1),p=l(1,0,0),f=l(0,-1,0),g=(xe=c,B="$",Se="$")=>t.add(`IFCAXIS2PLACEMENT3D(${xe},${B},${Se})`),x=t.add("IFCORGANIZATION($,'AISLANTECH',$,$,$)"),S=t.add(`IFCPERSON($,${Bt("Presupuestador web")},$,$,$,$,$,$)`),_=t.add(`IFCPERSONANDORGANIZATION(${S},${x},$)`),m=t.add(`IFCAPPLICATION(${x},'2',${Bt("Presupuestador caj\xF3n t\xFAnel AISLANTECH")},'aislantech-cajon')`),M=t.add(`IFCOWNERHISTORY(${_},${m},$,.ADDED.,${r},$,$,${r})`),C=t.add("IFCSIUNIT(*,.LENGTHUNIT.,.MILLI.,.METRE.)"),T=t.add("IFCSIUNIT(*,.AREAUNIT.,$,.SQUARE_METRE.)"),I=t.add("IFCSIUNIT(*,.VOLUMEUNIT.,$,.CUBIC_METRE.)"),P=t.add("IFCSIUNIT(*,.PLANEANGLEUNIT.,$,.RADIAN.)"),y=t.add("IFCSIUNIT(*,.MASSUNIT.,.KILO.,.GRAM.)"),E=t.add("IFCSIUNIT(*,.THERMODYNAMICTEMPERATUREUNIT.,$,.DEGREE_CELSIUS.)"),z=t.add("IFCSIUNIT(*,.POWERUNIT.,$,.WATT.)"),N=t.add("IFCSIUNIT(*,.LENGTHUNIT.,$,.METRE.)"),G=t.add("IFCSIUNIT(*,.THERMODYNAMICTEMPERATUREUNIT.,$,.KELVIN.)"),$=(xe,B)=>t.add(`IFCDERIVEDUNITELEMENT(${xe},${B})`),Z=t.add(`IFCDERIVEDUNIT((${$(z,1)},${$(N,-1)},${$(G,-1)}),.THERMALCONDUCTANCEUNIT.,$)`),k=t.add(`IFCDERIVEDUNIT((${$(z,1)},${$(N,-2)},${$(G,-1)}),.THERMALTRANSMITTANCEUNIT.,$)`),j=t.add("IFCSIUNIT(*,.PRESSUREUNIT.,$,.PASCAL.)"),te=t.add("IFCSIUNIT(*,.TIMEUNIT.,$,.SECOND.)"),Y=t.add(`IFCDERIVEDUNIT((${$(N,1)},${$(te,-1)}),.LINEARVELOCITYUNIT.,$)`),fe=t.add("IFCMONETARYUNIT('EUR')"),ne=t.add(`IFCUNITASSIGNMENT((${[C,T,I,P,y,E,Z,k,j,te,Y,fe].join(",")}))`),ae=t.add(`IFCGEOMETRICREPRESENTATIONCONTEXT($,'Model',3,1.E-05,${g()},$)`),he=t.add(`IFCGEOMETRICREPRESENTATIONSUBCONTEXT('Body','Model',*,*,*,*,${ae},$,.MODEL_VIEW.,$)`),Ie=t.add(`IFCPROJECT('${sn()}',${M},${Bt(e.nombreProyecto||"Presupuesto caj\xF3n t\xFAnel")},${Bt("Generado por el presupuestador de caj\xF3n t\xFAnel a medida de AISLANTECH")},$,$,$,(${ae}),${ne})`),Oe=t.add(`IFCLOCALPLACEMENT($,${g()})`),oe=t.add(`IFCSITE('${sn()}',${M},'Emplazamiento',$,$,${Oe},$,$,.ELEMENT.,$,$,$,$,$)`),Ee=t.add(`IFCLOCALPLACEMENT(${Oe},${g()})`),Re=t.add(`IFCBUILDING('${sn()}',${M},'Edificio',$,$,${Ee},$,$,.ELEMENT.,$,$,$)`),Ue=t.add(`IFCLOCALPLACEMENT(${Ee},${g()})`),pe=t.add(`IFCBUILDINGSTOREY('${sn()}',${M},'Planta',$,$,${Ue},$,$,.ELEMENT.,0.)`);t.add(`IFCRELAGGREGATES('${sn()}',${M},$,$,${Ie},(${oe}))`),t.add(`IFCRELAGGREGATES('${sn()}',${M},$,$,${oe},(${Re}))`),t.add(`IFCRELAGGREGATES('${sn()}',${M},$,$,${Re},(${pe}))`);let De=new Map,dt=new Map,Be=(xe,B,Se,Ve,rt)=>{let _e=`${xe}|${B}|${Se}`;if(De.has(_e))return De.get(_e);let Ye=t.add(`IFCMATERIAL(${Bt(B)},$,${Bt(Ve)})`),Pe=[`IFCPROPERTYSINGLEVALUE('ThermalConductivity',$,IFCTHERMALCONDUCTIVITYMEASURE(${St(Se)}),$)`].map(u=>t.add(u));t.add(`IFCMATERIALPROPERTIES('Pset_MaterialThermal',$,(${Pe.join(",")}),${Ye})`),rt&&t.add(`IFCMATERIALPROPERTIES('Pset_MaterialCommon',$,(${t.add(`IFCPROPERTYSINGLEVALUE('MassDensity',$,IFCMASSDENSITYMEASURE(${St(rt)}),$)`)}),${Ye})`);let U={m:Ye,piezas:[],clave:xe};return De.set(_e,U),U},qe=xe=>{if(dt.has(xe))return dt.get(xe);let[B,Se,Ve]=Rm[xe]||[.7,.7,.7],rt=t.add(`IFCSURFACESTYLE(${Bt(xe)},.BOTH.,(${t.add(`IFCSURFACESTYLESHADING(${t.add(`IFCCOLOURRGB($,${St(B)},${St(Se)},${St(Ve)})`)},0.)`)}))`);return dt.set(xe,rt),rt},Qe=xe=>{let Se=nn(xe,.5).map(([Ve,rt])=>o(Ve,rt));return Se.push(Se[0]),t.add(`IFCPOLYLINE((${Se.join(",")}))`)},le=(xe,B,Se,Ve)=>t.add(`IFCPOLYLINE((${[o(xe,B),o(Se,B),o(Se,Ve),o(xe,Ve),o(xe,B)].join(",")}))`),ve=(xe,B,Se)=>t.add(`IFCEXTRUDEDAREASOLID(${xe},${g(a(0,Se,0),f,p)},${l(0,0,1)},${St(Se-B)})`),me=(xe,B,Se)=>B&&B.length?t.add(`IFCARBITRARYPROFILEDEFWITHVOIDS(.AREA.,${Bt(Se)},${Qe(xe)},(${B.map(Qe).join(",")}))`):t.add(`IFCARBITRARYCLOSEDPROFILEDEF(.AREA.,${Bt(Se)},${Qe(xe)})`),Me=(xe,B)=>{for(let Se of xe)t.add(`IFCSTYLEDITEM(${Se},(${qe(B)}),$)`);return t.add(`IFCPRODUCTDEFINITIONSHAPE($,$,(${t.add(`IFCSHAPEREPRESENTATION(${he},'Body','SweptSolid',(${xe.join(",")}))`)}))`)},se=(xe,B,Se)=>t.add(`IFCPROPERTYSINGLEVALUE(${Bt(xe)},${Se?Bt(Se):"$"},${B},$)`),Ke=(xe,B,Se)=>{let Ve=t.add(`IFCPROPERTYSET('${sn()}',${M},${Bt(xe)},$,(${Se.join(",")}))`);t.add(`IFCRELDEFINESBYPROPERTIES('${sn()}',${M},$,$,(${B.join(",")}),${Ve})`)},ke=[],st=0;n.forEach((xe,B)=>{let{sec:Se,cfg:Ve,pre:rt,termico:_e}=xe,Ye=Ve.ancho+Ve.apoyoIzq+Ve.apoyoDer,Pe=Ve.testero,U=0,u=Ye,h=["Caj\xF3n t\xFAnel",xe.titulo,Ve.referencia].filter(Boolean).join(" \xB7 "),v=t.add(`IFCLOCALPLACEMENT(${Ue},${g(a(st,0,0))})`),w=Se.envolvente||{x0:0,x1:Se.P,y1:Se.H},b=Se.rec||{},O=!!(b.sup||b.int||b.ext);st+=w.x1-w.x0+600;let F=`P ${Se.P} \xD7 H ${Se.H} \xD7 L ${Ye} mm \xB7 pared interior ${Se.L} mm \xB7 \xD8 c\xE1mara ${+Se.rollo.D.toFixed(1)} mm${O?` \xB7 recrecidos sup. ${b.sup||0} / int. ${b.int||0} / ext. ${b.ext||0} mm (total ${w.x1-w.x0} \xD7 ${w.y1})`:""}`,D=t.add(`IFCELEMENTASSEMBLY('${sn()}',${M},${Bt(h)},${Bt(F)},${Bt("Caj\xF3n t\xFAnel de persiana")},${v},$,${Bt(Ve.referencia||null)},.FACTORY.,.USERDEFINED.)`);ke.push(D);let L=[],K=(ue,Ge,at,yt,Rt=null)=>{let It=t.add(`IFCLOCALPLACEMENT(${v},${g()})`),Tt=t.add(`IFCBUILDINGELEMENTPART('${sn()}',${M},${Bt(ue)},${Bt(Rt)},${Im[Ge]},${It},${Me(yt,Ge)},$,${Cm[Ge]})`);return L.push(Tt),at.piezas.push(Tt),Tt},A=xe.lamina||{};for(let ue of Se.piezas){let Ge=Na.includes(ue.id),at=[ve(me(ue.contorno,ue.islas,ue.nombre),Ge?U+Pe:U,Ge?u-Pe:u)],yt;if(ue.material==="EPS")yt=Be("EPS",xe.matEPS.nombre,xe.matEPS.lambda,"Aislamiento",xe.matEPS.densidad);else if(ue.material==="NEOPOR"){let Rt=xe.matRec||xe.matEPS;yt=Be("NEOPOR",Rt.nombre,Rt.lambda,"Aislamiento",Rt.densidad)}else ue.material==="OSB"?yt=Be("OSB","Tablero OSB",i.OSB,"Madera"):ue.material==="ACUSTICA"?yt=Be("ACUSTICA",`${A.nombre||"L\xE1mina ac\xFAstica de alta densidad"} (\u03BB provisional)`,A.lambda??.25,"Ac\xFAstico"):yt=Be("ACERO","Acero galvanizado",i.ACERO,"Acero",7850);if(ue.id==="angulo"){let{lado:Rt,e:It}=Jt,Tt=Se.P,_n=Se.H,En=(Bn,Wi,Ss,Aa)=>t.add(`IFCEXTRUDEDAREASOLID(${t.add(`IFCARBITRARYCLOSEDPROFILEDEF(.AREA.,$,${le(Bn,Wi,Ss,Aa)})`)},${g()},${d},${St(_n)})`);at.push(En(Tt,U,Tt+It,U+Rt),En(Tt-Rt,U-It,Tt+It,U),En(Tt,u-Rt,Tt+It,u),En(Tt-Rt,u,Tt+It,u+It))}K(ue.nombre,ue.material,yt,at,ue.alojamiento?"Geometr\xEDa del alojamiento del perfil; la chapa de 0,5 mm va plegada dentro":null)}let V=Be("OSB","Tablero OSB",i.OSB,"Madera"),H=()=>t.add(`IFCARBITRARYCLOSEDPROFILEDEF(.AREA.,'Testero',${Qe(Se.testero)})`);K(`Testero izquierdo OSB ${Pe} mm`,"OSB",V,[ve(H(),U,U+Pe)]),K(`Testero derecho OSB ${Pe} mm`,"OSB",V,[ve(H(),u-Pe,u)]),t.add(`IFCRELAGGREGATES('${sn()}',${M},$,$,${D},(${L.join(",")}))`);let ie=ue=>`IFCPOSITIVELENGTHMEASURE(${St(ue)})`,ee=ue=>`IFCLABEL(${Bt(ue)})`,ce=ue=>`IFCTEXT(${Bt(ue)})`,ge=[se("Fabricante",ee("AISLANTECH")),se("Producto",ee("Caj\xF3n t\xFAnel a medida")),se("Referencia",ee(Ve.referencia||"\u2014")),se("TipoSeccion",ee(Se.catalogo?"Cat\xE1logo":`${Se.grande?"Gran formato":"Personalizada"} (requiere revisi\xF3n t\xE9cnica)`)),se("Profundidad",ie(Se.P)),se("Altura",ie(Se.H)),se("ParedInterior",ie(Se.L),"Espesor m\xEDnimo de la pared interior frente al rollo"),se("ParedExterior",ie(Se.ext??15),"Espesor m\xEDnimo de la pared exterior frente al rollo"),se("Serie",ee(Se.grande?"Gran formato (tapa y pared exterior \xD7 1,5)":"Est\xE1ndar")),se("EspesorTapa",ie(Se.formato?Se.formato.tapa:40)),se("Longitud",ie(Ye)),se("AnchoHueco",ie(Ve.ancho)),se("ApoyoIzquierdo",ie(Ve.apoyoIzq)),se("ApoyoDerecho",ie(Ve.apoyoDer)),se("DiametroCamaraRollo",ie(Se.rollo.D)),se("AberturaInferior",ie(Se.b-Se.a)),se("Testeros",ee(`2 \xD7 OSB ${Pe} mm`)),se("MaterialAislante",ee(xe.matEPS.nombre)),se("LambdaAislante",`IFCTHERMALCONDUCTIVITYMEASURE(${St(xe.matEPS.lambda)})`),se("PerfilesT",ee("2 \xD7 perfil T de acero galvanizado plegado 0,5 mm")),se("AnguloRefuerzo",ee(`${Jt.lado} \xD7 ${Jt.lado} mm acero galvanizado ${Jt.e} mm con pliegues de ${Jt.pliegue} mm`)),se("LaminaAcustica",ee(Se.lamina&&Se.lamina.espesor?`${A.nombre||"L\xE1mina ac\xFAstica de alta densidad"} ${Se.lamina.espesor} mm (cara del rollo, pared interior)`:"Sin l\xE1mina")),se("Recrecidos",ee(O?`${(xe.matRec||xe.matEPS).nombre}: superior ${b.sup||0} \xB7 interior ${b.int||0} \xB7 exterior ${b.ext||0} mm`:"Sin recrecidos"),"Tacos pegados al caj\xF3n en toda su longitud"),...O?[se("AnchoTotalSeccion",ie(w.x1-w.x0),"Profundidad con recrecidos"),se("AltoTotalSeccion",ie(w.y1),"Altura con recrecido superior")]:[],se("PlacaYesoEnCalculo",`IFCBOOLEAN(${xe.placa?".T.":".F."})`,"Placa de yeso de obra considerada solo en el c\xE1lculo; no se suministra"),...xe.placa?[se("PlacaYeso",ee(`${xe.placa.texto} \xB7 ${xe.placa.masa} kg/m\xB2 \xB7 \u03BB ${xe.placa.lambda}`),"Obra; no forma parte del suministro")]:[],se("Cantidad",`IFCCOUNTMEASURE(${Math.max(1,Math.floor(Ve.cantidad||1))})`)];rt&&ge.push(se("PrecioUnitarioSinIVA",`IFCMONETARYMEASURE(${St(rt.unidad)})`,"Orientativo, sujeto a revisi\xF3n t\xE9cnica")),Ke("Pset_AislantechCajonTunel",[D],ge);let ze=e.condiciones||{},de=_e?[se("ThermalTransmittance",`IFCTHERMALTRANSMITTANCEMEASURE(${St(+_e.U.toFixed(3))})`,"Usb del caj\xF3n aislado (EN ISO 10077-2)"),se("L2D",`IFCREAL(${St(+_e.L2D.toFixed(4))})`,"Coeficiente de acoplamiento t\xE9rmico 2D, W/(m\xB7K)"),se("fRsi",`IFCPOSITIVERATIOMEASURE(${St(+_e.fRsi.toFixed(3))})`,`EN ISO 13788 \xB7 Rsi 0,25 \xB7 criterio \u2265 ${_e.fRsiMin??ze.fRsiMin??.7}`),se("CumpleFRsi",`IFCBOOLEAN(${_e.cumpleFRsi?".T.":".F."})`),se("TsiMin",`IFCTHERMODYNAMICTEMPERATUREMEASURE(${St(+_e.tsiMin.toFixed(2))})`,`\u03B8i ${_e.ti} \xB0C / \u03B8e ${_e.te} \xB0C`),se("Metodo",ce(`Diferencias finitas 2D, n\xFAcleo Aislantherm ${_e.version||e.nucleo||""}; caj\xF3n aislado, base y coronaci\xF3n adiab\xE1ticas`))]:[se("Estado",ee("Sin calcular"),"Calcula la t\xE9rmica en el presupuestador antes de exportar")];Ke("Pset_AislantechCajonTermico",[D],de);let Ae=xe.persiana;if(Ae){let ue=yt=>`IFCBOOLEAN(${yt?".T.":".F."})`,Ge=Ae.viento,at=[se("AltoHueco",ie(Ae.alto)),se("SistemaLama",ee(Ae.sistema)),se("DiametroEje",ie(Ae.eje)),se("DiametroRollo",ie(+Ae.D.toFixed(1)),"Persiana subida, \u221A(eje\xB2 + k \xB7 alto); estimaci\xF3n"),se("RolloCabeEnCamara",ue(Ae.cabe)),se("Estado",ee({ok:"Cumple",panos:`Necesita ${Ge&&Ge.panos} pa\xF1os`,consultar:"Fuera de la tabla ensayada: consultar","no-cabe":"El rollo no cabe en la c\xE1mara"}[Ae.estado]))];Ge&&at.push(se("ZonaEolica",ee(Ge.zona),"CTE DB-SE-AE, Anejo D, Figura D.1"),se("VelocidadBasica",`IFCLINEARVELOCITYMEASURE(${St(Ge.vb)})`),se("GradoAspereza",ee(Ge.entorno)),se("AlturaReferencia",ie(Ge.altura*1e3),"Altura del hueco m\xE1s alto de la obra"),se("PresionViento",`IFCPRESSUREMEASURE(${St(Math.round(Ge.pa))})`,`p = \xBD\xB71,25\xB7vb\xB2\xB7ce\xB7Cp, Cp ${xe.cp??.18}`),se("ClaseVientoRequerida",ee(Ge.clase||"< V2"),"UNE-EN 13659"),...Ge.fuera?[]:[se("AnchoMaximoPano",ie(Math.round(Ge.anchoMax))),se("NumeroPanos",`IFCCOUNTMEASURE(${Ge.panos})`)]),Ae.estado!=="ok"&&Ae.alternativa&&at.push(se("SistemaAlternativo",ee(`${Ae.alternativa.sistema} \xB7 eje \xD8 ${Ae.alternativa.eje}`))),Ke("Pset_AislantechPersiana",[D],at)}let Fe=rt&&rt.medidas;if(Fe){let ue=[t.add(`IFCQUANTITYLENGTH('Longitud',$,$,${St(Ye)},$)`),t.add(`IFCQUANTITYVOLUME('VolumenAislante',$,$,${St(Fe.volEPS)},$)`),t.add(`IFCQUANTITYAREA('SuperficieTesteros',$,$,${St(Fe.m2Testeros)},$)`),t.add(`IFCQUANTITYLENGTH('LongitudPerfilesT',$,$,${St(Fe.mlPerfiles*1e3)},$)`),t.add(`IFCQUANTITYLENGTH('LongitudAngulo',$,$,${St(Fe.mlAngulo*1e3)},$)`)];Fe.m2Lamina>0&&ue.push(t.add(`IFCQUANTITYAREA('SuperficieLaminaAcustica',$,$,${St(Fe.m2Lamina)},$)`)),Fe.volRecrecido>0&&ue.push(t.add(`IFCQUANTITYVOLUME('VolumenRecrecidos',$,$,${St(Fe.volRecrecido)},$)`));let Ge=t.add(`IFCELEMENTQUANTITY('${sn()}',${M},'Qto_AislantechCajonTunel',$,$,(${ue.join(",")}))`);t.add(`IFCRELDEFINESBYPROPERTIES('${sn()}',${M},$,$,(${D}),${Ge})`)}}),t.add(`IFCRELCONTAINEDINSPATIALSTRUCTURE('${sn()}',${M},$,$,(${ke.join(",")}),${pe})`);for(let{m:xe,piezas:B}of De.values())B.length&&t.add(`IFCRELASSOCIATESMATERIAL('${sn()}',${M},$,$,(${B.join(",")}),${xe})`);let nt=s.toISOString().slice(0,19);return t.texto(["FILE_DESCRIPTION(('ViewDefinition [ReferenceView_V1.2]'),'2;1');",`FILE_NAME(${Bt(e.nombreArchivo||"cajon_tunel.ifc")},'${nt}',(''),('AISLANTECH'),'Presupuestador cajon tunel','Presupuestador cajon tunel AISLANTECH','');`,"FILE_SCHEMA(('IFC4'));"])}function An(n,e){return(n.materiales||[]).find(t=>t.id===e)||(n.materiales||[])[0]}function mr(n){return An(n,(n.recrecido||{}).material||"eps_g")}function Mc(n,e){let t=e.ancho+e.apoyoIzq+e.apoyoDer,i=e.testero,s={};for(let c of n.piezas)s[c.id]=Da(c);let r=n.piezas.filter(c=>c.recrecido),a=Math.abs(Es(nn(n.testero,.2))),o=t-2*i,l=c=>c/1e9;return{longitud:t,volEPS:l(s.paredExt*t+(s.paredInt+s.tapa)*o),mlInserto:t/1e3,nPerfiles:n.piezas.some(c=>c.id==="perfilTInt")?2:1,mlPerfiles:(t+(n.piezas.some(c=>c.id==="perfilTInt")?o:0))/1e3,mlAngulo:(t+2*n.H)/1e3,m2Testeros:2*a/1e6,volRecrecido:l(r.reduce((c,d)=>c+s[d.id],0)*t),mlRecrecido:r.length*t/1e3,m2Lamina:n.lamina&&n.lamina.espesor?n.lamina.desarrollo*o/1e6:0,areaSeccion:{...s,testero:a}}}function Fa(n,e,t){let i=Mc(n,e),s=An(t,e.material),r=Math.max(1,Math.floor(e.cantidad||1)),a=[],o=(f,g,x,S)=>a.push({concepto:f,cant:g,ud:x,precio:S,importe:g*S});if(o(`${s.nombre} (paredes y tapa)`,i.volEPS,"m\xB3",s.precio_m3??t.eps_m3),o("Inserto OSB 9 \xD7 40 mm",i.mlInserto,"m",t.osbInserto_ml),o(`Perfiles T acero galvanizado 0,5 mm (${i.nPerfiles} ud${i.nPerfiles>1?"s":""}.)`,i.mlPerfiles,"m",t.perfilT_ml??t.pvcPerfil_ml),o(`\xC1ngulo de refuerzo ${Jt.lado} \xD7 ${Jt.lado} acero galvanizado`,i.mlAngulo,"m",t.angulo_ml??0),o(`Testeros OSB ${e.testero} mm (2 uds.)`,i.m2Testeros,"m\xB2",t.testero_m2[e.testero]),o("Corte CNC y montaje",i.longitud/1e3,"m",t.manoObra_ml),o("Preparaci\xF3n de pedido",1,"ud",t.fijoUnidad),i.m2Lamina>0){let f=t.laminaAcustica||{},g=n.lamina.espesor;o(`${f.nombre||"L\xE1mina ac\xFAstica de alta densidad"} ${g} mm`,i.m2Lamina,"m\xB2",(f.precio_m2||{})[g]??0)}if(i.volRecrecido>0){let f=mr(t),g=n.rec,x=[g.sup&&`sup. ${g.sup}`,g.int&&`int. ${g.int}`,g.ext&&`ext. ${g.ext}`].filter(Boolean).join(" \xB7 ");o(`Recrecidos ${f.nombre} (${x} mm)`,i.volRecrecido,"m\xB3",f.precio_m3??t.eps_m3),o("Corte y pegado de recrecidos",i.mlRecrecido,"m",t.recrecido_ml??0)}let l=a.reduce((f,g)=>f+g.importe,0),c=!n.catalogo&&t.recargoPersonalizada>0?t.recargoPersonalizada:0,d=As(l*t.coeficienteVenta*(1+c)),p=As(d*r);return{medidas:i,lineas:a,coste:l,recargo:c,unidad:d,cantidad:r,base:p,moneda:t.moneda}}function Zu(n,e){let t=a=>typeof a=="number"&&Number.isFinite(a)?a:void 0,i={eps_g:t(e.eps_g_m3),eps:t(e.eps_m3)};n.materiales=(n.materiales||[]).map(a=>i[a.id]!==void 0?{...a,precio_m3:i[a.id]}:a);for(let a of["osbInserto_ml","perfilT_ml","angulo_ml","manoObra_ml","fijoUnidad","recrecido_ml","coeficienteVenta","recargoPersonalizada","envioBarcelonaMinimo"])t(e[a])!==void 0&&(n[a]=e[a]);n.testero_m2={...n.testero_m2,...t(e.testero15_m2)!==void 0?{15:e.testero15_m2}:{},...t(e.testero9_m2)!==void 0?{9:e.testero9_m2}:{}};let s=n.laminaAcustica||(n.laminaAcustica={precio_m2:{}}),r={};for(let a of[3,4,5])t(e[`lamina${a}_m2`])!==void 0&&(r[a]=e[`lamina${a}_m2`]);return s.precio_m2={...s.precio_m2||{},...r},n}var bc={barcelona:"Env\xEDo gratuito a la provincia de Barcelona",taller:"Recogida en taller (Caldes d'Estrac)",consultar:"Transporte a consultar"};var Pm=2e3,Ec=n=>n.envioBarcelonaMinimo??Pm,Ac=n=>/^08\d{3}$/.test(String(n??"").trim());function Tc(n,e,t,i){if(!bc[n])return"Modo de entrega no v\xE1lido.";if(n!=="barcelona")return"";let s=Ec(i);return e<s?`El env\xEDo gratuito a la provincia de Barcelona es para pedidos desde ${s.toLocaleString("es-ES")} \u20AC sin IVA.`:t!==void 0&&!Ac(t)?"El env\xEDo gratuito es solo para la provincia de Barcelona (c\xF3digos postales 08xxx).":""}function Ju(n,e,t){let s=As(n.reduce((r,a)=>r+a,0));return{subtotal:s,portes:0,...Ba([s,0],e)}}function Ba(n,e){let t=As(n.reduce((s,r)=>s+r,0)),i=As(t*e.iva);return{base:t,iva:i,total:As(t+i)}}var As=n=>Math.round(n*100)/100;function wc(n,e){let t=[],i=(o,l,c,d)=>{(!Number.isFinite(o)||o<c||o>d)&&t.push(`${l}: entre ${c} y ${d} mm`)};i(n.ancho,"Ancho del hueco",e.anchoMin,e.anchoMax),i(n.apoyoIzq,"Apoyo izquierdo",e.apoyoMin,e.apoyoMax),i(n.apoyoDer,"Apoyo derecho",e.apoyoMin,e.apoyoMax);let s=n.ancho+n.apoyoIzq+n.apoyoDer;Number.isFinite(s)&&s>e.longitudMax&&t.push(`Longitud total ${s} mm: supera el m\xE1ximo de fabricaci\xF3n (${e.longitudMax} mm)`);let r=e.recrecidoMin??Ti.min,a=e.recrecidoMax??Ti.max;for(let[o,l]of[["recSup","Recrecido superior"],["recInt","Recrecido interior"],["recExt","Recrecido exterior"]]){let c=n[o]??0;c===0||Number.isFinite(c)&&c>=r&&c<=a||t.push(`${l}: 0 (sin recrecido) o entre ${r} y ${a} mm`)}return n.personalizada?t.push(...gc(n)):Zi(n.P,n.L)||t.push(`Profundidad ${n.P} mm con pared interior ${n.L} mm: combinaci\xF3n no disponible en cat\xE1logo`),t.push(...pc(n)),n.cantidad>=1&&n.cantidad<=e.cantidadMax||t.push(`Cantidad: entre 1 y ${e.cantidadMax}`),t}var Lm="aislantech.co2.importar",za=7850,Ki={epsGrafitado:"eps_grafitado",epsBlanco:"eps_blanco",osb:"osb_panel",acero:"acero_galvanizado_chapa",lamina:"lamina_acustica_alta_densidad"},Ku=n=>/grafit/i.test(n.nombre||"")||n.id==="eps_g"?Ki.epsGrafitado:Ki.epsBlanco,Qu=n=>Math.round(n*1e4)/1e4,Nm=1;function ed(n){return n?(Math.abs(Es(nn(n.contorno,.2)))-(n.islas||[]).reduce((t,i)=>t+Math.abs(Es(nn(i,.2))),0))*Jt.e/Nm:0}function Dm(n,e,t){let i=Mc(n,e),s=i.areaSeccion,r=i.longitud/1e3,a=(i.longitud-2*e.testero)/1e3,o=n.H/1e3,l=t.acustica||{},c=m=>m&&m.densidad>0?m.densidad:l.densidadEPS||20,d=l.densidadOSB||600,p=(t.laminaAcustica||{}).densidad||1600,f=An(t,e.material),g=mr(t),x=m=>n.piezas.find(M=>M.id===m),S=[],_=(m,M,C,T,I)=>{(C>0||T>0)&&S.push({materialId:m,nombre:M,kgM:C,kgFijo:T,kg:C*r+T,densidad:I})};return _(Ku(f),`${f.nombre} (paredes y tapa)`,i.volEPS*c(f)/r,0,c(f)),_(Ku(g),`${g.nombre} (recrecidos)`,i.volRecrecido*c(g)/r,0,c(g)),_(Ki.osb,"OSB (inserto y testeros)",(s.inserto||0)/1e6*d,i.m2Testeros*e.testero/1e3*d,d),_(Ki.acero,"Acero galvanizado (perfiles T y \xE1ngulo)",(ed(x("perfilTInt"))*a+ed(x("perfilTExt"))*r+(s.angulo||0)*r)/1e6*za/r,(s.angulo||0)*2*o/1e6*za,za),_(Ki.lamina,`L\xE1mina ac\xFAstica ${e.lamina||0} mm`,i.m2Lamina*(e.lamina||0)/1e3*p/r,0,p),{longitud:i.longitud,filas:S,total:S.reduce((m,M)=>m+M.kg,0)}}function td(n,e,t){let i=Dm(n,e,t),s=`P${n.P}_L${n.L}_H${n.H}_${i.longitud}mm`,r=String(e.referencia||"").trim(),a=`aislantech_cajon_${s}${e.lamina?`_lam${e.lamina}`:""}${r?"_"+r:""}`.replace(/[^A-Za-z0-9_-]+/g,"_").slice(0,80),o=`Caj\xF3n t\xFAnel ${n.P} \xD7 ${n.H} \xD7 ${i.longitud} mm${e.lamina?` \xB7 l\xE1mina ${e.lamina} mm`:""}${r?` \xB7 ${r}`:""}`,l=`Caj\xF3n t\xFAnel de Aislantech (pared interior ${n.L} mm, longitud ${i.longitud} mm con apoyos). Masas de la geometr\xEDa del presupuestador: EPS ${i.filas[0].densidad} kg/m\xB3, OSB ${i.filas.find(d=>d.materialId===Ki.osb).densidad} kg/m\xB3, acero ${za} kg/m\xB3${e.lamina?`, l\xE1mina ${i.filas.find(d=>d.materialId===Ki.lamina).densidad} kg/m\xB3 (orientativa)`:""}. Sin placa de yeso (de obra), cola, tornillos ni embalaje.`;return{sistemas:[{id:a,nombre:o,descripcion:l.slice(0,400),imagenVertical:"",imagenHorizontal:"",materiales:i.filas.map(d=>({materialId:d.materialId,pesoML_Vertical:0,pesoML_Horizontal:Qu(d.kgM),pesoFijo:Qu(d.kgFijo)}))}],seleccionar:a,producto:{tipo:"cajon",anchoCajon:i.longitud/1e3},origen:"Aislantech \xB7 presupuestador de caj\xF3n t\xFAnel",fecha:new Date().toISOString()}}function nd(n,e){try{localStorage.setItem(Lm,JSON.stringify(n))}catch{alert("No se ha podido preparar el c\xE1lculo: el navegador no deja guardar datos (modo privado).");return}window.open(`${e}?importar=1`,"_blank","noopener")}var Om={densidadEPS:20,densidadOSB:600,pyl_kg_m2:8.6,densidadLamina:1600,A0:10,masaMinimaFiable:5},id=n=>Math.max(0,n<=150?16.6*Math.log10(n)+5:36.5*Math.log10(n)-38.5);function ka(n,e,t={}){let i={...Om,...t},s=n.H,r=n.yTapa??s-40,a=n.piezas.find(I=>I.id==="paredInt"),o=Da(a)/s,l=n.rec&&n.rec.int||0,c=(i.densidadRecrecido??i.densidadEPS)*l/1e3,d=i.densidadEPS*o/1e3+c,p=e.pyl?i.masaPlaca??i.pyl_kg_m2:0,f=n.lamina&&n.lamina.espesor||0,g=i.densidadLamina*f/1e3,x=d+g+p,S=d+i.densidadOSB*9/1e3+p,_=(f&&n.lamina.yMax?n.lamina.yMax:r)/s,m=id(x),M=id(S),C=-10*Math.log10(_*10**(-m/10)+(1-_)*10**(-M/10)),T=s*(e.ancho+e.apoyoIzq+e.apoyoDer)/1e6;return{RA:C,rInf:m,rSup:M,mInf:x,mSup:S,S:T,Dne:C+10*Math.log10(i.A0/T),fiable:x>=i.masaMinimaFiable,lamina:f,pyl:!!e.pyl,mPyl:p,mRec:c}}var sd="Valor orientativo, calculado por inferencia: ley de masa emp\xEDrica del DB-HR (RA = 16,6\xB7log m + 5) sobre la pared interior del caj\xF3n y normalizaci\xF3n a 10 m\xB2 para elementos peque\xF1os. No es un ensayo: no sustituye al Dn,e,w (C; Ctr) medido seg\xFAn UNE-EN ISO 10140-2 y UNE-EN ISO 717-1, ni sirve para justificar el DB-HR, que pide el Dn,e,Atr de ensayo. No tiene en cuenta rendijas, juntas, testeros, transmisiones por la obra ni la rigidez del EPS. En la pr\xE1ctica, la estanqueidad de las juntas suele decidir el aislamiento real.";var Um={EPS:"#e4e7ea",OSB:"#d8b43a",ACERO:"#6f7b86",ACUSTICA:"#5d4037",NEOPOR:"#b0b6bd"},Ri=n=>(Number.isInteger(n)?n:+n.toFixed(1)).toString().replace(".",",");function Va(n,e,t){let i=Ji(e,t),s=i?i.espesorTotal:0,{P:r,H:a}=n,o=n.envolvente||{x0:0,x1:r,y1:a},l=n.rec||{},c=!!(l.sup||l.int||l.ext),d=42,p=i?s+2:0,f=c?22:0,g=o.y1,x=[o.x0-d-p,-d,o.x1-o.x0+2*d+p+f,g+2*d+8+f],S=y=>g-y,_=y=>"M"+nn(y,.4).map(([E,z])=>`${E.toFixed(2)},${S(z).toFixed(2)}`).join("L")+"Z",m=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x.join(" ")}" class="svg-seccion" role="img" aria-label="Secci\xF3n transversal del caj\xF3n">`;if(m+='<defs><pattern id="tramaPyl" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="4" stroke="#bbb" stroke-width="1"/></pattern></defs>',i)for(let y=0;y<i.capas;y++)m+=`<rect x="${o.x0-(y+1)*i.espesor}" y="0" width="${i.espesor}" height="${g}" fill="url(#tramaPyl)" stroke="#999" stroke-width=".5"><title>Placa de yeso ${i.texto} (obra; solo c\xE1lculo, no se suministra)</title></rect>`;let{cx:M,cy:C,r:T}=n.rollo;for(let y of n.piezas){m+=`<path d="${_(y.contorno)}" fill="${Um[y.material]}" stroke="#333" stroke-width=".45"><title>${y.nombre} (${y.material})</title></path>`;for(let E of y.islas||[])m+=`<path d="${_(E)}" fill="none" stroke="#333" stroke-width=".3"/>`}m+=`<circle cx="${M}" cy="${S(C)}" r="${T}" fill="none" stroke="#1976d2" stroke-width=".5" stroke-dasharray="4 2"/>`,m+=`<text x="${M}" y="${S(C)+4}" class="t-diam" text-anchor="middle">\xD8 ${Ri(2*T)}</text>`;let I=(y,E,z,N)=>`<g class="cota"><line x1="${y}" y1="${z}" x2="${E}" y2="${z}"/><line x1="${y}" y1="${z-4}" x2="${y}" y2="${z+4}"/><line x1="${E}" y1="${z-4}" x2="${E}" y2="${z+4}"/><text x="${(y+E)/2}" y="${z-3}" text-anchor="middle">${N}</text></g>`,P=(y,E,z,N)=>`<g class="cota"><line x1="${z}" y1="${y}" x2="${z}" y2="${E}"/><line x1="${z-4}" y1="${y}" x2="${z+4}" y2="${y}"/><line x1="${z-4}" y1="${E}" x2="${z+4}" y2="${E}"/><text x="${z+5}" y="${(y+E)/2}" transform="rotate(90 ${z+5} ${(y+E)/2})" text-anchor="middle">${N}</text></g>`;return m+=I(0,r,S(0)+26,Ri(r)),m+=P(S(a),S(0),o.x1+18,Ri(a)),c&&(m+=I(o.x0,o.x1,S(0)+46,"total "+Ri(o.x1-o.x0)),m+=P(S(g),S(0),o.x1+40,"total "+Ri(g)),l.sup&&(m+=P(S(g),S(a),o.x1+18,Ri(l.sup)))),m+=I(0,n.L,S(C)-8,Ri(n.L)),m+=I(n.a,n.b,S(0)+12,"abertura "+Ri(n.b-n.a)),m+=`<text x="${o.x0}" y="${-d+16}" class="t-lado int">INTERIOR</text><text x="${o.x1}" y="${-d+16}" text-anchor="end" class="t-lado ext">EXTERIOR</text>`,m+"</svg>"}var ki={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Vi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Vd=0,uh=1,Gd=2;var aa=1,Hd=2,er=3,Gi=0,mn=1,Un=2,ls=0,tr=1,dh=2,fh=3,ph=4,$d=5;var cs=100,Wd=101,Xd=102,qd=103,Yd=104,jd=200,Zd=201,Jd=202,Kd=203,mh=204,gh=205,Qd=206,ef=207,tf=208,nf=209,sf=210,rf=211,af=212,of=213,lf=214,xo=0,yo=1,vo=2,Vs=3,So=4,Mo=5,bo=6,Eo=7,_h=0,cf=1,hf=2,ni=0,xh=1,yh=2,vh=3,Sh=4,Mh=5,bh=6,Eh=7;var Ah=300,hs=301,nr=302,il=303,sl=304,Ao=1e3,Jn=1001,To=1002,jt=1003,uf=1004;var oa=1005;var fn=1006,rl=1007;var vi=1008;var vn=1009,Th=1010,wh=1011,ir=1012,al=1013,$n=1014,Wn=1015,Xn=1016,ol=1017,ll=1018,us=1020,Rh=35902,Ch=35899,Ih=1021,Ph=1022,qn=1023,gi=1026,Si=1027,Lh=1028,cl=1029,Hi=1030,hl=1031;var ul=1033,la=33776,ca=33777,ha=33778,ua=33779,dl=35840,fl=35841,pl=35842,ml=35843,gl=36196,_l=37492,xl=37496,yl=37488,vl=37489,da=37490,Sl=37491,Ml=37808,bl=37809,El=37810,Al=37811,Tl=37812,wl=37813,Rl=37814,Cl=37815,Il=37816,Pl=37817,Ll=37818,Nl=37819,Dl=37820,Ol=37821,Ul=36492,Fl=36494,Bl=36495,zl=36283,kl=36284,fa=36285,Vl=36286;var Tr=2300,wo=2301,go=2302,Qc=2303,eh=2400,th=2401,nh=2402;var df=3200;var Gl=0,ff=1,Mi="",Rn="srgb",wr="srgb-linear",Rr="linear",bt="srgb";var _o=7680;var pf=519,mf=512,gf=513,_f=514,Nh=515,xf=516,yf=517,Dh=518,Oh=519,vf=35044;var Uh="300 es",Dn=2e3,Gs=2001;function Fm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Bm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Cr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Sf(){let n=Cr("canvas");return n.style.display="block",n}var rd={},Hs=null;function Fh(...n){let e="THREE."+n.shift();Hs?Hs("log",e,...n):console.log(e,...n)}function Mf(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ze(...n){n=Mf(n);let e="THREE."+n.shift();if(Hs)Hs("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function et(...n){n=Mf(n);let e="THREE."+n.shift();if(Hs)Hs("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Mr(...n){let e=n.join(" ");e in rd||(rd[e]=!0,Ze(...n))}function bf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Ef={[xo]:xo,[vo]:bo,[So]:So,[Vs]:Mo,[yo]:yo,[bo]:vo,[Eo]:Eo,[Mo]:Vs},Hn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ad=1234567,zs=Math.PI/180,$s=180/Math.PI;function ds(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[t&63|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]).toLowerCase()}function ct(n,e,t){return Math.max(e,Math.min(t,n))}function Bh(n,e){return(n%e+e)%e}function zm(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function km(n,e,t){return n!==e?(t-n)/(e-n):0}function br(n,e,t){return(1-t)*n+t*e}function Vm(n,e,t,i){return br(n,e,1-Math.exp(-t*i))}function Gm(n,e=1){return e-Math.abs(Bh(n,e*2)-e)}function Hm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function $m(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Wm(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Xm(n,e){return n+Math.random()*(e-n)}function qm(n){return n*(.5-Math.random())}function Ym(n){n!==void 0&&(ad=n);let e=ad+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function jm(n){return n*zs}function Zm(n){return n*$s}function Jm(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Km(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function zh(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Qm(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),d=a((e+i)/2),p=r((e-i)/2),f=a((e-i)/2),g=r((i-e)/2),x=a((i-e)/2);switch(s){case"XYX":n.set(o*d,l*p,l*f,o*c);break;case"YZY":n.set(l*f,o*d,l*p,o*c);break;case"ZXZ":n.set(l*p,l*f,o*d,o*c);break;case"XZX":n.set(o*d,l*x,l*g,o*c);break;case"YXY":n.set(l*g,o*d,l*x,o*c);break;case"ZYZ":n.set(l*x,l*g,o*d,o*c);break;default:Ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function kh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Af(n,e){if(e.constructor===Float32Array)return n;let t=kh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Tf(n,e){if(e.constructor===Float32Array)return n;let t=kh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var pa={DEG2RAD:zs,RAD2DEG:$s,generateUUID:ds,clamp:ct,euclideanModulo:Bh,mapLinear:zm,inverseLerp:km,lerp:br,damp:Vm,pingpong:Gm,smoothstep:Hm,smootherstep:$m,randInt:Wm,randFloat:Xm,randFloatSpread:qm,seededRandom:Ym,degToRad:jm,radToDeg:Zm,isPowerOfTwo:Jm,ceilPowerOfTwo:Km,floorPowerOfTwo:zh,setQuaternionFromProperEuler:Qm,normalize:Tf,denormalize:Af},Xh=class Xh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Xh.prototype.isVector2=!0;var ye=Xh,Cn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],d=i[s+2],p=i[s+3],f=r[a+0],g=r[a+1],x=r[a+2],S=r[a+3];if(p!==S||l!==f||c!==g||d!==x){let _=l*f+c*g+d*x+p*S;_<0&&(f=-f,g=-g,x=-x,S=-S,_=-_);let m=1-o;if(_<.9995){let M=Math.acos(_),C=Math.sin(M);m=Math.sin(m*M)/C,o=Math.sin(o*M)/C,l=l*m+f*o,c=c*m+g*o,d=d*m+x*o,p=p*m+S*o}else{l=l*m+f*o,c=c*m+g*o,d=d*m+x*o,p=p*m+S*o;let M=1/Math.sqrt(l*l+c*c+d*d+p*p);l*=M,c*=M,d*=M,p*=M}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],d=i[s+3],p=r[a],f=r[a+1],g=r[a+2],x=r[a+3];return e[t]=o*x+d*p+l*g-c*f,e[t+1]=l*x+d*f+c*p-o*g,e[t+2]=c*x+d*g+o*f-l*p,e[t+3]=d*x-o*p-l*f-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),d=o(s/2),p=o(r/2),f=l(i/2),g=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=f*d*p+c*g*x,this._y=c*g*p-f*d*x,this._z=c*d*x+f*g*p,this._w=c*d*p-f*g*x;break;case"YXZ":this._x=f*d*p+c*g*x,this._y=c*g*p-f*d*x,this._z=c*d*x-f*g*p,this._w=c*d*p+f*g*x;break;case"ZXY":this._x=f*d*p-c*g*x,this._y=c*g*p+f*d*x,this._z=c*d*x+f*g*p,this._w=c*d*p-f*g*x;break;case"ZYX":this._x=f*d*p-c*g*x,this._y=c*g*p+f*d*x,this._z=c*d*x-f*g*p,this._w=c*d*p+f*g*x;break;case"YZX":this._x=f*d*p+c*g*x,this._y=c*g*p+f*d*x,this._z=c*d*x-f*g*p,this._w=c*d*p-f*g*x;break;case"XZY":this._x=f*d*p-c*g*x,this._y=c*g*p-f*d*x,this._z=c*d*x+f*g*p,this._w=c*d*p+f*g*x;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],d=t[6],p=t[10],f=i+o+p;if(f>0){let g=.5/Math.sqrt(f+1);this._w=.25/g,this._x=(d-l)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(i>o&&i>p){let g=2*Math.sqrt(1+i-o-p);this._w=(d-l)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(o>p){let g=2*Math.sqrt(1+o-i-p);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(l+d)/g}else{let g=2*Math.sqrt(1+p-i-o);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(l+d)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=i*d+a*o+s*c-r*l,this._y=s*d+a*l+r*o-i*c,this._z=r*d+a*c+i*l-s*o,this._w=a*d-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,t=Math.sin(t*c)/d,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},qh=class qh{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(od.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(od.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),d=2*(o*t-r*s),p=2*(r*i-a*t);return this.x=t+l*c+a*p-o*d,this.y=i+l*d+o*c-r*p,this.z=s+l*p+r*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Rc.copy(this).projectOnVector(e),this.sub(Rc)}reflect(e){return this.sub(Rc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};qh.prototype.isVector3=!0;var q=qh,Rc=new q,od=new Cn,Yh=class Yh{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=l,d[6]=i,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],d=i[4],p=i[7],f=i[2],g=i[5],x=i[8],S=s[0],_=s[3],m=s[6],M=s[1],C=s[4],T=s[7],I=s[2],P=s[5],y=s[8];return r[0]=a*S+o*M+l*I,r[3]=a*_+o*C+l*P,r[6]=a*m+o*T+l*y,r[1]=c*S+d*M+p*I,r[4]=c*_+d*C+p*P,r[7]=c*m+d*T+p*y,r[2]=f*S+g*M+x*I,r[5]=f*_+g*C+x*P,r[8]=f*m+g*T+x*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*a*d-t*o*c-i*r*d+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],p=d*a-o*c,f=o*l-d*r,g=c*r-a*l,x=t*p+i*f+s*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=p*S,e[1]=(s*c-d*i)*S,e[2]=(o*i-s*a)*S,e[3]=f*S,e[4]=(d*t-s*l)*S,e[5]=(s*r-o*t)*S,e[6]=g*S,e[7]=(i*l-c*t)*S,e[8]=(a*t-i*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Mr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Cc.makeScale(e,t)),this}rotate(e){return Mr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Cc.makeRotation(-e)),this}translate(e,t){return Mr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Cc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Yh.prototype.isMatrix3=!0;var it=Yh,Cc=new it,ld=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cd=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function eg(){let n={enabled:!0,workingColorSpace:wr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===bt&&(s.r=mi(s.r),s.g=mi(s.g),s.b=mi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===bt&&(s.r=ks(s.r),s.g=ks(s.g),s.b=ks(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Mi?Rr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[wr]:{primaries:e,whitePoint:i,transfer:Rr,toXYZ:ld,fromXYZ:cd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Rn},outputColorSpaceConfig:{drawingBufferColorSpace:Rn}},[Rn]:{primaries:e,whitePoint:i,transfer:bt,toXYZ:ld,fromXYZ:cd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Rn}}}),n}var mt=eg();function mi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ks(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ts,Ro=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ts===void 0&&(Ts=Cr("canvas")),Ts.width=e.width,Ts.height=e.height;let s=Ts.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ts}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Cr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=mi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(mi(t[i]/255)*255):t[i]=mi(t[i]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},tg=0,Ws=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=ds(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ic(s[a].image)):r.push(Ic(s[a]))}else r=Ic(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Ic(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ro.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}var ng=0,Pc=new q,yn=class n extends Hn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Jn,s=Jn,r=fn,a=vi,o=qn,l=vn,c=n.DEFAULT_ANISOTROPY,d=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=ds(),this.name="",this.source=new Ws(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Pc).x}get height(){return this.source.getSize(Pc).y}get depth(){return this.source.getSize(Pc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ah)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ao:e.x=e.x-Math.floor(e.x);break;case Jn:e.x=e.x<0?0:1;break;case To:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ao:e.y=e.y-Math.floor(e.y);break;case Jn:e.y=e.y<0?0:1;break;case To:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=Ah;yn.DEFAULT_ANISOTROPY=1;var jh=class jh{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],d=l[4],p=l[8],f=l[1],g=l[5],x=l[9],S=l[2],_=l[6],m=l[10];if(Math.abs(d-f)<.01&&Math.abs(p-S)<.01&&Math.abs(x-_)<.01){if(Math.abs(d+f)<.1&&Math.abs(p+S)<.1&&Math.abs(x+_)<.1&&Math.abs(c+g+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(c+1)/2,T=(g+1)/2,I=(m+1)/2,P=(d+f)/4,y=(p+S)/4,E=(x+_)/4;return C>T&&C>I?C<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(C),s=P/i,r=y/i):T>I?T<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),i=P/s,r=E/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=y/r,s=E/r),this.set(i,s,r,t),this}let M=Math.sqrt((_-x)*(_-x)+(p-S)*(p-S)+(f-d)*(f-d));return Math.abs(M)<.001&&(M=1),this.x=(_-x)/M,this.y=(p-S)/M,this.z=(f-d)/M,this.w=Math.acos((c+g+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};jh.prototype.isVector4=!0;var Pt=jh,Co=class extends Hn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new yn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ws(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},In=class extends Co{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ir=class extends yn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Io=class extends yn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var nl=class nl{constructor(e,t,i,s,r,a,o,l,c,d,p,f,g,x,S,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,d,p,f,g,x,S,_)}set(e,t,i,s,r,a,o,l,c,d,p,f,g,x,S,_){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=d,m[10]=p,m[14]=f,m[3]=g,m[7]=x,m[11]=S,m[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nl().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/ws.setFromMatrixColumn(e,0).length(),r=1/ws.setFromMatrixColumn(e,1).length(),a=1/ws.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let f=a*d,g=a*p,x=o*d,S=o*p;t[0]=l*d,t[4]=-l*p,t[8]=c,t[1]=g+x*c,t[5]=f-S*c,t[9]=-o*l,t[2]=S-f*c,t[6]=x+g*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*d,g=l*p,x=c*d,S=c*p;t[0]=f+S*o,t[4]=x*o-g,t[8]=a*c,t[1]=a*p,t[5]=a*d,t[9]=-o,t[2]=g*o-x,t[6]=S+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*d,g=l*p,x=c*d,S=c*p;t[0]=f-S*o,t[4]=-a*p,t[8]=x+g*o,t[1]=g+x*o,t[5]=a*d,t[9]=S-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*d,g=a*p,x=o*d,S=o*p;t[0]=l*d,t[4]=x*c-g,t[8]=f*c+S,t[1]=l*p,t[5]=S*c+f,t[9]=g*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,g=a*c,x=o*l,S=o*c;t[0]=l*d,t[4]=S-f*p,t[8]=x*p+g,t[1]=p,t[5]=a*d,t[9]=-o*d,t[2]=-c*d,t[6]=g*p+x,t[10]=f-S*p}else if(e.order==="XZY"){let f=a*l,g=a*c,x=o*l,S=o*c;t[0]=l*d,t[4]=-p,t[8]=c*d,t[1]=f*p+S,t[5]=a*d,t[9]=g*p-x,t[2]=x*p-g,t[6]=o*d,t[10]=S*p+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ig,e,sg)}lookAt(e,t,i){let s=this.elements;return Tn.subVectors(e,t),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Ci.crossVectors(i,Tn),Ci.lengthSq()===0&&(Math.abs(i.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Ci.crossVectors(i,Tn)),Ci.normalize(),Ga.crossVectors(Tn,Ci),s[0]=Ci.x,s[4]=Ga.x,s[8]=Tn.x,s[1]=Ci.y,s[5]=Ga.y,s[9]=Tn.y,s[2]=Ci.z,s[6]=Ga.z,s[10]=Tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],d=i[1],p=i[5],f=i[9],g=i[13],x=i[2],S=i[6],_=i[10],m=i[14],M=i[3],C=i[7],T=i[11],I=i[15],P=s[0],y=s[4],E=s[8],z=s[12],N=s[1],G=s[5],$=s[9],Z=s[13],k=s[2],j=s[6],te=s[10],Y=s[14],fe=s[3],ne=s[7],ae=s[11],he=s[15];return r[0]=a*P+o*N+l*k+c*fe,r[4]=a*y+o*G+l*j+c*ne,r[8]=a*E+o*$+l*te+c*ae,r[12]=a*z+o*Z+l*Y+c*he,r[1]=d*P+p*N+f*k+g*fe,r[5]=d*y+p*G+f*j+g*ne,r[9]=d*E+p*$+f*te+g*ae,r[13]=d*z+p*Z+f*Y+g*he,r[2]=x*P+S*N+_*k+m*fe,r[6]=x*y+S*G+_*j+m*ne,r[10]=x*E+S*$+_*te+m*ae,r[14]=x*z+S*Z+_*Y+m*he,r[3]=M*P+C*N+T*k+I*fe,r[7]=M*y+C*G+T*j+I*ne,r[11]=M*E+C*$+T*te+I*ae,r[15]=M*z+C*Z+T*Y+I*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],p=e[6],f=e[10],g=e[14],x=e[3],S=e[7],_=e[11],m=e[15],M=l*g-c*f,C=o*g-c*p,T=o*f-l*p,I=a*g-c*d,P=a*f-l*d,y=a*p-o*d;return t*(S*M-_*C+m*T)-i*(x*M-_*I+m*P)+s*(x*C-S*I+m*y)-r*(x*T-S*P+_*y)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],d=e[10];return t*(a*d-o*c)-i*(r*d-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],p=e[9],f=e[10],g=e[11],x=e[12],S=e[13],_=e[14],m=e[15],M=t*o-i*a,C=t*l-s*a,T=t*c-r*a,I=i*l-s*o,P=i*c-r*o,y=s*c-r*l,E=d*S-p*x,z=d*_-f*x,N=d*m-g*x,G=p*_-f*S,$=p*m-g*S,Z=f*m-g*_,k=M*Z-C*$+T*G+I*N-P*z+y*E;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let j=1/k;return e[0]=(o*Z-l*$+c*G)*j,e[1]=(s*$-i*Z-r*G)*j,e[2]=(S*y-_*P+m*I)*j,e[3]=(f*P-p*y-g*I)*j,e[4]=(l*N-a*Z-c*z)*j,e[5]=(t*Z-s*N+r*z)*j,e[6]=(_*T-x*y-m*C)*j,e[7]=(d*y-f*T+g*C)*j,e[8]=(a*$-o*N+c*E)*j,e[9]=(i*N-t*$-r*E)*j,e[10]=(x*P-S*T+m*M)*j,e[11]=(p*T-d*P-g*M)*j,e[12]=(o*z-a*G-l*E)*j,e[13]=(t*G-i*z+s*E)*j,e[14]=(S*C-x*I-_*M)*j,e[15]=(d*I-p*C+f*M)*j,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,d=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+i,d*l-s*a,0,c*l-s*o,d*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,d=a+a,p=o+o,f=r*c,g=r*d,x=r*p,S=a*d,_=a*p,m=o*p,M=l*c,C=l*d,T=l*p,I=i.x,P=i.y,y=i.z;return s[0]=(1-(S+m))*I,s[1]=(g+T)*I,s[2]=(x-C)*I,s[3]=0,s[4]=(g-T)*P,s[5]=(1-(f+m))*P,s[6]=(_+M)*P,s[7]=0,s[8]=(x+C)*y,s[9]=(_-M)*y,s[10]=(1-(f+S))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=ws.set(s[0],s[1],s[2]).length(),o=ws.set(s[4],s[5],s[6]).length(),l=ws.set(s[8],s[9],s[10]).length();r<0&&(a=-a),kn.copy(this);let c=1/a,d=1/o,p=1/l;return kn.elements[0]*=c,kn.elements[1]*=c,kn.elements[2]*=c,kn.elements[4]*=d,kn.elements[5]*=d,kn.elements[6]*=d,kn.elements[8]*=p,kn.elements[9]*=p,kn.elements[10]*=p,t.setFromRotationMatrix(kn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Dn,l=!1){let c=this.elements,d=2*r/(t-e),p=2*r/(i-s),f=(t+e)/(t-e),g=(i+s)/(i-s),x,S;if(l)x=r/(a-r),S=a*r/(a-r);else if(o===Dn)x=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===Gs)x=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=p,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Dn,l=!1){let c=this.elements,d=2/(t-e),p=2/(i-s),f=-(t+e)/(t-e),g=-(i+s)/(i-s),x,S;if(l)x=1/(a-r),S=a/(a-r);else if(o===Dn)x=-2/(a-r),S=-(a+r)/(a-r);else if(o===Gs)x=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=p,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=x,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};nl.prototype.isMatrix4=!0;var Et=nl,ws=new q,kn=new Et,ig=new q(0,0,0),sg=new q(1,1,1),Ci=new q,Ga=new q,Tn=new q,hd=new Et,ud=new Cn,_i=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],d=s[9],p=s[2],f=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(ct(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ct(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,g),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return hd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ud.setFromEuler(this),this.setFromQuaternion(ud,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_i.DEFAULT_ORDER="XYZ";var Xs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},rg=0,dd=new q,Rs=new Cn,li=new Et,Ha=new q,gr=new q,ag=new q,og=new Cn,fd=new q(1,0,0),pd=new q(0,1,0),md=new q(0,0,1),gd={type:"added"},lg={type:"removed"},Cs={type:"childadded",child:null},Lc={type:"childremoved",child:null},Ht=class n extends Hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new q,t=new _i,i=new Cn,s=new q(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Et},normalMatrix:{value:new it}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.premultiply(Rs),this}rotateX(e){return this.rotateOnAxis(fd,e)}rotateY(e){return this.rotateOnAxis(pd,e)}rotateZ(e){return this.rotateOnAxis(md,e)}translateOnAxis(e,t){return dd.copy(e).applyQuaternion(this.quaternion),this.position.add(dd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fd,e)}translateY(e){return this.translateOnAxis(pd,e)}translateZ(e){return this.translateOnAxis(md,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ha.copy(e):Ha.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(gr,Ha,this.up):li.lookAt(Ha,gr,this.up),this.quaternion.setFromRotationMatrix(li),s&&(li.extractRotation(s.matrixWorld),Rs.setFromRotationMatrix(li),this.quaternion.premultiply(Rs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gd),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null):et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(lg),Lc.child=e,this.dispatchEvent(Lc),Lc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),li.multiply(e.parent.matrixWorld)),e.applyMatrix4(li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gd),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,e,ag),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,og,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let p=l[c];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),p=a(e.shapes),f=a(e.skeletons),g=a(e.animations),x=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),p.length>0&&(i.shapes=p),f.length>0&&(i.skeletons=f),g.length>0&&(i.animations=g),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){let l=[];for(let c in o){let d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ht.DEFAULT_UP=new q(0,1,0);Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pi=class extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},cg={type:"move"},qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let S of e.hand.values()){let _=t.getJointPose(S,i),m=this._getHandJoint(c,S);_!==null&&(m.matrix.fromArray(_.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=_.radius),m.visible=_!==null}let d=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],f=d.position.distanceTo(p.position),g=.02,x=.005;c.inputState.pinching&&f>g+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=g-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new pi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},wf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},$a={h:0,s:0,l:0};function Nc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ht=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,mt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=mt.workingColorSpace){if(e=Bh(e,1),t=ct(t,0,1),i=ct(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Nc(a,r,e+1/3),this.g=Nc(a,r,e),this.b=Nc(a,r,e-1/3)}return mt.colorSpaceToWorking(this,s),this}setStyle(e,t=Rn){function i(r){r!==void 0&&parseFloat(r)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rn){let i=wf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mi(e.r),this.g=mi(e.g),this.b=mi(e.b),this}copyLinearToSRGB(e){return this.r=ks(e.r),this.g=ks(e.g),this.b=ks(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rn){return mt.workingToColorSpace(an.copy(this),e),Math.round(ct(an.r*255,0,255))*65536+Math.round(ct(an.g*255,0,255))*256+Math.round(ct(an.b*255,0,255))}getHexString(e=Rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(an.copy(this),t);let i=an.r,s=an.g,r=an.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,d=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=d<=.5?p/(a+o):p/(2-a-o),a){case i:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-i)/p+2;break;case r:l=(i-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=Rn){mt.workingToColorSpace(an.copy(this),e);let t=an.r,i=an.g,s=an.b;return e!==Rn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ii),this.setHSL(Ii.h+e,Ii.s+t,Ii.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ii),e.getHSL($a);let i=br(Ii.h,$a.h,t),s=br(Ii.s,$a.s,t),r=br(Ii.l,$a.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new ht;ht.NAMES=wf;var Pr=class extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _i,this.environmentIntensity=1,this.environmentRotation=new _i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Vn=new q,ci=new q,Dc=new q,hi=new q,Is=new q,Ps=new q,_d=new q,Oc=new q,Uc=new q,Fc=new q,Bc=new Pt,zc=new Pt,kc=new Pt,fi=class n{constructor(e=new q,t=new q,i=new q){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Vn.subVectors(e,t),s.cross(Vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Vn.subVectors(s,t),ci.subVectors(i,t),Dc.subVectors(e,t);let a=Vn.dot(Vn),o=Vn.dot(ci),l=Vn.dot(Dc),c=ci.dot(ci),d=ci.dot(Dc),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let f=1/p,g=(c*l-o*d)*f,x=(a*d-o*l)*f;return r.set(1-g-x,x,g)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,hi.x),l.addScaledVector(a,hi.y),l.addScaledVector(o,hi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Bc.setScalar(0),zc.setScalar(0),kc.setScalar(0),Bc.fromBufferAttribute(e,t),zc.fromBufferAttribute(e,i),kc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Bc,r.x),a.addScaledVector(zc,r.y),a.addScaledVector(kc,r.z),a}static isFrontFacing(e,t,i,s){return Vn.subVectors(i,t),ci.subVectors(e,t),Vn.cross(ci).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vn.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),Vn.cross(ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Is.subVectors(s,i),Ps.subVectors(r,i),Oc.subVectors(e,i);let l=Is.dot(Oc),c=Ps.dot(Oc);if(l<=0&&c<=0)return t.copy(i);Uc.subVectors(e,s);let d=Is.dot(Uc),p=Ps.dot(Uc);if(d>=0&&p<=d)return t.copy(s);let f=l*p-d*c;if(f<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),t.copy(i).addScaledVector(Is,a);Fc.subVectors(e,r);let g=Is.dot(Fc),x=Ps.dot(Fc);if(x>=0&&g<=x)return t.copy(r);let S=g*c-l*x;if(S<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(i).addScaledVector(Ps,o);let _=d*x-g*p;if(_<=0&&p-d>=0&&g-x>=0)return _d.subVectors(r,s),o=(p-d)/(p-d+(g-x)),t.copy(s).addScaledVector(_d,o);let m=1/(_+S+f);return a=S*m,o=f*m,t.copy(i).addScaledVector(Is,a).addScaledVector(Ps,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ei=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Gn):Gn.fromBufferAttribute(r,a),Gn.applyMatrix4(e.matrixWorld),this.expandByPoint(Gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Wa.copy(i.boundingBox)),Wa.applyMatrix4(e.matrixWorld),this.union(Wa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Gn),Gn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_r),Xa.subVectors(this.max,_r),Ls.subVectors(e.a,_r),Ns.subVectors(e.b,_r),Ds.subVectors(e.c,_r),Pi.subVectors(Ns,Ls),Li.subVectors(Ds,Ns),Qi.subVectors(Ls,Ds);let t=[0,-Pi.z,Pi.y,0,-Li.z,Li.y,0,-Qi.z,Qi.y,Pi.z,0,-Pi.x,Li.z,0,-Li.x,Qi.z,0,-Qi.x,-Pi.y,Pi.x,0,-Li.y,Li.x,0,-Qi.y,Qi.x,0];return!Vc(t,Ls,Ns,Ds,Xa)||(t=[1,0,0,0,1,0,0,0,1],!Vc(t,Ls,Ns,Ds,Xa))?!1:(qa.crossVectors(Pi,Li),t=[qa.x,qa.y,qa.z],Vc(t,Ls,Ns,Ds,Xa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ui=[new q,new q,new q,new q,new q,new q,new q,new q],Gn=new q,Wa=new ei,Ls=new q,Ns=new q,Ds=new q,Pi=new q,Li=new q,Qi=new q,_r=new q,Xa=new q,qa=new q,es=new q;function Vc(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){es.fromArray(n,r);let o=s.x*Math.abs(es.x)+s.y*Math.abs(es.y)+s.z*Math.abs(es.z),l=e.dot(es),c=t.dot(es),d=i.dot(es);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var Vt=new q,Ya=new ye,hg=0,Qn=class extends Hn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=vf,this.updateRanges=[],this.gpuType=Wn,this.version=0,this._normalizationScale=e!==void 0?kh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ya.fromBufferAttribute(this,t),Ya.applyMatrix3(e),this.setXY(t,Ya.x,Ya.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Af(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Tf(e,this.array)}};var Lr=class extends Qn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Nr=class extends Qn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ut=class extends Qn{constructor(e,t,i){super(new Float32Array(e),t,i)}},ug=new ei,xr=new q,Gc=new q,is=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):ug.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xr.subVectors(e,this.center);let t=xr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(xr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xr.copy(e.center).add(Gc)),this.expandByPoint(xr.copy(e.center).sub(Gc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},dg=0,Nn=new Et,Hc=new Ht,Os=new q,wn=new ei,yr=new ei,Yt=new q,pn=class n extends Hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fm(e)?Nr:Lr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new it().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Nn.makeRotationFromQuaternion(e),this.applyMatrix4(Nn),this}rotateX(e){return Nn.makeRotationX(e),this.applyMatrix4(Nn),this}rotateY(e){return Nn.makeRotationY(e),this.applyMatrix4(Nn),this}rotateZ(e){return Nn.makeRotationZ(e),this.applyMatrix4(Nn),this}translate(e,t,i){return Nn.makeTranslation(e,t,i),this.applyMatrix4(Nn),this}scale(e,t,i){return Nn.makeScale(e,t,i),this.applyMatrix4(Nn),this}lookAt(e){return Hc.lookAt(e),Hc.updateMatrix(),this.applyMatrix4(Hc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ut(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new is);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){let i=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];yr.setFromBufferAttribute(o),this.morphTargetsRelative?(Yt.addVectors(wn.min,yr.min),wn.expandByPoint(Yt),Yt.addVectors(wn.max,yr.max),wn.expandByPoint(Yt)):(wn.expandByPoint(yr.min),wn.expandByPoint(yr.max))}wn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Yt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Yt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Yt.fromBufferAttribute(o,c),l&&(Os.fromBufferAttribute(e,c),Yt.add(Os)),s=Math.max(s,i.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Qn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let z=0;z<i.count;z++)o[z]=new q,l[z]=new q;let d=new q,p=new q,f=new q,g=new ye,x=new ye,S=new ye,_=new q,m=new q;function M(z,N,G){c[z]=c[N]=c[G]=1,d.fromBufferAttribute(i,z),p.fromBufferAttribute(i,N),f.fromBufferAttribute(i,G),g.fromBufferAttribute(r,z),x.fromBufferAttribute(r,N),S.fromBufferAttribute(r,G),p.sub(d),f.sub(d),x.sub(g),S.sub(g);let $=1/(x.x*S.y-S.x*x.y);isFinite($)&&(_.copy(p).multiplyScalar(S.y).addScaledVector(f,-x.y).multiplyScalar($),m.copy(f).multiplyScalar(x.x).addScaledVector(p,-S.x).multiplyScalar($),o[z].add(_),o[N].add(_),o[G].add(_),l[z].add(m),l[N].add(m),l[G].add(m))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let z=0,N=C.length;z<N;++z){let G=C[z],$=G.start,Z=G.count;for(let k=$,j=$+Z;k<j;k+=3)M(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let T=new q,I=new q,P=new q,y=new q;function E(z){P.fromBufferAttribute(s,z),y.copy(P);let N=o[z];T.copy(N),T.sub(P.multiplyScalar(P.dot(N))).normalize(),I.crossVectors(y,N);let $=I.dot(l[z])<0?-1:1;a.setXYZW(z,T.x,T.y,T.z,$)}for(let z=0,N=i.count;z<N;++z)c[z]&&E(z);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Qn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,g=i.count;f<g;f++)i.setXYZ(f,0,0,0);let s=new q,r=new q,a=new q,o=new q,l=new q,c=new q,d=new q,p=new q;if(e)for(let f=0,g=e.count;f<g;f+=3){let x=e.getX(f+0),S=e.getX(f+1),_=e.getX(f+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,S),a.fromBufferAttribute(t,_),d.subVectors(a,r),p.subVectors(s,r),d.cross(p),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,S),c.fromBufferAttribute(i,_),o.add(d),l.add(d),c.add(d),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(S,l.x,l.y,l.z),i.setXYZ(_,c.x,c.y,c.z)}else for(let f=0,g=t.count;f<g;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),d.subVectors(a,r),p.subVectors(s,r),d.cross(p),i.setXYZ(f+0,d.x,d.y,d.z),i.setXYZ(f+1,d.x,d.y,d.z),i.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(o,l){let c=o.array,d=o.itemSize,p=o.normalized,f=new c.constructor(l.length*d),g=0,x=0;for(let S=0,_=l.length;S<_;S++){o.isInterleavedBufferAttribute?g=l[S]*o.data.stride+o.offset:g=l[S]*d;for(let m=0;m<d;m++)f[x++]=c[g++]}return new Qn(f,d,p)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let d=0,p=c.length;d<p;d++){let f=c[d],g=e(f,i);l.push(g)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let p=0,f=c.length;p<f;p++){let g=c[p];d.push(g.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(t))}let r=e.morphAttributes;for(let c in r){let d=[],p=r[c];for(let f=0,g=p.length;f<g;f++)d.push(p[f].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,d=a.length;c<d;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var $c=new q,fg=new q,pg=new it,un=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=$c.subVectors(i,t).cross(fg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta($c),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||pg.getNormalMatrix(e),s=this.coplanarPoint($c).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},mg=0,xi=class extends Hn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=ds(),this.name="",this.type="Material",this.blending=tr,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mh,this.blendDst=gh,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ht(0,0,0),this.blendAlpha=0,this.depthFunc=Vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_o,this.stencilZFail=_o,this.stencilZPass=_o,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ht().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new un().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ye().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ye().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var di=new q,Wc=new q,ja=new q,Za=new q,Di=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(di.copy(this.origin).addScaledVector(this.direction,t),di.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Wc.copy(e).add(t).multiplyScalar(.5),ja.copy(t).sub(e).normalize(),Za.copy(this.origin).sub(Wc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ja),o=Za.dot(this.direction),l=-Za.dot(ja),c=Za.lengthSq(),d=Math.abs(1-a*a),p,f,g,x;if(d>0)if(p=a*l-o,f=a*o-l,x=r*d,p>=0)if(f>=-x)if(f<=x){let S=1/d;p*=S,f*=S,g=p*(p+a*f+2*o)+f*(a*p+f+2*l)+c}else f=r,p=Math.max(0,-(a*f+o)),g=-p*p+f*(f+2*l)+c;else f=-r,p=Math.max(0,-(a*f+o)),g=-p*p+f*(f+2*l)+c;else f<=-x?(p=Math.max(0,-(-a*r+o)),f=p>0?-r:Math.min(Math.max(-r,-l),r),g=-p*p+f*(f+2*l)+c):f<=x?(p=0,f=Math.min(Math.max(-r,-l),r),g=f*(f+2*l)+c):(p=Math.max(0,-(a*r+o)),f=p>0?r:Math.min(Math.max(-r,-l),r),g=-p*p+f*(f+2*l)+c);else f=a>0?-r:r,p=Math.max(0,-(a*f+o)),g=-p*p+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Wc).addScaledVector(ja,f),g}intersectSphere(e,t){if(e.radius<0)return null;di.subVectors(e.center,this.origin);let i=di.dot(this.direction),s=di.dot(di)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,d=1/this.direction.y,p=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),d>=0?(r=(e.min.y-f.y)*d,a=(e.max.y-f.y)*d):(r=(e.max.y-f.y)*d,a=(e.min.y-f.y)*d),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-f.z)*p,l=(e.max.z-f.z)*p):(o=(e.max.z-f.z)*p,l=(e.min.z-f.z)*p),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,di)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,p=e.x-a.x,f=e.y-a.y,g=e.z-a.z,x=t.x-a.x,S=t.y-a.y,_=t.z-a.z,m=i.x-a.x,M=i.y-a.y,C=i.z-a.z,T=Math.abs(l),I=Math.abs(c),P=Math.abs(d),y,E,z,N,G,$,Z,k,j,te,Y,fe;if(T>=I&&T>=P?(z=l,$=p,j=x,fe=m,l>=0?(y=c,E=d,N=f,G=g,Z=S,k=_,te=M,Y=C):(y=d,E=c,N=g,G=f,Z=_,k=S,te=C,Y=M)):I>=P?(z=c,$=f,j=S,fe=M,c>=0?(y=d,E=l,N=g,G=p,Z=_,k=x,te=C,Y=m):(y=l,E=d,N=p,G=g,Z=x,k=_,te=m,Y=C)):(z=d,$=g,j=_,fe=C,d>=0?(y=l,E=c,N=p,G=f,Z=x,k=S,te=m,Y=M):(y=c,E=l,N=f,G=p,Z=S,k=x,te=M,Y=m)),z===0)return null;let ne=y/z,ae=E/z,he=1/z,Ie=N-ne*$,Oe=G-ae*$,oe=Z-ne*j,Ee=k-ae*j,Re=te-ne*fe,Ue=Y-ae*fe,pe=Re*Ee-Ue*oe,De=Ie*Ue-Oe*Re,dt=oe*Oe-Ee*Ie;if(s){if(pe<0||De<0||dt<0)return null}else if((pe<0||De<0||dt<0)&&(pe>0||De>0||dt>0))return null;let Be=pe+De+dt;if(Be===0)return null;let qe=he*(pe*$+De*j+dt*fe);return(Be>0?qe<0:qe>0)?null:this.at(qe/Be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ys=class extends xi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.combine=_h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},xd=new Et,ts=new Di,Ja=new is,yd=new q,Ka=new q,Qa=new q,eo=new q,Xc=new q,to=new q,vd=new q,no=new q,On=class extends Ht{constructor(e=new pn,t=new Ys){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){to.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let d=o[l],p=r[l];d!==0&&(Xc.fromBufferAttribute(p,e),a?to.addScaledVector(Xc,d):to.addScaledVector(Xc.sub(t),d))}t.add(to)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ja.copy(i.boundingSphere),Ja.applyMatrix4(r),ts.copy(e.ray).recast(e.near),!(Ja.containsPoint(ts.origin)===!1&&(ts.intersectSphere(Ja,yd)===null||ts.origin.distanceToSquared(yd)>(e.far-e.near)**2))&&(xd.copy(r).invert(),ts.copy(e.ray).applyMatrix4(xd),!(i.boundingBox!==null&&ts.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ts)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,p=r.attributes.normal,f=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,S=f.length;x<S;x++){let _=f[x],m=a[_.materialIndex],M=Math.max(_.start,g.start),C=Math.min(o.count,Math.min(_.start+_.count,g.start+g.count));for(let T=M,I=C;T<I;T+=3){let P=o.getX(T),y=o.getX(T+1),E=o.getX(T+2);s=io(this,m,e,i,c,d,p,P,y,E),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=_.materialIndex,t.push(s))}}else{let x=Math.max(0,g.start),S=Math.min(o.count,g.start+g.count);for(let _=x,m=S;_<m;_+=3){let M=o.getX(_),C=o.getX(_+1),T=o.getX(_+2);s=io(this,a,e,i,c,d,p,M,C,T),s&&(s.faceIndex=Math.floor(_/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,S=f.length;x<S;x++){let _=f[x],m=a[_.materialIndex],M=Math.max(_.start,g.start),C=Math.min(l.count,Math.min(_.start+_.count,g.start+g.count));for(let T=M,I=C;T<I;T+=3){let P=T,y=T+1,E=T+2;s=io(this,m,e,i,c,d,p,P,y,E),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=_.materialIndex,t.push(s))}}else{let x=Math.max(0,g.start),S=Math.min(l.count,g.start+g.count);for(let _=x,m=S;_<m;_+=3){let M=_,C=_+1,T=_+2;s=io(this,a,e,i,c,d,p,M,C,T),s&&(s.faceIndex=Math.floor(_/3),t.push(s))}}}};function gg(n,e,t,i,s,r,a,o){let l;if(e.side===mn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Gi,o),l===null)return null;no.copy(o),no.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(no);return c<t.near||c>t.far?null:{distance:c,point:no.clone(),object:n}}function io(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Ka),n.getVertexPosition(l,Qa),n.getVertexPosition(c,eo);let d=gg(n,e,t,i,Ka,Qa,eo,vd);if(d){let p=new q;fi.getBarycoord(vd,Ka,Qa,eo,p),s&&(d.uv=fi.getInterpolatedAttribute(s,o,l,c,p,new ye)),r&&(d.uv1=fi.getInterpolatedAttribute(r,o,l,c,p,new ye)),a&&(d.normal=fi.getInterpolatedAttribute(a,o,l,c,p,new q),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new q,materialIndex:0};fi.getNormal(Ka,Qa,eo,f.normal),d.face=f,d.barycoord=p}return d}var Po=class extends yn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=jt,d=jt,p,f){super(null,a,o,l,c,d,s,r,p,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ns=new is,_g=new ye(.5,.5),so=new q,Oi=class{constructor(e=new un,t=new un,i=new un,s=new un,r=new un,a=new un){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Dn,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],d=r[4],p=r[5],f=r[6],g=r[7],x=r[8],S=r[9],_=r[10],m=r[11],M=r[12],C=r[13],T=r[14],I=r[15];if(s[0].setComponents(c-a,g-d,m-x,I-M).normalize(),s[1].setComponents(c+a,g+d,m+x,I+M).normalize(),s[2].setComponents(c+o,g+p,m+S,I+C).normalize(),s[3].setComponents(c-o,g-p,m-S,I-C).normalize(),i)s[4].setComponents(l,f,_,T).normalize(),s[5].setComponents(c-l,g-f,m-_,I-T).normalize();else if(s[4].setComponents(c-l,g-f,m-_,I-T).normalize(),t===Dn)s[5].setComponents(c+l,g+f,m+_,I+T).normalize();else if(t===Gs)s[5].setComponents(l,f,_,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(e){ns.center.set(0,0,0);let t=_g.distanceTo(e.center);return ns.radius=.7071067811865476+t,ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(so.x=s.normal.x>0?e.max.x:e.min.x,so.y=s.normal.y>0?e.max.y:e.min.y,so.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(so)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Sd=new Et,Lo=class n{constructor(){this.coordinateSystem=Dn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Sd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Oi),i[s].setFromProjectionMatrix(Sd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Oi),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var js=class extends xi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},No=new q,Do=new q,Md=new Et,vr=new Di,ro=new is,qc=new q,bd=new q,ss=class extends Ht{constructor(e=new pn,t=new js){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)No.fromBufferAttribute(t,s-1),Do.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=No.distanceTo(Do);e.setAttribute("lineDistance",new Ut(i,1))}else Ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ro.copy(i.boundingSphere),ro.applyMatrix4(s),ro.radius+=r,e.ray.intersectsSphere(ro)===!1)return;Md.copy(s).invert(),vr.copy(e.ray).applyMatrix4(Md);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,d=i.index,f=i.attributes.position;if(d!==null){let g=Math.max(0,a.start),x=Math.min(d.count,a.start+a.count);for(let S=g,_=x-1;S<_;S+=c){let m=d.getX(S),M=d.getX(S+1),C=ao(this,e,vr,l,m,M,S);C&&t.push(C)}if(this.isLineLoop){let S=d.getX(x-1),_=d.getX(g),m=ao(this,e,vr,l,S,_,x-1);m&&t.push(m)}}else{let g=Math.max(0,a.start),x=Math.min(f.count,a.start+a.count);for(let S=g,_=x-1;S<_;S+=c){let m=ao(this,e,vr,l,S,S+1,S);m&&t.push(m)}if(this.isLineLoop){let S=ao(this,e,vr,l,x-1,g,x-1);S&&t.push(S)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ao(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(No.fromBufferAttribute(o,s),Do.fromBufferAttribute(o,r),t.distanceSqToSegment(No,Do,qc,bd)>i)return;qc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(qc);if(!(c<e.near||c>e.far))return{distance:c,point:bd.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Ed=new q,Ad=new q,Dr=class extends ss{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Ed.fromBufferAttribute(t,s),Ad.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Ed.distanceTo(Ad);e.setAttribute("lineDistance",new Ut(i,1))}else Ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Or=class extends ss{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}};var Ur=class extends yn{constructor(e=[],t=hs,i,s,r,a,o,l,c,d){super(e,t,i,s,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var yi=class extends yn{constructor(e,t,i=$n,s,r,a,o=jt,l=jt,c,d=gi,p=1){if(d!==gi&&d!==Si)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:p};super(f,s,r,a,o,l,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ws(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Fr=class extends yi{constructor(e,t=$n,i=hs,s,r,a=jt,o=jt,l,c=gi){let d={width:e,height:e,depth:1},p=[d,d,d,d,d,d];super(e,e,t,i,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Br=class extends yn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ui=class n extends pn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],d=[],p=[],f=0,g=0;x("z","y","x",-1,-1,i,t,e,a,r,0),x("z","y","x",1,-1,i,t,-e,a,r,1),x("x","z","y",1,1,e,i,t,s,a,2),x("x","z","y",1,-1,e,i,-t,s,a,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ut(c,3)),this.setAttribute("normal",new Ut(d,3)),this.setAttribute("uv",new Ut(p,2));function x(S,_,m,M,C,T,I,P,y,E,z){let N=T/y,G=I/E,$=T/2,Z=I/2,k=P/2,j=y+1,te=E+1,Y=0,fe=0,ne=new q;for(let ae=0;ae<te;ae++){let he=ae*G-Z;for(let Ie=0;Ie<j;Ie++){let Oe=Ie*N-$;ne[S]=Oe*M,ne[_]=he*C,ne[m]=k,c.push(ne.x,ne.y,ne.z),ne[S]=0,ne[_]=0,ne[m]=P>0?1:-1,d.push(ne.x,ne.y,ne.z),p.push(Ie/y),p.push(1-ae/E),Y+=1}}for(let ae=0;ae<E;ae++)for(let he=0;he<y;he++){let Ie=f+he+j*ae,Oe=f+he+j*(ae+1),oe=f+(he+1)+j*(ae+1),Ee=f+(he+1)+j*ae;l.push(Ie,Oe,Ee),l.push(Oe,oe,Ee),fe+=6}o.addGroup(g,fe,z),g+=fe,f+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var zr=class n extends pn{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let d=[],p=[],f=[],g=[],x=0,S=[],_=i/2,m=0;M(),a===!1&&(e>0&&C(!0),t>0&&C(!1)),this.setIndex(d),this.setAttribute("position",new Ut(p,3)),this.setAttribute("normal",new Ut(f,3)),this.setAttribute("uv",new Ut(g,2));function M(){let T=new q,I=new q,P=0,y=(t-e)/i;for(let E=0;E<=r;E++){let z=[],N=E/r,G=N*(t-e)+e;for(let $=0;$<=s;$++){let Z=$/s,k=Z*l+o,j=Math.sin(k),te=Math.cos(k);I.x=G*j,I.y=-N*i+_,I.z=G*te,p.push(I.x,I.y,I.z),T.set(j,y,te).normalize(),f.push(T.x,T.y,T.z),g.push(Z,1-N),z.push(x++)}S.push(z)}for(let E=0;E<s;E++)for(let z=0;z<r;z++){let N=S[z][E],G=S[z+1][E],$=S[z+1][E+1],Z=S[z][E+1];(e>0||z!==0)&&(d.push(N,G,Z),P+=3),(t>0||z!==r-1)&&(d.push(G,$,Z),P+=3)}c.addGroup(m,P,0),m+=P}function C(T){let I=x,P=new ye,y=new q,E=0,z=T===!0?e:t,N=T===!0?1:-1;for(let $=1;$<=s;$++)p.push(0,_*N,0),f.push(0,N,0),g.push(.5,.5),x++;let G=x;for(let $=0;$<=s;$++){let k=$/s*l+o,j=Math.cos(k),te=Math.sin(k);y.x=z*te,y.y=_*N,y.z=z*j,p.push(y.x,y.y,y.z),f.push(0,N,0),P.x=j*.5+.5,P.y=te*.5*N+.5,g.push(P.x,P.y),x++}for(let $=0;$<s;$++){let Z=I+$,k=G+$;T===!0?d.push(k,k+1,Z):d.push(k+1,k,Z),E+=3}c.addGroup(m,E,T===!0?1:2),m+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var oo=new q,lo=new q,Yc=new q,co=new fi,kr=class extends pn{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(zs*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],d=["a","b","c"],p=new Array(3),f=new Map,g=[];for(let x=0;x<l;x+=3){a?(c[0]=a.getX(x),c[1]=a.getX(x+1),c[2]=a.getX(x+2)):(c[0]=x,c[1]=x+1,c[2]=x+2);let{a:S,b:_,c:m}=co;if(S.fromBufferAttribute(o,c[0]),_.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),co.getNormal(Yc),p[0]=`${Math.round(S.x*s)},${Math.round(S.y*s)},${Math.round(S.z*s)}`,p[1]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,p[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(p[0]===p[1]||p[1]===p[2]||p[2]===p[0]))for(let M=0;M<3;M++){let C=(M+1)%3,T=p[M],I=p[C],P=co[d[M]],y=co[d[C]],E=`${T}_${I}`,z=`${I}_${T}`,N=f.get(z);N?(Yc.dot(N.normal)<=r&&(g.push(P.x,P.y,P.z),g.push(y.x,y.y,y.z)),f.set(z,null)):f.has(E)||f.set(E,{index0:c[M],index1:c[C],normal:Yc.clone()})}}for(let x of f.values())if(x){let{index0:S,index1:_}=x;oo.fromBufferAttribute(o,S),lo.fromBufferAttribute(o,_),g.push(oo.x,oo.y,oo.z),g.push(lo.x,lo.y,lo.z)}this.setAttribute("position",new Ut(g,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let d=i[s],f=i[s+1]-d,g=(a-d)/f;return(s+g)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ye:new q);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new q,s=[],r=[],a=[],o=new q,l=new Et;for(let g=0;g<=e;g++){let x=g/e;s[g]=this.getTangentAt(x,new q)}r[0]=new q,a[0]=new q;let c=Number.MAX_VALUE,d=Math.abs(s[0].x),p=Math.abs(s[0].y),f=Math.abs(s[0].z);d<=c&&(c=d,i.set(1,0,0)),p<=c&&(c=p,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let g=1;g<=e;g++){if(r[g]=r[g-1].clone(),a[g]=a[g-1].clone(),o.crossVectors(s[g-1],s[g]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(ct(s[g-1].dot(s[g]),-1,1));r[g].applyMatrix4(l.makeRotationAxis(o,x))}a[g].crossVectors(s[g],r[g])}if(t===!0){let g=Math.acos(ct(r[0].dot(r[e]),-1,1));g/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(g=-g);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],g*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Zs=class extends Pn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ye){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let d=Math.cos(this.aRotation),p=Math.sin(this.aRotation),f=l-this.aX,g=c-this.aY;l=f*d-g*p+this.aX,c=f*p+g*d+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Oo=class extends Zs{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Vh(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,d,p){let f=(a-r)/c-(o-r)/(c+d)+(o-a)/d,g=(o-a)/d-(l-a)/(d+p)+(l-o)/p;f*=d,g*=d,s(a,o,f,g)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Td=new q,wd=new q,jc=new Vh,Zc=new Vh,Jc=new Vh,Uo=class extends Pn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new q){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,d;this.closed||o>0?c=s[(o-1)%r]:(wd.subVectors(s[0],s[1]).add(s[0]),c=wd);let p=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?d=s[(o+2)%r]:(Td.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=Td),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(p),g),S=Math.pow(p.distanceToSquared(f),g),_=Math.pow(f.distanceToSquared(d),g);S<1e-4&&(S=1),x<1e-4&&(x=S),_<1e-4&&(_=S),jc.initNonuniformCatmullRom(c.x,p.x,f.x,d.x,x,S,_),Zc.initNonuniformCatmullRom(c.y,p.y,f.y,d.y,x,S,_),Jc.initNonuniformCatmullRom(c.z,p.z,f.z,d.z,x,S,_)}else this.curveType==="catmullrom"&&(jc.initCatmullRom(c.x,p.x,f.x,d.x,this.tension),Zc.initCatmullRom(c.y,p.y,f.y,d.y,this.tension),Jc.initCatmullRom(c.z,p.z,f.z,d.z,this.tension));return i.set(jc.calc(l),Zc.calc(l),Jc.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new q().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Rd(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function xg(n,e){let t=1-n;return t*t*e}function yg(n,e){return 2*(1-n)*n*e}function vg(n,e){return n*n*e}function Er(n,e,t,i){return xg(n,e)+yg(n,t)+vg(n,i)}function Sg(n,e){let t=1-n;return t*t*t*e}function Mg(n,e){let t=1-n;return 3*t*t*n*e}function bg(n,e){return 3*(1-n)*n*n*e}function Eg(n,e){return n*n*n*e}function Ar(n,e,t,i,s){return Sg(n,e)+Mg(n,t)+bg(n,i)+Eg(n,s)}var Vr=class extends Pn{constructor(e=new ye,t=new ye,i=new ye,s=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ye){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ar(e,s.x,r.x,a.x,o.x),Ar(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fo=class extends Pn{constructor(e=new q,t=new q,i=new q,s=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new q){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ar(e,s.x,r.x,a.x,o.x),Ar(e,s.y,r.y,a.y,o.y),Ar(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Gr=class extends Pn{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bo=class extends Pn{constructor(e=new q,t=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new q){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hr=class extends Pn{constructor(e=new ye,t=new ye,i=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ye){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Er(e,s.x,r.x,a.x),Er(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zo=class extends Pn{constructor(e=new q,t=new q,i=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new q){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Er(e,s.x,r.x,a.x),Er(e,s.y,r.y,a.y),Er(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$r=class extends Pn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],d=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return i.set(Rd(o,l.x,c.x,d.x,p.x),Rd(o,l.y,c.y,d.y,p.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ye().fromArray(s))}return this}},ih=Object.freeze({__proto__:null,ArcCurve:Oo,CatmullRomCurve3:Uo,CubicBezierCurve:Vr,CubicBezierCurve3:Fo,EllipseCurve:Zs,LineCurve:Gr,LineCurve3:Bo,QuadraticBezierCurve:Hr,QuadraticBezierCurve3:zo,SplineCurve:$r}),ko=class extends Pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ih[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let d=l[c];i&&i.equals(d)||(t.push(d),i=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new ih[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},rs=class extends ko{constructor(e){super(),this.type="Path",this.currentPoint=new ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Gr(this.currentPoint.clone(),new ye(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Hr(this.currentPoint.clone(),new ye(e,t),new ye(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Vr(this.currentPoint.clone(),new ye(e,t),new ye(i,s),new ye(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new $r(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+c,t+d,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new Zs(e,t,i,s,r,a,o,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},as=class extends rs{constructor(e){super(e),this.uuid=ds(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new rs().fromJSON(s))}return this}};function Ag(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Rf(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Ig(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let d=o,p=l;for(let f=t;f<s;f+=t){let g=n[f],x=n[f+1];g<o&&(o=g),x<l&&(l=x),g>d&&(d=g),x>p&&(p=x)}c=Math.max(d-o,p-l),c=c!==0?32767/c:0}return Wr(r,a,t,o,l,c,0),a}function Rf(n,e,t,i,s){let r;if(s===Vg(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Cd(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Cd(a/i|0,n[a],n[a+1],r);return r&&Js(r,r.next)&&(qr(r),r=r.next),r}function os(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Js(t,t.next)||Ot(t.prev,t,t.next)===0)){if(qr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Wr(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Og(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?wg(n,i,s,r):Tg(n)){e.push(l.i,n.i,c.i),qr(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Rg(os(n),e),Wr(n,e,t,i,s,r,2)):a===2&&Cg(n,e,t,i,s,r):Wr(os(n),e,t,i,s,r,1);break}}}function Tg(n){let e=n.prev,t=n,i=n.next;if(Ot(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,d=Math.min(s,r,a),p=Math.min(o,l,c),f=Math.max(s,r,a),g=Math.max(o,l,c),x=i.next;for(;x!==e;){if(x.x>=d&&x.x<=f&&x.y>=p&&x.y<=g&&Sr(s,o,r,l,a,c,x.x,x.y)&&Ot(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function wg(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Ot(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,d=s.y,p=r.y,f=a.y,g=Math.min(o,l,c),x=Math.min(d,p,f),S=Math.max(o,l,c),_=Math.max(d,p,f),m=sh(g,x,e,t,i),M=sh(S,_,e,t,i),C=n.prevZ,T=n.nextZ;for(;C&&C.z>=m&&T&&T.z<=M;){if(C.x>=g&&C.x<=S&&C.y>=x&&C.y<=_&&C!==s&&C!==a&&Sr(o,d,l,p,c,f,C.x,C.y)&&Ot(C.prev,C,C.next)>=0||(C=C.prevZ,T.x>=g&&T.x<=S&&T.y>=x&&T.y<=_&&T!==s&&T!==a&&Sr(o,d,l,p,c,f,T.x,T.y)&&Ot(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;C&&C.z>=m;){if(C.x>=g&&C.x<=S&&C.y>=x&&C.y<=_&&C!==s&&C!==a&&Sr(o,d,l,p,c,f,C.x,C.y)&&Ot(C.prev,C,C.next)>=0)return!1;C=C.prevZ}for(;T&&T.z<=M;){if(T.x>=g&&T.x<=S&&T.y>=x&&T.y<=_&&T!==s&&T!==a&&Sr(o,d,l,p,c,f,T.x,T.y)&&Ot(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function Rg(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Js(i,s)&&If(i,t,t.next,s)&&Xr(i,s)&&Xr(s,i)&&(e.push(i.i,t.i,s.i),qr(t),qr(t.next),t=n=s),t=t.next}while(t!==n);return os(t)}function Cg(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Bg(a,o)){let l=Pf(a,o);a=os(a,a.next),l=os(l,l.next),Wr(a,e,t,i,s,r,0),Wr(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Ig(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=Rf(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Fg(c))}s.sort(Pg);for(let r=0;r<s.length;r++)t=Lg(s[r],t);return t}function Pg(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Lg(n,e){let t=Ng(n,e);if(!t)return e;let i=Pf(t,n);return os(i,i.next),os(t,t.next)}function Ng(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(Js(n,t))return t;do{if(Js(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let p=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=i&&p>r&&(r=p,a=t.x<t.next.x?t:t.next,p===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,d=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Cf(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let p=Math.abs(s-t.y)/(i-t.x);Xr(t,n)&&(p<d||p===d&&(t.x>a.x||t.x===a.x&&Dg(a,t)))&&(a=t,d=p)}t=t.next}while(t!==o);return a}function Dg(n,e){return Ot(n.prev,n,e.prev)<0&&Ot(e.next,n,n.next)<0}function Og(n,e,t,i){let s=n;do s.z===0&&(s.z=sh(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Ug(s)}function Ug(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function sh(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Fg(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Cf(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Sr(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&Cf(n,e,t,i,s,r,a,o)}function Bg(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!zg(n,e)&&(Xr(n,e)&&Xr(e,n)&&kg(n,e)&&(Ot(n.prev,n,e.prev)||Ot(n,e.prev,e))||Js(n,e)&&Ot(n.prev,n,n.next)>0&&Ot(e.prev,e,e.next)>0)}function Ot(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Js(n,e){return n.x===e.x&&n.y===e.y}function If(n,e,t,i){let s=uo(Ot(n,e,t)),r=uo(Ot(n,e,i)),a=uo(Ot(t,i,n)),o=uo(Ot(t,i,e));return!!(s!==r&&a!==o||s===0&&ho(n,t,e)||r===0&&ho(n,i,e)||a===0&&ho(t,n,i)||o===0&&ho(t,e,i))}function ho(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function uo(n){return n>0?1:n<0?-1:0}function zg(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&If(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Xr(n,e){return Ot(n.prev,n,n.next)<0?Ot(n,e,n.next)>=0&&Ot(n,n.prev,e)>=0:Ot(n,e,n.prev)<0||Ot(n,n.next,e)<0}function kg(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Pf(n,e){let t=rh(n.i,n.x,n.y),i=rh(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Cd(n,e,t,i){let s=rh(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function qr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function rh(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Vg(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var ah=class{static triangulate(e,t,i=2){return Ag(e,t,i)}},Kn=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Id(e),Pd(i,e);let a=e.length;t.forEach(Id);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Pd(i,t[l]);let o=ah.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Id(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Pd(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Yr=class n extends pn{constructor(e=new as([new ye(.5,.5),new ye(-.5,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Ut(s,3)),this.setAttribute("uv",new Ut(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,g=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:g-.1,S=t.bevelOffset!==void 0?t.bevelOffset:0,_=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:Gg,C,T=!1,I,P,y,E;if(m){C=m.getSpacedPoints(d),T=!0,f=!1;let le=m.isCatmullRomCurve3?m.closed:!1;I=m.computeFrenetFrames(d,le),P=new q,y=new q,E=new q}f||(_=0,g=0,x=0,S=0);let z=o.extractPoints(c),N=z.shape,G=z.holes;if(!Kn.isClockWise(N)){N=N.reverse();for(let le=0,ve=G.length;le<ve;le++){let me=G[le];Kn.isClockWise(me)&&(G[le]=me.reverse())}}function Z(le){let me=10000000000000001e-36,Me=le[0];for(let se=1;se<=le.length;se++){let Ke=se%le.length,ke=le[Ke],st=ke.x-Me.x,nt=ke.y-Me.y,xe=st*st+nt*nt,B=Math.max(Math.abs(ke.x),Math.abs(ke.y),Math.abs(Me.x),Math.abs(Me.y)),Se=me*B*B;if(xe<=Se){le.splice(Ke,1),se--;continue}Me=ke}}Z(N),G.forEach(Z);let k=G.length,j=N;for(let le=0;le<k;le++){let ve=G[le];N=N.concat(ve)}function te(le,ve,me){return ve||et("ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(ve,me)}let Y=N.length;function fe(le,ve,me){let Me,se,Ke,ke=le.x-ve.x,st=le.y-ve.y,nt=me.x-le.x,xe=me.y-le.y,B=ke*ke+st*st,Se=ke*xe-st*nt;if(Math.abs(Se)>Number.EPSILON){let Ve=Math.sqrt(B),rt=Math.sqrt(nt*nt+xe*xe),_e=ve.x-st/Ve,Ye=ve.y+ke/Ve,Pe=me.x-xe/rt,U=me.y+nt/rt,u=((Pe-_e)*xe-(U-Ye)*nt)/(ke*xe-st*nt);Me=_e+ke*u-le.x,se=Ye+st*u-le.y;let h=Me*Me+se*se;if(h<=2)return new ye(Me,se);Ke=Math.sqrt(h/2)}else{let Ve=!1;ke>Number.EPSILON?nt>Number.EPSILON&&(Ve=!0):ke<-Number.EPSILON?nt<-Number.EPSILON&&(Ve=!0):Math.sign(st)===Math.sign(xe)&&(Ve=!0),Ve?(Me=-st,se=ke,Ke=Math.sqrt(B)):(Me=ke,se=st,Ke=Math.sqrt(B/2))}return new ye(Me/Ke,se/Ke)}let ne=[];for(let le=0,ve=j.length,me=ve-1,Me=le+1;le<ve;le++,me++,Me++)me===ve&&(me=0),Me===ve&&(Me=0),ne[le]=fe(j[le],j[me],j[Me]);let ae=[],he,Ie=ne.concat();for(let le=0,ve=k;le<ve;le++){let me=G[le];he=[];for(let Me=0,se=me.length,Ke=se-1,ke=Me+1;Me<se;Me++,Ke++,ke++)Ke===se&&(Ke=0),ke===se&&(ke=0),he[Me]=fe(me[Me],me[Ke],me[ke]);ae.push(he),Ie=Ie.concat(he)}let Oe;if(_===0)Oe=Kn.triangulateShape(j,G);else{let le=[],ve=[];for(let me=0;me<_;me++){let Me=me/_,se=g*Math.cos(Me*Math.PI/2),Ke=x*Math.sin(Me*Math.PI/2)+S;for(let ke=0,st=j.length;ke<st;ke++){let nt=te(j[ke],ne[ke],Ke);De(nt.x,nt.y,-se),Me===0&&le.push(nt)}for(let ke=0,st=k;ke<st;ke++){let nt=G[ke];he=ae[ke];let xe=[];for(let B=0,Se=nt.length;B<Se;B++){let Ve=te(nt[B],he[B],Ke);De(Ve.x,Ve.y,-se),Me===0&&xe.push(Ve)}Me===0&&ve.push(xe)}}Oe=Kn.triangulateShape(le,ve)}let oe=Oe.length,Ee=x+S;for(let le=0;le<Y;le++){let ve=f?te(N[le],Ie[le],Ee):N[le];T?(y.copy(I.normals[0]).multiplyScalar(ve.x),P.copy(I.binormals[0]).multiplyScalar(ve.y),E.copy(C[0]).add(y).add(P),De(E.x,E.y,E.z)):De(ve.x,ve.y,0)}for(let le=1;le<=d;le++)for(let ve=0;ve<Y;ve++){let me=f?te(N[ve],Ie[ve],Ee):N[ve];T?(y.copy(I.normals[le]).multiplyScalar(me.x),P.copy(I.binormals[le]).multiplyScalar(me.y),E.copy(C[le]).add(y).add(P),De(E.x,E.y,E.z)):De(me.x,me.y,p/d*le)}for(let le=_-1;le>=0;le--){let ve=le/_,me=g*Math.cos(ve*Math.PI/2),Me=x*Math.sin(ve*Math.PI/2)+S;for(let se=0,Ke=j.length;se<Ke;se++){let ke=te(j[se],ne[se],Me);De(ke.x,ke.y,p+me)}for(let se=0,Ke=G.length;se<Ke;se++){let ke=G[se];he=ae[se];for(let st=0,nt=ke.length;st<nt;st++){let xe=te(ke[st],he[st],Me);T?De(xe.x,xe.y+C[d-1].y,C[d-1].x+me):De(xe.x,xe.y,p+me)}}}Re(),Ue();function Re(){let le=s.length/3;if(f){let ve=0,me=Y*ve;for(let Me=0;Me<oe;Me++){let se=Oe[Me];dt(se[2]+me,se[1]+me,se[0]+me)}ve=d+_*2,me=Y*ve;for(let Me=0;Me<oe;Me++){let se=Oe[Me];dt(se[0]+me,se[1]+me,se[2]+me)}}else{for(let ve=0;ve<oe;ve++){let me=Oe[ve];dt(me[2],me[1],me[0])}for(let ve=0;ve<oe;ve++){let me=Oe[ve];dt(me[0]+Y*d,me[1]+Y*d,me[2]+Y*d)}}i.addGroup(le,s.length/3-le,0)}function Ue(){let le=s.length/3,ve=0;pe(j,ve),ve+=j.length;for(let me=0,Me=G.length;me<Me;me++){let se=G[me];pe(se,ve),ve+=se.length}i.addGroup(le,s.length/3-le,1)}function pe(le,ve){let me=le.length;for(;--me>=0;){let Me=me,se=me-1;se<0&&(se=le.length-1);for(let Ke=0,ke=d+_*2;Ke<ke;Ke++){let st=Y*Ke,nt=Y*(Ke+1),xe=ve+Me+st,B=ve+se+st,Se=ve+se+nt,Ve=ve+Me+nt;Be(xe,B,Se,Ve)}}}function De(le,ve,me){l.push(le),l.push(ve),l.push(me)}function dt(le,ve,me){qe(le),qe(ve),qe(me);let Me=s.length/3,se=M.generateTopUV(i,s,Me-3,Me-2,Me-1);Qe(se[0]),Qe(se[1]),Qe(se[2])}function Be(le,ve,me,Me){qe(le),qe(ve),qe(Me),qe(ve),qe(me),qe(Me);let se=s.length/3,Ke=M.generateSideWallUV(i,s,se-6,se-3,se-2,se-1);Qe(Ke[0]),Qe(Ke[1]),Qe(Ke[3]),Qe(Ke[1]),Qe(Ke[2]),Qe(Ke[3])}function qe(le){s.push(l[le*3+0]),s.push(l[le*3+1]),s.push(l[le*3+2])}function Qe(le){r.push(le.x),r.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Hg(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ih[s.type]().fromJSON(s)),new n(i,e.options)}},Gg={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],d=e[s*3+1];return[new ye(r,a),new ye(o,l),new ye(c,d)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],d=e[i*3+1],p=e[i*3+2],f=e[s*3],g=e[s*3+1],x=e[s*3+2],S=e[r*3],_=e[r*3+1],m=e[r*3+2];return Math.abs(o-d)<Math.abs(a-c)?[new ye(a,1-l),new ye(c,1-p),new ye(f,1-x),new ye(S,1-m)]:[new ye(o,1-l),new ye(d,1-p),new ye(g,1-x),new ye(_,1-m)]}};function Hg(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var jr=class n extends pn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,d=l+1,p=e/o,f=t/l,g=[],x=[],S=[],_=[];for(let m=0;m<d;m++){let M=m*f-a;for(let C=0;C<c;C++){let T=C*p-r;x.push(T,-M,0),S.push(0,0,1),_.push(C/o),_.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){let C=M+c*m,T=M+c*(m+1),I=M+1+c*(m+1),P=M+1+c*m;g.push(C,T,P),g.push(T,I,P)}this.setIndex(g),this.setAttribute("position",new Ut(x,3)),this.setAttribute("normal",new Ut(S,3)),this.setAttribute("uv",new Ut(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Zr=class n extends pn{constructor(e=new as([new ye(0,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let d=0;d<e.length;d++)c(e[d]),this.addGroup(o,l,d),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new Ut(s,3)),this.setAttribute("normal",new Ut(r,3)),this.setAttribute("uv",new Ut(a,2));function c(d){let p=s.length/3,f=d.extractPoints(t),g=f.shape,x=f.holes;Kn.isClockWise(g)===!1&&(g=g.reverse());for(let _=0,m=x.length;_<m;_++){let M=x[_];Kn.isClockWise(M)===!0&&(x[_]=M.reverse())}let S=Kn.triangulateShape(g,x);for(let _=0,m=x.length;_<m;_++){let M=x[_];g=g.concat(M)}for(let _=0,m=g.length;_<m;_++){let M=g[_];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let _=0,m=S.length;_<m;_++){let M=S[_],C=M[0]+p,T=M[1]+p,I=M[2]+p;i.push(C,T,I),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return $g(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};function $g(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}function fs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Ld(s))s.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Ld(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function on(n){let e={};for(let t=0;t<n.length;t++){let i=fs(n[t]);for(let s in i)e[s]=i[s]}return e}function Ld(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Wg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Gh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var Lf={clone:fs,merge:on},Xg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ti=class extends xi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xg,this.fragmentShader=qg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fs(e.uniforms),this.uniformsGroups=Wg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new ht().setHex(s.value);break;case"v2":this.uniforms[i].value=new ye().fromArray(s.value);break;case"v3":this.uniforms[i].value=new q().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Pt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new it().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Et().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Vo=class extends ti{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Jr=class extends xi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gl,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Go=class extends xi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=df,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ho=class extends xi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Us(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function fo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Fi=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$o=class extends Fi{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:eh,endingEnd:eh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case th:r=e,o=2*t-i;break;case nh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case th:a=e,l=2*i-t;break;case nh:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,d=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,g=this._weightNext,x=(i-t)/(s-t),S=x*x,_=S*x,m=-f*_+2*f*S-f*x,M=(1+f)*_+(-1.5-2*f)*S+(-.5+f)*x+1,C=(-1-g)*_+(1.5+g)*S+.5*x,T=g*_-g*S;for(let I=0;I!==o;++I)r[I]=m*a[d+I]+M*a[c+I]+C*a[l+I]+T*a[p+I];return r}},Wo=class extends Fi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=(i-t)/(s-t),p=1-d;for(let f=0;f!==o;++f)r[f]=a[c+f]*p+a[l+f]*d;return r}},Xo=class extends Fi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},qo=class extends Fi{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this.inTangents,p=this.outTangents;if(!d||!p){let x=(i-t)/(s-t),S=1-x;for(let _=0;_!==o;++_)r[_]=a[c+_]*S+a[l+_]*x;return r}let f=o*2,g=e-1;for(let x=0;x!==o;++x){let S=a[c+x],_=a[l+x],m=g*f+x*2,M=p[m],C=p[m+1],T=e*f+x*2,I=d[T],P=d[T+1],y=jg(i,t,M,I,s);r[x]=Nf(y,S,C,P,_)}return r}};function Nf(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Yg(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function jg(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Nf(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Yg(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ln=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Us(t,this.TimeBufferType),this.values=Us(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Us(e.times,Array),values:Us(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),fo(e.settings)&&(i.settings={inTangents:Us(e.settings.inTangents,Array),outTangents:Us(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Xo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new $o(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new qo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Tr:t=this.InterpolantFactoryMethodDiscrete;break;case wo:t=this.InterpolantFactoryMethodLinear;break;case go:t=this.InterpolantFactoryMethodSmooth;break;case Qc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ze("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Tr;case this.InterpolantFactoryMethodLinear:return wo;case this.InterpolantFactoryMethodSmooth:return go;case this.InterpolantFactoryMethodBezier:return Qc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;fo(this.settings)&&(Nd(this.settings.inTangents,e),Nd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;fo(this.settings)&&(Dd(this.settings.inTangents,e),Dd(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(et("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(et("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){et("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){et("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Bm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){et("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===go,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],d=e[o+1];if(c!==d&&(o!==1||c!==e[0]))if(s)l=!0;else{let p=o*i,f=p-i,g=p+i;for(let x=0;x!==i;++x){let S=t[p+x];if(S!==t[f+x]||S!==t[g+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let p=o*i,f=a*i;for(let g=0;g!==i;++g)t[f+g]=t[p+g]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,fo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Nd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Dd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=wo;var Bi=class extends Ln{constructor(e,t,i){super(e,t,i)}};Bi.prototype.ValueTypeName="bool";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=Tr;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Yo=class extends Ln{constructor(e,t,i,s){super(e,t,i,s)}};Yo.prototype.ValueTypeName="color";var jo=class extends Ln{constructor(e,t,i,s){super(e,t,i,s)}};jo.prototype.ValueTypeName="number";var Zo=class extends Fi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let d=c+o;c!==d;c+=4)Cn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Kr=class extends Ln{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Zo(this.times,this.values,this.getValueSize(),e)}};Kr.prototype.ValueTypeName="quaternion";Kr.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends Ln{constructor(e,t,i){super(e,t,i)}};zi.prototype.ValueTypeName="string";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Tr;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Jo=class extends Ln{constructor(e,t,i,s){super(e,t,i,s)}};Jo.prototype.ValueTypeName="vector";var Ko=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,p){return c.push(d,p),this},this.removeHandler=function(d){let p=c.indexOf(d);return p!==-1&&c.splice(p,2),this},this.getHandler=function(d){for(let p=0,f=c.length;p<f;p+=2){let g=c[p],x=c[p+1];if(g.global&&(g.lastIndex=0),g.test(d))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Df=new Ko,Qo=class{constructor(e){this.manager=e!==void 0?e:Df,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Qo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qr=class extends Ht{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ht(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ea=class extends Qr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ht(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Kc=new Et,Od=new q,Ud=new q,el=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.mapType=vn,this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Oi,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Od.setFromMatrixPosition(e.matrixWorld),t.position.copy(Od),Ud.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ud),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Kc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Kc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Gs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Kc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},po=new q,mo=new Cn,Zn=new q,ta=class extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(po,mo,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(po,mo,Zn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(po,mo,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(po,mo,Zn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ni=new q,Fd=new ye,Bd=new ye,dn=class extends ta{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=$s*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(zs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $s*2*Math.atan(Math.tan(zs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z)}getViewSize(e,t){return this.getViewBounds(e,Fd,Bd),t.subVectors(Bd,Fd)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(zs*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var na=class extends ta{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},oh=class extends el{constructor(){super(new na(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ia=class extends Qr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.shadow=new oh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Fs=-90,Bs=1,Ks=class extends Ht{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(Fs,Bs,e,t);s.layers=this.layers,this.add(s);let r=new dn(Fs,Bs,e,t);r.layers=this.layers,this.add(r);let a=new dn(Fs,Bs,e,t);a.layers=this.layers,this.add(a);let o=new dn(Fs,Bs,e,t);o.layers=this.layers,this.add(o);let l=new dn(Fs,Bs,e,t);l.layers=this.layers,this.add(l);let c=new dn(Fs,Bs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Dn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Gs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,d]=this.children,p=e.getRenderTarget(),f=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=S,e.setRenderTarget(i,5,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(p,f,g),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},tl=class extends dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Hh="\\[\\]\\.:\\/",Zg=new RegExp("["+Hh+"]","g"),$h="[^"+Hh+"]",Jg="[^"+Hh.replace("\\.","")+"]",Kg=/((?:WC+[\/:])*)/.source.replace("WC",$h),Qg=/(WCOD+)?/.source.replace("WCOD",Jg),e0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$h),t0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$h),n0=new RegExp("^"+Kg+Qg+e0+t0+"$"),i0=["material","materials","bones","map"],lh=class{constructor(e,t,i){let s=i||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ct=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Zg,"")}static parseTrackName(e){let t=n0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);i0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){et("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){et("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){et("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){et("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){et("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;et("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=lh;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yM=new Float32Array(1);var zd=new Et,sa=class{constructor(e,t,i=0,s=1/0){this.ray=new Di(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Xs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):et("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return zd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(zd),this}intersectObject(e,t=!0,i=[]){return ch(e,this,i,t),i.sort(kd),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)ch(e[s],this,i,t);return i.sort(kd),i}};function kd(n,e){return n.distance-e.distance}function ch(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)ch(r[a],e,t,!0)}}var Qs=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ct(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(ct(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Zh=class Zh{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Zh.prototype.isMatrix2=!0;var hh=Zh;var ra=class extends Hn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Wh(n,e,t,i){let s=s0(i);switch(t){case Ih:return n*e;case Lh:return n*e/s.components*s.byteLength;case cl:return n*e/s.components*s.byteLength;case Hi:return n*e*2/s.components*s.byteLength;case hl:return n*e*2/s.components*s.byteLength;case Ph:return n*e*3/s.components*s.byteLength;case qn:return n*e*4/s.components*s.byteLength;case ul:return n*e*4/s.components*s.byteLength;case la:case ca:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ha:case ua:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case fl:case ml:return Math.max(n,16)*Math.max(e,8)/4;case dl:case pl:return Math.max(n,8)*Math.max(e,8)/2;case gl:case _l:case yl:case vl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case xl:case da:case Sl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ml:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case bl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case El:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Al:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Tl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case wl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Cl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Il:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ll:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Nl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Dl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ol:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ul:case Fl:case Bl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case zl:case kl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case fa:case Vl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function s0(n){switch(n){case vn:case Th:return{byteLength:1,components:1};case ir:case wh:case Xn:return{byteLength:2,components:1};case ol:case ll:return{byteLength:2,components:4};case $n:case al:case Wn:return{byteLength:4,components:1};case Rh:case Ch:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function np(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function a0(n){let e=new WeakMap;function t(o,l){let c=o.array,d=o.usage,p=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,d),o.onUploadCallback();let g;if(c instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)g=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?g=n.HALF_FLOAT:g=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=n.SHORT;else if(c instanceof Uint32Array)g=n.UNSIGNED_INT;else if(c instanceof Int32Array)g=n.INT;else if(c instanceof Int8Array)g=n.BYTE;else if(c instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,l,c){let d=l.array,p=l.updateRanges;if(n.bindBuffer(c,o),p.length===0)n.bufferSubData(c,0,d);else{p.sort((g,x)=>g.start-x.start);let f=0;for(let g=1;g<p.length;g++){let x=p[f],S=p[g];S.start<=x.start+x.count+1?x.count=Math.max(x.count,S.start+S.count-x.start):(++f,p[f]=S)}p.length=f+1;for(let g=0,x=p.length;g<x;g++){let S=p[g];n.bufferSubData(c,S.start*d.BYTES_PER_ELEMENT,d,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var o0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,l0=`#ifdef USE_ALPHAHASH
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
#endif`,c0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,h0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,u0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,d0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,f0=`#ifdef USE_AOMAP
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
#endif`,p0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,m0=`#ifdef USE_BATCHING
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
#endif`,g0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,x0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,y0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,v0=`#ifdef USE_IRIDESCENCE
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
#endif`,S0=`#ifdef USE_BUMPMAP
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
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,T0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,w0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,R0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,C0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,I0=`#define PI 3.141592653589793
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
} // validated`,P0=`vec3 transformedNormal = objectNormal;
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
#endif`,L0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,N0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,D0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,O0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,U0="gl_FragColor = linearToOutputTexel( gl_FragColor );",F0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,B0=`#ifdef USE_ENVMAP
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
#endif`,z0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,k0=`#ifdef USE_ENVMAP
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
#endif`,V0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,G0=`#ifdef USE_ENVMAP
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
#endif`,H0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,W0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,X0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,q0=`#ifdef USE_GRADIENTMAP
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
}`,Y0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,j0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,J0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,K0=`#ifdef USE_ENVMAP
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
#endif`,Q0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,e_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,t_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,n_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,i_=`PhysicalMaterial material;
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
#endif`,s_=`uniform sampler2D dfgLUT;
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
}`,r_=`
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
#endif`,a_=`#if defined( RE_IndirectDiffuse )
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
#endif`,o_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,l_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,c_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,h_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,f_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,p_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,m_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,g_=`#if defined( USE_POINTS_UV )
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
#endif`,__=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,x_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,y_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,v_=`#if defined( USE_MORPHCOLORS )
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
#endif`,S_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M_=`#ifdef USE_MORPHTARGETS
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
#endif`,b_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,A_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,T_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,C_=`#ifdef USE_NORMALMAP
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
#endif`,I_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,P_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,L_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,N_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,D_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,O_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,U_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,F_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,B_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,z_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,k_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,V_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,G_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,H_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,W_=`float getShadowMask() {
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
}`,X_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,q_=`#ifdef USE_SKINNING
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
#endif`,Y_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,j_=`#ifdef USE_SKINNING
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
#endif`,Z_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,J_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,K_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Q_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ex=`#ifdef USE_TRANSMISSION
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
#endif`,tx=`#ifdef USE_TRANSMISSION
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
#endif`,nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ax=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ox=`uniform sampler2D t2D;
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
}`,lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cx=`uniform float backgroundBlurriness;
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
}`,hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ux=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dx=`#include <common>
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
}`,fx=`#if DEPTH_PACKING == 3200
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
}`,px=`#define DISTANCE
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
}`,mx=`#define DISTANCE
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
}`,gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_x=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xx=`uniform float scale;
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
}`,yx=`uniform vec3 diffuse;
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
}`,vx=`#include <common>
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
}`,Sx=`uniform vec3 diffuse;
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
}`,Mx=`#define LAMBERT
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
}`,bx=`#define LAMBERT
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
}`,Ex=`#define MATCAP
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
}`,Ax=`#define MATCAP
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
}`,Tx=`#define NORMAL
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
}`,wx=`#define NORMAL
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
}`,Rx=`#define PHONG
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
}`,Cx=`#define PHONG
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
}`,Ix=`#define STANDARD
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
}`,Px=`#define STANDARD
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
}`,Lx=`#define TOON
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
}`,Nx=`#define TOON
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
}`,Dx=`uniform float size;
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
}`,Ox=`uniform vec3 diffuse;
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
}`,Ux=`#include <common>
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
}`,Fx=`uniform vec3 color;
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
}`,Bx=`uniform float rotation;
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
}`,zx=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:o0,alphahash_pars_fragment:l0,alphamap_fragment:c0,alphamap_pars_fragment:h0,alphatest_fragment:u0,alphatest_pars_fragment:d0,aomap_fragment:f0,aomap_pars_fragment:p0,batching_pars_vertex:m0,batching_vertex:g0,begin_vertex:_0,beginnormal_vertex:x0,bsdfs:y0,iridescence_fragment:v0,bumpmap_pars_fragment:S0,clipping_planes_fragment:M0,clipping_planes_pars_fragment:b0,clipping_planes_pars_vertex:E0,clipping_planes_vertex:A0,color_fragment:T0,color_pars_fragment:w0,color_pars_vertex:R0,color_vertex:C0,common:I0,defaultnormal_vertex:P0,displacementmap_pars_vertex:L0,displacementmap_vertex:N0,emissivemap_fragment:D0,emissivemap_pars_fragment:O0,colorspace_fragment:U0,colorspace_pars_fragment:F0,envmap_fragment:B0,envmap_common_pars_fragment:z0,envmap_pars_fragment:k0,envmap_pars_vertex:V0,envmap_physical_pars_fragment:K0,envmap_vertex:G0,fog_vertex:H0,fog_pars_vertex:$0,fog_fragment:W0,fog_pars_fragment:X0,gradientmap_pars_fragment:q0,lightmap_pars_fragment:Y0,lights_lambert_fragment:j0,lights_lambert_pars_fragment:Z0,lights_pars_begin:J0,lights_toon_fragment:Q0,lights_toon_pars_fragment:e_,lights_phong_fragment:t_,lights_phong_pars_fragment:n_,lights_physical_fragment:i_,lights_physical_pars_fragment:s_,lights_fragment_begin:r_,lights_fragment_maps:a_,lights_fragment_end:o_,lightprobes_pars_fragment:l_,logdepthbuf_fragment:c_,logdepthbuf_pars_fragment:h_,logdepthbuf_pars_vertex:u_,logdepthbuf_vertex:d_,map_fragment:f_,map_pars_fragment:p_,map_particle_fragment:m_,map_particle_pars_fragment:g_,metalnessmap_fragment:__,metalnessmap_pars_fragment:x_,morphinstance_vertex:y_,morphcolor_vertex:v_,morphnormal_vertex:S_,morphtarget_pars_vertex:M_,morphtarget_vertex:b_,normal_fragment_begin:E_,normal_fragment_maps:A_,normal_pars_fragment:T_,normal_pars_vertex:w_,normal_vertex:R_,normalmap_pars_fragment:C_,clearcoat_normal_fragment_begin:I_,clearcoat_normal_fragment_maps:P_,clearcoat_pars_fragment:L_,iridescence_pars_fragment:N_,opaque_fragment:D_,packing:O_,premultiplied_alpha_fragment:U_,project_vertex:F_,dithering_fragment:B_,dithering_pars_fragment:z_,roughnessmap_fragment:k_,roughnessmap_pars_fragment:V_,shadowmap_pars_fragment:G_,shadowmap_pars_vertex:H_,shadowmap_vertex:$_,shadowmask_pars_fragment:W_,skinbase_vertex:X_,skinning_pars_vertex:q_,skinning_vertex:Y_,skinnormal_vertex:j_,specularmap_fragment:Z_,specularmap_pars_fragment:J_,tonemapping_fragment:K_,tonemapping_pars_fragment:Q_,transmission_fragment:ex,transmission_pars_fragment:tx,uv_pars_fragment:nx,uv_pars_vertex:ix,uv_vertex:sx,worldpos_vertex:rx,background_vert:ax,background_frag:ox,backgroundCube_vert:lx,backgroundCube_frag:cx,cube_vert:hx,cube_frag:ux,depth_vert:dx,depth_frag:fx,distance_vert:px,distance_frag:mx,equirect_vert:gx,equirect_frag:_x,linedashed_vert:xx,linedashed_frag:yx,meshbasic_vert:vx,meshbasic_frag:Sx,meshlambert_vert:Mx,meshlambert_frag:bx,meshmatcap_vert:Ex,meshmatcap_frag:Ax,meshnormal_vert:Tx,meshnormal_frag:wx,meshphong_vert:Rx,meshphong_frag:Cx,meshphysical_vert:Ix,meshphysical_frag:Px,meshtoon_vert:Lx,meshtoon_frag:Nx,points_vert:Dx,points_frag:Ox,shadow_vert:Ux,shadow_frag:Fx,sprite_vert:Bx,sprite_frag:zx},Le={common:{diffuse:{value:new ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new ht(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},si={basic:{uniforms:on([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:on([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new ht(0)},envMapIntensity:{value:1}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:on([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new ht(0)},specular:{value:new ht(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:on([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:on([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new ht(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:on([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:on([Le.points,Le.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:on([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:on([Le.common,Le.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:on([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:on([Le.sprite,Le.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distance:{uniforms:on([Le.common,Le.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distance_vert,fragmentShader:ut.distance_frag},shadow:{uniforms:on([Le.lights,Le.fog,{color:{value:new ht(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};si.physical={uniforms:on([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new it},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new ht(0)},specularColor:{value:new ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};var Hl={r:0,b:0,g:0},kx=new Et,ip=new it;ip.set(-1,0,0,0,1,0,0,0,1);function Vx(n,e,t,i,s,r){let a=new ht(0),o=s===!0?0:1,l,c,d=null,p=0,f=null;function g(M){let C=M.isScene===!0?M.background:null;if(C&&C.isTexture){let T=M.backgroundBlurriness>0;C=e.get(C,T)}return C}function x(M){let C=!1,T=g(M);T===null?_(a,o):T&&T.isColor&&(_(T,1),C=!0);let I=n.xr.getEnvironmentBlendMode();I==="additive"?t.buffers.color.setClear(0,0,0,1,r):I==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||C)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(M,C){let T=g(C);T&&T.isCubeTexture?(c===void 0&&(c=new On(new Ui(1,1,1),new ti({name:"BackgroundCubeMaterial",uniforms:fs(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(I,P,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=T,c.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(kx.makeRotationFromEuler(C.backgroundRotation)).transpose(),T.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ip),c.material.toneMapped=mt.getTransfer(T.colorSpace)!==bt,(d!==T||p!==T.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,d=T,p=T.version,f=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new On(new jr(2,2),new ti({name:"BackgroundMaterial",uniforms:fs(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.toneMapped=mt.getTransfer(T.colorSpace)!==bt,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(d!==T||p!==T.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,d=T,p=T.version,f=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function _(M,C){M.getRGB(Hl,Gh(n)),t.buffers.color.setClear(Hl.r,Hl.g,Hl.b,C,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,C=1){a.set(M),o=C,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,_(a,o)},render:x,addToRenderList:S,dispose:m}}function Gx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(G,$,Z,k,j){let te=!1,Y=p(G,k,Z,$);r!==Y&&(r=Y,c(r.object)),te=g(G,k,Z,j),te&&x(G,k,Z,j),j!==null&&e.update(j,n.ELEMENT_ARRAY_BUFFER),(te||a)&&(a=!1,T(G,$,Z,k),j!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function l(){return n.createVertexArray()}function c(G){return n.bindVertexArray(G)}function d(G){return n.deleteVertexArray(G)}function p(G,$,Z,k){let j=k.wireframe===!0,te=i[$.id];te===void 0&&(te={},i[$.id]=te);let Y=G.isInstancedMesh===!0?G.id:0,fe=te[Y];fe===void 0&&(fe={},te[Y]=fe);let ne=fe[Z.id];ne===void 0&&(ne={},fe[Z.id]=ne);let ae=ne[j];return ae===void 0&&(ae=f(l()),ne[j]=ae),ae}function f(G){let $=[],Z=[],k=[];for(let j=0;j<t;j++)$[j]=0,Z[j]=0,k[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:$,enabledAttributes:Z,attributeDivisors:k,object:G,attributes:{},index:null}}function g(G,$,Z,k){let j=r.attributes,te=$.attributes,Y=0,fe=Z.getAttributes();for(let ne in fe)if(fe[ne].location>=0){let he=j[ne],Ie=te[ne];if(Ie===void 0&&(ne==="instanceMatrix"&&G.instanceMatrix&&(Ie=G.instanceMatrix),ne==="instanceColor"&&G.instanceColor&&(Ie=G.instanceColor)),he===void 0||he.attribute!==Ie||Ie&&he.data!==Ie.data)return!0;Y++}return r.attributesNum!==Y||r.index!==k}function x(G,$,Z,k){let j={},te=$.attributes,Y=0,fe=Z.getAttributes();for(let ne in fe)if(fe[ne].location>=0){let he=te[ne];he===void 0&&(ne==="instanceMatrix"&&G.instanceMatrix&&(he=G.instanceMatrix),ne==="instanceColor"&&G.instanceColor&&(he=G.instanceColor));let Ie={};Ie.attribute=he,he&&he.data&&(Ie.data=he.data),j[ne]=Ie,Y++}r.attributes=j,r.attributesNum=Y,r.index=k}function S(){let G=r.newAttributes;for(let $=0,Z=G.length;$<Z;$++)G[$]=0}function _(G){m(G,0)}function m(G,$){let Z=r.newAttributes,k=r.enabledAttributes,j=r.attributeDivisors;Z[G]=1,k[G]===0&&(n.enableVertexAttribArray(G),k[G]=1),j[G]!==$&&(n.vertexAttribDivisor(G,$),j[G]=$)}function M(){let G=r.newAttributes,$=r.enabledAttributes;for(let Z=0,k=$.length;Z<k;Z++)$[Z]!==G[Z]&&(n.disableVertexAttribArray(Z),$[Z]=0)}function C(G,$,Z,k,j,te,Y){Y===!0?n.vertexAttribIPointer(G,$,Z,j,te):n.vertexAttribPointer(G,$,Z,k,j,te)}function T(G,$,Z,k){S();let j=k.attributes,te=Z.getAttributes(),Y=$.defaultAttributeValues;for(let fe in te){let ne=te[fe];if(ne.location>=0){let ae=j[fe];if(ae===void 0&&(fe==="instanceMatrix"&&G.instanceMatrix&&(ae=G.instanceMatrix),fe==="instanceColor"&&G.instanceColor&&(ae=G.instanceColor)),ae!==void 0){let he=ae.normalized,Ie=ae.itemSize,Oe=e.get(ae);if(Oe===void 0)continue;let oe=Oe.buffer,Ee=Oe.type,Re=Oe.bytesPerElement,Ue=Ee===n.INT||Ee===n.UNSIGNED_INT||ae.gpuType===al;if(ae.isInterleavedBufferAttribute){let pe=ae.data,De=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,dt=ae.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let Be=0;Be<ne.locationSize;Be++)m(ne.location+Be,pe.meshPerAttribute);G.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Be=0;Be<ne.locationSize;Be++)_(ne.location+Be);n.bindBuffer(n.ARRAY_BUFFER,oe);for(let Be=0;Be<ne.locationSize;Be++)C(ne.location+Be,Ie/ne.locationSize,Ee,he,De*Re,(dt+Ie/ne.locationSize*Be)*Re,Ue)}else{if(ae.isInstancedBufferAttribute){for(let pe=0;pe<ne.locationSize;pe++)m(ne.location+pe,ae.meshPerAttribute);G.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let pe=0;pe<ne.locationSize;pe++)_(ne.location+pe);n.bindBuffer(n.ARRAY_BUFFER,oe);for(let pe=0;pe<ne.locationSize;pe++)C(ne.location+pe,Ie/ne.locationSize,Ee,he,Ie*Re,Ie/ne.locationSize*pe*Re,Ue)}}else if(Y!==void 0){let he=Y[fe];if(he!==void 0)switch(he.length){case 2:n.vertexAttrib2fv(ne.location,he);break;case 3:n.vertexAttrib3fv(ne.location,he);break;case 4:n.vertexAttrib4fv(ne.location,he);break;default:n.vertexAttrib1fv(ne.location,he)}}}}M()}function I(){z();for(let G in i){let $=i[G];for(let Z in $){let k=$[Z];for(let j in k){let te=k[j];for(let Y in te)d(te[Y].object),delete te[Y];delete k[j]}}delete i[G]}}function P(G){if(i[G.id]===void 0)return;let $=i[G.id];for(let Z in $){let k=$[Z];for(let j in k){let te=k[j];for(let Y in te)d(te[Y].object),delete te[Y];delete k[j]}}delete i[G.id]}function y(G){for(let $ in i){let Z=i[$];for(let k in Z){let j=Z[k];if(j[G.id]===void 0)continue;let te=j[G.id];for(let Y in te)d(te[Y].object),delete te[Y];delete j[G.id]}}}function E(G){for(let $ in i){let Z=i[$],k=G.isInstancedMesh===!0?G.id:0,j=Z[k];if(j!==void 0){for(let te in j){let Y=j[te];for(let fe in Y)d(Y[fe].object),delete Y[fe];delete j[te]}delete Z[k],Object.keys(Z).length===0&&delete i[$]}}}function z(){N(),a=!0,r!==s&&(r=s,c(r.object))}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:z,resetDefaultState:N,dispose:I,releaseStatesOfGeometry:P,releaseStatesOfObject:E,releaseStatesOfProgram:y,initAttributes:S,enableAttribute:_,disableUnusedAttributes:M}}function Hx(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,d){d!==0&&(n.drawArraysInstanced(i,l,c,d),t.update(c,i,d))}function o(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,d);let f=0;for(let g=0;g<d;g++)f+=c[g];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function $x(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==qn&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let E=y===Xn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==vn&&y!==Wn&&!E&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",d=l(c);d!==c&&(Ze("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),C=n.getParameter(n.MAX_VARYING_VECTORS),T=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=n.getParameter(n.MAX_SAMPLES),P=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:g,maxVertexTextures:x,maxTextureSize:S,maxCubemapSize:_,maxAttributes:m,maxVertexUniforms:M,maxVaryings:C,maxFragmentUniforms:T,maxSamples:I,samples:P}}function Wx(n){let e=this,t=null,i=0,s=!1,r=!1,a=new un,o=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let g=p.length!==0||f||i!==0||s;return s=f,i=p.length,g},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,f){t=d(p,f,0)},this.setState=function(p,f,g){let x=p.clippingPlanes,S=p.clipIntersection,_=p.clipShadows,m=n.get(p);if(!s||x===null||x.length===0||r&&!_)r?d(null):c();else{let M=r?0:i,C=M*4,T=m.clippingState||null;l.value=T,T=d(x,f,C,g);for(let I=0;I!==C;++I)T[I]=t[I];m.clippingState=T,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(p,f,g,x){let S=p!==null?p.length:0,_=null;if(S!==0){if(_=l.value,x!==!0||_===null){let m=g+S*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(_===null||_.length<m)&&(_=new Float32Array(m));for(let C=0,T=g;C!==S;++C,T+=4)a.copy(p[C]).applyMatrix4(M,o),a.normal.toArray(_,T),_[T+3]=a.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,_}}var _a=class extends In{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Ur(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ui(5,5,5),r=new ti({name:"CubemapFromEquirect",uniforms:fs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:mn,blending:ls});r.uniforms.tEquirect.value=t;let a=new On(s,r),o=t.minFilter;return t.minFilter===vi&&(t.minFilter=fn),new Ks(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Of=256,Xx=3,qx=20,sp=256,rp=16,Yx=3,jx=new q,Zx=new ht,Wl=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ks(1,10,null),this._boxMesh=new On(new Ui(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=jx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,f=l.autoClearColor,g=l.autoClearDepth,x=l.autoClearStencil,S=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(e.background=l.getClearColor(Zx));let _=new Ks(i,s,d);return _.position.copy(o),_.update(l,e),l.autoClear=p,l.autoClearColor=f,l.autoClearDepth=g,l.autoClearStencil=x,e.background=S,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ff(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Of,zh(e))}_fromTexture(e,t){e.mapping===hs||e.mapping===nr?this._setSize(e.image.length===0?Of:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Uf(e,!1,!1),i=Math.log2(e)-Xx;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Uf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===hs||e.mapping===nr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ff()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Jx(),this._integrationMaterial=Kx());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/rp);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Yx)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(sp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Qx());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function Uf(n,e,t){return new _a(n,{minFilter:vi,generateMipmaps:e,type:Xn,colorSpace:wr,depthBuffer:t})}function xa(n,e,t){return new ti({name:n,uniforms:e,vertexShader:ut.cube_vert,fragmentShader:t,side:mn,blending:ls,depthTest:!1,depthWrite:!1})}function Jx(){return xa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sp}u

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
	`)}function Kx(){return xa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rp}},`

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
	`)}function Qx(){return xa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${qx}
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
	`)}function Ff(){return xa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Bf(){return xa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ey(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,g=!1){return f==null?null:g?a(f):r(f)}function r(f){if(f&&f.isTexture){let g=f.mapping;if(g===il||g===sl)if(e.has(f)){let x=e.get(f).texture;return o(x,f.mapping)}else{let x=f.image;if(x&&x.height>0){let S=new _a(x.height);return S.fromEquirectangularTexture(n,f),e.set(f,S),f.addEventListener("dispose",c),o(S.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let g=f.mapping,x=g===il||g===sl,S=g===hs||g===nr;if(x||S){let _=t.get(f),m=_!==void 0?_.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new Wl(n)),_=x?i.fromEquirectangular(f,_):i.fromCubemap(f,_),_.texture.pmremVersion=f.pmremVersion,t.set(f,_),_.texture;if(_!==void 0)return _.texture;{let M=f.image;return x&&M&&M.height>0||S&&M&&l(M)?(i===null&&(i=new Wl(n)),_=x?i.fromEquirectangular(f):i.fromCubemap(f),_.texture.pmremVersion=f.pmremVersion,t.set(f,_),f.addEventListener("dispose",d),_.texture):null}}}return f}function o(f,g){return g===il?f.mapping=hs:g===sl&&(f.mapping=nr),f}function l(f){let g=0,x=6;for(let S=0;S<x;S++)f[S]!==void 0&&g++;return g===x}function c(f){let g=f.target;g.removeEventListener("dispose",c);let x=e.get(g);x!==void 0&&(e.delete(g),x.dispose())}function d(f){let g=f.target;g.removeEventListener("dispose",d);let x=t.get(g);x!==void 0&&(t.delete(g),x.dispose())}function p(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function ty(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Mr("WebGLRenderer: "+i+" extension not supported."),s}}}function ny(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(let _ in x.attributes)e.remove(x.attributes[_]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let S=r.get(x);S&&(e.remove(S),r.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),t.memory.geometries++),S}function d(x){let S=x.attributes;for(let _ in S)e.update(S[_],n.ARRAY_BUFFER)}function p(x){let S=x.index,_=x.attributes.position,m=0;if(_===void 0)return;let M=S!==null?S.array.length:_.array.length/3-1,C=_.count>=65535?Nr:Lr,T=new C(Math.ceil(M/3)*6,1),I=T.array;if(S!==null){let y=S.array;m=S.version;for(let E=0,z=0;E<M;E+=3){let N=y[E+0],G=y[E+1],$=y[E+2];I[z++]=N,I[z++]=G,I[z++]=G,I[z++]=$,I[z++]=$,I[z++]=N}}else{m=_.version;for(let y=0,E=0;y<M;y+=3){let z=y+0,N=y+1,G=y+2;I[E++]=z,I[E++]=N,I[E++]=N,I[E++]=G,I[E++]=G,I[E++]=z}}T.version=m;let P=r.get(x);P&&e.remove(P),r.set(x,T)}function f(x){let S=r.get(x);if(S){let _=x.index;_!==null&&S.version<_.version&&p(x)}else p(x);return r.get(x)}function g(){for(let x in s){let S=s[x].deref();S!==void 0&&l(S)}}return{get:c,update:d,getWireframeAttribute:f,dispose:g}}function iy(n,e,t){let i;function s(p){i=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,f){n.drawElements(i,f,r,p*a),t.update(f,i,1)}function c(p,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,p*a,g),t.update(f,i,g))}function d(p,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,p,0,g);let S=0;for(let _=0;_<g;_++)S+=f[_];t.update(S,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function sy(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:et("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function ry(n,e,t){let i=new WeakMap,s=new Pt;function r(a,o,l){let c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=d!==void 0?d.length:0,f=i.get(o);if(f===void 0||f.count!==p){let z=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",z)};f!==void 0&&f.texture.dispose();let g=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],C=0;g===!0&&(C=1),x===!0&&(C=2),S===!0&&(C=3);let T=o.attributes.position.count*C,I=1;T>e.maxTextureSize&&(I=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let P=new Float32Array(T*I*4*p),y=new Ir(P,T,I,p);y.type=Wn,y.needsUpdate=!0;let E=C*4;for(let N=0;N<p;N++){let G=_[N],$=m[N],Z=M[N],k=T*I*4*N;for(let j=0;j<G.count;j++){let te=j*E;g===!0&&(s.fromBufferAttribute(G,j),P[k+te+0]=s.x,P[k+te+1]=s.y,P[k+te+2]=s.z,P[k+te+3]=0),x===!0&&(s.fromBufferAttribute($,j),P[k+te+4]=s.x,P[k+te+5]=s.y,P[k+te+6]=s.z,P[k+te+7]=0),S===!0&&(s.fromBufferAttribute(Z,j),P[k+te+8]=s.x,P[k+te+9]=s.y,P[k+te+10]=s.z,P[k+te+11]=Z.itemSize===4?s.w:1)}}f={count:p,texture:y,size:new ye(T,I)},i.set(o,f),o.addEventListener("dispose",z)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let g=0;for(let S=0;S<c.length;S++)g+=c[S];let x=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function ay(n,e,t,i,s){let r=new WeakMap;function a(c){let d=s.render.frame,p=c.geometry,f=e.get(c,p);if(r.get(f)!==d&&(e.update(f),r.set(f,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==d&&(g.update(),r.set(g,d))}return f}function o(){r=new WeakMap}function l(c){let d=c.target;d.removeEventListener("dispose",l),i.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}var oy={[xh]:"LINEAR_TONE_MAPPING",[yh]:"REINHARD_TONE_MAPPING",[vh]:"CINEON_TONE_MAPPING",[Sh]:"ACES_FILMIC_TONE_MAPPING",[bh]:"AGX_TONE_MAPPING",[Eh]:"NEUTRAL_TONE_MAPPING",[Mh]:"CUSTOM_TONE_MAPPING"};function ly(n,e,t,i,s,r){let a=new In(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,d=new pn;d.setAttribute("position",new Ut([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Ut([0,2,0,0,2,0],2));let p=new Vo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new On(d,p),g=new na(-1,1,1,-1,0,1),x=null,S=null,_=!1,m,M=null,C=[],T=!1;this.setSize=function(I,P){a.setSize(I,P),o!==null&&o.setSize(I,P),l!==null&&l.setSize(I,P);for(let y=0;y<C.length;y++){let E=C[y];E.setSize&&E.setSize(I,P)}},this.setEffects=function(I){C=I,T=C.length>0&&C[0].isRenderPass===!0;let P=a.width,y=a.height;C.length>0&&o===null&&(o=new In(P,y,{type:Xn,depthBuffer:!1,stencilBuffer:!1}),l=new In(P,y,{type:Xn,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&C.some(z=>z.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new yi(P,y),r===!0&&(c.format=Si,c.type=us)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let z=0;z<C.length;z++){let N=C[z];N.setSize&&N.setSize(P,y),E&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(I,P){if(_||I.toneMapping===ni&&C.length===0)return!1;if(M=P,P!==null){let y=P.width,E=P.height;(a.width!==y||a.height!==E)&&this.setSize(y,E)}return T===!1&&I.setRenderTarget(a),m=I.toneMapping,I.toneMapping=ni,!0},this.hasRenderPass=function(){return T},this.end=function(I,P){I.toneMapping=m,_=!0;let y=a,E=o;for(let z=0;z<C.length;z++){let N=C[z];N.enabled!==!1&&(N.render(I,E,y,P),N.needsSwap!==!1&&(y=E,E=E===o?l:o))}if(x!==I.outputColorSpace||S!==I.toneMapping){x=I.outputColorSpace,S=I.toneMapping,p.defines={},mt.getTransfer(x)===bt&&(p.defines.SRGB_TRANSFER="");let z=oy[S];z&&(p.defines[z]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=y.texture,I.setRenderTarget(M),I.render(f,g),M=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),d.dispose(),p.dispose()}}var ap=new yn,op=new yi(1,1),lp=new Fr(1),cp=new Ir,hp=new Io,up=new Ur,zf=[],kf=[],Vf=new Float32Array(16),Gf=new Float32Array(9),Hf=new Float32Array(4);function rr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=zf[s];if(r===void 0&&(r=new Float32Array(s),zf[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function $t(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Wt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ql(n,e){let t=kf[e];t===void 0&&(t=new Int32Array(e),kf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function cy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function hy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2fv(this.addr,e),Wt(t,e)}}function uy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;n.uniform3fv(this.addr,e),Wt(t,e)}}function dy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4fv(this.addr,e),Wt(t,e)}}function fy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if($t(t,i))return;Hf.set(i),n.uniformMatrix2fv(this.addr,!1,Hf),Wt(t,i)}}function py(n,e){let t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if($t(t,i))return;Gf.set(i),n.uniformMatrix3fv(this.addr,!1,Gf),Wt(t,i)}}function my(n,e){let t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if($t(t,i))return;Vf.set(i),n.uniformMatrix4fv(this.addr,!1,Vf),Wt(t,i)}}function gy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function _y(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2iv(this.addr,e),Wt(t,e)}}function xy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;n.uniform3iv(this.addr,e),Wt(t,e)}}function yy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4iv(this.addr,e),Wt(t,e)}}function vy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Sy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2uiv(this.addr,e),Wt(t,e)}}function My(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;n.uniform3uiv(this.addr,e),Wt(t,e)}}function by(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4uiv(this.addr,e),Wt(t,e)}}function Yl(n){return n.version===0&&(n.compareFunction=Oh,n.needsUpdate=!0),n}function Ey(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Yl(op):r=ap,t.setTexture2D(e||r,s)}function Ay(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||hp,s)}function Ty(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Yl(lp):r=up,t.setTextureCube(e||r,s)}function wy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||cp,s)}function Ry(n){switch(n){case 5126:return cy;case 35664:return hy;case 35665:return uy;case 35666:return dy;case 35674:return fy;case 35675:return py;case 35676:return my;case 5124:case 35670:return gy;case 35667:case 35671:return _y;case 35668:case 35672:return xy;case 35669:case 35673:return yy;case 5125:return vy;case 36294:return Sy;case 36295:return My;case 36296:return by;case 35678:case 36198:case 36298:case 36306:case 35682:return Ey;case 35679:case 36299:case 36307:return Ay;case 35680:case 36300:case 36308:case 36293:return Ty;case 36289:case 36303:case 36311:case 36292:return wy}}function Cy(n,e){n.uniform1fv(this.addr,e)}function Iy(n,e){let t=rr(e,this.size,2);n.uniform2fv(this.addr,t)}function Py(n,e){let t=rr(e,this.size,3);n.uniform3fv(this.addr,t)}function Ly(n,e){let t=rr(e,this.size,4);n.uniform4fv(this.addr,t)}function Ny(n,e){let t=rr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Dy(n,e){let t=rr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Oy(n,e){let t=rr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Uy(n,e){n.uniform1iv(this.addr,e)}function Fy(n,e){n.uniform2iv(this.addr,e)}function By(n,e){n.uniform3iv(this.addr,e)}function zy(n,e){n.uniform4iv(this.addr,e)}function ky(n,e){n.uniform1uiv(this.addr,e)}function Vy(n,e){n.uniform2uiv(this.addr,e)}function Gy(n,e){n.uniform3uiv(this.addr,e)}function Hy(n,e){n.uniform4uiv(this.addr,e)}function $y(n,e,t){let i=this.cache,s=e.length,r=ql(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),Wt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Yl(op):a=ap;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Wy(n,e,t){let i=this.cache,s=e.length,r=ql(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),Wt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||hp,r[a])}function Xy(n,e,t){let i=this.cache,s=e.length,r=ql(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),Wt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Yl(lp):a=up;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function qy(n,e,t){let i=this.cache,s=e.length,r=ql(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),Wt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||cp,r[a])}function Yy(n){switch(n){case 5126:return Cy;case 35664:return Iy;case 35665:return Py;case 35666:return Ly;case 35674:return Ny;case 35675:return Dy;case 35676:return Oy;case 5124:case 35670:return Uy;case 35667:case 35671:return Fy;case 35668:case 35672:return By;case 35669:case 35673:return zy;case 5125:return ky;case 36294:return Vy;case 36295:return Gy;case 36296:return Hy;case 35678:case 36198:case 36298:case 36306:case 35682:return $y;case 35679:case 36299:case 36307:return Wy;case 35680:case 36300:case 36308:case 36293:return Xy;case 36289:case 36303:case 36311:case 36292:return qy}}var Qh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ry(t.type)}},eu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yy(t.type)}},tu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Jh=/(\w+)(\])?(\[|\.)?/g;function $f(n,e){n.seq.push(e),n.map[e.id]=e}function jy(n,e,t){let i=n.name,s=i.length;for(Jh.lastIndex=0;;){let r=Jh.exec(i),a=Jh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){$f(t,c===void 0?new Qh(o,n,e):new eu(o,n,e));break}else{let p=t.map[o];p===void 0&&(p=new tu(o),$f(t,p)),t=p}}}var sr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);jy(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Wf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Zy=37297,Jy=0;function Ky(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Xf=new it;function Qy(n){mt._getMatrix(Xf,mt.workingColorSpace,n);let e=`mat3( ${Xf.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(n)){case Rr:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function qf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Ky(n.getShaderSource(e),o)}else return r}function ev(n,e){let t=Qy(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var tv={[xh]:"Linear",[yh]:"Reinhard",[vh]:"Cineon",[Sh]:"ACESFilmic",[bh]:"AgX",[Eh]:"Neutral",[Mh]:"Custom"};function nv(n,e){let t=tv[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var $l=new q;function iv(){mt.getLuminanceCoefficients($l);let n=$l.x.toFixed(4),e=$l.y.toFixed(4),t=$l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ga).join(`
`)}function rv(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function av(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ga(n){return n!==""}function Yf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function jf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ov=/^[ \t]*#include +<([\w\d./]+)>/gm;function nu(n){return n.replace(ov,lv)}function lv(n,e){let t=ut[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return nu(t)}var cv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zf(n){return n.replace(cv,hv)}function hv(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Jf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var uv={[aa]:"SHADOWMAP_TYPE_PCF",[er]:"SHADOWMAP_TYPE_VSM"};function dv(n){return uv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var fv={[nr]:"ENVMAP_MODE_REFRACTION"};function pv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":fv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var mv={[_h]:"ENVMAP_BLENDING_MULTIPLY",[cf]:"ENVMAP_BLENDING_MIX",[hf]:"ENVMAP_BLENDING_ADD"};function gv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":mv[n.combine]||"ENVMAP_BLENDING_NONE"}function _v(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=dv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=pv(t),p=gv(t),f=sv(t),g=rv(r),x=s.createProgram(),S,_,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ga).join(`
`),S.length>0&&(S+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ga).join(`
`),_.length>0&&(_+=`
`)):(S=[Jf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ga).join(`
`),_=[Jf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ni?"#define TONE_MAPPING":"",t.toneMapping!==ni?ut.tonemapping_pars_fragment:"",t.toneMapping!==ni?nv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,ev("linearToOutputTexel",t.outputColorSpace),iv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ga).join(`
`)),a=nu(a),a=Yf(a,t),a=jf(a,t),o=nu(o),o=Yf(o,t),o=jf(o,t),a=Zf(a),o=Zf(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,S=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,_=["#define varying in",t.glslVersion===Uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let M=m+S+a,C=m+_+o,T=Wf(s,s.VERTEX_SHADER,M),I=Wf(s,s.FRAGMENT_SHADER,C);s.attachShader(x,T),s.attachShader(x,I),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function P(N){if(n.debug.checkShaderErrors){let G=s.getProgramInfoLog(x)||"",$=s.getShaderInfoLog(T)||"",Z=s.getShaderInfoLog(I)||"",k=G.trim(),j=$.trim(),te=Z.trim(),Y=!0,fe=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,T,I);else{let ne=qf(s,T,"vertex"),ae=qf(s,I,"fragment");et("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+k+`
`+ne+`
`+ae)}else k!==""?Ze("WebGLProgram: Program Info Log:",k):(j===""||te==="")&&(fe=!1);fe&&(N.diagnostics={runnable:Y,programLog:k,vertexShader:{log:j,prefix:S},fragmentShader:{log:te,prefix:_}})}s.deleteShader(T),s.deleteShader(I),y=new sr(s,x),E=av(s,x)}let y;this.getUniforms=function(){return y===void 0&&P(this),y};let E;this.getAttributes=function(){return E===void 0&&P(this),E};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=s.getProgramParameter(x,Zy)),z},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Jy++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=I,this}var xv=0,iu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new su(e),t.set(e,i)),i}},su=class{constructor(e){this.id=xv++,this.code=e,this.usedTimes=0}};function yv(n){return n===Hi||n===da||n===fa}function vv(n,e,t,i,s,r){let a=new Xs,o=new iu,l=new Set,c=[],d=new Map,p=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return l.add(y),y===0?"uv":`uv${y}`}function x(y,E,z,N,G,$){let Z=N.fog,k=G.geometry,j=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?N.environment:null,te=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,Y=e.get(y.envMap||j,te),fe=f[y.type],ne=i.precision;y.precision!==null&&(ne=i.getMaxPrecision(y.precision),ne!==y.precision&&Ze("WebGLProgram.getParameters:",y.precision,"not supported, using",ne,"instead."));let ae=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,he=ae!==void 0?ae.length:0,Ie=0;k.morphAttributes.position!==void 0&&(Ie=1),k.morphAttributes.normal!==void 0&&(Ie=2),k.morphAttributes.color!==void 0&&(Ie=3);let Oe,oe,Ee,Re;if(fe){let ue=si[fe];Oe=ue.vertexShader,oe=ue.fragmentShader}else{Oe=y.vertexShader,oe=y.fragmentShader;let ue=o.getVertexShaderStage(y),Ge=o.getFragmentShaderStage(y);o.update(y,ue,Ge),Ee=ue.id,Re=Ge.id}let Ue=n.getRenderTarget(),pe=n.state.buffers.depth.getReversed(),De=G.isInstancedMesh===!0,dt=G.isBatchedMesh===!0,Be=!!y.map,qe=!!y.matcap,Qe=!!Y,le=Qe&&Y.isPMREMTexture===!0,ve=!!y.aoMap,me=!!y.lightMap,Me=!!y.bumpMap&&y.wireframe===!1,se=!!y.normalMap,Ke=!!y.displacementMap,ke=!!y.emissiveMap,st=!!y.metalnessMap,nt=!!y.roughnessMap,xe=y.anisotropy>0,B=y.clearcoat>0,Se=y.diffuseRoughness>0,Ve=y.dispersion>0,rt=y.retroreflectivity>0,_e=y.iridescence>0,Ye=y.sheen>0,Pe=y.transmission>0,U=xe&&!!y.anisotropyMap,u=B&&!!y.clearcoatMap,h=B&&!!y.clearcoatNormalMap,v=B&&!!y.clearcoatRoughnessMap,w=Se&&!!y.diffuseRoughnessMap,b=_e&&!!y.iridescenceMap,O=_e&&!!y.iridescenceThicknessMap,F=Ye&&!!y.sheenColorMap,D=Ye&&!!y.sheenRoughnessMap,L=!!y.specularMap,K=!!y.specularColorMap,A=!!y.specularIntensityMap,V=Pe&&!!y.transmissionMap,H=Pe&&!!y.thicknessMap,ie=!!y.gradientMap,ee=!!y.alphaMap,ce=y.alphaTest>0,ge=!!y.alphaHash,ze=!!y.extensions,de=ni;y.toneMapped&&(Ue===null||Ue.isXRRenderTarget===!0)&&(de=n.toneMapping);let Ae=le?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,Fe={shaderID:fe,shaderType:y.type,shaderName:y.name,vertexShader:Oe,fragmentShader:oe,defines:y.defines,customVertexShaderID:Ee,customFragmentShaderID:Re,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:ne,batching:dt,batchingColor:dt&&G._colorsTexture!==null,instancing:De,instancingColor:De&&G.instanceColor!==null,instancingMorph:De&&G.morphTexture!==null,outputColorSpace:Ue===null?n.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:mt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Be,matcap:qe,envMap:Qe,envMapMode:Qe&&Y.mapping,envMapPMREM:le,envMapMaxLod:le?Ae.length-1:null,envMapSize:le?Ae[0].width:null,aoMap:ve,lightMap:me,bumpMap:Me,normalMap:se,displacementMap:Ke,emissiveMap:ke,normalMapObjectSpace:se&&y.normalMapType===ff,normalMapTangentSpace:se&&y.normalMapType===Gl,packedNormalMap:se&&y.normalMapType===Gl&&yv(y.normalMap.format),metalnessMap:st,roughnessMap:nt,anisotropy:xe,anisotropyMap:U,clearcoat:B,clearcoatMap:u,clearcoatNormalMap:h,clearcoatRoughnessMap:v,diffuseRoughness:Se,diffuseRoughnessMap:w,dispersion:Ve,retroreflection:rt,iridescence:_e,iridescenceMap:b,iridescenceThicknessMap:O,sheen:Ye,sheenColorMap:F,sheenRoughnessMap:D,specularMap:L,specularColorMap:K,specularIntensityMap:A,transmission:Pe,transmissionMap:V,thicknessMap:H,gradientMap:ie,opaque:y.transparent===!1&&y.blending===tr&&y.alphaToCoverage===!1,alphaMap:ee,alphaTest:ce,alphaHash:ge,combine:y.combine,mapUv:Be&&g(y.map.channel),aoMapUv:ve&&g(y.aoMap.channel),lightMapUv:me&&g(y.lightMap.channel),bumpMapUv:Me&&g(y.bumpMap.channel),normalMapUv:se&&g(y.normalMap.channel),displacementMapUv:Ke&&g(y.displacementMap.channel),emissiveMapUv:ke&&g(y.emissiveMap.channel),metalnessMapUv:st&&g(y.metalnessMap.channel),roughnessMapUv:nt&&g(y.roughnessMap.channel),anisotropyMapUv:U&&g(y.anisotropyMap.channel),clearcoatMapUv:u&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:h&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:v&&g(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:w&&g(y.diffuseRoughnessMap.channel),iridescenceMapUv:b&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:O&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:F&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:D&&g(y.sheenRoughnessMap.channel),specularMapUv:L&&g(y.specularMap.channel),specularColorMapUv:K&&g(y.specularColorMap.channel),specularIntensityMapUv:A&&g(y.specularIntensityMap.channel),transmissionMapUv:V&&g(y.transmissionMap.channel),thicknessMapUv:H&&g(y.thicknessMap.channel),alphaMapUv:ee&&g(y.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(se||xe),vertexNormals:!!k.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!k.attributes.uv&&(Be||ee),fog:!!Z,useFog:y.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||k.attributes.normal===void 0&&se===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:pe,skinning:G.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:Ie,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:$.filter(ue=>ue.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&z.length>0,shadowMapType:n.shadowMap.type,toneMapping:de,decodeVideoTexture:Be&&y.map.isVideoTexture===!0&&mt.getTransfer(y.map.colorSpace)===bt,decodeVideoTextureEmissive:ke&&y.emissiveMap.isVideoTexture===!0&&mt.getTransfer(y.emissiveMap.colorSpace)===bt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Un,flipSided:y.side===mn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ze&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&y.extensions.multiDraw===!0||dt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Fe.vertexUv1s=l.has(1),Fe.vertexUv2s=l.has(2),Fe.vertexUv3s=l.has(3),l.clear(),Fe}function S(y){let E=[];if(y.shaderID?E.push(y.shaderID):(E.push(y.customVertexShaderID),E.push(y.customFragmentShaderID)),y.defines!==void 0)for(let z in y.defines)E.push(z),E.push(y.defines[z]);return y.isRawShaderMaterial===!1&&(_(E,y),m(E,y),E.push(n.outputColorSpace)),E.push(y.customProgramCacheKey),E.join()}function _(y,E){y.push(E.precision),y.push(E.outputColorSpace),y.push(E.envMapMode),y.push(E.envMapPMREM),y.push(E.envMapMaxLod),y.push(E.envMapSize),y.push(E.mapUv),y.push(E.alphaMapUv),y.push(E.lightMapUv),y.push(E.aoMapUv),y.push(E.bumpMapUv),y.push(E.normalMapUv),y.push(E.displacementMapUv),y.push(E.emissiveMapUv),y.push(E.metalnessMapUv),y.push(E.roughnessMapUv),y.push(E.anisotropyMapUv),y.push(E.clearcoatMapUv),y.push(E.clearcoatNormalMapUv),y.push(E.clearcoatRoughnessMapUv),y.push(E.diffuseRoughnessMapUv),y.push(E.iridescenceMapUv),y.push(E.iridescenceThicknessMapUv),y.push(E.sheenColorMapUv),y.push(E.sheenRoughnessMapUv),y.push(E.specularMapUv),y.push(E.specularColorMapUv),y.push(E.specularIntensityMapUv),y.push(E.transmissionMapUv),y.push(E.thicknessMapUv),y.push(E.combine),y.push(E.fogExp2),y.push(E.sizeAttenuation),y.push(E.morphTargetsCount),y.push(E.numSunLights),y.push(E.numDirLights),y.push(E.numPointLights),y.push(E.numSpotLights),y.push(E.numSpotLightMaps),y.push(E.numHemiLights),y.push(E.numRectAreaLights),y.push(E.numSunLightShadows),y.push(E.numDirLightShadows),y.push(E.numPointLightShadows),y.push(E.numSpotLightShadows),y.push(E.numSpotLightShadowsWithMaps),y.push(E.numLightProbes),y.push(E.numLightProbeGrids),y.push(E.shadowMapType),y.push(E.toneMapping),y.push(E.numClippingPlanes),y.push(E.numClipIntersection),y.push(E.depthPacking)}function m(y,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function M(y){let E=f[y.type],z;if(E){let N=si[E];z=Lf.clone(N.uniforms)}else z=y.uniforms;return z}function C(y,E){let z=d.get(E);return z!==void 0?++z.usedTimes:(z=new _v(n,E,y,s),c.push(z),d.set(E,z)),z}function T(y){if(--y.usedTimes===0){let E=c.indexOf(y);c[E]=c[c.length-1],c.pop(),d.delete(y.cacheKey),y.destroy()}}function I(y){o.remove(y)}function P(){o.dispose()}return{getParameters:x,getProgramCacheKey:S,getUniforms:M,acquireProgram:C,releaseProgram:T,releaseShaderCache:I,programs:c,dispose:P}}function Sv(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Mv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Kf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Qf(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f){let g=0;return f.isInstancedMesh&&(g+=2),f.isSkinnedMesh&&(g+=1),g}function o(f,g,x,S,_,m){let M=n[e];return M===void 0?(M={id:f.id,object:f,geometry:g,material:x,materialVariant:a(f),groupOrder:S,renderOrder:f.renderOrder,z:_,group:m},n[e]=M):(M.id=f.id,M.object=f,M.geometry=g,M.material=x,M.materialVariant=a(f),M.groupOrder=S,M.renderOrder=f.renderOrder,M.z=_,M.group=m),e++,M}function l(f,g,x,S,_,m,M){M.reversedDepth===!0&&(_=-_);let C=o(f,g,x,S,_,m);x.transmission>0?i.push(C):x.transparent===!0?s.push(C):t.push(C)}function c(f,g,x,S,_,m){let M=o(f,g,x,S,_,m);x.transmission>0?i.unshift(M):x.transparent===!0?s.unshift(M):t.unshift(M)}function d(f,g){t.length>1&&t.sort(f||Mv),i.length>1&&i.sort(g||Kf),s.length>1&&s.sort(g||Kf)}function p(){for(let f=e,g=n.length;f<g;f++){let x=n[f];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:p,sort:d}}function bv(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Qf,n.set(i,[a])):s>=r.length?(a=new Qf,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Ev(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new q,color:new ht};break;case"SpotLight":t={position:new q,direction:new q,color:new ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new ht,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new ht,groundColor:new ht};break;case"RectAreaLight":t={color:new ht,position:new q,halfWidth:new q,halfHeight:new q};break}return n[e.id]=t,t}}}function Av(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Tv=0;function wv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Rv(n){let e=new Ev,t=Av(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new q);let s=new q,r=new Et,a=new Et;function o(c){let d=0,p=0,f=0;for(let $=0;$<9;$++)i.probe[$].set(0,0,0);let g=0,x=0,S=0,_=0,m=0,M=0,C=0,T=0,I=0,P=0,y=0,E=0,z=0,N=0;c.sort(wv);for(let $=0,Z=c.length;$<Z;$++){let k=c[$],j=k.color,te=k.intensity,Y=k.distance,fe=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Hi?fe=k.shadow.map.texture:fe=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)d+=j.r*te,p+=j.g*te,f+=j.b*te;else if(k.isLightProbe){for(let ne=0;ne<9;ne++)i.probe[ne].addScaledVector(k.sh.coefficients[ne],te);N++}else if(k.isSunLight){let ne=e.get(k);if(ne.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let ae=k.shadow,he=t.get(k);he.shadowIntensity=ae.intensity,he.shadowBias=ae.bias,he.shadowNormalBias=ae.normalBias,he.shadowRadius=ae.radius,he.shadowMapSize.copy(ae.mapSize).multiply(ae.getFrameExtents()),i.sunShadow[x]=he,i.sunShadowMap[x]=fe;let Ie=ae.getViewportCount();for(let Oe=0;Oe<Ie;Oe++)i.sunShadowMatrix[S+Oe]=ae.getMatrix(Oe),i.sunShadowCascade[S+Oe]=ae._cascadeData[Oe];S+=Ie,x++}i.sun[g]=ne,g++}else if(k.isDirectionalLight){let ne=e.get(k);if(ne.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let ae=k.shadow,he=t.get(k);he.shadowIntensity=ae.intensity,he.shadowBias=ae.bias,he.shadowNormalBias=ae.normalBias,he.shadowRadius=ae.radius,he.shadowMapSize=ae.mapSize,i.directionalShadow[_]=he,i.directionalShadowMap[_]=fe,i.directionalShadowMatrix[_]=k.shadow.matrix,I++}i.directional[_]=ne,_++}else if(k.isSpotLight){let ne=e.get(k);ne.position.setFromMatrixPosition(k.matrixWorld),ne.color.copy(j).multiplyScalar(te),ne.distance=Y,ne.coneCos=Math.cos(k.angle),ne.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),ne.decay=k.decay,i.spot[M]=ne;let ae=k.shadow;if(k.map&&(i.spotLightMap[E]=k.map,E++,ae.updateMatrices(k),k.castShadow&&z++),i.spotLightMatrix[M]=ae.matrix,k.castShadow){let he=t.get(k);he.shadowIntensity=ae.intensity,he.shadowBias=ae.bias,he.shadowNormalBias=ae.normalBias,he.shadowRadius=ae.radius,he.shadowMapSize=ae.mapSize,i.spotShadow[M]=he,i.spotShadowMap[M]=fe,y++}M++}else if(k.isRectAreaLight){let ne=e.get(k);ne.color.copy(j).multiplyScalar(te),ne.halfWidth.set(k.width*.5,0,0),ne.halfHeight.set(0,k.height*.5,0),i.rectArea[C]=ne,C++}else if(k.isPointLight){let ne=e.get(k);if(ne.color.copy(k.color).multiplyScalar(k.intensity),ne.distance=k.distance,ne.decay=k.decay,k.castShadow){let ae=k.shadow,he=t.get(k);he.shadowIntensity=ae.intensity,he.shadowBias=ae.bias,he.shadowNormalBias=ae.normalBias,he.shadowRadius=ae.radius,he.shadowMapSize=ae.mapSize,he.shadowCameraNear=ae.camera.near,he.shadowCameraFar=ae.camera.far,i.pointShadow[m]=he,i.pointShadowMap[m]=fe,i.pointShadowMatrix[m]=k.shadow.matrix,P++}i.point[m]=ne,m++}else if(k.isHemisphereLight){let ne=e.get(k);ne.skyColor.copy(k.color).multiplyScalar(te),ne.groundColor.copy(k.groundColor).multiplyScalar(te),i.hemi[T]=ne,T++}}C>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Le.LTC_FLOAT_1,i.rectAreaLTC2=Le.LTC_FLOAT_2):(i.rectAreaLTC1=Le.LTC_HALF_1,i.rectAreaLTC2=Le.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=p,i.ambient[2]=f;let G=i.hash;(G.sunLength!==g||G.directionalLength!==_||G.pointLength!==m||G.spotLength!==M||G.rectAreaLength!==C||G.hemiLength!==T||G.numSunShadows!==x||G.numDirectionalShadows!==I||G.numPointShadows!==P||G.numSpotShadows!==y||G.numSpotMaps!==E||G.numLightProbes!==N)&&(i.sun.length=g,i.directional.length=_,i.spot.length=M,i.rectArea.length=C,i.point.length=m,i.hemi.length=T,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=I,i.directionalShadowMap.length=I,i.directionalShadowMatrix.length=I,i.pointShadow.length=P,i.pointShadowMap.length=P,i.pointShadowMatrix.length=P,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+E-z,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=z,i.numLightProbes=N,G.sunLength=g,G.directionalLength=_,G.pointLength=m,G.spotLength=M,G.rectAreaLength=C,G.hemiLength=T,G.numSunShadows=x,G.numDirectionalShadows=I,G.numPointShadows=P,G.numSpotShadows=y,G.numSpotMaps=E,G.numLightProbes=N,i.version=Tv++)}function l(c,d){let p=0,f=0,g=0,x=0,S=0,_=0,m=d.matrixWorldInverse;for(let M=0,C=c.length;M<C;M++){let T=c[M];if(T.isSunLight){let I=i.sun[p];I.direction.setFromMatrixPosition(T.matrixWorld),I.direction.transformDirection(m),p++}else if(T.isDirectionalLight){let I=i.directional[f];I.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(m),f++}else if(T.isSpotLight){let I=i.spot[x];I.position.setFromMatrixPosition(T.matrixWorld),I.position.applyMatrix4(m),I.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(m),x++}else if(T.isRectAreaLight){let I=i.rectArea[S];I.position.setFromMatrixPosition(T.matrixWorld),I.position.applyMatrix4(m),a.identity(),r.copy(T.matrixWorld),r.premultiply(m),a.extractRotation(r),I.halfWidth.set(T.width*.5,0,0),I.halfHeight.set(0,T.height*.5,0),I.halfWidth.applyMatrix4(a),I.halfHeight.applyMatrix4(a),S++}else if(T.isPointLight){let I=i.point[g];I.position.setFromMatrixPosition(T.matrixWorld),I.position.applyMatrix4(m),g++}else if(T.isHemisphereLight){let I=i.hemi[_];I.direction.setFromMatrixPosition(T.matrixWorld),I.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:i}}function ep(n){let e=new Rv(n),t=[],i=[],s=[];function r(p){d.camera=p,t.length=0,i.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):t.push(p)}function o(p){i.push(p)}function l(){e.setup(t),s.sort((p,f)=>p.priority-f.priority||p.id-f.id)}function c(p){e.setupView(t,p)}let d={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Cv(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new ep(n),e.set(s,[o])):r>=a.length?(o=new ep(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Iv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Pv=`uniform sampler2D shadow_pass;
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
}`,Lv=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],Nv=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],tp=new Et,ma=new q,Kh=new q;function Dv(n,e,t){let i=new Oi,s=new ye,r=new ye,a=new Pt,o=new Go,l=new Ho,c={},d=t.maxTextureSize,p={[Gi]:mn,[mn]:Gi,[Un]:Un},f=new ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:Iv,fragmentShader:Pv}),g=f.clone();g.defines.HORIZONTAL_PASS=1;let x=new pn;x.setAttribute("position",new Qn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new On(x,f),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=aa;let m=this.type;this.render=function(P,y,E){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||P.length===0)return;this.type===Hd&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=aa);let z=n.getRenderTarget(),N=n.getActiveCubeFace(),G=n.getActiveMipmapLevel(),$=n.state;$.setBlending(ls),$.buffers.depth.getReversed()===!0?$.buffers.color.setClear(0,0,0,0):$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);let Z=m!==this.type;Z&&y.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(j=>j.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,j=P.length;k<j;k++){let te=P[k],Y=te.shadow;if(Y===void 0){Ze("WebGLShadowMap:",te,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let fe=Y.getFrameExtents();s.multiply(fe),r.copy(Y.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/fe.x),s.x=r.x*fe.x,Y.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/fe.y),s.y=r.y*fe.y,Y.mapSize.y=r.y));let ne=n.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=ne,Y.map===null||Z===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===er){if(te.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new In(s.x,s.y,{format:Hi,type:Xn,minFilter:fn,magFilter:fn,generateMipmaps:!1}),Y.map.texture.name=te.name+".shadowMap",Y.map.depthTexture=new yi(s.x,s.y,Wn),Y.map.depthTexture.name=te.name+".shadowMapDepth",Y.map.depthTexture.format=gi,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=jt,Y.map.depthTexture.magFilter=jt}else te.isPointLight?(Y.map=new _a(s.x),Y.map.depthTexture=new Fr(s.x,$n)):(Y.map=new In(s.x,s.y),Y.map.depthTexture=new yi(s.x,s.y,$n)),Y.map.depthTexture.name=te.name+".shadowMap",Y.map.depthTexture.format=gi,this.type===aa?(Y.map.depthTexture.compareFunction=ne?Dh:Nh,Y.map.depthTexture.minFilter=fn,Y.map.depthTexture.magFilter=fn):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=jt,Y.map.depthTexture.magFilter=jt);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==s.x||Y.map.height!==s.y)&&Y.map.setSize(s.x,s.y);let ae=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();te.isPointLight!==!0&&Y.updateMatrices(te,E);let he=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:E.layers;for(let Ie=0;Ie<ae;Ie++){let Oe=Y.getCamera(Ie);if(te.isPointLight){let oe=Y.camera,Ee=Y.matrix,Re=te.distance||oe.far;Re!==oe.far&&(oe.far=Re,oe.updateProjectionMatrix()),ma.setFromMatrixPosition(te.matrixWorld),oe.position.copy(ma),Kh.copy(oe.position),Kh.add(Lv[Ie]),oe.up.copy(Nv[Ie]),oe.lookAt(Kh),oe.updateMatrixWorld(),Ee.makeTranslation(-ma.x,-ma.y,-ma.z),tp.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(tp,oe.coordinateSystem,oe.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)n.setRenderTarget(Y.map,Ie),n.clear();else{Ie===0&&(n.setRenderTarget(Y.map),n.clear());let oe=Y.getViewport(Ie);a.set(r.x*oe.x,r.y*oe.y,r.x*oe.z,r.y*oe.w),$.viewport(a)}i=Y.getFrustum(Ie),T(y,E,Oe,te,he,this.type)}Y.isPointLightShadow!==!0&&this.type===er&&M(Y,E),Y.needsUpdate=!1}m=this.type,_.needsUpdate=!1,n.setRenderTarget(z,N,G)};function M(P,y){let E=e.update(S);f.defines.VSM_SAMPLES!==P.blurSamples&&(f.defines.VSM_SAMPLES=P.blurSamples,g.defines.VSM_SAMPLES=P.blurSamples,f.needsUpdate=!0,g.needsUpdate=!0),P.mapPass===null?P.mapPass=new In(s.x,s.y,{format:Hi,type:Xn}):(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)&&P.mapPass.setSize(P.map.width,P.map.height),f.uniforms.shadow_pass.value=P.map.depthTexture,f.uniforms.resolution.value.set(P.map.width,P.map.height),f.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(y,null,E,f,S,null),g.uniforms.shadow_pass.value=P.mapPass.texture,g.uniforms.resolution.value.set(P.map.width,P.map.height),g.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(y,null,E,g,S,null)}function C(P,y,E,z){let N=null,G=E.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(G!==void 0)N=G;else if(N=E.isPointLight===!0?l:o,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let $=N.uuid,Z=y.uuid,k=c[$];k===void 0&&(k={},c[$]=k);let j=k[Z];j===void 0&&(j=N.clone(),k[Z]=j,y.addEventListener("dispose",I)),N=j}if(N.visible=y.visible,N.wireframe=y.wireframe,z===er?N.side=y.shadowSide!==null?y.shadowSide:y.side:N.side=y.shadowSide!==null?y.shadowSide:p[y.side],N.alphaMap=y.alphaMap,N.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,N.map=y.map,N.clipShadows=y.clipShadows,N.clippingPlanes=y.clippingPlanes,N.clipIntersection=y.clipIntersection,N.displacementMap=y.displacementMap,N.displacementScale=y.displacementScale,N.displacementBias=y.displacementBias,N.wireframeLinewidth=y.wireframeLinewidth,N.linewidth=y.linewidth,E.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let $=n.properties.get(N);$.light=E}return N}function T(P,y,E,z,N,G){if(P.visible===!1)return;if(P.layers.test(N)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&G===er)&&(!P.frustumCulled||P.intersectsFrustum(i))){P.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,P.matrixWorld);let k=e.update(P),j=P.material;if(Array.isArray(j)){let te=k.groups;for(let Y=0,fe=te.length;Y<fe;Y++){let ne=te[Y],ae=j[ne.materialIndex];if(ae&&ae.visible){let he=C(P,ae,z,G);P.onBeforeShadow(n,P,y,E,k,he,ne),n.renderBufferDirect(E,null,k,he,P,ne),P.onAfterShadow(n,P,y,E,k,he,ne)}}}else if(j.visible){let te=C(P,j,z,G);P.onBeforeShadow(n,P,y,E,k,te,null),n.renderBufferDirect(E,null,k,te,P,null),P.onAfterShadow(n,P,y,E,k,te,null)}}let Z=P.children;for(let k=0,j=Z.length;k<j;k++)T(Z[k],y,E,z,N,G)}function I(P){P.target.removeEventListener("dispose",I);for(let E in c){let z=c[E],N=P.target.uuid;N in z&&(z[N].dispose(),delete z[N])}}}function Ov(n,e){function t(){let A=!1,V=new Pt,H=null,ie=new Pt(0,0,0,0);return{setMask:function(ee){H!==ee&&!A&&(n.colorMask(ee,ee,ee,ee),H=ee)},setLocked:function(ee){A=ee},setClear:function(ee,ce,ge,ze,de){de===!0&&(ee*=ze,ce*=ze,ge*=ze),V.set(ee,ce,ge,ze),ie.equals(V)===!1&&(n.clearColor(ee,ce,ge,ze),ie.copy(V))},reset:function(){A=!1,H=null,ie.set(-1,0,0,0)}}}function i(){let A=!1,V=!1,H=null,ie=null,ee=null;return{setReversed:function(ce){if(V!==ce){let ge=e.get("EXT_clip_control");ce?ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.ZERO_TO_ONE_EXT):ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.NEGATIVE_ONE_TO_ONE_EXT),V=ce;let ze=ee;ee=null,this.setClear(ze)}},getReversed:function(){return V},setTest:function(ce){ce?pe(n.DEPTH_TEST):De(n.DEPTH_TEST)},setMask:function(ce){H!==ce&&!A&&(n.depthMask(ce),H=ce)},setFunc:function(ce){if(V&&(ce=Ef[ce]),ie!==ce){switch(ce){case xo:n.depthFunc(n.NEVER);break;case yo:n.depthFunc(n.ALWAYS);break;case vo:n.depthFunc(n.LESS);break;case Vs:n.depthFunc(n.LEQUAL);break;case So:n.depthFunc(n.EQUAL);break;case Mo:n.depthFunc(n.GEQUAL);break;case bo:n.depthFunc(n.GREATER);break;case Eo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ie=ce}},setLocked:function(ce){A=ce},setClear:function(ce){ee!==ce&&(ee=ce,V&&(ce=1-ce),n.clearDepth(ce))},reset:function(){A=!1,H=null,ie=null,ee=null,V=!1}}}function s(){let A=!1,V=null,H=null,ie=null,ee=null,ce=null,ge=null,ze=null,de=null;return{setTest:function(Ae){A||(Ae?pe(n.STENCIL_TEST):De(n.STENCIL_TEST))},setMask:function(Ae){V!==Ae&&!A&&(n.stencilMask(Ae),V=Ae)},setFunc:function(Ae,Fe,ue){(H!==Ae||ie!==Fe||ee!==ue)&&(n.stencilFunc(Ae,Fe,ue),H=Ae,ie=Fe,ee=ue)},setOp:function(Ae,Fe,ue){(ce!==Ae||ge!==Fe||ze!==ue)&&(n.stencilOp(Ae,Fe,ue),ce=Ae,ge=Fe,ze=ue)},setLocked:function(Ae){A=Ae},setClear:function(Ae){de!==Ae&&(n.clearStencil(Ae),de=Ae)},reset:function(){A=!1,V=null,H=null,ie=null,ee=null,ce=null,ge=null,ze=null,de=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,d={},p={},f={},g=new WeakMap,x=[],S=null,_=!1,m=null,M=null,C=null,T=null,I=null,P=null,y=null,E=new ht(0,0,0),z=0,N=!1,G=null,$=null,Z=null,k=null,j=null,te=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,fe=0,ne=n.getParameter(n.VERSION);ne.indexOf("WebGL")!==-1?(fe=parseFloat(/^WebGL (\d)/.exec(ne)[1]),Y=fe>=1):ne.indexOf("OpenGL ES")!==-1&&(fe=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),Y=fe>=2);let ae=null,he={},Ie=n.getParameter(n.SCISSOR_BOX),Oe=n.getParameter(n.VIEWPORT),oe=new Pt().fromArray(Ie),Ee=new Pt().fromArray(Oe);function Re(A,V,H,ie){let ee=new Uint8Array(4),ce=n.createTexture();n.bindTexture(A,ce),n.texParameteri(A,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(A,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ge=0;ge<H;ge++)A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY?n.texImage3D(V,0,n.RGBA,1,1,ie,0,n.RGBA,n.UNSIGNED_BYTE,ee):n.texImage2D(V+ge,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ee);return ce}let Ue={};Ue[n.TEXTURE_2D]=Re(n.TEXTURE_2D,n.TEXTURE_2D,1),Ue[n.TEXTURE_CUBE_MAP]=Re(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ue[n.TEXTURE_2D_ARRAY]=Re(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ue[n.TEXTURE_3D]=Re(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pe(n.DEPTH_TEST),a.setFunc(Vs),Me(!1),se(uh),pe(n.CULL_FACE),ve(ls);function pe(A){d[A]!==!0&&(n.enable(A),d[A]=!0)}function De(A){d[A]!==!1&&(n.disable(A),d[A]=!1)}function dt(A,V){return f[A]!==V?(n.bindFramebuffer(A,V),f[A]=V,A===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=V),A===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=V),!0):!1}function Be(A,V){let H=x,ie=!1;if(A){H=g.get(V),H===void 0&&(H=[],g.set(V,H));let ee=A.textures;if(H.length!==ee.length||H[0]!==n.COLOR_ATTACHMENT0){for(let ce=0,ge=ee.length;ce<ge;ce++)H[ce]=n.COLOR_ATTACHMENT0+ce;H.length=ee.length,ie=!0}}else H[0]!==n.BACK&&(H[0]=n.BACK,ie=!0);ie&&n.drawBuffers(H)}function qe(A){return S!==A?(n.useProgram(A),S=A,!0):!1}let Qe={[cs]:n.FUNC_ADD,[Wd]:n.FUNC_SUBTRACT,[Xd]:n.FUNC_REVERSE_SUBTRACT};Qe[qd]=n.MIN,Qe[Yd]=n.MAX;let le={[jd]:n.ZERO,[Zd]:n.ONE,[Jd]:n.SRC_COLOR,[mh]:n.SRC_ALPHA,[sf]:n.SRC_ALPHA_SATURATE,[tf]:n.DST_COLOR,[Qd]:n.DST_ALPHA,[Kd]:n.ONE_MINUS_SRC_COLOR,[gh]:n.ONE_MINUS_SRC_ALPHA,[nf]:n.ONE_MINUS_DST_COLOR,[ef]:n.ONE_MINUS_DST_ALPHA,[rf]:n.CONSTANT_COLOR,[af]:n.ONE_MINUS_CONSTANT_COLOR,[of]:n.CONSTANT_ALPHA,[lf]:n.ONE_MINUS_CONSTANT_ALPHA};function ve(A,V,H,ie,ee,ce,ge,ze,de,Ae){if(A===ls){_===!0&&(De(n.BLEND),_=!1);return}if(_===!1&&(pe(n.BLEND),_=!0),A!==$d){if(A!==m||Ae!==N){if((M!==cs||I!==cs)&&(n.blendEquation(n.FUNC_ADD),M=cs,I=cs),Ae)switch(A){case tr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case dh:n.blendFunc(n.ONE,n.ONE);break;case fh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ph:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:et("WebGLState: Invalid blending: ",A);break}else switch(A){case tr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case dh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case fh:et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ph:et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:et("WebGLState: Invalid blending: ",A);break}C=null,T=null,P=null,y=null,E.set(0,0,0),z=0,m=A,N=Ae}return}ee=ee||V,ce=ce||H,ge=ge||ie,(V!==M||ee!==I)&&(n.blendEquationSeparate(Qe[V],Qe[ee]),M=V,I=ee),(H!==C||ie!==T||ce!==P||ge!==y)&&(n.blendFuncSeparate(le[H],le[ie],le[ce],le[ge]),C=H,T=ie,P=ce,y=ge),(ze.equals(E)===!1||de!==z)&&(n.blendColor(ze.r,ze.g,ze.b,de),E.copy(ze),z=de),m=A,N=!1}function me(A,V){A.side===Un?De(n.CULL_FACE):pe(n.CULL_FACE);let H=A.side===mn;V&&(H=!H),Me(H),A.blending===tr&&A.transparent===!1?ve(ls):ve(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),a.setFunc(A.depthFunc),a.setTest(A.depthTest),a.setMask(A.depthWrite),r.setMask(A.colorWrite);let ie=A.stencilWrite;o.setTest(ie),ie&&(o.setMask(A.stencilWriteMask),o.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),o.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),ke(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?pe(n.SAMPLE_ALPHA_TO_COVERAGE):De(n.SAMPLE_ALPHA_TO_COVERAGE)}function Me(A){G!==A&&(A?n.frontFace(n.CW):n.frontFace(n.CCW),G=A)}function se(A){A!==Vd?(pe(n.CULL_FACE),A!==$&&(A===uh?n.cullFace(n.BACK):A===Gd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):De(n.CULL_FACE),$=A}function Ke(A){A!==Z&&(Y&&n.lineWidth(A),Z=A)}function ke(A,V,H){A?(pe(n.POLYGON_OFFSET_FILL),(k!==V||j!==H)&&(k=V,j=H,a.getReversed()&&(V=-V,H=-H),n.polygonOffset(V,H))):De(n.POLYGON_OFFSET_FILL)}function st(A){A?pe(n.SCISSOR_TEST):De(n.SCISSOR_TEST)}function nt(A){A===void 0&&(A=n.TEXTURE0+te-1),ae!==A&&(n.activeTexture(A),ae=A)}function xe(A,V,H){H===void 0&&(ae===null?H=n.TEXTURE0+te-1:H=ae);let ie=he[H];ie===void 0&&(ie={type:void 0,texture:void 0},he[H]=ie),(ie.type!==A||ie.texture!==V)&&(ae!==H&&(n.activeTexture(H),ae=H),n.bindTexture(A,V||Ue[A]),ie.type=A,ie.texture=V)}function B(){let A=he[ae];A!==void 0&&A.type!==void 0&&(n.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function Se(){try{n.compressedTexImage2D(...arguments)}catch(A){et("WebGLState:",A)}}function Ve(){try{n.compressedTexImage3D(...arguments)}catch(A){et("WebGLState:",A)}}function rt(){try{n.texSubImage2D(...arguments)}catch(A){et("WebGLState:",A)}}function _e(){try{n.texSubImage3D(...arguments)}catch(A){et("WebGLState:",A)}}function Ye(){try{n.compressedTexSubImage2D(...arguments)}catch(A){et("WebGLState:",A)}}function Pe(){try{n.compressedTexSubImage3D(...arguments)}catch(A){et("WebGLState:",A)}}function U(){try{n.texStorage2D(...arguments)}catch(A){et("WebGLState:",A)}}function u(){try{n.texStorage3D(...arguments)}catch(A){et("WebGLState:",A)}}function h(){try{n.texImage2D(...arguments)}catch(A){et("WebGLState:",A)}}function v(){try{n.texImage3D(...arguments)}catch(A){et("WebGLState:",A)}}function w(A){return p[A]!==void 0?p[A]:n.getParameter(A)}function b(A,V){p[A]!==V&&(n.pixelStorei(A,V),p[A]=V)}function O(A){oe.equals(A)===!1&&(n.scissor(A.x,A.y,A.z,A.w),oe.copy(A))}function F(A){Ee.equals(A)===!1&&(n.viewport(A.x,A.y,A.z,A.w),Ee.copy(A))}function D(A,V){let H=c.get(V);H===void 0&&(H=new WeakMap,c.set(V,H));let ie=H.get(A);ie===void 0&&(ie=n.getUniformBlockIndex(V,A.name),n.uniformBlockBinding(V,ie,ie),H.set(A,ie))}function L(A,V,H){let ee=c.get(V).get(A);l[ee]!==H&&(n.bindBufferBase(n.UNIFORM_BUFFER,ee,H),l[ee]=H)}function K(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},p={},ae=null,he={},f={},l={},g=new WeakMap,x=[],S=null,_=!1,m=null,M=null,C=null,T=null,I=null,P=null,y=null,E=new ht(0,0,0),z=0,N=!1,G=null,$=null,Z=null,k=null,j=null,oe.set(0,0,n.canvas.width,n.canvas.height),Ee.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pe,disable:De,bindFramebuffer:dt,drawBuffers:Be,useProgram:qe,setBlending:ve,setMaterial:me,setFlipSided:Me,setCullFace:se,setLineWidth:Ke,setPolygonOffset:ke,setScissorTest:st,activeTexture:nt,bindTexture:xe,unbindTexture:B,compressedTexImage2D:Se,compressedTexImage3D:Ve,texImage2D:h,texImage3D:v,pixelStorei:b,getParameter:w,updateUBOMapping:D,uniformBlockBinding:L,texStorage2D:U,texStorage3D:u,texSubImage2D:rt,texSubImage3D:_e,compressedTexSubImage2D:Ye,compressedTexSubImage3D:Pe,scissor:O,viewport:F,reset:K}}function Uv(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ye,d=new WeakMap,p=new Set,f,g=new WeakMap,x=new Set,S=new FinalizationRegistry(u=>x.delete(u)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(u,h){return _?new OffscreenCanvas(u,h):Cr("canvas")}function M(u,h,v){let w=1,b=U(u);if((b.width>v||b.height>v)&&(w=v/Math.max(b.width,b.height)),w<1)if(typeof HTMLImageElement<"u"&&u instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&u instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&u instanceof ImageBitmap||typeof VideoFrame<"u"&&u instanceof VideoFrame){let O=Math.floor(w*b.width),F=Math.floor(w*b.height);f===void 0&&(f=m(O,F));let D=h?m(O,F):f;return D.width=O,D.height=F,D.getContext("2d").drawImage(u,0,0,O,F),Ze("WebGLRenderer: Texture has been resized from ("+b.width+"x"+b.height+") to ("+O+"x"+F+")."),D}else return"data"in u&&Ze("WebGLRenderer: Image in DataTexture is too big ("+b.width+"x"+b.height+")."),u;return u}function C(u){return u.generateMipmaps}function T(u){n.generateMipmap(u)}function I(u){return u.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:u.isWebGL3DRenderTarget?n.TEXTURE_3D:u.isWebGLArrayRenderTarget||u.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function P(u,h,v,w,b,O=!1){if(u!==null){if(n[u]!==void 0)return n[u];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+u+"'")}let F;w&&(F=e.get("EXT_texture_norm16"),F||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let D=h;if(h===n.RED&&(v===n.FLOAT&&(D=n.R32F),v===n.HALF_FLOAT&&(D=n.R16F),v===n.UNSIGNED_BYTE&&(D=n.R8),v===n.UNSIGNED_SHORT&&F&&(D=F.R16_EXT),v===n.SHORT&&F&&(D=F.R16_SNORM_EXT)),h===n.RED_INTEGER&&(v===n.UNSIGNED_BYTE&&(D=n.R8UI),v===n.UNSIGNED_SHORT&&(D=n.R16UI),v===n.UNSIGNED_INT&&(D=n.R32UI),v===n.BYTE&&(D=n.R8I),v===n.SHORT&&(D=n.R16I),v===n.INT&&(D=n.R32I)),h===n.RG&&(v===n.FLOAT&&(D=n.RG32F),v===n.HALF_FLOAT&&(D=n.RG16F),v===n.UNSIGNED_BYTE&&(D=n.RG8),v===n.UNSIGNED_SHORT&&F&&(D=F.RG16_EXT),v===n.SHORT&&F&&(D=F.RG16_SNORM_EXT)),h===n.RG_INTEGER&&(v===n.UNSIGNED_BYTE&&(D=n.RG8UI),v===n.UNSIGNED_SHORT&&(D=n.RG16UI),v===n.UNSIGNED_INT&&(D=n.RG32UI),v===n.BYTE&&(D=n.RG8I),v===n.SHORT&&(D=n.RG16I),v===n.INT&&(D=n.RG32I)),h===n.RGB_INTEGER&&(v===n.UNSIGNED_BYTE&&(D=n.RGB8UI),v===n.UNSIGNED_SHORT&&(D=n.RGB16UI),v===n.UNSIGNED_INT&&(D=n.RGB32UI),v===n.BYTE&&(D=n.RGB8I),v===n.SHORT&&(D=n.RGB16I),v===n.INT&&(D=n.RGB32I)),h===n.RGBA_INTEGER&&(v===n.UNSIGNED_BYTE&&(D=n.RGBA8UI),v===n.UNSIGNED_SHORT&&(D=n.RGBA16UI),v===n.UNSIGNED_INT&&(D=n.RGBA32UI),v===n.BYTE&&(D=n.RGBA8I),v===n.SHORT&&(D=n.RGBA16I),v===n.INT&&(D=n.RGBA32I)),h===n.RGB&&(v===n.UNSIGNED_SHORT&&F&&(D=F.RGB16_EXT),v===n.SHORT&&F&&(D=F.RGB16_SNORM_EXT),v===n.UNSIGNED_INT_5_9_9_9_REV&&(D=n.RGB9_E5),v===n.UNSIGNED_INT_10F_11F_11F_REV&&(D=n.R11F_G11F_B10F)),h===n.RGBA){let L=O?Rr:mt.getTransfer(b);v===n.FLOAT&&(D=n.RGBA32F),v===n.HALF_FLOAT&&(D=n.RGBA16F),v===n.UNSIGNED_BYTE&&(D=L===bt?n.SRGB8_ALPHA8:n.RGBA8),v===n.UNSIGNED_SHORT&&F&&(D=F.RGBA16_EXT),v===n.SHORT&&F&&(D=F.RGBA16_SNORM_EXT),v===n.UNSIGNED_SHORT_4_4_4_4&&(D=n.RGBA4),v===n.UNSIGNED_SHORT_5_5_5_1&&(D=n.RGB5_A1)}return(D===n.R16F||D===n.R32F||D===n.RG16F||D===n.RG32F||D===n.RGBA16F||D===n.RGBA32F)&&e.get("EXT_color_buffer_float"),D}function y(u,h){let v;return u?h===null||h===$n||h===us?v=n.DEPTH24_STENCIL8:h===Wn?v=n.DEPTH32F_STENCIL8:h===ir&&(v=n.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):h===null||h===$n||h===us?v=n.DEPTH_COMPONENT24:h===Wn?v=n.DEPTH_COMPONENT32F:h===ir&&(v=n.DEPTH_COMPONENT16),v}function E(u,h){return C(u)===!0||u.isFramebufferTexture&&u.minFilter!==jt&&u.minFilter!==fn?Math.log2(Math.max(h.width,h.height))+1:u.mipmaps.length>0?u.mipmaps.length:u.isCompressedTexture&&Array.isArray(u.image)?h.mipmaps.length:1}function z(u){let h=new WeakRef(u);i.get(u).__ref=h,x.add(h),S.register(u,h,h)}function N(u){let h=i.get(u).__ref;h!==void 0&&(x.delete(h),S.unregister(h))}function G(u){Z(u.target)}function $(u){k(u.target)}function Z(u){u.removeEventListener("dispose",G),N(u),te(u),u.isVideoTexture&&d.delete(u),u.isHTMLTexture&&p.delete(u)}function k(u){u.removeEventListener("dispose",$),N(u),fe(u)}function j(){for(let u of x){let h=u.deref();h!==void 0&&(h.isRenderTarget===!0?k(h):Z(h))}x.clear(),p.clear()}function te(u){let h=i.get(u);if(h.__webglInit===void 0)return;let v=u.source,w=g.get(v);if(w){let b=w[h.__cacheKey];b.usedTimes--,b.usedTimes===0&&Y(u),Object.keys(w).length===0&&g.delete(v)}i.remove(u)}function Y(u){let h=i.get(u);n.deleteTexture(h.__webglTexture);let v=u.source,w=g.get(v);delete w[h.__cacheKey],a.memory.textures--}function fe(u){let h=i.get(u);h.__depthDisposeCallback&&h.__depthDisposeCallback();let v=u.depthTexture;if(v&&v.renderTarget===u&&Z(v),u.isWebGLCubeRenderTarget)for(let b=0;b<6;b++){if(Array.isArray(h.__webglFramebuffer[b]))for(let O=0;O<h.__webglFramebuffer[b].length;O++)n.deleteFramebuffer(h.__webglFramebuffer[b][O]);else n.deleteFramebuffer(h.__webglFramebuffer[b]);h.__webglDepthbuffer&&n.deleteRenderbuffer(h.__webglDepthbuffer[b])}else{if(Array.isArray(h.__webglFramebuffer))for(let b=0;b<h.__webglFramebuffer.length;b++)n.deleteFramebuffer(h.__webglFramebuffer[b]);else n.deleteFramebuffer(h.__webglFramebuffer);if(h.__webglDepthbuffer&&n.deleteRenderbuffer(h.__webglDepthbuffer),h.__webglMultisampledFramebuffer&&n.deleteFramebuffer(h.__webglMultisampledFramebuffer),h.__webglColorRenderbuffer)for(let b=0;b<h.__webglColorRenderbuffer.length;b++)h.__webglColorRenderbuffer[b]&&n.deleteRenderbuffer(h.__webglColorRenderbuffer[b]);h.__webglDepthRenderbuffer&&n.deleteRenderbuffer(h.__webglDepthRenderbuffer)}let w=u.textures;for(let b=0,O=w.length;b<O;b++){let F=i.get(w[b]);F.__webglTexture&&(n.deleteTexture(F.__webglTexture),a.memory.textures--),i.remove(w[b])}i.remove(u)}let ne=0;function ae(){ne=0}function he(){return ne}function Ie(u){ne=u}function Oe(){let u=ne;return u>=s.maxTextures&&Ze("WebGLTextures: Trying to use "+(u+1)+" texture units while this GPU supports only "+s.maxTextures),ne+=1,u}function oe(u){let h=[];return h.push(u.wrapS),h.push(u.wrapT),h.push(u.wrapR||0),h.push(u.magFilter),h.push(u.minFilter),h.push(u.anisotropy),h.push(u.internalFormat),h.push(u.format),h.push(u.type),h.push(u.generateMipmaps),h.push(u.mipmapsAutoUpdate),h.push(u.premultiplyAlpha),h.push(u.flipY),h.push(u.unpackAlignment),h.push(u.colorSpace),h.join()}function Ee(u,h){let v=i.get(u);if(u.isVideoTexture&&Ye(u),u.isRenderTargetTexture===!1&&u.isExternalTexture!==!0&&u.version>0&&v.__version!==u.version){let w=u.image;if(w===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(w.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{me(v,u,h);return}}else u.isExternalTexture&&(v.__webglTexture=u.sourceTexture?u.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,v.__webglTexture,n.TEXTURE0+h)}function Re(u,h){let v=i.get(u);if(u.isRenderTargetTexture===!1&&u.version>0&&v.__version!==u.version){me(v,u,h);return}else u.isExternalTexture&&(v.__webglTexture=u.sourceTexture?u.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,v.__webglTexture,n.TEXTURE0+h)}function Ue(u,h){let v=i.get(u);if(u.isRenderTargetTexture===!1&&u.version>0&&v.__version!==u.version){me(v,u,h);return}t.bindTexture(n.TEXTURE_3D,v.__webglTexture,n.TEXTURE0+h)}function pe(u,h){let v=i.get(u);if(u.version>0&&v.__version!==u.version){Me(v,u,h);return}t.bindTexture(n.TEXTURE_CUBE_MAP,v.__webglTexture,n.TEXTURE0+h)}let De={[Ao]:n.REPEAT,[Jn]:n.CLAMP_TO_EDGE,[To]:n.MIRRORED_REPEAT},dt={[jt]:n.NEAREST,[uf]:n.NEAREST_MIPMAP_NEAREST,[oa]:n.NEAREST_MIPMAP_LINEAR,[fn]:n.LINEAR,[rl]:n.LINEAR_MIPMAP_NEAREST,[vi]:n.LINEAR_MIPMAP_LINEAR},Be={[mf]:n.NEVER,[Oh]:n.ALWAYS,[gf]:n.LESS,[Nh]:n.LEQUAL,[_f]:n.EQUAL,[Dh]:n.GEQUAL,[xf]:n.GREATER,[yf]:n.NOTEQUAL};function qe(u,h){if(h.type===Wn&&e.has("OES_texture_float_linear")===!1&&(h.magFilter===fn||h.magFilter===rl||h.magFilter===oa||h.magFilter===vi||h.minFilter===fn||h.minFilter===rl||h.minFilter===oa||h.minFilter===vi)&&Ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(u,n.TEXTURE_WRAP_S,De[h.wrapS]),n.texParameteri(u,n.TEXTURE_WRAP_T,De[h.wrapT]),(u===n.TEXTURE_3D||u===n.TEXTURE_2D_ARRAY)&&n.texParameteri(u,n.TEXTURE_WRAP_R,De[h.wrapR]),n.texParameteri(u,n.TEXTURE_MAG_FILTER,dt[h.magFilter]),n.texParameteri(u,n.TEXTURE_MIN_FILTER,dt[h.minFilter]),h.compareFunction&&(n.texParameteri(u,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(u,n.TEXTURE_COMPARE_FUNC,Be[h.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(h.magFilter===jt||h.minFilter!==oa&&h.minFilter!==vi||h.type===Wn&&e.has("OES_texture_float_linear")===!1)return;if(h.anisotropy>1||i.get(h).__currentAnisotropy){let v=e.get("EXT_texture_filter_anisotropic");n.texParameterf(u,v.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(h.anisotropy,s.getMaxAnisotropy())),i.get(h).__currentAnisotropy=h.anisotropy}}}function Qe(u,h){let v=!1;u.__webglInit===void 0&&(u.__webglInit=!0,h.addEventListener("dispose",G),z(h));let w=h.source,b=g.get(w);b===void 0&&(b={},g.set(w,b));let O=oe(h);if(O!==u.__cacheKey){b[O]===void 0&&(b[O]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,v=!0),b[O].usedTimes++;let F=b[u.__cacheKey];F!==void 0&&(b[u.__cacheKey].usedTimes--,F.usedTimes===0&&Y(h)),u.__cacheKey=O,u.__webglTexture=b[O].texture}return v}function le(u,h,v){return Math.floor(Math.floor(u/v)/h)}function ve(u,h,v,w){let O=u.updateRanges;if(O.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,h.width,h.height,v,w,h.data);else{O.sort((A,V)=>A.start-V.start);let F=0;for(let A=1;A<O.length;A++){let V=O[F],H=O[A],ie=V.start+V.count,ee=le(H.start,h.width,4),ce=le(V.start,h.width,4);H.start<=ie+1&&ee===ce&&le(H.start+H.count-1,h.width,4)===ee?V.count=Math.max(V.count,H.start+H.count-V.start):(++F,O[F]=H)}O.length=F+1;let D=t.getParameter(n.UNPACK_ROW_LENGTH),L=t.getParameter(n.UNPACK_SKIP_PIXELS),K=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,h.width);for(let A=0,V=O.length;A<V;A++){let H=O[A],ie=Math.floor(H.start/4),ee=Math.ceil(H.count/4),ce=ie%h.width,ge=Math.floor(ie/h.width),ze=ee,de=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(n.UNPACK_SKIP_ROWS,ge),t.texSubImage2D(n.TEXTURE_2D,0,ce,ge,ze,de,v,w,h.data)}u.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,D),t.pixelStorei(n.UNPACK_SKIP_PIXELS,L),t.pixelStorei(n.UNPACK_SKIP_ROWS,K)}}function me(u,h,v){let w=n.TEXTURE_2D;(h.isDataArrayTexture||h.isCompressedArrayTexture)&&(w=n.TEXTURE_2D_ARRAY),h.isData3DTexture&&(w=n.TEXTURE_3D);let b=Qe(u,h),O=h.source;t.bindTexture(w,u.__webglTexture,n.TEXTURE0+v);let F=i.get(O);if(O.version!==F.__version||b===!0){if(t.activeTexture(n.TEXTURE0+v),(typeof ImageBitmap<"u"&&h.image instanceof ImageBitmap)===!1){let de=mt.getPrimaries(mt.workingColorSpace),Ae=h.colorSpace===Mi?null:mt.getPrimaries(h.colorSpace),Fe=h.colorSpace===Mi||de===Ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,h.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe)}t.pixelStorei(n.UNPACK_ALIGNMENT,h.unpackAlignment);let L=M(h.image,!1,s.maxTextureSize);L=Pe(h,L);let K=r.convert(h.format,h.colorSpace),A=r.convert(h.type),V=P(h.internalFormat,K,A,h.normalized,h.colorSpace,h.isVideoTexture);qe(w,h);let H,ie=h.mipmaps,ee=h.isVideoTexture!==!0,ce=F.__version===void 0||b===!0,ge=O.dataReady,ze=E(h,L);if(h.isDepthTexture)V=y(h.format===Si,h.type),ce&&(ee?t.texStorage2D(n.TEXTURE_2D,1,V,L.width,L.height):t.texImage2D(n.TEXTURE_2D,0,V,L.width,L.height,0,K,A,null));else if(h.isDataTexture)if(ie.length>0){ee&&ce&&t.texStorage2D(n.TEXTURE_2D,ze,V,ie[0].width,ie[0].height);for(let de=0,Ae=ie.length;de<Ae;de++)H=ie[de],ee?ge&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,H.width,H.height,K,A,H.data):t.texImage2D(n.TEXTURE_2D,de,V,H.width,H.height,0,K,A,H.data);h.generateMipmaps=!1}else ee?(ce&&t.texStorage2D(n.TEXTURE_2D,ze,V,L.width,L.height),ge&&ve(h,L,K,A)):t.texImage2D(n.TEXTURE_2D,0,V,L.width,L.height,0,K,A,L.data);else if(h.isCompressedTexture)if(h.isCompressedArrayTexture){ee&&ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ze,V,ie[0].width,ie[0].height,L.depth);for(let de=0,Ae=ie.length;de<Ae;de++)if(H=ie[de],h.format!==qn)if(K!==null)if(ee){if(ge)if(h.layerUpdates.size>0){let Fe=Wh(H.width,H.height,h.format,h.type);for(let ue of h.layerUpdates){let Ge=H.data.subarray(ue*Fe/H.data.BYTES_PER_ELEMENT,(ue+1)*Fe/H.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,ue,H.width,H.height,1,K,Ge)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,H.width,H.height,L.depth,K,H.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,de,V,H.width,H.height,L.depth,0,H.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ee?ge&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,H.width,H.height,L.depth,K,A,H.data):t.texImage3D(n.TEXTURE_2D_ARRAY,de,V,H.width,H.height,L.depth,0,K,A,H.data);h.layerUpdates.size>0&&h.clearLayerUpdates()}else{ee&&ce&&t.texStorage2D(n.TEXTURE_2D,ze,V,ie[0].width,ie[0].height);for(let de=0,Ae=ie.length;de<Ae;de++)H=ie[de],h.format!==qn?K!==null?ee?ge&&t.compressedTexSubImage2D(n.TEXTURE_2D,de,0,0,H.width,H.height,K,H.data):t.compressedTexImage2D(n.TEXTURE_2D,de,V,H.width,H.height,0,H.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?ge&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,H.width,H.height,K,A,H.data):t.texImage2D(n.TEXTURE_2D,de,V,H.width,H.height,0,K,A,H.data)}else if(h.isDataArrayTexture)if(ee){if(ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ze,V,L.width,L.height,L.depth),ge)if(h.layerUpdates.size>0){let de=Wh(L.width,L.height,h.format,h.type);for(let Ae of h.layerUpdates){let Fe=L.data.subarray(Ae*de/L.data.BYTES_PER_ELEMENT,(Ae+1)*de/L.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ae,L.width,L.height,1,K,A,Fe)}h.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,L.width,L.height,L.depth,K,A,L.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,V,L.width,L.height,L.depth,0,K,A,L.data);else if(h.isData3DTexture)ee?(ce&&t.texStorage3D(n.TEXTURE_3D,ze,V,L.width,L.height,L.depth),ge&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,L.width,L.height,L.depth,K,A,L.data)):t.texImage3D(n.TEXTURE_3D,0,V,L.width,L.height,L.depth,0,K,A,L.data);else if(h.isFramebufferTexture){if(ce)if(ee)t.texStorage2D(n.TEXTURE_2D,ze,V,L.width,L.height);else{let de=L.width,Ae=L.height;for(let Fe=0;Fe<ze;Fe++)t.texImage2D(n.TEXTURE_2D,Fe,V,de,Ae,0,K,A,null),de>>=1,Ae>>=1}}else if(h.isHTMLTexture){if("texElementImage2D"in n){let de=n.canvas;if(de.hasAttribute("layoutsubtree")||de.setAttribute("layoutsubtree","true"),L.parentNode!==de){de.appendChild(L),p.add(h),de.onpaint=Ae=>{let Fe=Ae.changedElements;for(let ue of p)Fe.includes(ue.image)&&(ue.needsUpdate=!0)},de.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,L);else{let Fe=n.RGBA,ue=n.RGBA,Ge=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Fe,ue,Ge,L)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ie.length>0){if(ee&&ce){let de=U(ie[0]);t.texStorage2D(n.TEXTURE_2D,ze,V,de.width,de.height)}for(let de=0,Ae=ie.length;de<Ae;de++)H=ie[de],ee?ge&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,K,A,H):t.texImage2D(n.TEXTURE_2D,de,V,K,A,H);h.generateMipmaps=!1}else if(ee){if(ce){let de=U(L);t.texStorage2D(n.TEXTURE_2D,ze,V,de.width,de.height)}ge&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,K,A,L)}else t.texImage2D(n.TEXTURE_2D,0,V,K,A,L);C(h)&&h.mipmapsAutoUpdate===!0&&T(w),F.__version=O.version,h.onUpdate&&h.onUpdate(h)}u.__version=h.version}function Me(u,h,v){if(h.image.length!==6)return;let w=Qe(u,h),b=h.source;t.bindTexture(n.TEXTURE_CUBE_MAP,u.__webglTexture,n.TEXTURE0+v);let O=i.get(b);if(b.version!==O.__version||w===!0){t.activeTexture(n.TEXTURE0+v);let F=mt.getPrimaries(mt.workingColorSpace),D=h.colorSpace===Mi?null:mt.getPrimaries(h.colorSpace),L=h.colorSpace===Mi||F===D?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,h.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,h.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,L);let K=h.isCompressedTexture||h.image[0].isCompressedTexture,A=h.image[0]&&h.image[0].isDataTexture,V=[];for(let ue=0;ue<6;ue++)!K&&!A?V[ue]=M(h.image[ue],!0,s.maxCubemapSize):V[ue]=A?h.image[ue].image:h.image[ue],V[ue]=Pe(h,V[ue]);let H=V[0],ie=r.convert(h.format,h.colorSpace),ee=r.convert(h.type),ce=P(h.internalFormat,ie,ee,h.normalized,h.colorSpace),ge=h.isVideoTexture!==!0,ze=O.__version===void 0||w===!0,de=b.dataReady,Ae=E(h,H);qe(n.TEXTURE_CUBE_MAP,h);let Fe;if(h.isDepthTexture){if(ce=y(h.format===Si,h.type),ze)if(ge)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ce,H.width,H.height);else for(let ue=0;ue<6;ue++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,ce,H.width,H.height,0,ie,ee,null)}else if(K){ge&&ze&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,ce,H.width,H.height);for(let ue=0;ue<6;ue++){Fe=V[ue].mipmaps;for(let Ge=0;Ge<Fe.length;Ge++){let at=Fe[Ge];h.format!==qn?ie!==null?ge?de&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ge,0,0,at.width,at.height,ie,at.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ge,ce,at.width,at.height,0,at.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ge?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ge,0,0,at.width,at.height,ie,ee,at.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ge,ce,at.width,at.height,0,ie,ee,at.data)}}}else{if(Fe=h.mipmaps,ge&&ze){Fe.length>0&&Ae++;let ue=U(V[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,ce,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(A){ge?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,V[ue].width,V[ue].height,ie,ee,V[ue].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,ce,V[ue].width,V[ue].height,0,ie,ee,V[ue].data);for(let Ge=0;Ge<Fe.length;Ge++){let yt=Fe[Ge].image[ue].image;ge?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ge+1,0,0,yt.width,yt.height,ie,ee,yt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ge+1,ce,yt.width,yt.height,0,ie,ee,yt.data)}}else{ge?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,ie,ee,V[ue]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,ce,ie,ee,V[ue]);for(let Ge=0;Ge<Fe.length;Ge++){let at=Fe[Ge];ge?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ge+1,0,0,ie,ee,at.image[ue]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ge+1,ce,ie,ee,at.image[ue])}}}C(h)&&h.mipmapsAutoUpdate===!0&&T(n.TEXTURE_CUBE_MAP),O.__version=b.version,h.onUpdate&&h.onUpdate(h)}u.__version=h.version}function se(u,h,v,w,b,O){let F=r.convert(v.format,v.colorSpace),D=r.convert(v.type),L=P(v.internalFormat,F,D,v.normalized,v.colorSpace),K=i.get(h),A=i.get(v);if(A.__renderTarget=h,!K.__hasExternalTextures){let V=Math.max(1,h.width>>O),H=Math.max(1,h.height>>O);b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY?t.texImage3D(b,O,L,V,H,h.depth,0,F,D,null):t.texImage2D(b,O,L,V,H,0,F,D,null)}t.bindFramebuffer(n.FRAMEBUFFER,u),_e(h)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,w,b,A.__webglTexture,0,rt(h)):(b===n.TEXTURE_2D||b>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&b<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,w,b,A.__webglTexture,O),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ke(u,h,v){if(n.bindRenderbuffer(n.RENDERBUFFER,u),h.depthBuffer){let w=h.depthTexture,b=w&&w.isDepthTexture?w.type:null,O=y(h.stencilBuffer,b),F=h.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;_e(h)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,rt(h),O,h.width,h.height):v?n.renderbufferStorageMultisample(n.RENDERBUFFER,rt(h),O,h.width,h.height):n.renderbufferStorage(n.RENDERBUFFER,O,h.width,h.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,F,n.RENDERBUFFER,u)}else{let w=h.textures;for(let b=0;b<w.length;b++){let O=w[b],F=r.convert(O.format,O.colorSpace),D=r.convert(O.type),L=P(O.internalFormat,F,D,O.normalized,O.colorSpace);_e(h)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,rt(h),L,h.width,h.height):v?n.renderbufferStorageMultisample(n.RENDERBUFFER,rt(h),L,h.width,h.height):n.renderbufferStorage(n.RENDERBUFFER,L,h.width,h.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ke(u,h,v){let w=h.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,u),!(h.depthTexture&&h.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let b=i.get(h.depthTexture);b.__renderTarget=h;let O=w?h.depthTexture.image[0]:h.depthTexture.image;(!b.__webglTexture||O.width!==h.width||O.height!==h.height)&&(O.width=h.width,O.height=h.height,h.depthTexture.needsUpdate=!0),w?pe(h.depthTexture,0):Ee(h.depthTexture,0);let F=b.__webglTexture,D=rt(h),L=w?n.TEXTURE_CUBE_MAP_POSITIVE_X+v:n.TEXTURE_2D,K=h.depthTexture.format===Si?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(h.depthTexture.format===gi)_e(h)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,L,F,0,D):n.framebufferTexture2D(n.FRAMEBUFFER,K,L,F,0);else if(h.depthTexture.format===Si)_e(h)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,L,F,0,D):n.framebufferTexture2D(n.FRAMEBUFFER,K,L,F,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function st(u){let h=i.get(u),v=u.isWebGLCubeRenderTarget===!0;if(h.__boundDepthTexture!==u.depthTexture){let w=u.depthTexture;if(h.__depthDisposeCallback&&h.__depthDisposeCallback(),w){let b=()=>{delete h.__boundDepthTexture,delete h.__depthDisposeCallback,w.removeEventListener("dispose",b)};w.addEventListener("dispose",b),h.__depthDisposeCallback=b}h.__boundDepthTexture=w}if(u.depthTexture&&!h.__autoAllocateDepthBuffer)if(v)for(let w=0;w<6;w++)ke(h.__webglFramebuffer[w],u,w);else u.texture.mipmaps.length>0?ke(h.__webglFramebuffer[0],u,0):ke(h.__webglFramebuffer,u,0);else if(v){h.__webglDepthbuffer=[];for(let w=0;w<6;w++)if(t.bindFramebuffer(n.FRAMEBUFFER,h.__webglFramebuffer[w]),h.__webglDepthbuffer[w]===void 0)h.__webglDepthbuffer[w]=n.createRenderbuffer(),Ke(h.__webglDepthbuffer[w],u,!1);else{let b=u.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,O=h.__webglDepthbuffer[w];n.bindRenderbuffer(n.RENDERBUFFER,O),n.framebufferRenderbuffer(n.FRAMEBUFFER,b,n.RENDERBUFFER,O)}}else if(u.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,h.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,h.__webglFramebuffer),h.__webglDepthbuffer===void 0)h.__webglDepthbuffer=n.createRenderbuffer(),Ke(h.__webglDepthbuffer,u,!1);else{let b=u.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,O=h.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,O),n.framebufferRenderbuffer(n.FRAMEBUFFER,b,n.RENDERBUFFER,O)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function nt(u,h,v){let w=i.get(u);h!==void 0&&se(w.__webglFramebuffer,u,u.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),v!==void 0&&st(u)}function xe(u){let h=u.texture,v=i.get(u),w=i.get(h);u.addEventListener("dispose",$),z(u);let b=u.textures,O=u.isWebGLCubeRenderTarget===!0,F=b.length>1;if(F||(w.__webglTexture===void 0&&(w.__webglTexture=n.createTexture()),w.__version=h.version,a.memory.textures++),O){v.__webglFramebuffer=[];for(let D=0;D<6;D++)if(h.mipmaps.length>0){v.__webglFramebuffer[D]=[];for(let L=0;L<h.mipmaps.length;L++)v.__webglFramebuffer[D][L]=n.createFramebuffer()}else v.__webglFramebuffer[D]=n.createFramebuffer()}else{if(h.mipmaps.length>0){v.__webglFramebuffer=[];for(let D=0;D<h.mipmaps.length;D++)v.__webglFramebuffer[D]=n.createFramebuffer()}else v.__webglFramebuffer=n.createFramebuffer();if(F)for(let D=0,L=b.length;D<L;D++){let K=i.get(b[D]);K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture(),a.memory.textures++)}if(u.samples>0&&_e(u)===!1){v.__webglMultisampledFramebuffer=n.createFramebuffer(),v.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,v.__webglMultisampledFramebuffer);for(let D=0;D<b.length;D++){let L=b[D];v.__webglColorRenderbuffer[D]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,v.__webglColorRenderbuffer[D]);let K=r.convert(L.format,L.colorSpace),A=r.convert(L.type),V=P(L.internalFormat,K,A,L.normalized,L.colorSpace,u.isXRRenderTarget===!0),H=rt(u);n.renderbufferStorageMultisample(n.RENDERBUFFER,H,V,u.width,u.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+D,n.RENDERBUFFER,v.__webglColorRenderbuffer[D])}n.bindRenderbuffer(n.RENDERBUFFER,null),u.depthBuffer&&(v.__webglDepthRenderbuffer=n.createRenderbuffer(),Ke(v.__webglDepthRenderbuffer,u,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(O){t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture),qe(n.TEXTURE_CUBE_MAP,h);for(let D=0;D<6;D++)if(h.mipmaps.length>0)for(let L=0;L<h.mipmaps.length;L++)se(v.__webglFramebuffer[D][L],u,h,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+D,L);else se(v.__webglFramebuffer[D],u,h,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+D,0);C(h)?T(n.TEXTURE_CUBE_MAP):h.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,h.mipmaps.length-1),t.unbindTexture()}else if(F){for(let D=0,L=b.length;D<L;D++){let K=b[D],A=i.get(K),V=n.TEXTURE_2D;(u.isWebGL3DRenderTarget||u.isWebGLArrayRenderTarget)&&(V=u.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(V,A.__webglTexture),qe(V,K),se(v.__webglFramebuffer,u,K,n.COLOR_ATTACHMENT0+D,V,0),C(K)&&T(V)}t.unbindTexture()}else{let D=n.TEXTURE_2D;if((u.isWebGL3DRenderTarget||u.isWebGLArrayRenderTarget)&&(D=u.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(D,w.__webglTexture),qe(D,h),h.mipmaps.length>0)for(let L=0;L<h.mipmaps.length;L++)se(v.__webglFramebuffer[L],u,h,n.COLOR_ATTACHMENT0,D,L);else se(v.__webglFramebuffer,u,h,n.COLOR_ATTACHMENT0,D,0);C(h)?T(D):h.mipmaps.length>0&&n.texParameteri(D,n.TEXTURE_MAX_LEVEL,h.mipmaps.length-1),t.unbindTexture()}u.depthBuffer&&st(u)}function B(u){let h=u.textures;for(let v=0,w=h.length;v<w;v++){let b=h[v];if(C(b)&&b.mipmapsAutoUpdate===!0){let O=I(u),F=i.get(b).__webglTexture;t.bindTexture(O,F),T(O),t.unbindTexture()}}}let Se=[];function Ve(u){if(u.samples>0){if(_e(u)===!1){let h=u.textures,v=u.width,w=u.height,b=n.COLOR_BUFFER_BIT,O=u.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,F=i.get(u),D=h.length>1;if(D)for(let K=0;K<h.length;K++)t.bindFramebuffer(n.FRAMEBUFFER,F.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,F.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,F.__webglMultisampledFramebuffer),u.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,F.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,F.__webglFramebuffer);for(let K=0;K<h.length;K++){if(u.resolveDepthBuffer&&(u.depthBuffer&&(b|=n.DEPTH_BUFFER_BIT),u.stencilBuffer&&u.resolveStencilBuffer&&(b|=n.STENCIL_BUFFER_BIT)),D){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,F.__webglColorRenderbuffer[K]);let A=i.get(h[K]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,A,0)}n.blitFramebuffer(0,0,v,w,0,0,v,w,b,n.NEAREST),l===!0&&(Se.length=0,Se.push(n.COLOR_ATTACHMENT0+K),u.depthBuffer&&u.storeMultisampledDepthBuffer===!1&&Se.push(O),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Se))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),D)for(let K=0;K<h.length;K++){t.bindFramebuffer(n.FRAMEBUFFER,F.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,F.__webglColorRenderbuffer[K]);let A=i.get(h[K]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,F.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.TEXTURE_2D,A,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,F.__webglMultisampledFramebuffer)}else if(u.depthBuffer&&u.storeMultisampledDepthBuffer===!1&&l){let h=u.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[h])}}}function rt(u){return Math.min(s.maxSamples,u.samples)}function _e(u){let h=i.get(u);return u.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&h.__useRenderToTexture!==!1}function Ye(u){let h=a.render.frame;d.get(u)!==h&&(d.set(u,h),u.update())}function Pe(u,h){let v=u.colorSpace,w=u.format,b=u.type;return u.isCompressedTexture===!0||u.isVideoTexture===!0||v!==wr&&v!==Mi&&(mt.getTransfer(v)===bt?(w!==qn||b!==vn)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):et("WebGLTextures: Unsupported texture color space:",v)),h}function U(u){return typeof HTMLImageElement<"u"&&u instanceof HTMLImageElement?(c.width=u.naturalWidth||u.width,c.height=u.naturalHeight||u.height):typeof VideoFrame<"u"&&u instanceof VideoFrame?(c.width=u.displayWidth,c.height=u.displayHeight):(c.width=u.width,c.height=u.height),c}this.allocateTextureUnit=Oe,this.resetTextureUnits=ae,this.getTextureUnits=he,this.setTextureUnits=Ie,this.setTexture2D=Ee,this.setTexture2DArray=Re,this.setTexture3D=Ue,this.setTextureCube=pe,this.rebindTextures=nt,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Ve,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=se,this.useMultisampledRTT=_e,this.dispose=j}function Fv(n,e){function t(i,s=Mi){let r,a=mt.getTransfer(s);if(i===vn)return n.UNSIGNED_BYTE;if(i===ol)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ll)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Rh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ch)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Th)return n.BYTE;if(i===wh)return n.SHORT;if(i===ir)return n.UNSIGNED_SHORT;if(i===al)return n.INT;if(i===$n)return n.UNSIGNED_INT;if(i===Wn)return n.FLOAT;if(i===Xn)return n.HALF_FLOAT;if(i===Ih)return n.ALPHA;if(i===Ph)return n.RGB;if(i===qn)return n.RGBA;if(i===gi)return n.DEPTH_COMPONENT;if(i===Si)return n.DEPTH_STENCIL;if(i===Lh)return n.RED;if(i===cl)return n.RED_INTEGER;if(i===Hi)return n.RG;if(i===hl)return n.RG_INTEGER;if(i===ul)return n.RGBA_INTEGER;if(i===la||i===ca||i===ha||i===ua)if(a===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===la)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===la)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===dl||i===fl||i===pl||i===ml)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===dl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===fl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===pl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ml)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===gl||i===_l||i===xl||i===yl||i===vl||i===da||i===Sl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===gl||i===_l)return a===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===xl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===yl)return r.COMPRESSED_R11_EAC;if(i===vl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===da)return r.COMPRESSED_RG11_EAC;if(i===Sl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ml||i===bl||i===El||i===Al||i===Tl||i===wl||i===Rl||i===Cl||i===Il||i===Pl||i===Ll||i===Nl||i===Dl||i===Ol)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ml)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===bl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===El)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Al)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Tl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===wl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Rl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Cl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Il)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Pl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ll)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Nl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Dl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ol)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ul||i===Fl||i===Bl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ul)return a===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Fl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Bl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===zl||i===kl||i===fa||i===Vl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===zl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===fa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Vl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===us?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Bv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zv=`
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

}`,ru=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Br(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ti({vertexShader:Bv,fragmentShader:zv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new On(new jr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},au=class extends Hn{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,p=null,f=null,g=null,x=null,S=typeof XRWebGLBinding<"u",_=new ru,m={},M=t.getContextAttributes(),C=null,T=null,I=[],P=[],y=new ye,E=null,z=null,N=new dn;N.viewport=new Pt;let G=new dn;G.viewport=new Pt;let $=[N,G],Z=new tl,k=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(oe){let Ee=I[oe];return Ee===void 0&&(Ee=new qs,I[oe]=Ee),Ee.getTargetRaySpace()},this.getControllerGrip=function(oe){let Ee=I[oe];return Ee===void 0&&(Ee=new qs,I[oe]=Ee),Ee.getGripSpace()},this.getHand=function(oe){let Ee=I[oe];return Ee===void 0&&(Ee=new qs,I[oe]=Ee),Ee.getHandSpace()};function te(oe){let Ee=P.indexOf(oe.inputSource);if(Ee===-1)return;let Re=I[Ee];Re!==void 0&&(Re.update(oe.inputSource,oe.frame,c||a),Re.dispatchEvent({type:oe.type,data:oe.inputSource}))}function Y(){s.removeEventListener("select",te),s.removeEventListener("selectstart",te),s.removeEventListener("selectend",te),s.removeEventListener("squeeze",te),s.removeEventListener("squeezestart",te),s.removeEventListener("squeezeend",te),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",fe);for(let oe=0;oe<I.length;oe++){let Ee=P[oe];Ee!==null&&(P[oe]=null,I[oe].disconnect(Ee))}k=null,j=null,_.reset();for(let oe in m)delete m[oe];if(e.setRenderTarget(C),g=null,f=null,p=null,s=null,T=null,Oe.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(y.width,y.height,!1),z!==null){let oe=z.camera;oe.fov=z.fov,oe.zoom=z.zoom,oe.updateProjectionMatrix(),z=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(oe){r=oe,i.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(oe){o=oe,i.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(oe){c=oe},this.getBaseLayer=function(){return f!==null?f:g},this.getBinding=function(){return p===null&&S&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(oe){if(s=oe,s!==null){if(C=e.getRenderTarget(),s.addEventListener("select",te),s.addEventListener("selectstart",te),s.addEventListener("selectend",te),s.addEventListener("squeeze",te),s.addEventListener("squeezestart",te),s.addEventListener("squeezeend",te),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",fe),M.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(y),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,Ue=null,pe=null;M.depth&&(pe=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=M.stencil?Si:gi,Ue=M.stencil?us:$n);let De={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};p=this.getBinding(),f=p.createProjectionLayer(De),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),T=new In(f.textureWidth,f.textureHeight,{format:qn,type:vn,depthTexture:new yi(f.textureWidth,f.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Re={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,Re),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),T=new In(g.framebufferWidth,g.framebufferHeight,{format:qn,type:vn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Oe.setContext(s),Oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function fe(oe){for(let Ee=0;Ee<oe.removed.length;Ee++){let Re=oe.removed[Ee],Ue=P.indexOf(Re);Ue>=0&&(P[Ue]=null,I[Ue].disconnect(Re))}for(let Ee=0;Ee<oe.added.length;Ee++){let Re=oe.added[Ee],Ue=P.indexOf(Re);if(Ue===-1){for(let De=0;De<I.length;De++)if(De>=P.length){P.push(Re),Ue=De;break}else if(P[De]===null){P[De]=Re,Ue=De;break}if(Ue===-1)break}let pe=I[Ue];pe&&pe.connect(Re)}}function ne(oe,Ee){Ee===null?oe.matrixWorld.copy(oe.matrix):oe.matrixWorld.multiplyMatrices(Ee.matrixWorld,oe.matrix),oe.matrixWorldInverse.copy(oe.matrixWorld).invert()}this.updateCamera=function(oe){if(s===null)return;let Ee=oe.near,Re=oe.far;_.texture!==null&&(_.depthNear>0&&(Ee=_.depthNear),_.depthFar>0&&(Re=_.depthFar)),Z.near=G.near=N.near=Ee,Z.far=G.far=N.far=Re,(k!==Z.near||j!==Z.far)&&(s.updateRenderState({depthNear:Z.near,depthFar:Z.far}),k=Z.near,j=Z.far),Z.layers.mask=oe.layers.mask|6,N.layers.mask=Z.layers.mask&-5,G.layers.mask=Z.layers.mask&-3;let Ue=oe.parent,pe=Z.cameras;ne(Z,Ue);for(let De=0;De<pe.length;De++)ne(pe[De],Ue);Z.projectionMatrix.copy(N.projectionMatrix),Z.projectionMatrixInverse.copy(N.projectionMatrixInverse),z===null&&oe.isPerspectiveCamera&&(z={camera:oe,fov:oe.fov,zoom:oe.zoom}),ae(oe,Z,Ue)};function ae(oe,Ee,Re){Re===null?oe.matrix.copy(Ee.matrixWorld):(oe.matrix.copy(Re.matrixWorld),oe.matrix.invert(),oe.matrix.multiply(Ee.matrixWorld)),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.updateMatrixWorld(!0),oe.projectionMatrix.copy(Ee.projectionMatrix),oe.projectionMatrixInverse.copy(Ee.projectionMatrixInverse),oe.isPerspectiveCamera&&(oe.fov=$s*2*Math.atan(1/oe.projectionMatrix.elements[5]),oe.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(f===null&&g===null))return l},this.setFoveation=function(oe){l=oe,f!==null&&(f.fixedFoveation=oe),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=oe)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(Z)},this.getCameraTexture=function(oe){return m[oe]};let he=null;function Ie(oe,Ee){if(d=Ee.getViewerPose(c||a),x=Ee,d!==null){let Re=d.views;g!==null&&(e.setRenderTargetFramebuffer(T,g.framebuffer),e.setRenderTarget(T));let Ue=!1;Re.length!==Z.cameras.length&&(Z.cameras.length=0,Ue=!0);for(let Be=0;Be<Re.length;Be++){let qe=Re[Be],Qe=null;if(g!==null)Qe=g.getViewport(qe);else{let ve=p.getViewSubImage(f,qe);Qe=ve.viewport,Be===0&&(e.setRenderTargetTextures(T,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(T))}let le=$[Be];le===void 0&&(le=new dn,le.layers.enable(Be),le.viewport=new Pt,$[Be]=le),le.matrix.fromArray(qe.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(qe.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(Qe.x,Qe.y,Qe.width,Qe.height),Be===0&&(Z.matrix.copy(le.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),Ue===!0&&Z.cameras.push(le)}let pe=s.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){p=i.getBinding();let Be=p.getDepthInformation(Re[0]);Be&&Be.isValid&&Be.texture&&_.init(Be,s.renderState)}if(pe&&pe.includes("camera-access")&&S){e.state.unbindTexture(),p=i.getBinding();for(let Be=0;Be<Re.length;Be++){let qe=Re[Be].camera;if(qe){let Qe=m[qe];Qe||(Qe=new Br,m[qe]=Qe);let le=p.getCameraImage(qe);Qe.sourceTexture=le}}}}for(let Re=0;Re<I.length;Re++){let Ue=P[Re],pe=I[Re];Ue!==null&&pe!==void 0&&pe.update(Ue,Ee,c||a)}he&&he(oe,Ee),Ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Ee}),x=null}let Oe=new np;Oe.setAnimationLoop(Ie),this.setAnimationLoop=function(oe){he=oe},this.dispose=function(){}}},kv=new Et,dp=new it;dp.set(-1,0,0,0,1,0,0,0,1);function Vv(n,e){function t(_,m){_.matrixAutoUpdate===!0&&_.updateMatrix(),m.value.copy(_.matrix)}function i(_,m){m.color.getRGB(_.fogColor.value,Gh(n)),m.isFog?(_.fogNear.value=m.near,_.fogFar.value=m.far):m.isFogExp2&&(_.fogDensity.value=m.density)}function s(_,m,M,C,T){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(_,m):m.isMeshLambertMaterial?(r(_,m),m.envMap&&(_.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(_,m),p(_,m)):m.isMeshPhongMaterial?(r(_,m),d(_,m),m.envMap&&(_.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(_,m),f(_,m),m.isMeshPhysicalMaterial&&g(_,m,T)):m.isMeshMatcapMaterial?(r(_,m),x(_,m)):m.isMeshDepthMaterial?r(_,m):m.isMeshDistanceMaterial?(r(_,m),S(_,m)):m.isMeshNormalMaterial?r(_,m):m.isLineBasicMaterial?(a(_,m),m.isLineDashedMaterial&&o(_,m)):m.isPointsMaterial?l(_,m,M,C):m.isSpriteMaterial?c(_,m):m.isShadowMaterial?(_.color.value.copy(m.color),_.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(_,m){_.opacity.value=m.opacity,m.color&&_.diffuse.value.copy(m.color),m.emissive&&_.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(_.map.value=m.map,t(m.map,_.mapTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,t(m.alphaMap,_.alphaMapTransform)),m.bumpMap&&(_.bumpMap.value=m.bumpMap,t(m.bumpMap,_.bumpMapTransform),_.bumpScale.value=m.bumpScale,m.side===mn&&(_.bumpScale.value*=-1)),m.normalMap&&(_.normalMap.value=m.normalMap,t(m.normalMap,_.normalMapTransform),_.normalScale.value.copy(m.normalScale),m.side===mn&&_.normalScale.value.negate()),m.displacementMap&&(_.displacementMap.value=m.displacementMap,t(m.displacementMap,_.displacementMapTransform),_.displacementScale.value=m.displacementScale,_.displacementBias.value=m.displacementBias),m.emissiveMap&&(_.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,_.emissiveMapTransform)),m.specularMap&&(_.specularMap.value=m.specularMap,t(m.specularMap,_.specularMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest);let M=e.get(m),C=M.envMap,T=M.envMapRotation;C&&(_.envMap.value=C,_.envMapRotation.value.setFromMatrix4(kv.makeRotationFromEuler(T)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(dp),_.reflectivity.value=m.reflectivity,_.ior.value=m.ior,_.refractionRatio.value=m.refractionRatio),m.lightMap&&(_.lightMap.value=m.lightMap,_.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,_.lightMapTransform)),m.aoMap&&(_.aoMap.value=m.aoMap,_.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,_.aoMapTransform))}function a(_,m){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,m.map&&(_.map.value=m.map,t(m.map,_.mapTransform))}function o(_,m){_.dashSize.value=m.dashSize,_.totalSize.value=m.dashSize+m.gapSize,_.scale.value=m.scale}function l(_,m,M,C){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,_.size.value=m.size*M,_.scale.value=C*.5,m.map&&(_.map.value=m.map,t(m.map,_.uvTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,t(m.alphaMap,_.alphaMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest)}function c(_,m){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,_.rotation.value=m.rotation,m.map&&(_.map.value=m.map,t(m.map,_.mapTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,t(m.alphaMap,_.alphaMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest)}function d(_,m){_.specular.value.copy(m.specular),_.shininess.value=Math.max(m.shininess,1e-4)}function p(_,m){m.gradientMap&&(_.gradientMap.value=m.gradientMap)}function f(_,m){_.metalness.value=m.metalness,m.metalnessMap&&(_.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,_.metalnessMapTransform)),_.roughness.value=m.roughness,m.roughnessMap&&(_.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,_.roughnessMapTransform)),m.envMap&&(_.envMapIntensity.value=m.envMapIntensity)}function g(_,m,M){_.ior.value=m.ior,m.diffuseRoughness>0&&(_.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),m.sheen>0&&(_.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),_.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(_.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,_.sheenColorMapTransform)),m.sheenRoughnessMap&&(_.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,_.sheenRoughnessMapTransform))),m.clearcoat>0&&(_.clearcoat.value=m.clearcoat,_.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(_.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,_.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(_.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===mn&&_.clearcoatNormalScale.value.negate())),m.dispersion>0&&(_.dispersion.value=m.dispersion),m.retroreflectivity>0&&(_.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(_.iridescence.value=m.iridescence,_.iridescenceIOR.value=m.iridescenceIOR,_.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(_.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,_.iridescenceMapTransform)),m.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),m.transmission>0&&(_.transmission.value=m.transmission,_.transmissionSamplerMap.value=M.texture,_.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(_.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,_.transmissionMapTransform)),_.thickness.value=m.thickness,m.thicknessMap&&(_.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=m.attenuationDistance,_.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(_.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(_.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=m.specularIntensity,_.specularColor.value.copy(m.specularColor),m.specularColorMap&&(_.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,_.specularColorMapTransform)),m.specularIntensityMap&&(_.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,_.specularIntensityMapTransform))}function x(_,m){m.matcap&&(_.matcap.value=m.matcap)}function S(_,m){let M=e.get(m).light;_.referencePosition.value.setFromMatrixPosition(M.matrixWorld),_.nearDistance.value=M.shadow.camera.near,_.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Gv(n,e,t,i){let s={},r={};function a(M,C){let T=C.program;i.uniformBlockBinding(M,T,s[M.id])}function o(M,C){let T=s[M.id];T===void 0&&(x(M),T=l(M),s[M.id]=T,M.addEventListener("dispose",_));let I=C.program;i.updateUBOMapping(M,I);let P=e.render.frame;r[M.id]!==P&&(c(M),r[M.id]=P)}function l(M){let C=n.createBuffer(),T=M.__size,I=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,C),n.bufferData(n.UNIFORM_BUFFER,T,I),n.bindBuffer(n.UNIFORM_BUFFER,null),C}function c(M){let C=s[M.id],T=M.uniforms,I=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,C);for(let P=0,y=T.length;P<y;P++){let E=T[P];if(Array.isArray(E))for(let z=0,N=E.length;z<N;z++)d(E[z],P,z,I);else d(E,P,0,I)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(M,C,T,I){if(f(M,C,T,I)===!0){let P=M.__offset,y=M.value;if(Array.isArray(y)){let E=0;for(let z=0;z<y.length;z++){let N=y[z],G=S(N,!0);p(N,M.__data,E),E+=G.storage/Float32Array.BYTES_PER_ELEMENT}}else p(y,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,P,M.__data)}}function p(M,C,T){typeof M=="number"||typeof M=="boolean"?C[T]=M:M.isMatrix3?(C[T]=M.elements[0],C[T+1]=M.elements[1],C[T+2]=M.elements[2],C[T+3]=0,C[T+4]=M.elements[3],C[T+5]=M.elements[4],C[T+6]=M.elements[5],C[T+7]=0,C[T+8]=M.elements[6],C[T+9]=M.elements[7],C[T+10]=M.elements[8],C[T+11]=0):ArrayBuffer.isView(M)?C.set(M.subarray(0,C.length-T),T):M.toArray(C,T)}function f(M,C,T,I){let P=M.value,y=C+"_"+T;if(Array.isArray(P)){I[y]===void 0&&(I[y]=[]);let E=I[y],z=!1;for(let N=0;N<P.length;N++)g(P[N],E,N)===!0&&(z=!0);return z}return g(P,I,y)}function g(M,C,T){if(C[T]===void 0)return typeof M=="number"||typeof M=="boolean"?C[T]=M:ArrayBuffer.isView(M)?C[T]=M.slice():C[T]=M.clone(),!0;{let I=C[T];if(typeof M=="number"||typeof M=="boolean"){if(I!==M)return C[T]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(I.equals(M)===!1)return I.copy(M),!0}}return!1}function x(M){let C=M.uniforms,T=0,I=16;for(let y=0,E=C.length;y<E;y++){let z=Array.isArray(C[y])?C[y]:[C[y]];for(let N=0,G=z.length;N<G;N++){let $=z[N],Z=Array.isArray($.value)?$.value:[$.value],k=Array.isArray(C[y])||Array.isArray($.value),j=T;for(let Y=0,fe=Z.length;Y<fe;Y++){let ne=Z[Y],ae=S(ne,k),he=T%I,Ie=he%ae.boundary,Oe=he+Ie;T+=Ie,Oe!==0&&I-Oe<ae.storage&&(T+=I-Oe),Y===0&&(j=T),T+=ae.storage}let te=$.type==="int"?Int32Array:$.type==="uint"?Uint32Array:Float32Array;$.__data=new te((T-j)/Float32Array.BYTES_PER_ELEMENT),$.__offset=j}}let P=T%I;return P>0&&(T+=I-P),M.__size=T,M.__cache={},this}function S(M,C){let T={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(T.boundary=4,T.storage=4):M.isVector2?(T.boundary=8,T.storage=8):M.isVector3||M.isColor?(T.boundary=16,T.storage=12):M.isVector4?(T.boundary=16,T.storage=16):M.isMatrix3?(T.boundary=16,T.storage=48):M.isMatrix4?(T.boundary=16,T.storage=64):M.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(T.boundary=16,T.storage=M.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",M),C===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function _(M){let C=M.target;C.removeEventListener("dispose",_),n.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function m(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:m}}var Hv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ii=null;function $v(){return ii===null&&(ii=new Po(Hv,16,16,Hi,Xn),ii.name="DFG_LUT",ii.minFilter=fn,ii.magFilter=fn,ii.wrapS=Jn,ii.wrapT=Jn,ii.generateMipmaps=!1,ii.needsUpdate=!0),ii}var Xl=class{constructor(e={}){let{canvas:t=Sf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:f=!1,outputBufferType:g=vn}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=a;let S=g,_=new Set([ul,hl,cl]),m=new Set([vn,$n,ir,us,ol,ll]),M=new Uint32Array(4),C=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[]},I=null,P=null,y=[],E=[],z=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,G=!1,$=null,Z=null,k=null,j=null;this._outputColorSpace=Rn;let te=0,Y=0,fe=null,ne=-1,ae=null,he=new Pt,Ie=new Pt,Oe=null,oe=new ht(0),Ee=0,Re=t.width,Ue=t.height,pe=1,De=null,dt=null,Be=new Pt(0,0,Re,Ue),qe=new Pt(0,0,Re,Ue),Qe=!1,le=new Oi,ve=new Lo,me=!1,Me=!1,se=new Et,Ke=new q,ke=new Pt,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nt=!1;function xe(){return fe===null?pe:1}let B=i;function Se(R,W){return t.getContext(R,W)}let Ve,rt,_e,Ye,Pe,U,u,h,v,w,b,O,F,D,L,K,A,V,H,ie,ee,ce,ge;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",ue,!1),B===null){let W="webgl2";if(B=Se(W,R),B===null)throw Se(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ze()}catch(R){throw t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),et("WebGLRenderer: "+R.message),R}function ze(){Ve=new ty(B),Ve.init(),ee=new Fv(B,Ve),rt=new $x(B,Ve,e,ee),_e=new Ov(B,Ve),rt.reversedDepthBuffer&&f&&_e.buffers.depth.setReversed(!0),Z=B.createFramebuffer(),k=B.createFramebuffer(),j=B.createFramebuffer(),Ye=new sy(B),Pe=new Sv,U=new Uv(B,Ve,_e,Pe,rt,ee,Ye),u=new ey(N),h=new a0(B),ce=new Gx(B,h),v=new ny(B,h,Ye,ce),w=new ay(B,v,h,ce,Ye),V=new ry(B,rt,U),L=new Wx(Pe),b=new vv(N,u,Ve,rt,ce,L),O=new Vv(N,Pe),F=new bv,D=new Cv(Ve),A=new Vx(N,u,_e,w,x,l),K=new Dv(N,w,rt),ge=new Gv(B,Ye,rt,_e),H=new Hx(B,Ve,Ye),ie=new iy(B,Ve,Ye),Ye.programs=b.programs,N.capabilities=rt,N.extensions=Ve,N.properties=Pe,N.renderLists=F,N.shadowMap=K,N.state=_e,N.info=Ye}S!==vn&&(z=new ly(S,t.width,t.height,o,s,r));let de=new au(N,B);this.xr=de,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let R=Ve.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Ve.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(R){R!==void 0&&(pe=R,this.setSize(Re,Ue,!1))},this.getSize=function(R){return R.set(Re,Ue)},this.setSize=function(R,W,re=!0){if(de.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}Re=R,Ue=W,t.width=Math.floor(R*pe),t.height=Math.floor(W*pe),re===!0&&(t.style.width=R+"px",t.style.height=W+"px"),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,R,W)},this.getDrawingBufferSize=function(R){return R.set(Re*pe,Ue*pe).floor()},this.setDrawingBufferSize=function(R,W,re){Re=R,Ue=W,pe=re,t.width=Math.floor(R*re),t.height=Math.floor(W*re),this.setViewport(0,0,R,W)},this.setEffects=function(R){if(S===vn){et("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let W=0;W<R.length;W++)if(R[W].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(he)},this.getViewport=function(R){return R.copy(Be)},this.setViewport=function(R,W,re,J){R.isVector4?Be.set(R.x,R.y,R.z,R.w):Be.set(R,W,re,J),_e.viewport(he.copy(Be).multiplyScalar(xe()).round())},this.getScissor=function(R){return R.copy(qe)},this.setScissor=function(R,W,re,J){R.isVector4?qe.set(R.x,R.y,R.z,R.w):qe.set(R,W,re,J),_e.scissor(Ie.copy(qe).multiplyScalar(xe()).round())},this.getScissorTest=function(){return Qe},this.setScissorTest=function(R){_e.setScissorTest(Qe=R)},this.setOpaqueSort=function(R){De=R},this.setTransparentSort=function(R){dt=R},this.getClearColor=function(R){return R.copy(A.getClearColor())},this.setClearColor=function(){A.setClearColor(...arguments)},this.getClearAlpha=function(){return A.getClearAlpha()},this.setClearAlpha=function(){A.setClearAlpha(...arguments)},this.clear=function(R=!0,W=!0,re=!0){let J=0;if(R){let Q=!1;if(fe!==null){let we=fe.texture.format;Q=_.has(we)}if(Q){let we=fe.texture.type,He=m.has(we),Te=A.getClearColor(),Ne=A.getClearAlpha(),Xe=Te.r,ot=Te.g,ft=Te.b;He?(M[0]=Xe,M[1]=ot,M[2]=ft,M[3]=Ne,B.clearBufferuiv(B.COLOR,0,M)):(C[0]=Xe,C[1]=ot,C[2]=ft,C[3]=Ne,B.clearBufferiv(B.COLOR,0,C))}else J|=B.COLOR_BUFFER_BIT}W&&(J|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&(J|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&B.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),$=R},this.dispose=function(){t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),A.dispose(),F.dispose(),D.dispose(),U.dispose(),Pe.dispose(),u.dispose(),w.dispose(),v.dispose(),ce.dispose(),ge.dispose(),b.dispose(),de.dispose(),de.removeEventListener("sessionstart",_n),de.removeEventListener("sessionend",En),Bn.stop()};function Ae(R){R.preventDefault(),Fh("WebGLRenderer: Context Lost."),G=!0}function Fe(){Fh("WebGLRenderer: Context Restored."),G=!1;let R=Ye.autoReset,W=K.enabled,re=K.autoUpdate,J=K.needsUpdate,Q=K.type;ze(),Ye.autoReset=R,K.enabled=W,K.autoUpdate=re,K.needsUpdate=J,K.type=Q}function ue(R){et("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Ge(R){let W=R.target;W.removeEventListener("dispose",Ge),at(W)}function at(R){yt(R),Pe.remove(R)}function yt(R){let W=Pe.get(R).programs;W!==void 0&&(W.forEach(function(re){b.releaseProgram(re)}),R.isShaderMaterial&&b.releaseShaderCache(R))}this.renderBufferDirect=function(R,W,re,J,Q,we){W===null&&(W=st);let He=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Te=lm(R,W,re,J,Q);_e.setMaterial(J,He);let Ne=re.index,Xe=1;if(J.wireframe===!0){if(Ne=v.getWireframeAttribute(re),Ne===void 0)return;Xe=2}let ot=re.drawRange,ft=re.attributes.position,$e=ot.start*Xe,pt=(ot.start+ot.count)*Xe;we!==null&&($e=Math.max($e,we.start*Xe),pt=Math.min(pt,(we.start+we.count)*Xe)),Ne!==null?($e=Math.max($e,0),pt=Math.min(pt,Ne.count)):ft!=null&&($e=Math.max($e,0),pt=Math.min(pt,ft.count));let zt=pt-$e;if(zt<0||zt===1/0)return;ce.setup(Q,J,Te,re,Ne);let wt,At=H;if(Ne!==null&&(wt=h.get(Ne),At=ie,At.setIndex(wt)),Q.isMesh)J.wireframe===!0?(_e.setLineWidth(J.wireframeLinewidth*xe()),At.setMode(B.LINES)):At.setMode(B.TRIANGLES);else if(Q.isLine){let en=J.linewidth;en===void 0&&(en=1),_e.setLineWidth(en*xe()),Q.isLineSegments?At.setMode(B.LINES):Q.isLineLoop?At.setMode(B.LINE_LOOP):At.setMode(B.LINE_STRIP)}else Q.isPoints?At.setMode(B.POINTS):Q.isSprite&&At.setMode(B.TRIANGLES);if(Q.isBatchedMesh)if(Ve.get("WEBGL_multi_draw"))At.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let en=Q._multiDrawStarts,We=Q._multiDrawCounts,cn=Q._multiDrawCount,vt=Ne?h.get(Ne).bytesPerElement:1,Xi=Pe.get(J).currentProgram.getUniforms();for(let tn=0;tn<cn;tn++)Xi.setValue(B,"_gl_DrawID",tn),At.render(en[tn]/vt,We[tn])}else if(Q.isInstancedMesh)At.renderInstances($e,zt,Q.count);else if(re.isInstancedBufferGeometry){let en=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,We=Math.min(re.instanceCount,en);At.renderInstances($e,zt,We)}else At.render($e,zt)};function Rt(R,W,re,J){$!==null&&R.isNodeMaterial&&$.setObject(J,R),me===!0&&L.setState(R,re,!1),R.transparent===!0&&R.side===Un&&R.forceSinglePass===!1?(R.side=mn,R.needsUpdate=!0,dr(R,W,J),R.side=Gi,R.needsUpdate=!0,dr(R,W,J),R.side=Un):dr(R,W,J)}this.compile=function(R,W,re=null){re===null&&(re=R),$!==null&&$.renderStart(R,W,re),P=D.get(re),P.init(W),E.push(P),re.traverseVisible(function(Q){Q.isLight&&Q.layers.test(W.layers)&&(P.pushLight(Q),Q.castShadow&&P.pushShadow(Q))}),R!==re&&R.traverseVisible(function(Q){Q.isLight&&Q.layers.test(W.layers)&&(P.pushLight(Q),Q.castShadow&&P.pushShadow(Q))}),P.setupLights(),$!==null&&$.updateLights(P.state.lightsArray),Me=this.localClippingEnabled,me=L.init(this.clippingPlanes,Me),me===!0&&L.setGlobalState(this.clippingPlanes,W),$!==null&&K.render(P.state.shadowsArray,re,W);let J=new Set;return R.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let we=Q.material;if(we)if(Array.isArray(we))for(let He=0;He<we.length;He++){let Te=we[He];Rt(Te,re,W,Q),J.add(Te)}else Rt(we,re,W,Q),J.add(we)}),P=E.pop(),$!==null&&$.renderEnd(),J},this.compileAsync=function(R,W,re=null){let J=this.compile(R,W,re);return new Promise(Q=>{function we(){if(J.forEach(function(He){let Ne=Pe.get(He).currentProgram;(Ne===void 0||Ne.isReady())&&J.delete(He)}),J.size===0){Q(R);return}setTimeout(we,10)}Ve.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let It=null;function Tt(R){It&&It(R)}function _n(){Bn.stop()}function En(){Bn.start()}let Bn=new np;Bn.setAnimationLoop(Tt),typeof self<"u"&&Bn.setContext(self),this.setAnimationLoop=function(R){It=R,de.setAnimationLoop(R),R===null?Bn.stop():Bn.start()},de.addEventListener("sessionstart",_n),de.addEventListener("sessionend",En),this.render=function(R,W){if(W!==void 0&&W.isCamera!==!0){et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;$!==null&&$.renderStart(R,W);let re=de.enabled===!0&&de.isPresenting===!0,J=z!==null&&(fe===null||re)&&z.begin(N,fe);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(W),W=de.getCamera()),R.isScene===!0&&R.onBeforeRender(N,R,W,fe),P=D.get(R,E.length),P.init(W),P.state.textureUnits=U.getTextureUnits(),E.push(P),se.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?ve.setFromArrayCamera(W):le.setFromProjectionMatrix(se,Dn,W.reversedDepth),Me=this.localClippingEnabled,me=L.init(this.clippingPlanes,Me),I=F.get(R,y.length),I.init(),y.push(I),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){let He=N.xr.getDepthSensingMesh();He!==null&&Wi(He,W,-1/0,N.sortObjects)}Wi(R,W,0,N.sortObjects),I.finish(),$!==null&&$.updateLights(P.state.lightsArray),N.sortObjects===!0&&I.sort(De,dt),nt=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,nt&&A.addToRenderList(I,R),this.info.autoReset===!0&&this.info.reset(),me===!0&&L.beginShadows();let Q=P.state.shadowsArray;if(K.render(Q,R,W),me===!0&&L.endShadows(),(J&&z.hasRenderPass())===!1){let He=I.opaque,Te=I.transmissive;if(P.setupLights(),W.isArrayCamera){let Ne=W.cameras;if(Te.length>0)for(let Xe=0,ot=Ne.length;Xe<ot;Xe++){let ft=Ne[Xe];Aa(He,Te,R,ft)}nt&&A.render(R);for(let Xe=0,ot=Ne.length;Xe<ot;Xe++){let ft=Ne[Xe];Ss(I,R,ft,ft.viewport)}}else Te.length>0&&Aa(He,Te,R,W),nt&&A.render(R),Ss(I,R,W)}fe!==null&&Y===0&&(U.updateMultisampleRenderTarget(fe),U.updateRenderTargetMipmap(fe)),J&&z.end(N),R.isScene===!0&&R.onAfterRender(N,R,W),ce.resetDefaultState(),ne=-1,ae=null,E.pop(),E.length>0?(P=E[E.length-1],U.setTextureUnits(P.state.textureUnits),me===!0&&L.setGlobalState(N.clippingPlanes,P.state.camera)):P=null,y.pop(),y.length>0?I=y[y.length-1]:I=null,$!==null&&$.renderEnd()};function Wi(R,W,re,J){if(R.visible===!1)return;if(R.layers.test(W.layers)){if(R.isGroup)re=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(W);else if(R.isLight)P.pushLight(R),R.castShadow&&P.pushShadow(R);else if(R.isSprite){let He=W.isArrayCamera?ve:le;if(!R.frustumCulled||R.intersectsFrustum(He)){J&&ke.setFromMatrixPosition(R.matrixWorld).applyMatrix4(se);let Te=w.update(R),Ne=R.material;Ne.visible&&I.push(R,Te,Ne,re,ke.z,null,W)}}else if(R.isMesh||R.isLine||R.isPoints){let He=W.isArrayCamera?ve:le;if(!R.frustumCulled||R.intersectsFrustum(He)){let Te=w.update(R),Ne=R.material;if(J&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ke.copy(R.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),ke.copy(Te.boundingSphere.center)),ke.applyMatrix4(R.matrixWorld).applyMatrix4(se)),Array.isArray(Ne)){let Xe=Te.groups;for(let ot=0,ft=Xe.length;ot<ft;ot++){let $e=Xe[ot],pt=Ne[$e.materialIndex];pt&&pt.visible&&I.push(R,Te,pt,re,ke.z,$e,W)}}else Ne.visible&&I.push(R,Te,Ne,re,ke.z,null,W)}}}let we=R.children;for(let He=0,Te=we.length;He<Te;He++)Wi(we[He],W,re,J)}function Ss(R,W,re,J){let{opaque:Q,transmissive:we,transparent:He}=R;P.setupLightsView(re),me===!0&&L.setGlobalState(N.clippingPlanes,re),J&&_e.viewport(he.copy(J)),Q.length>0&&Ta(Q,W,re),we.length>0&&Ta(we,W,re),He.length>0&&Ta(He,W,re),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function Aa(R,W,re,J){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[J.id]===void 0){let $e=Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[J.id]=new In(1,1,{generateMipmaps:!0,type:$e?Xn:vn,minFilter:vi,samples:Math.max(4,rt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mt.workingColorSpace})}let we=P.state.transmissionRenderTarget[J.id],He=J.viewport||he;we.setSize(He.z*N.transmissionResolutionScale,He.w*N.transmissionResolutionScale);let Te=N.getRenderTarget(),Ne=N.getActiveCubeFace(),Xe=N.getActiveMipmapLevel();N.setRenderTarget(we),N.getClearColor(oe),Ee=N.getClearAlpha(),Ee<1&&N.setClearColor(16777215,.5),N.clear(),nt&&A.render(re);let ot=N.toneMapping;N.toneMapping=ni;let ft=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),P.setupLightsView(J),me===!0&&L.setGlobalState(N.clippingPlanes,J),Ta(R,re,J),U.updateMultisampleRenderTarget(we),U.updateRenderTargetMipmap(we),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let pt=0,zt=W.length;pt<zt;pt++){let wt=W[pt],{object:At,geometry:en,material:We,group:cn}=wt;if(We.side===Un&&At.layers.test(J.layers)){let vt=We.side;We.side=mn,We.needsUpdate=!0,Eu(At,re,J,en,We,cn),We.side=vt,We.needsUpdate=!0,$e=!0}}$e===!0&&(U.updateMultisampleRenderTarget(we),U.updateRenderTargetMipmap(we))}N.setRenderTarget(Te,Ne,Xe),N.setClearColor(oe,Ee),ft!==void 0&&(J.viewport=ft),N.toneMapping=ot}function Ta(R,W,re){let J=W.isScene===!0?W.overrideMaterial:null;for(let Q=0,we=R.length;Q<we;Q++){let He=R[Q],{object:Te,geometry:Ne,group:Xe}=He,ot=He.material;ot.allowOverride===!0&&J!==null&&(ot=J),Te.layers.test(re.layers)&&Eu(Te,W,re,Ne,ot,Xe)}}function Eu(R,W,re,J,Q,we){$!==null&&Q.isNodeMaterial&&$.setObject(R,Q),R.onBeforeRender(N,W,re,J,Q,we),R.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Q.onBeforeRender(N,W,re,J,R,we),Q.transparent===!0&&Q.side===Un&&Q.forceSinglePass===!1?(Q.side=mn,Q.needsUpdate=!0,N.renderBufferDirect(re,W,J,Q,R,we),Q.side=Gi,Q.needsUpdate=!0,N.renderBufferDirect(re,W,J,Q,R,we),Q.side=Un):N.renderBufferDirect(re,W,J,Q,R,we),R.onAfterRender(N,W,re,J,Q,we)}function Au(R){let W=0;for(let re of R)re.texture!==null&&W++;return W}function dr(R,W,re){W.isScene!==!0&&(W=st);let J=Pe.get(R),Q=P.state.lights,we=P.state.shadowsArray,He=Q.state.version,Te=b.getParameters(R,Q.state,we,W,re,P.state.lightProbeGridArray),Ne=b.getProgramCacheKey(Te),Xe=J.programs;J.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?W.environment:null,J.fog=W.fog;let ot=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;J.envMap=u.get(R.envMap||J.environment,ot),J.envMapRotation=J.environment!==null&&R.envMap===null?W.environmentRotation:R.envMapRotation,Xe===void 0&&(R.addEventListener("dispose",Ge),Xe=new Map,J.programs=Xe,J.programVariants=new Map);let ft=Xe.get(Ne);if(ft!==void 0){if(J.currentProgram===ft&&J.lightsStateVersion===He)return wu(R,Te),ft}else Te.uniforms=b.getUniforms(R),$!==null&&R.isNodeMaterial&&$.build(R,re,Te),R.onBeforeCompile(Te,N),ft=b.acquireProgram(Te,Ne),Xe.set(Ne,ft),J.uniforms=Te.uniforms;let $e=J.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&($e.clippingPlanes=L.uniform),wu(R,Te),J.needsLights=hm(R),J.lightsStateVersion=He,J.needsLights&&($e.ambientLightColor.value=Q.state.ambient,$e.lightProbe.value=Q.state.probe,$e.sunLights.value=Q.state.sun,$e.sunLightShadows.value=Q.state.sunShadow,$e.directionalLights.value=Q.state.directional,$e.directionalLightShadows.value=Q.state.directionalShadow,$e.spotLights.value=Q.state.spot,$e.spotLightShadows.value=Q.state.spotShadow,$e.rectAreaLights.value=Q.state.rectArea,$e.ltc_1.value=Q.state.rectAreaLTC1,$e.ltc_2.value=Q.state.rectAreaLTC2,$e.pointLights.value=Q.state.point,$e.pointLightShadows.value=Q.state.pointShadow,$e.hemisphereLights.value=Q.state.hemi,$e.sunShadowMatrix.value=Q.state.sunShadowMatrix,$e.sunShadowCascade.value=Q.state.sunShadowCascade,$e.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,$e.spotLightMatrix.value=Q.state.spotLightMatrix,$e.spotLightMap.value=Q.state.spotLightMap,$e.pointShadowMatrix.value=Q.state.pointShadowMatrix),J.numLightProbeGrids=Au(P.state.lightProbeGridArray),J.currentProgram=ft,J.uniformsList=null,ft}function om(R,W,re,J,Q){let we=Pe.get(R),He=we.currentProgram.id+","+J+","+Q,Te=we.programVariants.get(He);return Te===void 0?(Te=dr(R,W,re),we.programVariants.set(He,Te)):(we.currentProgram=Te,we.uniformsList=null,we.outputColorSpace=J,we.toneMapping=Q),Te}function Tu(R){if(R.uniformsList===null){let W=R.currentProgram.getUniforms();R.uniformsList=sr.seqWithValue(W.seq,R.uniforms)}return R.uniformsList}function wu(R,W){let re=Pe.get(R);re.outputColorSpace=W.outputColorSpace,re.batching=W.batching,re.batchingColor=W.batchingColor,re.instancing=W.instancing,re.instancingColor=W.instancingColor,re.instancingMorph=W.instancingMorph,re.skinning=W.skinning,re.morphTargets=W.morphTargets,re.morphNormals=W.morphNormals,re.morphColors=W.morphColors,re.morphTargetsCount=W.morphTargetsCount,re.numClippingPlanes=W.numClippingPlanes,re.numIntersection=W.numClipIntersection,re.vertexAlphas=W.vertexAlphas,re.vertexTangents=W.vertexTangents,re.toneMapping=W.toneMapping}function lm(R,W,re,J,Q){W.isScene!==!0&&(W=st),U.resetTextureUnits();let we=W.fog,He=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?W.environment:null,Te=fe===null?N.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:mt.workingColorSpace,Ne=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Xe=u.get(J.envMap||He,Ne),ot=J.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,ft=!!re.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),$e=!!re.morphAttributes.position,pt=!!re.morphAttributes.normal,zt=!!re.morphAttributes.color,wt=ni;J.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(wt=N.toneMapping);let At=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,en=At!==void 0?At.length:0,We=Pe.get(J),cn=P.state.lights;if(me===!0&&(Me===!0||R!==ae)){let Nt=R===ae&&J.id===ne;L.setState(J,R,Nt)}let vt=!1,Xi=!1;J.version===We.__version?We.needsLights&&We.lightsStateVersion!==cn.state.version||Q.isBatchedMesh&&We.batching===!1||!Q.isBatchedMesh&&We.batching===!0||Q.isBatchedMesh&&We.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&We.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&We.instancing===!1||!Q.isInstancedMesh&&We.instancing===!0||Q.isSkinnedMesh&&We.skinning===!1||!Q.isSkinnedMesh&&We.skinning===!0||Q.isInstancedMesh&&We.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&We.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&We.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&We.instancingMorph===!1&&Q.morphTexture!==null||We.envMap!==Xe||J.fog===!0&&We.fog!==we||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==L.numPlanes||We.numIntersection!==L.numIntersection)||We.vertexAlphas!==ot||We.vertexTangents!==ft||We.morphTargets!==$e||We.morphNormals!==pt||We.morphColors!==zt||We.morphTargetsCount!==en||We.numLightProbeGrids!==Au(P.state.lightProbeGridArray)?vt=!0:(We.outputColorSpace!==Te||We.toneMapping!==wt)&&(Xi=!0):(vt=!0,We.__version=J.version);let tn=We.currentProgram;(vt===!0||Xi===!0)&&(tn=Xi===!0?om(J,W,Q,Te,wt):dr(J,W,Q),$&&J.isNodeMaterial&&$.onUpdateProgram(J,tn,We));let wa=!1,Ei=!1,qi=!1,xt=tn.getUniforms(),Zt=We.uniforms;if(_e.useProgram(tn.program)&&(wa=!0,Ei=!0,qi=!0),J.id!==ne&&(ne=J.id,Ei=!0),wa||ae!==R){_e.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),xt.setValue(B,"projectionMatrix",R.projectionMatrix),xt.setValue(B,"viewMatrix",R.matrixWorldInverse);let qt=xt.map.cameraPosition;qt!==void 0&&qt.setValue(B,Ke.setFromMatrixPosition(R.matrixWorld)),rt.logarithmicDepthBuffer&&xt.setValue(B,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&xt.setValue(B,"isOrthographic",R.isOrthographicCamera===!0),ae!==R&&(ae=R,Ei=!0,qi=!0)}if(We.needsLights&&(cn.state.sunShadowMap.length>0&&xt.setValue(B,"sunShadowMap",cn.state.sunShadowMap,U),cn.state.directionalShadowMap.length>0&&xt.setValue(B,"directionalShadowMap",cn.state.directionalShadowMap,U),cn.state.spotShadowMap.length>0&&xt.setValue(B,"spotShadowMap",cn.state.spotShadowMap,U),cn.state.pointShadowMap.length>0&&xt.setValue(B,"pointShadowMap",cn.state.pointShadowMap,U)),Q.isSkinnedMesh){xt.setOptional(B,Q,"bindMatrix"),xt.setOptional(B,Q,"bindMatrixInverse");let Nt=Q.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),xt.setValue(B,"boneTexture",Nt.boneTexture,U))}Q.isBatchedMesh&&(xt.setOptional(B,Q,"batchingTexture"),xt.setValue(B,"batchingTexture",Q._matricesTexture,U),xt.setOptional(B,Q,"batchingIdTexture"),xt.setValue(B,"batchingIdTexture",Q._indirectTexture,U),xt.setOptional(B,Q,"batchingColorTexture"),Q._colorsTexture!==null&&xt.setValue(B,"batchingColorTexture",Q._colorsTexture,U));let zn=re.morphAttributes;if((zn.position!==void 0||zn.normal!==void 0||zn.color!==void 0)&&V.update(Q,re,tn),(Ei||We.receiveShadow!==Q.receiveShadow)&&(We.receiveShadow=Q.receiveShadow,xt.setValue(B,"receiveShadow",Q.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&W.environment!==null&&(Zt.envMapIntensity.value=W.environmentIntensity),Zt.dfgLUT!==void 0&&(Zt.dfgLUT.value=$v()),Ei){if(xt.setValue(B,"toneMappingExposure",N.toneMappingExposure),We.needsLights&&cm(Zt,qi),we&&J.fog===!0&&O.refreshFogUniforms(Zt,we),O.refreshMaterialUniforms(Zt,J,pe,Ue,P.state.transmissionRenderTarget[R.id]),We.needsLights&&We.numLightProbeGrids>0){let Nt=T,qt=0;for(let ai of P.state.lightProbeGridArray)ai.texture!==null&&(Nt.textures[qt]=ai.texture,Nt.min[qt]=ai.boundingBox.min,Nt.max[qt]=ai.boundingBox.max,Nt.resolution[qt]=ai.resolution,qt++);for(let ai in Nt)Nt[ai].length=qt;Zt.probesSH.value=Nt.textures,Zt.probesMin.value=Nt.min,Zt.probesMax.value=Nt.max,Zt.probesResolution.value=Nt.resolution}sr.upload(B,Tu(We),Zt,U)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(sr.upload(B,Tu(We),Zt,U),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&xt.setValue(B,"center",Q.center),xt.setValue(B,"modelViewMatrix",Q.modelViewMatrix),xt.setValue(B,"normalMatrix",Q.normalMatrix),xt.setValue(B,"modelMatrix",Q.matrixWorld),J.uniformsGroups!==void 0){let Nt=J.uniformsGroups;for(let qt=0,ai=Nt.length;qt<ai;qt++){let Cu=Nt[qt];ge.update(Cu,tn),ge.bind(Cu,tn)}}return tn}function cm(R,W){R.ambientLightColor.needsUpdate=W,R.lightProbe.needsUpdate=W,R.sunLights.needsUpdate=W,R.sunLightShadows.needsUpdate=W,R.directionalLights.needsUpdate=W,R.directionalLightShadows.needsUpdate=W,R.pointLights.needsUpdate=W,R.pointLightShadows.needsUpdate=W,R.spotLights.needsUpdate=W,R.spotLightShadows.needsUpdate=W,R.rectAreaLights.needsUpdate=W,R.hemisphereLights.needsUpdate=W}function hm(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return te},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return fe},this.setRenderTargetTextures=function(R,W,re){let J=Pe.get(R);J.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Pe.get(R.texture).__webglTexture=W,Pe.get(R.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:re,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,W){let re=Pe.get(R);re.__webglFramebuffer=W,re.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(R,W=0,re=0){fe=R,te=W,Y=re;let J=null,Q=!1,we=!1;if(R){let Te=Pe.get(R);if(Te.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(B.FRAMEBUFFER,Te.__webglFramebuffer),he.copy(R.viewport),Ie.copy(R.scissor),Oe=R.scissorTest,_e.viewport(he),_e.scissor(Ie),_e.setScissorTest(Oe),ne=-1;return}else if(Te.__webglFramebuffer===void 0)U.setupRenderTarget(R);else if(Te.__hasExternalTextures)U.rebindTextures(R,Pe.get(R.texture).__webglTexture,Pe.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ot=R.depthTexture;if(Te.__boundDepthTexture!==ot){if(ot!==null&&Pe.has(ot)&&(R.width!==ot.image.width||R.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(R)}}let Ne=R.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(we=!0);let Xe=Pe.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Xe[W])?J=Xe[W][re]:J=Xe[W],Q=!0):R.samples>0&&U.useMultisampledRTT(R)===!1?J=Pe.get(R).__webglMultisampledFramebuffer:Array.isArray(Xe)?J=Xe[re]:J=Xe,he.copy(R.viewport),Ie.copy(R.scissor),Oe=R.scissorTest}else he.copy(Be).multiplyScalar(pe).floor(),Ie.copy(qe).multiplyScalar(pe).floor(),Oe=Qe;if(re!==0&&(J=Z),_e.bindFramebuffer(B.FRAMEBUFFER,J)&&_e.drawBuffers(R,J),_e.viewport(he),_e.scissor(Ie),_e.setScissorTest(Oe),Q){let Te=Pe.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+W,Te.__webglTexture,re)}else if(we){let Te=W;for(let Ne=0;Ne<R.textures.length;Ne++){let Xe=Pe.get(R.textures[Ne]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ne,Xe.__webglTexture,re,Te)}}else if(R!==null&&re!==0){let Te=Pe.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Te.__webglTexture,re)}ne=-1};function Ru(R){let W=Pe.get(R);return(W.__readFormat!==R.format||W.__readType!==R.type)&&(W.__readFormat=R.format,W.__readType=R.type,W.__formatReadable=rt.textureFormatReadable(R.format),W.__typeReadable=rt.textureTypeReadable(R.type)),W}this.readRenderTargetPixels=function(R,W,re,J,Q,we,He,Te=0){if(!(R&&R.isWebGLRenderTarget)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=Pe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&He!==void 0&&(Ne=Ne[He],Array.isArray(Ne)&&(Ne=Ne[0])),Ne){_e.bindFramebuffer(B.FRAMEBUFFER,Ne);try{let Xe=R.textures[Te],ot=Xe.format,ft=Xe.type;R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Te);let $e=Ru(Xe);if($e.__formatReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($e.__typeReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=R.width-J&&re>=0&&re<=R.height-Q&&B.readPixels(W,re,J,Q,ee.convert(ot),ee.convert(ft),we)}finally{let Xe=fe!==null?Pe.get(fe).__webglFramebuffer:null;_e.bindFramebuffer(B.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(R,W,re,J,Q,we,He,Te=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=Pe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&He!==void 0&&(Ne=Ne[He],Array.isArray(Ne)&&(Ne=Ne[0])),Ne)if(W>=0&&W<=R.width-J&&re>=0&&re<=R.height-Q){_e.bindFramebuffer(B.FRAMEBUFFER,Ne);let Xe=R.textures[Te],ot=Xe.format,ft=Xe.type;R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Te);let $e=Ru(Xe);if($e.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($e.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,pt),B.bufferData(B.PIXEL_PACK_BUFFER,we.byteLength,B.STREAM_READ),B.readPixels(W,re,J,Q,ee.convert(ot),ee.convert(ft),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let zt=fe!==null?Pe.get(fe).__webglFramebuffer:null;_e.bindFramebuffer(B.FRAMEBUFFER,zt);let wt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await bf(B,wt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,pt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,we),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(pt),B.deleteSync(wt),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,W=null,re=0){let J=Math.pow(2,-re),Q=Math.floor(R.image.width*J),we=Math.floor(R.image.height*J),He=W!==null?W.x:0,Te=W!==null?W.y:0;U.setTexture2D(R,0),B.copyTexSubImage2D(B.TEXTURE_2D,re,0,0,He,Te,Q,we),_e.unbindTexture()},this.copyTextureToTexture=function(R,W,re=null,J=null,Q=0,we=0){let He,Te,Ne,Xe,ot,ft,$e,pt,zt,wt=R.isCompressedTexture?R.mipmaps[we]:R.image;if(re!==null)He=re.max.x-re.min.x,Te=re.max.y-re.min.y,Ne=re.isBox3?re.max.z-re.min.z:1,Xe=re.min.x,ot=re.min.y,ft=re.isBox3?re.min.z:0;else{let xt=Math.pow(2,-Q);He=Math.floor(wt.width*xt),Te=Math.floor(wt.height*xt),R.isDataArrayTexture?Ne=wt.depth:R.isData3DTexture?Ne=Math.floor(wt.depth*xt):Ne=1,Xe=0,ot=0,ft=0}J!==null?($e=J.x,pt=J.y,zt=J.z):($e=0,pt=0,zt=0);let At=ee.convert(W.format),en=ee.convert(W.type),We;W.isData3DTexture?(U.setTexture3D(W,0),We=B.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(U.setTexture2DArray(W,0),We=B.TEXTURE_2D_ARRAY):(U.setTexture2D(W,0),We=B.TEXTURE_2D),_e.activeTexture(B.TEXTURE0),_e.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,W.flipY),_e.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),_e.pixelStorei(B.UNPACK_ALIGNMENT,W.unpackAlignment);let cn=_e.getParameter(B.UNPACK_ROW_LENGTH),vt=_e.getParameter(B.UNPACK_IMAGE_HEIGHT),Xi=_e.getParameter(B.UNPACK_SKIP_PIXELS),tn=_e.getParameter(B.UNPACK_SKIP_ROWS),wa=_e.getParameter(B.UNPACK_SKIP_IMAGES);_e.pixelStorei(B.UNPACK_ROW_LENGTH,wt.width),_e.pixelStorei(B.UNPACK_IMAGE_HEIGHT,wt.height),_e.pixelStorei(B.UNPACK_SKIP_PIXELS,Xe),_e.pixelStorei(B.UNPACK_SKIP_ROWS,ot),_e.pixelStorei(B.UNPACK_SKIP_IMAGES,ft);let Ei=R.isDataArrayTexture||R.isData3DTexture,qi=W.isDataArrayTexture||W.isData3DTexture;if(R.isDepthTexture){let xt=Pe.get(R),Zt=Pe.get(W),zn=Pe.get(xt.__renderTarget),Nt=Pe.get(Zt.__renderTarget);_e.bindFramebuffer(B.READ_FRAMEBUFFER,zn.__webglFramebuffer),_e.bindFramebuffer(B.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let qt=0;qt<Ne;qt++)Ei&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Pe.get(R).__webglTexture,Q,ft+qt),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Pe.get(W).__webglTexture,we,zt+qt)),B.blitFramebuffer(Xe,ot,Xe+He,ot+Te,$e,pt,$e+He,pt+Te,B.DEPTH_BUFFER_BIT,B.NEAREST);_e.bindFramebuffer(B.READ_FRAMEBUFFER,null),_e.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Q!==0||R.isRenderTargetTexture||Pe.has(R)){let xt=Pe.get(R),Zt=Pe.get(W);_e.bindFramebuffer(B.READ_FRAMEBUFFER,k),_e.bindFramebuffer(B.DRAW_FRAMEBUFFER,j);for(let zn=0;zn<Ne;zn++)Ei?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,xt.__webglTexture,Q,ft+zn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,xt.__webglTexture,Q),qi?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Zt.__webglTexture,we,zt+zn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Zt.__webglTexture,we),Q!==0?B.blitFramebuffer(Xe,ot,Xe+He,ot+Te,$e,pt,$e+He,pt+Te,B.COLOR_BUFFER_BIT,B.NEAREST):qi?B.copyTexSubImage3D(We,we,$e,pt,zt+zn,Xe,ot,He,Te):B.copyTexSubImage2D(We,we,$e,pt,Xe,ot,He,Te);_e.bindFramebuffer(B.READ_FRAMEBUFFER,null),_e.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else qi?R.isDataTexture||R.isData3DTexture?B.texSubImage3D(We,we,$e,pt,zt,He,Te,Ne,At,en,wt.data):W.isCompressedArrayTexture?B.compressedTexSubImage3D(We,we,$e,pt,zt,He,Te,Ne,At,wt.data):B.texSubImage3D(We,we,$e,pt,zt,He,Te,Ne,At,en,wt):R.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,we,$e,pt,He,Te,At,en,wt.data):R.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,we,$e,pt,wt.width,wt.height,At,wt.data):B.texSubImage2D(B.TEXTURE_2D,we,$e,pt,He,Te,At,en,wt);_e.pixelStorei(B.UNPACK_ROW_LENGTH,cn),_e.pixelStorei(B.UNPACK_IMAGE_HEIGHT,vt),_e.pixelStorei(B.UNPACK_SKIP_PIXELS,Xi),_e.pixelStorei(B.UNPACK_SKIP_ROWS,tn),_e.pixelStorei(B.UNPACK_SKIP_IMAGES,wa),we===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&B.generateMipmap(We),_e.unbindTexture()},this.initRenderTarget=function(R){Pe.get(R).__webglFramebuffer===void 0&&U.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?U.setTextureCube(R,0):R.isData3DTexture?U.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?U.setTexture2DArray(R,0):U.setTexture2D(R,0),_e.unbindTexture()},this.resetState=function(){te=0,Y=0,fe=null,_e.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};var fp={type:"change"},lu={type:"start"},mp={type:"end"},jl=new Di,pp=new un,Wv=Math.cos(70*pa.DEG2RAD),Xt=new q,Sn=2*Math.PI,Mt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ou=1e-6,Zl=class extends ra{constructor(e,t=null){super(e,t),this.state=Mt.NONE,this.target=new q,this.cursor=new q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ki.ROTATE,MIDDLE:ki.DOLLY,RIGHT:ki.PAN},this.touches={ONE:Vi.ROTATE,TWO:Vi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new q,this._lastQuaternion=new Cn,this._lastTargetPosition=new q,this._quat=new Cn().setFromUnitVectors(e.up,new q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Qs,this._sphericalDelta=new Qs,this._scale=1,this._panOffset=new q,this._rotateStart=new ye,this._rotateEnd=new ye,this._rotateDelta=new ye,this._panStart=new ye,this._panEnd=new ye,this._panDelta=new ye,this._dollyStart=new ye,this._dollyEnd=new ye,this._dollyDelta=new ye,this._dollyDirection=new q,this._mouse=new ye,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=qv.bind(this),this._onPointerDown=Xv.bind(this),this._onPointerUp=Yv.bind(this),this._onContextMenu=tS.bind(this),this._onMouseWheel=Jv.bind(this),this._onKeyDown=Kv.bind(this),this._onTouchStart=Qv.bind(this),this._onTouchMove=eS.bind(this),this._onMouseDown=jv.bind(this),this._onMouseMove=Zv.bind(this),this._interceptControlDown=nS.bind(this),this._interceptControlUp=iS.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Mt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(fp),this.update(),this.state=Mt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Xt.copy(t).sub(this.target),Xt.applyQuaternion(this._quat),this._spherical.setFromVector3(Xt),this.autoRotate&&this.state===Mt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Sn:i>Math.PI&&(i-=Sn),s<-Math.PI?s+=Sn:s>Math.PI&&(s-=Sn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Xt.setFromSpherical(this._spherical),Xt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Xt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Xt.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new q(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new q(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Xt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(jl.origin.copy(this.object.position),jl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(jl.direction))<Wv?this.object.lookAt(this.target):(pp.setFromNormalAndCoplanarPoint(this.object.up,this.target),jl.intersectPlane(pp,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ou||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ou||this._lastTargetPosition.distanceToSquared(this.target)>ou?(this.dispatchEvent(fp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Sn/60*this.autoRotateSpeed*e:Sn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Xt.setFromMatrixColumn(t,0),Xt.multiplyScalar(-e),this._panOffset.add(Xt)}_panUp(e,t){this.screenSpacePanning===!0?Xt.setFromMatrixColumn(t,1):(Xt.setFromMatrixColumn(t,0),Xt.crossVectors(this.object.up,Xt)),Xt.multiplyScalar(e),this._panOffset.add(Xt)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Xt.copy(s).sub(this.target);let r=Xt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Sn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Sn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Sn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Sn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ye,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function Xv(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function qv(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Yv(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(mp),this.state=Mt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function jv(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ki.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Mt.DOLLY;break;case ki.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Mt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Mt.ROTATE}break;case ki.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Mt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Mt.PAN}break;default:this.state=Mt.NONE}this.state!==Mt.NONE&&this.dispatchEvent(lu)}function Zv(n){switch(this.state){case Mt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Mt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Mt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Jv(n){this.enabled===!1||this.enableZoom===!1||this.state!==Mt.NONE||(n.preventDefault(),this.dispatchEvent(lu),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(mp))}function Kv(n){this.enabled!==!1&&this._handleKeyDown(n)}function Qv(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Vi.ROTATE:if(this.enableRotate===!1){this.state=Mt.NONE;break}this._handleTouchStartRotate(n),this.state=Mt.TOUCH_ROTATE;break;case Vi.PAN:if(this.enablePan===!1){this.state=Mt.NONE;break}this._handleTouchStartPan(n),this.state=Mt.TOUCH_PAN;break;default:this.state=Mt.NONE}break;case 2:switch(this.touches.TWO){case Vi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Mt.TOUCH_DOLLY_PAN;break;case Vi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Mt.TOUCH_DOLLY_ROTATE;break;default:this.state=Mt.NONE}break;default:this.state=Mt.NONE}this.state!==Mt.NONE&&this.dispatchEvent(lu)}function eS(n){switch(this._trackPointer(n),this.state){case Mt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Mt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Mt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Mt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Mt.NONE}}function tS(n){this.enabled!==!1&&n.preventDefault()}function nS(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function iS(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Jl=class extends Ht{constructor(e=document.createElement("div")){super(),this.isCSS2DObject=!0,this.element=e,this.element.style.position="absolute",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.center=new ye(.5,.5),this.rotation2D=0,this.addEventListener("removed",function(){this.traverse(function(t){t.element&&t.element instanceof t.element.ownerDocument.defaultView.Element&&t.element.parentNode!==null&&t.element.remove()})})}copy(e,t){return super.copy(e,t),this.element=e.element.cloneNode(!0),this.center=e.center,this.rotation2D=e.rotation2D,this}},ar=new q,gp=new Et,_p=new Et,xp=new q,yp=new q,Kl=class{constructor(e={}){let t=this,i,s,r,a,o={objects:new WeakMap},l=e.element!==void 0?e.element:document.createElement("div");l.style.overflow="hidden",this.domElement=l,this.sortObjects=!0,this.getSize=function(){return{width:i,height:s}},this.render=function(x,S){x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),S.parent===null&&S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),gp.copy(S.matrixWorldInverse),_p.multiplyMatrices(S.projectionMatrix,gp),d(x,x,S),this.sortObjects&&g(x)},this.setSize=function(x,S){i=x,s=S,r=i/2,a=s/2,l.style.width=x+"px",l.style.height=S+"px"};function c(x){x.isCSS2DObject&&(x.element.style.display="none");for(let S=0,_=x.children.length;S<_;S++)c(x.children[S])}function d(x,S,_){if(x.visible===!1){c(x);return}if(x.isCSS2DObject){ar.setFromMatrixPosition(x.matrixWorld),ar.applyMatrix4(_p);let m=ar.z>=-1&&ar.z<=1&&x.layers.test(_.layers)===!0,M=x.element;if(M.style.display=m===!0?"":"none",m===!0){x.onBeforeRender(t,S,_);let T=100*x.center.x,I=100*x.center.y;M.style.transformOrigin=`${T}% ${I}%`;let P=-x.rotation2D,y=ar.x*r+r,E=-ar.y*a+a;M.style.transform=`translate(${-T}%, ${-I}%) translate(${y}px, ${E}px) rotate(${P}rad)`,M.parentNode!==l&&l.appendChild(M),x.onAfterRender(t,S,_)}let C={distanceToCameraSquared:p(_,x)};o.objects.set(x,C)}for(let m=0,M=x.children.length;m<M;m++)d(x.children[m],S,_)}function p(x,S){return xp.setFromMatrixPosition(x.matrixWorld),yp.setFromMatrixPosition(S.matrixWorld),xp.distanceToSquared(yp)}function f(x){let S=[];return x.traverseVisible(function(_){_.isCSS2DObject&&S.push(_)}),S}function g(x){let S=f(x).sort(function(m,M){if(m.renderOrder!==M.renderOrder)return M.renderOrder-m.renderOrder;let C=o.objects.get(m).distanceToCameraSquared,T=o.objects.get(M).distanceToCameraSquared;return C-T}),_=S.length;for(let m=0,M=S.length;m<M;m++)S[m].element.style.zIndex=_-m}}};var cu={on:!1,zona:"C",entorno:"IV",altura:10,sistema:"CONF-39-A",eje:60},bi={alto:[300,4e3],altura:[1,200]},Sp={I:"I \xB7 borde del mar o de un lago",II:"II \xB7 terreno rural llano sin obst\xE1culos",III:"III \xB7 zona rural con algunos obst\xE1culos",IV:"IV \xB7 zona urbana, industrial o forestal",V:"V \xB7 centro de ciudad con edificios en altura"};function ps(){let n=globalThis.AISLANTECH_VIENTO;if(!n||!n.SISTEMAS)throw new Error("Falta datos/persianas-viento.js");return n}function Mp(n,e,t=ps()){let i=t.CTE_PARAMS[e];if(!i)return 1;let s=i.k*Math.log(Math.max(n,i.Z)/i.L);return Math.max(s*(s+7*i.k),1)}var sS=(n,e,t,i=ps())=>.5*1.25*n*n*Mp(e,t,i)*i.CP_PERSIANA;function rS(n,e=ps()){for(let[t,i]of e.CLASES)if(n>=i)return t;return null}function aS(n,e,t){let i=n.viento,s=Object.keys(i).map(Number).sort((d,p)=>d-p),r=d=>i[d][t]||0;if(s.length===1)return{ancho:r(s[0]),fuera:e>s[0]};let a=s[0],o=s[s.length-1],l=r(a),c=r(o);return e<=a?{ancho:l,fuera:!1}:e>o?{ancho:null,fuera:!0}:{ancho:l+(c-l)*(e-a)/(o-a),fuera:!1}}var Ql=(n,e,t)=>Math.sqrt(t*t+e*n);function bp(n,e=ps()){let t=e.SISTEMAS[n];return t?{nombre:n,alto:t.cobertura,espesor:t.k*Math.PI/4,k:t.k}:null}var ms=n=>Number.isFinite(n)&&n>=bi.alto[0]&&n<=bi.alto[1];function vp(n,e,t,i,s,r,a,o){let l=Ql(s,n.k,t),c={sistema:e,eje:t,ancho:i,alto:s,D:l,camara:r,cabe:l<=r};if(a.on){let d=o.VB_ZONA[a.zona],p=sS(d,a.altura,a.entorno,o),f=rS(p,o),g=f||"V2",{ancho:x,fuera:S}=aS(n,s,g);c.viento={zona:a.zona,vb:d,entorno:a.entorno,altura:a.altura,ce:Mp(a.altura,a.entorno,o),pa:p,clase:f,claseCalc:g,anchoMax:x,fuera:S,panos:S?null:Math.ceil(i/x)}}return c.estado=c.cabe?c.viento?c.viento.fuera?"consultar":c.viento.panos>1?"panos":"ok":"ok":"no-cabe",c}function Ep({ancho:n,alto:e},t,i,s=ps()){let r=s.SISTEMAS[i.sistema];if(!r||!ms(e)||!(n>0)||!(t>0))return null;let a=vp(r,i.sistema,i.eje,n,e,t,i,s);if(a.estado!=="ok")for(let o of[i.eje,...s.EJES.filter(l=>l!==i.eje)]){let l=Object.entries(s.SISTEMAS).map(([c,d])=>vp(d,c,o,n,e,t,i,s)).filter(c=>c.estado==="ok");if(l.length){l.sort((c,d)=>c.D-d.D||c.sistema.localeCompare(d.sistema)),a.alternativa={sistema:l[0].sistema,eje:o,D:l[0].D};break}}return a}var Ap={on:!0,alto:1200,cierre:.5};function ec(n){let e=bp(n.sistema)||{nombre:"lama",alto:39,espesor:10*Math.PI/4,k:10},t=n.eje||60;return{D:Ql(n.alto*(1-n.cierre),e.k,t),Dmax:Ql(n.alto,e.k,t),lama:e}}var je={WebGLRenderer:Xl,Scene:Pr,PerspectiveCamera:dn,HemisphereLight:ea,DirectionalLight:ia,Group:pi,MeshStandardMaterial:Jr,MeshBasicMaterial:Ys,LineBasicMaterial:js,DoubleSide:Un,Raycaster:sa,Vector2:ye,Vector3:q,Shape:as,Path:rs,ExtrudeGeometry:Yr,ShapeGeometry:Zr,Mesh:On,LineSegments:Dr,EdgesGeometry:kr,BoxGeometry:Ui,BufferGeometry:pn,Line:ss,LineLoop:Or,Box3:ei,MathUtils:pa,Plane:un,Color:ht,CylinderGeometry:zr},Tp={EPS:{color:15001578,roughness:.92,metalness:0},OSB:{color:13214247,roughness:.8,metalness:0},ACERO:{color:11121597,roughness:.35,metalness:.6},ACUSTICA:{color:6111287,roughness:.7,metalness:0},NEOPOR:{color:10988980,roughness:.95,metalness:0},PYL:{color:16777215,roughness:.95,metalness:0,transparent:!0,opacity:.55},MURO:{color:11902854,roughness:1,metalness:0,transparent:!0,opacity:.3,depthWrite:!1},FORJADO:{color:10133670,roughness:1,metalness:0,transparent:!0,opacity:.28,depthWrite:!1},MARCO:{color:5988712,roughness:.5,metalness:.2},VIDRIO:{color:10474479,roughness:.05,metalness:0,transparent:!0,opacity:.28,depthWrite:!1},LAMA:{color:14014941,roughness:.5,metalness:.25},LAMA_KO:{color:15037299,roughness:.5,metalness:.1},GUIA:{color:9080983,roughness:.4,metalness:.5}},oS={EPS:"EPS",OSB:"Tablero OSB",ACERO:"Acero galvanizado 0,5 mm",ACUSTICA:"L\xE1mina ac\xFAstica de alta densidad",NEOPOR:"EPS grafitado (recrecido)",PYL:"Placa de yeso laminado (obra, solo c\xE1lculo)",MURO:"Muro (referencia, solo 3D)",FORJADO:"Forjado (referencia, solo 3D)",MARCO:"Carpinter\xEDa",VIDRIO:"Vidrio",LAMA:"Persiana",LAMA_KO:"Persiana",GUIA:"Gu\xEDa"},tc=class{constructor(e,t){this.el=e,this.tip=t,this.renderer=new je.WebGLRenderer({antialias:!0,preserveDrawingBuffer:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setClearColor(16251130),this.renderer.localClippingEnabled=!0,this.plano=new je.Plane(new je.Vector3(0,0,1),0),e.appendChild(this.renderer.domElement),this.etq=new Kl,this.etq.domElement.className="etiquetas3d",e.appendChild(this.etq.domElement),this.scene=new je.Scene,this.camera=new je.PerspectiveCamera(32,1,1,1e5),this.controls=new Zl(this.camera,this.etq.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.12,this.scene.add(new je.HemisphereLight(16777215,9080726,1.6));let i=new je.DirectionalLight(16777215,1.6);i.position.set(-1500,2500,1800),this.scene.add(i);let s=new je.DirectionalLight(16777215,.5);s.position.set(1500,800,-2e3),this.scene.add(s),this.grupo=new je.Group,this.scene.add(this.grupo),this.mats=Object.fromEntries(Object.entries(Tp).map(([a,o])=>[a,new je.MeshStandardMaterial({...o,side:je.DoubleSide,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})])),this.matArista=new je.LineBasicMaterial({color:4079166,transparent:!0,opacity:.55}),this.matCorteBorde=new je.LineBasicMaterial({color:1118481}),this.matsCorte=Object.fromEntries(Object.entries(Tp).map(([a,o])=>[a,new je.MeshBasicMaterial({color:new je.Color(o.color).multiplyScalar(a==="EPS"||a==="NEOPOR"?.86:.9),side:je.DoubleSide,transparent:!!o.transparent,opacity:o.opacity??1})])),this.matCota=new je.LineBasicMaterial({color:1668818}),this.ray=new je.Raycaster,this.ptr=new je.Vector2,this.etq.domElement.addEventListener("pointermove",a=>this.hover(a)),this.etq.domElement.addEventListener("pointerleave",()=>{this.tip&&(this.tip.style.display="none")}),new ResizeObserver(()=>this.redimensionar()).observe(e),this.redimensionar();let r=()=>{this.controls.update(),this.renderer.render(this.scene,this.camera),this.etq.render(this.scene,this.camera),this._raf=requestAnimationFrame(r)};r()}redimensionar(){let e=this.el.clientWidth,t=this.el.clientHeight||400;this.renderer.setSize(e,t),this.etq.setSize(e,t),this.camera.aspect=e/t,this.camera.updateProjectionMatrix()}limpiar(){this.grupo.traverse(e=>{e.geometry&&e.geometry.dispose(),e.element&&e.element.remove()}),this.grupo.clear()}extruir(e,t,i,s,r){let a=nn(e,.6),o=new je.Shape(a.map(([d,p])=>new je.Vector2(d,p))),l=new je.ExtrudeGeometry(o,{depth:i-t,bevelEnabled:!1,curveSegments:1});l.translate(0,0,t);let c=new je.Mesh(l,this.mats[s]);return c.userData={info:r,mat:s,cajon:!0},this.grupo.add(c),["MURO","FORJADO","PYL"].includes(s)||this.grupo.add(new je.LineSegments(new je.EdgesGeometry(l,25),this.matArista)),c}caraCorte(e,t,i,s,r=[]){let a=nn(e,.4).map(([p,f])=>new je.Vector2(p,f)),o=new je.Shape(a),l=new je.ShapeGeometry(o);l.translate(0,0,t);let c=new je.Mesh(l,this.matsCorte[i]);c.userData={info:"Secci\xF3n \xB7 "+s,mat:i},this.grupo.add(c);let d=new je.BufferGeometry().setFromPoints(a.map(p=>new je.Vector3(p.x,p.y,t-.2)));this.grupo.add(new je.LineLoop(d,this.matCorteBorde));for(let p of r){let f=new je.BufferGeometry().setFromPoints(nn(p,.4).map(([g,x])=>new je.Vector3(g,x,t-.2)));this.grupo.add(new je.LineLoop(f,this.matCorteBorde))}}caja(e,t,i,s,r,a,o,l){let c=new je.BoxGeometry(s-e,r-t,a-i);c.translate((e+s)/2,(t+r)/2,(i+a)/2);let d=new je.Mesh(c,this.mats[o]);return d.userData={info:l,mat:o,cajon:o==="PYL"},this.grupo.add(d),d}etiqueta(e,t,i,s,r=""){let a=document.createElement("div");a.className="etq3d "+r,a.textContent=e;let o=new Jl(a);return o.position.set(t,i,s),this.grupo.add(o),o}cota(e,t,i,s=[0,0,0]){let r=new je.BufferGeometry().setFromPoints([new je.Vector3(...e),new je.Vector3(...t)]);this.grupo.add(new je.Line(r,this.matCota));for(let o of[e,t]){let l=new je.BufferGeometry().setFromPoints([new je.Vector3(o[0]-12,o[1],o[2]),new je.Vector3(o[0]+12,o[1],o[2])]);this.grupo.add(new je.Line(l,this.matCota))}let a=e.map((o,l)=>(o+t[l])/2+s[l]);this.etiqueta(i,...a,"cota")}construir(e,t,i){this.limpiar();let s=t.ancho+t.apoyoIzq+t.apoyoDer,r=t.testero,a=-s/2,o=s/2,l=!!i.corte,c=l?Math.min(o-r-1,Math.max(a+r+1,a+s*i.posCorte)):a-1;this.plano.constant=-c,this.zc=l?c:-1/0;let d=l?[this.plano]:[];for(let $ of[...Object.values(this.mats),this.matArista])$.clippingPlanes=d,$.needsUpdate=!0;for(let $ of e.piezas){let Z=Na.includes($.id);this.extruir($.contorno,Z?a+r:a,Z?o-r:o,$.material,`${$.nombre} \xB7 ${oS[$.material]}`),l&&this.caraCorte($.contorno,c,$.material,$.nombre,$.islas)}let{lado:p,e:f}=Jt,g=e.P,x=`\xC1ngulo de refuerzo ${p} \xD7 ${p} \xB7 Acero galvanizado ${f} mm (arista vertical)`;this.caja(g,0,a,g+f,e.H,a+p,"ACERO",x),this.caja(g-p,0,a-f,g+f,e.H,a,"ACERO",x),this.caja(g,0,o-p,g+f,e.H,o,"ACERO",x),this.caja(g-p,0,o,g+f,e.H,o+f,"ACERO",x),this.extruir(e.testero,a,a+r,"OSB",`Testero izquierdo \xB7 OSB ${r} mm`),this.extruir(e.testero,o-r,o,"OSB",`Testero derecho \xB7 OSB ${r} mm`);let S=e.envolvente||{x0:0,x1:e.P,y1:e.H},_=S.y1,m=i.placa,M=m?m.espesorTotal:0;if(m)for(let $=0;$<m.capas;$++)this.caja(S.x0-($+1)*m.espesor,0,a,S.x0-$*m.espesor,_,o,"PYL",`Placa de yeso ${$+1}/${m.capas}: ${m.espesor} mm ${m.tipo==="acustica"?"ac\xFAstica alta densidad":"est\xE1ndar"} (obra, solo c\xE1lculo)`);this.tPyl=M-S.x0;let C=i.obra||{},T=!!i.muro,I=C.muro>0?C.muro:300,P=C.holgura>=0?C.holgura:20,y=C.canto>0?C.canto:250,E=_+P;if(T){let $=i.ventana,Z=$&&$.on?$.alto:320,k=220,j=-this.tPyl||0,te=j+I,Y=`Muro ${I} mm`;this.caja(j,-Z,a-k,te,0,a+t.apoyoIzq,"MURO",`Jamba izquierda \xB7 ${Y}`),this.caja(j,-Z,o-t.apoyoDer,te,0,o+k,"MURO",`Jamba derecha \xB7 ${Y}`),this.caja(j,0,a-k,te,E,a,"MURO",`${Y} \xB7 lateral izquierdo`),this.caja(j,0,o,te,E,o+k,"MURO",`${Y} \xB7 lateral derecho`),this.caja(j-350,E,a-k,te,E+y,o+k,"FORJADO",`Forjado \xB7 canto ${y} mm, a ${P} mm sobre el caj\xF3n`),$&&$.on&&this.caja(j,-Z-150,a-k,te,-Z,o+k,"MURO",`Antepecho \xB7 ${Y}`)}this.infoVentana=i.ventana&&i.ventana.on?this.ventana(e,t,i.ventana,a,o,r):null;let z=S.x0-30,N=(T?E+y:_)+45;this.cota([z,N,a+t.apoyoIzq],[z,N,o-t.apoyoDer],`Hueco ${t.ancho}`),this.cota([z,N+70,a],[z,N+70,o],`Longitud ${s}`),t.apoyoIzq>0&&this.cota([z,N,a],[z,N,a+t.apoyoIzq],`Apoyo izq. ${t.apoyoIzq}`,[0,28,0]),t.apoyoDer>0&&this.cota([z,N,o-t.apoyoDer],[z,N,o],`Apoyo der. ${t.apoyoDer}`,[0,28,0]);let G=l?(c+o)/2:0;this.etiqueta("INTERIOR",S.x0-40,_/2,G,"lado int"),this.etiqueta("EXTERIOR",S.x1+40,_/2,G,"lado ext"),l&&this.etiqueta(`Secci\xF3n \xB7 \xD8 c\xE1mara ${e.rollo.D} mm`,e.rollo.cx,e.rollo.cy,c-1,"diam"),this.lt=s,this.sec=e,(!this._encuadrado||i.reencuadrar)&&(this.encuadrar(),this._encuadrado=!0)}ventana(e,t,i,s,r,a){let o=i.alto,l=s+t.apoyoIzq,c=r-t.apoyoDer,d=60,p=e.a,f=e.a-Math.min(70,e.a+(this.tPyl||0)),g=(f+p)/2,x=[[f,-d,l,p,0,c,"Carpinter\xEDa \xB7 travesa\xF1o superior"],[f,-o,l,p,-o+d,c,"Carpinter\xEDa \xB7 travesa\xF1o inferior"],[f,-o+d,l,p,-d,l+d,"Carpinter\xEDa \xB7 montante"],[f,-o+d,c-d,p,-d,c,"Carpinter\xEDa \xB7 montante"]],S=c-l>1300,_=(l+c)/2;S&&x.push([f,-o+d,_-40,p,-d,_+40,"Carpinter\xEDa \xB7 montante central"]);for(let[pe,De,dt,Be,qe,Qe,le]of x)this.caja(pe,De,dt,Be,qe,Qe,"MARCO",`${le} (referencia, solo 3D)`).userData.cajon=!0;let m=S?[[l+d,_-40],[_+40,c-d]]:[[l+d,c-d]];for(let[pe,De]of m)this.caja(g-12,-o+d,pe,g+12,-d,De,"VIDRIO","Acristalamiento (referencia, solo 3D)");let{D:M,lama:C}=ec(i),T=C.espesor,I=e.b-4-11;this.caja(I-11,-o,l,I+11,0,l+30,"GUIA","Gu\xEDa de persiana (referencia)"),this.caja(I-11,-o,c-30,I+11,0,c,"GUIA","Gu\xEDa de persiana (referencia)");let P=o*i.cierre,y=l+12,E=c-12;for(let pe=0;pe>-P+.5;pe-=C.alto){let De=Math.max(-P,pe-C.alto+1.5);this.caja(I-T/2,De,y,I+T/2,pe,E,"LAMA",`Persiana \xB7 lama ${C.nombre} (referencia)`)}let{cx:z,cy:N,r:G}=e.rollo,$=M/2,Z=$<=G,k=r-s-2*a-10,j=new je.CylinderGeometry(Math.min($,G+15),Math.min($,G+15),k,48);j.rotateX(Math.PI/2),j.translate(z,N,(s+r)/2);let te=new je.Mesh(j,this.mats[Z?"LAMA":"LAMA_KO"]);te.userData={info:`Persiana enrollada \xB7 \xD8 estimado ${Math.round(M)} mm${Z?"":" \xB7 NO CABE en la c\xE1mara \xD8 "+Math.round(2*G)}`,mat:"LAMA"},this.grupo.add(te);let Y=Math.min($,G),fe=I-z,ne=-N,ae=Math.hypot(fe,ne),he=Math.atan2(ne,fe),Ie=Math.acos(Math.min(1,Y/ae)),Oe=[he+Ie,he-Ie].map(pe=>[z+Y*Math.cos(pe),N+Y*Math.sin(pe)]).sort((pe,De)=>De[0]-pe[0])[0],oe=Math.hypot(Oe[0]-I,Oe[1]),Ee=Math.atan2(Oe[1],Oe[0]-I),Re=new je.BoxGeometry(oe,T,E-y);Re.rotateZ(Ee),Re.translate((I+Oe[0])/2,Oe[1]/2,(y+E)/2);let Ue=new je.Mesh(Re,this.mats.LAMA);return Ue.userData={info:"Persiana \xB7 pa\xF1o hasta el rollo (referencia)",mat:"LAMA"},this.grupo.add(Ue),{D:M,cabe:Z}}encuadrar(){let e=new je.Box3;this.grupo.children.forEach(a=>{a.isMesh&&a.userData.cajon&&e.expandByObject(a)});let t=e.getCenter(new je.Vector3),s=e.getSize(new je.Vector3).length()/2/Math.sin(je.MathUtils.degToRad(this.camera.fov/2))*.78,r=new je.Vector3(-.9,.62,-1.05).normalize();this.camera.position.copy(t).addScaledVector(r,s),this.camera.near=s/100,this.camera.far=s*20,this.camera.updateProjectionMatrix(),this.controls.target.copy(t),this.controls.update()}encuadrarCorte(){if(!this.sec||!Number.isFinite(this.zc))return this.encuadrar();let e=this.sec.envolvente||{x0:0,x1:this.sec.P,y1:this.sec.H},t=new je.Vector3((e.x0+e.x1)/2,e.y1/2,this.zc),i=Math.max(e.x1-e.x0,e.y1)*5.2;this.camera.position.copy(t).addScaledVector(new je.Vector3(-.42,.32,-1).normalize(),i),this.camera.near=i/100,this.camera.far=i*40,this.camera.updateProjectionMatrix(),this.controls.target.copy(t),this.controls.update()}hover(e){if(!this.tip)return;let t=this.etq.domElement.getBoundingClientRect();this.ptr.set((e.clientX-t.left)/t.width*2-1,-((e.clientY-t.top)/t.height)*2+1),this.ray.setFromCamera(this.ptr,this.camera);let i=this.ray.intersectObjects(this.grupo.children.filter(s=>s.isMesh),!1).find(s=>s.point.z>=this.zc-.5);i&&i.object.userData.info?(this.tip.textContent=i.object.userData.info,this.tip.style.display="block",this.tip.style.left=e.clientX+14+"px",this.tip.style.top=e.clientY+12+"px"):this.tip.style.display="none"}captura(){return this.renderer.render(this.scene,this.camera),this.renderer.domElement.toDataURL("image/png")}};var hu=`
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

`;var cS=12.5,nc={OSB:.13,ACERO:50,PYL:.25},hS=25,du={cav_vent:"Bien ventilada (= exterior, Rs 0,13)",cav_slight:"Ligeramente ventilada (2\xB7\u03BBeq)",cav_unvent:"No ventilada (\u03BBeq)"},uS=.25;function Rp(n,{mat:e,pyl:t,placa:i,camara:s="cav_vent",lamina:r={},recrecido:a=null}){let o=i||(t?{espesorTotal:cS,lambda:nc.PYL,texto:"12,5 mm est\xE1ndar"}:null),l=M=>nn(M,.5).map(([C,T])=>({x:C,y:T})),c=[];for(let M of n.piezas){let C=M.material==="EPS"?"eps":M.alojamiento?"acero_t":M.material.toLowerCase();c.push({pts:l(M.contorno),comp:C,nombre:M.nombre,sinBorde:M.sinBorde});for(let T of M.islas||[])c.push({pts:l(T),comp:M.alojamiento||M.islasAire?"holgura":C,nombre:M.nombre,sinBorde:M.sinBorde})}c.push({pts:l(n.aire.camara),comp:"camara",nombre:"C\xE1mara del rollo"}),n.aire.holguras.forEach(M=>c.push({pts:l(M),comp:"holgura",nombre:"Holgura de junta"}));let d=n.envolvente||{x0:0,y1:n.H},p=d.x0,f=d.y1;if(o){let M=o.espesorTotal,C=[...new Set(c.flatMap(T=>T.pts).filter(T=>Math.abs(T.x-p)<1e-9&&T.y>1e-9&&T.y<f-1e-9).map(T=>T.y))].sort((T,I)=>T-I);c.push({pts:[{x:p-M,y:0},{x:p,y:0},...C.map(T=>({x:p,y:T})),{x:p,y:f},{x:p-M,y:f}],comp:"pyl",nombre:`Placa de yeso laminado ${o.texto}`})}let g=a||e,x={eps:{nombre:e.nombre,k:e.lambda,kind:"solid",color:"#e4e7ea"},osb:{nombre:"Tablero OSB",k:nc.OSB,kind:"solid",color:"#c9a227"},acero:{nombre:"Acero galvanizado \xB7 \xE1ngulo 0,5 mm",k:nc.ACERO,kind:"solid",color:"#7f8c8d"},acero_t:{nombre:"Perfil T acero galvanizado 0,5 mm (\u03BB equivalente en alojamiento de 1 mm)",k:hS,kind:"solid",color:"#566573"},acustica:{nombre:`${r.nombre||"L\xE1mina ac\xFAstica de alta densidad"}`,k:r.lambda??uS,kind:"solid",color:"#5d4037"},neopor:{nombre:`${g.nombre} \xB7 recrecidos`,k:g.lambda,kind:"solid",color:"#b0b6bd"},pyl:{nombre:`Placa de yeso laminado${o?" "+o.texto:""}`,k:o?o.lambda:nc.PYL,kind:"solid",color:"#eceff1"},camara:{nombre:"C\xE1mara del rollo \xB7 "+du[s],k:0,kind:s,color:"#b3e5fc"},holgura:{nombre:"Holguras de junta \xB7 aire no ventilado (\u03BBeq)",k:0,kind:"cav_unvent",color:"#ecf0f1"}};n.piezas.some(M=>M.material==="ACUSTICA")||delete x.acustica,n.piezas.some(M=>M.material==="NEOPOR")||delete x.neopor;let S=o?o.espesorTotal:0,_=n.envolvente||{ancho:n.P,alto:n.H},m=Math.max(_.ancho+S,_.alto)/Math.min(Math.max(n.P+S,n.H),300);return{polys:c,materiales:x,bordes:dS(c),lp:f,escalaMalla:m}}function dS(n){let e=new Map,t=r=>Math.round(r*1e3);for(let r of n)r.sinBorde||r.pts.forEach((a,o)=>{let l=r.pts[(o+1)%r.pts.length],c=`${t(a.x)},${t(a.y)}|${t(l.x)},${t(l.y)}`,d=`${t(l.x)},${t(l.y)}|${t(a.x)},${t(a.y)}`;e.has(d)?e.get(d).n++:e.has(c)?e.get(c).n++:e.set(c,{p1:a,p2:l,n:1})});let i=1/0,s=-1/0;return n.forEach(r=>r.pts.forEach(a=>{i=Math.min(i,a.x),s=Math.max(s,a.x)})),[...e.values()].filter(r=>r.n===1).map(r=>{let a=3;return Math.abs(r.p1.x-i)<.001&&Math.abs(r.p2.x-i)<.001?a=2:Math.abs(r.p1.x-s)<.001&&Math.abs(r.p2.x-s)<.001&&(a=1),{p1:r.p1,p2:r.p2,type:a}})}function Cp(n,{res:e=600,ti:t=20,te:i=0,mallado:s=!0}={}){let r=Object.keys(n.materiales),a=1/0,o=-1/0,l=1/0,c=-1/0;n.polys.forEach(f=>f.pts.forEach(g=>{a=Math.min(a,g.x),o=Math.max(o,g.x),l=Math.min(l,g.y),c=Math.max(c,g.y)}));let d=(o-a)*.05,p=(c-l)*.05;return{polygons:n.polys.map(f=>({pts:f.pts,matIdx:r.indexOf(f.comp)})),materials:r.map(f=>({k:n.materiales[f].k,kind:n.materiales[f].kind})),boundaryEdges:n.bordes,bounds:{minX:a-d,maxX:o+d,minY:l-p,maxY:c+p},res:Math.round(e*(n.escalaMalla||1)),te:i,ti:t,emiss:.9,flowDir:"h",dTcav:10,lp:n.lp/1e3,meshCheck:s,RsU:{vent:.13},RsF:{vent:.13}}}var uu=null;function fS(){return uu||(uu=URL.createObjectURL(new Blob([hu+`
self.onmessage = function (e) { const m = e.data; try {
  if (m.modo === 'analizar') { const r = AT_analyze(m.params, pr => self.postMessage({ tipo: 'progreso', valor: pr }));
    self.postMessage({ tipo: 'ok', id: m.id, r }, [r.T.buffer, r.TF.buffer, r.kGrid.buffer]); }
  else if (m.modo === 'verificar') { self.postMessage({ tipo: 'ok', id: m.id, r: AT_runVerification() }); }
} catch (err) { self.postMessage({ tipo: 'error', id: m.id, mensaje: (err && err.message) || String(err) }); } };`],{type:"application/javascript"}))),new Worker(uu)}var wp=Promise.resolve();function Ip(n,e){let t=()=>new Promise((s,r)=>{let a=fS();a.onmessage=o=>{let l=o.data;if(l.tipo==="progreso"){e&&e(l.valor);return}a.terminate(),l.tipo==="ok"?s(l.r):r(new Error(l.mensaje))},a.onerror=o=>{a.terminate(),r(new Error(o.message||"Error en el c\xE1lculo"))},a.postMessage({modo:"analizar",params:n,id:1})}),i=wp.then(t,t);return wp=i.catch(()=>{}),i}var ic=(hu.match(/AT_VERSION\s*=\s*'([^']+)'/)||[])[1]||"?";function Pp(n,{ti:e,te:t,fRsiMin:i=.7}){return{U:n.U,L2D:n.L2D,fRsi:n.fRsi,tsiMin:n.tsiMin,tsiMinX:n.tsiMinX,tsiMinY:n.tsiMinY,ti:e,te:t,fRsiMin:i,cumpleFRsi:n.fRsi>=i-1e-12,convergido:n.conv.U.ok&&n.conv.F.ok,malla:n.mesh?n.mesh.change:null,res:n.grid?Math.round(Math.max(n.grid.nx,n.grid.ny)):null,version:n.version,fecha:new Date().toISOString()}}function fu(n,e,t,{ti:i,te:s}){let r=n.getContext("2d"),a=n.width,o=n.height,l=1/0,c=-1/0,d=1/0,p=-1/0;t.polys.forEach(E=>E.pts.forEach(z=>{l=Math.min(l,z.x),c=Math.max(c,z.x),d=Math.min(d,z.y),p=Math.max(p,z.y)}));let f=Math.min((a-60)/(c-l),(o-70)/(p-d)),g=(a-(c-l)*f)/2-l*f,x=(o+(p-d)*f)/2+d*f-10,S=E=>g+E*f,_=E=>x-E*f;r.fillStyle="#fff",r.fillRect(0,0,a,o);let m=e.grid,M=e.TF,C=e.kGrid,T=m.h*f;for(let E=0;E<m.ny;E++)for(let z=0;z<m.nx;z++){let N=E*m.nx+z;if(!(C[N]>0))continue;let G=Math.max(0,Math.min(1,(M[N]-s)/(i-s)));r.fillStyle=`hsl(${(1-G)*240},75%,50%)`,r.fillRect(S(m.x0+z*m.h),_(m.y0+(E+1)*m.h),T+.6,T+.6)}r.fillStyle="rgba(160,0,0,0.95)";for(let E=0;E<m.ny;E++)for(let z=0;z<m.nx;z++){let N=E*m.nx+z;C[N]>0&&(z<m.nx-1&&C[N+1]>0&&(M[N]-13)*(M[N+1]-13)<0&&r.fillRect(S(m.x0+(z+1)*m.h)-1,_(m.y0+(E+.5)*m.h)-1,2,2),E<m.ny-1&&C[N+m.nx]>0&&(M[N]-13)*(M[N+m.nx]-13)<0&&r.fillRect(S(m.x0+(z+.5)*m.h)-1,_(m.y0+(E+1)*m.h)-1,2,2))}for(let E of t.polys)r.beginPath(),E.pts.forEach((z,N)=>N?r.lineTo(S(z.x),_(z.y)):r.moveTo(S(z.x),_(z.y))),r.closePath(),E.comp==="camara"&&t.materiales.camara.kind==="cav_vent"&&(r.fillStyle="rgba(179,229,252,0.55)",r.fill()),r.strokeStyle="rgba(0,0,0,0.5)",r.lineWidth=.7,r.stroke();r.lineWidth=4;for(let E of t.bordes)E.type!==3&&(r.strokeStyle=E.type===2?"#d32f2f":"#1976d2",r.beginPath(),r.moveTo(S(E.p1.x),_(E.p1.y)),r.lineTo(S(E.p2.x),_(E.p2.y)),r.stroke());if(r.font="bold 13px Montserrat, sans-serif",r.fillStyle="#d32f2f",r.textAlign="left",r.fillText("INTERIOR",S(l),_(d)+22),r.fillStyle="#1976d2",r.textAlign="right",r.fillText("EXTERIOR",S(c),_(d)+22),r.textAlign="left",e.tsiMinX!==null&&e.tsiMinX!==void 0){let E=S(e.tsiMinX),z=_(e.tsiMinY);r.beginPath(),r.arc(E,z,8,0,7),r.strokeStyle="#fff",r.lineWidth=4,r.stroke(),r.strokeStyle="#d32f2f",r.lineWidth=2,r.stroke();let N=`\u03B8si,min ${e.tsiMin.toFixed(1).replace(".",",")} \xB0C`;r.font="bold 12px Montserrat, sans-serif";let G=r.measureText(N).width;r.fillStyle="rgba(255,255,255,.88)",r.fillRect(E+10,z-20,G+8,17),r.fillStyle="#d32f2f",r.fillText(N,E+14,z-7)}let I=o-16,P=30,y=a-60;for(let E=0;E<y;E++)r.fillStyle=`hsl(${(1-E/y)*240},75%,50%)`,r.fillRect(P+E,I,1,8);r.fillStyle="#555",r.font="11px Open Sans, sans-serif",r.fillText(`${s} \xB0C`,P,I-3),r.textAlign="right",r.fillText(`${i} \xB0C`,P+y,I-3),r.textAlign="center",r.fillText("campo de temperaturas (Rsi 0,25) \xB7 l\xEDnea roja: isoterma 13 \xB0C",a/2,I-3),r.textAlign="left"}var pS=[["\u2014 Sin asignar \u2014",0,"#e0e0e0","unassigned"],["Cavidad aire NO ventilada (\u03BBeq ISO 10077-2)",0,"#ecf0f1","cav_unvent"],["Cavidad aire ligeramente ventilada (2\xB7\u03BBeq)",0,"#d5dbdb","cav_slight"],["Cavidad aire BIEN ventilada (= exterior)",0,"#b3e5fc","cav_vent"],["Aluminio",160,"#95a5a6","solid"],["Acero (Carbono)",50,"#546e7a","solid"],["Acero Inoxidable",17,"#b0bec5","solid"],["Poliamida 25% FV",.3,"#d35400","solid"],["PVC R\xEDgido",.17,"#9b59b6","solid"],["EPDM / Juntas",.25,"#2c3e50","solid"],["Silicona",.35,"#00bcd4","solid"],["Madera Blanda",.13,"#d3a36a","solid"],["Madera Dura",.18,"#8d6e63","solid"],["Tablero OSB",.13,"#c9a227","solid"],["Vidrio S\xF3dico",1,"#81d4fa","solid"],["Ladrillo Macizo (CTE)",.87,"#d84315","solid"],["Aislante XPS (CTE)",.034,"#f1c40f","solid"],["Aislante EPS (CTE)",.039,"#ffee58","solid"],["Poliuretano PUR (CTE)",.028,"#f39c12","solid"],["Lana Mineral MW (CTE)",.035,"#a1887f","solid"]].map(([n,e,t,i])=>({name:n,k:e,color:t,kind:i}));function Lp(n){let e=pS.map(s=>({...s})),t=(s,r,a,o)=>{let l=e.findIndex(c=>c.kind===a&&(a!=="solid"||Math.abs(c.k-r)<1e-9&&c.name===s));return l<0&&(e.push({name:s,k:r,color:o,kind:a}),l=e.length-1),l},i=n.map(({nombre:s,modelo:r,ti:a=20,te:o=0})=>{let l={};for(let[_,m]of Object.entries(r.materiales))l[_]=m.kind==="solid"?t(`${m.nombre} (\u03BB ${m.k})`,m.k,"solid",m.color):t(null,0,m.kind);let c=r.polys.map(_=>{let m=0;return _.pts.forEach((M,C)=>{let T=_.pts[(C+1)%_.pts.length];m+=M.x*T.y-T.x*M.y}),{pts:_.pts,signedArea:m/2,area:Math.abs(m/2),matIdx:l[_.comp]}}),d=r.bordes.map(_=>({p1:_.p1,p2:_.p2,type:_.type})),p=d.map(()=>[]);for(let _=0;_<d.length;_++)for(let m=_+1;m<d.length;m++){let M=d[_],C=d[m],T=(I,P)=>Math.hypot(I.x-P.x,I.y-P.y);Math.min(T(M.p1,C.p1),T(M.p1,C.p2),T(M.p2,C.p1),T(M.p2,C.p2))<.2&&(p[_].push(m),p[m].push(_))}let f=1/0,g=-1/0,x=1/0,S=-1/0;return c.forEach(_=>_.pts.forEach(m=>{f=Math.min(f,m.x),g=Math.max(g,m.x),x=Math.min(x,m.y),S=Math.max(S,m.y)})),{name:s,polygons:c,boundaryEdges:d,boundaryAdj:p,minX:f,maxX:g,minY:x,maxY:S,cropRect:null,calcBounds:null,zoomLevel:1,offsetX:0,offsetY:0,baseScale:1,T:null,kGrid:null,TF:null,showThermalMap:!1,showIsotherms:!1,lastU:0,lastFlux:0,lastL2D:0,lastFRsi:0,lastTsiMin:0,lastTsiMinX:null,lastTsiMinY:null,lastAlgo:"FDM \xB7 gradiente conjugado (v2)",results:null,settings:{tol:.1,Lp:r.lp,tExt:o,tInt:a,res:Math.round(600*(r.escalaMalla||1)),emiss:.9,flowDir:"h",dTcav:10,rsVent:.13,fRsiMin:.7,meshCheck:!0,psi:[]}}});return{format:"aislantherm",version:ic,origen:"Presupuestador caj\xF3n t\xFAnel \xB7 AISLANTECH",materials:e,workspaces:i}}var Je=window.AISLANTECH_TARIFAS;if(!Je)throw new Error("Falta config/tarifas.js");var Gt=Object.assign({ti:20,te:0,fRsiMin:.7,resolucion:600},Je.termico||{}),X=n=>document.getElementById(n),Ft=n=>n.toLocaleString("es-ES",{style:"currency",currency:Je.moneda||"EUR"}),be=(n,e=0)=>n.toLocaleString("es-ES",{minimumFractionDigits:e,maximumFractionDigits:e}),Fn=(n,e)=>n==null||!isFinite(n)?"\u2014":be(n,e),gt=n=>String(n??"").replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),mS=new URLSearchParams(location.search).get("modo")==="interno",Dp="aislantech.presupuestador.cajon.v2",gS="aislantech.aislantherm.importar",_S="../Aislantherm%20v2.html?importar=presupuestador",Op=()=>new Date().toLocaleDateString("es-ES"),Up=["ancho","alto","apoyoIzq","apoyoDer","personalizada","grande","P","L","H","testero","material","camara","cantidad","pyl","pylCapas","pylEspesor","pylTipo","lamina","premarco","recSup","recInt","recExt","referencia"],xS=["personalizada","grande","pyl"],yS=["referencia","material","camara","pylTipo","premarco"],cr=()=>({alto:1200,lamina:0,premarco:"",recSup:0,recInt:0,recExt:0,pylCapas:1,pylEspesor:12.5,pylTipo:"estandar",...Je.porDefecto,H:Je.porDefecto.H||oi,referencia:""}),_s=Je.laminaAcustica={nombre:"L\xE1mina ac\xFAstica de alta densidad",lambda:.25,precio_m2:{},...Je.laminaAcustica||{}},Ce=SS()||cr(),tt=[],Mn=null,Lt=null,Yn=new Map;try{let n=JSON.parse(localStorage.getItem(Dp));n&&Array.isArray(n.lineas)&&(tt=n.lineas)}catch{}var lr=()=>{try{localStorage.setItem(Dp,JSON.stringify({lineas:tt}))}catch{}},Fp="aislantech.presupuestador.cajon.obra",ya={muro:300,holgura:20,canto:250,...Je.obra||{}};try{Object.assign(ya,JSON.parse(localStorage.getItem(Fp))||{})}catch{}var Bp="aislantech.presupuestador.cajon.ventana",ri={...Ap,...Je.ventana||{}};try{Object.assign(ri,JSON.parse(localStorage.getItem(Bp))||{})}catch{}var vS=()=>{try{localStorage.setItem(Bp,JSON.stringify(ri))}catch{}},Kt=ps(),zp="aislantech.presupuestador.cajon.persiana";function sc(n){let e={...cu,...Je.persiana||{}},t={...e,...n};return t.on=!!t.on,Kt.SISTEMAS[t.sistema]||(t.sistema=e.sistema),t.eje=Number(t.eje),Kt.EJES.includes(t.eje)||(t.eje=e.eje),Kt.VB_ZONA[t.zona]||(t.zona=e.zona),Kt.CTE_PARAMS[t.entorno]||(t.entorno=e.entorno),t.altura=Number(t.altura),t.altura>=bi.altura[0]&&t.altura<=bi.altura[1]||(t.altura=e.altura),t}var _t={...cu};try{_t=sc(JSON.parse(localStorage.getItem(zp))||{})}catch{_t=sc({})}var kp=()=>{try{localStorage.setItem(zp,JSON.stringify(_t))}catch{}},ac=(n,e)=>Ep({ancho:n.ancho,alto:n.alto},e.rollo.D,_t,Kt),Vp=n=>({...ri,alto:ms(n.alto)?n.alto:ri.alto,sistema:_t.sistema,eje:_t.eje});function SS(){if(!location.hash.slice(1))return null;let n=new URLSearchParams(location.hash.slice(1)),e=cr();for(let t of Up)n.has(t)&&(e[t]=xS.includes(t)?n.get(t)==="1":yS.includes(t)?n.get(t):Number(n.get(t)));return e}function MS(){let n=new URLSearchParams;for(let e of Up)n.set(e,typeof Ce[e]=="boolean"?Ce[e]?"1":"0":Ce[e]);history.replaceState(null,"","#"+n.toString())}function mu(n,e,t,i){X(n).innerHTML=t.map(s=>`<label class="opt"><input type="radio" name="${e}" value="${s}"><span>${i(s)}</span></label>`).join("")}mu("optP","P",ji.P,n=>`<b>${n} mm</b><small>profundidad</small>`);mu("optL","L",ji.L,n=>`<b>${n} mm</b><small class="diam"></small>`);mu("optT","testero",ji.testero,n=>`<b>OSB ${n} mm</b><small>${n===15?"est\xE1ndar":"reducido"}</small>`);X("material").innerHTML=(Je.materiales||[]).map(n=>`<option value="${gt(n.id)}">${gt(n.nombre)} \xB7 \u03BB ${be(n.lambda,3)}</option>`).join("");var bS=n=>(Ra.find(e=>e.id===n)||oc()[n]||{nombre:n}).nombre,ES="aislantech.presupuestador.premarco.perfiles",oc=()=>{try{return JSON.parse(localStorage.getItem(ES)||"{}")||{}}catch{return{}}};zu(n=>oc()[n]||null);function Gp(){let n=Object.values(oc());X("premarco").innerHTML=`<option value="">Sin premarco (perfil T interior)</option><optgroup label="Cat\xE1logo">${Ra.map(e=>`<option value="${e.id}">${gt(e.nombre)}</option>`).join("")}</optgroup>`+(n.length?`<optgroup label="Subidos en el presupuestador de fundas">${n.map(e=>`<option value="${gt(e.id)}">${gt(e.nombre)}</option>`).join("")}</optgroup>`:"")}Gp();X("lamina").innerHTML='<option value="0">Sin l\xE1mina</option>'+_c.map(n=>`<option value="${n}">${n} mm</option>`).join("");var $i=Je.placasYeso||{},gn=n=>Ji(n,$i);X("pylCapas").innerHTML=yc.map(n=>`<option value="${n}">${n===1?"1 placa":"2 placas"}</option>`).join("");X("pylEspesor").innerHTML=xc.map(n=>`<option value="${n}">${String(n).replace(".",",")} mm</option>`).join("");X("pylTipo").innerHTML=Object.keys({...Oa,...$i}).map(n=>{let e=Ji({pyl:!0,pylTipo:n},$i),t=($i[n]||Oa[n]||{}).corto||e.nombre;return`<option value="${n}" title="${gt(e.nombre)}">${gt(t.charAt(0).toUpperCase()+t.slice(1))} \xB7 \u03BB ${be(e.lambda,2)}</option>`}).join("");X("camara").innerHTML=Object.entries(du).map(([n,e])=>`<option value="${n}">${e}</option>`).join("");function AS(n){let e=n?La:mc,t=pr(n),i=s=>be(s,Number.isInteger(s)?0:1);return`Profundidad ${e.P[0]}\u2013${e.P[1]} mm \xB7 pared interior ${e.L[0]}\u2013${e.L[1]} mm \xB7 altura ${e.H[0]}\u2013${e.H[1]} mm. C\xE1mara del rollo \xD8 = profundidad \u2212 pared interior \u2212 ${i(t.ext)} mm (m\xEDnimo 100 mm).`+(n?` Gran formato: tapa de ${t.tapa} mm (${t.sup} mm como m\xEDnimo sobre el rollo) y pared exterior de ${i(t.ext)} mm como m\xEDnimo frente al rollo, 1,5 veces las del est\xE1ndar.`:" Para m\xE1s profundidad o altura, usa los recrecidos o el gran formato.")}var gu=n=>n.grande?"Gran formato":"Personalizada",Np=[Je.limites.recrecidoMin??Ti.min,Je.limites.recrecidoMax??Ti.max],bn=mr(Je),vs=n=>!!(n.recSup||n.recInt||n.recExt),_u=n=>[n.recSup&&`sup. ${be(n.recSup)}`,n.recInt&&`int. ${be(n.recInt)}`,n.recExt&&`ext. ${be(n.recExt)}`].filter(Boolean).join(" \xB7 ");function lc(){for(let n of["ancho","apoyoIzq","apoyoDer","cantidad","referencia","material","camara"])X(n).value=Ce[n]??"";X("alto").value=Number.isFinite(Ce.alto)&&Ce.alto>0?Ce.alto:"",X("pyl").checked=!!Ce.pyl,X("pylCapas").value=String(Ce.pylCapas||1),X("pylEspesor").value=String(Ce.pylEspesor||12.5),X("pylTipo").value=Ce.pylTipo||"estandar",im(),X("lamina").value=String(Ce.lamina||0),Gp(),X("premarco").value=Ce.premarco||"";for(let n of Ti.claves)X(n).value=Ce[n]>0?Ce[n]:"";document.querySelector(`input[name="tipoSec"][value="${Ce.grande?"gran":Ce.personalizada?"per":"cat"}"]`).checked=!0,X("Pp").value=Ce.P,X("Lp").value=Ce.L,X("Hp").value=Ce.H;for(let n of["P","L","testero"])document.querySelectorAll(`input[name="${n}"]`).forEach(e=>{e.checked=Number(e.value)===Ce[n]});Hp()}function Hp(){let n=document.querySelector('input[name="tipoSec"]:checked').value,e=n!=="cat";X("secCatalogo").hidden=e,X("secPersonal").hidden=!e,X("limitesPer").textContent=AS(n==="gran")}function TS(){let n=s=>{let r=X(s).value.trim();return r===""?NaN:Number(r)},e=document.querySelector('input[name="tipoSec"]:checked').value,t=e!=="cat",i=s=>Number(document.querySelector(`input[name="${s}"]:checked`)?.value);Ce={ancho:n("ancho"),alto:n("alto"),apoyoIzq:n("apoyoIzq"),apoyoDer:n("apoyoDer"),cantidad:n("cantidad"),referencia:X("referencia").value.trim(),pyl:X("pyl").checked,pylCapas:Number(X("pylCapas").value)||1,pylEspesor:Number(X("pylEspesor").value)||12.5,pylTipo:X("pylTipo").value||"estandar",lamina:Number(X("lamina").value)||0,premarco:X("premarco").value||"",material:X("material").value,camara:X("camara").value,personalizada:t,grande:e==="gran",testero:i("testero"),P:t?n("Pp"):i("P"),L:t?n("Lp"):i("L"),H:t?n("Hp"):oi};for(let s of Ti.claves){let r=n(s);Ce[s]=Number.isNaN(r)?0:r}}var $p=n=>An(Je,n.material).lambda,xs=n=>[n.P,n.L,n.H,...n.grande?["G"]:[],...vs(n)?[`r${n.recSup||0}/${n.recInt||0}/${n.recExt||0}/${bn.lambda}`]:[],$p(n),gn(n)?gn(n).clave:0,n.lamina||0,n.lamina?_s.lambda:"",n.premarco||"",n.camara,Gt.ti,Gt.te,Gt.resolucion].join("|");function Wp(n){let e=An(Je,n.material);return Rp(wi(n),{mat:{nombre:e.nombre,lambda:e.lambda},pyl:n.pyl,placa:gn(n),camara:n.camara,lamina:_s,recrecido:{nombre:bn.nombre,lambda:bn.lambda}})}async function ba(n,e){let t=xs(n);if(Yn.has(t)&&Yn.get(t).r)return Yn.get(t);let i=Wp(n),s=await Ip(Cp(i,{res:Gt.resolucion,ti:Gt.ti,te:Gt.te,mallado:!0}),e),r={r:s,modelo:i,resumen:Pp(s,{ti:Gt.ti,te:Gt.te,fRsiMin:Gt.fRsiMin})};for(Yn.set(t,r);Yn.size>8;)Yn.delete(Yn.keys().next().value);let a=!1;for(let o of tt)xs(o.cfg)===t&&(o.termico={...r.resumen,clave:t},a=!0);return a&&(lr(),jn()),r}function hr(n){let e=xs(n);if(Yn.has(e))return Yn.get(e).resumen;let t=tt.find(i=>i.termico&&xs(i.cfg)===e);return t?t.termico:null}var wS=n=>n&&n.stage?`${n.stage==="U"?"C\xE1lculo de U":n.stage==="fRsi"?"C\xE1lculo de fRsi":"Comprobaci\xF3n de malla"} \xB7 iteraci\xF3n ${n.iter??""}`:"Calculando\u2026";async function RS(){if(!Lt)return;let n={...Lt.cfg};X("btnTermico").disabled=!0,X("termEstado").textContent="Calculando con Aislantherm v2\u2026";try{await ba(n,e=>{X("termEstado").textContent=wS(e)})}catch(e){X("termEstado").innerHTML=`<span class="ko">Error en el c\xE1lculo: ${gt(e.message)}</span>`}finally{X("btnTermico").disabled=!1,Sa()}}function Xp(n){if(!n)return"";let e=[];return n.convergido||e.push('<div class="errbox">C\xE1lculo no convergido: no uses estos valores.</div>'),n.malla!==null&&n.malla>=.01&&e.push(`<div class="warn">Malla: L2D var\xEDa ${Fn(n.malla*100,2)} % (criterio &lt; 1 %).</div>`),`${e.join("")}
    <div class="kpi"><div class="kpi-l">U<sub>sb</sub></div><div class="kpi-v">${Fn(n.U,3)} <small>W/(m\xB2K)</small></div></div>
    <div class="kpi ${n.cumpleFRsi?"ok":"bad"}"><div class="kpi-l">f<sub>Rsi</sub></div><div class="kpi-v">${Fn(n.fRsi,3)}</div><div class="kpi-s">${n.cumpleFRsi?"\u2714 cumple":"\u2718 no cumple"} \u2265 ${Fn(n.fRsiMin,2)}</div></div>
    <div class="kpi"><div class="kpi-l">\u03B8<sub>si,min</sub></div><div class="kpi-v">${Fn(n.tsiMin,1)} <small>\xB0C</small></div><div class="kpi-s">${n.ti} / ${n.te} \xB0C</div></div>`}function Sa(){let n=!!Lt;if(X("btnTermico").disabled=!n,!n){X("termKpis").innerHTML="",X("campo").hidden=!0,["btnInforme","btnAislantherm","btnProyecto"].forEach(s=>{X(s).disabled=!0});return}let e=Lt.cfg,t=Yn.get(xs(e)),i=hr(e);X("termKpis").innerHTML=Xp(i),X("btnInforme").disabled=!i,X("btnAislantherm").disabled=X("btnProyecto").disabled=!1,t&&t.r?(X("campo").hidden=!1,fu(X("campo"),t.r,t.modelo,Gt)):X("campo").hidden=!0,X("btnTermico").disabled||(X("termEstado").innerHTML=i?`Calculado con el n\xFAcleo Aislantherm ${gt(i.version)} \xB7 malla ${i.malla!==null?Fn(i.malla*100,2)+" %":"\u2014"} \xB7 \u03BB ${be($p(e),3)} (${gt(An(Je,e.material).nombre)})`:"Sin calcular para esta configuraci\xF3n. Tarda unos segundos.")}var ys=new tc(X("visor"),X("tip"));function ln({reencuadrar:n=!1}={}){if(TS(),PS(),!Ce.personalizada&&Number.isFinite(Ce.P)&&Number.isFinite(Ce.L)&&!Zi(Ce.P,Ce.L)){let l=ji.L.find(c=>Zi(Ce.P,c));document.querySelectorAll('input[name="L"]').forEach(c=>{c.checked=Number(c.value)===l}),Qt(`Con profundidad ${Ce.P} mm solo est\xE1 disponible la pared interior de ${l} mm`),Ce.L=l}document.querySelectorAll('input[name="L"]').forEach(l=>{let c=Number(l.value),d=Zi(Ce.P,c);l.disabled=!d,l.closest(".opt").classList.toggle("off",!d),l.closest(".opt").querySelector(".diam").textContent=d?`\xD8 c\xE1mara ${Ce.P-c-15} mm`:"no disponible"});let e=wc(Ce,Je.limites),t=Ce.ancho+Ce.apoyoIzq+Ce.apoyoDer;X("longitudTotal").innerHTML=Number.isFinite(t)?`Longitud total del caj\xF3n: <b>${be(t)} mm</b> (hueco + apoyos)`:"",X("diamCamara").textContent=Number.isFinite(Ce.P-Ce.L)?`\xD8 c\xE1mara del rollo: ${be(Ce.P-Ce.L-pr(Ce.grande).ext,1)} mm \xB7 altura ${be(Ce.H)} mm`:"";let i=Ce.P+(Ce.recInt||0)+(Ce.recExt||0),s=Ce.H+(Ce.recSup||0);if(X("recNota").textContent=`Primero el superior (ancho = profundidad del caj\xF3n); despu\xE9s interior y exterior, de la base a la coronaci\xF3n del superior. Espesor de ${Np[0]} a ${Np[1]} mm, en ${bn.nombre} (\u03BB ${be(bn.lambda,3)}).`+(vs(Ce)&&Number.isFinite(i+s)?` Secci\xF3n total: ${be(i)} \xD7 ${be(s)} mm.`:""),X("premarcoNota").textContent=Ce.premarco?`El caj\xF3n apoya en el dintel del premarco, que queda alojado en la base de la pared interior (holgura ${be(Yi.holgura,1)} mm). Sustituye al perfil T interior. Las jambas del premarco llevan la funda de EPS (presupuestador de fundas, remate superior \xABcaj\xF3n t\xFAnel\xBB).`:"",X("errores").hidden=!e.length,X("errores").innerHTML=e.length?"<b>Revisa:</b><ul>"+e.map(l=>`<li>${gt(l)}</li>`).join("")+"</ul>":"",document.body.classList.toggle("invalido",e.length>0),X("btnDxf").disabled=X("btnIfc").disabled=X("btnCO2").disabled=X("btnAnadir").disabled=e.length>0,e.length){Lt=null,X("precioLinea").textContent="",X("acustica").innerHTML="",X("persianaRes").innerHTML="",Sa();return}let r=wi(Ce),a=Fa(r,Ce,Je);Lt={sec:r,pre:a,cfg:{...Ce}};let o=`${a.medidas.longitud}|${r.envolvente.ancho}|${r.envolvente.alto}`;o!==ln.clave&&(n=!0,ln.clave=o),ys.construir(r,Ce,{placa:gn(Ce),muro:X("muro").checked,obra:ya,ventana:Vp(Ce),reencuadrar:n,corte:X("corte").checked,posCorte:X("posCorte").value/100}),n&&X("corte").checked&&ys.encuadrarCorte(),DS(r),US(r),X("seccion").innerHTML=Va(r,Ce,$i),X("precioLinea").innerHTML=`${r.catalogo?"":`<span class="badge">${gu(Ce)}</span> `}Precio de esta l\xEDnea: <b>${Ft(a.unidad)}</b> /ud \xD7 ${a.cantidad} = <b>${Ft(a.base)}</b> + IVA`,FS(r,a),Sa(),MS()}var CS="../An%C3%A1lisis%20viento%20persianas.html",IS=Object.keys(Kt.SISTEMAS).sort((n,e)=>Kt.SISTEMAS[e].tipo.localeCompare(Kt.SISTEMAS[n].tipo)||n.localeCompare(e));X("perSistema").innerHTML=["PUR","EX"].map(n=>`<optgroup label="${n==="PUR"?"Conformadas (CONF)":"Extrusionadas (EXTR)"}">${IS.filter(e=>Kt.SISTEMAS[e].tipo===n).map(e=>{let t=Kt.SISTEMAS[e];return`<option value="${e}">${e} \xB7 cobertura ${t.cobertura} mm${t.densidad==="AD"?" \xB7 alta densidad":""}</option>`}).join("")}</optgroup>`).join("");X("perEje").innerHTML=Kt.EJES.map(n=>`<option value="${n}">\xD8 ${n} mm</option>`).join("");X("vientoZona").innerHTML=Object.entries(Kt.VB_ZONA).map(([n,e])=>`<option value="${n}">${n} \xB7 vb ${e} m/s</option>`).join("");X("vientoEntorno").innerHTML=Object.entries(Sp).map(([n,e])=>`<option value="${n}">${gt(e)}</option>`).join("");function qp(){X("perSistema").value=_t.sistema,X("perEje").value=String(_t.eje),X("vientoOn").checked=_t.on,X("vientoZona").value=_t.zona,X("vientoEntorno").value=_t.entorno,X("vientoAltura").value=_t.altura,xu()}function xu(){X("vientoOpciones").classList.toggle("off",!X("vientoOn").checked);for(let n of["vientoZona","vientoEntorno","vientoAltura"])X(n).disabled=!X("vientoOn").checked}function PS(){let n=JSON.stringify(_t),e=Number(X("vientoAltura").value);_t=sc({..._t,sistema:X("perSistema").value,eje:X("perEje").value,on:X("vientoOn").checked,zona:X("vientoZona").value,entorno:X("vientoEntorno").value,altura:X("vientoAltura").value.trim()!==""&&e>=bi.altura[0]&&e<=bi.altura[1]?e:_t.altura}),xu(),JSON.stringify(_t)!==n&&(kp(),tt.length&&jn())}var Yp={ok:"ok",panos:"aviso",consultar:"aviso","no-cabe":"ko"};function jp(n){if(!n)return"";let e=n.clase?`clase ${n.clase}`:"por debajo de V2 (se comprueba con V2)";return n.fuera?`${e} \xB7 alto fuera de la tabla ensayada: consultar`:`${e} \xB7 ancho m\xE1x. por pa\xF1o ${be(n.anchoMax)} mm \u2192 ${n.panos===1?"1 pa\xF1o":`${n.panos} pa\xF1os (gu\xEDa intermedia)`}`}var yu=n=>n?`${n.sistema} con eje \xD8 ${n.eje} (rollo \xD8 ${be(n.D)} mm)`:"ning\xFAn sistema de la tabla cumple: consultar";function LS(n){if(!n)return'<div class="per-chip">Persiana: sin alto del hueco</div>';let e=n.viento,t=`${gt(n.sistema)} \xD8${n.eje} \xB7 rollo \xD8 ${be(n.D)}/${be(n.camara)} mm${n.cabe?"":" NO CABE"}${e?` \xB7 viento ${e.clase||"< V2"}${e.fuera?": consultar":e.panos>1?`: ${e.panos} pa\xF1os`:""}`:""}`;return`<div class="per-chip ${Yp[n.estado]}">Persiana: ${t}${n.estado!=="ok"?` \xB7 alternativa: ${gt(yu(n.alternativa))}`:""}</div>`}function NS(n,e){let t=[["Persiana (referencia)",`${gt(_t.sistema)} \xB7 eje \xD8 ${_t.eje} mm${ms(e.alto)?` \xB7 alto ${be(e.alto)} mm`:" \xB7 sin alto del hueco"}`]];if(!n)return t;t.push(["Rollo de la persiana subida",`\xD8 \u2248 ${be(n.D)} mm = \u221A(eje\xB2 + k \xB7 alto) en c\xE1mara \xD8 ${be(n.camara,1)} mm \xB7 ${n.cabe?"cabe":'<b class="ko">NO CABE</b>'}`]);let i=n.viento;return t.push(["Viento (UNE-EN 13659 \xB7 CTE DB-SE-AE)",i?`zona ${i.zona} (vb ${i.vb} m/s), entorno ${i.entorno}, z ${be(i.altura,1)} m \u2192 p \u2248 ${be(Math.round(i.pa))} Pa \xB7 ${jp(i)}`:"sin comprobar"]),n.estado!=="ok"&&t.push(["Alternativa que cumple",gt(yu(n.alternativa))]),t}function DS(n){let e=Vp(Ce),{D:t,Dmax:i}=ec(e),s=i<=n.rollo.D;X("ventanaFila").classList.toggle("off",!ri.on),X("ventanaCierreTxt").textContent=`${Math.round(ri.cierre*100)} %`,X("rolloInfo").className="obra-info"+(s?"":" ko"),X("rolloInfo").textContent=`${_t.sistema} \xB7 eje \xD8 ${_t.eje} \xB7 alto ${be(e.alto)} mm${ms(Ce.alto)?"":" (sin alto del hueco: valor de simulaci\xF3n)"}: rollo subido \xD8 \u2248 ${be(i)} mm en c\xE1mara \xD8 ${be(n.rollo.D,1)} mm${s?" \xB7 cabe":" \xB7 NO CABE"} (ahora \xD8 \u2248 ${be(t)} mm).`;let r=ac(Ce,n),a;if(!r)a=`<p class="note">Indica el alto del hueco (${be(bi.alto[0])} a ${be(bi.alto[1])} mm) para comprobar el rollo${_t.on?" y el viento":""} de esta l\xEDnea.</p>`;else{let o=r.viento,l=Yp[r.estado],c={ok:"Cumple",panos:`Necesita ${o&&o.panos} pa\xF1os`,consultar:"Consultar al fabricante","no-cabe":"El rollo no cabe en la c\xE1mara"}[r.estado];a=`<div class="per-res ${l}"><b>${c}</b> <small>\xB7 l\xEDnea en edici\xF3n, hueco ${be(r.ancho)} \xD7 ${be(r.alto)} mm</small>
      <ul><li>Rollo subido: \xD8 \u2248 ${be(r.D)} mm (${gt(r.sistema)}, eje \xD8 ${r.eje}) en c\xE1mara \xD8 ${be(r.camara,1)} mm \xB7 ${r.cabe?"cabe":"<b>no cabe</b>"}</li>
      ${o?`<li>Viento: p \u2248 ${be(Math.round(o.pa))} Pa (vb ${o.vb} m/s \xB7 c<sub>e</sub> ${be(o.ce,2)} \xB7 C<sub>p</sub> ${be(Kt.CP_PERSIANA,2)} \xB7 z ${be(o.altura,1)} m) \u2192 ${jp(o)}</li>`:""}
      ${r.estado!=="ok"?`<li>Alternativa: ${gt(yu(r.alternativa))}</li>`:""}</ul></div>`}X("persianaRes").innerHTML=a,X("vientoNota").textContent=_t.on?"Zona seg\xFAn el mapa de la Figura D.1 del CTE (por ejemplo, Bilbao, A Coru\xF1a y Barcelona: C; Zaragoza, Murcia y Vigo: B; Madrid, Sevilla y Val\xE8ncia: A). Ancho m\xE1ximo por pa\xF1o seg\xFAn las tablas del sistema.":"Sin el viento solo se comprueba que el rollo cabe en la c\xE1mara."}function OS(){let n=_t;return`<p class="note"><b>Persiana:</b> ${gt(n.sistema)}, eje \xD8 ${n.eje} mm; rollo \xD8 = \u221A(eje\xB2 + k \xB7 alto). ${n.on?`<b>Viento</b> (orientativo, no cambia el precio): zona ${n.zona} (vb ${Kt.VB_ZONA[n.zona]} m/s), entorno ${n.entorno}, altura del hueco m\xE1s alto ${be(n.altura,1)} m, C<sub>p</sub> ${be(Kt.CP_PERSIANA,2)}; clase seg\xFAn UNE-EN 13659 y ancho m\xE1ximo por pa\xF1o seg\xFAn las tablas del sistema. El fabricante de la persiana debe confirmar el sistema.`:"Resistencia al viento no comprobada."}</p>`}document.addEventListener("click",n=>{let e=n.target.closest("#lnkViento");if(!e)return;let i=(tt.length?tt.map((r,a)=>({c:r.cfg,ref:r.cfg.referencia||`L\xEDnea ${a+1}`})):[{c:Ce,ref:Ce.referencia||"Hueco"}]).filter(r=>ms(r.c.alto)&&r.c.ancho>0).map(r=>({ref:r.ref,planta:+(_t.altura/Kt.ALTURA_PLANTA).toFixed(3),ancho:r.c.ancho,alto:r.c.alto})),s={zona:_t.on?_t.zona:null,aspereza:_t.entorno,altura:_t.altura,sistema:_t.sistema,eje:_t.eje,huecos:i};e.href=`${CS}#presupuestador=${encodeURIComponent(JSON.stringify(s))}`});X("vientoOn").addEventListener("change",xu);var pu=(n=Ce)=>{let e=An(Je,n.material).densidad,t=gn(n);return{...Je.acustica||{},..._s.densidad?{densidadLamina:_s.densidad}:{},...e>0?{densidadEPS:e}:{},...t?{masaPlaca:t.masa}:{},...bn.densidad>0?{densidadRecrecido:bn.densidad}:{}}},or=n=>be(Math.round(n));function US(n){let e=ka(n,Ce,pu()),t;if(!e.fiable)t=`<div class="kpi"><div class="kpi-l">D<sub>n,e,A</sub> estimado</div><div class="kpi-v">no estimable</div></div>
    <p class="note">La pared interior sola pesa \u2248 ${be(e.mInf,1)} kg/m\xB2: por debajo de ${be(5)} kg/m\xB2 la ley de masa no es aplicable. Marca la placa de yeso o a\xF1ade la l\xE1mina ac\xFAstica para obtener una referencia.</p>`;else{let i="";if(!e.lamina)try{let s=wi({...Ce,lamina:5}),r=ka(s,Ce,pu());i=` \xB7 con l\xE1mina ac\xFAstica de 5 mm \u2248 ${or(r.Dne)} dB`}catch{}t=`<div class="kpi"><div class="kpi-l">D<sub>n,e,A</sub> estimado</div><div class="kpi-v">\u2248 ${or(e.Dne)} <small>dB</small></div><div class="kpi-s">solo referencia</div></div>
    <p class="note">Pared interior: R<sub>A</sub> \u2248 ${or(e.RA)} dBA (franja inferior ${be(e.mInf,1)} kg/m\xB2 \u2192 ${or(e.rInf)} dBA; franja superior sin l\xE1mina ${be(e.mSup,1)} kg/m\xB2 \u2192 ${or(e.rSup)} dBA) \xB7 cara interior ${be(e.S,2)} m\xB2${i}.</p>`}return X("acustica").innerHTML=t+`<div class="warn aviso-ac"><b>Solo como referencia.</b> ${gt(sd)}${e.pyl?"":" Sin la placa de yeso el valor es todav\xEDa menos fiable."}</div>`,e}function FS(n,e){let t=e.medidas,i=Ce,s=An(Je,i.material),r=[["Tipo",n.catalogo?"Cat\xE1logo":`${gu(i)} \xB7 requiere revisi\xF3n t\xE9cnica`],["Dimensiones (P \xD7 H \xD7 L)",`${be(n.P,1)} \xD7 ${be(n.H,1)} \xD7 ${be(t.longitud)} mm`],["Recrecidos",vs(i)?`${gt(bn.nombre)} \u03BB ${be(bn.lambda,3)}: ${_u(i)} mm \xB7 ${be(t.volRecrecido,4)} m\xB3 \xB7 secci\xF3n total ${be(n.envolvente.ancho,1)} \xD7 ${be(n.envolvente.alto,1)} mm`:"sin recrecidos"],["Hueco / apoyos",`${i.ancho} mm \xB7 izq. ${i.apoyoIzq} mm \xB7 der. ${i.apoyoDer} mm`],["Pared interior (m\xEDnimo frente al rollo)",`${be(n.L,1)} mm`],["Pared exterior (m\xEDnimo frente al rollo)",`${be(n.ext,1)} mm`],["Tapa superior",`${be(n.formato.tapa)} mm \xB7 ${be(n.formato.sup)} mm como m\xEDnimo sobre el rollo`],["\xD8 c\xE1mara del rollo",`${be(n.rollo.D,1)} mm`],["Abertura inferior entre paredes",`${be(n.b-n.a,1)} mm`],["Material",`${s.nombre} \xB7 \u03BB ${be(s.lambda,3)} W/(m\xB7K)`],["Testeros",`2 \xD7 OSB ${i.testero} mm`],["Volumen de EPS",`${be(t.volEPS,4)} m\xB3`],["Premarco",n.premarco?`${gt(n.premarco.nombre)} \xB7 ${be(n.premarco.D,1)} \xD7 ${be(n.premarco.H,1)} mm \xB7 alojamiento ${be(n.premarco.xP,1)} \xD7 ${be(n.premarco.yP,1)} mm en la base de la pared interior \xB7 sustituye al perfil T interior \xB7 de obra, no se suministra`:"sin premarco"],["L\xE1mina ac\xFAstica (cara del rollo, pared interior)",i.lamina?`${gt(_s.nombre)} ${i.lamina} mm \xB7 ${be(t.m2Lamina,3)} m\xB2 \xB7 \u03BB ${be(_s.lambda,3)}`:"sin l\xE1mina"],["Atenuaci\xF3n ac\xFAstica (referencia, no ensayada)",(()=>{let a=ka(n,i,pu(i));return a.fiable?`D<sub>n,e,A</sub> \u2248 ${or(a.Dne)} dB (estimaci\xF3n por ley de masa)`:"no estimable sin placa de yeso ni l\xE1mina"})()],...NS(ac(i,n),i),["Cara interior",gn(i)?`placa de yeso ${gn(i).texto} \xB7 ${be(gn(i).masa,1)} kg/m\xB2 \xB7 \u03BB ${be(gn(i).lambda,2)} (obra; solo para el c\xE1lculo, no se suministra)`:"sin placa"]];X("datos").innerHTML=r.map(([a,o])=>`<tr><th>${a}</th><td>${o}</td></tr>`).join("")}function Zp(n,e){let t=An(Je,n.material);return`${n.personalizada?`<span class="badge">${gu(n)}</span> `:""}P ${be(n.P,1)} \xB7 H ${be(n.H,1)} \xB7 pared int. ${be(n.L,1)} mm<br>
    <small>L ${be(n.ancho+n.apoyoIzq+n.apoyoDer)} mm (hueco ${n.ancho}${ms(n.alto)?` \xD7 ${n.alto}`:""} + ${n.apoyoIzq}/${n.apoyoDer}) \xB7 ${gt(t.nombre)} \xB7 testeros ${n.testero} mm${vs(n)?` \xB7 recrecidos ${_u(n)} mm`:""}${n.lamina?` \xB7 l\xE1mina ac\xFAstica ${n.lamina} mm`:""}${n.premarco?` \xB7 sobre premarco ${gt(bS(n.premarco))}`:""}${gn(n)?` \xB7 PYL ${gn(n).texto} (c\xE1lculo)`:""}</small>${e===void 0?"":LS(e)}`}function vu(n){try{let e=wi(n.cfg);return{sec:e,pre:Fa(e,n.cfg,Je),err:wc(n.cfg,Je.limites),per:ac(n.cfg,e)}}catch(e){return{err:[e.message]}}}function jn(){if(X("nLineas").textContent=tt.length?`${tt.length} l\xEDnea${tt.length>1?"s":""}`:"",["btnTermTodas","btnDxfTodas","btnIfcTodas","btnAislanthermTodas","btnImprimir","btnExportar","btnVaciar"].forEach(i=>{X(i).disabled=!tt.length}),!tt.length){X("lineas").innerHTML='<p class="note">Todav\xEDa no hay l\xEDneas. Configura un caj\xF3n y pulsa \xABA\xF1adir al presupuesto\xBB. Puedes a\xF1adir tantas como ventanas tenga la obra.</p>',Ma();return}let n=[],e='<div class="tabla-scroll"><table class="t lineas"><tr><th>#</th><th>Referencia</th><th>Configuraci\xF3n</th><th>T\xE9rmica</th><th class="r">Cant.</th><th class="r">Precio ud.</th><th class="r">Importe</th><th></th></tr>';tt.forEach((i,s)=>{let{pre:r,err:a,per:o}=vu(i);r&&!a.length&&n.push(r.base);let l=i.termico&&xs(i.cfg)===i.termico.clave?i.termico:hr(i.cfg)||null,c=l?`<span class="${l.cumpleFRsi?"":"ko"}">U ${Fn(l.U,3)}<br>f<sub>Rsi</sub> ${Fn(l.fRsi,3)}</span>`:`<button class="btn btn-out btn-xs" data-acc="term" data-i="${s}" type="button">Calcular</button>`;e+=`<tr class="${Mn===s?"editando":""}"><td>${s+1}</td><td>${gt(i.cfg.referencia)||"\u2014"}</td><td>${Zp(i.cfg,o)}${a.length?`<div class="ko">${gt(a.join(" \xB7 "))}</div>`:""}</td>
      <td class="term">${c}</td><td class="r">${i.cfg.cantidad}</td><td class="r">${r?Ft(r.unidad):"\u2014"}</td><td class="r"><b>${r?Ft(r.base):"\u2014"}</b></td>
      <td class="acc"><button class="btn btn-out btn-xs" data-acc="editar" data-i="${s}" type="button">Editar</button><button class="btn btn-out btn-xs" data-acc="dup" data-i="${s}" type="button">Duplicar</button><button class="btn btn-out btn-xs" data-acc="dxf" data-i="${s}" type="button">DXF</button><button class="btn btn-out btn-xs" data-acc="ifc" data-i="${s}" type="button">BIM</button><button class="btn btn-out btn-xs" data-acc="informe" data-i="${s}" type="button">Informe</button><button class="btn btn-out btn-xs del" data-acc="borrar" data-i="${s}" type="button" aria-label="Eliminar l\xEDnea ${s+1}">\u2715</button></td></tr>`});let t=Ba(n,Je);e+=`<tr class="subt"><td colspan="6">Base imponible</td><td class="r">${Ft(t.base)}</td><td></td></tr>
        <tr class="subt"><td colspan="6">IVA ${be(Je.iva*100)} %</td><td class="r">${Ft(t.iva)}</td><td></td></tr>
        <tr class="total"><td colspan="6">TOTAL</td><td class="r">${Ft(t.total)}</td><td></td></tr></table></div>`,X("lineas").innerHTML=e,Ma()}function BS(){if(!Lt)return;let n=hr(Lt.cfg),e={cfg:{...Lt.cfg},termico:n?{...n,clave:xs(Lt.cfg)}:null};Mn!==null?(tt[Mn]={...tt[Mn],...e},Qt(`L\xEDnea ${Mn+1} actualizada`),ur()):(tt.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),...e}),Qt(`L\xEDnea ${tt.length} a\xF1adida al presupuesto`),X("referencia").value=""),lr(),jn(),ln()}function zS(n){Mn=n,Ce={...cr(),...tt[n].cfg},lc(),X("modoEdicion").hidden=!1,X("modoEdicion").innerHTML=`Editando la <b>l\xEDnea ${n+1}</b>${tt[n].cfg.referencia?" \xB7 "+gt(tt[n].cfg.referencia):""}`,X("btnAnadir").textContent=`Guardar cambios en la l\xEDnea ${n+1}`,X("btnCancelar").hidden=!1,ln({reencuadrar:!0}),jn(),window.scrollTo({top:0,behavior:"smooth"})}function ur(){Mn=null,X("modoEdicion").hidden=!0,X("btnAnadir").textContent="A\xF1adir al presupuesto",X("btnCancelar").hidden=!0,jn()}X("lineas").addEventListener("click",async n=>{let e=n.target.closest("button[data-acc]");if(!e)return;let t=Number(e.dataset.i),i=tt[t];if(e.dataset.acc==="editar")zS(t);else if(e.dataset.acc==="dup")tt.splice(t+1,0,{...JSON.parse(JSON.stringify(i)),id:Date.now().toString(36)}),lr(),jn(),Qt(`L\xEDnea ${t+1} duplicada`);else if(e.dataset.acc==="borrar"){if(!confirm(`\xBFEliminar la l\xEDnea ${t+1}${i.cfg.referencia?" ("+i.cfg.referencia+")":""}?`))return;tt.splice(t,1),Mn===t?ur():Mn!==null&&Mn>t&&Mn--,lr(),jn()}else if(e.dataset.acc==="dxf")Su([{cfg:i.cfg,titulo:`L\xEDnea ${t+1}`}]);else if(e.dataset.acc==="ifc")Mu([{cfg:i.cfg,titulo:`L\xEDnea ${t+1}`}]);else if(e.dataset.acc==="term"){e.disabled=!0,e.textContent="\u2026";try{await ba(i.cfg)}catch(s){Qt("Error: "+s.message)}jn(),Sa()}else e.dataset.acc==="informe"&&tm(i.cfg,`L\xEDnea ${t+1}`)});async function kS(){let n=X("btnTermTodas");n.disabled=!0;try{for(let e=0;e<tt.length;e++)if(!hr(tt[e].cfg)){n.textContent=`Calculando ${e+1}/${tt.length}\u2026`;try{await ba(tt[e].cfg)}catch(t){Qt(`L\xEDnea ${e+1}: ${t.message}`)}}}finally{n.textContent="Calcular t\xE9rmica de todas",n.disabled=!1,jn(),Sa()}}function Ea(n,e,t){let i=document.createElement("a");i.href=URL.createObjectURL(new Blob([e],{type:t})),i.download=n,document.body.appendChild(i),i.click(),setTimeout(()=>{URL.revokeObjectURL(i.href),i.remove()},1e3)}var rc=n=>(n||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^\w-]+/g,"_").slice(0,30);function Su(n){let e=n.map(({cfg:s,titulo:r})=>({sec:wi(s),cfg:{...s,fecha:Op(),catalogoPlacas:$i},titulo:r})),t,i;if(e.length===1){let{sec:s,cfg:r,titulo:a}=e[0];i=e[0].titulo?vc(e):qu(s,r),t=`cajon_tunel_${s.grande?"GF_":""}P${s.P}_L${s.L}_H${s.H}${vs(r)?`_R${r.recSup||0}-${r.recInt||0}-${r.recExt||0}`:""}_${r.ancho+r.apoyoIzq+r.apoyoDer}mm${r.referencia?"_"+rc(r.referencia):""}${a?"_"+rc(a):""}.dxf`}else i=vc(e),t=`presupuesto_cajon_tunel_${e.length}_lineas.dxf`;Ea(t,Xu(i),"application/dxf"),Qt(`DXF descargado: ${t}`)}function Mu(n){let e=n.map(({cfg:a,titulo:o})=>{let l=wi(a),c=An(Je,a.material);return{sec:l,cfg:a,pre:Fa(l,a,Je),termico:hr(a),titulo:o,matEPS:{nombre:c.nombre,lambda:c.lambda,densidad:c.densidad},matRec:{nombre:bn.nombre,lambda:bn.lambda,densidad:bn.densidad},lamina:_s,placa:gn(a),persiana:ac(a,l),cp:Kt.CP_PERSIANA}}),t=e.filter(a=>!a.termico).length,i=e[0].cfg,s=e[0].sec,r=e.length===1?`cajon_tunel_${s.grande?"GF_":""}P${s.P}_L${s.L}_H${s.H}_${i.ancho+i.apoyoIzq+i.apoyoDer}mm${i.referencia?"_"+rc(i.referencia):""}${e[0].titulo?"_"+rc(e[0].titulo):""}.ifc`:`presupuesto_cajon_tunel_${e.length}_lineas.ifc`;Ea(r,ju(e,{nombreArchivo:r,condiciones:Gt,nucleo:ic}),"application/x-step"),Qt(`BIM descargado: ${r}${t?` \xB7 ${t===1&&e.length===1?"sin":t+" sin"} resultados t\xE9rmicos (calcula antes para incluirlos)`:""}`)}function Jp(n){return Lp(n.map(({cfg:e,titulo:t})=>({nombre:`${t?t+" \xB7 ":""}${e.referencia?e.referencia+" \xB7 ":""}P${e.P} L${e.L} H${e.H}${vs(e)?` \xB7 rec. ${e.recSup||0}/${e.recInt||0}/${e.recExt||0}`:""}`,modelo:Wp(e),ti:Gt.ti,te:Gt.te})))}function Kp(n){let e=JSON.stringify(Jp(n));try{localStorage.setItem(gS,e)}catch{Ea("Aislantherm_v2_cajon.json",e,"application/json"),Qt("No se pudo pasar directamente: abre el .json descargado en Aislantherm v2");return}window.open(_S,"_blank")}function Qp(n,e){X("impresion").className="impresion "+e,X("impresion").innerHTML=n,setTimeout(()=>window.print(),60)}var em=n=>`<div class="f-cab"><span class="logo">AISLAN<b>TECH</b></span><div><b>${n}</b><br>${Op()}</div></div>`;async function tm(n,e=""){Qt("Preparando el informe t\xE9rmico\u2026");let t;try{t=await ba(n)}catch(d){Qt("Error en el c\xE1lculo: "+d.message);return}let i=t.resumen,s=wi(n),r=An(Je,n.material),a=document.createElement("canvas");a.width=1100,a.height=900,fu(a,t.r,t.modelo,Gt);let o=t.r,l=Object.values(t.modelo.materiales),c=`${em("Informe t\xE9rmico \xB7 caj\xF3n t\xFAnel a medida")}
  <h3>${gt(e)}${n.referencia?" \xB7 "+gt(n.referencia):""}</h3>
  <p>${s.catalogo?"Secci\xF3n de cat\xE1logo":`<b>${s.grande?"Secci\xF3n de gran formato (tapa y pared exterior \xD7 1,5)":"Secci\xF3n personalizada"} (pendiente de revisi\xF3n t\xE9cnica)</b>`}: profundidad ${be(s.P,1)} mm, altura ${be(s.H,1)} mm, pared interior ${be(s.L,1)} mm, \xD8 c\xE1mara del rollo ${be(s.rollo.D,1)} mm. Longitud ${be(n.ancho+n.apoyoIzq+n.apoyoDer)} mm.${vs(n)?` Recrecidos de ${gt(bn.nombre)} (\u03BB ${be(bn.lambda,3)}): ${_u(n)} mm; secci\xF3n total ${be(s.envolvente.ancho,1)} \xD7 ${be(s.envolvente.alto,1)} mm.`:""}</p>
  <div class="kpis imp">${Xp(i)}<div class="kpi"><div class="kpi-l">L<sup>2D</sup></div><div class="kpi-v">${Fn(i.L2D,4)} <small>W/(m\xB7K)</small></div></div></div>
  <div class="f-g"><img src="${a.toDataURL("image/png")}" alt="Campo de temperaturas"><div>${Va(s,n,$i)}</div></div>
  <h3>Materiales</h3>
  <table class="t">${l.map(d=>`<tr><th>${gt(d.nombre)}</th><td>${d.kind==="solid"?"\u03BB = "+be(d.k,3)+" W/(m\xB7K)":d.kind==="cav_vent"?"ambiente exterior, Rs = 0,13 m\xB2K/W":d.kind==="cav_slight"?"2 \xB7 \u03BBeq (ISO 10077-2)":"\u03BBeq seg\xFAn ISO 10077-2 (cavidad no ventilada)"}</td></tr>`).join("")}</table>
  <h3>Condiciones y m\xE9todo</h3>
  <table class="t">
    <tr><th>Temperaturas</th><td>\u03B8i = ${Gt.ti} \xB0C \xB7 \u03B8e = ${Gt.te} \xB0C</td></tr>
    <tr><th>U (ISO 10077-2)</th><td>Rsi = 0,13 \xB7 Rse = 0,04 m\xB2K/W \xB7 U = L2D / altura de la cara interior (${be(s.envolvente.alto,1)} mm)</td></tr>
    <tr><th>fRsi (ISO 13788)</th><td>Rsi = 0,25 m\xB2K/W \xB7 criterio fRsi \u2265 ${be(Gt.fRsiMin,2)}</td></tr>
    <tr><th>Contornos</th><td>Cara interior: ${gn(n)?`placa de yeso ${gt(gn(n).texto)}, \u03BB ${be(gn(n).lambda,2)}`:"EPS sin placa"} (Rsi) \xB7 cara exterior (Rse) \xB7 base y coronaci\xF3n adiab\xE1ticas (caj\xF3n aislado)</td></tr>
    <tr><th>C\xE1lculo</th><td>Diferencias finitas 2D, gradiente conjugado \xB7 resoluci\xF3n ${i.res||Gt.resolucion} \xB7 convergencia ${i.convergido?"OK":"NO"} (balance U ${o.conv.U.balance.toExponential(1)}) \xB7 independencia de malla \u0394L2D ${i.malla!==null?Fn(i.malla*100,2)+" %":"\u2014"} (criterio &lt; 1 %)</td></tr>
    <tr><th>Software</th><td>N\xFAcleo Aislantherm ${gt(ic)}. Bater\xEDa de verificaci\xF3n con soluciones exactas (muro multicapa, Laplace 2D, \u03BBeq de cavidades, regiones anidadas): 9/9 casos OK.</td></tr>
  </table>
  <p class="note"><b>Alcance.</b> C\xE1lculo del caj\xF3n aislado, con base y coronaci\xF3n adiab\xE1ticas. No incluye el puente t\xE9rmico de su instalaci\xF3n en obra (muro, dintel, carpinter\xEDa, gu\xEDa). Para \u03A8 y el fRsi en obra hay que modelar el encuentro completo en Aislantherm v2. Los \u03BB son ${Je.ejemplo?"orientativos":"los de la tarifa"}: para documentaci\xF3n oficial usa el \u03BBD declarado (DoP) del material.${s.catalogo?"":" La geometr\xEDa personalizada se genera con las reglas del modelo CAD de cat\xE1logo y debe revisarse antes de fabricar."}</p>`;Qp(c,"informe")}function VS(){let n=[],e="";tt.forEach((i,s)=>{let{sec:r,pre:a,per:o}=vu(i);if(!a)return;n.push(a.base);let l=hr(i.cfg);e+=`<tr><td>${s+1}</td><td class="mini">${Va(r,i.cfg,$i)}</td><td><b>${gt(i.cfg.referencia)||"\u2014"}</b><br>${Zp(i.cfg,o)}</td>
      <td>${l?`U ${Fn(l.U,3)}<br>fRsi ${Fn(l.fRsi,3)}`:"\u2014"}</td><td class="r">${i.cfg.cantidad}</td><td class="r">${Ft(a.unidad)}</td><td class="r">${Ft(a.base)}</td></tr>`});let t=Ba(n,Je);Qp(`${em("Presupuesto \xB7 caj\xF3n t\xFAnel a medida")}
    <table class="t lineas"><tr><th>#</th><th>Secci\xF3n</th><th>Configuraci\xF3n</th><th>T\xE9rmica</th><th class="r">Cant.</th><th class="r">Precio ud.</th><th class="r">Importe</th></tr>${e}
    <tr class="subt"><td colspan="6">Base imponible</td><td class="r">${Ft(t.base)}</td></tr><tr class="subt"><td colspan="6">IVA ${be(Je.iva*100)} %</td><td class="r">${Ft(t.iva)}</td></tr>
    <tr class="total"><td colspan="6">TOTAL</td><td class="r">${Ft(t.total)}</td></tr></table>
    <p class="note">${Je.ejemplo?"<b>TARIFA DE EJEMPLO, sin validez comercial.</b> ":""}Precio orientativo sujeto a revisi\xF3n t\xE9cnica. U y fRsi: caj\xF3n aislado, c\xE1lculo Aislantherm v2 (Rsi 0,13 / 0,25; \u03B8i ${Gt.ti} \xB0C, \u03B8e ${Gt.te} \xB0C). Las l\xEDneas personalizadas requieren revisi\xF3n t\xE9cnica antes de fabricar.</p>${OS()}`,"presupuesto")}function GS(){Ea(`presupuesto_cajon_tunel_${new Date().toISOString().slice(0,10)}.json`,JSON.stringify({formato:"aislantech-presupuesto-cajon",version:2,fecha:new Date().toISOString(),persiana:_t,lineas:tt},null,1),"application/json")}function HS(n){let e=new FileReader;e.onload=()=>{try{let t=JSON.parse(e.result);if(t.formato!=="aislantech-presupuesto-cajon"||!Array.isArray(t.lineas))throw new Error("no es un presupuesto de caj\xF3n t\xFAnel");let i=t.lineas.filter(s=>s&&s.cfg).map(s=>({id:s.id||Date.now().toString(36),cfg:{...cr(),...s.cfg},termico:s.termico||null}));if(tt.length&&!confirm(`\xBFSustituir las ${tt.length} l\xEDneas actuales por las ${i.length} del archivo?`))return;tt=i,t.persiana&&(_t=sc(t.persiana),kp(),qp()),ur(),lr(),ln(),Qt(`${i.length} l\xEDneas cargadas${t.persiana?" (con su persiana y viento)":""}`)}catch(t){Qt("Archivo no v\xE1lido: "+t.message)}},e.readAsText(n)}function Qt(n){let e=X("toast");e.textContent=n,e.classList.add("on"),clearTimeout(Qt._t),Qt._t=setTimeout(()=>e.classList.remove("on"),2800)}X("form").addEventListener("input",n=>{n.target.name!=="tipoSec"&&ln()});X("form").addEventListener("change",n=>{if(n.target.name==="tipoSec"){if(n.target.value==="per")X("Pp").value=Ce.P,X("Lp").value=Ce.L,X("Hp").value=Ce.H||oi;else if(n.target.value==="gran"){let e=La,t=(i,s,r)=>i>=e[s][0]&&i<=e[s][1]?i:r;X("Pp").value=t(Ce.P,"P",320),X("Lp").value=Ce.L,X("Hp").value=t(Ce.H,"H",320)}Hp()}ln()});X("form").addEventListener("submit",n=>n.preventDefault());X("btnAnadir").addEventListener("click",BS);X("btnCancelar").addEventListener("click",()=>{ur(),Ce=cr(),lc(),ln({reencuadrar:!0})});X("btnDxf").addEventListener("click",()=>Lt&&Su([{cfg:Lt.cfg}]));X("btnIfc").addEventListener("click",()=>Lt&&Mu([{cfg:Lt.cfg}]));X("btnCO2").addEventListener("click",()=>Lt&&nd(td(Lt.sec,Lt.cfg,Je),"../Calculadora%20de%20CO2.html"));X("btnIfcTodas").addEventListener("click",()=>Mu(tt.map((n,e)=>({cfg:n.cfg,titulo:`L\xEDnea ${e+1}`}))));X("btnTermico").addEventListener("click",RS);X("btnInforme").addEventListener("click",()=>Lt&&tm(Lt.cfg,Mn!==null?`L\xEDnea ${Mn+1}`:"Configuraci\xF3n en edici\xF3n"));X("btnAislantherm").addEventListener("click",()=>Lt&&Kp([{cfg:Lt.cfg}]));X("btnProyecto").addEventListener("click",()=>Lt&&Ea("Aislantherm_v2_cajon.json",JSON.stringify(Jp([{cfg:Lt.cfg}])),"application/json"));X("btnTermTodas").addEventListener("click",kS);X("btnDxfTodas").addEventListener("click",()=>Su(tt.map((n,e)=>({cfg:n.cfg,titulo:`L\xEDnea ${e+1}`}))));X("btnAislanthermTodas").addEventListener("click",()=>Kp(tt.map((n,e)=>({cfg:n.cfg,titulo:`L\xEDnea ${e+1}`}))));X("btnImprimir").addEventListener("click",VS);X("btnExportar").addEventListener("click",GS);X("fichImportar").addEventListener("change",n=>{n.target.files[0]&&HS(n.target.files[0]),n.target.value=""});X("btnVaciar").addEventListener("click",()=>{confirm("\xBFVaciar el presupuesto? Se eliminan todas las l\xEDneas.")&&(tt=[],ur(),lr(),jn())});X("muro").addEventListener("change",()=>ln());X("corte").addEventListener("change",()=>{X("posCorte").disabled=!X("corte").checked,ln(),X("corte").checked?ys.encuadrarCorte():ys.encuadrar()});X("posCorte").addEventListener("input",()=>ln());X("btnEncuadrar").addEventListener("click",()=>X("corte").checked?ys.encuadrarCorte():ys.encuadrar());X("btnReiniciar").addEventListener("click",()=>{ur(),Ce=cr(),lc(),ln({reencuadrar:!0})});X("btnEnlace").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(location.href),Qt("Enlace copiado: abre esta misma configuraci\xF3n")}catch{Qt("No se pudo copiar; copia la direcci\xF3n de la barra del navegador")}});var $S={obraMuro:["muro",100,1e3],obraHolgura:["holgura",0,300],obraCanto:["canto",100,600]};for(let[n,[e,t,i]]of Object.entries($S))X(n).value=ya[e],X(n).addEventListener("input",()=>{let s=Number(X(n).value);if(!(!Number.isFinite(s)||s<t||s>i)){ya[e]=s;try{localStorage.setItem(Fp,JSON.stringify(ya))}catch{}ln()}});X("ventana").checked=ri.on;X("ventanaCierre").value=Math.round(ri.cierre*100);function nm(){ri.on=X("ventana").checked,ri.cierre=Number(X("ventanaCierre").value)/100,vS(),ln()}X("ventanaCierre").addEventListener("input",nm);X("ventana").addEventListener("change",()=>{nm(),X("corte").checked||ys.encuadrar()});function im(){X("pylOpciones").classList.toggle("off",!X("pyl").checked);for(let n of["pylCapas","pylEspesor","pylTipo"])X(n).disabled=!X("pyl").checked}X("pyl").addEventListener("change",im);var sm=()=>X("obraFila").classList.toggle("off",!X("muro").checked);X("muro").addEventListener("change",sm);var WS=(Je.servidorPrecios||"").replace(/\/api\/precios-cajon$/,"/api/order-cajon"),XS="2026-12d",bu="aislantech.presupuestador.cajon.cliente",rm=["nombre","email","telefono","direccion","cp","facturacion"],gs=(()=>{try{return JSON.parse(localStorage.getItem(bu))||{}}catch{return{}}})();for(let n of rm)X("c_"+n).value=gs[n]||"",X("c_"+n).addEventListener("input",()=>{gs[n]=X("c_"+n).value;try{localStorage.setItem(bu,JSON.stringify(gs))}catch{}Ma()});X("entrega").value=bc[gs.entrega]?gs.entrega:"barcelona";X("acepto").addEventListener("change",()=>Ma());X("entrega").addEventListener("change",()=>{gs.entrega=X("entrega").value;try{localStorage.setItem(bu,JSON.stringify(gs))}catch{}Ma()});function am(){let n=tt.map(vu),e=n.every(i=>i.pre&&!i.err.length),t=Ju(n.filter(i=>i.pre).map(i=>i.pre.base),Je,X("entrega").value);return{calc:n,validas:e,t}}function Ma(){let{validas:n,t:e}=am(),t=X("entrega").value,i=t==="taller",s=t==="consultar",r=Ec(Je),a=Math.max(0,r-e.subtotal),o=Ft(r).replace(/,00(?=\s*€)/,"");document.querySelectorAll(".pedido .envio").forEach(d=>d.classList.toggle("off",i)),X("entregaNota").textContent=t==="barcelona"?`Env\xEDo gratuito a la provincia de Barcelona (CP 08xxx) en pedidos desde ${o} sin IVA.`+(a>0&&tt.length?` Te faltan ${Ft(a)}.`:""):i?"Sin portes. Taller: Riera, 3 \xB7 08393 Caldes d'Estrac (Barcelona). Te avisamos cuando est\xE9 listo.":`Fuera de la provincia de Barcelona, o en pedidos por debajo de ${o}: te enviamos el precio del transporte y el pedido se paga cuando lo confirmes.`,X("totalesPedido").innerHTML=`<tr><td>Cajones (${tt.length} l\xEDnea${tt.length===1?"":"s"})</td><td class="r">${Ft(e.subtotal)}</td></tr>
    <tr><td>${i?"Portes (recogida en taller)":s?"Transporte":"Portes (provincia de Barcelona)"}</td><td class="r">${s?"a consultar":Ft(e.portes)}</td></tr>
    <tr><td>Base imponible${s?" (sin transporte)":""}</td><td class="r">${Ft(e.base)}</td></tr><tr><td>IVA ${be(Je.iva*100)} %</td><td class="r">${Ft(e.iva)}</td></tr>
    <tr class="total"><td>Total${s?" sin transporte":""}</td><td class="r">${Ft(e.total)}</td></tr>`;let l=tt.length&&n?Tc(t,e.subtotal,void 0,Je):"",c=tt.length?n?l?l+" Elige recogida en taller o consulta el transporte.":!s&&!Je.preciosServidor?"No se han podido cargar los precios vigentes: recarga la p\xE1gina.":"":"Corrige las l\xEDneas marcadas en rojo.":"A\xF1ade al menos un caj\xF3n al presupuesto.";X("btnPedido").textContent=s?"Consultar transporte por email":"Pagar con tarjeta",X("btnPedido").disabled=!!c||va,va||(X("msgPedido").className="note"+(c&&tt.length?" ko":""),X("msgPedido").textContent=c||(s?"Se abre tu correo con el resumen del pedido para info@aislantech.es. Te respondemos con el precio del transporte. Plazo de entrega: 2 semanas desde el pago.":"Pago seguro con tarjeta a trav\xE9s de Redsys. Plazo de entrega: 2 semanas desde la confirmaci\xF3n del pago. Te enviamos la confirmaci\xF3n por email."))}function qS(n,e,t){let i=a=>be(a,Number.isInteger(a)?0:1),r=["Hola, quiero el precio del transporte para este pedido de cajones t\xFAnel:","",...tt.map((a,o)=>{let l=a.cfg,c=l.ancho+l.apoyoIzq+l.apoyoDer;return`${o+1}. ${l.referencia?`\xAB${l.referencia}\xBB `:""}${l.grande?"Gran formato \xB7 ":l.personalizada?"Personalizada \xB7 ":""}P ${i(l.P)} \xD7 H ${i(l.H)} \xB7 pared int. ${i(l.L)} mm \xB7 longitud ${c} mm \xB7 ${l.cantidad} ud \xB7 ${Ft(e[o].pre.base)} sin IVA`}),"",`Cajones: ${Ft(t.subtotal)} sin IVA (${Ft(t.total)} con IVA, sin transporte)`,"",`Entrega en: ${n.direccion}, ${n.cp}`,`Nombre o empresa: ${n.nombre}`,`Tel\xE9fono: ${n.telefono}`,`Email: ${n.email}`,n.facturacion?`Facturaci\xF3n: ${n.facturacion}`:"","","Configuraci\xF3n completa: adjunto el presupuesto guardado (.json) si lo necesit\xE1is."].filter((a,o,l)=>a!==""||l[o-1]!=="");return`mailto:info@aislantech.es?subject=${encodeURIComponent(`Consulta de transporte \xB7 caj\xF3n t\xFAnel \xB7 CP ${n.cp}`)}&body=${encodeURIComponent(r.join(`
`))}`}var va=!1;X("btnPedido").addEventListener("click",async()=>{if(va)return;let n=(p,f=!0)=>{X("msgPedido").className="note"+(f?" ko":""),X("msgPedido").textContent=p};if(Mn!==null)return n("Guarda o cancela la l\xEDnea que est\xE1s editando antes de pagar.");let e=Object.fromEntries(rm.map(p=>[p,String(X("c_"+p).value||"").trim()])),t=X("entrega").value,i=t==="taller";if(!e.nombre||!e.telefono||!i&&!e.direccion)return n(i?"Completa nombre, email y tel\xE9fono.":"Completa nombre, email, tel\xE9fono y direcci\xF3n de entrega.");if(!/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(e.email))return n("El email no es v\xE1lido.");if(!i&&!/^\d{5}$/.test(e.cp))return n("Revisa el c\xF3digo postal (5 cifras).");let{calc:s,validas:r,t:a}=am();if(!tt.length||!r)return n("Revisa las l\xEDneas del presupuesto.");if(t==="consultar"){let p=qS(e,s,a);X("msgPedido").className="note",X("msgPedido").innerHTML=`Se abre tu correo con la consulta. Si no se abre, <a id="enlaceConsulta" href="${gt(p)}">pulsa aqu\xED</a> o escr\xEDbenos a info@aislantech.es.`,location.href=p;return}if(t==="barcelona"&&!Ac(e.cp))return n("El env\xEDo gratuito es solo para la provincia de Barcelona (c\xF3digos postales 08xxx). Para otras provincias, elige \xABconsultar transporte\xBB.");let o=Tc(t,a.subtotal,e.cp,Je);if(o)return n(o);if(!X("acepto").checked)return n("Debes aceptar las condiciones de contrataci\xF3n.");let l=oc(),c={};for(let p of tt)p.cfg.premarco&&l[p.cfg.premarco]&&(c[p.cfg.premarco]=l[p.cfg.premarco]);let d=new FormData;d.append("items",JSON.stringify(tt.map((p,f)=>({cfg:p.cfg,base:s[f].pre.base})))),d.append("premarcos",JSON.stringify(c)),d.append("cliente",JSON.stringify({nombre:e.nombre,email:e.email,telefono:e.telefono,direccion:i?"":`${e.direccion}, ${e.cp}`,codigoPostal:i?"":e.cp,facturacion:e.facturacion,aceptaCondiciones:!0,versionCondiciones:XS,fechaAceptacion:new Date().toISOString()})),d.append("entrega",t),d.append("total",a.total.toFixed(2)),va=!0,X("btnPedido").disabled=!0,n("Preparando el pago seguro\u2026",!1);try{let p=await fetch(WS,{method:"POST",body:d}),f=await p.text();if(!p.ok)throw new Error(f||`Error del servidor (${p.status})`);let g=document.createElement("div");g.hidden=!0,g.innerHTML=f,document.body.appendChild(g);let x=g.querySelector("form");if(!x)throw g.remove(),new Error("respuesta sin formulario de pago");n("Redirigiendo a la pasarela de pago\u2026",!1),x.submit()}catch(p){va=!1,n("No se ha podido iniciar el pago: "+p.message+" Si el problema contin\xFAa, escr\xEDbenos a info@aislantech.es."),X("btnPedido").disabled=!1}});async function YS(){if(!Je.servidorPrecios)return;let n=new AbortController,e=setTimeout(()=>n.abort(),4e3);try{let t=await fetch(Je.servidorPrecios,{cache:"no-store",signal:n.signal});if(!t.ok)throw new Error("HTTP "+t.status);let i=await t.json();if(Zu(Je,i),Je.preciosServidor=!0,i.origen!=="panel")return;Je.ejemplo=!1,Je.origenPrecios="Tarifa vigente"+(i.actualizado?` (actualizada el ${new Date(i.actualizado).toLocaleDateString("es-ES")}).`:".")}catch(t){console.warn("Precios del servidor no disponibles; se usa config/tarifas.js:",t.message)}finally{clearTimeout(e)}}mS&&document.body.classList.add("interno");X("muro").checked=Je.porDefecto.muro!==!1;sm();var jS=(async()=>{await YS(),X("avisoTarifa").hidden=!Je.ejemplo,X("origenPrecios").textContent=Je.origenPrecios||"",lc(),qp(),ln({reencuadrar:!0}),jn()})();window.PRESUPUESTADOR={estado:()=>Lt,lineas:()=>tt,persiana:()=>_t,actualizar:ln,termica:ba,cache:Yn,listo:jS,tarifa:Je};})();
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
