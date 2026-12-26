(()=>{var Wp=Object.create;var _u=Object.defineProperty;var Xp=Object.getOwnPropertyDescriptor;var qp=Object.getOwnPropertyNames;var Yp=Object.getPrototypeOf,jp=Object.prototype.hasOwnProperty;var Zp=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var Jp=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of qp(t))!jp.call(n,s)&&s!==e&&_u(n,s,{get:()=>t[s],enumerable:!(i=Xp(t,s))||i.enumerable});return n};var Kp=(n,t,e)=>(e=n!=null?Wp(Yp(n)):{},Jp(t||!n||!n.__esModule?_u(e,"default",{value:n,enumerable:!0}):e,n));var Su=Zp((nc,ic)=>{(function(n,t){typeof nc=="object"&&typeof ic<"u"?ic.exports=t():typeof define=="function"&&define.amd?define(t):(n=typeof globalThis<"u"?globalThis:n||self,n.polygonClipping=t())})(nc,(function(){"use strict";function n(U,u){var h={label:0,sent:function(){if(b[0]&1)throw b[1];return b[1]},trys:[],ops:[]},v,w,b,O;return O={next:F(0),throw:F(1),return:F(2)},typeof Symbol=="function"&&(O[Symbol.iterator]=function(){return this}),O;function F(L){return function(K){return D([L,K])}}function D(L){if(v)throw new TypeError("Generator is already executing.");for(;h;)try{if(v=1,w&&(b=L[0]&2?w.return:L[0]?w.throw||((b=w.return)&&b.call(w),0):w.next)&&!(b=b.call(w,L[1])).done)return b;switch(w=0,b&&(L=[L[0]&2,b.value]),L[0]){case 0:case 1:b=L;break;case 4:return h.label++,{value:L[1],done:!1};case 5:h.label++,w=L[1],L=[0];continue;case 7:L=h.ops.pop(),h.trys.pop();continue;default:if(b=h.trys,!(b=b.length>0&&b[b.length-1])&&(L[0]===6||L[0]===2)){h=0;continue}if(L[0]===3&&(!b||L[1]>b[0]&&L[1]<b[3])){h.label=L[1];break}if(L[0]===6&&h.label<b[1]){h.label=b[1],b=L;break}if(b&&h.label<b[2]){h.label=b[2],h.ops.push(L);break}b[2]&&h.ops.pop(),h.trys.pop();continue}L=u.call(U,h)}catch(K){L=[6,K],w=0}finally{v=b=0}if(L[0]&5)throw L[1];return{value:L[0]?L[1]:void 0,done:!0}}}var t=(function(){function U(u,h){this.next=null,this.key=u,this.data=h,this.left=null,this.right=null}return U})();function e(U,u){return U>u?1:U<u?-1:0}function i(U,u,h){for(var v=new t(null,null),w=v,b=v;;){var O=h(U,u.key);if(O<0){if(u.left===null)break;if(h(U,u.left.key)<0){var F=u.left;if(u.left=F.right,F.right=u,u=F,u.left===null)break}b.left=u,b=u,u=u.left}else if(O>0){if(u.right===null)break;if(h(U,u.right.key)>0){var F=u.right;if(u.right=F.left,F.left=u,u=F,u.right===null)break}w.right=u,w=u,u=u.right}else break}return w.right=u.left,b.left=u.right,u.left=v.right,u.right=v.left,u}function s(U,u,h,v){var w=new t(U,u);if(h===null)return w.left=w.right=null,w;h=i(U,h,v);var b=v(U,h.key);return b<0?(w.left=h.left,w.right=h,h.left=null):b>=0&&(w.right=h.right,w.left=h,h.right=null),w}function r(U,u,h){var v=null,w=null;if(u){u=i(U,u,h);var b=h(u.key,U);b===0?(v=u.left,w=u.right):b<0?(w=u.right,u.right=null,v=u):(v=u.left,u.left=null,w=u)}return{left:v,right:w}}function a(U,u,h){return u===null?U:(U===null||(u=i(U.key,u,h),u.left=U),u)}function o(U,u,h,v,w){if(U){v(""+u+(h?"\u2514\u2500\u2500 ":"\u251C\u2500\u2500 ")+w(U)+`
`);var b=u+(h?"    ":"\u2502   ");U.left&&o(U.left,b,!1,v,w),U.right&&o(U.right,b,!0,v,w)}}var l=(function(){function U(u){u===void 0&&(u=e),this._root=null,this._size=0,this._comparator=u}return U.prototype.insert=function(u,h){return this._size++,this._root=s(u,h,this._root,this._comparator)},U.prototype.add=function(u,h){var v=new t(u,h);this._root===null&&(v.left=v.right=null,this._size++,this._root=v);var w=this._comparator,b=i(u,this._root,w),O=w(u,b.key);return O===0?this._root=b:(O<0?(v.left=b.left,v.right=b,b.left=null):O>0&&(v.right=b.right,v.left=b,b.right=null),this._size++,this._root=v),this._root},U.prototype.remove=function(u){this._root=this._remove(u,this._root,this._comparator)},U.prototype._remove=function(u,h,v){var w;if(h===null)return null;h=i(u,h,v);var b=v(u,h.key);return b===0?(h.left===null?w=h.right:(w=i(u,h.left,v),w.right=h.right),this._size--,w):h},U.prototype.pop=function(){var u=this._root;if(u){for(;u.left;)u=u.left;return this._root=i(u.key,this._root,this._comparator),this._root=this._remove(u.key,this._root,this._comparator),{key:u.key,data:u.data}}return null},U.prototype.findStatic=function(u){for(var h=this._root,v=this._comparator;h;){var w=v(u,h.key);if(w===0)return h;w<0?h=h.left:h=h.right}return null},U.prototype.find=function(u){return this._root&&(this._root=i(u,this._root,this._comparator),this._comparator(u,this._root.key)!==0)?null:this._root},U.prototype.contains=function(u){for(var h=this._root,v=this._comparator;h;){var w=v(u,h.key);if(w===0)return!0;w<0?h=h.left:h=h.right}return!1},U.prototype.forEach=function(u,h){for(var v=this._root,w=[],b=!1;!b;)v!==null?(w.push(v),v=v.left):w.length!==0?(v=w.pop(),u.call(h,v),v=v.right):b=!0;return this},U.prototype.range=function(u,h,v,w){for(var b=[],O=this._comparator,F=this._root,D;b.length!==0||F;)if(F)b.push(F),F=F.left;else{if(F=b.pop(),D=O(F.key,h),D>0)break;if(O(F.key,u)>=0&&v.call(w,F))return this;F=F.right}return this},U.prototype.keys=function(){var u=[];return this.forEach(function(h){var v=h.key;return u.push(v)}),u},U.prototype.values=function(){var u=[];return this.forEach(function(h){var v=h.data;return u.push(v)}),u},U.prototype.min=function(){return this._root?this.minNode(this._root).key:null},U.prototype.max=function(){return this._root?this.maxNode(this._root).key:null},U.prototype.minNode=function(u){if(u===void 0&&(u=this._root),u)for(;u.left;)u=u.left;return u},U.prototype.maxNode=function(u){if(u===void 0&&(u=this._root),u)for(;u.right;)u=u.right;return u},U.prototype.at=function(u){for(var h=this._root,v=!1,w=0,b=[];!v;)if(h)b.push(h),h=h.left;else if(b.length>0){if(h=b.pop(),w===u)return h;w++,h=h.right}else v=!0;return null},U.prototype.next=function(u){var h=this._root,v=null;if(u.right){for(v=u.right;v.left;)v=v.left;return v}for(var w=this._comparator;h;){var b=w(u.key,h.key);if(b===0)break;b<0?(v=h,h=h.left):h=h.right}return v},U.prototype.prev=function(u){var h=this._root,v=null;if(u.left!==null){for(v=u.left;v.right;)v=v.right;return v}for(var w=this._comparator;h;){var b=w(u.key,h.key);if(b===0)break;b<0?h=h.left:(v=h,h=h.right)}return v},U.prototype.clear=function(){return this._root=null,this._size=0,this},U.prototype.toList=function(){return g(this._root)},U.prototype.load=function(u,h,v){h===void 0&&(h=[]),v===void 0&&(v=!1);var w=u.length,b=this._comparator;if(v&&_(u,h,0,w-1,b),this._root===null)this._root=c(u,h,0,w),this._size=w;else{var O=m(this.toList(),d(u,h),b);w=this._size+w,this._root=f({head:O},0,w)}return this},U.prototype.isEmpty=function(){return this._root===null},Object.defineProperty(U.prototype,"size",{get:function(){return this._size},enumerable:!0,configurable:!0}),Object.defineProperty(U.prototype,"root",{get:function(){return this._root},enumerable:!0,configurable:!0}),U.prototype.toString=function(u){u===void 0&&(u=function(v){return String(v.key)});var h=[];return o(this._root,"",!0,function(v){return h.push(v)},u),h.join("")},U.prototype.update=function(u,h,v){var w=this._comparator,b=r(u,this._root,w),O=b.left,F=b.right;w(u,h)<0?F=s(h,v,F,w):O=s(h,v,O,w),this._root=a(O,F,w)},U.prototype.split=function(u){return r(u,this._root,this._comparator)},U.prototype[Symbol.iterator]=function(){var u,h,v;return n(this,function(w){switch(w.label){case 0:u=this._root,h=[],v=!1,w.label=1;case 1:return v?[3,6]:u===null?[3,2]:(h.push(u),u=u.left,[3,5]);case 2:return h.length===0?[3,4]:(u=h.pop(),[4,u]);case 3:return w.sent(),u=u.right,[3,5];case 4:v=!0,w.label=5;case 5:return[3,1];case 6:return[2]}})},U})();function c(U,u,h,v){var w=v-h;if(w>0){var b=h+Math.floor(w/2),O=U[b],F=u[b],D=new t(O,F);return D.left=c(U,u,h,b),D.right=c(U,u,b+1,v),D}return null}function d(U,u){for(var h=new t(null,null),v=h,w=0;w<U.length;w++)v=v.next=new t(U[w],u[w]);return v.next=null,h.next}function g(U){for(var u=U,h=[],v=!1,w=new t(null,null),b=w;!v;)u?(h.push(u),u=u.left):h.length>0?(u=b=b.next=h.pop(),u=u.right):v=!0;return b.next=null,w.next}function f(U,u,h){var v=h-u;if(v>0){var w=u+Math.floor(v/2),b=f(U,u,w),O=U.head;return O.left=b,U.head=U.head.next,O.right=f(U,w+1,h),O}return null}function m(U,u,h){for(var v=new t(null,null),w=v,b=U,O=u;b!==null&&O!==null;)h(b.key,O.key)<0?(w.next=b,b=b.next):(w.next=O,O=O.next),w=w.next;return b!==null?w.next=b:O!==null&&(w.next=O),v.next}function _(U,u,h,v,w){if(!(h>=v)){for(var b=U[h+v>>1],O=h-1,F=v+1;;){do O++;while(w(U[O],b)<0);do F--;while(w(U[F],b)>0);if(O>=F)break;var D=U[O];U[O]=U[F],U[F]=D,D=u[O],u[O]=u[F],u[F]=D}_(U,u,h,F,w),_(U,u,F+1,v,w)}}let S=(U,u)=>U.ll.x<=u.x&&u.x<=U.ur.x&&U.ll.y<=u.y&&u.y<=U.ur.y,x=(U,u)=>{if(u.ur.x<U.ll.x||U.ur.x<u.ll.x||u.ur.y<U.ll.y||U.ur.y<u.ll.y)return null;let h=U.ll.x<u.ll.x?u.ll.x:U.ll.x,v=U.ur.x<u.ur.x?U.ur.x:u.ur.x,w=U.ll.y<u.ll.y?u.ll.y:U.ll.y,b=U.ur.y<u.ur.y?U.ur.y:u.ur.y;return{ll:{x:h,y:w},ur:{x:v,y:b}}},p=Number.EPSILON;p===void 0&&(p=Math.pow(2,-52));let M=p*p,C=(U,u)=>{if(-p<U&&U<p&&-p<u&&u<p)return 0;let h=U-u;return h*h<M*U*u?0:U<u?-1:1};class T{constructor(){this.reset()}reset(){this.xRounder=new I,this.yRounder=new I}round(u,h){return{x:this.xRounder.round(u),y:this.yRounder.round(h)}}}class I{constructor(){this.tree=new l,this.round(0)}round(u){let h=this.tree.add(u),v=this.tree.prev(h);if(v!==null&&C(h.key,v.key)===0)return this.tree.remove(u),v.key;let w=this.tree.next(h);return w!==null&&C(h.key,w.key)===0?(this.tree.remove(u),w.key):u}}let P=new T,y=11102230246251565e-32,E=134217729,z=(3+8*y)*y;function N(U,u,h,v,w){let b,O,F,D,L=u[0],K=v[0],A=0,V=0;K>L==K>-L?(b=L,L=u[++A]):(b=K,K=v[++V]);let H=0;if(A<U&&V<h)for(K>L==K>-L?(O=L+b,F=b-(O-L),L=u[++A]):(O=K+b,F=b-(O-K),K=v[++V]),b=O,F!==0&&(w[H++]=F);A<U&&V<h;)K>L==K>-L?(O=b+L,D=O-b,F=b-(O-D)+(L-D),L=u[++A]):(O=b+K,D=O-b,F=b-(O-D)+(K-D),K=v[++V]),b=O,F!==0&&(w[H++]=F);for(;A<U;)O=b+L,D=O-b,F=b-(O-D)+(L-D),L=u[++A],b=O,F!==0&&(w[H++]=F);for(;V<h;)O=b+K,D=O-b,F=b-(O-D)+(K-D),K=v[++V],b=O,F!==0&&(w[H++]=F);return(b!==0||H===0)&&(w[H++]=b),H}function G(U,u){let h=u[0];for(let v=1;v<U;v++)h+=u[v];return h}function $(U){return new Float64Array(U)}let Z=(3+16*y)*y,k=(2+12*y)*y,j=(9+64*y)*y*y,et=$(4),q=$(8),ft=$(12),nt=$(16),at=$(4);function ht(U,u,h,v,w,b,O){let F,D,L,K,A,V,H,it,tt,ct,gt,zt,dt,Et,Ft,ut,Gt,re,ye=U-w,Re=h-w,Ie=u-b,Te=v-b;Et=ye*Te,V=E*ye,H=V-(V-ye),it=ye-H,V=E*Te,tt=V-(V-Te),ct=Te-tt,Ft=it*ct-(Et-H*tt-it*tt-H*ct),ut=Ie*Re,V=E*Ie,H=V-(V-Ie),it=Ie-H,V=E*Re,tt=V-(V-Re),ct=Re-tt,Gt=it*ct-(ut-H*tt-it*tt-H*ct),gt=Ft-Gt,A=Ft-gt,et[0]=Ft-(gt+A)+(A-Gt),zt=Et+gt,A=zt-Et,dt=Et-(zt-A)+(gt-A),gt=dt-ut,A=dt-gt,et[1]=dt-(gt+A)+(A-ut),re=zt+gt,A=re-zt,et[2]=zt-(re-A)+(gt-A),et[3]=re;let mn=G(4,et),Sn=k*O;if(mn>=Sn||-mn>=Sn||(A=U-ye,F=U-(ye+A)+(A-w),A=h-Re,L=h-(Re+A)+(A-w),A=u-Ie,D=u-(Ie+A)+(A-b),A=v-Te,K=v-(Te+A)+(A-b),F===0&&D===0&&L===0&&K===0)||(Sn=j*O+z*Math.abs(mn),mn+=ye*K+Te*F-(Ie*L+Re*D),mn>=Sn||-mn>=Sn))return mn;Et=F*Te,V=E*F,H=V-(V-F),it=F-H,V=E*Te,tt=V-(V-Te),ct=Te-tt,Ft=it*ct-(Et-H*tt-it*tt-H*ct),ut=D*Re,V=E*D,H=V-(V-D),it=D-H,V=E*Re,tt=V-(V-Re),ct=Re-tt,Gt=it*ct-(ut-H*tt-it*tt-H*ct),gt=Ft-Gt,A=Ft-gt,at[0]=Ft-(gt+A)+(A-Gt),zt=Et+gt,A=zt-Et,dt=Et-(zt-A)+(gt-A),gt=dt-ut,A=dt-gt,at[1]=dt-(gt+A)+(A-ut),re=zt+gt,A=re-zt,at[2]=zt-(re-A)+(gt-A),at[3]=re;let Fn=N(4,et,4,at,q);Et=ye*K,V=E*ye,H=V-(V-ye),it=ye-H,V=E*K,tt=V-(V-K),ct=K-tt,Ft=it*ct-(Et-H*tt-it*tt-H*ct),ut=Ie*L,V=E*Ie,H=V-(V-Ie),it=Ie-H,V=E*L,tt=V-(V-L),ct=L-tt,Gt=it*ct-(ut-H*tt-it*tt-H*ct),gt=Ft-Gt,A=Ft-gt,at[0]=Ft-(gt+A)+(A-Gt),zt=Et+gt,A=zt-Et,dt=Et-(zt-A)+(gt-A),gt=dt-ut,A=dt-gt,at[1]=dt-(gt+A)+(A-ut),re=zt+gt,A=re-zt,at[2]=zt-(re-A)+(gt-A),at[3]=re;let Xi=N(Fn,q,4,at,ft);Et=F*K,V=E*F,H=V-(V-F),it=F-H,V=E*K,tt=V-(V-K),ct=K-tt,Ft=it*ct-(Et-H*tt-it*tt-H*ct),ut=D*L,V=E*D,H=V-(V-D),it=D-H,V=E*L,tt=V-(V-L),ct=L-tt,Gt=it*ct-(ut-H*tt-it*tt-H*ct),gt=Ft-Gt,A=Ft-gt,at[0]=Ft-(gt+A)+(A-Gt),zt=Et+gt,A=zt-Et,dt=Et-(zt-A)+(gt-A),gt=dt-ut,A=dt-gt,at[1]=dt-(gt+A)+(A-ut),re=zt+gt,A=re-zt,at[2]=zt-(re-A)+(gt-A),at[3]=re;let ys=N(Xi,ft,4,at,nt);return nt[ys-1]}function It(U,u,h,v,w,b){let O=(u-b)*(h-w),F=(U-w)*(v-b),D=O-F,L=Math.abs(O+F);return Math.abs(D)>=Z*L?D:-ht(U,u,h,v,w,b,L)}let Ot=(U,u)=>U.x*u.y-U.y*u.x,ot=(U,u)=>U.x*u.x+U.y*u.y,bt=(U,u,h)=>{let v=It(U.x,U.y,u.x,u.y,h.x,h.y);return v>0?-1:v<0?1:0},Rt=U=>Math.sqrt(ot(U,U)),Ut=(U,u,h)=>{let v={x:u.x-U.x,y:u.y-U.y},w={x:h.x-U.x,y:h.y-U.y};return Ot(w,v)/Rt(w)/Rt(v)},pt=(U,u,h)=>{let v={x:u.x-U.x,y:u.y-U.y},w={x:h.x-U.x,y:h.y-U.y};return ot(w,v)/Rt(w)/Rt(v)},Dt=(U,u,h)=>u.y===0?null:{x:U.x+u.x/u.y*(h-U.y),y:h},de=(U,u,h)=>u.x===0?null:{x:h,y:U.y+u.y/u.x*(h-U.x)},Bt=(U,u,h,v)=>{if(u.x===0)return de(h,v,U.x);if(v.x===0)return de(U,u,h.x);if(u.y===0)return Dt(h,v,U.y);if(v.y===0)return Dt(U,u,h.y);let w=Ot(u,v);if(w==0)return null;let b={x:h.x-U.x,y:h.y-U.y},O=Ot(b,u)/w,F=Ot(b,v)/w,D=U.x+F*u.x,L=h.x+O*v.x,K=U.y+F*u.y,A=h.y+O*v.y,V=(D+L)/2,H=(K+A)/2;return{x:V,y:H}};class qt{static compare(u,h){let v=qt.comparePoints(u.point,h.point);return v!==0?v:(u.point!==h.point&&u.link(h),u.isLeft!==h.isLeft?u.isLeft?1:-1:lt.compare(u.segment,h.segment))}static comparePoints(u,h){return u.x<h.x?-1:u.x>h.x?1:u.y<h.y?-1:u.y>h.y?1:0}constructor(u,h){u.events===void 0?u.events=[this]:u.events.push(this),this.point=u,this.isLeft=h}link(u){if(u.point===this.point)throw new Error("Tried to link already linked events");let h=u.point.events;for(let v=0,w=h.length;v<w;v++){let b=h[v];this.point.events.push(b),b.point=this.point}this.checkForConsuming()}checkForConsuming(){let u=this.point.events.length;for(let h=0;h<u;h++){let v=this.point.events[h];if(v.segment.consumedBy===void 0)for(let w=h+1;w<u;w++){let b=this.point.events[w];b.consumedBy===void 0&&v.otherSE.point.events===b.otherSE.point.events&&v.segment.consume(b.segment)}}}getAvailableLinkedEvents(){let u=[];for(let h=0,v=this.point.events.length;h<v;h++){let w=this.point.events[h];w!==this&&!w.segment.ringOut&&w.segment.isInResult()&&u.push(w)}return u}getLeftmostComparator(u){let h=new Map,v=w=>{let b=w.otherSE;h.set(w,{sine:Ut(this.point,u.point,b.point),cosine:pt(this.point,u.point,b.point)})};return(w,b)=>{h.has(w)||v(w),h.has(b)||v(b);let{sine:O,cosine:F}=h.get(w),{sine:D,cosine:L}=h.get(b);return O>=0&&D>=0?F<L?1:F>L?-1:0:O<0&&D<0?F<L?-1:F>L?1:0:D<O?-1:D>O?1:0}}}let Kt=0;class lt{static compare(u,h){let v=u.leftSE.point.x,w=h.leftSE.point.x,b=u.rightSE.point.x,O=h.rightSE.point.x;if(O<v)return 1;if(b<w)return-1;let F=u.leftSE.point.y,D=h.leftSE.point.y,L=u.rightSE.point.y,K=h.rightSE.point.y;if(v<w){if(D<F&&D<L)return 1;if(D>F&&D>L)return-1;let A=u.comparePoint(h.leftSE.point);if(A<0)return 1;if(A>0)return-1;let V=h.comparePoint(u.rightSE.point);return V!==0?V:-1}if(v>w){if(F<D&&F<K)return-1;if(F>D&&F>K)return 1;let A=h.comparePoint(u.leftSE.point);if(A!==0)return A;let V=u.comparePoint(h.rightSE.point);return V<0?1:V>0?-1:1}if(F<D)return-1;if(F>D)return 1;if(b<O){let A=h.comparePoint(u.rightSE.point);if(A!==0)return A}if(b>O){let A=u.comparePoint(h.rightSE.point);if(A<0)return 1;if(A>0)return-1}if(b!==O){let A=L-F,V=b-v,H=K-D,it=O-w;if(A>V&&H<it)return 1;if(A<V&&H>it)return-1}return b>O?1:b<O||L<K?-1:L>K?1:u.id<h.id?-1:u.id>h.id?1:0}constructor(u,h,v,w){this.id=++Kt,this.leftSE=u,u.segment=this,u.otherSE=h,this.rightSE=h,h.segment=this,h.otherSE=u,this.rings=v,this.windings=w}static fromRing(u,h,v){let w,b,O,F=qt.comparePoints(u,h);if(F<0)w=u,b=h,O=1;else if(F>0)w=h,b=u,O=-1;else throw new Error(`Tried to create degenerate segment at [${u.x}, ${u.y}]`);let D=new qt(w,!0),L=new qt(b,!1);return new lt(D,L,[v],[O])}replaceRightSE(u){this.rightSE=u,this.rightSE.segment=this,this.rightSE.otherSE=this.leftSE,this.leftSE.otherSE=this.rightSE}bbox(){let u=this.leftSE.point.y,h=this.rightSE.point.y;return{ll:{x:this.leftSE.point.x,y:u<h?u:h},ur:{x:this.rightSE.point.x,y:u>h?u:h}}}vector(){return{x:this.rightSE.point.x-this.leftSE.point.x,y:this.rightSE.point.y-this.leftSE.point.y}}isAnEndpoint(u){return u.x===this.leftSE.point.x&&u.y===this.leftSE.point.y||u.x===this.rightSE.point.x&&u.y===this.rightSE.point.y}comparePoint(u){if(this.isAnEndpoint(u))return 0;let h=this.leftSE.point,v=this.rightSE.point,w=this.vector();if(h.x===v.x)return u.x===h.x?0:u.x<h.x?1:-1;let b=(u.y-h.y)/w.y,O=h.x+b*w.x;if(u.x===O)return 0;let F=(u.x-h.x)/w.x,D=h.y+F*w.y;return u.y===D?0:u.y<D?-1:1}getIntersection(u){let h=this.bbox(),v=u.bbox(),w=x(h,v);if(w===null)return null;let b=this.leftSE.point,O=this.rightSE.point,F=u.leftSE.point,D=u.rightSE.point,L=S(h,F)&&this.comparePoint(F)===0,K=S(v,b)&&u.comparePoint(b)===0,A=S(h,D)&&this.comparePoint(D)===0,V=S(v,O)&&u.comparePoint(O)===0;if(K&&L)return V&&!A?O:!V&&A?D:null;if(K)return A&&b.x===D.x&&b.y===D.y?null:b;if(L)return V&&O.x===F.x&&O.y===F.y?null:F;if(V&&A)return null;if(V)return O;if(A)return D;let H=Bt(b,this.vector(),F,u.vector());return H===null||!S(w,H)?null:P.round(H.x,H.y)}split(u){let h=[],v=u.events!==void 0,w=new qt(u,!0),b=new qt(u,!1),O=this.rightSE;this.replaceRightSE(b),h.push(b),h.push(w);let F=new lt(w,O,this.rings.slice(),this.windings.slice());return qt.comparePoints(F.leftSE.point,F.rightSE.point)>0&&F.swapEvents(),qt.comparePoints(this.leftSE.point,this.rightSE.point)>0&&this.swapEvents(),v&&(w.checkForConsuming(),b.checkForConsuming()),h}swapEvents(){let u=this.rightSE;this.rightSE=this.leftSE,this.leftSE=u,this.leftSE.isLeft=!0,this.rightSE.isLeft=!1;for(let h=0,v=this.windings.length;h<v;h++)this.windings[h]*=-1}consume(u){let h=this,v=u;for(;h.consumedBy;)h=h.consumedBy;for(;v.consumedBy;)v=v.consumedBy;let w=lt.compare(h,v);if(w!==0){if(w>0){let b=h;h=v,v=b}if(h.prev===v){let b=h;h=v,v=b}for(let b=0,O=v.rings.length;b<O;b++){let F=v.rings[b],D=v.windings[b],L=h.rings.indexOf(F);L===-1?(h.rings.push(F),h.windings.push(D)):h.windings[L]+=D}v.rings=null,v.windings=null,v.consumedBy=h,v.leftSE.consumedBy=h.leftSE,v.rightSE.consumedBy=h.rightSE}}prevInResult(){return this._prevInResult!==void 0?this._prevInResult:(this.prev?this.prev.isInResult()?this._prevInResult=this.prev:this._prevInResult=this.prev.prevInResult():this._prevInResult=null,this._prevInResult)}beforeState(){if(this._beforeState!==void 0)return this._beforeState;if(!this.prev)this._beforeState={rings:[],windings:[],multiPolys:[]};else{let u=this.prev.consumedBy||this.prev;this._beforeState=u.afterState()}return this._beforeState}afterState(){if(this._afterState!==void 0)return this._afterState;let u=this.beforeState();this._afterState={rings:u.rings.slice(0),windings:u.windings.slice(0),multiPolys:[]};let h=this._afterState.rings,v=this._afterState.windings,w=this._afterState.multiPolys;for(let F=0,D=this.rings.length;F<D;F++){let L=this.rings[F],K=this.windings[F],A=h.indexOf(L);A===-1?(h.push(L),v.push(K)):v[A]+=K}let b=[],O=[];for(let F=0,D=h.length;F<D;F++){if(v[F]===0)continue;let L=h[F],K=L.poly;if(O.indexOf(K)===-1)if(L.isExterior)b.push(K);else{O.indexOf(K)===-1&&O.push(K);let A=b.indexOf(L.poly);A!==-1&&b.splice(A,1)}}for(let F=0,D=b.length;F<D;F++){let L=b[F].multiPoly;w.indexOf(L)===-1&&w.push(L)}return this._afterState}isInResult(){if(this.consumedBy)return!1;if(this._isInResult!==void 0)return this._isInResult;let u=this.beforeState().multiPolys,h=this.afterState().multiPolys;switch(St.type){case"union":{let v=u.length===0,w=h.length===0;this._isInResult=v!==w;break}case"intersection":{let v,w;u.length<h.length?(v=u.length,w=h.length):(v=h.length,w=u.length),this._isInResult=w===St.numMultiPolys&&v<w;break}case"xor":{let v=Math.abs(u.length-h.length);this._isInResult=v%2===1;break}case"difference":{let v=w=>w.length===1&&w[0].isSubject;this._isInResult=v(u)!==v(h);break}default:throw new Error(`Unrecognized operation type found ${St.type}`)}return this._isInResult}}class vt{constructor(u,h,v){if(!Array.isArray(u)||u.length===0)throw new Error("Input geometry is not a valid Polygon or MultiPolygon");if(this.poly=h,this.isExterior=v,this.segments=[],typeof u[0][0]!="number"||typeof u[0][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let w=P.round(u[0][0],u[0][1]);this.bbox={ll:{x:w.x,y:w.y},ur:{x:w.x,y:w.y}};let b=w;for(let O=1,F=u.length;O<F;O++){if(typeof u[O][0]!="number"||typeof u[O][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let D=P.round(u[O][0],u[O][1]);D.x===b.x&&D.y===b.y||(this.segments.push(lt.fromRing(b,D,this)),D.x<this.bbox.ll.x&&(this.bbox.ll.x=D.x),D.y<this.bbox.ll.y&&(this.bbox.ll.y=D.y),D.x>this.bbox.ur.x&&(this.bbox.ur.x=D.x),D.y>this.bbox.ur.y&&(this.bbox.ur.y=D.y),b=D)}(w.x!==b.x||w.y!==b.y)&&this.segments.push(lt.fromRing(b,w,this))}getSweepEvents(){let u=[];for(let h=0,v=this.segments.length;h<v;h++){let w=this.segments[h];u.push(w.leftSE),u.push(w.rightSE)}return u}}class mt{constructor(u,h){if(!Array.isArray(u))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");this.exteriorRing=new vt(u[0],this,!0),this.bbox={ll:{x:this.exteriorRing.bbox.ll.x,y:this.exteriorRing.bbox.ll.y},ur:{x:this.exteriorRing.bbox.ur.x,y:this.exteriorRing.bbox.ur.y}},this.interiorRings=[];for(let v=1,w=u.length;v<w;v++){let b=new vt(u[v],this,!1);b.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=b.bbox.ll.x),b.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=b.bbox.ll.y),b.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=b.bbox.ur.x),b.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=b.bbox.ur.y),this.interiorRings.push(b)}this.multiPoly=h}getSweepEvents(){let u=this.exteriorRing.getSweepEvents();for(let h=0,v=this.interiorRings.length;h<v;h++){let w=this.interiorRings[h].getSweepEvents();for(let b=0,O=w.length;b<O;b++)u.push(w[b])}return u}}class Mt{constructor(u,h){if(!Array.isArray(u))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");try{typeof u[0][0][0]=="number"&&(u=[u])}catch{}this.polys=[],this.bbox={ll:{x:Number.POSITIVE_INFINITY,y:Number.POSITIVE_INFINITY},ur:{x:Number.NEGATIVE_INFINITY,y:Number.NEGATIVE_INFINITY}};for(let v=0,w=u.length;v<w;v++){let b=new mt(u[v],this);b.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=b.bbox.ll.x),b.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=b.bbox.ll.y),b.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=b.bbox.ur.x),b.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=b.bbox.ur.y),this.polys.push(b)}this.isSubject=h}getSweepEvents(){let u=[];for(let h=0,v=this.polys.length;h<v;h++){let w=this.polys[h].getSweepEvents();for(let b=0,O=w.length;b<O;b++)u.push(w[b])}return u}}class st{static factory(u){let h=[];for(let v=0,w=u.length;v<w;v++){let b=u[v];if(!b.isInResult()||b.ringOut)continue;let O=null,F=b.leftSE,D=b.rightSE,L=[F],K=F.point,A=[];for(;O=F,F=D,L.push(F),F.point!==K;)for(;;){let V=F.getAvailableLinkedEvents();if(V.length===0){let tt=L[0].point,ct=L[L.length-1].point;throw new Error(`Unable to complete output ring starting at [${tt.x}, ${tt.y}]. Last matching segment found ends at [${ct.x}, ${ct.y}].`)}if(V.length===1){D=V[0].otherSE;break}let H=null;for(let tt=0,ct=A.length;tt<ct;tt++)if(A[tt].point===F.point){H=tt;break}if(H!==null){let tt=A.splice(H)[0],ct=L.splice(tt.index);ct.unshift(ct[0].otherSE),h.push(new st(ct.reverse()));continue}A.push({index:L.length,point:F.point});let it=F.getLeftmostComparator(O);D=V.sort(it)[0].otherSE;break}h.push(new st(L))}return h}constructor(u){this.events=u;for(let h=0,v=u.length;h<v;h++)u[h].segment.ringOut=this;this.poly=null}getGeom(){let u=this.events[0].point,h=[u];for(let L=1,K=this.events.length-1;L<K;L++){let A=this.events[L].point,V=this.events[L+1].point;bt(A,u,V)!==0&&(h.push(A),u=A)}if(h.length===1)return null;let v=h[0],w=h[1];bt(v,u,w)===0&&h.shift(),h.push(h[0]);let b=this.isExteriorRing()?1:-1,O=this.isExteriorRing()?0:h.length-1,F=this.isExteriorRing()?h.length:-1,D=[];for(let L=O;L!=F;L+=b)D.push([h[L].x,h[L].y]);return D}isExteriorRing(){if(this._isExteriorRing===void 0){let u=this.enclosingRing();this._isExteriorRing=u?!u.isExteriorRing():!0}return this._isExteriorRing}enclosingRing(){return this._enclosingRing===void 0&&(this._enclosingRing=this._calcEnclosingRing()),this._enclosingRing}_calcEnclosingRing(){let u=this.events[0];for(let w=1,b=this.events.length;w<b;w++){let O=this.events[w];qt.compare(u,O)>0&&(u=O)}let h=u.segment.prevInResult(),v=h?h.prevInResult():null;for(;;){if(!h)return null;if(!v)return h.ringOut;if(v.ringOut!==h.ringOut)return v.ringOut.enclosingRing()!==h.ringOut?h.ringOut:h.ringOut.enclosingRing();h=v.prevInResult(),v=h?h.prevInResult():null}}}class Jt{constructor(u){this.exteriorRing=u,u.poly=this,this.interiorRings=[]}addInterior(u){this.interiorRings.push(u),u.poly=this}getGeom(){let u=[this.exteriorRing.getGeom()];if(u[0]===null)return null;for(let h=0,v=this.interiorRings.length;h<v;h++){let w=this.interiorRings[h].getGeom();w!==null&&u.push(w)}return u}}class kt{constructor(u){this.rings=u,this.polys=this._composePolys(u)}getGeom(){let u=[];for(let h=0,v=this.polys.length;h<v;h++){let w=this.polys[h].getGeom();w!==null&&u.push(w)}return u}_composePolys(u){let h=[];for(let v=0,w=u.length;v<w;v++){let b=u[v];if(!b.poly)if(b.isExteriorRing())h.push(new Jt(b));else{let O=b.enclosingRing();O.poly||h.push(new Jt(O)),O.poly.addInterior(b)}}return h}}class ie{constructor(u){let h=arguments.length>1&&arguments[1]!==void 0?arguments[1]:lt.compare;this.queue=u,this.tree=new l(h),this.segments=[]}process(u){let h=u.segment,v=[];if(u.consumedBy)return u.isLeft?this.queue.remove(u.otherSE):this.tree.remove(h),v;let w=u.isLeft?this.tree.add(h):this.tree.find(h);if(!w)throw new Error(`Unable to find segment #${h.id} [${h.leftSE.point.x}, ${h.leftSE.point.y}] -> [${h.rightSE.point.x}, ${h.rightSE.point.y}] in SweepLine tree.`);let b=w,O=w,F,D;for(;F===void 0;)b=this.tree.prev(b),b===null?F=null:b.key.consumedBy===void 0&&(F=b.key);for(;D===void 0;)O=this.tree.next(O),O===null?D=null:O.key.consumedBy===void 0&&(D=O.key);if(u.isLeft){let L=null;if(F){let A=F.getIntersection(h);if(A!==null&&(h.isAnEndpoint(A)||(L=A),!F.isAnEndpoint(A))){let V=this._splitSafely(F,A);for(let H=0,it=V.length;H<it;H++)v.push(V[H])}}let K=null;if(D){let A=D.getIntersection(h);if(A!==null&&(h.isAnEndpoint(A)||(K=A),!D.isAnEndpoint(A))){let V=this._splitSafely(D,A);for(let H=0,it=V.length;H<it;H++)v.push(V[H])}}if(L!==null||K!==null){let A=null;L===null?A=K:K===null?A=L:A=qt.comparePoints(L,K)<=0?L:K,this.queue.remove(h.rightSE),v.push(h.rightSE);let V=h.split(A);for(let H=0,it=V.length;H<it;H++)v.push(V[H])}v.length>0?(this.tree.remove(h),v.push(u)):(this.segments.push(h),h.prev=F)}else{if(F&&D){let L=F.getIntersection(D);if(L!==null){if(!F.isAnEndpoint(L)){let K=this._splitSafely(F,L);for(let A=0,V=K.length;A<V;A++)v.push(K[A])}if(!D.isAnEndpoint(L)){let K=this._splitSafely(D,L);for(let A=0,V=K.length;A<V;A++)v.push(K[A])}}}this.tree.remove(h)}return v}_splitSafely(u,h){this.tree.remove(u);let v=u.rightSE;this.queue.remove(v);let w=u.split(h);return w.push(v),u.consumedBy===void 0&&this.tree.add(u),w}}let ee=typeof process<"u"&&process.env.POLYGON_CLIPPING_MAX_QUEUE_SIZE||1e6,_t=typeof process<"u"&&process.env.POLYGON_CLIPPING_MAX_SWEEPLINE_SEGMENTS||1e6;class B{run(u,h,v){St.type=u,P.reset();let w=[new Mt(h,!0)];for(let A=0,V=v.length;A<V;A++)w.push(new Mt(v[A],!1));if(St.numMultiPolys=w.length,St.type==="difference"){let A=w[0],V=1;for(;V<w.length;)x(w[V].bbox,A.bbox)!==null?V++:w.splice(V,1)}if(St.type==="intersection")for(let A=0,V=w.length;A<V;A++){let H=w[A];for(let it=A+1,tt=w.length;it<tt;it++)if(x(H.bbox,w[it].bbox)===null)return[]}let b=new l(qt.compare);for(let A=0,V=w.length;A<V;A++){let H=w[A].getSweepEvents();for(let it=0,tt=H.length;it<tt;it++)if(b.insert(H[it]),b.size>ee)throw new Error("Infinite loop when putting segment endpoints in a priority queue (queue size too big).")}let O=new ie(b),F=b.size,D=b.pop();for(;D;){let A=D.key;if(b.size===F){let H=A.segment;throw new Error(`Unable to pop() ${A.isLeft?"left":"right"} SweepEvent [${A.point.x}, ${A.point.y}] from segment #${H.id} [${H.leftSE.point.x}, ${H.leftSE.point.y}] -> [${H.rightSE.point.x}, ${H.rightSE.point.y}] from queue.`)}if(b.size>ee)throw new Error("Infinite loop when passing sweep line over endpoints (queue size too big).");if(O.segments.length>_t)throw new Error("Infinite loop when passing sweep line over endpoints (too many sweep line segments).");let V=O.process(A);for(let H=0,it=V.length;H<it;H++){let tt=V[H];tt.consumedBy===void 0&&b.insert(tt)}F=b.size,D=b.pop()}P.reset();let L=st.factory(O.segments);return new kt(L).getGeom()}}let St=new B;var Pt={union:function(U){for(var u=arguments.length,h=new Array(u>1?u-1:0),v=1;v<u;v++)h[v-1]=arguments[v];return St.run("union",U,h)},intersection:function(U){for(var u=arguments.length,h=new Array(u>1?u-1:0),v=1;v<u;v++)h[v-1]=arguments[v];return St.run("intersection",U,h)},xor:function(U){for(var u=arguments.length,h=new Array(u>1?u-1:0),v=1;v<u;v++)h[v-1]=arguments[v];return St.run("xor",U,h)},difference:function(U){for(var u=arguments.length,h=new Array(u>1?u-1:0),v=1;v<u;v++)h[v-1]=arguments[v];return St.run("difference",U,h)}};return Pt}))});var Ma=[{id:"cor1710",nombre:"COR-1710 \xB7 35,7 \xD7 18,4 mm",origen:"catalogo",insunits:4,orientacion:{ladoInt:"L",ladoCarp:"B"},loops:[{pts:[[34.7,1,0],[34.7,17.4,0],[10.4,17.4,0],[10.4,1,0]],closed:!0},{pts:[[9.4,9.6536,0],[9.4,.5,.414214],[9.9,0,0],[35.2,0,.414214],[35.7,.5,0],[35.7,17.9,.414214],[35.2,18.4,0],[.5,18.4,.414214],[0,17.9,0],[0,15.9,.414214],[.5,15.4,.414214],[1,15.9,0],[1,17.4,0],[9.4,17.4,0],[9.4,10.3464,.57735]],closed:!0}]}],yu=n=>Ma.find(t=>t.id===n)||null,ec={1:25.4,2:304.8,4:1,5:10,6:1e3};function Qp(n,t,e){let i=4*Math.atan(e),s=t[0]-n[0],r=t[1]-n[1],a=Math.hypot(s,r);if(a<1e-12||Math.abs(e)<1e-9)return[[t[0],t[1]]];let o=a/(2*Math.sin(i/2)),l=o*Math.cos(i/2),c=(n[0]+t[0])/2-r/a*l,d=(n[1]+t[1])/2+s/a*l,g=Math.atan2(n[1]-d,n[0]-c),f=Math.max(2,Math.ceil(Math.abs(i)/(Math.PI/24))),m=Math.abs(o),_=[];for(let S=1;S<=f;S++){let x=g+i*S/f;_.push([c+m*Math.cos(x),d+m*Math.sin(x)])}return _[_.length-1]=[t[0],t[1]],_}function vu(n){let t=n.pts,e=[[t[0][0],t[0][1]]];for(let r=0;r<t.length&&!(r+1>=t.length&&!n.closed);r++)e.push(...Qp(t[r],t[(r+1)%t.length],t[r][2]||0));let i=e[0],s=e[e.length-1];return Math.hypot(i[0]-s[0],i[1]-s[1])<1e-9&&e.pop(),e}var tm=Kp(Su(),1);var vs={L:[-1,0],R:[1,0],T:[0,1],B:[0,-1]},sc=n=>{let t=0;for(let e=0;e<n.length;e++){let i=n[e],s=n[(e+1)%n.length];t+=i[0]*s[1]-s[0]*i[1]}return t/2},cr=n=>Math.abs(sc(n));function Mu(n,t){let e=!1;for(let i=0,s=t.length-1;i<t.length;s=i++){let r=t[i],a=t[s];r[1]>n[1]!=a[1]>n[1]&&n[0]<(a[0]-r[0])*(n[1]-r[1])/(a[1]-r[1])+r[0]&&(e=!e)}return e}function em(n){let t=1/0,e=1/0,i=-1/0,s=-1/0;for(let r of n)for(let a of r)t=Math.min(t,a[0]),e=Math.min(e,a[1]),i=Math.max(i,a[0]),s=Math.max(s,a[1]);return{x0:t,y0:e,x1:i,y1:s}}var ba=n=>Math.round(n*1e4)/1e4;var Ss=new Map;function bu(n,{ladoInt:t="L",ladoCarp:e="B",unidades:i="auto"}={}){let s=`${n.id}|${t}|${e}|${i}`;if(Ss.has(s))return Ss.get(s);let r=[],a=i==="auto"?ec[n.insunits]||1:Number(i)||1;i==="auto"&&n.origen==="dxf"&&!ec[n.insunits]&&r.push("El DXF no declara unidades: se toma mil\xEDmetros.");let o=n.loops.map(y=>vu(y).map(E=>[E[0]*a,E[1]*a])).filter(y=>y.length>2&&cr(y)>1e-6).sort((y,E)=>cr(E)-cr(y));if(!o.length)throw new Error("el perfil no tiene contornos cerrados con \xE1rea");let l=o[0],c=o.slice(1).filter(y=>Mu(nm(y),l)&&Mu(y[0],l)),d=o.length-1-c.length;d>0&&r.push(`Se ignoran ${d} contorno(s) fuera del perfil principal (cotas, textos o piezas sueltas).`);let g=vs[t]||vs.L,f=vs[e]||vs.B;g[0]*f[0]+g[1]*f[1]!==0&&(r.push("La cara interior y la de la carpinter\xEDa deben ser perpendiculares: se toma la carpinter\xEDa abajo (o a la izquierda)."),f=g[0]!==0?vs.B:vs.L);let m=[-g[0],-g[1]],_=[-f[0],-f[1]],S=y=>y.map(E=>[E[0]*m[0]+E[1]*m[1],E[0]*_[0]+E[1]*_[1]]),x=S(l),p=c.map(S),M=em([x]),C=y=>y.map(E=>[ba(E[0]-M.x0),ba(E[1]-M.y0)]);x=C(x),p=p.map(C),sc(x)<0&&x.reverse(),p.forEach(y=>{sc(y)>0&&y.reverse()});let T=ba(M.x1-M.x0),I=ba(M.y1-M.y0);(T>200||I>200)&&r.push(`El perfil mide ${T.toFixed(1)} \xD7 ${I.toFixed(1)} mm: revisa las unidades del DXF.`),(T<5||I<5)&&r.push(`El perfil mide ${T.toFixed(1)} \xD7 ${I.toFixed(1)} mm: revisa las unidades del DXF (\xBFest\xE1 en metros o pulgadas?).`);let P={exterior:x,huecos:p,D:T,H:I,avisos:r,areaAcero:cr(x)-p.reduce((y,E)=>y+cr(E),0)};for(Ss.set(s,P);Ss.size>20;)Ss.delete(Ss.keys().next().value);return P}function nm(n){let t=0,e=0;for(let i of n)t+=i[0],e+=i[1];return[t/n.length,e/n.length]}var oi=230,Zi={P:[210,250,270],L:[25,35,45],testero:[15,9]},im=[{P:210,L:35},{P:210,L:45}],ji={holgura:.5,ligamento:6},Tu=()=>null;function wu(n){Tu=n}function Ru(n){if(!n)return null;let t=yu(n)||Tu(n);if(!t)return null;let e=bu(t,t.orientacion||{});return{id:n,nombre:t.nombre,po:e,xP:e.D+ji.holgura,yP:e.H+ji.holgura}}var sm=n=>(Math.round(n*10)/10).toString().replace(".",",");function ac({premarco:n,L:t,lamina:e=0}){if(!n)return[];let i;try{i=Ru(n)}catch(a){return["Premarco no v\xE1lido: "+a.message]}if(!i)return["El premarco de esta l\xEDnea no est\xE1 en este navegador: s\xFAbelo en el presupuestador de fundas de premarco o elige otro."];let s=Number(e)||0;return t+9-s-i.xP>=ji.ligamento?[]:[`Premarco ${i.nombre} (${sm(i.po.D)} mm de fondo): no cabe bajo la pared interior. Hacen falta \u2265 ${ji.ligamento} mm de EPS entre el alojamiento y la c\xE1mara del rollo; usa una pared interior \u2265 ${Math.ceil(i.xP+ji.ligamento+s-9)} mm${s?" o una l\xE1mina m\xE1s fina":""}.`]}var gn=Math.PI/180,on={lado:25,e:.5,pliegue:5},oe={y1:11.9226,y2:10.7679,prof:10,rLabio:3,rFondo:1,holgura:.5},ze=class{constructor(t,e){this.segs=[],this.x=t,this.y=e,this.x0=t,this.y0=e}L(t,e){return Math.hypot(t-this.x,e-this.y)>1e-9&&this.segs.push({t:"L",x0:this.x,y0:this.y,x1:t,y1:e}),this.x=t,this.y=e,this}A(t,e,i,s,r){let a=Math.atan2(this.y-e,this.x-t);if(Math.abs(Math.hypot(this.x-t,this.y-e)-i)>1e-6)throw new Error("Arco: el punto inicial no est\xE1 sobre la circunferencia");return this.segs.push({t:"A",cx:t,cy:e,r:i,a0:a,a1:s,ccw:r}),this.x=t+i*Math.cos(s),this.y=e+i*Math.sin(s),this}S(t){for(let e of t){let i=Cu(e);Math.hypot(i[0]-this.x,i[1]-this.y)>1e-6&&this.L(i[0],i[1]),this.segs.push(e);let s=Iu(e);this.x=s[0],this.y=s[1]}return this}cerrar(){return this.L(this.x0,this.y0),this.segs}};function Cu(n){return n.t==="L"?[n.x0,n.y0]:[n.cx+n.r*Math.cos(n.a0),n.cy+n.r*Math.sin(n.a0)]}function Iu(n){return n.t==="L"?[n.x1,n.y1]:[n.cx+n.r*Math.cos(n.a1),n.cy+n.r*Math.sin(n.a1)]}function Aa(n){let t=2*Math.PI;if(n.ccw){let i=(n.a1-n.a0)%t;return i<=1e-12&&(i+=t),i}let e=(n.a0-n.a1)%t;return e<=1e-12&&(e+=t),-e}function Ea(n,t,e){let i=a=>a.t==="L"?{t:"L",x0:2*t-a.x0,y0:a.y0,x1:2*t-a.x1,y1:a.y1}:{t:"A",cx:2*t-a.cx,cy:a.cy,r:a.r,a0:Math.PI-a.a0,a1:Math.PI-a.a1,ccw:!a.ccw},s=a=>a.t==="L"?{t:"L",x0:a.x1,y0:a.y1,x1:a.x0,y1:a.y0}:{...a,a0:a.a1,a1:a.a0,ccw:!a.ccw},r=n.map(i);return e?r.reverse().map(s):r}function Ti(n,t,e,i){return new ze(n,t).L(e,t).L(e,i).L(n,i).cerrar()}var Eu={estandar:{nombre:"Est\xE1ndar",ext:15,sup:22,tapa:40},grande:{nombre:"Gran formato",ext:22.5,sup:33,tapa:60}},hr=n=>n?Eu.grande:Eu.estandar;function Ji(n,t){return!im.some(e=>e.P===n&&e.L===t)}function Pu({P:n,L:t,H:e=oi}){return Zi.P.includes(n)&&Zi.L.includes(t)&&e===oi&&Ji(n,t)}var oc={P:[180,280],L:[20,100],H:[200,280]},Ta={P:[280,380],L:[20,100],H:[280,380]},Au=2;function lc({P:n,L:t,H:e=oi,lamina:i=0,grande:s=!1}){let r=[],a=s?Ta:oc,o=hr(s);for(let[m,_,S]of[["P",n,"Profundidad"],["L",t,"Pared interior"],["H",e,"Altura"]])(!Number.isFinite(_)||_<a[m][0]||_>a[m][1])&&r.push(`${S}: entre ${a[m][0]} y ${a[m][1]} mm`);if(r.length)return r;let l=(n-t-o.ext)/2,c=t+9,d=t+l,g=e-o.sup-l;if(l<50)r.push(`C\xE1mara del rollo demasiado peque\xF1a: \xD8 ${2*l} mm (m\xEDnimo 100 mm). Aumenta la profundidad o reduce la pared interior.`);else{let m=Math.hypot(c-d,20-g);if(m<=l+1)r.push("La c\xE1mara del rollo invade el arranque de las paredes: aumenta la altura o reduce el \xD8 de la c\xE1mara.");else{let _=Math.atan2(20-g,c-d)-Math.acos(l/m);g+l*Math.sin(_)<=21&&r.push("Geometr\xEDa no v\xE1lida: la cara de la pared no sube hacia la c\xE1mara. Aumenta la altura.")}}let f=Number(i)||0;return f>0&&c-f-24<Au&&r.push(`L\xE1mina ac\xFAstica de ${f} mm: con pared interior de ${t} mm no queda EPS junto al perfil T. Usa una pared interior \u2265 ${15+f+Au} mm o una l\xE1mina m\xE1s fina.`),r}var wa=[3,4,5],rm=4,Ra=["paredInt","tapa","perfilTInt","laminaAcustica"],wi={claves:["recSup","recInt","recExt"],min:10,max:200},rc=n=>Number.isFinite(Number(n))&&Number(n)>0?Number(n):0;function Ri({P:n,L:t,H:e=oi,lamina:i=0,recSup:s=0,recInt:r=0,recExt:a=0,premarco:o="",grande:l=!1}){l=!!l;let c=hr(l),d=[...lc({P:n,L:t,H:e,lamina:i,grande:l}),...ac({premarco:o,L:t,lamina:i})],g=wa.includes(Number(i))?Number(i):0;if(d.length)throw new Error(d.join(" \xB7 "));let f=t+9,m=n-c.ext-9,_=(n-t-c.ext)/2,S=t+_,x=e-c.sup-_,p=e-c.tapa/2,M=e-c.tapa,C=o?Ru(o):null,T=C?C.xP:0,I=C?C.yP:0,P=f,y=20,E=P-S,z=y-x,N=Math.hypot(E,z),G=Math.atan2(z,E)-Math.acos(_/N),$=Math.acos((f-S)/_),Z=new ze(f,20);Z.L(S+_*Math.cos(G),x+_*Math.sin(G)),Z.A(S,x,_,$,!1),Z.L(f,p-oe.y1);let k=Z.segs.length;Z.A(f-oe.rLabio,p-oe.y1,oe.rLabio,120*gn,!0),Z.L(f-9+oe.rFondo*Math.cos(-60*gn),p-oe.y2+oe.rFondo*Math.sin(-60*gn)),Z.A(f-9,p-oe.y2,oe.rFondo,-180*gn,!1),Z.L(f-oe.prof,p+oe.y2),Z.A(f-9,p+oe.y2,oe.rFondo,60*gn,!1),Z.L(f-oe.rLabio+oe.rLabio*Math.cos(240*gn),p+oe.y1+oe.rLabio*Math.sin(240*gn)),Z.A(f-oe.rLabio,p+oe.y1,oe.rLabio,0,!0);let j=Z.segs,et=j.slice(k),q=oe.holgura,ft=oe.rLabio+q,nt=oe.rFondo-q,at=new ze(f+q,p+oe.y1);at.A(f-oe.rLabio,p+oe.y1,ft,240*gn,!1),at.L(f-9+nt*Math.cos(60*gn),p+oe.y2+nt*Math.sin(60*gn)),at.A(f-9,p+oe.y2,nt,180*gn,!0),at.L(f-9-nt,p-oe.y2),at.A(f-9,p-oe.y2,nt,300*gn,!0),at.L(f-oe.rLabio+ft*Math.cos(120*gn),p-oe.y1+ft*Math.sin(120*gn)),at.A(f-oe.rLabio,p-oe.y1,ft,0,!1);let ht=at.segs,It=u=>{let h=[[0,0],[24,0],[24,1],[13.3,1],[13.3,28.1],[15.65,28.1],[15.65,39.5],[8.35,39.5],[8.35,28.1],[10.7,28.1],[10.7,1],[0,1]].map(([w,b])=>[u(w),b]),v=new ze(...h[0]);return h.slice(1).forEach(w=>v.L(...w)),v.cerrar()},Ot=u=>[[10.7,1],[10.7,28.1],[8.35,28.1],[8.35,39.5],[15.65,39.5],[15.65,28.1],[13.3,28.1],[13.3,1]].map(([h,v])=>[u(h),v]),ot=null,bt=null,Rt=0,Ut=M+rm;if(g>0){let u=Math.cos(G-Math.PI/2),h=Math.sin(G-Math.PI/2),v=[S+(_+g)*Math.cos(G),x+(_+g)*Math.sin(G)],w=(f-g-v[0])/u,b=[f-g,v[1]+w*h],O=Math.acos((f-g-S)/(_+g)),F=x+(_+g)*Math.sin(O),D=x+_*Math.sin($);if(!(b[1]>0&&b[1]<v[1]&&F<M&&D<M&&Ut<p-oe.y1-1))throw new Error("L\xE1mina ac\xFAstica: geometr\xEDa no v\xE1lida para esta secci\xF3n");ot=new ze(f-g,0).L(f,0).L(f,20).L(S+_*Math.cos(G),x+_*Math.sin(G)).A(S,x,_,$,!1).L(f,Ut).L(f-g,Ut).L(f-g,F).A(S,x,_+g,G,!0).L(...b).cerrar(),Rt=20+Math.hypot(S+_*Math.cos(G)-f,x+_*Math.sin(G)-20)+_*Math.abs(Aa({t:"A",a0:G,a1:$,ccw:!1}))+(Ut-D),bt=new ze(f-g,0).L(...b).L(...v).A(S,x,_+g,O,!1).L(f-g,Ut).L(f,Ut).L(f,p-oe.y1).segs}let pt=new ze(0,e-40.5);C?pt.L(0,I).L(T,I).L(T,0):(pt.L(0,1),Ot(u=>u).forEach(u=>pt.L(...u)),pt.L(24,1).L(24,0)),g>0?pt.S(bt).S(et):pt.L(f,0).L(f,20).S(j),pt.L(f,e).L(9.5,e).L(9.5,e-40.5);let Dt=pt.cerrar(),de=Ea(j,S,!0),Bt=new ze(n,1).L(n,e-30).L(n-1,e-30).L(n-1,e-1).L(m,e-1).L(m,p+oe.y1).S(de);m<n-24-1e-9?Bt.L(m,0).L(n-24,0).L(n-24,1):Bt.L(m,1),Ot(u=>n-u).reverse().forEach(u=>Bt.L(...u));let qt=Bt.cerrar(),Kt=Math.sqrt(_*_-(M-x)**2),lt=new ze(f+q,M).L(S-Kt,M);lt.A(S,x,_,Math.atan2(M-x,Kt),!1),lt.L(m-q,M).L(m-q,p-oe.y1).S(Ea(ht,S,!0)).L(m-q,e-1).L(m-6,e-1).L(m-6,e).L(f+q,e).L(f+q,p+oe.y1).S(ht);let vt=lt.cerrar(),{lado:mt,e:Mt,pliegue:st}=on,Jt=new ze(n-mt,e).L(n,e).L(n,e-mt).L(n-2*Mt,e-mt).L(n-2*Mt,e-mt+st).L(n-Mt,e-mt+st).L(n-Mt,e-Mt).L(n-mt+st,e-Mt).L(n-mt+st,e-2*Mt).L(n-mt,e-2*Mt).cerrar(),kt=new ze(T,0).L(m,0).L(m,20).S(Ea(j,S,!1)).L(m,e).L(9.5,e).L(9.5,e-40.5).L(0,e-40.5);C&&kt.L(0,I).L(T,I);let ie=kt.cerrar(),ee=[{id:"paredInt",nombre:"Pared interior",material:"EPS",capa:"EPS_PARED_INTERIOR",contorno:Dt},{id:"paredExt",nombre:"Pared exterior",material:"EPS",capa:"EPS_PARED_EXTERIOR",contorno:qt},{id:"tapa",nombre:"Tapa superior",material:"EPS",capa:"EPS_TAPA",contorno:vt},{id:"inserto",nombre:"Inserto superior OSB 9 \xD7 40",material:"OSB",capa:"OSB_INSERTO",contorno:Ti(0,e-40,9,e)},...C?[]:[{id:"perfilTInt",nombre:"Perfil T acero galvanizado 0,5 mm \xB7 lado interior",material:"ACERO",capa:"ACERO_PERFIL_T",contorno:It(u=>u),islas:[Ti(9,28.75,15,38.85)],alojamiento:!0}],{id:"perfilTExt",nombre:"Perfil T acero galvanizado 0,5 mm \xB7 lado exterior",material:"ACERO",capa:"ACERO_PERFIL_T",contorno:It(u=>n-u),islas:[Ti(n-15,28.75,n-9,38.85)],alojamiento:!0},...ot?[{id:"laminaAcustica",nombre:`L\xE1mina ac\xFAstica de alta densidad ${g} mm`,material:"ACUSTICA",capa:"LAMINA_ACUSTICA",contorno:ot,espesor:g}]:[],{id:"angulo",nombre:`\xC1ngulo de refuerzo ${on.lado} \xD7 ${on.lado} acero galvanizado ${on.e} mm`,material:"ACERO",capa:"ACERO_ANGULO",contorno:Jt}],_t=u=>{let h=new ze(...u[0]);return u.slice(1).forEach(v=>h.L(...v)),h.cerrar()};C&&ee.push({id:"premarco",nombre:`Premarco ${C.nombre} (de obra, no se suministra)`,material:"ACERO",capa:"PREMARCO",deObra:!0,sinBorde:!0,islasAire:!0,contorno:_t(C.po.exterior),islas:C.po.huecos.map(_t)});let B=Math.atan2(M-x,Kt),Vt=new ze(f,0).L(m,0).L(m,20).L(2*S-(S+_*Math.cos(G)),x+_*Math.sin(G)).A(S,x,_,Math.PI-$,!0).L(m,M).L(S+Kt,M).A(S,x,_,Math.PI-B,!0).L(f,M).L(f,x+_*Math.sin($)).A(S,x,_,G,!0).L(f,20).cerrar(),se=u=>new ze(f,M).L(f,p-oe.y1).S(et).L(f,u).L(f+q,u).L(f+q,p+oe.y1).S(ht).L(f+q,M).cerrar(),xt=[se(e),Ea(se(e-1),S,!0),Ti(m-6,e-1,n-mt,e),new ze(n-mt+st,e-Mt).L(n-Mt,e-Mt).L(n-Mt,e-mt+st).L(n-2*Mt,e-mt+st).L(n-2*Mt,e-2*Mt).L(n-mt+st,e-2*Mt).cerrar(),Ti(n-1,e-30,n,e-mt),Ti(9,e-40.5,9.5,e),Ti(0,e-40.5,9,e-40),...C?[Ti(0,0,T,I)]:[]],Yt={sup:rc(s),int:rc(r),ext:rc(a)},Pt=e+Yt.sup;if(Yt.sup||Yt.int||Yt.ext){let u=[];for(let b of[...ee.filter(O=>!O.sinBorde).flatMap(O=>[O.contorno,...O.islas||[]]),Vt,...xt])for(let O of b)u.push(Cu(O),Iu(O));let h=(b,O,F,D)=>[...new Set(u.filter(L=>Math.abs(L[b]-O)<1e-9).map(L=>L[1-b]).filter(L=>L>F+1e-9&&L<D-1e-9))].sort((L,K)=>L-K),v=[];if(Yt.sup){let b=new ze(0,e);h(1,e,0,n).forEach(O=>b.L(O,e)),v.push({id:"recSup",nombre:`Recrecido superior \xB7 taco EPS grafitado ${Yt.sup} mm`,material:"NEOPOR",capa:"EPS_RECRECIDO",recrecido:"sup",espesor:Yt.sup,contorno:b.L(n,e).L(n,Pt).L(0,Pt).cerrar()})}let w=b=>{let O=h(0,b,0,Pt);return Yt.sup&&!O.includes(e)&&O.push(e),O.sort((F,D)=>F-D)};if(Yt.int){let b=new ze(-Yt.int,0).L(0,0);w(0).forEach(O=>b.L(0,O)),v.push({id:"recInt",nombre:`Recrecido interior \xB7 taco EPS grafitado ${Yt.int} mm`,material:"NEOPOR",capa:"EPS_RECRECIDO",recrecido:"int",espesor:Yt.int,contorno:b.L(0,Pt).L(-Yt.int,Pt).cerrar()})}if(Yt.ext){let b=new ze(n,0).L(n+Yt.ext,0).L(n+Yt.ext,Pt).L(n,Pt);w(n).reverse().forEach(O=>b.L(n,O)),v.push({id:"recExt",nombre:`Recrecido exterior \xB7 taco EPS grafitado ${Yt.ext} mm`,material:"NEOPOR",capa:"EPS_RECRECIDO",recrecido:"ext",espesor:Yt.ext,contorno:b.cerrar()})}ee.push(...v)}let U={x0:Yt.int?-Yt.int:0,x1:n+Yt.ext,y0:0,y1:Pt,ancho:n+Yt.int+Yt.ext,alto:Pt};return{P:n,L:t,H:e,a:f,b:m,rollo:{cx:S,cy:x,r:_,D:2*_},piezas:ee,testero:ie,abertura:{x0:f,x1:m},aire:{camara:Vt,holguras:xt},lamina:{espesor:g,desarrollo:Rt,yMax:g?Ut:0},rec:Yt,envolvente:U,grande:l,formato:c,ext:c.ext,yTapa:M,catalogo:!l&&Pu({P:n,L:t,H:e}),premarco:C?{id:C.id,nombre:C.nombre,D:C.po.D,H:C.po.H,xP:T,yP:I}:null}}function Mn(n,t=.5){let e=[];for(let i of n){if(i.t==="L"){e.push([i.x0,i.y0]);continue}let s=Aa(i),r=Math.max(2,Math.ceil(Math.abs(s)*i.r/t));for(let a=0;a<r;a++){let o=i.a0+s*a/r;e.push([i.cx+i.r*Math.cos(o),i.cy+i.r*Math.sin(o)])}}return e}function cc(n){let t=0;for(let e=0;e<n.length;e++){let[i,s]=n[e],[r,a]=n[(e+1)%n.length];t+=i*a-r*s}return t/2}function Ca(n,t=.2){return Math.abs(cc(Mn(n.contorno,t)))}var hc=[12.5,15],uc=[1,2],Ia={estandar:{nombre:"Placa de yeso laminado est\xE1ndar (tipo A)",corto:"est\xE1ndar",lambda:.25,masa:{12.5:8.6,15:10.5}},acustica:{nombre:"Placa de yeso ac\xFAstica de alta densidad",corto:"ac\xFAstica alta densidad",lambda:.27,masa:{12.5:12.8,15:15.5}}},am=n=>String(n).replace(".",",");function Ki(n,t={}){if(!n||!n.pyl)return null;let e={...Ia};for(let[l,c]of Object.entries(t||{}))e[l]={...e[l]||{},...c,masa:{...(e[l]||{}).masa||{},...(c||{}).masa||{}}};let i=e[n.pylTipo]?n.pylTipo:"estandar",s=e[i],r=hc.includes(Number(n.pylEspesor))?Number(n.pylEspesor):12.5,a=uc.includes(Number(n.pylCapas))?Number(n.pylCapas):1,o=(s.masa||{})[r]??0;return{tipo:i,capas:a,espesor:r,lambda:s.lambda,nombre:s.nombre,masa:a*o,masaPlaca:o,espesorTotal:a*r,texto:`${a===2?"2 \xD7 ":""}${am(r)} mm ${s.corto||s.nombre}`,clave:`${i}:${a}x${r}:${s.lambda}`}}var Lu=[["EPS_PARED_INTERIOR",1,"CONTINUOUS"],["EPS_PARED_EXTERIOR",5,"CONTINUOUS"],["EPS_TAPA",3,"CONTINUOUS"],["OSB_INSERTO",30,"CONTINUOUS"],["ACERO_PERFIL_T",6,"CONTINUOUS"],["ACERO_ANGULO",6,"CONTINUOUS"],["PREMARCO",9,"CONTINUOUS"],["LAMINA_ACUSTICA",14,"CONTINUOUS"],["EPS_RECRECIDO",8,"CONTINUOUS"],["PYL_OBRA",8,"CONTINUOUS"],["EJE_ROLLO",4,"DASHED"],["COTAS",2,"CONTINUOUS"],["TEXTO",7,"CONTINUOUS"]],Ne=n=>(Math.abs(n)<1e-9?0:n).toFixed(4),Nu=n=>{let t=n*180/Math.PI%360;return t<0&&(t+=360),t},Pa=class{constructor(){this.e=[],this.min=[1/0,1/0],this.max=[-1/0,-1/0],this.ox=0}ext(t,e){this.min=[Math.min(this.min[0],t),Math.min(this.min[1],e)],this.max=[Math.max(this.max[0],t),Math.max(this.max[1],e)]}linea(t,e,i,s,r){e+=this.ox,s+=this.ox,this.ext(e,i),this.ext(s,r),this.e.push("0","LINE","8",t,"10",Ne(e),"20",Ne(i),"30","0.0","11",Ne(s),"21",Ne(r),"31","0.0")}arco(t,e,i,s,r,a){e+=this.ox,this.ext(e-s,i-s),this.ext(e+s,i+s),this.e.push("0","ARC","8",t,"10",Ne(e),"20",Ne(i),"30","0.0","40",Ne(s),"50",Nu(r).toFixed(6),"51",Nu(a).toFixed(6))}circulo(t,e,i,s){e+=this.ox,this.ext(e-s,i-s),this.ext(e+s,i+s),this.e.push("0","CIRCLE","8",t,"10",Ne(e),"20",Ne(i),"30","0.0","40",Ne(s))}texto(t,e,i,s,r,a=!1,o=0){e+=this.ox,this.ext(e,i);let l=["0","TEXT","8",t,"10",Ne(e),"20",Ne(i),"30","0.0","40",Ne(s),"1",r];o&&l.push("50",o.toFixed(3)),a&&l.push("72","1","11",Ne(e),"21",Ne(i),"31","0.0"),this.e.push(...l)}contorno(t,e){for(let i of e)i.t==="L"?this.linea(t,i.x0,i.y0,i.x1,i.y1):Aa(i)>0?this.arco(t,i.cx,i.cy,i.r,i.a0,i.a1):this.arco(t,i.cx,i.cy,i.r,i.a1,i.a0)}cota(t,e,i,s,r,a=3.5){let o="COTAS";if(r==="h"){let c=i,[d,g]=t,[f,m]=e;this.linea(o,d,g,d,c+Math.sign(c-g)*2),this.linea(o,f,m,f,c+Math.sign(c-m)*2),this.linea(o,d,c,f,c),this.linea(o,d-2/2,c-2/2,d+2/2,c+2/2),this.linea(o,f-2/2,c-2/2,f+2/2,c+2/2),this.texto(o,(d+f)/2,c+1.5,a,s,!0)}else{let c=i,[d,g]=t,[f,m]=e;this.linea(o,d,g,c+Math.sign(c-d)*2,g),this.linea(o,f,m,c+Math.sign(c-f)*2,m),this.linea(o,c,g,c,m),this.linea(o,c-2/2,g-2/2,c+2/2,g+2/2),this.linea(o,c-2/2,m-2/2,c+2/2,m+2/2),this.texto(o,c-1.5,(g+m)/2,a,s,!0,90)}}documento(){let e=this.min.map(a=>a-5),i=this.max.map(a=>a+5),s=["0","SECTION","2","HEADER","9","$ACADVER","1","AC1009","9","$DWGCODEPAGE","3","ANSI_1252","9","$INSBASE","10","0.0","20","0.0","30","0.0","9","$EXTMIN","10",Ne(e[0]),"20",Ne(e[1]),"30","0.0","9","$EXTMAX","10",Ne(i[0]),"20",Ne(i[1]),"30","0.0","9","$LIMMIN","10",Ne(e[0]),"20",Ne(e[1]),"9","$LIMMAX","10",Ne(i[0]),"20",Ne(i[1]),"9","$LTSCALE","40","5.0","0","ENDSEC"],r=["0","SECTION","2","TABLES","0","TABLE","2","LTYPE","70","2","0","LTYPE","2","CONTINUOUS","70","0","3","Solid line","72","65","73","0","40","0.0","0","LTYPE","2","DASHED","70","0","3","__ __ __","72","65","73","2","40","0.75","49","0.5","49","-0.25","0","ENDTAB","0","TABLE","2","LAYER","70",String(Lu.length+1),"0","LAYER","2","0","70","0","62","7","6","CONTINUOUS",...Lu.flatMap(([a,o,l])=>["0","LAYER","2",a,"70","0","62",String(o),"6",l]),"0","ENDTAB","0","TABLE","2","STYLE","70","1","0","STYLE","2","STANDARD","70","0","40","0.0","41","1.0","50","0.0","71","0","42","2.5","3","txt","4","","0","ENDTAB","0","ENDSEC"];return[...s,...r,"0","SECTION","2","ENTITIES",...this.e,"0","ENDSEC","0","EOF"].join(`\r
`)+`\r
`}};function Du(n){let t=new Uint8Array(n.length);for(let e=0;e<n.length;e++){let i=n.charCodeAt(e);t[e]=i<256?i:63}return t}function Ou(n,t,e={}){let i=new Pa;return Uu(i,n,t,e),i.documento()}function dc(n,t={}){let e=new Pa,i=0;for(let{sec:s,cfg:r,titulo:a}of n){let o=s.envolvente||{x0:0,x1:s.P};e.ox=i+20-o.x0,Uu(e,s,r,{...t,titulo:a}),i+=o.x1-o.x0+20+330}return e.documento()}function Uu(n,t,e,{cotas:i=!0,pyl:s=!0,titulo:r=""}={}){for(let x of t.piezas){n.contorno(x.capa,x.contorno);for(let p of x.islas||[])n.contorno(x.capa,p)}let a=s?Ki(e,e.catalogoPlacas):null,o=t.envolvente||{x0:0,x1:t.P,y1:t.H},l=t.rec||{},c=o.y1;if(a){for(let x=0;x<a.capas;x++){let p=o.x0-x*a.espesor,M=o.x0-(x+1)*a.espesor;n.linea("PYL_OBRA",p,0,M,0),n.linea("PYL_OBRA",M,0,M,c),n.linea("PYL_OBRA",M,c,p,c)}n.texto("TEXTO",o.x0-a.espesorTotal/2,c/2,3,`PYL ${a.texto} (obra, solo c\xE1lculo)`,!0,90)}let{cx:d,cy:g,r:f}=t.rollo;if(n.circulo("EJE_ROLLO",d,g,f),n.linea("EJE_ROLLO",d-6,g,d+6,g),n.linea("EJE_ROLLO",d,g-6,d,g+6),n.texto("TEXTO",d,g-14,4,`\xD8 c\xE1mara rollo ${ln(2*f)}`,!0),i){let{P:x,H:p,L:M}=t;n.cota([0,0],[x,0],-22,`${ln(x)}`,"h"),n.cota([o.x1,0],[o.x1,p],o.x1+22,`${ln(p)}`,"v"),(l.sup||l.int||l.ext)&&(n.cota([o.x0,0],[o.x1,0],-34,`total ${ln(o.x1-o.x0)}`,"h"),n.cota([o.x1,0],[o.x1,c],o.x1+36,`total ${ln(c)}`,"v"),l.sup&&n.cota([o.x1,p],[o.x1,c],o.x1+22,`${ln(l.sup)}`,"v",3)),n.cota([0,g],[M,g],g+16,`${ln(M)}`,"h",3);let C=t.ext??15;n.cota([x-C,g],[x,g],g+16,ln(C),"h",3),n.cota([t.a,0],[t.b,0],-10,`abertura ${ln(t.b-t.a)}`,"h",3)}n.texto("TEXTO",o.x0+2,c+10,5,"INTERIOR"),n.texto("TEXTO",o.x1-28,c+10,5,"EXTERIOR");let m=e.ancho+e.apoyoIzq+e.apoyoDer,_=[`AISLANTECH - Caj\xF3n t\xFAnel a medida - SECCI\xD3N TRANSVERSAL${r?" - "+r:""}`,`Profundidad ${t.P} mm \xB7 Pared interior ${t.L} mm \xB7 Altura ${t.H} mm \xB7 \xD8 c\xE1mara ${ln(2*f)} mm`,`Longitud ${m} mm (hueco ${e.ancho} + apoyos ${e.apoyoIzq} / ${e.apoyoDer}) \xB7 Testeros OSB ${e.testero} mm`,`${e.referencia?"Ref.: "+e.referencia+" \xB7 ":""}Unidades: mm \xB7 Escala 1:1 \xB7 ${e.fecha||""}`];(l.sup||l.int||l.ext)&&_.splice(3,0,`Recrecidos EPS grafitado: superior ${l.sup||0} \xB7 interior ${l.int||0} \xB7 exterior ${l.ext||0} mm \xB7 secci\xF3n total ${ln(o.x1-o.x0)} \xD7 ${ln(c)} mm`),t.lamina&&t.lamina.espesor&&_.splice(3,0,`L\xE1mina ac\xFAstica de alta densidad ${t.lamina.espesor} mm en la cara de la pared interior (lado del rollo)`),t.grande&&_.push(`GRAN FORMATO - tapa ${ln(t.formato.tapa)} mm (m\xEDn. ${ln(t.formato.sup)} sobre el rollo) y pared exterior m\xEDn. ${ln(t.ext)} mm`),t.catalogo||_.push("CONFIGURACI\xD3N PERSONALIZADA - pendiente de revisi\xF3n t\xE9cnica");let S=l.sup||l.int||l.ext?-46:-40;_.forEach((x,p)=>n.texto("TEXTO",o.x0,S-p*7,4,x))}function ln(n){return Number.isInteger(n)?String(n):n.toFixed(1).replace(".",",")}var om="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz_$";function tn(){let n=new Uint8Array(16);globalThis.crypto.getRandomValues(n),n[6]=n[6]&15|64,n[8]=n[8]&63|128;let t=0n;for(let i of n)t=t<<8n|BigInt(i);let e="";for(let i=0;i<22;i++)e=om[Number(t&63n)]+e,t>>=6n;return e}function Ue(n){if(n==null)return"$";let t="";for(let e of String(n)){let i=e.codePointAt(0);e==="'"?t+="''":e==="\\"?t+="\\\\":i>=32&&i<=126?t+=e:i<=65535?t+="\\X2\\"+i.toString(16).toUpperCase().padStart(4,"0")+"\\X0\\":t+="\\X4\\"+i.toString(16).toUpperCase().padStart(8,"0")+"\\X0\\"}return`'${t}'`}function Se(n){if(!Number.isFinite(n))throw new Error("IFC: n\xFAmero no v\xE1lido");let t=(Math.abs(n)<1e-9?0:n).toPrecision(12).replace(/0+$/,"").replace(/\.$/,".");return!t.includes(".")&&!t.includes("e")&&(t+="."),t.replace("e","E").replace(/\.E/,".E")}var fc=class{constructor(){this.l=[]}add(t){return this.l.push(t),`#${this.l.length}`}texto(t){return["ISO-10303-21;","HEADER;",...t,"ENDSEC;","DATA;",...this.l.map((e,i)=>`#${i+1}=${e};`),"ENDSEC;","END-ISO-10303-21;",""].join(`
`)}},lm={EPS:[.894,.906,.918],OSB:[.788,.635,.153],ACERO:[.663,.702,.741],ACUSTICA:[.365,.251,.216],NEOPOR:[.655,.678,.706]},cm={EPS:".INSULATION.",OSB:".USERDEFINED.",ACERO:".USERDEFINED.",ACUSTICA:".USERDEFINED.",NEOPOR:".INSULATION."},hm={EPS:"$",OSB:"'Tablero OSB'",ACERO:"'Pieza de acero galvanizado'",ACUSTICA:"'L\xE1mina ac\xFAstica'",NEOPOR:"'Recrecido'"};function Fu(n,t={}){let e=new fc,i=t.lambdaFijos||{OSB:.13,ACERO:50},s=t.fecha||new Date,r=Math.floor(s.getTime()/1e3),a=(_t,B,St)=>e.add(`IFCCARTESIANPOINT((${Se(_t)},${Se(B)},${Se(St)}))`),o=(_t,B)=>e.add(`IFCCARTESIANPOINT((${Se(_t)},${Se(B)}))`),l=(_t,B,St)=>e.add(`IFCDIRECTION((${Se(_t)},${Se(B)},${Se(St)}))`),c=a(0,0,0),d=l(0,0,1),g=l(1,0,0),f=l(0,-1,0),m=(_t=c,B="$",St="$")=>e.add(`IFCAXIS2PLACEMENT3D(${_t},${B},${St})`),_=e.add("IFCORGANIZATION($,'AISLANTECH',$,$,$)"),S=e.add(`IFCPERSON($,${Ue("Presupuestador web")},$,$,$,$,$,$)`),x=e.add(`IFCPERSONANDORGANIZATION(${S},${_},$)`),p=e.add(`IFCAPPLICATION(${_},'2',${Ue("Presupuestador caj\xF3n t\xFAnel AISLANTECH")},'aislantech-cajon')`),M=e.add(`IFCOWNERHISTORY(${x},${p},$,.ADDED.,${r},$,$,${r})`),C=e.add("IFCSIUNIT(*,.LENGTHUNIT.,.MILLI.,.METRE.)"),T=e.add("IFCSIUNIT(*,.AREAUNIT.,$,.SQUARE_METRE.)"),I=e.add("IFCSIUNIT(*,.VOLUMEUNIT.,$,.CUBIC_METRE.)"),P=e.add("IFCSIUNIT(*,.PLANEANGLEUNIT.,$,.RADIAN.)"),y=e.add("IFCSIUNIT(*,.MASSUNIT.,.KILO.,.GRAM.)"),E=e.add("IFCSIUNIT(*,.THERMODYNAMICTEMPERATUREUNIT.,$,.DEGREE_CELSIUS.)"),z=e.add("IFCSIUNIT(*,.POWERUNIT.,$,.WATT.)"),N=e.add("IFCSIUNIT(*,.LENGTHUNIT.,$,.METRE.)"),G=e.add("IFCSIUNIT(*,.THERMODYNAMICTEMPERATUREUNIT.,$,.KELVIN.)"),$=(_t,B)=>e.add(`IFCDERIVEDUNITELEMENT(${_t},${B})`),Z=e.add(`IFCDERIVEDUNIT((${$(z,1)},${$(N,-1)},${$(G,-1)}),.THERMALCONDUCTANCEUNIT.,$)`),k=e.add(`IFCDERIVEDUNIT((${$(z,1)},${$(N,-2)},${$(G,-1)}),.THERMALTRANSMITTANCEUNIT.,$)`),j=e.add("IFCSIUNIT(*,.PRESSUREUNIT.,$,.PASCAL.)"),et=e.add("IFCSIUNIT(*,.TIMEUNIT.,$,.SECOND.)"),q=e.add(`IFCDERIVEDUNIT((${$(N,1)},${$(et,-1)}),.LINEARVELOCITYUNIT.,$)`),ft=e.add("IFCMONETARYUNIT('EUR')"),nt=e.add(`IFCUNITASSIGNMENT((${[C,T,I,P,y,E,Z,k,j,et,q,ft].join(",")}))`),at=e.add(`IFCGEOMETRICREPRESENTATIONCONTEXT($,'Model',3,1.E-05,${m()},$)`),ht=e.add(`IFCGEOMETRICREPRESENTATIONSUBCONTEXT('Body','Model',*,*,*,*,${at},$,.MODEL_VIEW.,$)`),It=e.add(`IFCPROJECT('${tn()}',${M},${Ue(t.nombreProyecto||"Presupuesto caj\xF3n t\xFAnel")},${Ue("Generado por el presupuestador de caj\xF3n t\xFAnel a medida de AISLANTECH")},$,$,$,(${at}),${nt})`),Ot=e.add(`IFCLOCALPLACEMENT($,${m()})`),ot=e.add(`IFCSITE('${tn()}',${M},'Emplazamiento',$,$,${Ot},$,$,.ELEMENT.,$,$,$,$,$)`),bt=e.add(`IFCLOCALPLACEMENT(${Ot},${m()})`),Rt=e.add(`IFCBUILDING('${tn()}',${M},'Edificio',$,$,${bt},$,$,.ELEMENT.,$,$,$)`),Ut=e.add(`IFCLOCALPLACEMENT(${bt},${m()})`),pt=e.add(`IFCBUILDINGSTOREY('${tn()}',${M},'Planta',$,$,${Ut},$,$,.ELEMENT.,0.)`);e.add(`IFCRELAGGREGATES('${tn()}',${M},$,$,${It},(${ot}))`),e.add(`IFCRELAGGREGATES('${tn()}',${M},$,$,${ot},(${Rt}))`),e.add(`IFCRELAGGREGATES('${tn()}',${M},$,$,${Rt},(${pt}))`);let Dt=new Map,de=new Map,Bt=(_t,B,St,Vt,se)=>{let xt=`${_t}|${B}|${St}`;if(Dt.has(xt))return Dt.get(xt);let Yt=e.add(`IFCMATERIAL(${Ue(B)},$,${Ue(Vt)})`),Pt=[`IFCPROPERTYSINGLEVALUE('ThermalConductivity',$,IFCTHERMALCONDUCTIVITYMEASURE(${Se(St)}),$)`].map(u=>e.add(u));e.add(`IFCMATERIALPROPERTIES('Pset_MaterialThermal',$,(${Pt.join(",")}),${Yt})`),se&&e.add(`IFCMATERIALPROPERTIES('Pset_MaterialCommon',$,(${e.add(`IFCPROPERTYSINGLEVALUE('MassDensity',$,IFCMASSDENSITYMEASURE(${Se(se)}),$)`)}),${Yt})`);let U={m:Yt,piezas:[],clave:_t};return Dt.set(xt,U),U},qt=_t=>{if(de.has(_t))return de.get(_t);let[B,St,Vt]=lm[_t]||[.7,.7,.7],se=e.add(`IFCSURFACESTYLE(${Ue(_t)},.BOTH.,(${e.add(`IFCSURFACESTYLESHADING(${e.add(`IFCCOLOURRGB($,${Se(B)},${Se(St)},${Se(Vt)})`)},0.)`)}))`);return de.set(_t,se),se},Kt=_t=>{let St=Mn(_t,.5).map(([Vt,se])=>o(Vt,se));return St.push(St[0]),e.add(`IFCPOLYLINE((${St.join(",")}))`)},lt=(_t,B,St,Vt)=>e.add(`IFCPOLYLINE((${[o(_t,B),o(St,B),o(St,Vt),o(_t,Vt),o(_t,B)].join(",")}))`),vt=(_t,B,St)=>e.add(`IFCEXTRUDEDAREASOLID(${_t},${m(a(0,St,0),f,g)},${l(0,0,1)},${Se(St-B)})`),mt=(_t,B,St)=>B&&B.length?e.add(`IFCARBITRARYPROFILEDEFWITHVOIDS(.AREA.,${Ue(St)},${Kt(_t)},(${B.map(Kt).join(",")}))`):e.add(`IFCARBITRARYCLOSEDPROFILEDEF(.AREA.,${Ue(St)},${Kt(_t)})`),Mt=(_t,B)=>{for(let St of _t)e.add(`IFCSTYLEDITEM(${St},(${qt(B)}),$)`);return e.add(`IFCPRODUCTDEFINITIONSHAPE($,$,(${e.add(`IFCSHAPEREPRESENTATION(${ht},'Body','SweptSolid',(${_t.join(",")}))`)}))`)},st=(_t,B,St)=>e.add(`IFCPROPERTYSINGLEVALUE(${Ue(_t)},${St?Ue(St):"$"},${B},$)`),Jt=(_t,B,St)=>{let Vt=e.add(`IFCPROPERTYSET('${tn()}',${M},${Ue(_t)},$,(${St.join(",")}))`);e.add(`IFCRELDEFINESBYPROPERTIES('${tn()}',${M},$,$,(${B.join(",")}),${Vt})`)},kt=[],ie=0;n.forEach((_t,B)=>{let{sec:St,cfg:Vt,pre:se,termico:xt}=_t,Yt=Vt.ancho+Vt.apoyoIzq+Vt.apoyoDer,Pt=Vt.testero,U=0,u=Yt,h=["Caj\xF3n t\xFAnel",_t.titulo,Vt.referencia].filter(Boolean).join(" \xB7 "),v=e.add(`IFCLOCALPLACEMENT(${Ut},${m(a(ie,0,0))})`),w=St.envolvente||{x0:0,x1:St.P,y1:St.H},b=St.rec||{},O=!!(b.sup||b.int||b.ext);ie+=w.x1-w.x0+600;let F=`P ${St.P} \xD7 H ${St.H} \xD7 L ${Yt} mm \xB7 pared interior ${St.L} mm \xB7 \xD8 c\xE1mara ${+St.rollo.D.toFixed(1)} mm${O?` \xB7 recrecidos sup. ${b.sup||0} / int. ${b.int||0} / ext. ${b.ext||0} mm (total ${w.x1-w.x0} \xD7 ${w.y1})`:""}`,D=e.add(`IFCELEMENTASSEMBLY('${tn()}',${M},${Ue(h)},${Ue(F)},${Ue("Caj\xF3n t\xFAnel de persiana")},${v},$,${Ue(Vt.referencia||null)},.FACTORY.,.USERDEFINED.)`);kt.push(D);let L=[],K=(ut,Gt,re,ye,Re=null)=>{let Ie=e.add(`IFCLOCALPLACEMENT(${v},${m()})`),Te=e.add(`IFCBUILDINGELEMENTPART('${tn()}',${M},${Ue(ut)},${Ue(Re)},${hm[Gt]},${Ie},${Mt(ye,Gt)},$,${cm[Gt]})`);return L.push(Te),re.piezas.push(Te),Te},A=_t.lamina||{};for(let ut of St.piezas){let Gt=Ra.includes(ut.id),re=[vt(mt(ut.contorno,ut.islas,ut.nombre),Gt?U+Pt:U,Gt?u-Pt:u)],ye;if(ut.material==="EPS")ye=Bt("EPS",_t.matEPS.nombre,_t.matEPS.lambda,"Aislamiento",_t.matEPS.densidad);else if(ut.material==="NEOPOR"){let Re=_t.matRec||_t.matEPS;ye=Bt("NEOPOR",Re.nombre,Re.lambda,"Aislamiento",Re.densidad)}else ut.material==="OSB"?ye=Bt("OSB","Tablero OSB",i.OSB,"Madera"):ut.material==="ACUSTICA"?ye=Bt("ACUSTICA",`${A.nombre||"L\xE1mina ac\xFAstica de alta densidad"} (\u03BB provisional)`,A.lambda??.25,"Ac\xFAstico"):ye=Bt("ACERO","Acero galvanizado",i.ACERO,"Acero",7850);if(ut.id==="angulo"){let{lado:Re,e:Ie}=on,Te=St.P,mn=St.H,Sn=(Fn,Xi,ys,ya)=>e.add(`IFCEXTRUDEDAREASOLID(${e.add(`IFCARBITRARYCLOSEDPROFILEDEF(.AREA.,$,${lt(Fn,Xi,ys,ya)})`)},${m()},${d},${Se(mn)})`);re.push(Sn(Te,U,Te+Ie,U+Re),Sn(Te-Re,U-Ie,Te+Ie,U),Sn(Te,u-Re,Te+Ie,u),Sn(Te-Re,u,Te+Ie,u+Ie))}K(ut.nombre,ut.material,ye,re,ut.alojamiento?"Geometr\xEDa del alojamiento del perfil; la chapa de 0,5 mm va plegada dentro":null)}let V=Bt("OSB","Tablero OSB",i.OSB,"Madera"),H=()=>e.add(`IFCARBITRARYCLOSEDPROFILEDEF(.AREA.,'Testero',${Kt(St.testero)})`);K(`Testero izquierdo OSB ${Pt} mm`,"OSB",V,[vt(H(),U,U+Pt)]),K(`Testero derecho OSB ${Pt} mm`,"OSB",V,[vt(H(),u-Pt,u)]),e.add(`IFCRELAGGREGATES('${tn()}',${M},$,$,${D},(${L.join(",")}))`);let it=ut=>`IFCPOSITIVELENGTHMEASURE(${Se(ut)})`,tt=ut=>`IFCLABEL(${Ue(ut)})`,ct=ut=>`IFCTEXT(${Ue(ut)})`,gt=[st("Fabricante",tt("AISLANTECH")),st("Producto",tt("Caj\xF3n t\xFAnel a medida")),st("Referencia",tt(Vt.referencia||"\u2014")),st("TipoSeccion",tt(St.catalogo?"Cat\xE1logo":`${St.grande?"Gran formato":"Personalizada"} (requiere revisi\xF3n t\xE9cnica)`)),st("Profundidad",it(St.P)),st("Altura",it(St.H)),st("ParedInterior",it(St.L),"Espesor m\xEDnimo de la pared interior frente al rollo"),st("ParedExterior",it(St.ext??15),"Espesor m\xEDnimo de la pared exterior frente al rollo"),st("Serie",tt(St.grande?"Gran formato (tapa y pared exterior \xD7 1,5)":"Est\xE1ndar")),st("EspesorTapa",it(St.formato?St.formato.tapa:40)),st("Longitud",it(Yt)),st("AnchoHueco",it(Vt.ancho)),st("ApoyoIzquierdo",it(Vt.apoyoIzq)),st("ApoyoDerecho",it(Vt.apoyoDer)),st("DiametroCamaraRollo",it(St.rollo.D)),st("AberturaInferior",it(St.b-St.a)),st("Testeros",tt(`2 \xD7 OSB ${Pt} mm`)),st("MaterialAislante",tt(_t.matEPS.nombre)),st("LambdaAislante",`IFCTHERMALCONDUCTIVITYMEASURE(${Se(_t.matEPS.lambda)})`),st("PerfilesT",tt("2 \xD7 perfil T de acero galvanizado plegado 0,5 mm")),st("AnguloRefuerzo",tt(`${on.lado} \xD7 ${on.lado} mm acero galvanizado ${on.e} mm con pliegues de ${on.pliegue} mm`)),st("LaminaAcustica",tt(St.lamina&&St.lamina.espesor?`${A.nombre||"L\xE1mina ac\xFAstica de alta densidad"} ${St.lamina.espesor} mm (cara del rollo, pared interior)`:"Sin l\xE1mina")),st("Recrecidos",tt(O?`${(_t.matRec||_t.matEPS).nombre}: superior ${b.sup||0} \xB7 interior ${b.int||0} \xB7 exterior ${b.ext||0} mm`:"Sin recrecidos"),"Tacos pegados al caj\xF3n en toda su longitud"),...O?[st("AnchoTotalSeccion",it(w.x1-w.x0),"Profundidad con recrecidos"),st("AltoTotalSeccion",it(w.y1),"Altura con recrecido superior")]:[],st("PlacaYesoEnCalculo",`IFCBOOLEAN(${_t.placa?".T.":".F."})`,"Placa de yeso de obra considerada solo en el c\xE1lculo; no se suministra"),..._t.placa?[st("PlacaYeso",tt(`${_t.placa.texto} \xB7 ${_t.placa.masa} kg/m\xB2 \xB7 \u03BB ${_t.placa.lambda}`),"Obra; no forma parte del suministro")]:[],st("Cantidad",`IFCCOUNTMEASURE(${Math.max(1,Math.floor(Vt.cantidad||1))})`)];se&&gt.push(st("PrecioUnitarioSinIVA",`IFCMONETARYMEASURE(${Se(se.unidad)})`,"Orientativo, sujeto a revisi\xF3n t\xE9cnica")),Jt("Pset_AislantechCajonTunel",[D],gt);let zt=t.condiciones||{},dt=xt?[st("ThermalTransmittance",`IFCTHERMALTRANSMITTANCEMEASURE(${Se(+xt.U.toFixed(3))})`,"Usb del caj\xF3n aislado (EN ISO 10077-2)"),st("L2D",`IFCREAL(${Se(+xt.L2D.toFixed(4))})`,"Coeficiente de acoplamiento t\xE9rmico 2D, W/(m\xB7K)"),st("fRsi",`IFCPOSITIVERATIOMEASURE(${Se(+xt.fRsi.toFixed(3))})`,`EN ISO 13788 \xB7 Rsi 0,25 \xB7 criterio \u2265 ${xt.fRsiMin??zt.fRsiMin??.7}`),st("CumpleFRsi",`IFCBOOLEAN(${xt.cumpleFRsi?".T.":".F."})`),st("TsiMin",`IFCTHERMODYNAMICTEMPERATUREMEASURE(${Se(+xt.tsiMin.toFixed(2))})`,`\u03B8i ${xt.ti} \xB0C / \u03B8e ${xt.te} \xB0C`),st("Metodo",ct(`Diferencias finitas 2D, n\xFAcleo Aislantherm ${xt.version||t.nucleo||""}; caj\xF3n aislado, base y coronaci\xF3n adiab\xE1ticas`))]:[st("Estado",tt("Sin calcular"),"Calcula la t\xE9rmica en el presupuestador antes de exportar")];Jt("Pset_AislantechCajonTermico",[D],dt);let Et=_t.persiana;if(Et){let ut=ye=>`IFCBOOLEAN(${ye?".T.":".F."})`,Gt=Et.viento,re=[st("AltoHueco",it(Et.alto)),st("SistemaLama",tt(Et.sistema)),st("DiametroEje",it(Et.eje)),st("DiametroRollo",it(+Et.D.toFixed(1)),"Persiana subida, \u221A(eje\xB2 + k \xB7 alto); estimaci\xF3n"),st("RolloCabeEnCamara",ut(Et.cabe)),st("Estado",tt({ok:"Cumple",panos:`Necesita ${Gt&&Gt.panos} pa\xF1os`,consultar:"Fuera de la tabla ensayada: consultar","no-cabe":"El rollo no cabe en la c\xE1mara"}[Et.estado]))];Gt&&re.push(st("ZonaEolica",tt(Gt.zona),"CTE DB-SE-AE, Anejo D, Figura D.1"),st("VelocidadBasica",`IFCLINEARVELOCITYMEASURE(${Se(Gt.vb)})`),st("GradoAspereza",tt(Gt.entorno)),st("AlturaReferencia",it(Gt.altura*1e3),"Altura del hueco m\xE1s alto de la obra"),st("PresionViento",`IFCPRESSUREMEASURE(${Se(Math.round(Gt.pa))})`,`p = \xBD\xB71,25\xB7vb\xB2\xB7ce\xB7Cp, Cp ${_t.cp??.18}`),st("ClaseVientoRequerida",tt(Gt.clase||"< V2"),"UNE-EN 13659"),...Gt.fuera?[]:[st("AnchoMaximoPano",it(Math.round(Gt.anchoMax))),st("NumeroPanos",`IFCCOUNTMEASURE(${Gt.panos})`)]),Et.estado!=="ok"&&Et.alternativa&&re.push(st("SistemaAlternativo",tt(`${Et.alternativa.sistema} \xB7 eje \xD8 ${Et.alternativa.eje}`))),Jt("Pset_AislantechPersiana",[D],re)}let Ft=se&&se.medidas;if(Ft){let ut=[e.add(`IFCQUANTITYLENGTH('Longitud',$,$,${Se(Yt)},$)`),e.add(`IFCQUANTITYVOLUME('VolumenAislante',$,$,${Se(Ft.volEPS)},$)`),e.add(`IFCQUANTITYAREA('SuperficieTesteros',$,$,${Se(Ft.m2Testeros)},$)`),e.add(`IFCQUANTITYLENGTH('LongitudPerfilesT',$,$,${Se(Ft.mlPerfiles*1e3)},$)`),e.add(`IFCQUANTITYLENGTH('LongitudAngulo',$,$,${Se(Ft.mlAngulo*1e3)},$)`)];Ft.m2Lamina>0&&ut.push(e.add(`IFCQUANTITYAREA('SuperficieLaminaAcustica',$,$,${Se(Ft.m2Lamina)},$)`)),Ft.volRecrecido>0&&ut.push(e.add(`IFCQUANTITYVOLUME('VolumenRecrecidos',$,$,${Se(Ft.volRecrecido)},$)`));let Gt=e.add(`IFCELEMENTQUANTITY('${tn()}',${M},'Qto_AislantechCajonTunel',$,$,(${ut.join(",")}))`);e.add(`IFCRELDEFINESBYPROPERTIES('${tn()}',${M},$,$,(${D}),${Gt})`)}}),e.add(`IFCRELCONTAINEDINSPATIALSTRUCTURE('${tn()}',${M},$,$,(${kt.join(",")}),${pt})`);for(let{m:_t,piezas:B}of Dt.values())B.length&&e.add(`IFCRELASSOCIATESMATERIAL('${tn()}',${M},$,$,(${B.join(",")}),${_t})`);let ee=s.toISOString().slice(0,19);return e.texto(["FILE_DESCRIPTION(('ViewDefinition [ReferenceView_V1.2]'),'2;1');",`FILE_NAME(${Ue(t.nombreArchivo||"cajon_tunel.ifc")},'${ee}',(''),('AISLANTECH'),'Presupuestador cajon tunel','Presupuestador cajon tunel AISLANTECH','');`,"FILE_SCHEMA(('IFC4'));"])}var um={densidadEPS:20,densidadOSB:600,pyl_kg_m2:8.6,densidadLamina:1600,A0:10,masaMinimaFiable:5},Bu=n=>Math.max(0,n<=150?16.6*Math.log10(n)+5:36.5*Math.log10(n)-38.5);function La(n,t,e={}){let i={...um,...e},s=n.H,r=n.yTapa??s-40,a=n.piezas.find(I=>I.id==="paredInt"),o=Ca(a)/s,l=n.rec&&n.rec.int||0,c=(i.densidadRecrecido??i.densidadEPS)*l/1e3,d=i.densidadEPS*o/1e3+c,g=t.pyl?i.masaPlaca??i.pyl_kg_m2:0,f=n.lamina&&n.lamina.espesor||0,m=i.densidadLamina*f/1e3,_=d+m+g,S=d+i.densidadOSB*9/1e3+g,x=(f&&n.lamina.yMax?n.lamina.yMax:r)/s,p=Bu(_),M=Bu(S),C=-10*Math.log10(x*10**(-p/10)+(1-x)*10**(-M/10)),T=s*(t.ancho+t.apoyoIzq+t.apoyoDer)/1e6;return{RA:C,rInf:p,rSup:M,mInf:_,mSup:S,S:T,Dne:C+10*Math.log10(i.A0/T),fiable:_>=i.masaMinimaFiable,lamina:f,pyl:!!t.pyl,mPyl:g,mRec:c}}var zu="Valor orientativo, calculado por inferencia: ley de masa emp\xEDrica del DB-HR (RA = 16,6\xB7log m + 5) sobre la pared interior del caj\xF3n y normalizaci\xF3n a 10 m\xB2 para elementos peque\xF1os. No es un ensayo: no sustituye al Dn,e,w (C; Ctr) medido seg\xFAn UNE-EN ISO 10140-2 y UNE-EN ISO 717-1, ni sirve para justificar el DB-HR, que pide el Dn,e,Atr de ensayo. No tiene en cuenta rendijas, juntas, testeros, transmisiones por la obra ni la rigidez del EPS. En la pr\xE1ctica, la estanqueidad de las juntas suele decidir el aislamiento real.";function zn(n,t){return(n.materiales||[]).find(e=>e.id===t)||(n.materiales||[])[0]}function pc(n){return zn(n,(n.recrecido||{}).material||"eps_g")}function dm(n,t){let e=t.ancho+t.apoyoIzq+t.apoyoDer,i=t.testero,s={};for(let c of n.piezas)s[c.id]=Ca(c);let r=n.piezas.filter(c=>c.recrecido),a=Math.abs(cc(Mn(n.testero,.2))),o=e-2*i,l=c=>c/1e9;return{longitud:e,volEPS:l(s.paredExt*e+(s.paredInt+s.tapa)*o),mlInserto:e/1e3,nPerfiles:n.piezas.some(c=>c.id==="perfilTInt")?2:1,mlPerfiles:(e+(n.piezas.some(c=>c.id==="perfilTInt")?o:0))/1e3,mlAngulo:(e+2*n.H)/1e3,m2Testeros:2*a/1e6,volRecrecido:l(r.reduce((c,d)=>c+s[d.id],0)*e),mlRecrecido:r.length*e/1e3,m2Lamina:n.lamina&&n.lamina.espesor?n.lamina.desarrollo*o/1e6:0,areaSeccion:{...s,testero:a}}}function Na(n,t,e){let i=dm(n,t),s=zn(e,t.material),r=Math.max(1,Math.floor(t.cantidad||1)),a=[],o=(f,m,_,S)=>a.push({concepto:f,cant:m,ud:_,precio:S,importe:m*S});if(o(`${s.nombre} (paredes y tapa)`,i.volEPS,"m\xB3",s.precio_m3??e.eps_m3),o("Inserto OSB 9 \xD7 40 mm",i.mlInserto,"m",e.osbInserto_ml),o(`Perfiles T acero galvanizado 0,5 mm (${i.nPerfiles} ud${i.nPerfiles>1?"s":""}.)`,i.mlPerfiles,"m",e.perfilT_ml??e.pvcPerfil_ml),o(`\xC1ngulo de refuerzo ${on.lado} \xD7 ${on.lado} acero galvanizado`,i.mlAngulo,"m",e.angulo_ml??0),o(`Testeros OSB ${t.testero} mm (2 uds.)`,i.m2Testeros,"m\xB2",e.testero_m2[t.testero]),o("Corte CNC y montaje",i.longitud/1e3,"m",e.manoObra_ml),o("Preparaci\xF3n de pedido",1,"ud",e.fijoUnidad),i.m2Lamina>0){let f=e.laminaAcustica||{},m=n.lamina.espesor;o(`${f.nombre||"L\xE1mina ac\xFAstica de alta densidad"} ${m} mm`,i.m2Lamina,"m\xB2",(f.precio_m2||{})[m]??0)}if(i.volRecrecido>0){let f=pc(e),m=n.rec,_=[m.sup&&`sup. ${m.sup}`,m.int&&`int. ${m.int}`,m.ext&&`ext. ${m.ext}`].filter(Boolean).join(" \xB7 ");o(`Recrecidos ${f.nombre} (${_} mm)`,i.volRecrecido,"m\xB3",f.precio_m3??e.eps_m3),o("Corte y pegado de recrecidos",i.mlRecrecido,"m",e.recrecido_ml??0)}let l=a.reduce((f,m)=>f+m.importe,0),c=!n.catalogo&&e.recargoPersonalizada>0?e.recargoPersonalizada:0,d=ur(l*e.coeficienteVenta*(1+c)),g=ur(d*r);return{medidas:i,lineas:a,coste:l,recargo:c,unidad:d,cantidad:r,base:g,moneda:e.moneda}}function mc(n,t){let e=ur(n.reduce((s,r)=>s+r,0)),i=ur(e*t.iva);return{base:e,iva:i,total:ur(e+i)}}var ur=n=>Math.round(n*100)/100;function gc(n,t){let e=[],i=(o,l,c,d)=>{(!Number.isFinite(o)||o<c||o>d)&&e.push(`${l}: entre ${c} y ${d} mm`)};i(n.ancho,"Ancho del hueco",t.anchoMin,t.anchoMax),i(n.apoyoIzq,"Apoyo izquierdo",t.apoyoMin,t.apoyoMax),i(n.apoyoDer,"Apoyo derecho",t.apoyoMin,t.apoyoMax);let s=n.ancho+n.apoyoIzq+n.apoyoDer;Number.isFinite(s)&&s>t.longitudMax&&e.push(`Longitud total ${s} mm: supera el m\xE1ximo de fabricaci\xF3n (${t.longitudMax} mm)`);let r=t.recrecidoMin??wi.min,a=t.recrecidoMax??wi.max;for(let[o,l]of[["recSup","Recrecido superior"],["recInt","Recrecido interior"],["recExt","Recrecido exterior"]]){let c=n[o]??0;c===0||Number.isFinite(c)&&c>=r&&c<=a||e.push(`${l}: 0 (sin recrecido) o entre ${r} y ${a} mm`)}return n.personalizada?e.push(...lc(n)):Ji(n.P,n.L)||e.push(`Profundidad ${n.P} mm con pared interior ${n.L} mm: combinaci\xF3n no disponible en cat\xE1logo`),e.push(...ac(n)),n.cantidad>=1&&n.cantidad<=t.cantidadMax||e.push(`Cantidad: entre 1 y ${t.cantidadMax}`),e}var fm={EPS:"#e4e7ea",OSB:"#d8b43a",ACERO:"#6f7b86",ACUSTICA:"#5d4037",NEOPOR:"#b0b6bd"},Ci=n=>(Number.isInteger(n)?n:+n.toFixed(1)).toString().replace(".",",");function Da(n,t,e){let i=Ki(t,e),s=i?i.espesorTotal:0,{P:r,H:a}=n,o=n.envolvente||{x0:0,x1:r,y1:a},l=n.rec||{},c=!!(l.sup||l.int||l.ext),d=42,g=i?s+2:0,f=c?22:0,m=o.y1,_=[o.x0-d-g,-d,o.x1-o.x0+2*d+g+f,m+2*d+8+f],S=y=>m-y,x=y=>"M"+Mn(y,.4).map(([E,z])=>`${E.toFixed(2)},${S(z).toFixed(2)}`).join("L")+"Z",p=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${_.join(" ")}" class="svg-seccion" role="img" aria-label="Secci\xF3n transversal del caj\xF3n">`;if(p+='<defs><pattern id="tramaPyl" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="4" stroke="#bbb" stroke-width="1"/></pattern></defs>',i)for(let y=0;y<i.capas;y++)p+=`<rect x="${o.x0-(y+1)*i.espesor}" y="0" width="${i.espesor}" height="${m}" fill="url(#tramaPyl)" stroke="#999" stroke-width=".5"><title>Placa de yeso ${i.texto} (obra; solo c\xE1lculo, no se suministra)</title></rect>`;let{cx:M,cy:C,r:T}=n.rollo;for(let y of n.piezas){p+=`<path d="${x(y.contorno)}" fill="${fm[y.material]}" stroke="#333" stroke-width=".45"><title>${y.nombre} (${y.material})</title></path>`;for(let E of y.islas||[])p+=`<path d="${x(E)}" fill="none" stroke="#333" stroke-width=".3"/>`}p+=`<circle cx="${M}" cy="${S(C)}" r="${T}" fill="none" stroke="#1976d2" stroke-width=".5" stroke-dasharray="4 2"/>`,p+=`<text x="${M}" y="${S(C)+4}" class="t-diam" text-anchor="middle">\xD8 ${Ci(2*T)}</text>`;let I=(y,E,z,N)=>`<g class="cota"><line x1="${y}" y1="${z}" x2="${E}" y2="${z}"/><line x1="${y}" y1="${z-4}" x2="${y}" y2="${z+4}"/><line x1="${E}" y1="${z-4}" x2="${E}" y2="${z+4}"/><text x="${(y+E)/2}" y="${z-3}" text-anchor="middle">${N}</text></g>`,P=(y,E,z,N)=>`<g class="cota"><line x1="${z}" y1="${y}" x2="${z}" y2="${E}"/><line x1="${z-4}" y1="${y}" x2="${z+4}" y2="${y}"/><line x1="${z-4}" y1="${E}" x2="${z+4}" y2="${E}"/><text x="${z+5}" y="${(y+E)/2}" transform="rotate(90 ${z+5} ${(y+E)/2})" text-anchor="middle">${N}</text></g>`;return p+=I(0,r,S(0)+26,Ci(r)),p+=P(S(a),S(0),o.x1+18,Ci(a)),c&&(p+=I(o.x0,o.x1,S(0)+46,"total "+Ci(o.x1-o.x0)),p+=P(S(m),S(0),o.x1+40,"total "+Ci(m)),l.sup&&(p+=P(S(m),S(a),o.x1+18,Ci(l.sup)))),p+=I(0,n.L,S(C)-8,Ci(n.L)),p+=I(n.a,n.b,S(0)+12,"abertura "+Ci(n.b-n.a)),p+=`<text x="${o.x0}" y="${-d+16}" class="t-lado int">INTERIOR</text><text x="${o.x1}" y="${-d+16}" text-anchor="end" class="t-lado ext">EXTERIOR</text>`,p+"</svg>"}var Vi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Gi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Md=0,th=1,bd=2;var na=1,Ed=2,Zs=3,Hi=0,fn=1,Dn=2,ls=0,Js=1,eh=2,nh=3,ih=4,Ad=5;var cs=100,Td=101,wd=102,Rd=103,Cd=104,Id=200,Pd=201,Ld=202,Nd=203,sh=204,rh=205,Dd=206,Od=207,Ud=208,Fd=209,Bd=210,zd=211,kd=212,Vd=213,Gd=214,ho=0,uo=1,fo=2,Fs=3,po=4,mo=5,go=6,xo=7,ah=0,Hd=1,$d=2,ni=0,oh=1,lh=2,ch=3,hh=4,uh=5,dh=6,fh=7;var ph=300,hs=301,Ks=302,Zo=303,Jo=304,_o=1e3,Jn=1001,yo=1002,Ye=1003,Wd=1004;var ia=1005;var un=1006,Ko=1007;var vi=1008;var _n=1009,mh=1010,gh=1011,Qs=1012,Qo=1013,$n=1014,Wn=1015,Xn=1016,tl=1017,el=1018,us=1020,xh=35902,_h=35899,yh=1021,vh=1022,qn=1023,gi=1026,Si=1027,Sh=1028,nl=1029,$i=1030,il=1031;var sl=1033,sa=33776,ra=33777,aa=33778,oa=33779,rl=35840,al=35841,ol=35842,ll=35843,cl=36196,hl=37492,ul=37496,dl=37488,fl=37489,la=37490,pl=37491,ml=37808,gl=37809,xl=37810,_l=37811,yl=37812,vl=37813,Sl=37814,Ml=37815,bl=37816,El=37817,Al=37818,Tl=37819,wl=37820,Rl=37821,Cl=36492,Il=36494,Pl=36495,Ll=36283,Nl=36284,ca=36285,Dl=36286;var Mr=2300,vo=2301,lo=2302,Gc=2303,Hc=2400,$c=2401,Wc=2402;var Xd=3200;var Ol=0,qd=1,Mi="",An="srgb",br="srgb-linear",Er="linear",be="srgb";var co=7680;var Yd=519,jd=512,Zd=513,Jd=514,Mh=515,Kd=516,Qd=517,bh=518,Eh=519,tf=35044;var Ah="300 es",Ln=2e3,Bs=2001;function pm(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function mm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ar(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ef(){let n=Ar("canvas");return n.style.display="block",n}var ku={},zs=null;function Th(...n){let t="THREE."+n.shift();zs?zs("log",t,...n):console.log(t,...n)}function nf(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Zt(...n){n=nf(n);let t="THREE."+n.shift();if(zs)zs("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Qt(...n){n=nf(n);let t="THREE."+n.shift();if(zs)zs("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function _r(...n){let t=n.join(" ");t in ku||(ku[t]=!0,Zt(...n))}function sf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var rf={[ho]:ho,[fo]:go,[po]:po,[Fs]:mo,[uo]:uo,[go]:fo,[xo]:xo,[mo]:Fs},Hn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vu=1234567,Os=Math.PI/180,ks=180/Math.PI;function ds(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]+"-"+en[t&255]+en[t>>8&255]+"-"+en[t>>16&15|64]+en[t>>24&255]+"-"+en[e&63|128]+en[e>>8&255]+"-"+en[e>>16&255]+en[e>>24&255]+en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]).toLowerCase()}function le(n,t,e){return Math.max(t,Math.min(e,n))}function wh(n,t){return(n%t+t)%t}function gm(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function xm(n,t,e){return n!==t?(e-n)/(t-n):0}function yr(n,t,e){return(1-e)*n+e*t}function _m(n,t,e,i){return yr(n,t,1-Math.exp(-e*i))}function ym(n,t=1){return t-Math.abs(wh(n,t*2)-t)}function vm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Sm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Mm(n,t){return n+Math.floor(Math.random()*(t-n+1))}function bm(n,t){return n+Math.random()*(t-n)}function Em(n){return n*(.5-Math.random())}function Am(n){n!==void 0&&(Vu=n);let t=Vu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Tm(n){return n*Os}function wm(n){return n*ks}function Rm(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Cm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Rh(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Im(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),d=a((t+i)/2),g=r((t-i)/2),f=a((t-i)/2),m=r((i-t)/2),_=a((i-t)/2);switch(s){case"XYX":n.set(o*d,l*g,l*f,o*c);break;case"YZY":n.set(l*f,o*d,l*g,o*c);break;case"ZXZ":n.set(l*g,l*f,o*d,o*c);break;case"XZX":n.set(o*d,l*_,l*m,o*c);break;case"YXY":n.set(l*m,o*d,l*_,o*c);break;case"ZYZ":n.set(l*_,l*m,o*d,o*c);break;default:Zt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ch(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function af(n,t){if(t.constructor===Float32Array)return n;let e=Ch(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function of(n,t){if(t.constructor===Float32Array)return n;let e=Ch(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var ha={DEG2RAD:Os,RAD2DEG:ks,generateUUID:ds,clamp:le,euclideanModulo:wh,mapLinear:gm,inverseLerp:xm,lerp:yr,damp:_m,pingpong:ym,smoothstep:vm,smootherstep:Sm,randInt:Mm,randFloat:bm,randFloatSpread:Em,seededRandom:Am,degToRad:Tm,radToDeg:wm,isPowerOfTwo:Rm,ceilPowerOfTwo:Cm,floorPowerOfTwo:Rh,setQuaternionFromProperEuler:Im,normalize:of,denormalize:af},Oh=class Oh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Oh.prototype.isVector2=!0;var yt=Oh,Tn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],d=i[s+2],g=i[s+3],f=r[a+0],m=r[a+1],_=r[a+2],S=r[a+3];if(g!==S||l!==f||c!==m||d!==_){let x=l*f+c*m+d*_+g*S;x<0&&(f=-f,m=-m,_=-_,S=-S,x=-x);let p=1-o;if(x<.9995){let M=Math.acos(x),C=Math.sin(M);p=Math.sin(p*M)/C,o=Math.sin(o*M)/C,l=l*p+f*o,c=c*p+m*o,d=d*p+_*o,g=g*p+S*o}else{l=l*p+f*o,c=c*p+m*o,d=d*p+_*o,g=g*p+S*o;let M=1/Math.sqrt(l*l+c*c+d*d+g*g);l*=M,c*=M,d*=M,g*=M}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=g}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],d=i[s+3],g=r[a],f=r[a+1],m=r[a+2],_=r[a+3];return t[e]=o*_+d*g+l*m-c*f,t[e+1]=l*_+d*f+c*g-o*m,t[e+2]=c*_+d*m+o*f-l*g,t[e+3]=d*_-o*g-l*f-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),d=o(s/2),g=o(r/2),f=l(i/2),m=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=f*d*g+c*m*_,this._y=c*m*g-f*d*_,this._z=c*d*_+f*m*g,this._w=c*d*g-f*m*_;break;case"YXZ":this._x=f*d*g+c*m*_,this._y=c*m*g-f*d*_,this._z=c*d*_-f*m*g,this._w=c*d*g+f*m*_;break;case"ZXY":this._x=f*d*g-c*m*_,this._y=c*m*g+f*d*_,this._z=c*d*_+f*m*g,this._w=c*d*g-f*m*_;break;case"ZYX":this._x=f*d*g-c*m*_,this._y=c*m*g+f*d*_,this._z=c*d*_-f*m*g,this._w=c*d*g+f*m*_;break;case"YZX":this._x=f*d*g+c*m*_,this._y=c*m*g+f*d*_,this._z=c*d*_-f*m*g,this._w=c*d*g-f*m*_;break;case"XZY":this._x=f*d*g-c*m*_,this._y=c*m*g-f*d*_,this._z=c*d*_+f*m*g,this._w=c*d*g+f*m*_;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],d=e[6],g=e[10],f=i+o+g;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(d-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(i>o&&i>g){let m=2*Math.sqrt(1+i-o-g);this._w=(d-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>g){let m=2*Math.sqrt(1+o-i-g);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+d)/m}else{let m=2*Math.sqrt(1+g-i-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+d)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,d=e._w;return this._x=i*d+a*o+s*c-r*l,this._y=s*d+a*l+r*o-i*c,this._z=r*d+a*c+i*l-s*o,this._w=a*d-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,e=Math.sin(e*c)/d,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Uh=class Uh{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),d=2*(o*e-r*s),g=2*(r*i-a*e);return this.x=e+l*c+a*g-o*d,this.y=i+l*d+o*c-r*g,this.z=s+l*g+r*d-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return xc.copy(this).projectOnVector(t),this.sub(xc)}reflect(t){return this.sub(xc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Uh.prototype.isVector3=!0;var X=Uh,xc=new X,Gu=new Tn,Fh=class Fh{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let d=this.elements;return d[0]=t,d[1]=s,d[2]=o,d[3]=e,d[4]=r,d[5]=l,d[6]=i,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],d=i[4],g=i[7],f=i[2],m=i[5],_=i[8],S=s[0],x=s[3],p=s[6],M=s[1],C=s[4],T=s[7],I=s[2],P=s[5],y=s[8];return r[0]=a*S+o*M+l*I,r[3]=a*x+o*C+l*P,r[6]=a*p+o*T+l*y,r[1]=c*S+d*M+g*I,r[4]=c*x+d*C+g*P,r[7]=c*p+d*T+g*y,r[2]=f*S+m*M+_*I,r[5]=f*x+m*C+_*P,r[8]=f*p+m*T+_*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8];return e*a*d-e*o*c-i*r*d+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8],g=d*a-o*c,f=o*l-d*r,m=c*r-a*l,_=e*g+i*f+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/_;return t[0]=g*S,t[1]=(s*c-d*i)*S,t[2]=(o*i-s*a)*S,t[3]=f*S,t[4]=(d*e-s*l)*S,t[5]=(s*r-o*e)*S,t[6]=m*S,t[7]=(i*l-c*e)*S,t[8]=(a*e-i*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return _r("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_c.makeScale(t,e)),this}rotate(t){return _r("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_c.makeRotation(-t)),this}translate(t,e){return _r("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_c.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Fh.prototype.isMatrix3=!0;var ne=Fh,_c=new ne,Hu=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$u=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pm(){let n={enabled:!0,workingColorSpace:br,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===be&&(s.r=mi(s.r),s.g=mi(s.g),s.b=mi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===be&&(s.r=Us(s.r),s.g=Us(s.g),s.b=Us(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Mi?Er:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[br]:{primaries:t,whitePoint:i,transfer:Er,toXYZ:Hu,fromXYZ:$u,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:An},outputColorSpaceConfig:{drawingBufferColorSpace:An}},[An]:{primaries:t,whitePoint:i,transfer:be,toXYZ:Hu,fromXYZ:$u,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:An}}}),n}var me=Pm();function mi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Us(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ms,So=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ms===void 0&&(Ms=Ar("canvas")),Ms.width=t.width,Ms.height=t.height;let s=Ms.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ms}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ar("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=mi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(mi(e[i]/255)*255):e[i]=mi(e[i]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Lm=0,Vs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=ds(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(yc(s[a].image)):r.push(yc(s[a]))}else r=yc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function yc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?So.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}var Nm=0,vc=new X,xn=class n extends Hn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Jn,s=Jn,r=un,a=vi,o=qn,l=_n,c=n.DEFAULT_ANISOTROPY,d=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=ds(),this.name="",this.source=new Vs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vc).x}get height(){return this.source.getSize(vc).y}get depth(){return this.source.getSize(vc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ph)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _o:t.x=t.x-Math.floor(t.x);break;case Jn:t.x=t.x<0?0:1;break;case yo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _o:t.y=t.y-Math.floor(t.y);break;case Jn:t.y=t.y<0?0:1;break;case yo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=ph;xn.DEFAULT_ANISOTROPY=1;var Bh=class Bh{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],d=l[4],g=l[8],f=l[1],m=l[5],_=l[9],S=l[2],x=l[6],p=l[10];if(Math.abs(d-f)<.01&&Math.abs(g-S)<.01&&Math.abs(_-x)<.01){if(Math.abs(d+f)<.1&&Math.abs(g+S)<.1&&Math.abs(_+x)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let C=(c+1)/2,T=(m+1)/2,I=(p+1)/2,P=(d+f)/4,y=(g+S)/4,E=(_+x)/4;return C>T&&C>I?C<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(C),s=P/i,r=y/i):T>I?T<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),i=P/s,r=E/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=y/r,s=E/r),this.set(i,s,r,e),this}let M=Math.sqrt((x-_)*(x-_)+(g-S)*(g-S)+(f-d)*(f-d));return Math.abs(M)<.001&&(M=1),this.x=(x-_)/M,this.y=(g-S)/M,this.z=(f-d)/M,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Bh.prototype.isVector4=!0;var Pe=Bh,Mo=class extends Hn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new xn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Vs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},wn=class extends Mo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Tr=class extends xn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var bo=class extends xn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var jo=class jo{constructor(t,e,i,s,r,a,o,l,c,d,g,f,m,_,S,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,d,g,f,m,_,S,x)}set(t,e,i,s,r,a,o,l,c,d,g,f,m,_,S,x){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=d,p[10]=g,p[14]=f,p[3]=m,p[7]=_,p[11]=S,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new jo().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/bs.setFromMatrixColumn(t,0).length(),r=1/bs.setFromMatrixColumn(t,1).length(),a=1/bs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),g=Math.sin(r);if(t.order==="XYZ"){let f=a*d,m=a*g,_=o*d,S=o*g;e[0]=l*d,e[4]=-l*g,e[8]=c,e[1]=m+_*c,e[5]=f-S*c,e[9]=-o*l,e[2]=S-f*c,e[6]=_+m*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*d,m=l*g,_=c*d,S=c*g;e[0]=f+S*o,e[4]=_*o-m,e[8]=a*c,e[1]=a*g,e[5]=a*d,e[9]=-o,e[2]=m*o-_,e[6]=S+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*d,m=l*g,_=c*d,S=c*g;e[0]=f-S*o,e[4]=-a*g,e[8]=_+m*o,e[1]=m+_*o,e[5]=a*d,e[9]=S-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*d,m=a*g,_=o*d,S=o*g;e[0]=l*d,e[4]=_*c-m,e[8]=f*c+S,e[1]=l*g,e[5]=S*c+f,e[9]=m*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,m=a*c,_=o*l,S=o*c;e[0]=l*d,e[4]=S-f*g,e[8]=_*g+m,e[1]=g,e[5]=a*d,e[9]=-o*d,e[2]=-c*d,e[6]=m*g+_,e[10]=f-S*g}else if(t.order==="XZY"){let f=a*l,m=a*c,_=o*l,S=o*c;e[0]=l*d,e[4]=-g,e[8]=c*d,e[1]=f*g+S,e[5]=a*d,e[9]=m*g-_,e[2]=_*g-m,e[6]=o*d,e[10]=S*g+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Dm,t,Om)}lookAt(t,e,i){let s=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Ii.crossVectors(i,bn),Ii.lengthSq()===0&&(Math.abs(i.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Ii.crossVectors(i,bn)),Ii.normalize(),Oa.crossVectors(bn,Ii),s[0]=Ii.x,s[4]=Oa.x,s[8]=bn.x,s[1]=Ii.y,s[5]=Oa.y,s[9]=bn.y,s[2]=Ii.z,s[6]=Oa.z,s[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],d=i[1],g=i[5],f=i[9],m=i[13],_=i[2],S=i[6],x=i[10],p=i[14],M=i[3],C=i[7],T=i[11],I=i[15],P=s[0],y=s[4],E=s[8],z=s[12],N=s[1],G=s[5],$=s[9],Z=s[13],k=s[2],j=s[6],et=s[10],q=s[14],ft=s[3],nt=s[7],at=s[11],ht=s[15];return r[0]=a*P+o*N+l*k+c*ft,r[4]=a*y+o*G+l*j+c*nt,r[8]=a*E+o*$+l*et+c*at,r[12]=a*z+o*Z+l*q+c*ht,r[1]=d*P+g*N+f*k+m*ft,r[5]=d*y+g*G+f*j+m*nt,r[9]=d*E+g*$+f*et+m*at,r[13]=d*z+g*Z+f*q+m*ht,r[2]=_*P+S*N+x*k+p*ft,r[6]=_*y+S*G+x*j+p*nt,r[10]=_*E+S*$+x*et+p*at,r[14]=_*z+S*Z+x*q+p*ht,r[3]=M*P+C*N+T*k+I*ft,r[7]=M*y+C*G+T*j+I*nt,r[11]=M*E+C*$+T*et+I*at,r[15]=M*z+C*Z+T*q+I*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],d=t[2],g=t[6],f=t[10],m=t[14],_=t[3],S=t[7],x=t[11],p=t[15],M=l*m-c*f,C=o*m-c*g,T=o*f-l*g,I=a*m-c*d,P=a*f-l*d,y=a*g-o*d;return e*(S*M-x*C+p*T)-i*(_*M-x*I+p*P)+s*(_*C-S*I+p*y)-r*(_*T-S*P+x*y)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],d=t[10];return e*(a*d-o*c)-i*(r*d-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8],g=t[9],f=t[10],m=t[11],_=t[12],S=t[13],x=t[14],p=t[15],M=e*o-i*a,C=e*l-s*a,T=e*c-r*a,I=i*l-s*o,P=i*c-r*o,y=s*c-r*l,E=d*S-g*_,z=d*x-f*_,N=d*p-m*_,G=g*x-f*S,$=g*p-m*S,Z=f*p-m*x,k=M*Z-C*$+T*G+I*N-P*z+y*E;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let j=1/k;return t[0]=(o*Z-l*$+c*G)*j,t[1]=(s*$-i*Z-r*G)*j,t[2]=(S*y-x*P+p*I)*j,t[3]=(f*P-g*y-m*I)*j,t[4]=(l*N-a*Z-c*z)*j,t[5]=(e*Z-s*N+r*z)*j,t[6]=(x*T-_*y-p*C)*j,t[7]=(d*y-f*T+m*C)*j,t[8]=(a*$-o*N+c*E)*j,t[9]=(i*N-e*$-r*E)*j,t[10]=(_*P-S*T+p*M)*j,t[11]=(g*T-d*P-m*M)*j,t[12]=(o*z-a*G-l*E)*j,t[13]=(e*G-i*z+s*E)*j,t[14]=(S*C-_*I-x*M)*j,t[15]=(d*I-g*C+f*M)*j,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,d=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+i,d*l-s*a,0,c*l-s*o,d*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,d=a+a,g=o+o,f=r*c,m=r*d,_=r*g,S=a*d,x=a*g,p=o*g,M=l*c,C=l*d,T=l*g,I=i.x,P=i.y,y=i.z;return s[0]=(1-(S+p))*I,s[1]=(m+T)*I,s[2]=(_-C)*I,s[3]=0,s[4]=(m-T)*P,s[5]=(1-(f+p))*P,s[6]=(x+M)*P,s[7]=0,s[8]=(_+C)*y,s[9]=(x-M)*y,s[10]=(1-(f+S))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=bs.set(s[0],s[1],s[2]).length(),o=bs.set(s[4],s[5],s[6]).length(),l=bs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),kn.copy(this);let c=1/a,d=1/o,g=1/l;return kn.elements[0]*=c,kn.elements[1]*=c,kn.elements[2]*=c,kn.elements[4]*=d,kn.elements[5]*=d,kn.elements[6]*=d,kn.elements[8]*=g,kn.elements[9]*=g,kn.elements[10]*=g,e.setFromRotationMatrix(kn),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Ln,l=!1){let c=this.elements,d=2*r/(e-t),g=2*r/(i-s),f=(e+t)/(e-t),m=(i+s)/(i-s),_,S;if(l)_=r/(a-r),S=a*r/(a-r);else if(o===Ln)_=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===Bs)_=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=g,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Ln,l=!1){let c=this.elements,d=2/(e-t),g=2/(i-s),f=-(e+t)/(e-t),m=-(i+s)/(i-s),_,S;if(l)_=1/(a-r),S=a/(a-r);else if(o===Ln)_=-2/(a-r),S=-(a+r)/(a-r);else if(o===Bs)_=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=g,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=_,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};jo.prototype.isMatrix4=!0;var Ee=jo,bs=new X,kn=new Ee,Dm=new X(0,0,0),Om=new X(1,1,1),Ii=new X,Oa=new X,bn=new X,Wu=new Ee,Xu=new Tn,xi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],d=s[9],g=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-le(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-g,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-le(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,m),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Wu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Wu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xu.setFromEuler(this),this.setFromQuaternion(Xu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xi.DEFAULT_ORDER="XYZ";var Gs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Um=0,qu=new X,Es=new Tn,li=new Ee,Ua=new X,dr=new X,Fm=new X,Bm=new Tn,Yu=new X(1,0,0),ju=new X(0,1,0),Zu=new X(0,0,1),Ju={type:"added"},zm={type:"removed"},As={type:"childadded",child:null},Sc={type:"childremoved",child:null},Ge=class n extends Hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new X,e=new xi,i=new Tn,s=new X(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ee},normalMatrix:{value:new ne}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.multiply(Es),this}rotateOnWorldAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.premultiply(Es),this}rotateX(t){return this.rotateOnAxis(Yu,t)}rotateY(t){return this.rotateOnAxis(ju,t)}rotateZ(t){return this.rotateOnAxis(Zu,t)}translateOnAxis(t,e){return qu.copy(t).applyQuaternion(this.quaternion),this.position.add(qu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Yu,t)}translateY(t){return this.translateOnAxis(ju,t)}translateZ(t){return this.translateOnAxis(Zu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ua.copy(t):Ua.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(dr,Ua,this.up):li.lookAt(Ua,dr,this.up),this.quaternion.setFromRotationMatrix(li),s&&(li.extractRotation(s.matrixWorld),Es.setFromRotationMatrix(li),this.quaternion.premultiply(Es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ju),As.child=t,this.dispatchEvent(As),As.child=null):Qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zm),Sc.child=t,this.dispatchEvent(Sc),Sc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),li.multiply(t.parent.matrixWorld)),t.applyMatrix4(li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ju),As.child=t,this.dispatchEvent(As),As.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,t,Fm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,Bm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let g=l[c];r(t.shapes,g)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),d=a(t.images),g=a(t.shapes),f=a(t.skeletons),m=a(t.animations),_=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),g.length>0&&(i.shapes=g),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),_.length>0&&(i.nodes=_)}return i.object=s,i;function a(o){let l=[];for(let c in o){let d=o[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ge.DEFAULT_UP=new X(0,1,0);Ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pi=class extends Ge{constructor(){super(),this.isGroup=!0,this.type="Group"}},km={type:"move"},Hs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let S of t.hand.values()){let x=e.getJointPose(S,i),p=this._getHandJoint(c,S);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let d=c.joints["index-finger-tip"],g=c.joints["thumb-tip"],f=d.position.distanceTo(g.position),m=.02,_=.005;c.inputState.pinching&&f>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(km)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new pi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},lf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},Fa={h:0,s:0,l:0};function Mc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ce=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=An){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=i,me.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=me.workingColorSpace){if(t=wh(t,1),e=le(e,0,1),i=le(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Mc(a,r,t+1/3),this.g=Mc(a,r,t),this.b=Mc(a,r,t-1/3)}return me.colorSpaceToWorking(this,s),this}setStyle(t,e=An){function i(r){r!==void 0&&parseFloat(r)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=An){let i=lf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=mi(t.r),this.g=mi(t.g),this.b=mi(t.b),this}copyLinearToSRGB(t){return this.r=Us(t.r),this.g=Us(t.g),this.b=Us(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=An){return me.workingToColorSpace(nn.copy(this),t),Math.round(le(nn.r*255,0,255))*65536+Math.round(le(nn.g*255,0,255))*256+Math.round(le(nn.b*255,0,255))}getHexString(t=An){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(nn.copy(this),e);let i=nn.r,s=nn.g,r=nn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,d=(o+a)/2;if(o===a)l=0,c=0;else{let g=a-o;switch(c=d<=.5?g/(a+o):g/(2-a-o),a){case i:l=(s-r)/g+(s<r?6:0);break;case s:l=(r-i)/g+2;break;case r:l=(i-s)/g+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(nn.copy(this),e),t.r=nn.r,t.g=nn.g,t.b=nn.b,t}getStyle(t=An){me.workingToColorSpace(nn.copy(this),t);let e=nn.r,i=nn.g,s=nn.b;return t!==An?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Pi),this.setHSL(Pi.h+t,Pi.s+e,Pi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Pi),t.getHSL(Fa);let i=yr(Pi.h,Fa.h,e),s=yr(Pi.s,Fa.s,e),r=yr(Pi.l,Fa.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new ce;ce.NAMES=lf;var wr=class extends Ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Vn=new X,ci=new X,bc=new X,hi=new X,Ts=new X,ws=new X,Ku=new X,Ec=new X,Ac=new X,Tc=new X,wc=new Pe,Rc=new Pe,Cc=new Pe,fi=class n{constructor(t=new X,e=new X,i=new X){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Vn.subVectors(t,e),s.cross(Vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Vn.subVectors(s,e),ci.subVectors(i,e),bc.subVectors(t,e);let a=Vn.dot(Vn),o=Vn.dot(ci),l=Vn.dot(bc),c=ci.dot(ci),d=ci.dot(bc),g=a*c-o*o;if(g===0)return r.set(0,0,0),null;let f=1/g,m=(c*l-o*d)*f,_=(a*d-o*l)*f;return r.set(1-m-_,_,m)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,hi.x),l.addScaledVector(a,hi.y),l.addScaledVector(o,hi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return wc.setScalar(0),Rc.setScalar(0),Cc.setScalar(0),wc.fromBufferAttribute(t,e),Rc.fromBufferAttribute(t,i),Cc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(wc,r.x),a.addScaledVector(Rc,r.y),a.addScaledVector(Cc,r.z),a}static isFrontFacing(t,e,i,s){return Vn.subVectors(i,e),ci.subVectors(t,e),Vn.cross(ci).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vn.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),Vn.cross(ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Ts.subVectors(s,i),ws.subVectors(r,i),Ec.subVectors(t,i);let l=Ts.dot(Ec),c=ws.dot(Ec);if(l<=0&&c<=0)return e.copy(i);Ac.subVectors(t,s);let d=Ts.dot(Ac),g=ws.dot(Ac);if(d>=0&&g<=d)return e.copy(s);let f=l*g-d*c;if(f<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),e.copy(i).addScaledVector(Ts,a);Tc.subVectors(t,r);let m=Ts.dot(Tc),_=ws.dot(Tc);if(_>=0&&m<=_)return e.copy(r);let S=m*c-l*_;if(S<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(i).addScaledVector(ws,o);let x=d*_-m*g;if(x<=0&&g-d>=0&&m-_>=0)return Ku.subVectors(r,s),o=(g-d)/(g-d+(m-_)),e.copy(s).addScaledVector(Ku,o);let p=1/(x+S+f);return a=S*p,o=f*p,e.copy(i).addScaledVector(Ts,a).addScaledVector(ws,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ti=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Gn):Gn.fromBufferAttribute(r,a),Gn.applyMatrix4(t.matrixWorld),this.expandByPoint(Gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ba.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ba.copy(i.boundingBox)),Ba.applyMatrix4(t.matrixWorld),this.union(Ba)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Gn),Gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(fr),za.subVectors(this.max,fr),Rs.subVectors(t.a,fr),Cs.subVectors(t.b,fr),Is.subVectors(t.c,fr),Li.subVectors(Cs,Rs),Ni.subVectors(Is,Cs),Qi.subVectors(Rs,Is);let e=[0,-Li.z,Li.y,0,-Ni.z,Ni.y,0,-Qi.z,Qi.y,Li.z,0,-Li.x,Ni.z,0,-Ni.x,Qi.z,0,-Qi.x,-Li.y,Li.x,0,-Ni.y,Ni.x,0,-Qi.y,Qi.x,0];return!Ic(e,Rs,Cs,Is,za)||(e=[1,0,0,0,1,0,0,0,1],!Ic(e,Rs,Cs,Is,za))?!1:(ka.crossVectors(Li,Ni),e=[ka.x,ka.y,ka.z],Ic(e,Rs,Cs,Is,za))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ui=[new X,new X,new X,new X,new X,new X,new X,new X],Gn=new X,Ba=new ti,Rs=new X,Cs=new X,Is=new X,Li=new X,Ni=new X,Qi=new X,fr=new X,za=new X,ka=new X,ts=new X;function Ic(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ts.fromArray(n,r);let o=s.x*Math.abs(ts.x)+s.y*Math.abs(ts.y)+s.z*Math.abs(ts.z),l=t.dot(ts),c=e.dot(ts),d=i.dot(ts);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var ke=new X,Va=new yt,Vm=0,Qn=class extends Hn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=tf,this.updateRanges=[],this.gpuType=Wn,this.version=0,this._normalizationScale=t!==void 0?Ch(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Va.fromBufferAttribute(this,e),Va.applyMatrix3(t),this.setXY(e,Va.x,Va.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):af(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):of(t,this.array)}};var Rr=class extends Qn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Cr=class extends Qn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Oe=class extends Qn{constructor(t,e,i){super(new Float32Array(t),e,i)}},Gm=new ti,pr=new X,Pc=new X,is=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Gm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;pr.subVectors(t,this.center);let e=pr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(pr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Pc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(pr.copy(t.center).add(Pc)),this.expandByPoint(pr.copy(t.center).sub(Pc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Hm=0,Pn=new Ee,Lc=new Ge,Ps=new X,En=new ti,mr=new ti,qe=new X,dn=class n extends Hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pm(t)?Cr:Rr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ne().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Pn.makeRotationFromQuaternion(t),this.applyMatrix4(Pn),this}rotateX(t){return Pn.makeRotationX(t),this.applyMatrix4(Pn),this}rotateY(t){return Pn.makeRotationY(t),this.applyMatrix4(Pn),this}rotateZ(t){return Pn.makeRotationZ(t),this.applyMatrix4(Pn),this}translate(t,e,i){return Pn.makeTranslation(t,e,i),this.applyMatrix4(Pn),this}scale(t,e,i){return Pn.makeScale(t,e,i),this.applyMatrix4(Pn),this}lookAt(t){return Lc.lookAt(t),Lc.updateMatrix(),this.applyMatrix4(Lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Oe(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];En.setFromBufferAttribute(r),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new is);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let i=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];mr.setFromBufferAttribute(o),this.morphTargetsRelative?(qe.addVectors(En.min,mr.min),En.expandByPoint(qe),qe.addVectors(En.max,mr.max),En.expandByPoint(qe)):(En.expandByPoint(mr.min),En.expandByPoint(mr.max))}En.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)qe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(qe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)qe.fromBufferAttribute(o,c),l&&(Ps.fromBufferAttribute(t,c),qe.add(Ps)),s=Math.max(s,i.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Qn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let z=0;z<i.count;z++)o[z]=new X,l[z]=new X;let d=new X,g=new X,f=new X,m=new yt,_=new yt,S=new yt,x=new X,p=new X;function M(z,N,G){c[z]=c[N]=c[G]=1,d.fromBufferAttribute(i,z),g.fromBufferAttribute(i,N),f.fromBufferAttribute(i,G),m.fromBufferAttribute(r,z),_.fromBufferAttribute(r,N),S.fromBufferAttribute(r,G),g.sub(d),f.sub(d),_.sub(m),S.sub(m);let $=1/(_.x*S.y-S.x*_.y);isFinite($)&&(x.copy(g).multiplyScalar(S.y).addScaledVector(f,-_.y).multiplyScalar($),p.copy(f).multiplyScalar(_.x).addScaledVector(g,-S.x).multiplyScalar($),o[z].add(x),o[N].add(x),o[G].add(x),l[z].add(p),l[N].add(p),l[G].add(p))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let z=0,N=C.length;z<N;++z){let G=C[z],$=G.start,Z=G.count;for(let k=$,j=$+Z;k<j;k+=3)M(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let T=new X,I=new X,P=new X,y=new X;function E(z){P.fromBufferAttribute(s,z),y.copy(P);let N=o[z];T.copy(N),T.sub(P.multiplyScalar(P.dot(N))).normalize(),I.crossVectors(y,N);let $=I.dot(l[z])<0?-1:1;a.setXYZW(z,T.x,T.y,T.z,$)}for(let z=0,N=i.count;z<N;++z)c[z]&&E(z);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Qn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);let s=new X,r=new X,a=new X,o=new X,l=new X,c=new X,d=new X,g=new X;if(t)for(let f=0,m=t.count;f<m;f+=3){let _=t.getX(f+0),S=t.getX(f+1),x=t.getX(f+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,S),a.fromBufferAttribute(e,x),d.subVectors(a,r),g.subVectors(s,r),d.cross(g),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,S),c.fromBufferAttribute(i,x),o.add(d),l.add(d),c.add(d),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(S,l.x,l.y,l.z),i.setXYZ(x,c.x,c.y,c.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),d.subVectors(a,r),g.subVectors(s,r),d.cross(g),i.setXYZ(f+0,d.x,d.y,d.z),i.setXYZ(f+1,d.x,d.y,d.z),i.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(o,l){let c=o.array,d=o.itemSize,g=o.normalized,f=new c.constructor(l.length*d),m=0,_=0;for(let S=0,x=l.length;S<x;S++){o.isInterleavedBufferAttribute?m=l[S]*o.data.stride+o.offset:m=l[S]*d;for(let p=0;p<d;p++)f[_++]=c[m++]}return new Qn(f,d,g)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let d=0,g=c.length;d<g;d++){let f=c[d],m=t(f,i);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let g=0,f=c.length;g<f;g++){let m=c[g];d.push(m.toJSON(t.data))}d.length>0&&(s[l]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(e))}let r=t.morphAttributes;for(let c in r){let d=[],g=r[c];for(let f=0,m=g.length;f<m;f++)d.push(g[f].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,d=a.length;c<d;c++){let g=a[c];this.addGroup(g.start,g.count,g.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Nc=new X,$m=new X,Wm=new ne,cn=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Nc.subVectors(i,e).cross($m.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Nc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Wm.getNormalMatrix(t),s=this.coplanarPoint(Nc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Xm=0,_i=class extends Hn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=ds(),this.name="",this.type="Material",this.blending=Js,this.side=Hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sh,this.blendDst=rh,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ce(0,0,0),this.blendAlpha=0,this.depthFunc=Fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=co,this.stencilZFail=co,this.stencilZPass=co,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ce().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new cn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new yt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new yt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var di=new X,Dc=new X,Ga=new X,Ha=new X,Oi=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(di.copy(this.origin).addScaledVector(this.direction,e),di.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Dc.copy(t).add(e).multiplyScalar(.5),Ga.copy(e).sub(t).normalize(),Ha.copy(this.origin).sub(Dc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ga),o=Ha.dot(this.direction),l=-Ha.dot(Ga),c=Ha.lengthSq(),d=Math.abs(1-a*a),g,f,m,_;if(d>0)if(g=a*l-o,f=a*o-l,_=r*d,g>=0)if(f>=-_)if(f<=_){let S=1/d;g*=S,f*=S,m=g*(g+a*f+2*o)+f*(a*g+f+2*l)+c}else f=r,g=Math.max(0,-(a*f+o)),m=-g*g+f*(f+2*l)+c;else f=-r,g=Math.max(0,-(a*f+o)),m=-g*g+f*(f+2*l)+c;else f<=-_?(g=Math.max(0,-(-a*r+o)),f=g>0?-r:Math.min(Math.max(-r,-l),r),m=-g*g+f*(f+2*l)+c):f<=_?(g=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(g=Math.max(0,-(a*r+o)),f=g>0?r:Math.min(Math.max(-r,-l),r),m=-g*g+f*(f+2*l)+c);else f=a>0?-r:r,g=Math.max(0,-(a*f+o)),m=-g*g+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(Dc).addScaledVector(Ga,f),m}intersectSphere(t,e){if(t.radius<0)return null;di.subVectors(t.center,this.origin);let i=di.dot(this.direction),s=di.dot(di)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,d=1/this.direction.y,g=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),d>=0?(r=(t.min.y-f.y)*d,a=(t.max.y-f.y)*d):(r=(t.max.y-f.y)*d,a=(t.min.y-f.y)*d),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),g>=0?(o=(t.min.z-f.z)*g,l=(t.max.z-f.z)*g):(o=(t.max.z-f.z)*g,l=(t.min.z-f.z)*g),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,di)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,g=t.x-a.x,f=t.y-a.y,m=t.z-a.z,_=e.x-a.x,S=e.y-a.y,x=e.z-a.z,p=i.x-a.x,M=i.y-a.y,C=i.z-a.z,T=Math.abs(l),I=Math.abs(c),P=Math.abs(d),y,E,z,N,G,$,Z,k,j,et,q,ft;if(T>=I&&T>=P?(z=l,$=g,j=_,ft=p,l>=0?(y=c,E=d,N=f,G=m,Z=S,k=x,et=M,q=C):(y=d,E=c,N=m,G=f,Z=x,k=S,et=C,q=M)):I>=P?(z=c,$=f,j=S,ft=M,c>=0?(y=d,E=l,N=m,G=g,Z=x,k=_,et=C,q=p):(y=l,E=d,N=g,G=m,Z=_,k=x,et=p,q=C)):(z=d,$=m,j=x,ft=C,d>=0?(y=l,E=c,N=g,G=f,Z=_,k=S,et=p,q=M):(y=c,E=l,N=f,G=g,Z=S,k=_,et=M,q=p)),z===0)return null;let nt=y/z,at=E/z,ht=1/z,It=N-nt*$,Ot=G-at*$,ot=Z-nt*j,bt=k-at*j,Rt=et-nt*ft,Ut=q-at*ft,pt=Rt*bt-Ut*ot,Dt=It*Ut-Ot*Rt,de=ot*Ot-bt*It;if(s){if(pt<0||Dt<0||de<0)return null}else if((pt<0||Dt<0||de<0)&&(pt>0||Dt>0||de>0))return null;let Bt=pt+Dt+de;if(Bt===0)return null;let qt=ht*(pt*$+Dt*j+de*ft);return(Bt>0?qt<0:qt>0)?null:this.at(qt/Bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$s=class extends _i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Qu=new Ee,es=new Oi,$a=new is,td=new X,Wa=new X,Xa=new X,qa=new X,Oc=new X,Ya=new X,ed=new X,ja=new X,Nn=class extends Ge{constructor(t=new dn,e=new $s){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ya.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let d=o[l],g=r[l];d!==0&&(Oc.fromBufferAttribute(g,t),a?Ya.addScaledVector(Oc,d):Ya.addScaledVector(Oc.sub(e),d))}e.add(Ya)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),$a.copy(i.boundingSphere),$a.applyMatrix4(r),es.copy(t.ray).recast(t.near),!($a.containsPoint(es.origin)===!1&&(es.intersectSphere($a,td)===null||es.origin.distanceToSquared(td)>(t.far-t.near)**2))&&(Qu.copy(r).invert(),es.copy(t.ray).applyMatrix4(Qu),!(i.boundingBox!==null&&es.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,es)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,g=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,S=f.length;_<S;_++){let x=f[_],p=a[x.materialIndex],M=Math.max(x.start,m.start),C=Math.min(o.count,Math.min(x.start+x.count,m.start+m.count));for(let T=M,I=C;T<I;T+=3){let P=o.getX(T),y=o.getX(T+1),E=o.getX(T+2);s=Za(this,p,t,i,c,d,g,P,y,E),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let _=Math.max(0,m.start),S=Math.min(o.count,m.start+m.count);for(let x=_,p=S;x<p;x+=3){let M=o.getX(x),C=o.getX(x+1),T=o.getX(x+2);s=Za(this,a,t,i,c,d,g,M,C,T),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,S=f.length;_<S;_++){let x=f[_],p=a[x.materialIndex],M=Math.max(x.start,m.start),C=Math.min(l.count,Math.min(x.start+x.count,m.start+m.count));for(let T=M,I=C;T<I;T+=3){let P=T,y=T+1,E=T+2;s=Za(this,p,t,i,c,d,g,P,y,E),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let _=Math.max(0,m.start),S=Math.min(l.count,m.start+m.count);for(let x=_,p=S;x<p;x+=3){let M=x,C=x+1,T=x+2;s=Za(this,a,t,i,c,d,g,M,C,T),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function qm(n,t,e,i,s,r,a,o){let l;if(t.side===fn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Hi,o),l===null)return null;ja.copy(o),ja.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(ja);return c<e.near||c>e.far?null:{distance:c,point:ja.clone(),object:n}}function Za(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,Wa),n.getVertexPosition(l,Xa),n.getVertexPosition(c,qa);let d=qm(n,t,e,i,Wa,Xa,qa,ed);if(d){let g=new X;fi.getBarycoord(ed,Wa,Xa,qa,g),s&&(d.uv=fi.getInterpolatedAttribute(s,o,l,c,g,new yt)),r&&(d.uv1=fi.getInterpolatedAttribute(r,o,l,c,g,new yt)),a&&(d.normal=fi.getInterpolatedAttribute(a,o,l,c,g,new X),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new X,materialIndex:0};fi.getNormal(Wa,Xa,qa,f.normal),d.face=f,d.barycoord=g}return d}var Eo=class extends xn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Ye,d=Ye,g,f){super(null,a,o,l,c,d,s,r,g,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ns=new is,Ym=new yt(.5,.5),Ja=new X,Ui=class{constructor(t=new cn,e=new cn,i=new cn,s=new cn,r=new cn,a=new cn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ln,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],d=r[4],g=r[5],f=r[6],m=r[7],_=r[8],S=r[9],x=r[10],p=r[11],M=r[12],C=r[13],T=r[14],I=r[15];if(s[0].setComponents(c-a,m-d,p-_,I-M).normalize(),s[1].setComponents(c+a,m+d,p+_,I+M).normalize(),s[2].setComponents(c+o,m+g,p+S,I+C).normalize(),s[3].setComponents(c-o,m-g,p-S,I-C).normalize(),i)s[4].setComponents(l,f,x,T).normalize(),s[5].setComponents(c-l,m-f,p-x,I-T).normalize();else if(s[4].setComponents(c-l,m-f,p-x,I-T).normalize(),e===Ln)s[5].setComponents(c+l,m+f,p+x,I+T).normalize();else if(e===Bs)s[5].setComponents(l,f,x,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(t){ns.center.set(0,0,0);let e=Ym.distanceTo(t.center);return ns.radius=.7071067811865476+e,ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ja.x=s.normal.x>0?t.max.x:t.min.x,Ja.y=s.normal.y>0?t.max.y:t.min.y,Ja.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ja)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},nd=new Ee,Ao=class n{constructor(){this.coordinateSystem=Ln,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];nd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ui),i[s].setFromProjectionMatrix(nd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ui),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Ws=class extends _i{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},To=new X,wo=new X,id=new Ee,gr=new Oi,Ka=new is,Uc=new X,sd=new X,ss=class extends Ge{constructor(t=new dn,e=new Ws){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)To.fromBufferAttribute(e,s-1),wo.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=To.distanceTo(wo);t.setAttribute("lineDistance",new Oe(i,1))}else Zt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ka.copy(i.boundingSphere),Ka.applyMatrix4(s),Ka.radius+=r,t.ray.intersectsSphere(Ka)===!1)return;id.copy(s).invert(),gr.copy(t.ray).applyMatrix4(id);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,d=i.index,f=i.attributes.position;if(d!==null){let m=Math.max(0,a.start),_=Math.min(d.count,a.start+a.count);for(let S=m,x=_-1;S<x;S+=c){let p=d.getX(S),M=d.getX(S+1),C=Qa(this,t,gr,l,p,M,S);C&&e.push(C)}if(this.isLineLoop){let S=d.getX(_-1),x=d.getX(m),p=Qa(this,t,gr,l,S,x,_-1);p&&e.push(p)}}else{let m=Math.max(0,a.start),_=Math.min(f.count,a.start+a.count);for(let S=m,x=_-1;S<x;S+=c){let p=Qa(this,t,gr,l,S,S+1,S);p&&e.push(p)}if(this.isLineLoop){let S=Qa(this,t,gr,l,_-1,m,_-1);S&&e.push(S)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Qa(n,t,e,i,s,r,a){let o=n.geometry.attributes.position;if(To.fromBufferAttribute(o,s),wo.fromBufferAttribute(o,r),e.distanceSqToSegment(To,wo,Uc,sd)>i)return;Uc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Uc);if(!(c<t.near||c>t.far))return{distance:c,point:sd.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var rd=new X,ad=new X,Ir=class extends ss{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)rd.fromBufferAttribute(e,s),ad.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+rd.distanceTo(ad);t.setAttribute("lineDistance",new Oe(i,1))}else Zt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Pr=class extends ss{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}};var Lr=class extends xn{constructor(t=[],e=hs,i,s,r,a,o,l,c,d){super(t,e,i,s,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var yi=class extends xn{constructor(t,e,i=$n,s,r,a,o=Ye,l=Ye,c,d=gi,g=1){if(d!==gi&&d!==Si)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:g};super(f,s,r,a,o,l,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Vs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Nr=class extends yi{constructor(t,e=$n,i=hs,s,r,a=Ye,o=Ye,l,c=gi){let d={width:t,height:t,depth:1},g=[d,d,d,d,d,d];super(t,t,e,i,s,r,a,o,l,c),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Dr=class extends xn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Fi=class n extends dn{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],d=[],g=[],f=0,m=0;_("z","y","x",-1,-1,i,e,t,a,r,0),_("z","y","x",1,-1,i,e,-t,a,r,1),_("x","z","y",1,1,t,i,e,s,a,2),_("x","z","y",1,-1,t,i,-e,s,a,3),_("x","y","z",1,-1,t,e,i,s,r,4),_("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Oe(c,3)),this.setAttribute("normal",new Oe(d,3)),this.setAttribute("uv",new Oe(g,2));function _(S,x,p,M,C,T,I,P,y,E,z){let N=T/y,G=I/E,$=T/2,Z=I/2,k=P/2,j=y+1,et=E+1,q=0,ft=0,nt=new X;for(let at=0;at<et;at++){let ht=at*G-Z;for(let It=0;It<j;It++){let Ot=It*N-$;nt[S]=Ot*M,nt[x]=ht*C,nt[p]=k,c.push(nt.x,nt.y,nt.z),nt[S]=0,nt[x]=0,nt[p]=P>0?1:-1,d.push(nt.x,nt.y,nt.z),g.push(It/y),g.push(1-at/E),q+=1}}for(let at=0;at<E;at++)for(let ht=0;ht<y;ht++){let It=f+ht+j*at,Ot=f+ht+j*(at+1),ot=f+(ht+1)+j*(at+1),bt=f+(ht+1)+j*at;l.push(It,Ot,bt),l.push(Ot,ot,bt),ft+=6}o.addGroup(m,ft,z),m+=ft,f+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Or=class n extends dn{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let d=[],g=[],f=[],m=[],_=0,S=[],x=i/2,p=0;M(),a===!1&&(t>0&&C(!0),e>0&&C(!1)),this.setIndex(d),this.setAttribute("position",new Oe(g,3)),this.setAttribute("normal",new Oe(f,3)),this.setAttribute("uv",new Oe(m,2));function M(){let T=new X,I=new X,P=0,y=(e-t)/i;for(let E=0;E<=r;E++){let z=[],N=E/r,G=N*(e-t)+t;for(let $=0;$<=s;$++){let Z=$/s,k=Z*l+o,j=Math.sin(k),et=Math.cos(k);I.x=G*j,I.y=-N*i+x,I.z=G*et,g.push(I.x,I.y,I.z),T.set(j,y,et).normalize(),f.push(T.x,T.y,T.z),m.push(Z,1-N),z.push(_++)}S.push(z)}for(let E=0;E<s;E++)for(let z=0;z<r;z++){let N=S[z][E],G=S[z+1][E],$=S[z+1][E+1],Z=S[z][E+1];(t>0||z!==0)&&(d.push(N,G,Z),P+=3),(e>0||z!==r-1)&&(d.push(G,$,Z),P+=3)}c.addGroup(p,P,0),p+=P}function C(T){let I=_,P=new yt,y=new X,E=0,z=T===!0?t:e,N=T===!0?1:-1;for(let $=1;$<=s;$++)g.push(0,x*N,0),f.push(0,N,0),m.push(.5,.5),_++;let G=_;for(let $=0;$<=s;$++){let k=$/s*l+o,j=Math.cos(k),et=Math.sin(k);y.x=z*et,y.y=x*N,y.z=z*j,g.push(y.x,y.y,y.z),f.push(0,N,0),P.x=j*.5+.5,P.y=et*.5*N+.5,m.push(P.x,P.y),_++}for(let $=0;$<s;$++){let Z=I+$,k=G+$;T===!0?d.push(k,k+1,Z):d.push(k+1,k,Z),E+=3}c.addGroup(p,E,T===!0?1:2),p+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var to=new X,eo=new X,Fc=new X,no=new fi,Ur=class extends dn{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Os*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],d=["a","b","c"],g=new Array(3),f=new Map,m=[];for(let _=0;_<l;_+=3){a?(c[0]=a.getX(_),c[1]=a.getX(_+1),c[2]=a.getX(_+2)):(c[0]=_,c[1]=_+1,c[2]=_+2);let{a:S,b:x,c:p}=no;if(S.fromBufferAttribute(o,c[0]),x.fromBufferAttribute(o,c[1]),p.fromBufferAttribute(o,c[2]),no.getNormal(Fc),g[0]=`${Math.round(S.x*s)},${Math.round(S.y*s)},${Math.round(S.z*s)}`,g[1]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,g[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(g[0]===g[1]||g[1]===g[2]||g[2]===g[0]))for(let M=0;M<3;M++){let C=(M+1)%3,T=g[M],I=g[C],P=no[d[M]],y=no[d[C]],E=`${T}_${I}`,z=`${I}_${T}`,N=f.get(z);N?(Fc.dot(N.normal)<=r&&(m.push(P.x,P.y,P.z),m.push(y.x,y.y,y.z)),f.set(z,null)):f.has(E)||f.set(E,{index0:c[M],index1:c[C],normal:Fc.clone()})}}for(let _ of f.values())if(_){let{index0:S,index1:x}=_;to.fromBufferAttribute(o,S),eo.fromBufferAttribute(o,x),m.push(to.x,to.y,to.z),m.push(eo.x,eo.y,eo.z)}this.setAttribute("position",new Oe(m,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let d=i[s],f=i[s+1]-d,m=(a-d)/f;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new yt:new X);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new X,s=[],r=[],a=[],o=new X,l=new Ee;for(let m=0;m<=t;m++){let _=m/t;s[m]=this.getTangentAt(_,new X)}r[0]=new X,a[0]=new X;let c=Number.MAX_VALUE,d=Math.abs(s[0].x),g=Math.abs(s[0].y),f=Math.abs(s[0].z);d<=c&&(c=d,i.set(1,0,0)),g<=c&&(c=g,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(le(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,_))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(le(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],m*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Xs=class extends Rn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new yt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let d=Math.cos(this.aRotation),g=Math.sin(this.aRotation),f=l-this.aX,m=c-this.aY;l=f*d-m*g+this.aX,c=f*g+m*d+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ro=class extends Xs{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ih(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,d,g){let f=(a-r)/c-(o-r)/(c+d)+(o-a)/d,m=(o-a)/d-(l-a)/(d+g)+(l-o)/g;f*=d,m*=d,s(a,o,f,m)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var od=new X,ld=new X,Bc=new Ih,zc=new Ih,kc=new Ih,Co=class extends Rn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new X){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,d;this.closed||o>0?c=s[(o-1)%r]:(ld.subVectors(s[0],s[1]).add(s[0]),c=ld);let g=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?d=s[(o+2)%r]:(od.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=od),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(g),m),S=Math.pow(g.distanceToSquared(f),m),x=Math.pow(f.distanceToSquared(d),m);S<1e-4&&(S=1),_<1e-4&&(_=S),x<1e-4&&(x=S),Bc.initNonuniformCatmullRom(c.x,g.x,f.x,d.x,_,S,x),zc.initNonuniformCatmullRom(c.y,g.y,f.y,d.y,_,S,x),kc.initNonuniformCatmullRom(c.z,g.z,f.z,d.z,_,S,x)}else this.curveType==="catmullrom"&&(Bc.initCatmullRom(c.x,g.x,f.x,d.x,this.tension),zc.initCatmullRom(c.y,g.y,f.y,d.y,this.tension),kc.initCatmullRom(c.z,g.z,f.z,d.z,this.tension));return i.set(Bc.calc(l),zc.calc(l),kc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new X().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function cd(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function jm(n,t){let e=1-n;return e*e*t}function Zm(n,t){return 2*(1-n)*n*t}function Jm(n,t){return n*n*t}function vr(n,t,e,i){return jm(n,t)+Zm(n,e)+Jm(n,i)}function Km(n,t){let e=1-n;return e*e*e*t}function Qm(n,t){let e=1-n;return 3*e*e*n*t}function tg(n,t){return 3*(1-n)*n*n*t}function eg(n,t){return n*n*n*t}function Sr(n,t,e,i,s){return Km(n,t)+Qm(n,e)+tg(n,i)+eg(n,s)}var Fr=class extends Rn{constructor(t=new yt,e=new yt,i=new yt,s=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new yt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Sr(t,s.x,r.x,a.x,o.x),Sr(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Io=class extends Rn{constructor(t=new X,e=new X,i=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new X){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Sr(t,s.x,r.x,a.x,o.x),Sr(t,s.y,r.y,a.y,o.y),Sr(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Br=class extends Rn{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Po=class extends Rn{constructor(t=new X,e=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new X){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zr=class extends Rn{constructor(t=new yt,e=new yt,i=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new yt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(vr(t,s.x,r.x,a.x),vr(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lo=class extends Rn{constructor(t=new X,e=new X,i=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new X){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(vr(t,s.x,r.x,a.x),vr(t,s.y,r.y,a.y),vr(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kr=class extends Rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],d=s[a>s.length-2?s.length-1:a+1],g=s[a>s.length-3?s.length-1:a+2];return i.set(cd(o,l.x,c.x,d.x,g.x),cd(o,l.y,c.y,d.y,g.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new yt().fromArray(s))}return this}},Xc=Object.freeze({__proto__:null,ArcCurve:Ro,CatmullRomCurve3:Co,CubicBezierCurve:Fr,CubicBezierCurve3:Io,EllipseCurve:Xs,LineCurve:Br,LineCurve3:Po,QuadraticBezierCurve:zr,QuadraticBezierCurve3:Lo,SplineCurve:kr}),No=class extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let d=l[c];i&&i.equals(d)||(e.push(d),i=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Xc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},rs=class extends No{constructor(t){super(),this.type="Path",this.currentPoint=new yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Br(this.currentPoint.clone(),new yt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new zr(this.currentPoint.clone(),new yt(t,e),new yt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new Fr(this.currentPoint.clone(),new yt(t,e),new yt(i,s),new yt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new kr(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+c,e+d,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new Xs(t,e,i,s,r,a,o,l);if(this.curves.length>0){let g=c.getPoint(0);g.equals(this.currentPoint)||this.lineTo(g.x,g.y)}this.curves.push(c);let d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},as=class extends rs{constructor(t){super(t),this.uuid=ds(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new rs().fromJSON(s))}return this}};function ng(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=cf(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=og(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let d=o,g=l;for(let f=e;f<s;f+=e){let m=n[f],_=n[f+1];m<o&&(o=m),_<l&&(l=_),m>d&&(d=m),_>g&&(g=_)}c=Math.max(d-o,g-l),c=c!==0?32767/c:0}return Vr(r,a,e,o,l,c,0),a}function cf(n,t,e,i,s){let r;if(s===_g(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=hd(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=hd(a/i|0,n[a],n[a+1],r);return r&&qs(r,r.next)&&(Hr(r),r=r.next),r}function os(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(qs(e,e.next)||De(e.prev,e,e.next)===0)){if(Hr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Vr(n,t,e,i,s,r,a){if(!n)return;!a&&r&&dg(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?sg(n,i,s,r):ig(n)){t.push(l.i,n.i,c.i),Hr(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=rg(os(n),t),Vr(n,t,e,i,s,r,2)):a===2&&ag(n,t,e,i,s,r):Vr(os(n),t,e,i,s,r,1);break}}}function ig(n){let t=n.prev,e=n,i=n.next;if(De(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,d=Math.min(s,r,a),g=Math.min(o,l,c),f=Math.max(s,r,a),m=Math.max(o,l,c),_=i.next;for(;_!==t;){if(_.x>=d&&_.x<=f&&_.y>=g&&_.y<=m&&xr(s,o,r,l,a,c,_.x,_.y)&&De(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function sg(n,t,e,i){let s=n.prev,r=n,a=n.next;if(De(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,d=s.y,g=r.y,f=a.y,m=Math.min(o,l,c),_=Math.min(d,g,f),S=Math.max(o,l,c),x=Math.max(d,g,f),p=qc(m,_,t,e,i),M=qc(S,x,t,e,i),C=n.prevZ,T=n.nextZ;for(;C&&C.z>=p&&T&&T.z<=M;){if(C.x>=m&&C.x<=S&&C.y>=_&&C.y<=x&&C!==s&&C!==a&&xr(o,d,l,g,c,f,C.x,C.y)&&De(C.prev,C,C.next)>=0||(C=C.prevZ,T.x>=m&&T.x<=S&&T.y>=_&&T.y<=x&&T!==s&&T!==a&&xr(o,d,l,g,c,f,T.x,T.y)&&De(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;C&&C.z>=p;){if(C.x>=m&&C.x<=S&&C.y>=_&&C.y<=x&&C!==s&&C!==a&&xr(o,d,l,g,c,f,C.x,C.y)&&De(C.prev,C,C.next)>=0)return!1;C=C.prevZ}for(;T&&T.z<=M;){if(T.x>=m&&T.x<=S&&T.y>=_&&T.y<=x&&T!==s&&T!==a&&xr(o,d,l,g,c,f,T.x,T.y)&&De(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function rg(n,t){let e=n;do{let i=e.prev,s=e.next.next;!qs(i,s)&&uf(i,e,e.next,s)&&Gr(i,s)&&Gr(s,i)&&(t.push(i.i,e.i,s.i),Hr(e),Hr(e.next),e=n=s),e=e.next}while(e!==n);return os(e)}function ag(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&mg(a,o)){let l=df(a,o);a=os(a,a.next),l=os(l,l.next),Vr(a,t,e,i,s,r,0),Vr(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function og(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=cf(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(pg(c))}s.sort(lg);for(let r=0;r<s.length;r++)e=cg(s[r],e);return e}function lg(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function cg(n,t){let e=hg(n,t);if(!e)return t;let i=df(e,n);return os(i,i.next),os(e,e.next)}function hg(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(qs(n,e))return e;do{if(qs(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let g=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(g<=i&&g>r&&(r=g,a=e.x<e.next.x?e:e.next,g===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,d=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&hf(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let g=Math.abs(s-e.y)/(i-e.x);Gr(e,n)&&(g<d||g===d&&(e.x>a.x||e.x===a.x&&ug(a,e)))&&(a=e,d=g)}e=e.next}while(e!==o);return a}function ug(n,t){return De(n.prev,n,t.prev)<0&&De(t.next,n,n.next)<0}function dg(n,t,e,i){let s=n;do s.z===0&&(s.z=qc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,fg(s)}function fg(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function qc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function pg(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function hf(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function xr(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&hf(n,t,e,i,s,r,a,o)}function mg(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!gg(n,t)&&(Gr(n,t)&&Gr(t,n)&&xg(n,t)&&(De(n.prev,n,t.prev)||De(n,t.prev,t))||qs(n,t)&&De(n.prev,n,n.next)>0&&De(t.prev,t,t.next)>0)}function De(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function qs(n,t){return n.x===t.x&&n.y===t.y}function uf(n,t,e,i){let s=so(De(n,t,e)),r=so(De(n,t,i)),a=so(De(e,i,n)),o=so(De(e,i,t));return!!(s!==r&&a!==o||s===0&&io(n,e,t)||r===0&&io(n,i,t)||a===0&&io(e,n,i)||o===0&&io(e,t,i))}function io(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function so(n){return n>0?1:n<0?-1:0}function gg(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&uf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Gr(n,t){return De(n.prev,n,n.next)<0?De(n,t,n.next)>=0&&De(n,n.prev,t)>=0:De(n,t,n.prev)<0||De(n,n.next,t)<0}function xg(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function df(n,t){let e=Yc(n.i,n.x,n.y),i=Yc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function hd(n,t,e,i){let s=Yc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Hr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Yc(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function _g(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var jc=class{static triangulate(t,e,i=2){return ng(t,e,i)}},Kn=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];ud(t),dd(i,t);let a=t.length;e.forEach(ud);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,dd(i,e[l]);let o=jc.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function ud(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function dd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var $r=class n extends dn{constructor(t=new as([new yt(.5,.5),new yt(-.5,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Oe(s,3)),this.setAttribute("uv",new Oe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,g=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:m-.1,S=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:yg,C,T=!1,I,P,y,E;if(p){C=p.getSpacedPoints(d),T=!0,f=!1;let lt=p.isCatmullRomCurve3?p.closed:!1;I=p.computeFrenetFrames(d,lt),P=new X,y=new X,E=new X}f||(x=0,m=0,_=0,S=0);let z=o.extractPoints(c),N=z.shape,G=z.holes;if(!Kn.isClockWise(N)){N=N.reverse();for(let lt=0,vt=G.length;lt<vt;lt++){let mt=G[lt];Kn.isClockWise(mt)&&(G[lt]=mt.reverse())}}function Z(lt){let mt=10000000000000001e-36,Mt=lt[0];for(let st=1;st<=lt.length;st++){let Jt=st%lt.length,kt=lt[Jt],ie=kt.x-Mt.x,ee=kt.y-Mt.y,_t=ie*ie+ee*ee,B=Math.max(Math.abs(kt.x),Math.abs(kt.y),Math.abs(Mt.x),Math.abs(Mt.y)),St=mt*B*B;if(_t<=St){lt.splice(Jt,1),st--;continue}Mt=kt}}Z(N),G.forEach(Z);let k=G.length,j=N;for(let lt=0;lt<k;lt++){let vt=G[lt];N=N.concat(vt)}function et(lt,vt,mt){return vt||Qt("ExtrudeGeometry: vec does not exist"),lt.clone().addScaledVector(vt,mt)}let q=N.length;function ft(lt,vt,mt){let Mt,st,Jt,kt=lt.x-vt.x,ie=lt.y-vt.y,ee=mt.x-lt.x,_t=mt.y-lt.y,B=kt*kt+ie*ie,St=kt*_t-ie*ee;if(Math.abs(St)>Number.EPSILON){let Vt=Math.sqrt(B),se=Math.sqrt(ee*ee+_t*_t),xt=vt.x-ie/Vt,Yt=vt.y+kt/Vt,Pt=mt.x-_t/se,U=mt.y+ee/se,u=((Pt-xt)*_t-(U-Yt)*ee)/(kt*_t-ie*ee);Mt=xt+kt*u-lt.x,st=Yt+ie*u-lt.y;let h=Mt*Mt+st*st;if(h<=2)return new yt(Mt,st);Jt=Math.sqrt(h/2)}else{let Vt=!1;kt>Number.EPSILON?ee>Number.EPSILON&&(Vt=!0):kt<-Number.EPSILON?ee<-Number.EPSILON&&(Vt=!0):Math.sign(ie)===Math.sign(_t)&&(Vt=!0),Vt?(Mt=-ie,st=kt,Jt=Math.sqrt(B)):(Mt=kt,st=ie,Jt=Math.sqrt(B/2))}return new yt(Mt/Jt,st/Jt)}let nt=[];for(let lt=0,vt=j.length,mt=vt-1,Mt=lt+1;lt<vt;lt++,mt++,Mt++)mt===vt&&(mt=0),Mt===vt&&(Mt=0),nt[lt]=ft(j[lt],j[mt],j[Mt]);let at=[],ht,It=nt.concat();for(let lt=0,vt=k;lt<vt;lt++){let mt=G[lt];ht=[];for(let Mt=0,st=mt.length,Jt=st-1,kt=Mt+1;Mt<st;Mt++,Jt++,kt++)Jt===st&&(Jt=0),kt===st&&(kt=0),ht[Mt]=ft(mt[Mt],mt[Jt],mt[kt]);at.push(ht),It=It.concat(ht)}let Ot;if(x===0)Ot=Kn.triangulateShape(j,G);else{let lt=[],vt=[];for(let mt=0;mt<x;mt++){let Mt=mt/x,st=m*Math.cos(Mt*Math.PI/2),Jt=_*Math.sin(Mt*Math.PI/2)+S;for(let kt=0,ie=j.length;kt<ie;kt++){let ee=et(j[kt],nt[kt],Jt);Dt(ee.x,ee.y,-st),Mt===0&&lt.push(ee)}for(let kt=0,ie=k;kt<ie;kt++){let ee=G[kt];ht=at[kt];let _t=[];for(let B=0,St=ee.length;B<St;B++){let Vt=et(ee[B],ht[B],Jt);Dt(Vt.x,Vt.y,-st),Mt===0&&_t.push(Vt)}Mt===0&&vt.push(_t)}}Ot=Kn.triangulateShape(lt,vt)}let ot=Ot.length,bt=_+S;for(let lt=0;lt<q;lt++){let vt=f?et(N[lt],It[lt],bt):N[lt];T?(y.copy(I.normals[0]).multiplyScalar(vt.x),P.copy(I.binormals[0]).multiplyScalar(vt.y),E.copy(C[0]).add(y).add(P),Dt(E.x,E.y,E.z)):Dt(vt.x,vt.y,0)}for(let lt=1;lt<=d;lt++)for(let vt=0;vt<q;vt++){let mt=f?et(N[vt],It[vt],bt):N[vt];T?(y.copy(I.normals[lt]).multiplyScalar(mt.x),P.copy(I.binormals[lt]).multiplyScalar(mt.y),E.copy(C[lt]).add(y).add(P),Dt(E.x,E.y,E.z)):Dt(mt.x,mt.y,g/d*lt)}for(let lt=x-1;lt>=0;lt--){let vt=lt/x,mt=m*Math.cos(vt*Math.PI/2),Mt=_*Math.sin(vt*Math.PI/2)+S;for(let st=0,Jt=j.length;st<Jt;st++){let kt=et(j[st],nt[st],Mt);Dt(kt.x,kt.y,g+mt)}for(let st=0,Jt=G.length;st<Jt;st++){let kt=G[st];ht=at[st];for(let ie=0,ee=kt.length;ie<ee;ie++){let _t=et(kt[ie],ht[ie],Mt);T?Dt(_t.x,_t.y+C[d-1].y,C[d-1].x+mt):Dt(_t.x,_t.y,g+mt)}}}Rt(),Ut();function Rt(){let lt=s.length/3;if(f){let vt=0,mt=q*vt;for(let Mt=0;Mt<ot;Mt++){let st=Ot[Mt];de(st[2]+mt,st[1]+mt,st[0]+mt)}vt=d+x*2,mt=q*vt;for(let Mt=0;Mt<ot;Mt++){let st=Ot[Mt];de(st[0]+mt,st[1]+mt,st[2]+mt)}}else{for(let vt=0;vt<ot;vt++){let mt=Ot[vt];de(mt[2],mt[1],mt[0])}for(let vt=0;vt<ot;vt++){let mt=Ot[vt];de(mt[0]+q*d,mt[1]+q*d,mt[2]+q*d)}}i.addGroup(lt,s.length/3-lt,0)}function Ut(){let lt=s.length/3,vt=0;pt(j,vt),vt+=j.length;for(let mt=0,Mt=G.length;mt<Mt;mt++){let st=G[mt];pt(st,vt),vt+=st.length}i.addGroup(lt,s.length/3-lt,1)}function pt(lt,vt){let mt=lt.length;for(;--mt>=0;){let Mt=mt,st=mt-1;st<0&&(st=lt.length-1);for(let Jt=0,kt=d+x*2;Jt<kt;Jt++){let ie=q*Jt,ee=q*(Jt+1),_t=vt+Mt+ie,B=vt+st+ie,St=vt+st+ee,Vt=vt+Mt+ee;Bt(_t,B,St,Vt)}}}function Dt(lt,vt,mt){l.push(lt),l.push(vt),l.push(mt)}function de(lt,vt,mt){qt(lt),qt(vt),qt(mt);let Mt=s.length/3,st=M.generateTopUV(i,s,Mt-3,Mt-2,Mt-1);Kt(st[0]),Kt(st[1]),Kt(st[2])}function Bt(lt,vt,mt,Mt){qt(lt),qt(vt),qt(Mt),qt(vt),qt(mt),qt(Mt);let st=s.length/3,Jt=M.generateSideWallUV(i,s,st-6,st-3,st-2,st-1);Kt(Jt[0]),Kt(Jt[1]),Kt(Jt[3]),Kt(Jt[1]),Kt(Jt[2]),Kt(Jt[3])}function qt(lt){s.push(l[lt*3+0]),s.push(l[lt*3+1]),s.push(l[lt*3+2])}function Kt(lt){r.push(lt.x),r.push(lt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return vg(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Xc[s.type]().fromJSON(s)),new n(i,t.options)}},yg={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],d=t[s*3+1];return[new yt(r,a),new yt(o,l),new yt(c,d)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],d=t[i*3+1],g=t[i*3+2],f=t[s*3],m=t[s*3+1],_=t[s*3+2],S=t[r*3],x=t[r*3+1],p=t[r*3+2];return Math.abs(o-d)<Math.abs(a-c)?[new yt(a,1-l),new yt(c,1-g),new yt(f,1-_),new yt(S,1-p)]:[new yt(o,1-l),new yt(d,1-g),new yt(m,1-_),new yt(x,1-p)]}};function vg(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Wr=class n extends dn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,d=l+1,g=t/o,f=e/l,m=[],_=[],S=[],x=[];for(let p=0;p<d;p++){let M=p*f-a;for(let C=0;C<c;C++){let T=C*g-r;_.push(T,-M,0),S.push(0,0,1),x.push(C/o),x.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){let C=M+c*p,T=M+c*(p+1),I=M+1+c*(p+1),P=M+1+c*p;m.push(C,T,P),m.push(T,I,P)}this.setIndex(m),this.setAttribute("position",new Oe(_,3)),this.setAttribute("normal",new Oe(S,3)),this.setAttribute("uv",new Oe(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Xr=class n extends dn{constructor(t=new as([new yt(0,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let d=0;d<t.length;d++)c(t[d]),this.addGroup(o,l,d),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new Oe(s,3)),this.setAttribute("normal",new Oe(r,3)),this.setAttribute("uv",new Oe(a,2));function c(d){let g=s.length/3,f=d.extractPoints(e),m=f.shape,_=f.holes;Kn.isClockWise(m)===!1&&(m=m.reverse());for(let x=0,p=_.length;x<p;x++){let M=_[x];Kn.isClockWise(M)===!0&&(_[x]=M.reverse())}let S=Kn.triangulateShape(m,_);for(let x=0,p=_.length;x<p;x++){let M=_[x];m=m.concat(M)}for(let x=0,p=m.length;x<p;x++){let M=m[x];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let x=0,p=S.length;x<p;x++){let M=S[x],C=M[0]+g,T=M[1]+g,I=M[2]+g;i.push(C,T,I),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Sg(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];i.push(a)}return new n(i,t.curveSegments)}};function Sg(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}function fs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(fd(s))s.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(fd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function sn(n){let t={};for(let e=0;e<n.length;e++){let i=fs(n[e]);for(let s in i)t[s]=i[s]}return t}function fd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Mg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ph(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var ff={clone:fs,merge:sn},bg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Eg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ei=class extends _i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bg,this.fragmentShader=Eg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fs(t.uniforms),this.uniformsGroups=Mg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new ce().setHex(s.value);break;case"v2":this.uniforms[i].value=new yt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new X().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Pe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ne().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ee().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Do=class extends ei{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},qr=class extends _i{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ol,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Oo=class extends _i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Uo=class extends _i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ls(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function ro(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Bi=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fo=class extends Bi{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hc,endingEnd:Hc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case $c:r=t,o=2*e-i;break;case Wc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case $c:a=t,l=2*i-e;break;case Wc:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,d=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=this._offsetPrev,g=this._offsetNext,f=this._weightPrev,m=this._weightNext,_=(i-e)/(s-e),S=_*_,x=S*_,p=-f*x+2*f*S-f*_,M=(1+f)*x+(-1.5-2*f)*S+(-.5+f)*_+1,C=(-1-m)*x+(1.5+m)*S+.5*_,T=m*x-m*S;for(let I=0;I!==o;++I)r[I]=p*a[d+I]+M*a[c+I]+C*a[l+I]+T*a[g+I];return r}},Bo=class extends Bi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=(i-e)/(s-e),g=1-d;for(let f=0;f!==o;++f)r[f]=a[c+f]*g+a[l+f]*d;return r}},zo=class extends Bi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ko=class extends Bi{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=this.inTangents,g=this.outTangents;if(!d||!g){let _=(i-e)/(s-e),S=1-_;for(let x=0;x!==o;++x)r[x]=a[c+x]*S+a[l+x]*_;return r}let f=o*2,m=t-1;for(let _=0;_!==o;++_){let S=a[c+_],x=a[l+_],p=m*f+_*2,M=g[p],C=g[p+1],T=t*f+_*2,I=d[T],P=d[T+1],y=Tg(i,e,M,I,s);r[_]=pf(y,S,C,P,x)}return r}};function pf(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Ag(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Tg(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=pf(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Ag(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Cn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ls(e,this.TimeBufferType),this.values=Ls(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ls(t.times,Array),values:Ls(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),ro(t.settings)&&(i.settings={inTangents:Ls(t.settings.inTangents,Array),outTangents:Ls(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Bo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ko(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Mr:e=this.InterpolantFactoryMethodDiscrete;break;case vo:e=this.InterpolantFactoryMethodLinear;break;case lo:e=this.InterpolantFactoryMethodSmooth;break;case Gc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Zt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Mr;case this.InterpolantFactoryMethodLinear:return vo;case this.InterpolantFactoryMethodSmooth:return lo;case this.InterpolantFactoryMethodBezier:return Gc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;ro(this.settings)&&(pd(this.settings.inTangents,t),pd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;ro(this.settings)&&(md(this.settings.inTangents,t),md(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Qt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Qt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&mm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Qt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===lo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],d=t[o+1];if(c!==d&&(o!==1||c!==t[0]))if(s)l=!0;else{let g=o*i,f=g-i,m=g+i;for(let _=0;_!==i;++_){let S=e[g+_];if(S!==e[f+_]||S!==e[m+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let g=o*i,f=a*i;for(let m=0;m!==i;++m)e[f+m]=e[g+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,ro(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function pd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function md(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=vo;var zi=class extends Cn{constructor(t,e,i){super(t,e,i)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Mr;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Vo=class extends Cn{constructor(t,e,i,s){super(t,e,i,s)}};Vo.prototype.ValueTypeName="color";var Go=class extends Cn{constructor(t,e,i,s){super(t,e,i,s)}};Go.prototype.ValueTypeName="number";var Ho=class extends Bi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let d=c+o;c!==d;c+=4)Tn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Yr=class extends Cn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Ho(this.times,this.values,this.getValueSize(),t)}};Yr.prototype.ValueTypeName="quaternion";Yr.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends Cn{constructor(t,e,i){super(t,e,i)}};ki.prototype.ValueTypeName="string";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Mr;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var $o=class extends Cn{constructor(t,e,i,s){super(t,e,i,s)}};$o.prototype.ValueTypeName="vector";var Wo=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,g){return c.push(d,g),this},this.removeHandler=function(d){let g=c.indexOf(d);return g!==-1&&c.splice(g,2),this},this.getHandler=function(d){for(let g=0,f=c.length;g<f;g+=2){let m=c[g],_=c[g+1];if(m.global&&(m.lastIndex=0),m.test(d))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},mf=new Wo,Xo=class{constructor(t){this.manager=t!==void 0?t:mf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Xo.DEFAULT_MATERIAL_NAME="__DEFAULT";var jr=class extends Ge{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ce(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Zr=class extends jr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ce(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Vc=new Ee,gd=new X,xd=new X,qo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.mapType=_n,this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ui,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;gd.setFromMatrixPosition(t.matrixWorld),e.position.copy(gd),xd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Vc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Vc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Bs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Vc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ao=new X,oo=new Tn,Zn=new X,Jr=class extends Ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ao,oo,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ao,oo,Zn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(ao,oo,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ao,oo,Zn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Di=new X,_d=new yt,yd=new yt,hn=class extends Jr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ks*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Os*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ks*2*Math.atan(Math.tan(Os*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Di.x,Di.y).multiplyScalar(-t/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Di.x,Di.y).multiplyScalar(-t/Di.z)}getViewSize(t,e){return this.getViewBounds(t,_d,yd),e.subVectors(yd,_d)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Os*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Kr=class extends Jr{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Zc=class extends qo{constructor(){super(new Kr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qr=class extends jr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.target=new Ge,this.shadow=new Zc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ns=-90,Ds=1,Ys=class extends Ge{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hn(Ns,Ds,t,e);s.layers=this.layers,this.add(s);let r=new hn(Ns,Ds,t,e);r.layers=this.layers,this.add(r);let a=new hn(Ns,Ds,t,e);a.layers=this.layers,this.add(a);let o=new hn(Ns,Ds,t,e);o.layers=this.layers,this.add(o);let l=new hn(Ns,Ds,t,e);l.layers=this.layers,this.add(l);let c=new hn(Ns,Ds,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ln)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Bs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,d]=this.children,g=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=S,t.setRenderTarget(i,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(g,f,m),t.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},Yo=class extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Lh="\\[\\]\\.:\\/",wg=new RegExp("["+Lh+"]","g"),Nh="[^"+Lh+"]",Rg="[^"+Lh.replace("\\.","")+"]",Cg=/((?:WC+[\/:])*)/.source.replace("WC",Nh),Ig=/(WCOD+)?/.source.replace("WCOD",Rg),Pg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nh),Lg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nh),Ng=new RegExp("^"+Cg+Ig+Pg+Lg+"$"),Dg=["material","materials","bones","map"],Jc=class{constructor(t,e,i){let s=i||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ce=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(wg,"")}static parseTrackName(t){let e=Ng.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Dg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===c){c=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Qt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=Jc;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $S=new Float32Array(1);var vd=new Ee,ta=class{constructor(t,e,i=0,s=1/0){this.ray=new Oi(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Gs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Qt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return vd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vd),this}intersectObject(t,e=!0,i=[]){return Kc(t,this,i,e),i.sort(Sd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Kc(t[s],this,i,e);return i.sort(Sd),i}};function Sd(n,t){return n.distance-t.distance}function Kc(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Kc(r[a],t,e,!0)}}var js=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=le(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(le(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var zh=class zh{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};zh.prototype.isMatrix2=!0;var Qc=zh;var ea=class extends Hn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Dh(n,t,e,i){let s=Og(i);switch(e){case yh:return n*t;case Sh:return n*t/s.components*s.byteLength;case nl:return n*t/s.components*s.byteLength;case $i:return n*t*2/s.components*s.byteLength;case il:return n*t*2/s.components*s.byteLength;case vh:return n*t*3/s.components*s.byteLength;case qn:return n*t*4/s.components*s.byteLength;case sl:return n*t*4/s.components*s.byteLength;case sa:case ra:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case aa:case oa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case al:case ll:return Math.max(n,16)*Math.max(t,8)/4;case rl:case ol:return Math.max(n,8)*Math.max(t,8)/2;case cl:case hl:case dl:case fl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ul:case la:case pl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ml:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case gl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case xl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case _l:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case yl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case vl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case bl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case El:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Al:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Tl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case wl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Rl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Cl:case Il:case Pl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ll:case Nl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ca:case Dl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Og(n){switch(n){case _n:case mh:return{byteLength:1,components:1};case Qs:case gh:case Xn:return{byteLength:2,components:1};case tl:case el:return{byteLength:2,components:4};case $n:case Qo:case Wn:return{byteLength:4,components:1};case xh:case _h:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Ff(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Fg(n){let t=new WeakMap;function e(o,l){let c=o.array,d=o.usage,g=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,d),o.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:g}}function i(o,l,c){let d=l.array,g=l.updateRanges;if(n.bindBuffer(c,o),g.length===0)n.bufferSubData(c,0,d);else{g.sort((m,_)=>m.start-_.start);let f=0;for(let m=1;m<g.length;m++){let _=g[f],S=g[m];S.start<=_.start+_.count+1?_.count=Math.max(_.count,S.start+S.count-_.start):(++f,g[f]=S)}g.length=f+1;for(let m=0,_=g.length;m<_;m++){let S=g[m];n.bufferSubData(c,S.start*d.BYTES_PER_ELEMENT,d,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=t.get(o);(!d||d.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Bg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zg=`#ifdef USE_ALPHAHASH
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
#endif`,kg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$g=`#ifdef USE_AOMAP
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
#endif`,Wg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xg=`#ifdef USE_BATCHING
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
#endif`,qg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jg=`#ifdef USE_IRIDESCENCE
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
#endif`,Kg=`#ifdef USE_BUMPMAP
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
#endif`,Qg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,i0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,s0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,r0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,a0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,o0=`#define PI 3.141592653589793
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
} // validated`,l0=`vec3 transformedNormal = objectNormal;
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
#endif`,c0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,h0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,u0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,d0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,f0="gl_FragColor = linearToOutputTexel( gl_FragColor );",p0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,m0=`#ifdef USE_ENVMAP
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
#endif`,g0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,x0=`#ifdef USE_ENVMAP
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
#endif`,_0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,y0=`#ifdef USE_ENVMAP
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
#endif`,v0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,S0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,M0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,b0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,E0=`#ifdef USE_GRADIENTMAP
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
}`,A0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,T0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,w0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,R0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,C0=`#ifdef USE_ENVMAP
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
#endif`,I0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,P0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,L0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,N0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,D0=`PhysicalMaterial material;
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
#endif`,O0=`uniform sampler2D dfgLUT;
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
}`,U0=`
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
#endif`,F0=`#if defined( RE_IndirectDiffuse )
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
#endif`,B0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,z0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,k0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,V0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,W0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,X0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,q0=`#if defined( USE_POINTS_UV )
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
#endif`,Y0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,j0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Z0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,J0=`#if defined( USE_MORPHCOLORS )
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
#endif`,K0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q0=`#ifdef USE_MORPHTARGETS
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
#endif`,tx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ex=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ix=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ax=`#ifdef USE_NORMALMAP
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
#endif`,ox=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ux=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,px=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_x=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Mx=`float getShadowMask() {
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
}`,bx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ex=`#ifdef USE_SKINNING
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
#endif`,Ax=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tx=`#ifdef USE_SKINNING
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
#endif`,wx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ix=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Px=`#ifdef USE_TRANSMISSION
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
#endif`,Lx=`#ifdef USE_TRANSMISSION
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
#endif`,Nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ux=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bx=`uniform sampler2D t2D;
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
}`,zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kx=`uniform float backgroundBlurriness;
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
}`,Vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hx=`#include <common>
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
}`,$x=`#if DEPTH_PACKING == 3200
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
}`,Wx=`#define DISTANCE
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
}`,Xx=`#define DISTANCE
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
}`,qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jx=`uniform float scale;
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
}`,Zx=`uniform vec3 diffuse;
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
}`,Jx=`#include <common>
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
}`,Kx=`uniform vec3 diffuse;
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
}`,Qx=`#define LAMBERT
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
}`,t_=`#define LAMBERT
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
}`,e_=`#define MATCAP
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
}`,n_=`#define MATCAP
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
}`,i_=`#define NORMAL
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
}`,s_=`#define NORMAL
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
}`,r_=`#define PHONG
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
}`,a_=`#define PHONG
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
}`,o_=`#define STANDARD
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
}`,l_=`#define STANDARD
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
}`,c_=`#define TOON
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
}`,h_=`#define TOON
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
}`,u_=`uniform float size;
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
}`,d_=`uniform vec3 diffuse;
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
}`,f_=`#include <common>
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
}`,p_=`uniform vec3 color;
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
}`,m_=`uniform float rotation;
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
}`,g_=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:Bg,alphahash_pars_fragment:zg,alphamap_fragment:kg,alphamap_pars_fragment:Vg,alphatest_fragment:Gg,alphatest_pars_fragment:Hg,aomap_fragment:$g,aomap_pars_fragment:Wg,batching_pars_vertex:Xg,batching_vertex:qg,begin_vertex:Yg,beginnormal_vertex:jg,bsdfs:Zg,iridescence_fragment:Jg,bumpmap_pars_fragment:Kg,clipping_planes_fragment:Qg,clipping_planes_pars_fragment:t0,clipping_planes_pars_vertex:e0,clipping_planes_vertex:n0,color_fragment:i0,color_pars_fragment:s0,color_pars_vertex:r0,color_vertex:a0,common:o0,defaultnormal_vertex:l0,displacementmap_pars_vertex:c0,displacementmap_vertex:h0,emissivemap_fragment:u0,emissivemap_pars_fragment:d0,colorspace_fragment:f0,colorspace_pars_fragment:p0,envmap_fragment:m0,envmap_common_pars_fragment:g0,envmap_pars_fragment:x0,envmap_pars_vertex:_0,envmap_physical_pars_fragment:C0,envmap_vertex:y0,fog_vertex:v0,fog_pars_vertex:S0,fog_fragment:M0,fog_pars_fragment:b0,gradientmap_pars_fragment:E0,lightmap_pars_fragment:A0,lights_lambert_fragment:T0,lights_lambert_pars_fragment:w0,lights_pars_begin:R0,lights_toon_fragment:I0,lights_toon_pars_fragment:P0,lights_phong_fragment:L0,lights_phong_pars_fragment:N0,lights_physical_fragment:D0,lights_physical_pars_fragment:O0,lights_fragment_begin:U0,lights_fragment_maps:F0,lights_fragment_end:B0,lightprobes_pars_fragment:z0,logdepthbuf_fragment:k0,logdepthbuf_pars_fragment:V0,logdepthbuf_pars_vertex:G0,logdepthbuf_vertex:H0,map_fragment:$0,map_pars_fragment:W0,map_particle_fragment:X0,map_particle_pars_fragment:q0,metalnessmap_fragment:Y0,metalnessmap_pars_fragment:j0,morphinstance_vertex:Z0,morphcolor_vertex:J0,morphnormal_vertex:K0,morphtarget_pars_vertex:Q0,morphtarget_vertex:tx,normal_fragment_begin:ex,normal_fragment_maps:nx,normal_pars_fragment:ix,normal_pars_vertex:sx,normal_vertex:rx,normalmap_pars_fragment:ax,clearcoat_normal_fragment_begin:ox,clearcoat_normal_fragment_maps:lx,clearcoat_pars_fragment:cx,iridescence_pars_fragment:hx,opaque_fragment:ux,packing:dx,premultiplied_alpha_fragment:fx,project_vertex:px,dithering_fragment:mx,dithering_pars_fragment:gx,roughnessmap_fragment:xx,roughnessmap_pars_fragment:_x,shadowmap_pars_fragment:yx,shadowmap_pars_vertex:vx,shadowmap_vertex:Sx,shadowmask_pars_fragment:Mx,skinbase_vertex:bx,skinning_pars_vertex:Ex,skinning_vertex:Ax,skinnormal_vertex:Tx,specularmap_fragment:wx,specularmap_pars_fragment:Rx,tonemapping_fragment:Cx,tonemapping_pars_fragment:Ix,transmission_fragment:Px,transmission_pars_fragment:Lx,uv_pars_fragment:Nx,uv_pars_vertex:Dx,uv_vertex:Ox,worldpos_vertex:Ux,background_vert:Fx,background_frag:Bx,backgroundCube_vert:zx,backgroundCube_frag:kx,cube_vert:Vx,cube_frag:Gx,depth_vert:Hx,depth_frag:$x,distance_vert:Wx,distance_frag:Xx,equirect_vert:qx,equirect_frag:Yx,linedashed_vert:jx,linedashed_frag:Zx,meshbasic_vert:Jx,meshbasic_frag:Kx,meshlambert_vert:Qx,meshlambert_frag:t_,meshmatcap_vert:e_,meshmatcap_frag:n_,meshnormal_vert:i_,meshnormal_frag:s_,meshphong_vert:r_,meshphong_frag:a_,meshphysical_vert:o_,meshphysical_frag:l_,meshtoon_vert:c_,meshtoon_frag:h_,points_vert:u_,points_frag:d_,shadow_vert:f_,shadow_frag:p_,sprite_vert:m_,sprite_frag:g_},Lt={common:{diffuse:{value:new ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new ce(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},si={basic:{uniforms:sn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:sn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new ce(0)},envMapIntensity:{value:1}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:sn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:sn([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:sn([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new ce(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:sn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:sn([Lt.points,Lt.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:sn([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:sn([Lt.common,Lt.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:sn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:sn([Lt.sprite,Lt.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distance:{uniforms:sn([Lt.common,Lt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distance_vert,fragmentShader:he.distance_frag},shadow:{uniforms:sn([Lt.lights,Lt.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};si.physical={uniforms:sn([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var Ul={r:0,b:0,g:0},x_=new Ee,Bf=new ne;Bf.set(-1,0,0,0,1,0,0,0,1);function __(n,t,e,i,s,r){let a=new ce(0),o=s===!0?0:1,l,c,d=null,g=0,f=null;function m(M){let C=M.isScene===!0?M.background:null;if(C&&C.isTexture){let T=M.backgroundBlurriness>0;C=t.get(C,T)}return C}function _(M){let C=!1,T=m(M);T===null?x(a,o):T&&T.isColor&&(x(T,1),C=!0);let I=n.xr.getEnvironmentBlendMode();I==="additive"?e.buffers.color.setClear(0,0,0,1,r):I==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||C)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(M,C){let T=m(C);T&&T.isCubeTexture?(c===void 0&&(c=new Nn(new Fi(1,1,1),new ei({name:"BackgroundCubeMaterial",uniforms:fs(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(I,P,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=T,c.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(x_.makeRotationFromEuler(C.backgroundRotation)).transpose(),T.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Bf),c.material.toneMapped=me.getTransfer(T.colorSpace)!==be,(d!==T||g!==T.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,d=T,g=T.version,f=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new Nn(new Wr(2,2),new ei({name:"BackgroundMaterial",uniforms:fs(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:Hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.toneMapped=me.getTransfer(T.colorSpace)!==be,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(d!==T||g!==T.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,d=T,g=T.version,f=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function x(M,C){M.getRGB(Ul,Ph(n)),e.buffers.color.setClear(Ul.r,Ul.g,Ul.b,C,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,C=1){a.set(M),o=C,x(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,x(a,o)},render:_,addToRenderList:S,dispose:p}}function y_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(G,$,Z,k,j){let et=!1,q=g(G,k,Z,$);r!==q&&(r=q,c(r.object)),et=m(G,k,Z,j),et&&_(G,k,Z,j),j!==null&&t.update(j,n.ELEMENT_ARRAY_BUFFER),(et||a)&&(a=!1,T(G,$,Z,k),j!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(j).buffer))}function l(){return n.createVertexArray()}function c(G){return n.bindVertexArray(G)}function d(G){return n.deleteVertexArray(G)}function g(G,$,Z,k){let j=k.wireframe===!0,et=i[$.id];et===void 0&&(et={},i[$.id]=et);let q=G.isInstancedMesh===!0?G.id:0,ft=et[q];ft===void 0&&(ft={},et[q]=ft);let nt=ft[Z.id];nt===void 0&&(nt={},ft[Z.id]=nt);let at=nt[j];return at===void 0&&(at=f(l()),nt[j]=at),at}function f(G){let $=[],Z=[],k=[];for(let j=0;j<e;j++)$[j]=0,Z[j]=0,k[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:$,enabledAttributes:Z,attributeDivisors:k,object:G,attributes:{},index:null}}function m(G,$,Z,k){let j=r.attributes,et=$.attributes,q=0,ft=Z.getAttributes();for(let nt in ft)if(ft[nt].location>=0){let ht=j[nt],It=et[nt];if(It===void 0&&(nt==="instanceMatrix"&&G.instanceMatrix&&(It=G.instanceMatrix),nt==="instanceColor"&&G.instanceColor&&(It=G.instanceColor)),ht===void 0||ht.attribute!==It||It&&ht.data!==It.data)return!0;q++}return r.attributesNum!==q||r.index!==k}function _(G,$,Z,k){let j={},et=$.attributes,q=0,ft=Z.getAttributes();for(let nt in ft)if(ft[nt].location>=0){let ht=et[nt];ht===void 0&&(nt==="instanceMatrix"&&G.instanceMatrix&&(ht=G.instanceMatrix),nt==="instanceColor"&&G.instanceColor&&(ht=G.instanceColor));let It={};It.attribute=ht,ht&&ht.data&&(It.data=ht.data),j[nt]=It,q++}r.attributes=j,r.attributesNum=q,r.index=k}function S(){let G=r.newAttributes;for(let $=0,Z=G.length;$<Z;$++)G[$]=0}function x(G){p(G,0)}function p(G,$){let Z=r.newAttributes,k=r.enabledAttributes,j=r.attributeDivisors;Z[G]=1,k[G]===0&&(n.enableVertexAttribArray(G),k[G]=1),j[G]!==$&&(n.vertexAttribDivisor(G,$),j[G]=$)}function M(){let G=r.newAttributes,$=r.enabledAttributes;for(let Z=0,k=$.length;Z<k;Z++)$[Z]!==G[Z]&&(n.disableVertexAttribArray(Z),$[Z]=0)}function C(G,$,Z,k,j,et,q){q===!0?n.vertexAttribIPointer(G,$,Z,j,et):n.vertexAttribPointer(G,$,Z,k,j,et)}function T(G,$,Z,k){S();let j=k.attributes,et=Z.getAttributes(),q=$.defaultAttributeValues;for(let ft in et){let nt=et[ft];if(nt.location>=0){let at=j[ft];if(at===void 0&&(ft==="instanceMatrix"&&G.instanceMatrix&&(at=G.instanceMatrix),ft==="instanceColor"&&G.instanceColor&&(at=G.instanceColor)),at!==void 0){let ht=at.normalized,It=at.itemSize,Ot=t.get(at);if(Ot===void 0)continue;let ot=Ot.buffer,bt=Ot.type,Rt=Ot.bytesPerElement,Ut=bt===n.INT||bt===n.UNSIGNED_INT||at.gpuType===Qo;if(at.isInterleavedBufferAttribute){let pt=at.data,Dt=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,de=at.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let Bt=0;Bt<nt.locationSize;Bt++)p(nt.location+Bt,pt.meshPerAttribute);G.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Bt=0;Bt<nt.locationSize;Bt++)x(nt.location+Bt);n.bindBuffer(n.ARRAY_BUFFER,ot);for(let Bt=0;Bt<nt.locationSize;Bt++)C(nt.location+Bt,It/nt.locationSize,bt,ht,Dt*Rt,(de+It/nt.locationSize*Bt)*Rt,Ut)}else{if(at.isInstancedBufferAttribute){for(let pt=0;pt<nt.locationSize;pt++)p(nt.location+pt,at.meshPerAttribute);G.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let pt=0;pt<nt.locationSize;pt++)x(nt.location+pt);n.bindBuffer(n.ARRAY_BUFFER,ot);for(let pt=0;pt<nt.locationSize;pt++)C(nt.location+pt,It/nt.locationSize,bt,ht,It*Rt,It/nt.locationSize*pt*Rt,Ut)}}else if(q!==void 0){let ht=q[ft];if(ht!==void 0)switch(ht.length){case 2:n.vertexAttrib2fv(nt.location,ht);break;case 3:n.vertexAttrib3fv(nt.location,ht);break;case 4:n.vertexAttrib4fv(nt.location,ht);break;default:n.vertexAttrib1fv(nt.location,ht)}}}}M()}function I(){z();for(let G in i){let $=i[G];for(let Z in $){let k=$[Z];for(let j in k){let et=k[j];for(let q in et)d(et[q].object),delete et[q];delete k[j]}}delete i[G]}}function P(G){if(i[G.id]===void 0)return;let $=i[G.id];for(let Z in $){let k=$[Z];for(let j in k){let et=k[j];for(let q in et)d(et[q].object),delete et[q];delete k[j]}}delete i[G.id]}function y(G){for(let $ in i){let Z=i[$];for(let k in Z){let j=Z[k];if(j[G.id]===void 0)continue;let et=j[G.id];for(let q in et)d(et[q].object),delete et[q];delete j[G.id]}}}function E(G){for(let $ in i){let Z=i[$],k=G.isInstancedMesh===!0?G.id:0,j=Z[k];if(j!==void 0){for(let et in j){let q=j[et];for(let ft in q)d(q[ft].object),delete q[ft];delete j[et]}delete Z[k],Object.keys(Z).length===0&&delete i[$]}}}function z(){N(),a=!0,r!==s&&(r=s,c(r.object))}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:z,resetDefaultState:N,dispose:I,releaseStatesOfGeometry:P,releaseStatesOfObject:E,releaseStatesOfProgram:y,initAttributes:S,enableAttribute:x,disableUnusedAttributes:M}}function v_(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,d){d!==0&&(n.drawArraysInstanced(i,l,c,d),e.update(c,i,d))}function o(l,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,d);let f=0;for(let m=0;m<d;m++)f+=c[m];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function S_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==qn&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let E=y===Xn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==_n&&y!==Wn&&!E&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",d=l(c);d!==c&&(Zt("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let g=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&g===!1;e.reversedDepthBuffer===!0&&g===!1&&Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&g===!0&&Zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),C=n.getParameter(n.MAX_VARYING_VECTORS),T=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=n.getParameter(n.MAX_SAMPLES),P=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:g,maxTextures:m,maxVertexTextures:_,maxTextureSize:S,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:M,maxVaryings:C,maxFragmentUniforms:T,maxSamples:I,samples:P}}function M_(n){let t=this,e=null,i=0,s=!1,r=!1,a=new cn,o=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(g,f){let m=g.length!==0||f||i!==0||s;return s=f,i=g.length,m},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,f){e=d(g,f,0)},this.setState=function(g,f,m){let _=g.clippingPlanes,S=g.clipIntersection,x=g.clipShadows,p=n.get(g);if(!s||_===null||_.length===0||r&&!x)r?d(null):c();else{let M=r?0:i,C=M*4,T=p.clippingState||null;l.value=T,T=d(_,f,C,m);for(let I=0;I!==C;++I)T[I]=e[I];p.clippingState=T,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function d(g,f,m,_){let S=g!==null?g.length:0,x=null;if(S!==0){if(x=l.value,_!==!0||x===null){let p=m+S*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(x===null||x.length<p)&&(x=new Float32Array(p));for(let C=0,T=m;C!==S;++C,T+=4)a.copy(g[C]).applyMatrix4(M,o),a.normal.toArray(x,T),x[T+3]=a.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,x}}var fa=class extends wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Lr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fi(5,5,5),r=new ei({name:"CubemapFromEquirect",uniforms:fs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:fn,blending:ls});r.uniforms.tEquirect.value=e;let a=new Nn(s,r),o=e.minFilter;return e.minFilter===vi&&(e.minFilter=un),new Ys(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},gf=256,b_=3,E_=20,zf=256,kf=16,A_=3,T_=new X,w_=new ce,Bl=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ys(1,10,null),this._boxMesh=new Nn(new Fi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=T_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),d=this._getSourceTarget(!0);e>0&&(d.texture.mipmapsAutoUpdate=!1);let g=l.autoClear,f=l.autoClearColor,m=l.autoClearDepth,_=l.autoClearStencil,S=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(t.background=l.getClearColor(w_));let x=new Ys(i,s,d);return x.position.copy(o),x.update(l,t),l.autoClear=g,l.autoClearColor=f,l.autoClearDepth=m,l.autoClearStencil=_,t.background=S,e>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_f(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(gf,Rh(t))}_fromTexture(t,e){t.mapping===hs||t.mapping===Ks?this._setSize(t.image.length===0?gf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=xf(t,!1,!1),i=Math.log2(t)-b_;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=xf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===hs||t.mapping===Ks?(this._cubemapMaterial===null&&(this._cubemapMaterial=yf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_f()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=R_(),this._integrationMaterial=C_());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/kf);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-A_)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(zf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=I_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function xf(n,t,e){return new fa(n,{minFilter:vi,generateMipmaps:t,type:Xn,colorSpace:br,depthBuffer:e})}function pa(n,t,e){return new ei({name:n,uniforms:t,vertexShader:he.cube_vert,fragmentShader:e,side:fn,blending:ls,depthTest:!1,depthWrite:!1})}function R_(){return pa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zf}u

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
	`)}function C_(){return pa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:kf}},`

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
	`)}function I_(){return pa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${E_}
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
	`)}function _f(){return pa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function yf(){return pa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function P_(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,m=!1){return f==null?null:m?a(f):r(f)}function r(f){if(f&&f.isTexture){let m=f.mapping;if(m===Zo||m===Jo)if(t.has(f)){let _=t.get(f).texture;return o(_,f.mapping)}else{let _=f.image;if(_&&_.height>0){let S=new fa(_.height);return S.fromEquirectangularTexture(n,f),t.set(f,S),f.addEventListener("dispose",c),o(S.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let m=f.mapping,_=m===Zo||m===Jo,S=m===hs||m===Ks;if(_||S){let x=e.get(f),p=x!==void 0?x.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return i===null&&(i=new Bl(n)),x=_?i.fromEquirectangular(f,x):i.fromCubemap(f,x),x.texture.pmremVersion=f.pmremVersion,e.set(f,x),x.texture;if(x!==void 0)return x.texture;{let M=f.image;return _&&M&&M.height>0||S&&M&&l(M)?(i===null&&(i=new Bl(n)),x=_?i.fromEquirectangular(f):i.fromCubemap(f),x.texture.pmremVersion=f.pmremVersion,e.set(f,x),f.addEventListener("dispose",d),x.texture):null}}}return f}function o(f,m){return m===Zo?f.mapping=hs:m===Jo&&(f.mapping=Ks),f}function l(f){let m=0,_=6;for(let S=0;S<_;S++)f[S]!==void 0&&m++;return m===_}function c(f){let m=f.target;m.removeEventListener("dispose",c);let _=t.get(m);_!==void 0&&(t.delete(m),_.dispose())}function d(f){let m=f.target;m.removeEventListener("dispose",d);let _=e.get(m);_!==void 0&&(e.delete(m),_.dispose())}function g(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:g}}function L_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&_r("WebGLRenderer: "+i+" extension not supported."),s}}}function N_(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let x in _.attributes)t.remove(_.attributes[x]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let S=r.get(_);S&&(t.remove(S),r.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),e.memory.geometries++),S}function d(_){let S=_.attributes;for(let x in S)t.update(S[x],n.ARRAY_BUFFER)}function g(_){let S=_.index,x=_.attributes.position,p=0;if(x===void 0)return;let M=S!==null?S.array.length:x.array.length/3-1,C=x.count>=65535?Cr:Rr,T=new C(Math.ceil(M/3)*6,1),I=T.array;if(S!==null){let y=S.array;p=S.version;for(let E=0,z=0;E<M;E+=3){let N=y[E+0],G=y[E+1],$=y[E+2];I[z++]=N,I[z++]=G,I[z++]=G,I[z++]=$,I[z++]=$,I[z++]=N}}else{p=x.version;for(let y=0,E=0;y<M;y+=3){let z=y+0,N=y+1,G=y+2;I[E++]=z,I[E++]=N,I[E++]=N,I[E++]=G,I[E++]=G,I[E++]=z}}T.version=p;let P=r.get(_);P&&t.remove(P),r.set(_,T)}function f(_){let S=r.get(_);if(S){let x=_.index;x!==null&&S.version<x.version&&g(_)}else g(_);return r.get(_)}function m(){for(let _ in s){let S=s[_].deref();S!==void 0&&l(S)}}return{get:c,update:d,getWireframeAttribute:f,dispose:m}}function D_(n,t,e){let i;function s(g){i=g}let r,a;function o(g){r=g.type,a=g.bytesPerElement}function l(g,f){n.drawElements(i,f,r,g*a),e.update(f,i,1)}function c(g,f,m){m!==0&&(n.drawElementsInstanced(i,f,r,g*a,m),e.update(f,i,m))}function d(g,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,g,0,m);let S=0;for(let x=0;x<m;x++)S+=f[x];e.update(S,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function O_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Qt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function U_(n,t,e){let i=new WeakMap,s=new Pe;function r(a,o,l){let c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,g=d!==void 0?d.length:0,f=i.get(o);if(f===void 0||f.count!==g){let z=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",z)};f!==void 0&&f.texture.dispose();let m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],C=0;m===!0&&(C=1),_===!0&&(C=2),S===!0&&(C=3);let T=o.attributes.position.count*C,I=1;T>t.maxTextureSize&&(I=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let P=new Float32Array(T*I*4*g),y=new Tr(P,T,I,g);y.type=Wn,y.needsUpdate=!0;let E=C*4;for(let N=0;N<g;N++){let G=x[N],$=p[N],Z=M[N],k=T*I*4*N;for(let j=0;j<G.count;j++){let et=j*E;m===!0&&(s.fromBufferAttribute(G,j),P[k+et+0]=s.x,P[k+et+1]=s.y,P[k+et+2]=s.z,P[k+et+3]=0),_===!0&&(s.fromBufferAttribute($,j),P[k+et+4]=s.x,P[k+et+5]=s.y,P[k+et+6]=s.z,P[k+et+7]=0),S===!0&&(s.fromBufferAttribute(Z,j),P[k+et+8]=s.x,P[k+et+9]=s.y,P[k+et+10]=s.z,P[k+et+11]=Z.itemSize===4?s.w:1)}}f={count:g,texture:y,size:new yt(T,I)},i.set(o,f),o.addEventListener("dispose",z)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let m=0;for(let S=0;S<c.length;S++)m+=c[S];let _=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function F_(n,t,e,i,s){let r=new WeakMap;function a(c){let d=s.render.frame,g=c.geometry,f=t.get(c,g);if(r.get(f)!==d&&(t.update(f),r.set(f,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==d&&(m.update(),r.set(m,d))}return f}function o(){r=new WeakMap}function l(c){let d=c.target;d.removeEventListener("dispose",l),i.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:a,dispose:o}}var B_={[oh]:"LINEAR_TONE_MAPPING",[lh]:"REINHARD_TONE_MAPPING",[ch]:"CINEON_TONE_MAPPING",[hh]:"ACES_FILMIC_TONE_MAPPING",[dh]:"AGX_TONE_MAPPING",[fh]:"NEUTRAL_TONE_MAPPING",[uh]:"CUSTOM_TONE_MAPPING"};function z_(n,t,e,i,s,r){let a=new wn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,d=new dn;d.setAttribute("position",new Oe([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Oe([0,2,0,0,2,0],2));let g=new Do({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Nn(d,g),m=new Kr(-1,1,1,-1,0,1),_=null,S=null,x=!1,p,M=null,C=[],T=!1;this.setSize=function(I,P){a.setSize(I,P),o!==null&&o.setSize(I,P),l!==null&&l.setSize(I,P);for(let y=0;y<C.length;y++){let E=C[y];E.setSize&&E.setSize(I,P)}},this.setEffects=function(I){C=I,T=C.length>0&&C[0].isRenderPass===!0;let P=a.width,y=a.height;C.length>0&&o===null&&(o=new wn(P,y,{type:Xn,depthBuffer:!1,stencilBuffer:!1}),l=new wn(P,y,{type:Xn,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&C.some(z=>z.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new yi(P,y),r===!0&&(c.format=Si,c.type=us)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let z=0;z<C.length;z++){let N=C[z];N.setSize&&N.setSize(P,y),E&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(I,P){if(x||I.toneMapping===ni&&C.length===0)return!1;if(M=P,P!==null){let y=P.width,E=P.height;(a.width!==y||a.height!==E)&&this.setSize(y,E)}return T===!1&&I.setRenderTarget(a),p=I.toneMapping,I.toneMapping=ni,!0},this.hasRenderPass=function(){return T},this.end=function(I,P){I.toneMapping=p,x=!0;let y=a,E=o;for(let z=0;z<C.length;z++){let N=C[z];N.enabled!==!1&&(N.render(I,E,y,P),N.needsSwap!==!1&&(y=E,E=E===o?l:o))}if(_!==I.outputColorSpace||S!==I.toneMapping){_=I.outputColorSpace,S=I.toneMapping,g.defines={},me.getTransfer(_)===be&&(g.defines.SRGB_TRANSFER="");let z=B_[S];z&&(g.defines[z]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=y.texture,I.setRenderTarget(M),I.render(f,m),M=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),d.dispose(),g.dispose()}}var Vf=new xn,Gf=new yi(1,1),Hf=new Nr(1),$f=new Tr,Wf=new bo,Xf=new Lr,vf=[],Sf=[],Mf=new Float32Array(16),bf=new Float32Array(9),Ef=new Float32Array(4);function er(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=vf[s];if(r===void 0&&(r=new Float32Array(s),vf[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function He(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function $e(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function kl(n,t){let e=Sf[t];e===void 0&&(e=new Int32Array(t),Sf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function k_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function V_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2fv(this.addr,t),$e(e,t)}}function G_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;n.uniform3fv(this.addr,t),$e(e,t)}}function H_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4fv(this.addr,t),$e(e,t)}}function $_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(He(e,i))return;Ef.set(i),n.uniformMatrix2fv(this.addr,!1,Ef),$e(e,i)}}function W_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(He(e,i))return;bf.set(i),n.uniformMatrix3fv(this.addr,!1,bf),$e(e,i)}}function X_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(He(e,i))return;Mf.set(i),n.uniformMatrix4fv(this.addr,!1,Mf),$e(e,i)}}function q_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Y_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2iv(this.addr,t),$e(e,t)}}function j_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;n.uniform3iv(this.addr,t),$e(e,t)}}function Z_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4iv(this.addr,t),$e(e,t)}}function J_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function K_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2uiv(this.addr,t),$e(e,t)}}function Q_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;n.uniform3uiv(this.addr,t),$e(e,t)}}function ty(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4uiv(this.addr,t),$e(e,t)}}function Vl(n){return n.version===0&&(n.compareFunction=Eh,n.needsUpdate=!0),n}function ey(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Vl(Gf):r=Vf,e.setTexture2D(t||r,s)}function ny(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Wf,s)}function iy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Vl(Hf):r=Xf,e.setTextureCube(t||r,s)}function sy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||$f,s)}function ry(n){switch(n){case 5126:return k_;case 35664:return V_;case 35665:return G_;case 35666:return H_;case 35674:return $_;case 35675:return W_;case 35676:return X_;case 5124:case 35670:return q_;case 35667:case 35671:return Y_;case 35668:case 35672:return j_;case 35669:case 35673:return Z_;case 5125:return J_;case 36294:return K_;case 36295:return Q_;case 36296:return ty;case 35678:case 36198:case 36298:case 36306:case 35682:return ey;case 35679:case 36299:case 36307:return ny;case 35680:case 36300:case 36308:case 36293:return iy;case 36289:case 36303:case 36311:case 36292:return sy}}function ay(n,t){n.uniform1fv(this.addr,t)}function oy(n,t){let e=er(t,this.size,2);n.uniform2fv(this.addr,e)}function ly(n,t){let e=er(t,this.size,3);n.uniform3fv(this.addr,e)}function cy(n,t){let e=er(t,this.size,4);n.uniform4fv(this.addr,e)}function hy(n,t){let e=er(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function uy(n,t){let e=er(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function dy(n,t){let e=er(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function fy(n,t){n.uniform1iv(this.addr,t)}function py(n,t){n.uniform2iv(this.addr,t)}function my(n,t){n.uniform3iv(this.addr,t)}function gy(n,t){n.uniform4iv(this.addr,t)}function xy(n,t){n.uniform1uiv(this.addr,t)}function _y(n,t){n.uniform2uiv(this.addr,t)}function yy(n,t){n.uniform3uiv(this.addr,t)}function vy(n,t){n.uniform4uiv(this.addr,t)}function Sy(n,t,e){let i=this.cache,s=t.length,r=kl(e,s);He(i,r)||(n.uniform1iv(this.addr,r),$e(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Vl(Gf):a=Vf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function My(n,t,e){let i=this.cache,s=t.length,r=kl(e,s);He(i,r)||(n.uniform1iv(this.addr,r),$e(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Wf,r[a])}function by(n,t,e){let i=this.cache,s=t.length,r=kl(e,s);He(i,r)||(n.uniform1iv(this.addr,r),$e(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Vl(Hf):a=Xf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Ey(n,t,e){let i=this.cache,s=t.length,r=kl(e,s);He(i,r)||(n.uniform1iv(this.addr,r),$e(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||$f,r[a])}function Ay(n){switch(n){case 5126:return ay;case 35664:return oy;case 35665:return ly;case 35666:return cy;case 35674:return hy;case 35675:return uy;case 35676:return dy;case 5124:case 35670:return fy;case 35667:case 35671:return py;case 35668:case 35672:return my;case 35669:case 35673:return gy;case 5125:return xy;case 36294:return _y;case 36295:return yy;case 36296:return vy;case 35678:case 36198:case 36298:case 36306:case 35682:return Sy;case 35679:case 36299:case 36307:return My;case 35680:case 36300:case 36308:case 36293:return by;case 36289:case 36303:case 36311:case 36292:return Ey}}var Gh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=ry(e.type)}},Hh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ay(e.type)}},$h=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},kh=/(\w+)(\])?(\[|\.)?/g;function Af(n,t){n.seq.push(t),n.map[t.id]=t}function Ty(n,t,e){let i=n.name,s=i.length;for(kh.lastIndex=0;;){let r=kh.exec(i),a=kh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Af(e,c===void 0?new Gh(o,n,t):new Hh(o,n,t));break}else{let g=e.map[o];g===void 0&&(g=new $h(o),Af(e,g)),e=g}}}var tr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Ty(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Tf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var wy=37297,Ry=0;function Cy(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var wf=new ne;function Iy(n){me._getMatrix(wf,me.workingColorSpace,n);let t=`mat3( ${wf.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(n)){case Er:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Rf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Cy(n.getShaderSource(t),o)}else return r}function Py(n,t){let e=Iy(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ly={[oh]:"Linear",[lh]:"Reinhard",[ch]:"Cineon",[hh]:"ACESFilmic",[dh]:"AgX",[fh]:"Neutral",[uh]:"Custom"};function Ny(n,t){let e=Ly[t];return e===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Fl=new X;function Dy(){me.getLuminanceCoefficients(Fl);let n=Fl.x.toFixed(4),t=Fl.y.toFixed(4),e=Fl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Oy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(da).join(`
`)}function Uy(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Fy(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function da(n){return n!==""}function Cf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function If(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var By=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wh(n){return n.replace(By,zy)}function zy(n,t){let e=he[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Wh(e)}var ky=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pf(n){return n.replace(ky,Vy)}function Vy(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lf(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Gy={[na]:"SHADOWMAP_TYPE_PCF",[Zs]:"SHADOWMAP_TYPE_VSM"};function Hy(n){return Gy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $y={[Ks]:"ENVMAP_MODE_REFRACTION"};function Wy(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":$y[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Xy={[ah]:"ENVMAP_BLENDING_MULTIPLY",[Hd]:"ENVMAP_BLENDING_MIX",[$d]:"ENVMAP_BLENDING_ADD"};function qy(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Xy[n.combine]||"ENVMAP_BLENDING_NONE"}function Yy(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Hy(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=Wy(e),g=qy(e),f=Oy(e),m=Uy(r),_=s.createProgram(),S,x,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(da).join(`
`),S.length>0&&(S+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(da).join(`
`),x.length>0&&(x+=`
`)):(S=[Lf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(da).join(`
`),x=[Lf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+g:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ni?"#define TONE_MAPPING":"",e.toneMapping!==ni?he.tonemapping_pars_fragment:"",e.toneMapping!==ni?Ny("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,Py("linearToOutputTexel",e.outputColorSpace),Dy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(da).join(`
`)),a=Wh(a),a=Cf(a,e),a=If(a,e),o=Wh(o),o=Cf(o,e),o=If(o,e),a=Pf(a),o=Pf(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,S=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,x=["#define varying in",e.glslVersion===Ah?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ah?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let M=p+S+a,C=p+x+o,T=Tf(s,s.VERTEX_SHADER,M),I=Tf(s,s.FRAGMENT_SHADER,C);s.attachShader(_,T),s.attachShader(_,I),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function P(N){if(n.debug.checkShaderErrors){let G=s.getProgramInfoLog(_)||"",$=s.getShaderInfoLog(T)||"",Z=s.getShaderInfoLog(I)||"",k=G.trim(),j=$.trim(),et=Z.trim(),q=!0,ft=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,T,I);else{let nt=Rf(s,T,"vertex"),at=Rf(s,I,"fragment");Qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+k+`
`+nt+`
`+at)}else k!==""?Zt("WebGLProgram: Program Info Log:",k):(j===""||et==="")&&(ft=!1);ft&&(N.diagnostics={runnable:q,programLog:k,vertexShader:{log:j,prefix:S},fragmentShader:{log:et,prefix:x}})}s.deleteShader(T),s.deleteShader(I),y=new tr(s,_),E=Fy(s,_)}let y;this.getUniforms=function(){return y===void 0&&P(this),y};let E;this.getAttributes=function(){return E===void 0&&P(this),E};let z=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=s.getProgramParameter(_,wy)),z},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ry++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=I,this}var jy=0,Xh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new qh(t),e.set(t,i)),i}},qh=class{constructor(t){this.id=jy++,this.code=t,this.usedTimes=0}};function Zy(n){return n===$i||n===la||n===ca}function Jy(n,t,e,i,s,r){let a=new Gs,o=new Xh,l=new Set,c=[],d=new Map,g=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(y){return l.add(y),y===0?"uv":`uv${y}`}function _(y,E,z,N,G,$){let Z=N.fog,k=G.geometry,j=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?N.environment:null,et=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,q=t.get(y.envMap||j,et),ft=f[y.type],nt=i.precision;y.precision!==null&&(nt=i.getMaxPrecision(y.precision),nt!==y.precision&&Zt("WebGLProgram.getParameters:",y.precision,"not supported, using",nt,"instead."));let at=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ht=at!==void 0?at.length:0,It=0;k.morphAttributes.position!==void 0&&(It=1),k.morphAttributes.normal!==void 0&&(It=2),k.morphAttributes.color!==void 0&&(It=3);let Ot,ot,bt,Rt;if(ft){let ut=si[ft];Ot=ut.vertexShader,ot=ut.fragmentShader}else{Ot=y.vertexShader,ot=y.fragmentShader;let ut=o.getVertexShaderStage(y),Gt=o.getFragmentShaderStage(y);o.update(y,ut,Gt),bt=ut.id,Rt=Gt.id}let Ut=n.getRenderTarget(),pt=n.state.buffers.depth.getReversed(),Dt=G.isInstancedMesh===!0,de=G.isBatchedMesh===!0,Bt=!!y.map,qt=!!y.matcap,Kt=!!q,lt=Kt&&q.isPMREMTexture===!0,vt=!!y.aoMap,mt=!!y.lightMap,Mt=!!y.bumpMap&&y.wireframe===!1,st=!!y.normalMap,Jt=!!y.displacementMap,kt=!!y.emissiveMap,ie=!!y.metalnessMap,ee=!!y.roughnessMap,_t=y.anisotropy>0,B=y.clearcoat>0,St=y.diffuseRoughness>0,Vt=y.dispersion>0,se=y.retroreflectivity>0,xt=y.iridescence>0,Yt=y.sheen>0,Pt=y.transmission>0,U=_t&&!!y.anisotropyMap,u=B&&!!y.clearcoatMap,h=B&&!!y.clearcoatNormalMap,v=B&&!!y.clearcoatRoughnessMap,w=St&&!!y.diffuseRoughnessMap,b=xt&&!!y.iridescenceMap,O=xt&&!!y.iridescenceThicknessMap,F=Yt&&!!y.sheenColorMap,D=Yt&&!!y.sheenRoughnessMap,L=!!y.specularMap,K=!!y.specularColorMap,A=!!y.specularIntensityMap,V=Pt&&!!y.transmissionMap,H=Pt&&!!y.thicknessMap,it=!!y.gradientMap,tt=!!y.alphaMap,ct=y.alphaTest>0,gt=!!y.alphaHash,zt=!!y.extensions,dt=ni;y.toneMapped&&(Ut===null||Ut.isXRRenderTarget===!0)&&(dt=n.toneMapping);let Et=lt?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,Ft={shaderID:ft,shaderType:y.type,shaderName:y.name,vertexShader:Ot,fragmentShader:ot,defines:y.defines,customVertexShaderID:bt,customFragmentShaderID:Rt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:nt,batching:de,batchingColor:de&&G._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&G.instanceColor!==null,instancingMorph:Dt&&G.morphTexture!==null,outputColorSpace:Ut===null?n.outputColorSpace:Ut.isXRRenderTarget===!0?Ut.texture.colorSpace:me.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Bt,matcap:qt,envMap:Kt,envMapMode:Kt&&q.mapping,envMapPMREM:lt,envMapMaxLod:lt?Et.length-1:null,envMapSize:lt?Et[0].width:null,aoMap:vt,lightMap:mt,bumpMap:Mt,normalMap:st,displacementMap:Jt,emissiveMap:kt,normalMapObjectSpace:st&&y.normalMapType===qd,normalMapTangentSpace:st&&y.normalMapType===Ol,packedNormalMap:st&&y.normalMapType===Ol&&Zy(y.normalMap.format),metalnessMap:ie,roughnessMap:ee,anisotropy:_t,anisotropyMap:U,clearcoat:B,clearcoatMap:u,clearcoatNormalMap:h,clearcoatRoughnessMap:v,diffuseRoughness:St,diffuseRoughnessMap:w,dispersion:Vt,retroreflection:se,iridescence:xt,iridescenceMap:b,iridescenceThicknessMap:O,sheen:Yt,sheenColorMap:F,sheenRoughnessMap:D,specularMap:L,specularColorMap:K,specularIntensityMap:A,transmission:Pt,transmissionMap:V,thicknessMap:H,gradientMap:it,opaque:y.transparent===!1&&y.blending===Js&&y.alphaToCoverage===!1,alphaMap:tt,alphaTest:ct,alphaHash:gt,combine:y.combine,mapUv:Bt&&m(y.map.channel),aoMapUv:vt&&m(y.aoMap.channel),lightMapUv:mt&&m(y.lightMap.channel),bumpMapUv:Mt&&m(y.bumpMap.channel),normalMapUv:st&&m(y.normalMap.channel),displacementMapUv:Jt&&m(y.displacementMap.channel),emissiveMapUv:kt&&m(y.emissiveMap.channel),metalnessMapUv:ie&&m(y.metalnessMap.channel),roughnessMapUv:ee&&m(y.roughnessMap.channel),anisotropyMapUv:U&&m(y.anisotropyMap.channel),clearcoatMapUv:u&&m(y.clearcoatMap.channel),clearcoatNormalMapUv:h&&m(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:v&&m(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:w&&m(y.diffuseRoughnessMap.channel),iridescenceMapUv:b&&m(y.iridescenceMap.channel),iridescenceThicknessMapUv:O&&m(y.iridescenceThicknessMap.channel),sheenColorMapUv:F&&m(y.sheenColorMap.channel),sheenRoughnessMapUv:D&&m(y.sheenRoughnessMap.channel),specularMapUv:L&&m(y.specularMap.channel),specularColorMapUv:K&&m(y.specularColorMap.channel),specularIntensityMapUv:A&&m(y.specularIntensityMap.channel),transmissionMapUv:V&&m(y.transmissionMap.channel),thicknessMapUv:H&&m(y.thicknessMap.channel),alphaMapUv:tt&&m(y.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(st||_t),vertexNormals:!!k.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!k.attributes.uv&&(Bt||tt),fog:!!Z,useFog:y.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||k.attributes.normal===void 0&&st===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:pt,skinning:G.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:It,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:$.filter(ut=>ut.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&z.length>0,shadowMapType:n.shadowMap.type,toneMapping:dt,decodeVideoTexture:Bt&&y.map.isVideoTexture===!0&&me.getTransfer(y.map.colorSpace)===be,decodeVideoTextureEmissive:kt&&y.emissiveMap.isVideoTexture===!0&&me.getTransfer(y.emissiveMap.colorSpace)===be,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Dn,flipSided:y.side===fn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:zt&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&y.extensions.multiDraw===!0||de)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ft.vertexUv1s=l.has(1),Ft.vertexUv2s=l.has(2),Ft.vertexUv3s=l.has(3),l.clear(),Ft}function S(y){let E=[];if(y.shaderID?E.push(y.shaderID):(E.push(y.customVertexShaderID),E.push(y.customFragmentShaderID)),y.defines!==void 0)for(let z in y.defines)E.push(z),E.push(y.defines[z]);return y.isRawShaderMaterial===!1&&(x(E,y),p(E,y),E.push(n.outputColorSpace)),E.push(y.customProgramCacheKey),E.join()}function x(y,E){y.push(E.precision),y.push(E.outputColorSpace),y.push(E.envMapMode),y.push(E.envMapPMREM),y.push(E.envMapMaxLod),y.push(E.envMapSize),y.push(E.mapUv),y.push(E.alphaMapUv),y.push(E.lightMapUv),y.push(E.aoMapUv),y.push(E.bumpMapUv),y.push(E.normalMapUv),y.push(E.displacementMapUv),y.push(E.emissiveMapUv),y.push(E.metalnessMapUv),y.push(E.roughnessMapUv),y.push(E.anisotropyMapUv),y.push(E.clearcoatMapUv),y.push(E.clearcoatNormalMapUv),y.push(E.clearcoatRoughnessMapUv),y.push(E.diffuseRoughnessMapUv),y.push(E.iridescenceMapUv),y.push(E.iridescenceThicknessMapUv),y.push(E.sheenColorMapUv),y.push(E.sheenRoughnessMapUv),y.push(E.specularMapUv),y.push(E.specularColorMapUv),y.push(E.specularIntensityMapUv),y.push(E.transmissionMapUv),y.push(E.thicknessMapUv),y.push(E.combine),y.push(E.fogExp2),y.push(E.sizeAttenuation),y.push(E.morphTargetsCount),y.push(E.numSunLights),y.push(E.numDirLights),y.push(E.numPointLights),y.push(E.numSpotLights),y.push(E.numSpotLightMaps),y.push(E.numHemiLights),y.push(E.numRectAreaLights),y.push(E.numSunLightShadows),y.push(E.numDirLightShadows),y.push(E.numPointLightShadows),y.push(E.numSpotLightShadows),y.push(E.numSpotLightShadowsWithMaps),y.push(E.numLightProbes),y.push(E.numLightProbeGrids),y.push(E.shadowMapType),y.push(E.toneMapping),y.push(E.numClippingPlanes),y.push(E.numClipIntersection),y.push(E.depthPacking)}function p(y,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function M(y){let E=f[y.type],z;if(E){let N=si[E];z=ff.clone(N.uniforms)}else z=y.uniforms;return z}function C(y,E){let z=d.get(E);return z!==void 0?++z.usedTimes:(z=new Yy(n,E,y,s),c.push(z),d.set(E,z)),z}function T(y){if(--y.usedTimes===0){let E=c.indexOf(y);c[E]=c[c.length-1],c.pop(),d.delete(y.cacheKey),y.destroy()}}function I(y){o.remove(y)}function P(){o.dispose()}return{getParameters:_,getProgramCacheKey:S,getUniforms:M,acquireProgram:C,releaseProgram:T,releaseShaderCache:I,programs:c,dispose:P}}function Ky(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Qy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Nf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Df(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f){let m=0;return f.isInstancedMesh&&(m+=2),f.isSkinnedMesh&&(m+=1),m}function o(f,m,_,S,x,p){let M=n[t];return M===void 0?(M={id:f.id,object:f,geometry:m,material:_,materialVariant:a(f),groupOrder:S,renderOrder:f.renderOrder,z:x,group:p},n[t]=M):(M.id=f.id,M.object=f,M.geometry=m,M.material=_,M.materialVariant=a(f),M.groupOrder=S,M.renderOrder=f.renderOrder,M.z=x,M.group=p),t++,M}function l(f,m,_,S,x,p,M){M.reversedDepth===!0&&(x=-x);let C=o(f,m,_,S,x,p);_.transmission>0?i.push(C):_.transparent===!0?s.push(C):e.push(C)}function c(f,m,_,S,x,p){let M=o(f,m,_,S,x,p);_.transmission>0?i.unshift(M):_.transparent===!0?s.unshift(M):e.unshift(M)}function d(f,m){e.length>1&&e.sort(f||Qy),i.length>1&&i.sort(m||Nf),s.length>1&&s.sort(m||Nf)}function g(){for(let f=t,m=n.length;f<m;f++){let _=n[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:g,sort:d}}function tv(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Df,n.set(i,[a])):s>=r.length?(a=new Df,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function ev(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new X,color:new ce};break;case"SpotLight":e={position:new X,direction:new X,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new ce,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new ce,groundColor:new ce};break;case"RectAreaLight":e={color:new ce,position:new X,halfWidth:new X,halfHeight:new X};break}return n[t.id]=e,e}}}function nv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var iv=0;function sv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function rv(n){let t=new ev,e=nv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new X);let s=new X,r=new Ee,a=new Ee;function o(c){let d=0,g=0,f=0;for(let $=0;$<9;$++)i.probe[$].set(0,0,0);let m=0,_=0,S=0,x=0,p=0,M=0,C=0,T=0,I=0,P=0,y=0,E=0,z=0,N=0;c.sort(sv);for(let $=0,Z=c.length;$<Z;$++){let k=c[$],j=k.color,et=k.intensity,q=k.distance,ft=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===$i?ft=k.shadow.map.texture:ft=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)d+=j.r*et,g+=j.g*et,f+=j.b*et;else if(k.isLightProbe){for(let nt=0;nt<9;nt++)i.probe[nt].addScaledVector(k.sh.coefficients[nt],et);N++}else if(k.isSunLight){let nt=t.get(k);if(nt.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let at=k.shadow,ht=e.get(k);ht.shadowIntensity=at.intensity,ht.shadowBias=at.bias,ht.shadowNormalBias=at.normalBias,ht.shadowRadius=at.radius,ht.shadowMapSize.copy(at.mapSize).multiply(at.getFrameExtents()),i.sunShadow[_]=ht,i.sunShadowMap[_]=ft;let It=at.getViewportCount();for(let Ot=0;Ot<It;Ot++)i.sunShadowMatrix[S+Ot]=at.getMatrix(Ot),i.sunShadowCascade[S+Ot]=at._cascadeData[Ot];S+=It,_++}i.sun[m]=nt,m++}else if(k.isDirectionalLight){let nt=t.get(k);if(nt.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let at=k.shadow,ht=e.get(k);ht.shadowIntensity=at.intensity,ht.shadowBias=at.bias,ht.shadowNormalBias=at.normalBias,ht.shadowRadius=at.radius,ht.shadowMapSize=at.mapSize,i.directionalShadow[x]=ht,i.directionalShadowMap[x]=ft,i.directionalShadowMatrix[x]=k.shadow.matrix,I++}i.directional[x]=nt,x++}else if(k.isSpotLight){let nt=t.get(k);nt.position.setFromMatrixPosition(k.matrixWorld),nt.color.copy(j).multiplyScalar(et),nt.distance=q,nt.coneCos=Math.cos(k.angle),nt.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),nt.decay=k.decay,i.spot[M]=nt;let at=k.shadow;if(k.map&&(i.spotLightMap[E]=k.map,E++,at.updateMatrices(k),k.castShadow&&z++),i.spotLightMatrix[M]=at.matrix,k.castShadow){let ht=e.get(k);ht.shadowIntensity=at.intensity,ht.shadowBias=at.bias,ht.shadowNormalBias=at.normalBias,ht.shadowRadius=at.radius,ht.shadowMapSize=at.mapSize,i.spotShadow[M]=ht,i.spotShadowMap[M]=ft,y++}M++}else if(k.isRectAreaLight){let nt=t.get(k);nt.color.copy(j).multiplyScalar(et),nt.halfWidth.set(k.width*.5,0,0),nt.halfHeight.set(0,k.height*.5,0),i.rectArea[C]=nt,C++}else if(k.isPointLight){let nt=t.get(k);if(nt.color.copy(k.color).multiplyScalar(k.intensity),nt.distance=k.distance,nt.decay=k.decay,k.castShadow){let at=k.shadow,ht=e.get(k);ht.shadowIntensity=at.intensity,ht.shadowBias=at.bias,ht.shadowNormalBias=at.normalBias,ht.shadowRadius=at.radius,ht.shadowMapSize=at.mapSize,ht.shadowCameraNear=at.camera.near,ht.shadowCameraFar=at.camera.far,i.pointShadow[p]=ht,i.pointShadowMap[p]=ft,i.pointShadowMatrix[p]=k.shadow.matrix,P++}i.point[p]=nt,p++}else if(k.isHemisphereLight){let nt=t.get(k);nt.skyColor.copy(k.color).multiplyScalar(et),nt.groundColor.copy(k.groundColor).multiplyScalar(et),i.hemi[T]=nt,T++}}C>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Lt.LTC_FLOAT_1,i.rectAreaLTC2=Lt.LTC_FLOAT_2):(i.rectAreaLTC1=Lt.LTC_HALF_1,i.rectAreaLTC2=Lt.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=g,i.ambient[2]=f;let G=i.hash;(G.sunLength!==m||G.directionalLength!==x||G.pointLength!==p||G.spotLength!==M||G.rectAreaLength!==C||G.hemiLength!==T||G.numSunShadows!==_||G.numDirectionalShadows!==I||G.numPointShadows!==P||G.numSpotShadows!==y||G.numSpotMaps!==E||G.numLightProbes!==N)&&(i.sun.length=m,i.directional.length=x,i.spot.length=M,i.rectArea.length=C,i.point.length=p,i.hemi.length=T,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=I,i.directionalShadowMap.length=I,i.directionalShadowMatrix.length=I,i.pointShadow.length=P,i.pointShadowMap.length=P,i.pointShadowMatrix.length=P,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+E-z,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=z,i.numLightProbes=N,G.sunLength=m,G.directionalLength=x,G.pointLength=p,G.spotLength=M,G.rectAreaLength=C,G.hemiLength=T,G.numSunShadows=_,G.numDirectionalShadows=I,G.numPointShadows=P,G.numSpotShadows=y,G.numSpotMaps=E,G.numLightProbes=N,i.version=iv++)}function l(c,d){let g=0,f=0,m=0,_=0,S=0,x=0,p=d.matrixWorldInverse;for(let M=0,C=c.length;M<C;M++){let T=c[M];if(T.isSunLight){let I=i.sun[g];I.direction.setFromMatrixPosition(T.matrixWorld),I.direction.transformDirection(p),g++}else if(T.isDirectionalLight){let I=i.directional[f];I.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(p),f++}else if(T.isSpotLight){let I=i.spot[_];I.position.setFromMatrixPosition(T.matrixWorld),I.position.applyMatrix4(p),I.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(p),_++}else if(T.isRectAreaLight){let I=i.rectArea[S];I.position.setFromMatrixPosition(T.matrixWorld),I.position.applyMatrix4(p),a.identity(),r.copy(T.matrixWorld),r.premultiply(p),a.extractRotation(r),I.halfWidth.set(T.width*.5,0,0),I.halfHeight.set(0,T.height*.5,0),I.halfWidth.applyMatrix4(a),I.halfHeight.applyMatrix4(a),S++}else if(T.isPointLight){let I=i.point[m];I.position.setFromMatrixPosition(T.matrixWorld),I.position.applyMatrix4(p),m++}else if(T.isHemisphereLight){let I=i.hemi[x];I.direction.setFromMatrixPosition(T.matrixWorld),I.direction.transformDirection(p),x++}}}return{setup:o,setupView:l,state:i}}function Of(n){let t=new rv(n),e=[],i=[],s=[];function r(g){d.camera=g,e.length=0,i.length=0,s.length=0}function a(g){g.isLightProbeGrid?s.push(g):e.push(g)}function o(g){i.push(g)}function l(){t.setup(e),s.sort((g,f)=>g.priority-f.priority||g.id-f.id)}function c(g){t.setupView(e,g)}let d={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function av(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Of(n),t.set(s,[o])):r>=a.length?(o=new Of(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var ov=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lv=`uniform sampler2D shadow_pass;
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
}`,cv=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],hv=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],Uf=new Ee,ua=new X,Vh=new X;function uv(n,t,e){let i=new Ui,s=new yt,r=new yt,a=new Pe,o=new Oo,l=new Uo,c={},d=e.maxTextureSize,g={[Hi]:fn,[fn]:Hi,[Dn]:Dn},f=new ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:ov,fragmentShader:lv}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let _=new dn;_.setAttribute("position",new Qn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Nn(_,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=na;let p=this.type;this.render=function(P,y,E){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||P.length===0)return;this.type===Ed&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=na);let z=n.getRenderTarget(),N=n.getActiveCubeFace(),G=n.getActiveMipmapLevel(),$=n.state;$.setBlending(ls),$.buffers.depth.getReversed()===!0?$.buffers.color.setClear(0,0,0,0):$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);let Z=p!==this.type;Z&&y.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(j=>j.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,j=P.length;k<j;k++){let et=P[k],q=et.shadow;if(q===void 0){Zt("WebGLShadowMap:",et,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let ft=q.getFrameExtents();s.multiply(ft),r.copy(q.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/ft.x),s.x=r.x*ft.x,q.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/ft.y),s.y=r.y*ft.y,q.mapSize.y=r.y));let nt=n.state.buffers.depth.getReversed();if(q.camera._reversedDepth=nt,q.map===null||Z===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===Zs){if(et.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new wn(s.x,s.y,{format:$i,type:Xn,minFilter:un,magFilter:un,generateMipmaps:!1}),q.map.texture.name=et.name+".shadowMap",q.map.depthTexture=new yi(s.x,s.y,Wn),q.map.depthTexture.name=et.name+".shadowMapDepth",q.map.depthTexture.format=gi,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Ye,q.map.depthTexture.magFilter=Ye}else et.isPointLight?(q.map=new fa(s.x),q.map.depthTexture=new Nr(s.x,$n)):(q.map=new wn(s.x,s.y),q.map.depthTexture=new yi(s.x,s.y,$n)),q.map.depthTexture.name=et.name+".shadowMap",q.map.depthTexture.format=gi,this.type===na?(q.map.depthTexture.compareFunction=nt?bh:Mh,q.map.depthTexture.minFilter=un,q.map.depthTexture.magFilter=un):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Ye,q.map.depthTexture.magFilter=Ye);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let at=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();et.isPointLight!==!0&&q.updateMatrices(et,E);let ht=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:E.layers;for(let It=0;It<at;It++){let Ot=q.getCamera(It);if(et.isPointLight){let ot=q.camera,bt=q.matrix,Rt=et.distance||ot.far;Rt!==ot.far&&(ot.far=Rt,ot.updateProjectionMatrix()),ua.setFromMatrixPosition(et.matrixWorld),ot.position.copy(ua),Vh.copy(ot.position),Vh.add(cv[It]),ot.up.copy(hv[It]),ot.lookAt(Vh),ot.updateMatrixWorld(),bt.makeTranslation(-ua.x,-ua.y,-ua.z),Uf.multiplyMatrices(ot.projectionMatrix,ot.matrixWorldInverse),q._frustum.setFromProjectionMatrix(Uf,ot.coordinateSystem,ot.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)n.setRenderTarget(q.map,It),n.clear();else{It===0&&(n.setRenderTarget(q.map),n.clear());let ot=q.getViewport(It);a.set(r.x*ot.x,r.y*ot.y,r.x*ot.z,r.y*ot.w),$.viewport(a)}i=q.getFrustum(It),T(y,E,Ot,et,ht,this.type)}q.isPointLightShadow!==!0&&this.type===Zs&&M(q,E),q.needsUpdate=!1}p=this.type,x.needsUpdate=!1,n.setRenderTarget(z,N,G)};function M(P,y){let E=t.update(S);f.defines.VSM_SAMPLES!==P.blurSamples&&(f.defines.VSM_SAMPLES=P.blurSamples,m.defines.VSM_SAMPLES=P.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),P.mapPass===null?P.mapPass=new wn(s.x,s.y,{format:$i,type:Xn}):(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)&&P.mapPass.setSize(P.map.width,P.map.height),f.uniforms.shadow_pass.value=P.map.depthTexture,f.uniforms.resolution.value.set(P.map.width,P.map.height),f.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(y,null,E,f,S,null),m.uniforms.shadow_pass.value=P.mapPass.texture,m.uniforms.resolution.value.set(P.map.width,P.map.height),m.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(y,null,E,m,S,null)}function C(P,y,E,z){let N=null,G=E.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(G!==void 0)N=G;else if(N=E.isPointLight===!0?l:o,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let $=N.uuid,Z=y.uuid,k=c[$];k===void 0&&(k={},c[$]=k);let j=k[Z];j===void 0&&(j=N.clone(),k[Z]=j,y.addEventListener("dispose",I)),N=j}if(N.visible=y.visible,N.wireframe=y.wireframe,z===Zs?N.side=y.shadowSide!==null?y.shadowSide:y.side:N.side=y.shadowSide!==null?y.shadowSide:g[y.side],N.alphaMap=y.alphaMap,N.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,N.map=y.map,N.clipShadows=y.clipShadows,N.clippingPlanes=y.clippingPlanes,N.clipIntersection=y.clipIntersection,N.displacementMap=y.displacementMap,N.displacementScale=y.displacementScale,N.displacementBias=y.displacementBias,N.wireframeLinewidth=y.wireframeLinewidth,N.linewidth=y.linewidth,E.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let $=n.properties.get(N);$.light=E}return N}function T(P,y,E,z,N,G){if(P.visible===!1)return;if(P.layers.test(N)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&G===Zs)&&(!P.frustumCulled||P.intersectsFrustum(i))){P.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,P.matrixWorld);let k=t.update(P),j=P.material;if(Array.isArray(j)){let et=k.groups;for(let q=0,ft=et.length;q<ft;q++){let nt=et[q],at=j[nt.materialIndex];if(at&&at.visible){let ht=C(P,at,z,G);P.onBeforeShadow(n,P,y,E,k,ht,nt),n.renderBufferDirect(E,null,k,ht,P,nt),P.onAfterShadow(n,P,y,E,k,ht,nt)}}}else if(j.visible){let et=C(P,j,z,G);P.onBeforeShadow(n,P,y,E,k,et,null),n.renderBufferDirect(E,null,k,et,P,null),P.onAfterShadow(n,P,y,E,k,et,null)}}let Z=P.children;for(let k=0,j=Z.length;k<j;k++)T(Z[k],y,E,z,N,G)}function I(P){P.target.removeEventListener("dispose",I);for(let E in c){let z=c[E],N=P.target.uuid;N in z&&(z[N].dispose(),delete z[N])}}}function dv(n,t){function e(){let A=!1,V=new Pe,H=null,it=new Pe(0,0,0,0);return{setMask:function(tt){H!==tt&&!A&&(n.colorMask(tt,tt,tt,tt),H=tt)},setLocked:function(tt){A=tt},setClear:function(tt,ct,gt,zt,dt){dt===!0&&(tt*=zt,ct*=zt,gt*=zt),V.set(tt,ct,gt,zt),it.equals(V)===!1&&(n.clearColor(tt,ct,gt,zt),it.copy(V))},reset:function(){A=!1,H=null,it.set(-1,0,0,0)}}}function i(){let A=!1,V=!1,H=null,it=null,tt=null;return{setReversed:function(ct){if(V!==ct){let gt=t.get("EXT_clip_control");ct?gt.clipControlEXT(gt.LOWER_LEFT_EXT,gt.ZERO_TO_ONE_EXT):gt.clipControlEXT(gt.LOWER_LEFT_EXT,gt.NEGATIVE_ONE_TO_ONE_EXT),V=ct;let zt=tt;tt=null,this.setClear(zt)}},getReversed:function(){return V},setTest:function(ct){ct?pt(n.DEPTH_TEST):Dt(n.DEPTH_TEST)},setMask:function(ct){H!==ct&&!A&&(n.depthMask(ct),H=ct)},setFunc:function(ct){if(V&&(ct=rf[ct]),it!==ct){switch(ct){case ho:n.depthFunc(n.NEVER);break;case uo:n.depthFunc(n.ALWAYS);break;case fo:n.depthFunc(n.LESS);break;case Fs:n.depthFunc(n.LEQUAL);break;case po:n.depthFunc(n.EQUAL);break;case mo:n.depthFunc(n.GEQUAL);break;case go:n.depthFunc(n.GREATER);break;case xo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}it=ct}},setLocked:function(ct){A=ct},setClear:function(ct){tt!==ct&&(tt=ct,V&&(ct=1-ct),n.clearDepth(ct))},reset:function(){A=!1,H=null,it=null,tt=null,V=!1}}}function s(){let A=!1,V=null,H=null,it=null,tt=null,ct=null,gt=null,zt=null,dt=null;return{setTest:function(Et){A||(Et?pt(n.STENCIL_TEST):Dt(n.STENCIL_TEST))},setMask:function(Et){V!==Et&&!A&&(n.stencilMask(Et),V=Et)},setFunc:function(Et,Ft,ut){(H!==Et||it!==Ft||tt!==ut)&&(n.stencilFunc(Et,Ft,ut),H=Et,it=Ft,tt=ut)},setOp:function(Et,Ft,ut){(ct!==Et||gt!==Ft||zt!==ut)&&(n.stencilOp(Et,Ft,ut),ct=Et,gt=Ft,zt=ut)},setLocked:function(Et){A=Et},setClear:function(Et){dt!==Et&&(n.clearStencil(Et),dt=Et)},reset:function(){A=!1,V=null,H=null,it=null,tt=null,ct=null,gt=null,zt=null,dt=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,d={},g={},f={},m=new WeakMap,_=[],S=null,x=!1,p=null,M=null,C=null,T=null,I=null,P=null,y=null,E=new ce(0,0,0),z=0,N=!1,G=null,$=null,Z=null,k=null,j=null,et=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,ft=0,nt=n.getParameter(n.VERSION);nt.indexOf("WebGL")!==-1?(ft=parseFloat(/^WebGL (\d)/.exec(nt)[1]),q=ft>=1):nt.indexOf("OpenGL ES")!==-1&&(ft=parseFloat(/^OpenGL ES (\d)/.exec(nt)[1]),q=ft>=2);let at=null,ht={},It=n.getParameter(n.SCISSOR_BOX),Ot=n.getParameter(n.VIEWPORT),ot=new Pe().fromArray(It),bt=new Pe().fromArray(Ot);function Rt(A,V,H,it){let tt=new Uint8Array(4),ct=n.createTexture();n.bindTexture(A,ct),n.texParameteri(A,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(A,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let gt=0;gt<H;gt++)A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY?n.texImage3D(V,0,n.RGBA,1,1,it,0,n.RGBA,n.UNSIGNED_BYTE,tt):n.texImage2D(V+gt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,tt);return ct}let Ut={};Ut[n.TEXTURE_2D]=Rt(n.TEXTURE_2D,n.TEXTURE_2D,1),Ut[n.TEXTURE_CUBE_MAP]=Rt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ut[n.TEXTURE_2D_ARRAY]=Rt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ut[n.TEXTURE_3D]=Rt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pt(n.DEPTH_TEST),a.setFunc(Fs),Mt(!1),st(th),pt(n.CULL_FACE),vt(ls);function pt(A){d[A]!==!0&&(n.enable(A),d[A]=!0)}function Dt(A){d[A]!==!1&&(n.disable(A),d[A]=!1)}function de(A,V){return f[A]!==V?(n.bindFramebuffer(A,V),f[A]=V,A===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=V),A===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=V),!0):!1}function Bt(A,V){let H=_,it=!1;if(A){H=m.get(V),H===void 0&&(H=[],m.set(V,H));let tt=A.textures;if(H.length!==tt.length||H[0]!==n.COLOR_ATTACHMENT0){for(let ct=0,gt=tt.length;ct<gt;ct++)H[ct]=n.COLOR_ATTACHMENT0+ct;H.length=tt.length,it=!0}}else H[0]!==n.BACK&&(H[0]=n.BACK,it=!0);it&&n.drawBuffers(H)}function qt(A){return S!==A?(n.useProgram(A),S=A,!0):!1}let Kt={[cs]:n.FUNC_ADD,[Td]:n.FUNC_SUBTRACT,[wd]:n.FUNC_REVERSE_SUBTRACT};Kt[Rd]=n.MIN,Kt[Cd]=n.MAX;let lt={[Id]:n.ZERO,[Pd]:n.ONE,[Ld]:n.SRC_COLOR,[sh]:n.SRC_ALPHA,[Bd]:n.SRC_ALPHA_SATURATE,[Ud]:n.DST_COLOR,[Dd]:n.DST_ALPHA,[Nd]:n.ONE_MINUS_SRC_COLOR,[rh]:n.ONE_MINUS_SRC_ALPHA,[Fd]:n.ONE_MINUS_DST_COLOR,[Od]:n.ONE_MINUS_DST_ALPHA,[zd]:n.CONSTANT_COLOR,[kd]:n.ONE_MINUS_CONSTANT_COLOR,[Vd]:n.CONSTANT_ALPHA,[Gd]:n.ONE_MINUS_CONSTANT_ALPHA};function vt(A,V,H,it,tt,ct,gt,zt,dt,Et){if(A===ls){x===!0&&(Dt(n.BLEND),x=!1);return}if(x===!1&&(pt(n.BLEND),x=!0),A!==Ad){if(A!==p||Et!==N){if((M!==cs||I!==cs)&&(n.blendEquation(n.FUNC_ADD),M=cs,I=cs),Et)switch(A){case Js:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case eh:n.blendFunc(n.ONE,n.ONE);break;case nh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ih:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Qt("WebGLState: Invalid blending: ",A);break}else switch(A){case Js:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case eh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case nh:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ih:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",A);break}C=null,T=null,P=null,y=null,E.set(0,0,0),z=0,p=A,N=Et}return}tt=tt||V,ct=ct||H,gt=gt||it,(V!==M||tt!==I)&&(n.blendEquationSeparate(Kt[V],Kt[tt]),M=V,I=tt),(H!==C||it!==T||ct!==P||gt!==y)&&(n.blendFuncSeparate(lt[H],lt[it],lt[ct],lt[gt]),C=H,T=it,P=ct,y=gt),(zt.equals(E)===!1||dt!==z)&&(n.blendColor(zt.r,zt.g,zt.b,dt),E.copy(zt),z=dt),p=A,N=!1}function mt(A,V){A.side===Dn?Dt(n.CULL_FACE):pt(n.CULL_FACE);let H=A.side===fn;V&&(H=!H),Mt(H),A.blending===Js&&A.transparent===!1?vt(ls):vt(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),a.setFunc(A.depthFunc),a.setTest(A.depthTest),a.setMask(A.depthWrite),r.setMask(A.colorWrite);let it=A.stencilWrite;o.setTest(it),it&&(o.setMask(A.stencilWriteMask),o.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),o.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),kt(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?pt(n.SAMPLE_ALPHA_TO_COVERAGE):Dt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(A){G!==A&&(A?n.frontFace(n.CW):n.frontFace(n.CCW),G=A)}function st(A){A!==Md?(pt(n.CULL_FACE),A!==$&&(A===th?n.cullFace(n.BACK):A===bd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Dt(n.CULL_FACE),$=A}function Jt(A){A!==Z&&(q&&n.lineWidth(A),Z=A)}function kt(A,V,H){A?(pt(n.POLYGON_OFFSET_FILL),(k!==V||j!==H)&&(k=V,j=H,a.getReversed()&&(V=-V,H=-H),n.polygonOffset(V,H))):Dt(n.POLYGON_OFFSET_FILL)}function ie(A){A?pt(n.SCISSOR_TEST):Dt(n.SCISSOR_TEST)}function ee(A){A===void 0&&(A=n.TEXTURE0+et-1),at!==A&&(n.activeTexture(A),at=A)}function _t(A,V,H){H===void 0&&(at===null?H=n.TEXTURE0+et-1:H=at);let it=ht[H];it===void 0&&(it={type:void 0,texture:void 0},ht[H]=it),(it.type!==A||it.texture!==V)&&(at!==H&&(n.activeTexture(H),at=H),n.bindTexture(A,V||Ut[A]),it.type=A,it.texture=V)}function B(){let A=ht[at];A!==void 0&&A.type!==void 0&&(n.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function St(){try{n.compressedTexImage2D(...arguments)}catch(A){Qt("WebGLState:",A)}}function Vt(){try{n.compressedTexImage3D(...arguments)}catch(A){Qt("WebGLState:",A)}}function se(){try{n.texSubImage2D(...arguments)}catch(A){Qt("WebGLState:",A)}}function xt(){try{n.texSubImage3D(...arguments)}catch(A){Qt("WebGLState:",A)}}function Yt(){try{n.compressedTexSubImage2D(...arguments)}catch(A){Qt("WebGLState:",A)}}function Pt(){try{n.compressedTexSubImage3D(...arguments)}catch(A){Qt("WebGLState:",A)}}function U(){try{n.texStorage2D(...arguments)}catch(A){Qt("WebGLState:",A)}}function u(){try{n.texStorage3D(...arguments)}catch(A){Qt("WebGLState:",A)}}function h(){try{n.texImage2D(...arguments)}catch(A){Qt("WebGLState:",A)}}function v(){try{n.texImage3D(...arguments)}catch(A){Qt("WebGLState:",A)}}function w(A){return g[A]!==void 0?g[A]:n.getParameter(A)}function b(A,V){g[A]!==V&&(n.pixelStorei(A,V),g[A]=V)}function O(A){ot.equals(A)===!1&&(n.scissor(A.x,A.y,A.z,A.w),ot.copy(A))}function F(A){bt.equals(A)===!1&&(n.viewport(A.x,A.y,A.z,A.w),bt.copy(A))}function D(A,V){let H=c.get(V);H===void 0&&(H=new WeakMap,c.set(V,H));let it=H.get(A);it===void 0&&(it=n.getUniformBlockIndex(V,A.name),n.uniformBlockBinding(V,it,it),H.set(A,it))}function L(A,V,H){let tt=c.get(V).get(A);l[tt]!==H&&(n.bindBufferBase(n.UNIFORM_BUFFER,tt,H),l[tt]=H)}function K(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},g={},at=null,ht={},f={},l={},m=new WeakMap,_=[],S=null,x=!1,p=null,M=null,C=null,T=null,I=null,P=null,y=null,E=new ce(0,0,0),z=0,N=!1,G=null,$=null,Z=null,k=null,j=null,ot.set(0,0,n.canvas.width,n.canvas.height),bt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pt,disable:Dt,bindFramebuffer:de,drawBuffers:Bt,useProgram:qt,setBlending:vt,setMaterial:mt,setFlipSided:Mt,setCullFace:st,setLineWidth:Jt,setPolygonOffset:kt,setScissorTest:ie,activeTexture:ee,bindTexture:_t,unbindTexture:B,compressedTexImage2D:St,compressedTexImage3D:Vt,texImage2D:h,texImage3D:v,pixelStorei:b,getParameter:w,updateUBOMapping:D,uniformBlockBinding:L,texStorage2D:U,texStorage3D:u,texSubImage2D:se,texSubImage3D:xt,compressedTexSubImage2D:Yt,compressedTexSubImage3D:Pt,scissor:O,viewport:F,reset:K}}function fv(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new yt,d=new WeakMap,g=new Set,f,m=new WeakMap,_=new Set,S=new FinalizationRegistry(u=>_.delete(u)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(u,h){return x?new OffscreenCanvas(u,h):Ar("canvas")}function M(u,h,v){let w=1,b=U(u);if((b.width>v||b.height>v)&&(w=v/Math.max(b.width,b.height)),w<1)if(typeof HTMLImageElement<"u"&&u instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&u instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&u instanceof ImageBitmap||typeof VideoFrame<"u"&&u instanceof VideoFrame){let O=Math.floor(w*b.width),F=Math.floor(w*b.height);f===void 0&&(f=p(O,F));let D=h?p(O,F):f;return D.width=O,D.height=F,D.getContext("2d").drawImage(u,0,0,O,F),Zt("WebGLRenderer: Texture has been resized from ("+b.width+"x"+b.height+") to ("+O+"x"+F+")."),D}else return"data"in u&&Zt("WebGLRenderer: Image in DataTexture is too big ("+b.width+"x"+b.height+")."),u;return u}function C(u){return u.generateMipmaps}function T(u){n.generateMipmap(u)}function I(u){return u.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:u.isWebGL3DRenderTarget?n.TEXTURE_3D:u.isWebGLArrayRenderTarget||u.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function P(u,h,v,w,b,O=!1){if(u!==null){if(n[u]!==void 0)return n[u];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+u+"'")}let F;w&&(F=t.get("EXT_texture_norm16"),F||Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let D=h;if(h===n.RED&&(v===n.FLOAT&&(D=n.R32F),v===n.HALF_FLOAT&&(D=n.R16F),v===n.UNSIGNED_BYTE&&(D=n.R8),v===n.UNSIGNED_SHORT&&F&&(D=F.R16_EXT),v===n.SHORT&&F&&(D=F.R16_SNORM_EXT)),h===n.RED_INTEGER&&(v===n.UNSIGNED_BYTE&&(D=n.R8UI),v===n.UNSIGNED_SHORT&&(D=n.R16UI),v===n.UNSIGNED_INT&&(D=n.R32UI),v===n.BYTE&&(D=n.R8I),v===n.SHORT&&(D=n.R16I),v===n.INT&&(D=n.R32I)),h===n.RG&&(v===n.FLOAT&&(D=n.RG32F),v===n.HALF_FLOAT&&(D=n.RG16F),v===n.UNSIGNED_BYTE&&(D=n.RG8),v===n.UNSIGNED_SHORT&&F&&(D=F.RG16_EXT),v===n.SHORT&&F&&(D=F.RG16_SNORM_EXT)),h===n.RG_INTEGER&&(v===n.UNSIGNED_BYTE&&(D=n.RG8UI),v===n.UNSIGNED_SHORT&&(D=n.RG16UI),v===n.UNSIGNED_INT&&(D=n.RG32UI),v===n.BYTE&&(D=n.RG8I),v===n.SHORT&&(D=n.RG16I),v===n.INT&&(D=n.RG32I)),h===n.RGB_INTEGER&&(v===n.UNSIGNED_BYTE&&(D=n.RGB8UI),v===n.UNSIGNED_SHORT&&(D=n.RGB16UI),v===n.UNSIGNED_INT&&(D=n.RGB32UI),v===n.BYTE&&(D=n.RGB8I),v===n.SHORT&&(D=n.RGB16I),v===n.INT&&(D=n.RGB32I)),h===n.RGBA_INTEGER&&(v===n.UNSIGNED_BYTE&&(D=n.RGBA8UI),v===n.UNSIGNED_SHORT&&(D=n.RGBA16UI),v===n.UNSIGNED_INT&&(D=n.RGBA32UI),v===n.BYTE&&(D=n.RGBA8I),v===n.SHORT&&(D=n.RGBA16I),v===n.INT&&(D=n.RGBA32I)),h===n.RGB&&(v===n.UNSIGNED_SHORT&&F&&(D=F.RGB16_EXT),v===n.SHORT&&F&&(D=F.RGB16_SNORM_EXT),v===n.UNSIGNED_INT_5_9_9_9_REV&&(D=n.RGB9_E5),v===n.UNSIGNED_INT_10F_11F_11F_REV&&(D=n.R11F_G11F_B10F)),h===n.RGBA){let L=O?Er:me.getTransfer(b);v===n.FLOAT&&(D=n.RGBA32F),v===n.HALF_FLOAT&&(D=n.RGBA16F),v===n.UNSIGNED_BYTE&&(D=L===be?n.SRGB8_ALPHA8:n.RGBA8),v===n.UNSIGNED_SHORT&&F&&(D=F.RGBA16_EXT),v===n.SHORT&&F&&(D=F.RGBA16_SNORM_EXT),v===n.UNSIGNED_SHORT_4_4_4_4&&(D=n.RGBA4),v===n.UNSIGNED_SHORT_5_5_5_1&&(D=n.RGB5_A1)}return(D===n.R16F||D===n.R32F||D===n.RG16F||D===n.RG32F||D===n.RGBA16F||D===n.RGBA32F)&&t.get("EXT_color_buffer_float"),D}function y(u,h){let v;return u?h===null||h===$n||h===us?v=n.DEPTH24_STENCIL8:h===Wn?v=n.DEPTH32F_STENCIL8:h===Qs&&(v=n.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):h===null||h===$n||h===us?v=n.DEPTH_COMPONENT24:h===Wn?v=n.DEPTH_COMPONENT32F:h===Qs&&(v=n.DEPTH_COMPONENT16),v}function E(u,h){return C(u)===!0||u.isFramebufferTexture&&u.minFilter!==Ye&&u.minFilter!==un?Math.log2(Math.max(h.width,h.height))+1:u.mipmaps.length>0?u.mipmaps.length:u.isCompressedTexture&&Array.isArray(u.image)?h.mipmaps.length:1}function z(u){let h=new WeakRef(u);i.get(u).__ref=h,_.add(h),S.register(u,h,h)}function N(u){let h=i.get(u).__ref;h!==void 0&&(_.delete(h),S.unregister(h))}function G(u){Z(u.target)}function $(u){k(u.target)}function Z(u){u.removeEventListener("dispose",G),N(u),et(u),u.isVideoTexture&&d.delete(u),u.isHTMLTexture&&g.delete(u)}function k(u){u.removeEventListener("dispose",$),N(u),ft(u)}function j(){for(let u of _){let h=u.deref();h!==void 0&&(h.isRenderTarget===!0?k(h):Z(h))}_.clear(),g.clear()}function et(u){let h=i.get(u);if(h.__webglInit===void 0)return;let v=u.source,w=m.get(v);if(w){let b=w[h.__cacheKey];b.usedTimes--,b.usedTimes===0&&q(u),Object.keys(w).length===0&&m.delete(v)}i.remove(u)}function q(u){let h=i.get(u);n.deleteTexture(h.__webglTexture);let v=u.source,w=m.get(v);delete w[h.__cacheKey],a.memory.textures--}function ft(u){let h=i.get(u);h.__depthDisposeCallback&&h.__depthDisposeCallback();let v=u.depthTexture;if(v&&v.renderTarget===u&&Z(v),u.isWebGLCubeRenderTarget)for(let b=0;b<6;b++){if(Array.isArray(h.__webglFramebuffer[b]))for(let O=0;O<h.__webglFramebuffer[b].length;O++)n.deleteFramebuffer(h.__webglFramebuffer[b][O]);else n.deleteFramebuffer(h.__webglFramebuffer[b]);h.__webglDepthbuffer&&n.deleteRenderbuffer(h.__webglDepthbuffer[b])}else{if(Array.isArray(h.__webglFramebuffer))for(let b=0;b<h.__webglFramebuffer.length;b++)n.deleteFramebuffer(h.__webglFramebuffer[b]);else n.deleteFramebuffer(h.__webglFramebuffer);if(h.__webglDepthbuffer&&n.deleteRenderbuffer(h.__webglDepthbuffer),h.__webglMultisampledFramebuffer&&n.deleteFramebuffer(h.__webglMultisampledFramebuffer),h.__webglColorRenderbuffer)for(let b=0;b<h.__webglColorRenderbuffer.length;b++)h.__webglColorRenderbuffer[b]&&n.deleteRenderbuffer(h.__webglColorRenderbuffer[b]);h.__webglDepthRenderbuffer&&n.deleteRenderbuffer(h.__webglDepthRenderbuffer)}let w=u.textures;for(let b=0,O=w.length;b<O;b++){let F=i.get(w[b]);F.__webglTexture&&(n.deleteTexture(F.__webglTexture),a.memory.textures--),i.remove(w[b])}i.remove(u)}let nt=0;function at(){nt=0}function ht(){return nt}function It(u){nt=u}function Ot(){let u=nt;return u>=s.maxTextures&&Zt("WebGLTextures: Trying to use "+(u+1)+" texture units while this GPU supports only "+s.maxTextures),nt+=1,u}function ot(u){let h=[];return h.push(u.wrapS),h.push(u.wrapT),h.push(u.wrapR||0),h.push(u.magFilter),h.push(u.minFilter),h.push(u.anisotropy),h.push(u.internalFormat),h.push(u.format),h.push(u.type),h.push(u.generateMipmaps),h.push(u.mipmapsAutoUpdate),h.push(u.premultiplyAlpha),h.push(u.flipY),h.push(u.unpackAlignment),h.push(u.colorSpace),h.join()}function bt(u,h){let v=i.get(u);if(u.isVideoTexture&&Yt(u),u.isRenderTargetTexture===!1&&u.isExternalTexture!==!0&&u.version>0&&v.__version!==u.version){let w=u.image;if(w===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(w.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{mt(v,u,h);return}}else u.isExternalTexture&&(v.__webglTexture=u.sourceTexture?u.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,v.__webglTexture,n.TEXTURE0+h)}function Rt(u,h){let v=i.get(u);if(u.isRenderTargetTexture===!1&&u.version>0&&v.__version!==u.version){mt(v,u,h);return}else u.isExternalTexture&&(v.__webglTexture=u.sourceTexture?u.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,v.__webglTexture,n.TEXTURE0+h)}function Ut(u,h){let v=i.get(u);if(u.isRenderTargetTexture===!1&&u.version>0&&v.__version!==u.version){mt(v,u,h);return}e.bindTexture(n.TEXTURE_3D,v.__webglTexture,n.TEXTURE0+h)}function pt(u,h){let v=i.get(u);if(u.version>0&&v.__version!==u.version){Mt(v,u,h);return}e.bindTexture(n.TEXTURE_CUBE_MAP,v.__webglTexture,n.TEXTURE0+h)}let Dt={[_o]:n.REPEAT,[Jn]:n.CLAMP_TO_EDGE,[yo]:n.MIRRORED_REPEAT},de={[Ye]:n.NEAREST,[Wd]:n.NEAREST_MIPMAP_NEAREST,[ia]:n.NEAREST_MIPMAP_LINEAR,[un]:n.LINEAR,[Ko]:n.LINEAR_MIPMAP_NEAREST,[vi]:n.LINEAR_MIPMAP_LINEAR},Bt={[jd]:n.NEVER,[Eh]:n.ALWAYS,[Zd]:n.LESS,[Mh]:n.LEQUAL,[Jd]:n.EQUAL,[bh]:n.GEQUAL,[Kd]:n.GREATER,[Qd]:n.NOTEQUAL};function qt(u,h){if(h.type===Wn&&t.has("OES_texture_float_linear")===!1&&(h.magFilter===un||h.magFilter===Ko||h.magFilter===ia||h.magFilter===vi||h.minFilter===un||h.minFilter===Ko||h.minFilter===ia||h.minFilter===vi)&&Zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(u,n.TEXTURE_WRAP_S,Dt[h.wrapS]),n.texParameteri(u,n.TEXTURE_WRAP_T,Dt[h.wrapT]),(u===n.TEXTURE_3D||u===n.TEXTURE_2D_ARRAY)&&n.texParameteri(u,n.TEXTURE_WRAP_R,Dt[h.wrapR]),n.texParameteri(u,n.TEXTURE_MAG_FILTER,de[h.magFilter]),n.texParameteri(u,n.TEXTURE_MIN_FILTER,de[h.minFilter]),h.compareFunction&&(n.texParameteri(u,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(u,n.TEXTURE_COMPARE_FUNC,Bt[h.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(h.magFilter===Ye||h.minFilter!==ia&&h.minFilter!==vi||h.type===Wn&&t.has("OES_texture_float_linear")===!1)return;if(h.anisotropy>1||i.get(h).__currentAnisotropy){let v=t.get("EXT_texture_filter_anisotropic");n.texParameterf(u,v.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(h.anisotropy,s.getMaxAnisotropy())),i.get(h).__currentAnisotropy=h.anisotropy}}}function Kt(u,h){let v=!1;u.__webglInit===void 0&&(u.__webglInit=!0,h.addEventListener("dispose",G),z(h));let w=h.source,b=m.get(w);b===void 0&&(b={},m.set(w,b));let O=ot(h);if(O!==u.__cacheKey){b[O]===void 0&&(b[O]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,v=!0),b[O].usedTimes++;let F=b[u.__cacheKey];F!==void 0&&(b[u.__cacheKey].usedTimes--,F.usedTimes===0&&q(h)),u.__cacheKey=O,u.__webglTexture=b[O].texture}return v}function lt(u,h,v){return Math.floor(Math.floor(u/v)/h)}function vt(u,h,v,w){let O=u.updateRanges;if(O.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,h.width,h.height,v,w,h.data);else{O.sort((A,V)=>A.start-V.start);let F=0;for(let A=1;A<O.length;A++){let V=O[F],H=O[A],it=V.start+V.count,tt=lt(H.start,h.width,4),ct=lt(V.start,h.width,4);H.start<=it+1&&tt===ct&&lt(H.start+H.count-1,h.width,4)===tt?V.count=Math.max(V.count,H.start+H.count-V.start):(++F,O[F]=H)}O.length=F+1;let D=e.getParameter(n.UNPACK_ROW_LENGTH),L=e.getParameter(n.UNPACK_SKIP_PIXELS),K=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,h.width);for(let A=0,V=O.length;A<V;A++){let H=O[A],it=Math.floor(H.start/4),tt=Math.ceil(H.count/4),ct=it%h.width,gt=Math.floor(it/h.width),zt=tt,dt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(n.UNPACK_SKIP_ROWS,gt),e.texSubImage2D(n.TEXTURE_2D,0,ct,gt,zt,dt,v,w,h.data)}u.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,D),e.pixelStorei(n.UNPACK_SKIP_PIXELS,L),e.pixelStorei(n.UNPACK_SKIP_ROWS,K)}}function mt(u,h,v){let w=n.TEXTURE_2D;(h.isDataArrayTexture||h.isCompressedArrayTexture)&&(w=n.TEXTURE_2D_ARRAY),h.isData3DTexture&&(w=n.TEXTURE_3D);let b=Kt(u,h),O=h.source;e.bindTexture(w,u.__webglTexture,n.TEXTURE0+v);let F=i.get(O);if(O.version!==F.__version||b===!0){if(e.activeTexture(n.TEXTURE0+v),(typeof ImageBitmap<"u"&&h.image instanceof ImageBitmap)===!1){let dt=me.getPrimaries(me.workingColorSpace),Et=h.colorSpace===Mi?null:me.getPrimaries(h.colorSpace),Ft=h.colorSpace===Mi||dt===Et?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,h.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft)}e.pixelStorei(n.UNPACK_ALIGNMENT,h.unpackAlignment);let L=M(h.image,!1,s.maxTextureSize);L=Pt(h,L);let K=r.convert(h.format,h.colorSpace),A=r.convert(h.type),V=P(h.internalFormat,K,A,h.normalized,h.colorSpace,h.isVideoTexture);qt(w,h);let H,it=h.mipmaps,tt=h.isVideoTexture!==!0,ct=F.__version===void 0||b===!0,gt=O.dataReady,zt=E(h,L);if(h.isDepthTexture)V=y(h.format===Si,h.type),ct&&(tt?e.texStorage2D(n.TEXTURE_2D,1,V,L.width,L.height):e.texImage2D(n.TEXTURE_2D,0,V,L.width,L.height,0,K,A,null));else if(h.isDataTexture)if(it.length>0){tt&&ct&&e.texStorage2D(n.TEXTURE_2D,zt,V,it[0].width,it[0].height);for(let dt=0,Et=it.length;dt<Et;dt++)H=it[dt],tt?gt&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,H.width,H.height,K,A,H.data):e.texImage2D(n.TEXTURE_2D,dt,V,H.width,H.height,0,K,A,H.data);h.generateMipmaps=!1}else tt?(ct&&e.texStorage2D(n.TEXTURE_2D,zt,V,L.width,L.height),gt&&vt(h,L,K,A)):e.texImage2D(n.TEXTURE_2D,0,V,L.width,L.height,0,K,A,L.data);else if(h.isCompressedTexture)if(h.isCompressedArrayTexture){tt&&ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,zt,V,it[0].width,it[0].height,L.depth);for(let dt=0,Et=it.length;dt<Et;dt++)if(H=it[dt],h.format!==qn)if(K!==null)if(tt){if(gt)if(h.layerUpdates.size>0){let Ft=Dh(H.width,H.height,h.format,h.type);for(let ut of h.layerUpdates){let Gt=H.data.subarray(ut*Ft/H.data.BYTES_PER_ELEMENT,(ut+1)*Ft/H.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,ut,H.width,H.height,1,K,Gt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,0,H.width,H.height,L.depth,K,H.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,dt,V,H.width,H.height,L.depth,0,H.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else tt?gt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,0,H.width,H.height,L.depth,K,A,H.data):e.texImage3D(n.TEXTURE_2D_ARRAY,dt,V,H.width,H.height,L.depth,0,K,A,H.data);h.layerUpdates.size>0&&h.clearLayerUpdates()}else{tt&&ct&&e.texStorage2D(n.TEXTURE_2D,zt,V,it[0].width,it[0].height);for(let dt=0,Et=it.length;dt<Et;dt++)H=it[dt],h.format!==qn?K!==null?tt?gt&&e.compressedTexSubImage2D(n.TEXTURE_2D,dt,0,0,H.width,H.height,K,H.data):e.compressedTexImage2D(n.TEXTURE_2D,dt,V,H.width,H.height,0,H.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):tt?gt&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,H.width,H.height,K,A,H.data):e.texImage2D(n.TEXTURE_2D,dt,V,H.width,H.height,0,K,A,H.data)}else if(h.isDataArrayTexture)if(tt){if(ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,zt,V,L.width,L.height,L.depth),gt)if(h.layerUpdates.size>0){let dt=Dh(L.width,L.height,h.format,h.type);for(let Et of h.layerUpdates){let Ft=L.data.subarray(Et*dt/L.data.BYTES_PER_ELEMENT,(Et+1)*dt/L.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Et,L.width,L.height,1,K,A,Ft)}h.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,L.width,L.height,L.depth,K,A,L.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,V,L.width,L.height,L.depth,0,K,A,L.data);else if(h.isData3DTexture)tt?(ct&&e.texStorage3D(n.TEXTURE_3D,zt,V,L.width,L.height,L.depth),gt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,L.width,L.height,L.depth,K,A,L.data)):e.texImage3D(n.TEXTURE_3D,0,V,L.width,L.height,L.depth,0,K,A,L.data);else if(h.isFramebufferTexture){if(ct)if(tt)e.texStorage2D(n.TEXTURE_2D,zt,V,L.width,L.height);else{let dt=L.width,Et=L.height;for(let Ft=0;Ft<zt;Ft++)e.texImage2D(n.TEXTURE_2D,Ft,V,dt,Et,0,K,A,null),dt>>=1,Et>>=1}}else if(h.isHTMLTexture){if("texElementImage2D"in n){let dt=n.canvas;if(dt.hasAttribute("layoutsubtree")||dt.setAttribute("layoutsubtree","true"),L.parentNode!==dt){dt.appendChild(L),g.add(h),dt.onpaint=Et=>{let Ft=Et.changedElements;for(let ut of g)Ft.includes(ut.image)&&(ut.needsUpdate=!0)},dt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,L);else{let Ft=n.RGBA,ut=n.RGBA,Gt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ft,ut,Gt,L)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(it.length>0){if(tt&&ct){let dt=U(it[0]);e.texStorage2D(n.TEXTURE_2D,zt,V,dt.width,dt.height)}for(let dt=0,Et=it.length;dt<Et;dt++)H=it[dt],tt?gt&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,K,A,H):e.texImage2D(n.TEXTURE_2D,dt,V,K,A,H);h.generateMipmaps=!1}else if(tt){if(ct){let dt=U(L);e.texStorage2D(n.TEXTURE_2D,zt,V,dt.width,dt.height)}gt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,K,A,L)}else e.texImage2D(n.TEXTURE_2D,0,V,K,A,L);C(h)&&h.mipmapsAutoUpdate===!0&&T(w),F.__version=O.version,h.onUpdate&&h.onUpdate(h)}u.__version=h.version}function Mt(u,h,v){if(h.image.length!==6)return;let w=Kt(u,h),b=h.source;e.bindTexture(n.TEXTURE_CUBE_MAP,u.__webglTexture,n.TEXTURE0+v);let O=i.get(b);if(b.version!==O.__version||w===!0){e.activeTexture(n.TEXTURE0+v);let F=me.getPrimaries(me.workingColorSpace),D=h.colorSpace===Mi?null:me.getPrimaries(h.colorSpace),L=h.colorSpace===Mi||F===D?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,h.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,h.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,L);let K=h.isCompressedTexture||h.image[0].isCompressedTexture,A=h.image[0]&&h.image[0].isDataTexture,V=[];for(let ut=0;ut<6;ut++)!K&&!A?V[ut]=M(h.image[ut],!0,s.maxCubemapSize):V[ut]=A?h.image[ut].image:h.image[ut],V[ut]=Pt(h,V[ut]);let H=V[0],it=r.convert(h.format,h.colorSpace),tt=r.convert(h.type),ct=P(h.internalFormat,it,tt,h.normalized,h.colorSpace),gt=h.isVideoTexture!==!0,zt=O.__version===void 0||w===!0,dt=b.dataReady,Et=E(h,H);qt(n.TEXTURE_CUBE_MAP,h);let Ft;if(h.isDepthTexture){if(ct=y(h.format===Si,h.type),zt)if(gt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,ct,H.width,H.height);else for(let ut=0;ut<6;ut++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ct,H.width,H.height,0,it,tt,null)}else if(K){gt&&zt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Et,ct,H.width,H.height);for(let ut=0;ut<6;ut++){Ft=V[ut].mipmaps;for(let Gt=0;Gt<Ft.length;Gt++){let re=Ft[Gt];h.format!==qn?it!==null?gt?dt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Gt,0,0,re.width,re.height,it,re.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Gt,ct,re.width,re.height,0,re.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):gt?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Gt,0,0,re.width,re.height,it,tt,re.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Gt,ct,re.width,re.height,0,it,tt,re.data)}}}else{if(Ft=h.mipmaps,gt&&zt){Ft.length>0&&Et++;let ut=U(V[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Et,ct,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(A){gt?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,V[ut].width,V[ut].height,it,tt,V[ut].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ct,V[ut].width,V[ut].height,0,it,tt,V[ut].data);for(let Gt=0;Gt<Ft.length;Gt++){let ye=Ft[Gt].image[ut].image;gt?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Gt+1,0,0,ye.width,ye.height,it,tt,ye.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Gt+1,ct,ye.width,ye.height,0,it,tt,ye.data)}}else{gt?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,it,tt,V[ut]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,ct,it,tt,V[ut]);for(let Gt=0;Gt<Ft.length;Gt++){let re=Ft[Gt];gt?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Gt+1,0,0,it,tt,re.image[ut]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Gt+1,ct,it,tt,re.image[ut])}}}C(h)&&h.mipmapsAutoUpdate===!0&&T(n.TEXTURE_CUBE_MAP),O.__version=b.version,h.onUpdate&&h.onUpdate(h)}u.__version=h.version}function st(u,h,v,w,b,O){let F=r.convert(v.format,v.colorSpace),D=r.convert(v.type),L=P(v.internalFormat,F,D,v.normalized,v.colorSpace),K=i.get(h),A=i.get(v);if(A.__renderTarget=h,!K.__hasExternalTextures){let V=Math.max(1,h.width>>O),H=Math.max(1,h.height>>O);b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY?e.texImage3D(b,O,L,V,H,h.depth,0,F,D,null):e.texImage2D(b,O,L,V,H,0,F,D,null)}e.bindFramebuffer(n.FRAMEBUFFER,u),xt(h)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,w,b,A.__webglTexture,0,se(h)):(b===n.TEXTURE_2D||b>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&b<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,w,b,A.__webglTexture,O),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Jt(u,h,v){if(n.bindRenderbuffer(n.RENDERBUFFER,u),h.depthBuffer){let w=h.depthTexture,b=w&&w.isDepthTexture?w.type:null,O=y(h.stencilBuffer,b),F=h.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;xt(h)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,se(h),O,h.width,h.height):v?n.renderbufferStorageMultisample(n.RENDERBUFFER,se(h),O,h.width,h.height):n.renderbufferStorage(n.RENDERBUFFER,O,h.width,h.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,F,n.RENDERBUFFER,u)}else{let w=h.textures;for(let b=0;b<w.length;b++){let O=w[b],F=r.convert(O.format,O.colorSpace),D=r.convert(O.type),L=P(O.internalFormat,F,D,O.normalized,O.colorSpace);xt(h)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,se(h),L,h.width,h.height):v?n.renderbufferStorageMultisample(n.RENDERBUFFER,se(h),L,h.width,h.height):n.renderbufferStorage(n.RENDERBUFFER,L,h.width,h.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function kt(u,h,v){let w=h.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,u),!(h.depthTexture&&h.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let b=i.get(h.depthTexture);b.__renderTarget=h;let O=w?h.depthTexture.image[0]:h.depthTexture.image;(!b.__webglTexture||O.width!==h.width||O.height!==h.height)&&(O.width=h.width,O.height=h.height,h.depthTexture.needsUpdate=!0),w?pt(h.depthTexture,0):bt(h.depthTexture,0);let F=b.__webglTexture,D=se(h),L=w?n.TEXTURE_CUBE_MAP_POSITIVE_X+v:n.TEXTURE_2D,K=h.depthTexture.format===Si?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(h.depthTexture.format===gi)xt(h)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,L,F,0,D):n.framebufferTexture2D(n.FRAMEBUFFER,K,L,F,0);else if(h.depthTexture.format===Si)xt(h)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,L,F,0,D):n.framebufferTexture2D(n.FRAMEBUFFER,K,L,F,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ie(u){let h=i.get(u),v=u.isWebGLCubeRenderTarget===!0;if(h.__boundDepthTexture!==u.depthTexture){let w=u.depthTexture;if(h.__depthDisposeCallback&&h.__depthDisposeCallback(),w){let b=()=>{delete h.__boundDepthTexture,delete h.__depthDisposeCallback,w.removeEventListener("dispose",b)};w.addEventListener("dispose",b),h.__depthDisposeCallback=b}h.__boundDepthTexture=w}if(u.depthTexture&&!h.__autoAllocateDepthBuffer)if(v)for(let w=0;w<6;w++)kt(h.__webglFramebuffer[w],u,w);else u.texture.mipmaps.length>0?kt(h.__webglFramebuffer[0],u,0):kt(h.__webglFramebuffer,u,0);else if(v){h.__webglDepthbuffer=[];for(let w=0;w<6;w++)if(e.bindFramebuffer(n.FRAMEBUFFER,h.__webglFramebuffer[w]),h.__webglDepthbuffer[w]===void 0)h.__webglDepthbuffer[w]=n.createRenderbuffer(),Jt(h.__webglDepthbuffer[w],u,!1);else{let b=u.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,O=h.__webglDepthbuffer[w];n.bindRenderbuffer(n.RENDERBUFFER,O),n.framebufferRenderbuffer(n.FRAMEBUFFER,b,n.RENDERBUFFER,O)}}else if(u.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,h.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,h.__webglFramebuffer),h.__webglDepthbuffer===void 0)h.__webglDepthbuffer=n.createRenderbuffer(),Jt(h.__webglDepthbuffer,u,!1);else{let b=u.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,O=h.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,O),n.framebufferRenderbuffer(n.FRAMEBUFFER,b,n.RENDERBUFFER,O)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ee(u,h,v){let w=i.get(u);h!==void 0&&st(w.__webglFramebuffer,u,u.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),v!==void 0&&ie(u)}function _t(u){let h=u.texture,v=i.get(u),w=i.get(h);u.addEventListener("dispose",$),z(u);let b=u.textures,O=u.isWebGLCubeRenderTarget===!0,F=b.length>1;if(F||(w.__webglTexture===void 0&&(w.__webglTexture=n.createTexture()),w.__version=h.version,a.memory.textures++),O){v.__webglFramebuffer=[];for(let D=0;D<6;D++)if(h.mipmaps.length>0){v.__webglFramebuffer[D]=[];for(let L=0;L<h.mipmaps.length;L++)v.__webglFramebuffer[D][L]=n.createFramebuffer()}else v.__webglFramebuffer[D]=n.createFramebuffer()}else{if(h.mipmaps.length>0){v.__webglFramebuffer=[];for(let D=0;D<h.mipmaps.length;D++)v.__webglFramebuffer[D]=n.createFramebuffer()}else v.__webglFramebuffer=n.createFramebuffer();if(F)for(let D=0,L=b.length;D<L;D++){let K=i.get(b[D]);K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture(),a.memory.textures++)}if(u.samples>0&&xt(u)===!1){v.__webglMultisampledFramebuffer=n.createFramebuffer(),v.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,v.__webglMultisampledFramebuffer);for(let D=0;D<b.length;D++){let L=b[D];v.__webglColorRenderbuffer[D]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,v.__webglColorRenderbuffer[D]);let K=r.convert(L.format,L.colorSpace),A=r.convert(L.type),V=P(L.internalFormat,K,A,L.normalized,L.colorSpace,u.isXRRenderTarget===!0),H=se(u);n.renderbufferStorageMultisample(n.RENDERBUFFER,H,V,u.width,u.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+D,n.RENDERBUFFER,v.__webglColorRenderbuffer[D])}n.bindRenderbuffer(n.RENDERBUFFER,null),u.depthBuffer&&(v.__webglDepthRenderbuffer=n.createRenderbuffer(),Jt(v.__webglDepthRenderbuffer,u,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(O){e.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture),qt(n.TEXTURE_CUBE_MAP,h);for(let D=0;D<6;D++)if(h.mipmaps.length>0)for(let L=0;L<h.mipmaps.length;L++)st(v.__webglFramebuffer[D][L],u,h,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+D,L);else st(v.__webglFramebuffer[D],u,h,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+D,0);C(h)?T(n.TEXTURE_CUBE_MAP):h.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,h.mipmaps.length-1),e.unbindTexture()}else if(F){for(let D=0,L=b.length;D<L;D++){let K=b[D],A=i.get(K),V=n.TEXTURE_2D;(u.isWebGL3DRenderTarget||u.isWebGLArrayRenderTarget)&&(V=u.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(V,A.__webglTexture),qt(V,K),st(v.__webglFramebuffer,u,K,n.COLOR_ATTACHMENT0+D,V,0),C(K)&&T(V)}e.unbindTexture()}else{let D=n.TEXTURE_2D;if((u.isWebGL3DRenderTarget||u.isWebGLArrayRenderTarget)&&(D=u.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(D,w.__webglTexture),qt(D,h),h.mipmaps.length>0)for(let L=0;L<h.mipmaps.length;L++)st(v.__webglFramebuffer[L],u,h,n.COLOR_ATTACHMENT0,D,L);else st(v.__webglFramebuffer,u,h,n.COLOR_ATTACHMENT0,D,0);C(h)?T(D):h.mipmaps.length>0&&n.texParameteri(D,n.TEXTURE_MAX_LEVEL,h.mipmaps.length-1),e.unbindTexture()}u.depthBuffer&&ie(u)}function B(u){let h=u.textures;for(let v=0,w=h.length;v<w;v++){let b=h[v];if(C(b)&&b.mipmapsAutoUpdate===!0){let O=I(u),F=i.get(b).__webglTexture;e.bindTexture(O,F),T(O),e.unbindTexture()}}}let St=[];function Vt(u){if(u.samples>0){if(xt(u)===!1){let h=u.textures,v=u.width,w=u.height,b=n.COLOR_BUFFER_BIT,O=u.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,F=i.get(u),D=h.length>1;if(D)for(let K=0;K<h.length;K++)e.bindFramebuffer(n.FRAMEBUFFER,F.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,F.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,F.__webglMultisampledFramebuffer),u.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,F.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,F.__webglFramebuffer);for(let K=0;K<h.length;K++){if(u.resolveDepthBuffer&&(u.depthBuffer&&(b|=n.DEPTH_BUFFER_BIT),u.stencilBuffer&&u.resolveStencilBuffer&&(b|=n.STENCIL_BUFFER_BIT)),D){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,F.__webglColorRenderbuffer[K]);let A=i.get(h[K]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,A,0)}n.blitFramebuffer(0,0,v,w,0,0,v,w,b,n.NEAREST),l===!0&&(St.length=0,St.push(n.COLOR_ATTACHMENT0+K),u.depthBuffer&&u.storeMultisampledDepthBuffer===!1&&St.push(O),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,St))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),D)for(let K=0;K<h.length;K++){e.bindFramebuffer(n.FRAMEBUFFER,F.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,F.__webglColorRenderbuffer[K]);let A=i.get(h[K]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,F.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.TEXTURE_2D,A,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,F.__webglMultisampledFramebuffer)}else if(u.depthBuffer&&u.storeMultisampledDepthBuffer===!1&&l){let h=u.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[h])}}}function se(u){return Math.min(s.maxSamples,u.samples)}function xt(u){let h=i.get(u);return u.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&h.__useRenderToTexture!==!1}function Yt(u){let h=a.render.frame;d.get(u)!==h&&(d.set(u,h),u.update())}function Pt(u,h){let v=u.colorSpace,w=u.format,b=u.type;return u.isCompressedTexture===!0||u.isVideoTexture===!0||v!==br&&v!==Mi&&(me.getTransfer(v)===be?(w!==qn||b!==_n)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qt("WebGLTextures: Unsupported texture color space:",v)),h}function U(u){return typeof HTMLImageElement<"u"&&u instanceof HTMLImageElement?(c.width=u.naturalWidth||u.width,c.height=u.naturalHeight||u.height):typeof VideoFrame<"u"&&u instanceof VideoFrame?(c.width=u.displayWidth,c.height=u.displayHeight):(c.width=u.width,c.height=u.height),c}this.allocateTextureUnit=Ot,this.resetTextureUnits=at,this.getTextureUnits=ht,this.setTextureUnits=It,this.setTexture2D=bt,this.setTexture2DArray=Rt,this.setTexture3D=Ut,this.setTextureCube=pt,this.rebindTextures=ee,this.setupRenderTarget=_t,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Vt,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=st,this.useMultisampledRTT=xt,this.dispose=j}function pv(n,t){function e(i,s=Mi){let r,a=me.getTransfer(s);if(i===_n)return n.UNSIGNED_BYTE;if(i===tl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===el)return n.UNSIGNED_SHORT_5_5_5_1;if(i===xh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===_h)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===mh)return n.BYTE;if(i===gh)return n.SHORT;if(i===Qs)return n.UNSIGNED_SHORT;if(i===Qo)return n.INT;if(i===$n)return n.UNSIGNED_INT;if(i===Wn)return n.FLOAT;if(i===Xn)return n.HALF_FLOAT;if(i===yh)return n.ALPHA;if(i===vh)return n.RGB;if(i===qn)return n.RGBA;if(i===gi)return n.DEPTH_COMPONENT;if(i===Si)return n.DEPTH_STENCIL;if(i===Sh)return n.RED;if(i===nl)return n.RED_INTEGER;if(i===$i)return n.RG;if(i===il)return n.RG_INTEGER;if(i===sl)return n.RGBA_INTEGER;if(i===sa||i===ra||i===aa||i===oa)if(a===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===oa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===rl||i===al||i===ol||i===ll)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===rl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ol)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ll)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===cl||i===hl||i===ul||i===dl||i===fl||i===la||i===pl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===cl||i===hl)return a===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ul)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===dl)return r.COMPRESSED_R11_EAC;if(i===fl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===la)return r.COMPRESSED_RG11_EAC;if(i===pl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ml||i===gl||i===xl||i===_l||i===yl||i===vl||i===Sl||i===Ml||i===bl||i===El||i===Al||i===Tl||i===wl||i===Rl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ml)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===gl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===xl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===_l)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===yl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===vl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Sl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ml)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===bl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===El)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Al)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Tl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===wl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Rl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Cl||i===Il||i===Pl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Cl)return a===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Il)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Pl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ll||i===Nl||i===ca||i===Dl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ll)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Nl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ca)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===us?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var mv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gv=`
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

}`,Yh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Dr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ei({vertexShader:mv,fragmentShader:gv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Nn(new Wr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jh=class extends Hn{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,g=null,f=null,m=null,_=null,S=typeof XRWebGLBinding<"u",x=new Yh,p={},M=e.getContextAttributes(),C=null,T=null,I=[],P=[],y=new yt,E=null,z=null,N=new hn;N.viewport=new Pe;let G=new hn;G.viewport=new Pe;let $=[N,G],Z=new Yo,k=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ot){let bt=I[ot];return bt===void 0&&(bt=new Hs,I[ot]=bt),bt.getTargetRaySpace()},this.getControllerGrip=function(ot){let bt=I[ot];return bt===void 0&&(bt=new Hs,I[ot]=bt),bt.getGripSpace()},this.getHand=function(ot){let bt=I[ot];return bt===void 0&&(bt=new Hs,I[ot]=bt),bt.getHandSpace()};function et(ot){let bt=P.indexOf(ot.inputSource);if(bt===-1)return;let Rt=I[bt];Rt!==void 0&&(Rt.update(ot.inputSource,ot.frame,c||a),Rt.dispatchEvent({type:ot.type,data:ot.inputSource}))}function q(){s.removeEventListener("select",et),s.removeEventListener("selectstart",et),s.removeEventListener("selectend",et),s.removeEventListener("squeeze",et),s.removeEventListener("squeezestart",et),s.removeEventListener("squeezeend",et),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",ft);for(let ot=0;ot<I.length;ot++){let bt=P[ot];bt!==null&&(P[ot]=null,I[ot].disconnect(bt))}k=null,j=null,x.reset();for(let ot in p)delete p[ot];if(t.setRenderTarget(C),m=null,f=null,g=null,s=null,T=null,Ot.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(y.width,y.height,!1),z!==null){let ot=z.camera;ot.fov=z.fov,ot.zoom=z.zoom,ot.updateProjectionMatrix(),z=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ot){r=ot,i.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ot){o=ot,i.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ot){c=ot},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return g===null&&S&&(g=new XRWebGLBinding(s,e)),g},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(ot){if(s=ot,s!==null){if(C=t.getRenderTarget(),s.addEventListener("select",et),s.addEventListener("selectstart",et),s.addEventListener("selectend",et),s.addEventListener("squeeze",et),s.addEventListener("squeezestart",et),s.addEventListener("squeezeend",et),s.addEventListener("end",q),s.addEventListener("inputsourceschange",ft),M.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(y),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,Ut=null,pt=null;M.depth&&(pt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=M.stencil?Si:gi,Ut=M.stencil?us:$n);let Dt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};g=this.getBinding(),f=g.createProjectionLayer(Dt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),T=new wn(f.textureWidth,f.textureHeight,{format:qn,type:_n,depthTexture:new yi(f.textureWidth,f.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Rt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Rt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),T=new wn(m.framebufferWidth,m.framebufferHeight,{format:qn,type:_n,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ot.setContext(s),Ot.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ft(ot){for(let bt=0;bt<ot.removed.length;bt++){let Rt=ot.removed[bt],Ut=P.indexOf(Rt);Ut>=0&&(P[Ut]=null,I[Ut].disconnect(Rt))}for(let bt=0;bt<ot.added.length;bt++){let Rt=ot.added[bt],Ut=P.indexOf(Rt);if(Ut===-1){for(let Dt=0;Dt<I.length;Dt++)if(Dt>=P.length){P.push(Rt),Ut=Dt;break}else if(P[Dt]===null){P[Dt]=Rt,Ut=Dt;break}if(Ut===-1)break}let pt=I[Ut];pt&&pt.connect(Rt)}}function nt(ot,bt){bt===null?ot.matrixWorld.copy(ot.matrix):ot.matrixWorld.multiplyMatrices(bt.matrixWorld,ot.matrix),ot.matrixWorldInverse.copy(ot.matrixWorld).invert()}this.updateCamera=function(ot){if(s===null)return;let bt=ot.near,Rt=ot.far;x.texture!==null&&(x.depthNear>0&&(bt=x.depthNear),x.depthFar>0&&(Rt=x.depthFar)),Z.near=G.near=N.near=bt,Z.far=G.far=N.far=Rt,(k!==Z.near||j!==Z.far)&&(s.updateRenderState({depthNear:Z.near,depthFar:Z.far}),k=Z.near,j=Z.far),Z.layers.mask=ot.layers.mask|6,N.layers.mask=Z.layers.mask&-5,G.layers.mask=Z.layers.mask&-3;let Ut=ot.parent,pt=Z.cameras;nt(Z,Ut);for(let Dt=0;Dt<pt.length;Dt++)nt(pt[Dt],Ut);Z.projectionMatrix.copy(N.projectionMatrix),Z.projectionMatrixInverse.copy(N.projectionMatrixInverse),z===null&&ot.isPerspectiveCamera&&(z={camera:ot,fov:ot.fov,zoom:ot.zoom}),at(ot,Z,Ut)};function at(ot,bt,Rt){Rt===null?ot.matrix.copy(bt.matrixWorld):(ot.matrix.copy(Rt.matrixWorld),ot.matrix.invert(),ot.matrix.multiply(bt.matrixWorld)),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.updateMatrixWorld(!0),ot.projectionMatrix.copy(bt.projectionMatrix),ot.projectionMatrixInverse.copy(bt.projectionMatrixInverse),ot.isPerspectiveCamera&&(ot.fov=ks*2*Math.atan(1/ot.projectionMatrix.elements[5]),ot.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(ot){l=ot,f!==null&&(f.fixedFoveation=ot),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=ot)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(Z)},this.getCameraTexture=function(ot){return p[ot]};let ht=null;function It(ot,bt){if(d=bt.getViewerPose(c||a),_=bt,d!==null){let Rt=d.views;m!==null&&(t.setRenderTargetFramebuffer(T,m.framebuffer),t.setRenderTarget(T));let Ut=!1;Rt.length!==Z.cameras.length&&(Z.cameras.length=0,Ut=!0);for(let Bt=0;Bt<Rt.length;Bt++){let qt=Rt[Bt],Kt=null;if(m!==null)Kt=m.getViewport(qt);else{let vt=g.getViewSubImage(f,qt);Kt=vt.viewport,Bt===0&&(t.setRenderTargetTextures(T,vt.colorTexture,vt.depthStencilTexture),t.setRenderTarget(T))}let lt=$[Bt];lt===void 0&&(lt=new hn,lt.layers.enable(Bt),lt.viewport=new Pe,$[Bt]=lt),lt.matrix.fromArray(qt.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(qt.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),Bt===0&&(Z.matrix.copy(lt.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),Ut===!0&&Z.cameras.push(lt)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){g=i.getBinding();let Bt=g.getDepthInformation(Rt[0]);Bt&&Bt.isValid&&Bt.texture&&x.init(Bt,s.renderState)}if(pt&&pt.includes("camera-access")&&S){t.state.unbindTexture(),g=i.getBinding();for(let Bt=0;Bt<Rt.length;Bt++){let qt=Rt[Bt].camera;if(qt){let Kt=p[qt];Kt||(Kt=new Dr,p[qt]=Kt);let lt=g.getCameraImage(qt);Kt.sourceTexture=lt}}}}for(let Rt=0;Rt<I.length;Rt++){let Ut=P[Rt],pt=I[Rt];Ut!==null&&pt!==void 0&&pt.update(Ut,bt,c||a)}ht&&ht(ot,bt),bt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:bt}),_=null}let Ot=new Ff;Ot.setAnimationLoop(It),this.setAnimationLoop=function(ot){ht=ot},this.dispose=function(){}}},xv=new Ee,qf=new ne;qf.set(-1,0,0,0,1,0,0,0,1);function _v(n,t){function e(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function i(x,p){p.color.getRGB(x.fogColor.value,Ph(n)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,M,C,T){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(x,p):p.isMeshLambertMaterial?(r(x,p),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(x,p),g(x,p)):p.isMeshPhongMaterial?(r(x,p),d(x,p),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(x,p),f(x,p),p.isMeshPhysicalMaterial&&m(x,p,T)):p.isMeshMatcapMaterial?(r(x,p),_(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),S(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(a(x,p),p.isLineDashedMaterial&&o(x,p)):p.isPointsMaterial?l(x,p,M,C):p.isSpriteMaterial?c(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,e(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===fn&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,e(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===fn&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,e(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,e(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let M=t.get(p),C=M.envMap,T=M.envMapRotation;C&&(x.envMap.value=C,x.envMapRotation.value.setFromMatrix4(xv.makeRotationFromEuler(T)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(qf),x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,x.aoMapTransform))}function a(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform))}function o(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function l(x,p,M,C){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*M,x.scale.value=C*.5,p.map&&(x.map.value=p.map,e(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function c(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function d(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function g(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function f(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function m(x,p,M){x.ior.value=p.ior,p.diffuseRoughness>0&&(x.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===fn&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.retroreflectivity>0&&(x.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=M.texture,x.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,x.specularIntensityMapTransform))}function _(x,p){p.matcap&&(x.matcap.value=p.matcap)}function S(x,p){let M=t.get(p).light;x.referencePosition.value.setFromMatrixPosition(M.matrixWorld),x.nearDistance.value=M.shadow.camera.near,x.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function yv(n,t,e,i){let s={},r={};function a(M,C){let T=C.program;i.uniformBlockBinding(M,T,s[M.id])}function o(M,C){let T=s[M.id];T===void 0&&(_(M),T=l(M),s[M.id]=T,M.addEventListener("dispose",x));let I=C.program;i.updateUBOMapping(M,I);let P=t.render.frame;r[M.id]!==P&&(c(M),r[M.id]=P)}function l(M){let C=n.createBuffer(),T=M.__size,I=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,C),n.bufferData(n.UNIFORM_BUFFER,T,I),n.bindBuffer(n.UNIFORM_BUFFER,null),C}function c(M){let C=s[M.id],T=M.uniforms,I=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,C);for(let P=0,y=T.length;P<y;P++){let E=T[P];if(Array.isArray(E))for(let z=0,N=E.length;z<N;z++)d(E[z],P,z,I);else d(E,P,0,I)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(M,C,T,I){if(f(M,C,T,I)===!0){let P=M.__offset,y=M.value;if(Array.isArray(y)){let E=0;for(let z=0;z<y.length;z++){let N=y[z],G=S(N,!0);g(N,M.__data,E),E+=G.storage/Float32Array.BYTES_PER_ELEMENT}}else g(y,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,P,M.__data)}}function g(M,C,T){typeof M=="number"||typeof M=="boolean"?C[T]=M:M.isMatrix3?(C[T]=M.elements[0],C[T+1]=M.elements[1],C[T+2]=M.elements[2],C[T+3]=0,C[T+4]=M.elements[3],C[T+5]=M.elements[4],C[T+6]=M.elements[5],C[T+7]=0,C[T+8]=M.elements[6],C[T+9]=M.elements[7],C[T+10]=M.elements[8],C[T+11]=0):ArrayBuffer.isView(M)?C.set(M.subarray(0,C.length-T),T):M.toArray(C,T)}function f(M,C,T,I){let P=M.value,y=C+"_"+T;if(Array.isArray(P)){I[y]===void 0&&(I[y]=[]);let E=I[y],z=!1;for(let N=0;N<P.length;N++)m(P[N],E,N)===!0&&(z=!0);return z}return m(P,I,y)}function m(M,C,T){if(C[T]===void 0)return typeof M=="number"||typeof M=="boolean"?C[T]=M:ArrayBuffer.isView(M)?C[T]=M.slice():C[T]=M.clone(),!0;{let I=C[T];if(typeof M=="number"||typeof M=="boolean"){if(I!==M)return C[T]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(I.equals(M)===!1)return I.copy(M),!0}}return!1}function _(M){let C=M.uniforms,T=0,I=16;for(let y=0,E=C.length;y<E;y++){let z=Array.isArray(C[y])?C[y]:[C[y]];for(let N=0,G=z.length;N<G;N++){let $=z[N],Z=Array.isArray($.value)?$.value:[$.value],k=Array.isArray(C[y])||Array.isArray($.value),j=T;for(let q=0,ft=Z.length;q<ft;q++){let nt=Z[q],at=S(nt,k),ht=T%I,It=ht%at.boundary,Ot=ht+It;T+=It,Ot!==0&&I-Ot<at.storage&&(T+=I-Ot),q===0&&(j=T),T+=at.storage}let et=$.type==="int"?Int32Array:$.type==="uint"?Uint32Array:Float32Array;$.__data=new et((T-j)/Float32Array.BYTES_PER_ELEMENT),$.__offset=j}}let P=T%I;return P>0&&(T+=I-P),M.__size=T,M.__cache={},this}function S(M,C){let T={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(T.boundary=4,T.storage=4):M.isVector2?(T.boundary=8,T.storage=8):M.isVector3||M.isColor?(T.boundary=16,T.storage=12):M.isVector4?(T.boundary=16,T.storage=16):M.isMatrix3?(T.boundary=16,T.storage=48):M.isMatrix4?(T.boundary=16,T.storage=64):M.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(T.boundary=16,T.storage=M.byteLength):Zt("WebGLRenderer: Unsupported uniform value type.",M),C===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function x(M){let C=M.target;C.removeEventListener("dispose",x),n.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function p(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:p}}var vv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ii=null;function Sv(){return ii===null&&(ii=new Eo(vv,16,16,$i,Xn),ii.name="DFG_LUT",ii.minFilter=un,ii.magFilter=un,ii.wrapS=Jn,ii.wrapT=Jn,ii.generateMipmaps=!1,ii.needsUpdate=!0),ii}var zl=class{constructor(t={}){let{canvas:e=ef(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:f=!1,outputBufferType:m=_n}=t;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=a;let S=m,x=new Set([sl,il,nl]),p=new Set([_n,$n,Qs,us,tl,el]),M=new Uint32Array(4),C=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[]},I=null,P=null,y=[],E=[],z=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,G=!1,$=null,Z=null,k=null,j=null;this._outputColorSpace=An;let et=0,q=0,ft=null,nt=-1,at=null,ht=new Pe,It=new Pe,Ot=null,ot=new ce(0),bt=0,Rt=e.width,Ut=e.height,pt=1,Dt=null,de=null,Bt=new Pe(0,0,Rt,Ut),qt=new Pe(0,0,Rt,Ut),Kt=!1,lt=new Ui,vt=new Ao,mt=!1,Mt=!1,st=new Ee,Jt=new X,kt=new Pe,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ee=!1;function _t(){return ft===null?pt:1}let B=i;function St(R,W){return e.getContext(R,W)}let Vt,se,xt,Yt,Pt,U,u,h,v,w,b,O,F,D,L,K,A,V,H,it,tt,ct,gt;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:g};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Et,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",ut,!1),B===null){let W="webgl2";if(B=St(W,R),B===null)throw St(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}zt()}catch(R){throw e.removeEventListener("webglcontextlost",Et,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),Qt("WebGLRenderer: "+R.message),R}function zt(){Vt=new L_(B),Vt.init(),tt=new pv(B,Vt),se=new S_(B,Vt,t,tt),xt=new dv(B,Vt),se.reversedDepthBuffer&&f&&xt.buffers.depth.setReversed(!0),Z=B.createFramebuffer(),k=B.createFramebuffer(),j=B.createFramebuffer(),Yt=new O_(B),Pt=new Ky,U=new fv(B,Vt,xt,Pt,se,tt,Yt),u=new P_(N),h=new Fg(B),ct=new y_(B,h),v=new N_(B,h,Yt,ct),w=new F_(B,v,h,ct,Yt),V=new U_(B,se,U),L=new M_(Pt),b=new Jy(N,u,Vt,se,ct,L),O=new _v(N,Pt),F=new tv,D=new av(Vt),A=new __(N,u,xt,w,_,l),K=new uv(N,w,se),gt=new yv(B,Yt,se,xt),H=new v_(B,Vt,Yt),it=new D_(B,Vt,Yt),Yt.programs=b.programs,N.capabilities=se,N.extensions=Vt,N.properties=Pt,N.renderLists=F,N.shadowMap=K,N.state=xt,N.info=Yt}S!==_n&&(z=new z_(S,e.width,e.height,o,s,r));let dt=new jh(N,B);this.xr=dt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let R=Vt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Vt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(R){R!==void 0&&(pt=R,this.setSize(Rt,Ut,!1))},this.getSize=function(R){return R.set(Rt,Ut)},this.setSize=function(R,W,rt=!0){if(dt.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}Rt=R,Ut=W,e.width=Math.floor(R*pt),e.height=Math.floor(W*pt),rt===!0&&(e.style.width=R+"px",e.style.height=W+"px"),z!==null&&z.setSize(e.width,e.height),this.setViewport(0,0,R,W)},this.getDrawingBufferSize=function(R){return R.set(Rt*pt,Ut*pt).floor()},this.setDrawingBufferSize=function(R,W,rt){Rt=R,Ut=W,pt=rt,e.width=Math.floor(R*rt),e.height=Math.floor(W*rt),this.setViewport(0,0,R,W)},this.setEffects=function(R){if(S===_n){Qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let W=0;W<R.length;W++)if(R[W].isOutputPass===!0){Zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(ht)},this.getViewport=function(R){return R.copy(Bt)},this.setViewport=function(R,W,rt,J){R.isVector4?Bt.set(R.x,R.y,R.z,R.w):Bt.set(R,W,rt,J),xt.viewport(ht.copy(Bt).multiplyScalar(_t()).round())},this.getScissor=function(R){return R.copy(qt)},this.setScissor=function(R,W,rt,J){R.isVector4?qt.set(R.x,R.y,R.z,R.w):qt.set(R,W,rt,J),xt.scissor(It.copy(qt).multiplyScalar(_t()).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(R){xt.setScissorTest(Kt=R)},this.setOpaqueSort=function(R){Dt=R},this.setTransparentSort=function(R){de=R},this.getClearColor=function(R){return R.copy(A.getClearColor())},this.setClearColor=function(){A.setClearColor(...arguments)},this.getClearAlpha=function(){return A.getClearAlpha()},this.setClearAlpha=function(){A.setClearAlpha(...arguments)},this.clear=function(R=!0,W=!0,rt=!0){let J=0;if(R){let Q=!1;if(ft!==null){let wt=ft.texture.format;Q=x.has(wt)}if(Q){let wt=ft.texture.type,Ht=p.has(wt),Tt=A.getClearColor(),Nt=A.getClearAlpha(),Xt=Tt.r,ae=Tt.g,fe=Tt.b;Ht?(M[0]=Xt,M[1]=ae,M[2]=fe,M[3]=Nt,B.clearBufferuiv(B.COLOR,0,M)):(C[0]=Xt,C[1]=ae,C[2]=fe,C[3]=Nt,B.clearBufferiv(B.COLOR,0,C))}else J|=B.COLOR_BUFFER_BIT}W&&(J|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),rt&&(J|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&B.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),$=R},this.dispose=function(){e.removeEventListener("webglcontextlost",Et,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),A.dispose(),F.dispose(),D.dispose(),U.dispose(),Pt.dispose(),u.dispose(),w.dispose(),v.dispose(),ct.dispose(),gt.dispose(),b.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",mn),dt.removeEventListener("sessionend",Sn),Fn.stop()};function Et(R){R.preventDefault(),Th("WebGLRenderer: Context Lost."),G=!0}function Ft(){Th("WebGLRenderer: Context Restored."),G=!1;let R=Yt.autoReset,W=K.enabled,rt=K.autoUpdate,J=K.needsUpdate,Q=K.type;zt(),Yt.autoReset=R,K.enabled=W,K.autoUpdate=rt,K.needsUpdate=J,K.type=Q}function ut(R){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Gt(R){let W=R.target;W.removeEventListener("dispose",Gt),re(W)}function re(R){ye(R),Pt.remove(R)}function ye(R){let W=Pt.get(R).programs;W!==void 0&&(W.forEach(function(rt){b.releaseProgram(rt)}),R.isShaderMaterial&&b.releaseShaderCache(R))}this.renderBufferDirect=function(R,W,rt,J,Q,wt){W===null&&(W=ie);let Ht=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Tt=Gp(R,W,rt,J,Q);xt.setMaterial(J,Ht);let Nt=rt.index,Xt=1;if(J.wireframe===!0){if(Nt=v.getWireframeAttribute(rt),Nt===void 0)return;Xt=2}let ae=rt.drawRange,fe=rt.attributes.position,$t=ae.start*Xt,pe=(ae.start+ae.count)*Xt;wt!==null&&($t=Math.max($t,wt.start*Xt),pe=Math.min(pe,(wt.start+wt.count)*Xt)),Nt!==null?($t=Math.max($t,0),pe=Math.min(pe,Nt.count)):fe!=null&&($t=Math.max($t,0),pe=Math.min(pe,fe.count));let Be=pe-$t;if(Be<0||Be===1/0)return;ct.setup(Q,J,Tt,rt,Nt);let we,Ae=H;if(Nt!==null&&(we=h.get(Nt),Ae=it,Ae.setIndex(we)),Q.isMesh)J.wireframe===!0?(xt.setLineWidth(J.wireframeLinewidth*_t()),Ae.setMode(B.LINES)):Ae.setMode(B.TRIANGLES);else if(Q.isLine){let Ke=J.linewidth;Ke===void 0&&(Ke=1),xt.setLineWidth(Ke*_t()),Q.isLineSegments?Ae.setMode(B.LINES):Q.isLineLoop?Ae.setMode(B.LINE_LOOP):Ae.setMode(B.LINE_STRIP)}else Q.isPoints?Ae.setMode(B.POINTS):Q.isSprite&&Ae.setMode(B.TRIANGLES);if(Q.isBatchedMesh)if(Vt.get("WEBGL_multi_draw"))Ae.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let Ke=Q._multiDrawStarts,Wt=Q._multiDrawCounts,an=Q._multiDrawCount,ve=Nt?h.get(Nt).bytesPerElement:1,qi=Pt.get(J).currentProgram.getUniforms();for(let Qe=0;Qe<an;Qe++)qi.setValue(B,"_gl_DrawID",Qe),Ae.render(Ke[Qe]/ve,Wt[Qe])}else if(Q.isInstancedMesh)Ae.renderInstances($t,Be,Q.count);else if(rt.isInstancedBufferGeometry){let Ke=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Wt=Math.min(rt.instanceCount,Ke);Ae.renderInstances($t,Be,Wt)}else Ae.render($t,Be)};function Re(R,W,rt,J){$!==null&&R.isNodeMaterial&&$.setObject(J,R),mt===!0&&L.setState(R,rt,!1),R.transparent===!0&&R.side===Dn&&R.forceSinglePass===!1?(R.side=fn,R.needsUpdate=!0,lr(R,W,J),R.side=Hi,R.needsUpdate=!0,lr(R,W,J),R.side=Dn):lr(R,W,J)}this.compile=function(R,W,rt=null){rt===null&&(rt=R),$!==null&&$.renderStart(R,W,rt),P=D.get(rt),P.init(W),E.push(P),rt.traverseVisible(function(Q){Q.isLight&&Q.layers.test(W.layers)&&(P.pushLight(Q),Q.castShadow&&P.pushShadow(Q))}),R!==rt&&R.traverseVisible(function(Q){Q.isLight&&Q.layers.test(W.layers)&&(P.pushLight(Q),Q.castShadow&&P.pushShadow(Q))}),P.setupLights(),$!==null&&$.updateLights(P.state.lightsArray),Mt=this.localClippingEnabled,mt=L.init(this.clippingPlanes,Mt),mt===!0&&L.setGlobalState(this.clippingPlanes,W),$!==null&&K.render(P.state.shadowsArray,rt,W);let J=new Set;return R.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let wt=Q.material;if(wt)if(Array.isArray(wt))for(let Ht=0;Ht<wt.length;Ht++){let Tt=wt[Ht];Re(Tt,rt,W,Q),J.add(Tt)}else Re(wt,rt,W,Q),J.add(wt)}),P=E.pop(),$!==null&&$.renderEnd(),J},this.compileAsync=function(R,W,rt=null){let J=this.compile(R,W,rt);return new Promise(Q=>{function wt(){if(J.forEach(function(Ht){let Nt=Pt.get(Ht).currentProgram;(Nt===void 0||Nt.isReady())&&J.delete(Ht)}),J.size===0){Q(R);return}setTimeout(wt,10)}Vt.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let Ie=null;function Te(R){Ie&&Ie(R)}function mn(){Fn.stop()}function Sn(){Fn.start()}let Fn=new Ff;Fn.setAnimationLoop(Te),typeof self<"u"&&Fn.setContext(self),this.setAnimationLoop=function(R){Ie=R,dt.setAnimationLoop(R),R===null?Fn.stop():Fn.start()},dt.addEventListener("sessionstart",mn),dt.addEventListener("sessionend",Sn),this.render=function(R,W){if(W!==void 0&&W.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;$!==null&&$.renderStart(R,W);let rt=dt.enabled===!0&&dt.isPresenting===!0,J=z!==null&&(ft===null||rt)&&z.begin(N,ft);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(W),W=dt.getCamera()),R.isScene===!0&&R.onBeforeRender(N,R,W,ft),P=D.get(R,E.length),P.init(W),P.state.textureUnits=U.getTextureUnits(),E.push(P),st.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?vt.setFromArrayCamera(W):lt.setFromProjectionMatrix(st,Ln,W.reversedDepth),Mt=this.localClippingEnabled,mt=L.init(this.clippingPlanes,Mt),I=F.get(R,y.length),I.init(),y.push(I),this.info.render.frame++,dt.enabled===!0&&dt.isPresenting===!0){let Ht=N.xr.getDepthSensingMesh();Ht!==null&&Xi(Ht,W,-1/0,N.sortObjects)}Xi(R,W,0,N.sortObjects),I.finish(),$!==null&&$.updateLights(P.state.lightsArray),N.sortObjects===!0&&I.sort(Dt,de),ee=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,ee&&A.addToRenderList(I,R),this.info.autoReset===!0&&this.info.reset(),mt===!0&&L.beginShadows();let Q=P.state.shadowsArray;if(K.render(Q,R,W),mt===!0&&L.endShadows(),(J&&z.hasRenderPass())===!1){let Ht=I.opaque,Tt=I.transmissive;if(P.setupLights(),W.isArrayCamera){let Nt=W.cameras;if(Tt.length>0)for(let Xt=0,ae=Nt.length;Xt<ae;Xt++){let fe=Nt[Xt];ya(Ht,Tt,R,fe)}ee&&A.render(R);for(let Xt=0,ae=Nt.length;Xt<ae;Xt++){let fe=Nt[Xt];ys(I,R,fe,fe.viewport)}}else Tt.length>0&&ya(Ht,Tt,R,W),ee&&A.render(R),ys(I,R,W)}ft!==null&&q===0&&(U.updateMultisampleRenderTarget(ft),U.updateRenderTargetMipmap(ft)),J&&z.end(N),R.isScene===!0&&R.onAfterRender(N,R,W),ct.resetDefaultState(),nt=-1,at=null,E.pop(),E.length>0?(P=E[E.length-1],U.setTextureUnits(P.state.textureUnits),mt===!0&&L.setGlobalState(N.clippingPlanes,P.state.camera)):P=null,y.pop(),y.length>0?I=y[y.length-1]:I=null,$!==null&&$.renderEnd()};function Xi(R,W,rt,J){if(R.visible===!1)return;if(R.layers.test(W.layers)){if(R.isGroup)rt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(W);else if(R.isLight)P.pushLight(R),R.castShadow&&P.pushShadow(R);else if(R.isSprite){let Ht=W.isArrayCamera?vt:lt;if(!R.frustumCulled||R.intersectsFrustum(Ht)){J&&kt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(st);let Tt=w.update(R),Nt=R.material;Nt.visible&&I.push(R,Tt,Nt,rt,kt.z,null,W)}}else if(R.isMesh||R.isLine||R.isPoints){let Ht=W.isArrayCamera?vt:lt;if(!R.frustumCulled||R.intersectsFrustum(Ht)){let Tt=w.update(R),Nt=R.material;if(J&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),kt.copy(R.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),kt.copy(Tt.boundingSphere.center)),kt.applyMatrix4(R.matrixWorld).applyMatrix4(st)),Array.isArray(Nt)){let Xt=Tt.groups;for(let ae=0,fe=Xt.length;ae<fe;ae++){let $t=Xt[ae],pe=Nt[$t.materialIndex];pe&&pe.visible&&I.push(R,Tt,pe,rt,kt.z,$t,W)}}else Nt.visible&&I.push(R,Tt,Nt,rt,kt.z,null,W)}}}let wt=R.children;for(let Ht=0,Tt=wt.length;Ht<Tt;Ht++)Xi(wt[Ht],W,rt,J)}function ys(R,W,rt,J){let{opaque:Q,transmissive:wt,transparent:Ht}=R;P.setupLightsView(rt),mt===!0&&L.setGlobalState(N.clippingPlanes,rt),J&&xt.viewport(ht.copy(J)),Q.length>0&&va(Q,W,rt),wt.length>0&&va(wt,W,rt),Ht.length>0&&va(Ht,W,rt),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function ya(R,W,rt,J){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[J.id]===void 0){let $t=Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[J.id]=new wn(1,1,{generateMipmaps:!0,type:$t?Xn:_n,minFilter:vi,samples:Math.max(4,se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:me.workingColorSpace})}let wt=P.state.transmissionRenderTarget[J.id],Ht=J.viewport||ht;wt.setSize(Ht.z*N.transmissionResolutionScale,Ht.w*N.transmissionResolutionScale);let Tt=N.getRenderTarget(),Nt=N.getActiveCubeFace(),Xt=N.getActiveMipmapLevel();N.setRenderTarget(wt),N.getClearColor(ot),bt=N.getClearAlpha(),bt<1&&N.setClearColor(16777215,.5),N.clear(),ee&&A.render(rt);let ae=N.toneMapping;N.toneMapping=ni;let fe=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),P.setupLightsView(J),mt===!0&&L.setGlobalState(N.clippingPlanes,J),va(R,rt,J),U.updateMultisampleRenderTarget(wt),U.updateRenderTargetMipmap(wt),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let pe=0,Be=W.length;pe<Be;pe++){let we=W[pe],{object:Ae,geometry:Ke,material:Wt,group:an}=we;if(Wt.side===Dn&&Ae.layers.test(J.layers)){let ve=Wt.side;Wt.side=fn,Wt.needsUpdate=!0,du(Ae,rt,J,Ke,Wt,an),Wt.side=ve,Wt.needsUpdate=!0,$t=!0}}$t===!0&&(U.updateMultisampleRenderTarget(wt),U.updateRenderTargetMipmap(wt))}N.setRenderTarget(Tt,Nt,Xt),N.setClearColor(ot,bt),fe!==void 0&&(J.viewport=fe),N.toneMapping=ae}function va(R,W,rt){let J=W.isScene===!0?W.overrideMaterial:null;for(let Q=0,wt=R.length;Q<wt;Q++){let Ht=R[Q],{object:Tt,geometry:Nt,group:Xt}=Ht,ae=Ht.material;ae.allowOverride===!0&&J!==null&&(ae=J),Tt.layers.test(rt.layers)&&du(Tt,W,rt,Nt,ae,Xt)}}function du(R,W,rt,J,Q,wt){$!==null&&Q.isNodeMaterial&&$.setObject(R,Q),R.onBeforeRender(N,W,rt,J,Q,wt),R.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Q.onBeforeRender(N,W,rt,J,R,wt),Q.transparent===!0&&Q.side===Dn&&Q.forceSinglePass===!1?(Q.side=fn,Q.needsUpdate=!0,N.renderBufferDirect(rt,W,J,Q,R,wt),Q.side=Hi,Q.needsUpdate=!0,N.renderBufferDirect(rt,W,J,Q,R,wt),Q.side=Dn):N.renderBufferDirect(rt,W,J,Q,R,wt),R.onAfterRender(N,W,rt,J,Q,wt)}function fu(R){let W=0;for(let rt of R)rt.texture!==null&&W++;return W}function lr(R,W,rt){W.isScene!==!0&&(W=ie);let J=Pt.get(R),Q=P.state.lights,wt=P.state.shadowsArray,Ht=Q.state.version,Tt=b.getParameters(R,Q.state,wt,W,rt,P.state.lightProbeGridArray),Nt=b.getProgramCacheKey(Tt),Xt=J.programs;J.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?W.environment:null,J.fog=W.fog;let ae=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;J.envMap=u.get(R.envMap||J.environment,ae),J.envMapRotation=J.environment!==null&&R.envMap===null?W.environmentRotation:R.envMapRotation,Xt===void 0&&(R.addEventListener("dispose",Gt),Xt=new Map,J.programs=Xt,J.programVariants=new Map);let fe=Xt.get(Nt);if(fe!==void 0){if(J.currentProgram===fe&&J.lightsStateVersion===Ht)return mu(R,Tt),fe}else Tt.uniforms=b.getUniforms(R),$!==null&&R.isNodeMaterial&&$.build(R,rt,Tt),R.onBeforeCompile(Tt,N),fe=b.acquireProgram(Tt,Nt),Xt.set(Nt,fe),J.uniforms=Tt.uniforms;let $t=J.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&($t.clippingPlanes=L.uniform),mu(R,Tt),J.needsLights=$p(R),J.lightsStateVersion=Ht,J.needsLights&&($t.ambientLightColor.value=Q.state.ambient,$t.lightProbe.value=Q.state.probe,$t.sunLights.value=Q.state.sun,$t.sunLightShadows.value=Q.state.sunShadow,$t.directionalLights.value=Q.state.directional,$t.directionalLightShadows.value=Q.state.directionalShadow,$t.spotLights.value=Q.state.spot,$t.spotLightShadows.value=Q.state.spotShadow,$t.rectAreaLights.value=Q.state.rectArea,$t.ltc_1.value=Q.state.rectAreaLTC1,$t.ltc_2.value=Q.state.rectAreaLTC2,$t.pointLights.value=Q.state.point,$t.pointLightShadows.value=Q.state.pointShadow,$t.hemisphereLights.value=Q.state.hemi,$t.sunShadowMatrix.value=Q.state.sunShadowMatrix,$t.sunShadowCascade.value=Q.state.sunShadowCascade,$t.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,$t.spotLightMatrix.value=Q.state.spotLightMatrix,$t.spotLightMap.value=Q.state.spotLightMap,$t.pointShadowMatrix.value=Q.state.pointShadowMatrix),J.numLightProbeGrids=fu(P.state.lightProbeGridArray),J.currentProgram=fe,J.uniformsList=null,fe}function Vp(R,W,rt,J,Q){let wt=Pt.get(R),Ht=wt.currentProgram.id+","+J+","+Q,Tt=wt.programVariants.get(Ht);return Tt===void 0?(Tt=lr(R,W,rt),wt.programVariants.set(Ht,Tt)):(wt.currentProgram=Tt,wt.uniformsList=null,wt.outputColorSpace=J,wt.toneMapping=Q),Tt}function pu(R){if(R.uniformsList===null){let W=R.currentProgram.getUniforms();R.uniformsList=tr.seqWithValue(W.seq,R.uniforms)}return R.uniformsList}function mu(R,W){let rt=Pt.get(R);rt.outputColorSpace=W.outputColorSpace,rt.batching=W.batching,rt.batchingColor=W.batchingColor,rt.instancing=W.instancing,rt.instancingColor=W.instancingColor,rt.instancingMorph=W.instancingMorph,rt.skinning=W.skinning,rt.morphTargets=W.morphTargets,rt.morphNormals=W.morphNormals,rt.morphColors=W.morphColors,rt.morphTargetsCount=W.morphTargetsCount,rt.numClippingPlanes=W.numClippingPlanes,rt.numIntersection=W.numClipIntersection,rt.vertexAlphas=W.vertexAlphas,rt.vertexTangents=W.vertexTangents,rt.toneMapping=W.toneMapping}function Gp(R,W,rt,J,Q){W.isScene!==!0&&(W=ie),U.resetTextureUnits();let wt=W.fog,Ht=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?W.environment:null,Tt=ft===null?N.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:me.workingColorSpace,Nt=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Xt=u.get(J.envMap||Ht,Nt),ae=J.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,fe=!!rt.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),$t=!!rt.morphAttributes.position,pe=!!rt.morphAttributes.normal,Be=!!rt.morphAttributes.color,we=ni;J.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(we=N.toneMapping);let Ae=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,Ke=Ae!==void 0?Ae.length:0,Wt=Pt.get(J),an=P.state.lights;if(mt===!0&&(Mt===!0||R!==at)){let Le=R===at&&J.id===nt;L.setState(J,R,Le)}let ve=!1,qi=!1;J.version===Wt.__version?Wt.needsLights&&Wt.lightsStateVersion!==an.state.version||Q.isBatchedMesh&&Wt.batching===!1||!Q.isBatchedMesh&&Wt.batching===!0||Q.isBatchedMesh&&Wt.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Wt.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Wt.instancing===!1||!Q.isInstancedMesh&&Wt.instancing===!0||Q.isSkinnedMesh&&Wt.skinning===!1||!Q.isSkinnedMesh&&Wt.skinning===!0||Q.isInstancedMesh&&Wt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Wt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Wt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Wt.instancingMorph===!1&&Q.morphTexture!==null||Wt.envMap!==Xt||J.fog===!0&&Wt.fog!==wt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==L.numPlanes||Wt.numIntersection!==L.numIntersection)||Wt.vertexAlphas!==ae||Wt.vertexTangents!==fe||Wt.morphTargets!==$t||Wt.morphNormals!==pe||Wt.morphColors!==Be||Wt.morphTargetsCount!==Ke||Wt.numLightProbeGrids!==fu(P.state.lightProbeGridArray)?ve=!0:(Wt.outputColorSpace!==Tt||Wt.toneMapping!==we)&&(qi=!0):(ve=!0,Wt.__version=J.version);let Qe=Wt.currentProgram;(ve===!0||qi===!0)&&(Qe=qi===!0?Vp(J,W,Q,Tt,we):lr(J,W,Q),$&&J.isNodeMaterial&&$.onUpdateProgram(J,Qe,Wt));let Sa=!1,Ai=!1,Yi=!1,_e=Qe.getUniforms(),je=Wt.uniforms;if(xt.useProgram(Qe.program)&&(Sa=!0,Ai=!0,Yi=!0),J.id!==nt&&(nt=J.id,Ai=!0),Sa||at!==R){xt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),_e.setValue(B,"projectionMatrix",R.projectionMatrix),_e.setValue(B,"viewMatrix",R.matrixWorldInverse);let Xe=_e.map.cameraPosition;Xe!==void 0&&Xe.setValue(B,Jt.setFromMatrixPosition(R.matrixWorld)),se.logarithmicDepthBuffer&&_e.setValue(B,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&_e.setValue(B,"isOrthographic",R.isOrthographicCamera===!0),at!==R&&(at=R,Ai=!0,Yi=!0)}if(Wt.needsLights&&(an.state.sunShadowMap.length>0&&_e.setValue(B,"sunShadowMap",an.state.sunShadowMap,U),an.state.directionalShadowMap.length>0&&_e.setValue(B,"directionalShadowMap",an.state.directionalShadowMap,U),an.state.spotShadowMap.length>0&&_e.setValue(B,"spotShadowMap",an.state.spotShadowMap,U),an.state.pointShadowMap.length>0&&_e.setValue(B,"pointShadowMap",an.state.pointShadowMap,U)),Q.isSkinnedMesh){_e.setOptional(B,Q,"bindMatrix"),_e.setOptional(B,Q,"bindMatrixInverse");let Le=Q.skeleton;Le&&(Le.boneTexture===null&&Le.computeBoneTexture(),_e.setValue(B,"boneTexture",Le.boneTexture,U))}Q.isBatchedMesh&&(_e.setOptional(B,Q,"batchingTexture"),_e.setValue(B,"batchingTexture",Q._matricesTexture,U),_e.setOptional(B,Q,"batchingIdTexture"),_e.setValue(B,"batchingIdTexture",Q._indirectTexture,U),_e.setOptional(B,Q,"batchingColorTexture"),Q._colorsTexture!==null&&_e.setValue(B,"batchingColorTexture",Q._colorsTexture,U));let Bn=rt.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&V.update(Q,rt,Qe),(Ai||Wt.receiveShadow!==Q.receiveShadow)&&(Wt.receiveShadow=Q.receiveShadow,_e.setValue(B,"receiveShadow",Q.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&W.environment!==null&&(je.envMapIntensity.value=W.environmentIntensity),je.dfgLUT!==void 0&&(je.dfgLUT.value=Sv()),Ai){if(_e.setValue(B,"toneMappingExposure",N.toneMappingExposure),Wt.needsLights&&Hp(je,Yi),wt&&J.fog===!0&&O.refreshFogUniforms(je,wt),O.refreshMaterialUniforms(je,J,pt,Ut,P.state.transmissionRenderTarget[R.id]),Wt.needsLights&&Wt.numLightProbeGrids>0){let Le=T,Xe=0;for(let ai of P.state.lightProbeGridArray)ai.texture!==null&&(Le.textures[Xe]=ai.texture,Le.min[Xe]=ai.boundingBox.min,Le.max[Xe]=ai.boundingBox.max,Le.resolution[Xe]=ai.resolution,Xe++);for(let ai in Le)Le[ai].length=Xe;je.probesSH.value=Le.textures,je.probesMin.value=Le.min,je.probesMax.value=Le.max,je.probesResolution.value=Le.resolution}tr.upload(B,pu(Wt),je,U)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(tr.upload(B,pu(Wt),je,U),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&_e.setValue(B,"center",Q.center),_e.setValue(B,"modelViewMatrix",Q.modelViewMatrix),_e.setValue(B,"normalMatrix",Q.normalMatrix),_e.setValue(B,"modelMatrix",Q.matrixWorld),J.uniformsGroups!==void 0){let Le=J.uniformsGroups;for(let Xe=0,ai=Le.length;Xe<ai;Xe++){let xu=Le[Xe];gt.update(xu,Qe),gt.bind(xu,Qe)}}return Qe}function Hp(R,W){R.ambientLightColor.needsUpdate=W,R.lightProbe.needsUpdate=W,R.sunLights.needsUpdate=W,R.sunLightShadows.needsUpdate=W,R.directionalLights.needsUpdate=W,R.directionalLightShadows.needsUpdate=W,R.pointLights.needsUpdate=W,R.pointLightShadows.needsUpdate=W,R.spotLights.needsUpdate=W,R.spotLightShadows.needsUpdate=W,R.rectAreaLights.needsUpdate=W,R.hemisphereLights.needsUpdate=W}function $p(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return et},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return ft},this.setRenderTargetTextures=function(R,W,rt){let J=Pt.get(R);J.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Pt.get(R.texture).__webglTexture=W,Pt.get(R.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:rt,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,W){let rt=Pt.get(R);rt.__webglFramebuffer=W,rt.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(R,W=0,rt=0){ft=R,et=W,q=rt;let J=null,Q=!1,wt=!1;if(R){let Tt=Pt.get(R);if(Tt.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(B.FRAMEBUFFER,Tt.__webglFramebuffer),ht.copy(R.viewport),It.copy(R.scissor),Ot=R.scissorTest,xt.viewport(ht),xt.scissor(It),xt.setScissorTest(Ot),nt=-1;return}else if(Tt.__webglFramebuffer===void 0)U.setupRenderTarget(R);else if(Tt.__hasExternalTextures)U.rebindTextures(R,Pt.get(R.texture).__webglTexture,Pt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ae=R.depthTexture;if(Tt.__boundDepthTexture!==ae){if(ae!==null&&Pt.has(ae)&&(R.width!==ae.image.width||R.height!==ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(R)}}let Nt=R.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(wt=!0);let Xt=Pt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Xt[W])?J=Xt[W][rt]:J=Xt[W],Q=!0):R.samples>0&&U.useMultisampledRTT(R)===!1?J=Pt.get(R).__webglMultisampledFramebuffer:Array.isArray(Xt)?J=Xt[rt]:J=Xt,ht.copy(R.viewport),It.copy(R.scissor),Ot=R.scissorTest}else ht.copy(Bt).multiplyScalar(pt).floor(),It.copy(qt).multiplyScalar(pt).floor(),Ot=Kt;if(rt!==0&&(J=Z),xt.bindFramebuffer(B.FRAMEBUFFER,J)&&xt.drawBuffers(R,J),xt.viewport(ht),xt.scissor(It),xt.setScissorTest(Ot),Q){let Tt=Pt.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+W,Tt.__webglTexture,rt)}else if(wt){let Tt=W;for(let Nt=0;Nt<R.textures.length;Nt++){let Xt=Pt.get(R.textures[Nt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Nt,Xt.__webglTexture,rt,Tt)}}else if(R!==null&&rt!==0){let Tt=Pt.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Tt.__webglTexture,rt)}nt=-1};function gu(R){let W=Pt.get(R);return(W.__readFormat!==R.format||W.__readType!==R.type)&&(W.__readFormat=R.format,W.__readType=R.type,W.__formatReadable=se.textureFormatReadable(R.format),W.__typeReadable=se.textureTypeReadable(R.type)),W}this.readRenderTargetPixels=function(R,W,rt,J,Q,wt,Ht,Tt=0){if(!(R&&R.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=Pt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ht!==void 0&&(Nt=Nt[Ht],Array.isArray(Nt)&&(Nt=Nt[0])),Nt){xt.bindFramebuffer(B.FRAMEBUFFER,Nt);try{let Xt=R.textures[Tt],ae=Xt.format,fe=Xt.type;R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Tt);let $t=gu(Xt);if($t.__formatReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($t.__typeReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=R.width-J&&rt>=0&&rt<=R.height-Q&&B.readPixels(W,rt,J,Q,tt.convert(ae),tt.convert(fe),wt)}finally{let Xt=ft!==null?Pt.get(ft).__webglFramebuffer:null;xt.bindFramebuffer(B.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(R,W,rt,J,Q,wt,Ht,Tt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=Pt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ht!==void 0&&(Nt=Nt[Ht],Array.isArray(Nt)&&(Nt=Nt[0])),Nt)if(W>=0&&W<=R.width-J&&rt>=0&&rt<=R.height-Q){xt.bindFramebuffer(B.FRAMEBUFFER,Nt);let Xt=R.textures[Tt],ae=Xt.format,fe=Xt.type;R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Tt);let $t=gu(Xt);if($t.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($t.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pe=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,pe),B.bufferData(B.PIXEL_PACK_BUFFER,wt.byteLength,B.STREAM_READ),B.readPixels(W,rt,J,Q,tt.convert(ae),tt.convert(fe),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let Be=ft!==null?Pt.get(ft).__webglFramebuffer:null;xt.bindFramebuffer(B.FRAMEBUFFER,Be);let we=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await sf(B,we,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,pe),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,wt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(pe),B.deleteSync(we),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,W=null,rt=0){let J=Math.pow(2,-rt),Q=Math.floor(R.image.width*J),wt=Math.floor(R.image.height*J),Ht=W!==null?W.x:0,Tt=W!==null?W.y:0;U.setTexture2D(R,0),B.copyTexSubImage2D(B.TEXTURE_2D,rt,0,0,Ht,Tt,Q,wt),xt.unbindTexture()},this.copyTextureToTexture=function(R,W,rt=null,J=null,Q=0,wt=0){let Ht,Tt,Nt,Xt,ae,fe,$t,pe,Be,we=R.isCompressedTexture?R.mipmaps[wt]:R.image;if(rt!==null)Ht=rt.max.x-rt.min.x,Tt=rt.max.y-rt.min.y,Nt=rt.isBox3?rt.max.z-rt.min.z:1,Xt=rt.min.x,ae=rt.min.y,fe=rt.isBox3?rt.min.z:0;else{let _e=Math.pow(2,-Q);Ht=Math.floor(we.width*_e),Tt=Math.floor(we.height*_e),R.isDataArrayTexture?Nt=we.depth:R.isData3DTexture?Nt=Math.floor(we.depth*_e):Nt=1,Xt=0,ae=0,fe=0}J!==null?($t=J.x,pe=J.y,Be=J.z):($t=0,pe=0,Be=0);let Ae=tt.convert(W.format),Ke=tt.convert(W.type),Wt;W.isData3DTexture?(U.setTexture3D(W,0),Wt=B.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(U.setTexture2DArray(W,0),Wt=B.TEXTURE_2D_ARRAY):(U.setTexture2D(W,0),Wt=B.TEXTURE_2D),xt.activeTexture(B.TEXTURE0),xt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,W.flipY),xt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),xt.pixelStorei(B.UNPACK_ALIGNMENT,W.unpackAlignment);let an=xt.getParameter(B.UNPACK_ROW_LENGTH),ve=xt.getParameter(B.UNPACK_IMAGE_HEIGHT),qi=xt.getParameter(B.UNPACK_SKIP_PIXELS),Qe=xt.getParameter(B.UNPACK_SKIP_ROWS),Sa=xt.getParameter(B.UNPACK_SKIP_IMAGES);xt.pixelStorei(B.UNPACK_ROW_LENGTH,we.width),xt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,we.height),xt.pixelStorei(B.UNPACK_SKIP_PIXELS,Xt),xt.pixelStorei(B.UNPACK_SKIP_ROWS,ae),xt.pixelStorei(B.UNPACK_SKIP_IMAGES,fe);let Ai=R.isDataArrayTexture||R.isData3DTexture,Yi=W.isDataArrayTexture||W.isData3DTexture;if(R.isDepthTexture){let _e=Pt.get(R),je=Pt.get(W),Bn=Pt.get(_e.__renderTarget),Le=Pt.get(je.__renderTarget);xt.bindFramebuffer(B.READ_FRAMEBUFFER,Bn.__webglFramebuffer),xt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Xe=0;Xe<Nt;Xe++)Ai&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Pt.get(R).__webglTexture,Q,fe+Xe),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Pt.get(W).__webglTexture,wt,Be+Xe)),B.blitFramebuffer(Xt,ae,Xt+Ht,ae+Tt,$t,pe,$t+Ht,pe+Tt,B.DEPTH_BUFFER_BIT,B.NEAREST);xt.bindFramebuffer(B.READ_FRAMEBUFFER,null),xt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Q!==0||R.isRenderTargetTexture||Pt.has(R)){let _e=Pt.get(R),je=Pt.get(W);xt.bindFramebuffer(B.READ_FRAMEBUFFER,k),xt.bindFramebuffer(B.DRAW_FRAMEBUFFER,j);for(let Bn=0;Bn<Nt;Bn++)Ai?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,_e.__webglTexture,Q,fe+Bn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,_e.__webglTexture,Q),Yi?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,je.__webglTexture,wt,Be+Bn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,je.__webglTexture,wt),Q!==0?B.blitFramebuffer(Xt,ae,Xt+Ht,ae+Tt,$t,pe,$t+Ht,pe+Tt,B.COLOR_BUFFER_BIT,B.NEAREST):Yi?B.copyTexSubImage3D(Wt,wt,$t,pe,Be+Bn,Xt,ae,Ht,Tt):B.copyTexSubImage2D(Wt,wt,$t,pe,Xt,ae,Ht,Tt);xt.bindFramebuffer(B.READ_FRAMEBUFFER,null),xt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Yi?R.isDataTexture||R.isData3DTexture?B.texSubImage3D(Wt,wt,$t,pe,Be,Ht,Tt,Nt,Ae,Ke,we.data):W.isCompressedArrayTexture?B.compressedTexSubImage3D(Wt,wt,$t,pe,Be,Ht,Tt,Nt,Ae,we.data):B.texSubImage3D(Wt,wt,$t,pe,Be,Ht,Tt,Nt,Ae,Ke,we):R.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,wt,$t,pe,Ht,Tt,Ae,Ke,we.data):R.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,wt,$t,pe,we.width,we.height,Ae,we.data):B.texSubImage2D(B.TEXTURE_2D,wt,$t,pe,Ht,Tt,Ae,Ke,we);xt.pixelStorei(B.UNPACK_ROW_LENGTH,an),xt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ve),xt.pixelStorei(B.UNPACK_SKIP_PIXELS,qi),xt.pixelStorei(B.UNPACK_SKIP_ROWS,Qe),xt.pixelStorei(B.UNPACK_SKIP_IMAGES,Sa),wt===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&B.generateMipmap(Wt),xt.unbindTexture()},this.initRenderTarget=function(R){Pt.get(R).__webglFramebuffer===void 0&&U.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?U.setTextureCube(R,0):R.isData3DTexture?U.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?U.setTexture2DArray(R,0):U.setTexture2D(R,0),xt.unbindTexture()},this.resetState=function(){et=0,q=0,ft=null,xt.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};var Yf={type:"change"},Jh={type:"start"},Zf={type:"end"},Gl=new Oi,jf=new cn,Mv=Math.cos(70*ha.DEG2RAD),We=new X,yn=2*Math.PI,Me={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Zh=1e-6,Hl=class extends ea{constructor(t,e=null){super(t,e),this.state=Me.NONE,this.target=new X,this.cursor=new X,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Vi.ROTATE,MIDDLE:Vi.DOLLY,RIGHT:Vi.PAN},this.touches={ONE:Gi.ROTATE,TWO:Gi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new X,this._lastQuaternion=new Tn,this._lastTargetPosition=new X,this._quat=new Tn().setFromUnitVectors(t.up,new X(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new js,this._sphericalDelta=new js,this._scale=1,this._panOffset=new X,this._rotateStart=new yt,this._rotateEnd=new yt,this._rotateDelta=new yt,this._panStart=new yt,this._panEnd=new yt,this._panDelta=new yt,this._dollyStart=new yt,this._dollyEnd=new yt,this._dollyDelta=new yt,this._dollyDirection=new X,this._mouse=new yt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ev.bind(this),this._onPointerDown=bv.bind(this),this._onPointerUp=Av.bind(this),this._onContextMenu=Lv.bind(this),this._onMouseWheel=Rv.bind(this),this._onKeyDown=Cv.bind(this),this._onTouchStart=Iv.bind(this),this._onTouchMove=Pv.bind(this),this._onMouseDown=Tv.bind(this),this._onMouseMove=wv.bind(this),this._interceptControlDown=Nv.bind(this),this._interceptControlUp=Dv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Me.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Yf),this.update(),this.state=Me.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;We.copy(e).sub(this.target),We.applyQuaternion(this._quat),this._spherical.setFromVector3(We),this.autoRotate&&this.state===Me.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=yn:i>Math.PI&&(i-=yn),s<-Math.PI?s+=yn:s>Math.PI&&(s-=yn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(We.setFromSpherical(this._spherical),We.applyQuaternion(this._quatInverse),e.copy(this.target).add(We),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=We.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new X(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new X(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=We.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Gl.origin.copy(this.object.position),Gl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Gl.direction))<Mv?this.object.lookAt(this.target):(jf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Gl.intersectPlane(jf,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Zh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Zh||this._lastTargetPosition.distanceToSquared(this.target)>Zh?(this.dispatchEvent(Yf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?yn/60*this.autoRotateSpeed*t:yn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){We.setFromMatrixColumn(e,0),We.multiplyScalar(-t),this._panOffset.add(We)}_panUp(t,e){this.screenSpacePanning===!0?We.setFromMatrixColumn(e,1):(We.setFromMatrixColumn(e,0),We.crossVectors(this.object.up,We)),We.multiplyScalar(t),this._panOffset.add(We)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;We.copy(s).sub(this.target);let r=We.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(yn*this._rotateDelta.x/e.clientHeight),this._rotateUp(yn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(yn*this._rotateDelta.x/e.clientHeight),this._rotateUp(yn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new yt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function bv(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Ev(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Av(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Zf),this.state=Me.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Tv(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Vi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Me.DOLLY;break;case Vi.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Me.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Me.ROTATE}break;case Vi.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Me.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Me.PAN}break;default:this.state=Me.NONE}this.state!==Me.NONE&&this.dispatchEvent(Jh)}function wv(n){switch(this.state){case Me.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Me.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Me.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Rv(n){this.enabled===!1||this.enableZoom===!1||this.state!==Me.NONE||(n.preventDefault(),this.dispatchEvent(Jh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Zf))}function Cv(n){this.enabled!==!1&&this._handleKeyDown(n)}function Iv(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Gi.ROTATE:if(this.enableRotate===!1){this.state=Me.NONE;break}this._handleTouchStartRotate(n),this.state=Me.TOUCH_ROTATE;break;case Gi.PAN:if(this.enablePan===!1){this.state=Me.NONE;break}this._handleTouchStartPan(n),this.state=Me.TOUCH_PAN;break;default:this.state=Me.NONE}break;case 2:switch(this.touches.TWO){case Gi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Me.TOUCH_DOLLY_PAN;break;case Gi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Me.TOUCH_DOLLY_ROTATE;break;default:this.state=Me.NONE}break;default:this.state=Me.NONE}this.state!==Me.NONE&&this.dispatchEvent(Jh)}function Pv(n){switch(this._trackPointer(n),this.state){case Me.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Me.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Me.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Me.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Me.NONE}}function Lv(n){this.enabled!==!1&&n.preventDefault()}function Nv(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Dv(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var $l=class extends Ge{constructor(t=document.createElement("div")){super(),this.isCSS2DObject=!0,this.element=t,this.element.style.position="absolute",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.center=new yt(.5,.5),this.rotation2D=0,this.addEventListener("removed",function(){this.traverse(function(e){e.element&&e.element instanceof e.element.ownerDocument.defaultView.Element&&e.element.parentNode!==null&&e.element.remove()})})}copy(t,e){return super.copy(t,e),this.element=t.element.cloneNode(!0),this.center=t.center,this.rotation2D=t.rotation2D,this}},nr=new X,Jf=new Ee,Kf=new Ee,Qf=new X,tp=new X,Wl=class{constructor(t={}){let e=this,i,s,r,a,o={objects:new WeakMap},l=t.element!==void 0?t.element:document.createElement("div");l.style.overflow="hidden",this.domElement=l,this.sortObjects=!0,this.getSize=function(){return{width:i,height:s}},this.render=function(_,S){_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),S.parent===null&&S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),Jf.copy(S.matrixWorldInverse),Kf.multiplyMatrices(S.projectionMatrix,Jf),d(_,_,S),this.sortObjects&&m(_)},this.setSize=function(_,S){i=_,s=S,r=i/2,a=s/2,l.style.width=_+"px",l.style.height=S+"px"};function c(_){_.isCSS2DObject&&(_.element.style.display="none");for(let S=0,x=_.children.length;S<x;S++)c(_.children[S])}function d(_,S,x){if(_.visible===!1){c(_);return}if(_.isCSS2DObject){nr.setFromMatrixPosition(_.matrixWorld),nr.applyMatrix4(Kf);let p=nr.z>=-1&&nr.z<=1&&_.layers.test(x.layers)===!0,M=_.element;if(M.style.display=p===!0?"":"none",p===!0){_.onBeforeRender(e,S,x);let T=100*_.center.x,I=100*_.center.y;M.style.transformOrigin=`${T}% ${I}%`;let P=-_.rotation2D,y=nr.x*r+r,E=-nr.y*a+a;M.style.transform=`translate(${-T}%, ${-I}%) translate(${y}px, ${E}px) rotate(${P}rad)`,M.parentNode!==l&&l.appendChild(M),_.onAfterRender(e,S,x)}let C={distanceToCameraSquared:g(x,_)};o.objects.set(_,C)}for(let p=0,M=_.children.length;p<M;p++)d(_.children[p],S,x)}function g(_,S){return Qf.setFromMatrixPosition(_.matrixWorld),tp.setFromMatrixPosition(S.matrixWorld),Qf.distanceToSquared(tp)}function f(_){let S=[];return _.traverseVisible(function(x){x.isCSS2DObject&&S.push(x)}),S}function m(_){let S=f(_).sort(function(p,M){if(p.renderOrder!==M.renderOrder)return M.renderOrder-p.renderOrder;let C=o.objects.get(p).distanceToCameraSquared,T=o.objects.get(M).distanceToCameraSquared;return C-T}),x=S.length;for(let p=0,M=S.length;p<M;p++)S[p].element.style.zIndex=x-p}}};var Kh={on:!1,zona:"C",entorno:"IV",altura:10,sistema:"CONF-39-A",eje:60},bi={alto:[300,4e3],altura:[1,200]},np={I:"I \xB7 borde del mar o de un lago",II:"II \xB7 terreno rural llano sin obst\xE1culos",III:"III \xB7 zona rural con algunos obst\xE1culos",IV:"IV \xB7 zona urbana, industrial o forestal",V:"V \xB7 centro de ciudad con edificios en altura"};function ps(){let n=globalThis.AISLANTECH_VIENTO;if(!n||!n.SISTEMAS)throw new Error("Falta datos/persianas-viento.js");return n}function ip(n,t,e=ps()){let i=e.CTE_PARAMS[t];if(!i)return 1;let s=i.k*Math.log(Math.max(n,i.Z)/i.L);return Math.max(s*(s+7*i.k),1)}var Ov=(n,t,e,i=ps())=>.5*1.25*n*n*ip(t,e,i)*i.CP_PERSIANA;function Uv(n,t=ps()){for(let[e,i]of t.CLASES)if(n>=i)return e;return null}function Fv(n,t,e){let i=n.viento,s=Object.keys(i).map(Number).sort((d,g)=>d-g),r=d=>i[d][e]||0;if(s.length===1)return{ancho:r(s[0]),fuera:t>s[0]};let a=s[0],o=s[s.length-1],l=r(a),c=r(o);return t<=a?{ancho:l,fuera:!1}:t>o?{ancho:null,fuera:!0}:{ancho:l+(c-l)*(t-a)/(o-a),fuera:!1}}var Xl=(n,t,e)=>Math.sqrt(e*e+t*n);function sp(n,t=ps()){let e=t.SISTEMAS[n];return e?{nombre:n,alto:e.cobertura,espesor:e.k*Math.PI/4,k:e.k}:null}var ms=n=>Number.isFinite(n)&&n>=bi.alto[0]&&n<=bi.alto[1];function ep(n,t,e,i,s,r,a,o){let l=Xl(s,n.k,e),c={sistema:t,eje:e,ancho:i,alto:s,D:l,camara:r,cabe:l<=r};if(a.on){let d=o.VB_ZONA[a.zona],g=Ov(d,a.altura,a.entorno,o),f=Uv(g,o),m=f||"V2",{ancho:_,fuera:S}=Fv(n,s,m);c.viento={zona:a.zona,vb:d,entorno:a.entorno,altura:a.altura,ce:ip(a.altura,a.entorno,o),pa:g,clase:f,claseCalc:m,anchoMax:_,fuera:S,panos:S?null:Math.ceil(i/_)}}return c.estado=c.cabe?c.viento?c.viento.fuera?"consultar":c.viento.panos>1?"panos":"ok":"ok":"no-cabe",c}function rp({ancho:n,alto:t},e,i,s=ps()){let r=s.SISTEMAS[i.sistema];if(!r||!ms(t)||!(n>0)||!(e>0))return null;let a=ep(r,i.sistema,i.eje,n,t,e,i,s);if(a.estado!=="ok")for(let o of[i.eje,...s.EJES.filter(l=>l!==i.eje)]){let l=Object.entries(s.SISTEMAS).map(([c,d])=>ep(d,c,o,n,t,e,i,s)).filter(c=>c.estado==="ok");if(l.length){l.sort((c,d)=>c.D-d.D||c.sistema.localeCompare(d.sistema)),a.alternativa={sistema:l[0].sistema,eje:o,D:l[0].D};break}}return a}var ap={on:!0,alto:1200,cierre:.5};function ql(n){let t=sp(n.sistema)||{nombre:"lama",alto:39,espesor:10*Math.PI/4,k:10},e=n.eje||60;return{D:Xl(n.alto*(1-n.cierre),t.k,e),Dmax:Xl(n.alto,t.k,e),lama:t}}var jt={WebGLRenderer:zl,Scene:wr,PerspectiveCamera:hn,HemisphereLight:Zr,DirectionalLight:Qr,Group:pi,MeshStandardMaterial:qr,MeshBasicMaterial:$s,LineBasicMaterial:Ws,DoubleSide:Dn,Raycaster:ta,Vector2:yt,Vector3:X,Shape:as,Path:rs,ExtrudeGeometry:$r,ShapeGeometry:Xr,Mesh:Nn,LineSegments:Ir,EdgesGeometry:Ur,BoxGeometry:Fi,BufferGeometry:dn,Line:ss,LineLoop:Pr,Box3:ti,MathUtils:ha,Plane:cn,Color:ce,CylinderGeometry:Or},op={EPS:{color:15001578,roughness:.92,metalness:0},OSB:{color:13214247,roughness:.8,metalness:0},ACERO:{color:11121597,roughness:.35,metalness:.6},ACUSTICA:{color:6111287,roughness:.7,metalness:0},NEOPOR:{color:10988980,roughness:.95,metalness:0},PYL:{color:16777215,roughness:.95,metalness:0,transparent:!0,opacity:.55},MURO:{color:11902854,roughness:1,metalness:0,transparent:!0,opacity:.3,depthWrite:!1},FORJADO:{color:10133670,roughness:1,metalness:0,transparent:!0,opacity:.28,depthWrite:!1},MARCO:{color:5988712,roughness:.5,metalness:.2},VIDRIO:{color:10474479,roughness:.05,metalness:0,transparent:!0,opacity:.28,depthWrite:!1},LAMA:{color:14014941,roughness:.5,metalness:.25},LAMA_KO:{color:15037299,roughness:.5,metalness:.1},GUIA:{color:9080983,roughness:.4,metalness:.5}},Bv={EPS:"EPS",OSB:"Tablero OSB",ACERO:"Acero galvanizado 0,5 mm",ACUSTICA:"L\xE1mina ac\xFAstica de alta densidad",NEOPOR:"EPS grafitado (recrecido)",PYL:"Placa de yeso laminado (obra, solo c\xE1lculo)",MURO:"Muro (referencia, solo 3D)",FORJADO:"Forjado (referencia, solo 3D)",MARCO:"Carpinter\xEDa",VIDRIO:"Vidrio",LAMA:"Persiana",LAMA_KO:"Persiana",GUIA:"Gu\xEDa"},Yl=class{constructor(t,e){this.el=t,this.tip=e,this.renderer=new jt.WebGLRenderer({antialias:!0,preserveDrawingBuffer:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setClearColor(16251130),this.renderer.localClippingEnabled=!0,this.plano=new jt.Plane(new jt.Vector3(0,0,1),0),t.appendChild(this.renderer.domElement),this.etq=new Wl,this.etq.domElement.className="etiquetas3d",t.appendChild(this.etq.domElement),this.scene=new jt.Scene,this.camera=new jt.PerspectiveCamera(32,1,1,1e5),this.controls=new Hl(this.camera,this.etq.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.12,this.scene.add(new jt.HemisphereLight(16777215,9080726,1.6));let i=new jt.DirectionalLight(16777215,1.6);i.position.set(-1500,2500,1800),this.scene.add(i);let s=new jt.DirectionalLight(16777215,.5);s.position.set(1500,800,-2e3),this.scene.add(s),this.grupo=new jt.Group,this.scene.add(this.grupo),this.mats=Object.fromEntries(Object.entries(op).map(([a,o])=>[a,new jt.MeshStandardMaterial({...o,side:jt.DoubleSide,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})])),this.matArista=new jt.LineBasicMaterial({color:4079166,transparent:!0,opacity:.55}),this.matCorteBorde=new jt.LineBasicMaterial({color:1118481}),this.matsCorte=Object.fromEntries(Object.entries(op).map(([a,o])=>[a,new jt.MeshBasicMaterial({color:new jt.Color(o.color).multiplyScalar(a==="EPS"||a==="NEOPOR"?.86:.9),side:jt.DoubleSide,transparent:!!o.transparent,opacity:o.opacity??1})])),this.matCota=new jt.LineBasicMaterial({color:1668818}),this.ray=new jt.Raycaster,this.ptr=new jt.Vector2,this.etq.domElement.addEventListener("pointermove",a=>this.hover(a)),this.etq.domElement.addEventListener("pointerleave",()=>{this.tip&&(this.tip.style.display="none")}),new ResizeObserver(()=>this.redimensionar()).observe(t),this.redimensionar();let r=()=>{this.controls.update(),this.renderer.render(this.scene,this.camera),this.etq.render(this.scene,this.camera),this._raf=requestAnimationFrame(r)};r()}redimensionar(){let t=this.el.clientWidth,e=this.el.clientHeight||400;this.renderer.setSize(t,e),this.etq.setSize(t,e),this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}limpiar(){this.grupo.traverse(t=>{t.geometry&&t.geometry.dispose(),t.element&&t.element.remove()}),this.grupo.clear()}extruir(t,e,i,s,r){let a=Mn(t,.6),o=new jt.Shape(a.map(([d,g])=>new jt.Vector2(d,g))),l=new jt.ExtrudeGeometry(o,{depth:i-e,bevelEnabled:!1,curveSegments:1});l.translate(0,0,e);let c=new jt.Mesh(l,this.mats[s]);return c.userData={info:r,mat:s,cajon:!0},this.grupo.add(c),["MURO","FORJADO","PYL"].includes(s)||this.grupo.add(new jt.LineSegments(new jt.EdgesGeometry(l,25),this.matArista)),c}caraCorte(t,e,i,s,r=[]){let a=Mn(t,.4).map(([g,f])=>new jt.Vector2(g,f)),o=new jt.Shape(a),l=new jt.ShapeGeometry(o);l.translate(0,0,e);let c=new jt.Mesh(l,this.matsCorte[i]);c.userData={info:"Secci\xF3n \xB7 "+s,mat:i},this.grupo.add(c);let d=new jt.BufferGeometry().setFromPoints(a.map(g=>new jt.Vector3(g.x,g.y,e-.2)));this.grupo.add(new jt.LineLoop(d,this.matCorteBorde));for(let g of r){let f=new jt.BufferGeometry().setFromPoints(Mn(g,.4).map(([m,_])=>new jt.Vector3(m,_,e-.2)));this.grupo.add(new jt.LineLoop(f,this.matCorteBorde))}}caja(t,e,i,s,r,a,o,l){let c=new jt.BoxGeometry(s-t,r-e,a-i);c.translate((t+s)/2,(e+r)/2,(i+a)/2);let d=new jt.Mesh(c,this.mats[o]);return d.userData={info:l,mat:o,cajon:o==="PYL"},this.grupo.add(d),d}etiqueta(t,e,i,s,r=""){let a=document.createElement("div");a.className="etq3d "+r,a.textContent=t;let o=new $l(a);return o.position.set(e,i,s),this.grupo.add(o),o}cota(t,e,i,s=[0,0,0]){let r=new jt.BufferGeometry().setFromPoints([new jt.Vector3(...t),new jt.Vector3(...e)]);this.grupo.add(new jt.Line(r,this.matCota));for(let o of[t,e]){let l=new jt.BufferGeometry().setFromPoints([new jt.Vector3(o[0]-12,o[1],o[2]),new jt.Vector3(o[0]+12,o[1],o[2])]);this.grupo.add(new jt.Line(l,this.matCota))}let a=t.map((o,l)=>(o+e[l])/2+s[l]);this.etiqueta(i,...a,"cota")}construir(t,e,i){this.limpiar();let s=e.ancho+e.apoyoIzq+e.apoyoDer,r=e.testero,a=-s/2,o=s/2,l=!!i.corte,c=l?Math.min(o-r-1,Math.max(a+r+1,a+s*i.posCorte)):a-1;this.plano.constant=-c,this.zc=l?c:-1/0;let d=l?[this.plano]:[];for(let $ of[...Object.values(this.mats),this.matArista])$.clippingPlanes=d,$.needsUpdate=!0;for(let $ of t.piezas){let Z=Ra.includes($.id);this.extruir($.contorno,Z?a+r:a,Z?o-r:o,$.material,`${$.nombre} \xB7 ${Bv[$.material]}`),l&&this.caraCorte($.contorno,c,$.material,$.nombre,$.islas)}let{lado:g,e:f}=on,m=t.P,_=`\xC1ngulo de refuerzo ${g} \xD7 ${g} \xB7 Acero galvanizado ${f} mm (arista vertical)`;this.caja(m,0,a,m+f,t.H,a+g,"ACERO",_),this.caja(m-g,0,a-f,m+f,t.H,a,"ACERO",_),this.caja(m,0,o-g,m+f,t.H,o,"ACERO",_),this.caja(m-g,0,o,m+f,t.H,o+f,"ACERO",_),this.extruir(t.testero,a,a+r,"OSB",`Testero izquierdo \xB7 OSB ${r} mm`),this.extruir(t.testero,o-r,o,"OSB",`Testero derecho \xB7 OSB ${r} mm`);let S=t.envolvente||{x0:0,x1:t.P,y1:t.H},x=S.y1,p=i.placa,M=p?p.espesorTotal:0;if(p)for(let $=0;$<p.capas;$++)this.caja(S.x0-($+1)*p.espesor,0,a,S.x0-$*p.espesor,x,o,"PYL",`Placa de yeso ${$+1}/${p.capas}: ${p.espesor} mm ${p.tipo==="acustica"?"ac\xFAstica alta densidad":"est\xE1ndar"} (obra, solo c\xE1lculo)`);this.tPyl=M-S.x0;let C=i.obra||{},T=!!i.muro,I=C.muro>0?C.muro:300,P=C.holgura>=0?C.holgura:20,y=C.canto>0?C.canto:250,E=x+P;if(T){let $=i.ventana,Z=$&&$.on?$.alto:320,k=220,j=-this.tPyl||0,et=j+I,q=`Muro ${I} mm`;this.caja(j,-Z,a-k,et,0,a+e.apoyoIzq,"MURO",`Jamba izquierda \xB7 ${q}`),this.caja(j,-Z,o-e.apoyoDer,et,0,o+k,"MURO",`Jamba derecha \xB7 ${q}`),this.caja(j,0,a-k,et,E,a,"MURO",`${q} \xB7 lateral izquierdo`),this.caja(j,0,o,et,E,o+k,"MURO",`${q} \xB7 lateral derecho`),this.caja(j-350,E,a-k,et,E+y,o+k,"FORJADO",`Forjado \xB7 canto ${y} mm, a ${P} mm sobre el caj\xF3n`),$&&$.on&&this.caja(j,-Z-150,a-k,et,-Z,o+k,"MURO",`Antepecho \xB7 ${q}`)}this.infoVentana=i.ventana&&i.ventana.on?this.ventana(t,e,i.ventana,a,o,r):null;let z=S.x0-30,N=(T?E+y:x)+45;this.cota([z,N,a+e.apoyoIzq],[z,N,o-e.apoyoDer],`Hueco ${e.ancho}`),this.cota([z,N+70,a],[z,N+70,o],`Longitud ${s}`),e.apoyoIzq>0&&this.cota([z,N,a],[z,N,a+e.apoyoIzq],`Apoyo izq. ${e.apoyoIzq}`,[0,28,0]),e.apoyoDer>0&&this.cota([z,N,o-e.apoyoDer],[z,N,o],`Apoyo der. ${e.apoyoDer}`,[0,28,0]);let G=l?(c+o)/2:0;this.etiqueta("INTERIOR",S.x0-40,x/2,G,"lado int"),this.etiqueta("EXTERIOR",S.x1+40,x/2,G,"lado ext"),l&&this.etiqueta(`Secci\xF3n \xB7 \xD8 c\xE1mara ${t.rollo.D} mm`,t.rollo.cx,t.rollo.cy,c-1,"diam"),this.lt=s,this.sec=t,(!this._encuadrado||i.reencuadrar)&&(this.encuadrar(),this._encuadrado=!0)}ventana(t,e,i,s,r,a){let o=i.alto,l=s+e.apoyoIzq,c=r-e.apoyoDer,d=60,g=t.a,f=t.a-Math.min(70,t.a+(this.tPyl||0)),m=(f+g)/2,_=[[f,-d,l,g,0,c,"Carpinter\xEDa \xB7 travesa\xF1o superior"],[f,-o,l,g,-o+d,c,"Carpinter\xEDa \xB7 travesa\xF1o inferior"],[f,-o+d,l,g,-d,l+d,"Carpinter\xEDa \xB7 montante"],[f,-o+d,c-d,g,-d,c,"Carpinter\xEDa \xB7 montante"]],S=c-l>1300,x=(l+c)/2;S&&_.push([f,-o+d,x-40,g,-d,x+40,"Carpinter\xEDa \xB7 montante central"]);for(let[pt,Dt,de,Bt,qt,Kt,lt]of _)this.caja(pt,Dt,de,Bt,qt,Kt,"MARCO",`${lt} (referencia, solo 3D)`).userData.cajon=!0;let p=S?[[l+d,x-40],[x+40,c-d]]:[[l+d,c-d]];for(let[pt,Dt]of p)this.caja(m-12,-o+d,pt,m+12,-d,Dt,"VIDRIO","Acristalamiento (referencia, solo 3D)");let{D:M,lama:C}=ql(i),T=C.espesor,I=t.b-4-11;this.caja(I-11,-o,l,I+11,0,l+30,"GUIA","Gu\xEDa de persiana (referencia)"),this.caja(I-11,-o,c-30,I+11,0,c,"GUIA","Gu\xEDa de persiana (referencia)");let P=o*i.cierre,y=l+12,E=c-12;for(let pt=0;pt>-P+.5;pt-=C.alto){let Dt=Math.max(-P,pt-C.alto+1.5);this.caja(I-T/2,Dt,y,I+T/2,pt,E,"LAMA",`Persiana \xB7 lama ${C.nombre} (referencia)`)}let{cx:z,cy:N,r:G}=t.rollo,$=M/2,Z=$<=G,k=r-s-2*a-10,j=new jt.CylinderGeometry(Math.min($,G+15),Math.min($,G+15),k,48);j.rotateX(Math.PI/2),j.translate(z,N,(s+r)/2);let et=new jt.Mesh(j,this.mats[Z?"LAMA":"LAMA_KO"]);et.userData={info:`Persiana enrollada \xB7 \xD8 estimado ${Math.round(M)} mm${Z?"":" \xB7 NO CABE en la c\xE1mara \xD8 "+Math.round(2*G)}`,mat:"LAMA"},this.grupo.add(et);let q=Math.min($,G),ft=I-z,nt=-N,at=Math.hypot(ft,nt),ht=Math.atan2(nt,ft),It=Math.acos(Math.min(1,q/at)),Ot=[ht+It,ht-It].map(pt=>[z+q*Math.cos(pt),N+q*Math.sin(pt)]).sort((pt,Dt)=>Dt[0]-pt[0])[0],ot=Math.hypot(Ot[0]-I,Ot[1]),bt=Math.atan2(Ot[1],Ot[0]-I),Rt=new jt.BoxGeometry(ot,T,E-y);Rt.rotateZ(bt),Rt.translate((I+Ot[0])/2,Ot[1]/2,(y+E)/2);let Ut=new jt.Mesh(Rt,this.mats.LAMA);return Ut.userData={info:"Persiana \xB7 pa\xF1o hasta el rollo (referencia)",mat:"LAMA"},this.grupo.add(Ut),{D:M,cabe:Z}}encuadrar(){let t=new jt.Box3;this.grupo.children.forEach(a=>{a.isMesh&&a.userData.cajon&&t.expandByObject(a)});let e=t.getCenter(new jt.Vector3),s=t.getSize(new jt.Vector3).length()/2/Math.sin(jt.MathUtils.degToRad(this.camera.fov/2))*.78,r=new jt.Vector3(-.9,.62,-1.05).normalize();this.camera.position.copy(e).addScaledVector(r,s),this.camera.near=s/100,this.camera.far=s*20,this.camera.updateProjectionMatrix(),this.controls.target.copy(e),this.controls.update()}encuadrarCorte(){if(!this.sec||!Number.isFinite(this.zc))return this.encuadrar();let t=this.sec.envolvente||{x0:0,x1:this.sec.P,y1:this.sec.H},e=new jt.Vector3((t.x0+t.x1)/2,t.y1/2,this.zc),i=Math.max(t.x1-t.x0,t.y1)*5.2;this.camera.position.copy(e).addScaledVector(new jt.Vector3(-.42,.32,-1).normalize(),i),this.camera.near=i/100,this.camera.far=i*40,this.camera.updateProjectionMatrix(),this.controls.target.copy(e),this.controls.update()}hover(t){if(!this.tip)return;let e=this.etq.domElement.getBoundingClientRect();this.ptr.set((t.clientX-e.left)/e.width*2-1,-((t.clientY-e.top)/e.height)*2+1),this.ray.setFromCamera(this.ptr,this.camera);let i=this.ray.intersectObjects(this.grupo.children.filter(s=>s.isMesh),!1).find(s=>s.point.z>=this.zc-.5);i&&i.object.userData.info?(this.tip.textContent=i.object.userData.info,this.tip.style.display="block",this.tip.style.left=t.clientX+14+"px",this.tip.style.top=t.clientY+12+"px"):this.tip.style.display="none"}captura(){return this.renderer.render(this.scene,this.camera),this.renderer.domElement.toDataURL("image/png")}};var Qh=`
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

`;var kv=12.5,jl={OSB:.13,ACERO:50,PYL:.25},Vv=25,eu={cav_vent:"Bien ventilada (= exterior, Rs 0,13)",cav_slight:"Ligeramente ventilada (2\xB7\u03BBeq)",cav_unvent:"No ventilada (\u03BBeq)"},Gv=.25;function cp(n,{mat:t,pyl:e,placa:i,camara:s="cav_vent",lamina:r={},recrecido:a=null}){let o=i||(e?{espesorTotal:kv,lambda:jl.PYL,texto:"12,5 mm est\xE1ndar"}:null),l=M=>Mn(M,.5).map(([C,T])=>({x:C,y:T})),c=[];for(let M of n.piezas){let C=M.material==="EPS"?"eps":M.alojamiento?"acero_t":M.material.toLowerCase();c.push({pts:l(M.contorno),comp:C,nombre:M.nombre,sinBorde:M.sinBorde});for(let T of M.islas||[])c.push({pts:l(T),comp:M.alojamiento||M.islasAire?"holgura":C,nombre:M.nombre,sinBorde:M.sinBorde})}c.push({pts:l(n.aire.camara),comp:"camara",nombre:"C\xE1mara del rollo"}),n.aire.holguras.forEach(M=>c.push({pts:l(M),comp:"holgura",nombre:"Holgura de junta"}));let d=n.envolvente||{x0:0,y1:n.H},g=d.x0,f=d.y1;if(o){let M=o.espesorTotal,C=[...new Set(c.flatMap(T=>T.pts).filter(T=>Math.abs(T.x-g)<1e-9&&T.y>1e-9&&T.y<f-1e-9).map(T=>T.y))].sort((T,I)=>T-I);c.push({pts:[{x:g-M,y:0},{x:g,y:0},...C.map(T=>({x:g,y:T})),{x:g,y:f},{x:g-M,y:f}],comp:"pyl",nombre:`Placa de yeso laminado ${o.texto}`})}let m=a||t,_={eps:{nombre:t.nombre,k:t.lambda,kind:"solid",color:"#e4e7ea"},osb:{nombre:"Tablero OSB",k:jl.OSB,kind:"solid",color:"#c9a227"},acero:{nombre:"Acero galvanizado \xB7 \xE1ngulo 0,5 mm",k:jl.ACERO,kind:"solid",color:"#7f8c8d"},acero_t:{nombre:"Perfil T acero galvanizado 0,5 mm (\u03BB equivalente en alojamiento de 1 mm)",k:Vv,kind:"solid",color:"#566573"},acustica:{nombre:`${r.nombre||"L\xE1mina ac\xFAstica de alta densidad"}`,k:r.lambda??Gv,kind:"solid",color:"#5d4037"},neopor:{nombre:`${m.nombre} \xB7 recrecidos`,k:m.lambda,kind:"solid",color:"#b0b6bd"},pyl:{nombre:`Placa de yeso laminado${o?" "+o.texto:""}`,k:o?o.lambda:jl.PYL,kind:"solid",color:"#eceff1"},camara:{nombre:"C\xE1mara del rollo \xB7 "+eu[s],k:0,kind:s,color:"#b3e5fc"},holgura:{nombre:"Holguras de junta \xB7 aire no ventilado (\u03BBeq)",k:0,kind:"cav_unvent",color:"#ecf0f1"}};n.piezas.some(M=>M.material==="ACUSTICA")||delete _.acustica,n.piezas.some(M=>M.material==="NEOPOR")||delete _.neopor;let S=o?o.espesorTotal:0,x=n.envolvente||{ancho:n.P,alto:n.H},p=Math.max(x.ancho+S,x.alto)/Math.min(Math.max(n.P+S,n.H),300);return{polys:c,materiales:_,bordes:Hv(c),lp:f,escalaMalla:p}}function Hv(n){let t=new Map,e=r=>Math.round(r*1e3);for(let r of n)r.sinBorde||r.pts.forEach((a,o)=>{let l=r.pts[(o+1)%r.pts.length],c=`${e(a.x)},${e(a.y)}|${e(l.x)},${e(l.y)}`,d=`${e(l.x)},${e(l.y)}|${e(a.x)},${e(a.y)}`;t.has(d)?t.get(d).n++:t.has(c)?t.get(c).n++:t.set(c,{p1:a,p2:l,n:1})});let i=1/0,s=-1/0;return n.forEach(r=>r.pts.forEach(a=>{i=Math.min(i,a.x),s=Math.max(s,a.x)})),[...t.values()].filter(r=>r.n===1).map(r=>{let a=3;return Math.abs(r.p1.x-i)<.001&&Math.abs(r.p2.x-i)<.001?a=2:Math.abs(r.p1.x-s)<.001&&Math.abs(r.p2.x-s)<.001&&(a=1),{p1:r.p1,p2:r.p2,type:a}})}function hp(n,{res:t=600,ti:e=20,te:i=0,mallado:s=!0}={}){let r=Object.keys(n.materiales),a=1/0,o=-1/0,l=1/0,c=-1/0;n.polys.forEach(f=>f.pts.forEach(m=>{a=Math.min(a,m.x),o=Math.max(o,m.x),l=Math.min(l,m.y),c=Math.max(c,m.y)}));let d=(o-a)*.05,g=(c-l)*.05;return{polygons:n.polys.map(f=>({pts:f.pts,matIdx:r.indexOf(f.comp)})),materials:r.map(f=>({k:n.materiales[f].k,kind:n.materiales[f].kind})),boundaryEdges:n.bordes,bounds:{minX:a-d,maxX:o+d,minY:l-g,maxY:c+g},res:Math.round(t*(n.escalaMalla||1)),te:i,ti:e,emiss:.9,flowDir:"h",dTcav:10,lp:n.lp/1e3,meshCheck:s,RsU:{vent:.13},RsF:{vent:.13}}}var tu=null;function $v(){return tu||(tu=URL.createObjectURL(new Blob([Qh+`
self.onmessage = function (e) { const m = e.data; try {
  if (m.modo === 'analizar') { const r = AT_analyze(m.params, pr => self.postMessage({ tipo: 'progreso', valor: pr }));
    self.postMessage({ tipo: 'ok', id: m.id, r }, [r.T.buffer, r.TF.buffer, r.kGrid.buffer]); }
  else if (m.modo === 'verificar') { self.postMessage({ tipo: 'ok', id: m.id, r: AT_runVerification() }); }
} catch (err) { self.postMessage({ tipo: 'error', id: m.id, mensaje: (err && err.message) || String(err) }); } };`],{type:"application/javascript"}))),new Worker(tu)}var lp=Promise.resolve();function up(n,t){let e=()=>new Promise((s,r)=>{let a=$v();a.onmessage=o=>{let l=o.data;if(l.tipo==="progreso"){t&&t(l.valor);return}a.terminate(),l.tipo==="ok"?s(l.r):r(new Error(l.mensaje))},a.onerror=o=>{a.terminate(),r(new Error(o.message||"Error en el c\xE1lculo"))},a.postMessage({modo:"analizar",params:n,id:1})}),i=lp.then(e,e);return lp=i.catch(()=>{}),i}var Zl=(Qh.match(/AT_VERSION\s*=\s*'([^']+)'/)||[])[1]||"?";function dp(n,{ti:t,te:e,fRsiMin:i=.7}){return{U:n.U,L2D:n.L2D,fRsi:n.fRsi,tsiMin:n.tsiMin,tsiMinX:n.tsiMinX,tsiMinY:n.tsiMinY,ti:t,te:e,fRsiMin:i,cumpleFRsi:n.fRsi>=i-1e-12,convergido:n.conv.U.ok&&n.conv.F.ok,malla:n.mesh?n.mesh.change:null,res:n.grid?Math.round(Math.max(n.grid.nx,n.grid.ny)):null,version:n.version,fecha:new Date().toISOString()}}function nu(n,t,e,{ti:i,te:s}){let r=n.getContext("2d"),a=n.width,o=n.height,l=1/0,c=-1/0,d=1/0,g=-1/0;e.polys.forEach(E=>E.pts.forEach(z=>{l=Math.min(l,z.x),c=Math.max(c,z.x),d=Math.min(d,z.y),g=Math.max(g,z.y)}));let f=Math.min((a-60)/(c-l),(o-70)/(g-d)),m=(a-(c-l)*f)/2-l*f,_=(o+(g-d)*f)/2+d*f-10,S=E=>m+E*f,x=E=>_-E*f;r.fillStyle="#fff",r.fillRect(0,0,a,o);let p=t.grid,M=t.TF,C=t.kGrid,T=p.h*f;for(let E=0;E<p.ny;E++)for(let z=0;z<p.nx;z++){let N=E*p.nx+z;if(!(C[N]>0))continue;let G=Math.max(0,Math.min(1,(M[N]-s)/(i-s)));r.fillStyle=`hsl(${(1-G)*240},75%,50%)`,r.fillRect(S(p.x0+z*p.h),x(p.y0+(E+1)*p.h),T+.6,T+.6)}r.fillStyle="rgba(160,0,0,0.95)";for(let E=0;E<p.ny;E++)for(let z=0;z<p.nx;z++){let N=E*p.nx+z;C[N]>0&&(z<p.nx-1&&C[N+1]>0&&(M[N]-13)*(M[N+1]-13)<0&&r.fillRect(S(p.x0+(z+1)*p.h)-1,x(p.y0+(E+.5)*p.h)-1,2,2),E<p.ny-1&&C[N+p.nx]>0&&(M[N]-13)*(M[N+p.nx]-13)<0&&r.fillRect(S(p.x0+(z+.5)*p.h)-1,x(p.y0+(E+1)*p.h)-1,2,2))}for(let E of e.polys)r.beginPath(),E.pts.forEach((z,N)=>N?r.lineTo(S(z.x),x(z.y)):r.moveTo(S(z.x),x(z.y))),r.closePath(),E.comp==="camara"&&e.materiales.camara.kind==="cav_vent"&&(r.fillStyle="rgba(179,229,252,0.55)",r.fill()),r.strokeStyle="rgba(0,0,0,0.5)",r.lineWidth=.7,r.stroke();r.lineWidth=4;for(let E of e.bordes)E.type!==3&&(r.strokeStyle=E.type===2?"#d32f2f":"#1976d2",r.beginPath(),r.moveTo(S(E.p1.x),x(E.p1.y)),r.lineTo(S(E.p2.x),x(E.p2.y)),r.stroke());if(r.font="bold 13px Montserrat, sans-serif",r.fillStyle="#d32f2f",r.textAlign="left",r.fillText("INTERIOR",S(l),x(d)+22),r.fillStyle="#1976d2",r.textAlign="right",r.fillText("EXTERIOR",S(c),x(d)+22),r.textAlign="left",t.tsiMinX!==null&&t.tsiMinX!==void 0){let E=S(t.tsiMinX),z=x(t.tsiMinY);r.beginPath(),r.arc(E,z,8,0,7),r.strokeStyle="#fff",r.lineWidth=4,r.stroke(),r.strokeStyle="#d32f2f",r.lineWidth=2,r.stroke();let N=`\u03B8si,min ${t.tsiMin.toFixed(1).replace(".",",")} \xB0C`;r.font="bold 12px Montserrat, sans-serif";let G=r.measureText(N).width;r.fillStyle="rgba(255,255,255,.88)",r.fillRect(E+10,z-20,G+8,17),r.fillStyle="#d32f2f",r.fillText(N,E+14,z-7)}let I=o-16,P=30,y=a-60;for(let E=0;E<y;E++)r.fillStyle=`hsl(${(1-E/y)*240},75%,50%)`,r.fillRect(P+E,I,1,8);r.fillStyle="#555",r.font="11px Open Sans, sans-serif",r.fillText(`${s} \xB0C`,P,I-3),r.textAlign="right",r.fillText(`${i} \xB0C`,P+y,I-3),r.textAlign="center",r.fillText("campo de temperaturas (Rsi 0,25) \xB7 l\xEDnea roja: isoterma 13 \xB0C",a/2,I-3),r.textAlign="left"}var Wv=[["\u2014 Sin asignar \u2014",0,"#e0e0e0","unassigned"],["Cavidad aire NO ventilada (\u03BBeq ISO 10077-2)",0,"#ecf0f1","cav_unvent"],["Cavidad aire ligeramente ventilada (2\xB7\u03BBeq)",0,"#d5dbdb","cav_slight"],["Cavidad aire BIEN ventilada (= exterior)",0,"#b3e5fc","cav_vent"],["Aluminio",160,"#95a5a6","solid"],["Acero (Carbono)",50,"#546e7a","solid"],["Acero Inoxidable",17,"#b0bec5","solid"],["Poliamida 25% FV",.3,"#d35400","solid"],["PVC R\xEDgido",.17,"#9b59b6","solid"],["EPDM / Juntas",.25,"#2c3e50","solid"],["Silicona",.35,"#00bcd4","solid"],["Madera Blanda",.13,"#d3a36a","solid"],["Madera Dura",.18,"#8d6e63","solid"],["Tablero OSB",.13,"#c9a227","solid"],["Vidrio S\xF3dico",1,"#81d4fa","solid"],["Ladrillo Macizo (CTE)",.87,"#d84315","solid"],["Aislante XPS (CTE)",.034,"#f1c40f","solid"],["Aislante EPS (CTE)",.039,"#ffee58","solid"],["Poliuretano PUR (CTE)",.028,"#f39c12","solid"],["Lana Mineral MW (CTE)",.035,"#a1887f","solid"]].map(([n,t,e,i])=>({name:n,k:t,color:e,kind:i}));function fp(n){let t=Wv.map(s=>({...s})),e=(s,r,a,o)=>{let l=t.findIndex(c=>c.kind===a&&(a!=="solid"||Math.abs(c.k-r)<1e-9&&c.name===s));return l<0&&(t.push({name:s,k:r,color:o,kind:a}),l=t.length-1),l},i=n.map(({nombre:s,modelo:r,ti:a=20,te:o=0})=>{let l={};for(let[x,p]of Object.entries(r.materiales))l[x]=p.kind==="solid"?e(`${p.nombre} (\u03BB ${p.k})`,p.k,"solid",p.color):e(null,0,p.kind);let c=r.polys.map(x=>{let p=0;return x.pts.forEach((M,C)=>{let T=x.pts[(C+1)%x.pts.length];p+=M.x*T.y-T.x*M.y}),{pts:x.pts,signedArea:p/2,area:Math.abs(p/2),matIdx:l[x.comp]}}),d=r.bordes.map(x=>({p1:x.p1,p2:x.p2,type:x.type})),g=d.map(()=>[]);for(let x=0;x<d.length;x++)for(let p=x+1;p<d.length;p++){let M=d[x],C=d[p],T=(I,P)=>Math.hypot(I.x-P.x,I.y-P.y);Math.min(T(M.p1,C.p1),T(M.p1,C.p2),T(M.p2,C.p1),T(M.p2,C.p2))<.2&&(g[x].push(p),g[p].push(x))}let f=1/0,m=-1/0,_=1/0,S=-1/0;return c.forEach(x=>x.pts.forEach(p=>{f=Math.min(f,p.x),m=Math.max(m,p.x),_=Math.min(_,p.y),S=Math.max(S,p.y)})),{name:s,polygons:c,boundaryEdges:d,boundaryAdj:g,minX:f,maxX:m,minY:_,maxY:S,cropRect:null,calcBounds:null,zoomLevel:1,offsetX:0,offsetY:0,baseScale:1,T:null,kGrid:null,TF:null,showThermalMap:!1,showIsotherms:!1,lastU:0,lastFlux:0,lastL2D:0,lastFRsi:0,lastTsiMin:0,lastTsiMinX:null,lastTsiMinY:null,lastAlgo:"FDM \xB7 gradiente conjugado (v2)",results:null,settings:{tol:.1,Lp:r.lp,tExt:o,tInt:a,res:Math.round(600*(r.escalaMalla||1)),emiss:.9,flowDir:"h",dTcav:10,rsVent:.13,fRsiMin:.7,meshCheck:!0,psi:[]}}});return{format:"aislantherm",version:Zl,origen:"Presupuestador caj\xF3n t\xFAnel \xB7 AISLANTECH",materials:t,workspaces:i}}var te=window.AISLANTECH_TARIFAS;if(!te)throw new Error("Falta config/tarifas.js");var Ve=Object.assign({ti:20,te:0,fRsiMin:.7,resolucion:600},te.termico||{}),Y=n=>document.getElementById(n),On=n=>n.toLocaleString("es-ES",{style:"currency",currency:te.moneda||"EUR"}),At=(n,t=0)=>n.toLocaleString("es-ES",{minimumFractionDigits:t,maximumFractionDigits:t}),Un=(n,t)=>n==null||!isFinite(n)?"\u2014":At(n,t),ge=n=>String(n??"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Xv=new URLSearchParams(location.search).get("modo")==="interno",mp="aislantech.presupuestador.cajon.v2",qv="aislantech.aislantherm.importar",Yv="../Aislantherm%20v2.html?importar=presupuestador",gp=()=>new Date().toLocaleDateString("es-ES"),xp=["ancho","alto","apoyoIzq","apoyoDer","personalizada","grande","P","L","H","testero","material","camara","cantidad","pyl","pylCapas","pylEspesor","pylTipo","lamina","premarco","recSup","recInt","recExt","referencia"],jv=["personalizada","grande","pyl"],Zv=["referencia","material","camara","pylTipo","premarco"],rr=()=>({alto:1200,lamina:0,premarco:"",recSup:0,recInt:0,recExt:0,pylCapas:1,pylEspesor:12.5,pylTipo:"estandar",...te.porDefecto,H:te.porDefecto.H||oi,referencia:""}),Ei=te.laminaAcustica={nombre:"L\xE1mina ac\xFAstica de alta densidad",lambda:.25,precio_m2:{},...te.laminaAcustica||{}},Ct=Kv()||rr(),ue=[],In=null,Fe=null,Yn=new Map;try{let n=JSON.parse(localStorage.getItem(mp));n&&Array.isArray(n.lineas)&&(ue=n.lineas)}catch{}var sr=()=>{try{localStorage.setItem(mp,JSON.stringify({lineas:ue}))}catch{}},_p="aislantech.presupuestador.cajon.obra",ma={muro:300,holgura:20,canto:250,...te.obra||{}};try{Object.assign(ma,JSON.parse(localStorage.getItem(_p))||{})}catch{}var yp="aislantech.presupuestador.cajon.ventana",ri={...ap,...te.ventana||{}};try{Object.assign(ri,JSON.parse(localStorage.getItem(yp))||{})}catch{}var Jv=()=>{try{localStorage.setItem(yp,JSON.stringify(ri))}catch{}},Ze=ps(),vp="aislantech.presupuestador.cajon.persiana";function Jl(n){let t={...Kh,...te.persiana||{}},e={...t,...n};return e.on=!!e.on,Ze.SISTEMAS[e.sistema]||(e.sistema=t.sistema),e.eje=Number(e.eje),Ze.EJES.includes(e.eje)||(e.eje=t.eje),Ze.VB_ZONA[e.zona]||(e.zona=t.zona),Ze.CTE_PARAMS[e.entorno]||(e.entorno=t.entorno),e.altura=Number(e.altura),e.altura>=bi.altura[0]&&e.altura<=bi.altura[1]||(e.altura=t.altura),e}var xe={...Kh};try{xe=Jl(JSON.parse(localStorage.getItem(vp))||{})}catch{xe=Jl({})}var Sp=()=>{try{localStorage.setItem(vp,JSON.stringify(xe))}catch{}},Ql=(n,t)=>rp({ancho:n.ancho,alto:n.alto},t.rollo.D,xe,Ze),Mp=n=>({...ri,alto:ms(n.alto)?n.alto:ri.alto,sistema:xe.sistema,eje:xe.eje});function Kv(){if(!location.hash.slice(1))return null;let n=new URLSearchParams(location.hash.slice(1)),t=rr();for(let e of xp)n.has(e)&&(t[e]=jv.includes(e)?n.get(e)==="1":Zv.includes(e)?n.get(e):Number(n.get(e)));return t}function Qv(){let n=new URLSearchParams;for(let t of xp)n.set(t,typeof Ct[t]=="boolean"?Ct[t]?"1":"0":Ct[t]);history.replaceState(null,"","#"+n.toString())}function su(n,t,e,i){Y(n).innerHTML=e.map(s=>`<label class="opt"><input type="radio" name="${t}" value="${s}"><span>${i(s)}</span></label>`).join("")}su("optP","P",Zi.P,n=>`<b>${n} mm</b><small>profundidad</small>`);su("optL","L",Zi.L,n=>`<b>${n} mm</b><small class="diam"></small>`);su("optT","testero",Zi.testero,n=>`<b>OSB ${n} mm</b><small>${n===15?"est\xE1ndar":"reducido"}</small>`);Y("material").innerHTML=(te.materiales||[]).map(n=>`<option value="${ge(n.id)}">${ge(n.nombre)} \xB7 \u03BB ${At(n.lambda,3)}</option>`).join("");var tS=n=>(Ma.find(t=>t.id===n)||ru()[n]||{nombre:n}).nombre,eS="aislantech.presupuestador.premarco.perfiles",ru=()=>{try{return JSON.parse(localStorage.getItem(eS)||"{}")||{}}catch{return{}}};wu(n=>ru()[n]||null);function bp(){let n=Object.values(ru());Y("premarco").innerHTML=`<option value="">Sin premarco (perfil T interior)</option><optgroup label="Cat\xE1logo">${Ma.map(t=>`<option value="${t.id}">${ge(t.nombre)}</option>`).join("")}</optgroup>`+(n.length?`<optgroup label="Subidos en el presupuestador de fundas">${n.map(t=>`<option value="${ge(t.id)}">${ge(t.nombre)}</option>`).join("")}</optgroup>`:"")}bp();Y("lamina").innerHTML='<option value="0">Sin l\xE1mina</option>'+wa.map(n=>`<option value="${n}">${n} mm</option>`).join("");var Wi=te.placasYeso||{},pn=n=>Ki(n,Wi);Y("pylCapas").innerHTML=uc.map(n=>`<option value="${n}">${n===1?"1 placa":"2 placas"}</option>`).join("");Y("pylEspesor").innerHTML=hc.map(n=>`<option value="${n}">${String(n).replace(".",",")} mm</option>`).join("");Y("pylTipo").innerHTML=Object.keys({...Ia,...Wi}).map(n=>{let t=Ki({pyl:!0,pylTipo:n},Wi),e=(Wi[n]||Ia[n]||{}).corto||t.nombre;return`<option value="${n}" title="${ge(t.nombre)}">${ge(e.charAt(0).toUpperCase()+e.slice(1))} \xB7 \u03BB ${At(t.lambda,2)}</option>`}).join("");Y("camara").innerHTML=Object.entries(eu).map(([n,t])=>`<option value="${n}">${t}</option>`).join("");function nS(n){let t=n?Ta:oc,e=hr(n),i=s=>At(s,Number.isInteger(s)?0:1);return`Profundidad ${t.P[0]}\u2013${t.P[1]} mm \xB7 pared interior ${t.L[0]}\u2013${t.L[1]} mm \xB7 altura ${t.H[0]}\u2013${t.H[1]} mm. C\xE1mara del rollo \xD8 = profundidad \u2212 pared interior \u2212 ${i(e.ext)} mm (m\xEDnimo 100 mm).`+(n?` Gran formato: tapa de ${e.tapa} mm (${e.sup} mm como m\xEDnimo sobre el rollo) y pared exterior de ${i(e.ext)} mm como m\xEDnimo frente al rollo, 1,5 veces las del est\xE1ndar.`:" Para m\xE1s profundidad o altura, usa los recrecidos o el gran formato.")}var au=n=>n.grande?"Gran formato":"Personalizada",pp=[te.limites.recrecidoMin??wi.min,te.limites.recrecidoMax??wi.max],vn=pc(te),_s=n=>!!(n.recSup||n.recInt||n.recExt),ou=n=>[n.recSup&&`sup. ${At(n.recSup)}`,n.recInt&&`int. ${At(n.recInt)}`,n.recExt&&`ext. ${At(n.recExt)}`].filter(Boolean).join(" \xB7 ");function tc(){for(let n of["ancho","apoyoIzq","apoyoDer","cantidad","referencia","material","camara"])Y(n).value=Ct[n]??"";Y("alto").value=Number.isFinite(Ct.alto)&&Ct.alto>0?Ct.alto:"",Y("pyl").checked=!!Ct.pyl,Y("pylCapas").value=String(Ct.pylCapas||1),Y("pylEspesor").value=String(Ct.pylEspesor||12.5),Y("pylTipo").value=Ct.pylTipo||"estandar",zp(),Y("lamina").value=String(Ct.lamina||0),bp(),Y("premarco").value=Ct.premarco||"";for(let n of wi.claves)Y(n).value=Ct[n]>0?Ct[n]:"";document.querySelector(`input[name="tipoSec"][value="${Ct.grande?"gran":Ct.personalizada?"per":"cat"}"]`).checked=!0,Y("Pp").value=Ct.P,Y("Lp").value=Ct.L,Y("Hp").value=Ct.H;for(let n of["P","L","testero"])document.querySelectorAll(`input[name="${n}"]`).forEach(t=>{t.checked=Number(t.value)===Ct[n]});Ep()}function Ep(){let n=document.querySelector('input[name="tipoSec"]:checked').value,t=n!=="cat";Y("secCatalogo").hidden=t,Y("secPersonal").hidden=!t,Y("limitesPer").textContent=nS(n==="gran")}function iS(){let n=s=>{let r=Y(s).value.trim();return r===""?NaN:Number(r)},t=document.querySelector('input[name="tipoSec"]:checked').value,e=t!=="cat",i=s=>Number(document.querySelector(`input[name="${s}"]:checked`)?.value);Ct={ancho:n("ancho"),alto:n("alto"),apoyoIzq:n("apoyoIzq"),apoyoDer:n("apoyoDer"),cantidad:n("cantidad"),referencia:Y("referencia").value.trim(),pyl:Y("pyl").checked,pylCapas:Number(Y("pylCapas").value)||1,pylEspesor:Number(Y("pylEspesor").value)||12.5,pylTipo:Y("pylTipo").value||"estandar",lamina:Number(Y("lamina").value)||0,premarco:Y("premarco").value||"",material:Y("material").value,camara:Y("camara").value,personalizada:e,grande:t==="gran",testero:i("testero"),P:e?n("Pp"):i("P"),L:e?n("Lp"):i("L"),H:e?n("Hp"):oi};for(let s of wi.claves){let r=n(s);Ct[s]=Number.isNaN(r)?0:r}}var Ap=n=>zn(te,n.material).lambda,gs=n=>[n.P,n.L,n.H,...n.grande?["G"]:[],..._s(n)?[`r${n.recSup||0}/${n.recInt||0}/${n.recExt||0}/${vn.lambda}`]:[],Ap(n),pn(n)?pn(n).clave:0,n.lamina||0,n.lamina?Ei.lambda:"",n.premarco||"",n.camara,Ve.ti,Ve.te,Ve.resolucion].join("|");function Tp(n){let t=zn(te,n.material);return cp(Ri(n),{mat:{nombre:t.nombre,lambda:t.lambda},pyl:n.pyl,placa:pn(n),camara:n.camara,lamina:Ei,recrecido:{nombre:vn.nombre,lambda:vn.lambda}})}async function xa(n,t){let e=gs(n);if(Yn.has(e)&&Yn.get(e).r)return Yn.get(e);let i=Tp(n),s=await up(hp(i,{res:Ve.resolucion,ti:Ve.ti,te:Ve.te,mallado:!0}),t),r={r:s,modelo:i,resumen:dp(s,{ti:Ve.ti,te:Ve.te,fRsiMin:Ve.fRsiMin})};for(Yn.set(e,r);Yn.size>8;)Yn.delete(Yn.keys().next().value);let a=!1;for(let o of ue)gs(o.cfg)===e&&(o.termico={...r.resumen,clave:e},a=!0);return a&&(sr(),jn()),r}function ar(n){let t=gs(n);if(Yn.has(t))return Yn.get(t).resumen;let e=ue.find(i=>i.termico&&gs(i.cfg)===t);return e?e.termico:null}var sS=n=>n&&n.stage?`${n.stage==="U"?"C\xE1lculo de U":n.stage==="fRsi"?"C\xE1lculo de fRsi":"Comprobaci\xF3n de malla"} \xB7 iteraci\xF3n ${n.iter??""}`:"Calculando\u2026";async function rS(){if(!Fe)return;let n={...Fe.cfg};Y("btnTermico").disabled=!0,Y("termEstado").textContent="Calculando con Aislantherm v2\u2026";try{await xa(n,t=>{Y("termEstado").textContent=sS(t)})}catch(t){Y("termEstado").innerHTML=`<span class="ko">Error en el c\xE1lculo: ${ge(t.message)}</span>`}finally{Y("btnTermico").disabled=!1,ga()}}function wp(n){if(!n)return"";let t=[];return n.convergido||t.push('<div class="errbox">C\xE1lculo no convergido: no uses estos valores.</div>'),n.malla!==null&&n.malla>=.01&&t.push(`<div class="warn">Malla: L2D var\xEDa ${Un(n.malla*100,2)} % (criterio &lt; 1 %).</div>`),`${t.join("")}
    <div class="kpi"><div class="kpi-l">U<sub>sb</sub></div><div class="kpi-v">${Un(n.U,3)} <small>W/(m\xB2K)</small></div></div>
    <div class="kpi ${n.cumpleFRsi?"ok":"bad"}"><div class="kpi-l">f<sub>Rsi</sub></div><div class="kpi-v">${Un(n.fRsi,3)}</div><div class="kpi-s">${n.cumpleFRsi?"\u2714 cumple":"\u2718 no cumple"} \u2265 ${Un(n.fRsiMin,2)}</div></div>
    <div class="kpi"><div class="kpi-l">\u03B8<sub>si,min</sub></div><div class="kpi-v">${Un(n.tsiMin,1)} <small>\xB0C</small></div><div class="kpi-s">${n.ti} / ${n.te} \xB0C</div></div>`}function ga(){let n=!!Fe;if(Y("btnTermico").disabled=!n,!n){Y("termKpis").innerHTML="",Y("campo").hidden=!0,["btnInforme","btnAislantherm","btnProyecto"].forEach(s=>{Y(s).disabled=!0});return}let t=Fe.cfg,e=Yn.get(gs(t)),i=ar(t);Y("termKpis").innerHTML=wp(i),Y("btnInforme").disabled=!i,Y("btnAislantherm").disabled=Y("btnProyecto").disabled=!1,e&&e.r?(Y("campo").hidden=!1,nu(Y("campo"),e.r,e.modelo,Ve)):Y("campo").hidden=!0,Y("btnTermico").disabled||(Y("termEstado").innerHTML=i?`Calculado con el n\xFAcleo Aislantherm ${ge(i.version)} \xB7 malla ${i.malla!==null?Un(i.malla*100,2)+" %":"\u2014"} \xB7 \u03BB ${At(Ap(t),3)} (${ge(zn(te,t.material).nombre)})`:"Sin calcular para esta configuraci\xF3n. Tarda unos segundos.")}var xs=new Yl(Y("visor"),Y("tip"));function rn({reencuadrar:n=!1}={}){if(iS(),lS(),!Ct.personalizada&&Number.isFinite(Ct.P)&&Number.isFinite(Ct.L)&&!Ji(Ct.P,Ct.L)){let l=Zi.L.find(c=>Ji(Ct.P,c));document.querySelectorAll('input[name="L"]').forEach(c=>{c.checked=Number(c.value)===l}),Je(`Con profundidad ${Ct.P} mm solo est\xE1 disponible la pared interior de ${l} mm`),Ct.L=l}document.querySelectorAll('input[name="L"]').forEach(l=>{let c=Number(l.value),d=Ji(Ct.P,c);l.disabled=!d,l.closest(".opt").classList.toggle("off",!d),l.closest(".opt").querySelector(".diam").textContent=d?`\xD8 c\xE1mara ${Ct.P-c-15} mm`:"no disponible"});let t=gc(Ct,te.limites),e=Ct.ancho+Ct.apoyoIzq+Ct.apoyoDer;Y("longitudTotal").innerHTML=Number.isFinite(e)?`Longitud total del caj\xF3n: <b>${At(e)} mm</b> (hueco + apoyos)`:"",Y("diamCamara").textContent=Number.isFinite(Ct.P-Ct.L)?`\xD8 c\xE1mara del rollo: ${At(Ct.P-Ct.L-hr(Ct.grande).ext,1)} mm \xB7 altura ${At(Ct.H)} mm`:"";let i=Ct.P+(Ct.recInt||0)+(Ct.recExt||0),s=Ct.H+(Ct.recSup||0);if(Y("recNota").textContent=`Primero el superior (ancho = profundidad del caj\xF3n); despu\xE9s interior y exterior, de la base a la coronaci\xF3n del superior. Espesor de ${pp[0]} a ${pp[1]} mm, en ${vn.nombre} (\u03BB ${At(vn.lambda,3)}).`+(_s(Ct)&&Number.isFinite(i+s)?` Secci\xF3n total: ${At(i)} \xD7 ${At(s)} mm.`:""),Y("premarcoNota").textContent=Ct.premarco?`El caj\xF3n apoya en el dintel del premarco, que queda alojado en la base de la pared interior (holgura ${At(ji.holgura,1)} mm). Sustituye al perfil T interior. Las jambas del premarco llevan la funda de EPS (presupuestador de fundas, remate superior \xABcaj\xF3n t\xFAnel\xBB).`:"",Y("errores").hidden=!t.length,Y("errores").innerHTML=t.length?"<b>Revisa:</b><ul>"+t.map(l=>`<li>${ge(l)}</li>`).join("")+"</ul>":"",document.body.classList.toggle("invalido",t.length>0),Y("btnDxf").disabled=Y("btnIfc").disabled=Y("btnAnadir").disabled=t.length>0,t.length){Fe=null,Y("precioLinea").textContent="",Y("acustica").innerHTML="",Y("persianaRes").innerHTML="",ga();return}let r=Ri(Ct),a=Na(r,Ct,te);Fe={sec:r,pre:a,cfg:{...Ct}};let o=`${a.medidas.longitud}|${r.envolvente.ancho}|${r.envolvente.alto}`;o!==rn.clave&&(n=!0,rn.clave=o),xs.construir(r,Ct,{placa:pn(Ct),muro:Y("muro").checked,obra:ma,ventana:Mp(Ct),reencuadrar:n,corte:Y("corte").checked,posCorte:Y("posCorte").value/100}),n&&Y("corte").checked&&xs.encuadrarCorte(),uS(r),fS(r),Y("seccion").innerHTML=Da(r,Ct,Wi),Y("precioLinea").innerHTML=`${r.catalogo?"":`<span class="badge">${au(Ct)}</span> `}Precio de esta l\xEDnea: <b>${On(a.unidad)}</b> /ud \xD7 ${a.cantidad} = <b>${On(a.base)}</b> + IVA`,pS(r,a),ga(),Qv()}var aS="../An%C3%A1lisis%20viento%20persianas.html",oS=Object.keys(Ze.SISTEMAS).sort((n,t)=>Ze.SISTEMAS[t].tipo.localeCompare(Ze.SISTEMAS[n].tipo)||n.localeCompare(t));Y("perSistema").innerHTML=["PUR","EX"].map(n=>`<optgroup label="${n==="PUR"?"Conformadas (CONF)":"Extrusionadas (EXTR)"}">${oS.filter(t=>Ze.SISTEMAS[t].tipo===n).map(t=>{let e=Ze.SISTEMAS[t];return`<option value="${t}">${t} \xB7 cobertura ${e.cobertura} mm${e.densidad==="AD"?" \xB7 alta densidad":""}</option>`}).join("")}</optgroup>`).join("");Y("perEje").innerHTML=Ze.EJES.map(n=>`<option value="${n}">\xD8 ${n} mm</option>`).join("");Y("vientoZona").innerHTML=Object.entries(Ze.VB_ZONA).map(([n,t])=>`<option value="${n}">${n} \xB7 vb ${t} m/s</option>`).join("");Y("vientoEntorno").innerHTML=Object.entries(np).map(([n,t])=>`<option value="${n}">${ge(t)}</option>`).join("");function Rp(){Y("perSistema").value=xe.sistema,Y("perEje").value=String(xe.eje),Y("vientoOn").checked=xe.on,Y("vientoZona").value=xe.zona,Y("vientoEntorno").value=xe.entorno,Y("vientoAltura").value=xe.altura,lu()}function lu(){Y("vientoOpciones").classList.toggle("off",!Y("vientoOn").checked);for(let n of["vientoZona","vientoEntorno","vientoAltura"])Y(n).disabled=!Y("vientoOn").checked}function lS(){let n=JSON.stringify(xe),t=Number(Y("vientoAltura").value);xe=Jl({...xe,sistema:Y("perSistema").value,eje:Y("perEje").value,on:Y("vientoOn").checked,zona:Y("vientoZona").value,entorno:Y("vientoEntorno").value,altura:Y("vientoAltura").value.trim()!==""&&t>=bi.altura[0]&&t<=bi.altura[1]?t:xe.altura}),lu(),JSON.stringify(xe)!==n&&(Sp(),ue.length&&jn())}var Cp={ok:"ok",panos:"aviso",consultar:"aviso","no-cabe":"ko"};function Ip(n){if(!n)return"";let t=n.clase?`clase ${n.clase}`:"por debajo de V2 (se comprueba con V2)";return n.fuera?`${t} \xB7 alto fuera de la tabla ensayada: consultar`:`${t} \xB7 ancho m\xE1x. por pa\xF1o ${At(n.anchoMax)} mm \u2192 ${n.panos===1?"1 pa\xF1o":`${n.panos} pa\xF1os (gu\xEDa intermedia)`}`}var cu=n=>n?`${n.sistema} con eje \xD8 ${n.eje} (rollo \xD8 ${At(n.D)} mm)`:"ning\xFAn sistema de la tabla cumple: consultar";function cS(n){if(!n)return'<div class="per-chip">Persiana: sin alto del hueco</div>';let t=n.viento,e=`${ge(n.sistema)} \xD8${n.eje} \xB7 rollo \xD8 ${At(n.D)}/${At(n.camara)} mm${n.cabe?"":" NO CABE"}${t?` \xB7 viento ${t.clase||"< V2"}${t.fuera?": consultar":t.panos>1?`: ${t.panos} pa\xF1os`:""}`:""}`;return`<div class="per-chip ${Cp[n.estado]}">Persiana: ${e}${n.estado!=="ok"?` \xB7 alternativa: ${ge(cu(n.alternativa))}`:""}</div>`}function hS(n,t){let e=[["Persiana (referencia)",`${ge(xe.sistema)} \xB7 eje \xD8 ${xe.eje} mm${ms(t.alto)?` \xB7 alto ${At(t.alto)} mm`:" \xB7 sin alto del hueco"}`]];if(!n)return e;e.push(["Rollo de la persiana subida",`\xD8 \u2248 ${At(n.D)} mm = \u221A(eje\xB2 + k \xB7 alto) en c\xE1mara \xD8 ${At(n.camara,1)} mm \xB7 ${n.cabe?"cabe":'<b class="ko">NO CABE</b>'}`]);let i=n.viento;return e.push(["Viento (UNE-EN 13659 \xB7 CTE DB-SE-AE)",i?`zona ${i.zona} (vb ${i.vb} m/s), entorno ${i.entorno}, z ${At(i.altura,1)} m \u2192 p \u2248 ${At(Math.round(i.pa))} Pa \xB7 ${Ip(i)}`:"sin comprobar"]),n.estado!=="ok"&&e.push(["Alternativa que cumple",ge(cu(n.alternativa))]),e}function uS(n){let t=Mp(Ct),{D:e,Dmax:i}=ql(t),s=i<=n.rollo.D;Y("ventanaFila").classList.toggle("off",!ri.on),Y("ventanaCierreTxt").textContent=`${Math.round(ri.cierre*100)} %`,Y("rolloInfo").className="obra-info"+(s?"":" ko"),Y("rolloInfo").textContent=`${xe.sistema} \xB7 eje \xD8 ${xe.eje} \xB7 alto ${At(t.alto)} mm${ms(Ct.alto)?"":" (sin alto del hueco: valor de simulaci\xF3n)"}: rollo subido \xD8 \u2248 ${At(i)} mm en c\xE1mara \xD8 ${At(n.rollo.D,1)} mm${s?" \xB7 cabe":" \xB7 NO CABE"} (ahora \xD8 \u2248 ${At(e)} mm).`;let r=Ql(Ct,n),a;if(!r)a=`<p class="note">Indica el alto del hueco (${At(bi.alto[0])} a ${At(bi.alto[1])} mm) para comprobar el rollo${xe.on?" y el viento":""} de esta l\xEDnea.</p>`;else{let o=r.viento,l=Cp[r.estado],c={ok:"Cumple",panos:`Necesita ${o&&o.panos} pa\xF1os`,consultar:"Consultar al fabricante","no-cabe":"El rollo no cabe en la c\xE1mara"}[r.estado];a=`<div class="per-res ${l}"><b>${c}</b> <small>\xB7 l\xEDnea en edici\xF3n, hueco ${At(r.ancho)} \xD7 ${At(r.alto)} mm</small>
      <ul><li>Rollo subido: \xD8 \u2248 ${At(r.D)} mm (${ge(r.sistema)}, eje \xD8 ${r.eje}) en c\xE1mara \xD8 ${At(r.camara,1)} mm \xB7 ${r.cabe?"cabe":"<b>no cabe</b>"}</li>
      ${o?`<li>Viento: p \u2248 ${At(Math.round(o.pa))} Pa (vb ${o.vb} m/s \xB7 c<sub>e</sub> ${At(o.ce,2)} \xB7 C<sub>p</sub> ${At(Ze.CP_PERSIANA,2)} \xB7 z ${At(o.altura,1)} m) \u2192 ${Ip(o)}</li>`:""}
      ${r.estado!=="ok"?`<li>Alternativa: ${ge(cu(r.alternativa))}</li>`:""}</ul></div>`}Y("persianaRes").innerHTML=a,Y("vientoNota").textContent=xe.on?"Zona seg\xFAn el mapa de la Figura D.1 del CTE (por ejemplo, Bilbao, A Coru\xF1a y Barcelona: C; Zaragoza, Murcia y Vigo: B; Madrid, Sevilla y Val\xE8ncia: A). Ancho m\xE1ximo por pa\xF1o seg\xFAn las tablas del sistema.":"Sin el viento solo se comprueba que el rollo cabe en la c\xE1mara."}function dS(){let n=xe;return`<p class="note"><b>Persiana:</b> ${ge(n.sistema)}, eje \xD8 ${n.eje} mm; rollo \xD8 = \u221A(eje\xB2 + k \xB7 alto). ${n.on?`<b>Viento</b> (orientativo, no cambia el precio): zona ${n.zona} (vb ${Ze.VB_ZONA[n.zona]} m/s), entorno ${n.entorno}, altura del hueco m\xE1s alto ${At(n.altura,1)} m, C<sub>p</sub> ${At(Ze.CP_PERSIANA,2)}; clase seg\xFAn UNE-EN 13659 y ancho m\xE1ximo por pa\xF1o seg\xFAn las tablas del sistema. El fabricante de la persiana debe confirmar el sistema.`:"Resistencia al viento no comprobada."}</p>`}document.addEventListener("click",n=>{let t=n.target.closest("#lnkViento");if(!t)return;let i=(ue.length?ue.map((r,a)=>({c:r.cfg,ref:r.cfg.referencia||`L\xEDnea ${a+1}`})):[{c:Ct,ref:Ct.referencia||"Hueco"}]).filter(r=>ms(r.c.alto)&&r.c.ancho>0).map(r=>({ref:r.ref,planta:+(xe.altura/Ze.ALTURA_PLANTA).toFixed(3),ancho:r.c.ancho,alto:r.c.alto})),s={zona:xe.on?xe.zona:null,aspereza:xe.entorno,altura:xe.altura,sistema:xe.sistema,eje:xe.eje,huecos:i};t.href=`${aS}#presupuestador=${encodeURIComponent(JSON.stringify(s))}`});Y("vientoOn").addEventListener("change",lu);var iu=(n=Ct)=>{let t=zn(te,n.material).densidad,e=pn(n);return{...te.acustica||{},...Ei.densidad?{densidadLamina:Ei.densidad}:{},...t>0?{densidadEPS:t}:{},...e?{masaPlaca:e.masa}:{},...vn.densidad>0?{densidadRecrecido:vn.densidad}:{}}},ir=n=>At(Math.round(n));function fS(n){let t=La(n,Ct,iu()),e;if(!t.fiable)e=`<div class="kpi"><div class="kpi-l">D<sub>n,e,A</sub> estimado</div><div class="kpi-v">no estimable</div></div>
    <p class="note">La pared interior sola pesa \u2248 ${At(t.mInf,1)} kg/m\xB2: por debajo de ${At(5)} kg/m\xB2 la ley de masa no es aplicable. Marca la placa de yeso o a\xF1ade la l\xE1mina ac\xFAstica para obtener una referencia.</p>`;else{let i="";if(!t.lamina)try{let s=Ri({...Ct,lamina:5}),r=La(s,Ct,iu());i=` \xB7 con l\xE1mina ac\xFAstica de 5 mm \u2248 ${ir(r.Dne)} dB`}catch{}e=`<div class="kpi"><div class="kpi-l">D<sub>n,e,A</sub> estimado</div><div class="kpi-v">\u2248 ${ir(t.Dne)} <small>dB</small></div><div class="kpi-s">solo referencia</div></div>
    <p class="note">Pared interior: R<sub>A</sub> \u2248 ${ir(t.RA)} dBA (franja inferior ${At(t.mInf,1)} kg/m\xB2 \u2192 ${ir(t.rInf)} dBA; franja superior sin l\xE1mina ${At(t.mSup,1)} kg/m\xB2 \u2192 ${ir(t.rSup)} dBA) \xB7 cara interior ${At(t.S,2)} m\xB2${i}.</p>`}return Y("acustica").innerHTML=e+`<div class="warn aviso-ac"><b>Solo como referencia.</b> ${ge(zu)}${t.pyl?"":" Sin la placa de yeso el valor es todav\xEDa menos fiable."}</div>`,t}function pS(n,t){let e=t.medidas,i=Ct,s=zn(te,i.material),r=[["Tipo",n.catalogo?"Cat\xE1logo":`${au(i)} \xB7 requiere revisi\xF3n t\xE9cnica`],["Dimensiones (P \xD7 H \xD7 L)",`${At(n.P,1)} \xD7 ${At(n.H,1)} \xD7 ${At(e.longitud)} mm`],["Recrecidos",_s(i)?`${ge(vn.nombre)} \u03BB ${At(vn.lambda,3)}: ${ou(i)} mm \xB7 ${At(e.volRecrecido,4)} m\xB3 \xB7 secci\xF3n total ${At(n.envolvente.ancho,1)} \xD7 ${At(n.envolvente.alto,1)} mm`:"sin recrecidos"],["Hueco / apoyos",`${i.ancho} mm \xB7 izq. ${i.apoyoIzq} mm \xB7 der. ${i.apoyoDer} mm`],["Pared interior (m\xEDnimo frente al rollo)",`${At(n.L,1)} mm`],["Pared exterior (m\xEDnimo frente al rollo)",`${At(n.ext,1)} mm`],["Tapa superior",`${At(n.formato.tapa)} mm \xB7 ${At(n.formato.sup)} mm como m\xEDnimo sobre el rollo`],["\xD8 c\xE1mara del rollo",`${At(n.rollo.D,1)} mm`],["Abertura inferior entre paredes",`${At(n.b-n.a,1)} mm`],["Material",`${s.nombre} \xB7 \u03BB ${At(s.lambda,3)} W/(m\xB7K)`],["Testeros",`2 \xD7 OSB ${i.testero} mm`],["Volumen de EPS",`${At(e.volEPS,4)} m\xB3`],["Premarco",n.premarco?`${ge(n.premarco.nombre)} \xB7 ${At(n.premarco.D,1)} \xD7 ${At(n.premarco.H,1)} mm \xB7 alojamiento ${At(n.premarco.xP,1)} \xD7 ${At(n.premarco.yP,1)} mm en la base de la pared interior \xB7 sustituye al perfil T interior \xB7 de obra, no se suministra`:"sin premarco"],["L\xE1mina ac\xFAstica (cara del rollo, pared interior)",i.lamina?`${ge(Ei.nombre)} ${i.lamina} mm \xB7 ${At(e.m2Lamina,3)} m\xB2 \xB7 \u03BB ${At(Ei.lambda,3)}`:"sin l\xE1mina"],["Atenuaci\xF3n ac\xFAstica (referencia, no ensayada)",(()=>{let a=La(n,i,iu(i));return a.fiable?`D<sub>n,e,A</sub> \u2248 ${ir(a.Dne)} dB (estimaci\xF3n por ley de masa)`:"no estimable sin placa de yeso ni l\xE1mina"})()],...hS(Ql(i,n),i),["Cara interior",pn(i)?`placa de yeso ${pn(i).texto} \xB7 ${At(pn(i).masa,1)} kg/m\xB2 \xB7 \u03BB ${At(pn(i).lambda,2)} (obra; solo para el c\xE1lculo, no se suministra)`:"sin placa"]];Y("datos").innerHTML=r.map(([a,o])=>`<tr><th>${a}</th><td>${o}</td></tr>`).join("")}function Pp(n,t){let e=zn(te,n.material);return`${n.personalizada?`<span class="badge">${au(n)}</span> `:""}P ${At(n.P,1)} \xB7 H ${At(n.H,1)} \xB7 pared int. ${At(n.L,1)} mm<br>
    <small>L ${At(n.ancho+n.apoyoIzq+n.apoyoDer)} mm (hueco ${n.ancho}${ms(n.alto)?` \xD7 ${n.alto}`:""} + ${n.apoyoIzq}/${n.apoyoDer}) \xB7 ${ge(e.nombre)} \xB7 testeros ${n.testero} mm${_s(n)?` \xB7 recrecidos ${ou(n)} mm`:""}${n.lamina?` \xB7 l\xE1mina ac\xFAstica ${n.lamina} mm`:""}${n.premarco?` \xB7 sobre premarco ${ge(tS(n.premarco))}`:""}${pn(n)?` \xB7 PYL ${pn(n).texto} (c\xE1lculo)`:""}</small>${t===void 0?"":cS(t)}`}function Lp(n){try{let t=Ri(n.cfg);return{sec:t,pre:Na(t,n.cfg,te),err:gc(n.cfg,te.limites),per:Ql(n.cfg,t)}}catch(t){return{err:[t.message]}}}function jn(){if(Y("nLineas").textContent=ue.length?`${ue.length} l\xEDnea${ue.length>1?"s":""}`:"",["btnTermTodas","btnDxfTodas","btnIfcTodas","btnAislanthermTodas","btnImprimir","btnExportar","btnVaciar"].forEach(i=>{Y(i).disabled=!ue.length}),!ue.length){Y("lineas").innerHTML='<p class="note">Todav\xEDa no hay l\xEDneas. Configura un caj\xF3n y pulsa \xABA\xF1adir al presupuesto\xBB. Puedes a\xF1adir tantas como ventanas tenga la obra.</p>';return}let n=[],t='<div class="tabla-scroll"><table class="t lineas"><tr><th>#</th><th>Referencia</th><th>Configuraci\xF3n</th><th>T\xE9rmica</th><th class="r">Cant.</th><th class="r">Precio ud.</th><th class="r">Importe</th><th></th></tr>';ue.forEach((i,s)=>{let{pre:r,err:a,per:o}=Lp(i);r&&!a.length&&n.push(r.base);let l=i.termico&&gs(i.cfg)===i.termico.clave?i.termico:ar(i.cfg)||null,c=l?`<span class="${l.cumpleFRsi?"":"ko"}">U ${Un(l.U,3)}<br>f<sub>Rsi</sub> ${Un(l.fRsi,3)}</span>`:`<button class="btn btn-out btn-xs" data-acc="term" data-i="${s}" type="button">Calcular</button>`;t+=`<tr class="${In===s?"editando":""}"><td>${s+1}</td><td>${ge(i.cfg.referencia)||"\u2014"}</td><td>${Pp(i.cfg,o)}${a.length?`<div class="ko">${ge(a.join(" \xB7 "))}</div>`:""}</td>
      <td class="term">${c}</td><td class="r">${i.cfg.cantidad}</td><td class="r">${r?On(r.unidad):"\u2014"}</td><td class="r"><b>${r?On(r.base):"\u2014"}</b></td>
      <td class="acc"><button class="btn btn-out btn-xs" data-acc="editar" data-i="${s}" type="button">Editar</button><button class="btn btn-out btn-xs" data-acc="dup" data-i="${s}" type="button">Duplicar</button><button class="btn btn-out btn-xs" data-acc="dxf" data-i="${s}" type="button">DXF</button><button class="btn btn-out btn-xs" data-acc="ifc" data-i="${s}" type="button">BIM</button><button class="btn btn-out btn-xs" data-acc="informe" data-i="${s}" type="button">Informe</button><button class="btn btn-out btn-xs del" data-acc="borrar" data-i="${s}" type="button" aria-label="Eliminar l\xEDnea ${s+1}">\u2715</button></td></tr>`});let e=mc(n,te);t+=`<tr class="subt"><td colspan="6">Base imponible</td><td class="r">${On(e.base)}</td><td></td></tr>
        <tr class="subt"><td colspan="6">IVA ${At(te.iva*100)} %</td><td class="r">${On(e.iva)}</td><td></td></tr>
        <tr class="total"><td colspan="6">TOTAL</td><td class="r">${On(e.total)}</td><td></td></tr></table></div>`,Y("lineas").innerHTML=t}function mS(){if(!Fe)return;let n=ar(Fe.cfg),t={cfg:{...Fe.cfg},termico:n?{...n,clave:gs(Fe.cfg)}:null};In!==null?(ue[In]={...ue[In],...t},Je(`L\xEDnea ${In+1} actualizada`),or()):(ue.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),...t}),Je(`L\xEDnea ${ue.length} a\xF1adida al presupuesto`),Y("referencia").value=""),sr(),jn(),rn()}function gS(n){In=n,Ct={...rr(),...ue[n].cfg},tc(),Y("modoEdicion").hidden=!1,Y("modoEdicion").innerHTML=`Editando la <b>l\xEDnea ${n+1}</b>${ue[n].cfg.referencia?" \xB7 "+ge(ue[n].cfg.referencia):""}`,Y("btnAnadir").textContent=`Guardar cambios en la l\xEDnea ${n+1}`,Y("btnCancelar").hidden=!1,rn({reencuadrar:!0}),jn(),window.scrollTo({top:0,behavior:"smooth"})}function or(){In=null,Y("modoEdicion").hidden=!0,Y("btnAnadir").textContent="A\xF1adir al presupuesto",Y("btnCancelar").hidden=!0,jn()}Y("lineas").addEventListener("click",async n=>{let t=n.target.closest("button[data-acc]");if(!t)return;let e=Number(t.dataset.i),i=ue[e];if(t.dataset.acc==="editar")gS(e);else if(t.dataset.acc==="dup")ue.splice(e+1,0,{...JSON.parse(JSON.stringify(i)),id:Date.now().toString(36)}),sr(),jn(),Je(`L\xEDnea ${e+1} duplicada`);else if(t.dataset.acc==="borrar"){if(!confirm(`\xBFEliminar la l\xEDnea ${e+1}${i.cfg.referencia?" ("+i.cfg.referencia+")":""}?`))return;ue.splice(e,1),In===e?or():In!==null&&In>e&&In--,sr(),jn()}else if(t.dataset.acc==="dxf")hu([{cfg:i.cfg,titulo:`L\xEDnea ${e+1}`}]);else if(t.dataset.acc==="ifc")uu([{cfg:i.cfg,titulo:`L\xEDnea ${e+1}`}]);else if(t.dataset.acc==="term"){t.disabled=!0,t.textContent="\u2026";try{await xa(i.cfg)}catch(s){Je("Error: "+s.message)}jn(),ga()}else t.dataset.acc==="informe"&&Fp(i.cfg,`L\xEDnea ${e+1}`)});async function xS(){let n=Y("btnTermTodas");n.disabled=!0;try{for(let t=0;t<ue.length;t++)if(!ar(ue[t].cfg)){n.textContent=`Calculando ${t+1}/${ue.length}\u2026`;try{await xa(ue[t].cfg)}catch(e){Je(`L\xEDnea ${t+1}: ${e.message}`)}}}finally{n.textContent="Calcular t\xE9rmica de todas",n.disabled=!1,jn(),ga()}}function _a(n,t,e){let i=document.createElement("a");i.href=URL.createObjectURL(new Blob([t],{type:e})),i.download=n,document.body.appendChild(i),i.click(),setTimeout(()=>{URL.revokeObjectURL(i.href),i.remove()},1e3)}var Kl=n=>(n||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^\w-]+/g,"_").slice(0,30);function hu(n){let t=n.map(({cfg:s,titulo:r})=>({sec:Ri(s),cfg:{...s,fecha:gp(),catalogoPlacas:Wi},titulo:r})),e,i;if(t.length===1){let{sec:s,cfg:r,titulo:a}=t[0];i=t[0].titulo?dc(t):Ou(s,r),e=`cajon_tunel_${s.grande?"GF_":""}P${s.P}_L${s.L}_H${s.H}${_s(r)?`_R${r.recSup||0}-${r.recInt||0}-${r.recExt||0}`:""}_${r.ancho+r.apoyoIzq+r.apoyoDer}mm${r.referencia?"_"+Kl(r.referencia):""}${a?"_"+Kl(a):""}.dxf`}else i=dc(t),e=`presupuesto_cajon_tunel_${t.length}_lineas.dxf`;_a(e,Du(i),"application/dxf"),Je(`DXF descargado: ${e}`)}function uu(n){let t=n.map(({cfg:a,titulo:o})=>{let l=Ri(a),c=zn(te,a.material);return{sec:l,cfg:a,pre:Na(l,a,te),termico:ar(a),titulo:o,matEPS:{nombre:c.nombre,lambda:c.lambda,densidad:c.densidad},matRec:{nombre:vn.nombre,lambda:vn.lambda,densidad:vn.densidad},lamina:Ei,placa:pn(a),persiana:Ql(a,l),cp:Ze.CP_PERSIANA}}),e=t.filter(a=>!a.termico).length,i=t[0].cfg,s=t[0].sec,r=t.length===1?`cajon_tunel_${s.grande?"GF_":""}P${s.P}_L${s.L}_H${s.H}_${i.ancho+i.apoyoIzq+i.apoyoDer}mm${i.referencia?"_"+Kl(i.referencia):""}${t[0].titulo?"_"+Kl(t[0].titulo):""}.ifc`:`presupuesto_cajon_tunel_${t.length}_lineas.ifc`;_a(r,Fu(t,{nombreArchivo:r,condiciones:Ve,nucleo:Zl}),"application/x-step"),Je(`BIM descargado: ${r}${e?` \xB7 ${e===1&&t.length===1?"sin":e+" sin"} resultados t\xE9rmicos (calcula antes para incluirlos)`:""}`)}function Np(n){return fp(n.map(({cfg:t,titulo:e})=>({nombre:`${e?e+" \xB7 ":""}${t.referencia?t.referencia+" \xB7 ":""}P${t.P} L${t.L} H${t.H}${_s(t)?` \xB7 rec. ${t.recSup||0}/${t.recInt||0}/${t.recExt||0}`:""}`,modelo:Tp(t),ti:Ve.ti,te:Ve.te})))}function Dp(n){let t=JSON.stringify(Np(n));try{localStorage.setItem(qv,t)}catch{_a("Aislantherm_v2_cajon.json",t,"application/json"),Je("No se pudo pasar directamente: abre el .json descargado en Aislantherm v2");return}window.open(Yv,"_blank")}function Op(n,t){Y("impresion").className="impresion "+t,Y("impresion").innerHTML=n,setTimeout(()=>window.print(),60)}var Up=n=>`<div class="f-cab"><span class="logo">AISLAN<b>TECH</b></span><div><b>${n}</b><br>${gp()}</div></div>`;async function Fp(n,t=""){Je("Preparando el informe t\xE9rmico\u2026");let e;try{e=await xa(n)}catch(d){Je("Error en el c\xE1lculo: "+d.message);return}let i=e.resumen,s=Ri(n),r=zn(te,n.material),a=document.createElement("canvas");a.width=1100,a.height=900,nu(a,e.r,e.modelo,Ve);let o=e.r,l=Object.values(e.modelo.materiales),c=`${Up("Informe t\xE9rmico \xB7 caj\xF3n t\xFAnel a medida")}
  <h3>${ge(t)}${n.referencia?" \xB7 "+ge(n.referencia):""}</h3>
  <p>${s.catalogo?"Secci\xF3n de cat\xE1logo":`<b>${s.grande?"Secci\xF3n de gran formato (tapa y pared exterior \xD7 1,5)":"Secci\xF3n personalizada"} (pendiente de revisi\xF3n t\xE9cnica)</b>`}: profundidad ${At(s.P,1)} mm, altura ${At(s.H,1)} mm, pared interior ${At(s.L,1)} mm, \xD8 c\xE1mara del rollo ${At(s.rollo.D,1)} mm. Longitud ${At(n.ancho+n.apoyoIzq+n.apoyoDer)} mm.${_s(n)?` Recrecidos de ${ge(vn.nombre)} (\u03BB ${At(vn.lambda,3)}): ${ou(n)} mm; secci\xF3n total ${At(s.envolvente.ancho,1)} \xD7 ${At(s.envolvente.alto,1)} mm.`:""}</p>
  <div class="kpis imp">${wp(i)}<div class="kpi"><div class="kpi-l">L<sup>2D</sup></div><div class="kpi-v">${Un(i.L2D,4)} <small>W/(m\xB7K)</small></div></div></div>
  <div class="f-g"><img src="${a.toDataURL("image/png")}" alt="Campo de temperaturas"><div>${Da(s,n,Wi)}</div></div>
  <h3>Materiales</h3>
  <table class="t">${l.map(d=>`<tr><th>${ge(d.nombre)}</th><td>${d.kind==="solid"?"\u03BB = "+At(d.k,3)+" W/(m\xB7K)":d.kind==="cav_vent"?"ambiente exterior, Rs = 0,13 m\xB2K/W":d.kind==="cav_slight"?"2 \xB7 \u03BBeq (ISO 10077-2)":"\u03BBeq seg\xFAn ISO 10077-2 (cavidad no ventilada)"}</td></tr>`).join("")}</table>
  <h3>Condiciones y m\xE9todo</h3>
  <table class="t">
    <tr><th>Temperaturas</th><td>\u03B8i = ${Ve.ti} \xB0C \xB7 \u03B8e = ${Ve.te} \xB0C</td></tr>
    <tr><th>U (ISO 10077-2)</th><td>Rsi = 0,13 \xB7 Rse = 0,04 m\xB2K/W \xB7 U = L2D / altura de la cara interior (${At(s.envolvente.alto,1)} mm)</td></tr>
    <tr><th>fRsi (ISO 13788)</th><td>Rsi = 0,25 m\xB2K/W \xB7 criterio fRsi \u2265 ${At(Ve.fRsiMin,2)}</td></tr>
    <tr><th>Contornos</th><td>Cara interior: ${pn(n)?`placa de yeso ${ge(pn(n).texto)}, \u03BB ${At(pn(n).lambda,2)}`:"EPS sin placa"} (Rsi) \xB7 cara exterior (Rse) \xB7 base y coronaci\xF3n adiab\xE1ticas (caj\xF3n aislado)</td></tr>
    <tr><th>C\xE1lculo</th><td>Diferencias finitas 2D, gradiente conjugado \xB7 resoluci\xF3n ${i.res||Ve.resolucion} \xB7 convergencia ${i.convergido?"OK":"NO"} (balance U ${o.conv.U.balance.toExponential(1)}) \xB7 independencia de malla \u0394L2D ${i.malla!==null?Un(i.malla*100,2)+" %":"\u2014"} (criterio &lt; 1 %)</td></tr>
    <tr><th>Software</th><td>N\xFAcleo Aislantherm ${ge(Zl)}. Bater\xEDa de verificaci\xF3n con soluciones exactas (muro multicapa, Laplace 2D, \u03BBeq de cavidades, regiones anidadas): 9/9 casos OK.</td></tr>
  </table>
  <p class="note"><b>Alcance.</b> C\xE1lculo del caj\xF3n aislado, con base y coronaci\xF3n adiab\xE1ticas. No incluye el puente t\xE9rmico de su instalaci\xF3n en obra (muro, dintel, carpinter\xEDa, gu\xEDa). Para \u03A8 y el fRsi en obra hay que modelar el encuentro completo en Aislantherm v2. Los \u03BB son ${te.ejemplo?"orientativos":"los de la tarifa"}: para documentaci\xF3n oficial usa el \u03BBD declarado (DoP) del material.${s.catalogo?"":" La geometr\xEDa personalizada se genera con las reglas del modelo CAD de cat\xE1logo y debe revisarse antes de fabricar."}</p>`;Op(c,"informe")}function _S(){let n=[],t="";ue.forEach((i,s)=>{let{sec:r,pre:a,per:o}=Lp(i);if(!a)return;n.push(a.base);let l=ar(i.cfg);t+=`<tr><td>${s+1}</td><td class="mini">${Da(r,i.cfg,Wi)}</td><td><b>${ge(i.cfg.referencia)||"\u2014"}</b><br>${Pp(i.cfg,o)}</td>
      <td>${l?`U ${Un(l.U,3)}<br>fRsi ${Un(l.fRsi,3)}`:"\u2014"}</td><td class="r">${i.cfg.cantidad}</td><td class="r">${On(a.unidad)}</td><td class="r">${On(a.base)}</td></tr>`});let e=mc(n,te);Op(`${Up("Presupuesto \xB7 caj\xF3n t\xFAnel a medida")}
    <table class="t lineas"><tr><th>#</th><th>Secci\xF3n</th><th>Configuraci\xF3n</th><th>T\xE9rmica</th><th class="r">Cant.</th><th class="r">Precio ud.</th><th class="r">Importe</th></tr>${t}
    <tr class="subt"><td colspan="6">Base imponible</td><td class="r">${On(e.base)}</td></tr><tr class="subt"><td colspan="6">IVA ${At(te.iva*100)} %</td><td class="r">${On(e.iva)}</td></tr>
    <tr class="total"><td colspan="6">TOTAL</td><td class="r">${On(e.total)}</td></tr></table>
    <p class="note">${te.ejemplo?"<b>TARIFA DE EJEMPLO, sin validez comercial.</b> ":""}Precio orientativo sujeto a revisi\xF3n t\xE9cnica. U y fRsi: caj\xF3n aislado, c\xE1lculo Aislantherm v2 (Rsi 0,13 / 0,25; \u03B8i ${Ve.ti} \xB0C, \u03B8e ${Ve.te} \xB0C). Las l\xEDneas personalizadas requieren revisi\xF3n t\xE9cnica antes de fabricar.</p>${dS()}`,"presupuesto")}function yS(){_a(`presupuesto_cajon_tunel_${new Date().toISOString().slice(0,10)}.json`,JSON.stringify({formato:"aislantech-presupuesto-cajon",version:2,fecha:new Date().toISOString(),persiana:xe,lineas:ue},null,1),"application/json")}function vS(n){let t=new FileReader;t.onload=()=>{try{let e=JSON.parse(t.result);if(e.formato!=="aislantech-presupuesto-cajon"||!Array.isArray(e.lineas))throw new Error("no es un presupuesto de caj\xF3n t\xFAnel");let i=e.lineas.filter(s=>s&&s.cfg).map(s=>({id:s.id||Date.now().toString(36),cfg:{...rr(),...s.cfg},termico:s.termico||null}));if(ue.length&&!confirm(`\xBFSustituir las ${ue.length} l\xEDneas actuales por las ${i.length} del archivo?`))return;ue=i,e.persiana&&(xe=Jl(e.persiana),Sp(),Rp()),or(),sr(),rn(),Je(`${i.length} l\xEDneas cargadas${e.persiana?" (con su persiana y viento)":""}`)}catch(e){Je("Archivo no v\xE1lido: "+e.message)}},t.readAsText(n)}function Je(n){let t=Y("toast");t.textContent=n,t.classList.add("on"),clearTimeout(Je._t),Je._t=setTimeout(()=>t.classList.remove("on"),2800)}Y("form").addEventListener("input",n=>{n.target.name!=="tipoSec"&&rn()});Y("form").addEventListener("change",n=>{if(n.target.name==="tipoSec"){if(n.target.value==="per")Y("Pp").value=Ct.P,Y("Lp").value=Ct.L,Y("Hp").value=Ct.H||oi;else if(n.target.value==="gran"){let t=Ta,e=(i,s,r)=>i>=t[s][0]&&i<=t[s][1]?i:r;Y("Pp").value=e(Ct.P,"P",320),Y("Lp").value=Ct.L,Y("Hp").value=e(Ct.H,"H",320)}Ep()}rn()});Y("form").addEventListener("submit",n=>n.preventDefault());Y("btnAnadir").addEventListener("click",mS);Y("btnCancelar").addEventListener("click",()=>{or(),Ct=rr(),tc(),rn({reencuadrar:!0})});Y("btnDxf").addEventListener("click",()=>Fe&&hu([{cfg:Fe.cfg}]));Y("btnIfc").addEventListener("click",()=>Fe&&uu([{cfg:Fe.cfg}]));Y("btnIfcTodas").addEventListener("click",()=>uu(ue.map((n,t)=>({cfg:n.cfg,titulo:`L\xEDnea ${t+1}`}))));Y("btnTermico").addEventListener("click",rS);Y("btnInforme").addEventListener("click",()=>Fe&&Fp(Fe.cfg,In!==null?`L\xEDnea ${In+1}`:"Configuraci\xF3n en edici\xF3n"));Y("btnAislantherm").addEventListener("click",()=>Fe&&Dp([{cfg:Fe.cfg}]));Y("btnProyecto").addEventListener("click",()=>Fe&&_a("Aislantherm_v2_cajon.json",JSON.stringify(Np([{cfg:Fe.cfg}])),"application/json"));Y("btnTermTodas").addEventListener("click",xS);Y("btnDxfTodas").addEventListener("click",()=>hu(ue.map((n,t)=>({cfg:n.cfg,titulo:`L\xEDnea ${t+1}`}))));Y("btnAislanthermTodas").addEventListener("click",()=>Dp(ue.map((n,t)=>({cfg:n.cfg,titulo:`L\xEDnea ${t+1}`}))));Y("btnImprimir").addEventListener("click",_S);Y("btnExportar").addEventListener("click",yS);Y("fichImportar").addEventListener("change",n=>{n.target.files[0]&&vS(n.target.files[0]),n.target.value=""});Y("btnVaciar").addEventListener("click",()=>{confirm("\xBFVaciar el presupuesto? Se eliminan todas las l\xEDneas.")&&(ue=[],or(),sr(),jn())});Y("muro").addEventListener("change",()=>rn());Y("corte").addEventListener("change",()=>{Y("posCorte").disabled=!Y("corte").checked,rn(),Y("corte").checked?xs.encuadrarCorte():xs.encuadrar()});Y("posCorte").addEventListener("input",()=>rn());Y("btnEncuadrar").addEventListener("click",()=>Y("corte").checked?xs.encuadrarCorte():xs.encuadrar());Y("btnReiniciar").addEventListener("click",()=>{or(),Ct=rr(),tc(),rn({reencuadrar:!0})});Y("btnEnlace").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(location.href),Je("Enlace copiado: abre esta misma configuraci\xF3n")}catch{Je("No se pudo copiar; copia la direcci\xF3n de la barra del navegador")}});var SS={obraMuro:["muro",100,1e3],obraHolgura:["holgura",0,300],obraCanto:["canto",100,600]};for(let[n,[t,e,i]]of Object.entries(SS))Y(n).value=ma[t],Y(n).addEventListener("input",()=>{let s=Number(Y(n).value);if(!(!Number.isFinite(s)||s<e||s>i)){ma[t]=s;try{localStorage.setItem(_p,JSON.stringify(ma))}catch{}rn()}});Y("ventana").checked=ri.on;Y("ventanaCierre").value=Math.round(ri.cierre*100);function Bp(){ri.on=Y("ventana").checked,ri.cierre=Number(Y("ventanaCierre").value)/100,Jv(),rn()}Y("ventanaCierre").addEventListener("input",Bp);Y("ventana").addEventListener("change",()=>{Bp(),Y("corte").checked||xs.encuadrar()});function zp(){Y("pylOpciones").classList.toggle("off",!Y("pyl").checked);for(let n of["pylCapas","pylEspesor","pylTipo"])Y(n).disabled=!Y("pyl").checked}Y("pyl").addEventListener("change",zp);var kp=()=>Y("obraFila").classList.toggle("off",!Y("muro").checked);Y("muro").addEventListener("change",kp);async function MS(){if(!te.servidorPrecios)return;let n=new AbortController,t=setTimeout(()=>n.abort(),4e3);try{let e=await fetch(te.servidorPrecios,{cache:"no-store",signal:n.signal});if(!e.ok)throw new Error("HTTP "+e.status);let i=await e.json();if(i.origen!=="panel")return;let s=o=>typeof o=="number"&&Number.isFinite(o)?o:void 0,r={eps_g:s(i.eps_g_m3),eps:s(i.eps_m3)};for(let o of te.materiales||[])r[o.id]!==void 0&&(o.precio_m3=r[o.id]);for(let o of["osbInserto_ml","perfilT_ml","angulo_ml","manoObra_ml","fijoUnidad","recrecido_ml","coeficienteVenta","recargoPersonalizada"])s(i[o])!==void 0&&(te[o]=i[o]);te.testero_m2={...te.testero_m2,...s(i.testero15_m2)!==void 0?{15:i.testero15_m2}:{},...s(i.testero9_m2)!==void 0?{9:i.testero9_m2}:{}};let a={};for(let o of wa)s(i[`lamina${o}_m2`])!==void 0&&(a[o]=i[`lamina${o}_m2`]);Ei.precio_m2={...Ei.precio_m2,...a},te.ejemplo=!1,te.origenPrecios="Tarifa vigente"+(i.actualizado?` (actualizada el ${new Date(i.actualizado).toLocaleDateString("es-ES")}).`:".")}catch(e){console.warn("Precios del servidor no disponibles; se usa config/tarifas.js:",e.message)}finally{clearTimeout(t)}}Xv&&document.body.classList.add("interno");Y("muro").checked=te.porDefecto.muro!==!1;kp();var bS=(async()=>{await MS(),Y("avisoTarifa").hidden=!te.ejemplo,Y("origenPrecios").textContent=te.origenPrecios||"",tc(),Rp(),rn({reencuadrar:!0}),jn()})();window.PRESUPUESTADOR={estado:()=>Fe,lineas:()=>ue,persiana:()=>xe,actualizar:rn,termica:xa,cache:Yn,listo:bS,tarifa:te};})();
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
