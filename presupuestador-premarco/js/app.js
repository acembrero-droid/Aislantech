(()=>{var _p=Object.create;var Qh=Object.defineProperty;var yp=Object.getOwnPropertyDescriptor;var vp=Object.getOwnPropertyNames;var Mp=Object.getPrototypeOf,bp=Object.prototype.hasOwnProperty;var Sp=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var Ep=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of vp(t))!bp.call(n,s)&&s!==e&&Qh(n,s,{get:()=>t[s],enumerable:!(i=yp(t,s))||i.enumerable});return n};var tu=(n,t,e)=>(e=n!=null?_p(Mp(n)):{},Ep(t||!n||!n.__esModule?Qh(e,"default",{value:n,enumerable:!0}):e,n));var Gl=Sp((kl,zl)=>{(function(n,t){typeof kl=="object"&&typeof zl<"u"?zl.exports=t():typeof define=="function"&&define.amd?define(t):(n=typeof globalThis<"u"?globalThis:n||self,n.polygonClipping=t())})(kl,(function(){"use strict";function n(B,u){var h={label:0,sent:function(){if(T[0]&1)throw T[1];return T[1]},trys:[],ops:[]},v,P,T,k;return k={next:U(0),throw:U(1),return:U(2)},typeof Symbol=="function"&&(k[Symbol.iterator]=function(){return this}),k;function U(D){return function(et){return N([D,et])}}function N(D){if(v)throw new TypeError("Generator is already executing.");for(;h;)try{if(v=1,P&&(T=D[0]&2?P.return:D[0]?P.throw||((T=P.return)&&T.call(P),0):P.next)&&!(T=T.call(P,D[1])).done)return T;switch(P=0,T&&(D=[D[0]&2,T.value]),D[0]){case 0:case 1:T=D;break;case 4:return h.label++,{value:D[1],done:!1};case 5:h.label++,P=D[1],D=[0];continue;case 7:D=h.ops.pop(),h.trys.pop();continue;default:if(T=h.trys,!(T=T.length>0&&T[T.length-1])&&(D[0]===6||D[0]===2)){h=0;continue}if(D[0]===3&&(!T||D[1]>T[0]&&D[1]<T[3])){h.label=D[1];break}if(D[0]===6&&h.label<T[1]){h.label=T[1],T=D;break}if(T&&h.label<T[2]){h.label=T[2],h.ops.push(D);break}T[2]&&h.ops.pop(),h.trys.pop();continue}D=u.call(B,h)}catch(et){D=[6,et],P=0}finally{v=T=0}if(D[0]&5)throw D[1];return{value:D[0]?D[1]:void 0,done:!0}}}var t=(function(){function B(u,h){this.next=null,this.key=u,this.data=h,this.left=null,this.right=null}return B})();function e(B,u){return B>u?1:B<u?-1:0}function i(B,u,h){for(var v=new t(null,null),P=v,T=v;;){var k=h(B,u.key);if(k<0){if(u.left===null)break;if(h(B,u.left.key)<0){var U=u.left;if(u.left=U.right,U.right=u,u=U,u.left===null)break}T.left=u,T=u,u=u.left}else if(k>0){if(u.right===null)break;if(h(B,u.right.key)>0){var U=u.right;if(u.right=U.left,U.left=u,u=U,u.right===null)break}P.right=u,P=u,u=u.right}else break}return P.right=u.left,T.left=u.right,u.left=v.right,u.right=v.left,u}function s(B,u,h,v){var P=new t(B,u);if(h===null)return P.left=P.right=null,P;h=i(B,h,v);var T=v(B,h.key);return T<0?(P.left=h.left,P.right=h,h.left=null):T>=0&&(P.right=h.right,P.left=h,h.right=null),P}function r(B,u,h){var v=null,P=null;if(u){u=i(B,u,h);var T=h(u.key,B);T===0?(v=u.left,P=u.right):T<0?(P=u.right,u.right=null,v=u):(v=u.left,u.left=null,P=u)}return{left:v,right:P}}function a(B,u,h){return u===null?B:(B===null||(u=i(B.key,u,h),u.left=B),u)}function o(B,u,h,v,P){if(B){v(""+u+(h?"\u2514\u2500\u2500 ":"\u251C\u2500\u2500 ")+P(B)+`
`);var T=u+(h?"    ":"\u2502   ");B.left&&o(B.left,T,!1,v,P),B.right&&o(B.right,T,!0,v,P)}}var l=(function(){function B(u){u===void 0&&(u=e),this._root=null,this._size=0,this._comparator=u}return B.prototype.insert=function(u,h){return this._size++,this._root=s(u,h,this._root,this._comparator)},B.prototype.add=function(u,h){var v=new t(u,h);this._root===null&&(v.left=v.right=null,this._size++,this._root=v);var P=this._comparator,T=i(u,this._root,P),k=P(u,T.key);return k===0?this._root=T:(k<0?(v.left=T.left,v.right=T,T.left=null):k>0&&(v.right=T.right,v.left=T,T.right=null),this._size++,this._root=v),this._root},B.prototype.remove=function(u){this._root=this._remove(u,this._root,this._comparator)},B.prototype._remove=function(u,h,v){var P;if(h===null)return null;h=i(u,h,v);var T=v(u,h.key);return T===0?(h.left===null?P=h.right:(P=i(u,h.left,v),P.right=h.right),this._size--,P):h},B.prototype.pop=function(){var u=this._root;if(u){for(;u.left;)u=u.left;return this._root=i(u.key,this._root,this._comparator),this._root=this._remove(u.key,this._root,this._comparator),{key:u.key,data:u.data}}return null},B.prototype.findStatic=function(u){for(var h=this._root,v=this._comparator;h;){var P=v(u,h.key);if(P===0)return h;P<0?h=h.left:h=h.right}return null},B.prototype.find=function(u){return this._root&&(this._root=i(u,this._root,this._comparator),this._comparator(u,this._root.key)!==0)?null:this._root},B.prototype.contains=function(u){for(var h=this._root,v=this._comparator;h;){var P=v(u,h.key);if(P===0)return!0;P<0?h=h.left:h=h.right}return!1},B.prototype.forEach=function(u,h){for(var v=this._root,P=[],T=!1;!T;)v!==null?(P.push(v),v=v.left):P.length!==0?(v=P.pop(),u.call(h,v),v=v.right):T=!0;return this},B.prototype.range=function(u,h,v,P){for(var T=[],k=this._comparator,U=this._root,N;T.length!==0||U;)if(U)T.push(U),U=U.left;else{if(U=T.pop(),N=k(U.key,h),N>0)break;if(k(U.key,u)>=0&&v.call(P,U))return this;U=U.right}return this},B.prototype.keys=function(){var u=[];return this.forEach(function(h){var v=h.key;return u.push(v)}),u},B.prototype.values=function(){var u=[];return this.forEach(function(h){var v=h.data;return u.push(v)}),u},B.prototype.min=function(){return this._root?this.minNode(this._root).key:null},B.prototype.max=function(){return this._root?this.maxNode(this._root).key:null},B.prototype.minNode=function(u){if(u===void 0&&(u=this._root),u)for(;u.left;)u=u.left;return u},B.prototype.maxNode=function(u){if(u===void 0&&(u=this._root),u)for(;u.right;)u=u.right;return u},B.prototype.at=function(u){for(var h=this._root,v=!1,P=0,T=[];!v;)if(h)T.push(h),h=h.left;else if(T.length>0){if(h=T.pop(),P===u)return h;P++,h=h.right}else v=!0;return null},B.prototype.next=function(u){var h=this._root,v=null;if(u.right){for(v=u.right;v.left;)v=v.left;return v}for(var P=this._comparator;h;){var T=P(u.key,h.key);if(T===0)break;T<0?(v=h,h=h.left):h=h.right}return v},B.prototype.prev=function(u){var h=this._root,v=null;if(u.left!==null){for(v=u.left;v.right;)v=v.right;return v}for(var P=this._comparator;h;){var T=P(u.key,h.key);if(T===0)break;T<0?h=h.left:(v=h,h=h.right)}return v},B.prototype.clear=function(){return this._root=null,this._size=0,this},B.prototype.toList=function(){return p(this._root)},B.prototype.load=function(u,h,v){h===void 0&&(h=[]),v===void 0&&(v=!1);var P=u.length,T=this._comparator;if(v&&_(u,h,0,P-1,T),this._root===null)this._root=c(u,h,0,P),this._size=P;else{var k=m(this.toList(),d(u,h),T);P=this._size+P,this._root=f({head:k},0,P)}return this},B.prototype.isEmpty=function(){return this._root===null},Object.defineProperty(B.prototype,"size",{get:function(){return this._size},enumerable:!0,configurable:!0}),Object.defineProperty(B.prototype,"root",{get:function(){return this._root},enumerable:!0,configurable:!0}),B.prototype.toString=function(u){u===void 0&&(u=function(v){return String(v.key)});var h=[];return o(this._root,"",!0,function(v){return h.push(v)},u),h.join("")},B.prototype.update=function(u,h,v){var P=this._comparator,T=r(u,this._root,P),k=T.left,U=T.right;P(u,h)<0?U=s(h,v,U,P):k=s(h,v,k,P),this._root=a(k,U,P)},B.prototype.split=function(u){return r(u,this._root,this._comparator)},B.prototype[Symbol.iterator]=function(){var u,h,v;return n(this,function(P){switch(P.label){case 0:u=this._root,h=[],v=!1,P.label=1;case 1:return v?[3,6]:u===null?[3,2]:(h.push(u),u=u.left,[3,5]);case 2:return h.length===0?[3,4]:(u=h.pop(),[4,u]);case 3:return P.sent(),u=u.right,[3,5];case 4:v=!0,P.label=5;case 5:return[3,1];case 6:return[2]}})},B})();function c(B,u,h,v){var P=v-h;if(P>0){var T=h+Math.floor(P/2),k=B[T],U=u[T],N=new t(k,U);return N.left=c(B,u,h,T),N.right=c(B,u,T+1,v),N}return null}function d(B,u){for(var h=new t(null,null),v=h,P=0;P<B.length;P++)v=v.next=new t(B[P],u[P]);return v.next=null,h.next}function p(B){for(var u=B,h=[],v=!1,P=new t(null,null),T=P;!v;)u?(h.push(u),u=u.left):h.length>0?(u=T=T.next=h.pop(),u=u.right):v=!0;return T.next=null,P.next}function f(B,u,h){var v=h-u;if(v>0){var P=u+Math.floor(v/2),T=f(B,u,P),k=B.head;return k.left=T,B.head=B.head.next,k.right=f(B,P+1,h),k}return null}function m(B,u,h){for(var v=new t(null,null),P=v,T=B,k=u;T!==null&&k!==null;)h(T.key,k.key)<0?(P.next=T,T=T.next):(P.next=k,k=k.next),P=P.next;return T!==null?P.next=T:k!==null&&(P.next=k),v.next}function _(B,u,h,v,P){if(!(h>=v)){for(var T=B[h+v>>1],k=h-1,U=v+1;;){do k++;while(P(B[k],T)<0);do U--;while(P(B[U],T)>0);if(k>=U)break;var N=B[k];B[k]=B[U],B[U]=N,N=u[k],u[k]=u[U],u[U]=N}_(B,u,h,U,P),_(B,u,U+1,v,P)}}let b=(B,u)=>B.ll.x<=u.x&&u.x<=B.ur.x&&B.ll.y<=u.y&&u.y<=B.ur.y,x=(B,u)=>{if(u.ur.x<B.ll.x||B.ur.x<u.ll.x||u.ur.y<B.ll.y||B.ur.y<u.ll.y)return null;let h=B.ll.x<u.ll.x?u.ll.x:B.ll.x,v=B.ur.x<u.ur.x?B.ur.x:u.ur.x,P=B.ll.y<u.ll.y?u.ll.y:B.ll.y,T=B.ur.y<u.ur.y?B.ur.y:u.ur.y;return{ll:{x:h,y:P},ur:{x:v,y:T}}},g=Number.EPSILON;g===void 0&&(g=Math.pow(2,-52));let M=g*g,A=(B,u)=>{if(-g<B&&B<g&&-g<u&&u<g)return 0;let h=B-u;return h*h<M*B*u?0:B<u?-1:1};class w{constructor(){this.reset()}reset(){this.xRounder=new I,this.yRounder=new I}round(u,h){return{x:this.xRounder.round(u),y:this.yRounder.round(h)}}}class I{constructor(){this.tree=new l,this.round(0)}round(u){let h=this.tree.add(u),v=this.tree.prev(h);if(v!==null&&A(h.key,v.key)===0)return this.tree.remove(u),v.key;let P=this.tree.next(h);return P!==null&&A(h.key,P.key)===0?(this.tree.remove(u),P.key):u}}let C=new w,y=11102230246251565e-32,S=134217729,V=(3+8*y)*y;function O(B,u,h,v,P){let T,k,U,N,D=u[0],et=v[0],E=0,F=0;et>D==et>-D?(T=D,D=u[++E]):(T=et,et=v[++F]);let G=0;if(E<B&&F<h)for(et>D==et>-D?(k=D+T,U=T-(k-D),D=u[++E]):(k=et+T,U=T-(k-et),et=v[++F]),T=k,U!==0&&(P[G++]=U);E<B&&F<h;)et>D==et>-D?(k=T+D,N=k-T,U=T-(k-N)+(D-N),D=u[++E]):(k=T+et,N=k-T,U=T-(k-N)+(et-N),et=v[++F]),T=k,U!==0&&(P[G++]=U);for(;E<B;)k=T+D,N=k-T,U=T-(k-N)+(D-N),D=u[++E],T=k,U!==0&&(P[G++]=U);for(;F<h;)k=T+et,N=k-T,U=T-(k-N)+(et-N),et=v[++F],T=k,U!==0&&(P[G++]=U);return(T!==0||G===0)&&(P[G++]=T),G}function z(B,u){let h=u[0];for(let v=1;v<B;v++)h+=u[v];return h}function Z(B){return new Float64Array(B)}let Q=(3+16*y)*y,L=(2+12*y)*y,Y=(9+64*y)*y*y,H=Z(4),$=Z(8),lt=Z(12),J=Z(16),nt=Z(4);function at(B,u,h,v,P,T,k){let U,N,D,et,E,F,G,ot,rt,ht,ft,It,dt,Tt,kt,gt,jt,le,Ie=B-P,nn=h-P,je=u-T,hn=v-T;Tt=Ie*hn,F=S*Ie,G=F-(F-Ie),ot=Ie-G,F=S*hn,rt=F-(F-hn),ht=hn-rt,kt=ot*ht-(Tt-G*rt-ot*rt-G*ht),gt=je*nn,F=S*je,G=F-(F-je),ot=je-G,F=S*nn,rt=F-(F-nn),ht=nn-rt,jt=ot*ht-(gt-G*rt-ot*rt-G*ht),ft=kt-jt,E=kt-ft,H[0]=kt-(ft+E)+(E-jt),It=Tt+ft,E=It-Tt,dt=Tt-(It-E)+(ft-E),ft=dt-gt,E=dt-ft,H[1]=dt-(ft+E)+(E-gt),le=It+ft,E=le-It,H[2]=It-(le-E)+(ft-E),H[3]=le;let bn=z(4,H),mi=L*k;if(bn>=mi||-bn>=mi||(E=B-Ie,U=B-(Ie+E)+(E-P),E=h-nn,D=h-(nn+E)+(E-P),E=u-je,N=u-(je+E)+(E-T),E=v-hn,et=v-(hn+E)+(E-T),U===0&&N===0&&D===0&&et===0)||(mi=Y*k+V*Math.abs(bn),bn+=Ie*et+hn*U-(je*D+nn*N),bn>=mi||-bn>=mi))return bn;Tt=U*hn,F=S*U,G=F-(F-U),ot=U-G,F=S*hn,rt=F-(F-hn),ht=hn-rt,kt=ot*ht-(Tt-G*rt-ot*rt-G*ht),gt=N*nn,F=S*N,G=F-(F-N),ot=N-G,F=S*nn,rt=F-(F-nn),ht=nn-rt,jt=ot*ht-(gt-G*rt-ot*rt-G*ht),ft=kt-jt,E=kt-ft,nt[0]=kt-(ft+E)+(E-jt),It=Tt+ft,E=It-Tt,dt=Tt-(It-E)+(ft-E),ft=dt-gt,E=dt-ft,nt[1]=dt-(ft+E)+(E-gt),le=It+ft,E=le-It,nt[2]=It-(le-E)+(ft-E),nt[3]=le;let jn=O(4,H,4,nt,$);Tt=Ie*et,F=S*Ie,G=F-(F-Ie),ot=Ie-G,F=S*et,rt=F-(F-et),ht=et-rt,kt=ot*ht-(Tt-G*rt-ot*rt-G*ht),gt=je*D,F=S*je,G=F-(F-je),ot=je-G,F=S*D,rt=F-(F-D),ht=D-rt,jt=ot*ht-(gt-G*rt-ot*rt-G*ht),ft=kt-jt,E=kt-ft,nt[0]=kt-(ft+E)+(E-jt),It=Tt+ft,E=It-Tt,dt=Tt-(It-E)+(ft-E),ft=dt-gt,E=dt-ft,nt[1]=dt-(ft+E)+(E-gt),le=It+ft,E=le-It,nt[2]=It-(le-E)+(ft-E),nt[3]=le;let js=O(jn,$,4,nt,lt);Tt=U*et,F=S*U,G=F-(F-U),ot=U-G,F=S*et,rt=F-(F-et),ht=et-rt,kt=ot*ht-(Tt-G*rt-ot*rt-G*ht),gt=N*D,F=S*N,G=F-(F-N),ot=N-G,F=S*D,rt=F-(F-D),ht=D-rt,jt=ot*ht-(gt-G*rt-ot*rt-G*ht),ft=kt-jt,E=kt-ft,nt[0]=kt-(ft+E)+(E-jt),It=Tt+ft,E=It-Tt,dt=Tt-(It-E)+(ft-E),ft=dt-gt,E=dt-ft,nt[1]=dt-(ft+E)+(E-gt),le=It+ft,E=le-It,nt[2]=It-(le-E)+(ft-E),nt[3]=le;let ca=O(js,lt,4,nt,J);return J[ca-1]}function Et(B,u,h,v,P,T){let k=(u-T)*(h-P),U=(B-P)*(v-T),N=k-U,D=Math.abs(k+U);return Math.abs(N)>=Q*D?N:-at(B,u,h,v,P,T,D)}let Ct=(B,u)=>B.x*u.y-B.y*u.x,j=(B,u)=>B.x*u.x+B.y*u.y,ut=(B,u,h)=>{let v=Et(B.x,B.y,u.x,u.y,h.x,h.y);return v>0?-1:v<0?1:0},mt=B=>Math.sqrt(j(B,B)),Lt=(B,u,h)=>{let v={x:u.x-B.x,y:u.y-B.y},P={x:h.x-B.x,y:h.y-B.y};return Ct(P,v)/mt(P)/mt(v)},yt=(B,u,h)=>{let v={x:u.x-B.x,y:u.y-B.y},P={x:h.x-B.x,y:h.y-B.y};return j(P,v)/mt(P)/mt(v)},Ut=(B,u,h)=>u.y===0?null:{x:B.x+u.x/u.y*(h-B.y),y:h},ge=(B,u,h)=>u.x===0?null:{x:h,y:B.y+u.y/u.x*(h-B.x)},Gt=(B,u,h,v)=>{if(u.x===0)return ge(h,v,B.x);if(v.x===0)return ge(B,u,h.x);if(u.y===0)return Ut(h,v,B.y);if(v.y===0)return Ut(B,u,h.y);let P=Ct(u,v);if(P==0)return null;let T={x:h.x-B.x,y:h.y-B.y},k=Ct(T,u)/P,U=Ct(T,v)/P,N=B.x+U*u.x,D=h.x+k*v.x,et=B.y+U*u.y,E=h.y+k*v.y,F=(N+D)/2,G=(et+E)/2;return{x:F,y:G}};class Ht{static compare(u,h){let v=Ht.comparePoints(u.point,h.point);return v!==0?v:(u.point!==h.point&&u.link(h),u.isLeft!==h.isLeft?u.isLeft?1:-1:ct.compare(u.segment,h.segment))}static comparePoints(u,h){return u.x<h.x?-1:u.x>h.x?1:u.y<h.y?-1:u.y>h.y?1:0}constructor(u,h){u.events===void 0?u.events=[this]:u.events.push(this),this.point=u,this.isLeft=h}link(u){if(u.point===this.point)throw new Error("Tried to link already linked events");let h=u.point.events;for(let v=0,P=h.length;v<P;v++){let T=h[v];this.point.events.push(T),T.point=this.point}this.checkForConsuming()}checkForConsuming(){let u=this.point.events.length;for(let h=0;h<u;h++){let v=this.point.events[h];if(v.segment.consumedBy===void 0)for(let P=h+1;P<u;P++){let T=this.point.events[P];T.consumedBy===void 0&&v.otherSE.point.events===T.otherSE.point.events&&v.segment.consume(T.segment)}}}getAvailableLinkedEvents(){let u=[];for(let h=0,v=this.point.events.length;h<v;h++){let P=this.point.events[h];P!==this&&!P.segment.ringOut&&P.segment.isInResult()&&u.push(P)}return u}getLeftmostComparator(u){let h=new Map,v=P=>{let T=P.otherSE;h.set(P,{sine:Lt(this.point,u.point,T.point),cosine:yt(this.point,u.point,T.point)})};return(P,T)=>{h.has(P)||v(P),h.has(T)||v(T);let{sine:k,cosine:U}=h.get(P),{sine:N,cosine:D}=h.get(T);return k>=0&&N>=0?U<D?1:U>D?-1:0:k<0&&N<0?U<D?-1:U>D?1:0:N<k?-1:N>k?1:0}}}let Qt=0;class ct{static compare(u,h){let v=u.leftSE.point.x,P=h.leftSE.point.x,T=u.rightSE.point.x,k=h.rightSE.point.x;if(k<v)return 1;if(T<P)return-1;let U=u.leftSE.point.y,N=h.leftSE.point.y,D=u.rightSE.point.y,et=h.rightSE.point.y;if(v<P){if(N<U&&N<D)return 1;if(N>U&&N>D)return-1;let E=u.comparePoint(h.leftSE.point);if(E<0)return 1;if(E>0)return-1;let F=h.comparePoint(u.rightSE.point);return F!==0?F:-1}if(v>P){if(U<N&&U<et)return-1;if(U>N&&U>et)return 1;let E=h.comparePoint(u.leftSE.point);if(E!==0)return E;let F=u.comparePoint(h.rightSE.point);return F<0?1:F>0?-1:1}if(U<N)return-1;if(U>N)return 1;if(T<k){let E=h.comparePoint(u.rightSE.point);if(E!==0)return E}if(T>k){let E=u.comparePoint(h.rightSE.point);if(E<0)return 1;if(E>0)return-1}if(T!==k){let E=D-U,F=T-v,G=et-N,ot=k-P;if(E>F&&G<ot)return 1;if(E<F&&G>ot)return-1}return T>k?1:T<k||D<et?-1:D>et?1:u.id<h.id?-1:u.id>h.id?1:0}constructor(u,h,v,P){this.id=++Qt,this.leftSE=u,u.segment=this,u.otherSE=h,this.rightSE=h,h.segment=this,h.otherSE=u,this.rings=v,this.windings=P}static fromRing(u,h,v){let P,T,k,U=Ht.comparePoints(u,h);if(U<0)P=u,T=h,k=1;else if(U>0)P=h,T=u,k=-1;else throw new Error(`Tried to create degenerate segment at [${u.x}, ${u.y}]`);let N=new Ht(P,!0),D=new Ht(T,!1);return new ct(N,D,[v],[k])}replaceRightSE(u){this.rightSE=u,this.rightSE.segment=this,this.rightSE.otherSE=this.leftSE,this.leftSE.otherSE=this.rightSE}bbox(){let u=this.leftSE.point.y,h=this.rightSE.point.y;return{ll:{x:this.leftSE.point.x,y:u<h?u:h},ur:{x:this.rightSE.point.x,y:u>h?u:h}}}vector(){return{x:this.rightSE.point.x-this.leftSE.point.x,y:this.rightSE.point.y-this.leftSE.point.y}}isAnEndpoint(u){return u.x===this.leftSE.point.x&&u.y===this.leftSE.point.y||u.x===this.rightSE.point.x&&u.y===this.rightSE.point.y}comparePoint(u){if(this.isAnEndpoint(u))return 0;let h=this.leftSE.point,v=this.rightSE.point,P=this.vector();if(h.x===v.x)return u.x===h.x?0:u.x<h.x?1:-1;let T=(u.y-h.y)/P.y,k=h.x+T*P.x;if(u.x===k)return 0;let U=(u.x-h.x)/P.x,N=h.y+U*P.y;return u.y===N?0:u.y<N?-1:1}getIntersection(u){let h=this.bbox(),v=u.bbox(),P=x(h,v);if(P===null)return null;let T=this.leftSE.point,k=this.rightSE.point,U=u.leftSE.point,N=u.rightSE.point,D=b(h,U)&&this.comparePoint(U)===0,et=b(v,T)&&u.comparePoint(T)===0,E=b(h,N)&&this.comparePoint(N)===0,F=b(v,k)&&u.comparePoint(k)===0;if(et&&D)return F&&!E?k:!F&&E?N:null;if(et)return E&&T.x===N.x&&T.y===N.y?null:T;if(D)return F&&k.x===U.x&&k.y===U.y?null:U;if(F&&E)return null;if(F)return k;if(E)return N;let G=Gt(T,this.vector(),U,u.vector());return G===null||!b(P,G)?null:C.round(G.x,G.y)}split(u){let h=[],v=u.events!==void 0,P=new Ht(u,!0),T=new Ht(u,!1),k=this.rightSE;this.replaceRightSE(T),h.push(T),h.push(P);let U=new ct(P,k,this.rings.slice(),this.windings.slice());return Ht.comparePoints(U.leftSE.point,U.rightSE.point)>0&&U.swapEvents(),Ht.comparePoints(this.leftSE.point,this.rightSE.point)>0&&this.swapEvents(),v&&(P.checkForConsuming(),T.checkForConsuming()),h}swapEvents(){let u=this.rightSE;this.rightSE=this.leftSE,this.leftSE=u,this.leftSE.isLeft=!0,this.rightSE.isLeft=!1;for(let h=0,v=this.windings.length;h<v;h++)this.windings[h]*=-1}consume(u){let h=this,v=u;for(;h.consumedBy;)h=h.consumedBy;for(;v.consumedBy;)v=v.consumedBy;let P=ct.compare(h,v);if(P!==0){if(P>0){let T=h;h=v,v=T}if(h.prev===v){let T=h;h=v,v=T}for(let T=0,k=v.rings.length;T<k;T++){let U=v.rings[T],N=v.windings[T],D=h.rings.indexOf(U);D===-1?(h.rings.push(U),h.windings.push(N)):h.windings[D]+=N}v.rings=null,v.windings=null,v.consumedBy=h,v.leftSE.consumedBy=h.leftSE,v.rightSE.consumedBy=h.rightSE}}prevInResult(){return this._prevInResult!==void 0?this._prevInResult:(this.prev?this.prev.isInResult()?this._prevInResult=this.prev:this._prevInResult=this.prev.prevInResult():this._prevInResult=null,this._prevInResult)}beforeState(){if(this._beforeState!==void 0)return this._beforeState;if(!this.prev)this._beforeState={rings:[],windings:[],multiPolys:[]};else{let u=this.prev.consumedBy||this.prev;this._beforeState=u.afterState()}return this._beforeState}afterState(){if(this._afterState!==void 0)return this._afterState;let u=this.beforeState();this._afterState={rings:u.rings.slice(0),windings:u.windings.slice(0),multiPolys:[]};let h=this._afterState.rings,v=this._afterState.windings,P=this._afterState.multiPolys;for(let U=0,N=this.rings.length;U<N;U++){let D=this.rings[U],et=this.windings[U],E=h.indexOf(D);E===-1?(h.push(D),v.push(et)):v[E]+=et}let T=[],k=[];for(let U=0,N=h.length;U<N;U++){if(v[U]===0)continue;let D=h[U],et=D.poly;if(k.indexOf(et)===-1)if(D.isExterior)T.push(et);else{k.indexOf(et)===-1&&k.push(et);let E=T.indexOf(D.poly);E!==-1&&T.splice(E,1)}}for(let U=0,N=T.length;U<N;U++){let D=T[U].multiPoly;P.indexOf(D)===-1&&P.push(D)}return this._afterState}isInResult(){if(this.consumedBy)return!1;if(this._isInResult!==void 0)return this._isInResult;let u=this.beforeState().multiPolys,h=this.afterState().multiPolys;switch(fe.type){case"union":{let v=u.length===0,P=h.length===0;this._isInResult=v!==P;break}case"intersection":{let v,P;u.length<h.length?(v=u.length,P=h.length):(v=h.length,P=u.length),this._isInResult=P===fe.numMultiPolys&&v<P;break}case"xor":{let v=Math.abs(u.length-h.length);this._isInResult=v%2===1;break}case"difference":{let v=P=>P.length===1&&P[0].isSubject;this._isInResult=v(u)!==v(h);break}default:throw new Error(`Unrecognized operation type found ${fe.type}`)}return this._isInResult}}class xt{constructor(u,h,v){if(!Array.isArray(u)||u.length===0)throw new Error("Input geometry is not a valid Polygon or MultiPolygon");if(this.poly=h,this.isExterior=v,this.segments=[],typeof u[0][0]!="number"||typeof u[0][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let P=C.round(u[0][0],u[0][1]);this.bbox={ll:{x:P.x,y:P.y},ur:{x:P.x,y:P.y}};let T=P;for(let k=1,U=u.length;k<U;k++){if(typeof u[k][0]!="number"||typeof u[k][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let N=C.round(u[k][0],u[k][1]);N.x===T.x&&N.y===T.y||(this.segments.push(ct.fromRing(T,N,this)),N.x<this.bbox.ll.x&&(this.bbox.ll.x=N.x),N.y<this.bbox.ll.y&&(this.bbox.ll.y=N.y),N.x>this.bbox.ur.x&&(this.bbox.ur.x=N.x),N.y>this.bbox.ur.y&&(this.bbox.ur.y=N.y),T=N)}(P.x!==T.x||P.y!==T.y)&&this.segments.push(ct.fromRing(T,P,this))}getSweepEvents(){let u=[];for(let h=0,v=this.segments.length;h<v;h++){let P=this.segments[h];u.push(P.leftSE),u.push(P.rightSE)}return u}}class _t{constructor(u,h){if(!Array.isArray(u))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");this.exteriorRing=new xt(u[0],this,!0),this.bbox={ll:{x:this.exteriorRing.bbox.ll.x,y:this.exteriorRing.bbox.ll.y},ur:{x:this.exteriorRing.bbox.ur.x,y:this.exteriorRing.bbox.ur.y}},this.interiorRings=[];for(let v=1,P=u.length;v<P;v++){let T=new xt(u[v],this,!1);T.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=T.bbox.ll.x),T.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=T.bbox.ll.y),T.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=T.bbox.ur.x),T.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=T.bbox.ur.y),this.interiorRings.push(T)}this.multiPoly=h}getSweepEvents(){let u=this.exteriorRing.getSweepEvents();for(let h=0,v=this.interiorRings.length;h<v;h++){let P=this.interiorRings[h].getSweepEvents();for(let T=0,k=P.length;T<k;T++)u.push(P[T])}return u}}class Rt{constructor(u,h){if(!Array.isArray(u))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");try{typeof u[0][0][0]=="number"&&(u=[u])}catch{}this.polys=[],this.bbox={ll:{x:Number.POSITIVE_INFINITY,y:Number.POSITIVE_INFINITY},ur:{x:Number.NEGATIVE_INFINITY,y:Number.NEGATIVE_INFINITY}};for(let v=0,P=u.length;v<P;v++){let T=new _t(u[v],this);T.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=T.bbox.ll.x),T.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=T.bbox.ll.y),T.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=T.bbox.ur.x),T.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=T.bbox.ur.y),this.polys.push(T)}this.isSubject=h}getSweepEvents(){let u=[];for(let h=0,v=this.polys.length;h<v;h++){let P=this.polys[h].getSweepEvents();for(let T=0,k=P.length;T<k;T++)u.push(P[T])}return u}}class vt{static factory(u){let h=[];for(let v=0,P=u.length;v<P;v++){let T=u[v];if(!T.isInResult()||T.ringOut)continue;let k=null,U=T.leftSE,N=T.rightSE,D=[U],et=U.point,E=[];for(;k=U,U=N,D.push(U),U.point!==et;)for(;;){let F=U.getAvailableLinkedEvents();if(F.length===0){let rt=D[0].point,ht=D[D.length-1].point;throw new Error(`Unable to complete output ring starting at [${rt.x}, ${rt.y}]. Last matching segment found ends at [${ht.x}, ${ht.y}].`)}if(F.length===1){N=F[0].otherSE;break}let G=null;for(let rt=0,ht=E.length;rt<ht;rt++)if(E[rt].point===U.point){G=rt;break}if(G!==null){let rt=E.splice(G)[0],ht=D.splice(rt.index);ht.unshift(ht[0].otherSE),h.push(new vt(ht.reverse()));continue}E.push({index:D.length,point:U.point});let ot=U.getLeftmostComparator(k);N=F.sort(ot)[0].otherSE;break}h.push(new vt(D))}return h}constructor(u){this.events=u;for(let h=0,v=u.length;h<v;h++)u[h].segment.ringOut=this;this.poly=null}getGeom(){let u=this.events[0].point,h=[u];for(let D=1,et=this.events.length-1;D<et;D++){let E=this.events[D].point,F=this.events[D+1].point;ut(E,u,F)!==0&&(h.push(E),u=E)}if(h.length===1)return null;let v=h[0],P=h[1];ut(v,u,P)===0&&h.shift(),h.push(h[0]);let T=this.isExteriorRing()?1:-1,k=this.isExteriorRing()?0:h.length-1,U=this.isExteriorRing()?h.length:-1,N=[];for(let D=k;D!=U;D+=T)N.push([h[D].x,h[D].y]);return N}isExteriorRing(){if(this._isExteriorRing===void 0){let u=this.enclosingRing();this._isExteriorRing=u?!u.isExteriorRing():!0}return this._isExteriorRing}enclosingRing(){return this._enclosingRing===void 0&&(this._enclosingRing=this._calcEnclosingRing()),this._enclosingRing}_calcEnclosingRing(){let u=this.events[0];for(let P=1,T=this.events.length;P<T;P++){let k=this.events[P];Ht.compare(u,k)>0&&(u=k)}let h=u.segment.prevInResult(),v=h?h.prevInResult():null;for(;;){if(!h)return null;if(!v)return h.ringOut;if(v.ringOut!==h.ringOut)return v.ringOut.enclosingRing()!==h.ringOut?h.ringOut:h.ringOut.enclosingRing();h=v.prevInResult(),v=h?h.prevInResult():null}}}class $t{constructor(u){this.exteriorRing=u,u.poly=this,this.interiorRings=[]}addInterior(u){this.interiorRings.push(u),u.poly=this}getGeom(){let u=[this.exteriorRing.getGeom()];if(u[0]===null)return null;for(let h=0,v=this.interiorRings.length;h<v;h++){let P=this.interiorRings[h].getGeom();P!==null&&u.push(P)}return u}}class Ft{constructor(u){this.rings=u,this.polys=this._composePolys(u)}getGeom(){let u=[];for(let h=0,v=this.polys.length;h<v;h++){let P=this.polys[h].getGeom();P!==null&&u.push(P)}return u}_composePolys(u){let h=[];for(let v=0,P=u.length;v<P;v++){let T=u[v];if(!T.poly)if(T.isExteriorRing())h.push(new $t(T));else{let k=T.enclosingRing();k.poly||h.push(new $t(k)),k.poly.addInterior(T)}}return h}}class te{constructor(u){let h=arguments.length>1&&arguments[1]!==void 0?arguments[1]:ct.compare;this.queue=u,this.tree=new l(h),this.segments=[]}process(u){let h=u.segment,v=[];if(u.consumedBy)return u.isLeft?this.queue.remove(u.otherSE):this.tree.remove(h),v;let P=u.isLeft?this.tree.add(h):this.tree.find(h);if(!P)throw new Error(`Unable to find segment #${h.id} [${h.leftSE.point.x}, ${h.leftSE.point.y}] -> [${h.rightSE.point.x}, ${h.rightSE.point.y}] in SweepLine tree.`);let T=P,k=P,U,N;for(;U===void 0;)T=this.tree.prev(T),T===null?U=null:T.key.consumedBy===void 0&&(U=T.key);for(;N===void 0;)k=this.tree.next(k),k===null?N=null:k.key.consumedBy===void 0&&(N=k.key);if(u.isLeft){let D=null;if(U){let E=U.getIntersection(h);if(E!==null&&(h.isAnEndpoint(E)||(D=E),!U.isAnEndpoint(E))){let F=this._splitSafely(U,E);for(let G=0,ot=F.length;G<ot;G++)v.push(F[G])}}let et=null;if(N){let E=N.getIntersection(h);if(E!==null&&(h.isAnEndpoint(E)||(et=E),!N.isAnEndpoint(E))){let F=this._splitSafely(N,E);for(let G=0,ot=F.length;G<ot;G++)v.push(F[G])}}if(D!==null||et!==null){let E=null;D===null?E=et:et===null?E=D:E=Ht.comparePoints(D,et)<=0?D:et,this.queue.remove(h.rightSE),v.push(h.rightSE);let F=h.split(E);for(let G=0,ot=F.length;G<ot;G++)v.push(F[G])}v.length>0?(this.tree.remove(h),v.push(u)):(this.segments.push(h),h.prev=U)}else{if(U&&N){let D=U.getIntersection(N);if(D!==null){if(!U.isAnEndpoint(D)){let et=this._splitSafely(U,D);for(let E=0,F=et.length;E<F;E++)v.push(et[E])}if(!N.isAnEndpoint(D)){let et=this._splitSafely(N,D);for(let E=0,F=et.length;E<F;E++)v.push(et[E])}}}this.tree.remove(h)}return v}_splitSafely(u,h){this.tree.remove(u);let v=u.rightSE;this.queue.remove(v);let P=u.split(h);return P.push(v),u.consumedBy===void 0&&this.tree.add(u),P}}let ee=typeof process<"u"&&process.env.POLYGON_CLIPPING_MAX_QUEUE_SIZE||1e6,he=typeof process<"u"&&process.env.POLYGON_CLIPPING_MAX_SWEEPLINE_SEGMENTS||1e6;class X{run(u,h,v){fe.type=u,C.reset();let P=[new Rt(h,!0)];for(let E=0,F=v.length;E<F;E++)P.push(new Rt(v[E],!1));if(fe.numMultiPolys=P.length,fe.type==="difference"){let E=P[0],F=1;for(;F<P.length;)x(P[F].bbox,E.bbox)!==null?F++:P.splice(F,1)}if(fe.type==="intersection")for(let E=0,F=P.length;E<F;E++){let G=P[E];for(let ot=E+1,rt=P.length;ot<rt;ot++)if(x(G.bbox,P[ot].bbox)===null)return[]}let T=new l(Ht.compare);for(let E=0,F=P.length;E<F;E++){let G=P[E].getSweepEvents();for(let ot=0,rt=G.length;ot<rt;ot++)if(T.insert(G[ot]),T.size>ee)throw new Error("Infinite loop when putting segment endpoints in a priority queue (queue size too big).")}let k=new te(T),U=T.size,N=T.pop();for(;N;){let E=N.key;if(T.size===U){let G=E.segment;throw new Error(`Unable to pop() ${E.isLeft?"left":"right"} SweepEvent [${E.point.x}, ${E.point.y}] from segment #${G.id} [${G.leftSE.point.x}, ${G.leftSE.point.y}] -> [${G.rightSE.point.x}, ${G.rightSE.point.y}] from queue.`)}if(T.size>ee)throw new Error("Infinite loop when passing sweep line over endpoints (queue size too big).");if(k.segments.length>he)throw new Error("Infinite loop when passing sweep line over endpoints (too many sweep line segments).");let F=k.process(E);for(let G=0,ot=F.length;G<ot;G++){let rt=F[G];rt.consumedBy===void 0&&T.insert(rt)}U=T.size,N=T.pop()}C.reset();let D=vt.factory(k.segments);return new Ft(D).getGeom()}}let fe=new X;var zt={union:function(B){for(var u=arguments.length,h=new Array(u>1?u-1:0),v=1;v<u;v++)h[v-1]=arguments[v];return fe.run("union",B,h)},intersection:function(B){for(var u=arguments.length,h=new Array(u>1?u-1:0),v=1;v<u;v++)h[v-1]=arguments[v];return fe.run("intersection",B,h)},xor:function(B){for(var u=arguments.length,h=new Array(u>1?u-1:0),v=1;v<u;v++)h[v-1]=arguments[v];return fe.run("xor",B,h)},difference:function(B){for(var u=arguments.length,h=new Array(u>1?u-1:0),v=1;v<u;v++)h[v-1]=arguments[v];return fe.run("difference",B,h)}};return zt}))});var da=[{id:"cor1710",nombre:"COR-1710 \xB7 35,7 \xD7 18,4 mm",origen:"catalogo",insunits:4,orientacion:{ladoInt:"L",ladoCarp:"B"},loops:[{pts:[[34.7,1,0],[34.7,17.4,0],[10.4,17.4,0],[10.4,1,0]],closed:!0},{pts:[[9.4,9.6536,0],[9.4,.5,.414214],[9.9,0,0],[35.2,0,.414214],[35.7,.5,0],[35.7,17.9,.414214],[35.2,18.4,0],[.5,18.4,.414214],[0,17.9,0],[0,15.9,.414214],[.5,15.4,.414214],[1,15.9,0],[1,17.4,0],[9.4,17.4,0],[9.4,10.3464,.57735]],closed:!0}]}],Fl=n=>da.find(t=>t.id===n)||null,Bl={1:25.4,2:304.8,4:1,5:10,6:1e3};function Tp(n,t,e){let i=4*Math.atan(e),s=t[0]-n[0],r=t[1]-n[1],a=Math.hypot(s,r);if(a<1e-12||Math.abs(e)<1e-9)return[[t[0],t[1]]];let o=a/(2*Math.sin(i/2)),l=o*Math.cos(i/2),c=(n[0]+t[0])/2-r/a*l,d=(n[1]+t[1])/2+s/a*l,p=Math.atan2(n[1]-d,n[0]-c),f=Math.max(2,Math.ceil(Math.abs(i)/(Math.PI/24))),m=Math.abs(o),_=[];for(let b=1;b<=f;b++){let x=p+i*b/f;_.push([c+m*Math.cos(x),d+m*Math.sin(x)])}return _[_.length-1]=[t[0],t[1]],_}function fa(n){let t=n.pts,e=[[t[0][0],t[0][1]]];for(let r=0;r<t.length&&!(r+1>=t.length&&!n.closed);r++)e.push(...Tp(t[r],t[(r+1)%t.length],t[r][2]||0));let i=e[0],s=e[e.length-1];return Math.hypot(i[0]-s[0],i[1]-s[1])<1e-9&&e.pop(),e}function eu(n){let t=n.length,e=[];for(let i=t-1;i>=0;i--)e.push([n[i][0],n[i][1],i>0?-(n[i-1][2]||0):0]);return e}function Ap(n,t,e,i){let s=n;for(;s<e.length-1&&i>=t[s+1];)s++;let r=[];for(let a=0;a<=n;a++)r.push(e[a+s-n].slice());for(let a=1;a<=n;a++)for(let o=n;o>=a;o--){let l=t[o+1+s-a]-t[o+s-n],c=l?(i-t[o+s-n])/l:0;r[o]=[(1-c)*r[o-1][0]+c*r[o][0],(1-c)*r[o-1][1]+c*r[o][1]]}return r[n]}function wp(n){let t=n.split(/\r?\n/),e=[];for(let p=0;p+1<t.length;p+=2)e.push([parseInt(t[p].trim(),10),t[p+1].trim()]);let i=null;for(let p=0;p<e.length-1;p++)if(e[p][0]===9&&e[p][1]==="$INSUNITS"){i=parseInt(e[p+1][1],10);break}let s=e.findIndex((p,f)=>p[0]===2&&p[1]==="ENTITIES"&&e[f-1]&&e[f-1][1]==="SECTION");if(s<0)throw new Error("no se encuentra la secci\xF3n ENTITIES (\xBFDXF binario?)");let r=[],a=null;for(s++;s<e.length;s++){let[p,f]=e[s];if(p===0){if(a&&r.push(a),f==="ENDSEC"){a=null;break}a={tipo:f,g:[]}}else a&&a.g.push([p,f])}let o=[],l=[],c={},d=parseFloat;for(let p=0;p<r.length;p++){let f=r[p],m=f.g,_=(b,x=0)=>{let g=m.find(M=>M[0]===b);return g?d(g[1]):x};if(f.tipo==="LWPOLYLINE"){let b=[],x=(_(70)&1)===1;for(let[g,M]of m)g===10?b.push([d(M),0,0]):g===20?b[b.length-1][1]=d(M):g===42&&b.length&&(b[b.length-1][2]=d(M));b.length>1&&(x?o:l).push({pts:b,closed:x})}else if(f.tipo==="POLYLINE"){let b=(_(70)&1)===1,x=[];for(;r[p+1]&&r[p+1].tipo==="VERTEX";){p++;let g=r[p].g,M=A=>{let w=g.find(I=>I[0]===A);return w?d(w[1]):0};x.push([M(10),M(20),M(42)])}r[p+1]&&r[p+1].tipo==="SEQEND"&&p++,x.length>1&&(b?o:l).push({pts:x,closed:b})}else if(f.tipo==="LINE")l.push({pts:[[_(10),_(20),0],[_(11),_(21),0]],closed:!1});else if(f.tipo==="ARC"||f.tipo==="CIRCLE"){let b=_(10),x=_(20),g=_(40),M=f.tipo==="ARC"?_(50)*Math.PI/180:0,A=f.tipo==="ARC"?_(51)*Math.PI/180:2*Math.PI;A<=M&&(A+=2*Math.PI);let w=Math.max(4,Math.ceil((A-M)/(Math.PI/24))),I=[];for(let C=0;C<=w;C++){let y=M+(A-M)*C/w;I.push([b+g*Math.cos(y),x+g*Math.sin(y),0])}f.tipo==="CIRCLE"?(I.pop(),o.push({pts:I,closed:!0})):l.push({pts:I,closed:!1})}else if(f.tipo==="ELLIPSE"){let b=_(10),x=_(20),g=_(11),M=_(21),A=_(40,1),w=_(41,0),I=_(42,2*Math.PI);I<=w&&(I+=2*Math.PI);let C=Math.max(8,Math.ceil((I-w)/(Math.PI/24))),y=[],S=-M*A,V=g*A;for(let O=0;O<=C;O++){let z=w+(I-w)*O/C;y.push([b+g*Math.cos(z)+S*Math.sin(z),x+M*Math.cos(z)+V*Math.sin(z),0])}Math.abs(I-w-2*Math.PI)<1e-6?(y.pop(),o.push({pts:y,closed:!0})):l.push({pts:y,closed:!1})}else if(f.tipo==="SPLINE"){let b=_(71,3),x=[],g=[],M=[];for(let[I,C]of m)I===40?x.push(d(C)):I===10?g.push([d(C),0]):I===20?g[g.length-1][1]=d(C):I===11?M.push([d(C),0]):I===21&&(M[M.length-1][1]=d(C));let A;if(g.length>b&&x.length===g.length+b+1){A=[];let I=x[b],C=x[g.length],y=g.length*8;for(let S=0;S<=y;S++)A.push(Ap(b,x,g,I+(C-I)*S/y))}else A=M.length?M:g;let w=(_(70)&1)===1;A.length>1&&(w?o:l).push({pts:A.map(I=>[I[0],I[1],0]),closed:w})}else["POINT","TEXT","MTEXT","DIMENSION","HATCH","VIEWPORT","ATTRIB","ATTDEF"].includes(f.tipo)||(c[f.tipo]=(c[f.tipo]||0)+1)}if(l.length){let p=1/0,f=1/0,m=-1/0,_=-1/0;l.forEach(M=>M.pts.forEach(A=>{p=Math.min(p,A[0]),f=Math.min(f,A[1]),m=Math.max(m,A[0]),_=Math.max(_,A[1])}));let b=Math.max(m-p,_-f)*1e-5+1e-6,x=(M,A)=>Math.hypot(M[0]-A[0],M[1]-A[1])<=b,g=l.map(M=>M.pts.map(A=>[A[0],A[1],A[2]||0]));for(;g.length;){let M=g.shift(),A=!0;for(;A&&!x(M[0],M[M.length-1]);){A=!1;for(let w=0;w<g.length;w++){let I=g[w],C=M[M.length-1];if(x(C,I[0]))M=M.concat(I.slice(1));else if(x(C,I[I.length-1]))M=M.concat(eu(I).slice(1));else if(x(M[0],I[I.length-1]))M=I.concat(M.slice(1));else if(x(M[0],I[0]))M=eu(I).concat(M.slice(1));else continue;g.splice(w,1),A=!0;break}}x(M[0],M[M.length-1])&&M.length>3?(M.pop(),o.push({pts:M,closed:!0})):c["contorno abierto"]=(c["contorno abierto"]||0)+1}}return{loops:o,insunits:i,ignorado:c}}function nu(n,t){let e=wp(n);if(!e.loops.length)throw new Error("el DXF no tiene contornos cerrados");let i=e.loops.map(a=>({closed:!0,pts:a.pts.map(o=>o.map(l=>Math.round(l*1e5)/1e5))})),s=JSON.stringify(i),r=2166136261;for(let a=0;a<s.length;a++)r^=s.charCodeAt(a),r=Math.imul(r,16777619);return{id:"dxf_"+(r>>>0).toString(36),nombre:(t||"Perfil DXF").replace(/\.dxf$/i,""),origen:"dxf",insunits:e.insunits,loops:i,ignorado:e.ignorado}}var ls=tu(Gl(),1);var Rp={boca:[5,20],prof:[3,10],anguloMax:30},Hl={e:[10,80],recExt:10,holgura:[0,2],ladoMin:200,ladoMax:4e3,Pmax:250};var rs={L:[-1,0],R:[1,0],T:[0,1],B:[0,-1]},Vl=n=>{let t=0;for(let e=0;e<n.length;e++){let i=n[e],s=n[(e+1)%n.length];t+=i[0]*s[1]-s[0]*i[1]}return t/2},Jn=n=>Math.abs(Vl(n)),pa=n=>n.length>1&&n[0][0]===n[n.length-1][0]&&n[0][1]===n[n.length-1][1]?n.slice(0,-1):n,Js=n=>[...n,n[0]];function Ks(n,t){let e=!1;for(let i=0,s=t.length-1;i<t.length;s=i++){let r=t[i],a=t[s];r[1]>n[1]!=a[1]>n[1]&&n[0]<(a[0]-r[0])*(n[1]-r[1])/(a[1]-r[1])+r[0]&&(e=!e)}return e}function Cp(n){let t=1/0,e=1/0,i=-1/0,s=-1/0;for(let r of n)for(let a of r)t=Math.min(t,a[0]),e=Math.min(e,a[1]),i=Math.max(i,a[0]),s=Math.max(s,a[1]);return{x0:t,y0:e,x1:i,y1:s}}var Wl=n=>n.reduce((t,e)=>t+e.reduce((i,s,r)=>i+(r?-1:1)*Jn(pa(s)),0),0),Gn=n=>Math.round(n*1e4)/1e4;function Pp(n,t=.01){let e=n.map(s=>[Gn(s[0]),Gn(s[1])]).filter((s,r,a)=>r===0||Math.hypot(s[0]-a[r-1][0],s[1]-a[r-1][1])>t);e.length>2&&Math.hypot(e[0][0]-e[e.length-1][0],e[0][1]-e[e.length-1][1])<=t&&e.pop();let i=!0;for(;i&&e.length>3;){i=!1;for(let s=0;s<e.length;s++){let r=e[(s-1+e.length)%e.length],a=e[s],o=e[(s+1)%e.length],l=(a[0]-r[0])*(o[1]-r[1])-(a[1]-r[1])*(o[0]-r[0]);if(Math.abs(l)/(Math.hypot(o[0]-r[0],o[1]-r[1])||1)<t*.2){e.splice(s,1),i=!0;break}}}return e}function Ip(n,t){if(n=Pp(n),!(t>0))return[[Js(n)]];let e=[[Js(n)]],i=8,s=t/Math.cos(Math.PI/i);for(let r=0;r<n.length;r++){let a=n[r],o=n[(r+1)%n.length],l=o[0]-a[0],c=o[1]-a[1],d=Math.hypot(l,c),p=-c/d*t,f=l/d*t;e.push([Js([[a[0]+p,a[1]+f],[o[0]+p,o[1]+f],[o[0]-p,o[1]-f],[a[0]-p,a[1]-f]].map(_=>[Gn(_[0]),Gn(_[1])]))]);let m=[];for(let _=0;_<i;_++){let b=2*Math.PI*(_+.5)/i;m.push([Gn(a[0]+s*Math.cos(b)),Gn(a[1]+s*Math.sin(b))])}e.push([Js(m)])}try{return ls.default.union(...e)}catch{let r=e[0];for(let a of e.slice(1))try{r=ls.default.union(r,a)}catch{}return r}}var as=new Map;function Qs(n,{ladoInt:t="L",ladoCarp:e="B",unidades:i="auto"}={}){let s=`${n.id}|${t}|${e}|${i}`;if(as.has(s))return as.get(s);let r=[],a=i==="auto"?Bl[n.insunits]||1:Number(i)||1;i==="auto"&&n.origen==="dxf"&&!Bl[n.insunits]&&r.push("El DXF no declara unidades: se toma mil\xEDmetros.");let o=n.loops.map(y=>fa(y).map(S=>[S[0]*a,S[1]*a])).filter(y=>y.length>2&&Jn(y)>1e-6).sort((y,S)=>Jn(S)-Jn(y));if(!o.length)throw new Error("el perfil no tiene contornos cerrados con \xE1rea");let l=o[0],c=o.slice(1).filter(y=>Ks(Lp(y),l)&&Ks(y[0],l)),d=o.length-1-c.length;d>0&&r.push(`Se ignoran ${d} contorno(s) fuera del perfil principal (cotas, textos o piezas sueltas).`);let p=rs[t]||rs.L,f=rs[e]||rs.B;p[0]*f[0]+p[1]*f[1]!==0&&(r.push("La cara interior y la de la carpinter\xEDa deben ser perpendiculares: se toma la carpinter\xEDa abajo (o a la izquierda)."),f=p[0]!==0?rs.B:rs.L);let m=[-p[0],-p[1]],_=[-f[0],-f[1]],b=y=>y.map(S=>[S[0]*m[0]+S[1]*m[1],S[0]*_[0]+S[1]*_[1]]),x=b(l),g=c.map(b),M=Cp([x]),A=y=>y.map(S=>[Gn(S[0]-M.x0),Gn(S[1]-M.y0)]);x=A(x),g=g.map(A),Vl(x)<0&&x.reverse(),g.forEach(y=>{Vl(y)>0&&y.reverse()});let w=Gn(M.x1-M.x0),I=Gn(M.y1-M.y0);(w>200||I>200)&&r.push(`El perfil mide ${w.toFixed(1)} \xD7 ${I.toFixed(1)} mm: revisa las unidades del DXF.`),(w<5||I<5)&&r.push(`El perfil mide ${w.toFixed(1)} \xD7 ${I.toFixed(1)} mm: revisa las unidades del DXF (\xBFest\xE1 en metros o pulgadas?).`);let C={exterior:x,huecos:g,D:w,H:I,avisos:r,areaAcero:Jn(x)-g.reduce((y,S)=>y+Jn(S),0)};for(as.set(s,C);as.size>20;)as.delete(as.keys().next().value);return C}function Lp(n){let t=0,e=0;for(let i of n)t+=i[0],e+=i[1];return[t/n.length,e/n.length]}function su(n,{P:t,e,caraRanura:i="auto",posRanura:s,uInt:r=0},a){let{D:o,H:l}=n,c=l+e,d=a.llave,p=[],f=[],m=a.llaveAncho+2*a.ranuraHolgura,_=Math.max(a.colaFondo||a.llaveAncho,a.llaveAncho)+2*a.ranuraHolgura,b=n.huecos,x=n.exterior,g=lt=>Ks(lt,x)&&!b.some(J=>Ks(lt,J)),M=lt=>b.some(J=>Ks(lt,J)),A=(lt,J)=>{let nt=lt/400,at=[],Et=[];for(let j=0;j<=400;j++){let ut=j*nt;at.push(g(J(ut,.3))),Et.push(at[j]&&M(J(ut,1.8)))}let Ct=j=>{let ut=null,mt=-1;return j.concat([!1]).forEach((Lt,yt)=>{if(Lt&&mt<0&&(mt=yt),!Lt&&mt>=0){let Ut=(yt-1-mt)*nt;(!ut||Ut>ut.L)&&(ut={a:mt*nt,b:(yt-1)*nt,L:Ut}),mt=-1}}),ut};return Ct(Et)||Ct(at)},w=t-o-d,I=e-d,C=i;C==="auto"&&(C=w>=a.ligamentoMin?"exterior":"obra");let y=C==="exterior"?A(l,(lt,J)=>[o-J,lt]):A(o,(lt,J)=>[lt,l-J]),S=C==="exterior"?w:I;S<a.ligamentoMin&&p.push(C==="exterior"?`Ranura en la cara exterior: el recubrimiento exterior (${sn(t-o)} mm) deja ${sn(S)} mm de EPS bajo la llave; hacen falta \u2265 ${a.ligamentoMin} mm (recubrimiento \u2265 ${sn(d+a.ligamentoMin)} mm). Usa la cara de obra o sube la profundidad.`:`Ranura en la cara de obra: el grosor (${sn(e)} mm) deja ${sn(S)} mm de EPS bajo la llave; hacen falta \u2265 ${a.ligamentoMin} mm (grosor \u2265 ${sn(d+a.ligamentoMin)} mm).`);let V=Number.isFinite(s)?s:y?(y.a+y.b)/2:(C==="exterior"?l:o)/2;y?(y.L<a.llaveAncho&&f.push(`La cara del perfil donde se atornilla mide ${sn(y.L)} mm, menos que la llave (${a.llaveAncho} mm).`),(V<y.a||V>y.b)&&f.push(`El tornillo (a ${sn(V)} mm) no cae sobre la chapa \xFAtil del perfil (${sn(y.a)}\u2013${sn(y.b)} mm).`)):p.push("No se encuentra chapa del perfil donde atornillar en esa cara.");let O=C==="exterior"?c:t,z=C==="exterior"?0:Math.min(0,Number(r)||0);(V-_/2<z+1||V+_/2>O-1)&&p.push(`La ranura (${sn(_)} mm) no cabe en la cara ${C==="exterior"?"exterior":"de obra"} en la posici\xF3n ${sn(V)} mm.`);let Z=V-m/2,Q=V+m/2,L=V-_/2,Y=V+_/2,H=C==="exterior"?[[t-d,L],[t,Z],[t+1,Z],[t+1,Q],[t,Q],[t-d,Y]]:[[L,c-d],[Y,c-d],[Q,c],[Q,c+1],[Z,c+1],[Z,c]],$=Math.ceil(d+Math.max(0,S)+1+6);return{cara:C,centro:V,ancho:_,boca:m,prof:d,lig:S,rect:H,tornillo:$,errores:p,avisos:f,tramo:y}}var sn=n=>(Math.round(n*10)/10).toString().replace(".",",");function cs(n,t){let e=(Number(n.pylCapas)||0)*(Number(n.pylEspesor)||0),i=e>0?Math.max(0,Number(n.pylSeparacion)||0):0,s=-(Number(n.retranqueo)||0),r=s-i,a=r-e,o=e>0?Math.max(0,t+(Number(n.pylBorde)||0)):t;return{tp:e,cam:i,xw:s,xc:r,xi:a,vP:o}}function Dp(n,t,e){if(!n)return{uInt:0,sube:null,recortes:[]};let i=cs(n,t),s=l=>Math.round(l*10)/10,r=Math.min(0,s(i.xi)),a=i.vP>t+1e-6&&Math.min(i.xw,e)>i.xi+1e-6?[s(i.xi),t,s(Math.min(i.xw,e)),s(i.vP)]:null,o=i.tp>0&&i.vP<t-1e-6?[[s(i.xi),s(i.vP),s(i.xc),t+1]]:[];return{uInt:r,sube:a,recortes:o,...i}}var iu=([n,t,e,i])=>[[[n,t],[e,t],[e,i],[n,i],[n,t]]],os=new Map;function ma(n,t){let{P:e,e:i,holgura:s=.3}=t,r={...Bi,...t.ac||{}},a=t.muro?Dp(t.muro,n.H+i,e):{uInt:Math.min(0,Number(t.uInt)||0),sube:null,recortes:[]},o=a.uInt,l=t.ranura===!1?null:su(n,{...t,uInt:o},r),c=`${n.D}|${n.H}|${n.exterior.length}|${JSON.stringify(n.exterior[1]||"")}|${e}|${i}|${s}|${o}|${JSON.stringify(a.sube)}|${JSON.stringify(a.recortes)}|${l?l.rect.flat().join(","):"-"}`;if(os.has(c))return os.get(c);let{D:d,H:p}=n,f=p+i,m=[[[o,0],[e,0],[e,f],[o,f],[o,0]]];a.sube&&(m=ls.default.union(m,iu(a.sube))[0]);let _=Ip(n.exterior,s),b=[],x=[];try{b=ls.default.difference(m,_,...l?[[[Js(l.rect)]]]:[],...a.recortes.map(iu))}catch(A){throw new Error("no se pudo construir la funda: "+A.message)}try{x=s>0?ls.default.intersection([[[0,0],[e,0],[e,f],[0,f],[0,0]]],_):[]}catch{x=[]}b=b.filter(A=>Jn(pa(A[0]))>.5);let g=Wl(b),M={D:d,H:p,P:e,e:i,S:f,ext:e-d,uInt:o,relleno:-o,sube:a.sube,recortes:a.recortes,holgura:s,funda:b,holguraZona:x,area:g,perfil:n,piezas:b.length,ranura:l,ac:r};for(os.set(c,M);os.size>20;)os.delete(os.keys().next().value);return M}function ru(n,t){let{P:e,e:i,holgura:s}=t,r=[],a=Hl;if(i>=a.e[0]&&i<=a.e[1]||r.push(`Grosor en la cara de obra entre ${a.e[0]} y ${a.e[1]} mm.`),e>=n.D?e-n.D>1e-6&&e-n.D<a.recExt&&r.push(`Recubrimiento exterior de ${(e-n.D).toFixed(1).replace(".",",")} mm: pieza fr\xE1gil. Usa 0 (sin recubrimiento) o \u2265 ${a.recExt} mm.`):r.push(`La profundidad no puede ser menor que la del perfil (${n.D.toFixed(1).replace(".",",")} mm).`),e<=a.Pmax||r.push(`Profundidad m\xE1xima ${a.Pmax} mm.`),s>=a.holgura[0]&&s<=a.holgura[1]||r.push(`Holgura de montaje entre ${a.holgura[0]} y ${a.holgura[1]} mm.`),t.muro&&i>0){let o=cs(t.muro,n.H+i);o.tp>0&&o.vP<n.H-1e-6&&o.xc>1e-6&&o.xi<n.D&&r.push("La placa de yeso choca con el premarco: s\xFAbela o ll\xE9vala hacia el interior.")}if(!r.length&&t.ranura!==!1){let o={...Bi,...t.ac||{}},l=Rp;o.llaveAncho>=l.boca[0]&&o.llaveAncho<=l.boca[1]?o.llave>=l.prof[0]&&o.llave<=l.prof[1]?o.colaFondo>=o.llaveAncho?(o.colaFondo-o.llaveAncho)/2>o.llave*Math.tan(l.anguloMax*Math.PI/180)+1e-9?r.push(`Cola de milano: \xE1ngulo de ${sn(Math.atan((o.colaFondo-o.llaveAncho)/2/o.llave)*180/Math.PI)}\xB0, m\xE1ximo ${l.anguloMax}\xB0 (el labio de EPS ser\xEDa demasiado fino). Fondo m\xE1ximo ${sn(o.llaveAncho+2*o.llave*Math.tan(l.anguloMax*Math.PI/180))} mm.`):r.push(...su(n,t,o).errores):r.push("Cola de milano: el fondo no puede ser m\xE1s estrecho que la boca."):r.push(`Cola de milano: profundidad entre ${l.prof[0]} y ${l.prof[1]} mm.`):r.push(`Cola de milano: boca entre ${l.boca[0]} y ${l.boca[1]} mm.`)}return r}var au=(n,{separacion:t=500,aExtremo:e=150}={})=>Math.max(2,Math.ceil(Math.max(0,n-2*e)/t)+1);var Bi={llave:5,llaveAncho:8,colaFondo:11,ranuraHolgura:.3,ligamentoMin:6,taladro:4.5,sigma10:100,brazo:70,ancho:60,separacion:500,aExtremo:150,tornilloDiam:4.2};function ou(n){let t=Math.max(n.colaFondo||n.llaveAncho,n.llaveAncho),e=Math.PI*(n.taladro/2)**2,i=t*n.ancho-e,s=t*n.brazo-e,r=a=>a*(n.sigma10||100)/1e3;return{sigma10:n.sigma10||100,areaFij:i,areaEsc:s,fuerzaFij:r(i),fuerzaEsc:r(s)}}function ga(n){let t=n.ranura;if(!t)return null;let e=n.ac,i=e.llave,s=t.centro-e.llaveAncho/2,r=t.centro+e.llaveAncho/2,a=e.taladro/2,o=Math.max(e.colaFondo||e.llaveAncho,e.llaveAncho),l=t.centro-o/2,c=t.centro+o/2;if(t.cara==="exterior"){let p=n.P-i;return{llave:[[p,l],[n.P,s],[n.P,r],[p,c]],eje:[[n.P+2,t.centro],[n.D-6,t.centro]],taladro:a}}let d=n.S-i;return{llave:[[l,d],[c,d],[r,n.S],[s,n.S]],eje:[[t.centro,n.S+2],[t.centro,n.H-6]],taladro:a}}var Vn=n=>n.length>1?[n.reduce((t,e)=>{let i=Math.max(...t[0].map(r=>r[1])),s=Math.max(...e[0].map(r=>r[1]));return s>i+1e-9||Math.abs(s-i)<=1e-9&&Jn(pa(e[0]))>Jn(pa(t[0]))?e:t})]:n;function _i(n,t){return(n.materiales||[]).find(e=>e.id===t)||(n.materiales||[])[0]}var xi=n=>Math.round(n*100)/100,tr=(n,t)=>Math.max(0,Math.floor(n||0))*Math.ceil((t.barra||2e3)/((t.accesorios||{}).separacion||500)),Np=n=>n.reduce((t,e)=>t+e.reduce((i,s)=>{let r=0;for(let a=0;a<s.length;a++){let o=s[a],l=s[(a+1)%s.length];r+=Math.hypot(l[0]-o[0],l[1]-o[1])}return i+r},0),0);function Op(n,t,e){let i=e.barra||2e3,s=e.margenBloque??5,r=Math.max(1,Math.floor(t.barras||1)),a=t.relleno===!1?Vn(n.funda):n.funda,o=Wl(a),l=1/0,c=-1/0,d=1/0,p=-1/0;for(let b of a)for(let[x,g]of b[0])l=Math.min(l,x),c=Math.max(c,x),d=Math.min(d,g),p=Math.max(p,g);let f=(c-l+2*s)*(p-d+2*s),m=Math.max(0,Math.floor(t.escuadras||0)),_=Number.isFinite(t.fijaciones)?Math.max(0,Math.floor(t.fijaciones)):tr(r,e);return{cantidad:r,barras:r,barra:i,areaSeccion:o,areaRect:f,volPieza:o*i/1e9,volRetal:Math.max(0,f-o)*i/1e9,corte:Np(a)/1e3,volBarras:o*i*r/1e9,metros:r*i/1e3,escuadras:m,fijaciones:_,tornillos:m*2+_,largoTornillo:n.ranura?n.ranura.tornillo:0}}function lu(n,t,e,{perfilCatalogo:i=!0}={}){let s=Op(n,t,e),r=_i(e,t.material),a=e.precios,o=[],l=(M,A,w,I)=>{A>0&&o.push({concepto:M,cant:A,ud:w,precio:I,importe:A*I})},c=s.volPieza*a.precioFigura,d=s.volRetal*a.precioRetal,p=s.corte*a.corteMetro,f=c+d+p;l(`Barras de funda ${r.nombre} \xB7 ${s.barra} mm (secci\xF3n ${Math.round(s.areaSeccion)} mm\xB2)`,s.barras,"barra",f),l("Escuadras impresas en 3D",s.escuadras,"ud",e.escuadra_ud??0),l("Fijaciones impresas en 3D",s.fijaciones,"ud",e.fijacion_ud??0),l(`Tornillos autotaladrantes${s.largoTornillo?` \xD8${(e.accesorios||{}).tornilloDiam??4.2} \xD7 ${s.largoTornillo} mm`:""}`,s.tornillos,"ud",e.tornillo_ud??0),l("Manipulaci\xF3n de la l\xEDnea",1,"ud",a.manipulacionLinea);let m=o.reduce((M,A)=>M+A.importe,0),_=!i&&e.recargoPerfilDXF>0?e.recargoPerfilDXF:0,b=(1+_)/a.divisor,x=o.map(M=>({...M,pvp:xi(M.precio*b)})),g=xi(o.reduce((M,A)=>M+A.importe,0)*b);return{medidas:s,lineas:x,coste:m,recargo:_,desgloseBarra:{pieza:c,retal:d,corte:p},precioBarra:xi(f*b),unidad:xi(f*b),cantidad:s.barras,base:g,moneda:e.moneda}}function $l(n,t,e="envio2m"){let i=t.precios,s=xi(n.reduce((c,d)=>c+d,0)),r=n.length?i.preparacionPedido:0,a=!n.length||e==="taller"?0:e==="envio1m"?i.portes1m:i.portes2m,o=xi(s+r+a),l=xi(o*t.iva);return{lineas:s,preparacion:r,portes:a,base:o,iva:l,total:xi(o+l)}}function cu(n,t){let e=[],i=(s,r,a)=>Number.isInteger(s)&&s>=r&&s<=a;return i(n.barras,1,t.barrasMax??2e3)||e.push(`Barras: n\xFAmero entero entre 1 y ${t.barrasMax??2e3}.`),n.escuadras===void 0||Number.isNaN(n.escuadras)||i(n.escuadras,0,1e4)||e.push("Escuadras: n\xFAmero entero (0 o m\xE1s)."),n.fijaciones===void 0||Number.isNaN(n.fijaciones)||i(n.fijaciones,0,5e4)||e.push("Fijaciones: n\xFAmero entero (0 o m\xE1s), o vac\xEDo para las sugeridas."),e}var un=n=>Math.abs(n-Math.round(n))<.05?String(Math.round(n)):n.toFixed(1).replace(".",","),xa=(n,t)=>"M"+n.map(([e,i])=>`${e.toFixed(3)},${t(i).toFixed(3)}`).join("L")+"Z";function Xl(n,{accesorios:t=null,relleno:e=!0,mini:i=!1,muro:s=null,editable:r=!1}={}){let{P:a,S:o,D:l,H:c,e:d}=n,p=n.perfil,f=0,m=s&&Number(s.retranqueo)||0,_=s?(Number(s.pylCapas)||0)*(Number(s.pylEspesor)||0):0,b=s?cs(s,o):{cam:0,vP:o},x=b.cam,g=b.vP,M=-m,A=M-x,w=A-_,I=s?s.espesor-m:a,C=Math.min(0,n.uInt||0),y=a+f,S=Math.max(y,o)/100,V=s?26*S:0,O=o+f+V,z=14*S,Z=30*S,Q=Math.min(-Z,w-10*S,C-18*S),L=Math.max(y+Z,s?Math.min(I,y+3*Z)+4*S:0),Y=[Q,-z-6*S,L-Q,O+2*z+18*S],H=j=>O-j,$=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${Y.map(j=>j.toFixed(2)).join(" ")}" class="svg-seccion svg-funda${r?" editable":""}" role="img" aria-label="Secci\xF3n de la funda" data-ht="${O}">`;if($+=`<defs><pattern id="tramaObra" width="${3*S}" height="${3*S}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="${3*S}" stroke="#c8b49c" stroke-width="${.6*S}"/></pattern></defs>`,s){let j=Math.min(I,L-2*S);$+=`<g ${r?'data-drag="muro" class="arrastre"':""}><rect x="${M}" y="${H(o+V)}" width="${j-M}" height="${V}" fill="url(#tramaObra)" stroke="#a38b6d" stroke-width="${.2*S}"><title>Muro (${s.espesor} mm)${r?" \xB7 arrastra para mover el premarco respecto al muro":""}</title></rect>`,$+="</g>";let ut=Math.min(Math.max(o,g),o+V);x>0&&($+=`<rect x="${A}" y="${H(o+V)}" width="${x}" height="${o+V-ut}" fill="#fafafa" stroke="#bdbdbd" stroke-dasharray="${S} ${.6*S}" stroke-width="${.15*S}"><title>C\xE1mara del trasdosado ${un(x)} mm (aire)</title></rect>`),_>0&&($+=`<g ${r?'data-drag="pyl" class="arrastre"':""}><rect x="${w}" y="${H(o+V)}" width="${_}" height="${Math.max(.5*S,o+V-Math.min(g,o+V-.5*S))}" fill="#eadfc6" stroke="#7d7462" stroke-width="${.25*S}"><title>Placa de yeso ${s.pylCapas} \xD7 ${String(s.pylEspesor).replace(".",",")} mm${r?" \xB7 arrastra: \u2190\u2192 separaci\xF3n al muro, \u2191\u2193 borde de la placa":""}</title></rect>`+(s.pylCapas>1?`<line x1="${w+_/2}" y1="${H(o+V)}" x2="${w+_/2}" y2="${H(Math.min(g,o+V))}" stroke="#9e9e9e" stroke-width="${.12*S}"/>`:"")+"</g>")}else $+=`<rect x="${-Z*.6}" y="${H(O)-z}" width="${y+Z*1.2}" height="${z-2*S}" fill="url(#tramaObra)"><title>Obra (muro)</title></rect>`;$+=`<rect x="0" y="${H(0)+1.5*S}" width="${Math.min(a,l)*.9}" height="${5*S}" fill="#9aa0a6" opacity=".45"><title>Carpinter\xEDa (apoya en esta cara)</title></rect>`;let lt=e?n.funda:Vn(n.funda);for(let j of lt)$+=`<path d="${j.map(ut=>xa(ut.slice(0,-1),H)).join("")}" fill="#e4e7ea" fill-rule="evenodd" stroke="#333" stroke-width="${.25*S}"><title>Funda de EPS</title></path>`;$+=`<path ${r?'data-drag="premarco" class="arrastre"':""} d="${[p.exterior,...p.huecos].map(j=>xa(j,H)).join("")}" fill="#6f7b86" fill-rule="evenodd" stroke="#222" stroke-width="${.15*S}"><title>Premarco de acero${r?" \xB7 arrastra para moverlo respecto al muro":""}</title></path>`,r&&($+=`<rect data-drag="premarco" class="arrastre" x="0" y="${H(c)}" width="${l}" height="${c}" fill="transparent" pointer-events="all"><title>Premarco de acero \xB7 arrastra para moverlo respecto al muro</title></rect>`);let J=t?ga(n):null;if(J){let[j,ut]=J.eje;$+=`<line x1="${j[0]}" y1="${H(j[1])}" x2="${ut[0]}" y2="${H(ut[1])}" stroke="#1b5e20" stroke-width="${J.taladro*.8}" stroke-linecap="round" opacity=".55"><title>Tornillo autotaladrante \xD8${n.ac.tornilloDiam} \xD7 ${n.ranura.tornillo} mm</title></line>`,$+=`<path ${r?'data-drag="ranura" class="arrastre"':""} d="${xa(J.llave,H)}" fill="#c98a55" stroke="#7a4a22" stroke-width="${.15*S}"><title>Llave en cola de milano${r?" \xB7 arrastra para mover la ranura":""}</title></path>`}let nt=3.2*S,at=1.6*S,Et=(j,ut,mt,Lt)=>`<g class="cota"><line x1="${j}" y1="${mt}" x2="${ut}" y2="${mt}"/><line x1="${j}" y1="${mt-at}" x2="${j}" y2="${mt+at}"/><line x1="${ut}" y1="${mt-at}" x2="${ut}" y2="${mt+at}"/><text x="${(j+ut)/2}" y="${mt-.8*S}" text-anchor="middle" style="font-size:${nt}px">${Lt}</text></g>`,Ct=(j,ut,mt,Lt)=>`<g class="cota"><line x1="${mt}" y1="${j}" x2="${mt}" y2="${ut}"/><line x1="${mt-at}" y1="${j}" x2="${mt+at}" y2="${j}"/><line x1="${mt-at}" y1="${ut}" x2="${mt+at}" y2="${ut}"/><text x="${mt+1.2*S}" y="${(j+ut)/2+nt/3}" style="font-size:${nt}px">${Lt}</text></g>`;if(!i){$+=Et(0,a,H(0)+11*S,"P "+un(a)),$+=Et(0,l,H(0)+17*S,"perfil "+un(l)),n.ext>0&&($+=Et(l,a,H(0)+17*S,un(n.ext))),$+=Ct(H(o),H(0),y+6*S,un(o)),$+=Ct(H(o),H(c),Math.min(0,n.uInt||0)-6*S,"e "+un(d)),$+=Ct(H(c),H(0),Math.min(0,n.uInt||0)-6*S,un(c));let j=n.ranura;j&&($+=j.cara==="exterior"?Ct(H(j.centro+j.ancho/2),H(j.centro-j.ancho/2),y+14*S,un(j.ancho)+"\xD7"+un(j.prof)):Et(j.centro-j.ancho/2,j.centro+j.ancho/2,H(o)-8*S,"ranura "+un(j.ancho)+"\xD7"+un(j.prof)))}if(r){let j=(ut,mt,Lt,yt,Ut,ge)=>`<rect data-drag="${Ut}" class="arrastre tirador" x="${ut}" y="${mt}" width="${Lt}" height="${yt}" rx="${.8*S}" fill="#1976d2" opacity=".55"><title>${ge}</title></rect>`;$+=j(a-.9*S,H(o*.62),1.8*S,o*.24,"P","Arrastra para cambiar la profundidad P"),$+=j(a*.62,H(o)-.9*S,a*.24,1.8*S,"e","Arrastra para cambiar el grosor en la cara de obra e")}if(s&&!i&&Math.abs(m)>.05&&!(C<0)){let j=H(o)+4*S;$+=`<g class="cota"><line x1="${M}" y1="${j}" x2="0" y2="${j}"/><text x="${Math.min(M,0)-1*S}" y="${j+nt/3}" text-anchor="end" style="font-size:${nt}px">${m>0?"+":"\u2212"}${un(Math.abs(m))}</text></g>`}return!i&&C<0&&($+=Et(C,0,H(0)+11*S,"relleno "+un(-C))),$+=`<text x="${Q+4*S}" y="${H(o/2)}" class="t-lado int" style="font-size:${3.4*S}px" transform="rotate(-90 ${Q+6*S} ${H(o/2)})" text-anchor="middle">INTERIOR</text>`,$+=`<text x="${L-4*S}" y="${H(o/2)}" class="t-lado ext" style="font-size:${3.4*S}px" transform="rotate(90 ${L-6*S} ${H(o/2)})" text-anchor="middle">EXTERIOR</text>`,$+=`<text x="${s?(M+Math.min(I,L))/2:y/2}" y="${H(O)-(s?1.5*S:z+1.5*S)}" style="font-size:${3*S}px" text-anchor="middle" fill="#8d6e63">${s?"MURO":"OBRA"}</text>`,$+=`<text x="${Math.min(a,l)*.45}" y="${H(0)+5.4*S}" style="font-size:${2.6*S}px" text-anchor="middle" fill="#555">carpinter\xEDa</text>`,$+"</svg>"}function hu(n,{ladoInt:t="L",ladoCarp:e="B"}={}){let i=n.loops.map(fa),s=1/0,r=1/0,a=-1/0,o=-1/0;i.forEach(b=>b.forEach(([x,g])=>{s=Math.min(s,x),r=Math.min(r,g),a=Math.max(a,x),o=Math.max(o,g)}));let l=a-s,c=o-r,d=Math.max(l,c)/100,p=12*d,f=b=>o-b+r,m=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${(s-p).toFixed(3)} ${(r-p).toFixed(3)} ${(l+2*p).toFixed(3)} ${(c+2*p).toFixed(3)}" class="svg-perfil" role="img" aria-label="Perfil del DXF">`;m+=`<path d="${i.map(b=>xa(b,f)).join("")}" fill="#6f7b86" fill-rule="evenodd" stroke="#222" stroke-width="${.2*d}"/>`;let _=(b,x,g)=>{let M=4*d,A={L:[s-M,r,s-M,o],R:[a+M,r,a+M,o],T:[s,r-M,a,r-M],B:[s,o+M,a,o+M]}[b];if(!A)return"";let[w,I,C,y]=A,S=(w+C)/2,V=(I+y)/2,O=b==="L"||b==="R"?b==="L"?-90:90:0,z={L:[-3*d,0],R:[3*d,0],T:[0,-2.4*d],B:[0,4.6*d]}[b];return`<line x1="${w}" y1="${I}" x2="${C}" y2="${y}" stroke="${x}" stroke-width="${1.6*d}" stroke-linecap="round"/><text x="${S+z[0]}" y="${V+z[1]}" fill="${x}" style="font-size:${3.6*d}px" font-weight="700" text-anchor="middle" transform="rotate(${O} ${S+z[0]} ${V+z[1]})">${g}</text>`};return m+=_(t,"#d32f2f","INTERIOR")+_(e,"#1976d2","CARPINTER\xCDA"),m+"</svg>"}var uu=[["FUNDA_EPS",3],["PERFIL_ACERO",8],["ACCESORIO_LLAVE",30],["EJE_TORNILLO",1],["COTAS",2],["TEXTO",7]],Je=n=>(Math.abs(n)<1e-9?0:n).toFixed(4),ql=class{constructor(){this.e=[],this.ox=0,this.min=[1/0,1/0],this.max=[-1/0,-1/0]}ext(t,e){this.min=[Math.min(this.min[0],t),Math.min(this.min[1],e)],this.max=[Math.max(this.max[0],t),Math.max(this.max[1],e)]}polilinea(t,e,i=!0){this.e.push("0","POLYLINE","8",t,"66","1","10","0.0","20","0.0","30","0.0","70",i?"1":"0");for(let s of e){let r=s[0]+this.ox,a=s[1];this.ext(r,a),this.e.push("0","VERTEX","8",t,"10",Je(r),"20",Je(a),"30","0.0"),s[2]&&this.e.push("42",s[2].toFixed(6))}this.e.push("0","SEQEND","8",t)}linea(t,e,i,s,r){e+=this.ox,s+=this.ox,this.ext(e,i),this.ext(s,r),this.e.push("0","LINE","8",t,"10",Je(e),"20",Je(i),"30","0.0","11",Je(s),"21",Je(r),"31","0.0")}texto(t,e,i,s,r,a=!1,o=0){e+=this.ox,this.ext(e,i),this.e.push("0","TEXT","8",t,"10",Je(e),"20",Je(i),"30","0.0","40",Je(s),"1",r.replace(/[\r\n]+/g," ")),o&&this.e.push("50",o.toFixed(3)),a&&this.e.push("72","1","11",Je(e),"21",Je(i),"31","0.0")}cota(t,e,i,s,r,a=2.5){r==="h"?(this.linea("COTAS",t[0],t[1],t[0],i),this.linea("COTAS",e[0],e[1],e[0],i),this.linea("COTAS",t[0],i,e[0],i),this.texto("COTAS",(t[0]+e[0])/2,i+1,a,s,!0)):(this.linea("COTAS",t[0],t[1],i,t[1]),this.linea("COTAS",e[0],e[1],i,e[1]),this.linea("COTAS",i,t[1],i,e[1]),this.texto("COTAS",i+1.5,(t[1]+e[1])/2,a,s))}documento(){let t=["0","SECTION","2","HEADER","9","$ACADVER","1","AC1009","9","$INSUNITS","70","4","9","$EXTMIN","10",Je(this.min[0]),"20",Je(this.min[1]),"9","$EXTMAX","10",Je(this.max[0]),"20",Je(this.max[1]),"0","ENDSEC","0","SECTION","2","TABLES","0","TABLE","2","LAYER","70",String(uu.length)];for(let[e,i]of uu)t.push("0","LAYER","2",e,"70","0","62",String(i),"6","CONTINUOUS");return t.push("0","ENDTAB","0","ENDSEC","0","SECTION","2","ENTITIES"),[...t,...this.e,"0","ENDSEC","0","EOF"].join(`\r
`)+`\r
`}};function du(n){let t=new Uint8Array(n.length);for(let e=0;e<n.length;e++){let i=n.charCodeAt(e);t[e]=i<256?i:63}return t}var _a=n=>Math.abs(n-Math.round(n))<.05?String(Math.round(n)):n.toFixed(1).replace(".",",");function fu(n){let t=new ql,e=0;for(let i of n)t.ox=e,Up(t,i),e+=i.sec.P+160;return t.documento()}function Up(n,{sec:t,llave:e,lineas:i=[],relleno:s=!0}){let r=t.perfil,a=s?t.funda:Vn(t.funda);for(let f of a)for(let m of f)n.polilinea("FUNDA_EPS",m.slice(0,-1));n.polilinea("PERFIL_ACERO",r.exterior),r.huecos.forEach(f=>n.polilinea("PERFIL_ACERO",f)),e&&(n.polilinea("ACCESORIO_LLAVE",e.llave),n.linea("EJE_TORNILLO",...e.eje[0],...e.eje[1]));let{P:o,S:l,D:c,H:d,e:p}=t;n.cota([0,0],[o,0],-8,`P ${_a(o)}`,"h"),n.cota([0,0],[c,0],-16,`perfil ${_a(c)}`,"h"),n.cota([o,0],[o,l],o+10,_a(l),"v"),n.cota([0,d],[0,l],-10,`e ${_a(p)}`,"v"),n.texto("TEXTO",-4,l/2,3,"INTERIOR",!0,90),n.texto("TEXTO",o+22,l/2,3,"EXTERIOR",!0,90),n.texto("TEXTO",o/2,l+6,3,"OBRA",!0),n.texto("TEXTO",c/2,-24,2.5,"cara de la carpinter\xEDa (v = 0)",!0),i.forEach((f,m)=>n.texto("TEXTO",0,-34-m*5,2.5,f))}var Pi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ii={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Zu=0,Ic=1,Ju=2;var zr=1,Ku=2,ks=3,Li=0,tn=1,wn=2,Yi=0,zs=1,Lc=2,Dc=3,Nc=4,Qu=5;var ji=100,td=101,ed=102,nd=103,id=104,sd=200,rd=201,ad=202,od=203,Oc=204,Uc=205,ld=206,cd=207,hd=208,ud=209,dd=210,fd=211,pd=212,md=213,gd=214,Ya=0,ja=1,Za=2,Ts=3,Ja=4,Ka=5,Qa=6,to=7,Fc=0,xd=1,_d=2,Xn=0,Bc=1,kc=2,zc=3,Gc=4,Vc=5,Hc=6,Wc=7;var $c=300,Zi=301,Gs=302,Uo=303,Fo=304,eo=1e3,Wn=1001,no=1002,ze=1003,yd=1004;var Gr=1005;var Qe=1006,Bo=1007;var ui=1008;var on=1009,Xc=1010,qc=1011,Vs=1012,ko=1013,On=1014,Un=1015,Fn=1016,zo=1017,Go=1018,Ji=1020,Yc=35902,jc=35899,Zc=1021,Jc=1022,Bn=1023,ai=1026,di=1027,Kc=1028,Vo=1029,Di=1030,Ho=1031;var Wo=1033,Vr=33776,Hr=33777,Wr=33778,$r=33779,$o=35840,Xo=35841,qo=35842,Yo=35843,jo=36196,Zo=37492,Jo=37496,Ko=37488,Qo=37489,Xr=37490,tl=37491,el=37808,nl=37809,il=37810,sl=37811,rl=37812,al=37813,ol=37814,ll=37815,cl=37816,hl=37817,ul=37818,dl=37819,fl=37820,pl=37821,ml=36492,gl=36494,xl=36495,_l=36283,yl=36284,qr=36285,vl=36286;var ur=2300,io=2301,Xa=2302,yc=2303,vc=2400,Mc=2401,bc=2402;var vd=3200;var Ml=0,Md=1,fi="",pn="srgb",dr="srgb-linear",fr="linear",xe="srgb";var qa=7680;var bd=519,Sd=512,Ed=513,Td=514,Qc=515,Ad=516,wd=517,th=518,eh=519,Rd=35044;var nh="300 es",En=2e3,As=2001;function Fp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Bp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function pr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Cd(){let n=pr("canvas");return n.style.display="block",n}var pu={},ws=null;function ih(...n){let t="THREE."+n.shift();ws?ws("log",t,...n):console.log(t,...n)}function Pd(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Vt(...n){n=Pd(n);let t="THREE."+n.shift();if(ws)ws("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Wt(...n){n=Pd(n);let t="THREE."+n.shift();if(ws)ws("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function or(...n){let t=n.join(" ");t in pu||(pu[t]=!0,Vt(...n))}function Id(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Ld={[Ya]:Ya,[Za]:Qa,[Ja]:Ja,[Ts]:Ka,[ja]:ja,[Qa]:Za,[to]:to,[Ka]:Ts},Dn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},$e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],mu=1234567,Ss=Math.PI/180,Rs=180/Math.PI;function Ki(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return($e[n&255]+$e[n>>8&255]+$e[n>>16&255]+$e[n>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[e&63|128]+$e[e>>8&255]+"-"+$e[e>>16&255]+$e[e>>24&255]+$e[i&255]+$e[i>>8&255]+$e[i>>16&255]+$e[i>>24&255]).toLowerCase()}function Zt(n,t,e){return Math.max(t,Math.min(e,n))}function sh(n,t){return(n%t+t)%t}function kp(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function zp(n,t,e){return n!==t?(e-n)/(t-n):0}function lr(n,t,e){return(1-e)*n+e*t}function Gp(n,t,e,i){return lr(n,t,1-Math.exp(-e*i))}function Vp(n,t=1){return t-Math.abs(sh(n,t*2)-t)}function Hp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Wp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function $p(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Xp(n,t){return n+Math.random()*(t-n)}function qp(n){return n*(.5-Math.random())}function Yp(n){n!==void 0&&(mu=n);let t=mu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function jp(n){return n*Ss}function Zp(n){return n*Rs}function Jp(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Kp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function rh(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Qp(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),d=a((t+i)/2),p=r((t-i)/2),f=a((t-i)/2),m=r((i-t)/2),_=a((i-t)/2);switch(s){case"XYX":n.set(o*d,l*p,l*f,o*c);break;case"YZY":n.set(l*f,o*d,l*p,o*c);break;case"ZXZ":n.set(l*p,l*f,o*d,o*c);break;case"XZX":n.set(o*d,l*_,l*m,o*c);break;case"YXY":n.set(l*m,o*d,l*_,o*c);break;case"ZYZ":n.set(l*_,l*m,o*d,o*c);break;default:Vt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ah(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Dd(n,t){if(t.constructor===Float32Array)return n;let e=ah(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Nd(n,t){if(t.constructor===Float32Array)return n;let e=ah(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var oh={DEG2RAD:Ss,RAD2DEG:Rs,generateUUID:Ki,clamp:Zt,euclideanModulo:sh,mapLinear:kp,inverseLerp:zp,lerp:lr,damp:Gp,pingpong:Vp,smoothstep:Hp,smootherstep:Wp,randInt:$p,randFloat:Xp,randFloatSpread:qp,seededRandom:Yp,degToRad:jp,radToDeg:Zp,isPowerOfTwo:Jp,ceilPowerOfTwo:Kp,floorPowerOfTwo:rh,setQuaternionFromProperEuler:Qp,normalize:Nd,denormalize:Dd},fh=class fh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Zt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};fh.prototype.isVector2=!0;var pt=fh,gn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],d=i[s+2],p=i[s+3],f=r[a+0],m=r[a+1],_=r[a+2],b=r[a+3];if(p!==b||l!==f||c!==m||d!==_){let x=l*f+c*m+d*_+p*b;x<0&&(f=-f,m=-m,_=-_,b=-b,x=-x);let g=1-o;if(x<.9995){let M=Math.acos(x),A=Math.sin(M);g=Math.sin(g*M)/A,o=Math.sin(o*M)/A,l=l*g+f*o,c=c*g+m*o,d=d*g+_*o,p=p*g+b*o}else{l=l*g+f*o,c=c*g+m*o,d=d*g+_*o,p=p*g+b*o;let M=1/Math.sqrt(l*l+c*c+d*d+p*p);l*=M,c*=M,d*=M,p*=M}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=p}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],d=i[s+3],p=r[a],f=r[a+1],m=r[a+2],_=r[a+3];return t[e]=o*_+d*p+l*m-c*f,t[e+1]=l*_+d*f+c*p-o*m,t[e+2]=c*_+d*m+o*f-l*p,t[e+3]=d*_-o*p-l*f-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),d=o(s/2),p=o(r/2),f=l(i/2),m=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=f*d*p+c*m*_,this._y=c*m*p-f*d*_,this._z=c*d*_+f*m*p,this._w=c*d*p-f*m*_;break;case"YXZ":this._x=f*d*p+c*m*_,this._y=c*m*p-f*d*_,this._z=c*d*_-f*m*p,this._w=c*d*p+f*m*_;break;case"ZXY":this._x=f*d*p-c*m*_,this._y=c*m*p+f*d*_,this._z=c*d*_+f*m*p,this._w=c*d*p-f*m*_;break;case"ZYX":this._x=f*d*p-c*m*_,this._y=c*m*p+f*d*_,this._z=c*d*_-f*m*p,this._w=c*d*p+f*m*_;break;case"YZX":this._x=f*d*p+c*m*_,this._y=c*m*p+f*d*_,this._z=c*d*_-f*m*p,this._w=c*d*p-f*m*_;break;case"XZY":this._x=f*d*p-c*m*_,this._y=c*m*p-f*d*_,this._z=c*d*_+f*m*p,this._w=c*d*p+f*m*_;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],d=e[6],p=e[10],f=i+o+p;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(d-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(i>o&&i>p){let m=2*Math.sqrt(1+i-o-p);this._w=(d-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>p){let m=2*Math.sqrt(1+o-i-p);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+d)/m}else{let m=2*Math.sqrt(1+p-i-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+d)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,d=e._w;return this._x=i*d+a*o+s*c-r*l,this._y=s*d+a*l+r*o-i*c,this._z=r*d+a*c+i*l-s*o,this._w=a*d-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,e=Math.sin(e*c)/d,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ph=class ph{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),d=2*(o*e-r*s),p=2*(r*i-a*e);return this.x=e+l*c+a*p-o*d,this.y=i+l*d+o*c-r*p,this.z=s+l*p+r*d-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Yl.copy(this).projectOnVector(t),this.sub(Yl)}reflect(t){return this.sub(Yl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Zt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ph.prototype.isVector3=!0;var q=ph,Yl=new q,gu=new gn,mh=class mh{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let d=this.elements;return d[0]=t,d[1]=s,d[2]=o,d[3]=e,d[4]=r,d[5]=l,d[6]=i,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],d=i[4],p=i[7],f=i[2],m=i[5],_=i[8],b=s[0],x=s[3],g=s[6],M=s[1],A=s[4],w=s[7],I=s[2],C=s[5],y=s[8];return r[0]=a*b+o*M+l*I,r[3]=a*x+o*A+l*C,r[6]=a*g+o*w+l*y,r[1]=c*b+d*M+p*I,r[4]=c*x+d*A+p*C,r[7]=c*g+d*w+p*y,r[2]=f*b+m*M+_*I,r[5]=f*x+m*A+_*C,r[8]=f*g+m*w+_*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8];return e*a*d-e*o*c-i*r*d+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8],p=d*a-o*c,f=o*l-d*r,m=c*r-a*l,_=e*p+i*f+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/_;return t[0]=p*b,t[1]=(s*c-d*i)*b,t[2]=(o*i-s*a)*b,t[3]=f*b,t[4]=(d*e-s*l)*b,t[5]=(s*r-o*e)*b,t[6]=m*b,t[7]=(i*l-c*e)*b,t[8]=(a*e-i*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return or("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jl.makeScale(t,e)),this}rotate(t){return or("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jl.makeRotation(-t)),this}translate(t,e){return or("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};mh.prototype.isMatrix3=!0;var Xt=mh,jl=new Xt,xu=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_u=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tm(){let n={enabled:!0,workingColorSpace:dr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===xe&&(s.r=ri(s.r),s.g=ri(s.g),s.b=ri(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xe&&(s.r=Es(s.r),s.g=Es(s.g),s.b=Es(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fi?fr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[dr]:{primaries:t,whitePoint:i,transfer:fr,toXYZ:xu,fromXYZ:_u,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:pn},outputColorSpaceConfig:{drawingBufferColorSpace:pn}},[pn]:{primaries:t,whitePoint:i,transfer:xe,toXYZ:xu,fromXYZ:_u,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:pn}}}),n}var ae=tm();function ri(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Es(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var hs,so=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{hs===void 0&&(hs=pr("canvas")),hs.width=t.width,hs.height=t.height;let s=hs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=hs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=pr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ri(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ri(e[i]/255)*255):e[i]=ri(e[i]);return{data:e,width:t.width,height:t.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},em=0,Cs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=Ki(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Zl(s[a].image)):r.push(Zl(s[a]))}else r=Zl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Zl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?so.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}var nm=0,Jl=new q,rn=class n extends Dn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Wn,s=Wn,r=Qe,a=ui,o=Bn,l=on,c=n.DEFAULT_ANISOTROPY,d=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=Ki(),this.name="",this.source=new Cs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Jl).x}get height(){return this.source.getSize(Jl).y}get depth(){return this.source.getSize(Jl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Vt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$c)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case eo:t.x=t.x-Math.floor(t.x);break;case Wn:t.x=t.x<0?0:1;break;case no:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case eo:t.y=t.y-Math.floor(t.y);break;case Wn:t.y=t.y<0?0:1;break;case no:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=$c;rn.DEFAULT_ANISOTROPY=1;var gh=class gh{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],d=l[4],p=l[8],f=l[1],m=l[5],_=l[9],b=l[2],x=l[6],g=l[10];if(Math.abs(d-f)<.01&&Math.abs(p-b)<.01&&Math.abs(_-x)<.01){if(Math.abs(d+f)<.1&&Math.abs(p+b)<.1&&Math.abs(_+x)<.1&&Math.abs(c+m+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,w=(m+1)/2,I=(g+1)/2,C=(d+f)/4,y=(p+b)/4,S=(_+x)/4;return A>w&&A>I?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=C/i,r=y/i):w>I?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=C/s,r=S/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=y/r,s=S/r),this.set(i,s,r,e),this}let M=Math.sqrt((x-_)*(x-_)+(p-b)*(p-b)+(f-d)*(f-d));return Math.abs(M)<.001&&(M=1),this.x=(x-_)/M,this.y=(p-b)/M,this.z=(f-d)/M,this.w=Math.acos((c+m+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};gh.prototype.isVector4=!0;var Te=gh,ro=class extends Dn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new rn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Qe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Cs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends ro{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},mr=class extends rn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ze,this.minFilter=ze,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ao=class extends rn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ze,this.minFilter=ze,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Oo=class Oo{constructor(t,e,i,s,r,a,o,l,c,d,p,f,m,_,b,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,d,p,f,m,_,b,x)}set(t,e,i,s,r,a,o,l,c,d,p,f,m,_,b,x){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=d,g[10]=p,g[14]=f,g[3]=m,g[7]=_,g[11]=b,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Oo().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/us.setFromMatrixColumn(t,0).length(),r=1/us.setFromMatrixColumn(t,1).length(),a=1/us.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let f=a*d,m=a*p,_=o*d,b=o*p;e[0]=l*d,e[4]=-l*p,e[8]=c,e[1]=m+_*c,e[5]=f-b*c,e[9]=-o*l,e[2]=b-f*c,e[6]=_+m*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*d,m=l*p,_=c*d,b=c*p;e[0]=f+b*o,e[4]=_*o-m,e[8]=a*c,e[1]=a*p,e[5]=a*d,e[9]=-o,e[2]=m*o-_,e[6]=b+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*d,m=l*p,_=c*d,b=c*p;e[0]=f-b*o,e[4]=-a*p,e[8]=_+m*o,e[1]=m+_*o,e[5]=a*d,e[9]=b-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*d,m=a*p,_=o*d,b=o*p;e[0]=l*d,e[4]=_*c-m,e[8]=f*c+b,e[1]=l*p,e[5]=b*c+f,e[9]=m*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,m=a*c,_=o*l,b=o*c;e[0]=l*d,e[4]=b-f*p,e[8]=_*p+m,e[1]=p,e[5]=a*d,e[9]=-o*d,e[2]=-c*d,e[6]=m*p+_,e[10]=f-b*p}else if(t.order==="XZY"){let f=a*l,m=a*c,_=o*l,b=o*c;e[0]=l*d,e[4]=-p,e[8]=c*d,e[1]=f*p+b,e[5]=a*d,e[9]=m*p-_,e[2]=_*p-m,e[6]=o*d,e[10]=b*p+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(im,t,sm)}lookAt(t,e,i){let s=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),yi.crossVectors(i,dn),yi.lengthSq()===0&&(Math.abs(i.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),yi.crossVectors(i,dn)),yi.normalize(),ya.crossVectors(dn,yi),s[0]=yi.x,s[4]=ya.x,s[8]=dn.x,s[1]=yi.y,s[5]=ya.y,s[9]=dn.y,s[2]=yi.z,s[6]=ya.z,s[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],d=i[1],p=i[5],f=i[9],m=i[13],_=i[2],b=i[6],x=i[10],g=i[14],M=i[3],A=i[7],w=i[11],I=i[15],C=s[0],y=s[4],S=s[8],V=s[12],O=s[1],z=s[5],Z=s[9],Q=s[13],L=s[2],Y=s[6],H=s[10],$=s[14],lt=s[3],J=s[7],nt=s[11],at=s[15];return r[0]=a*C+o*O+l*L+c*lt,r[4]=a*y+o*z+l*Y+c*J,r[8]=a*S+o*Z+l*H+c*nt,r[12]=a*V+o*Q+l*$+c*at,r[1]=d*C+p*O+f*L+m*lt,r[5]=d*y+p*z+f*Y+m*J,r[9]=d*S+p*Z+f*H+m*nt,r[13]=d*V+p*Q+f*$+m*at,r[2]=_*C+b*O+x*L+g*lt,r[6]=_*y+b*z+x*Y+g*J,r[10]=_*S+b*Z+x*H+g*nt,r[14]=_*V+b*Q+x*$+g*at,r[3]=M*C+A*O+w*L+I*lt,r[7]=M*y+A*z+w*Y+I*J,r[11]=M*S+A*Z+w*H+I*nt,r[15]=M*V+A*Q+w*$+I*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],d=t[2],p=t[6],f=t[10],m=t[14],_=t[3],b=t[7],x=t[11],g=t[15],M=l*m-c*f,A=o*m-c*p,w=o*f-l*p,I=a*m-c*d,C=a*f-l*d,y=a*p-o*d;return e*(b*M-x*A+g*w)-i*(_*M-x*I+g*C)+s*(_*A-b*I+g*y)-r*(_*w-b*C+x*y)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],d=t[10];return e*(a*d-o*c)-i*(r*d-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8],p=t[9],f=t[10],m=t[11],_=t[12],b=t[13],x=t[14],g=t[15],M=e*o-i*a,A=e*l-s*a,w=e*c-r*a,I=i*l-s*o,C=i*c-r*o,y=s*c-r*l,S=d*b-p*_,V=d*x-f*_,O=d*g-m*_,z=p*x-f*b,Z=p*g-m*b,Q=f*g-m*x,L=M*Q-A*Z+w*z+I*O-C*V+y*S;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/L;return t[0]=(o*Q-l*Z+c*z)*Y,t[1]=(s*Z-i*Q-r*z)*Y,t[2]=(b*y-x*C+g*I)*Y,t[3]=(f*C-p*y-m*I)*Y,t[4]=(l*O-a*Q-c*V)*Y,t[5]=(e*Q-s*O+r*V)*Y,t[6]=(x*w-_*y-g*A)*Y,t[7]=(d*y-f*w+m*A)*Y,t[8]=(a*Z-o*O+c*S)*Y,t[9]=(i*O-e*Z-r*S)*Y,t[10]=(_*C-b*w+g*M)*Y,t[11]=(p*w-d*C-m*M)*Y,t[12]=(o*V-a*z-l*S)*Y,t[13]=(e*z-i*V+s*S)*Y,t[14]=(b*A-_*I-x*M)*Y,t[15]=(d*I-p*A+f*M)*Y,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,d=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+i,d*l-s*a,0,c*l-s*o,d*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,d=a+a,p=o+o,f=r*c,m=r*d,_=r*p,b=a*d,x=a*p,g=o*p,M=l*c,A=l*d,w=l*p,I=i.x,C=i.y,y=i.z;return s[0]=(1-(b+g))*I,s[1]=(m+w)*I,s[2]=(_-A)*I,s[3]=0,s[4]=(m-w)*C,s[5]=(1-(f+g))*C,s[6]=(x+M)*C,s[7]=0,s[8]=(_+A)*y,s[9]=(x-M)*y,s[10]=(1-(f+b))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=us.set(s[0],s[1],s[2]).length(),o=us.set(s[4],s[5],s[6]).length(),l=us.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Pn.copy(this);let c=1/a,d=1/o,p=1/l;return Pn.elements[0]*=c,Pn.elements[1]*=c,Pn.elements[2]*=c,Pn.elements[4]*=d,Pn.elements[5]*=d,Pn.elements[6]*=d,Pn.elements[8]*=p,Pn.elements[9]*=p,Pn.elements[10]*=p,e.setFromRotationMatrix(Pn),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=En,l=!1){let c=this.elements,d=2*r/(e-t),p=2*r/(i-s),f=(e+t)/(e-t),m=(i+s)/(i-s),_,b;if(l)_=r/(a-r),b=a*r/(a-r);else if(o===En)_=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===As)_=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=p,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=En,l=!1){let c=this.elements,d=2/(e-t),p=2/(i-s),f=-(e+t)/(e-t),m=-(i+s)/(i-s),_,b;if(l)_=1/(a-r),b=a/(a-r);else if(o===En)_=-2/(a-r),b=-(a+r)/(a-r);else if(o===As)_=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=p,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=_,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Oo.prototype.isMatrix4=!0;var ve=Oo,us=new q,Pn=new ve,im=new q(0,0,0),sm=new q(1,1,1),yi=new q,ya=new q,dn=new q,yu=new ve,vu=new gn,oi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],d=s[9],p=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Zt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,m),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return yu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(yu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return vu.setFromEuler(this),this.setFromQuaternion(vu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};oi.DEFAULT_ORDER="XYZ";var Ps=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},rm=0,Mu=new q,ds=new gn,Kn=new ve,va=new q,er=new q,am=new q,om=new gn,bu=new q(1,0,0),Su=new q(0,1,0),Eu=new q(0,0,1),Tu={type:"added"},lm={type:"removed"},fs={type:"childadded",child:null},Kl={type:"childremoved",child:null},Ve=class n extends Dn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=Ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new q,e=new oi,i=new gn,s=new q(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new Xt}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ps,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.multiply(ds),this}rotateOnWorldAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.premultiply(ds),this}rotateX(t){return this.rotateOnAxis(bu,t)}rotateY(t){return this.rotateOnAxis(Su,t)}rotateZ(t){return this.rotateOnAxis(Eu,t)}translateOnAxis(t,e){return Mu.copy(t).applyQuaternion(this.quaternion),this.position.add(Mu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bu,t)}translateY(t){return this.translateOnAxis(Su,t)}translateZ(t){return this.translateOnAxis(Eu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?va.copy(t):va.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kn.lookAt(er,va,this.up):Kn.lookAt(va,er,this.up),this.quaternion.setFromRotationMatrix(Kn),s&&(Kn.extractRotation(s.matrixWorld),ds.setFromRotationMatrix(Kn),this.quaternion.premultiply(ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Wt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Tu),fs.child=t,this.dispatchEvent(fs),fs.child=null):Wt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(lm),Kl.child=t,this.dispatchEvent(Kl),Kl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Tu),fs.child=t,this.dispatchEvent(fs),fs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,t,am),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,om,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let p=l[c];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),d=a(t.images),p=a(t.shapes),f=a(t.skeletons),m=a(t.animations),_=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),p.length>0&&(i.shapes=p),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),_.length>0&&(i.nodes=_)}return i.object=s,i;function a(o){let l=[];for(let c in o){let d=o[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ve.DEFAULT_UP=new q(0,1,0);Ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var si=class extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}},cm={type:"move"},Is=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let b of t.hand.values()){let x=e.getJointPose(b,i),g=this._getHandJoint(c,b);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}let d=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],f=d.position.distanceTo(p.position),m=.02,_=.005;c.inputState.pinching&&f>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new si;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Od={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},Ma={h:0,s:0,l:0};function Ql(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Jt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=i,ae.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ae.workingColorSpace){if(t=sh(t,1),e=Zt(e,0,1),i=Zt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Ql(a,r,t+1/3),this.g=Ql(a,r,t),this.b=Ql(a,r,t-1/3)}return ae.colorSpaceToWorking(this,s),this}setStyle(t,e=pn){function i(r){r!==void 0&&parseFloat(r)<1&&Vt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Vt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pn){let i=Od[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ri(t.r),this.g=ri(t.g),this.b=ri(t.b),this}copyLinearToSRGB(t){return this.r=Es(t.r),this.g=Es(t.g),this.b=Es(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pn){return ae.workingToColorSpace(Xe.copy(this),t),Math.round(Zt(Xe.r*255,0,255))*65536+Math.round(Zt(Xe.g*255,0,255))*256+Math.round(Zt(Xe.b*255,0,255))}getHexString(t=pn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(Xe.copy(this),e);let i=Xe.r,s=Xe.g,r=Xe.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,d=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=d<=.5?p/(a+o):p/(2-a-o),a){case i:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-i)/p+2;break;case r:l=(i-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=pn){ae.workingToColorSpace(Xe.copy(this),t);let e=Xe.r,i=Xe.g,s=Xe.b;return t!==pn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(vi),this.setHSL(vi.h+t,vi.s+e,vi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(vi),t.getHSL(Ma);let i=lr(vi.h,Ma.h,e),s=lr(vi.s,Ma.s,e),r=lr(vi.l,Ma.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xe=new Jt;Jt.NAMES=Od;var gr=class extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},In=new q,Qn=new q,tc=new q,ti=new q,ps=new q,ms=new q,Au=new q,ec=new q,nc=new q,ic=new q,sc=new Te,rc=new Te,ac=new Te,ii=class n{constructor(t=new q,e=new q,i=new q){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),In.subVectors(t,e),s.cross(In);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){In.subVectors(s,e),Qn.subVectors(i,e),tc.subVectors(t,e);let a=In.dot(In),o=In.dot(Qn),l=In.dot(tc),c=Qn.dot(Qn),d=Qn.dot(tc),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let f=1/p,m=(c*l-o*d)*f,_=(a*d-o*l)*f;return r.set(1-m-_,_,m)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ti.x),l.addScaledVector(a,ti.y),l.addScaledVector(o,ti.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return sc.setScalar(0),rc.setScalar(0),ac.setScalar(0),sc.fromBufferAttribute(t,e),rc.fromBufferAttribute(t,i),ac.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(sc,r.x),a.addScaledVector(rc,r.y),a.addScaledVector(ac,r.z),a}static isFrontFacing(t,e,i,s){return In.subVectors(i,e),Qn.subVectors(t,e),In.cross(Qn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return In.subVectors(this.c,this.b),Qn.subVectors(this.a,this.b),In.cross(Qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;ps.subVectors(s,i),ms.subVectors(r,i),ec.subVectors(t,i);let l=ps.dot(ec),c=ms.dot(ec);if(l<=0&&c<=0)return e.copy(i);nc.subVectors(t,s);let d=ps.dot(nc),p=ms.dot(nc);if(d>=0&&p<=d)return e.copy(s);let f=l*p-d*c;if(f<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),e.copy(i).addScaledVector(ps,a);ic.subVectors(t,r);let m=ps.dot(ic),_=ms.dot(ic);if(_>=0&&m<=_)return e.copy(r);let b=m*c-l*_;if(b<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(i).addScaledVector(ms,o);let x=d*_-m*p;if(x<=0&&p-d>=0&&m-_>=0)return Au.subVectors(r,s),o=(p-d)/(p-d+(m-_)),e.copy(s).addScaledVector(Au,o);let g=1/(x+b+f);return a=b*g,o=f*g,e.copy(i).addScaledVector(ps,a).addScaledVector(ms,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Nn=class{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ln):Ln.fromBufferAttribute(r,a),Ln.applyMatrix4(t.matrixWorld),this.expandByPoint(Ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ba.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ba.copy(i.boundingBox)),ba.applyMatrix4(t.matrixWorld),this.union(ba)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ln),Ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(nr),Sa.subVectors(this.max,nr),gs.subVectors(t.a,nr),xs.subVectors(t.b,nr),_s.subVectors(t.c,nr),Mi.subVectors(xs,gs),bi.subVectors(_s,xs),ki.subVectors(gs,_s);let e=[0,-Mi.z,Mi.y,0,-bi.z,bi.y,0,-ki.z,ki.y,Mi.z,0,-Mi.x,bi.z,0,-bi.x,ki.z,0,-ki.x,-Mi.y,Mi.x,0,-bi.y,bi.x,0,-ki.y,ki.x,0];return!oc(e,gs,xs,_s,Sa)||(e=[1,0,0,0,1,0,0,0,1],!oc(e,gs,xs,_s,Sa))?!1:(Ea.crossVectors(Mi,bi),e=[Ea.x,Ea.y,Ea.z],oc(e,gs,xs,_s,Sa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ei),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ei=[new q,new q,new q,new q,new q,new q,new q,new q],Ln=new q,ba=new Nn,gs=new q,xs=new q,_s=new q,Mi=new q,bi=new q,ki=new q,nr=new q,Sa=new q,Ea=new q,zi=new q;function oc(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){zi.fromArray(n,r);let o=s.x*Math.abs(zi.x)+s.y*Math.abs(zi.y)+s.z*Math.abs(zi.z),l=t.dot(zi),c=e.dot(zi),d=i.dot(zi);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var De=new q,Ta=new pt,hm=0,Tn=class extends Dn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Rd,this.updateRanges=[],this.gpuType=Un,this.version=0,this._normalizationScale=t!==void 0?ah(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ta.fromBufferAttribute(this,e),Ta.applyMatrix3(t),this.setXY(e,Ta.x,Ta.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Dd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Nd(t,this.array)}};var xr=class extends Tn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var _r=class extends Tn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ne=class extends Tn{constructor(t,e,i){super(new Float32Array(t),e,i)}},um=new Nn,ir=new q,lc=new q,Wi=class{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):um.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ir.subVectors(t,this.center);let e=ir.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ir,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(lc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ir.copy(t.center).add(lc)),this.expandByPoint(ir.copy(t.center).sub(lc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},dm=0,Sn=new ve,cc=new Ve,ys=new q,fn=new Nn,sr=new Nn,ke=new q,an=class n extends Dn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=Ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Fp(t)?_r:xr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Xt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Sn.makeRotationFromQuaternion(t),this.applyMatrix4(Sn),this}rotateX(t){return Sn.makeRotationX(t),this.applyMatrix4(Sn),this}rotateY(t){return Sn.makeRotationY(t),this.applyMatrix4(Sn),this}rotateZ(t){return Sn.makeRotationZ(t),this.applyMatrix4(Sn),this}translate(t,e,i){return Sn.makeTranslation(t,e,i),this.applyMatrix4(Sn),this}scale(t,e,i){return Sn.makeScale(t,e,i),this.applyMatrix4(Sn),this}lookAt(t){return cc.lookAt(t),cc.updateMatrix(),this.applyMatrix4(cc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ys).negate(),this.translate(ys.x,ys.y,ys.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ne(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(ke.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(ke),ke.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(ke)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){let i=this.boundingSphere.center;if(fn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];sr.setFromBufferAttribute(o),this.morphTargetsRelative?(ke.addVectors(fn.min,sr.min),fn.expandByPoint(ke),ke.addVectors(fn.max,sr.max),fn.expandByPoint(ke)):(fn.expandByPoint(sr.min),fn.expandByPoint(sr.max))}fn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)ke.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ke));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)ke.fromBufferAttribute(o,c),l&&(ys.fromBufferAttribute(t,c),ke.add(ys)),s=Math.max(s,i.distanceToSquared(ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Tn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let V=0;V<i.count;V++)o[V]=new q,l[V]=new q;let d=new q,p=new q,f=new q,m=new pt,_=new pt,b=new pt,x=new q,g=new q;function M(V,O,z){c[V]=c[O]=c[z]=1,d.fromBufferAttribute(i,V),p.fromBufferAttribute(i,O),f.fromBufferAttribute(i,z),m.fromBufferAttribute(r,V),_.fromBufferAttribute(r,O),b.fromBufferAttribute(r,z),p.sub(d),f.sub(d),_.sub(m),b.sub(m);let Z=1/(_.x*b.y-b.x*_.y);isFinite(Z)&&(x.copy(p).multiplyScalar(b.y).addScaledVector(f,-_.y).multiplyScalar(Z),g.copy(f).multiplyScalar(_.x).addScaledVector(p,-b.x).multiplyScalar(Z),o[V].add(x),o[O].add(x),o[z].add(x),l[V].add(g),l[O].add(g),l[z].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let V=0,O=A.length;V<O;++V){let z=A[V],Z=z.start,Q=z.count;for(let L=Z,Y=Z+Q;L<Y;L+=3)M(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let w=new q,I=new q,C=new q,y=new q;function S(V){C.fromBufferAttribute(s,V),y.copy(C);let O=o[V];w.copy(O),w.sub(C.multiplyScalar(C.dot(O))).normalize(),I.crossVectors(y,O);let Z=I.dot(l[V])<0?-1:1;a.setXYZW(V,w.x,w.y,w.z,Z)}for(let V=0,O=i.count;V<O;++V)c[V]&&S(V);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Tn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);let s=new q,r=new q,a=new q,o=new q,l=new q,c=new q,d=new q,p=new q;if(t)for(let f=0,m=t.count;f<m;f+=3){let _=t.getX(f+0),b=t.getX(f+1),x=t.getX(f+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,b),a.fromBufferAttribute(e,x),d.subVectors(a,r),p.subVectors(s,r),d.cross(p),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,x),o.add(d),l.add(d),c.add(d),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(b,l.x,l.y,l.z),i.setXYZ(x,c.x,c.y,c.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),d.subVectors(a,r),p.subVectors(s,r),d.cross(p),i.setXYZ(f+0,d.x,d.y,d.z),i.setXYZ(f+1,d.x,d.y,d.z),i.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ke.fromBufferAttribute(t,e),ke.normalize(),t.setXYZ(e,ke.x,ke.y,ke.z)}toNonIndexed(){function t(o,l){let c=o.array,d=o.itemSize,p=o.normalized,f=new c.constructor(l.length*d),m=0,_=0;for(let b=0,x=l.length;b<x;b++){o.isInterleavedBufferAttribute?m=l[b]*o.data.stride+o.offset:m=l[b]*d;for(let g=0;g<d;g++)f[_++]=c[m++]}return new Tn(f,d,p)}if(this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let d=0,p=c.length;d<p;d++){let f=c[d],m=t(f,i);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let p=0,f=c.length;p<f;p++){let m=c[p];d.push(m.toJSON(t.data))}d.length>0&&(s[l]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(e))}let r=t.morphAttributes;for(let c in r){let d=[],p=r[c];for(let f=0,m=p.length;f<m;f++)d.push(p[f].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,d=a.length;c<d;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var hc=new q,fm=new q,pm=new Xt,mn=class{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=hc.subVectors(i,e).cross(fm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(hc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||pm.getNormalMatrix(t),s=this.coplanarPoint(hc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},mm=0,li=class extends Dn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=Ki(),this.name="",this.type="Material",this.blending=zs,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oc,this.blendDst=Uc,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=Ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qa,this.stencilZFail=qa,this.stencilZPass=qa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Vt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new mn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new pt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ni=new q,uc=new q,Aa=new q,wa=new q,Ei=class{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ni)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ni.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ni.copy(this.origin).addScaledVector(this.direction,e),ni.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){uc.copy(t).add(e).multiplyScalar(.5),Aa.copy(e).sub(t).normalize(),wa.copy(this.origin).sub(uc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Aa),o=wa.dot(this.direction),l=-wa.dot(Aa),c=wa.lengthSq(),d=Math.abs(1-a*a),p,f,m,_;if(d>0)if(p=a*l-o,f=a*o-l,_=r*d,p>=0)if(f>=-_)if(f<=_){let b=1/d;p*=b,f*=b,m=p*(p+a*f+2*o)+f*(a*p+f+2*l)+c}else f=r,p=Math.max(0,-(a*f+o)),m=-p*p+f*(f+2*l)+c;else f=-r,p=Math.max(0,-(a*f+o)),m=-p*p+f*(f+2*l)+c;else f<=-_?(p=Math.max(0,-(-a*r+o)),f=p>0?-r:Math.min(Math.max(-r,-l),r),m=-p*p+f*(f+2*l)+c):f<=_?(p=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(p=Math.max(0,-(a*r+o)),f=p>0?r:Math.min(Math.max(-r,-l),r),m=-p*p+f*(f+2*l)+c);else f=a>0?-r:r,p=Math.max(0,-(a*f+o)),m=-p*p+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(uc).addScaledVector(Aa,f),m}intersectSphere(t,e){if(t.radius<0)return null;ni.subVectors(t.center,this.origin);let i=ni.dot(this.direction),s=ni.dot(ni)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,d=1/this.direction.y,p=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),d>=0?(r=(t.min.y-f.y)*d,a=(t.max.y-f.y)*d):(r=(t.max.y-f.y)*d,a=(t.min.y-f.y)*d),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(t.min.z-f.z)*p,l=(t.max.z-f.z)*p):(o=(t.max.z-f.z)*p,l=(t.min.z-f.z)*p),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ni)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,p=t.x-a.x,f=t.y-a.y,m=t.z-a.z,_=e.x-a.x,b=e.y-a.y,x=e.z-a.z,g=i.x-a.x,M=i.y-a.y,A=i.z-a.z,w=Math.abs(l),I=Math.abs(c),C=Math.abs(d),y,S,V,O,z,Z,Q,L,Y,H,$,lt;if(w>=I&&w>=C?(V=l,Z=p,Y=_,lt=g,l>=0?(y=c,S=d,O=f,z=m,Q=b,L=x,H=M,$=A):(y=d,S=c,O=m,z=f,Q=x,L=b,H=A,$=M)):I>=C?(V=c,Z=f,Y=b,lt=M,c>=0?(y=d,S=l,O=m,z=p,Q=x,L=_,H=A,$=g):(y=l,S=d,O=p,z=m,Q=_,L=x,H=g,$=A)):(V=d,Z=m,Y=x,lt=A,d>=0?(y=l,S=c,O=p,z=f,Q=_,L=b,H=g,$=M):(y=c,S=l,O=f,z=p,Q=b,L=_,H=M,$=g)),V===0)return null;let J=y/V,nt=S/V,at=1/V,Et=O-J*Z,Ct=z-nt*Z,j=Q-J*Y,ut=L-nt*Y,mt=H-J*lt,Lt=$-nt*lt,yt=mt*ut-Lt*j,Ut=Et*Lt-Ct*mt,ge=j*Ct-ut*Et;if(s){if(yt<0||Ut<0||ge<0)return null}else if((yt<0||Ut<0||ge<0)&&(yt>0||Ut>0||ge>0))return null;let Gt=yt+Ut+ge;if(Gt===0)return null;let Ht=at*(yt*Z+Ut*Y+ge*lt);return(Gt>0?Ht<0:Ht>0)?null:this.at(Ht/Gt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oo=class extends li{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=Fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},wu=new ve,Gi=new Ei,Ra=new Wi,Ru=new q,Ca=new q,Pa=new q,Ia=new q,dc=new q,La=new q,Cu=new q,Da=new q,An=class extends Ve{constructor(t=new an,e=new oo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){La.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let d=o[l],p=r[l];d!==0&&(dc.fromBufferAttribute(p,t),a?La.addScaledVector(dc,d):La.addScaledVector(dc.sub(e),d))}e.add(La)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ra.copy(i.boundingSphere),Ra.applyMatrix4(r),Gi.copy(t.ray).recast(t.near),!(Ra.containsPoint(Gi.origin)===!1&&(Gi.intersectSphere(Ra,Ru)===null||Gi.origin.distanceToSquared(Ru)>(t.far-t.near)**2))&&(wu.copy(r).invert(),Gi.copy(t.ray).applyMatrix4(wu),!(i.boundingBox!==null&&Gi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Gi)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,p=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,b=f.length;_<b;_++){let x=f[_],g=a[x.materialIndex],M=Math.max(x.start,m.start),A=Math.min(o.count,Math.min(x.start+x.count,m.start+m.count));for(let w=M,I=A;w<I;w+=3){let C=o.getX(w),y=o.getX(w+1),S=o.getX(w+2);s=Na(this,g,t,i,c,d,p,C,y,S),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let _=Math.max(0,m.start),b=Math.min(o.count,m.start+m.count);for(let x=_,g=b;x<g;x+=3){let M=o.getX(x),A=o.getX(x+1),w=o.getX(x+2);s=Na(this,a,t,i,c,d,p,M,A,w),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,b=f.length;_<b;_++){let x=f[_],g=a[x.materialIndex],M=Math.max(x.start,m.start),A=Math.min(l.count,Math.min(x.start+x.count,m.start+m.count));for(let w=M,I=A;w<I;w+=3){let C=w,y=w+1,S=w+2;s=Na(this,g,t,i,c,d,p,C,y,S),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let _=Math.max(0,m.start),b=Math.min(l.count,m.start+m.count);for(let x=_,g=b;x<g;x+=3){let M=x,A=x+1,w=x+2;s=Na(this,a,t,i,c,d,p,M,A,w),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function gm(n,t,e,i,s,r,a,o){let l;if(t.side===tn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Li,o),l===null)return null;Da.copy(o),Da.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Da);return c<e.near||c>e.far?null:{distance:c,point:Da.clone(),object:n}}function Na(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,Ca),n.getVertexPosition(l,Pa),n.getVertexPosition(c,Ia);let d=gm(n,t,e,i,Ca,Pa,Ia,Cu);if(d){let p=new q;ii.getBarycoord(Cu,Ca,Pa,Ia,p),s&&(d.uv=ii.getInterpolatedAttribute(s,o,l,c,p,new pt)),r&&(d.uv1=ii.getInterpolatedAttribute(r,o,l,c,p,new pt)),a&&(d.normal=ii.getInterpolatedAttribute(a,o,l,c,p,new q),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new q,materialIndex:0};ii.getNormal(Ca,Pa,Ia,f.normal),d.face=f,d.barycoord=p}return d}var lo=class extends rn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=ze,d=ze,p,f){super(null,a,o,l,c,d,s,r,p,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vi=new Wi,xm=new pt(.5,.5),Oa=new q,Ti=class{constructor(t=new mn,e=new mn,i=new mn,s=new mn,r=new mn,a=new mn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=En,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],d=r[4],p=r[5],f=r[6],m=r[7],_=r[8],b=r[9],x=r[10],g=r[11],M=r[12],A=r[13],w=r[14],I=r[15];if(s[0].setComponents(c-a,m-d,g-_,I-M).normalize(),s[1].setComponents(c+a,m+d,g+_,I+M).normalize(),s[2].setComponents(c+o,m+p,g+b,I+A).normalize(),s[3].setComponents(c-o,m-p,g-b,I-A).normalize(),i)s[4].setComponents(l,f,x,w).normalize(),s[5].setComponents(c-l,m-f,g-x,I-w).normalize();else if(s[4].setComponents(c-l,m-f,g-x,I-w).normalize(),e===En)s[5].setComponents(c+l,m+f,g+x,I+w).normalize();else if(e===As)s[5].setComponents(l,f,x,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vi)}intersectsSprite(t){Vi.center.set(0,0,0);let e=xm.distanceTo(t.center);return Vi.radius=.7071067811865476+e,Vi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Oa.x=s.normal.x>0?t.max.x:t.min.x,Oa.y=s.normal.y>0?t.max.y:t.min.y,Oa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Oa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Pu=new ve,co=class n{constructor(){this.coordinateSystem=En,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Pu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ti),i[s].setFromProjectionMatrix(Pu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ti),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var $i=class extends li{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Jt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ho=new q,uo=new q,Iu=new ve,rr=new Ei,Ua=new Wi,fc=new q,Lu=new q,fo=class extends Ve{constructor(t=new an,e=new $i){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)ho.fromBufferAttribute(e,s-1),uo.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=ho.distanceTo(uo);t.setAttribute("lineDistance",new Ne(i,1))}else Vt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ua.copy(i.boundingSphere),Ua.applyMatrix4(s),Ua.radius+=r,t.ray.intersectsSphere(Ua)===!1)return;Iu.copy(s).invert(),rr.copy(t.ray).applyMatrix4(Iu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,d=i.index,f=i.attributes.position;if(d!==null){let m=Math.max(0,a.start),_=Math.min(d.count,a.start+a.count);for(let b=m,x=_-1;b<x;b+=c){let g=d.getX(b),M=d.getX(b+1),A=Fa(this,t,rr,l,g,M,b);A&&e.push(A)}if(this.isLineLoop){let b=d.getX(_-1),x=d.getX(m),g=Fa(this,t,rr,l,b,x,_-1);g&&e.push(g)}}else{let m=Math.max(0,a.start),_=Math.min(f.count,a.start+a.count);for(let b=m,x=_-1;b<x;b+=c){let g=Fa(this,t,rr,l,b,b+1,b);g&&e.push(g)}if(this.isLineLoop){let b=Fa(this,t,rr,l,_-1,m,_-1);b&&e.push(b)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Fa(n,t,e,i,s,r,a){let o=n.geometry.attributes.position;if(ho.fromBufferAttribute(o,s),uo.fromBufferAttribute(o,r),e.distanceSqToSegment(ho,uo,fc,Lu)>i)return;fc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(fc);if(!(c<t.near||c>t.far))return{distance:c,point:Lu.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Du=new q,Nu=new q,Ls=class extends fo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Du.fromBufferAttribute(e,s),Nu.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Du.distanceTo(Nu);t.setAttribute("lineDistance",new Ne(i,1))}else Vt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var yr=class extends rn{constructor(t=[],e=Zi,i,s,r,a,o,l,c,d){super(t,e,i,s,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var ci=class extends rn{constructor(t,e,i=On,s,r,a,o=ze,l=ze,c,d=ai,p=1){if(d!==ai&&d!==di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:p};super(f,s,r,a,o,l,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Cs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},vr=class extends ci{constructor(t,e=On,i=Zi,s,r,a=ze,o=ze,l,c=ai){let d={width:t,height:t,depth:1},p=[d,d,d,d,d,d];super(t,t,e,i,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Mr=class extends rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},hi=class n extends an{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],d=[],p=[],f=0,m=0;_("z","y","x",-1,-1,i,e,t,a,r,0),_("z","y","x",1,-1,i,e,-t,a,r,1),_("x","z","y",1,1,t,i,e,s,a,2),_("x","z","y",1,-1,t,i,-e,s,a,3),_("x","y","z",1,-1,t,e,i,s,r,4),_("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(d,3)),this.setAttribute("uv",new Ne(p,2));function _(b,x,g,M,A,w,I,C,y,S,V){let O=w/y,z=I/S,Z=w/2,Q=I/2,L=C/2,Y=y+1,H=S+1,$=0,lt=0,J=new q;for(let nt=0;nt<H;nt++){let at=nt*z-Q;for(let Et=0;Et<Y;Et++){let Ct=Et*O-Z;J[b]=Ct*M,J[x]=at*A,J[g]=L,c.push(J.x,J.y,J.z),J[b]=0,J[x]=0,J[g]=C>0?1:-1,d.push(J.x,J.y,J.z),p.push(Et/y),p.push(1-nt/S),$+=1}}for(let nt=0;nt<S;nt++)for(let at=0;at<y;at++){let Et=f+at+Y*nt,Ct=f+at+Y*(nt+1),j=f+(at+1)+Y*(nt+1),ut=f+(at+1)+Y*nt;l.push(Et,Ct,ut),l.push(Ct,j,ut),lt+=6}o.addGroup(m,lt,V),m+=lt,f+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ba=new q,ka=new q,pc=new q,za=new ii,br=class extends an{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Ss*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],d=["a","b","c"],p=new Array(3),f=new Map,m=[];for(let _=0;_<l;_+=3){a?(c[0]=a.getX(_),c[1]=a.getX(_+1),c[2]=a.getX(_+2)):(c[0]=_,c[1]=_+1,c[2]=_+2);let{a:b,b:x,c:g}=za;if(b.fromBufferAttribute(o,c[0]),x.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),za.getNormal(pc),p[0]=`${Math.round(b.x*s)},${Math.round(b.y*s)},${Math.round(b.z*s)}`,p[1]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,p[2]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,!(p[0]===p[1]||p[1]===p[2]||p[2]===p[0]))for(let M=0;M<3;M++){let A=(M+1)%3,w=p[M],I=p[A],C=za[d[M]],y=za[d[A]],S=`${w}_${I}`,V=`${I}_${w}`,O=f.get(V);O?(pc.dot(O.normal)<=r&&(m.push(C.x,C.y,C.z),m.push(y.x,y.y,y.z)),f.set(V,null)):f.has(S)||f.set(S,{index0:c[M],index1:c[A],normal:pc.clone()})}}for(let _ of f.values())if(_){let{index0:b,index1:x}=_;Ba.fromBufferAttribute(o,b),ka.fromBufferAttribute(o,x),m.push(Ba.x,Ba.y,Ba.z),m.push(ka.x,ka.y,ka.z)}this.setAttribute("position",new Ne(m,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},_n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Vt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let d=i[s],f=i[s+1]-d,m=(a-d)/f;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new pt:new q);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new q,s=[],r=[],a=[],o=new q,l=new ve;for(let m=0;m<=t;m++){let _=m/t;s[m]=this.getTangentAt(_,new q)}r[0]=new q,a[0]=new q;let c=Number.MAX_VALUE,d=Math.abs(s[0].x),p=Math.abs(s[0].y),f=Math.abs(s[0].z);d<=c&&(c=d,i.set(1,0,0)),p<=c&&(c=p,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(Zt(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,_))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(Zt(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],m*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ds=class extends _n{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new pt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let d=Math.cos(this.aRotation),p=Math.sin(this.aRotation),f=l-this.aX,m=c-this.aY;l=f*d-m*p+this.aX,c=f*p+m*d+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},po=class extends Ds{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function lh(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,d,p){let f=(a-r)/c-(o-r)/(c+d)+(o-a)/d,m=(o-a)/d-(l-a)/(d+p)+(l-o)/p;f*=d,m*=d,s(a,o,f,m)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Ou=new q,Uu=new q,mc=new lh,gc=new lh,xc=new lh,mo=class extends _n{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new q){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,d;this.closed||o>0?c=s[(o-1)%r]:(Uu.subVectors(s[0],s[1]).add(s[0]),c=Uu);let p=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?d=s[(o+2)%r]:(Ou.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=Ou),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(p),m),b=Math.pow(p.distanceToSquared(f),m),x=Math.pow(f.distanceToSquared(d),m);b<1e-4&&(b=1),_<1e-4&&(_=b),x<1e-4&&(x=b),mc.initNonuniformCatmullRom(c.x,p.x,f.x,d.x,_,b,x),gc.initNonuniformCatmullRom(c.y,p.y,f.y,d.y,_,b,x),xc.initNonuniformCatmullRom(c.z,p.z,f.z,d.z,_,b,x)}else this.curveType==="catmullrom"&&(mc.initCatmullRom(c.x,p.x,f.x,d.x,this.tension),gc.initCatmullRom(c.y,p.y,f.y,d.y,this.tension),xc.initCatmullRom(c.z,p.z,f.z,d.z,this.tension));return i.set(mc.calc(l),gc.calc(l),xc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new q().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Fu(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function _m(n,t){let e=1-n;return e*e*t}function ym(n,t){return 2*(1-n)*n*t}function vm(n,t){return n*n*t}function cr(n,t,e,i){return _m(n,t)+ym(n,e)+vm(n,i)}function Mm(n,t){let e=1-n;return e*e*e*t}function bm(n,t){let e=1-n;return 3*e*e*n*t}function Sm(n,t){return 3*(1-n)*n*n*t}function Em(n,t){return n*n*n*t}function hr(n,t,e,i,s){return Mm(n,t)+bm(n,e)+Sm(n,i)+Em(n,s)}var Sr=class extends _n{constructor(t=new pt,e=new pt,i=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new pt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(hr(t,s.x,r.x,a.x,o.x),hr(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},go=class extends _n{constructor(t=new q,e=new q,i=new q,s=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new q){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(hr(t,s.x,r.x,a.x,o.x),hr(t,s.y,r.y,a.y,o.y),hr(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Er=class extends _n{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xo=class extends _n{constructor(t=new q,e=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new q){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Tr=class extends _n{constructor(t=new pt,e=new pt,i=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new pt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(cr(t,s.x,r.x,a.x),cr(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_o=class extends _n{constructor(t=new q,e=new q,i=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new q){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(cr(t,s.x,r.x,a.x),cr(t,s.y,r.y,a.y),cr(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ar=class extends _n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],d=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return i.set(Fu(o,l.x,c.x,d.x,p.x),Fu(o,l.y,c.y,d.y,p.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new pt().fromArray(s))}return this}},Sc=Object.freeze({__proto__:null,ArcCurve:po,CatmullRomCurve3:mo,CubicBezierCurve:Sr,CubicBezierCurve3:go,EllipseCurve:Ds,LineCurve:Er,LineCurve3:xo,QuadraticBezierCurve:Tr,QuadraticBezierCurve3:_o,SplineCurve:Ar}),yo=class extends _n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let d=l[c];i&&i.equals(d)||(e.push(d),i=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Sc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ai=class extends yo{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Er(this.currentPoint.clone(),new pt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Tr(this.currentPoint.clone(),new pt(t,e),new pt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new Sr(this.currentPoint.clone(),new pt(t,e),new pt(i,s),new pt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Ar(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+c,e+d,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new Ds(t,e,i,s,r,a,o,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Xi=class extends Ai{constructor(t){super(t),this.uuid=Ki(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Ai().fromJSON(s))}return this}};function Tm(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Ud(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Pm(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let d=o,p=l;for(let f=e;f<s;f+=e){let m=n[f],_=n[f+1];m<o&&(o=m),_<l&&(l=_),m>d&&(d=m),_>p&&(p=_)}c=Math.max(d-o,p-l),c=c!==0?32767/c:0}return wr(r,a,e,o,l,c,0),a}function Ud(n,t,e,i,s){let r;if(s===Gm(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=Bu(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Bu(a/i|0,n[a],n[a+1],r);return r&&Ns(r,r.next)&&(Cr(r),r=r.next),r}function qi(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ns(e,e.next)||Ce(e.prev,e,e.next)===0)){if(Cr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function wr(n,t,e,i,s,r,a){if(!n)return;!a&&r&&Om(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?wm(n,i,s,r):Am(n)){t.push(l.i,n.i,c.i),Cr(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Rm(qi(n),t),wr(n,t,e,i,s,r,2)):a===2&&Cm(n,t,e,i,s,r):wr(qi(n),t,e,i,s,r,1);break}}}function Am(n){let t=n.prev,e=n,i=n.next;if(Ce(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,d=Math.min(s,r,a),p=Math.min(o,l,c),f=Math.max(s,r,a),m=Math.max(o,l,c),_=i.next;for(;_!==t;){if(_.x>=d&&_.x<=f&&_.y>=p&&_.y<=m&&ar(s,o,r,l,a,c,_.x,_.y)&&Ce(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function wm(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Ce(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,d=s.y,p=r.y,f=a.y,m=Math.min(o,l,c),_=Math.min(d,p,f),b=Math.max(o,l,c),x=Math.max(d,p,f),g=Ec(m,_,t,e,i),M=Ec(b,x,t,e,i),A=n.prevZ,w=n.nextZ;for(;A&&A.z>=g&&w&&w.z<=M;){if(A.x>=m&&A.x<=b&&A.y>=_&&A.y<=x&&A!==s&&A!==a&&ar(o,d,l,p,c,f,A.x,A.y)&&Ce(A.prev,A,A.next)>=0||(A=A.prevZ,w.x>=m&&w.x<=b&&w.y>=_&&w.y<=x&&w!==s&&w!==a&&ar(o,d,l,p,c,f,w.x,w.y)&&Ce(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;A&&A.z>=g;){if(A.x>=m&&A.x<=b&&A.y>=_&&A.y<=x&&A!==s&&A!==a&&ar(o,d,l,p,c,f,A.x,A.y)&&Ce(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;w&&w.z<=M;){if(w.x>=m&&w.x<=b&&w.y>=_&&w.y<=x&&w!==s&&w!==a&&ar(o,d,l,p,c,f,w.x,w.y)&&Ce(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function Rm(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Ns(i,s)&&Bd(i,e,e.next,s)&&Rr(i,s)&&Rr(s,i)&&(t.push(i.i,e.i,s.i),Cr(e),Cr(e.next),e=n=s),e=e.next}while(e!==n);return qi(e)}function Cm(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Bm(a,o)){let l=kd(a,o);a=qi(a,a.next),l=qi(l,l.next),wr(a,t,e,i,s,r,0),wr(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Pm(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=Ud(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Fm(c))}s.sort(Im);for(let r=0;r<s.length;r++)e=Lm(s[r],e);return e}function Im(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Lm(n,t){let e=Dm(n,t);if(!e)return t;let i=kd(e,n);return qi(i,i.next),qi(e,e.next)}function Dm(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(Ns(n,e))return e;do{if(Ns(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let p=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=i&&p>r&&(r=p,a=e.x<e.next.x?e:e.next,p===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,d=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Fd(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let p=Math.abs(s-e.y)/(i-e.x);Rr(e,n)&&(p<d||p===d&&(e.x>a.x||e.x===a.x&&Nm(a,e)))&&(a=e,d=p)}e=e.next}while(e!==o);return a}function Nm(n,t){return Ce(n.prev,n,t.prev)<0&&Ce(t.next,n,n.next)<0}function Om(n,t,e,i){let s=n;do s.z===0&&(s.z=Ec(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Um(s)}function Um(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function Ec(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Fm(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Fd(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function ar(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&Fd(n,t,e,i,s,r,a,o)}function Bm(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!km(n,t)&&(Rr(n,t)&&Rr(t,n)&&zm(n,t)&&(Ce(n.prev,n,t.prev)||Ce(n,t.prev,t))||Ns(n,t)&&Ce(n.prev,n,n.next)>0&&Ce(t.prev,t,t.next)>0)}function Ce(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ns(n,t){return n.x===t.x&&n.y===t.y}function Bd(n,t,e,i){let s=Va(Ce(n,t,e)),r=Va(Ce(n,t,i)),a=Va(Ce(e,i,n)),o=Va(Ce(e,i,t));return!!(s!==r&&a!==o||s===0&&Ga(n,e,t)||r===0&&Ga(n,i,t)||a===0&&Ga(e,n,i)||o===0&&Ga(e,t,i))}function Ga(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Va(n){return n>0?1:n<0?-1:0}function km(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Bd(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Rr(n,t){return Ce(n.prev,n,n.next)<0?Ce(n,t,n.next)>=0&&Ce(n,n.prev,t)>=0:Ce(n,t,n.prev)<0||Ce(n,n.next,t)<0}function zm(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function kd(n,t){let e=Tc(n.i,n.x,n.y),i=Tc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Bu(n,t,e,i){let s=Tc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Cr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Tc(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Gm(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Ac=class{static triangulate(t,e,i=2){return Tm(t,e,i)}},Hi=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];ku(t),zu(i,t);let a=t.length;e.forEach(ku);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,zu(i,e[l]);let o=Ac.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function ku(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function zu(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Os=class n extends an{constructor(t=new Xi([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Ne(s,3)),this.setAttribute("uv",new Ne(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,p=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:m-.1,b=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Vm,A,w=!1,I,C,y,S;if(g){A=g.getSpacedPoints(d),w=!0,f=!1;let ct=g.isCatmullRomCurve3?g.closed:!1;I=g.computeFrenetFrames(d,ct),C=new q,y=new q,S=new q}f||(x=0,m=0,_=0,b=0);let V=o.extractPoints(c),O=V.shape,z=V.holes;if(!Hi.isClockWise(O)){O=O.reverse();for(let ct=0,xt=z.length;ct<xt;ct++){let _t=z[ct];Hi.isClockWise(_t)&&(z[ct]=_t.reverse())}}function Q(ct){let _t=10000000000000001e-36,Rt=ct[0];for(let vt=1;vt<=ct.length;vt++){let $t=vt%ct.length,Ft=ct[$t],te=Ft.x-Rt.x,ee=Ft.y-Rt.y,he=te*te+ee*ee,X=Math.max(Math.abs(Ft.x),Math.abs(Ft.y),Math.abs(Rt.x),Math.abs(Rt.y)),fe=_t*X*X;if(he<=fe){ct.splice($t,1),vt--;continue}Rt=Ft}}Q(O),z.forEach(Q);let L=z.length,Y=O;for(let ct=0;ct<L;ct++){let xt=z[ct];O=O.concat(xt)}function H(ct,xt,_t){return xt||Wt("ExtrudeGeometry: vec does not exist"),ct.clone().addScaledVector(xt,_t)}let $=O.length;function lt(ct,xt,_t){let Rt,vt,$t,Ft=ct.x-xt.x,te=ct.y-xt.y,ee=_t.x-ct.x,he=_t.y-ct.y,X=Ft*Ft+te*te,fe=Ft*he-te*ee;if(Math.abs(fe)>Number.EPSILON){let ne=Math.sqrt(X),_e=Math.sqrt(ee*ee+he*he),Mt=xt.x-te/ne,we=xt.y+Ft/ne,zt=_t.x-he/_e,B=_t.y+ee/_e,u=((zt-Mt)*he-(B-we)*ee)/(Ft*he-te*ee);Rt=Mt+Ft*u-ct.x,vt=we+te*u-ct.y;let h=Rt*Rt+vt*vt;if(h<=2)return new pt(Rt,vt);$t=Math.sqrt(h/2)}else{let ne=!1;Ft>Number.EPSILON?ee>Number.EPSILON&&(ne=!0):Ft<-Number.EPSILON?ee<-Number.EPSILON&&(ne=!0):Math.sign(te)===Math.sign(he)&&(ne=!0),ne?(Rt=-te,vt=Ft,$t=Math.sqrt(X)):(Rt=Ft,vt=te,$t=Math.sqrt(X/2))}return new pt(Rt/$t,vt/$t)}let J=[];for(let ct=0,xt=Y.length,_t=xt-1,Rt=ct+1;ct<xt;ct++,_t++,Rt++)_t===xt&&(_t=0),Rt===xt&&(Rt=0),J[ct]=lt(Y[ct],Y[_t],Y[Rt]);let nt=[],at,Et=J.concat();for(let ct=0,xt=L;ct<xt;ct++){let _t=z[ct];at=[];for(let Rt=0,vt=_t.length,$t=vt-1,Ft=Rt+1;Rt<vt;Rt++,$t++,Ft++)$t===vt&&($t=0),Ft===vt&&(Ft=0),at[Rt]=lt(_t[Rt],_t[$t],_t[Ft]);nt.push(at),Et=Et.concat(at)}let Ct;if(x===0)Ct=Hi.triangulateShape(Y,z);else{let ct=[],xt=[];for(let _t=0;_t<x;_t++){let Rt=_t/x,vt=m*Math.cos(Rt*Math.PI/2),$t=_*Math.sin(Rt*Math.PI/2)+b;for(let Ft=0,te=Y.length;Ft<te;Ft++){let ee=H(Y[Ft],J[Ft],$t);Ut(ee.x,ee.y,-vt),Rt===0&&ct.push(ee)}for(let Ft=0,te=L;Ft<te;Ft++){let ee=z[Ft];at=nt[Ft];let he=[];for(let X=0,fe=ee.length;X<fe;X++){let ne=H(ee[X],at[X],$t);Ut(ne.x,ne.y,-vt),Rt===0&&he.push(ne)}Rt===0&&xt.push(he)}}Ct=Hi.triangulateShape(ct,xt)}let j=Ct.length,ut=_+b;for(let ct=0;ct<$;ct++){let xt=f?H(O[ct],Et[ct],ut):O[ct];w?(y.copy(I.normals[0]).multiplyScalar(xt.x),C.copy(I.binormals[0]).multiplyScalar(xt.y),S.copy(A[0]).add(y).add(C),Ut(S.x,S.y,S.z)):Ut(xt.x,xt.y,0)}for(let ct=1;ct<=d;ct++)for(let xt=0;xt<$;xt++){let _t=f?H(O[xt],Et[xt],ut):O[xt];w?(y.copy(I.normals[ct]).multiplyScalar(_t.x),C.copy(I.binormals[ct]).multiplyScalar(_t.y),S.copy(A[ct]).add(y).add(C),Ut(S.x,S.y,S.z)):Ut(_t.x,_t.y,p/d*ct)}for(let ct=x-1;ct>=0;ct--){let xt=ct/x,_t=m*Math.cos(xt*Math.PI/2),Rt=_*Math.sin(xt*Math.PI/2)+b;for(let vt=0,$t=Y.length;vt<$t;vt++){let Ft=H(Y[vt],J[vt],Rt);Ut(Ft.x,Ft.y,p+_t)}for(let vt=0,$t=z.length;vt<$t;vt++){let Ft=z[vt];at=nt[vt];for(let te=0,ee=Ft.length;te<ee;te++){let he=H(Ft[te],at[te],Rt);w?Ut(he.x,he.y+A[d-1].y,A[d-1].x+_t):Ut(he.x,he.y,p+_t)}}}mt(),Lt();function mt(){let ct=s.length/3;if(f){let xt=0,_t=$*xt;for(let Rt=0;Rt<j;Rt++){let vt=Ct[Rt];ge(vt[2]+_t,vt[1]+_t,vt[0]+_t)}xt=d+x*2,_t=$*xt;for(let Rt=0;Rt<j;Rt++){let vt=Ct[Rt];ge(vt[0]+_t,vt[1]+_t,vt[2]+_t)}}else{for(let xt=0;xt<j;xt++){let _t=Ct[xt];ge(_t[2],_t[1],_t[0])}for(let xt=0;xt<j;xt++){let _t=Ct[xt];ge(_t[0]+$*d,_t[1]+$*d,_t[2]+$*d)}}i.addGroup(ct,s.length/3-ct,0)}function Lt(){let ct=s.length/3,xt=0;yt(Y,xt),xt+=Y.length;for(let _t=0,Rt=z.length;_t<Rt;_t++){let vt=z[_t];yt(vt,xt),xt+=vt.length}i.addGroup(ct,s.length/3-ct,1)}function yt(ct,xt){let _t=ct.length;for(;--_t>=0;){let Rt=_t,vt=_t-1;vt<0&&(vt=ct.length-1);for(let $t=0,Ft=d+x*2;$t<Ft;$t++){let te=$*$t,ee=$*($t+1),he=xt+Rt+te,X=xt+vt+te,fe=xt+vt+ee,ne=xt+Rt+ee;Gt(he,X,fe,ne)}}}function Ut(ct,xt,_t){l.push(ct),l.push(xt),l.push(_t)}function ge(ct,xt,_t){Ht(ct),Ht(xt),Ht(_t);let Rt=s.length/3,vt=M.generateTopUV(i,s,Rt-3,Rt-2,Rt-1);Qt(vt[0]),Qt(vt[1]),Qt(vt[2])}function Gt(ct,xt,_t,Rt){Ht(ct),Ht(xt),Ht(Rt),Ht(xt),Ht(_t),Ht(Rt);let vt=s.length/3,$t=M.generateSideWallUV(i,s,vt-6,vt-3,vt-2,vt-1);Qt($t[0]),Qt($t[1]),Qt($t[3]),Qt($t[1]),Qt($t[2]),Qt($t[3])}function Ht(ct){s.push(l[ct*3+0]),s.push(l[ct*3+1]),s.push(l[ct*3+2])}function Qt(ct){r.push(ct.x),r.push(ct.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Hm(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Sc[s.type]().fromJSON(s)),new n(i,t.options)}},Vm={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],d=t[s*3+1];return[new pt(r,a),new pt(o,l),new pt(c,d)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],d=t[i*3+1],p=t[i*3+2],f=t[s*3],m=t[s*3+1],_=t[s*3+2],b=t[r*3],x=t[r*3+1],g=t[r*3+2];return Math.abs(o-d)<Math.abs(a-c)?[new pt(a,1-l),new pt(c,1-p),new pt(f,1-_),new pt(b,1-g)]:[new pt(o,1-l),new pt(d,1-p),new pt(m,1-_),new pt(x,1-g)]}};function Hm(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Pr=class n extends an{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,d=l+1,p=t/o,f=e/l,m=[],_=[],b=[],x=[];for(let g=0;g<d;g++){let M=g*f-a;for(let A=0;A<c;A++){let w=A*p-r;_.push(w,-M,0),b.push(0,0,1),x.push(A/o),x.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<o;M++){let A=M+c*g,w=M+c*(g+1),I=M+1+c*(g+1),C=M+1+c*g;m.push(A,w,C),m.push(w,I,C)}this.setIndex(m),this.setAttribute("position",new Ne(_,3)),this.setAttribute("normal",new Ne(b,3)),this.setAttribute("uv",new Ne(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};function Qi(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Gu(s))s.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Gu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function qe(n){let t={};for(let e=0;e<n.length;e++){let i=Qi(n[e]);for(let s in i)t[s]=i[s]}return t}function Gu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Wm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function ch(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var zd={clone:Qi,merge:qe},$m=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$n=class extends li{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$m,this.fragmentShader=Xm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qi(t.uniforms),this.uniformsGroups=Wm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Jt().setHex(s.value);break;case"v2":this.uniforms[i].value=new pt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new q().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Te().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Xt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ve().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},vo=class extends $n{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ir=class extends li{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ml,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Mo=class extends li{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},bo=class extends li{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function vs(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Ha(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var wi=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},So=class extends wi{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vc,endingEnd:vc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Mc:r=t,o=2*e-i;break;case bc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Mc:a=t,l=2*i-e;break;case bc:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,d=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,m=this._weightNext,_=(i-e)/(s-e),b=_*_,x=b*_,g=-f*x+2*f*b-f*_,M=(1+f)*x+(-1.5-2*f)*b+(-.5+f)*_+1,A=(-1-m)*x+(1.5+m)*b+.5*_,w=m*x-m*b;for(let I=0;I!==o;++I)r[I]=g*a[d+I]+M*a[c+I]+A*a[l+I]+w*a[p+I];return r}},Eo=class extends wi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=(i-e)/(s-e),p=1-d;for(let f=0;f!==o;++f)r[f]=a[c+f]*p+a[l+f]*d;return r}},To=class extends wi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ao=class extends wi{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=this.inTangents,p=this.outTangents;if(!d||!p){let _=(i-e)/(s-e),b=1-_;for(let x=0;x!==o;++x)r[x]=a[c+x]*b+a[l+x]*_;return r}let f=o*2,m=t-1;for(let _=0;_!==o;++_){let b=a[c+_],x=a[l+_],g=m*f+_*2,M=p[g],A=p[g+1],w=t*f+_*2,I=d[w],C=d[w+1],y=Ym(i,e,M,I,s);r[_]=Gd(y,b,A,C,x)}return r}};function Gd(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function qm(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Ym(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Gd(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=qm(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var yn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=vs(e,this.TimeBufferType),this.values=vs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:vs(t.times,Array),values:vs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Ha(t.settings)&&(i.settings={inTangents:vs(t.settings.inTangents,Array),outTangents:vs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new To(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Eo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new So(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ao(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ur:e=this.InterpolantFactoryMethodDiscrete;break;case io:e=this.InterpolantFactoryMethodLinear;break;case Xa:e=this.InterpolantFactoryMethodSmooth;break;case yc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Vt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ur;case this.InterpolantFactoryMethodLinear:return io;case this.InterpolantFactoryMethodSmooth:return Xa;case this.InterpolantFactoryMethodBezier:return yc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Ha(this.settings)&&(Vu(this.settings.inTangents,t),Vu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Ha(this.settings)&&(Hu(this.settings.inTangents,t),Hu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Wt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Wt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Wt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Wt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Bp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Wt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Xa,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],d=t[o+1];if(c!==d&&(o!==1||c!==t[0]))if(s)l=!0;else{let p=o*i,f=p-i,m=p+i;for(let _=0;_!==i;++_){let b=e[p+_];if(b!==e[f+_]||b!==e[m+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let p=o*i,f=a*i;for(let m=0;m!==i;++m)e[f+m]=e[p+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ha(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Vu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Hu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}yn.prototype.ValueTypeName="";yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=io;var Ri=class extends yn{constructor(t,e,i){super(t,e,i)}};Ri.prototype.ValueTypeName="bool";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=ur;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var wo=class extends yn{constructor(t,e,i,s){super(t,e,i,s)}};wo.prototype.ValueTypeName="color";var Ro=class extends yn{constructor(t,e,i,s){super(t,e,i,s)}};Ro.prototype.ValueTypeName="number";var Co=class extends wi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let d=c+o;c!==d;c+=4)gn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Lr=class extends yn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Co(this.times,this.values,this.getValueSize(),t)}};Lr.prototype.ValueTypeName="quaternion";Lr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ci=class extends yn{constructor(t,e,i){super(t,e,i)}};Ci.prototype.ValueTypeName="string";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=ur;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Po=class extends yn{constructor(t,e,i,s){super(t,e,i,s)}};Po.prototype.ValueTypeName="vector";var Io=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,p){return c.push(d,p),this},this.removeHandler=function(d){let p=c.indexOf(d);return p!==-1&&c.splice(p,2),this},this.getHandler=function(d){for(let p=0,f=c.length;p<f;p+=2){let m=c[p],_=c[p+1];if(m.global&&(m.lastIndex=0),m.test(d))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Vd=new Io,Lo=class{constructor(t){this.manager=t!==void 0?t:Vd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Lo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Dr=class extends Ve{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Nr=class extends Dr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},_c=new ve,Wu=new q,$u=new q,Do=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.mapType=on,this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ti,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Wu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wu),$u.setFromMatrixPosition(t.target.matrixWorld),e.lookAt($u),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){_c.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(_c,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===As||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(_c)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Wa=new q,$a=new gn,Hn=new q,Or=class extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=En,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Wa,$a,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wa,$a,Hn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Wa,$a,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wa,$a,Hn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Si=new q,Xu=new pt,qu=new pt,Ke=class extends Or{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Rs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ss*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Rs*2*Math.atan(Math.tan(Ss*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Si.x,Si.y).multiplyScalar(-t/Si.z),Si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Si.x,Si.y).multiplyScalar(-t/Si.z)}getViewSize(t,e){return this.getViewBounds(t,Xu,qu),e.subVectors(qu,Xu)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ss*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ur=class extends Or{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},wc=class extends Do{constructor(){super(new Ur(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Us=class extends Dr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.shadow=new wc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ms=-90,bs=1,Fs=class extends Ve{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ke(Ms,bs,t,e);s.layers=this.layers,this.add(s);let r=new Ke(Ms,bs,t,e);r.layers=this.layers,this.add(r);let a=new Ke(Ms,bs,t,e);a.layers=this.layers,this.add(a);let o=new Ke(Ms,bs,t,e);o.layers=this.layers,this.add(o);let l=new Ke(Ms,bs,t,e);l.layers=this.layers,this.add(l);let c=new Ke(Ms,bs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===En)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===As)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,d]=this.children,p=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let b=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=b,t.setRenderTarget(i,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(p,f,m),t.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},No=class extends Ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var hh="\\[\\]\\.:\\/",jm=new RegExp("["+hh+"]","g"),uh="[^"+hh+"]",Zm="[^"+hh.replace("\\.","")+"]",Jm=/((?:WC+[\/:])*)/.source.replace("WC",uh),Km=/(WCOD+)?/.source.replace("WCOD",Zm),Qm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uh),tg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uh),eg=new RegExp("^"+Jm+Km+Qm+tg+"$"),ng=["material","materials","bones","map"],Rc=class{constructor(t,e,i){let s=i||be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},be=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(jm,"")}static parseTrackName(t){let e=eg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);ng.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Wt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Wt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===c){c=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Wt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Wt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Wt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Wt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};be.Composite=Rc;be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};be.prototype.GetterByBindingType=[be.prototype._getValue_direct,be.prototype._getValue_array,be.prototype._getValue_arrayElement,be.prototype._getValue_toArray];be.prototype.SetterByBindingTypeAndVersioning=[[be.prototype._setValue_direct,be.prototype._setValue_direct_setNeedsUpdate,be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[be.prototype._setValue_array,be.prototype._setValue_array_setNeedsUpdate,be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[be.prototype._setValue_arrayElement,be.prototype._setValue_arrayElement_setNeedsUpdate,be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[be.prototype._setValue_fromArray,be.prototype._setValue_fromArray_setNeedsUpdate,be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Jv=new Float32Array(1);var Yu=new ve,Fr=class{constructor(t,e,i=0,s=1/0){this.ray=new Ei(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Ps,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Wt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Yu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yu),this}intersectObject(t,e=!0,i=[]){return Cc(t,this,i,e),i.sort(ju),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Cc(t[s],this,i,e);return i.sort(ju),i}};function ju(n,t){return n.distance-t.distance}function Cc(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Cc(r[a],t,e,!0)}}var Bs=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Zt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Zt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var xh=class xh{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};xh.prototype.isMatrix2=!0;var Pc=xh;var Br=class extends Ls{constructor(t=10,e=10,i=4473924,s=8947848){i=new Jt(i),s=new Jt(s);let r=e/2,a=t/e,o=t/2,l=[],c=[];for(let f=0,m=0,_=-o;f<=e;f++,_+=a){l.push(-o,0,_,o,0,_),l.push(_,0,-o,_,0,o);let b=f===r?i:s;b.toArray(c,m),m+=3,b.toArray(c,m),m+=3,b.toArray(c,m),m+=3,b.toArray(c,m),m+=3}let d=new an;d.setAttribute("position",new Ne(l,3)),d.setAttribute("color",new Ne(c,3));let p=new $i({vertexColors:!0,toneMapped:!1});super(d,p),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var kr=class extends Dn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function dh(n,t,e,i){let s=ig(i);switch(e){case Zc:return n*t;case Kc:return n*t/s.components*s.byteLength;case Vo:return n*t/s.components*s.byteLength;case Di:return n*t*2/s.components*s.byteLength;case Ho:return n*t*2/s.components*s.byteLength;case Jc:return n*t*3/s.components*s.byteLength;case Bn:return n*t*4/s.components*s.byteLength;case Wo:return n*t*4/s.components*s.byteLength;case Vr:case Hr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Wr:case $r:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Xo:case Yo:return Math.max(n,16)*Math.max(t,8)/4;case $o:case qo:return Math.max(n,8)*Math.max(t,8)/2;case jo:case Zo:case Ko:case Qo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Jo:case Xr:case tl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case el:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case nl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case il:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case sl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case rl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case al:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ol:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ll:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case cl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case hl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ul:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case dl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case fl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case pl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ml:case gl:case xl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case _l:case yl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case qr:case vl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ig(n){switch(n){case on:case Xc:return{byteLength:1,components:1};case Vs:case qc:case Fn:return{byteLength:2,components:1};case zo:case Go:return{byteLength:2,components:4};case On:case ko:case Un:return{byteLength:4,components:1};case Yc:case jc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function uf(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function rg(n){let t=new WeakMap;function e(o,l){let c=o.array,d=o.usage,p=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,d),o.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,l,c){let d=l.array,p=l.updateRanges;if(n.bindBuffer(c,o),p.length===0)n.bufferSubData(c,0,d);else{p.sort((m,_)=>m.start-_.start);let f=0;for(let m=1;m<p.length;m++){let _=p[f],b=p[m];b.start<=_.start+_.count+1?_.count=Math.max(_.count,b.start+b.count-_.start):(++f,p[f]=b)}p.length=f+1;for(let m=0,_=p.length;m<_;m++){let b=p[m];n.bufferSubData(c,b.start*d.BYTES_PER_ELEMENT,d,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=t.get(o);(!d||d.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var ag=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,og=`#ifdef USE_ALPHAHASH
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
#endif`,lg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ug=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dg=`#ifdef USE_AOMAP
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
#endif`,fg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pg=`#ifdef USE_BATCHING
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
#endif`,mg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_g=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yg=`#ifdef USE_IRIDESCENCE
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
#endif`,vg=`#ifdef USE_BUMPMAP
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
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Cg=`#define PI 3.141592653589793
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
} // validated`,Pg=`vec3 transformedNormal = objectNormal;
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
#endif`,Ig=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ng=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Og="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ug=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fg=`#ifdef USE_ENVMAP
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
#endif`,Bg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,kg=`#ifdef USE_ENVMAP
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
#endif`,zg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gg=`#ifdef USE_ENVMAP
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
#endif`,Vg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$g=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xg=`#ifdef USE_GRADIENTMAP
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
}`,qg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Jg=`#ifdef USE_ENVMAP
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
#endif`,Kg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,t0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,e0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,n0=`PhysicalMaterial material;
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
#endif`,i0=`uniform sampler2D dfgLUT;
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
}`,s0=`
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
#endif`,r0=`#if defined( RE_IndirectDiffuse )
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
#endif`,a0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,o0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,l0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,c0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,d0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,f0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,p0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,m0=`#if defined( USE_POINTS_UV )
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
#endif`,g0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,x0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,y0=`#if defined( USE_MORPHCOLORS )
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
#endif`,v0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M0=`#ifdef USE_MORPHTARGETS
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
#endif`,b0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,E0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,T0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,R0=`#ifdef USE_NORMALMAP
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
#endif`,C0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,P0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,I0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,L0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,D0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,N0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,O0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,U0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,F0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,B0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,k0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,z0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,G0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,H0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,W0=`float getShadowMask() {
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
}`,$0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,X0=`#ifdef USE_SKINNING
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
#endif`,q0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Y0=`#ifdef USE_SKINNING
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
#endif`,j0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Z0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,J0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,K0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Q0=`#ifdef USE_TRANSMISSION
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
#endif`,ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ax=`uniform sampler2D t2D;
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
}`,ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lx=`uniform float backgroundBlurriness;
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
}`,cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ux=`#include <common>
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
}`,dx=`#if DEPTH_PACKING == 3200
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
}`,fx=`#define DISTANCE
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
}`,px=`#define DISTANCE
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
}`,mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gx=`uniform sampler2D tEquirect;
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
}`,_x=`uniform vec3 diffuse;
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
}`,yx=`#include <common>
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
}`,vx=`uniform vec3 diffuse;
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
}`,Sx=`#define MATCAP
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
}`,Ex=`#define MATCAP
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
}`,Ax=`#define NORMAL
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
}`,wx=`#define PHONG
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
}`,Rx=`#define PHONG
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
}`,Cx=`#define STANDARD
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
}`,Ix=`#define TOON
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
}`,Lx=`#define TOON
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
}`,Nx=`uniform vec3 diffuse;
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
}`,Ox=`#include <common>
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
}`,Ux=`uniform vec3 color;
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
}`,Fx=`uniform float rotation;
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
}`,Bx=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:ag,alphahash_pars_fragment:og,alphamap_fragment:lg,alphamap_pars_fragment:cg,alphatest_fragment:hg,alphatest_pars_fragment:ug,aomap_fragment:dg,aomap_pars_fragment:fg,batching_pars_vertex:pg,batching_vertex:mg,begin_vertex:gg,beginnormal_vertex:xg,bsdfs:_g,iridescence_fragment:yg,bumpmap_pars_fragment:vg,clipping_planes_fragment:Mg,clipping_planes_pars_fragment:bg,clipping_planes_pars_vertex:Sg,clipping_planes_vertex:Eg,color_fragment:Tg,color_pars_fragment:Ag,color_pars_vertex:wg,color_vertex:Rg,common:Cg,defaultnormal_vertex:Pg,displacementmap_pars_vertex:Ig,displacementmap_vertex:Lg,emissivemap_fragment:Dg,emissivemap_pars_fragment:Ng,colorspace_fragment:Og,colorspace_pars_fragment:Ug,envmap_fragment:Fg,envmap_common_pars_fragment:Bg,envmap_pars_fragment:kg,envmap_pars_vertex:zg,envmap_physical_pars_fragment:Jg,envmap_vertex:Gg,fog_vertex:Vg,fog_pars_vertex:Hg,fog_fragment:Wg,fog_pars_fragment:$g,gradientmap_pars_fragment:Xg,lightmap_pars_fragment:qg,lights_lambert_fragment:Yg,lights_lambert_pars_fragment:jg,lights_pars_begin:Zg,lights_toon_fragment:Kg,lights_toon_pars_fragment:Qg,lights_phong_fragment:t0,lights_phong_pars_fragment:e0,lights_physical_fragment:n0,lights_physical_pars_fragment:i0,lights_fragment_begin:s0,lights_fragment_maps:r0,lights_fragment_end:a0,lightprobes_pars_fragment:o0,logdepthbuf_fragment:l0,logdepthbuf_pars_fragment:c0,logdepthbuf_pars_vertex:h0,logdepthbuf_vertex:u0,map_fragment:d0,map_pars_fragment:f0,map_particle_fragment:p0,map_particle_pars_fragment:m0,metalnessmap_fragment:g0,metalnessmap_pars_fragment:x0,morphinstance_vertex:_0,morphcolor_vertex:y0,morphnormal_vertex:v0,morphtarget_pars_vertex:M0,morphtarget_vertex:b0,normal_fragment_begin:S0,normal_fragment_maps:E0,normal_pars_fragment:T0,normal_pars_vertex:A0,normal_vertex:w0,normalmap_pars_fragment:R0,clearcoat_normal_fragment_begin:C0,clearcoat_normal_fragment_maps:P0,clearcoat_pars_fragment:I0,iridescence_pars_fragment:L0,opaque_fragment:D0,packing:N0,premultiplied_alpha_fragment:O0,project_vertex:U0,dithering_fragment:F0,dithering_pars_fragment:B0,roughnessmap_fragment:k0,roughnessmap_pars_fragment:z0,shadowmap_pars_fragment:G0,shadowmap_pars_vertex:V0,shadowmap_vertex:H0,shadowmask_pars_fragment:W0,skinbase_vertex:$0,skinning_pars_vertex:X0,skinning_vertex:q0,skinnormal_vertex:Y0,specularmap_fragment:j0,specularmap_pars_fragment:Z0,tonemapping_fragment:J0,tonemapping_pars_fragment:K0,transmission_fragment:Q0,transmission_pars_fragment:tx,uv_pars_fragment:ex,uv_pars_vertex:nx,uv_vertex:ix,worldpos_vertex:sx,background_vert:rx,background_frag:ax,backgroundCube_vert:ox,backgroundCube_frag:lx,cube_vert:cx,cube_frag:hx,depth_vert:ux,depth_frag:dx,distance_vert:fx,distance_frag:px,equirect_vert:mx,equirect_frag:gx,linedashed_vert:xx,linedashed_frag:_x,meshbasic_vert:yx,meshbasic_frag:vx,meshlambert_vert:Mx,meshlambert_frag:bx,meshmatcap_vert:Sx,meshmatcap_frag:Ex,meshnormal_vert:Tx,meshnormal_frag:Ax,meshphong_vert:wx,meshphong_frag:Rx,meshphysical_vert:Cx,meshphysical_frag:Px,meshtoon_vert:Ix,meshtoon_frag:Lx,points_vert:Dx,points_frag:Nx,shadow_vert:Ox,shadow_frag:Ux,sprite_vert:Fx,sprite_frag:Bx},At={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},Yn={basic:{uniforms:qe([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:qe([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Jt(0)},envMapIntensity:{value:1}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:qe([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:qe([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:qe([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Jt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:qe([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:qe([At.points,At.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:qe([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:qe([At.common,At.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:qe([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:qe([At.sprite,At.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distance:{uniforms:qe([At.common,At.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distance_vert,fragmentShader:Kt.distance_frag},shadow:{uniforms:qe([At.lights,At.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};Yn.physical={uniforms:qe([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var bl={r:0,b:0,g:0},kx=new ve,df=new Xt;df.set(-1,0,0,0,1,0,0,0,1);function zx(n,t,e,i,s,r){let a=new Jt(0),o=s===!0?0:1,l,c,d=null,p=0,f=null;function m(M){let A=M.isScene===!0?M.background:null;if(A&&A.isTexture){let w=M.backgroundBlurriness>0;A=t.get(A,w)}return A}function _(M){let A=!1,w=m(M);w===null?x(a,o):w&&w.isColor&&(x(w,1),A=!0);let I=n.xr.getEnvironmentBlendMode();I==="additive"?e.buffers.color.setClear(0,0,0,1,r):I==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(M,A){let w=m(A);w&&w.isCubeTexture?(c===void 0&&(c=new An(new hi(1,1,1),new $n({name:"BackgroundCubeMaterial",uniforms:Qi(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(I,C,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=w,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(kx.makeRotationFromEuler(A.backgroundRotation)).transpose(),w.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(df),c.material.toneMapped=ae.getTransfer(w.colorSpace)!==xe,(d!==w||p!==w.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,d=w,p=w.version,f=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new An(new Pr(2,2),new $n({name:"BackgroundMaterial",uniforms:Qi(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=ae.getTransfer(w.colorSpace)!==xe,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(d!==w||p!==w.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,d=w,p=w.version,f=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function x(M,A){M.getRGB(bl,ch(n)),e.buffers.color.setClear(bl.r,bl.g,bl.b,A,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,A=1){a.set(M),o=A,x(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,x(a,o)},render:_,addToRenderList:b,dispose:g}}function Gx(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(z,Z,Q,L,Y){let H=!1,$=p(z,L,Q,Z);r!==$&&(r=$,c(r.object)),H=m(z,L,Q,Y),H&&_(z,L,Q,Y),Y!==null&&t.update(Y,n.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,w(z,Z,Q,L),Y!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function l(){return n.createVertexArray()}function c(z){return n.bindVertexArray(z)}function d(z){return n.deleteVertexArray(z)}function p(z,Z,Q,L){let Y=L.wireframe===!0,H=i[Z.id];H===void 0&&(H={},i[Z.id]=H);let $=z.isInstancedMesh===!0?z.id:0,lt=H[$];lt===void 0&&(lt={},H[$]=lt);let J=lt[Q.id];J===void 0&&(J={},lt[Q.id]=J);let nt=J[Y];return nt===void 0&&(nt=f(l()),J[Y]=nt),nt}function f(z){let Z=[],Q=[],L=[];for(let Y=0;Y<e;Y++)Z[Y]=0,Q[Y]=0,L[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Z,enabledAttributes:Q,attributeDivisors:L,object:z,attributes:{},index:null}}function m(z,Z,Q,L){let Y=r.attributes,H=Z.attributes,$=0,lt=Q.getAttributes();for(let J in lt)if(lt[J].location>=0){let at=Y[J],Et=H[J];if(Et===void 0&&(J==="instanceMatrix"&&z.instanceMatrix&&(Et=z.instanceMatrix),J==="instanceColor"&&z.instanceColor&&(Et=z.instanceColor)),at===void 0||at.attribute!==Et||Et&&at.data!==Et.data)return!0;$++}return r.attributesNum!==$||r.index!==L}function _(z,Z,Q,L){let Y={},H=Z.attributes,$=0,lt=Q.getAttributes();for(let J in lt)if(lt[J].location>=0){let at=H[J];at===void 0&&(J==="instanceMatrix"&&z.instanceMatrix&&(at=z.instanceMatrix),J==="instanceColor"&&z.instanceColor&&(at=z.instanceColor));let Et={};Et.attribute=at,at&&at.data&&(Et.data=at.data),Y[J]=Et,$++}r.attributes=Y,r.attributesNum=$,r.index=L}function b(){let z=r.newAttributes;for(let Z=0,Q=z.length;Z<Q;Z++)z[Z]=0}function x(z){g(z,0)}function g(z,Z){let Q=r.newAttributes,L=r.enabledAttributes,Y=r.attributeDivisors;Q[z]=1,L[z]===0&&(n.enableVertexAttribArray(z),L[z]=1),Y[z]!==Z&&(n.vertexAttribDivisor(z,Z),Y[z]=Z)}function M(){let z=r.newAttributes,Z=r.enabledAttributes;for(let Q=0,L=Z.length;Q<L;Q++)Z[Q]!==z[Q]&&(n.disableVertexAttribArray(Q),Z[Q]=0)}function A(z,Z,Q,L,Y,H,$){$===!0?n.vertexAttribIPointer(z,Z,Q,Y,H):n.vertexAttribPointer(z,Z,Q,L,Y,H)}function w(z,Z,Q,L){b();let Y=L.attributes,H=Q.getAttributes(),$=Z.defaultAttributeValues;for(let lt in H){let J=H[lt];if(J.location>=0){let nt=Y[lt];if(nt===void 0&&(lt==="instanceMatrix"&&z.instanceMatrix&&(nt=z.instanceMatrix),lt==="instanceColor"&&z.instanceColor&&(nt=z.instanceColor)),nt!==void 0){let at=nt.normalized,Et=nt.itemSize,Ct=t.get(nt);if(Ct===void 0)continue;let j=Ct.buffer,ut=Ct.type,mt=Ct.bytesPerElement,Lt=ut===n.INT||ut===n.UNSIGNED_INT||nt.gpuType===ko;if(nt.isInterleavedBufferAttribute){let yt=nt.data,Ut=yt.isInterleavedBuffer===!0?yt.stride:yt.itemSize,ge=nt.offset;if(yt.isInstancedInterleavedBuffer||yt.isInstancedBufferAttribute){for(let Gt=0;Gt<J.locationSize;Gt++)g(J.location+Gt,yt.meshPerAttribute);z.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Gt=0;Gt<J.locationSize;Gt++)x(J.location+Gt);n.bindBuffer(n.ARRAY_BUFFER,j);for(let Gt=0;Gt<J.locationSize;Gt++)A(J.location+Gt,Et/J.locationSize,ut,at,Ut*mt,(ge+Et/J.locationSize*Gt)*mt,Lt)}else{if(nt.isInstancedBufferAttribute){for(let yt=0;yt<J.locationSize;yt++)g(J.location+yt,nt.meshPerAttribute);z.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let yt=0;yt<J.locationSize;yt++)x(J.location+yt);n.bindBuffer(n.ARRAY_BUFFER,j);for(let yt=0;yt<J.locationSize;yt++)A(J.location+yt,Et/J.locationSize,ut,at,Et*mt,Et/J.locationSize*yt*mt,Lt)}}else if($!==void 0){let at=$[lt];if(at!==void 0)switch(at.length){case 2:n.vertexAttrib2fv(J.location,at);break;case 3:n.vertexAttrib3fv(J.location,at);break;case 4:n.vertexAttrib4fv(J.location,at);break;default:n.vertexAttrib1fv(J.location,at)}}}}M()}function I(){V();for(let z in i){let Z=i[z];for(let Q in Z){let L=Z[Q];for(let Y in L){let H=L[Y];for(let $ in H)d(H[$].object),delete H[$];delete L[Y]}}delete i[z]}}function C(z){if(i[z.id]===void 0)return;let Z=i[z.id];for(let Q in Z){let L=Z[Q];for(let Y in L){let H=L[Y];for(let $ in H)d(H[$].object),delete H[$];delete L[Y]}}delete i[z.id]}function y(z){for(let Z in i){let Q=i[Z];for(let L in Q){let Y=Q[L];if(Y[z.id]===void 0)continue;let H=Y[z.id];for(let $ in H)d(H[$].object),delete H[$];delete Y[z.id]}}}function S(z){for(let Z in i){let Q=i[Z],L=z.isInstancedMesh===!0?z.id:0,Y=Q[L];if(Y!==void 0){for(let H in Y){let $=Y[H];for(let lt in $)d($[lt].object),delete $[lt];delete Y[H]}delete Q[L],Object.keys(Q).length===0&&delete i[Z]}}}function V(){O(),a=!0,r!==s&&(r=s,c(r.object))}function O(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:V,resetDefaultState:O,dispose:I,releaseStatesOfGeometry:C,releaseStatesOfObject:S,releaseStatesOfProgram:y,initAttributes:b,enableAttribute:x,disableUnusedAttributes:M}}function Vx(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,d){d!==0&&(n.drawArraysInstanced(i,l,c,d),e.update(c,i,d))}function o(l,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,d);let f=0;for(let m=0;m<d;m++)f+=c[m];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Hx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==Bn&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let S=y===Fn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==on&&y!==Un&&!S&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",d=l(c);d!==c&&(Vt("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&Vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&Vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=n.getParameter(n.MAX_SAMPLES),C=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:_,maxTextureSize:b,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:M,maxVaryings:A,maxFragmentUniforms:w,maxSamples:I,samples:C}}function Wx(n){let t=this,e=null,i=0,s=!1,r=!1,a=new mn,o=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let m=p.length!==0||f||i!==0||s;return s=f,i=p.length,m},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,f){e=d(p,f,0)},this.setState=function(p,f,m){let _=p.clippingPlanes,b=p.clipIntersection,x=p.clipShadows,g=n.get(p);if(!s||_===null||_.length===0||r&&!x)r?d(null):c();else{let M=r?0:i,A=M*4,w=g.clippingState||null;l.value=w,w=d(_,f,A,m);for(let I=0;I!==A;++I)w[I]=e[I];g.clippingState=w,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function d(p,f,m,_){let b=p!==null?p.length:0,x=null;if(b!==0){if(x=l.value,_!==!0||x===null){let g=m+b*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(x===null||x.length<g)&&(x=new Float32Array(g));for(let A=0,w=m;A!==b;++A,w+=4)a.copy(p[A]).applyMatrix4(M,o),a.normal.toArray(x,w),x[w+3]=a.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,x}}var Zr=class extends xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new yr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hi(5,5,5),r=new $n({name:"CubemapFromEquirect",uniforms:Qi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:tn,blending:Yi});r.uniforms.tEquirect.value=e;let a=new An(s,r),o=e.minFilter;return e.minFilter===ui&&(e.minFilter=Qe),new Fs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Hd=256,$x=3,Xx=20,ff=256,pf=16,qx=3,Yx=new q,jx=new Jt,El=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Fs(1,10,null),this._boxMesh=new An(new hi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=Yx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),d=this._getSourceTarget(!0);e>0&&(d.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,f=l.autoClearColor,m=l.autoClearDepth,_=l.autoClearStencil,b=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(t.background=l.getClearColor(jx));let x=new Fs(i,s,d);return x.position.copy(o),x.update(l,t),l.autoClear=p,l.autoClearColor=f,l.autoClearDepth=m,l.autoClearStencil=_,t.background=b,e>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$d(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Hd,rh(t))}_fromTexture(t,e){t.mapping===Zi||t.mapping===Gs?this._setSize(t.image.length===0?Hd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Wd(t,!1,!1),i=Math.log2(t)-$x;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Wd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Zi||t.mapping===Gs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$d()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Zx(),this._integrationMaterial=Jx());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/pf);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-qx)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(ff*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Kx());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function Wd(n,t,e){return new Zr(n,{minFilter:ui,generateMipmaps:t,type:Fn,colorSpace:dr,depthBuffer:e})}function Jr(n,t,e){return new $n({name:n,uniforms:t,vertexShader:Kt.cube_vert,fragmentShader:e,side:tn,blending:Yi,depthTest:!1,depthWrite:!1})}function Zx(){return Jr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ff}u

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
	`)}function Jx(){return Jr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:pf}},`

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
	`)}function Kx(){return Jr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Xx}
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
	`)}function $d(){return Jr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Xd(){return Jr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Qx(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,m=!1){return f==null?null:m?a(f):r(f)}function r(f){if(f&&f.isTexture){let m=f.mapping;if(m===Uo||m===Fo)if(t.has(f)){let _=t.get(f).texture;return o(_,f.mapping)}else{let _=f.image;if(_&&_.height>0){let b=new Zr(_.height);return b.fromEquirectangularTexture(n,f),t.set(f,b),f.addEventListener("dispose",c),o(b.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let m=f.mapping,_=m===Uo||m===Fo,b=m===Zi||m===Gs;if(_||b){let x=e.get(f),g=x!==void 0?x.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new El(n)),x=_?i.fromEquirectangular(f,x):i.fromCubemap(f,x),x.texture.pmremVersion=f.pmremVersion,e.set(f,x),x.texture;if(x!==void 0)return x.texture;{let M=f.image;return _&&M&&M.height>0||b&&M&&l(M)?(i===null&&(i=new El(n)),x=_?i.fromEquirectangular(f):i.fromCubemap(f),x.texture.pmremVersion=f.pmremVersion,e.set(f,x),f.addEventListener("dispose",d),x.texture):null}}}return f}function o(f,m){return m===Uo?f.mapping=Zi:m===Fo&&(f.mapping=Gs),f}function l(f){let m=0,_=6;for(let b=0;b<_;b++)f[b]!==void 0&&m++;return m===_}function c(f){let m=f.target;m.removeEventListener("dispose",c);let _=t.get(m);_!==void 0&&(t.delete(m),_.dispose())}function d(f){let m=f.target;m.removeEventListener("dispose",d);let _=e.get(m);_!==void 0&&(e.delete(m),_.dispose())}function p(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function t_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&or("WebGLRenderer: "+i+" extension not supported."),s}}}function e_(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let x in _.attributes)t.remove(_.attributes[x]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let b=r.get(_);b&&(t.remove(b),r.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),e.memory.geometries++),b}function d(_){let b=_.attributes;for(let x in b)t.update(b[x],n.ARRAY_BUFFER)}function p(_){let b=_.index,x=_.attributes.position,g=0;if(x===void 0)return;let M=b!==null?b.array.length:x.array.length/3-1,A=x.count>=65535?_r:xr,w=new A(Math.ceil(M/3)*6,1),I=w.array;if(b!==null){let y=b.array;g=b.version;for(let S=0,V=0;S<M;S+=3){let O=y[S+0],z=y[S+1],Z=y[S+2];I[V++]=O,I[V++]=z,I[V++]=z,I[V++]=Z,I[V++]=Z,I[V++]=O}}else{g=x.version;for(let y=0,S=0;y<M;y+=3){let V=y+0,O=y+1,z=y+2;I[S++]=V,I[S++]=O,I[S++]=O,I[S++]=z,I[S++]=z,I[S++]=V}}w.version=g;let C=r.get(_);C&&t.remove(C),r.set(_,w)}function f(_){let b=r.get(_);if(b){let x=_.index;x!==null&&b.version<x.version&&p(_)}else p(_);return r.get(_)}function m(){for(let _ in s){let b=s[_].deref();b!==void 0&&l(b)}}return{get:c,update:d,getWireframeAttribute:f,dispose:m}}function n_(n,t,e){let i;function s(p){i=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,f){n.drawElements(i,f,r,p*a),e.update(f,i,1)}function c(p,f,m){m!==0&&(n.drawElementsInstanced(i,f,r,p*a,m),e.update(f,i,m))}function d(p,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,p,0,m);let b=0;for(let x=0;x<m;x++)b+=f[x];e.update(b,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function i_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Wt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function s_(n,t,e){let i=new WeakMap,s=new Te;function r(a,o,l){let c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=d!==void 0?d.length:0,f=i.get(o);if(f===void 0||f.count!==p){let V=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",V)};f!==void 0&&f.texture.dispose();let m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],A=0;m===!0&&(A=1),_===!0&&(A=2),b===!0&&(A=3);let w=o.attributes.position.count*A,I=1;w>t.maxTextureSize&&(I=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let C=new Float32Array(w*I*4*p),y=new mr(C,w,I,p);y.type=Un,y.needsUpdate=!0;let S=A*4;for(let O=0;O<p;O++){let z=x[O],Z=g[O],Q=M[O],L=w*I*4*O;for(let Y=0;Y<z.count;Y++){let H=Y*S;m===!0&&(s.fromBufferAttribute(z,Y),C[L+H+0]=s.x,C[L+H+1]=s.y,C[L+H+2]=s.z,C[L+H+3]=0),_===!0&&(s.fromBufferAttribute(Z,Y),C[L+H+4]=s.x,C[L+H+5]=s.y,C[L+H+6]=s.z,C[L+H+7]=0),b===!0&&(s.fromBufferAttribute(Q,Y),C[L+H+8]=s.x,C[L+H+9]=s.y,C[L+H+10]=s.z,C[L+H+11]=Q.itemSize===4?s.w:1)}}f={count:p,texture:y,size:new pt(w,I)},i.set(o,f),o.addEventListener("dispose",V)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let m=0;for(let b=0;b<c.length;b++)m+=c[b];let _=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function r_(n,t,e,i,s){let r=new WeakMap;function a(c){let d=s.render.frame,p=c.geometry,f=t.get(c,p);if(r.get(f)!==d&&(t.update(f),r.set(f,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==d&&(m.update(),r.set(m,d))}return f}function o(){r=new WeakMap}function l(c){let d=c.target;d.removeEventListener("dispose",l),i.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:a,dispose:o}}var a_={[Bc]:"LINEAR_TONE_MAPPING",[kc]:"REINHARD_TONE_MAPPING",[zc]:"CINEON_TONE_MAPPING",[Gc]:"ACES_FILMIC_TONE_MAPPING",[Hc]:"AGX_TONE_MAPPING",[Wc]:"NEUTRAL_TONE_MAPPING",[Vc]:"CUSTOM_TONE_MAPPING"};function o_(n,t,e,i,s,r){let a=new xn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,d=new an;d.setAttribute("position",new Ne([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Ne([0,2,0,0,2,0],2));let p=new vo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new An(d,p),m=new Ur(-1,1,1,-1,0,1),_=null,b=null,x=!1,g,M=null,A=[],w=!1;this.setSize=function(I,C){a.setSize(I,C),o!==null&&o.setSize(I,C),l!==null&&l.setSize(I,C);for(let y=0;y<A.length;y++){let S=A[y];S.setSize&&S.setSize(I,C)}},this.setEffects=function(I){A=I,w=A.length>0&&A[0].isRenderPass===!0;let C=a.width,y=a.height;A.length>0&&o===null&&(o=new xn(C,y,{type:Fn,depthBuffer:!1,stencilBuffer:!1}),l=new xn(C,y,{type:Fn,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&A.some(V=>V.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new ci(C,y),r===!0&&(c.format=di,c.type=Ji)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let V=0;V<A.length;V++){let O=A[V];O.setSize&&O.setSize(C,y),S&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(c)}},this.begin=function(I,C){if(x||I.toneMapping===Xn&&A.length===0)return!1;if(M=C,C!==null){let y=C.width,S=C.height;(a.width!==y||a.height!==S)&&this.setSize(y,S)}return w===!1&&I.setRenderTarget(a),g=I.toneMapping,I.toneMapping=Xn,!0},this.hasRenderPass=function(){return w},this.end=function(I,C){I.toneMapping=g,x=!0;let y=a,S=o;for(let V=0;V<A.length;V++){let O=A[V];O.enabled!==!1&&(O.render(I,S,y,C),O.needsSwap!==!1&&(y=S,S=S===o?l:o))}if(_!==I.outputColorSpace||b!==I.toneMapping){_=I.outputColorSpace,b=I.toneMapping,p.defines={},ae.getTransfer(_)===xe&&(p.defines.SRGB_TRANSFER="");let V=a_[b];V&&(p.defines[V]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=y.texture,I.setRenderTarget(M),I.render(f,m),M=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),d.dispose(),p.dispose()}}var mf=new rn,gf=new ci(1,1),xf=new vr(1),_f=new mr,yf=new ao,vf=new yr,qd=[],Yd=[],jd=new Float32Array(16),Zd=new Float32Array(9),Jd=new Float32Array(4);function Ws(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=qd[s];if(r===void 0&&(r=new Float32Array(s),qd[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Oe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ue(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Al(n,t){let e=Yd[t];e===void 0&&(e=new Int32Array(t),Yd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function l_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function c_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;n.uniform2fv(this.addr,t),Ue(e,t)}}function h_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;n.uniform3fv(this.addr,t),Ue(e,t)}}function u_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;n.uniform4fv(this.addr,t),Ue(e,t)}}function d_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Oe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(Oe(e,i))return;Jd.set(i),n.uniformMatrix2fv(this.addr,!1,Jd),Ue(e,i)}}function f_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Oe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(Oe(e,i))return;Zd.set(i),n.uniformMatrix3fv(this.addr,!1,Zd),Ue(e,i)}}function p_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Oe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(Oe(e,i))return;jd.set(i),n.uniformMatrix4fv(this.addr,!1,jd),Ue(e,i)}}function m_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function g_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;n.uniform2iv(this.addr,t),Ue(e,t)}}function x_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;n.uniform3iv(this.addr,t),Ue(e,t)}}function __(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;n.uniform4iv(this.addr,t),Ue(e,t)}}function y_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function v_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;n.uniform2uiv(this.addr,t),Ue(e,t)}}function M_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;n.uniform3uiv(this.addr,t),Ue(e,t)}}function b_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;n.uniform4uiv(this.addr,t),Ue(e,t)}}function wl(n){return n.version===0&&(n.compareFunction=eh,n.needsUpdate=!0),n}function S_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=wl(gf):r=mf,e.setTexture2D(t||r,s)}function E_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||yf,s)}function T_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=wl(xf):r=vf,e.setTextureCube(t||r,s)}function A_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||_f,s)}function w_(n){switch(n){case 5126:return l_;case 35664:return c_;case 35665:return h_;case 35666:return u_;case 35674:return d_;case 35675:return f_;case 35676:return p_;case 5124:case 35670:return m_;case 35667:case 35671:return g_;case 35668:case 35672:return x_;case 35669:case 35673:return __;case 5125:return y_;case 36294:return v_;case 36295:return M_;case 36296:return b_;case 35678:case 36198:case 36298:case 36306:case 35682:return S_;case 35679:case 36299:case 36307:return E_;case 35680:case 36300:case 36308:case 36293:return T_;case 36289:case 36303:case 36311:case 36292:return A_}}function R_(n,t){n.uniform1fv(this.addr,t)}function C_(n,t){let e=Ws(t,this.size,2);n.uniform2fv(this.addr,e)}function P_(n,t){let e=Ws(t,this.size,3);n.uniform3fv(this.addr,e)}function I_(n,t){let e=Ws(t,this.size,4);n.uniform4fv(this.addr,e)}function L_(n,t){let e=Ws(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function D_(n,t){let e=Ws(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function N_(n,t){let e=Ws(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function O_(n,t){n.uniform1iv(this.addr,t)}function U_(n,t){n.uniform2iv(this.addr,t)}function F_(n,t){n.uniform3iv(this.addr,t)}function B_(n,t){n.uniform4iv(this.addr,t)}function k_(n,t){n.uniform1uiv(this.addr,t)}function z_(n,t){n.uniform2uiv(this.addr,t)}function G_(n,t){n.uniform3uiv(this.addr,t)}function V_(n,t){n.uniform4uiv(this.addr,t)}function H_(n,t,e){let i=this.cache,s=t.length,r=Al(e,s);Oe(i,r)||(n.uniform1iv(this.addr,r),Ue(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=wl(gf):a=mf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function W_(n,t,e){let i=this.cache,s=t.length,r=Al(e,s);Oe(i,r)||(n.uniform1iv(this.addr,r),Ue(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||yf,r[a])}function $_(n,t,e){let i=this.cache,s=t.length,r=Al(e,s);Oe(i,r)||(n.uniform1iv(this.addr,r),Ue(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=wl(xf):a=vf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function X_(n,t,e){let i=this.cache,s=t.length,r=Al(e,s);Oe(i,r)||(n.uniform1iv(this.addr,r),Ue(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||_f,r[a])}function q_(n){switch(n){case 5126:return R_;case 35664:return C_;case 35665:return P_;case 35666:return I_;case 35674:return L_;case 35675:return D_;case 35676:return N_;case 5124:case 35670:return O_;case 35667:case 35671:return U_;case 35668:case 35672:return F_;case 35669:case 35673:return B_;case 5125:return k_;case 36294:return z_;case 36295:return G_;case 36296:return V_;case 35678:case 36198:case 36298:case 36306:case 35682:return H_;case 35679:case 36299:case 36307:return W_;case 35680:case 36300:case 36308:case 36293:return $_;case 36289:case 36303:case 36311:case 36292:return X_}}var vh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=w_(e.type)}},Mh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=q_(e.type)}},bh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},_h=/(\w+)(\])?(\[|\.)?/g;function Kd(n,t){n.seq.push(t),n.map[t.id]=t}function Y_(n,t,e){let i=n.name,s=i.length;for(_h.lastIndex=0;;){let r=_h.exec(i),a=_h.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Kd(e,c===void 0?new vh(o,n,t):new Mh(o,n,t));break}else{let p=e.map[o];p===void 0&&(p=new bh(o),Kd(e,p)),e=p}}}var Hs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Y_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Qd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var j_=37297,Z_=0;function J_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var tf=new Xt;function K_(n){ae._getMatrix(tf,ae.workingColorSpace,n);let t=`mat3( ${tf.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(n)){case fr:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return Vt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function ef(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+J_(n.getShaderSource(t),o)}else return r}function Q_(n,t){let e=K_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ty={[Bc]:"Linear",[kc]:"Reinhard",[zc]:"Cineon",[Gc]:"ACESFilmic",[Hc]:"AgX",[Wc]:"Neutral",[Vc]:"Custom"};function ey(n,t){let e=ty[t];return e===void 0?(Vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Sl=new q;function ny(){ae.getLuminanceCoefficients(Sl);let n=Sl.x.toFixed(4),t=Sl.y.toFixed(4),e=Sl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jr).join(`
`)}function sy(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function ry(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function jr(n){return n!==""}function nf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function sf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ay=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sh(n){return n.replace(ay,oy)}function oy(n,t){let e=Kt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Sh(e)}var ly=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rf(n){return n.replace(ly,cy)}function cy(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function af(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var hy={[zr]:"SHADOWMAP_TYPE_PCF",[ks]:"SHADOWMAP_TYPE_VSM"};function uy(n){return hy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var dy={[Gs]:"ENVMAP_MODE_REFRACTION"};function fy(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":dy[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var py={[Fc]:"ENVMAP_BLENDING_MULTIPLY",[xd]:"ENVMAP_BLENDING_MIX",[_d]:"ENVMAP_BLENDING_ADD"};function my(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":py[n.combine]||"ENVMAP_BLENDING_NONE"}function gy(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=uy(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=fy(e),p=my(e),f=iy(e),m=sy(r),_=s.createProgram(),b,x,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(b=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(jr).join(`
`),b.length>0&&(b+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(jr).join(`
`),x.length>0&&(x+=`
`)):(b=[af(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jr).join(`
`),x=[af(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xn?"#define TONE_MAPPING":"",e.toneMapping!==Xn?Kt.tonemapping_pars_fragment:"",e.toneMapping!==Xn?ey("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,Q_("linearToOutputTexel",e.outputColorSpace),ny(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(jr).join(`
`)),a=Sh(a),a=nf(a,e),a=sf(a,e),o=Sh(o),o=nf(o,e),o=sf(o,e),a=rf(a),o=rf(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,b=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,x=["#define varying in",e.glslVersion===nh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===nh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let M=g+b+a,A=g+x+o,w=Qd(s,s.VERTEX_SHADER,M),I=Qd(s,s.FRAGMENT_SHADER,A);s.attachShader(_,w),s.attachShader(_,I),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(O){if(n.debug.checkShaderErrors){let z=s.getProgramInfoLog(_)||"",Z=s.getShaderInfoLog(w)||"",Q=s.getShaderInfoLog(I)||"",L=z.trim(),Y=Z.trim(),H=Q.trim(),$=!0,lt=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,w,I);else{let J=ef(s,w,"vertex"),nt=ef(s,I,"fragment");Wt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+L+`
`+J+`
`+nt)}else L!==""?Vt("WebGLProgram: Program Info Log:",L):(Y===""||H==="")&&(lt=!1);lt&&(O.diagnostics={runnable:$,programLog:L,vertexShader:{log:Y,prefix:b},fragmentShader:{log:H,prefix:x}})}s.deleteShader(w),s.deleteShader(I),y=new Hs(s,_),S=ry(s,_)}let y;this.getUniforms=function(){return y===void 0&&C(this),y};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let V=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return V===!1&&(V=s.getProgramParameter(_,j_)),V},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Z_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=I,this}var xy=0,Eh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Th(t),e.set(t,i)),i}},Th=class{constructor(t){this.id=xy++,this.code=t,this.usedTimes=0}};function _y(n){return n===Di||n===Xr||n===qr}function yy(n,t,e,i,s,r){let a=new Ps,o=new Eh,l=new Set,c=[],d=new Map,p=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(y){return l.add(y),y===0?"uv":`uv${y}`}function _(y,S,V,O,z,Z){let Q=O.fog,L=z.geometry,Y=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?O.environment:null,H=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,$=t.get(y.envMap||Y,H),lt=f[y.type],J=i.precision;y.precision!==null&&(J=i.getMaxPrecision(y.precision),J!==y.precision&&Vt("WebGLProgram.getParameters:",y.precision,"not supported, using",J,"instead."));let nt=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,at=nt!==void 0?nt.length:0,Et=0;L.morphAttributes.position!==void 0&&(Et=1),L.morphAttributes.normal!==void 0&&(Et=2),L.morphAttributes.color!==void 0&&(Et=3);let Ct,j,ut,mt;if(lt){let gt=Yn[lt];Ct=gt.vertexShader,j=gt.fragmentShader}else{Ct=y.vertexShader,j=y.fragmentShader;let gt=o.getVertexShaderStage(y),jt=o.getFragmentShaderStage(y);o.update(y,gt,jt),ut=gt.id,mt=jt.id}let Lt=n.getRenderTarget(),yt=n.state.buffers.depth.getReversed(),Ut=z.isInstancedMesh===!0,ge=z.isBatchedMesh===!0,Gt=!!y.map,Ht=!!y.matcap,Qt=!!$,ct=Qt&&$.isPMREMTexture===!0,xt=!!y.aoMap,_t=!!y.lightMap,Rt=!!y.bumpMap&&y.wireframe===!1,vt=!!y.normalMap,$t=!!y.displacementMap,Ft=!!y.emissiveMap,te=!!y.metalnessMap,ee=!!y.roughnessMap,he=y.anisotropy>0,X=y.clearcoat>0,fe=y.diffuseRoughness>0,ne=y.dispersion>0,_e=y.retroreflectivity>0,Mt=y.iridescence>0,we=y.sheen>0,zt=y.transmission>0,B=he&&!!y.anisotropyMap,u=X&&!!y.clearcoatMap,h=X&&!!y.clearcoatNormalMap,v=X&&!!y.clearcoatRoughnessMap,P=fe&&!!y.diffuseRoughnessMap,T=Mt&&!!y.iridescenceMap,k=Mt&&!!y.iridescenceThicknessMap,U=we&&!!y.sheenColorMap,N=we&&!!y.sheenRoughnessMap,D=!!y.specularMap,et=!!y.specularColorMap,E=!!y.specularIntensityMap,F=zt&&!!y.transmissionMap,G=zt&&!!y.thicknessMap,ot=!!y.gradientMap,rt=!!y.alphaMap,ht=y.alphaTest>0,ft=!!y.alphaHash,It=!!y.extensions,dt=Xn;y.toneMapped&&(Lt===null||Lt.isXRRenderTarget===!0)&&(dt=n.toneMapping);let Tt=ct?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,kt={shaderID:lt,shaderType:y.type,shaderName:y.name,vertexShader:Ct,fragmentShader:j,defines:y.defines,customVertexShaderID:ut,customFragmentShaderID:mt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:J,batching:ge,batchingColor:ge&&z._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&z.instanceColor!==null,instancingMorph:Ut&&z.morphTexture!==null,outputColorSpace:Lt===null?n.outputColorSpace:Lt.isXRRenderTarget===!0?Lt.texture.colorSpace:ae.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Gt,matcap:Ht,envMap:Qt,envMapMode:Qt&&$.mapping,envMapPMREM:ct,envMapMaxLod:ct?Tt.length-1:null,envMapSize:ct?Tt[0].width:null,aoMap:xt,lightMap:_t,bumpMap:Rt,normalMap:vt,displacementMap:$t,emissiveMap:Ft,normalMapObjectSpace:vt&&y.normalMapType===Md,normalMapTangentSpace:vt&&y.normalMapType===Ml,packedNormalMap:vt&&y.normalMapType===Ml&&_y(y.normalMap.format),metalnessMap:te,roughnessMap:ee,anisotropy:he,anisotropyMap:B,clearcoat:X,clearcoatMap:u,clearcoatNormalMap:h,clearcoatRoughnessMap:v,diffuseRoughness:fe,diffuseRoughnessMap:P,dispersion:ne,retroreflection:_e,iridescence:Mt,iridescenceMap:T,iridescenceThicknessMap:k,sheen:we,sheenColorMap:U,sheenRoughnessMap:N,specularMap:D,specularColorMap:et,specularIntensityMap:E,transmission:zt,transmissionMap:F,thicknessMap:G,gradientMap:ot,opaque:y.transparent===!1&&y.blending===zs&&y.alphaToCoverage===!1,alphaMap:rt,alphaTest:ht,alphaHash:ft,combine:y.combine,mapUv:Gt&&m(y.map.channel),aoMapUv:xt&&m(y.aoMap.channel),lightMapUv:_t&&m(y.lightMap.channel),bumpMapUv:Rt&&m(y.bumpMap.channel),normalMapUv:vt&&m(y.normalMap.channel),displacementMapUv:$t&&m(y.displacementMap.channel),emissiveMapUv:Ft&&m(y.emissiveMap.channel),metalnessMapUv:te&&m(y.metalnessMap.channel),roughnessMapUv:ee&&m(y.roughnessMap.channel),anisotropyMapUv:B&&m(y.anisotropyMap.channel),clearcoatMapUv:u&&m(y.clearcoatMap.channel),clearcoatNormalMapUv:h&&m(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:v&&m(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:P&&m(y.diffuseRoughnessMap.channel),iridescenceMapUv:T&&m(y.iridescenceMap.channel),iridescenceThicknessMapUv:k&&m(y.iridescenceThicknessMap.channel),sheenColorMapUv:U&&m(y.sheenColorMap.channel),sheenRoughnessMapUv:N&&m(y.sheenRoughnessMap.channel),specularMapUv:D&&m(y.specularMap.channel),specularColorMapUv:et&&m(y.specularColorMap.channel),specularIntensityMapUv:E&&m(y.specularIntensityMap.channel),transmissionMapUv:F&&m(y.transmissionMap.channel),thicknessMapUv:G&&m(y.thicknessMap.channel),alphaMapUv:rt&&m(y.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(vt||he),vertexNormals:!!L.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!L.attributes.uv&&(Gt||rt),fog:!!Q,useFog:y.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||L.attributes.normal===void 0&&vt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:yt,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:Et,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:Z.filter(gt=>gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&V.length>0,shadowMapType:n.shadowMap.type,toneMapping:dt,decodeVideoTexture:Gt&&y.map.isVideoTexture===!0&&ae.getTransfer(y.map.colorSpace)===xe,decodeVideoTextureEmissive:Ft&&y.emissiveMap.isVideoTexture===!0&&ae.getTransfer(y.emissiveMap.colorSpace)===xe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===wn,flipSided:y.side===tn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:It&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&y.extensions.multiDraw===!0||ge)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return kt.vertexUv1s=l.has(1),kt.vertexUv2s=l.has(2),kt.vertexUv3s=l.has(3),l.clear(),kt}function b(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let V in y.defines)S.push(V),S.push(y.defines[V]);return y.isRawShaderMaterial===!1&&(x(S,y),g(S,y),S.push(n.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function x(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapPMREM),y.push(S.envMapMaxLod),y.push(S.envMapSize),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.diffuseRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.numSunLights),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numSunLightShadows),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.numLightProbeGrids),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function g(y,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function M(y){let S=f[y.type],V;if(S){let O=Yn[S];V=zd.clone(O.uniforms)}else V=y.uniforms;return V}function A(y,S){let V=d.get(S);return V!==void 0?++V.usedTimes:(V=new gy(n,S,y,s),c.push(V),d.set(S,V)),V}function w(y){if(--y.usedTimes===0){let S=c.indexOf(y);c[S]=c[c.length-1],c.pop(),d.delete(y.cacheKey),y.destroy()}}function I(y){o.remove(y)}function C(){o.dispose()}return{getParameters:_,getProgramCacheKey:b,getUniforms:M,acquireProgram:A,releaseProgram:w,releaseShaderCache:I,programs:c,dispose:C}}function vy(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function My(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function of(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function lf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f){let m=0;return f.isInstancedMesh&&(m+=2),f.isSkinnedMesh&&(m+=1),m}function o(f,m,_,b,x,g){let M=n[t];return M===void 0?(M={id:f.id,object:f,geometry:m,material:_,materialVariant:a(f),groupOrder:b,renderOrder:f.renderOrder,z:x,group:g},n[t]=M):(M.id=f.id,M.object=f,M.geometry=m,M.material=_,M.materialVariant=a(f),M.groupOrder=b,M.renderOrder=f.renderOrder,M.z=x,M.group=g),t++,M}function l(f,m,_,b,x,g,M){M.reversedDepth===!0&&(x=-x);let A=o(f,m,_,b,x,g);_.transmission>0?i.push(A):_.transparent===!0?s.push(A):e.push(A)}function c(f,m,_,b,x,g){let M=o(f,m,_,b,x,g);_.transmission>0?i.unshift(M):_.transparent===!0?s.unshift(M):e.unshift(M)}function d(f,m){e.length>1&&e.sort(f||My),i.length>1&&i.sort(m||of),s.length>1&&s.sort(m||of)}function p(){for(let f=t,m=n.length;f<m;f++){let _=n[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:p,sort:d}}function by(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new lf,n.set(i,[a])):s>=r.length?(a=new lf,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Sy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new q,color:new Jt};break;case"SpotLight":e={position:new q,direction:new q,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new q,halfWidth:new q,halfHeight:new q};break}return n[t.id]=e,e}}}function Ey(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Ty=0;function Ay(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function wy(n){let t=new Sy,e=Ey(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new q);let s=new q,r=new ve,a=new ve;function o(c){let d=0,p=0,f=0;for(let Z=0;Z<9;Z++)i.probe[Z].set(0,0,0);let m=0,_=0,b=0,x=0,g=0,M=0,A=0,w=0,I=0,C=0,y=0,S=0,V=0,O=0;c.sort(Ay);for(let Z=0,Q=c.length;Z<Q;Z++){let L=c[Z],Y=L.color,H=L.intensity,$=L.distance,lt=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Di?lt=L.shadow.map.texture:lt=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)d+=Y.r*H,p+=Y.g*H,f+=Y.b*H;else if(L.isLightProbe){for(let J=0;J<9;J++)i.probe[J].addScaledVector(L.sh.coefficients[J],H);O++}else if(L.isSunLight){let J=t.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let nt=L.shadow,at=e.get(L);at.shadowIntensity=nt.intensity,at.shadowBias=nt.bias,at.shadowNormalBias=nt.normalBias,at.shadowRadius=nt.radius,at.shadowMapSize.copy(nt.mapSize).multiply(nt.getFrameExtents()),i.sunShadow[_]=at,i.sunShadowMap[_]=lt;let Et=nt.getViewportCount();for(let Ct=0;Ct<Et;Ct++)i.sunShadowMatrix[b+Ct]=nt.getMatrix(Ct),i.sunShadowCascade[b+Ct]=nt._cascadeData[Ct];b+=Et,_++}i.sun[m]=J,m++}else if(L.isDirectionalLight){let J=t.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let nt=L.shadow,at=e.get(L);at.shadowIntensity=nt.intensity,at.shadowBias=nt.bias,at.shadowNormalBias=nt.normalBias,at.shadowRadius=nt.radius,at.shadowMapSize=nt.mapSize,i.directionalShadow[x]=at,i.directionalShadowMap[x]=lt,i.directionalShadowMatrix[x]=L.shadow.matrix,I++}i.directional[x]=J,x++}else if(L.isSpotLight){let J=t.get(L);J.position.setFromMatrixPosition(L.matrixWorld),J.color.copy(Y).multiplyScalar(H),J.distance=$,J.coneCos=Math.cos(L.angle),J.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),J.decay=L.decay,i.spot[M]=J;let nt=L.shadow;if(L.map&&(i.spotLightMap[S]=L.map,S++,nt.updateMatrices(L),L.castShadow&&V++),i.spotLightMatrix[M]=nt.matrix,L.castShadow){let at=e.get(L);at.shadowIntensity=nt.intensity,at.shadowBias=nt.bias,at.shadowNormalBias=nt.normalBias,at.shadowRadius=nt.radius,at.shadowMapSize=nt.mapSize,i.spotShadow[M]=at,i.spotShadowMap[M]=lt,y++}M++}else if(L.isRectAreaLight){let J=t.get(L);J.color.copy(Y).multiplyScalar(H),J.halfWidth.set(L.width*.5,0,0),J.halfHeight.set(0,L.height*.5,0),i.rectArea[A]=J,A++}else if(L.isPointLight){let J=t.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),J.distance=L.distance,J.decay=L.decay,L.castShadow){let nt=L.shadow,at=e.get(L);at.shadowIntensity=nt.intensity,at.shadowBias=nt.bias,at.shadowNormalBias=nt.normalBias,at.shadowRadius=nt.radius,at.shadowMapSize=nt.mapSize,at.shadowCameraNear=nt.camera.near,at.shadowCameraFar=nt.camera.far,i.pointShadow[g]=at,i.pointShadowMap[g]=lt,i.pointShadowMatrix[g]=L.shadow.matrix,C++}i.point[g]=J,g++}else if(L.isHemisphereLight){let J=t.get(L);J.skyColor.copy(L.color).multiplyScalar(H),J.groundColor.copy(L.groundColor).multiplyScalar(H),i.hemi[w]=J,w++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=At.LTC_FLOAT_1,i.rectAreaLTC2=At.LTC_FLOAT_2):(i.rectAreaLTC1=At.LTC_HALF_1,i.rectAreaLTC2=At.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=p,i.ambient[2]=f;let z=i.hash;(z.sunLength!==m||z.directionalLength!==x||z.pointLength!==g||z.spotLength!==M||z.rectAreaLength!==A||z.hemiLength!==w||z.numSunShadows!==_||z.numDirectionalShadows!==I||z.numPointShadows!==C||z.numSpotShadows!==y||z.numSpotMaps!==S||z.numLightProbes!==O)&&(i.sun.length=m,i.directional.length=x,i.spot.length=M,i.rectArea.length=A,i.point.length=g,i.hemi.length=w,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=I,i.directionalShadowMap.length=I,i.directionalShadowMatrix.length=I,i.pointShadow.length=C,i.pointShadowMap.length=C,i.pointShadowMatrix.length=C,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+S-V,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=V,i.numLightProbes=O,z.sunLength=m,z.directionalLength=x,z.pointLength=g,z.spotLength=M,z.rectAreaLength=A,z.hemiLength=w,z.numSunShadows=_,z.numDirectionalShadows=I,z.numPointShadows=C,z.numSpotShadows=y,z.numSpotMaps=S,z.numLightProbes=O,i.version=Ty++)}function l(c,d){let p=0,f=0,m=0,_=0,b=0,x=0,g=d.matrixWorldInverse;for(let M=0,A=c.length;M<A;M++){let w=c[M];if(w.isSunLight){let I=i.sun[p];I.direction.setFromMatrixPosition(w.matrixWorld),I.direction.transformDirection(g),p++}else if(w.isDirectionalLight){let I=i.directional[f];I.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(g),f++}else if(w.isSpotLight){let I=i.spot[_];I.position.setFromMatrixPosition(w.matrixWorld),I.position.applyMatrix4(g),I.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(g),_++}else if(w.isRectAreaLight){let I=i.rectArea[b];I.position.setFromMatrixPosition(w.matrixWorld),I.position.applyMatrix4(g),a.identity(),r.copy(w.matrixWorld),r.premultiply(g),a.extractRotation(r),I.halfWidth.set(w.width*.5,0,0),I.halfHeight.set(0,w.height*.5,0),I.halfWidth.applyMatrix4(a),I.halfHeight.applyMatrix4(a),b++}else if(w.isPointLight){let I=i.point[m];I.position.setFromMatrixPosition(w.matrixWorld),I.position.applyMatrix4(g),m++}else if(w.isHemisphereLight){let I=i.hemi[x];I.direction.setFromMatrixPosition(w.matrixWorld),I.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:i}}function cf(n){let t=new wy(n),e=[],i=[],s=[];function r(p){d.camera=p,e.length=0,i.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):e.push(p)}function o(p){i.push(p)}function l(){t.setup(e),s.sort((p,f)=>p.priority-f.priority||p.id-f.id)}function c(p){t.setupView(e,p)}let d={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Ry(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new cf(n),t.set(s,[o])):r>=a.length?(o=new cf(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Cy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Py=`uniform sampler2D shadow_pass;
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
}`,Iy=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],Ly=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],hf=new ve,Yr=new q,yh=new q;function Dy(n,t,e){let i=new Ti,s=new pt,r=new pt,a=new Te,o=new Mo,l=new bo,c={},d=e.maxTextureSize,p={[Li]:tn,[tn]:Li,[wn]:wn},f=new $n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:Cy,fragmentShader:Py}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let _=new an;_.setAttribute("position",new Tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new An(_,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zr;let g=this.type;this.render=function(C,y,S){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||C.length===0)return;this.type===Ku&&(Vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=zr);let V=n.getRenderTarget(),O=n.getActiveCubeFace(),z=n.getActiveMipmapLevel(),Z=n.state;Z.setBlending(Yi),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let Q=g!==this.type;Q&&y.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(Y=>Y.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,Y=C.length;L<Y;L++){let H=C[L],$=H.shadow;if($===void 0){Vt("WebGLShadowMap:",H,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let lt=$.getFrameExtents();s.multiply(lt),r.copy($.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/lt.x),s.x=r.x*lt.x,$.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/lt.y),s.y=r.y*lt.y,$.mapSize.y=r.y));let J=n.state.buffers.depth.getReversed();if($.camera._reversedDepth=J,$.map===null||Q===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===ks){if(H.isPointLight){Vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new xn(s.x,s.y,{format:Di,type:Fn,minFilter:Qe,magFilter:Qe,generateMipmaps:!1}),$.map.texture.name=H.name+".shadowMap",$.map.depthTexture=new ci(s.x,s.y,Un),$.map.depthTexture.name=H.name+".shadowMapDepth",$.map.depthTexture.format=ai,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=ze,$.map.depthTexture.magFilter=ze}else H.isPointLight?($.map=new Zr(s.x),$.map.depthTexture=new vr(s.x,On)):($.map=new xn(s.x,s.y),$.map.depthTexture=new ci(s.x,s.y,On)),$.map.depthTexture.name=H.name+".shadowMap",$.map.depthTexture.format=ai,this.type===zr?($.map.depthTexture.compareFunction=J?th:Qc,$.map.depthTexture.minFilter=Qe,$.map.depthTexture.magFilter=Qe):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=ze,$.map.depthTexture.magFilter=ze);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let nt=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();H.isPointLight!==!0&&$.updateMatrices(H,S);let at=($.camera.layers.mask&4294967294)!==0?$.camera.layers:S.layers;for(let Et=0;Et<nt;Et++){let Ct=$.getCamera(Et);if(H.isPointLight){let j=$.camera,ut=$.matrix,mt=H.distance||j.far;mt!==j.far&&(j.far=mt,j.updateProjectionMatrix()),Yr.setFromMatrixPosition(H.matrixWorld),j.position.copy(Yr),yh.copy(j.position),yh.add(Iy[Et]),j.up.copy(Ly[Et]),j.lookAt(yh),j.updateMatrixWorld(),ut.makeTranslation(-Yr.x,-Yr.y,-Yr.z),hf.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),$._frustum.setFromProjectionMatrix(hf,j.coordinateSystem,j.reversedDepth)}if($.map.isWebGLCubeRenderTarget)n.setRenderTarget($.map,Et),n.clear();else{Et===0&&(n.setRenderTarget($.map),n.clear());let j=$.getViewport(Et);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),Z.viewport(a)}i=$.getFrustum(Et),w(y,S,Ct,H,at,this.type)}$.isPointLightShadow!==!0&&this.type===ks&&M($,S),$.needsUpdate=!1}g=this.type,x.needsUpdate=!1,n.setRenderTarget(V,O,z)};function M(C,y){let S=t.update(b);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,m.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),C.mapPass===null?C.mapPass=new xn(s.x,s.y,{format:Di,type:Fn}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),f.uniforms.shadow_pass.value=C.map.depthTexture,f.uniforms.resolution.value.set(C.map.width,C.map.height),f.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(y,null,S,f,b,null),m.uniforms.shadow_pass.value=C.mapPass.texture,m.uniforms.resolution.value.set(C.map.width,C.map.height),m.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(y,null,S,m,b,null)}function A(C,y,S,V){let O=null,z=S.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(z!==void 0)O=z;else if(O=S.isPointLight===!0?l:o,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let Z=O.uuid,Q=y.uuid,L=c[Z];L===void 0&&(L={},c[Z]=L);let Y=L[Q];Y===void 0&&(Y=O.clone(),L[Q]=Y,y.addEventListener("dispose",I)),O=Y}if(O.visible=y.visible,O.wireframe=y.wireframe,V===ks?O.side=y.shadowSide!==null?y.shadowSide:y.side:O.side=y.shadowSide!==null?y.shadowSide:p[y.side],O.alphaMap=y.alphaMap,O.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,O.map=y.map,O.clipShadows=y.clipShadows,O.clippingPlanes=y.clippingPlanes,O.clipIntersection=y.clipIntersection,O.displacementMap=y.displacementMap,O.displacementScale=y.displacementScale,O.displacementBias=y.displacementBias,O.wireframeLinewidth=y.wireframeLinewidth,O.linewidth=y.linewidth,S.isPointLight===!0&&O.isMeshDistanceMaterial===!0){let Z=n.properties.get(O);Z.light=S}return O}function w(C,y,S,V,O,z){if(C.visible===!1)return;if(C.layers.test(O)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&z===ks)&&(!C.frustumCulled||C.intersectsFrustum(i))){C.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,C.matrixWorld);let L=t.update(C),Y=C.material;if(Array.isArray(Y)){let H=L.groups;for(let $=0,lt=H.length;$<lt;$++){let J=H[$],nt=Y[J.materialIndex];if(nt&&nt.visible){let at=A(C,nt,V,z);C.onBeforeShadow(n,C,y,S,L,at,J),n.renderBufferDirect(S,null,L,at,C,J),C.onAfterShadow(n,C,y,S,L,at,J)}}}else if(Y.visible){let H=A(C,Y,V,z);C.onBeforeShadow(n,C,y,S,L,H,null),n.renderBufferDirect(S,null,L,H,C,null),C.onAfterShadow(n,C,y,S,L,H,null)}}let Q=C.children;for(let L=0,Y=Q.length;L<Y;L++)w(Q[L],y,S,V,O,z)}function I(C){C.target.removeEventListener("dispose",I);for(let S in c){let V=c[S],O=C.target.uuid;O in V&&(V[O].dispose(),delete V[O])}}}function Ny(n,t){function e(){let E=!1,F=new Te,G=null,ot=new Te(0,0,0,0);return{setMask:function(rt){G!==rt&&!E&&(n.colorMask(rt,rt,rt,rt),G=rt)},setLocked:function(rt){E=rt},setClear:function(rt,ht,ft,It,dt){dt===!0&&(rt*=It,ht*=It,ft*=It),F.set(rt,ht,ft,It),ot.equals(F)===!1&&(n.clearColor(rt,ht,ft,It),ot.copy(F))},reset:function(){E=!1,G=null,ot.set(-1,0,0,0)}}}function i(){let E=!1,F=!1,G=null,ot=null,rt=null;return{setReversed:function(ht){if(F!==ht){let ft=t.get("EXT_clip_control");ht?ft.clipControlEXT(ft.LOWER_LEFT_EXT,ft.ZERO_TO_ONE_EXT):ft.clipControlEXT(ft.LOWER_LEFT_EXT,ft.NEGATIVE_ONE_TO_ONE_EXT),F=ht;let It=rt;rt=null,this.setClear(It)}},getReversed:function(){return F},setTest:function(ht){ht?yt(n.DEPTH_TEST):Ut(n.DEPTH_TEST)},setMask:function(ht){G!==ht&&!E&&(n.depthMask(ht),G=ht)},setFunc:function(ht){if(F&&(ht=Ld[ht]),ot!==ht){switch(ht){case Ya:n.depthFunc(n.NEVER);break;case ja:n.depthFunc(n.ALWAYS);break;case Za:n.depthFunc(n.LESS);break;case Ts:n.depthFunc(n.LEQUAL);break;case Ja:n.depthFunc(n.EQUAL);break;case Ka:n.depthFunc(n.GEQUAL);break;case Qa:n.depthFunc(n.GREATER);break;case to:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ot=ht}},setLocked:function(ht){E=ht},setClear:function(ht){rt!==ht&&(rt=ht,F&&(ht=1-ht),n.clearDepth(ht))},reset:function(){E=!1,G=null,ot=null,rt=null,F=!1}}}function s(){let E=!1,F=null,G=null,ot=null,rt=null,ht=null,ft=null,It=null,dt=null;return{setTest:function(Tt){E||(Tt?yt(n.STENCIL_TEST):Ut(n.STENCIL_TEST))},setMask:function(Tt){F!==Tt&&!E&&(n.stencilMask(Tt),F=Tt)},setFunc:function(Tt,kt,gt){(G!==Tt||ot!==kt||rt!==gt)&&(n.stencilFunc(Tt,kt,gt),G=Tt,ot=kt,rt=gt)},setOp:function(Tt,kt,gt){(ht!==Tt||ft!==kt||It!==gt)&&(n.stencilOp(Tt,kt,gt),ht=Tt,ft=kt,It=gt)},setLocked:function(Tt){E=Tt},setClear:function(Tt){dt!==Tt&&(n.clearStencil(Tt),dt=Tt)},reset:function(){E=!1,F=null,G=null,ot=null,rt=null,ht=null,ft=null,It=null,dt=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,d={},p={},f={},m=new WeakMap,_=[],b=null,x=!1,g=null,M=null,A=null,w=null,I=null,C=null,y=null,S=new Jt(0,0,0),V=0,O=!1,z=null,Z=null,Q=null,L=null,Y=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,lt=0,J=n.getParameter(n.VERSION);J.indexOf("WebGL")!==-1?(lt=parseFloat(/^WebGL (\d)/.exec(J)[1]),$=lt>=1):J.indexOf("OpenGL ES")!==-1&&(lt=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),$=lt>=2);let nt=null,at={},Et=n.getParameter(n.SCISSOR_BOX),Ct=n.getParameter(n.VIEWPORT),j=new Te().fromArray(Et),ut=new Te().fromArray(Ct);function mt(E,F,G,ot){let rt=new Uint8Array(4),ht=n.createTexture();n.bindTexture(E,ht),n.texParameteri(E,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(E,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ft=0;ft<G;ft++)E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY?n.texImage3D(F,0,n.RGBA,1,1,ot,0,n.RGBA,n.UNSIGNED_BYTE,rt):n.texImage2D(F+ft,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,rt);return ht}let Lt={};Lt[n.TEXTURE_2D]=mt(n.TEXTURE_2D,n.TEXTURE_2D,1),Lt[n.TEXTURE_CUBE_MAP]=mt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Lt[n.TEXTURE_2D_ARRAY]=mt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Lt[n.TEXTURE_3D]=mt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),yt(n.DEPTH_TEST),a.setFunc(Ts),Rt(!1),vt(Ic),yt(n.CULL_FACE),xt(Yi);function yt(E){d[E]!==!0&&(n.enable(E),d[E]=!0)}function Ut(E){d[E]!==!1&&(n.disable(E),d[E]=!1)}function ge(E,F){return f[E]!==F?(n.bindFramebuffer(E,F),f[E]=F,E===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=F),E===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=F),!0):!1}function Gt(E,F){let G=_,ot=!1;if(E){G=m.get(F),G===void 0&&(G=[],m.set(F,G));let rt=E.textures;if(G.length!==rt.length||G[0]!==n.COLOR_ATTACHMENT0){for(let ht=0,ft=rt.length;ht<ft;ht++)G[ht]=n.COLOR_ATTACHMENT0+ht;G.length=rt.length,ot=!0}}else G[0]!==n.BACK&&(G[0]=n.BACK,ot=!0);ot&&n.drawBuffers(G)}function Ht(E){return b!==E?(n.useProgram(E),b=E,!0):!1}let Qt={[ji]:n.FUNC_ADD,[td]:n.FUNC_SUBTRACT,[ed]:n.FUNC_REVERSE_SUBTRACT};Qt[nd]=n.MIN,Qt[id]=n.MAX;let ct={[sd]:n.ZERO,[rd]:n.ONE,[ad]:n.SRC_COLOR,[Oc]:n.SRC_ALPHA,[dd]:n.SRC_ALPHA_SATURATE,[hd]:n.DST_COLOR,[ld]:n.DST_ALPHA,[od]:n.ONE_MINUS_SRC_COLOR,[Uc]:n.ONE_MINUS_SRC_ALPHA,[ud]:n.ONE_MINUS_DST_COLOR,[cd]:n.ONE_MINUS_DST_ALPHA,[fd]:n.CONSTANT_COLOR,[pd]:n.ONE_MINUS_CONSTANT_COLOR,[md]:n.CONSTANT_ALPHA,[gd]:n.ONE_MINUS_CONSTANT_ALPHA};function xt(E,F,G,ot,rt,ht,ft,It,dt,Tt){if(E===Yi){x===!0&&(Ut(n.BLEND),x=!1);return}if(x===!1&&(yt(n.BLEND),x=!0),E!==Qu){if(E!==g||Tt!==O){if((M!==ji||I!==ji)&&(n.blendEquation(n.FUNC_ADD),M=ji,I=ji),Tt)switch(E){case zs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Lc:n.blendFunc(n.ONE,n.ONE);break;case Dc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Nc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Wt("WebGLState: Invalid blending: ",E);break}else switch(E){case zs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Lc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Dc:Wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nc:Wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Wt("WebGLState: Invalid blending: ",E);break}A=null,w=null,C=null,y=null,S.set(0,0,0),V=0,g=E,O=Tt}return}rt=rt||F,ht=ht||G,ft=ft||ot,(F!==M||rt!==I)&&(n.blendEquationSeparate(Qt[F],Qt[rt]),M=F,I=rt),(G!==A||ot!==w||ht!==C||ft!==y)&&(n.blendFuncSeparate(ct[G],ct[ot],ct[ht],ct[ft]),A=G,w=ot,C=ht,y=ft),(It.equals(S)===!1||dt!==V)&&(n.blendColor(It.r,It.g,It.b,dt),S.copy(It),V=dt),g=E,O=!1}function _t(E,F){E.side===wn?Ut(n.CULL_FACE):yt(n.CULL_FACE);let G=E.side===tn;F&&(G=!G),Rt(G),E.blending===zs&&E.transparent===!1?xt(Yi):xt(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),a.setFunc(E.depthFunc),a.setTest(E.depthTest),a.setMask(E.depthWrite),r.setMask(E.colorWrite);let ot=E.stencilWrite;o.setTest(ot),ot&&(o.setMask(E.stencilWriteMask),o.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),o.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),Ft(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?yt(n.SAMPLE_ALPHA_TO_COVERAGE):Ut(n.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(E){z!==E&&(E?n.frontFace(n.CW):n.frontFace(n.CCW),z=E)}function vt(E){E!==Zu?(yt(n.CULL_FACE),E!==Z&&(E===Ic?n.cullFace(n.BACK):E===Ju?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ut(n.CULL_FACE),Z=E}function $t(E){E!==Q&&($&&n.lineWidth(E),Q=E)}function Ft(E,F,G){E?(yt(n.POLYGON_OFFSET_FILL),(L!==F||Y!==G)&&(L=F,Y=G,a.getReversed()&&(F=-F,G=-G),n.polygonOffset(F,G))):Ut(n.POLYGON_OFFSET_FILL)}function te(E){E?yt(n.SCISSOR_TEST):Ut(n.SCISSOR_TEST)}function ee(E){E===void 0&&(E=n.TEXTURE0+H-1),nt!==E&&(n.activeTexture(E),nt=E)}function he(E,F,G){G===void 0&&(nt===null?G=n.TEXTURE0+H-1:G=nt);let ot=at[G];ot===void 0&&(ot={type:void 0,texture:void 0},at[G]=ot),(ot.type!==E||ot.texture!==F)&&(nt!==G&&(n.activeTexture(G),nt=G),n.bindTexture(E,F||Lt[E]),ot.type=E,ot.texture=F)}function X(){let E=at[nt];E!==void 0&&E.type!==void 0&&(n.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)}function fe(){try{n.compressedTexImage2D(...arguments)}catch(E){Wt("WebGLState:",E)}}function ne(){try{n.compressedTexImage3D(...arguments)}catch(E){Wt("WebGLState:",E)}}function _e(){try{n.texSubImage2D(...arguments)}catch(E){Wt("WebGLState:",E)}}function Mt(){try{n.texSubImage3D(...arguments)}catch(E){Wt("WebGLState:",E)}}function we(){try{n.compressedTexSubImage2D(...arguments)}catch(E){Wt("WebGLState:",E)}}function zt(){try{n.compressedTexSubImage3D(...arguments)}catch(E){Wt("WebGLState:",E)}}function B(){try{n.texStorage2D(...arguments)}catch(E){Wt("WebGLState:",E)}}function u(){try{n.texStorage3D(...arguments)}catch(E){Wt("WebGLState:",E)}}function h(){try{n.texImage2D(...arguments)}catch(E){Wt("WebGLState:",E)}}function v(){try{n.texImage3D(...arguments)}catch(E){Wt("WebGLState:",E)}}function P(E){return p[E]!==void 0?p[E]:n.getParameter(E)}function T(E,F){p[E]!==F&&(n.pixelStorei(E,F),p[E]=F)}function k(E){j.equals(E)===!1&&(n.scissor(E.x,E.y,E.z,E.w),j.copy(E))}function U(E){ut.equals(E)===!1&&(n.viewport(E.x,E.y,E.z,E.w),ut.copy(E))}function N(E,F){let G=c.get(F);G===void 0&&(G=new WeakMap,c.set(F,G));let ot=G.get(E);ot===void 0&&(ot=n.getUniformBlockIndex(F,E.name),n.uniformBlockBinding(F,ot,ot),G.set(E,ot))}function D(E,F,G){let rt=c.get(F).get(E);l[rt]!==G&&(n.bindBufferBase(n.UNIFORM_BUFFER,rt,G),l[rt]=G)}function et(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},p={},nt=null,at={},f={},l={},m=new WeakMap,_=[],b=null,x=!1,g=null,M=null,A=null,w=null,I=null,C=null,y=null,S=new Jt(0,0,0),V=0,O=!1,z=null,Z=null,Q=null,L=null,Y=null,j.set(0,0,n.canvas.width,n.canvas.height),ut.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:yt,disable:Ut,bindFramebuffer:ge,drawBuffers:Gt,useProgram:Ht,setBlending:xt,setMaterial:_t,setFlipSided:Rt,setCullFace:vt,setLineWidth:$t,setPolygonOffset:Ft,setScissorTest:te,activeTexture:ee,bindTexture:he,unbindTexture:X,compressedTexImage2D:fe,compressedTexImage3D:ne,texImage2D:h,texImage3D:v,pixelStorei:T,getParameter:P,updateUBOMapping:N,uniformBlockBinding:D,texStorage2D:B,texStorage3D:u,texSubImage2D:_e,texSubImage3D:Mt,compressedTexSubImage2D:we,compressedTexSubImage3D:zt,scissor:k,viewport:U,reset:et}}function Oy(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,d=new WeakMap,p=new Set,f,m=new WeakMap,_=new Set,b=new FinalizationRegistry(u=>_.delete(u)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(u,h){return x?new OffscreenCanvas(u,h):pr("canvas")}function M(u,h,v){let P=1,T=B(u);if((T.width>v||T.height>v)&&(P=v/Math.max(T.width,T.height)),P<1)if(typeof HTMLImageElement<"u"&&u instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&u instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&u instanceof ImageBitmap||typeof VideoFrame<"u"&&u instanceof VideoFrame){let k=Math.floor(P*T.width),U=Math.floor(P*T.height);f===void 0&&(f=g(k,U));let N=h?g(k,U):f;return N.width=k,N.height=U,N.getContext("2d").drawImage(u,0,0,k,U),Vt("WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+k+"x"+U+")."),N}else return"data"in u&&Vt("WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),u;return u}function A(u){return u.generateMipmaps}function w(u){n.generateMipmap(u)}function I(u){return u.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:u.isWebGL3DRenderTarget?n.TEXTURE_3D:u.isWebGLArrayRenderTarget||u.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function C(u,h,v,P,T,k=!1){if(u!==null){if(n[u]!==void 0)return n[u];Vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+u+"'")}let U;P&&(U=t.get("EXT_texture_norm16"),U||Vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let N=h;if(h===n.RED&&(v===n.FLOAT&&(N=n.R32F),v===n.HALF_FLOAT&&(N=n.R16F),v===n.UNSIGNED_BYTE&&(N=n.R8),v===n.UNSIGNED_SHORT&&U&&(N=U.R16_EXT),v===n.SHORT&&U&&(N=U.R16_SNORM_EXT)),h===n.RED_INTEGER&&(v===n.UNSIGNED_BYTE&&(N=n.R8UI),v===n.UNSIGNED_SHORT&&(N=n.R16UI),v===n.UNSIGNED_INT&&(N=n.R32UI),v===n.BYTE&&(N=n.R8I),v===n.SHORT&&(N=n.R16I),v===n.INT&&(N=n.R32I)),h===n.RG&&(v===n.FLOAT&&(N=n.RG32F),v===n.HALF_FLOAT&&(N=n.RG16F),v===n.UNSIGNED_BYTE&&(N=n.RG8),v===n.UNSIGNED_SHORT&&U&&(N=U.RG16_EXT),v===n.SHORT&&U&&(N=U.RG16_SNORM_EXT)),h===n.RG_INTEGER&&(v===n.UNSIGNED_BYTE&&(N=n.RG8UI),v===n.UNSIGNED_SHORT&&(N=n.RG16UI),v===n.UNSIGNED_INT&&(N=n.RG32UI),v===n.BYTE&&(N=n.RG8I),v===n.SHORT&&(N=n.RG16I),v===n.INT&&(N=n.RG32I)),h===n.RGB_INTEGER&&(v===n.UNSIGNED_BYTE&&(N=n.RGB8UI),v===n.UNSIGNED_SHORT&&(N=n.RGB16UI),v===n.UNSIGNED_INT&&(N=n.RGB32UI),v===n.BYTE&&(N=n.RGB8I),v===n.SHORT&&(N=n.RGB16I),v===n.INT&&(N=n.RGB32I)),h===n.RGBA_INTEGER&&(v===n.UNSIGNED_BYTE&&(N=n.RGBA8UI),v===n.UNSIGNED_SHORT&&(N=n.RGBA16UI),v===n.UNSIGNED_INT&&(N=n.RGBA32UI),v===n.BYTE&&(N=n.RGBA8I),v===n.SHORT&&(N=n.RGBA16I),v===n.INT&&(N=n.RGBA32I)),h===n.RGB&&(v===n.UNSIGNED_SHORT&&U&&(N=U.RGB16_EXT),v===n.SHORT&&U&&(N=U.RGB16_SNORM_EXT),v===n.UNSIGNED_INT_5_9_9_9_REV&&(N=n.RGB9_E5),v===n.UNSIGNED_INT_10F_11F_11F_REV&&(N=n.R11F_G11F_B10F)),h===n.RGBA){let D=k?fr:ae.getTransfer(T);v===n.FLOAT&&(N=n.RGBA32F),v===n.HALF_FLOAT&&(N=n.RGBA16F),v===n.UNSIGNED_BYTE&&(N=D===xe?n.SRGB8_ALPHA8:n.RGBA8),v===n.UNSIGNED_SHORT&&U&&(N=U.RGBA16_EXT),v===n.SHORT&&U&&(N=U.RGBA16_SNORM_EXT),v===n.UNSIGNED_SHORT_4_4_4_4&&(N=n.RGBA4),v===n.UNSIGNED_SHORT_5_5_5_1&&(N=n.RGB5_A1)}return(N===n.R16F||N===n.R32F||N===n.RG16F||N===n.RG32F||N===n.RGBA16F||N===n.RGBA32F)&&t.get("EXT_color_buffer_float"),N}function y(u,h){let v;return u?h===null||h===On||h===Ji?v=n.DEPTH24_STENCIL8:h===Un?v=n.DEPTH32F_STENCIL8:h===Vs&&(v=n.DEPTH24_STENCIL8,Vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):h===null||h===On||h===Ji?v=n.DEPTH_COMPONENT24:h===Un?v=n.DEPTH_COMPONENT32F:h===Vs&&(v=n.DEPTH_COMPONENT16),v}function S(u,h){return A(u)===!0||u.isFramebufferTexture&&u.minFilter!==ze&&u.minFilter!==Qe?Math.log2(Math.max(h.width,h.height))+1:u.mipmaps.length>0?u.mipmaps.length:u.isCompressedTexture&&Array.isArray(u.image)?h.mipmaps.length:1}function V(u){let h=new WeakRef(u);i.get(u).__ref=h,_.add(h),b.register(u,h,h)}function O(u){let h=i.get(u).__ref;h!==void 0&&(_.delete(h),b.unregister(h))}function z(u){Q(u.target)}function Z(u){L(u.target)}function Q(u){u.removeEventListener("dispose",z),O(u),H(u),u.isVideoTexture&&d.delete(u),u.isHTMLTexture&&p.delete(u)}function L(u){u.removeEventListener("dispose",Z),O(u),lt(u)}function Y(){for(let u of _){let h=u.deref();h!==void 0&&(h.isRenderTarget===!0?L(h):Q(h))}_.clear(),p.clear()}function H(u){let h=i.get(u);if(h.__webglInit===void 0)return;let v=u.source,P=m.get(v);if(P){let T=P[h.__cacheKey];T.usedTimes--,T.usedTimes===0&&$(u),Object.keys(P).length===0&&m.delete(v)}i.remove(u)}function $(u){let h=i.get(u);n.deleteTexture(h.__webglTexture);let v=u.source,P=m.get(v);delete P[h.__cacheKey],a.memory.textures--}function lt(u){let h=i.get(u);h.__depthDisposeCallback&&h.__depthDisposeCallback();let v=u.depthTexture;if(v&&v.renderTarget===u&&Q(v),u.isWebGLCubeRenderTarget)for(let T=0;T<6;T++){if(Array.isArray(h.__webglFramebuffer[T]))for(let k=0;k<h.__webglFramebuffer[T].length;k++)n.deleteFramebuffer(h.__webglFramebuffer[T][k]);else n.deleteFramebuffer(h.__webglFramebuffer[T]);h.__webglDepthbuffer&&n.deleteRenderbuffer(h.__webglDepthbuffer[T])}else{if(Array.isArray(h.__webglFramebuffer))for(let T=0;T<h.__webglFramebuffer.length;T++)n.deleteFramebuffer(h.__webglFramebuffer[T]);else n.deleteFramebuffer(h.__webglFramebuffer);if(h.__webglDepthbuffer&&n.deleteRenderbuffer(h.__webglDepthbuffer),h.__webglMultisampledFramebuffer&&n.deleteFramebuffer(h.__webglMultisampledFramebuffer),h.__webglColorRenderbuffer)for(let T=0;T<h.__webglColorRenderbuffer.length;T++)h.__webglColorRenderbuffer[T]&&n.deleteRenderbuffer(h.__webglColorRenderbuffer[T]);h.__webglDepthRenderbuffer&&n.deleteRenderbuffer(h.__webglDepthRenderbuffer)}let P=u.textures;for(let T=0,k=P.length;T<k;T++){let U=i.get(P[T]);U.__webglTexture&&(n.deleteTexture(U.__webglTexture),a.memory.textures--),i.remove(P[T])}i.remove(u)}let J=0;function nt(){J=0}function at(){return J}function Et(u){J=u}function Ct(){let u=J;return u>=s.maxTextures&&Vt("WebGLTextures: Trying to use "+(u+1)+" texture units while this GPU supports only "+s.maxTextures),J+=1,u}function j(u){let h=[];return h.push(u.wrapS),h.push(u.wrapT),h.push(u.wrapR||0),h.push(u.magFilter),h.push(u.minFilter),h.push(u.anisotropy),h.push(u.internalFormat),h.push(u.format),h.push(u.type),h.push(u.generateMipmaps),h.push(u.mipmapsAutoUpdate),h.push(u.premultiplyAlpha),h.push(u.flipY),h.push(u.unpackAlignment),h.push(u.colorSpace),h.join()}function ut(u,h){let v=i.get(u);if(u.isVideoTexture&&we(u),u.isRenderTargetTexture===!1&&u.isExternalTexture!==!0&&u.version>0&&v.__version!==u.version){let P=u.image;if(P===null)Vt("WebGLRenderer: Texture marked for update but no image data found.");else if(P.complete===!1)Vt("WebGLRenderer: Texture marked for update but image is incomplete");else{_t(v,u,h);return}}else u.isExternalTexture&&(v.__webglTexture=u.sourceTexture?u.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,v.__webglTexture,n.TEXTURE0+h)}function mt(u,h){let v=i.get(u);if(u.isRenderTargetTexture===!1&&u.version>0&&v.__version!==u.version){_t(v,u,h);return}else u.isExternalTexture&&(v.__webglTexture=u.sourceTexture?u.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,v.__webglTexture,n.TEXTURE0+h)}function Lt(u,h){let v=i.get(u);if(u.isRenderTargetTexture===!1&&u.version>0&&v.__version!==u.version){_t(v,u,h);return}e.bindTexture(n.TEXTURE_3D,v.__webglTexture,n.TEXTURE0+h)}function yt(u,h){let v=i.get(u);if(u.version>0&&v.__version!==u.version){Rt(v,u,h);return}e.bindTexture(n.TEXTURE_CUBE_MAP,v.__webglTexture,n.TEXTURE0+h)}let Ut={[eo]:n.REPEAT,[Wn]:n.CLAMP_TO_EDGE,[no]:n.MIRRORED_REPEAT},ge={[ze]:n.NEAREST,[yd]:n.NEAREST_MIPMAP_NEAREST,[Gr]:n.NEAREST_MIPMAP_LINEAR,[Qe]:n.LINEAR,[Bo]:n.LINEAR_MIPMAP_NEAREST,[ui]:n.LINEAR_MIPMAP_LINEAR},Gt={[Sd]:n.NEVER,[eh]:n.ALWAYS,[Ed]:n.LESS,[Qc]:n.LEQUAL,[Td]:n.EQUAL,[th]:n.GEQUAL,[Ad]:n.GREATER,[wd]:n.NOTEQUAL};function Ht(u,h){if(h.type===Un&&t.has("OES_texture_float_linear")===!1&&(h.magFilter===Qe||h.magFilter===Bo||h.magFilter===Gr||h.magFilter===ui||h.minFilter===Qe||h.minFilter===Bo||h.minFilter===Gr||h.minFilter===ui)&&Vt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(u,n.TEXTURE_WRAP_S,Ut[h.wrapS]),n.texParameteri(u,n.TEXTURE_WRAP_T,Ut[h.wrapT]),(u===n.TEXTURE_3D||u===n.TEXTURE_2D_ARRAY)&&n.texParameteri(u,n.TEXTURE_WRAP_R,Ut[h.wrapR]),n.texParameteri(u,n.TEXTURE_MAG_FILTER,ge[h.magFilter]),n.texParameteri(u,n.TEXTURE_MIN_FILTER,ge[h.minFilter]),h.compareFunction&&(n.texParameteri(u,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(u,n.TEXTURE_COMPARE_FUNC,Gt[h.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(h.magFilter===ze||h.minFilter!==Gr&&h.minFilter!==ui||h.type===Un&&t.has("OES_texture_float_linear")===!1)return;if(h.anisotropy>1||i.get(h).__currentAnisotropy){let v=t.get("EXT_texture_filter_anisotropic");n.texParameterf(u,v.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(h.anisotropy,s.getMaxAnisotropy())),i.get(h).__currentAnisotropy=h.anisotropy}}}function Qt(u,h){let v=!1;u.__webglInit===void 0&&(u.__webglInit=!0,h.addEventListener("dispose",z),V(h));let P=h.source,T=m.get(P);T===void 0&&(T={},m.set(P,T));let k=j(h);if(k!==u.__cacheKey){T[k]===void 0&&(T[k]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,v=!0),T[k].usedTimes++;let U=T[u.__cacheKey];U!==void 0&&(T[u.__cacheKey].usedTimes--,U.usedTimes===0&&$(h)),u.__cacheKey=k,u.__webglTexture=T[k].texture}return v}function ct(u,h,v){return Math.floor(Math.floor(u/v)/h)}function xt(u,h,v,P){let k=u.updateRanges;if(k.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,h.width,h.height,v,P,h.data);else{k.sort((E,F)=>E.start-F.start);let U=0;for(let E=1;E<k.length;E++){let F=k[U],G=k[E],ot=F.start+F.count,rt=ct(G.start,h.width,4),ht=ct(F.start,h.width,4);G.start<=ot+1&&rt===ht&&ct(G.start+G.count-1,h.width,4)===rt?F.count=Math.max(F.count,G.start+G.count-F.start):(++U,k[U]=G)}k.length=U+1;let N=e.getParameter(n.UNPACK_ROW_LENGTH),D=e.getParameter(n.UNPACK_SKIP_PIXELS),et=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,h.width);for(let E=0,F=k.length;E<F;E++){let G=k[E],ot=Math.floor(G.start/4),rt=Math.ceil(G.count/4),ht=ot%h.width,ft=Math.floor(ot/h.width),It=rt,dt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(n.UNPACK_SKIP_ROWS,ft),e.texSubImage2D(n.TEXTURE_2D,0,ht,ft,It,dt,v,P,h.data)}u.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,N),e.pixelStorei(n.UNPACK_SKIP_PIXELS,D),e.pixelStorei(n.UNPACK_SKIP_ROWS,et)}}function _t(u,h,v){let P=n.TEXTURE_2D;(h.isDataArrayTexture||h.isCompressedArrayTexture)&&(P=n.TEXTURE_2D_ARRAY),h.isData3DTexture&&(P=n.TEXTURE_3D);let T=Qt(u,h),k=h.source;e.bindTexture(P,u.__webglTexture,n.TEXTURE0+v);let U=i.get(k);if(k.version!==U.__version||T===!0){if(e.activeTexture(n.TEXTURE0+v),(typeof ImageBitmap<"u"&&h.image instanceof ImageBitmap)===!1){let dt=ae.getPrimaries(ae.workingColorSpace),Tt=h.colorSpace===fi?null:ae.getPrimaries(h.colorSpace),kt=h.colorSpace===fi||dt===Tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,h.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt)}e.pixelStorei(n.UNPACK_ALIGNMENT,h.unpackAlignment);let D=M(h.image,!1,s.maxTextureSize);D=zt(h,D);let et=r.convert(h.format,h.colorSpace),E=r.convert(h.type),F=C(h.internalFormat,et,E,h.normalized,h.colorSpace,h.isVideoTexture);Ht(P,h);let G,ot=h.mipmaps,rt=h.isVideoTexture!==!0,ht=U.__version===void 0||T===!0,ft=k.dataReady,It=S(h,D);if(h.isDepthTexture)F=y(h.format===di,h.type),ht&&(rt?e.texStorage2D(n.TEXTURE_2D,1,F,D.width,D.height):e.texImage2D(n.TEXTURE_2D,0,F,D.width,D.height,0,et,E,null));else if(h.isDataTexture)if(ot.length>0){rt&&ht&&e.texStorage2D(n.TEXTURE_2D,It,F,ot[0].width,ot[0].height);for(let dt=0,Tt=ot.length;dt<Tt;dt++)G=ot[dt],rt?ft&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,G.width,G.height,et,E,G.data):e.texImage2D(n.TEXTURE_2D,dt,F,G.width,G.height,0,et,E,G.data);h.generateMipmaps=!1}else rt?(ht&&e.texStorage2D(n.TEXTURE_2D,It,F,D.width,D.height),ft&&xt(h,D,et,E)):e.texImage2D(n.TEXTURE_2D,0,F,D.width,D.height,0,et,E,D.data);else if(h.isCompressedTexture)if(h.isCompressedArrayTexture){rt&&ht&&e.texStorage3D(n.TEXTURE_2D_ARRAY,It,F,ot[0].width,ot[0].height,D.depth);for(let dt=0,Tt=ot.length;dt<Tt;dt++)if(G=ot[dt],h.format!==Bn)if(et!==null)if(rt){if(ft)if(h.layerUpdates.size>0){let kt=dh(G.width,G.height,h.format,h.type);for(let gt of h.layerUpdates){let jt=G.data.subarray(gt*kt/G.data.BYTES_PER_ELEMENT,(gt+1)*kt/G.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,gt,G.width,G.height,1,et,jt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,0,G.width,G.height,D.depth,et,G.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,dt,F,G.width,G.height,D.depth,0,G.data,0,0);else Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?ft&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,0,G.width,G.height,D.depth,et,E,G.data):e.texImage3D(n.TEXTURE_2D_ARRAY,dt,F,G.width,G.height,D.depth,0,et,E,G.data);h.layerUpdates.size>0&&h.clearLayerUpdates()}else{rt&&ht&&e.texStorage2D(n.TEXTURE_2D,It,F,ot[0].width,ot[0].height);for(let dt=0,Tt=ot.length;dt<Tt;dt++)G=ot[dt],h.format!==Bn?et!==null?rt?ft&&e.compressedTexSubImage2D(n.TEXTURE_2D,dt,0,0,G.width,G.height,et,G.data):e.compressedTexImage2D(n.TEXTURE_2D,dt,F,G.width,G.height,0,G.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?ft&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,G.width,G.height,et,E,G.data):e.texImage2D(n.TEXTURE_2D,dt,F,G.width,G.height,0,et,E,G.data)}else if(h.isDataArrayTexture)if(rt){if(ht&&e.texStorage3D(n.TEXTURE_2D_ARRAY,It,F,D.width,D.height,D.depth),ft)if(h.layerUpdates.size>0){let dt=dh(D.width,D.height,h.format,h.type);for(let Tt of h.layerUpdates){let kt=D.data.subarray(Tt*dt/D.data.BYTES_PER_ELEMENT,(Tt+1)*dt/D.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Tt,D.width,D.height,1,et,E,kt)}h.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,D.width,D.height,D.depth,et,E,D.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,F,D.width,D.height,D.depth,0,et,E,D.data);else if(h.isData3DTexture)rt?(ht&&e.texStorage3D(n.TEXTURE_3D,It,F,D.width,D.height,D.depth),ft&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,D.width,D.height,D.depth,et,E,D.data)):e.texImage3D(n.TEXTURE_3D,0,F,D.width,D.height,D.depth,0,et,E,D.data);else if(h.isFramebufferTexture){if(ht)if(rt)e.texStorage2D(n.TEXTURE_2D,It,F,D.width,D.height);else{let dt=D.width,Tt=D.height;for(let kt=0;kt<It;kt++)e.texImage2D(n.TEXTURE_2D,kt,F,dt,Tt,0,et,E,null),dt>>=1,Tt>>=1}}else if(h.isHTMLTexture){if("texElementImage2D"in n){let dt=n.canvas;if(dt.hasAttribute("layoutsubtree")||dt.setAttribute("layoutsubtree","true"),D.parentNode!==dt){dt.appendChild(D),p.add(h),dt.onpaint=Tt=>{let kt=Tt.changedElements;for(let gt of p)kt.includes(gt.image)&&(gt.needsUpdate=!0)},dt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,D);else{let kt=n.RGBA,gt=n.RGBA,jt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,kt,gt,jt,D)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ot.length>0){if(rt&&ht){let dt=B(ot[0]);e.texStorage2D(n.TEXTURE_2D,It,F,dt.width,dt.height)}for(let dt=0,Tt=ot.length;dt<Tt;dt++)G=ot[dt],rt?ft&&e.texSubImage2D(n.TEXTURE_2D,dt,0,0,et,E,G):e.texImage2D(n.TEXTURE_2D,dt,F,et,E,G);h.generateMipmaps=!1}else if(rt){if(ht){let dt=B(D);e.texStorage2D(n.TEXTURE_2D,It,F,dt.width,dt.height)}ft&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,et,E,D)}else e.texImage2D(n.TEXTURE_2D,0,F,et,E,D);A(h)&&h.mipmapsAutoUpdate===!0&&w(P),U.__version=k.version,h.onUpdate&&h.onUpdate(h)}u.__version=h.version}function Rt(u,h,v){if(h.image.length!==6)return;let P=Qt(u,h),T=h.source;e.bindTexture(n.TEXTURE_CUBE_MAP,u.__webglTexture,n.TEXTURE0+v);let k=i.get(T);if(T.version!==k.__version||P===!0){e.activeTexture(n.TEXTURE0+v);let U=ae.getPrimaries(ae.workingColorSpace),N=h.colorSpace===fi?null:ae.getPrimaries(h.colorSpace),D=h.colorSpace===fi||U===N?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,h.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,h.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,D);let et=h.isCompressedTexture||h.image[0].isCompressedTexture,E=h.image[0]&&h.image[0].isDataTexture,F=[];for(let gt=0;gt<6;gt++)!et&&!E?F[gt]=M(h.image[gt],!0,s.maxCubemapSize):F[gt]=E?h.image[gt].image:h.image[gt],F[gt]=zt(h,F[gt]);let G=F[0],ot=r.convert(h.format,h.colorSpace),rt=r.convert(h.type),ht=C(h.internalFormat,ot,rt,h.normalized,h.colorSpace),ft=h.isVideoTexture!==!0,It=k.__version===void 0||P===!0,dt=T.dataReady,Tt=S(h,G);Ht(n.TEXTURE_CUBE_MAP,h);let kt;if(h.isDepthTexture){if(ht=y(h.format===di,h.type),It)if(ft)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,ht,G.width,G.height);else for(let gt=0;gt<6;gt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ht,G.width,G.height,0,ot,rt,null)}else if(et){ft&&It&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Tt,ht,G.width,G.height);for(let gt=0;gt<6;gt++){kt=F[gt].mipmaps;for(let jt=0;jt<kt.length;jt++){let le=kt[jt];h.format!==Bn?ot!==null?ft?dt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,jt,0,0,le.width,le.height,ot,le.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,jt,ht,le.width,le.height,0,le.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ft?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,jt,0,0,le.width,le.height,ot,rt,le.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,jt,ht,le.width,le.height,0,ot,rt,le.data)}}}else{if(kt=h.mipmaps,ft&&It){kt.length>0&&Tt++;let gt=B(F[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Tt,ht,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(E){ft?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,F[gt].width,F[gt].height,ot,rt,F[gt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ht,F[gt].width,F[gt].height,0,ot,rt,F[gt].data);for(let jt=0;jt<kt.length;jt++){let Ie=kt[jt].image[gt].image;ft?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,jt+1,0,0,Ie.width,Ie.height,ot,rt,Ie.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,jt+1,ht,Ie.width,Ie.height,0,ot,rt,Ie.data)}}else{ft?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,ot,rt,F[gt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ht,ot,rt,F[gt]);for(let jt=0;jt<kt.length;jt++){let le=kt[jt];ft?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,jt+1,0,0,ot,rt,le.image[gt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,jt+1,ht,ot,rt,le.image[gt])}}}A(h)&&h.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),k.__version=T.version,h.onUpdate&&h.onUpdate(h)}u.__version=h.version}function vt(u,h,v,P,T,k){let U=r.convert(v.format,v.colorSpace),N=r.convert(v.type),D=C(v.internalFormat,U,N,v.normalized,v.colorSpace),et=i.get(h),E=i.get(v);if(E.__renderTarget=h,!et.__hasExternalTextures){let F=Math.max(1,h.width>>k),G=Math.max(1,h.height>>k);T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY?e.texImage3D(T,k,D,F,G,h.depth,0,U,N,null):e.texImage2D(T,k,D,F,G,0,U,N,null)}e.bindFramebuffer(n.FRAMEBUFFER,u),Mt(h)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,P,T,E.__webglTexture,0,_e(h)):(T===n.TEXTURE_2D||T>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&T<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,P,T,E.__webglTexture,k),e.bindFramebuffer(n.FRAMEBUFFER,null)}function $t(u,h,v){if(n.bindRenderbuffer(n.RENDERBUFFER,u),h.depthBuffer){let P=h.depthTexture,T=P&&P.isDepthTexture?P.type:null,k=y(h.stencilBuffer,T),U=h.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Mt(h)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_e(h),k,h.width,h.height):v?n.renderbufferStorageMultisample(n.RENDERBUFFER,_e(h),k,h.width,h.height):n.renderbufferStorage(n.RENDERBUFFER,k,h.width,h.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,U,n.RENDERBUFFER,u)}else{let P=h.textures;for(let T=0;T<P.length;T++){let k=P[T],U=r.convert(k.format,k.colorSpace),N=r.convert(k.type),D=C(k.internalFormat,U,N,k.normalized,k.colorSpace);Mt(h)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_e(h),D,h.width,h.height):v?n.renderbufferStorageMultisample(n.RENDERBUFFER,_e(h),D,h.width,h.height):n.renderbufferStorage(n.RENDERBUFFER,D,h.width,h.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ft(u,h,v){let P=h.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,u),!(h.depthTexture&&h.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let T=i.get(h.depthTexture);T.__renderTarget=h;let k=P?h.depthTexture.image[0]:h.depthTexture.image;(!T.__webglTexture||k.width!==h.width||k.height!==h.height)&&(k.width=h.width,k.height=h.height,h.depthTexture.needsUpdate=!0),P?yt(h.depthTexture,0):ut(h.depthTexture,0);let U=T.__webglTexture,N=_e(h),D=P?n.TEXTURE_CUBE_MAP_POSITIVE_X+v:n.TEXTURE_2D,et=h.depthTexture.format===di?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(h.depthTexture.format===ai)Mt(h)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,et,D,U,0,N):n.framebufferTexture2D(n.FRAMEBUFFER,et,D,U,0);else if(h.depthTexture.format===di)Mt(h)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,et,D,U,0,N):n.framebufferTexture2D(n.FRAMEBUFFER,et,D,U,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function te(u){let h=i.get(u),v=u.isWebGLCubeRenderTarget===!0;if(h.__boundDepthTexture!==u.depthTexture){let P=u.depthTexture;if(h.__depthDisposeCallback&&h.__depthDisposeCallback(),P){let T=()=>{delete h.__boundDepthTexture,delete h.__depthDisposeCallback,P.removeEventListener("dispose",T)};P.addEventListener("dispose",T),h.__depthDisposeCallback=T}h.__boundDepthTexture=P}if(u.depthTexture&&!h.__autoAllocateDepthBuffer)if(v)for(let P=0;P<6;P++)Ft(h.__webglFramebuffer[P],u,P);else u.texture.mipmaps.length>0?Ft(h.__webglFramebuffer[0],u,0):Ft(h.__webglFramebuffer,u,0);else if(v){h.__webglDepthbuffer=[];for(let P=0;P<6;P++)if(e.bindFramebuffer(n.FRAMEBUFFER,h.__webglFramebuffer[P]),h.__webglDepthbuffer[P]===void 0)h.__webglDepthbuffer[P]=n.createRenderbuffer(),$t(h.__webglDepthbuffer[P],u,!1);else{let T=u.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,k=h.__webglDepthbuffer[P];n.bindRenderbuffer(n.RENDERBUFFER,k),n.framebufferRenderbuffer(n.FRAMEBUFFER,T,n.RENDERBUFFER,k)}}else if(u.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,h.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,h.__webglFramebuffer),h.__webglDepthbuffer===void 0)h.__webglDepthbuffer=n.createRenderbuffer(),$t(h.__webglDepthbuffer,u,!1);else{let T=u.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,k=h.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,k),n.framebufferRenderbuffer(n.FRAMEBUFFER,T,n.RENDERBUFFER,k)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ee(u,h,v){let P=i.get(u);h!==void 0&&vt(P.__webglFramebuffer,u,u.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),v!==void 0&&te(u)}function he(u){let h=u.texture,v=i.get(u),P=i.get(h);u.addEventListener("dispose",Z),V(u);let T=u.textures,k=u.isWebGLCubeRenderTarget===!0,U=T.length>1;if(U||(P.__webglTexture===void 0&&(P.__webglTexture=n.createTexture()),P.__version=h.version,a.memory.textures++),k){v.__webglFramebuffer=[];for(let N=0;N<6;N++)if(h.mipmaps.length>0){v.__webglFramebuffer[N]=[];for(let D=0;D<h.mipmaps.length;D++)v.__webglFramebuffer[N][D]=n.createFramebuffer()}else v.__webglFramebuffer[N]=n.createFramebuffer()}else{if(h.mipmaps.length>0){v.__webglFramebuffer=[];for(let N=0;N<h.mipmaps.length;N++)v.__webglFramebuffer[N]=n.createFramebuffer()}else v.__webglFramebuffer=n.createFramebuffer();if(U)for(let N=0,D=T.length;N<D;N++){let et=i.get(T[N]);et.__webglTexture===void 0&&(et.__webglTexture=n.createTexture(),a.memory.textures++)}if(u.samples>0&&Mt(u)===!1){v.__webglMultisampledFramebuffer=n.createFramebuffer(),v.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,v.__webglMultisampledFramebuffer);for(let N=0;N<T.length;N++){let D=T[N];v.__webglColorRenderbuffer[N]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,v.__webglColorRenderbuffer[N]);let et=r.convert(D.format,D.colorSpace),E=r.convert(D.type),F=C(D.internalFormat,et,E,D.normalized,D.colorSpace,u.isXRRenderTarget===!0),G=_e(u);n.renderbufferStorageMultisample(n.RENDERBUFFER,G,F,u.width,u.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+N,n.RENDERBUFFER,v.__webglColorRenderbuffer[N])}n.bindRenderbuffer(n.RENDERBUFFER,null),u.depthBuffer&&(v.__webglDepthRenderbuffer=n.createRenderbuffer(),$t(v.__webglDepthRenderbuffer,u,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(k){e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture),Ht(n.TEXTURE_CUBE_MAP,h);for(let N=0;N<6;N++)if(h.mipmaps.length>0)for(let D=0;D<h.mipmaps.length;D++)vt(v.__webglFramebuffer[N][D],u,h,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+N,D);else vt(v.__webglFramebuffer[N],u,h,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+N,0);A(h)?w(n.TEXTURE_CUBE_MAP):h.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,h.mipmaps.length-1),e.unbindTexture()}else if(U){for(let N=0,D=T.length;N<D;N++){let et=T[N],E=i.get(et),F=n.TEXTURE_2D;(u.isWebGL3DRenderTarget||u.isWebGLArrayRenderTarget)&&(F=u.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(F,E.__webglTexture),Ht(F,et),vt(v.__webglFramebuffer,u,et,n.COLOR_ATTACHMENT0+N,F,0),A(et)&&w(F)}e.unbindTexture()}else{let N=n.TEXTURE_2D;if((u.isWebGL3DRenderTarget||u.isWebGLArrayRenderTarget)&&(N=u.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(N,P.__webglTexture),Ht(N,h),h.mipmaps.length>0)for(let D=0;D<h.mipmaps.length;D++)vt(v.__webglFramebuffer[D],u,h,n.COLOR_ATTACHMENT0,N,D);else vt(v.__webglFramebuffer,u,h,n.COLOR_ATTACHMENT0,N,0);A(h)?w(N):h.mipmaps.length>0&&n.texParameteri(N,n.TEXTURE_MAX_LEVEL,h.mipmaps.length-1),e.unbindTexture()}u.depthBuffer&&te(u)}function X(u){let h=u.textures;for(let v=0,P=h.length;v<P;v++){let T=h[v];if(A(T)&&T.mipmapsAutoUpdate===!0){let k=I(u),U=i.get(T).__webglTexture;e.bindTexture(k,U),w(k),e.unbindTexture()}}}let fe=[];function ne(u){if(u.samples>0){if(Mt(u)===!1){let h=u.textures,v=u.width,P=u.height,T=n.COLOR_BUFFER_BIT,k=u.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,U=i.get(u),N=h.length>1;if(N)for(let et=0;et<h.length;et++)e.bindFramebuffer(n.FRAMEBUFFER,U.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+et,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,U.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+et,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,U.__webglMultisampledFramebuffer),u.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,U.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,U.__webglFramebuffer);for(let et=0;et<h.length;et++){if(u.resolveDepthBuffer&&(u.depthBuffer&&(T|=n.DEPTH_BUFFER_BIT),u.stencilBuffer&&u.resolveStencilBuffer&&(T|=n.STENCIL_BUFFER_BIT)),N){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,U.__webglColorRenderbuffer[et]);let E=i.get(h[et]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,E,0)}n.blitFramebuffer(0,0,v,P,0,0,v,P,T,n.NEAREST),l===!0&&(fe.length=0,fe.push(n.COLOR_ATTACHMENT0+et),u.depthBuffer&&u.storeMultisampledDepthBuffer===!1&&fe.push(k),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,fe))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),N)for(let et=0;et<h.length;et++){e.bindFramebuffer(n.FRAMEBUFFER,U.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+et,n.RENDERBUFFER,U.__webglColorRenderbuffer[et]);let E=i.get(h[et]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,U.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+et,n.TEXTURE_2D,E,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,U.__webglMultisampledFramebuffer)}else if(u.depthBuffer&&u.storeMultisampledDepthBuffer===!1&&l){let h=u.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[h])}}}function _e(u){return Math.min(s.maxSamples,u.samples)}function Mt(u){let h=i.get(u);return u.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&h.__useRenderToTexture!==!1}function we(u){let h=a.render.frame;d.get(u)!==h&&(d.set(u,h),u.update())}function zt(u,h){let v=u.colorSpace,P=u.format,T=u.type;return u.isCompressedTexture===!0||u.isVideoTexture===!0||v!==dr&&v!==fi&&(ae.getTransfer(v)===xe?(P!==Bn||T!==on)&&Vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Wt("WebGLTextures: Unsupported texture color space:",v)),h}function B(u){return typeof HTMLImageElement<"u"&&u instanceof HTMLImageElement?(c.width=u.naturalWidth||u.width,c.height=u.naturalHeight||u.height):typeof VideoFrame<"u"&&u instanceof VideoFrame?(c.width=u.displayWidth,c.height=u.displayHeight):(c.width=u.width,c.height=u.height),c}this.allocateTextureUnit=Ct,this.resetTextureUnits=nt,this.getTextureUnits=at,this.setTextureUnits=Et,this.setTexture2D=ut,this.setTexture2DArray=mt,this.setTexture3D=Lt,this.setTextureCube=yt,this.rebindTextures=ee,this.setupRenderTarget=he,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=Mt,this.dispose=Y}function Uy(n,t){function e(i,s=fi){let r,a=ae.getTransfer(s);if(i===on)return n.UNSIGNED_BYTE;if(i===zo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Go)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Yc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===jc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Xc)return n.BYTE;if(i===qc)return n.SHORT;if(i===Vs)return n.UNSIGNED_SHORT;if(i===ko)return n.INT;if(i===On)return n.UNSIGNED_INT;if(i===Un)return n.FLOAT;if(i===Fn)return n.HALF_FLOAT;if(i===Zc)return n.ALPHA;if(i===Jc)return n.RGB;if(i===Bn)return n.RGBA;if(i===ai)return n.DEPTH_COMPONENT;if(i===di)return n.DEPTH_STENCIL;if(i===Kc)return n.RED;if(i===Vo)return n.RED_INTEGER;if(i===Di)return n.RG;if(i===Ho)return n.RG_INTEGER;if(i===Wo)return n.RGBA_INTEGER;if(i===Vr||i===Hr||i===Wr||i===$r)if(a===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Vr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Vr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Hr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Wr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===$r)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===$o||i===Xo||i===qo||i===Yo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===$o)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Xo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===qo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Yo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===jo||i===Zo||i===Jo||i===Ko||i===Qo||i===Xr||i===tl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===jo||i===Zo)return a===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Jo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ko)return r.COMPRESSED_R11_EAC;if(i===Qo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Xr)return r.COMPRESSED_RG11_EAC;if(i===tl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===el||i===nl||i===il||i===sl||i===rl||i===al||i===ol||i===ll||i===cl||i===hl||i===ul||i===dl||i===fl||i===pl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===el)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===nl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===il)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===sl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===rl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===al)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ol)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ll)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===cl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===hl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ul)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===dl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===fl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===pl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ml||i===gl||i===xl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ml)return a===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===gl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===xl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===_l||i===yl||i===qr||i===vl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===_l)return r.COMPRESSED_RED_RGTC1_EXT;if(i===yl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===qr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===vl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ji?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Fy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,By=`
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

}`,Ah=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Mr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new $n({vertexShader:Fy,fragmentShader:By,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new An(new Pr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wh=class extends Dn{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,p=null,f=null,m=null,_=null,b=typeof XRWebGLBinding<"u",x=new Ah,g={},M=e.getContextAttributes(),A=null,w=null,I=[],C=[],y=new pt,S=null,V=null,O=new Ke;O.viewport=new Te;let z=new Ke;z.viewport=new Te;let Z=[O,z],Q=new No,L=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ut=I[j];return ut===void 0&&(ut=new Is,I[j]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(j){let ut=I[j];return ut===void 0&&(ut=new Is,I[j]=ut),ut.getGripSpace()},this.getHand=function(j){let ut=I[j];return ut===void 0&&(ut=new Is,I[j]=ut),ut.getHandSpace()};function H(j){let ut=C.indexOf(j.inputSource);if(ut===-1)return;let mt=I[ut];mt!==void 0&&(mt.update(j.inputSource,j.frame,c||a),mt.dispatchEvent({type:j.type,data:j.inputSource}))}function $(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",lt);for(let j=0;j<I.length;j++){let ut=C[j];ut!==null&&(C[j]=null,I[j].disconnect(ut))}L=null,Y=null,x.reset();for(let j in g)delete g[j];if(t.setRenderTarget(A),m=null,f=null,p=null,s=null,w=null,Ct.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(y.width,y.height,!1),V!==null){let j=V.camera;j.fov=V.fov,j.zoom=V.zoom,j.updateProjectionMatrix(),V=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&Vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&Vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return p===null&&b&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",$),s.addEventListener("inputsourceschange",lt),M.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(y),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,Lt=null,yt=null;M.depth&&(yt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=M.stencil?di:ai,Lt=M.stencil?Ji:On);let Ut={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};p=this.getBinding(),f=p.createProjectionLayer(Ut),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),w=new xn(f.textureWidth,f.textureHeight,{format:Bn,type:on,depthTexture:new ci(f.textureWidth,f.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let mt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,mt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),w=new xn(m.framebufferWidth,m.framebufferHeight,{format:Bn,type:on,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ct.setContext(s),Ct.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function lt(j){for(let ut=0;ut<j.removed.length;ut++){let mt=j.removed[ut],Lt=C.indexOf(mt);Lt>=0&&(C[Lt]=null,I[Lt].disconnect(mt))}for(let ut=0;ut<j.added.length;ut++){let mt=j.added[ut],Lt=C.indexOf(mt);if(Lt===-1){for(let Ut=0;Ut<I.length;Ut++)if(Ut>=C.length){C.push(mt),Lt=Ut;break}else if(C[Ut]===null){C[Ut]=mt,Lt=Ut;break}if(Lt===-1)break}let yt=I[Lt];yt&&yt.connect(mt)}}function J(j,ut){ut===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ut.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ut=j.near,mt=j.far;x.texture!==null&&(x.depthNear>0&&(ut=x.depthNear),x.depthFar>0&&(mt=x.depthFar)),Q.near=z.near=O.near=ut,Q.far=z.far=O.far=mt,(L!==Q.near||Y!==Q.far)&&(s.updateRenderState({depthNear:Q.near,depthFar:Q.far}),L=Q.near,Y=Q.far),Q.layers.mask=j.layers.mask|6,O.layers.mask=Q.layers.mask&-5,z.layers.mask=Q.layers.mask&-3;let Lt=j.parent,yt=Q.cameras;J(Q,Lt);for(let Ut=0;Ut<yt.length;Ut++)J(yt[Ut],Lt);Q.projectionMatrix.copy(O.projectionMatrix),Q.projectionMatrixInverse.copy(O.projectionMatrixInverse),V===null&&j.isPerspectiveCamera&&(V={camera:j,fov:j.fov,zoom:j.zoom}),nt(j,Q,Lt)};function nt(j,ut,mt){mt===null?j.matrix.copy(ut.matrixWorld):(j.matrix.copy(mt.matrixWorld),j.matrix.invert(),j.matrix.multiply(ut.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ut.projectionMatrix),j.projectionMatrixInverse.copy(ut.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Rs*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return Q},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=j)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(Q)},this.getCameraTexture=function(j){return g[j]};let at=null;function Et(j,ut){if(d=ut.getViewerPose(c||a),_=ut,d!==null){let mt=d.views;m!==null&&(t.setRenderTargetFramebuffer(w,m.framebuffer),t.setRenderTarget(w));let Lt=!1;mt.length!==Q.cameras.length&&(Q.cameras.length=0,Lt=!0);for(let Gt=0;Gt<mt.length;Gt++){let Ht=mt[Gt],Qt=null;if(m!==null)Qt=m.getViewport(Ht);else{let xt=p.getViewSubImage(f,Ht);Qt=xt.viewport,Gt===0&&(t.setRenderTargetTextures(w,xt.colorTexture,xt.depthStencilTexture),t.setRenderTarget(w))}let ct=Z[Gt];ct===void 0&&(ct=new Ke,ct.layers.enable(Gt),ct.viewport=new Te,Z[Gt]=ct),ct.matrix.fromArray(Ht.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(Ht.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(Qt.x,Qt.y,Qt.width,Qt.height),Gt===0&&(Q.matrix.copy(ct.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale)),Lt===!0&&Q.cameras.push(ct)}let yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){p=i.getBinding();let Gt=p.getDepthInformation(mt[0]);Gt&&Gt.isValid&&Gt.texture&&x.init(Gt,s.renderState)}if(yt&&yt.includes("camera-access")&&b){t.state.unbindTexture(),p=i.getBinding();for(let Gt=0;Gt<mt.length;Gt++){let Ht=mt[Gt].camera;if(Ht){let Qt=g[Ht];Qt||(Qt=new Mr,g[Ht]=Qt);let ct=p.getCameraImage(Ht);Qt.sourceTexture=ct}}}}for(let mt=0;mt<I.length;mt++){let Lt=C[mt],yt=I[mt];Lt!==null&&yt!==void 0&&yt.update(Lt,ut,c||a)}at&&at(j,ut),ut.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ut}),_=null}let Ct=new uf;Ct.setAnimationLoop(Et),this.setAnimationLoop=function(j){at=j},this.dispose=function(){}}},ky=new ve,Mf=new Xt;Mf.set(-1,0,0,0,1,0,0,0,1);function zy(n,t){function e(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function i(x,g){g.color.getRGB(x.fogColor.value,ch(n)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function s(x,g,M,A,w){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(x,g):g.isMeshLambertMaterial?(r(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(x,g),p(x,g)):g.isMeshPhongMaterial?(r(x,g),d(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(x,g),f(x,g),g.isMeshPhysicalMaterial&&m(x,g,w)):g.isMeshMatcapMaterial?(r(x,g),_(x,g)):g.isMeshDepthMaterial?r(x,g):g.isMeshDistanceMaterial?(r(x,g),b(x,g)):g.isMeshNormalMaterial?r(x,g):g.isLineBasicMaterial?(a(x,g),g.isLineDashedMaterial&&o(x,g)):g.isPointsMaterial?l(x,g,M,A):g.isSpriteMaterial?c(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,e(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===tn&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,e(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===tn&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,e(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,e(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);let M=t.get(g),A=M.envMap,w=M.envMapRotation;A&&(x.envMap.value=A,x.envMapRotation.value.setFromMatrix4(ky.makeRotationFromEuler(w)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Mf),x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,x.aoMapTransform))}function a(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform))}function o(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function l(x,g,M,A){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*M,x.scale.value=A*.5,g.map&&(x.map.value=g.map,e(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function c(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function d(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function p(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function f(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function m(x,g,M){x.ior.value=g.ior,g.diffuseRoughness>0&&(x.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===tn&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.retroreflectivity>0&&(x.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=M.texture,x.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,x.specularIntensityMapTransform))}function _(x,g){g.matcap&&(x.matcap.value=g.matcap)}function b(x,g){let M=t.get(g).light;x.referencePosition.value.setFromMatrixPosition(M.matrixWorld),x.nearDistance.value=M.shadow.camera.near,x.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Gy(n,t,e,i){let s={},r={};function a(M,A){let w=A.program;i.uniformBlockBinding(M,w,s[M.id])}function o(M,A){let w=s[M.id];w===void 0&&(_(M),w=l(M),s[M.id]=w,M.addEventListener("dispose",x));let I=A.program;i.updateUBOMapping(M,I);let C=t.render.frame;r[M.id]!==C&&(c(M),r[M.id]=C)}function l(M){let A=n.createBuffer(),w=M.__size,I=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,w,I),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function c(M){let A=s[M.id],w=M.uniforms,I=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let C=0,y=w.length;C<y;C++){let S=w[C];if(Array.isArray(S))for(let V=0,O=S.length;V<O;V++)d(S[V],C,V,I);else d(S,C,0,I)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(M,A,w,I){if(f(M,A,w,I)===!0){let C=M.__offset,y=M.value;if(Array.isArray(y)){let S=0;for(let V=0;V<y.length;V++){let O=y[V],z=b(O,!0);p(O,M.__data,S),S+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else p(y,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,C,M.__data)}}function p(M,A,w){typeof M=="number"||typeof M=="boolean"?A[w]=M:M.isMatrix3?(A[w]=M.elements[0],A[w+1]=M.elements[1],A[w+2]=M.elements[2],A[w+3]=0,A[w+4]=M.elements[3],A[w+5]=M.elements[4],A[w+6]=M.elements[5],A[w+7]=0,A[w+8]=M.elements[6],A[w+9]=M.elements[7],A[w+10]=M.elements[8],A[w+11]=0):ArrayBuffer.isView(M)?A.set(M.subarray(0,A.length-w),w):M.toArray(A,w)}function f(M,A,w,I){let C=M.value,y=A+"_"+w;if(Array.isArray(C)){I[y]===void 0&&(I[y]=[]);let S=I[y],V=!1;for(let O=0;O<C.length;O++)m(C[O],S,O)===!0&&(V=!0);return V}return m(C,I,y)}function m(M,A,w){if(A[w]===void 0)return typeof M=="number"||typeof M=="boolean"?A[w]=M:ArrayBuffer.isView(M)?A[w]=M.slice():A[w]=M.clone(),!0;{let I=A[w];if(typeof M=="number"||typeof M=="boolean"){if(I!==M)return A[w]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(I.equals(M)===!1)return I.copy(M),!0}}return!1}function _(M){let A=M.uniforms,w=0,I=16;for(let y=0,S=A.length;y<S;y++){let V=Array.isArray(A[y])?A[y]:[A[y]];for(let O=0,z=V.length;O<z;O++){let Z=V[O],Q=Array.isArray(Z.value)?Z.value:[Z.value],L=Array.isArray(A[y])||Array.isArray(Z.value),Y=w;for(let $=0,lt=Q.length;$<lt;$++){let J=Q[$],nt=b(J,L),at=w%I,Et=at%nt.boundary,Ct=at+Et;w+=Et,Ct!==0&&I-Ct<nt.storage&&(w+=I-Ct),$===0&&(Y=w),w+=nt.storage}let H=Z.type==="int"?Int32Array:Z.type==="uint"?Uint32Array:Float32Array;Z.__data=new H((w-Y)/Float32Array.BYTES_PER_ELEMENT),Z.__offset=Y}}let C=w%I;return C>0&&(w+=I-C),M.__size=w,M.__cache={},this}function b(M,A){let w={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(w.boundary=4,w.storage=4):M.isVector2?(w.boundary=8,w.storage=8):M.isVector3||M.isColor?(w.boundary=16,w.storage=12):M.isVector4?(w.boundary=16,w.storage=16):M.isMatrix3?(w.boundary=16,w.storage=48):M.isMatrix4?(w.boundary=16,w.storage=64):M.isTexture?Vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(w.boundary=16,w.storage=M.byteLength):Vt("WebGLRenderer: Unsupported uniform value type.",M),A===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function x(M){let A=M.target;A.removeEventListener("dispose",x),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function g(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:g}}var Vy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qn=null;function Hy(){return qn===null&&(qn=new lo(Vy,16,16,Di,Fn),qn.name="DFG_LUT",qn.minFilter=Qe,qn.magFilter=Qe,qn.wrapS=Wn,qn.wrapT=Wn,qn.generateMipmaps=!1,qn.needsUpdate=!0),qn}var Tl=class{constructor(t={}){let{canvas:e=Cd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:f=!1,outputBufferType:m=on}=t;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=a;let b=m,x=new Set([Wo,Ho,Vo]),g=new Set([on,On,Vs,Ji,zo,Go]),M=new Uint32Array(4),A=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]},I=null,C=null,y=[],S=[],V=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let O=this,z=!1,Z=null,Q=null,L=null,Y=null;this._outputColorSpace=pn;let H=0,$=0,lt=null,J=-1,nt=null,at=new Te,Et=new Te,Ct=null,j=new Jt(0),ut=0,mt=e.width,Lt=e.height,yt=1,Ut=null,ge=null,Gt=new Te(0,0,mt,Lt),Ht=new Te(0,0,mt,Lt),Qt=!1,ct=new Ti,xt=new co,_t=!1,Rt=!1,vt=new ve,$t=new q,Ft=new Te,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ee=!1;function he(){return lt===null?yt:1}let X=i;function fe(R,W){return e.getContext(R,W)}let ne,_e,Mt,we,zt,B,u,h,v,P,T,k,U,N,D,et,E,F,G,ot,rt,ht,ft;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Tt,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),X===null){let W="webgl2";if(X=fe(W,R),X===null)throw fe(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}It()}catch(R){throw e.removeEventListener("webglcontextlost",Tt,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Wt("WebGLRenderer: "+R.message),R}function It(){ne=new t_(X),ne.init(),rt=new Uy(X,ne),_e=new Hx(X,ne,t,rt),Mt=new Ny(X,ne),_e.reversedDepthBuffer&&f&&Mt.buffers.depth.setReversed(!0),Q=X.createFramebuffer(),L=X.createFramebuffer(),Y=X.createFramebuffer(),we=new i_(X),zt=new vy,B=new Oy(X,ne,Mt,zt,_e,rt,we),u=new Qx(O),h=new rg(X),ht=new Gx(X,h),v=new e_(X,h,we,ht),P=new r_(X,v,h,ht,we),F=new s_(X,_e,B),D=new Wx(zt),T=new yy(O,u,ne,_e,ht,D),k=new zy(O,zt),U=new by,N=new Ry(ne),E=new zx(O,u,Mt,P,_,l),et=new Dy(O,P,_e),ft=new Gy(X,we,_e,Mt),G=new Vx(X,ne,we),ot=new n_(X,ne,we),we.programs=T.programs,O.capabilities=_e,O.extensions=ne,O.properties=zt,O.renderLists=U,O.shadowMap=et,O.state=Mt,O.info=we}b!==on&&(V=new o_(b,e.width,e.height,o,s,r));let dt=new wh(O,X);this.xr=dt,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let R=ne.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ne.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return yt},this.setPixelRatio=function(R){R!==void 0&&(yt=R,this.setSize(mt,Lt,!1))},this.getSize=function(R){return R.set(mt,Lt)},this.setSize=function(R,W,st=!0){if(dt.isPresenting){Vt("WebGLRenderer: Can't change size while VR device is presenting.");return}mt=R,Lt=W,e.width=Math.floor(R*yt),e.height=Math.floor(W*yt),st===!0&&(e.style.width=R+"px",e.style.height=W+"px"),V!==null&&V.setSize(e.width,e.height),this.setViewport(0,0,R,W)},this.getDrawingBufferSize=function(R){return R.set(mt*yt,Lt*yt).floor()},this.setDrawingBufferSize=function(R,W,st){mt=R,Lt=W,yt=st,e.width=Math.floor(R*st),e.height=Math.floor(W*st),this.setViewport(0,0,R,W)},this.setEffects=function(R){if(b===on){Wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let W=0;W<R.length;W++)if(R[W].isOutputPass===!0){Vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}V.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(at)},this.getViewport=function(R){return R.copy(Gt)},this.setViewport=function(R,W,st,K){R.isVector4?Gt.set(R.x,R.y,R.z,R.w):Gt.set(R,W,st,K),Mt.viewport(at.copy(Gt).multiplyScalar(he()).round())},this.getScissor=function(R){return R.copy(Ht)},this.setScissor=function(R,W,st,K){R.isVector4?Ht.set(R.x,R.y,R.z,R.w):Ht.set(R,W,st,K),Mt.scissor(Et.copy(Ht).multiplyScalar(he()).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(R){Mt.setScissorTest(Qt=R)},this.setOpaqueSort=function(R){Ut=R},this.setTransparentSort=function(R){ge=R},this.getClearColor=function(R){return R.copy(E.getClearColor())},this.setClearColor=function(){E.setClearColor(...arguments)},this.getClearAlpha=function(){return E.getClearAlpha()},this.setClearAlpha=function(){E.setClearAlpha(...arguments)},this.clear=function(R=!0,W=!0,st=!0){let K=0;if(R){let tt=!1;if(lt!==null){let St=lt.texture.format;tt=x.has(St)}if(tt){let St=lt.texture.type,Dt=g.has(St),bt=E.getClearColor(),wt=E.getClearAlpha(),Bt=bt.r,qt=bt.g,se=bt.b;Dt?(M[0]=Bt,M[1]=qt,M[2]=se,M[3]=wt,X.clearBufferuiv(X.COLOR,0,M)):(A[0]=Bt,A[1]=qt,A[2]=se,A[3]=wt,X.clearBufferiv(X.COLOR,0,A))}else K|=X.COLOR_BUFFER_BIT}W&&(K|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),st&&(K|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&X.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),Z=R},this.dispose=function(){e.removeEventListener("webglcontextlost",Tt,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),E.dispose(),U.dispose(),N.dispose(),B.dispose(),zt.dispose(),u.dispose(),P.dispose(),v.dispose(),ht.dispose(),ft.dispose(),T.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",bn),dt.removeEventListener("sessionend",mi),jn.stop()};function Tt(R){R.preventDefault(),ih("WebGLRenderer: Context Lost."),z=!0}function kt(){ih("WebGLRenderer: Context Restored."),z=!1;let R=we.autoReset,W=et.enabled,st=et.autoUpdate,K=et.needsUpdate,tt=et.type;It(),we.autoReset=R,et.enabled=W,et.autoUpdate=st,et.needsUpdate=K,et.type=tt}function gt(R){Wt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function jt(R){let W=R.target;W.removeEventListener("dispose",jt),le(W)}function le(R){Ie(R),zt.remove(R)}function Ie(R){let W=zt.get(R).programs;W!==void 0&&(W.forEach(function(st){T.releaseProgram(st)}),R.isShaderMaterial&&T.releaseShaderCache(R))}this.renderBufferDirect=function(R,W,st,K,tt,St){W===null&&(W=te);let Dt=tt.isMesh&&tt.matrixWorld.determinantAffine()<0,bt=mp(R,W,st,K,tt);Mt.setMaterial(K,Dt);let wt=st.index,Bt=1;if(K.wireframe===!0){if(wt=v.getWireframeAttribute(st),wt===void 0)return;Bt=2}let qt=st.drawRange,se=st.attributes.position,Nt=qt.start*Bt,re=(qt.start+qt.count)*Bt;St!==null&&(Nt=Math.max(Nt,St.start*Bt),re=Math.min(re,(St.start+St.count)*Bt)),wt!==null?(Nt=Math.max(Nt,0),re=Math.min(re,wt.count)):se!=null&&(Nt=Math.max(Nt,0),re=Math.min(re,se.count));let Le=re-Nt;if(Le<0||Le===1/0)return;ht.setup(tt,K,bt,st,wt);let Me,ye=G;if(wt!==null&&(Me=h.get(wt),ye=ot,ye.setIndex(Me)),tt.isMesh)K.wireframe===!0?(Mt.setLineWidth(K.wireframeLinewidth*he()),ye.setMode(X.LINES)):ye.setMode(X.TRIANGLES);else if(tt.isLine){let He=K.linewidth;He===void 0&&(He=1),Mt.setLineWidth(He*he()),tt.isLineSegments?ye.setMode(X.LINES):tt.isLineLoop?ye.setMode(X.LINE_LOOP):ye.setMode(X.LINE_STRIP)}else tt.isPoints?ye.setMode(X.POINTS):tt.isSprite&&ye.setMode(X.TRIANGLES);if(tt.isBatchedMesh)if(ne.get("WEBGL_multi_draw"))ye.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{let He=tt._multiDrawStarts,Ot=tt._multiDrawCounts,Ze=tt._multiDrawCount,pe=wt?h.get(wt).bytesPerElement:1,Ui=zt.get(K).currentProgram.getUniforms();for(let We=0;We<Ze;We++)Ui.setValue(X,"_gl_DrawID",We),ye.render(He[We]/pe,Ot[We])}else if(tt.isInstancedMesh)ye.renderInstances(Nt,Le,tt.count);else if(st.isInstancedBufferGeometry){let He=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,Ot=Math.min(st.instanceCount,He);ye.renderInstances(Nt,Le,Ot)}else ye.render(Nt,Le)};function nn(R,W,st,K){Z!==null&&R.isNodeMaterial&&Z.setObject(K,R),_t===!0&&D.setState(R,st,!1),R.transparent===!0&&R.side===wn&&R.forceSinglePass===!1?(R.side=tn,R.needsUpdate=!0,Zs(R,W,K),R.side=Li,R.needsUpdate=!0,Zs(R,W,K),R.side=wn):Zs(R,W,K)}this.compile=function(R,W,st=null){st===null&&(st=R),Z!==null&&Z.renderStart(R,W,st),C=N.get(st),C.init(W),S.push(C),st.traverseVisible(function(tt){tt.isLight&&tt.layers.test(W.layers)&&(C.pushLight(tt),tt.castShadow&&C.pushShadow(tt))}),R!==st&&R.traverseVisible(function(tt){tt.isLight&&tt.layers.test(W.layers)&&(C.pushLight(tt),tt.castShadow&&C.pushShadow(tt))}),C.setupLights(),Z!==null&&Z.updateLights(C.state.lightsArray),Rt=this.localClippingEnabled,_t=D.init(this.clippingPlanes,Rt),_t===!0&&D.setGlobalState(this.clippingPlanes,W),Z!==null&&et.render(C.state.shadowsArray,st,W);let K=new Set;return R.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;let St=tt.material;if(St)if(Array.isArray(St))for(let Dt=0;Dt<St.length;Dt++){let bt=St[Dt];nn(bt,st,W,tt),K.add(bt)}else nn(St,st,W,tt),K.add(St)}),C=S.pop(),Z!==null&&Z.renderEnd(),K},this.compileAsync=function(R,W,st=null){let K=this.compile(R,W,st);return new Promise(tt=>{function St(){if(K.forEach(function(Dt){let wt=zt.get(Dt).currentProgram;(wt===void 0||wt.isReady())&&K.delete(Dt)}),K.size===0){tt(R);return}setTimeout(St,10)}ne.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let je=null;function hn(R){je&&je(R)}function bn(){jn.stop()}function mi(){jn.start()}let jn=new uf;jn.setAnimationLoop(hn),typeof self<"u"&&jn.setContext(self),this.setAnimationLoop=function(R){je=R,dt.setAnimationLoop(R),R===null?jn.stop():jn.start()},dt.addEventListener("sessionstart",bn),dt.addEventListener("sessionend",mi),this.render=function(R,W){if(W!==void 0&&W.isCamera!==!0){Wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;Z!==null&&Z.renderStart(R,W);let st=dt.enabled===!0&&dt.isPresenting===!0,K=V!==null&&(lt===null||st)&&V.begin(O,lt);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(V===null||V.isCompositing()===!1)&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(W),W=dt.getCamera()),R.isScene===!0&&R.onBeforeRender(O,R,W,lt),C=N.get(R,S.length),C.init(W),C.state.textureUnits=B.getTextureUnits(),S.push(C),vt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?xt.setFromArrayCamera(W):ct.setFromProjectionMatrix(vt,En,W.reversedDepth),Rt=this.localClippingEnabled,_t=D.init(this.clippingPlanes,Rt),I=U.get(R,y.length),I.init(),y.push(I),this.info.render.frame++,dt.enabled===!0&&dt.isPresenting===!0){let Dt=O.xr.getDepthSensingMesh();Dt!==null&&js(Dt,W,-1/0,O.sortObjects)}js(R,W,0,O.sortObjects),I.finish(),Z!==null&&Z.updateLights(C.state.lightsArray),O.sortObjects===!0&&I.sort(Ut,ge),ee=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,ee&&E.addToRenderList(I,R),this.info.autoReset===!0&&this.info.reset(),_t===!0&&D.beginShadows();let tt=C.state.shadowsArray;if(et.render(tt,R,W),_t===!0&&D.endShadows(),(K&&V.hasRenderPass())===!1){let Dt=I.opaque,bt=I.transmissive;if(C.setupLights(),W.isArrayCamera){let wt=W.cameras;if(bt.length>0)for(let Bt=0,qt=wt.length;Bt<qt;Bt++){let se=wt[Bt];Xh(Dt,bt,R,se)}ee&&E.render(R);for(let Bt=0,qt=wt.length;Bt<qt;Bt++){let se=wt[Bt];ca(I,R,se,se.viewport)}}else bt.length>0&&Xh(Dt,bt,R,W),ee&&E.render(R),ca(I,R,W)}lt!==null&&$===0&&(B.updateMultisampleRenderTarget(lt),B.updateRenderTargetMipmap(lt)),K&&V.end(O),R.isScene===!0&&R.onAfterRender(O,R,W),ht.resetDefaultState(),J=-1,nt=null,S.pop(),S.length>0?(C=S[S.length-1],B.setTextureUnits(C.state.textureUnits),_t===!0&&D.setGlobalState(O.clippingPlanes,C.state.camera)):C=null,y.pop(),y.length>0?I=y[y.length-1]:I=null,Z!==null&&Z.renderEnd()};function js(R,W,st,K){if(R.visible===!1)return;if(R.layers.test(W.layers)){if(R.isGroup)st=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(W);else if(R.isLight)C.pushLight(R),R.castShadow&&C.pushShadow(R);else if(R.isSprite){let Dt=W.isArrayCamera?xt:ct;if(!R.frustumCulled||R.intersectsFrustum(Dt)){K&&Ft.setFromMatrixPosition(R.matrixWorld).applyMatrix4(vt);let bt=P.update(R),wt=R.material;wt.visible&&I.push(R,bt,wt,st,Ft.z,null,W)}}else if(R.isMesh||R.isLine||R.isPoints){let Dt=W.isArrayCamera?xt:ct;if(!R.frustumCulled||R.intersectsFrustum(Dt)){let bt=P.update(R),wt=R.material;if(K&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ft.copy(R.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Ft.copy(bt.boundingSphere.center)),Ft.applyMatrix4(R.matrixWorld).applyMatrix4(vt)),Array.isArray(wt)){let Bt=bt.groups;for(let qt=0,se=Bt.length;qt<se;qt++){let Nt=Bt[qt],re=wt[Nt.materialIndex];re&&re.visible&&I.push(R,bt,re,st,Ft.z,Nt,W)}}else wt.visible&&I.push(R,bt,wt,st,Ft.z,null,W)}}}let St=R.children;for(let Dt=0,bt=St.length;Dt<bt;Dt++)js(St[Dt],W,st,K)}function ca(R,W,st,K){let{opaque:tt,transmissive:St,transparent:Dt}=R;C.setupLightsView(st),_t===!0&&D.setGlobalState(O.clippingPlanes,st),K&&Mt.viewport(at.copy(K)),tt.length>0&&ha(tt,W,st),St.length>0&&ha(St,W,st),Dt.length>0&&ha(Dt,W,st),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function Xh(R,W,st,K){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[K.id]===void 0){let Nt=ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[K.id]=new xn(1,1,{generateMipmaps:!0,type:Nt?Fn:on,minFilter:ui,samples:Math.max(4,_e.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ae.workingColorSpace})}let St=C.state.transmissionRenderTarget[K.id],Dt=K.viewport||at;St.setSize(Dt.z*O.transmissionResolutionScale,Dt.w*O.transmissionResolutionScale);let bt=O.getRenderTarget(),wt=O.getActiveCubeFace(),Bt=O.getActiveMipmapLevel();O.setRenderTarget(St),O.getClearColor(j),ut=O.getClearAlpha(),ut<1&&O.setClearColor(16777215,.5),O.clear(),ee&&E.render(st);let qt=O.toneMapping;O.toneMapping=Xn;let se=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),C.setupLightsView(K),_t===!0&&D.setGlobalState(O.clippingPlanes,K),ha(R,st,K),B.updateMultisampleRenderTarget(St),B.updateRenderTargetMipmap(St),ne.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let re=0,Le=W.length;re<Le;re++){let Me=W[re],{object:ye,geometry:He,material:Ot,group:Ze}=Me;if(Ot.side===wn&&ye.layers.test(K.layers)){let pe=Ot.side;Ot.side=tn,Ot.needsUpdate=!0,qh(ye,st,K,He,Ot,Ze),Ot.side=pe,Ot.needsUpdate=!0,Nt=!0}}Nt===!0&&(B.updateMultisampleRenderTarget(St),B.updateRenderTargetMipmap(St))}O.setRenderTarget(bt,wt,Bt),O.setClearColor(j,ut),se!==void 0&&(K.viewport=se),O.toneMapping=qt}function ha(R,W,st){let K=W.isScene===!0?W.overrideMaterial:null;for(let tt=0,St=R.length;tt<St;tt++){let Dt=R[tt],{object:bt,geometry:wt,group:Bt}=Dt,qt=Dt.material;qt.allowOverride===!0&&K!==null&&(qt=K),bt.layers.test(st.layers)&&qh(bt,W,st,wt,qt,Bt)}}function qh(R,W,st,K,tt,St){Z!==null&&tt.isNodeMaterial&&Z.setObject(R,tt),R.onBeforeRender(O,W,st,K,tt,St),R.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),tt.onBeforeRender(O,W,st,K,R,St),tt.transparent===!0&&tt.side===wn&&tt.forceSinglePass===!1?(tt.side=tn,tt.needsUpdate=!0,O.renderBufferDirect(st,W,K,tt,R,St),tt.side=Li,tt.needsUpdate=!0,O.renderBufferDirect(st,W,K,tt,R,St),tt.side=wn):O.renderBufferDirect(st,W,K,tt,R,St),R.onAfterRender(O,W,st,K,tt,St)}function Yh(R){let W=0;for(let st of R)st.texture!==null&&W++;return W}function Zs(R,W,st){W.isScene!==!0&&(W=te);let K=zt.get(R),tt=C.state.lights,St=C.state.shadowsArray,Dt=tt.state.version,bt=T.getParameters(R,tt.state,St,W,st,C.state.lightProbeGridArray),wt=T.getProgramCacheKey(bt),Bt=K.programs;K.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?W.environment:null,K.fog=W.fog;let qt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;K.envMap=u.get(R.envMap||K.environment,qt),K.envMapRotation=K.environment!==null&&R.envMap===null?W.environmentRotation:R.envMapRotation,Bt===void 0&&(R.addEventListener("dispose",jt),Bt=new Map,K.programs=Bt,K.programVariants=new Map);let se=Bt.get(wt);if(se!==void 0){if(K.currentProgram===se&&K.lightsStateVersion===Dt)return Zh(R,bt),se}else bt.uniforms=T.getUniforms(R),Z!==null&&R.isNodeMaterial&&Z.build(R,st,bt),R.onBeforeCompile(bt,O),se=T.acquireProgram(bt,wt),Bt.set(wt,se),K.uniforms=bt.uniforms;let Nt=K.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Nt.clippingPlanes=D.uniform),Zh(R,bt),K.needsLights=xp(R),K.lightsStateVersion=Dt,K.needsLights&&(Nt.ambientLightColor.value=tt.state.ambient,Nt.lightProbe.value=tt.state.probe,Nt.sunLights.value=tt.state.sun,Nt.sunLightShadows.value=tt.state.sunShadow,Nt.directionalLights.value=tt.state.directional,Nt.directionalLightShadows.value=tt.state.directionalShadow,Nt.spotLights.value=tt.state.spot,Nt.spotLightShadows.value=tt.state.spotShadow,Nt.rectAreaLights.value=tt.state.rectArea,Nt.ltc_1.value=tt.state.rectAreaLTC1,Nt.ltc_2.value=tt.state.rectAreaLTC2,Nt.pointLights.value=tt.state.point,Nt.pointLightShadows.value=tt.state.pointShadow,Nt.hemisphereLights.value=tt.state.hemi,Nt.sunShadowMatrix.value=tt.state.sunShadowMatrix,Nt.sunShadowCascade.value=tt.state.sunShadowCascade,Nt.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,Nt.spotLightMatrix.value=tt.state.spotLightMatrix,Nt.spotLightMap.value=tt.state.spotLightMap,Nt.pointShadowMatrix.value=tt.state.pointShadowMatrix),K.numLightProbeGrids=Yh(C.state.lightProbeGridArray),K.currentProgram=se,K.uniformsList=null,se}function pp(R,W,st,K,tt){let St=zt.get(R),Dt=St.currentProgram.id+","+K+","+tt,bt=St.programVariants.get(Dt);return bt===void 0?(bt=Zs(R,W,st),St.programVariants.set(Dt,bt)):(St.currentProgram=bt,St.uniformsList=null,St.outputColorSpace=K,St.toneMapping=tt),bt}function jh(R){if(R.uniformsList===null){let W=R.currentProgram.getUniforms();R.uniformsList=Hs.seqWithValue(W.seq,R.uniforms)}return R.uniformsList}function Zh(R,W){let st=zt.get(R);st.outputColorSpace=W.outputColorSpace,st.batching=W.batching,st.batchingColor=W.batchingColor,st.instancing=W.instancing,st.instancingColor=W.instancingColor,st.instancingMorph=W.instancingMorph,st.skinning=W.skinning,st.morphTargets=W.morphTargets,st.morphNormals=W.morphNormals,st.morphColors=W.morphColors,st.morphTargetsCount=W.morphTargetsCount,st.numClippingPlanes=W.numClippingPlanes,st.numIntersection=W.numClipIntersection,st.vertexAlphas=W.vertexAlphas,st.vertexTangents=W.vertexTangents,st.toneMapping=W.toneMapping}function mp(R,W,st,K,tt){W.isScene!==!0&&(W=te),B.resetTextureUnits();let St=W.fog,Dt=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?W.environment:null,bt=lt===null?O.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:ae.workingColorSpace,wt=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,Bt=u.get(K.envMap||Dt,wt),qt=K.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,se=!!st.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Nt=!!st.morphAttributes.position,re=!!st.morphAttributes.normal,Le=!!st.morphAttributes.color,Me=Xn;K.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Me=O.toneMapping);let ye=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,He=ye!==void 0?ye.length:0,Ot=zt.get(K),Ze=C.state.lights;if(_t===!0&&(Rt===!0||R!==nt)){let Re=R===nt&&K.id===J;D.setState(K,R,Re)}let pe=!1,Ui=!1;K.version===Ot.__version?Ot.needsLights&&Ot.lightsStateVersion!==Ze.state.version||tt.isBatchedMesh&&Ot.batching===!1||!tt.isBatchedMesh&&Ot.batching===!0||tt.isBatchedMesh&&Ot.batchingColor===!0&&tt._colorsTexture===null||tt.isBatchedMesh&&Ot.batchingColor===!1&&tt._colorsTexture!==null||tt.isInstancedMesh&&Ot.instancing===!1||!tt.isInstancedMesh&&Ot.instancing===!0||tt.isSkinnedMesh&&Ot.skinning===!1||!tt.isSkinnedMesh&&Ot.skinning===!0||tt.isInstancedMesh&&Ot.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&Ot.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&Ot.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&Ot.instancingMorph===!1&&tt.morphTexture!==null||Ot.envMap!==Bt||K.fog===!0&&Ot.fog!==St||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==D.numPlanes||Ot.numIntersection!==D.numIntersection)||Ot.vertexAlphas!==qt||Ot.vertexTangents!==se||Ot.morphTargets!==Nt||Ot.morphNormals!==re||Ot.morphColors!==Le||Ot.morphTargetsCount!==He||Ot.numLightProbeGrids!==Yh(C.state.lightProbeGridArray)?pe=!0:(Ot.outputColorSpace!==bt||Ot.toneMapping!==Me)&&(Ui=!0):(pe=!0,Ot.__version=K.version);let We=Ot.currentProgram;(pe===!0||Ui===!0)&&(We=Ui===!0?pp(K,W,tt,bt,Me):Zs(K,W,tt),Z&&K.isNodeMaterial&&Z.onUpdateProgram(K,We,Ot));let ua=!1,gi=!1,Fi=!1,ue=We.getUniforms(),Ge=Ot.uniforms;if(Mt.useProgram(We.program)&&(ua=!0,gi=!0,Fi=!0),K.id!==J&&(J=K.id,gi=!0),ua||nt!==R){Mt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),ue.setValue(X,"projectionMatrix",R.projectionMatrix),ue.setValue(X,"viewMatrix",R.matrixWorldInverse);let Be=ue.map.cameraPosition;Be!==void 0&&Be.setValue(X,$t.setFromMatrixPosition(R.matrixWorld)),_e.logarithmicDepthBuffer&&ue.setValue(X,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&ue.setValue(X,"isOrthographic",R.isOrthographicCamera===!0),nt!==R&&(nt=R,gi=!0,Fi=!0)}if(Ot.needsLights&&(Ze.state.sunShadowMap.length>0&&ue.setValue(X,"sunShadowMap",Ze.state.sunShadowMap,B),Ze.state.directionalShadowMap.length>0&&ue.setValue(X,"directionalShadowMap",Ze.state.directionalShadowMap,B),Ze.state.spotShadowMap.length>0&&ue.setValue(X,"spotShadowMap",Ze.state.spotShadowMap,B),Ze.state.pointShadowMap.length>0&&ue.setValue(X,"pointShadowMap",Ze.state.pointShadowMap,B)),tt.isSkinnedMesh){ue.setOptional(X,tt,"bindMatrix"),ue.setOptional(X,tt,"bindMatrixInverse");let Re=tt.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),ue.setValue(X,"boneTexture",Re.boneTexture,B))}tt.isBatchedMesh&&(ue.setOptional(X,tt,"batchingTexture"),ue.setValue(X,"batchingTexture",tt._matricesTexture,B),ue.setOptional(X,tt,"batchingIdTexture"),ue.setValue(X,"batchingIdTexture",tt._indirectTexture,B),ue.setOptional(X,tt,"batchingColorTexture"),tt._colorsTexture!==null&&ue.setValue(X,"batchingColorTexture",tt._colorsTexture,B));let Cn=st.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&F.update(tt,st,We),(gi||Ot.receiveShadow!==tt.receiveShadow)&&(Ot.receiveShadow=tt.receiveShadow,ue.setValue(X,"receiveShadow",tt.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&W.environment!==null&&(Ge.envMapIntensity.value=W.environmentIntensity),Ge.dfgLUT!==void 0&&(Ge.dfgLUT.value=Hy()),gi){if(ue.setValue(X,"toneMappingExposure",O.toneMappingExposure),Ot.needsLights&&gp(Ge,Fi),St&&K.fog===!0&&k.refreshFogUniforms(Ge,St),k.refreshMaterialUniforms(Ge,K,yt,Lt,C.state.transmissionRenderTarget[R.id]),Ot.needsLights&&Ot.numLightProbeGrids>0){let Re=w,Be=0;for(let Zn of C.state.lightProbeGridArray)Zn.texture!==null&&(Re.textures[Be]=Zn.texture,Re.min[Be]=Zn.boundingBox.min,Re.max[Be]=Zn.boundingBox.max,Re.resolution[Be]=Zn.resolution,Be++);for(let Zn in Re)Re[Zn].length=Be;Ge.probesSH.value=Re.textures,Ge.probesMin.value=Re.min,Ge.probesMax.value=Re.max,Ge.probesResolution.value=Re.resolution}Hs.upload(X,jh(Ot),Ge,B)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Hs.upload(X,jh(Ot),Ge,B),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&ue.setValue(X,"center",tt.center),ue.setValue(X,"modelViewMatrix",tt.modelViewMatrix),ue.setValue(X,"normalMatrix",tt.normalMatrix),ue.setValue(X,"modelMatrix",tt.matrixWorld),K.uniformsGroups!==void 0){let Re=K.uniformsGroups;for(let Be=0,Zn=Re.length;Be<Zn;Be++){let Kh=Re[Be];ft.update(Kh,We),ft.bind(Kh,We)}}return We}function gp(R,W){R.ambientLightColor.needsUpdate=W,R.lightProbe.needsUpdate=W,R.sunLights.needsUpdate=W,R.sunLightShadows.needsUpdate=W,R.directionalLights.needsUpdate=W,R.directionalLightShadows.needsUpdate=W,R.pointLights.needsUpdate=W,R.pointLightShadows.needsUpdate=W,R.spotLights.needsUpdate=W,R.spotLightShadows.needsUpdate=W,R.rectAreaLights.needsUpdate=W,R.hemisphereLights.needsUpdate=W}function xp(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return lt},this.setRenderTargetTextures=function(R,W,st){let K=zt.get(R);K.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),zt.get(R.texture).__webglTexture=W,zt.get(R.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:st,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,W){let st=zt.get(R);st.__webglFramebuffer=W,st.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(R,W=0,st=0){lt=R,H=W,$=st;let K=null,tt=!1,St=!1;if(R){let bt=zt.get(R);if(bt.__useDefaultFramebuffer!==void 0){Mt.bindFramebuffer(X.FRAMEBUFFER,bt.__webglFramebuffer),at.copy(R.viewport),Et.copy(R.scissor),Ct=R.scissorTest,Mt.viewport(at),Mt.scissor(Et),Mt.setScissorTest(Ct),J=-1;return}else if(bt.__webglFramebuffer===void 0)B.setupRenderTarget(R);else if(bt.__hasExternalTextures)B.rebindTextures(R,zt.get(R.texture).__webglTexture,zt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let qt=R.depthTexture;if(bt.__boundDepthTexture!==qt){if(qt!==null&&zt.has(qt)&&(R.width!==qt.image.width||R.height!==qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");B.setupDepthRenderbuffer(R)}}let wt=R.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(St=!0);let Bt=zt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Bt[W])?K=Bt[W][st]:K=Bt[W],tt=!0):R.samples>0&&B.useMultisampledRTT(R)===!1?K=zt.get(R).__webglMultisampledFramebuffer:Array.isArray(Bt)?K=Bt[st]:K=Bt,at.copy(R.viewport),Et.copy(R.scissor),Ct=R.scissorTest}else at.copy(Gt).multiplyScalar(yt).floor(),Et.copy(Ht).multiplyScalar(yt).floor(),Ct=Qt;if(st!==0&&(K=Q),Mt.bindFramebuffer(X.FRAMEBUFFER,K)&&Mt.drawBuffers(R,K),Mt.viewport(at),Mt.scissor(Et),Mt.setScissorTest(Ct),tt){let bt=zt.get(R.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+W,bt.__webglTexture,st)}else if(St){let bt=W;for(let wt=0;wt<R.textures.length;wt++){let Bt=zt.get(R.textures[wt]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+wt,Bt.__webglTexture,st,bt)}}else if(R!==null&&st!==0){let bt=zt.get(R.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,bt.__webglTexture,st)}J=-1};function Jh(R){let W=zt.get(R);return(W.__readFormat!==R.format||W.__readType!==R.type)&&(W.__readFormat=R.format,W.__readType=R.type,W.__formatReadable=_e.textureFormatReadable(R.format),W.__typeReadable=_e.textureTypeReadable(R.type)),W}this.readRenderTargetPixels=function(R,W,st,K,tt,St,Dt,bt=0){if(!(R&&R.isWebGLRenderTarget)){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=zt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Dt!==void 0&&(wt=wt[Dt],Array.isArray(wt)&&(wt=wt[0])),wt){Mt.bindFramebuffer(X.FRAMEBUFFER,wt);try{let Bt=R.textures[bt],qt=Bt.format,se=Bt.type;R.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+bt);let Nt=Jh(Bt);if(Nt.__formatReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Nt.__typeReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=R.width-K&&st>=0&&st<=R.height-tt&&X.readPixels(W,st,K,tt,rt.convert(qt),rt.convert(se),St)}finally{let Bt=lt!==null?zt.get(lt).__webglFramebuffer:null;Mt.bindFramebuffer(X.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(R,W,st,K,tt,St,Dt,bt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=zt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Dt!==void 0&&(wt=wt[Dt],Array.isArray(wt)&&(wt=wt[0])),wt)if(W>=0&&W<=R.width-K&&st>=0&&st<=R.height-tt){Mt.bindFramebuffer(X.FRAMEBUFFER,wt);let Bt=R.textures[bt],qt=Bt.format,se=Bt.type;R.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+bt);let Nt=Jh(Bt);if(Nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let re=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,re),X.bufferData(X.PIXEL_PACK_BUFFER,St.byteLength,X.STREAM_READ),X.readPixels(W,st,K,tt,rt.convert(qt),rt.convert(se),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null);let Le=lt!==null?zt.get(lt).__webglFramebuffer:null;Mt.bindFramebuffer(X.FRAMEBUFFER,Le);let Me=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await Id(X,Me,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,re),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,St),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(re),X.deleteSync(Me),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,W=null,st=0){let K=Math.pow(2,-st),tt=Math.floor(R.image.width*K),St=Math.floor(R.image.height*K),Dt=W!==null?W.x:0,bt=W!==null?W.y:0;B.setTexture2D(R,0),X.copyTexSubImage2D(X.TEXTURE_2D,st,0,0,Dt,bt,tt,St),Mt.unbindTexture()},this.copyTextureToTexture=function(R,W,st=null,K=null,tt=0,St=0){let Dt,bt,wt,Bt,qt,se,Nt,re,Le,Me=R.isCompressedTexture?R.mipmaps[St]:R.image;if(st!==null)Dt=st.max.x-st.min.x,bt=st.max.y-st.min.y,wt=st.isBox3?st.max.z-st.min.z:1,Bt=st.min.x,qt=st.min.y,se=st.isBox3?st.min.z:0;else{let ue=Math.pow(2,-tt);Dt=Math.floor(Me.width*ue),bt=Math.floor(Me.height*ue),R.isDataArrayTexture?wt=Me.depth:R.isData3DTexture?wt=Math.floor(Me.depth*ue):wt=1,Bt=0,qt=0,se=0}K!==null?(Nt=K.x,re=K.y,Le=K.z):(Nt=0,re=0,Le=0);let ye=rt.convert(W.format),He=rt.convert(W.type),Ot;W.isData3DTexture?(B.setTexture3D(W,0),Ot=X.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(B.setTexture2DArray(W,0),Ot=X.TEXTURE_2D_ARRAY):(B.setTexture2D(W,0),Ot=X.TEXTURE_2D),Mt.activeTexture(X.TEXTURE0),Mt.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,W.flipY),Mt.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),Mt.pixelStorei(X.UNPACK_ALIGNMENT,W.unpackAlignment);let Ze=Mt.getParameter(X.UNPACK_ROW_LENGTH),pe=Mt.getParameter(X.UNPACK_IMAGE_HEIGHT),Ui=Mt.getParameter(X.UNPACK_SKIP_PIXELS),We=Mt.getParameter(X.UNPACK_SKIP_ROWS),ua=Mt.getParameter(X.UNPACK_SKIP_IMAGES);Mt.pixelStorei(X.UNPACK_ROW_LENGTH,Me.width),Mt.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Me.height),Mt.pixelStorei(X.UNPACK_SKIP_PIXELS,Bt),Mt.pixelStorei(X.UNPACK_SKIP_ROWS,qt),Mt.pixelStorei(X.UNPACK_SKIP_IMAGES,se);let gi=R.isDataArrayTexture||R.isData3DTexture,Fi=W.isDataArrayTexture||W.isData3DTexture;if(R.isDepthTexture){let ue=zt.get(R),Ge=zt.get(W),Cn=zt.get(ue.__renderTarget),Re=zt.get(Ge.__renderTarget);Mt.bindFramebuffer(X.READ_FRAMEBUFFER,Cn.__webglFramebuffer),Mt.bindFramebuffer(X.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Be=0;Be<wt;Be++)gi&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,zt.get(R).__webglTexture,tt,se+Be),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,zt.get(W).__webglTexture,St,Le+Be)),X.blitFramebuffer(Bt,qt,Bt+Dt,qt+bt,Nt,re,Nt+Dt,re+bt,X.DEPTH_BUFFER_BIT,X.NEAREST);Mt.bindFramebuffer(X.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(tt!==0||R.isRenderTargetTexture||zt.has(R)){let ue=zt.get(R),Ge=zt.get(W);Mt.bindFramebuffer(X.READ_FRAMEBUFFER,L),Mt.bindFramebuffer(X.DRAW_FRAMEBUFFER,Y);for(let Cn=0;Cn<wt;Cn++)gi?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,ue.__webglTexture,tt,se+Cn):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,ue.__webglTexture,tt),Fi?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ge.__webglTexture,St,Le+Cn):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Ge.__webglTexture,St),tt!==0?X.blitFramebuffer(Bt,qt,Bt+Dt,qt+bt,Nt,re,Nt+Dt,re+bt,X.COLOR_BUFFER_BIT,X.NEAREST):Fi?X.copyTexSubImage3D(Ot,St,Nt,re,Le+Cn,Bt,qt,Dt,bt):X.copyTexSubImage2D(Ot,St,Nt,re,Bt,qt,Dt,bt);Mt.bindFramebuffer(X.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Fi?R.isDataTexture||R.isData3DTexture?X.texSubImage3D(Ot,St,Nt,re,Le,Dt,bt,wt,ye,He,Me.data):W.isCompressedArrayTexture?X.compressedTexSubImage3D(Ot,St,Nt,re,Le,Dt,bt,wt,ye,Me.data):X.texSubImage3D(Ot,St,Nt,re,Le,Dt,bt,wt,ye,He,Me):R.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,St,Nt,re,Dt,bt,ye,He,Me.data):R.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,St,Nt,re,Me.width,Me.height,ye,Me.data):X.texSubImage2D(X.TEXTURE_2D,St,Nt,re,Dt,bt,ye,He,Me);Mt.pixelStorei(X.UNPACK_ROW_LENGTH,Ze),Mt.pixelStorei(X.UNPACK_IMAGE_HEIGHT,pe),Mt.pixelStorei(X.UNPACK_SKIP_PIXELS,Ui),Mt.pixelStorei(X.UNPACK_SKIP_ROWS,We),Mt.pixelStorei(X.UNPACK_SKIP_IMAGES,ua),St===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&X.generateMipmap(Ot),Mt.unbindTexture()},this.initRenderTarget=function(R){zt.get(R).__webglFramebuffer===void 0&&B.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?B.setTextureCube(R,0):R.isData3DTexture?B.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?B.setTexture2DArray(R,0):B.setTexture2D(R,0),Mt.unbindTexture()},this.resetState=function(){H=0,$=0,lt=null,Mt.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};var Wy=n=>n.map(t=>{let e=new Xi(t[0].map(i=>new pt(i[0],i[1])));return t.slice(1).forEach(i=>e.holes.push(new Ai(i.map(s=>new pt(s[0],s[1]))))),e});function $y(n){let t=n(0,0,0),e=n(1,0,0),i=n(0,1,0),s=n(0,0,1),r=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],a=[i[0]-t[0],i[1]-t[1],i[2]-t[2]],o=[s[0]-t[0],s[1]-t[1],s[2]-t[2]];return Math.sign(r[0]*(a[1]*o[2]-a[2]*o[1])-r[1]*(a[0]*o[2]-a[2]*o[0])+r[2]*(a[0]*o[1]-a[1]*o[0]))}function Sf(n,t,e,i=1){let s=n.attributes.position,r=new Float32Array(s.count*3);for(let o=0;o<s.count;o++){let l=t(...e(s.getX(o),s.getY(o),s.getZ(o)));r[3*o]=l[0],r[3*o+1]=l[1],r[3*o+2]=l[2]}if($y(t)*i<0)for(let o=0;o<r.length;o+=9)for(let l=0;l<3;l++){let c=r[o+3+l];r[o+3+l]=r[o+6+l],r[o+6+l]=c}let a=new an;return a.setAttribute("position",new Tn(r,3)),a.computeVertexNormals(),n.dispose(),a}function Ch(n,t,{ingleteIni:e=!0,ingleteFin:i=!0},s){let r=new Os(Wy(n),{depth:1,bevelEnabled:!1,steps:1,curveSegments:6});return Sf(r,s,(a,o,l)=>[a,o,l<.5?e?-o:0:t+(i?o:0)])}function Xy(n,t,e){let i=n.ranura;return i.cara==="exterior"?[n.P-e,i.centro+t]:[i.centro+t,n.S-e]}function Rh(n,t,e,i,s,r,a=!0){let o=n.ranura.cara==="exterior"?-1:1,l=t.llaveAncho/2,c=t.llave,d=t.taladro/2,p=a?Math.max(t.colaFondo||t.llaveAncho,t.llaveAncho)/2:l,f=new Xi([new pt(-l,0),new pt(l,0),new pt(l,e),new pt(-l,e)]);for(let b of i){let x=new Ai;x.absarc(0,b,d,0,Math.PI*2,!0),f.holes.push(x)}let m=(b,x)=>Math.abs(Math.abs(b)-l)<1e-6?Math.sign(b)*(l+(p-l)*x/c):b;return[Sf(new Os(f,{depth:c,bevelEnabled:!1,curveSegments:20}),r,(b,x,g)=>{let[M,A]=Xy(n,m(b,g),g);return[M,A,s&&x<1e-6?-A:x]},o)]}function Ph(n,t,e){let i=t.brazo,s=[i-12];return[...Rh(n,t,i,s,!0,e.a,!0),...Rh(n,t,i,s,!0,e.b,!1)]}function Ih(n,t,e){return Rh(n,t,t.ancho,[t.ancho/2],!1,e)}var bf={a:(n,t,e)=>[e,t,n],b:(n,t,e)=>[-t,-e,n]};function Kr(n,t=n.ac||Bi){let e=n.ranura.centro-Math.max(t.colaFondo||t.llaveAncho,t.llaveAncho)/2,i=n.ranura.cara==="exterior"?([s,r,a])=>[s,r,n.P-a]:([s,r,a])=>[s,r,a-e];return Ph(n,t,{a:(s,r,a)=>i(bf.a(s,r,a)),b:(s,r,a)=>i(bf.b(s,r,a))})}var qy=n=>n.ranura.cara==="exterior"?([t,e,i])=>[t,e,n.P-i]:([t,e,i])=>[t,i,n.S-e];function Qr(n,t=n.ac||Bi){let e=qy(n);return Ih(n,t,(i,s,r)=>e([r,s,i]))}function Ef(n){let t=0;for(let e of n){let i=e.attributes.position.array;for(let s=0;s<i.length;s+=9)t+=(i[s]*(i[s+4]*i[s+8]-i[s+5]*i[s+7])-i[s+1]*(i[s+3]*i[s+8]-i[s+5]*i[s+6])+i[s+2]*(i[s+3]*i[s+7]-i[s+4]*i[s+6]))/6}return t}function Yy(n){let t=[1/0,1/0,1/0],e=[-1/0,-1/0,-1/0];for(let i of n){let s=i.attributes.position.array;for(let r=0;r<s.length;r++)t[r%3]=Math.min(t[r%3],s[r]),e[r%3]=Math.max(e[r%3],s[r])}return{min:t,max:e}}function Tf(n,t="AISLANTECH"){let e=Yy(n),i=[-e.min[0],-e.min[1],-e.min[2]],s=n.reduce((l,c)=>l+c.attributes.position.count/3,0),r=new ArrayBuffer(84+50*s),a=new DataView(r);for(let l=0;l<Math.min(80,t.length);l++)a.setUint8(l,t.charCodeAt(l)&127);a.setUint32(80,s,!0);let o=84;for(let l of n){let c=l.attributes.position.array;for(let d=0;d<c.length;d+=9){let p=[0,3,6].map(M=>[c[d+M]+i[0],c[d+M+1]+i[1],c[d+M+2]+i[2]]),f=[p[1][0]-p[0][0],p[1][1]-p[0][1],p[1][2]-p[0][2]],m=[p[2][0]-p[0][0],p[2][1]-p[0][1],p[2][2]-p[0][2]],_=f[1]*m[2]-f[2]*m[1],b=f[2]*m[0]-f[0]*m[2],x=f[0]*m[1]-f[1]*m[0],g=Math.hypot(_,b,x)||1;a.setFloat32(o,_/g,!0),a.setFloat32(o+4,b/g,!0),a.setFloat32(o+8,x/g,!0),o+=12;for(let M of p)a.setFloat32(o,M[0],!0),a.setFloat32(o+4,M[1],!0),a.setFloat32(o+8,M[2],!0),o+=12;a.setUint16(o,0,!0),o+=2}}return new Uint8Array(r)}var Af={type:"change"},Dh={type:"start"},Rf={type:"end"},Rl=new Ei,wf=new mn,jy=Math.cos(70*oh.DEG2RAD),Fe=new q,ln=2*Math.PI,me={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Lh=1e-6,Cl=class extends kr{constructor(t,e=null){super(t,e),this.state=me.NONE,this.target=new q,this.cursor=new q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Pi.ROTATE,MIDDLE:Pi.DOLLY,RIGHT:Pi.PAN},this.touches={ONE:Ii.ROTATE,TWO:Ii.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new q,this._lastQuaternion=new gn,this._lastTargetPosition=new q,this._quat=new gn().setFromUnitVectors(t.up,new q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Bs,this._sphericalDelta=new Bs,this._scale=1,this._panOffset=new q,this._rotateStart=new pt,this._rotateEnd=new pt,this._rotateDelta=new pt,this._panStart=new pt,this._panEnd=new pt,this._panDelta=new pt,this._dollyStart=new pt,this._dollyEnd=new pt,this._dollyDelta=new pt,this._dollyDirection=new q,this._mouse=new pt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Jy.bind(this),this._onPointerDown=Zy.bind(this),this._onPointerUp=Ky.bind(this),this._onContextMenu=rv.bind(this),this._onMouseWheel=ev.bind(this),this._onKeyDown=nv.bind(this),this._onTouchStart=iv.bind(this),this._onTouchMove=sv.bind(this),this._onMouseDown=Qy.bind(this),this._onMouseMove=tv.bind(this),this._interceptControlDown=av.bind(this),this._interceptControlUp=ov.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=me.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Af),this.update(),this.state=me.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Fe.copy(e).sub(this.target),Fe.applyQuaternion(this._quat),this._spherical.setFromVector3(Fe),this.autoRotate&&this.state===me.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=ln:i>Math.PI&&(i-=ln),s<-Math.PI?s+=ln:s>Math.PI&&(s-=ln),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Fe.setFromSpherical(this._spherical),Fe.applyQuaternion(this._quatInverse),e.copy(this.target).add(Fe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Fe.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new q(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new q(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Fe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Rl.origin.copy(this.object.position),Rl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Rl.direction))<jy?this.object.lookAt(this.target):(wf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Rl.intersectPlane(wf,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Lh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Lh||this._lastTargetPosition.distanceToSquared(this.target)>Lh?(this.dispatchEvent(Af),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?ln/60*this.autoRotateSpeed*t:ln/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Fe.setFromMatrixColumn(e,0),Fe.multiplyScalar(-t),this._panOffset.add(Fe)}_panUp(t,e){this.screenSpacePanning===!0?Fe.setFromMatrixColumn(e,1):(Fe.setFromMatrixColumn(e,0),Fe.crossVectors(this.object.up,Fe)),Fe.multiplyScalar(t),this._panOffset.add(Fe)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Fe.copy(s).sub(this.target);let r=Fe.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(ln*this._rotateDelta.x/e.clientHeight),this._rotateUp(ln*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(ln*this._rotateDelta.x/e.clientHeight),this._rotateUp(ln*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new pt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function Zy(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Jy(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Ky(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Rf),this.state=me.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Qy(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Pi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=me.DOLLY;break;case Pi.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=me.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=me.ROTATE}break;case Pi.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=me.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=me.PAN}break;default:this.state=me.NONE}this.state!==me.NONE&&this.dispatchEvent(Dh)}function tv(n){switch(this.state){case me.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case me.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case me.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function ev(n){this.enabled===!1||this.enableZoom===!1||this.state!==me.NONE||(n.preventDefault(),this.dispatchEvent(Dh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Rf))}function nv(n){this.enabled!==!1&&this._handleKeyDown(n)}function iv(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Ii.ROTATE:if(this.enableRotate===!1){this.state=me.NONE;break}this._handleTouchStartRotate(n),this.state=me.TOUCH_ROTATE;break;case Ii.PAN:if(this.enablePan===!1){this.state=me.NONE;break}this._handleTouchStartPan(n),this.state=me.TOUCH_PAN;break;default:this.state=me.NONE}break;case 2:switch(this.touches.TWO){case Ii.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=me.TOUCH_DOLLY_PAN;break;case Ii.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=me.TOUCH_DOLLY_ROTATE;break;default:this.state=me.NONE}break;default:this.state=me.NONE}this.state!==me.NONE&&this.dispatchEvent(Dh)}function sv(n){switch(this._trackPointer(n),this.state){case me.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case me.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case me.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case me.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=me.NONE}}function rv(n){this.enabled!==!1&&n.preventDefault()}function av(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ov(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var lv={ACERO:{color:9279910,roughness:.4,metalness:.55},EPS:{color:15001578,roughness:.95,metalness:0},EPS_G:{color:7041143,roughness:.95,metalness:0},ACC:{color:13208149,roughness:.55,metalness:0},MURO:{color:11902854,roughness:1,metalness:0,transparent:!0,opacity:.18,depthWrite:!1},PYL:{color:15854816,roughness:1,metalness:0,transparent:!0,opacity:.55,depthWrite:!1}};function cv(n,t,e,i=4,s="funda"){let r=(l,c,d,p,f,m,_=!0,b=!0)=>({id:l,nombre:c,L:m,ini:_,fin:b,map:(x,g,M)=>[d[0]+M*p[0]+g*f[0],d[1]+M*p[1]+g*f[1],x]}),a=Number(i)===3,o=a?[r("jambaIzq","Jamba izquierda",[e,0],[0,1],[-1,0],t-e,!1,!0),r("dintel","Dintel",[e,t-e],[1,0],[0,1],n-2*e),r("jambaDer","Jamba derecha",[n-e,t-e],[0,-1],[1,0],t-e,!0,!1)]:[r("jambaIzq","Jamba izquierda",[e,e],[0,1],[-1,0],t-2*e),r("dintel","Dintel",[e,t-e],[1,0],[0,1],n-2*e),r("jambaDer","Jamba derecha",[n-e,t-e],[0,-1],[1,0],t-2*e),r("alfeizar","Alf\xE9izar",[n-e,e],[-1,0],[0,-1],n-2*e)];for(let l of o)l.funda={L:l.L,ini:l.ini,fin:l.fin,map:l.map};if(s==="cajon"){let l=o[0],c=o[2],d=o[1];d.funda=null,l.funda={L:l.L+e,ini:l.ini,fin:!1,map:l.map};let p=a?0:e;c.funda={L:t-p,ini:!1,fin:c.fin,map:(f,m,_)=>[n-e+m,t-_,f]}}return o}var Pl=class{constructor(t,e){this.el=t,this.tip=e,this.renderer=new Tl({antialias:!0,preserveDrawingBuffer:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setClearColor(16251130),t.appendChild(this.renderer.domElement),this.scene=new gr,this.camera=new Ke(32,1,1,1e5),this.controls=new Cl(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.12,this.scene.add(new Nr(16777215,9080726,1.6));let i=new Us(16777215,1.5);i.position.set(-1500,2500,-1800),this.scene.add(i);let s=new Us(16777215,.6);s.position.set(1500,800,2e3),this.scene.add(s),this.grupo=new si,this.scene.add(this.grupo),this.mats=Object.fromEntries(Object.entries(lv).map(([a,o])=>[a,new Ir({...o,side:wn,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})])),this.matArista=new $i({color:4079166,transparent:!0,opacity:.35}),this.ray=new Fr,this.ptr=new pt,this.renderer.domElement.addEventListener("pointermove",a=>this.hover(a)),this.renderer.domElement.addEventListener("pointerleave",()=>{this.tip&&(this.tip.style.display="none")}),new ResizeObserver(()=>this.redimensionar()).observe(t),this.redimensionar();let r=()=>{this.controls.update(),this.renderer.render(this.scene,this.camera),requestAnimationFrame(r)};r()}redimensionar(){let t=this.el.clientWidth,e=this.el.clientHeight||400;this.renderer.setSize(t,e),this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}limpiar(){this.grupo.traverse(t=>{t.geometry&&t.geometry.dispose()}),this.grupo.clear()}malla(t,e,i,s=!1){let r=new An(t,this.mats[e]);if(r.userData.info=i,this.grupo.add(r),s){let a=new Ls(new br(t,30),this.matArista);a.raycast=()=>{},this.grupo.add(a)}return r}construir(t,e,{vista:i="esquina",ac:s,muro:r,verMuro:a=!0,transparente:o=!1,grafitado:l=!0,accesorios:c=!0,reencuadrar:d=!1}){this.limpiar();let p=t.perfil,f=t.H,m=l?"EPS_G":"EPS";this.mats.EPS.transparent=this.mats.EPS_G.transparent=o,this.mats.EPS.opacity=this.mats.EPS_G.opacity=o?.45:1,this.mats.EPS.depthWrite=this.mats.EPS_G.depthWrite=!o;let _=(e.relleno===!1?Vn(t.funda):t.funda).map(I=>I.map(C=>C.slice(0,-1))),b=[[p.exterior,...p.huecos]];if(i==="escuadra"||i==="fijacion"){let I=i==="escuadra"?Kr(t,s):Qr(t,s);for(let O of I)this.malla(O,"ACC",i==="escuadra"?"Escuadra \xB7 orientaci\xF3n de impresi\xF3n":"Fijaci\xF3n lateral \xB7 orientaci\xF3n de impresi\xF3n",!0);let C=new Nn().setFromObject(this.grupo),y=C.getCenter(new q),S=C.getSize(new q),V=new Br(Math.ceil(Math.max(S.x,S.y)*1.6/10)*10,Math.ceil(Math.max(S.x,S.y)*1.6/10),10066329,14540253);V.rotation.x=Math.PI/2,V.position.set(y.x,y.y,-.05),this.grupo.add(V),this.camera.up.set(0,0,1),this.vista=i,(d||this.vistaPrev!==i)&&this.encuadrar(new q(.9,-1.2,.9)),this.vistaPrev=i;return}this.camera.up.set(0,1,0);let x=e.ancho,g=e.alto,M=cv(x,g,f,e.lados,e.remate),A=Math.max(220,t.S*4),w=(I,C)=>{if(i!=="esquina")return C;if(I.id==="jambaIzq"){let y=Math.max(0,I.L-A);return{L:C.L-y,ini:!1,fin:C.fin,map:(S,V,O)=>C.map(S,V,O+y),w0:y}}return I.id==="dintel"?{...C,L:Math.min(C.L,A),fin:!1}:null};for(let I of M){let C=w(I,I),y=I.funda&&w(I,I.funda);C&&this.malla(Ch(b,C.L,{ingleteIni:C.ini,ingleteFin:C.fin},C.map),"ACERO",`Premarco \xB7 ${I.nombre}`),y&&this.malla(Ch(_,y.L,{ingleteIni:y.ini,ingleteFin:y.fin},y.map),m,`Funda de EPS \xB7 ${I.nombre} \xB7 ${Math.round(I.funda.L+(I.funda.ini?t.S:0)+(I.funda.fin?t.S:0))} mm (arista de obra)`,!o)}if(c&&t.ranura){for(let I=0;I<M.length;I++){let C=M[I].funda,y=M[(I+1)%M.length].funda;if(!(!C||!y||!C.fin||!y.ini)&&!(i==="esquina"&&!(M[I].id==="jambaIzq"&&M[(I+1)%M.length].id==="dintel")))for(let S of Ph(t,s,{a:y.map,b:(V,O,z)=>C.map(V,O,C.L-z)}))this.malla(S,"ACC","Escuadra impresa en 3D",!0)}for(let I of M){let C=I.funda;if(!C||i==="esquina"&&I.id!=="jambaIzq"&&I.id!=="dintel")continue;let y=C.L+(C.ini?f:0)+(C.fin?f:0),S=au(y,s),V=C.ini?-f:0,O=S===1?[y/2]:Array.from({length:S},(z,Z)=>s.aExtremo+Z*(y-2*s.aExtremo)/(S-1));for(let z of O){let Z=V+z-s.ancho/2;if(!(i==="esquina"&&!(I.id==="dintel"?Z<Math.min(C.L,A)-s.ancho:Z>C.L-A)))for(let Q of Ih(t,s,(L,Y,H)=>C.map(L,Y,H+Z)))this.malla(Q,"ACC","Fijaci\xF3n lateral impresa en 3D",!0)}}}if(a&&r){let I=t.e,C=r.retranqueo||0,y=r.espesor,S=250,V=-I,O=x+I,z=Number(e.lados)===3?0:-I,Z=g+I,Q=(Number(r.pylCapas)||0)*(Number(r.pylEspesor)||0),L=Q>0?Math.max(0,Number(r.pylSeparacion)||0):0,Y=Q>0?-(Number(r.pylBorde)||0):0,H=(lt,J,nt,at,Et,Ct)=>{let j=new hi(nt-lt,at-J,y);if(j.translate((lt+nt)/2,(J+at)/2,y/2-C),this.malla(j,"MURO",Et),Ct==="arriba"?J-=Y:Ct==="izq"?nt+=Y:Ct==="der"?lt-=Y:Ct==="abajo"&&(at+=Y),Q>0){let ut=new hi(nt-lt,at-J,Q);ut.translate((lt+nt)/2,(J+at)/2,-C-L-Q/2),this.malla(ut,"PYL",`Placa de yeso ${r.pylCapas} \xD7 ${r.pylEspesor} mm`)}},$=i==="esquina"?[V-S,Math.max(z,Z-A-60),Math.min(O,V+A+60),Z+S]:[V-S,z-S,O+S,Z+S];H($[0],Z,$[2],$[3],`Muro de referencia \xB7 ${y} mm (solo visual)`,"arriba"),H($[0],$[1],V,Z,`Muro de referencia \xB7 ${y} mm (solo visual)`,"izq"),i!=="esquina"&&(H(O,$[1],$[2],Z,"Muro de referencia","der"),Number(e.lados)!==3&&H(V,$[1],O,z,"Muro de referencia","abajo"))}(d||this.vistaPrev!==i)&&this.encuadrar(i==="esquina"?new q(.55,-.35,1):new q(.35,-.25,1)),this.vistaPrev=i}encuadrar(t){this.dir=t||this.dir||new q(.55,-.35,1);let e=new Nn;if(this.grupo.children.forEach(a=>{!a.isGridHelper&&a.material!==this.mats.MURO&&e.expandByObject(a)}),e.isEmpty())return;let i=e.getCenter(new q),r=e.getSize(new q).length()/2/Math.sin(this.camera.fov*Math.PI/360)*1.05;this.camera.position.copy(i).add(this.dir.clone().normalize().multiplyScalar(r)),this.camera.near=Math.max(.1,r/100),this.camera.far=r*50,this.camera.updateProjectionMatrix(),this.controls.target.copy(i),this.controls.update()}hover(t){if(!this.tip)return;let e=this.renderer.domElement.getBoundingClientRect();this.ptr.set((t.clientX-e.left)/e.width*2-1,-((t.clientY-e.top)/e.height)*2+1),this.ray.setFromCamera(this.ptr,this.camera);let i=this.ray.intersectObjects(this.grupo.children.filter(s=>s.isMesh),!1)[0];if(!i||!i.object.userData.info){this.tip.style.display="none";return}this.tip.textContent=i.object.userData.info,this.tip.style.display="block",this.tip.style.left=t.clientX+14+"px",this.tip.style.top=t.clientY+12+"px"}};var Nh=`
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

`;var S1=Math.PI/180;function Pf(n,{res:t=600,ti:e=20,te:i=0,mallado:s=!0}={}){let r=Object.keys(n.materiales),a=1/0,o=-1/0,l=1/0,c=-1/0;n.polys.forEach(f=>f.pts.forEach(m=>{a=Math.min(a,m.x),o=Math.max(o,m.x),l=Math.min(l,m.y),c=Math.max(c,m.y)}));let d=(o-a)*.05,p=(c-l)*.05;return{polygons:n.polys.map(f=>({pts:f.pts,matIdx:r.indexOf(f.comp)})),materials:r.map(f=>({k:n.materiales[f].k,kind:n.materiales[f].kind})),boundaryEdges:n.bordes,bounds:{minX:a-d,maxX:o+d,minY:l-p,maxY:c+p},res:Math.round(t*(n.escalaMalla||1)),te:i,ti:e,emiss:.9,flowDir:"h",dTcav:10,lp:n.lp/1e3,meshCheck:s,RsU:{vent:.13},RsF:{vent:.13}}}var Oh=null;function uv(){return Oh||(Oh=URL.createObjectURL(new Blob([Nh+`
self.onmessage = function (e) { const m = e.data; try {
  if (m.modo === 'analizar') { const r = AT_analyze(m.params, pr => self.postMessage({ tipo: 'progreso', valor: pr }));
    self.postMessage({ tipo: 'ok', id: m.id, r }, [r.T.buffer, r.TF.buffer, r.kGrid.buffer]); }
  else if (m.modo === 'verificar') { self.postMessage({ tipo: 'ok', id: m.id, r: AT_runVerification() }); }
} catch (err) { self.postMessage({ tipo: 'error', id: m.id, mensaje: (err && err.message) || String(err) }); } };`],{type:"application/javascript"}))),new Worker(Oh)}var Cf=Promise.resolve();function Uh(n,t){let e=()=>new Promise((s,r)=>{let a=uv();a.onmessage=o=>{let l=o.data;if(l.tipo==="progreso"){t&&t(l.valor);return}a.terminate(),l.tipo==="ok"?s(l.r):r(new Error(l.mensaje))},a.onerror=o=>{a.terminate(),r(new Error(o.message||"Error en el c\xE1lculo"))},a.postMessage({modo:"analizar",params:n,id:1})}),i=Cf.then(e,e);return Cf=i.catch(()=>{}),i}var ta=(Nh.match(/AT_VERSION\s*=\s*'([^']+)'/)||[])[1]||"?";function If(n,{ti:t,te:e,fRsiMin:i=.7}){return{U:n.U,L2D:n.L2D,fRsi:n.fRsi,tsiMin:n.tsiMin,tsiMinX:n.tsiMinX,tsiMinY:n.tsiMinY,ti:t,te:e,fRsiMin:i,cumpleFRsi:n.fRsi>=i-1e-12,convergido:n.conv.U.ok&&n.conv.F.ok,malla:n.mesh?n.mesh.change:null,res:n.grid?Math.round(Math.max(n.grid.nx,n.grid.ny)):null,version:n.version,fecha:new Date().toISOString()}}var dv=[["\u2014 Sin asignar \u2014",0,"#e0e0e0","unassigned"],["Cavidad aire NO ventilada (\u03BBeq ISO 10077-2)",0,"#ecf0f1","cav_unvent"],["Cavidad aire ligeramente ventilada (2\xB7\u03BBeq)",0,"#d5dbdb","cav_slight"],["Cavidad aire BIEN ventilada (= exterior)",0,"#b3e5fc","cav_vent"],["Aluminio",160,"#95a5a6","solid"],["Acero (Carbono)",50,"#546e7a","solid"],["Acero Inoxidable",17,"#b0bec5","solid"],["Poliamida 25% FV",.3,"#d35400","solid"],["PVC R\xEDgido",.17,"#9b59b6","solid"],["EPDM / Juntas",.25,"#2c3e50","solid"],["Silicona",.35,"#00bcd4","solid"],["Madera Blanda",.13,"#d3a36a","solid"],["Madera Dura",.18,"#8d6e63","solid"],["Tablero OSB",.13,"#c9a227","solid"],["Vidrio S\xF3dico",1,"#81d4fa","solid"],["Ladrillo Macizo (CTE)",.87,"#d84315","solid"],["Aislante XPS (CTE)",.034,"#f1c40f","solid"],["Aislante EPS (CTE)",.039,"#ffee58","solid"],["Poliuretano PUR (CTE)",.028,"#f39c12","solid"],["Lana Mineral MW (CTE)",.035,"#a1887f","solid"]].map(([n,t,e,i])=>({name:n,k:t,color:e,kind:i}));function Lf(n){let t=dv.map(s=>({...s})),e=(s,r,a,o)=>{let l=t.findIndex(c=>c.kind===a&&(a!=="solid"||Math.abs(c.k-r)<1e-9&&c.name===s));return l<0&&(t.push({name:s,k:r,color:o,kind:a}),l=t.length-1),l},i=n.map(({nombre:s,modelo:r,ti:a=20,te:o=0})=>{let l={};for(let[x,g]of Object.entries(r.materiales))l[x]=g.kind==="solid"?e(`${g.nombre} (\u03BB ${g.k})`,g.k,"solid",g.color):e(null,0,g.kind);let c=r.polys.map(x=>{let g=0;return x.pts.forEach((M,A)=>{let w=x.pts[(A+1)%x.pts.length];g+=M.x*w.y-w.x*M.y}),{pts:x.pts,signedArea:g/2,area:Math.abs(g/2),matIdx:l[x.comp]}}),d=r.bordes.map(x=>({p1:x.p1,p2:x.p2,type:x.type})),p=d.map(()=>[]);for(let x=0;x<d.length;x++)for(let g=x+1;g<d.length;g++){let M=d[x],A=d[g],w=(I,C)=>Math.hypot(I.x-C.x,I.y-C.y);Math.min(w(M.p1,A.p1),w(M.p1,A.p2),w(M.p2,A.p1),w(M.p2,A.p2))<.2&&(p[x].push(g),p[g].push(x))}let f=1/0,m=-1/0,_=1/0,b=-1/0;return c.forEach(x=>x.pts.forEach(g=>{f=Math.min(f,g.x),m=Math.max(m,g.x),_=Math.min(_,g.y),b=Math.max(b,g.y)})),{name:s,polygons:c,boundaryEdges:d,boundaryAdj:p,minX:f,maxX:m,minY:_,maxY:b,cropRect:null,calcBounds:null,zoomLevel:1,offsetX:0,offsetY:0,baseScale:1,T:null,kGrid:null,TF:null,showThermalMap:!1,showIsotherms:!1,lastU:0,lastFlux:0,lastL2D:0,lastFRsi:0,lastTsiMin:0,lastTsiMinX:null,lastTsiMinY:null,lastAlgo:"FDM \xB7 gradiente conjugado (v2)",results:null,settings:{tol:.1,Lp:r.lp,tExt:o,tInt:a,res:Math.round(600*(r.escalaMalla||1)),emiss:.9,flowDir:"h",dTcav:10,rsVent:.13,fRsiMin:.7,meshCheck:!0,psi:[]}}});return{format:"aislantherm",version:ta,origen:"Presupuestador caj\xF3n t\xFAnel \xB7 AISLANTECH",materials:t,workspaces:i}}var Df=tu(Gl(),1);var fv=50,Bh=300,pv=.13,mv=.04,Il=n=>(n[0][0]===n[n.length-1][0]&&n[0][1]===n[n.length-1][1]?n.slice(0,-1):n).map(([t,e])=>({x:t,y:e})),Fh=(n,t,e,i)=>[{x:n,y:t},{x:e,y:t},{x:e,y:i},{x:n,y:i}],ts=(n,t,e,i,s)=>({p1:{x:n,y:t},p2:{x:e,y:i},type:s}),Nf=.25,Ll=n=>(Number(n.pylCapas)||0)*(Number(n.pylEspesor)||0),ea=n=>Ll(n)>0?Math.max(0,Number(n.pylSeparacion)||0):0,gv=n=>-(Number(n.retranqueo)||0)-ea(n)-Ll(n),Of=n=>Math.min(0,Math.round(gv(n)*10)/10);function xv(n){let t=[[0,0],[5,.11],[7,.13],[10,.15],[15,.17],[25,.18]];if(n>=25)return .18;for(let e=1;e<t.length;e++)if(n<=t[e][0])return t[e-1][1]+(t[e][1]-t[e-1][1])*(n-t[e-1][0])/(t[e][0]-t[e-1][0]);return .18}function Uf(n,t,{mat:e,muro:i,conFunda:s=!0,lambdaAcero:r=fv}){let{D:a,H:o}=n,l=t.e,c=s?t.P:a,d=s?o+l:o,p=o+l+Bh,f=Number(i.retranqueo)||0,m=i.espesor,_=Ll(i),b=cs(i,d),x=b.cam,g=b.xw,M=b.xc,A=b.xi,w=m-f,I=!s&&M>0&&A<a?Math.max(b.vP,o):b.vP,C=[];if(C.push({pts:Fh(g,d,w,p),comp:"muro",nombre:i.nombre||"Muro"}),x>0&&C.push({pts:Fh(M,Math.max(d,I),g,p),comp:"camara",nombre:`C\xE1mara del trasdosado ${String(x).replace(".",",")} mm`}),_>0&&C.push({pts:Fh(A,I,M,p),comp:"pyl",nombre:`Placa de yeso ${i.pylCapas} \xD7 ${String(i.pylEspesor).replace(".",",")} mm`}),s){let L=ma(n,{...t,muro:i}),Y=t.relleno===!1?Vn(L.funda):L.funda;for(let H of Y)C.push({pts:Il(H[0]),comp:"eps",nombre:"Funda de EPS"});for(let H of L.holguraZona)C.push({pts:Il(H[0]),comp:"holgura",nombre:"Holgura de montaje"})}C.push({pts:Il(n.exterior),comp:"acero",nombre:"Premarco de acero"}),n.huecos.forEach(L=>C.push({pts:Il(L),comp:"tubo",nombre:"C\xE1mara del tubo"}));let y=(L,Y,H,$)=>Math.abs(Y-L)>1e-9?[ts(Math.min(L,Y),H,Math.max(L,Y),H,$)]:[],S=Math.max(0,A)+1e-6,V=[],O=Df.default.union(...C.map(L=>[[...L.pts.map(Y=>[Y.x,Y.y]),[L.pts[0].x,L.pts[0].y]]])).map(L=>L[0]);for(let L of O)for(let Y=0;Y<L.length-1;Y++){let[H,$]=L[Y],[lt,J]=L[Y+1];if(!(Math.max(H,lt)>S||Math.abs($-p)<1e-6&&Math.abs(J-p)<1e-6)){if(Math.abs($)<1e-6&&Math.abs(J)<1e-6){let nt=Math.min(H,lt),at=Math.min(Math.max(H,lt),0);at-nt>1e-6&&V.push(ts(nt,0,at,0,2));continue}Math.hypot(lt-H,J-$)>1e-6&&V.push(ts(H,$,lt,J,2))}}let z=Math.min(A,g),Z=[ts(0,0,c,0,3),...V,ts(c,0,c,d,1),...y(c,w,d,1),ts(w,d,w,p,1),ts(z,p,w,p,3)],Q={eps:{nombre:e.nombre,k:e.lambda,kind:"solid",color:"#e4e7ea"},acero:{nombre:"Acero (premarco)",k:r,kind:"solid",color:"#546e7a"},tubo:{nombre:"C\xE1mara del tubo \xB7 aire no ventilado (\u03BBeq)",k:0,kind:"cav_unvent",color:"#ecf0f1"},holgura:{nombre:"Holgura de montaje \xB7 aire no ventilado (\u03BBeq)",k:0,kind:"cav_unvent",color:"#f5f5f5"},muro:{nombre:`${i.nombre||"Muro"} (\u03BB equivalente)`,k:i.lambda,kind:"solid",color:"#c8b49c"},pyl:{nombre:"Placa de yeso laminado",k:Nf,kind:"solid",color:"#f3efe6"},camara:{nombre:"C\xE1mara del trasdosado \xB7 aire no ventilado (\u03BBeq)",k:0,kind:"cav_unvent",color:"#fafafa"}};return x>0||delete Q.camara,s||(delete Q.eps,delete Q.holgura),s&&!C.some(L=>L.comp==="holgura")&&delete Q.holgura,n.huecos.length||delete Q.tubo,_>0||delete Q.pyl,{polys:C,materiales:Q,bordes:Z,lp:p,lRef:p,conFunda:s,muro:{...i,Vc:p},escalaMalla:1}}var $s=n=>1/(pv+n.espesor/1e3/n.lambda+Ll(n)/1e3/Nf+xv(ea(n))+mv);function Ff(n,{res:t=450,ti:e=20,te:i=0}={}){let s=Pf(n,{res:t,ti:e,te:i,mallado:!1});return s.psiRefs=[{U:$s(n.muro),l_mm:n.lRef}],s}function Bf(n,{ti:t,te:e,fRsiMin:i=.7},s){let r=If(n,{ti:t,te:e,fRsiMin:i}),a=$s(s.muro);return{...r,U:void 0,Umuro:a,psi:Number.isFinite(n.psi)?n.psi:n.L2D-a*s.lRef/1e3,lRef:s.lRef,conFunda:s.conFunda}}function kf(n){let t=Lf(n);return t.origen="Presupuestador funda de premarco \xB7 AISLANTECH",t}function kh(n,t,e,{ti:i,te:s},r=45){let a=n.getContext("2d"),o=n.width,l=n.height,c=e.polys.filter(L=>L.comp!=="muro"&&L.comp!=="pyl"&&L.comp!=="camara"),d=1/0,p=-1/0,f=1/0,m=-1/0;c.forEach(L=>L.pts.forEach(Y=>{d=Math.min(d,Y.x),p=Math.max(p,Y.x),f=Math.min(f,Y.y),m=Math.max(m,Y.y)})),d=Math.min(d,-(e.muro.retranqueo||0))-r*.4,p+=r,f-=8,m+=r;let _=Math.min((o-40)/(p-d),(l-90)/(m-f)),b=(o-(p-d)*_)/2-d*_,x=40+(m-f)*_+f*_,g=L=>b+L*_,M=L=>x-L*_;a.fillStyle="#fff",a.fillRect(0,0,o,l),a.save(),a.beginPath(),a.rect(g(d),M(m),(p-d)*_,(m-f)*_),a.clip();let A=t.grid,w=t.TF,I=t.kGrid,C=A.h*_,y=Math.max(0,Math.floor((d-A.x0)/A.h)),S=Math.min(A.nx-1,Math.ceil((p-A.x0)/A.h)),V=Math.max(0,Math.floor((f-A.y0)/A.h)),O=Math.min(A.ny-1,Math.ceil((m-A.y0)/A.h));for(let L=V;L<=O;L++)for(let Y=y;Y<=S;Y++){let H=L*A.nx+Y;if(!(I[H]>0))continue;let $=Math.max(0,Math.min(1,(w[H]-s)/(i-s)));a.fillStyle=`hsl(${(1-$)*240},75%,50%)`,a.fillRect(g(A.x0+Y*A.h),M(A.y0+(L+1)*A.h),C+.6,C+.6)}a.fillStyle="rgba(160,0,0,0.95)";for(let L=V;L<=O;L++)for(let Y=y;Y<=S;Y++){let H=L*A.nx+Y;I[H]>0&&(Y<A.nx-1&&I[H+1]>0&&(w[H]-13)*(w[H+1]-13)<0&&a.fillRect(g(A.x0+(Y+1)*A.h)-1,M(A.y0+(L+.5)*A.h)-1,2,2),L<A.ny-1&&I[H+A.nx]>0&&(w[H]-13)*(w[H+A.nx]-13)<0&&a.fillRect(g(A.x0+(Y+.5)*A.h)-1,M(A.y0+(L+1)*A.h)-1,2,2))}for(let L of e.polys)a.beginPath(),L.pts.forEach((Y,H)=>H?a.lineTo(g(Y.x),M(Y.y)):a.moveTo(g(Y.x),M(Y.y))),a.closePath(),a.strokeStyle=L.comp==="acero"?"rgba(0,0,0,0.85)":"rgba(0,0,0,0.45)",a.lineWidth=L.comp==="acero"?1.2:.8,a.stroke();a.lineWidth=4;for(let L of e.bordes)a.strokeStyle=L.type===2?"#d32f2f":L.type===1?"#1976d2":"#9e9e9e",a.setLineDash(L.type===3?[6,4]:[]),a.beginPath(),a.moveTo(g(L.p1.x),M(L.p1.y)),a.lineTo(g(L.p2.x),M(L.p2.y)),a.stroke();if(a.setLineDash([]),a.restore(),a.font="bold 13px Montserrat, sans-serif",a.fillStyle="#d32f2f",a.textAlign="left",a.fillText("INTERIOR",g(d)+2,26),a.fillStyle="#1976d2",a.textAlign="right",a.fillText("EXTERIOR",g(p)-2,26),a.fillStyle="#666",a.textAlign="center",a.font="11px Open Sans, sans-serif",a.fillText(e.conFunda?"CON FUNDA":"SIN FUNDA",o/2,26),a.fillText("carpinter\xEDa (adiab\xE1tico)",g(Math.min(20,(p+d)/2)),Math.min(l-34,M(f)+14)),a.textAlign="left",t.tsiMinX!==null&&t.tsiMinX!==void 0){let L=g(t.tsiMinX),Y=M(t.tsiMinY);a.beginPath(),a.arc(L,Y,8,0,7),a.strokeStyle="#fff",a.lineWidth=4,a.stroke(),a.strokeStyle="#d32f2f",a.lineWidth=2,a.stroke();let H=`\u03B8si,min ${t.tsiMin.toFixed(1).replace(".",",")} \xB0C`;a.font="bold 12px Montserrat, sans-serif";let $=a.measureText(H).width,lt=Math.min(L+12,o-$-12);a.fillStyle="rgba(255,255,255,.9)",a.fillRect(lt-4,Y+10,$+8,17),a.fillStyle="#d32f2f",a.fillText(H,lt,Y+23)}let z=l-16,Z=30,Q=o-60;for(let L=0;L<Q;L++)a.fillStyle=`hsl(${(1-L/Q)*240},75%,50%)`,a.fillRect(Z+L,z,1,8);a.fillStyle="#555",a.font="11px Open Sans, sans-serif",a.fillText(`${s} \xB0C`,Z,z-4),a.textAlign="right",a.fillText(`${i} \xB0C`,Z+Q,z-4),a.textAlign="center",a.fillText("campo de temperaturas (Rsi 0,25) \xB7 rojo: isoterma 13 \xB0C \xB7 vista parcial del muro",o/2,z-4),a.textAlign="left"}var Yt=window.AISLANTECH_TARIFAS;if(!Yt)throw new Error("Falta config/tarifas.js");var Ye=Object.assign({ti:20,te:0,fRsiMin:.7,resolucion:450},Yt.termico||{}),Ni={...Bi,...Yt.accesorios||{}},Xs=null,zh=!1,_v={ancho:1e3,alto:1e3,lados:4,remate:"funda"},Rn={...Hl,...Yt.limites||{}},Nl=Yt.muros&&Yt.muros.length?Yt.muros:[{id:"eq015",nombre:"Muro con aislamiento (\u03BBeq 0,15)",espesor:250,lambda:.15}],it=n=>document.getElementById(n),Se=n=>n.toLocaleString("es-ES",{style:"currency",currency:Yt.moneda||"EUR"}),Pt=(n,t=0)=>n.toLocaleString("es-ES",{minimumFractionDigits:t,maximumFractionDigits:t}),Ae=(n,t)=>n==null||!isFinite(n)?"\u2014":Pt(n,t),de=n=>String(n??"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Vf=new URLSearchParams(location.search).get("modo")==="interno",Vh="aislantech.presupuestador.premarco.v1",Hf="aislantech.presupuestador.premarco.perfiles",Hh="aislantech.presupuestador.premarco.muro",yv="aislantech.aislantherm.importar",vv="../Aislantherm%20v2.html?importar=presupuestador",Wf=()=>new Date().toLocaleDateString("es-ES"),Oi={leer:(n,t)=>{try{return JSON.parse(localStorage.getItem(n))??t}catch{return t}},escribir:(n,t)=>{try{return localStorage.setItem(n,JSON.stringify(t)),!0}catch{return!1}}},$f=["perfil","ladoInt","ladoCarp","unidades","P","e","holgura","relleno","caraRanura","posRanura","colaBoca","colaFondo","colaProf","material","barras","escuadras","fijaciones","referencia"],Mv=["relleno"],bv=["perfil","ladoInt","ladoCarp","unidades","material","referencia","caraRanura"],ns=()=>({...Yt.porDefecto,referencia:""}),vn=Oi.leer(Hf,{}),Ee={...Yt.muroPorDefecto||{muro:Nl[0].id,retranqueo:0},...Oi.leer(Hh,{})},ie=Sv()||ns(),ce=(Oi.leer(Vh,{}).lineas||[]).map(n=>({...n,cfg:{...ns(),...n.cfg}})),Mn=null,oe=null,cn=new Map,es=()=>Oi.escribir(Vh,{lineas:ce,entrega:sa()}),Ol={envio2m:"Portes \xB7 barras enteras de 2 m",envio1m:"Portes \xB7 cortado en trozos de 1 m",taller:"Recogida en taller (sin portes)"},sa=()=>(document.getElementById("entrega")||{}).value||"envio2m",Wh=()=>{let n=new Set([ie.perfil,...ce.map(t=>t.cfg.perfil)]);for(let t of Object.keys(vn))!n.has(t)&&Object.keys(vn).length>12&&delete vn[t];Oi.escribir(Hf,vn)||Pe("No se pudo guardar el perfil en este navegador (almacenamiento lleno o privado).")},is=n=>Fl(n)||vn[n]||null,pi=()=>({...Nl.find(t=>t.id===Ee.muro)||Nl[0],retranqueo:Number(Ee.retranqueo)||0,pylCapas:Number(Ee.pylCapas)||0,pylEspesor:Number(Ee.pylEspesor)||12.5,pylSeparacion:Math.max(0,Number(Ee.pylSeparacion)||0),pylBorde:Number(Ee.pylBorde)||0}),Xf=n=>n.retranqueo>0?`retranqueado ${Pt(n.retranqueo,1)} mm hacia el exterior`:n.retranqueo<0?`sobresale ${Pt(-n.retranqueo,1)} mm hacia el interior`:"enrasado con la cara del muro",qf=n=>n.pylCapas?`${n.pylCapas} \xD7 ${Pt(n.pylEspesor,1)} mm`:"sin placa";function Sv(){if(!location.hash.slice(1))return null;let n=new URLSearchParams(location.hash.slice(1)),t=ns();for(let e of $f)n.has(e)&&(t[e]=Mv.includes(e)?n.get(e)==="1":bv.includes(e)?n.get(e):Number(n.get(e)));return t}function Ev(){let n=new URLSearchParams;for(let t of $f)n.set(t,typeof ie[t]=="boolean"?ie[t]?"1":"0":ie[t]);history.replaceState(null,"","#"+n.toString())}var Tv=n=>({...Ni,...Number.isFinite(n.colaBoca)?{llaveAncho:n.colaBoca}:{},...Number.isFinite(n.colaFondo)?{colaFondo:n.colaFondo}:{},...Number.isFinite(n.colaProf)?{llave:n.colaProf}:{}}),Gh=n=>({...n,muro:pi(),ac:Tv(n),ranura:n.caraRanura!=="no",caraRanura:n.caraRanura==="no"?"auto":n.caraRanura||"auto",posRanura:Number.isFinite(n.posRanura)?n.posRanura:void 0});function Yf(n){let t=is(n.perfil);if(!t)return{err:["El perfil de esta l\xEDnea no est\xE1 en este navegador: vuelve a subir su DXF o abre el presupuesto (.json) que lo contiene."]};let e;try{e=Qs(t,n)}catch(s){return{perfil:t,err:["Perfil no v\xE1lido: "+s.message]}}let i=ru(e,Gh(n));if(i.length)return{perfil:t,po:e,err:i};try{return{perfil:t,po:e,sec:ma(e,Gh(n)),err:[]}}catch(s){return{perfil:t,po:e,err:[s.message]}}}function ss(n){let t=Yf(n),e=[...t.err,...cu(n,Rn)];return e.length||!t.sec?{...t,err:e}:{...t,err:e,pre:lu(t.sec,n,Yt,{perfilCatalogo:t.perfil.origen==="catalogo"})}}it("material").innerHTML=(Yt.materiales||[]).map(n=>`<option value="${de(n.id)}">${de(n.nombre)} \xB7 \u03BB ${Pt(n.lambda,3)}</option>`).join("");it("muro").innerHTML=Nl.map(n=>`<option value="${de(n.id)}">${de(n.nombre)} \xB7 ${n.espesor} mm</option>`).join("");function jf(){let n=Object.values(vn);it("perfil").innerHTML=`<optgroup label="Cat\xE1logo">${da.map(t=>`<option value="${t.id}">${de(t.nombre)}</option>`).join("")}</optgroup>`+(n.length?`<optgroup label="Subidos (DXF)">${n.map(t=>`<option value="${t.id}">${de(t.nombre)}</option>`).join("")}</optgroup>`:"")}function ra(){jf(),is(ie.perfil)||(Pe("El perfil del enlace no est\xE1 en este navegador: se usa el de cat\xE1logo."),ie.perfil=da[0].id);for(let n of["perfil","ladoInt","ladoCarp","unidades","P","e","holgura","caraRanura","posRanura","colaBoca","colaFondo","colaProf","material","barras","escuadras","fijaciones","referencia"])it(n).value=ie[n]??"";it("relleno").checked=ie.relleno!==!1,it("muro").value=Ee.muro,it("retranqueo").value=Ee.retranqueo,it("pylCapas").value=String(Ee.pylCapas||0),it("pylEspesor").value=String(Ee.pylEspesor||12.5),it("pylSeparacion").value=Ee.pylSeparacion||0,it("pylBorde").value=Ee.pylBorde||0}function Av(){let n=s=>{let r=it(s).value.trim();return r===""?NaN:Number(r)};ie={perfil:it("perfil").value,ladoInt:it("ladoInt").value,ladoCarp:it("ladoCarp").value,unidades:it("unidades").value,P:n("P"),e:n("e"),holgura:n("holgura"),relleno:it("relleno").checked,caraRanura:it("caraRanura").value,posRanura:n("posRanura"),colaBoca:n("colaBoca"),colaFondo:n("colaFondo"),colaProf:n("colaProf"),material:it("material").value,barras:n("barras"),escuadras:n("escuadras"),fijaciones:n("fijaciones"),referencia:it("referencia").value.trim()};let t=n("retranqueo"),e=n("pylSeparacion"),i=n("pylBorde");Ee={muro:it("muro").value,retranqueo:Number.isFinite(t)&&t>=-60&&t<=200?t:Ee.retranqueo,pylCapas:Number(it("pylCapas").value)||0,pylEspesor:Number(it("pylEspesor").value)||12.5,pylSeparacion:Number.isFinite(e)&&e>=0&&e<=150?e:Ee.pylSeparacion||0,pylBorde:Number.isFinite(i)&&i>=-400&&i<=150?i:Ee.pylBorde||0},Oi.escribir(Hh,Ee)}function Zf(){let n=is(it("perfil").value);if(!n)return;let t=n.orientacion||{ladoInt:"L",ladoCarp:"B"};it("ladoInt").value=t.ladoInt,it("ladoCarp").value=t.ladoCarp,it("unidades").value="auto",Jf(!0)}function Jf(n){let t=is(it("perfil").value);if(t)try{let e=Qs(t,{ladoInt:it("ladoInt").value,ladoCarp:it("ladoCarp").value,unidades:it("unidades").value});(n||!(Number(it("P").value)>=e.D))&&(it("P").value=Math.ceil(e.D)+20)}catch{}}var Kf=n=>_i(Yt,n.material).lambda;function kn(n,t=!0){let e=pi();return[n.perfil,n.ladoInt,n.ladoCarp,n.unidades,...t?["F",n.P,n.e,n.holgura,n.relleno!==!1?1:0,n.caraRanura||"auto",n.posRanura??"",n.colaBoca??"",n.colaFondo??"",n.colaProf??"",Kf(n)]:["S",n.e],e.espesor,e.lambda,e.retranqueo,e.pylCapas,e.pylCapas?e.pylEspesor:0,ea(e),e.pylCapas?e.pylBorde:0,Ye.ti,Ye.te,Ye.resolucion,ta].join("|")}function Qf(n,t){let{po:e}=Yf(n),i=_i(Yt,n.material);return Uf(e,Gh(n),{mat:{nombre:i.nombre,lambda:i.lambda},muro:pi(),conFunda:t})}async function zf(n,t,e){let i=kn(n,t);if(cn.has(i))return cn.get(i);let s=Qf(n,t),r=await Uh(Ff(s,{res:Ye.resolucion,ti:Ye.ti,te:Ye.te}),e),a={r,modelo:s,resumen:Bf(r,Ye,s)};for(cn.set(i,a);cn.size>10;)cn.delete(cn.keys().next().value);return a}async function aa(n,t){let e=o=>l=>t&&t({...l,caso:o}),i=await zf(n,!0,e("con funda")),s=await zf(n,!1,e("sin funda")),r=kn(n),a=!1;for(let o of ce)kn(o.cfg)===r&&(o.termico={clave:r,con:i.resumen,sin:s.resumen},a=!0);return a&&(es(),zn()),{con:i,sin:s}}function oa(n){let t=kn(n),e=kn(n,!1);if(cn.has(t)&&cn.has(e))return{con:cn.get(t).resumen,sin:cn.get(e).resumen};let i=ce.find(s=>s.termico&&s.termico.clave===t);return i?i.termico:null}var wv=n=>n&&n.stage?`${n.caso?n.caso+" \xB7 ":""}${n.stage==="U"?"flujo de calor (Rsi 0,13)":n.stage==="fRsi"?"fRsi (Rsi 0,25)":"malla"} \xB7 iteraci\xF3n ${n.iter??""}`:"Calculando\u2026";async function Rv(){if(!oe)return;let n={...oe.cfg};it("btnTermico").disabled=!0,it("termEstado").textContent="Calculando con Aislantherm v2 (con y sin funda)\u2026";try{await aa(n,t=>{it("termEstado").textContent=wv(t)})}catch(t){it("termEstado").innerHTML=`<span class="ko">Error en el c\xE1lculo: ${de(t.message)}</span>`}finally{it("btnTermico").disabled=!1,qs()}}var tp=n=>n&&n.sin&&n.con&&n.sin.psi>0?1-n.con.psi/n.sin.psi:null;function ep(n){if(!n)return"";let{con:t,sin:e}=n,i=[];(!t.convergido||!e.convergido)&&i.push('<div class="errbox">C\xE1lculo no convergido: no uses estos valores.</div>');let s=tp(n);return`${i.join("")}
    <div class="kpi"><div class="kpi-l">\u03A8 con funda</div><div class="kpi-v">${Ae(t.psi,3)} <small>W/(m\xB7K)</small></div><div class="kpi-s">sin funda ${Ae(e.psi,3)}</div></div>
    <div class="kpi ${s>0?"ok":""}"><div class="kpi-l">Reducci\xF3n de \u03A8</div><div class="kpi-v">${s===null?"\u2014":Ae(s*100,0)+" %"}</div><div class="kpi-s">por metro de premarco</div></div>
    <div class="kpi ${t.cumpleFRsi?"ok":"bad"}"><div class="kpi-l">f<sub>Rsi</sub> con funda</div><div class="kpi-v">${Ae(t.fRsi,3)}</div><div class="kpi-s">${t.cumpleFRsi?"\u2714 cumple":"\u2718 no cumple"} \u2265 ${Ae(t.fRsiMin,2)} \xB7 sin funda ${Ae(e.fRsi,3)}</div></div>
    <div class="kpi"><div class="kpi-l">\u03B8<sub>si,min</sub> con funda</div><div class="kpi-v">${Ae(t.tsiMin,1)} <small>\xB0C</small></div><div class="kpi-s">sin funda ${Ae(e.tsiMin,1)} \xB0C \xB7 ${t.ti} / ${t.te} \xB0C</div></div>`}function qs(){let n=!!oe;if(it("btnTermico").disabled=!n,!n){it("termKpis").innerHTML="",it("campo").hidden=!0,it("campoSel").hidden=!0,["btnInforme","btnAislantherm","btnProyecto"].forEach(r=>{it(r).disabled=!0});return}let t=oe.cfg,e=oa(t);it("termKpis").innerHTML=ep(e),it("btnInforme").disabled=!e,it("btnAislantherm").disabled=it("btnProyecto").disabled=!1;let i=document.querySelector('input[name="campoVer"]:checked').value,s=cn.get(kn(t,i==="con"));it("campoSel").hidden=!(cn.has(kn(t))&&cn.has(kn(t,!1))),s&&s.r?(it("campo").hidden=!1,kh(it("campo"),s.r,s.modelo,Ye)):it("campo").hidden=!0,it("btnTermico").disabled||(it("termEstado").innerHTML=e?`N\xFAcleo Aislantherm ${de(e.con.version)} \xB7 encuentro premarco + funda + muro ${de(pi().nombre)} \xB7 \u03BB funda ${Pt(Kf(t),3)} \xB7 \u03A8 referido a U<sub>muro</sub> ${Ae(e.con.Umuro,3)} W/(m\xB2K)`:"Sin calcular para esta configuraci\xF3n. Son dos c\xE1lculos (con y sin funda) de unos segundos cada uno.")}var np=new Pl(it("visor"),it("tip"));function ip(n=!1){oe&&np.construir(oe.sec,{...oe.cfg,..._v},{vista:it("vista3d").value,ac:oe.sec.ac,muro:pi(),verMuro:it("verMuro").checked,transparente:it("transp").checked,grafitado:oe.cfg.material==="eps_g",accesorios:it("verAcc").checked,reencuadrar:n})}function en({reencuadrar:n=!1}={}){Av();let t=is(ie.perfil);it("perfilVista").innerHTML=t?hu(t,ie):"";let e=ss(ie),i=e.po?[...e.po.avisos]:[];t&&t.ignorado&&Object.keys(t.ignorado).length&&i.push("Entidades del DXF no usadas: "+Object.entries(t.ignorado).map(([o,l])=>`${o} \xD7 ${l}`).join(", ")+(t.ignorado.INSERT?" (descomp\xF3n los bloques antes de exportar).":".")),it("perfilAvisos").hidden=!i.length,it("perfilAvisos").innerHTML=i.map(de).join("<br>"),it("perfilInfo").innerHTML=e.po?`${de(t.nombre)} \xB7 <b>${Pt(e.po.D,1)} \xD7 ${Pt(e.po.H,1)} mm</b> (profundidad \xD7 altura de montaje) \xB7 secci\xF3n de acero ${Pt(e.po.areaAcero,1)} mm\xB2${e.po.huecos.length?` \xB7 ${e.po.huecos.length} c\xE1mara(s) cerrada(s)`:""}${t.origen==="dxf"?' \xB7 <span class="badge">DXF del cliente</span> requiere revisi\xF3n t\xE9cnica':""}`:"",it("fundaNota").innerHTML=e.po?`Recubrimiento exterior = profundidad \u2212 perfil = <b>${Pt(ie.P-e.po.D,1)} mm</b> (0 o \u2265 ${Rn.recExt} mm). Grosor en obra ${Rn.e[0]}\u2013${Rn.e[1]} mm. ${e.sec?`Secci\xF3n de EPS ${Pt(e.sec.area,0)} mm\xB2${e.sec.funda.length>1?` en ${e.sec.funda.length} piezas (principal + ${e.sec.funda.length-1} relleno${e.sec.funda.length>2?"s":""})`:""}.`:""}`:"";let s=e.sec&&e.sec.ranura;it("ranuraNota").innerHTML=s?`Ranura ${Pt(s.ancho,1)} \xD7 ${Pt(s.prof,1)} mm en la cara <b>${s.cara==="exterior"?"exterior":"de obra"}</b>, eje a ${Pt(s.centro,1)} mm (${s.cara==="exterior"?"desde la carpinter\xEDa":"desde la cara interior"}) \xB7 EPS bajo la llave ${Pt(s.lig,1)} mm \xB7 tornillo \xD8${Ni.tornilloDiam} \xD7 ${s.tornillo} mm`+(()=>{let o=ou(e.sec.ac);return`<br>Apriete: cada fijaci\xF3n comprime el EPS con ${Pt(o.areaFij/100,1)} cm\xB2 y admite \u2248 <b>${Pt(o.fuerzaFij,0)} N</b> antes de deformarlo un 10 % (\u03C310 ${o.sigma10} kPa); cada brazo de escuadra, ${Pt(o.areaEsc/100,1)} cm\xB2 y \u2248 ${Pt(o.fuerzaEsc,0)} N. La llave no hace tope en el acero: aprieta con limitador de par y solo hasta asentar la llave.`})()+(s.avisos.length?`<br><span style="color:#b3261e">${s.avisos.map(de).join("<br>")}</span>`:""):ie.caraRanura==="no"?"Sin ranura: escuadras y fijaciones no se pueden colocar (solo para pegar la funda).":"",["btnStlEsc","btnStlFij"].forEach(o=>{it(o)&&(it(o).disabled=!s)}),it("pedidoNota").innerHTML=Number.isInteger(ie.barras)&&ie.barras>0?`${ie.barras} barra${ie.barras>1?"s":""} = ${Pt(ie.barras*(Yt.barra||2e3)/1e3,1)} m de funda. Fijaciones sugeridas: ${tr(ie.barras,Yt)} (una cada ${Ni.separacion} mm); deja el campo vac\xEDo para usarlas. Escuadras: una por esquina a inglete.`:"",it("fijaciones").placeholder=Number.isInteger(ie.barras)?`${tr(ie.barras,Yt)}`:"";let r=pi();{let o=r.pylCapas*r.pylEspesor||0,l=ea(r),c=Of(r);it("pylSeparacion").disabled=it("pylBorde").disabled=!r.pylCapas,it("muroNota").innerHTML=`Premarco ${Xf(r)} \xB7 cara acabada ${r.pylCapas?`con placa ${qf(r)}${l?` a ${Pt(l,1)} mm del muro (c\xE1mara de aire)`:" pegada al muro"}${r.pylBorde<0?`, bajando ${Pt(-r.pylBorde,1)} mm por delante de la funda`:r.pylBorde>0?`, qued\xE1ndose ${Pt(r.pylBorde,1)} mm antes de la funda (lo rellena el EPS)`:""}`:"sin placa"}.`+(c<0?` <b>La funda rellena ${Pt(-c,1)} mm de EPS</b> entre la cara acabada y el premarco.`:r.retranqueo+l+o<0?` El premarco sobresale ${Pt(-(r.retranqueo+l+o),1)} mm de la cara acabada.`:" Premarco enrasado con la cara acabada.")+` En la secci\xF3n puedes arrastrar el premarco, el muro y la placa.<br>\u03BB equivalente ${Pt(r.lambda,2)} W/(m\xB7K), U<sub>muro</sub> ${Ae($s(r),3)} W/(m\xB2K). Muro homog\xE9neo de referencia para comparar con y sin funda; no es el muro real de la obra.`}it("errores").hidden=!e.err.length,it("errores").innerHTML=e.err.length?"<b>Revisa:</b><ul>"+e.err.map(o=>`<li>${de(o)}</li>`).join("")+"</ul>":"",document.body.classList.toggle("invalido",e.err.length>0);for(let o of["btnDxf","btnStlEsc","btnStlFij","btnAnadir"])it(o).disabled=e.err.length>0||o.startsWith("btnStl")&&!(e.sec&&e.sec.ranura);if(e.err.length){oe=null,it("precioLinea").textContent="",Xs||(it("seccion").innerHTML=""),Gf(null),qs(),it("datos").innerHTML="";return}oe={...e,cfg:{...ie}};let a=`${ie.perfil}|${ie.ladoInt}|${ie.ladoCarp}`;a!==en.clave&&(n=!0,en.clave=a),ip(n),it("seccion").innerHTML=Xl(e.sec,{accesorios:e.sec.ac,relleno:ie.relleno!==!1,muro:pi(),editable:!0}),it("precioLinea").innerHTML=`${t.origen==="dxf"?'<span class="badge">Perfil DXF</span> ':""}Barra de ${Pt((Yt.barra||2e3)/1e3,0)} m: <b>${Se(e.pre.precioBarra)}</b> + IVA \xB7 Esta l\xEDnea (${e.pre.medidas.barras} barras${e.pre.medidas.escuadras||e.pre.medidas.fijaciones?" + accesorios":""}): <b>${Se(e.pre.base)}</b> + IVA`,Gf(e.pre),Cv(e),qs(),Ev()}var Ul=(()=>{let n=new Map;return(t,e)=>{let i=`${e}|${t.P}|${t.S}|${t.ext>0}|${t.ranura?t.ranura.cara+t.ranura.lig:""}|${t.ac.llave}|${t.ac.llaveAncho}|${t.ac.colaFondo}`;return n.has(i)||n.set(i,Ef(e==="esc"?Kr(t,t.ac):Qr(t,t.ac))/1e3*(Ni.densidad||1.24)),n.get(i)}})();function Gf(n){if(!n){it("planKpis").innerHTML=it("planTabla").innerHTML="",it("planResumen").textContent="";return}let t=n.medidas,e=oe.sec;it("planResumen").textContent=`${t.barras} barra${t.barras>1?"s":""} de ${Pt(t.barra/1e3,0)} m`,it("planKpis").innerHTML=[[Se(n.precioBarra),`por barra de ${Pt(t.barra/1e3,0)} m + IVA`],[Pt(t.metros,1),"m de funda"],[Pt(t.volBarras,3),"m\xB3 de EPS"],[t.escuadras,`escuadras \xB7 ${Pt(Ul(e,"esc"),0)} g/ud`],[t.fijaciones,`fijaciones \xB7 ${Pt(Ul(e,"fij"),1)} g/ud`],[t.tornillos,`tornillos${t.largoTornillo?` \xD8${Ni.tornilloDiam} \xD7 ${t.largoTornillo}`:""}`]].map(([i,s])=>`<div class="kpi"><div class="kpi-v">${i}</div><div class="kpi-s">${s}</div></div>`).join(""),it("planTabla").innerHTML='<tr><th>Concepto</th><th class="r">Cant.</th><th class="r">Precio ud.</th><th class="r">Importe</th></tr>'+n.lineas.map(i=>`<tr><td>${de(i.concepto)}</td><td class="r">${Pt(i.cant)}</td><td class="r">${Se(i.pvp)}</td><td class="r">${Se(i.pvp*i.cant)}</td></tr>`).join("")+`<tr><th colspan="3">Base imponible</th><td class="r"><b>${Se(n.base)}</b></td></tr>`}function Cv(n){let{po:t,sec:e,pre:i,perfil:s}=n,r=ie,a=_i(Yt,r.material),o=i.medidas,l=[["Perfil",`${de(s.nombre)} \xB7 ${Pt(t.D,1)} \xD7 ${Pt(t.H,1)} mm${s.origen==="dxf"?" \xB7 DXF del cliente (requiere revisi\xF3n t\xE9cnica)":" \xB7 cat\xE1logo"}`],["Funda",`profundidad ${Pt(e.P,1)} mm \xB7 grosor en obra ${Pt(e.e,1)} mm \xB7 recubrimiento exterior ${Pt(e.ext,1)} mm \xB7 holgura ${Pt(e.holgura,1)} mm`],["Secci\xF3n de EPS",`${Pt(o.areaSeccion,0)} mm\xB2 \xB7 ${Pt(o.areaSeccion/1e3,3)} m\xB3 por km de barra${e.funda.length>1?` \xB7 ${r.relleno!==!1?`${e.funda.length} piezas (con rellenos)`:"solo la pieza principal"}`:""}`],["Material",`${de(a.nombre)} \xB7 \u03BB ${Pt(a.lambda,3)} W/(m\xB7K)`],["Barras",`${o.barras} \xD7 ${o.barra} mm \xB7 ${Pt(o.metros,1)} m \xB7 ${Pt(o.volBarras,4)} m\xB3 de EPS \xB7 ${Se(i.precioBarra)} por barra + IVA`],["Accesorios impresos",`${o.escuadras} escuadras (brazo ${Ni.brazo} mm, \u2248 ${Pt(Ul(e,"esc"),0)} g) \xB7 ${o.fijaciones} fijaciones laterales (${Ni.ancho} mm, \u2248 ${Pt(Ul(e,"fij"),1)} g) \xB7 llave en cola de milano ${e.ac.llaveAncho} \u2192 ${e.ac.colaFondo} \xD7 ${e.ac.llave} mm \xB7 ${o.tornillos} tornillos${o.largoTornillo?` \xD8${Ni.tornilloDiam} \xD7 ${o.largoTornillo} mm`:""}`]];Vf&&l.push(["Desglose de coste (interno)",'<table class="t">'+i.lineas.map(c=>`<tr><td>${de(c.concepto)}</td><td class="r">${Pt(c.cant,c.ud==="barra"||c.ud==="ud"||c.ud==="corte"?0:3)} ${c.ud}</td><td class="r">${Se(c.precio)}</td><td class="r">${Se(c.importe)}</td></tr>`).join("")+`<tr><th colspan="3">Coste</th><td class="r">${Se(i.coste)}</td></tr></table>`]),it("datos").innerHTML=l.map(([c,d])=>`<tr><th>${c}</th><td>${d}</td></tr>`).join("")}function sp(n){let t=is(n.perfil),e=_i(Yt,n.material);return`${t&&t.origen==="dxf"?'<span class="badge">Perfil DXF</span> ':""}${de(t?t.nombre:n.perfil)} \xB7 P ${Pt(n.P,1)} \xB7 e ${Pt(n.e,1)} mm<br>
    <small>${n.barras} barras de ${Pt((Yt.barra||2e3)/1e3,0)} m${n.escuadras?` \xB7 ${n.escuadras} escuadras`:""} \xB7 ${Number.isFinite(n.fijaciones)?n.fijaciones:tr(n.barras,Yt)} fijaciones \xB7 ${de(e.nombre)}</small>`}function zn(){if(it("nLineas").textContent=ce.length?`${ce.length} l\xEDnea${ce.length>1?"s":""}`:"",["btnTermTodas","btnDxfTodas","btnAislanthermTodas","btnImprimir","btnExportar","btnVaciar"].forEach(i=>{it(i).disabled=!ce.length}),!ce.length){it("lineas").innerHTML='<p class="note">Todav\xEDa no hay l\xEDneas. Configura la funda y el n\xFAmero de barras y pulsa \xABA\xF1adir al presupuesto\xBB. A\xF1ade una l\xEDnea por cada secci\xF3n distinta.</p>';return}let n=[],t='<div class="tabla-scroll"><table class="t lineas"><tr><th>#</th><th>Referencia</th><th>Configuraci\xF3n</th><th>T\xE9rmica</th><th class="r">Barras</th><th class="r">\u20AC/barra</th><th class="r">Importe</th><th></th></tr>';ce.forEach((i,s)=>{let{pre:r,err:a}=ss(i.cfg);r&&!a.length&&n.push(r.base);let o=i.termico&&i.termico.clave===kn(i.cfg)?i.termico:oa(i.cfg),l=o?`<span class="${o.con.cumpleFRsi?"":"ko"}">\u03A8 ${Ae(o.con.psi,3)} (\u2212${Ae(tp(o)*100,0)} %)<br>f<sub>Rsi</sub> ${Ae(o.con.fRsi,3)}</span>`:`<button class="btn btn-out btn-xs" data-acc="term" data-i="${s}" type="button"${a.length?" disabled":""}>Calcular</button>`;t+=`<tr class="${Mn===s?"editando":""}"><td>${s+1}</td><td>${de(i.cfg.referencia)||"\u2014"}</td><td>${sp(i.cfg)}${a.length?`<div class="ko">${de(a.join(" \xB7 "))}</div>`:""}</td>
      <td class="term">${l}</td><td class="r">${i.cfg.barras}</td><td class="r">${r?Se(r.precioBarra):"\u2014"}</td><td class="r"><b>${r?Se(r.base):"\u2014"}</b></td>
      <td class="acc"><button class="btn btn-out btn-xs" data-acc="editar" data-i="${s}" type="button">Editar</button><button class="btn btn-out btn-xs" data-acc="dup" data-i="${s}" type="button">Duplicar</button>${r?`<button class="btn btn-out btn-xs" data-acc="dxf" data-i="${s}" type="button">DXF</button>`:""}${o?`<button class="btn btn-out btn-xs" data-acc="informe" data-i="${s}" type="button">Informe</button>`:""}<button class="btn btn-out btn-xs" data-acc="borrar" data-i="${s}" type="button" aria-label="Eliminar l\xEDnea ${s+1}">\u2715</button></td></tr>`});let e=$l(n,Yt,sa());t+=`<tr class="subt"><td colspan="6">Preparaci\xF3n de pedido</td><td class="r">${Se(e.preparacion)}</td><td></td></tr>
        <tr class="subt"><td colspan="6">${de(Ol[sa()])}</td><td class="r">${Se(e.portes)}</td><td></td></tr>
        <tr class="subt"><td colspan="6">Base imponible</td><td class="r">${Se(e.base)}</td><td></td></tr>
        <tr class="subt"><td colspan="6">IVA ${Pt(Yt.iva*100)} %</td><td class="r">${Se(e.iva)}</td><td></td></tr>
        <tr class="total"><td colspan="6">TOTAL</td><td class="r">${Se(e.total)}</td><td></td></tr></table></div>`,it("lineas").innerHTML=t}function Pv(){if(!oe)return;let n=oa(oe.cfg),t={cfg:{...oe.cfg},termico:n?{...n,clave:kn(oe.cfg)}:null};Mn!==null?(ce[Mn]={...ce[Mn],...t},Pe(`L\xEDnea ${Mn+1} actualizada`),Ys()):(ce.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),...t}),Pe(`L\xEDnea ${ce.length} a\xF1adida al presupuesto`),it("referencia").value=""),es(),Wh(),zn(),en()}function Iv(n){Mn=n,ie={...ns(),...ce[n].cfg},ra(),it("modoEdicion").hidden=!1,it("modoEdicion").innerHTML=`Editando la <b>l\xEDnea ${n+1}</b>${ce[n].cfg.referencia?" \xB7 "+de(ce[n].cfg.referencia):""}`,it("btnAnadir").textContent=`Guardar cambios en la l\xEDnea ${n+1}`,it("btnCancelar").hidden=!1,en({reencuadrar:!0}),zn(),window.scrollTo({top:0,behavior:"smooth"})}function Ys(){Mn=null,it("modoEdicion").hidden=!0,it("btnAnadir").textContent="A\xF1adir al presupuesto",it("btnCancelar").hidden=!0,zn()}it("lineas").addEventListener("click",async n=>{let t=n.target.closest("button[data-acc]");if(!t)return;let e=Number(t.dataset.i),i=ce[e];if(t.dataset.acc==="editar")Iv(e);else if(t.dataset.acc==="dup")ce.splice(e+1,0,{...JSON.parse(JSON.stringify(i)),id:Date.now().toString(36)}),es(),zn(),Pe(`L\xEDnea ${e+1} duplicada`);else if(t.dataset.acc==="borrar"){if(!confirm(`\xBFEliminar la l\xEDnea ${e+1}${i.cfg.referencia?" ("+i.cfg.referencia+")":""}?`))return;ce.splice(e,1),Mn===e?Ys():Mn!==null&&Mn>e&&Mn--,es(),zn()}else if(t.dataset.acc==="dxf")$h([{cfg:i.cfg,titulo:`L\xEDnea ${e+1}`}]);else if(t.dataset.acc==="term"){t.disabled=!0,t.textContent="\u2026";try{await aa(i.cfg)}catch(s){Pe("Error: "+s.message)}zn(),qs()}else t.dataset.acc==="informe"&&dp(i.cfg,`L\xEDnea ${e+1}`)});async function Lv(){let n=it("btnTermTodas");n.disabled=!0;try{for(let t=0;t<ce.length;t++)if(!(oa(ce[t].cfg)||ss(ce[t].cfg).err.length)){n.textContent=`Calculando ${t+1}/${ce.length}\u2026`;try{await aa(ce[t].cfg)}catch(e){Pe(`L\xEDnea ${t+1}: ${e.message}`)}}}finally{n.textContent="Calcular t\xE9rmica de todas",n.disabled=!1,zn(),qs()}}function la(n,t,e){let i=document.createElement("a");i.href=URL.createObjectURL(new Blob([t],{type:e})),i.download=n,document.body.appendChild(i),i.click(),setTimeout(()=>{URL.revokeObjectURL(i.href),i.remove()},1e3)}var rp=n=>(n||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^\w-]+/g,"_").slice(0,30),ap=(n,t)=>`funda_${rp(t.perfil.nombre.split(" ")[0])}_P${Math.round(n.P)}_e${Math.round(n.e)}`;function $h(n){let t=n.map(({cfg:i,titulo:s})=>{let r=ss(i);if(!r.sec)return null;let a=_i(Yt,i.material);return{sec:r.sec,llave:ga(r.sec),relleno:i.relleno!==!1,lineas:[`AISLANTECH - Funda de EPS para premarco - SECCI\xD3N${s?" - "+s:""}`,`Perfil ${r.perfil.nombre} (${Pt(r.po.D,1)} x ${Pt(r.po.H,1)}) \xB7 P ${Pt(i.P,1)} \xB7 e ${Pt(i.e,1)} \xB7 holgura ${Pt(i.holgura,1)} mm \xB7 ${a.nombre}`,`${i.barras} barras de ${(Yt.barra||2e3)/1e3} m${i.referencia?" \xB7 Ref.: "+i.referencia:""} \xB7 Unidades: mm \xB7 ${Wf()}`],g:r}}).filter(Boolean);if(!t.length)return;let e=t.length===1?`${ap(n[0].cfg,t[0].g)}${n[0].cfg.referencia?"_"+rp(n[0].cfg.referencia):""}.dxf`:`presupuesto_funda_premarco_${t.length}_lineas.dxf`;la(e,du(fu(t)),"application/dxf"),Pe(`DXF descargado: ${e}`)}function op(n){if(!oe)return;let t=n==="esc"?Kr(oe.sec,oe.sec.ac):Qr(oe.sec,oe.sec.ac),e=`${n==="esc"?"escuadra":"fijacion"}_${ap(oe.cfg,oe)}.stl`;la(e,Tf(t,`AISLANTECH ${e}`),"model/stl"),Pe(`STL descargado: ${e} (mm, orientaci\xF3n de impresi\xF3n)`)}function lp(n){let t=[];for(let{cfg:i,titulo:s}of n){if(ss(i).err.length)continue;let r=is(i.perfil),a=`${s?s+" \xB7 ":""}${i.referencia?i.referencia+" \xB7 ":""}${r.nombre.split(" ")[0]} P${i.P} e${i.e}`;for(let o of[!0,!1])t.push({nombre:`${a} \xB7 ${o?"con":"sin"} funda`,modelo:Qf(i,o),ti:Ye.ti,te:Ye.te})}let e=kf(t);return e.workspaces.forEach((i,s)=>{let r=t[s].modelo;Object.assign(i.settings,{res:Ye.resolucion,meshCheck:!1,psi:[{U:+$s(r.muro).toFixed(4),l_mm:r.lRef}]})}),e}function cp(n){let t=JSON.stringify(lp(n));try{localStorage.setItem(yv,t)}catch{la("Aislantherm_v2_funda_premarco.json",t,"application/json"),Pe("No se pudo pasar directamente: abre el .json descargado en Aislantherm v2");return}window.open(vv,"_blank")}function hp(n,t){it("impresion").className="impresion "+t,it("impresion").innerHTML=n,setTimeout(()=>window.print(),60)}var up=n=>`<div class="f-cab"><span class="logo">AISLAN<b>TECH</b></span><div><b>${n}</b><br>${Wf()}</div></div>`;async function dp(n,t=""){Pe("Preparando el informe t\xE9rmico\u2026");let e;try{e=await aa(n)}catch(c){Pe("Error en el c\xE1lculo: "+c.message);return}let i=ss(n),s={con:e.con.resumen,sin:e.sin.resumen},r=pi(),a=_i(Yt,n.material),o=c=>{let d=document.createElement("canvas");return d.width=1e3,d.height=860,kh(d,c.r,c.modelo,Ye),d.toDataURL("image/png")},l=Object.values(e.con.modelo.materiales);hp(`${up("Informe t\xE9rmico \xB7 funda de EPS para premarco")}
  <h3>${de(t)}${n.referencia?" \xB7 "+de(n.referencia):""}</h3>
  <p>Perfil ${de(i.perfil.nombre)} (${Pt(i.po.D,1)} \xD7 ${Pt(i.po.H,1)} mm${i.perfil.origen==="dxf"?", DXF del cliente: <b>pendiente de revisi\xF3n t\xE9cnica</b>":""}) con funda de ${de(a.nombre)} de profundidad ${Pt(n.P,1)} mm, grosor en obra ${Pt(n.e,1)} mm y recubrimiento exterior ${Pt(i.sec.ext,1)} mm.</p>
  <div class="kpis imp">${ep(s)}</div>
  <div class="f-g"><div><b>Con funda</b><img src="${o(e.con)}" alt="Campo de temperaturas con funda"></div><div><b>Sin funda</b><img src="${o(e.sin)}" alt="Campo de temperaturas sin funda"></div></div>
  <table class="t comparativa"><tr><th></th><th class="r">L<sup>2D</sup> W/(m\xB7K)</th><th class="r">\u03A8 W/(m\xB7K)</th><th class="r">f<sub>Rsi</sub></th><th class="r">\u03B8<sub>si,min</sub> \xB0C</th></tr>
    <tr><th>Sin funda</th><td class="r">${Ae(s.sin.L2D,4)}</td><td class="r">${Ae(s.sin.psi,4)}</td><td class="r">${Ae(s.sin.fRsi,3)}</td><td class="r">${Ae(s.sin.tsiMin,1)}</td></tr>
    <tr><th>Con funda</th><td class="r">${Ae(s.con.L2D,4)}</td><td class="r">${Ae(s.con.psi,4)}</td><td class="r">${Ae(s.con.fRsi,3)}</td><td class="r">${Ae(s.con.tsiMin,1)}</td></tr></table>
  <h3>Materiales</h3>
  <table class="t">${[...l,...Object.values(e.sin.modelo.materiales).filter(c=>!l.some(d=>d.nombre===c.nombre))].map(c=>`<tr><th>${de(c.nombre)}</th><td>${c.kind==="solid"?"\u03BB = "+Pt(c.k,3)+" W/(m\xB7K)":"\u03BBeq seg\xFAn ISO 10077-2 (calculada por el n\xFAcleo)"}</td></tr>`).join("")}</table>
  <h3>Condiciones y m\xE9todo</h3>
  <table class="t">
    <tr><th>Temperaturas</th><td>\u03B8i = ${Ye.ti} \xB0C \xB7 \u03B8e = ${Ye.te} \xB0C</td></tr>
    <tr><th>Encuentro modelado</th><td>Premarco + funda + ${de(r.nombre)}: muro homog\xE9neo de ${r.espesor} mm, \u03BB ${Pt(r.lambda,2)} (U = ${Ae($s(r),3)} W/(m\xB2K)), premarco ${Xf(r)}, placa de yeso ${qf(r)} (\u03BB 0,25), franja de ${Bh} mm desde la cara de obra del premarco con corte adiab\xE1tico. La carpinter\xEDa no se modela: su plano de apoyo es adiab\xE1tico.</td></tr>
    <tr><th>\u03A8</th><td>\u03A8 = L<sup>2D</sup> \u2212 U<sub>muro</sub> \xB7 l, con l = ${Pt(e.con.modelo.lRef,1)} mm (de la cara de la carpinter\xEDa al corte del muro). Valor <b>comparativo</b> con la ventana adiab\xE1tica; no sustituye al \u03A8 de instalaci\xF3n de ISO 10211 / ISO 10077-2 con la carpinter\xEDa real.</td></tr>
    <tr><th>f<sub>Rsi</sub> (ISO 13788)</th><td>Rsi = 0,25 m\xB2K/W en todas las caras interiores \xB7 criterio f<sub>Rsi</sub> \u2265 ${Pt(Ye.fRsiMin,2)}. Flujo con Rsi 0,13 / Rse 0,04.</td></tr>
    <tr><th>C\xE1lculo</th><td>Diferencias finitas 2D, gradiente conjugado \xB7 resoluci\xF3n ${Ye.resolucion} \xB7 convergencia ${s.con.convergido&&s.sin.convergido?"OK":"NO"} \xB7 estudio de malla con el COR-1710 (res 400\u20131200): L<sup>2D</sup> \xB11 %.</td></tr>
    <tr><th>Software</th><td>N\xFAcleo Aislantherm ${de(ta)} (el mismo de Aislantherm v2 y del presupuestador del caj\xF3n t\xFAnel).</td></tr>
  </table>
  <p class="note"><b>Alcance.</b> Comparaci\xF3n con y sin funda en un muro de referencia. Para el \u03A8 real de la obra hay que modelar el muro, el aislamiento y la carpinter\xEDa reales (bot\xF3n \xABAbrir en Aislantherm v2\xBB).</p>`,"informe")}function Dv(){let n=[],t="";ce.forEach((i,s)=>{let r=ss(i.cfg);if(!r.pre)return;n.push(r.pre.base);let a=oa(i.cfg)||(i.termico&&i.termico.clave===kn(i.cfg)?i.termico:null),o=r.pre.medidas;t+=`<tr><td>${s+1}</td><td class="mini">${Xl(r.sec,{mini:!0,relleno:i.cfg.relleno!==!1})}</td><td><b>${de(i.cfg.referencia)||"\u2014"}</b><br>${sp(i.cfg)}<br><small>${o.barras} barras \xB7 ${o.escuadras} escuadras \xB7 ${o.fijaciones} fijaciones</small></td>
      <td>${a?`\u03A8 ${Ae(a.con.psi,3)}<br>fRsi ${Ae(a.con.fRsi,3)}`:"\u2014"}</td><td class="r">${i.cfg.barras}</td><td class="r">${Se(r.pre.precioBarra)}</td><td class="r">${Se(r.pre.base)}</td></tr>`});let e=$l(n,Yt,sa());hp(`${up("Presupuesto \xB7 funda de EPS para premarco")}
    <table class="t lineas"><tr><th>#</th><th>Secci\xF3n</th><th>Configuraci\xF3n</th><th>T\xE9rmica</th><th class="r">Barras</th><th class="r">\u20AC/barra</th><th class="r">Importe</th></tr>${t}
    <tr class="subt"><td colspan="6">Preparaci\xF3n de pedido</td><td class="r">${Se(e.preparacion)}</td></tr><tr class="subt"><td colspan="6">${de(Ol[sa()])}</td><td class="r">${Se(e.portes)}</td></tr>
    <tr class="subt"><td colspan="6">Base imponible</td><td class="r">${Se(e.base)}</td></tr><tr class="subt"><td colspan="6">IVA ${Pt(Yt.iva*100)} %</td><td class="r">${Se(e.iva)}</td></tr>
    <tr class="total"><td colspan="6">TOTAL</td><td class="r">${Se(e.total)}</td></tr></table>
    <p class="note">${Yt.ejemplo?"<b>TARIFA DE EJEMPLO, sin validez comercial.</b> ":""}Precio orientativo sujeto a revisi\xF3n t\xE9cnica. Barras de funda de ${Yt.barra||2e3} mm sin cortar (el corte a inglete en obra no est\xE1 incluido), con los mismos criterios de precio que el EPS grafitado a medida; escuadras, fijaciones y tornillos seg\xFAn la cantidad de cada l\xEDnea. \u03A8 y fRsi: comparaci\xF3n con un muro de referencia (${de(pi().nombre)}), c\xE1lculo Aislantherm v2.</p>`,"presupuesto")}function Nv(){let n={};for(let t of ce)vn[t.cfg.perfil]&&(n[t.cfg.perfil]=vn[t.cfg.perfil]);la(`presupuesto_funda_premarco_${new Date().toISOString().slice(0,10)}.json`,JSON.stringify({formato:"aislantech-presupuesto-premarco",version:1,fecha:new Date().toISOString(),muro:Ee,perfiles:n,lineas:ce},null,1),"application/json")}function Ov(n){let t=new FileReader;t.onload=()=>{try{let e=JSON.parse(t.result);if(e.formato!=="aislantech-presupuesto-premarco"||!Array.isArray(e.lineas))throw new Error("no es un presupuesto de funda de premarco");let i=e.lineas.filter(s=>s&&s.cfg).map(s=>({id:s.id||Date.now().toString(36),cfg:{...ns(),...s.cfg},termico:s.termico||null}));if(ce.length&&!confirm(`\xBFSustituir las ${ce.length} l\xEDneas actuales por las ${i.length} del archivo?`))return;Object.assign(vn,e.perfiles||{}),Wh(),e.muro&&(Ee={...Ee,...e.muro},Oi.escribir(Hh,Ee)),ce=i,Ys(),es(),ra(),en(),Pe(`${i.length} l\xEDneas cargadas`)}catch(e){Pe("Archivo no v\xE1lido: "+e.message)}},t.readAsText(n)}function Uv(n){let t=new FileReader;t.onload=()=>{try{let e=nu(String(t.result),n.name),i=Qs(e,{ladoInt:"L",ladoCarp:"B",unidades:"auto"});vn[e.id]=e,Wh(),jf(),it("perfil").value=e.id,Zf(),en({reencuadrar:!0}),Pe(`Perfil cargado: ${e.loops.length} contorno(s), ${Pt(i.D,1)} \xD7 ${Pt(i.H,1)} mm. Comprueba la cara interior (rojo) y la de la carpinter\xEDa (azul).`)}catch(e){Pe("No se pudo leer el DXF: "+e.message)}},t.readAsText(n)}function Pe(n){let t=it("toast");t.textContent=n,t.classList.add("on"),clearTimeout(Pe._t),Pe._t=setTimeout(()=>t.classList.remove("on"),3600)}var Dl=n=>Math.round(n*2)/2,na=n=>Math.round(n*10)/10;it("seccion").addEventListener("pointerdown",n=>{let t=n.target.closest("[data-drag]");if(!t||!oe)return;let e=t.ownerSVGElement||t.closest("svg"),i=e.getScreenCTM();if(!i)return;let s=oe.sec.ranura;Xs={tipo:t.dataset.drag,x0:n.clientX,y0:n.clientY,mm:1/i.a,off0:Number(Ee.retranqueo)||0,sep0:Number(Ee.pylSeparacion)||0,borde0:Number(Ee.pylBorde)||0,P0:ie.P,e0:ie.e,c0:s?s.centro:0,cara:s?s.cara:null,D:oe.po.D,H:oe.po.H,wr:s?s.ancho:0},document.body.classList.add("arrastrando"),n.preventDefault()});window.addEventListener("pointermove",n=>{if(!Xs)return;let t=Xs,e=(n.clientX-t.x0)*t.mm,i=-(n.clientY-t.y0)*t.mm;if(t.tipo==="premarco")it("retranqueo").value=Math.min(200,Math.max(-60,na(t.off0+e)));else if(t.tipo==="muro")it("retranqueo").value=Math.min(200,Math.max(-60,na(t.off0-e)));else if(t.tipo==="pyl")it("pylSeparacion").value=Math.min(150,Math.max(0,na(t.sep0-e))),it("pylBorde").value=Math.min(150,Math.max(-(t.H+ie.e),na(t.borde0+i)));else if(t.tipo==="P"){let s=Dl(t.P0+e),r=s-t.D;r<Rn.recExt&&(s=r<Rn.recExt/2?Math.ceil(t.D*10)/10:Dl(t.D+Rn.recExt+.25)),it("P").value=Math.min(Rn.Pmax,s)}else if(t.tipo==="e")it("e").value=Math.min(Rn.e[1],Math.max(Rn.e[0],Dl(t.e0+i)));else if(t.tipo==="ranura"){let s=t.cara==="exterior"?t.H+ie.e:ie.P,r=Dl(t.c0+(t.cara==="exterior"?i:e));it("posRanura").value=Math.min(s-t.wr/2-1,Math.max(t.wr/2+1,r))}zh||(zh=!0,requestAnimationFrame(()=>{zh=!1,en()}))});function Fv(n,t,e){let i=r=>Number(it(r).value)||0,s=(r,a,o,l)=>{it(r).value=na(Math.min(l,Math.max(o,a)))};if(n==="premarco")t&&s("retranqueo",i("retranqueo")+.1*t,-60,200),e&&s("e",i("e")-.1*e,Rn.e[0],Rn.e[1]);else{if(!(Number(it("pylCapas").value)>0))return;t&&s("pylSeparacion",i("pylSeparacion")-.1*t,0,150),e&&s("pylBorde",i("pylBorde")+.1*e,-400,150)}en()}var ia=null,fp=()=>{clearTimeout(ia),clearInterval(ia),ia=null};it("mover").addEventListener("pointerdown",n=>{let t=n.target.closest("[data-mov]");if(!t)return;n.preventDefault();let e=()=>Fv(t.dataset.mov,Number(t.dataset.dx),Number(t.dataset.dy));e(),fp(),ia=setTimeout(()=>{ia=setInterval(e,70)},400)});for(let n of["pointerup","pointerleave","pointercancel"])it("mover").addEventListener(n,fp);window.addEventListener("pointerup",()=>{Xs&&(Xs=null,document.body.classList.remove("arrastrando"),en())});it("form").addEventListener("input",n=>{["perfil","fichDxf"].includes(n.target.id)||en()});it("form").addEventListener("change",n=>{n.target.id!=="fichDxf"&&(n.target.id==="perfil"&&Zf(),["ladoInt","ladoCarp","unidades"].includes(n.target.id)&&Jf(!1),en())});it("form").addEventListener("submit",n=>n.preventDefault());it("fichDxf").addEventListener("change",n=>{n.target.files[0]&&Uv(n.target.files[0]),n.target.value=""});it("btnAnadir").addEventListener("click",Pv);it("btnCancelar").addEventListener("click",()=>{Ys(),ie=ns(),ra(),en({reencuadrar:!0})});it("btnDxf").addEventListener("click",()=>oe&&$h([{cfg:oe.cfg}]));it("btnStlEsc").addEventListener("click",()=>op("esc"));it("btnStlFij").addEventListener("click",()=>op("fij"));it("btnTermico").addEventListener("click",Rv);document.querySelectorAll('input[name="campoVer"]').forEach(n=>n.addEventListener("change",qs));it("btnInforme").addEventListener("click",()=>oe&&dp(oe.cfg,Mn!==null?`L\xEDnea ${Mn+1}`:"Configuraci\xF3n en edici\xF3n"));it("btnAislantherm").addEventListener("click",()=>oe&&cp([{cfg:oe.cfg}]));it("btnProyecto").addEventListener("click",()=>oe&&la("Aislantherm_v2_funda_premarco.json",JSON.stringify(lp([{cfg:oe.cfg}])),"application/json"));it("btnTermTodas").addEventListener("click",Lv);it("btnDxfTodas").addEventListener("click",()=>$h(ce.map((n,t)=>({cfg:n.cfg,titulo:`L\xEDnea ${t+1}`}))));it("btnAislanthermTodas").addEventListener("click",()=>cp(ce.map((n,t)=>({cfg:n.cfg,titulo:`L\xEDnea ${t+1}`}))));it("btnImprimir").addEventListener("click",Dv);it("btnExportar").addEventListener("click",Nv);it("fichImportar").addEventListener("change",n=>{n.target.files[0]&&Ov(n.target.files[0]),n.target.value=""});it("btnVaciar").addEventListener("click",()=>{confirm("\xBFVaciar el presupuesto? Se eliminan todas las l\xEDneas.")&&(ce=[],Ys(),es(),zn())});for(let n of["vista3d","verAcc","verMuro","transp"])it(n).addEventListener("change",()=>ip(n==="vista3d"));it("btnEncuadrar").addEventListener("click",()=>np.encuadrar());it("btnReiniciar").addEventListener("click",()=>{Ys(),ie=ns(),Ee={...Yt.muroPorDefecto||{}},ra(),en({reencuadrar:!0})});it("btnEnlace").addEventListener("click",async()=>{vn[ie.perfil]&&Pe("Ojo: el enlace no lleva el DXF subido; quien lo abra ver\xE1 el perfil de cat\xE1logo. Env\xEDa el presupuesto (.json).");try{await navigator.clipboard.writeText(location.href),vn[ie.perfil]||Pe("Enlace copiado: abre esta misma configuraci\xF3n")}catch{Pe("No se pudo copiar; copia la direcci\xF3n de la barra del navegador")}});async function Bv(){if(!Yt.servidorPrecios)return;let n=new AbortController,t=setTimeout(()=>n.abort(),4e3);try{let e=await fetch(Yt.servidorPrecios,{cache:"no-store",signal:n.signal});if(!e.ok)throw new Error("HTTP "+e.status);let i=await e.json();if(i.origen!=="panel")return;let s=r=>typeof r=="number"&&Number.isFinite(r)?r:void 0;for(let r of Object.keys(Yt.precios))s(i[r])!==void 0&&(Yt.precios[r]=i[r]);if(!(Yt.precios.divisor>0))throw new Error("divisor no v\xE1lido");Yt.ejemplo=!1,Yt.origenPrecios="Tarifa vigente"+(i.actualizado?` (actualizada el ${new Date(i.actualizado).toLocaleDateString("es-ES")}).`:".")}catch(e){console.warn("Precios del servidor no disponibles; se usa config/tarifas.js:",e.message)}finally{clearTimeout(t)}}Vf&&document.body.classList.add("interno");var kv=(async()=>{await Bv();{let t=Oi.leer(Vh,{}).entrega;Ol[t]&&(it("entrega").value=t)}it("entrega").addEventListener("change",()=>{es(),zn()}),(()=>{let t=Yt.precios;[["envio2m",t.portes2m],["envio1m",t.portes1m],["taller",0]].forEach(([e,i])=>{it("entrega").querySelector(`option[value="${e}"]`).textContent=`${Ol[e]} \u2013 ${Se(i)}`})})(),it("avisoTarifa").hidden=!Yt.ejemplo,it("origenPrecios").textContent=Yt.origenPrecios||"",ra(),en({reencuadrar:!0}),zn()})();window.PRESUPUESTADOR={estado:()=>oe,lineas:()=>ce,actualizar:en,termica:aa,cache:cn,listo:kv,tarifa:Yt,perfiles:()=>vn};})();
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
