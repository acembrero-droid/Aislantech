(()=>{var jf=Object.create;var Uh=Object.defineProperty;var Zf=Object.getOwnPropertyDescriptor;var Jf=Object.getOwnPropertyNames;var Kf=Object.getPrototypeOf,Qf=Object.prototype.hasOwnProperty;var tp=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var ep=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Jf(t))!Qf.call(i,s)&&s!==e&&Uh(i,s,{get:()=>t[s],enumerable:!(n=Zf(t,s))||n.enumerable});return i};var np=(i,t,e)=>(e=i!=null?jf(Kf(i)):{},ep(t||!i||!i.__esModule?Uh(e,"default",{value:i,enumerable:!0}):e,i));var kh=tp((Rl,Cl)=>{(function(i,t){typeof Rl=="object"&&typeof Cl<"u"?Cl.exports=t():typeof define=="function"&&define.amd?define(t):(i=typeof globalThis<"u"?globalThis:i||self,i.polygonClipping=t())})(Rl,(function(){"use strict";function i(B,u){var h={label:0,sent:function(){if(T[0]&1)throw T[1];return T[1]},trys:[],ops:[]},v,C,T,k;return k={next:O(0),throw:O(1),return:O(2)},typeof Symbol=="function"&&(k[Symbol.iterator]=function(){return this}),k;function O(D){return function(K){return U([D,K])}}function U(D){if(v)throw new TypeError("Generator is already executing.");for(;h;)try{if(v=1,C&&(T=D[0]&2?C.return:D[0]?C.throw||((T=C.return)&&T.call(C),0):C.next)&&!(T=T.call(C,D[1])).done)return T;switch(C=0,T&&(D=[D[0]&2,T.value]),D[0]){case 0:case 1:T=D;break;case 4:return h.label++,{value:D[1],done:!1};case 5:h.label++,C=D[1],D=[0];continue;case 7:D=h.ops.pop(),h.trys.pop();continue;default:if(T=h.trys,!(T=T.length>0&&T[T.length-1])&&(D[0]===6||D[0]===2)){h=0;continue}if(D[0]===3&&(!T||D[1]>T[0]&&D[1]<T[3])){h.label=D[1];break}if(D[0]===6&&h.label<T[1]){h.label=T[1],T=D;break}if(T&&h.label<T[2]){h.label=T[2],h.ops.push(D);break}T[2]&&h.ops.pop(),h.trys.pop();continue}D=u.call(B,h)}catch(K){D=[6,K],C=0}finally{v=T=0}if(D[0]&5)throw D[1];return{value:D[0]?D[1]:void 0,done:!0}}}var t=(function(){function B(u,h){this.next=null,this.key=u,this.data=h,this.left=null,this.right=null}return B})();function e(B,u){return B>u?1:B<u?-1:0}function n(B,u,h){for(var v=new t(null,null),C=v,T=v;;){var k=h(B,u.key);if(k<0){if(u.left===null)break;if(h(B,u.left.key)<0){var O=u.left;if(u.left=O.right,O.right=u,u=O,u.left===null)break}T.left=u,T=u,u=u.left}else if(k>0){if(u.right===null)break;if(h(B,u.right.key)>0){var O=u.right;if(u.right=O.left,O.left=u,u=O,u.right===null)break}C.right=u,C=u,u=u.right}else break}return C.right=u.left,T.left=u.right,u.left=v.right,u.right=v.left,u}function s(B,u,h,v){var C=new t(B,u);if(h===null)return C.left=C.right=null,C;h=n(B,h,v);var T=v(B,h.key);return T<0?(C.left=h.left,C.right=h,h.left=null):T>=0&&(C.right=h.right,C.left=h,h.right=null),C}function r(B,u,h){var v=null,C=null;if(u){u=n(B,u,h);var T=h(u.key,B);T===0?(v=u.left,C=u.right):T<0?(C=u.right,u.right=null,v=u):(v=u.left,u.left=null,C=u)}return{left:v,right:C}}function a(B,u,h){return u===null?B:(B===null||(u=n(B.key,u,h),u.left=B),u)}function o(B,u,h,v,C){if(B){v(""+u+(h?"\u2514\u2500\u2500 ":"\u251C\u2500\u2500 ")+C(B)+`
`);var T=u+(h?"    ":"\u2502   ");B.left&&o(B.left,T,!1,v,C),B.right&&o(B.right,T,!0,v,C)}}var l=(function(){function B(u){u===void 0&&(u=e),this._root=null,this._size=0,this._comparator=u}return B.prototype.insert=function(u,h){return this._size++,this._root=s(u,h,this._root,this._comparator)},B.prototype.add=function(u,h){var v=new t(u,h);this._root===null&&(v.left=v.right=null,this._size++,this._root=v);var C=this._comparator,T=n(u,this._root,C),k=C(u,T.key);return k===0?this._root=T:(k<0?(v.left=T.left,v.right=T,T.left=null):k>0&&(v.right=T.right,v.left=T,T.right=null),this._size++,this._root=v),this._root},B.prototype.remove=function(u){this._root=this._remove(u,this._root,this._comparator)},B.prototype._remove=function(u,h,v){var C;if(h===null)return null;h=n(u,h,v);var T=v(u,h.key);return T===0?(h.left===null?C=h.right:(C=n(u,h.left,v),C.right=h.right),this._size--,C):h},B.prototype.pop=function(){var u=this._root;if(u){for(;u.left;)u=u.left;return this._root=n(u.key,this._root,this._comparator),this._root=this._remove(u.key,this._root,this._comparator),{key:u.key,data:u.data}}return null},B.prototype.findStatic=function(u){for(var h=this._root,v=this._comparator;h;){var C=v(u,h.key);if(C===0)return h;C<0?h=h.left:h=h.right}return null},B.prototype.find=function(u){return this._root&&(this._root=n(u,this._root,this._comparator),this._comparator(u,this._root.key)!==0)?null:this._root},B.prototype.contains=function(u){for(var h=this._root,v=this._comparator;h;){var C=v(u,h.key);if(C===0)return!0;C<0?h=h.left:h=h.right}return!1},B.prototype.forEach=function(u,h){for(var v=this._root,C=[],T=!1;!T;)v!==null?(C.push(v),v=v.left):C.length!==0?(v=C.pop(),u.call(h,v),v=v.right):T=!0;return this},B.prototype.range=function(u,h,v,C){for(var T=[],k=this._comparator,O=this._root,U;T.length!==0||O;)if(O)T.push(O),O=O.left;else{if(O=T.pop(),U=k(O.key,h),U>0)break;if(k(O.key,u)>=0&&v.call(C,O))return this;O=O.right}return this},B.prototype.keys=function(){var u=[];return this.forEach(function(h){var v=h.key;return u.push(v)}),u},B.prototype.values=function(){var u=[];return this.forEach(function(h){var v=h.data;return u.push(v)}),u},B.prototype.min=function(){return this._root?this.minNode(this._root).key:null},B.prototype.max=function(){return this._root?this.maxNode(this._root).key:null},B.prototype.minNode=function(u){if(u===void 0&&(u=this._root),u)for(;u.left;)u=u.left;return u},B.prototype.maxNode=function(u){if(u===void 0&&(u=this._root),u)for(;u.right;)u=u.right;return u},B.prototype.at=function(u){for(var h=this._root,v=!1,C=0,T=[];!v;)if(h)T.push(h),h=h.left;else if(T.length>0){if(h=T.pop(),C===u)return h;C++,h=h.right}else v=!0;return null},B.prototype.next=function(u){var h=this._root,v=null;if(u.right){for(v=u.right;v.left;)v=v.left;return v}for(var C=this._comparator;h;){var T=C(u.key,h.key);if(T===0)break;T<0?(v=h,h=h.left):h=h.right}return v},B.prototype.prev=function(u){var h=this._root,v=null;if(u.left!==null){for(v=u.left;v.right;)v=v.right;return v}for(var C=this._comparator;h;){var T=C(u.key,h.key);if(T===0)break;T<0?h=h.left:(v=h,h=h.right)}return v},B.prototype.clear=function(){return this._root=null,this._size=0,this},B.prototype.toList=function(){return m(this._root)},B.prototype.load=function(u,h,v){h===void 0&&(h=[]),v===void 0&&(v=!1);var C=u.length,T=this._comparator;if(v&&x(u,h,0,C-1,T),this._root===null)this._root=c(u,h,0,C),this._size=C;else{var k=p(this.toList(),d(u,h),T);C=this._size+C,this._root=f({head:k},0,C)}return this},B.prototype.isEmpty=function(){return this._root===null},Object.defineProperty(B.prototype,"size",{get:function(){return this._size},enumerable:!0,configurable:!0}),Object.defineProperty(B.prototype,"root",{get:function(){return this._root},enumerable:!0,configurable:!0}),B.prototype.toString=function(u){u===void 0&&(u=function(v){return String(v.key)});var h=[];return o(this._root,"",!0,function(v){return h.push(v)},u),h.join("")},B.prototype.update=function(u,h,v){var C=this._comparator,T=r(u,this._root,C),k=T.left,O=T.right;C(u,h)<0?O=s(h,v,O,C):k=s(h,v,k,C),this._root=a(k,O,C)},B.prototype.split=function(u){return r(u,this._root,this._comparator)},B.prototype[Symbol.iterator]=function(){var u,h,v;return i(this,function(C){switch(C.label){case 0:u=this._root,h=[],v=!1,C.label=1;case 1:return v?[3,6]:u===null?[3,2]:(h.push(u),u=u.left,[3,5]);case 2:return h.length===0?[3,4]:(u=h.pop(),[4,u]);case 3:return C.sent(),u=u.right,[3,5];case 4:v=!0,C.label=5;case 5:return[3,1];case 6:return[2]}})},B})();function c(B,u,h,v){var C=v-h;if(C>0){var T=h+Math.floor(C/2),k=B[T],O=u[T],U=new t(k,O);return U.left=c(B,u,h,T),U.right=c(B,u,T+1,v),U}return null}function d(B,u){for(var h=new t(null,null),v=h,C=0;C<B.length;C++)v=v.next=new t(B[C],u[C]);return v.next=null,h.next}function m(B){for(var u=B,h=[],v=!1,C=new t(null,null),T=C;!v;)u?(h.push(u),u=u.left):h.length>0?(u=T=T.next=h.pop(),u=u.right):v=!0;return T.next=null,C.next}function f(B,u,h){var v=h-u;if(v>0){var C=u+Math.floor(v/2),T=f(B,u,C),k=B.head;return k.left=T,B.head=B.head.next,k.right=f(B,C+1,h),k}return null}function p(B,u,h){for(var v=new t(null,null),C=v,T=B,k=u;T!==null&&k!==null;)h(T.key,k.key)<0?(C.next=T,T=T.next):(C.next=k,k=k.next),C=C.next;return T!==null?C.next=T:k!==null&&(C.next=k),v.next}function x(B,u,h,v,C){if(!(h>=v)){for(var T=B[h+v>>1],k=h-1,O=v+1;;){do k++;while(C(B[k],T)<0);do O--;while(C(B[O],T)>0);if(k>=O)break;var U=B[k];B[k]=B[O],B[O]=U,U=u[k],u[k]=u[O],u[O]=U}x(B,u,h,O,C),x(B,u,O+1,v,C)}}let S=(B,u)=>B.ll.x<=u.x&&u.x<=B.ur.x&&B.ll.y<=u.y&&u.y<=B.ur.y,_=(B,u)=>{if(u.ur.x<B.ll.x||B.ur.x<u.ll.x||u.ur.y<B.ll.y||B.ur.y<u.ll.y)return null;let h=B.ll.x<u.ll.x?u.ll.x:B.ll.x,v=B.ur.x<u.ur.x?B.ur.x:u.ur.x,C=B.ll.y<u.ll.y?u.ll.y:B.ll.y,T=B.ur.y<u.ur.y?B.ur.y:u.ur.y;return{ll:{x:h,y:C},ur:{x:v,y:T}}},g=Number.EPSILON;g===void 0&&(g=Math.pow(2,-52));let M=g*g,R=(B,u)=>{if(-g<B&&B<g&&-g<u&&u<g)return 0;let h=B-u;return h*h<M*B*u?0:B<u?-1:1};class b{constructor(){this.reset()}reset(){this.xRounder=new I,this.yRounder=new I}round(u,h){return{x:this.xRounder.round(u),y:this.yRounder.round(h)}}}class I{constructor(){this.tree=new l,this.round(0)}round(u){let h=this.tree.add(u),v=this.tree.prev(h);if(v!==null&&R(h.key,v.key)===0)return this.tree.remove(u),v.key;let C=this.tree.next(h);return C!==null&&R(h.key,C.key)===0?(this.tree.remove(u),C.key):u}}let P=new b,y=11102230246251565e-32,A=134217729,X=(3+8*y)*y;function N(B,u,h,v,C){let T,k,O,U,D=u[0],K=v[0],E=0,F=0;K>D==K>-D?(T=D,D=u[++E]):(T=K,K=v[++F]);let G=0;if(E<B&&F<h)for(K>D==K>-D?(k=D+T,O=T-(k-D),D=u[++E]):(k=K+T,O=T-(k-K),K=v[++F]),T=k,O!==0&&(C[G++]=O);E<B&&F<h;)K>D==K>-D?(k=T+D,U=k-T,O=T-(k-U)+(D-U),D=u[++E]):(k=T+K,U=k-T,O=T-(k-U)+(K-U),K=v[++F]),T=k,O!==0&&(C[G++]=O);for(;E<B;)k=T+D,U=k-T,O=T-(k-U)+(D-U),D=u[++E],T=k,O!==0&&(C[G++]=O);for(;F<h;)k=T+K,U=k-T,O=T-(k-U)+(K-U),K=v[++F],T=k,O!==0&&(C[G++]=O);return(T!==0||G===0)&&(C[G++]=T),G}function z(B,u){let h=u[0];for(let v=1;v<B;v++)h+=u[v];return h}function Y(B){return new Float64Array(B)}let Q=(3+16*y)*y,L=(2+12*y)*y,$=(9+64*y)*y*y,J=Y(4),j=Y(8),ut=Y(12),et=Y(16),it=Y(4);function ct(B,u,h,v,C,T,k){let O,U,D,K,E,F,G,rt,nt,lt,dt,Ct,ht,bt,Ut,pt,Yt,re,Ce=B-C,tn=h-C,qe=u-T,on=v-T;bt=Ce*on,F=A*Ce,G=F-(F-Ce),rt=Ce-G,F=A*on,nt=F-(F-on),lt=on-nt,Ut=rt*lt-(bt-G*nt-rt*nt-G*lt),pt=qe*tn,F=A*qe,G=F-(F-qe),rt=qe-G,F=A*tn,nt=F-(F-tn),lt=tn-nt,Yt=rt*lt-(pt-G*nt-rt*nt-G*lt),dt=Ut-Yt,E=Ut-dt,J[0]=Ut-(dt+E)+(E-Yt),Ct=bt+dt,E=Ct-bt,ht=bt-(Ct-E)+(dt-E),dt=ht-pt,E=ht-dt,J[1]=ht-(dt+E)+(E-pt),re=Ct+dt,E=re-Ct,J[2]=Ct-(re-E)+(dt-E),J[3]=re;let xn=z(4,J),ui=L*k;if(xn>=ui||-xn>=ui||(E=B-Ce,O=B-(Ce+E)+(E-C),E=h-tn,D=h-(tn+E)+(E-C),E=u-qe,U=u-(qe+E)+(E-T),E=v-on,K=v-(on+E)+(E-T),O===0&&U===0&&D===0&&K===0)||(ui=$*k+X*Math.abs(xn),xn+=Ce*K+on*O-(qe*D+tn*U),xn>=ui||-xn>=ui))return xn;bt=O*on,F=A*O,G=F-(F-O),rt=O-G,F=A*on,nt=F-(F-on),lt=on-nt,Ut=rt*lt-(bt-G*nt-rt*nt-G*lt),pt=U*tn,F=A*U,G=F-(F-U),rt=U-G,F=A*tn,nt=F-(F-tn),lt=tn-nt,Yt=rt*lt-(pt-G*nt-rt*nt-G*lt),dt=Ut-Yt,E=Ut-dt,it[0]=Ut-(dt+E)+(E-Yt),Ct=bt+dt,E=Ct-bt,ht=bt-(Ct-E)+(dt-E),dt=ht-pt,E=ht-dt,it[1]=ht-(dt+E)+(E-pt),re=Ct+dt,E=re-Ct,it[2]=Ct-(re-E)+(dt-E),it[3]=re;let qn=N(4,J,4,it,j);bt=Ce*K,F=A*Ce,G=F-(F-Ce),rt=Ce-G,F=A*K,nt=F-(F-K),lt=K-nt,Ut=rt*lt-(bt-G*nt-rt*nt-G*lt),pt=qe*D,F=A*qe,G=F-(F-qe),rt=qe-G,F=A*D,nt=F-(F-D),lt=D-nt,Yt=rt*lt-(pt-G*nt-rt*nt-G*lt),dt=Ut-Yt,E=Ut-dt,it[0]=Ut-(dt+E)+(E-Yt),Ct=bt+dt,E=Ct-bt,ht=bt-(Ct-E)+(dt-E),dt=ht-pt,E=ht-dt,it[1]=ht-(dt+E)+(E-pt),re=Ct+dt,E=re-Ct,it[2]=Ct-(re-E)+(dt-E),it[3]=re;let Xs=N(qn,j,4,it,ut);bt=O*K,F=A*O,G=F-(F-O),rt=O-G,F=A*K,nt=F-(F-K),lt=K-nt,Ut=rt*lt-(bt-G*nt-rt*nt-G*lt),pt=U*D,F=A*U,G=F-(F-U),rt=U-G,F=A*D,nt=F-(F-D),lt=D-nt,Yt=rt*lt-(pt-G*nt-rt*nt-G*lt),dt=Ut-Yt,E=Ut-dt,it[0]=Ut-(dt+E)+(E-Yt),Ct=bt+dt,E=Ct-bt,ht=bt-(Ct-E)+(dt-E),dt=ht-pt,E=ht-dt,it[1]=ht-(dt+E)+(E-pt),re=Ct+dt,E=re-Ct,it[2]=Ct-(re-E)+(dt-E),it[3]=re;let Qr=N(Xs,ut,4,it,et);return et[Qr-1]}function Rt(B,u,h,v,C,T){let k=(u-T)*(h-C),O=(B-C)*(v-T),U=k-O,D=Math.abs(k+O);return Math.abs(U)>=Q*D?U:-ct(B,u,h,v,C,T,D)}let Ot=(B,u)=>B.x*u.y-B.y*u.x,st=(B,u)=>B.x*u.x+B.y*u.y,Mt=(B,u,h)=>{let v=Rt(B.x,B.y,u.x,u.y,h.x,h.y);return v>0?-1:v<0?1:0},wt=B=>Math.sqrt(st(B,B)),kt=(B,u,h)=>{let v={x:u.x-B.x,y:u.y-B.y},C={x:h.x-B.x,y:h.y-B.y};return Ot(C,v)/wt(C)/wt(v)},St=(B,u,h)=>{let v={x:u.x-B.x,y:u.y-B.y},C={x:h.x-B.x,y:h.y-B.y};return st(C,v)/wt(C)/wt(v)},Ft=(B,u,h)=>u.y===0?null:{x:B.x+u.x/u.y*(h-B.y),y:h},_e=(B,u,h)=>u.x===0?null:{x:h,y:B.y+u.y/u.x*(h-B.x)},Gt=(B,u,h,v)=>{if(u.x===0)return _e(h,v,B.x);if(v.x===0)return _e(B,u,h.x);if(u.y===0)return Ft(h,v,B.y);if(v.y===0)return Ft(B,u,h.y);let C=Ot(u,v);if(C==0)return null;let T={x:h.x-B.x,y:h.y-B.y},k=Ot(T,u)/C,O=Ot(T,v)/C,U=B.x+O*u.x,D=h.x+k*v.x,K=B.y+O*u.y,E=h.y+k*v.y,F=(U+D)/2,G=(K+E)/2;return{x:F,y:G}};class Ht{static compare(u,h){let v=Ht.comparePoints(u.point,h.point);return v!==0?v:(u.point!==h.point&&u.link(h),u.isLeft!==h.isLeft?u.isLeft?1:-1:at.compare(u.segment,h.segment))}static comparePoints(u,h){return u.x<h.x?-1:u.x>h.x?1:u.y<h.y?-1:u.y>h.y?1:0}constructor(u,h){u.events===void 0?u.events=[this]:u.events.push(this),this.point=u,this.isLeft=h}link(u){if(u.point===this.point)throw new Error("Tried to link already linked events");let h=u.point.events;for(let v=0,C=h.length;v<C;v++){let T=h[v];this.point.events.push(T),T.point=this.point}this.checkForConsuming()}checkForConsuming(){let u=this.point.events.length;for(let h=0;h<u;h++){let v=this.point.events[h];if(v.segment.consumedBy===void 0)for(let C=h+1;C<u;C++){let T=this.point.events[C];T.consumedBy===void 0&&v.otherSE.point.events===T.otherSE.point.events&&v.segment.consume(T.segment)}}}getAvailableLinkedEvents(){let u=[];for(let h=0,v=this.point.events.length;h<v;h++){let C=this.point.events[h];C!==this&&!C.segment.ringOut&&C.segment.isInResult()&&u.push(C)}return u}getLeftmostComparator(u){let h=new Map,v=C=>{let T=C.otherSE;h.set(C,{sine:kt(this.point,u.point,T.point),cosine:St(this.point,u.point,T.point)})};return(C,T)=>{h.has(C)||v(C),h.has(T)||v(T);let{sine:k,cosine:O}=h.get(C),{sine:U,cosine:D}=h.get(T);return k>=0&&U>=0?O<D?1:O>D?-1:0:k<0&&U<0?O<D?-1:O>D?1:0:U<k?-1:U>k?1:0}}}let Kt=0;class at{static compare(u,h){let v=u.leftSE.point.x,C=h.leftSE.point.x,T=u.rightSE.point.x,k=h.rightSE.point.x;if(k<v)return 1;if(T<C)return-1;let O=u.leftSE.point.y,U=h.leftSE.point.y,D=u.rightSE.point.y,K=h.rightSE.point.y;if(v<C){if(U<O&&U<D)return 1;if(U>O&&U>D)return-1;let E=u.comparePoint(h.leftSE.point);if(E<0)return 1;if(E>0)return-1;let F=h.comparePoint(u.rightSE.point);return F!==0?F:-1}if(v>C){if(O<U&&O<K)return-1;if(O>U&&O>K)return 1;let E=h.comparePoint(u.leftSE.point);if(E!==0)return E;let F=u.comparePoint(h.rightSE.point);return F<0?1:F>0?-1:1}if(O<U)return-1;if(O>U)return 1;if(T<k){let E=h.comparePoint(u.rightSE.point);if(E!==0)return E}if(T>k){let E=u.comparePoint(h.rightSE.point);if(E<0)return 1;if(E>0)return-1}if(T!==k){let E=D-O,F=T-v,G=K-U,rt=k-C;if(E>F&&G<rt)return 1;if(E<F&&G>rt)return-1}return T>k?1:T<k||D<K?-1:D>K?1:u.id<h.id?-1:u.id>h.id?1:0}constructor(u,h,v,C){this.id=++Kt,this.leftSE=u,u.segment=this,u.otherSE=h,this.rightSE=h,h.segment=this,h.otherSE=u,this.rings=v,this.windings=C}static fromRing(u,h,v){let C,T,k,O=Ht.comparePoints(u,h);if(O<0)C=u,T=h,k=1;else if(O>0)C=h,T=u,k=-1;else throw new Error(`Tried to create degenerate segment at [${u.x}, ${u.y}]`);let U=new Ht(C,!0),D=new Ht(T,!1);return new at(U,D,[v],[k])}replaceRightSE(u){this.rightSE=u,this.rightSE.segment=this,this.rightSE.otherSE=this.leftSE,this.leftSE.otherSE=this.rightSE}bbox(){let u=this.leftSE.point.y,h=this.rightSE.point.y;return{ll:{x:this.leftSE.point.x,y:u<h?u:h},ur:{x:this.rightSE.point.x,y:u>h?u:h}}}vector(){return{x:this.rightSE.point.x-this.leftSE.point.x,y:this.rightSE.point.y-this.leftSE.point.y}}isAnEndpoint(u){return u.x===this.leftSE.point.x&&u.y===this.leftSE.point.y||u.x===this.rightSE.point.x&&u.y===this.rightSE.point.y}comparePoint(u){if(this.isAnEndpoint(u))return 0;let h=this.leftSE.point,v=this.rightSE.point,C=this.vector();if(h.x===v.x)return u.x===h.x?0:u.x<h.x?1:-1;let T=(u.y-h.y)/C.y,k=h.x+T*C.x;if(u.x===k)return 0;let O=(u.x-h.x)/C.x,U=h.y+O*C.y;return u.y===U?0:u.y<U?-1:1}getIntersection(u){let h=this.bbox(),v=u.bbox(),C=_(h,v);if(C===null)return null;let T=this.leftSE.point,k=this.rightSE.point,O=u.leftSE.point,U=u.rightSE.point,D=S(h,O)&&this.comparePoint(O)===0,K=S(v,T)&&u.comparePoint(T)===0,E=S(h,U)&&this.comparePoint(U)===0,F=S(v,k)&&u.comparePoint(k)===0;if(K&&D)return F&&!E?k:!F&&E?U:null;if(K)return E&&T.x===U.x&&T.y===U.y?null:T;if(D)return F&&k.x===O.x&&k.y===O.y?null:O;if(F&&E)return null;if(F)return k;if(E)return U;let G=Gt(T,this.vector(),O,u.vector());return G===null||!S(C,G)?null:P.round(G.x,G.y)}split(u){let h=[],v=u.events!==void 0,C=new Ht(u,!0),T=new Ht(u,!1),k=this.rightSE;this.replaceRightSE(T),h.push(T),h.push(C);let O=new at(C,k,this.rings.slice(),this.windings.slice());return Ht.comparePoints(O.leftSE.point,O.rightSE.point)>0&&O.swapEvents(),Ht.comparePoints(this.leftSE.point,this.rightSE.point)>0&&this.swapEvents(),v&&(C.checkForConsuming(),T.checkForConsuming()),h}swapEvents(){let u=this.rightSE;this.rightSE=this.leftSE,this.leftSE=u,this.leftSE.isLeft=!0,this.rightSE.isLeft=!1;for(let h=0,v=this.windings.length;h<v;h++)this.windings[h]*=-1}consume(u){let h=this,v=u;for(;h.consumedBy;)h=h.consumedBy;for(;v.consumedBy;)v=v.consumedBy;let C=at.compare(h,v);if(C!==0){if(C>0){let T=h;h=v,v=T}if(h.prev===v){let T=h;h=v,v=T}for(let T=0,k=v.rings.length;T<k;T++){let O=v.rings[T],U=v.windings[T],D=h.rings.indexOf(O);D===-1?(h.rings.push(O),h.windings.push(U)):h.windings[D]+=U}v.rings=null,v.windings=null,v.consumedBy=h,v.leftSE.consumedBy=h.leftSE,v.rightSE.consumedBy=h.rightSE}}prevInResult(){return this._prevInResult!==void 0?this._prevInResult:(this.prev?this.prev.isInResult()?this._prevInResult=this.prev:this._prevInResult=this.prev.prevInResult():this._prevInResult=null,this._prevInResult)}beforeState(){if(this._beforeState!==void 0)return this._beforeState;if(!this.prev)this._beforeState={rings:[],windings:[],multiPolys:[]};else{let u=this.prev.consumedBy||this.prev;this._beforeState=u.afterState()}return this._beforeState}afterState(){if(this._afterState!==void 0)return this._afterState;let u=this.beforeState();this._afterState={rings:u.rings.slice(0),windings:u.windings.slice(0),multiPolys:[]};let h=this._afterState.rings,v=this._afterState.windings,C=this._afterState.multiPolys;for(let O=0,U=this.rings.length;O<U;O++){let D=this.rings[O],K=this.windings[O],E=h.indexOf(D);E===-1?(h.push(D),v.push(K)):v[E]+=K}let T=[],k=[];for(let O=0,U=h.length;O<U;O++){if(v[O]===0)continue;let D=h[O],K=D.poly;if(k.indexOf(K)===-1)if(D.isExterior)T.push(K);else{k.indexOf(K)===-1&&k.push(K);let E=T.indexOf(D.poly);E!==-1&&T.splice(E,1)}}for(let O=0,U=T.length;O<U;O++){let D=T[O].multiPoly;C.indexOf(D)===-1&&C.push(D)}return this._afterState}isInResult(){if(this.consumedBy)return!1;if(this._isInResult!==void 0)return this._isInResult;let u=this.beforeState().multiPolys,h=this.afterState().multiPolys;switch(he.type){case"union":{let v=u.length===0,C=h.length===0;this._isInResult=v!==C;break}case"intersection":{let v,C;u.length<h.length?(v=u.length,C=h.length):(v=h.length,C=u.length),this._isInResult=C===he.numMultiPolys&&v<C;break}case"xor":{let v=Math.abs(u.length-h.length);this._isInResult=v%2===1;break}case"difference":{let v=C=>C.length===1&&C[0].isSubject;this._isInResult=v(u)!==v(h);break}default:throw new Error(`Unrecognized operation type found ${he.type}`)}return this._isInResult}}class mt{constructor(u,h,v){if(!Array.isArray(u)||u.length===0)throw new Error("Input geometry is not a valid Polygon or MultiPolygon");if(this.poly=h,this.isExterior=v,this.segments=[],typeof u[0][0]!="number"||typeof u[0][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let C=P.round(u[0][0],u[0][1]);this.bbox={ll:{x:C.x,y:C.y},ur:{x:C.x,y:C.y}};let T=C;for(let k=1,O=u.length;k<O;k++){if(typeof u[k][0]!="number"||typeof u[k][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let U=P.round(u[k][0],u[k][1]);U.x===T.x&&U.y===T.y||(this.segments.push(at.fromRing(T,U,this)),U.x<this.bbox.ll.x&&(this.bbox.ll.x=U.x),U.y<this.bbox.ll.y&&(this.bbox.ll.y=U.y),U.x>this.bbox.ur.x&&(this.bbox.ur.x=U.x),U.y>this.bbox.ur.y&&(this.bbox.ur.y=U.y),T=U)}(C.x!==T.x||C.y!==T.y)&&this.segments.push(at.fromRing(T,C,this))}getSweepEvents(){let u=[];for(let h=0,v=this.segments.length;h<v;h++){let C=this.segments[h];u.push(C.leftSE),u.push(C.rightSE)}return u}}class gt{constructor(u,h){if(!Array.isArray(u))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");this.exteriorRing=new mt(u[0],this,!0),this.bbox={ll:{x:this.exteriorRing.bbox.ll.x,y:this.exteriorRing.bbox.ll.y},ur:{x:this.exteriorRing.bbox.ur.x,y:this.exteriorRing.bbox.ur.y}},this.interiorRings=[];for(let v=1,C=u.length;v<C;v++){let T=new mt(u[v],this,!1);T.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=T.bbox.ll.x),T.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=T.bbox.ll.y),T.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=T.bbox.ur.x),T.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=T.bbox.ur.y),this.interiorRings.push(T)}this.multiPoly=h}getSweepEvents(){let u=this.exteriorRing.getSweepEvents();for(let h=0,v=this.interiorRings.length;h<v;h++){let C=this.interiorRings[h].getSweepEvents();for(let T=0,k=C.length;T<k;T++)u.push(C[T])}return u}}class At{constructor(u,h){if(!Array.isArray(u))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");try{typeof u[0][0][0]=="number"&&(u=[u])}catch{}this.polys=[],this.bbox={ll:{x:Number.POSITIVE_INFINITY,y:Number.POSITIVE_INFINITY},ur:{x:Number.NEGATIVE_INFINITY,y:Number.NEGATIVE_INFINITY}};for(let v=0,C=u.length;v<C;v++){let T=new gt(u[v],this);T.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=T.bbox.ll.x),T.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=T.bbox.ll.y),T.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=T.bbox.ur.x),T.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=T.bbox.ur.y),this.polys.push(T)}this.isSubject=h}getSweepEvents(){let u=[];for(let h=0,v=this.polys.length;h<v;h++){let C=this.polys[h].getSweepEvents();for(let T=0,k=C.length;T<k;T++)u.push(C[T])}return u}}class _t{static factory(u){let h=[];for(let v=0,C=u.length;v<C;v++){let T=u[v];if(!T.isInResult()||T.ringOut)continue;let k=null,O=T.leftSE,U=T.rightSE,D=[O],K=O.point,E=[];for(;k=O,O=U,D.push(O),O.point!==K;)for(;;){let F=O.getAvailableLinkedEvents();if(F.length===0){let nt=D[0].point,lt=D[D.length-1].point;throw new Error(`Unable to complete output ring starting at [${nt.x}, ${nt.y}]. Last matching segment found ends at [${lt.x}, ${lt.y}].`)}if(F.length===1){U=F[0].otherSE;break}let G=null;for(let nt=0,lt=E.length;nt<lt;nt++)if(E[nt].point===O.point){G=nt;break}if(G!==null){let nt=E.splice(G)[0],lt=D.splice(nt.index);lt.unshift(lt[0].otherSE),h.push(new _t(lt.reverse()));continue}E.push({index:D.length,point:O.point});let rt=O.getLeftmostComparator(k);U=F.sort(rt)[0].otherSE;break}h.push(new _t(D))}return h}constructor(u){this.events=u;for(let h=0,v=u.length;h<v;h++)u[h].segment.ringOut=this;this.poly=null}getGeom(){let u=this.events[0].point,h=[u];for(let D=1,K=this.events.length-1;D<K;D++){let E=this.events[D].point,F=this.events[D+1].point;Mt(E,u,F)!==0&&(h.push(E),u=E)}if(h.length===1)return null;let v=h[0],C=h[1];Mt(v,u,C)===0&&h.shift(),h.push(h[0]);let T=this.isExteriorRing()?1:-1,k=this.isExteriorRing()?0:h.length-1,O=this.isExteriorRing()?h.length:-1,U=[];for(let D=k;D!=O;D+=T)U.push([h[D].x,h[D].y]);return U}isExteriorRing(){if(this._isExteriorRing===void 0){let u=this.enclosingRing();this._isExteriorRing=u?!u.isExteriorRing():!0}return this._isExteriorRing}enclosingRing(){return this._enclosingRing===void 0&&(this._enclosingRing=this._calcEnclosingRing()),this._enclosingRing}_calcEnclosingRing(){let u=this.events[0];for(let C=1,T=this.events.length;C<T;C++){let k=this.events[C];Ht.compare(u,k)>0&&(u=k)}let h=u.segment.prevInResult(),v=h?h.prevInResult():null;for(;;){if(!h)return null;if(!v)return h.ringOut;if(v.ringOut!==h.ringOut)return v.ringOut.enclosingRing()!==h.ringOut?h.ringOut:h.ringOut.enclosingRing();h=v.prevInResult(),v=h?h.prevInResult():null}}}class Xt{constructor(u){this.exteriorRing=u,u.poly=this,this.interiorRings=[]}addInterior(u){this.interiorRings.push(u),u.poly=this}getGeom(){let u=[this.exteriorRing.getGeom()];if(u[0]===null)return null;for(let h=0,v=this.interiorRings.length;h<v;h++){let C=this.interiorRings[h].getGeom();C!==null&&u.push(C)}return u}}class Dt{constructor(u){this.rings=u,this.polys=this._composePolys(u)}getGeom(){let u=[];for(let h=0,v=this.polys.length;h<v;h++){let C=this.polys[h].getGeom();C!==null&&u.push(C)}return u}_composePolys(u){let h=[];for(let v=0,C=u.length;v<C;v++){let T=u[v];if(!T.poly)if(T.isExteriorRing())h.push(new Xt(T));else{let k=T.enclosingRing();k.poly||h.push(new Xt(k)),k.poly.addInterior(T)}}return h}}class Qt{constructor(u){let h=arguments.length>1&&arguments[1]!==void 0?arguments[1]:at.compare;this.queue=u,this.tree=new l(h),this.segments=[]}process(u){let h=u.segment,v=[];if(u.consumedBy)return u.isLeft?this.queue.remove(u.otherSE):this.tree.remove(h),v;let C=u.isLeft?this.tree.add(h):this.tree.find(h);if(!C)throw new Error(`Unable to find segment #${h.id} [${h.leftSE.point.x}, ${h.leftSE.point.y}] -> [${h.rightSE.point.x}, ${h.rightSE.point.y}] in SweepLine tree.`);let T=C,k=C,O,U;for(;O===void 0;)T=this.tree.prev(T),T===null?O=null:T.key.consumedBy===void 0&&(O=T.key);for(;U===void 0;)k=this.tree.next(k),k===null?U=null:k.key.consumedBy===void 0&&(U=k.key);if(u.isLeft){let D=null;if(O){let E=O.getIntersection(h);if(E!==null&&(h.isAnEndpoint(E)||(D=E),!O.isAnEndpoint(E))){let F=this._splitSafely(O,E);for(let G=0,rt=F.length;G<rt;G++)v.push(F[G])}}let K=null;if(U){let E=U.getIntersection(h);if(E!==null&&(h.isAnEndpoint(E)||(K=E),!U.isAnEndpoint(E))){let F=this._splitSafely(U,E);for(let G=0,rt=F.length;G<rt;G++)v.push(F[G])}}if(D!==null||K!==null){let E=null;D===null?E=K:K===null?E=D:E=Ht.comparePoints(D,K)<=0?D:K,this.queue.remove(h.rightSE),v.push(h.rightSE);let F=h.split(E);for(let G=0,rt=F.length;G<rt;G++)v.push(F[G])}v.length>0?(this.tree.remove(h),v.push(u)):(this.segments.push(h),h.prev=O)}else{if(O&&U){let D=O.getIntersection(U);if(D!==null){if(!O.isAnEndpoint(D)){let K=this._splitSafely(O,D);for(let E=0,F=K.length;E<F;E++)v.push(K[E])}if(!U.isAnEndpoint(D)){let K=this._splitSafely(U,D);for(let E=0,F=K.length;E<F;E++)v.push(K[E])}}}this.tree.remove(h)}return v}_splitSafely(u,h){this.tree.remove(u);let v=u.rightSE;this.queue.remove(v);let C=u.split(h);return C.push(v),u.consumedBy===void 0&&this.tree.add(u),C}}let te=typeof process<"u"&&process.env.POLYGON_CLIPPING_MAX_QUEUE_SIZE||1e6,le=typeof process<"u"&&process.env.POLYGON_CLIPPING_MAX_SWEEPLINE_SEGMENTS||1e6;class H{run(u,h,v){he.type=u,P.reset();let C=[new At(h,!0)];for(let E=0,F=v.length;E<F;E++)C.push(new At(v[E],!1));if(he.numMultiPolys=C.length,he.type==="difference"){let E=C[0],F=1;for(;F<C.length;)_(C[F].bbox,E.bbox)!==null?F++:C.splice(F,1)}if(he.type==="intersection")for(let E=0,F=C.length;E<F;E++){let G=C[E];for(let rt=E+1,nt=C.length;rt<nt;rt++)if(_(G.bbox,C[rt].bbox)===null)return[]}let T=new l(Ht.compare);for(let E=0,F=C.length;E<F;E++){let G=C[E].getSweepEvents();for(let rt=0,nt=G.length;rt<nt;rt++)if(T.insert(G[rt]),T.size>te)throw new Error("Infinite loop when putting segment endpoints in a priority queue (queue size too big).")}let k=new Qt(T),O=T.size,U=T.pop();for(;U;){let E=U.key;if(T.size===O){let G=E.segment;throw new Error(`Unable to pop() ${E.isLeft?"left":"right"} SweepEvent [${E.point.x}, ${E.point.y}] from segment #${G.id} [${G.leftSE.point.x}, ${G.leftSE.point.y}] -> [${G.rightSE.point.x}, ${G.rightSE.point.y}] from queue.`)}if(T.size>te)throw new Error("Infinite loop when passing sweep line over endpoints (queue size too big).");if(k.segments.length>le)throw new Error("Infinite loop when passing sweep line over endpoints (too many sweep line segments).");let F=k.process(E);for(let G=0,rt=F.length;G<rt;G++){let nt=F[G];nt.consumedBy===void 0&&T.insert(nt)}O=T.size,U=T.pop()}P.reset();let D=_t.factory(k.segments);return new Dt(D).getGeom()}}let he=new H;var zt={union:function(B){for(var u=arguments.length,h=new Array(u>1?u-1:0),v=1;v<u;v++)h[v-1]=arguments[v];return he.run("union",B,h)},intersection:function(B){for(var u=arguments.length,h=new Array(u>1?u-1:0),v=1;v<u;v++)h[v-1]=arguments[v];return he.run("intersection",B,h)},xor:function(B){for(var u=arguments.length,h=new Array(u>1?u-1:0),v=1;v<u;v++)h[v-1]=arguments[v];return he.run("xor",B,h)},difference:function(B){for(var u=arguments.length,h=new Array(u>1?u-1:0),v=1;v<u;v++)h[v-1]=arguments[v];return he.run("difference",B,h)}};return zt}))});var na=[{id:"cor1710",nombre:"COR-1710 \xB7 35,7 \xD7 18,4 mm",origen:"catalogo",insunits:4,orientacion:{ladoInt:"L",ladoCarp:"B"},loops:[{pts:[[34.7,1,0],[34.7,17.4,0],[10.4,17.4,0],[10.4,1,0]],closed:!0},{pts:[[9.4,9.6536,0],[9.4,.5,.414214],[9.9,0,0],[35.2,0,.414214],[35.7,.5,0],[35.7,17.9,.414214],[35.2,18.4,0],[.5,18.4,.414214],[0,17.9,0],[0,15.9,.414214],[.5,15.4,.414214],[1,15.9,0],[1,17.4,0],[9.4,17.4,0],[9.4,10.3464,.57735]],closed:!0}]}],Fh=i=>na.find(t=>t.id===i)||null,wl={1:25.4,2:304.8,4:1,5:10,6:1e3};function ip(i,t,e){let n=4*Math.atan(e),s=t[0]-i[0],r=t[1]-i[1],a=Math.hypot(s,r);if(a<1e-12||Math.abs(e)<1e-9)return[[t[0],t[1]]];let o=a/(2*Math.sin(n/2)),l=o*Math.cos(n/2),c=(i[0]+t[0])/2-r/a*l,d=(i[1]+t[1])/2+s/a*l,m=Math.atan2(i[1]-d,i[0]-c),f=Math.max(2,Math.ceil(Math.abs(n)/(Math.PI/24))),p=Math.abs(o),x=[];for(let S=1;S<=f;S++){let _=m+n*S/f;x.push([c+p*Math.cos(_),d+p*Math.sin(_)])}return x[x.length-1]=[t[0],t[1]],x}function ia(i){let t=i.pts,e=[[t[0][0],t[0][1]]];for(let r=0;r<t.length&&!(r+1>=t.length&&!i.closed);r++)e.push(...ip(t[r],t[(r+1)%t.length],t[r][2]||0));let n=e[0],s=e[e.length-1];return Math.hypot(n[0]-s[0],n[1]-s[1])<1e-9&&e.pop(),e}function Oh(i){let t=i.length,e=[];for(let n=t-1;n>=0;n--)e.push([i[n][0],i[n][1],n>0?-(i[n-1][2]||0):0]);return e}function sp(i,t,e,n){let s=i;for(;s<e.length-1&&n>=t[s+1];)s++;let r=[];for(let a=0;a<=i;a++)r.push(e[a+s-i].slice());for(let a=1;a<=i;a++)for(let o=i;o>=a;o--){let l=t[o+1+s-a]-t[o+s-i],c=l?(n-t[o+s-i])/l:0;r[o]=[(1-c)*r[o-1][0]+c*r[o][0],(1-c)*r[o-1][1]+c*r[o][1]]}return r[i]}function rp(i){let t=i.split(/\r?\n/),e=[];for(let m=0;m+1<t.length;m+=2)e.push([parseInt(t[m].trim(),10),t[m+1].trim()]);let n=null;for(let m=0;m<e.length-1;m++)if(e[m][0]===9&&e[m][1]==="$INSUNITS"){n=parseInt(e[m+1][1],10);break}let s=e.findIndex((m,f)=>m[0]===2&&m[1]==="ENTITIES"&&e[f-1]&&e[f-1][1]==="SECTION");if(s<0)throw new Error("no se encuentra la secci\xF3n ENTITIES (\xBFDXF binario?)");let r=[],a=null;for(s++;s<e.length;s++){let[m,f]=e[s];if(m===0){if(a&&r.push(a),f==="ENDSEC"){a=null;break}a={tipo:f,g:[]}}else a&&a.g.push([m,f])}let o=[],l=[],c={},d=parseFloat;for(let m=0;m<r.length;m++){let f=r[m],p=f.g,x=(S,_=0)=>{let g=p.find(M=>M[0]===S);return g?d(g[1]):_};if(f.tipo==="LWPOLYLINE"){let S=[],_=(x(70)&1)===1;for(let[g,M]of p)g===10?S.push([d(M),0,0]):g===20?S[S.length-1][1]=d(M):g===42&&S.length&&(S[S.length-1][2]=d(M));S.length>1&&(_?o:l).push({pts:S,closed:_})}else if(f.tipo==="POLYLINE"){let S=(x(70)&1)===1,_=[];for(;r[m+1]&&r[m+1].tipo==="VERTEX";){m++;let g=r[m].g,M=R=>{let b=g.find(I=>I[0]===R);return b?d(b[1]):0};_.push([M(10),M(20),M(42)])}r[m+1]&&r[m+1].tipo==="SEQEND"&&m++,_.length>1&&(S?o:l).push({pts:_,closed:S})}else if(f.tipo==="LINE")l.push({pts:[[x(10),x(20),0],[x(11),x(21),0]],closed:!1});else if(f.tipo==="ARC"||f.tipo==="CIRCLE"){let S=x(10),_=x(20),g=x(40),M=f.tipo==="ARC"?x(50)*Math.PI/180:0,R=f.tipo==="ARC"?x(51)*Math.PI/180:2*Math.PI;R<=M&&(R+=2*Math.PI);let b=Math.max(4,Math.ceil((R-M)/(Math.PI/24))),I=[];for(let P=0;P<=b;P++){let y=M+(R-M)*P/b;I.push([S+g*Math.cos(y),_+g*Math.sin(y),0])}f.tipo==="CIRCLE"?(I.pop(),o.push({pts:I,closed:!0})):l.push({pts:I,closed:!1})}else if(f.tipo==="ELLIPSE"){let S=x(10),_=x(20),g=x(11),M=x(21),R=x(40,1),b=x(41,0),I=x(42,2*Math.PI);I<=b&&(I+=2*Math.PI);let P=Math.max(8,Math.ceil((I-b)/(Math.PI/24))),y=[],A=-M*R,X=g*R;for(let N=0;N<=P;N++){let z=b+(I-b)*N/P;y.push([S+g*Math.cos(z)+A*Math.sin(z),_+M*Math.cos(z)+X*Math.sin(z),0])}Math.abs(I-b-2*Math.PI)<1e-6?(y.pop(),o.push({pts:y,closed:!0})):l.push({pts:y,closed:!1})}else if(f.tipo==="SPLINE"){let S=x(71,3),_=[],g=[],M=[];for(let[I,P]of p)I===40?_.push(d(P)):I===10?g.push([d(P),0]):I===20?g[g.length-1][1]=d(P):I===11?M.push([d(P),0]):I===21&&(M[M.length-1][1]=d(P));let R;if(g.length>S&&_.length===g.length+S+1){R=[];let I=_[S],P=_[g.length],y=g.length*8;for(let A=0;A<=y;A++)R.push(sp(S,_,g,I+(P-I)*A/y))}else R=M.length?M:g;let b=(x(70)&1)===1;R.length>1&&(b?o:l).push({pts:R.map(I=>[I[0],I[1],0]),closed:b})}else["POINT","TEXT","MTEXT","DIMENSION","HATCH","VIEWPORT","ATTRIB","ATTDEF"].includes(f.tipo)||(c[f.tipo]=(c[f.tipo]||0)+1)}if(l.length){let m=1/0,f=1/0,p=-1/0,x=-1/0;l.forEach(M=>M.pts.forEach(R=>{m=Math.min(m,R[0]),f=Math.min(f,R[1]),p=Math.max(p,R[0]),x=Math.max(x,R[1])}));let S=Math.max(p-m,x-f)*1e-5+1e-6,_=(M,R)=>Math.hypot(M[0]-R[0],M[1]-R[1])<=S,g=l.map(M=>M.pts.map(R=>[R[0],R[1],R[2]||0]));for(;g.length;){let M=g.shift(),R=!0;for(;R&&!_(M[0],M[M.length-1]);){R=!1;for(let b=0;b<g.length;b++){let I=g[b],P=M[M.length-1];if(_(P,I[0]))M=M.concat(I.slice(1));else if(_(P,I[I.length-1]))M=M.concat(Oh(I).slice(1));else if(_(M[0],I[I.length-1]))M=I.concat(M.slice(1));else if(_(M[0],I[0]))M=Oh(I).concat(M.slice(1));else continue;g.splice(b,1),R=!0;break}}_(M[0],M[M.length-1])&&M.length>3?(M.pop(),o.push({pts:M,closed:!0})):c["contorno abierto"]=(c["contorno abierto"]||0)+1}}return{loops:o,insunits:n,ignorado:c}}function Bh(i,t){let e=rp(i);if(!e.loops.length)throw new Error("el DXF no tiene contornos cerrados");let n=e.loops.map(a=>({closed:!0,pts:a.pts.map(o=>o.map(l=>Math.round(l*1e5)/1e5))})),s=JSON.stringify(n),r=2166136261;for(let a=0;a<s.length;a++)r^=s.charCodeAt(a),r=Math.imul(r,16777619);return{id:"dxf_"+(r>>>0).toString(36),nombre:(t||"Perfil DXF").replace(/\.dxf$/i,""),origen:"dxf",insunits:e.insunits,loops:n,ignorado:e.ignorado}}var qs=np(kh(),1);var Pl={e:[10,80],recExt:10,holgura:[0,2],ladoMin:200,ladoMax:4e3,Pmax:250};var Qi={L:[-1,0],R:[1,0],T:[0,1],B:[0,-1]},Il=i=>{let t=0;for(let e=0;e<i.length;e++){let n=i[e],s=i[(e+1)%i.length];t+=n[0]*s[1]-s[0]*n[1]}return t/2},jn=i=>Math.abs(Il(i)),ra=i=>i.length>1&&i[0][0]===i[i.length-1][0]&&i[0][1]===i[i.length-1][1]?i.slice(0,-1):i,sa=i=>[...i,i[0]];function zh(i,t){let e=!1;for(let n=0,s=t.length-1;n<t.length;s=n++){let r=t[n],a=t[s];r[1]>i[1]!=a[1]>i[1]&&i[0]<(a[0]-r[0])*(i[1]-r[1])/(a[1]-r[1])+r[0]&&(e=!e)}return e}function ap(i){let t=1/0,e=1/0,n=-1/0,s=-1/0;for(let r of i)for(let a of r)t=Math.min(t,a[0]),e=Math.min(e,a[1]),n=Math.max(n,a[0]),s=Math.max(s,a[1]);return{x0:t,y0:e,x1:n,y1:s}}var Ll=i=>i.reduce((t,e)=>t+e.reduce((n,s,r)=>n+(r?-1:1)*jn(ra(s)),0),0),Bn=i=>Math.round(i*1e4)/1e4;function op(i,t=.01){let e=i.map(s=>[Bn(s[0]),Bn(s[1])]).filter((s,r,a)=>r===0||Math.hypot(s[0]-a[r-1][0],s[1]-a[r-1][1])>t);e.length>2&&Math.hypot(e[0][0]-e[e.length-1][0],e[0][1]-e[e.length-1][1])<=t&&e.pop();let n=!0;for(;n&&e.length>3;){n=!1;for(let s=0;s<e.length;s++){let r=e[(s-1+e.length)%e.length],a=e[s],o=e[(s+1)%e.length],l=(a[0]-r[0])*(o[1]-r[1])-(a[1]-r[1])*(o[0]-r[0]);if(Math.abs(l)/(Math.hypot(o[0]-r[0],o[1]-r[1])||1)<t*.2){e.splice(s,1),n=!0;break}}}return e}function lp(i,t){if(i=op(i),!(t>0))return[[sa(i)]];let e=[[sa(i)]],n=8,s=t/Math.cos(Math.PI/n);for(let r=0;r<i.length;r++){let a=i[r],o=i[(r+1)%i.length],l=o[0]-a[0],c=o[1]-a[1],d=Math.hypot(l,c),m=-c/d*t,f=l/d*t;e.push([sa([[a[0]+m,a[1]+f],[o[0]+m,o[1]+f],[o[0]-m,o[1]-f],[a[0]-m,a[1]-f]].map(x=>[Bn(x[0]),Bn(x[1])]))]);let p=[];for(let x=0;x<n;x++){let S=2*Math.PI*(x+.5)/n;p.push([Bn(a[0]+s*Math.cos(S)),Bn(a[1]+s*Math.sin(S))])}e.push([sa(p)])}try{return qs.default.union(...e)}catch{let r=e[0];for(let a of e.slice(1))try{r=qs.default.union(r,a)}catch{}return r}}var ts=new Map;function aa(i,{ladoInt:t="L",ladoCarp:e="B",unidades:n="auto"}={}){let s=`${i.id}|${t}|${e}|${n}`;if(ts.has(s))return ts.get(s);let r=[],a=n==="auto"?wl[i.insunits]||1:Number(n)||1;n==="auto"&&i.origen==="dxf"&&!wl[i.insunits]&&r.push("El DXF no declara unidades: se toma mil\xEDmetros.");let o=i.loops.map(y=>ia(y).map(A=>[A[0]*a,A[1]*a])).filter(y=>y.length>2&&jn(y)>1e-6).sort((y,A)=>jn(A)-jn(y));if(!o.length)throw new Error("el perfil no tiene contornos cerrados con \xE1rea");let l=o[0],c=o.slice(1).filter(y=>zh(cp(y),l)&&zh(y[0],l)),d=o.length-1-c.length;d>0&&r.push(`Se ignoran ${d} contorno(s) fuera del perfil principal (cotas, textos o piezas sueltas).`);let m=Qi[t]||Qi.L,f=Qi[e]||Qi.B;m[0]*f[0]+m[1]*f[1]!==0&&(r.push("La cara interior y la de la carpinter\xEDa deben ser perpendiculares: se toma la carpinter\xEDa abajo (o a la izquierda)."),f=m[0]!==0?Qi.B:Qi.L);let p=[-m[0],-m[1]],x=[-f[0],-f[1]],S=y=>y.map(A=>[A[0]*p[0]+A[1]*p[1],A[0]*x[0]+A[1]*x[1]]),_=S(l),g=c.map(S),M=ap([_]),R=y=>y.map(A=>[Bn(A[0]-M.x0),Bn(A[1]-M.y0)]);_=R(_),g=g.map(R),Il(_)<0&&_.reverse(),g.forEach(y=>{Il(y)>0&&y.reverse()});let b=Bn(M.x1-M.x0),I=Bn(M.y1-M.y0);(b>200||I>200)&&r.push(`El perfil mide ${b.toFixed(1)} \xD7 ${I.toFixed(1)} mm: revisa las unidades del DXF.`),(b<5||I<5)&&r.push(`El perfil mide ${b.toFixed(1)} \xD7 ${I.toFixed(1)} mm: revisa las unidades del DXF (\xBFest\xE1 en metros o pulgadas?).`);let P={exterior:_,huecos:g,D:b,H:I,avisos:r,areaAcero:jn(_)-g.reduce((y,A)=>y+jn(A),0)};for(ts.set(s,P);ts.size>20;)ts.delete(ts.keys().next().value);return P}function cp(i){let t=0,e=0;for(let n of i)t+=n[0],e+=n[1];return[t/i.length,e/i.length]}var es=new Map;function oa(i,{P:t,e,holgura:n=.3}){let s=`${i.D}|${i.H}|${i.exterior.length}|${JSON.stringify(i.exterior[1]||"")}|${t}|${e}|${n}`;if(es.has(s))return es.get(s);let{D:r,H:a}=i,o=a+e,l=[[[0,0],[t,0],[t,o],[0,o],[0,0]]],c=lp(i.exterior,n),d=[],m=[];try{d=qs.default.difference(l,c)}catch(x){throw new Error("no se pudo construir la funda: "+x.message)}try{m=n>0?qs.default.intersection(l,c):[]}catch{m=[]}d=d.filter(x=>jn(ra(x[0]))>.5);let f=Ll(d),p={D:r,H:a,P:t,e,S:o,ext:t-r,holgura:n,funda:d,holguraZona:m,area:f,perfil:i,piezas:d.length};for(es.set(s,p);es.size>20;)es.delete(es.keys().next().value);return p}function Gh(i,{P:t,e,holgura:n}){let s=[],r=Pl;return e>=r.e[0]&&e<=r.e[1]||s.push(`Grosor en la cara de obra entre ${r.e[0]} y ${r.e[1]} mm.`),t>=i.D?t-i.D>1e-6&&t-i.D<r.recExt&&s.push(`Recubrimiento exterior de ${(t-i.D).toFixed(1).replace(".",",")} mm: pieza fr\xE1gil. Usa 0 (sin recubrimiento) o \u2265 ${r.recExt} mm.`):s.push(`La profundidad no puede ser menor que la del perfil (${i.D.toFixed(1).replace(".",",")} mm).`),t<=r.Pmax||s.push(`Profundidad m\xE1xima ${r.Pmax} mm.`),n>=r.holgura[0]&&n<=r.holgura[1]||s.push(`Holgura de montaje entre ${r.holgura[0]} y ${r.holgura[1]} mm.`),s}function Vh({ancho:i,alto:t,lados:e=4},n){let s=Number(e)!==3,r=[{id:"dintel",nombre:"Dintel",lado:i,L:i+2*n,n:1,corte:"inglete / inglete"}];return s&&r.push({id:"alfeizar",nombre:"Alf\xE9izar",lado:i,L:i+2*n,n:1,corte:"inglete / inglete"}),r.push({id:"jamba",nombre:"Jamba",lado:t,L:t+(s?2:1)*n,n:2,corte:s?"inglete / inglete":"inglete / recto"}),r}var Hh=i=>Number(i)!==3?4:2,la=(i,{separacion:t=500,aExtremo:e=150}={})=>Math.max(2,Math.ceil(Math.max(0,i-2*e)/t)+1);function Wh(i,{barra:t=2e3,kerf:e=3}={}){let n=[],s=0;for(let o of i)for(let l=0;l<o.n;l++){let c=Math.ceil(o.L/t);s+=c-1;for(let d=0;d<c;d++)n.push({L:d<c-1?t:o.L-t*(c-1),etiqueta:o.etiqueta||o.nombre,empalme:c>1})}n.sort((o,l)=>l.L-o.L);let r=[];for(let o of n){let l=null;for(let c of r){let d=t-c.usado-e;d>=o.L-1e-9&&(!l||d<l.libre)&&(l={b:c,libre:d})}l?(l.b.usado+=o.L+e,l.b.tramos.push(o)):r.push({usado:o.L,tramos:[o]})}let a=i.reduce((o,l)=>o+l.n*l.L,0);return{barras:r,empalmes:s,tramos:n.length,lineal:a,aprovechamiento:r.length?a/(r.length*t):0}}var ns={espesor:2,holgura:.3,brazo:60,ancho:25,pestana:22,taladro:4.5,separacion:500,aExtremo:150,pestanaLado:"int"};function Di(i,t=ns){let e=i.P,n=i.S,s=t.holgura,r=t.espesor;return i.ext>0?[[0,n+s],[e+s,n+s],[e+s,0],[e+s+r,0],[e+s+r,n+s+r],[0,n+s+r]]:[[0,n+s],[e,n+s],[e,n+s+r],[0,n+s+r]]}var kn=i=>i.length>1?[i.reduce((t,e)=>{let n=Math.max(...t[0].map(r=>r[1])),s=Math.max(...e[0].map(r=>r[1]));return s>n+1e-9||Math.abs(s-n)<=1e-9&&jn(ra(e[0]))>jn(ra(t[0]))?e:t})]:i;function fi(i,t){return(i.materiales||[]).find(e=>e.id===t)||(i.materiales||[])[0]}var Ys=i=>Math.round(i*100)/100;function hp(i,t,e){let n=Math.max(1,Math.floor(t.cantidad||1)),s=e.barra||2e3,r=e.kerf??3,a=e.accesorios||{},o=Vh(t,i.e),l=o.map(f=>({...f,n:f.n*n,etiqueta:`${f.nombre[0]}`})),c=Wh(l,{barra:s,kerf:r}),d=t.relleno===!1?Ll(kn(i.funda)):i.area,m=o.reduce((f,p)=>f+p.n*la(p.lado,a),0)*n;return{cantidad:n,piezas:l,plan:c,barra:s,areaSeccion:d,barras:c.barras.length,volBarras:d*s*c.barras.length/1e9,volPiezas:d*c.lineal/1e9,cortes:c.tramos*2,empalmes:c.empalmes,escuadras:Hh(t.lados)*n,fijaciones:m,metros:c.lineal/1e3}}function Xh(i,t,e,{perfilCatalogo:n=!0}={}){let s=hp(i,t,e),r=fi(e,t.material),a=[],o=(f,p,x,S)=>{p>0&&a.push({concepto:f,cant:p,ud:x,precio:S,importe:p*S})},l=s.areaSeccion*s.barra/1e9*(r.precio_m3??0)+(e.corteBarra??0);o(`Barras de funda ${r.nombre} \xB7 ${s.barra} mm (secci\xF3n ${Math.round(s.areaSeccion)} mm\xB2)`,s.barras,"barra",l),o("Corte a inglete de piezas",s.cortes,"corte",e.corteInglete??0),o("Escuadras impresas en 3D",s.escuadras,"ud",e.escuadra_ud??0),o("Fijaciones laterales impresas en 3D",s.fijaciones,"ud",e.fijacion_ud??0),o("Uniones de empalme (piezas m\xE1s largas que la barra)",s.empalmes,"ud",e.empalme_ud??0),o("Preparaci\xF3n de pedido",1,"ud",e.fijoLinea??0);let c=a.reduce((f,p)=>f+p.importe,0),d=!n&&e.recargoPerfilDXF>0?e.recargoPerfilDXF:0,m=Ys(c*e.coeficienteVenta*(1+d)/s.cantidad);return{medidas:s,lineas:a,coste:c,recargo:d,unidad:m,cantidad:s.cantidad,base:Ys(m*s.cantidad),moneda:e.moneda}}function Dl(i,t){let e=Ys(i.reduce((s,r)=>s+r,0)),n=Ys(e*t.iva);return{base:e,iva:n,total:Ys(e+n)}}function $h(i,t){let e=[],n=s=>Number.isFinite(s);return(!n(i.ancho)||i.ancho<t.ladoMin||i.ancho>t.ladoMax)&&e.push(`Ancho del premarco entre ${t.ladoMin} y ${t.ladoMax} mm.`),(!n(i.alto)||i.alto<t.ladoMin||i.alto>t.ladoMax)&&e.push(`Alto del premarco entre ${t.ladoMin} y ${t.ladoMax} mm.`),(!n(i.cantidad)||i.cantidad<1||i.cantidad>t.cantidadMax||!Number.isInteger(i.cantidad))&&e.push(`Cantidad entera entre 1 y ${t.cantidadMax}.`),[3,4].includes(Number(i.lados))||e.push("N\xFAmero de lados: 3 o 4."),e}var is=i=>Math.abs(i-Math.round(i))<.05?String(Math.round(i)):i.toFixed(1).replace(".",","),ca=(i,t)=>"M"+i.map(([e,n])=>`${e.toFixed(3)},${t(n).toFixed(3)}`).join("L")+"Z";function Nl(i,{accesorios:t=null,relleno:e=!0,mini:n=!1}={}){let{P:s,S:r,D:a,H:o,e:l}=i,c=i.perfil,d=t?t.holgura+t.espesor:0,m=s+d,f=r+d,p=Math.max(m,f)/100,x=14*p,S=30*p,_=[-S,-x-6*p,m+2*S,f+2*x+18*p],g=A=>f-A,M=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${_.map(A=>A.toFixed(2)).join(" ")}" class="svg-seccion svg-funda" role="img" aria-label="Secci\xF3n de la funda">`;M+=`<defs><pattern id="tramaObra" width="${3*p}" height="${3*p}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="${3*p}" stroke="#c8b49c" stroke-width="${.6*p}"/></pattern></defs>`,M+=`<rect x="${-S*.6}" y="${g(f)-x}" width="${m+S*1.2}" height="${x-2*p}" fill="url(#tramaObra)"><title>Obra (muro)</title></rect>`,M+=`<rect x="0" y="${g(0)+1.5*p}" width="${Math.min(s,a)*.9}" height="${5*p}" fill="#9aa0a6" opacity=".45"><title>Carpinter\xEDa (apoya en esta cara)</title></rect>`;let R=e?i.funda:kn(i.funda);for(let A of R)M+=`<path d="${A.map(X=>ca(X.slice(0,-1),g)).join("")}" fill="#e4e7ea" fill-rule="evenodd" stroke="#333" stroke-width="${.25*p}"><title>Funda de EPS</title></path>`;M+=`<path d="${[c.exterior,...c.huecos].map(A=>ca(A,g)).join("")}" fill="#6f7b86" fill-rule="evenodd" stroke="#222" stroke-width="${.15*p}"><title>Premarco de acero</title></path>`,t&&(M+=`<path d="${ca(Di(i,t),g)}" fill="#c98a55" opacity=".85" stroke="#7a4a22" stroke-width="${.15*p}"><title>Escuadra / fijaci\xF3n impresa (secci\xF3n)</title></path>`);let b=3.2*p,I=1.6*p,P=(A,X,N,z)=>`<g class="cota"><line x1="${A}" y1="${N}" x2="${X}" y2="${N}"/><line x1="${A}" y1="${N-I}" x2="${A}" y2="${N+I}"/><line x1="${X}" y1="${N-I}" x2="${X}" y2="${N+I}"/><text x="${(A+X)/2}" y="${N-.8*p}" text-anchor="middle" style="font-size:${b}px">${z}</text></g>`,y=(A,X,N,z)=>`<g class="cota"><line x1="${N}" y1="${A}" x2="${N}" y2="${X}"/><line x1="${N-I}" y1="${A}" x2="${N+I}" y2="${A}"/><line x1="${N-I}" y1="${X}" x2="${N+I}" y2="${X}"/><text x="${N+1.2*p}" y="${(A+X)/2+b/3}" style="font-size:${b}px">${z}</text></g>`;return n||(M+=P(0,s,g(0)+11*p,"P "+is(s)),M+=P(0,a,g(0)+17*p,"perfil "+is(a)),i.ext>0&&(M+=P(a,s,g(r)-3*p-d,is(i.ext))),M+=y(g(r),g(0),m+6*p,is(r)),M+=y(g(r),g(o),-6*p,"e "+is(l)),M+=y(g(o),g(0),-6*p,is(o))),M+=`<text x="${-S+2*p}" y="${g(r/2)}" class="t-lado int" style="font-size:${3.4*p}px" transform="rotate(-90 ${-S+4*p} ${g(r/2)})" text-anchor="middle">INTERIOR</text>`,M+=`<text x="${m+S-2*p}" y="${g(r/2)}" class="t-lado ext" style="font-size:${3.4*p}px" transform="rotate(90 ${m+S-4*p} ${g(r/2)})" text-anchor="middle">EXTERIOR</text>`,M+=`<text x="${m/2}" y="${g(f)-x-1.5*p}" style="font-size:${3*p}px" text-anchor="middle" fill="#8d6e63">OBRA</text>`,M+=`<text x="${Math.min(s,a)*.45}" y="${g(0)+5.4*p}" style="font-size:${2.6*p}px" text-anchor="middle" fill="#555">carpinter\xEDa</text>`,M+"</svg>"}function qh(i,{ladoInt:t="L",ladoCarp:e="B"}={}){let n=i.loops.map(ia),s=1/0,r=1/0,a=-1/0,o=-1/0;n.forEach(S=>S.forEach(([_,g])=>{s=Math.min(s,_),r=Math.min(r,g),a=Math.max(a,_),o=Math.max(o,g)}));let l=a-s,c=o-r,d=Math.max(l,c)/100,m=12*d,f=S=>o-S+r,p=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${(s-m).toFixed(3)} ${(r-m).toFixed(3)} ${(l+2*m).toFixed(3)} ${(c+2*m).toFixed(3)}" class="svg-perfil" role="img" aria-label="Perfil del DXF">`;p+=`<path d="${n.map(S=>ca(S,f)).join("")}" fill="#6f7b86" fill-rule="evenodd" stroke="#222" stroke-width="${.2*d}"/>`;let x=(S,_,g)=>{let M=4*d,R={L:[s-M,r,s-M,o],R:[a+M,r,a+M,o],T:[s,r-M,a,r-M],B:[s,o+M,a,o+M]}[S];if(!R)return"";let[b,I,P,y]=R,A=(b+P)/2,X=(I+y)/2,N=S==="L"||S==="R"?S==="L"?-90:90:0,z={L:[-3*d,0],R:[3*d,0],T:[0,-2.4*d],B:[0,4.6*d]}[S];return`<line x1="${b}" y1="${I}" x2="${P}" y2="${y}" stroke="${_}" stroke-width="${1.6*d}" stroke-linecap="round"/><text x="${A+z[0]}" y="${X+z[1]}" fill="${_}" style="font-size:${3.6*d}px" font-weight="700" text-anchor="middle" transform="rotate(${N} ${A+z[0]} ${X+z[1]})">${g}</text>`};return p+=x(t,"#d32f2f","INTERIOR")+x(e,"#1976d2","CARPINTER\xCDA"),p+"</svg>"}var Yh=[["FUNDA_EPS",3],["PERFIL_ACERO",8],["ACCESORIO_BANDA",30],["COTAS",2],["TEXTO",7]],je=i=>(Math.abs(i)<1e-9?0:i).toFixed(4),Ul=class{constructor(){this.e=[],this.ox=0,this.min=[1/0,1/0],this.max=[-1/0,-1/0]}ext(t,e){this.min=[Math.min(this.min[0],t),Math.min(this.min[1],e)],this.max=[Math.max(this.max[0],t),Math.max(this.max[1],e)]}polilinea(t,e,n=!0){this.e.push("0","POLYLINE","8",t,"66","1","10","0.0","20","0.0","30","0.0","70",n?"1":"0");for(let s of e){let r=s[0]+this.ox,a=s[1];this.ext(r,a),this.e.push("0","VERTEX","8",t,"10",je(r),"20",je(a),"30","0.0"),s[2]&&this.e.push("42",s[2].toFixed(6))}this.e.push("0","SEQEND","8",t)}linea(t,e,n,s,r){e+=this.ox,s+=this.ox,this.ext(e,n),this.ext(s,r),this.e.push("0","LINE","8",t,"10",je(e),"20",je(n),"30","0.0","11",je(s),"21",je(r),"31","0.0")}texto(t,e,n,s,r,a=!1,o=0){e+=this.ox,this.ext(e,n),this.e.push("0","TEXT","8",t,"10",je(e),"20",je(n),"30","0.0","40",je(s),"1",r.replace(/[\r\n]+/g," ")),o&&this.e.push("50",o.toFixed(3)),a&&this.e.push("72","1","11",je(e),"21",je(n),"31","0.0")}cota(t,e,n,s,r,a=2.5){r==="h"?(this.linea("COTAS",t[0],t[1],t[0],n),this.linea("COTAS",e[0],e[1],e[0],n),this.linea("COTAS",t[0],n,e[0],n),this.texto("COTAS",(t[0]+e[0])/2,n+1,a,s,!0)):(this.linea("COTAS",t[0],t[1],n,t[1]),this.linea("COTAS",e[0],e[1],n,e[1]),this.linea("COTAS",n,t[1],n,e[1]),this.texto("COTAS",n+1.5,(t[1]+e[1])/2,a,s))}documento(){let t=["0","SECTION","2","HEADER","9","$ACADVER","1","AC1009","9","$INSUNITS","70","4","9","$EXTMIN","10",je(this.min[0]),"20",je(this.min[1]),"9","$EXTMAX","10",je(this.max[0]),"20",je(this.max[1]),"0","ENDSEC","0","SECTION","2","TABLES","0","TABLE","2","LAYER","70",String(Yh.length)];for(let[e,n]of Yh)t.push("0","LAYER","2",e,"70","0","62",String(n),"6","CONTINUOUS");return t.push("0","ENDTAB","0","ENDSEC","0","SECTION","2","ENTITIES"),[...t,...this.e,"0","ENDSEC","0","EOF"].join(`\r
`)+`\r
`}};function jh(i){let t=new Uint8Array(i.length);for(let e=0;e<i.length;e++){let n=i.charCodeAt(e);t[e]=n<256?n:63}return t}var ha=i=>Math.abs(i-Math.round(i))<.05?String(Math.round(i)):i.toFixed(1).replace(".",",");function Zh(i){let t=new Ul,e=0;for(let n of i)t.ox=e,up(t,n),e+=n.sec.P+160;return t.documento()}function up(i,{sec:t,banda:e,lineas:n=[],relleno:s=!0}){let r=t.perfil,a=s?t.funda:kn(t.funda);for(let f of a)for(let p of f)i.polilinea("FUNDA_EPS",p.slice(0,-1));i.polilinea("PERFIL_ACERO",r.exterior),r.huecos.forEach(f=>i.polilinea("PERFIL_ACERO",f)),e&&i.polilinea("ACCESORIO_BANDA",e);let{P:o,S:l,D:c,H:d,e:m}=t;i.cota([0,0],[o,0],-8,`P ${ha(o)}`,"h"),i.cota([0,0],[c,0],-16,`perfil ${ha(c)}`,"h"),i.cota([o,0],[o,l],o+10,ha(l),"v"),i.cota([0,d],[0,l],-10,`e ${ha(m)}`,"v"),i.texto("TEXTO",-4,l/2,3,"INTERIOR",!0,90),i.texto("TEXTO",o+22,l/2,3,"EXTERIOR",!0,90),i.texto("TEXTO",o/2,l+6,3,"OBRA",!0),i.texto("TEXTO",c/2,-24,2.5,"cara de la carpinter\xEDa (v = 0)",!0),n.forEach((f,p)=>i.texto("TEXTO",0,-34-p*5,2.5,f))}var Ai={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},wi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Du=0,yc=1,Nu=2;var Nr=1,Uu=2,Ds=3,Ri=0,Ke=1,bn=2,Hi=0,Ns=1,vc=2,Mc=3,Sc=4,Ou=5;var Wi=100,Fu=101,Bu=102,ku=103,zu=104,Gu=200,Vu=201,Hu=202,Wu=203,bc=204,Ec=205,Xu=206,$u=207,qu=208,Yu=209,ju=210,Zu=211,Ju=212,Ku=213,Qu=214,za=0,Ga=1,Va=2,ys=3,Ha=4,Wa=5,Xa=6,$a=7,Tc=0,td=1,ed=2,Hn=0,Ac=1,wc=2,Rc=3,Cc=4,Ic=5,Pc=6,Lc=7;var Dc=300,Xi=301,Us=302,Ro=303,Co=304,qa=1e3,Gn=1001,Ya=1002,Be=1003,nd=1004;var Ur=1005;var Je=1006,Io=1007;var li=1008;var sn=1009,Nc=1010,Uc=1011,Os=1012,Po=1013,Dn=1014,Nn=1015,Un=1016,Lo=1017,Do=1018,$i=1020,Oc=35902,Fc=35899,Bc=1021,kc=1022,On=1023,si=1026,ci=1027,zc=1028,No=1029,Ci=1030,Uo=1031;var Oo=1033,Or=33776,Fr=33777,Br=33778,kr=33779,Fo=35840,Bo=35841,ko=35842,zo=35843,Go=36196,Vo=37492,Ho=37496,Wo=37488,Xo=37489,zr=37490,$o=37491,qo=37808,Yo=37809,jo=37810,Zo=37811,Jo=37812,Ko=37813,Qo=37814,tl=37815,el=37816,nl=37817,il=37818,sl=37819,rl=37820,al=37821,ol=36492,ll=36494,cl=36495,hl=36283,ul=36284,Gr=36285,dl=36286;var rr=2300,ja=2301,Ba=2302,oc=2303,lc=2400,cc=2401,hc=2402;var id=3200;var fl=0,sd=1,hi="",hn="srgb",ar="srgb-linear",or="linear",pe="srgb";var ka=7680;var rd=519,ad=512,od=513,ld=514,Gc=515,cd=516,hd=517,Vc=518,Hc=519,ud=35044;var Wc="300 es",vn=2e3,vs=2001;function dp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function fp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function lr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function dd(){let i=lr("canvas");return i.style.display="block",i}var Jh={},Ms=null;function Xc(...i){let t="THREE."+i.shift();Ms?Ms("log",t,...i):console.log(t,...i)}function fd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Vt(...i){i=fd(i);let t="THREE."+i.shift();if(Ms)Ms("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Wt(...i){i=fd(i);let t="THREE."+i.shift();if(Ms)Ms("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function er(...i){let t=i.join(" ");t in Jh||(Jh[t]=!0,Vt(...i))}function pd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var md={[za]:za,[Va]:Xa,[Ha]:Ha,[ys]:Wa,[Ga]:Ga,[Xa]:Va,[$a]:$a,[Wa]:ys},Pn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},He=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Kh=1234567,_s=Math.PI/180,Ss=180/Math.PI;function qi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(He[i&255]+He[i>>8&255]+He[i>>16&255]+He[i>>24&255]+"-"+He[t&255]+He[t>>8&255]+"-"+He[t>>16&15|64]+He[t>>24&255]+"-"+He[e&63|128]+He[e>>8&255]+"-"+He[e>>16&255]+He[e>>24&255]+He[n&255]+He[n>>8&255]+He[n>>16&255]+He[n>>24&255]).toLowerCase()}function jt(i,t,e){return Math.max(t,Math.min(e,i))}function $c(i,t){return(i%t+t)%t}function pp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function mp(i,t,e){return i!==t?(e-i)/(t-i):0}function nr(i,t,e){return(1-e)*i+e*t}function gp(i,t,e,n){return nr(i,t,1-Math.exp(-e*n))}function _p(i,t=1){return t-Math.abs($c(i,t*2)-t)}function xp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function yp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function vp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Mp(i,t){return i+Math.random()*(t-i)}function Sp(i){return i*(.5-Math.random())}function bp(i){i!==void 0&&(Kh=i);let t=Kh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ep(i){return i*_s}function Tp(i){return i*Ss}function Ap(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function wp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function qc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Rp(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),d=a((t+n)/2),m=r((t-n)/2),f=a((t-n)/2),p=r((n-t)/2),x=a((n-t)/2);switch(s){case"XYX":i.set(o*d,l*m,l*f,o*c);break;case"YZY":i.set(l*f,o*d,l*m,o*c);break;case"ZXZ":i.set(l*m,l*f,o*d,o*c);break;case"XZX":i.set(o*d,l*x,l*p,o*c);break;case"YXY":i.set(l*p,o*d,l*x,o*c);break;case"ZYZ":i.set(l*x,l*p,o*d,o*c);break;default:Vt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Yc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gd(i,t){if(t.constructor===Float32Array)return i;let e=Yc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function _d(i,t){if(t.constructor===Float32Array)return i;let e=Yc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var jc={DEG2RAD:_s,RAD2DEG:Ss,generateUUID:qi,clamp:jt,euclideanModulo:$c,mapLinear:pp,inverseLerp:mp,lerp:nr,damp:gp,pingpong:_p,smoothstep:xp,smootherstep:yp,randInt:vp,randFloat:Mp,randFloatSpread:Sp,seededRandom:bp,degToRad:Ep,radToDeg:Tp,isPowerOfTwo:Ap,ceilPowerOfTwo:wp,floorPowerOfTwo:qc,setQuaternionFromProperEuler:Rp,normalize:_d,denormalize:gd},eh=class eh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};eh.prototype.isVector2=!0;var ft=eh,dn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],d=n[s+2],m=n[s+3],f=r[a+0],p=r[a+1],x=r[a+2],S=r[a+3];if(m!==S||l!==f||c!==p||d!==x){let _=l*f+c*p+d*x+m*S;_<0&&(f=-f,p=-p,x=-x,S=-S,_=-_);let g=1-o;if(_<.9995){let M=Math.acos(_),R=Math.sin(M);g=Math.sin(g*M)/R,o=Math.sin(o*M)/R,l=l*g+f*o,c=c*g+p*o,d=d*g+x*o,m=m*g+S*o}else{l=l*g+f*o,c=c*g+p*o,d=d*g+x*o,m=m*g+S*o;let M=1/Math.sqrt(l*l+c*c+d*d+m*m);l*=M,c*=M,d*=M,m*=M}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],d=n[s+3],m=r[a],f=r[a+1],p=r[a+2],x=r[a+3];return t[e]=o*x+d*m+l*p-c*f,t[e+1]=l*x+d*f+c*m-o*p,t[e+2]=c*x+d*p+o*f-l*m,t[e+3]=d*x-o*m-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(s/2),m=o(r/2),f=l(n/2),p=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=f*d*m+c*p*x,this._y=c*p*m-f*d*x,this._z=c*d*x+f*p*m,this._w=c*d*m-f*p*x;break;case"YXZ":this._x=f*d*m+c*p*x,this._y=c*p*m-f*d*x,this._z=c*d*x-f*p*m,this._w=c*d*m+f*p*x;break;case"ZXY":this._x=f*d*m-c*p*x,this._y=c*p*m+f*d*x,this._z=c*d*x+f*p*m,this._w=c*d*m-f*p*x;break;case"ZYX":this._x=f*d*m-c*p*x,this._y=c*p*m+f*d*x,this._z=c*d*x-f*p*m,this._w=c*d*m+f*p*x;break;case"YZX":this._x=f*d*m+c*p*x,this._y=c*p*m+f*d*x,this._z=c*d*x-f*p*m,this._w=c*d*m-f*p*x;break;case"XZY":this._x=f*d*m-c*p*x,this._y=c*p*m-f*d*x,this._z=c*d*x+f*p*m,this._w=c*d*m+f*p*x;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],d=e[6],m=e[10],f=n+o+m;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(d-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>m){let p=2*Math.sqrt(1+n-o-m);this._w=(d-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>m){let p=2*Math.sqrt(1+o-n-m);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+d)/p}else{let p=2*Math.sqrt(1+m-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,d=e._w;return this._x=n*d+a*o+s*c-r*l,this._y=s*d+a*l+r*o-n*c,this._z=r*d+a*c+n*l-s*o,this._w=a*d-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,e=Math.sin(e*c)/d,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},nh=class nh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Qh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Qh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),d=2*(o*e-r*s),m=2*(r*n-a*e);return this.x=e+l*c+a*m-o*d,this.y=n+l*d+o*c-r*m,this.z=s+l*m+r*d-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ol.copy(this).projectOnVector(t),this.sub(Ol)}reflect(t){return this.sub(Ol.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};nh.prototype.isVector3=!0;var W=nh,Ol=new W,Qh=new dn,ih=class ih{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let d=this.elements;return d[0]=t,d[1]=s,d[2]=o,d[3]=e,d[4]=r,d[5]=l,d[6]=n,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],d=n[4],m=n[7],f=n[2],p=n[5],x=n[8],S=s[0],_=s[3],g=s[6],M=s[1],R=s[4],b=s[7],I=s[2],P=s[5],y=s[8];return r[0]=a*S+o*M+l*I,r[3]=a*_+o*R+l*P,r[6]=a*g+o*b+l*y,r[1]=c*S+d*M+m*I,r[4]=c*_+d*R+m*P,r[7]=c*g+d*b+m*y,r[2]=f*S+p*M+x*I,r[5]=f*_+p*R+x*P,r[8]=f*g+p*b+x*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8];return e*a*d-e*o*c-n*r*d+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8],m=d*a-o*c,f=o*l-d*r,p=c*r-a*l,x=e*m+n*f+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/x;return t[0]=m*S,t[1]=(s*c-d*n)*S,t[2]=(o*n-s*a)*S,t[3]=f*S,t[4]=(d*e-s*l)*S,t[5]=(s*r-o*e)*S,t[6]=p*S,t[7]=(n*l-c*e)*S,t[8]=(a*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return er("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fl.makeScale(t,e)),this}rotate(t){return er("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fl.makeRotation(-t)),this}translate(t,e){return er("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ih.prototype.isMatrix3=!0;var $t=ih,Fl=new $t,tu=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eu=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cp(){let i={enabled:!0,workingColorSpace:ar,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pe&&(s.r=ii(s.r),s.g=ii(s.g),s.b=ii(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pe&&(s.r=xs(s.r),s.g=xs(s.g),s.b=xs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hi?or:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ar]:{primaries:t,whitePoint:n,transfer:or,toXYZ:tu,fromXYZ:eu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:t,whitePoint:n,transfer:pe,toXYZ:tu,fromXYZ:eu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),i}var se=Cp();function ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ss,Za=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ss===void 0&&(ss=lr("canvas")),ss.width=t.width,ss.height=t.height;let s=ss.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ss}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=lr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ii(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ii(e[n]/255)*255):e[n]=ii(e[n]);return{data:e,width:t.width,height:t.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ip=0,bs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=qi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Bl(s[a].image)):r.push(Bl(s[a]))}else r=Bl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Bl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Za.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}var Pp=0,kl=new W,en=class i extends Pn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Gn,s=Gn,r=Je,a=li,o=On,l=sn,c=i.DEFAULT_ANISOTROPY,d=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=qi(),this.name="",this.source=new bs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(kl).x}get height(){return this.source.getSize(kl).y}get depth(){return this.source.getSize(kl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Vt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Dc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case qa:t.x=t.x-Math.floor(t.x);break;case Gn:t.x=t.x<0?0:1;break;case Ya:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case qa:t.y=t.y-Math.floor(t.y);break;case Gn:t.y=t.y<0?0:1;break;case Ya:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=Dc;en.DEFAULT_ANISOTROPY=1;var sh=class sh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],d=l[4],m=l[8],f=l[1],p=l[5],x=l[9],S=l[2],_=l[6],g=l[10];if(Math.abs(d-f)<.01&&Math.abs(m-S)<.01&&Math.abs(x-_)<.01){if(Math.abs(d+f)<.1&&Math.abs(m+S)<.1&&Math.abs(x+_)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(c+1)/2,b=(p+1)/2,I=(g+1)/2,P=(d+f)/4,y=(m+S)/4,A=(x+_)/4;return R>b&&R>I?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=P/n,r=y/n):b>I?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=P/s,r=A/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=y/r,s=A/r),this.set(n,s,r,e),this}let M=Math.sqrt((_-x)*(_-x)+(m-S)*(m-S)+(f-d)*(f-d));return Math.abs(M)<.001&&(M=1),this.x=(_-x)/M,this.y=(m-S)/M,this.z=(f-d)/M,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};sh.prototype.isVector4=!0;var be=sh,Ja=class extends Pn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Je,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new en({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new bs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},fn=class extends Ja{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},cr=class extends en{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Be,this.minFilter=Be,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ka=class extends en{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Be,this.minFilter=Be,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var wo=class wo{constructor(t,e,n,s,r,a,o,l,c,d,m,f,p,x,S,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,d,m,f,p,x,S,_)}set(t,e,n,s,r,a,o,l,c,d,m,f,p,x,S,_){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=d,g[10]=m,g[14]=f,g[3]=p,g[7]=x,g[11]=S,g[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new wo().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/rs.setFromMatrixColumn(t,0).length(),r=1/rs.setFromMatrixColumn(t,1).length(),a=1/rs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let f=a*d,p=a*m,x=o*d,S=o*m;e[0]=l*d,e[4]=-l*m,e[8]=c,e[1]=p+x*c,e[5]=f-S*c,e[9]=-o*l,e[2]=S-f*c,e[6]=x+p*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*d,p=l*m,x=c*d,S=c*m;e[0]=f+S*o,e[4]=x*o-p,e[8]=a*c,e[1]=a*m,e[5]=a*d,e[9]=-o,e[2]=p*o-x,e[6]=S+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*d,p=l*m,x=c*d,S=c*m;e[0]=f-S*o,e[4]=-a*m,e[8]=x+p*o,e[1]=p+x*o,e[5]=a*d,e[9]=S-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*d,p=a*m,x=o*d,S=o*m;e[0]=l*d,e[4]=x*c-p,e[8]=f*c+S,e[1]=l*m,e[5]=S*c+f,e[9]=p*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,p=a*c,x=o*l,S=o*c;e[0]=l*d,e[4]=S-f*m,e[8]=x*m+p,e[1]=m,e[5]=a*d,e[9]=-o*d,e[2]=-c*d,e[6]=p*m+x,e[10]=f-S*m}else if(t.order==="XZY"){let f=a*l,p=a*c,x=o*l,S=o*c;e[0]=l*d,e[4]=-m,e[8]=c*d,e[1]=f*m+S,e[5]=a*d,e[9]=p*m-x,e[2]=x*m-p,e[6]=o*d,e[10]=S*m+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Lp,t,Dp)}lookAt(t,e,n){let s=this.elements;return ln.subVectors(t,e),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),pi.crossVectors(n,ln),pi.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),pi.crossVectors(n,ln)),pi.normalize(),ua.crossVectors(ln,pi),s[0]=pi.x,s[4]=ua.x,s[8]=ln.x,s[1]=pi.y,s[5]=ua.y,s[9]=ln.y,s[2]=pi.z,s[6]=ua.z,s[10]=ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],d=n[1],m=n[5],f=n[9],p=n[13],x=n[2],S=n[6],_=n[10],g=n[14],M=n[3],R=n[7],b=n[11],I=n[15],P=s[0],y=s[4],A=s[8],X=s[12],N=s[1],z=s[5],Y=s[9],Q=s[13],L=s[2],$=s[6],J=s[10],j=s[14],ut=s[3],et=s[7],it=s[11],ct=s[15];return r[0]=a*P+o*N+l*L+c*ut,r[4]=a*y+o*z+l*$+c*et,r[8]=a*A+o*Y+l*J+c*it,r[12]=a*X+o*Q+l*j+c*ct,r[1]=d*P+m*N+f*L+p*ut,r[5]=d*y+m*z+f*$+p*et,r[9]=d*A+m*Y+f*J+p*it,r[13]=d*X+m*Q+f*j+p*ct,r[2]=x*P+S*N+_*L+g*ut,r[6]=x*y+S*z+_*$+g*et,r[10]=x*A+S*Y+_*J+g*it,r[14]=x*X+S*Q+_*j+g*ct,r[3]=M*P+R*N+b*L+I*ut,r[7]=M*y+R*z+b*$+I*et,r[11]=M*A+R*Y+b*J+I*it,r[15]=M*X+R*Q+b*j+I*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],d=t[2],m=t[6],f=t[10],p=t[14],x=t[3],S=t[7],_=t[11],g=t[15],M=l*p-c*f,R=o*p-c*m,b=o*f-l*m,I=a*p-c*d,P=a*f-l*d,y=a*m-o*d;return e*(S*M-_*R+g*b)-n*(x*M-_*I+g*P)+s*(x*R-S*I+g*y)-r*(x*b-S*P+_*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],d=t[10];return e*(a*d-o*c)-n*(r*d-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8],m=t[9],f=t[10],p=t[11],x=t[12],S=t[13],_=t[14],g=t[15],M=e*o-n*a,R=e*l-s*a,b=e*c-r*a,I=n*l-s*o,P=n*c-r*o,y=s*c-r*l,A=d*S-m*x,X=d*_-f*x,N=d*g-p*x,z=m*_-f*S,Y=m*g-p*S,Q=f*g-p*_,L=M*Q-R*Y+b*z+I*N-P*X+y*A;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/L;return t[0]=(o*Q-l*Y+c*z)*$,t[1]=(s*Y-n*Q-r*z)*$,t[2]=(S*y-_*P+g*I)*$,t[3]=(f*P-m*y-p*I)*$,t[4]=(l*N-a*Q-c*X)*$,t[5]=(e*Q-s*N+r*X)*$,t[6]=(_*b-x*y-g*R)*$,t[7]=(d*y-f*b+p*R)*$,t[8]=(a*Y-o*N+c*A)*$,t[9]=(n*N-e*Y-r*A)*$,t[10]=(x*P-S*b+g*M)*$,t[11]=(m*b-d*P-p*M)*$,t[12]=(o*X-a*z-l*A)*$,t[13]=(e*z-n*X+s*A)*$,t[14]=(S*R-x*I-_*M)*$,t[15]=(d*I-m*R+f*M)*$,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,d=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+n,d*l-s*a,0,c*l-s*o,d*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,d=a+a,m=o+o,f=r*c,p=r*d,x=r*m,S=a*d,_=a*m,g=o*m,M=l*c,R=l*d,b=l*m,I=n.x,P=n.y,y=n.z;return s[0]=(1-(S+g))*I,s[1]=(p+b)*I,s[2]=(x-R)*I,s[3]=0,s[4]=(p-b)*P,s[5]=(1-(f+g))*P,s[6]=(_+M)*P,s[7]=0,s[8]=(x+R)*y,s[9]=(_-M)*y,s[10]=(1-(f+S))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=rs.set(s[0],s[1],s[2]).length(),o=rs.set(s[4],s[5],s[6]).length(),l=rs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Rn.copy(this);let c=1/a,d=1/o,m=1/l;return Rn.elements[0]*=c,Rn.elements[1]*=c,Rn.elements[2]*=c,Rn.elements[4]*=d,Rn.elements[5]*=d,Rn.elements[6]*=d,Rn.elements[8]*=m,Rn.elements[9]*=m,Rn.elements[10]*=m,e.setFromRotationMatrix(Rn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=vn,l=!1){let c=this.elements,d=2*r/(e-t),m=2*r/(n-s),f=(e+t)/(e-t),p=(n+s)/(n-s),x,S;if(l)x=r/(a-r),S=a*r/(a-r);else if(o===vn)x=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===vs)x=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=m,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=vn,l=!1){let c=this.elements,d=2/(e-t),m=2/(n-s),f=-(e+t)/(e-t),p=-(n+s)/(n-s),x,S;if(l)x=1/(a-r),S=a/(a-r);else if(o===vn)x=-2/(a-r),S=-(a+r)/(a-r);else if(o===vs)x=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=m,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};wo.prototype.isMatrix4=!0;var ve=wo,rs=new W,Rn=new ve,Lp=new W(0,0,0),Dp=new W(1,1,1),pi=new W,ua=new W,ln=new W,nu=new ve,iu=new dn,ri=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],d=s[9],m=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-m,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-jt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,p),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return nu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return iu.setFromEuler(this),this.setFromQuaternion(iu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ri.DEFAULT_ORDER="XYZ";var Es=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Np=0,su=new W,as=new dn,Zn=new ve,da=new W,js=new W,Up=new W,Op=new dn,ru=new W(1,0,0),au=new W(0,1,0),ou=new W(0,0,1),lu={type:"added"},Fp={type:"removed"},os={type:"childadded",child:null},zl={type:"childremoved",child:null},ze=class i extends Pn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new W,e=new ri,n=new dn,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new $t}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Es,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.multiply(as),this}rotateOnWorldAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.premultiply(as),this}rotateX(t){return this.rotateOnAxis(ru,t)}rotateY(t){return this.rotateOnAxis(au,t)}rotateZ(t){return this.rotateOnAxis(ou,t)}translateOnAxis(t,e){return su.copy(t).applyQuaternion(this.quaternion),this.position.add(su.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ru,t)}translateY(t){return this.translateOnAxis(au,t)}translateZ(t){return this.translateOnAxis(ou,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?da.copy(t):da.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(js,da,this.up):Zn.lookAt(da,js,this.up),this.quaternion.setFromRotationMatrix(Zn),s&&(Zn.extractRotation(s.matrixWorld),as.setFromRotationMatrix(Zn),this.quaternion.premultiply(as.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Wt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(lu),os.child=t,this.dispatchEvent(os),os.child=null):Wt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Fp),zl.child=t,this.dispatchEvent(zl),zl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(lu),os.child=t,this.dispatchEvent(os),os.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,t,Up),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,Op,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let m=l[c];r(t.shapes,m)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),d=a(t.images),m=a(t.shapes),f=a(t.skeletons),p=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),m.length>0&&(n.shapes=m),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let d=o[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ze.DEFAULT_UP=new W(0,1,0);ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ni=class extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bp={type:"move"},Ts=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ni,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ni,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ni,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let S of t.hand.values()){let _=e.getJointPose(S,n),g=this._getHandJoint(c,S);_!==null&&(g.matrix.fromArray(_.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=_.radius),g.visible=_!==null}let d=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],f=d.position.distanceTo(m.position),p=.02,x=.005;c.inputState.pinching&&f>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Bp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ni;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},xd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},fa={h:0,s:0,l:0};function Gl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=se.workingColorSpace){if(t=$c(t,1),e=jt(e,0,1),n=jt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Gl(a,r,t+1/3),this.g=Gl(a,r,t),this.b=Gl(a,r,t-1/3)}return se.colorSpaceToWorking(this,s),this}setStyle(t,e=hn){function n(r){r!==void 0&&parseFloat(r)<1&&Vt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Vt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=hn){let n=xd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ii(t.r),this.g=ii(t.g),this.b=ii(t.b),this}copyLinearToSRGB(t){return this.r=xs(t.r),this.g=xs(t.g),this.b=xs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hn){return se.workingToColorSpace(We.copy(this),t),Math.round(jt(We.r*255,0,255))*65536+Math.round(jt(We.g*255,0,255))*256+Math.round(jt(We.b*255,0,255))}getHexString(t=hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.workingToColorSpace(We.copy(this),e);let n=We.r,s=We.g,r=We.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,d=(o+a)/2;if(o===a)l=0,c=0;else{let m=a-o;switch(c=d<=.5?m/(a+o):m/(2-a-o),a){case n:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-n)/m+2;break;case r:l=(n-s)/m+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=se.workingColorSpace){return se.workingToColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=hn){se.workingToColorSpace(We.copy(this),t);let e=We.r,n=We.g,s=We.b;return t!==hn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(mi),this.setHSL(mi.h+t,mi.s+e,mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(mi),t.getHSL(fa);let n=nr(mi.h,fa.h,e),s=nr(mi.s,fa.s,e),r=nr(mi.l,fa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},We=new Zt;Zt.NAMES=xd;var hr=class extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Cn=new W,Jn=new W,Vl=new W,Kn=new W,ls=new W,cs=new W,cu=new W,Hl=new W,Wl=new W,Xl=new W,$l=new be,ql=new be,Yl=new be,ei=class i{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Cn.subVectors(t,e),s.cross(Cn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Cn.subVectors(s,e),Jn.subVectors(n,e),Vl.subVectors(t,e);let a=Cn.dot(Cn),o=Cn.dot(Jn),l=Cn.dot(Vl),c=Jn.dot(Jn),d=Jn.dot(Vl),m=a*c-o*o;if(m===0)return r.set(0,0,0),null;let f=1/m,p=(c*l-o*d)*f,x=(a*d-o*l)*f;return r.set(1-p-x,x,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Kn.x),l.addScaledVector(a,Kn.y),l.addScaledVector(o,Kn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return $l.setScalar(0),ql.setScalar(0),Yl.setScalar(0),$l.fromBufferAttribute(t,e),ql.fromBufferAttribute(t,n),Yl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector($l,r.x),a.addScaledVector(ql,r.y),a.addScaledVector(Yl,r.z),a}static isFrontFacing(t,e,n,s){return Cn.subVectors(n,e),Jn.subVectors(t,e),Cn.cross(Jn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Cn.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),Cn.cross(Jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ls.subVectors(s,n),cs.subVectors(r,n),Hl.subVectors(t,n);let l=ls.dot(Hl),c=cs.dot(Hl);if(l<=0&&c<=0)return e.copy(n);Wl.subVectors(t,s);let d=ls.dot(Wl),m=cs.dot(Wl);if(d>=0&&m<=d)return e.copy(s);let f=l*m-d*c;if(f<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),e.copy(n).addScaledVector(ls,a);Xl.subVectors(t,r);let p=ls.dot(Xl),x=cs.dot(Xl);if(x>=0&&p<=x)return e.copy(r);let S=p*c-l*x;if(S<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(cs,o);let _=d*x-p*m;if(_<=0&&m-d>=0&&p-x>=0)return cu.subVectors(r,s),o=(m-d)/(m-d+(p-x)),e.copy(s).addScaledVector(cu,o);let g=1/(_+S+f);return a=S*g,o=f*g,e.copy(n).addScaledVector(ls,a).addScaledVector(cs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ln=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(In.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(In.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=In.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,In):In.fromBufferAttribute(r,a),In.applyMatrix4(t.matrixWorld),this.expandByPoint(In);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),pa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),pa.copy(n.boundingBox)),pa.applyMatrix4(t.matrixWorld),this.union(pa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,In),In.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Zs),ma.subVectors(this.max,Zs),hs.subVectors(t.a,Zs),us.subVectors(t.b,Zs),ds.subVectors(t.c,Zs),gi.subVectors(us,hs),_i.subVectors(ds,us),Ni.subVectors(hs,ds);let e=[0,-gi.z,gi.y,0,-_i.z,_i.y,0,-Ni.z,Ni.y,gi.z,0,-gi.x,_i.z,0,-_i.x,Ni.z,0,-Ni.x,-gi.y,gi.x,0,-_i.y,_i.x,0,-Ni.y,Ni.x,0];return!jl(e,hs,us,ds,ma)||(e=[1,0,0,0,1,0,0,0,1],!jl(e,hs,us,ds,ma))?!1:(ga.crossVectors(gi,_i),e=[ga.x,ga.y,ga.z],jl(e,hs,us,ds,ma))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,In).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(In).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Qn=[new W,new W,new W,new W,new W,new W,new W,new W],In=new W,pa=new Ln,hs=new W,us=new W,ds=new W,gi=new W,_i=new W,Ni=new W,Zs=new W,ma=new W,ga=new W,Ui=new W;function jl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ui.fromArray(i,r);let o=s.x*Math.abs(Ui.x)+s.y*Math.abs(Ui.y)+s.z*Math.abs(Ui.z),l=t.dot(Ui),c=e.dot(Ui),d=n.dot(Ui);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var Pe=new W,_a=new ft,kp=0,Mn=class extends Pn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ud,this.updateRanges=[],this.gpuType=Nn,this.version=0,this._normalizationScale=t!==void 0?Yc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)_a.fromBufferAttribute(this,e),_a.applyMatrix3(t),this.setXY(e,_a.x,_a.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):gd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):_d(t,this.array)}};var ur=class extends Mn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var dr=class extends Mn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Le=class extends Mn{constructor(t,e,n){super(new Float32Array(t),e,n)}},zp=new Ln,Js=new W,Zl=new W,ki=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):zp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Js.subVectors(t,this.center);let e=Js.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Js,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Zl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Js.copy(t.center).add(Zl)),this.expandByPoint(Js.copy(t.center).sub(Zl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Gp=0,yn=new ve,Jl=new ze,fs=new W,cn=new Ln,Ks=new Ln,Fe=new W,nn=class i extends Pn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(dp(t)?dr:ur)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return yn.makeRotationFromQuaternion(t),this.applyMatrix4(yn),this}rotateX(t){return yn.makeRotationX(t),this.applyMatrix4(yn),this}rotateY(t){return yn.makeRotationY(t),this.applyMatrix4(yn),this}rotateZ(t){return yn.makeRotationZ(t),this.applyMatrix4(yn),this}translate(t,e,n){return yn.makeTranslation(t,e,n),this.applyMatrix4(yn),this}scale(t,e,n){return yn.makeScale(t,e,n),this.applyMatrix4(yn),this}lookAt(t){return Jl.lookAt(t),Jl.updateMatrix(),this.applyMatrix4(Jl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fs).negate(),this.translate(fs.x,fs.y,fs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Le(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ln);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(cn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ks.setFromBufferAttribute(o),this.morphTargetsRelative?(Fe.addVectors(cn.min,Ks.min),cn.expandByPoint(Fe),Fe.addVectors(cn.max,Ks.max),cn.expandByPoint(Fe)):(cn.expandByPoint(Ks.min),cn.expandByPoint(Ks.max))}cn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Fe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Fe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Fe.fromBufferAttribute(o,c),l&&(fs.fromBufferAttribute(t,c),Fe.add(fs)),s=Math.max(s,n.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Mn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let X=0;X<n.count;X++)o[X]=new W,l[X]=new W;let d=new W,m=new W,f=new W,p=new ft,x=new ft,S=new ft,_=new W,g=new W;function M(X,N,z){c[X]=c[N]=c[z]=1,d.fromBufferAttribute(n,X),m.fromBufferAttribute(n,N),f.fromBufferAttribute(n,z),p.fromBufferAttribute(r,X),x.fromBufferAttribute(r,N),S.fromBufferAttribute(r,z),m.sub(d),f.sub(d),x.sub(p),S.sub(p);let Y=1/(x.x*S.y-S.x*x.y);isFinite(Y)&&(_.copy(m).multiplyScalar(S.y).addScaledVector(f,-x.y).multiplyScalar(Y),g.copy(f).multiplyScalar(x.x).addScaledVector(m,-S.x).multiplyScalar(Y),o[X].add(_),o[N].add(_),o[z].add(_),l[X].add(g),l[N].add(g),l[z].add(g))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let X=0,N=R.length;X<N;++X){let z=R[X],Y=z.start,Q=z.count;for(let L=Y,$=Y+Q;L<$;L+=3)M(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let b=new W,I=new W,P=new W,y=new W;function A(X){P.fromBufferAttribute(s,X),y.copy(P);let N=o[X];b.copy(N),b.sub(P.multiplyScalar(P.dot(N))).normalize(),I.crossVectors(y,N);let Y=I.dot(l[X])<0?-1:1;a.setXYZW(X,b.x,b.y,b.z,Y)}for(let X=0,N=n.count;X<N;++X)c[X]&&A(X);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Mn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new W,r=new W,a=new W,o=new W,l=new W,c=new W,d=new W,m=new W;if(t)for(let f=0,p=t.count;f<p;f+=3){let x=t.getX(f+0),S=t.getX(f+1),_=t.getX(f+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,S),a.fromBufferAttribute(e,_),d.subVectors(a,r),m.subVectors(s,r),d.cross(m),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,_),o.add(d),l.add(d),c.add(d),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(_,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),d.subVectors(a,r),m.subVectors(s,r),d.cross(m),n.setXYZ(f+0,d.x,d.y,d.z),n.setXYZ(f+1,d.x,d.y,d.z),n.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(o,l){let c=o.array,d=o.itemSize,m=o.normalized,f=new c.constructor(l.length*d),p=0,x=0;for(let S=0,_=l.length;S<_;S++){o.isInterleavedBufferAttribute?p=l[S]*o.data.stride+o.offset:p=l[S]*d;for(let g=0;g<d;g++)f[x++]=c[p++]}return new Mn(f,d,m)}if(this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let d=0,m=c.length;d<m;d++){let f=c[d],p=t(f,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let m=0,f=c.length;m<f;m++){let p=c[m];d.push(p.toJSON(t.data))}d.length>0&&(s[l]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(e))}let r=t.morphAttributes;for(let c in r){let d=[],m=r[c];for(let f=0,p=m.length;f<p;f++)d.push(m[f].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,d=a.length;c<d;c++){let m=a[c];this.addGroup(m.start,m.count,m.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Kl=new W,Vp=new W,Hp=new $t,un=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Kl.subVectors(n,e).cross(Vp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Kl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Hp.getNormalMatrix(t),s=this.coplanarPoint(Kl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Wp=0,ai=class extends Pn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=qi(),this.name="",this.type="Material",this.blending=Ns,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bc,this.blendDst=Ec,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ka,this.stencilZFail=ka,this.stencilZPass=ka,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Vt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new un().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ft().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ft().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ti=new W,Ql=new W,xa=new W,ya=new W,yi=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ti.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ti.copy(this.origin).addScaledVector(this.direction,e),ti.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ql.copy(t).add(e).multiplyScalar(.5),xa.copy(e).sub(t).normalize(),ya.copy(this.origin).sub(Ql);let r=t.distanceTo(e)*.5,a=-this.direction.dot(xa),o=ya.dot(this.direction),l=-ya.dot(xa),c=ya.lengthSq(),d=Math.abs(1-a*a),m,f,p,x;if(d>0)if(m=a*l-o,f=a*o-l,x=r*d,m>=0)if(f>=-x)if(f<=x){let S=1/d;m*=S,f*=S,p=m*(m+a*f+2*o)+f*(a*m+f+2*l)+c}else f=r,m=Math.max(0,-(a*f+o)),p=-m*m+f*(f+2*l)+c;else f=-r,m=Math.max(0,-(a*f+o)),p=-m*m+f*(f+2*l)+c;else f<=-x?(m=Math.max(0,-(-a*r+o)),f=m>0?-r:Math.min(Math.max(-r,-l),r),p=-m*m+f*(f+2*l)+c):f<=x?(m=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(m=Math.max(0,-(a*r+o)),f=m>0?r:Math.min(Math.max(-r,-l),r),p=-m*m+f*(f+2*l)+c);else f=a>0?-r:r,m=Math.max(0,-(a*f+o)),p=-m*m+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Ql).addScaledVector(xa,f),p}intersectSphere(t,e){if(t.radius<0)return null;ti.subVectors(t.center,this.origin);let n=ti.dot(this.direction),s=ti.dot(ti)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,d=1/this.direction.y,m=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),d>=0?(r=(t.min.y-f.y)*d,a=(t.max.y-f.y)*d):(r=(t.max.y-f.y)*d,a=(t.min.y-f.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(t.min.z-f.z)*m,l=(t.max.z-f.z)*m):(o=(t.max.z-f.z)*m,l=(t.min.z-f.z)*m),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ti)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,m=t.x-a.x,f=t.y-a.y,p=t.z-a.z,x=e.x-a.x,S=e.y-a.y,_=e.z-a.z,g=n.x-a.x,M=n.y-a.y,R=n.z-a.z,b=Math.abs(l),I=Math.abs(c),P=Math.abs(d),y,A,X,N,z,Y,Q,L,$,J,j,ut;if(b>=I&&b>=P?(X=l,Y=m,$=x,ut=g,l>=0?(y=c,A=d,N=f,z=p,Q=S,L=_,J=M,j=R):(y=d,A=c,N=p,z=f,Q=_,L=S,J=R,j=M)):I>=P?(X=c,Y=f,$=S,ut=M,c>=0?(y=d,A=l,N=p,z=m,Q=_,L=x,J=R,j=g):(y=l,A=d,N=m,z=p,Q=x,L=_,J=g,j=R)):(X=d,Y=p,$=_,ut=R,d>=0?(y=l,A=c,N=m,z=f,Q=x,L=S,J=g,j=M):(y=c,A=l,N=f,z=m,Q=S,L=x,J=M,j=g)),X===0)return null;let et=y/X,it=A/X,ct=1/X,Rt=N-et*Y,Ot=z-it*Y,st=Q-et*$,Mt=L-it*$,wt=J-et*ut,kt=j-it*ut,St=wt*Mt-kt*st,Ft=Rt*kt-Ot*wt,_e=st*Ot-Mt*Rt;if(s){if(St<0||Ft<0||_e<0)return null}else if((St<0||Ft<0||_e<0)&&(St>0||Ft>0||_e>0))return null;let Gt=St+Ft+_e;if(Gt===0)return null;let Ht=ct*(St*Y+Ft*$+_e*ut);return(Gt>0?Ht<0:Ht>0)?null:this.at(Ht/Gt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qa=class extends ai{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=Tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},hu=new ve,Oi=new yi,va=new ki,uu=new W,Ma=new W,Sa=new W,ba=new W,tc=new W,Ea=new W,du=new W,Ta=new W,Sn=class extends ze{constructor(t=new nn,e=new Qa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ea.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let d=o[l],m=r[l];d!==0&&(tc.fromBufferAttribute(m,t),a?Ea.addScaledVector(tc,d):Ea.addScaledVector(tc.sub(e),d))}e.add(Ea)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(r),Oi.copy(t.ray).recast(t.near),!(va.containsPoint(Oi.origin)===!1&&(Oi.intersectSphere(va,uu)===null||Oi.origin.distanceToSquared(uu)>(t.far-t.near)**2))&&(hu.copy(r).invert(),Oi.copy(t.ray).applyMatrix4(hu),!(n.boundingBox!==null&&Oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Oi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,m=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,S=f.length;x<S;x++){let _=f[x],g=a[_.materialIndex],M=Math.max(_.start,p.start),R=Math.min(o.count,Math.min(_.start+_.count,p.start+p.count));for(let b=M,I=R;b<I;b+=3){let P=o.getX(b),y=o.getX(b+1),A=o.getX(b+2);s=Aa(this,g,t,n,c,d,m,P,y,A),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),S=Math.min(o.count,p.start+p.count);for(let _=x,g=S;_<g;_+=3){let M=o.getX(_),R=o.getX(_+1),b=o.getX(_+2);s=Aa(this,a,t,n,c,d,m,M,R,b),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,S=f.length;x<S;x++){let _=f[x],g=a[_.materialIndex],M=Math.max(_.start,p.start),R=Math.min(l.count,Math.min(_.start+_.count,p.start+p.count));for(let b=M,I=R;b<I;b+=3){let P=b,y=b+1,A=b+2;s=Aa(this,g,t,n,c,d,m,P,y,A),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),S=Math.min(l.count,p.start+p.count);for(let _=x,g=S;_<g;_+=3){let M=_,R=_+1,b=_+2;s=Aa(this,a,t,n,c,d,m,M,R,b),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}}};function Xp(i,t,e,n,s,r,a,o){let l;if(t.side===Ke?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ri,o),l===null)return null;Ta.copy(o),Ta.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ta);return c<e.near||c>e.far?null:{distance:c,point:Ta.clone(),object:i}}function Aa(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Ma),i.getVertexPosition(l,Sa),i.getVertexPosition(c,ba);let d=Xp(i,t,e,n,Ma,Sa,ba,du);if(d){let m=new W;ei.getBarycoord(du,Ma,Sa,ba,m),s&&(d.uv=ei.getInterpolatedAttribute(s,o,l,c,m,new ft)),r&&(d.uv1=ei.getInterpolatedAttribute(r,o,l,c,m,new ft)),a&&(d.normal=ei.getInterpolatedAttribute(a,o,l,c,m,new W),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new W,materialIndex:0};ei.getNormal(Ma,Sa,ba,f.normal),d.face=f,d.barycoord=m}return d}var to=class extends en{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Be,d=Be,m,f){super(null,a,o,l,c,d,s,r,m,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fi=new ki,$p=new ft(.5,.5),wa=new W,vi=class{constructor(t=new un,e=new un,n=new un,s=new un,r=new un,a=new un){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=vn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],d=r[4],m=r[5],f=r[6],p=r[7],x=r[8],S=r[9],_=r[10],g=r[11],M=r[12],R=r[13],b=r[14],I=r[15];if(s[0].setComponents(c-a,p-d,g-x,I-M).normalize(),s[1].setComponents(c+a,p+d,g+x,I+M).normalize(),s[2].setComponents(c+o,p+m,g+S,I+R).normalize(),s[3].setComponents(c-o,p-m,g-S,I-R).normalize(),n)s[4].setComponents(l,f,_,b).normalize(),s[5].setComponents(c-l,p-f,g-_,I-b).normalize();else if(s[4].setComponents(c-l,p-f,g-_,I-b).normalize(),e===vn)s[5].setComponents(c+l,p+f,g+_,I+b).normalize();else if(e===vs)s[5].setComponents(l,f,_,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Fi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Fi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fi)}intersectsSprite(t){Fi.center.set(0,0,0);let e=$p.distanceTo(t.center);return Fi.radius=.7071067811865476+e,Fi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(wa.x=s.normal.x>0?t.max.x:t.min.x,wa.y=s.normal.y>0?t.max.y:t.min.y,wa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(wa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fu=new ve,eo=class i{constructor(){this.coordinateSystem=vn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];fu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new vi),n[s].setFromProjectionMatrix(fu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new vi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var zi=class extends ai{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},no=new W,io=new W,pu=new ve,Qs=new yi,Ra=new ki,ec=new W,mu=new W,so=class extends ze{constructor(t=new nn,e=new zi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)no.fromBufferAttribute(e,s-1),io.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=no.distanceTo(io);t.setAttribute("lineDistance",new Le(n,1))}else Vt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ra.copy(n.boundingSphere),Ra.applyMatrix4(s),Ra.radius+=r,t.ray.intersectsSphere(Ra)===!1)return;pu.copy(s).invert(),Qs.copy(t.ray).applyMatrix4(pu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,d=n.index,f=n.attributes.position;if(d!==null){let p=Math.max(0,a.start),x=Math.min(d.count,a.start+a.count);for(let S=p,_=x-1;S<_;S+=c){let g=d.getX(S),M=d.getX(S+1),R=Ca(this,t,Qs,l,g,M,S);R&&e.push(R)}if(this.isLineLoop){let S=d.getX(x-1),_=d.getX(p),g=Ca(this,t,Qs,l,S,_,x-1);g&&e.push(g)}}else{let p=Math.max(0,a.start),x=Math.min(f.count,a.start+a.count);for(let S=p,_=x-1;S<_;S+=c){let g=Ca(this,t,Qs,l,S,S+1,S);g&&e.push(g)}if(this.isLineLoop){let S=Ca(this,t,Qs,l,x-1,p,x-1);S&&e.push(S)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ca(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(no.fromBufferAttribute(o,s),io.fromBufferAttribute(o,r),e.distanceSqToSegment(no,io,ec,mu)>n)return;ec.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ec);if(!(c<t.near||c>t.far))return{distance:c,point:mu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var gu=new W,_u=new W,As=class extends so{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)gu.fromBufferAttribute(e,s),_u.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+gu.distanceTo(_u);t.setAttribute("lineDistance",new Le(n,1))}else Vt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var fr=class extends en{constructor(t=[],e=Xi,n,s,r,a,o,l,c,d){super(t,e,n,s,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var oi=class extends en{constructor(t,e,n=Dn,s,r,a,o=Be,l=Be,c,d=si,m=1){if(d!==si&&d!==ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:m};super(f,s,r,a,o,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new bs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},pr=class extends oi{constructor(t,e=Dn,n=Xi,s,r,a=Be,o=Be,l,c=si){let d={width:t,height:t,depth:1},m=[d,d,d,d,d,d];super(t,t,e,n,s,r,a,o,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},mr=class extends en{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Mi=class i extends nn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],d=[],m=[],f=0,p=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Le(c,3)),this.setAttribute("normal",new Le(d,3)),this.setAttribute("uv",new Le(m,2));function x(S,_,g,M,R,b,I,P,y,A,X){let N=b/y,z=I/A,Y=b/2,Q=I/2,L=P/2,$=y+1,J=A+1,j=0,ut=0,et=new W;for(let it=0;it<J;it++){let ct=it*z-Q;for(let Rt=0;Rt<$;Rt++){let Ot=Rt*N-Y;et[S]=Ot*M,et[_]=ct*R,et[g]=L,c.push(et.x,et.y,et.z),et[S]=0,et[_]=0,et[g]=P>0?1:-1,d.push(et.x,et.y,et.z),m.push(Rt/y),m.push(1-it/A),j+=1}}for(let it=0;it<A;it++)for(let ct=0;ct<y;ct++){let Rt=f+ct+$*it,Ot=f+ct+$*(it+1),st=f+(ct+1)+$*(it+1),Mt=f+(ct+1)+$*it;l.push(Rt,Ot,Mt),l.push(Ot,st,Mt),ut+=6}o.addGroup(p,ut,X),p+=ut,f+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ia=new W,Pa=new W,nc=new W,La=new ei,gr=class extends nn{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(_s*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],d=["a","b","c"],m=new Array(3),f=new Map,p=[];for(let x=0;x<l;x+=3){a?(c[0]=a.getX(x),c[1]=a.getX(x+1),c[2]=a.getX(x+2)):(c[0]=x,c[1]=x+1,c[2]=x+2);let{a:S,b:_,c:g}=La;if(S.fromBufferAttribute(o,c[0]),_.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),La.getNormal(nc),m[0]=`${Math.round(S.x*s)},${Math.round(S.y*s)},${Math.round(S.z*s)}`,m[1]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,m[2]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,!(m[0]===m[1]||m[1]===m[2]||m[2]===m[0]))for(let M=0;M<3;M++){let R=(M+1)%3,b=m[M],I=m[R],P=La[d[M]],y=La[d[R]],A=`${b}_${I}`,X=`${I}_${b}`,N=f.get(X);N?(nc.dot(N.normal)<=r&&(p.push(P.x,P.y,P.z),p.push(y.x,y.y,y.z)),f.set(X,null)):f.has(A)||f.set(A,{index0:c[M],index1:c[R],normal:nc.clone()})}}for(let x of f.values())if(x){let{index0:S,index1:_}=x;Ia.fromBufferAttribute(o,S),Pa.fromBufferAttribute(o,_),p.push(Ia.x,Ia.y,Ia.z),p.push(Pa.x,Pa.y,Pa.z)}this.setAttribute("position",new Le(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Vt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let d=n[s],f=n[s+1]-d,p=(a-d)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ft:new W);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new W,s=[],r=[],a=[],o=new W,l=new ve;for(let p=0;p<=t;p++){let x=p/t;s[p]=this.getTangentAt(x,new W)}r[0]=new W,a[0]=new W;let c=Number.MAX_VALUE,d=Math.abs(s[0].x),m=Math.abs(s[0].y),f=Math.abs(s[0].z);d<=c&&(c=d,n.set(1,0,0)),m<=c&&(c=m,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(jt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,x))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(jt(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],p*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ws=class extends pn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ft){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let d=Math.cos(this.aRotation),m=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*d-p*m+this.aX,c=f*m+p*d+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ro=class extends ws{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Zc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,d,m){let f=(a-r)/c-(o-r)/(c+d)+(o-a)/d,p=(o-a)/d-(l-a)/(d+m)+(l-o)/m;f*=d,p*=d,s(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var xu=new W,yu=new W,ic=new Zc,sc=new Zc,rc=new Zc,ao=class extends pn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new W){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,d;this.closed||o>0?c=s[(o-1)%r]:(yu.subVectors(s[0],s[1]).add(s[0]),c=yu);let m=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?d=s[(o+2)%r]:(xu.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=xu),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(m),p),S=Math.pow(m.distanceToSquared(f),p),_=Math.pow(f.distanceToSquared(d),p);S<1e-4&&(S=1),x<1e-4&&(x=S),_<1e-4&&(_=S),ic.initNonuniformCatmullRom(c.x,m.x,f.x,d.x,x,S,_),sc.initNonuniformCatmullRom(c.y,m.y,f.y,d.y,x,S,_),rc.initNonuniformCatmullRom(c.z,m.z,f.z,d.z,x,S,_)}else this.curveType==="catmullrom"&&(ic.initCatmullRom(c.x,m.x,f.x,d.x,this.tension),sc.initCatmullRom(c.y,m.y,f.y,d.y,this.tension),rc.initCatmullRom(c.z,m.z,f.z,d.z,this.tension));return n.set(ic.calc(l),sc.calc(l),rc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function vu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function qp(i,t){let e=1-i;return e*e*t}function Yp(i,t){return 2*(1-i)*i*t}function jp(i,t){return i*i*t}function ir(i,t,e,n){return qp(i,t)+Yp(i,e)+jp(i,n)}function Zp(i,t){let e=1-i;return e*e*e*t}function Jp(i,t){let e=1-i;return 3*e*e*i*t}function Kp(i,t){return 3*(1-i)*i*i*t}function Qp(i,t){return i*i*i*t}function sr(i,t,e,n,s){return Zp(i,t)+Jp(i,e)+Kp(i,n)+Qp(i,s)}var _r=class extends pn{constructor(t=new ft,e=new ft,n=new ft,s=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ft){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(sr(t,s.x,r.x,a.x,o.x),sr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},oo=class extends pn{constructor(t=new W,e=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(sr(t,s.x,r.x,a.x,o.x),sr(t,s.y,r.y,a.y,o.y),sr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xr=class extends pn{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lo=class extends pn{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yr=class extends pn{constructor(t=new ft,e=new ft,n=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ft){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ir(t,s.x,r.x,a.x),ir(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},co=class extends pn{constructor(t=new W,e=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ir(t,s.x,r.x,a.x),ir(t,s.y,r.y,a.y),ir(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vr=class extends pn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],d=s[a>s.length-2?s.length-1:a+1],m=s[a>s.length-3?s.length-1:a+2];return n.set(vu(o,l.x,c.x,d.x,m.x),vu(o,l.y,c.y,d.y,m.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ft().fromArray(s))}return this}},uc=Object.freeze({__proto__:null,ArcCurve:ro,CatmullRomCurve3:ao,CubicBezierCurve:_r,CubicBezierCurve3:oo,EllipseCurve:ws,LineCurve:xr,LineCurve3:lo,QuadraticBezierCurve:yr,QuadraticBezierCurve3:co,SplineCurve:vr}),ho=class extends pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new uc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let d=l[c];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new uc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Si=class extends ho{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new xr(this.currentPoint.clone(),new ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new yr(this.currentPoint.clone(),new ft(t,e),new ft(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new _r(this.currentPoint.clone(),new ft(t,e),new ft(n,s),new ft(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new vr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+c,e+d,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new ws(t,e,n,s,r,a,o,l);if(this.curves.length>0){let m=c.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(c);let d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Gi=class extends Si{constructor(t){super(t),this.uuid=qi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Si().fromJSON(s))}return this}};function tm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=yd(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=rm(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let d=o,m=l;for(let f=e;f<s;f+=e){let p=i[f],x=i[f+1];p<o&&(o=p),x<l&&(l=x),p>d&&(d=p),x>m&&(m=x)}c=Math.max(d-o,m-l),c=c!==0?32767/c:0}return Mr(r,a,e,o,l,c,0),a}function yd(i,t,e,n,s){let r;if(s===gm(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Mu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Mu(a/n|0,i[a],i[a+1],r);return r&&Rs(r,r.next)&&(br(r),r=r.next),r}function Vi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Rs(e,e.next)||we(e.prev,e,e.next)===0)){if(br(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Mr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&hm(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?nm(i,n,s,r):em(i)){t.push(l.i,i.i,c.i),br(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=im(Vi(i),t),Mr(i,t,e,n,s,r,2)):a===2&&sm(i,t,e,n,s,r):Mr(Vi(i),t,e,n,s,r,1);break}}}function em(i){let t=i.prev,e=i,n=i.next;if(we(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,d=Math.min(s,r,a),m=Math.min(o,l,c),f=Math.max(s,r,a),p=Math.max(o,l,c),x=n.next;for(;x!==t;){if(x.x>=d&&x.x<=f&&x.y>=m&&x.y<=p&&tr(s,o,r,l,a,c,x.x,x.y)&&we(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function nm(i,t,e,n){let s=i.prev,r=i,a=i.next;if(we(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,d=s.y,m=r.y,f=a.y,p=Math.min(o,l,c),x=Math.min(d,m,f),S=Math.max(o,l,c),_=Math.max(d,m,f),g=dc(p,x,t,e,n),M=dc(S,_,t,e,n),R=i.prevZ,b=i.nextZ;for(;R&&R.z>=g&&b&&b.z<=M;){if(R.x>=p&&R.x<=S&&R.y>=x&&R.y<=_&&R!==s&&R!==a&&tr(o,d,l,m,c,f,R.x,R.y)&&we(R.prev,R,R.next)>=0||(R=R.prevZ,b.x>=p&&b.x<=S&&b.y>=x&&b.y<=_&&b!==s&&b!==a&&tr(o,d,l,m,c,f,b.x,b.y)&&we(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;R&&R.z>=g;){if(R.x>=p&&R.x<=S&&R.y>=x&&R.y<=_&&R!==s&&R!==a&&tr(o,d,l,m,c,f,R.x,R.y)&&we(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;b&&b.z<=M;){if(b.x>=p&&b.x<=S&&b.y>=x&&b.y<=_&&b!==s&&b!==a&&tr(o,d,l,m,c,f,b.x,b.y)&&we(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function im(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Rs(n,s)&&Md(n,e,e.next,s)&&Sr(n,s)&&Sr(s,n)&&(t.push(n.i,e.i,s.i),br(e),br(e.next),e=i=s),e=e.next}while(e!==i);return Vi(e)}function sm(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&fm(a,o)){let l=Sd(a,o);a=Vi(a,a.next),l=Vi(l,l.next),Mr(a,t,e,n,s,r,0),Mr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function rm(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=yd(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(dm(c))}s.sort(am);for(let r=0;r<s.length;r++)e=om(s[r],e);return e}function am(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function om(i,t){let e=lm(i,t);if(!e)return t;let n=Sd(e,i);return Vi(n,n.next),Vi(e,e.next)}function lm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Rs(i,e))return e;do{if(Rs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let m=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(m<=n&&m>r&&(r=m,a=e.x<e.next.x?e:e.next,m===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,d=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&vd(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let m=Math.abs(s-e.y)/(n-e.x);Sr(e,i)&&(m<d||m===d&&(e.x>a.x||e.x===a.x&&cm(a,e)))&&(a=e,d=m)}e=e.next}while(e!==o);return a}function cm(i,t){return we(i.prev,i,t.prev)<0&&we(t.next,i,i.next)<0}function hm(i,t,e,n){let s=i;do s.z===0&&(s.z=dc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,um(s)}function um(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function dc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function dm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function vd(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function tr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&vd(i,t,e,n,s,r,a,o)}function fm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!pm(i,t)&&(Sr(i,t)&&Sr(t,i)&&mm(i,t)&&(we(i.prev,i,t.prev)||we(i,t.prev,t))||Rs(i,t)&&we(i.prev,i,i.next)>0&&we(t.prev,t,t.next)>0)}function we(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Rs(i,t){return i.x===t.x&&i.y===t.y}function Md(i,t,e,n){let s=Na(we(i,t,e)),r=Na(we(i,t,n)),a=Na(we(e,n,i)),o=Na(we(e,n,t));return!!(s!==r&&a!==o||s===0&&Da(i,e,t)||r===0&&Da(i,n,t)||a===0&&Da(e,i,n)||o===0&&Da(e,t,n))}function Da(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Na(i){return i>0?1:i<0?-1:0}function pm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Md(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Sr(i,t){return we(i.prev,i,i.next)<0?we(i,t,i.next)>=0&&we(i,i.prev,t)>=0:we(i,t,i.prev)<0||we(i,i.next,t)<0}function mm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Sd(i,t){let e=fc(i.i,i.x,i.y),n=fc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Mu(i,t,e,n){let s=fc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function br(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function fc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function gm(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var pc=class{static triangulate(t,e,n=2){return tm(t,e,n)}},Bi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Su(t),bu(n,t);let a=t.length;e.forEach(Su);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,bu(n,e[l]);let o=pc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Su(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function bu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Cs=class i extends nn{constructor(t=new Gi([new ft(.5,.5),new ft(-.5,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Le(s,3)),this.setAttribute("uv",new Le(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,m=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:p-.1,S=e.bevelOffset!==void 0?e.bevelOffset:0,_=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:_m,R,b=!1,I,P,y,A;if(g){R=g.getSpacedPoints(d),b=!0,f=!1;let at=g.isCatmullRomCurve3?g.closed:!1;I=g.computeFrenetFrames(d,at),P=new W,y=new W,A=new W}f||(_=0,p=0,x=0,S=0);let X=o.extractPoints(c),N=X.shape,z=X.holes;if(!Bi.isClockWise(N)){N=N.reverse();for(let at=0,mt=z.length;at<mt;at++){let gt=z[at];Bi.isClockWise(gt)&&(z[at]=gt.reverse())}}function Q(at){let gt=10000000000000001e-36,At=at[0];for(let _t=1;_t<=at.length;_t++){let Xt=_t%at.length,Dt=at[Xt],Qt=Dt.x-At.x,te=Dt.y-At.y,le=Qt*Qt+te*te,H=Math.max(Math.abs(Dt.x),Math.abs(Dt.y),Math.abs(At.x),Math.abs(At.y)),he=gt*H*H;if(le<=he){at.splice(Xt,1),_t--;continue}At=Dt}}Q(N),z.forEach(Q);let L=z.length,$=N;for(let at=0;at<L;at++){let mt=z[at];N=N.concat(mt)}function J(at,mt,gt){return mt||Wt("ExtrudeGeometry: vec does not exist"),at.clone().addScaledVector(mt,gt)}let j=N.length;function ut(at,mt,gt){let At,_t,Xt,Dt=at.x-mt.x,Qt=at.y-mt.y,te=gt.x-at.x,le=gt.y-at.y,H=Dt*Dt+Qt*Qt,he=Dt*le-Qt*te;if(Math.abs(he)>Number.EPSILON){let ee=Math.sqrt(H),xe=Math.sqrt(te*te+le*le),xt=mt.x-Qt/ee,Te=mt.y+Dt/ee,zt=gt.x-le/xe,B=gt.y+te/xe,u=((zt-xt)*le-(B-Te)*te)/(Dt*le-Qt*te);At=xt+Dt*u-at.x,_t=Te+Qt*u-at.y;let h=At*At+_t*_t;if(h<=2)return new ft(At,_t);Xt=Math.sqrt(h/2)}else{let ee=!1;Dt>Number.EPSILON?te>Number.EPSILON&&(ee=!0):Dt<-Number.EPSILON?te<-Number.EPSILON&&(ee=!0):Math.sign(Qt)===Math.sign(le)&&(ee=!0),ee?(At=-Qt,_t=Dt,Xt=Math.sqrt(H)):(At=Dt,_t=Qt,Xt=Math.sqrt(H/2))}return new ft(At/Xt,_t/Xt)}let et=[];for(let at=0,mt=$.length,gt=mt-1,At=at+1;at<mt;at++,gt++,At++)gt===mt&&(gt=0),At===mt&&(At=0),et[at]=ut($[at],$[gt],$[At]);let it=[],ct,Rt=et.concat();for(let at=0,mt=L;at<mt;at++){let gt=z[at];ct=[];for(let At=0,_t=gt.length,Xt=_t-1,Dt=At+1;At<_t;At++,Xt++,Dt++)Xt===_t&&(Xt=0),Dt===_t&&(Dt=0),ct[At]=ut(gt[At],gt[Xt],gt[Dt]);it.push(ct),Rt=Rt.concat(ct)}let Ot;if(_===0)Ot=Bi.triangulateShape($,z);else{let at=[],mt=[];for(let gt=0;gt<_;gt++){let At=gt/_,_t=p*Math.cos(At*Math.PI/2),Xt=x*Math.sin(At*Math.PI/2)+S;for(let Dt=0,Qt=$.length;Dt<Qt;Dt++){let te=J($[Dt],et[Dt],Xt);Ft(te.x,te.y,-_t),At===0&&at.push(te)}for(let Dt=0,Qt=L;Dt<Qt;Dt++){let te=z[Dt];ct=it[Dt];let le=[];for(let H=0,he=te.length;H<he;H++){let ee=J(te[H],ct[H],Xt);Ft(ee.x,ee.y,-_t),At===0&&le.push(ee)}At===0&&mt.push(le)}}Ot=Bi.triangulateShape(at,mt)}let st=Ot.length,Mt=x+S;for(let at=0;at<j;at++){let mt=f?J(N[at],Rt[at],Mt):N[at];b?(y.copy(I.normals[0]).multiplyScalar(mt.x),P.copy(I.binormals[0]).multiplyScalar(mt.y),A.copy(R[0]).add(y).add(P),Ft(A.x,A.y,A.z)):Ft(mt.x,mt.y,0)}for(let at=1;at<=d;at++)for(let mt=0;mt<j;mt++){let gt=f?J(N[mt],Rt[mt],Mt):N[mt];b?(y.copy(I.normals[at]).multiplyScalar(gt.x),P.copy(I.binormals[at]).multiplyScalar(gt.y),A.copy(R[at]).add(y).add(P),Ft(A.x,A.y,A.z)):Ft(gt.x,gt.y,m/d*at)}for(let at=_-1;at>=0;at--){let mt=at/_,gt=p*Math.cos(mt*Math.PI/2),At=x*Math.sin(mt*Math.PI/2)+S;for(let _t=0,Xt=$.length;_t<Xt;_t++){let Dt=J($[_t],et[_t],At);Ft(Dt.x,Dt.y,m+gt)}for(let _t=0,Xt=z.length;_t<Xt;_t++){let Dt=z[_t];ct=it[_t];for(let Qt=0,te=Dt.length;Qt<te;Qt++){let le=J(Dt[Qt],ct[Qt],At);b?Ft(le.x,le.y+R[d-1].y,R[d-1].x+gt):Ft(le.x,le.y,m+gt)}}}wt(),kt();function wt(){let at=s.length/3;if(f){let mt=0,gt=j*mt;for(let At=0;At<st;At++){let _t=Ot[At];_e(_t[2]+gt,_t[1]+gt,_t[0]+gt)}mt=d+_*2,gt=j*mt;for(let At=0;At<st;At++){let _t=Ot[At];_e(_t[0]+gt,_t[1]+gt,_t[2]+gt)}}else{for(let mt=0;mt<st;mt++){let gt=Ot[mt];_e(gt[2],gt[1],gt[0])}for(let mt=0;mt<st;mt++){let gt=Ot[mt];_e(gt[0]+j*d,gt[1]+j*d,gt[2]+j*d)}}n.addGroup(at,s.length/3-at,0)}function kt(){let at=s.length/3,mt=0;St($,mt),mt+=$.length;for(let gt=0,At=z.length;gt<At;gt++){let _t=z[gt];St(_t,mt),mt+=_t.length}n.addGroup(at,s.length/3-at,1)}function St(at,mt){let gt=at.length;for(;--gt>=0;){let At=gt,_t=gt-1;_t<0&&(_t=at.length-1);for(let Xt=0,Dt=d+_*2;Xt<Dt;Xt++){let Qt=j*Xt,te=j*(Xt+1),le=mt+At+Qt,H=mt+_t+Qt,he=mt+_t+te,ee=mt+At+te;Gt(le,H,he,ee)}}}function Ft(at,mt,gt){l.push(at),l.push(mt),l.push(gt)}function _e(at,mt,gt){Ht(at),Ht(mt),Ht(gt);let At=s.length/3,_t=M.generateTopUV(n,s,At-3,At-2,At-1);Kt(_t[0]),Kt(_t[1]),Kt(_t[2])}function Gt(at,mt,gt,At){Ht(at),Ht(mt),Ht(At),Ht(mt),Ht(gt),Ht(At);let _t=s.length/3,Xt=M.generateSideWallUV(n,s,_t-6,_t-3,_t-2,_t-1);Kt(Xt[0]),Kt(Xt[1]),Kt(Xt[3]),Kt(Xt[1]),Kt(Xt[2]),Kt(Xt[3])}function Ht(at){s.push(l[at*3+0]),s.push(l[at*3+1]),s.push(l[at*3+2])}function Kt(at){r.push(at.x),r.push(at.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return xm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new uc[s.type]().fromJSON(s)),new i(n,t.options)}},_m={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],d=t[s*3+1];return[new ft(r,a),new ft(o,l),new ft(c,d)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],d=t[n*3+1],m=t[n*3+2],f=t[s*3],p=t[s*3+1],x=t[s*3+2],S=t[r*3],_=t[r*3+1],g=t[r*3+2];return Math.abs(o-d)<Math.abs(a-c)?[new ft(a,1-l),new ft(c,1-m),new ft(f,1-x),new ft(S,1-g)]:[new ft(o,1-l),new ft(d,1-m),new ft(p,1-x),new ft(_,1-g)]}};function xm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Er=class i extends nn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,d=l+1,m=t/o,f=e/l,p=[],x=[],S=[],_=[];for(let g=0;g<d;g++){let M=g*f-a;for(let R=0;R<c;R++){let b=R*m-r;x.push(b,-M,0),S.push(0,0,1),_.push(R/o),_.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<o;M++){let R=M+c*g,b=M+c*(g+1),I=M+1+c*(g+1),P=M+1+c*g;p.push(R,b,P),p.push(b,I,P)}this.setIndex(p),this.setAttribute("position",new Le(x,3)),this.setAttribute("normal",new Le(S,3)),this.setAttribute("uv",new Le(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function Yi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Eu(s))s.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Eu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Xe(i){let t={};for(let e=0;e<i.length;e++){let n=Yi(i[e]);for(let s in n)t[s]=n[s]}return t}function Eu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ym(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Jc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var bd={clone:Yi,merge:Xe},vm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vn=class extends ai{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vm,this.fragmentShader=Mm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Yi(t.uniforms),this.uniformsGroups=ym(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Zt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ft().fromArray(s.value);break;case"v3":this.uniforms[n].value=new W().fromArray(s.value);break;case"v4":this.uniforms[n].value=new be().fromArray(s.value);break;case"m3":this.uniforms[n].value=new $t().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ve().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},uo=class extends Vn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Tr=class extends ai{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fl,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var fo=class extends ai{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=id,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},po=class extends ai{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ps(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ua(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var bi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},mo=class extends bi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lc,endingEnd:lc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case cc:r=t,o=2*e-n;break;case hc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case cc:a=t,l=2*n-e;break;case hc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,d=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=this._offsetPrev,m=this._offsetNext,f=this._weightPrev,p=this._weightNext,x=(n-e)/(s-e),S=x*x,_=S*x,g=-f*_+2*f*S-f*x,M=(1+f)*_+(-1.5-2*f)*S+(-.5+f)*x+1,R=(-1-p)*_+(1.5+p)*S+.5*x,b=p*_-p*S;for(let I=0;I!==o;++I)r[I]=g*a[d+I]+M*a[c+I]+R*a[l+I]+b*a[m+I];return r}},go=class extends bi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=(n-e)/(s-e),m=1-d;for(let f=0;f!==o;++f)r[f]=a[c+f]*m+a[l+f]*d;return r}},_o=class extends bi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},xo=class extends bi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=this.inTangents,m=this.outTangents;if(!d||!m){let x=(n-e)/(s-e),S=1-x;for(let _=0;_!==o;++_)r[_]=a[c+_]*S+a[l+_]*x;return r}let f=o*2,p=t-1;for(let x=0;x!==o;++x){let S=a[c+x],_=a[l+x],g=p*f+x*2,M=m[g],R=m[g+1],b=t*f+x*2,I=d[b],P=d[b+1],y=bm(n,e,M,I,s);r[x]=Ed(y,S,R,P,_)}return r}};function Ed(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Sm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function bm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Ed(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Sm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var mn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ps(e,this.TimeBufferType),this.values=ps(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ps(t.times,Array),values:ps(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ua(t.settings)&&(n.settings={inTangents:ps(t.settings.inTangents,Array),outTangents:ps(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new _o(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new go(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new mo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new xo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case rr:e=this.InterpolantFactoryMethodDiscrete;break;case ja:e=this.InterpolantFactoryMethodLinear;break;case Ba:e=this.InterpolantFactoryMethodSmooth;break;case oc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Vt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rr;case this.InterpolantFactoryMethodLinear:return ja;case this.InterpolantFactoryMethodSmooth:return Ba;case this.InterpolantFactoryMethodBezier:return oc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ua(this.settings)&&(Tu(this.settings.inTangents,t),Tu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ua(this.settings)&&(Au(this.settings.inTangents,t),Au(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Wt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Wt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Wt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Wt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&fp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Wt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ba,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],d=t[o+1];if(c!==d&&(o!==1||c!==t[0]))if(s)l=!0;else{let m=o*n,f=m-n,p=m+n;for(let x=0;x!==n;++x){let S=e[m+x];if(S!==e[f+x]||S!==e[p+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let m=o*n,f=a*n;for(let p=0;p!==n;++p)e[f+p]=e[m+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ua(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Tu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Au(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}mn.prototype.ValueTypeName="";mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=ja;var Ei=class extends mn{constructor(t,e,n){super(t,e,n)}};Ei.prototype.ValueTypeName="bool";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=rr;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var yo=class extends mn{constructor(t,e,n,s){super(t,e,n,s)}};yo.prototype.ValueTypeName="color";var vo=class extends mn{constructor(t,e,n,s){super(t,e,n,s)}};vo.prototype.ValueTypeName="number";var Mo=class extends bi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let d=c+o;c!==d;c+=4)dn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ar=class extends mn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Mo(this.times,this.values,this.getValueSize(),t)}};Ar.prototype.ValueTypeName="quaternion";Ar.prototype.InterpolantFactoryMethodSmooth=void 0;var Ti=class extends mn{constructor(t,e,n){super(t,e,n)}};Ti.prototype.ValueTypeName="string";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=rr;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var So=class extends mn{constructor(t,e,n,s){super(t,e,n,s)}};So.prototype.ValueTypeName="vector";var bo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,m){return c.push(d,m),this},this.removeHandler=function(d){let m=c.indexOf(d);return m!==-1&&c.splice(m,2),this},this.getHandler=function(d){for(let m=0,f=c.length;m<f;m+=2){let p=c[m],x=c[m+1];if(p.global&&(p.lastIndex=0),p.test(d))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Td=new bo,Eo=class{constructor(t){this.manager=t!==void 0?t:Td,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Eo.DEFAULT_MATERIAL_NAME="__DEFAULT";var wr=class extends ze{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Rr=class extends wr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ac=new ve,wu=new W,Ru=new W,To=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.mapType=sn,this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vi,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;wu.setFromMatrixPosition(t.matrixWorld),e.position.copy(wu),Ru.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ru),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){ac.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(ac,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===vs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(ac)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Oa=new W,Fa=new dn,zn=new W,Cr=class extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Oa,Fa,zn),zn.x===1&&zn.y===1&&zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oa,Fa,zn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Oa,Fa,zn),zn.x===1&&zn.y===1&&zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oa,Fa,zn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},xi=new W,Cu=new ft,Iu=new ft,Ze=class extends Cr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ss*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(_s*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ss*2*Math.atan(Math.tan(_s*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xi.x,xi.y).multiplyScalar(-t/xi.z),xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xi.x,xi.y).multiplyScalar(-t/xi.z)}getViewSize(t,e){return this.getViewBounds(t,Cu,Iu),e.subVectors(Iu,Cu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(_s*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ir=class extends Cr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},mc=class extends To{constructor(){super(new Ir(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Is=class extends wr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new mc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ms=-90,gs=1,Ps=class extends ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ze(ms,gs,t,e);s.layers=this.layers,this.add(s);let r=new Ze(ms,gs,t,e);r.layers=this.layers,this.add(r);let a=new Ze(ms,gs,t,e);a.layers=this.layers,this.add(a);let o=new Ze(ms,gs,t,e);o.layers=this.layers,this.add(o);let l=new Ze(ms,gs,t,e);l.layers=this.layers,this.add(l);let c=new Ze(ms,gs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===vs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,d]=this.children,m=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let _=!1;t.isWebGLRenderer===!0?_=t.state.buffers.depth.getReversed():_=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=S,t.setRenderTarget(n,5,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(m,f,p),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Ao=class extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Kc="\\[\\]\\.:\\/",Em=new RegExp("["+Kc+"]","g"),Qc="[^"+Kc+"]",Tm="[^"+Kc.replace("\\.","")+"]",Am=/((?:WC+[\/:])*)/.source.replace("WC",Qc),wm=/(WCOD+)?/.source.replace("WCOD",Tm),Rm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qc),Cm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qc),Im=new RegExp("^"+Am+wm+Rm+Cm+"$"),Pm=["material","materials","bones","map"],gc=class{constructor(t,e,n){let s=n||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Se=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Em,"")}static parseTrackName(t){let e=Im.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Pm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Wt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Wt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===c){c=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Wt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Wt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Wt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Wt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=gc;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Mv=new Float32Array(1);var Pu=new ve,Pr=class{constructor(t,e,n=0,s=1/0){this.ray=new yi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Es,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Wt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Pu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pu),this}intersectObject(t,e=!0,n=[]){return _c(t,this,n,e),n.sort(Lu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)_c(t[s],this,n,e);return n.sort(Lu),n}};function Lu(i,t){return i.distance-t.distance}function _c(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)_c(r[a],t,e,!0)}}var Ls=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=jt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(jt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var rh=class rh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};rh.prototype.isMatrix2=!0;var xc=rh;var Lr=class extends As{constructor(t=10,e=10,n=4473924,s=8947848){n=new Zt(n),s=new Zt(s);let r=e/2,a=t/e,o=t/2,l=[],c=[];for(let f=0,p=0,x=-o;f<=e;f++,x+=a){l.push(-o,0,x,o,0,x),l.push(x,0,-o,x,0,o);let S=f===r?n:s;S.toArray(c,p),p+=3,S.toArray(c,p),p+=3,S.toArray(c,p),p+=3,S.toArray(c,p),p+=3}let d=new nn;d.setAttribute("position",new Le(l,3)),d.setAttribute("color",new Le(c,3));let m=new zi({vertexColors:!0,toneMapped:!1});super(d,m),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var Dr=class extends Pn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function th(i,t,e,n){let s=Lm(n);switch(e){case Bc:return i*t;case zc:return i*t/s.components*s.byteLength;case No:return i*t/s.components*s.byteLength;case Ci:return i*t*2/s.components*s.byteLength;case Uo:return i*t*2/s.components*s.byteLength;case kc:return i*t*3/s.components*s.byteLength;case On:return i*t*4/s.components*s.byteLength;case Oo:return i*t*4/s.components*s.byteLength;case Or:case Fr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Br:case kr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Bo:case zo:return Math.max(i,16)*Math.max(t,8)/4;case Fo:case ko:return Math.max(i,8)*Math.max(t,8)/2;case Go:case Vo:case Wo:case Xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ho:case zr:case $o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case jo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Zo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Jo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ko:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Qo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case tl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case el:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case nl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case il:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case sl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case rl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case al:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ol:case ll:case cl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case hl:case ul:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Gr:case dl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Lm(i){switch(i){case sn:case Nc:return{byteLength:1,components:1};case Os:case Uc:case Un:return{byteLength:2,components:1};case Lo:case Do:return{byteLength:2,components:4};case Dn:case Po:case Nn:return{byteLength:4,components:1};case Oc:case Fc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function qd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Nm(i){let t=new WeakMap;function e(o,l){let c=o.array,d=o.usage,m=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,d),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:m}}function n(o,l,c){let d=l.array,m=l.updateRanges;if(i.bindBuffer(c,o),m.length===0)i.bufferSubData(c,0,d);else{m.sort((p,x)=>p.start-x.start);let f=0;for(let p=1;p<m.length;p++){let x=m[f],S=m[p];S.start<=x.start+x.count+1?x.count=Math.max(x.count,S.start+S.count-x.start):(++f,m[f]=S)}m.length=f+1;for(let p=0,x=m.length;p<x;p++){let S=m[p];i.bufferSubData(c,S.start*d.BYTES_PER_ELEMENT,d,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=t.get(o);(!d||d.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Um=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Om=`#ifdef USE_ALPHAHASH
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
#endif`,Fm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,km=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gm=`#ifdef USE_AOMAP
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
#endif`,Vm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hm=`#ifdef USE_BATCHING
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
#endif`,Wm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$m=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ym=`#ifdef USE_IRIDESCENCE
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
#endif`,jm=`#ifdef USE_BUMPMAP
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
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,sg=`#define PI 3.141592653589793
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
} // validated`,rg=`vec3 transformedNormal = objectNormal;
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
#endif`,ag=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,og=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ug=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dg=`#ifdef USE_ENVMAP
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
#endif`,fg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,pg=`#ifdef USE_ENVMAP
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
#endif`,mg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gg=`#ifdef USE_ENVMAP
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
#endif`,_g=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mg=`#ifdef USE_GRADIENTMAP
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
}`,Sg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ag=`#ifdef USE_ENVMAP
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
#endif`,wg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pg=`PhysicalMaterial material;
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
#endif`,Lg=`uniform sampler2D dfgLUT;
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
}`,Dg=`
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
#endif`,Ng=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ug=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Og=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Fg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wg=`#if defined( USE_POINTS_UV )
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
#endif`,Xg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$g=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yg=`#if defined( USE_MORPHCOLORS )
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
#endif`,jg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zg=`#ifdef USE_MORPHTARGETS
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
#endif`,Jg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,t0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,i0=`#ifdef USE_NORMALMAP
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
#endif`,s0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,r0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,a0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,o0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,l0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,c0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,h0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,u0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,d0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,f0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,p0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,m0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,g0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,y0=`float getShadowMask() {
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
}`,v0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,M0=`#ifdef USE_SKINNING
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
#endif`,S0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,b0=`#ifdef USE_SKINNING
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
#endif`,E0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,T0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,A0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,w0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,R0=`#ifdef USE_TRANSMISSION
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
#endif`,C0=`#ifdef USE_TRANSMISSION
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
#endif`,I0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,N0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,U0=`uniform sampler2D t2D;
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
}`,O0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F0=`uniform float backgroundBlurriness;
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
}`,B0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z0=`#include <common>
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
}`,G0=`#if DEPTH_PACKING == 3200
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
}`,V0=`#define DISTANCE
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
}`,H0=`#define DISTANCE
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
}`,W0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,X0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$0=`uniform float scale;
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
}`,q0=`uniform vec3 diffuse;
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
}`,Y0=`#include <common>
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
}`,j0=`uniform vec3 diffuse;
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
}`,Z0=`#define LAMBERT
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
}`,J0=`#define LAMBERT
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
}`,K0=`#define MATCAP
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
}`,Q0=`#define MATCAP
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
}`,t_=`#define NORMAL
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
}`,e_=`#define NORMAL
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
}`,n_=`#define PHONG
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
}`,i_=`#define PHONG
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
}`,s_=`#define STANDARD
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
}`,r_=`#define STANDARD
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
}`,a_=`#define TOON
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
}`,o_=`#define TOON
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
}`,l_=`uniform float size;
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
}`,c_=`uniform vec3 diffuse;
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
}`,h_=`#include <common>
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
}`,u_=`uniform vec3 color;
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
}`,d_=`uniform float rotation;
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
}`,f_=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:Um,alphahash_pars_fragment:Om,alphamap_fragment:Fm,alphamap_pars_fragment:Bm,alphatest_fragment:km,alphatest_pars_fragment:zm,aomap_fragment:Gm,aomap_pars_fragment:Vm,batching_pars_vertex:Hm,batching_vertex:Wm,begin_vertex:Xm,beginnormal_vertex:$m,bsdfs:qm,iridescence_fragment:Ym,bumpmap_pars_fragment:jm,clipping_planes_fragment:Zm,clipping_planes_pars_fragment:Jm,clipping_planes_pars_vertex:Km,clipping_planes_vertex:Qm,color_fragment:tg,color_pars_fragment:eg,color_pars_vertex:ng,color_vertex:ig,common:sg,defaultnormal_vertex:rg,displacementmap_pars_vertex:ag,displacementmap_vertex:og,emissivemap_fragment:lg,emissivemap_pars_fragment:cg,colorspace_fragment:hg,colorspace_pars_fragment:ug,envmap_fragment:dg,envmap_common_pars_fragment:fg,envmap_pars_fragment:pg,envmap_pars_vertex:mg,envmap_physical_pars_fragment:Ag,envmap_vertex:gg,fog_vertex:_g,fog_pars_vertex:xg,fog_fragment:yg,fog_pars_fragment:vg,gradientmap_pars_fragment:Mg,lightmap_pars_fragment:Sg,lights_lambert_fragment:bg,lights_lambert_pars_fragment:Eg,lights_pars_begin:Tg,lights_toon_fragment:wg,lights_toon_pars_fragment:Rg,lights_phong_fragment:Cg,lights_phong_pars_fragment:Ig,lights_physical_fragment:Pg,lights_physical_pars_fragment:Lg,lights_fragment_begin:Dg,lights_fragment_maps:Ng,lights_fragment_end:Ug,lightprobes_pars_fragment:Og,logdepthbuf_fragment:Fg,logdepthbuf_pars_fragment:Bg,logdepthbuf_pars_vertex:kg,logdepthbuf_vertex:zg,map_fragment:Gg,map_pars_fragment:Vg,map_particle_fragment:Hg,map_particle_pars_fragment:Wg,metalnessmap_fragment:Xg,metalnessmap_pars_fragment:$g,morphinstance_vertex:qg,morphcolor_vertex:Yg,morphnormal_vertex:jg,morphtarget_pars_vertex:Zg,morphtarget_vertex:Jg,normal_fragment_begin:Kg,normal_fragment_maps:Qg,normal_pars_fragment:t0,normal_pars_vertex:e0,normal_vertex:n0,normalmap_pars_fragment:i0,clearcoat_normal_fragment_begin:s0,clearcoat_normal_fragment_maps:r0,clearcoat_pars_fragment:a0,iridescence_pars_fragment:o0,opaque_fragment:l0,packing:c0,premultiplied_alpha_fragment:h0,project_vertex:u0,dithering_fragment:d0,dithering_pars_fragment:f0,roughnessmap_fragment:p0,roughnessmap_pars_fragment:m0,shadowmap_pars_fragment:g0,shadowmap_pars_vertex:_0,shadowmap_vertex:x0,shadowmask_pars_fragment:y0,skinbase_vertex:v0,skinning_pars_vertex:M0,skinning_vertex:S0,skinnormal_vertex:b0,specularmap_fragment:E0,specularmap_pars_fragment:T0,tonemapping_fragment:A0,tonemapping_pars_fragment:w0,transmission_fragment:R0,transmission_pars_fragment:C0,uv_pars_fragment:I0,uv_pars_vertex:P0,uv_vertex:L0,worldpos_vertex:D0,background_vert:N0,background_frag:U0,backgroundCube_vert:O0,backgroundCube_frag:F0,cube_vert:B0,cube_frag:k0,depth_vert:z0,depth_frag:G0,distance_vert:V0,distance_frag:H0,equirect_vert:W0,equirect_frag:X0,linedashed_vert:$0,linedashed_frag:q0,meshbasic_vert:Y0,meshbasic_frag:j0,meshlambert_vert:Z0,meshlambert_frag:J0,meshmatcap_vert:K0,meshmatcap_frag:Q0,meshnormal_vert:t_,meshnormal_frag:e_,meshphong_vert:n_,meshphong_frag:i_,meshphysical_vert:s_,meshphysical_frag:r_,meshtoon_vert:a_,meshtoon_frag:o_,points_vert:l_,points_frag:c_,shadow_vert:h_,shadow_frag:u_,sprite_vert:d_,sprite_frag:f_},Et={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},Xn={basic:{uniforms:Xe([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:Xe([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Zt(0)},envMapIntensity:{value:1}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:Xe([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:Xe([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:Xe([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:Xe([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:Xe([Et.points,Et.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:Xe([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:Xe([Et.common,Et.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:Xe([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:Xe([Et.sprite,Et.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distance:{uniforms:Xe([Et.common,Et.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distance_vert,fragmentShader:Jt.distance_frag},shadow:{uniforms:Xe([Et.lights,Et.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Xn.physical={uniforms:Xe([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $t},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var pl={r:0,b:0,g:0},p_=new ve,Yd=new $t;Yd.set(-1,0,0,0,1,0,0,0,1);function m_(i,t,e,n,s,r){let a=new Zt(0),o=s===!0?0:1,l,c,d=null,m=0,f=null;function p(M){let R=M.isScene===!0?M.background:null;if(R&&R.isTexture){let b=M.backgroundBlurriness>0;R=t.get(R,b)}return R}function x(M){let R=!1,b=p(M);b===null?_(a,o):b&&b.isColor&&(_(b,1),R=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?e.buffers.color.setClear(0,0,0,1,r):I==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||R)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(M,R){let b=p(R);b&&b.isCubeTexture?(c===void 0&&(c=new Sn(new Mi(1,1,1),new Vn({name:"BackgroundCubeMaterial",uniforms:Yi(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(I,P,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(p_.makeRotationFromEuler(R.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Yd),c.material.toneMapped=se.getTransfer(b.colorSpace)!==pe,(d!==b||m!==b.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=b,m=b.version,f=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Sn(new Er(2,2),new Vn({name:"BackgroundMaterial",uniforms:Yi(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,l.material.toneMapped=se.getTransfer(b.colorSpace)!==pe,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(d!==b||m!==b.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,d=b,m=b.version,f=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function _(M,R){M.getRGB(pl,Jc(i)),e.buffers.color.setClear(pl.r,pl.g,pl.b,R,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,R=1){a.set(M),o=R,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,_(a,o)},render:x,addToRenderList:S,dispose:g}}function g_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(z,Y,Q,L,$){let J=!1,j=m(z,L,Q,Y);r!==j&&(r=j,c(r.object)),J=p(z,L,Q,$),J&&x(z,L,Q,$),$!==null&&t.update($,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,b(z,Y,Q,L),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function l(){return i.createVertexArray()}function c(z){return i.bindVertexArray(z)}function d(z){return i.deleteVertexArray(z)}function m(z,Y,Q,L){let $=L.wireframe===!0,J=n[Y.id];J===void 0&&(J={},n[Y.id]=J);let j=z.isInstancedMesh===!0?z.id:0,ut=J[j];ut===void 0&&(ut={},J[j]=ut);let et=ut[Q.id];et===void 0&&(et={},ut[Q.id]=et);let it=et[$];return it===void 0&&(it=f(l()),et[$]=it),it}function f(z){let Y=[],Q=[],L=[];for(let $=0;$<e;$++)Y[$]=0,Q[$]=0,L[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:Q,attributeDivisors:L,object:z,attributes:{},index:null}}function p(z,Y,Q,L){let $=r.attributes,J=Y.attributes,j=0,ut=Q.getAttributes();for(let et in ut)if(ut[et].location>=0){let ct=$[et],Rt=J[et];if(Rt===void 0&&(et==="instanceMatrix"&&z.instanceMatrix&&(Rt=z.instanceMatrix),et==="instanceColor"&&z.instanceColor&&(Rt=z.instanceColor)),ct===void 0||ct.attribute!==Rt||Rt&&ct.data!==Rt.data)return!0;j++}return r.attributesNum!==j||r.index!==L}function x(z,Y,Q,L){let $={},J=Y.attributes,j=0,ut=Q.getAttributes();for(let et in ut)if(ut[et].location>=0){let ct=J[et];ct===void 0&&(et==="instanceMatrix"&&z.instanceMatrix&&(ct=z.instanceMatrix),et==="instanceColor"&&z.instanceColor&&(ct=z.instanceColor));let Rt={};Rt.attribute=ct,ct&&ct.data&&(Rt.data=ct.data),$[et]=Rt,j++}r.attributes=$,r.attributesNum=j,r.index=L}function S(){let z=r.newAttributes;for(let Y=0,Q=z.length;Y<Q;Y++)z[Y]=0}function _(z){g(z,0)}function g(z,Y){let Q=r.newAttributes,L=r.enabledAttributes,$=r.attributeDivisors;Q[z]=1,L[z]===0&&(i.enableVertexAttribArray(z),L[z]=1),$[z]!==Y&&(i.vertexAttribDivisor(z,Y),$[z]=Y)}function M(){let z=r.newAttributes,Y=r.enabledAttributes;for(let Q=0,L=Y.length;Q<L;Q++)Y[Q]!==z[Q]&&(i.disableVertexAttribArray(Q),Y[Q]=0)}function R(z,Y,Q,L,$,J,j){j===!0?i.vertexAttribIPointer(z,Y,Q,$,J):i.vertexAttribPointer(z,Y,Q,L,$,J)}function b(z,Y,Q,L){S();let $=L.attributes,J=Q.getAttributes(),j=Y.defaultAttributeValues;for(let ut in J){let et=J[ut];if(et.location>=0){let it=$[ut];if(it===void 0&&(ut==="instanceMatrix"&&z.instanceMatrix&&(it=z.instanceMatrix),ut==="instanceColor"&&z.instanceColor&&(it=z.instanceColor)),it!==void 0){let ct=it.normalized,Rt=it.itemSize,Ot=t.get(it);if(Ot===void 0)continue;let st=Ot.buffer,Mt=Ot.type,wt=Ot.bytesPerElement,kt=Mt===i.INT||Mt===i.UNSIGNED_INT||it.gpuType===Po;if(it.isInterleavedBufferAttribute){let St=it.data,Ft=St.isInterleavedBuffer===!0?St.stride:St.itemSize,_e=it.offset;if(St.isInstancedInterleavedBuffer||St.isInstancedBufferAttribute){for(let Gt=0;Gt<et.locationSize;Gt++)g(et.location+Gt,St.meshPerAttribute);z.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let Gt=0;Gt<et.locationSize;Gt++)_(et.location+Gt);i.bindBuffer(i.ARRAY_BUFFER,st);for(let Gt=0;Gt<et.locationSize;Gt++)R(et.location+Gt,Rt/et.locationSize,Mt,ct,Ft*wt,(_e+Rt/et.locationSize*Gt)*wt,kt)}else{if(it.isInstancedBufferAttribute){for(let St=0;St<et.locationSize;St++)g(et.location+St,it.meshPerAttribute);z.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let St=0;St<et.locationSize;St++)_(et.location+St);i.bindBuffer(i.ARRAY_BUFFER,st);for(let St=0;St<et.locationSize;St++)R(et.location+St,Rt/et.locationSize,Mt,ct,Rt*wt,Rt/et.locationSize*St*wt,kt)}}else if(j!==void 0){let ct=j[ut];if(ct!==void 0)switch(ct.length){case 2:i.vertexAttrib2fv(et.location,ct);break;case 3:i.vertexAttrib3fv(et.location,ct);break;case 4:i.vertexAttrib4fv(et.location,ct);break;default:i.vertexAttrib1fv(et.location,ct)}}}}M()}function I(){X();for(let z in n){let Y=n[z];for(let Q in Y){let L=Y[Q];for(let $ in L){let J=L[$];for(let j in J)d(J[j].object),delete J[j];delete L[$]}}delete n[z]}}function P(z){if(n[z.id]===void 0)return;let Y=n[z.id];for(let Q in Y){let L=Y[Q];for(let $ in L){let J=L[$];for(let j in J)d(J[j].object),delete J[j];delete L[$]}}delete n[z.id]}function y(z){for(let Y in n){let Q=n[Y];for(let L in Q){let $=Q[L];if($[z.id]===void 0)continue;let J=$[z.id];for(let j in J)d(J[j].object),delete J[j];delete $[z.id]}}}function A(z){for(let Y in n){let Q=n[Y],L=z.isInstancedMesh===!0?z.id:0,$=Q[L];if($!==void 0){for(let J in $){let j=$[J];for(let ut in j)d(j[ut].object),delete j[ut];delete $[J]}delete Q[L],Object.keys(Q).length===0&&delete n[Y]}}}function X(){N(),a=!0,r!==s&&(r=s,c(r.object))}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:X,resetDefaultState:N,dispose:I,releaseStatesOfGeometry:P,releaseStatesOfObject:A,releaseStatesOfProgram:y,initAttributes:S,enableAttribute:_,disableUnusedAttributes:M}}function __(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,d){d!==0&&(i.drawArraysInstanced(n,l,c,d),e.update(c,n,d))}function o(l,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,d);let f=0;for(let p=0;p<d;p++)f+=c[p];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function x_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==On&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let A=y===Un&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==sn&&y!==Nn&&!A&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",d=l(c);d!==c&&(Vt("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&Vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&Vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=i.getParameter(i.MAX_SAMPLES),P=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:m,maxTextures:p,maxVertexTextures:x,maxTextureSize:S,maxCubemapSize:_,maxAttributes:g,maxVertexUniforms:M,maxVaryings:R,maxFragmentUniforms:b,maxSamples:I,samples:P}}function y_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new un,o=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,f){let p=m.length!==0||f||n!==0||s;return s=f,n=m.length,p},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,f){e=d(m,f,0)},this.setState=function(m,f,p){let x=m.clippingPlanes,S=m.clipIntersection,_=m.clipShadows,g=i.get(m);if(!s||x===null||x.length===0||r&&!_)r?d(null):c();else{let M=r?0:n,R=M*4,b=g.clippingState||null;l.value=b,b=d(x,f,R,p);for(let I=0;I!==R;++I)b[I]=e[I];g.clippingState=b,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(m,f,p,x){let S=m!==null?m.length:0,_=null;if(S!==0){if(_=l.value,x!==!0||_===null){let g=p+S*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(_===null||_.length<g)&&(_=new Float32Array(g));for(let R=0,b=p;R!==S;++R,b+=4)a.copy(m[R]).applyMatrix4(M,o),a.normal.toArray(_,b),_[b+3]=a.constant}l.value=_,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,_}}var Wr=class extends fn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new fr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mi(5,5,5),r=new Vn({name:"CubemapFromEquirect",uniforms:Yi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:Hi});r.uniforms.tEquirect.value=e;let a=new Sn(s,r),o=e.minFilter;return e.minFilter===li&&(e.minFilter=Je),new Ps(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Ad=256,v_=3,M_=20,jd=256,Zd=16,S_=3,b_=new W,E_=new Zt,gl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ps(1,10,null),this._boxMesh=new Sn(new Mi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=b_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),d=this._getSourceTarget(!0);e>0&&(d.texture.mipmapsAutoUpdate=!1);let m=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,x=l.autoClearStencil,S=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(t.background=l.getClearColor(E_));let _=new Ps(n,s,d);return _.position.copy(o),_.update(l,t),l.autoClear=m,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=x,t.background=S,e>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ad,qc(t))}_fromTexture(t,e){t.mapping===Xi||t.mapping===Us?this._setSize(t.image.length===0?Ad:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=wd(t,!1,!1),n=Math.log2(t)-v_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=wd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Xi||t.mapping===Us?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Rd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=T_(),this._integrationMaterial=A_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Zd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-S_)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(jd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=w_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function wd(i,t,e){return new Wr(i,{minFilter:li,generateMipmaps:t,type:Un,colorSpace:ar,depthBuffer:e})}function Xr(i,t,e){return new Vn({name:i,uniforms:t,vertexShader:Jt.cube_vert,fragmentShader:e,side:Ke,blending:Hi,depthTest:!1,depthWrite:!1})}function T_(){return Xr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${jd}u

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
	`)}function A_(){return Xr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Zd}},`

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
	`)}function w_(){return Xr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${M_}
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
	`)}function Rd(){return Xr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Cd(){return Xr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function R_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===Ro||p===Co)if(t.has(f)){let x=t.get(f).texture;return o(x,f.mapping)}else{let x=f.image;if(x&&x.height>0){let S=new Wr(x.height);return S.fromEquirectangularTexture(i,f),t.set(f,S),f.addEventListener("dispose",c),o(S.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,x=p===Ro||p===Co,S=p===Xi||p===Us;if(x||S){let _=e.get(f),g=_!==void 0?_.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new gl(i)),_=x?n.fromEquirectangular(f,_):n.fromCubemap(f,_),_.texture.pmremVersion=f.pmremVersion,e.set(f,_),_.texture;if(_!==void 0)return _.texture;{let M=f.image;return x&&M&&M.height>0||S&&M&&l(M)?(n===null&&(n=new gl(i)),_=x?n.fromEquirectangular(f):n.fromCubemap(f),_.texture.pmremVersion=f.pmremVersion,e.set(f,_),f.addEventListener("dispose",d),_.texture):null}}}return f}function o(f,p){return p===Ro?f.mapping=Xi:p===Co&&(f.mapping=Us),f}function l(f){let p=0,x=6;for(let S=0;S<x;S++)f[S]!==void 0&&p++;return p===x}function c(f){let p=f.target;p.removeEventListener("dispose",c);let x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function d(f){let p=f.target;p.removeEventListener("dispose",d);let x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function C_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&er("WebGLRenderer: "+n+" extension not supported."),s}}}function I_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let _ in x.attributes)t.remove(x.attributes[_]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let S=r.get(x);S&&(t.remove(S),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),e.memory.geometries++),S}function d(x){let S=x.attributes;for(let _ in S)t.update(S[_],i.ARRAY_BUFFER)}function m(x){let S=x.index,_=x.attributes.position,g=0;if(_===void 0)return;let M=S!==null?S.array.length:_.array.length/3-1,R=_.count>=65535?dr:ur,b=new R(Math.ceil(M/3)*6,1),I=b.array;if(S!==null){let y=S.array;g=S.version;for(let A=0,X=0;A<M;A+=3){let N=y[A+0],z=y[A+1],Y=y[A+2];I[X++]=N,I[X++]=z,I[X++]=z,I[X++]=Y,I[X++]=Y,I[X++]=N}}else{g=_.version;for(let y=0,A=0;y<M;y+=3){let X=y+0,N=y+1,z=y+2;I[A++]=X,I[A++]=N,I[A++]=N,I[A++]=z,I[A++]=z,I[A++]=X}}b.version=g;let P=r.get(x);P&&t.remove(P),r.set(x,b)}function f(x){let S=r.get(x);if(S){let _=x.index;_!==null&&S.version<_.version&&m(x)}else m(x);return r.get(x)}function p(){for(let x in s){let S=s[x].deref();S!==void 0&&l(S)}}return{get:c,update:d,getWireframeAttribute:f,dispose:p}}function P_(i,t,e){let n;function s(m){n=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function l(m,f){i.drawElements(n,f,r,m*a),e.update(f,n,1)}function c(m,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,m*a,p),e.update(f,n,p))}function d(m,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,m,0,p);let S=0;for(let _=0;_<p;_++)S+=f[_];e.update(S,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function L_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Wt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function D_(i,t,e){let n=new WeakMap,s=new be;function r(a,o,l){let c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=d!==void 0?d.length:0,f=n.get(o);if(f===void 0||f.count!==m){let X=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",X)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],R=0;p===!0&&(R=1),x===!0&&(R=2),S===!0&&(R=3);let b=o.attributes.position.count*R,I=1;b>t.maxTextureSize&&(I=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let P=new Float32Array(b*I*4*m),y=new cr(P,b,I,m);y.type=Nn,y.needsUpdate=!0;let A=R*4;for(let N=0;N<m;N++){let z=_[N],Y=g[N],Q=M[N],L=b*I*4*N;for(let $=0;$<z.count;$++){let J=$*A;p===!0&&(s.fromBufferAttribute(z,$),P[L+J+0]=s.x,P[L+J+1]=s.y,P[L+J+2]=s.z,P[L+J+3]=0),x===!0&&(s.fromBufferAttribute(Y,$),P[L+J+4]=s.x,P[L+J+5]=s.y,P[L+J+6]=s.z,P[L+J+7]=0),S===!0&&(s.fromBufferAttribute(Q,$),P[L+J+8]=s.x,P[L+J+9]=s.y,P[L+J+10]=s.z,P[L+J+11]=Q.itemSize===4?s.w:1)}}f={count:m,texture:y,size:new ft(b,I)},n.set(o,f),o.addEventListener("dispose",X)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let S=0;S<c.length;S++)p+=c[S];let x=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function N_(i,t,e,n,s){let r=new WeakMap;function a(c){let d=s.render.frame,m=c.geometry,f=t.get(c,m);if(r.get(f)!==d&&(t.update(f),r.set(f,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==d&&(p.update(),r.set(p,d))}return f}function o(){r=new WeakMap}function l(c){let d=c.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:a,dispose:o}}var U_={[Ac]:"LINEAR_TONE_MAPPING",[wc]:"REINHARD_TONE_MAPPING",[Rc]:"CINEON_TONE_MAPPING",[Cc]:"ACES_FILMIC_TONE_MAPPING",[Pc]:"AGX_TONE_MAPPING",[Lc]:"NEUTRAL_TONE_MAPPING",[Ic]:"CUSTOM_TONE_MAPPING"};function O_(i,t,e,n,s,r){let a=new fn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,d=new nn;d.setAttribute("position",new Le([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Le([0,2,0,0,2,0],2));let m=new uo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Sn(d,m),p=new Ir(-1,1,1,-1,0,1),x=null,S=null,_=!1,g,M=null,R=[],b=!1;this.setSize=function(I,P){a.setSize(I,P),o!==null&&o.setSize(I,P),l!==null&&l.setSize(I,P);for(let y=0;y<R.length;y++){let A=R[y];A.setSize&&A.setSize(I,P)}},this.setEffects=function(I){R=I,b=R.length>0&&R[0].isRenderPass===!0;let P=a.width,y=a.height;R.length>0&&o===null&&(o=new fn(P,y,{type:Un,depthBuffer:!1,stencilBuffer:!1}),l=new fn(P,y,{type:Un,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&R.some(X=>X.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&c===null&&(c=new oi(P,y),r===!0&&(c.format=ci,c.type=$i)),a.dispose(),a.depthTexture=A?c:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let X=0;X<R.length;X++){let N=R[X];N.setSize&&N.setSize(P,y),A&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(I,P){if(_||I.toneMapping===Hn&&R.length===0)return!1;if(M=P,P!==null){let y=P.width,A=P.height;(a.width!==y||a.height!==A)&&this.setSize(y,A)}return b===!1&&I.setRenderTarget(a),g=I.toneMapping,I.toneMapping=Hn,!0},this.hasRenderPass=function(){return b},this.end=function(I,P){I.toneMapping=g,_=!0;let y=a,A=o;for(let X=0;X<R.length;X++){let N=R[X];N.enabled!==!1&&(N.render(I,A,y,P),N.needsSwap!==!1&&(y=A,A=A===o?l:o))}if(x!==I.outputColorSpace||S!==I.toneMapping){x=I.outputColorSpace,S=I.toneMapping,m.defines={},se.getTransfer(x)===pe&&(m.defines.SRGB_TRANSFER="");let X=U_[S];X&&(m.defines[X]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=y.texture,I.setRenderTarget(M),I.render(f,p),M=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),d.dispose(),m.dispose()}}var Jd=new en,Kd=new oi(1,1),Qd=new pr(1),tf=new cr,ef=new Ka,nf=new fr,Id=[],Pd=[],Ld=new Float32Array(16),Dd=new Float32Array(9),Nd=new Float32Array(4);function Bs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Id[s];if(r===void 0&&(r=new Float32Array(s),Id[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function De(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ne(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function xl(i,t){let e=Pd[t];e===void 0&&(e=new Int32Array(t),Pd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function F_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function B_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2fv(this.addr,t),Ne(e,t)}}function k_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;i.uniform3fv(this.addr,t),Ne(e,t)}}function z_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4fv(this.addr,t),Ne(e,t)}}function G_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,n))return;Nd.set(n),i.uniformMatrix2fv(this.addr,!1,Nd),Ne(e,n)}}function V_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,n))return;Dd.set(n),i.uniformMatrix3fv(this.addr,!1,Dd),Ne(e,n)}}function H_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,n))return;Ld.set(n),i.uniformMatrix4fv(this.addr,!1,Ld),Ne(e,n)}}function W_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function X_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2iv(this.addr,t),Ne(e,t)}}function $_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3iv(this.addr,t),Ne(e,t)}}function q_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4iv(this.addr,t),Ne(e,t)}}function Y_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function j_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2uiv(this.addr,t),Ne(e,t)}}function Z_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3uiv(this.addr,t),Ne(e,t)}}function J_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4uiv(this.addr,t),Ne(e,t)}}function yl(i){return i.version===0&&(i.compareFunction=Hc,i.needsUpdate=!0),i}function K_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=yl(Kd):r=Jd,e.setTexture2D(t||r,s)}function Q_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ef,s)}function tx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=yl(Qd):r=nf,e.setTextureCube(t||r,s)}function ex(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||tf,s)}function nx(i){switch(i){case 5126:return F_;case 35664:return B_;case 35665:return k_;case 35666:return z_;case 35674:return G_;case 35675:return V_;case 35676:return H_;case 5124:case 35670:return W_;case 35667:case 35671:return X_;case 35668:case 35672:return $_;case 35669:case 35673:return q_;case 5125:return Y_;case 36294:return j_;case 36295:return Z_;case 36296:return J_;case 35678:case 36198:case 36298:case 36306:case 35682:return K_;case 35679:case 36299:case 36307:return Q_;case 35680:case 36300:case 36308:case 36293:return tx;case 36289:case 36303:case 36311:case 36292:return ex}}function ix(i,t){i.uniform1fv(this.addr,t)}function sx(i,t){let e=Bs(t,this.size,2);i.uniform2fv(this.addr,e)}function rx(i,t){let e=Bs(t,this.size,3);i.uniform3fv(this.addr,e)}function ax(i,t){let e=Bs(t,this.size,4);i.uniform4fv(this.addr,e)}function ox(i,t){let e=Bs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function lx(i,t){let e=Bs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function cx(i,t){let e=Bs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function hx(i,t){i.uniform1iv(this.addr,t)}function ux(i,t){i.uniform2iv(this.addr,t)}function dx(i,t){i.uniform3iv(this.addr,t)}function fx(i,t){i.uniform4iv(this.addr,t)}function px(i,t){i.uniform1uiv(this.addr,t)}function mx(i,t){i.uniform2uiv(this.addr,t)}function gx(i,t){i.uniform3uiv(this.addr,t)}function _x(i,t){i.uniform4uiv(this.addr,t)}function xx(i,t,e){let n=this.cache,s=t.length,r=xl(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=yl(Kd):a=Jd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function yx(i,t,e){let n=this.cache,s=t.length,r=xl(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ef,r[a])}function vx(i,t,e){let n=this.cache,s=t.length,r=xl(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=yl(Qd):a=nf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Mx(i,t,e){let n=this.cache,s=t.length,r=xl(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||tf,r[a])}function Sx(i){switch(i){case 5126:return ix;case 35664:return sx;case 35665:return rx;case 35666:return ax;case 35674:return ox;case 35675:return lx;case 35676:return cx;case 5124:case 35670:return hx;case 35667:case 35671:return ux;case 35668:case 35672:return dx;case 35669:case 35673:return fx;case 5125:return px;case 36294:return mx;case 36295:return gx;case 36296:return _x;case 35678:case 36198:case 36298:case 36306:case 35682:return xx;case 35679:case 36299:case 36307:return yx;case 35680:case 36300:case 36308:case 36293:return vx;case 36289:case 36303:case 36311:case 36292:return Mx}}var lh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=nx(e.type)}},ch=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Sx(e.type)}},hh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},ah=/(\w+)(\])?(\[|\.)?/g;function Ud(i,t){i.seq.push(t),i.map[t.id]=t}function bx(i,t,e){let n=i.name,s=n.length;for(ah.lastIndex=0;;){let r=ah.exec(n),a=ah.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ud(e,c===void 0?new lh(o,i,t):new ch(o,i,t));break}else{let m=e.map[o];m===void 0&&(m=new hh(o),Ud(e,m)),e=m}}}var Fs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);bx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Od(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ex=37297,Tx=0;function Ax(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Fd=new $t;function wx(i){se._getMatrix(Fd,se.workingColorSpace,i);let t=`mat3( ${Fd.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(i)){case or:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return Vt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Bd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Ax(i.getShaderSource(t),o)}else return r}function Rx(i,t){let e=wx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Cx={[Ac]:"Linear",[wc]:"Reinhard",[Rc]:"Cineon",[Cc]:"ACESFilmic",[Pc]:"AgX",[Lc]:"Neutral",[Ic]:"Custom"};function Ix(i,t){let e=Cx[t];return e===void 0?(Vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ml=new W;function Px(){se.getLuminanceCoefficients(ml);let i=ml.x.toFixed(4),t=ml.y.toFixed(4),e=ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hr).join(`
`)}function Dx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Nx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Hr(i){return i!==""}function kd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function zd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ux=/^[ \t]*#include +<([\w\d./]+)>/gm;function uh(i){return i.replace(Ux,Ox)}function Ox(i,t){let e=Jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return uh(e)}var Fx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gd(i){return i.replace(Fx,Bx)}function Bx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vd(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var kx={[Nr]:"SHADOWMAP_TYPE_PCF",[Ds]:"SHADOWMAP_TYPE_VSM"};function zx(i){return kx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Gx={[Us]:"ENVMAP_MODE_REFRACTION"};function Vx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Gx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Hx={[Tc]:"ENVMAP_BLENDING_MULTIPLY",[td]:"ENVMAP_BLENDING_MIX",[ed]:"ENVMAP_BLENDING_ADD"};function Wx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Hx[i.combine]||"ENVMAP_BLENDING_NONE"}function Xx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=zx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=Vx(e),m=Wx(e),f=Lx(e),p=Dx(r),x=s.createProgram(),S,_,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Hr).join(`
`),S.length>0&&(S+=`
`),_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Hr).join(`
`),_.length>0&&(_+=`
`)):(S=[Vd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hr).join(`
`),_=[Vd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hn?"#define TONE_MAPPING":"",e.toneMapping!==Hn?Jt.tonemapping_pars_fragment:"",e.toneMapping!==Hn?Ix("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,Rx("linearToOutputTexel",e.outputColorSpace),Px(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Hr).join(`
`)),a=uh(a),a=kd(a,e),a=zd(a,e),o=uh(o),o=kd(o,e),o=zd(o,e),a=Gd(a),o=Gd(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,S=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,_=["#define varying in",e.glslVersion===Wc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Wc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let M=g+S+a,R=g+_+o,b=Od(s,s.VERTEX_SHADER,M),I=Od(s,s.FRAGMENT_SHADER,R);s.attachShader(x,b),s.attachShader(x,I),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function P(N){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(x)||"",Y=s.getShaderInfoLog(b)||"",Q=s.getShaderInfoLog(I)||"",L=z.trim(),$=Y.trim(),J=Q.trim(),j=!0,ut=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,b,I);else{let et=Bd(s,b,"vertex"),it=Bd(s,I,"fragment");Wt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+L+`
`+et+`
`+it)}else L!==""?Vt("WebGLProgram: Program Info Log:",L):($===""||J==="")&&(ut=!1);ut&&(N.diagnostics={runnable:j,programLog:L,vertexShader:{log:$,prefix:S},fragmentShader:{log:J,prefix:_}})}s.deleteShader(b),s.deleteShader(I),y=new Fs(s,x),A=Nx(s,x)}let y;this.getUniforms=function(){return y===void 0&&P(this),y};let A;this.getAttributes=function(){return A===void 0&&P(this),A};let X=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return X===!1&&(X=s.getProgramParameter(x,Ex)),X},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Tx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=I,this}var $x=0,dh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new fh(t),e.set(t,n)),n}},fh=class{constructor(t){this.id=$x++,this.code=t,this.usedTimes=0}};function qx(i){return i===Ci||i===zr||i===Gr}function Yx(i,t,e,n,s,r){let a=new Es,o=new dh,l=new Set,c=[],d=new Map,m=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return l.add(y),y===0?"uv":`uv${y}`}function x(y,A,X,N,z,Y){let Q=N.fog,L=z.geometry,$=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?N.environment:null,J=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,j=t.get(y.envMap||$,J),ut=f[y.type],et=n.precision;y.precision!==null&&(et=n.getMaxPrecision(y.precision),et!==y.precision&&Vt("WebGLProgram.getParameters:",y.precision,"not supported, using",et,"instead."));let it=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ct=it!==void 0?it.length:0,Rt=0;L.morphAttributes.position!==void 0&&(Rt=1),L.morphAttributes.normal!==void 0&&(Rt=2),L.morphAttributes.color!==void 0&&(Rt=3);let Ot,st,Mt,wt;if(ut){let pt=Xn[ut];Ot=pt.vertexShader,st=pt.fragmentShader}else{Ot=y.vertexShader,st=y.fragmentShader;let pt=o.getVertexShaderStage(y),Yt=o.getFragmentShaderStage(y);o.update(y,pt,Yt),Mt=pt.id,wt=Yt.id}let kt=i.getRenderTarget(),St=i.state.buffers.depth.getReversed(),Ft=z.isInstancedMesh===!0,_e=z.isBatchedMesh===!0,Gt=!!y.map,Ht=!!y.matcap,Kt=!!j,at=Kt&&j.isPMREMTexture===!0,mt=!!y.aoMap,gt=!!y.lightMap,At=!!y.bumpMap&&y.wireframe===!1,_t=!!y.normalMap,Xt=!!y.displacementMap,Dt=!!y.emissiveMap,Qt=!!y.metalnessMap,te=!!y.roughnessMap,le=y.anisotropy>0,H=y.clearcoat>0,he=y.diffuseRoughness>0,ee=y.dispersion>0,xe=y.retroreflectivity>0,xt=y.iridescence>0,Te=y.sheen>0,zt=y.transmission>0,B=le&&!!y.anisotropyMap,u=H&&!!y.clearcoatMap,h=H&&!!y.clearcoatNormalMap,v=H&&!!y.clearcoatRoughnessMap,C=he&&!!y.diffuseRoughnessMap,T=xt&&!!y.iridescenceMap,k=xt&&!!y.iridescenceThicknessMap,O=Te&&!!y.sheenColorMap,U=Te&&!!y.sheenRoughnessMap,D=!!y.specularMap,K=!!y.specularColorMap,E=!!y.specularIntensityMap,F=zt&&!!y.transmissionMap,G=zt&&!!y.thicknessMap,rt=!!y.gradientMap,nt=!!y.alphaMap,lt=y.alphaTest>0,dt=!!y.alphaHash,Ct=!!y.extensions,ht=Hn;y.toneMapped&&(kt===null||kt.isXRRenderTarget===!0)&&(ht=i.toneMapping);let bt=at?j.isCompressedCubeTexture?j.image[0].mipmaps:j.mipmaps:null,Ut={shaderID:ut,shaderType:y.type,shaderName:y.name,vertexShader:Ot,fragmentShader:st,defines:y.defines,customVertexShaderID:Mt,customFragmentShaderID:wt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:et,batching:_e,batchingColor:_e&&z._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&z.instanceColor!==null,instancingMorph:Ft&&z.morphTexture!==null,outputColorSpace:kt===null?i.outputColorSpace:kt.isXRRenderTarget===!0?kt.texture.colorSpace:se.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Gt,matcap:Ht,envMap:Kt,envMapMode:Kt&&j.mapping,envMapPMREM:at,envMapMaxLod:at?bt.length-1:null,envMapSize:at?bt[0].width:null,aoMap:mt,lightMap:gt,bumpMap:At,normalMap:_t,displacementMap:Xt,emissiveMap:Dt,normalMapObjectSpace:_t&&y.normalMapType===sd,normalMapTangentSpace:_t&&y.normalMapType===fl,packedNormalMap:_t&&y.normalMapType===fl&&qx(y.normalMap.format),metalnessMap:Qt,roughnessMap:te,anisotropy:le,anisotropyMap:B,clearcoat:H,clearcoatMap:u,clearcoatNormalMap:h,clearcoatRoughnessMap:v,diffuseRoughness:he,diffuseRoughnessMap:C,dispersion:ee,retroreflection:xe,iridescence:xt,iridescenceMap:T,iridescenceThicknessMap:k,sheen:Te,sheenColorMap:O,sheenRoughnessMap:U,specularMap:D,specularColorMap:K,specularIntensityMap:E,transmission:zt,transmissionMap:F,thicknessMap:G,gradientMap:rt,opaque:y.transparent===!1&&y.blending===Ns&&y.alphaToCoverage===!1,alphaMap:nt,alphaTest:lt,alphaHash:dt,combine:y.combine,mapUv:Gt&&p(y.map.channel),aoMapUv:mt&&p(y.aoMap.channel),lightMapUv:gt&&p(y.lightMap.channel),bumpMapUv:At&&p(y.bumpMap.channel),normalMapUv:_t&&p(y.normalMap.channel),displacementMapUv:Xt&&p(y.displacementMap.channel),emissiveMapUv:Dt&&p(y.emissiveMap.channel),metalnessMapUv:Qt&&p(y.metalnessMap.channel),roughnessMapUv:te&&p(y.roughnessMap.channel),anisotropyMapUv:B&&p(y.anisotropyMap.channel),clearcoatMapUv:u&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:h&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:v&&p(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:C&&p(y.diffuseRoughnessMap.channel),iridescenceMapUv:T&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:k&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:O&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:U&&p(y.sheenRoughnessMap.channel),specularMapUv:D&&p(y.specularMap.channel),specularColorMapUv:K&&p(y.specularColorMap.channel),specularIntensityMapUv:E&&p(y.specularIntensityMap.channel),transmissionMapUv:F&&p(y.transmissionMap.channel),thicknessMapUv:G&&p(y.thicknessMap.channel),alphaMapUv:nt&&p(y.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(_t||le),vertexNormals:!!L.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!L.attributes.uv&&(Gt||nt),fog:!!Q,useFog:y.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||L.attributes.normal===void 0&&_t===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:St,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:Rt,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:Y.filter(pt=>pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&X.length>0,shadowMapType:i.shadowMap.type,toneMapping:ht,decodeVideoTexture:Gt&&y.map.isVideoTexture===!0&&se.getTransfer(y.map.colorSpace)===pe,decodeVideoTextureEmissive:Dt&&y.emissiveMap.isVideoTexture===!0&&se.getTransfer(y.emissiveMap.colorSpace)===pe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===bn,flipSided:y.side===Ke,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ct&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ct&&y.extensions.multiDraw===!0||_e)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ut.vertexUv1s=l.has(1),Ut.vertexUv2s=l.has(2),Ut.vertexUv3s=l.has(3),l.clear(),Ut}function S(y){let A=[];if(y.shaderID?A.push(y.shaderID):(A.push(y.customVertexShaderID),A.push(y.customFragmentShaderID)),y.defines!==void 0)for(let X in y.defines)A.push(X),A.push(y.defines[X]);return y.isRawShaderMaterial===!1&&(_(A,y),g(A,y),A.push(i.outputColorSpace)),A.push(y.customProgramCacheKey),A.join()}function _(y,A){y.push(A.precision),y.push(A.outputColorSpace),y.push(A.envMapMode),y.push(A.envMapPMREM),y.push(A.envMapMaxLod),y.push(A.envMapSize),y.push(A.mapUv),y.push(A.alphaMapUv),y.push(A.lightMapUv),y.push(A.aoMapUv),y.push(A.bumpMapUv),y.push(A.normalMapUv),y.push(A.displacementMapUv),y.push(A.emissiveMapUv),y.push(A.metalnessMapUv),y.push(A.roughnessMapUv),y.push(A.anisotropyMapUv),y.push(A.clearcoatMapUv),y.push(A.clearcoatNormalMapUv),y.push(A.clearcoatRoughnessMapUv),y.push(A.diffuseRoughnessMapUv),y.push(A.iridescenceMapUv),y.push(A.iridescenceThicknessMapUv),y.push(A.sheenColorMapUv),y.push(A.sheenRoughnessMapUv),y.push(A.specularMapUv),y.push(A.specularColorMapUv),y.push(A.specularIntensityMapUv),y.push(A.transmissionMapUv),y.push(A.thicknessMapUv),y.push(A.combine),y.push(A.fogExp2),y.push(A.sizeAttenuation),y.push(A.morphTargetsCount),y.push(A.numSunLights),y.push(A.numDirLights),y.push(A.numPointLights),y.push(A.numSpotLights),y.push(A.numSpotLightMaps),y.push(A.numHemiLights),y.push(A.numRectAreaLights),y.push(A.numSunLightShadows),y.push(A.numDirLightShadows),y.push(A.numPointLightShadows),y.push(A.numSpotLightShadows),y.push(A.numSpotLightShadowsWithMaps),y.push(A.numLightProbes),y.push(A.numLightProbeGrids),y.push(A.shadowMapType),y.push(A.toneMapping),y.push(A.numClippingPlanes),y.push(A.numClipIntersection),y.push(A.depthPacking)}function g(y,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function M(y){let A=f[y.type],X;if(A){let N=Xn[A];X=bd.clone(N.uniforms)}else X=y.uniforms;return X}function R(y,A){let X=d.get(A);return X!==void 0?++X.usedTimes:(X=new Xx(i,A,y,s),c.push(X),d.set(A,X)),X}function b(y){if(--y.usedTimes===0){let A=c.indexOf(y);c[A]=c[c.length-1],c.pop(),d.delete(y.cacheKey),y.destroy()}}function I(y){o.remove(y)}function P(){o.dispose()}return{getParameters:x,getProgramCacheKey:S,getUniforms:M,acquireProgram:R,releaseProgram:b,releaseShaderCache:I,programs:c,dispose:P}}function jx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Zx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Hd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Wd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,x,S,_,g){let M=i[t];return M===void 0?(M={id:f.id,object:f,geometry:p,material:x,materialVariant:a(f),groupOrder:S,renderOrder:f.renderOrder,z:_,group:g},i[t]=M):(M.id=f.id,M.object=f,M.geometry=p,M.material=x,M.materialVariant=a(f),M.groupOrder=S,M.renderOrder=f.renderOrder,M.z=_,M.group=g),t++,M}function l(f,p,x,S,_,g,M){M.reversedDepth===!0&&(_=-_);let R=o(f,p,x,S,_,g);x.transmission>0?n.push(R):x.transparent===!0?s.push(R):e.push(R)}function c(f,p,x,S,_,g){let M=o(f,p,x,S,_,g);x.transmission>0?n.unshift(M):x.transparent===!0?s.unshift(M):e.unshift(M)}function d(f,p){e.length>1&&e.sort(f||Zx),n.length>1&&n.sort(p||Hd),s.length>1&&s.sort(p||Hd)}function m(){for(let f=t,p=i.length;f<p;f++){let x=i[f];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:m,sort:d}}function Jx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Wd,i.set(n,[a])):s>=r.length?(a=new Wd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Kx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new Zt};break;case"SpotLight":e={position:new W,direction:new W,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function Qx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var ty=0;function ey(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ny(i){let t=new Kx,e=Qx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new W);let s=new W,r=new ve,a=new ve;function o(c){let d=0,m=0,f=0;for(let Y=0;Y<9;Y++)n.probe[Y].set(0,0,0);let p=0,x=0,S=0,_=0,g=0,M=0,R=0,b=0,I=0,P=0,y=0,A=0,X=0,N=0;c.sort(ey);for(let Y=0,Q=c.length;Y<Q;Y++){let L=c[Y],$=L.color,J=L.intensity,j=L.distance,ut=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ci?ut=L.shadow.map.texture:ut=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)d+=$.r*J,m+=$.g*J,f+=$.b*J;else if(L.isLightProbe){for(let et=0;et<9;et++)n.probe[et].addScaledVector(L.sh.coefficients[et],J);N++}else if(L.isSunLight){let et=t.get(L);if(et.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let it=L.shadow,ct=e.get(L);ct.shadowIntensity=it.intensity,ct.shadowBias=it.bias,ct.shadowNormalBias=it.normalBias,ct.shadowRadius=it.radius,ct.shadowMapSize.copy(it.mapSize).multiply(it.getFrameExtents()),n.sunShadow[x]=ct,n.sunShadowMap[x]=ut;let Rt=it.getViewportCount();for(let Ot=0;Ot<Rt;Ot++)n.sunShadowMatrix[S+Ot]=it.getMatrix(Ot),n.sunShadowCascade[S+Ot]=it._cascadeData[Ot];S+=Rt,x++}n.sun[p]=et,p++}else if(L.isDirectionalLight){let et=t.get(L);if(et.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let it=L.shadow,ct=e.get(L);ct.shadowIntensity=it.intensity,ct.shadowBias=it.bias,ct.shadowNormalBias=it.normalBias,ct.shadowRadius=it.radius,ct.shadowMapSize=it.mapSize,n.directionalShadow[_]=ct,n.directionalShadowMap[_]=ut,n.directionalShadowMatrix[_]=L.shadow.matrix,I++}n.directional[_]=et,_++}else if(L.isSpotLight){let et=t.get(L);et.position.setFromMatrixPosition(L.matrixWorld),et.color.copy($).multiplyScalar(J),et.distance=j,et.coneCos=Math.cos(L.angle),et.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),et.decay=L.decay,n.spot[M]=et;let it=L.shadow;if(L.map&&(n.spotLightMap[A]=L.map,A++,it.updateMatrices(L),L.castShadow&&X++),n.spotLightMatrix[M]=it.matrix,L.castShadow){let ct=e.get(L);ct.shadowIntensity=it.intensity,ct.shadowBias=it.bias,ct.shadowNormalBias=it.normalBias,ct.shadowRadius=it.radius,ct.shadowMapSize=it.mapSize,n.spotShadow[M]=ct,n.spotShadowMap[M]=ut,y++}M++}else if(L.isRectAreaLight){let et=t.get(L);et.color.copy($).multiplyScalar(J),et.halfWidth.set(L.width*.5,0,0),et.halfHeight.set(0,L.height*.5,0),n.rectArea[R]=et,R++}else if(L.isPointLight){let et=t.get(L);if(et.color.copy(L.color).multiplyScalar(L.intensity),et.distance=L.distance,et.decay=L.decay,L.castShadow){let it=L.shadow,ct=e.get(L);ct.shadowIntensity=it.intensity,ct.shadowBias=it.bias,ct.shadowNormalBias=it.normalBias,ct.shadowRadius=it.radius,ct.shadowMapSize=it.mapSize,ct.shadowCameraNear=it.camera.near,ct.shadowCameraFar=it.camera.far,n.pointShadow[g]=ct,n.pointShadowMap[g]=ut,n.pointShadowMatrix[g]=L.shadow.matrix,P++}n.point[g]=et,g++}else if(L.isHemisphereLight){let et=t.get(L);et.skyColor.copy(L.color).multiplyScalar(J),et.groundColor.copy(L.groundColor).multiplyScalar(J),n.hemi[b]=et,b++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=m,n.ambient[2]=f;let z=n.hash;(z.sunLength!==p||z.directionalLength!==_||z.pointLength!==g||z.spotLength!==M||z.rectAreaLength!==R||z.hemiLength!==b||z.numSunShadows!==x||z.numDirectionalShadows!==I||z.numPointShadows!==P||z.numSpotShadows!==y||z.numSpotMaps!==A||z.numLightProbes!==N)&&(n.sun.length=p,n.directional.length=_,n.spot.length=M,n.rectArea.length=R,n.point.length=g,n.hemi.length=b,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.directionalShadowMatrix.length=I,n.pointShadow.length=P,n.pointShadowMap.length=P,n.pointShadowMatrix.length=P,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+A-X,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=X,n.numLightProbes=N,z.sunLength=p,z.directionalLength=_,z.pointLength=g,z.spotLength=M,z.rectAreaLength=R,z.hemiLength=b,z.numSunShadows=x,z.numDirectionalShadows=I,z.numPointShadows=P,z.numSpotShadows=y,z.numSpotMaps=A,z.numLightProbes=N,n.version=ty++)}function l(c,d){let m=0,f=0,p=0,x=0,S=0,_=0,g=d.matrixWorldInverse;for(let M=0,R=c.length;M<R;M++){let b=c[M];if(b.isSunLight){let I=n.sun[m];I.direction.setFromMatrixPosition(b.matrixWorld),I.direction.transformDirection(g),m++}else if(b.isDirectionalLight){let I=n.directional[f];I.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(g),f++}else if(b.isSpotLight){let I=n.spot[x];I.position.setFromMatrixPosition(b.matrixWorld),I.position.applyMatrix4(g),I.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(g),x++}else if(b.isRectAreaLight){let I=n.rectArea[S];I.position.setFromMatrixPosition(b.matrixWorld),I.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),I.halfWidth.set(b.width*.5,0,0),I.halfHeight.set(0,b.height*.5,0),I.halfWidth.applyMatrix4(a),I.halfHeight.applyMatrix4(a),S++}else if(b.isPointLight){let I=n.point[p];I.position.setFromMatrixPosition(b.matrixWorld),I.position.applyMatrix4(g),p++}else if(b.isHemisphereLight){let I=n.hemi[_];I.direction.setFromMatrixPosition(b.matrixWorld),I.direction.transformDirection(g),_++}}}return{setup:o,setupView:l,state:n}}function Xd(i){let t=new ny(i),e=[],n=[],s=[];function r(m){d.camera=m,e.length=0,n.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):e.push(m)}function o(m){n.push(m)}function l(){t.setup(e),s.sort((m,f)=>m.priority-f.priority||m.id-f.id)}function c(m){t.setupView(e,m)}let d={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function iy(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Xd(i),t.set(s,[o])):r>=a.length?(o=new Xd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var sy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ry=`uniform sampler2D shadow_pass;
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
}`,ay=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],oy=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],$d=new ve,Vr=new W,oh=new W;function ly(i,t,e){let n=new vi,s=new ft,r=new ft,a=new be,o=new fo,l=new po,c={},d=e.maxTextureSize,m={[Ri]:Ke,[Ke]:Ri,[bn]:bn},f=new Vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:sy,fragmentShader:ry}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let x=new nn;x.setAttribute("position",new Mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Sn(x,f),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nr;let g=this.type;this.render=function(P,y,A){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||P.length===0)return;this.type===Uu&&(Vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Nr);let X=i.getRenderTarget(),N=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(Hi),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let Q=g!==this.type;Q&&y.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach($=>$.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,$=P.length;L<$;L++){let J=P[L],j=J.shadow;if(j===void 0){Vt("WebGLShadowMap:",J,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let ut=j.getFrameExtents();s.multiply(ut),r.copy(j.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/ut.x),s.x=r.x*ut.x,j.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/ut.y),s.y=r.y*ut.y,j.mapSize.y=r.y));let et=i.state.buffers.depth.getReversed();if(j.camera._reversedDepth=et,j.map===null||Q===!0){if(j.map!==null&&(j.map.depthTexture!==null&&(j.map.depthTexture.dispose(),j.map.depthTexture=null),j.map.dispose()),this.type===Ds){if(J.isPointLight){Vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new fn(s.x,s.y,{format:Ci,type:Un,minFilter:Je,magFilter:Je,generateMipmaps:!1}),j.map.texture.name=J.name+".shadowMap",j.map.depthTexture=new oi(s.x,s.y,Nn),j.map.depthTexture.name=J.name+".shadowMapDepth",j.map.depthTexture.format=si,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Be,j.map.depthTexture.magFilter=Be}else J.isPointLight?(j.map=new Wr(s.x),j.map.depthTexture=new pr(s.x,Dn)):(j.map=new fn(s.x,s.y),j.map.depthTexture=new oi(s.x,s.y,Dn)),j.map.depthTexture.name=J.name+".shadowMap",j.map.depthTexture.format=si,this.type===Nr?(j.map.depthTexture.compareFunction=et?Vc:Gc,j.map.depthTexture.minFilter=Je,j.map.depthTexture.magFilter=Je):(j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Be,j.map.depthTexture.magFilter=Be);j.camera.updateProjectionMatrix()}j.map.isWebGLCubeRenderTarget!==!0&&(j.map.width!==s.x||j.map.height!==s.y)&&j.map.setSize(s.x,s.y);let it=j.map.isWebGLCubeRenderTarget?6:j.getViewportCount();J.isPointLight!==!0&&j.updateMatrices(J,A);let ct=(j.camera.layers.mask&4294967294)!==0?j.camera.layers:A.layers;for(let Rt=0;Rt<it;Rt++){let Ot=j.getCamera(Rt);if(J.isPointLight){let st=j.camera,Mt=j.matrix,wt=J.distance||st.far;wt!==st.far&&(st.far=wt,st.updateProjectionMatrix()),Vr.setFromMatrixPosition(J.matrixWorld),st.position.copy(Vr),oh.copy(st.position),oh.add(ay[Rt]),st.up.copy(oy[Rt]),st.lookAt(oh),st.updateMatrixWorld(),Mt.makeTranslation(-Vr.x,-Vr.y,-Vr.z),$d.multiplyMatrices(st.projectionMatrix,st.matrixWorldInverse),j._frustum.setFromProjectionMatrix($d,st.coordinateSystem,st.reversedDepth)}if(j.map.isWebGLCubeRenderTarget)i.setRenderTarget(j.map,Rt),i.clear();else{Rt===0&&(i.setRenderTarget(j.map),i.clear());let st=j.getViewport(Rt);a.set(r.x*st.x,r.y*st.y,r.x*st.z,r.y*st.w),Y.viewport(a)}n=j.getFrustum(Rt),b(y,A,Ot,J,ct,this.type)}j.isPointLightShadow!==!0&&this.type===Ds&&M(j,A),j.needsUpdate=!1}g=this.type,_.needsUpdate=!1,i.setRenderTarget(X,N,z)};function M(P,y){let A=t.update(S);f.defines.VSM_SAMPLES!==P.blurSamples&&(f.defines.VSM_SAMPLES=P.blurSamples,p.defines.VSM_SAMPLES=P.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),P.mapPass===null?P.mapPass=new fn(s.x,s.y,{format:Ci,type:Un}):(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)&&P.mapPass.setSize(P.map.width,P.map.height),f.uniforms.shadow_pass.value=P.map.depthTexture,f.uniforms.resolution.value.set(P.map.width,P.map.height),f.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(y,null,A,f,S,null),p.uniforms.shadow_pass.value=P.mapPass.texture,p.uniforms.resolution.value.set(P.map.width,P.map.height),p.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(y,null,A,p,S,null)}function R(P,y,A,X){let N=null,z=A.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(z!==void 0)N=z;else if(N=A.isPointLight===!0?l:o,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let Y=N.uuid,Q=y.uuid,L=c[Y];L===void 0&&(L={},c[Y]=L);let $=L[Q];$===void 0&&($=N.clone(),L[Q]=$,y.addEventListener("dispose",I)),N=$}if(N.visible=y.visible,N.wireframe=y.wireframe,X===Ds?N.side=y.shadowSide!==null?y.shadowSide:y.side:N.side=y.shadowSide!==null?y.shadowSide:m[y.side],N.alphaMap=y.alphaMap,N.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,N.map=y.map,N.clipShadows=y.clipShadows,N.clippingPlanes=y.clippingPlanes,N.clipIntersection=y.clipIntersection,N.displacementMap=y.displacementMap,N.displacementScale=y.displacementScale,N.displacementBias=y.displacementBias,N.wireframeLinewidth=y.wireframeLinewidth,N.linewidth=y.linewidth,A.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let Y=i.properties.get(N);Y.light=A}return N}function b(P,y,A,X,N,z){if(P.visible===!1)return;if(P.layers.test(N)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&z===Ds)&&(!P.frustumCulled||P.intersectsFrustum(n))){P.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,P.matrixWorld);let L=t.update(P),$=P.material;if(Array.isArray($)){let J=L.groups;for(let j=0,ut=J.length;j<ut;j++){let et=J[j],it=$[et.materialIndex];if(it&&it.visible){let ct=R(P,it,X,z);P.onBeforeShadow(i,P,y,A,L,ct,et),i.renderBufferDirect(A,null,L,ct,P,et),P.onAfterShadow(i,P,y,A,L,ct,et)}}}else if($.visible){let J=R(P,$,X,z);P.onBeforeShadow(i,P,y,A,L,J,null),i.renderBufferDirect(A,null,L,J,P,null),P.onAfterShadow(i,P,y,A,L,J,null)}}let Q=P.children;for(let L=0,$=Q.length;L<$;L++)b(Q[L],y,A,X,N,z)}function I(P){P.target.removeEventListener("dispose",I);for(let A in c){let X=c[A],N=P.target.uuid;N in X&&(X[N].dispose(),delete X[N])}}}function cy(i,t){function e(){let E=!1,F=new be,G=null,rt=new be(0,0,0,0);return{setMask:function(nt){G!==nt&&!E&&(i.colorMask(nt,nt,nt,nt),G=nt)},setLocked:function(nt){E=nt},setClear:function(nt,lt,dt,Ct,ht){ht===!0&&(nt*=Ct,lt*=Ct,dt*=Ct),F.set(nt,lt,dt,Ct),rt.equals(F)===!1&&(i.clearColor(nt,lt,dt,Ct),rt.copy(F))},reset:function(){E=!1,G=null,rt.set(-1,0,0,0)}}}function n(){let E=!1,F=!1,G=null,rt=null,nt=null;return{setReversed:function(lt){if(F!==lt){let dt=t.get("EXT_clip_control");lt?dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.ZERO_TO_ONE_EXT):dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.NEGATIVE_ONE_TO_ONE_EXT),F=lt;let Ct=nt;nt=null,this.setClear(Ct)}},getReversed:function(){return F},setTest:function(lt){lt?St(i.DEPTH_TEST):Ft(i.DEPTH_TEST)},setMask:function(lt){G!==lt&&!E&&(i.depthMask(lt),G=lt)},setFunc:function(lt){if(F&&(lt=md[lt]),rt!==lt){switch(lt){case za:i.depthFunc(i.NEVER);break;case Ga:i.depthFunc(i.ALWAYS);break;case Va:i.depthFunc(i.LESS);break;case ys:i.depthFunc(i.LEQUAL);break;case Ha:i.depthFunc(i.EQUAL);break;case Wa:i.depthFunc(i.GEQUAL);break;case Xa:i.depthFunc(i.GREATER);break;case $a:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=lt}},setLocked:function(lt){E=lt},setClear:function(lt){nt!==lt&&(nt=lt,F&&(lt=1-lt),i.clearDepth(lt))},reset:function(){E=!1,G=null,rt=null,nt=null,F=!1}}}function s(){let E=!1,F=null,G=null,rt=null,nt=null,lt=null,dt=null,Ct=null,ht=null;return{setTest:function(bt){E||(bt?St(i.STENCIL_TEST):Ft(i.STENCIL_TEST))},setMask:function(bt){F!==bt&&!E&&(i.stencilMask(bt),F=bt)},setFunc:function(bt,Ut,pt){(G!==bt||rt!==Ut||nt!==pt)&&(i.stencilFunc(bt,Ut,pt),G=bt,rt=Ut,nt=pt)},setOp:function(bt,Ut,pt){(lt!==bt||dt!==Ut||Ct!==pt)&&(i.stencilOp(bt,Ut,pt),lt=bt,dt=Ut,Ct=pt)},setLocked:function(bt){E=bt},setClear:function(bt){ht!==bt&&(i.clearStencil(bt),ht=bt)},reset:function(){E=!1,F=null,G=null,rt=null,nt=null,lt=null,dt=null,Ct=null,ht=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,d={},m={},f={},p=new WeakMap,x=[],S=null,_=!1,g=null,M=null,R=null,b=null,I=null,P=null,y=null,A=new Zt(0,0,0),X=0,N=!1,z=null,Y=null,Q=null,L=null,$=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,ut=0,et=i.getParameter(i.VERSION);et.indexOf("WebGL")!==-1?(ut=parseFloat(/^WebGL (\d)/.exec(et)[1]),j=ut>=1):et.indexOf("OpenGL ES")!==-1&&(ut=parseFloat(/^OpenGL ES (\d)/.exec(et)[1]),j=ut>=2);let it=null,ct={},Rt=i.getParameter(i.SCISSOR_BOX),Ot=i.getParameter(i.VIEWPORT),st=new be().fromArray(Rt),Mt=new be().fromArray(Ot);function wt(E,F,G,rt){let nt=new Uint8Array(4),lt=i.createTexture();i.bindTexture(E,lt),i.texParameteri(E,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(E,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let dt=0;dt<G;dt++)E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY?i.texImage3D(F,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,nt):i.texImage2D(F+dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,nt);return lt}let kt={};kt[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),kt[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),kt[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),kt[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),St(i.DEPTH_TEST),a.setFunc(ys),At(!1),_t(yc),St(i.CULL_FACE),mt(Hi);function St(E){d[E]!==!0&&(i.enable(E),d[E]=!0)}function Ft(E){d[E]!==!1&&(i.disable(E),d[E]=!1)}function _e(E,F){return f[E]!==F?(i.bindFramebuffer(E,F),f[E]=F,E===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=F),E===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=F),!0):!1}function Gt(E,F){let G=x,rt=!1;if(E){G=p.get(F),G===void 0&&(G=[],p.set(F,G));let nt=E.textures;if(G.length!==nt.length||G[0]!==i.COLOR_ATTACHMENT0){for(let lt=0,dt=nt.length;lt<dt;lt++)G[lt]=i.COLOR_ATTACHMENT0+lt;G.length=nt.length,rt=!0}}else G[0]!==i.BACK&&(G[0]=i.BACK,rt=!0);rt&&i.drawBuffers(G)}function Ht(E){return S!==E?(i.useProgram(E),S=E,!0):!1}let Kt={[Wi]:i.FUNC_ADD,[Fu]:i.FUNC_SUBTRACT,[Bu]:i.FUNC_REVERSE_SUBTRACT};Kt[ku]=i.MIN,Kt[zu]=i.MAX;let at={[Gu]:i.ZERO,[Vu]:i.ONE,[Hu]:i.SRC_COLOR,[bc]:i.SRC_ALPHA,[ju]:i.SRC_ALPHA_SATURATE,[qu]:i.DST_COLOR,[Xu]:i.DST_ALPHA,[Wu]:i.ONE_MINUS_SRC_COLOR,[Ec]:i.ONE_MINUS_SRC_ALPHA,[Yu]:i.ONE_MINUS_DST_COLOR,[$u]:i.ONE_MINUS_DST_ALPHA,[Zu]:i.CONSTANT_COLOR,[Ju]:i.ONE_MINUS_CONSTANT_COLOR,[Ku]:i.CONSTANT_ALPHA,[Qu]:i.ONE_MINUS_CONSTANT_ALPHA};function mt(E,F,G,rt,nt,lt,dt,Ct,ht,bt){if(E===Hi){_===!0&&(Ft(i.BLEND),_=!1);return}if(_===!1&&(St(i.BLEND),_=!0),E!==Ou){if(E!==g||bt!==N){if((M!==Wi||I!==Wi)&&(i.blendEquation(i.FUNC_ADD),M=Wi,I=Wi),bt)switch(E){case Ns:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vc:i.blendFunc(i.ONE,i.ONE);break;case Mc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Wt("WebGLState: Invalid blending: ",E);break}else switch(E){case Ns:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Mc:Wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sc:Wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Wt("WebGLState: Invalid blending: ",E);break}R=null,b=null,P=null,y=null,A.set(0,0,0),X=0,g=E,N=bt}return}nt=nt||F,lt=lt||G,dt=dt||rt,(F!==M||nt!==I)&&(i.blendEquationSeparate(Kt[F],Kt[nt]),M=F,I=nt),(G!==R||rt!==b||lt!==P||dt!==y)&&(i.blendFuncSeparate(at[G],at[rt],at[lt],at[dt]),R=G,b=rt,P=lt,y=dt),(Ct.equals(A)===!1||ht!==X)&&(i.blendColor(Ct.r,Ct.g,Ct.b,ht),A.copy(Ct),X=ht),g=E,N=!1}function gt(E,F){E.side===bn?Ft(i.CULL_FACE):St(i.CULL_FACE);let G=E.side===Ke;F&&(G=!G),At(G),E.blending===Ns&&E.transparent===!1?mt(Hi):mt(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),a.setFunc(E.depthFunc),a.setTest(E.depthTest),a.setMask(E.depthWrite),r.setMask(E.colorWrite);let rt=E.stencilWrite;o.setTest(rt),rt&&(o.setMask(E.stencilWriteMask),o.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),o.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),Dt(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?St(i.SAMPLE_ALPHA_TO_COVERAGE):Ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function At(E){z!==E&&(E?i.frontFace(i.CW):i.frontFace(i.CCW),z=E)}function _t(E){E!==Du?(St(i.CULL_FACE),E!==Y&&(E===yc?i.cullFace(i.BACK):E===Nu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ft(i.CULL_FACE),Y=E}function Xt(E){E!==Q&&(j&&i.lineWidth(E),Q=E)}function Dt(E,F,G){E?(St(i.POLYGON_OFFSET_FILL),(L!==F||$!==G)&&(L=F,$=G,a.getReversed()&&(F=-F,G=-G),i.polygonOffset(F,G))):Ft(i.POLYGON_OFFSET_FILL)}function Qt(E){E?St(i.SCISSOR_TEST):Ft(i.SCISSOR_TEST)}function te(E){E===void 0&&(E=i.TEXTURE0+J-1),it!==E&&(i.activeTexture(E),it=E)}function le(E,F,G){G===void 0&&(it===null?G=i.TEXTURE0+J-1:G=it);let rt=ct[G];rt===void 0&&(rt={type:void 0,texture:void 0},ct[G]=rt),(rt.type!==E||rt.texture!==F)&&(it!==G&&(i.activeTexture(G),it=G),i.bindTexture(E,F||kt[E]),rt.type=E,rt.texture=F)}function H(){let E=ct[it];E!==void 0&&E.type!==void 0&&(i.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)}function he(){try{i.compressedTexImage2D(...arguments)}catch(E){Wt("WebGLState:",E)}}function ee(){try{i.compressedTexImage3D(...arguments)}catch(E){Wt("WebGLState:",E)}}function xe(){try{i.texSubImage2D(...arguments)}catch(E){Wt("WebGLState:",E)}}function xt(){try{i.texSubImage3D(...arguments)}catch(E){Wt("WebGLState:",E)}}function Te(){try{i.compressedTexSubImage2D(...arguments)}catch(E){Wt("WebGLState:",E)}}function zt(){try{i.compressedTexSubImage3D(...arguments)}catch(E){Wt("WebGLState:",E)}}function B(){try{i.texStorage2D(...arguments)}catch(E){Wt("WebGLState:",E)}}function u(){try{i.texStorage3D(...arguments)}catch(E){Wt("WebGLState:",E)}}function h(){try{i.texImage2D(...arguments)}catch(E){Wt("WebGLState:",E)}}function v(){try{i.texImage3D(...arguments)}catch(E){Wt("WebGLState:",E)}}function C(E){return m[E]!==void 0?m[E]:i.getParameter(E)}function T(E,F){m[E]!==F&&(i.pixelStorei(E,F),m[E]=F)}function k(E){st.equals(E)===!1&&(i.scissor(E.x,E.y,E.z,E.w),st.copy(E))}function O(E){Mt.equals(E)===!1&&(i.viewport(E.x,E.y,E.z,E.w),Mt.copy(E))}function U(E,F){let G=c.get(F);G===void 0&&(G=new WeakMap,c.set(F,G));let rt=G.get(E);rt===void 0&&(rt=i.getUniformBlockIndex(F,E.name),i.uniformBlockBinding(F,rt,rt),G.set(E,rt))}function D(E,F,G){let nt=c.get(F).get(E);l[nt]!==G&&(i.bindBufferBase(i.UNIFORM_BUFFER,nt,G),l[nt]=G)}function K(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},m={},it=null,ct={},f={},l={},p=new WeakMap,x=[],S=null,_=!1,g=null,M=null,R=null,b=null,I=null,P=null,y=null,A=new Zt(0,0,0),X=0,N=!1,z=null,Y=null,Q=null,L=null,$=null,st.set(0,0,i.canvas.width,i.canvas.height),Mt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:St,disable:Ft,bindFramebuffer:_e,drawBuffers:Gt,useProgram:Ht,setBlending:mt,setMaterial:gt,setFlipSided:At,setCullFace:_t,setLineWidth:Xt,setPolygonOffset:Dt,setScissorTest:Qt,activeTexture:te,bindTexture:le,unbindTexture:H,compressedTexImage2D:he,compressedTexImage3D:ee,texImage2D:h,texImage3D:v,pixelStorei:T,getParameter:C,updateUBOMapping:U,uniformBlockBinding:D,texStorage2D:B,texStorage3D:u,texSubImage2D:xe,texSubImage3D:xt,compressedTexSubImage2D:Te,compressedTexSubImage3D:zt,scissor:k,viewport:O,reset:K}}function hy(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ft,d=new WeakMap,m=new Set,f,p=new WeakMap,x=new Set,S=new FinalizationRegistry(u=>x.delete(u)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(u,h){return _?new OffscreenCanvas(u,h):lr("canvas")}function M(u,h,v){let C=1,T=B(u);if((T.width>v||T.height>v)&&(C=v/Math.max(T.width,T.height)),C<1)if(typeof HTMLImageElement<"u"&&u instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&u instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&u instanceof ImageBitmap||typeof VideoFrame<"u"&&u instanceof VideoFrame){let k=Math.floor(C*T.width),O=Math.floor(C*T.height);f===void 0&&(f=g(k,O));let U=h?g(k,O):f;return U.width=k,U.height=O,U.getContext("2d").drawImage(u,0,0,k,O),Vt("WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+k+"x"+O+")."),U}else return"data"in u&&Vt("WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),u;return u}function R(u){return u.generateMipmaps}function b(u){i.generateMipmap(u)}function I(u){return u.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:u.isWebGL3DRenderTarget?i.TEXTURE_3D:u.isWebGLArrayRenderTarget||u.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function P(u,h,v,C,T,k=!1){if(u!==null){if(i[u]!==void 0)return i[u];Vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+u+"'")}let O;C&&(O=t.get("EXT_texture_norm16"),O||Vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let U=h;if(h===i.RED&&(v===i.FLOAT&&(U=i.R32F),v===i.HALF_FLOAT&&(U=i.R16F),v===i.UNSIGNED_BYTE&&(U=i.R8),v===i.UNSIGNED_SHORT&&O&&(U=O.R16_EXT),v===i.SHORT&&O&&(U=O.R16_SNORM_EXT)),h===i.RED_INTEGER&&(v===i.UNSIGNED_BYTE&&(U=i.R8UI),v===i.UNSIGNED_SHORT&&(U=i.R16UI),v===i.UNSIGNED_INT&&(U=i.R32UI),v===i.BYTE&&(U=i.R8I),v===i.SHORT&&(U=i.R16I),v===i.INT&&(U=i.R32I)),h===i.RG&&(v===i.FLOAT&&(U=i.RG32F),v===i.HALF_FLOAT&&(U=i.RG16F),v===i.UNSIGNED_BYTE&&(U=i.RG8),v===i.UNSIGNED_SHORT&&O&&(U=O.RG16_EXT),v===i.SHORT&&O&&(U=O.RG16_SNORM_EXT)),h===i.RG_INTEGER&&(v===i.UNSIGNED_BYTE&&(U=i.RG8UI),v===i.UNSIGNED_SHORT&&(U=i.RG16UI),v===i.UNSIGNED_INT&&(U=i.RG32UI),v===i.BYTE&&(U=i.RG8I),v===i.SHORT&&(U=i.RG16I),v===i.INT&&(U=i.RG32I)),h===i.RGB_INTEGER&&(v===i.UNSIGNED_BYTE&&(U=i.RGB8UI),v===i.UNSIGNED_SHORT&&(U=i.RGB16UI),v===i.UNSIGNED_INT&&(U=i.RGB32UI),v===i.BYTE&&(U=i.RGB8I),v===i.SHORT&&(U=i.RGB16I),v===i.INT&&(U=i.RGB32I)),h===i.RGBA_INTEGER&&(v===i.UNSIGNED_BYTE&&(U=i.RGBA8UI),v===i.UNSIGNED_SHORT&&(U=i.RGBA16UI),v===i.UNSIGNED_INT&&(U=i.RGBA32UI),v===i.BYTE&&(U=i.RGBA8I),v===i.SHORT&&(U=i.RGBA16I),v===i.INT&&(U=i.RGBA32I)),h===i.RGB&&(v===i.UNSIGNED_SHORT&&O&&(U=O.RGB16_EXT),v===i.SHORT&&O&&(U=O.RGB16_SNORM_EXT),v===i.UNSIGNED_INT_5_9_9_9_REV&&(U=i.RGB9_E5),v===i.UNSIGNED_INT_10F_11F_11F_REV&&(U=i.R11F_G11F_B10F)),h===i.RGBA){let D=k?or:se.getTransfer(T);v===i.FLOAT&&(U=i.RGBA32F),v===i.HALF_FLOAT&&(U=i.RGBA16F),v===i.UNSIGNED_BYTE&&(U=D===pe?i.SRGB8_ALPHA8:i.RGBA8),v===i.UNSIGNED_SHORT&&O&&(U=O.RGBA16_EXT),v===i.SHORT&&O&&(U=O.RGBA16_SNORM_EXT),v===i.UNSIGNED_SHORT_4_4_4_4&&(U=i.RGBA4),v===i.UNSIGNED_SHORT_5_5_5_1&&(U=i.RGB5_A1)}return(U===i.R16F||U===i.R32F||U===i.RG16F||U===i.RG32F||U===i.RGBA16F||U===i.RGBA32F)&&t.get("EXT_color_buffer_float"),U}function y(u,h){let v;return u?h===null||h===Dn||h===$i?v=i.DEPTH24_STENCIL8:h===Nn?v=i.DEPTH32F_STENCIL8:h===Os&&(v=i.DEPTH24_STENCIL8,Vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):h===null||h===Dn||h===$i?v=i.DEPTH_COMPONENT24:h===Nn?v=i.DEPTH_COMPONENT32F:h===Os&&(v=i.DEPTH_COMPONENT16),v}function A(u,h){return R(u)===!0||u.isFramebufferTexture&&u.minFilter!==Be&&u.minFilter!==Je?Math.log2(Math.max(h.width,h.height))+1:u.mipmaps.length>0?u.mipmaps.length:u.isCompressedTexture&&Array.isArray(u.image)?h.mipmaps.length:1}function X(u){let h=new WeakRef(u);n.get(u).__ref=h,x.add(h),S.register(u,h,h)}function N(u){let h=n.get(u).__ref;h!==void 0&&(x.delete(h),S.unregister(h))}function z(u){Q(u.target)}function Y(u){L(u.target)}function Q(u){u.removeEventListener("dispose",z),N(u),J(u),u.isVideoTexture&&d.delete(u),u.isHTMLTexture&&m.delete(u)}function L(u){u.removeEventListener("dispose",Y),N(u),ut(u)}function $(){for(let u of x){let h=u.deref();h!==void 0&&(h.isRenderTarget===!0?L(h):Q(h))}x.clear(),m.clear()}function J(u){let h=n.get(u);if(h.__webglInit===void 0)return;let v=u.source,C=p.get(v);if(C){let T=C[h.__cacheKey];T.usedTimes--,T.usedTimes===0&&j(u),Object.keys(C).length===0&&p.delete(v)}n.remove(u)}function j(u){let h=n.get(u);i.deleteTexture(h.__webglTexture);let v=u.source,C=p.get(v);delete C[h.__cacheKey],a.memory.textures--}function ut(u){let h=n.get(u);h.__depthDisposeCallback&&h.__depthDisposeCallback();let v=u.depthTexture;if(v&&v.renderTarget===u&&Q(v),u.isWebGLCubeRenderTarget)for(let T=0;T<6;T++){if(Array.isArray(h.__webglFramebuffer[T]))for(let k=0;k<h.__webglFramebuffer[T].length;k++)i.deleteFramebuffer(h.__webglFramebuffer[T][k]);else i.deleteFramebuffer(h.__webglFramebuffer[T]);h.__webglDepthbuffer&&i.deleteRenderbuffer(h.__webglDepthbuffer[T])}else{if(Array.isArray(h.__webglFramebuffer))for(let T=0;T<h.__webglFramebuffer.length;T++)i.deleteFramebuffer(h.__webglFramebuffer[T]);else i.deleteFramebuffer(h.__webglFramebuffer);if(h.__webglDepthbuffer&&i.deleteRenderbuffer(h.__webglDepthbuffer),h.__webglMultisampledFramebuffer&&i.deleteFramebuffer(h.__webglMultisampledFramebuffer),h.__webglColorRenderbuffer)for(let T=0;T<h.__webglColorRenderbuffer.length;T++)h.__webglColorRenderbuffer[T]&&i.deleteRenderbuffer(h.__webglColorRenderbuffer[T]);h.__webglDepthRenderbuffer&&i.deleteRenderbuffer(h.__webglDepthRenderbuffer)}let C=u.textures;for(let T=0,k=C.length;T<k;T++){let O=n.get(C[T]);O.__webglTexture&&(i.deleteTexture(O.__webglTexture),a.memory.textures--),n.remove(C[T])}n.remove(u)}let et=0;function it(){et=0}function ct(){return et}function Rt(u){et=u}function Ot(){let u=et;return u>=s.maxTextures&&Vt("WebGLTextures: Trying to use "+(u+1)+" texture units while this GPU supports only "+s.maxTextures),et+=1,u}function st(u){let h=[];return h.push(u.wrapS),h.push(u.wrapT),h.push(u.wrapR||0),h.push(u.magFilter),h.push(u.minFilter),h.push(u.anisotropy),h.push(u.internalFormat),h.push(u.format),h.push(u.type),h.push(u.generateMipmaps),h.push(u.mipmapsAutoUpdate),h.push(u.premultiplyAlpha),h.push(u.flipY),h.push(u.unpackAlignment),h.push(u.colorSpace),h.join()}function Mt(u,h){let v=n.get(u);if(u.isVideoTexture&&Te(u),u.isRenderTargetTexture===!1&&u.isExternalTexture!==!0&&u.version>0&&v.__version!==u.version){let C=u.image;if(C===null)Vt("WebGLRenderer: Texture marked for update but no image data found.");else if(C.complete===!1)Vt("WebGLRenderer: Texture marked for update but image is incomplete");else{gt(v,u,h);return}}else u.isExternalTexture&&(v.__webglTexture=u.sourceTexture?u.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,v.__webglTexture,i.TEXTURE0+h)}function wt(u,h){let v=n.get(u);if(u.isRenderTargetTexture===!1&&u.version>0&&v.__version!==u.version){gt(v,u,h);return}else u.isExternalTexture&&(v.__webglTexture=u.sourceTexture?u.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,v.__webglTexture,i.TEXTURE0+h)}function kt(u,h){let v=n.get(u);if(u.isRenderTargetTexture===!1&&u.version>0&&v.__version!==u.version){gt(v,u,h);return}e.bindTexture(i.TEXTURE_3D,v.__webglTexture,i.TEXTURE0+h)}function St(u,h){let v=n.get(u);if(u.version>0&&v.__version!==u.version){At(v,u,h);return}e.bindTexture(i.TEXTURE_CUBE_MAP,v.__webglTexture,i.TEXTURE0+h)}let Ft={[qa]:i.REPEAT,[Gn]:i.CLAMP_TO_EDGE,[Ya]:i.MIRRORED_REPEAT},_e={[Be]:i.NEAREST,[nd]:i.NEAREST_MIPMAP_NEAREST,[Ur]:i.NEAREST_MIPMAP_LINEAR,[Je]:i.LINEAR,[Io]:i.LINEAR_MIPMAP_NEAREST,[li]:i.LINEAR_MIPMAP_LINEAR},Gt={[ad]:i.NEVER,[Hc]:i.ALWAYS,[od]:i.LESS,[Gc]:i.LEQUAL,[ld]:i.EQUAL,[Vc]:i.GEQUAL,[cd]:i.GREATER,[hd]:i.NOTEQUAL};function Ht(u,h){if(h.type===Nn&&t.has("OES_texture_float_linear")===!1&&(h.magFilter===Je||h.magFilter===Io||h.magFilter===Ur||h.magFilter===li||h.minFilter===Je||h.minFilter===Io||h.minFilter===Ur||h.minFilter===li)&&Vt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(u,i.TEXTURE_WRAP_S,Ft[h.wrapS]),i.texParameteri(u,i.TEXTURE_WRAP_T,Ft[h.wrapT]),(u===i.TEXTURE_3D||u===i.TEXTURE_2D_ARRAY)&&i.texParameteri(u,i.TEXTURE_WRAP_R,Ft[h.wrapR]),i.texParameteri(u,i.TEXTURE_MAG_FILTER,_e[h.magFilter]),i.texParameteri(u,i.TEXTURE_MIN_FILTER,_e[h.minFilter]),h.compareFunction&&(i.texParameteri(u,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(u,i.TEXTURE_COMPARE_FUNC,Gt[h.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(h.magFilter===Be||h.minFilter!==Ur&&h.minFilter!==li||h.type===Nn&&t.has("OES_texture_float_linear")===!1)return;if(h.anisotropy>1||n.get(h).__currentAnisotropy){let v=t.get("EXT_texture_filter_anisotropic");i.texParameterf(u,v.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(h.anisotropy,s.getMaxAnisotropy())),n.get(h).__currentAnisotropy=h.anisotropy}}}function Kt(u,h){let v=!1;u.__webglInit===void 0&&(u.__webglInit=!0,h.addEventListener("dispose",z),X(h));let C=h.source,T=p.get(C);T===void 0&&(T={},p.set(C,T));let k=st(h);if(k!==u.__cacheKey){T[k]===void 0&&(T[k]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,v=!0),T[k].usedTimes++;let O=T[u.__cacheKey];O!==void 0&&(T[u.__cacheKey].usedTimes--,O.usedTimes===0&&j(h)),u.__cacheKey=k,u.__webglTexture=T[k].texture}return v}function at(u,h,v){return Math.floor(Math.floor(u/v)/h)}function mt(u,h,v,C){let k=u.updateRanges;if(k.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,h.width,h.height,v,C,h.data);else{k.sort((E,F)=>E.start-F.start);let O=0;for(let E=1;E<k.length;E++){let F=k[O],G=k[E],rt=F.start+F.count,nt=at(G.start,h.width,4),lt=at(F.start,h.width,4);G.start<=rt+1&&nt===lt&&at(G.start+G.count-1,h.width,4)===nt?F.count=Math.max(F.count,G.start+G.count-F.start):(++O,k[O]=G)}k.length=O+1;let U=e.getParameter(i.UNPACK_ROW_LENGTH),D=e.getParameter(i.UNPACK_SKIP_PIXELS),K=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,h.width);for(let E=0,F=k.length;E<F;E++){let G=k[E],rt=Math.floor(G.start/4),nt=Math.ceil(G.count/4),lt=rt%h.width,dt=Math.floor(rt/h.width),Ct=nt,ht=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(i.UNPACK_SKIP_ROWS,dt),e.texSubImage2D(i.TEXTURE_2D,0,lt,dt,Ct,ht,v,C,h.data)}u.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,U),e.pixelStorei(i.UNPACK_SKIP_PIXELS,D),e.pixelStorei(i.UNPACK_SKIP_ROWS,K)}}function gt(u,h,v){let C=i.TEXTURE_2D;(h.isDataArrayTexture||h.isCompressedArrayTexture)&&(C=i.TEXTURE_2D_ARRAY),h.isData3DTexture&&(C=i.TEXTURE_3D);let T=Kt(u,h),k=h.source;e.bindTexture(C,u.__webglTexture,i.TEXTURE0+v);let O=n.get(k);if(k.version!==O.__version||T===!0){if(e.activeTexture(i.TEXTURE0+v),(typeof ImageBitmap<"u"&&h.image instanceof ImageBitmap)===!1){let ht=se.getPrimaries(se.workingColorSpace),bt=h.colorSpace===hi?null:se.getPrimaries(h.colorSpace),Ut=h.colorSpace===hi||ht===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,h.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut)}e.pixelStorei(i.UNPACK_ALIGNMENT,h.unpackAlignment);let D=M(h.image,!1,s.maxTextureSize);D=zt(h,D);let K=r.convert(h.format,h.colorSpace),E=r.convert(h.type),F=P(h.internalFormat,K,E,h.normalized,h.colorSpace,h.isVideoTexture);Ht(C,h);let G,rt=h.mipmaps,nt=h.isVideoTexture!==!0,lt=O.__version===void 0||T===!0,dt=k.dataReady,Ct=A(h,D);if(h.isDepthTexture)F=y(h.format===ci,h.type),lt&&(nt?e.texStorage2D(i.TEXTURE_2D,1,F,D.width,D.height):e.texImage2D(i.TEXTURE_2D,0,F,D.width,D.height,0,K,E,null));else if(h.isDataTexture)if(rt.length>0){nt&&lt&&e.texStorage2D(i.TEXTURE_2D,Ct,F,rt[0].width,rt[0].height);for(let ht=0,bt=rt.length;ht<bt;ht++)G=rt[ht],nt?dt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,G.width,G.height,K,E,G.data):e.texImage2D(i.TEXTURE_2D,ht,F,G.width,G.height,0,K,E,G.data);h.generateMipmaps=!1}else nt?(lt&&e.texStorage2D(i.TEXTURE_2D,Ct,F,D.width,D.height),dt&&mt(h,D,K,E)):e.texImage2D(i.TEXTURE_2D,0,F,D.width,D.height,0,K,E,D.data);else if(h.isCompressedTexture)if(h.isCompressedArrayTexture){nt&&lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,F,rt[0].width,rt[0].height,D.depth);for(let ht=0,bt=rt.length;ht<bt;ht++)if(G=rt[ht],h.format!==On)if(K!==null)if(nt){if(dt)if(h.layerUpdates.size>0){let Ut=th(G.width,G.height,h.format,h.type);for(let pt of h.layerUpdates){let Yt=G.data.subarray(pt*Ut/G.data.BYTES_PER_ELEMENT,(pt+1)*Ut/G.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,pt,G.width,G.height,1,K,Yt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,G.width,G.height,D.depth,K,G.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ht,F,G.width,G.height,D.depth,0,G.data,0,0);else Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else nt?dt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,G.width,G.height,D.depth,K,E,G.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ht,F,G.width,G.height,D.depth,0,K,E,G.data);h.layerUpdates.size>0&&h.clearLayerUpdates()}else{nt&&lt&&e.texStorage2D(i.TEXTURE_2D,Ct,F,rt[0].width,rt[0].height);for(let ht=0,bt=rt.length;ht<bt;ht++)G=rt[ht],h.format!==On?K!==null?nt?dt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ht,0,0,G.width,G.height,K,G.data):e.compressedTexImage2D(i.TEXTURE_2D,ht,F,G.width,G.height,0,G.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?dt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,G.width,G.height,K,E,G.data):e.texImage2D(i.TEXTURE_2D,ht,F,G.width,G.height,0,K,E,G.data)}else if(h.isDataArrayTexture)if(nt){if(lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,F,D.width,D.height,D.depth),dt)if(h.layerUpdates.size>0){let ht=th(D.width,D.height,h.format,h.type);for(let bt of h.layerUpdates){let Ut=D.data.subarray(bt*ht/D.data.BYTES_PER_ELEMENT,(bt+1)*ht/D.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,bt,D.width,D.height,1,K,E,Ut)}h.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,D.width,D.height,D.depth,K,E,D.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,F,D.width,D.height,D.depth,0,K,E,D.data);else if(h.isData3DTexture)nt?(lt&&e.texStorage3D(i.TEXTURE_3D,Ct,F,D.width,D.height,D.depth),dt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,D.width,D.height,D.depth,K,E,D.data)):e.texImage3D(i.TEXTURE_3D,0,F,D.width,D.height,D.depth,0,K,E,D.data);else if(h.isFramebufferTexture){if(lt)if(nt)e.texStorage2D(i.TEXTURE_2D,Ct,F,D.width,D.height);else{let ht=D.width,bt=D.height;for(let Ut=0;Ut<Ct;Ut++)e.texImage2D(i.TEXTURE_2D,Ut,F,ht,bt,0,K,E,null),ht>>=1,bt>>=1}}else if(h.isHTMLTexture){if("texElementImage2D"in i){let ht=i.canvas;if(ht.hasAttribute("layoutsubtree")||ht.setAttribute("layoutsubtree","true"),D.parentNode!==ht){ht.appendChild(D),m.add(h),ht.onpaint=bt=>{let Ut=bt.changedElements;for(let pt of m)Ut.includes(pt.image)&&(pt.needsUpdate=!0)},ht.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,D);else{let Ut=i.RGBA,pt=i.RGBA,Yt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ut,pt,Yt,D)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(rt.length>0){if(nt&&lt){let ht=B(rt[0]);e.texStorage2D(i.TEXTURE_2D,Ct,F,ht.width,ht.height)}for(let ht=0,bt=rt.length;ht<bt;ht++)G=rt[ht],nt?dt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,K,E,G):e.texImage2D(i.TEXTURE_2D,ht,F,K,E,G);h.generateMipmaps=!1}else if(nt){if(lt){let ht=B(D);e.texStorage2D(i.TEXTURE_2D,Ct,F,ht.width,ht.height)}dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,K,E,D)}else e.texImage2D(i.TEXTURE_2D,0,F,K,E,D);R(h)&&h.mipmapsAutoUpdate===!0&&b(C),O.__version=k.version,h.onUpdate&&h.onUpdate(h)}u.__version=h.version}function At(u,h,v){if(h.image.length!==6)return;let C=Kt(u,h),T=h.source;e.bindTexture(i.TEXTURE_CUBE_MAP,u.__webglTexture,i.TEXTURE0+v);let k=n.get(T);if(T.version!==k.__version||C===!0){e.activeTexture(i.TEXTURE0+v);let O=se.getPrimaries(se.workingColorSpace),U=h.colorSpace===hi?null:se.getPrimaries(h.colorSpace),D=h.colorSpace===hi||O===U?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,h.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,h.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,D);let K=h.isCompressedTexture||h.image[0].isCompressedTexture,E=h.image[0]&&h.image[0].isDataTexture,F=[];for(let pt=0;pt<6;pt++)!K&&!E?F[pt]=M(h.image[pt],!0,s.maxCubemapSize):F[pt]=E?h.image[pt].image:h.image[pt],F[pt]=zt(h,F[pt]);let G=F[0],rt=r.convert(h.format,h.colorSpace),nt=r.convert(h.type),lt=P(h.internalFormat,rt,nt,h.normalized,h.colorSpace),dt=h.isVideoTexture!==!0,Ct=k.__version===void 0||C===!0,ht=T.dataReady,bt=A(h,G);Ht(i.TEXTURE_CUBE_MAP,h);let Ut;if(h.isDepthTexture){if(lt=y(h.format===ci,h.type),Ct)if(dt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,lt,G.width,G.height);else for(let pt=0;pt<6;pt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,lt,G.width,G.height,0,rt,nt,null)}else if(K){dt&&Ct&&e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,lt,G.width,G.height);for(let pt=0;pt<6;pt++){Ut=F[pt].mipmaps;for(let Yt=0;Yt<Ut.length;Yt++){let re=Ut[Yt];h.format!==On?rt!==null?dt?ht&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Yt,0,0,re.width,re.height,rt,re.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Yt,lt,re.width,re.height,0,re.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):dt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Yt,0,0,re.width,re.height,rt,nt,re.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Yt,lt,re.width,re.height,0,rt,nt,re.data)}}}else{if(Ut=h.mipmaps,dt&&Ct){Ut.length>0&&bt++;let pt=B(F[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,lt,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(E){dt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,F[pt].width,F[pt].height,rt,nt,F[pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,lt,F[pt].width,F[pt].height,0,rt,nt,F[pt].data);for(let Yt=0;Yt<Ut.length;Yt++){let Ce=Ut[Yt].image[pt].image;dt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Yt+1,0,0,Ce.width,Ce.height,rt,nt,Ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Yt+1,lt,Ce.width,Ce.height,0,rt,nt,Ce.data)}}else{dt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,rt,nt,F[pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,lt,rt,nt,F[pt]);for(let Yt=0;Yt<Ut.length;Yt++){let re=Ut[Yt];dt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Yt+1,0,0,rt,nt,re.image[pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Yt+1,lt,rt,nt,re.image[pt])}}}R(h)&&h.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),k.__version=T.version,h.onUpdate&&h.onUpdate(h)}u.__version=h.version}function _t(u,h,v,C,T,k){let O=r.convert(v.format,v.colorSpace),U=r.convert(v.type),D=P(v.internalFormat,O,U,v.normalized,v.colorSpace),K=n.get(h),E=n.get(v);if(E.__renderTarget=h,!K.__hasExternalTextures){let F=Math.max(1,h.width>>k),G=Math.max(1,h.height>>k);T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY?e.texImage3D(T,k,D,F,G,h.depth,0,O,U,null):e.texImage2D(T,k,D,F,G,0,O,U,null)}e.bindFramebuffer(i.FRAMEBUFFER,u),xt(h)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,C,T,E.__webglTexture,0,xe(h)):(T===i.TEXTURE_2D||T>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&T<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,C,T,E.__webglTexture,k),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(u,h,v){if(i.bindRenderbuffer(i.RENDERBUFFER,u),h.depthBuffer){let C=h.depthTexture,T=C&&C.isDepthTexture?C.type:null,k=y(h.stencilBuffer,T),O=h.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xt(h)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe(h),k,h.width,h.height):v?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe(h),k,h.width,h.height):i.renderbufferStorage(i.RENDERBUFFER,k,h.width,h.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,O,i.RENDERBUFFER,u)}else{let C=h.textures;for(let T=0;T<C.length;T++){let k=C[T],O=r.convert(k.format,k.colorSpace),U=r.convert(k.type),D=P(k.internalFormat,O,U,k.normalized,k.colorSpace);xt(h)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe(h),D,h.width,h.height):v?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe(h),D,h.width,h.height):i.renderbufferStorage(i.RENDERBUFFER,D,h.width,h.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Dt(u,h,v){let C=h.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,u),!(h.depthTexture&&h.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let T=n.get(h.depthTexture);T.__renderTarget=h;let k=C?h.depthTexture.image[0]:h.depthTexture.image;(!T.__webglTexture||k.width!==h.width||k.height!==h.height)&&(k.width=h.width,k.height=h.height,h.depthTexture.needsUpdate=!0),C?St(h.depthTexture,0):Mt(h.depthTexture,0);let O=T.__webglTexture,U=xe(h),D=C?i.TEXTURE_CUBE_MAP_POSITIVE_X+v:i.TEXTURE_2D,K=h.depthTexture.format===ci?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(h.depthTexture.format===si)xt(h)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,D,O,0,U):i.framebufferTexture2D(i.FRAMEBUFFER,K,D,O,0);else if(h.depthTexture.format===ci)xt(h)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,D,O,0,U):i.framebufferTexture2D(i.FRAMEBUFFER,K,D,O,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qt(u){let h=n.get(u),v=u.isWebGLCubeRenderTarget===!0;if(h.__boundDepthTexture!==u.depthTexture){let C=u.depthTexture;if(h.__depthDisposeCallback&&h.__depthDisposeCallback(),C){let T=()=>{delete h.__boundDepthTexture,delete h.__depthDisposeCallback,C.removeEventListener("dispose",T)};C.addEventListener("dispose",T),h.__depthDisposeCallback=T}h.__boundDepthTexture=C}if(u.depthTexture&&!h.__autoAllocateDepthBuffer)if(v)for(let C=0;C<6;C++)Dt(h.__webglFramebuffer[C],u,C);else u.texture.mipmaps.length>0?Dt(h.__webglFramebuffer[0],u,0):Dt(h.__webglFramebuffer,u,0);else if(v){h.__webglDepthbuffer=[];for(let C=0;C<6;C++)if(e.bindFramebuffer(i.FRAMEBUFFER,h.__webglFramebuffer[C]),h.__webglDepthbuffer[C]===void 0)h.__webglDepthbuffer[C]=i.createRenderbuffer(),Xt(h.__webglDepthbuffer[C],u,!1);else{let T=u.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=h.__webglDepthbuffer[C];i.bindRenderbuffer(i.RENDERBUFFER,k),i.framebufferRenderbuffer(i.FRAMEBUFFER,T,i.RENDERBUFFER,k)}}else if(u.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,h.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,h.__webglFramebuffer),h.__webglDepthbuffer===void 0)h.__webglDepthbuffer=i.createRenderbuffer(),Xt(h.__webglDepthbuffer,u,!1);else{let T=u.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=h.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,k),i.framebufferRenderbuffer(i.FRAMEBUFFER,T,i.RENDERBUFFER,k)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function te(u,h,v){let C=n.get(u);h!==void 0&&_t(C.__webglFramebuffer,u,u.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),v!==void 0&&Qt(u)}function le(u){let h=u.texture,v=n.get(u),C=n.get(h);u.addEventListener("dispose",Y),X(u);let T=u.textures,k=u.isWebGLCubeRenderTarget===!0,O=T.length>1;if(O||(C.__webglTexture===void 0&&(C.__webglTexture=i.createTexture()),C.__version=h.version,a.memory.textures++),k){v.__webglFramebuffer=[];for(let U=0;U<6;U++)if(h.mipmaps.length>0){v.__webglFramebuffer[U]=[];for(let D=0;D<h.mipmaps.length;D++)v.__webglFramebuffer[U][D]=i.createFramebuffer()}else v.__webglFramebuffer[U]=i.createFramebuffer()}else{if(h.mipmaps.length>0){v.__webglFramebuffer=[];for(let U=0;U<h.mipmaps.length;U++)v.__webglFramebuffer[U]=i.createFramebuffer()}else v.__webglFramebuffer=i.createFramebuffer();if(O)for(let U=0,D=T.length;U<D;U++){let K=n.get(T[U]);K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture(),a.memory.textures++)}if(u.samples>0&&xt(u)===!1){v.__webglMultisampledFramebuffer=i.createFramebuffer(),v.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,v.__webglMultisampledFramebuffer);for(let U=0;U<T.length;U++){let D=T[U];v.__webglColorRenderbuffer[U]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,v.__webglColorRenderbuffer[U]);let K=r.convert(D.format,D.colorSpace),E=r.convert(D.type),F=P(D.internalFormat,K,E,D.normalized,D.colorSpace,u.isXRRenderTarget===!0),G=xe(u);i.renderbufferStorageMultisample(i.RENDERBUFFER,G,F,u.width,u.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+U,i.RENDERBUFFER,v.__webglColorRenderbuffer[U])}i.bindRenderbuffer(i.RENDERBUFFER,null),u.depthBuffer&&(v.__webglDepthRenderbuffer=i.createRenderbuffer(),Xt(v.__webglDepthRenderbuffer,u,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(k){e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture),Ht(i.TEXTURE_CUBE_MAP,h);for(let U=0;U<6;U++)if(h.mipmaps.length>0)for(let D=0;D<h.mipmaps.length;D++)_t(v.__webglFramebuffer[U][D],u,h,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+U,D);else _t(v.__webglFramebuffer[U],u,h,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+U,0);R(h)?b(i.TEXTURE_CUBE_MAP):h.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,h.mipmaps.length-1),e.unbindTexture()}else if(O){for(let U=0,D=T.length;U<D;U++){let K=T[U],E=n.get(K),F=i.TEXTURE_2D;(u.isWebGL3DRenderTarget||u.isWebGLArrayRenderTarget)&&(F=u.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(F,E.__webglTexture),Ht(F,K),_t(v.__webglFramebuffer,u,K,i.COLOR_ATTACHMENT0+U,F,0),R(K)&&b(F)}e.unbindTexture()}else{let U=i.TEXTURE_2D;if((u.isWebGL3DRenderTarget||u.isWebGLArrayRenderTarget)&&(U=u.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(U,C.__webglTexture),Ht(U,h),h.mipmaps.length>0)for(let D=0;D<h.mipmaps.length;D++)_t(v.__webglFramebuffer[D],u,h,i.COLOR_ATTACHMENT0,U,D);else _t(v.__webglFramebuffer,u,h,i.COLOR_ATTACHMENT0,U,0);R(h)?b(U):h.mipmaps.length>0&&i.texParameteri(U,i.TEXTURE_MAX_LEVEL,h.mipmaps.length-1),e.unbindTexture()}u.depthBuffer&&Qt(u)}function H(u){let h=u.textures;for(let v=0,C=h.length;v<C;v++){let T=h[v];if(R(T)&&T.mipmapsAutoUpdate===!0){let k=I(u),O=n.get(T).__webglTexture;e.bindTexture(k,O),b(k),e.unbindTexture()}}}let he=[];function ee(u){if(u.samples>0){if(xt(u)===!1){let h=u.textures,v=u.width,C=u.height,T=i.COLOR_BUFFER_BIT,k=u.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,O=n.get(u),U=h.length>1;if(U)for(let K=0;K<h.length;K++)e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,O.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,O.__webglMultisampledFramebuffer),u.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,O.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,O.__webglFramebuffer);for(let K=0;K<h.length;K++){if(u.resolveDepthBuffer&&(u.depthBuffer&&(T|=i.DEPTH_BUFFER_BIT),u.stencilBuffer&&u.resolveStencilBuffer&&(T|=i.STENCIL_BUFFER_BIT)),U){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,O.__webglColorRenderbuffer[K]);let E=n.get(h[K]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,E,0)}i.blitFramebuffer(0,0,v,C,0,0,v,C,T,i.NEAREST),l===!0&&(he.length=0,he.push(i.COLOR_ATTACHMENT0+K),u.depthBuffer&&u.storeMultisampledDepthBuffer===!1&&he.push(k),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,he))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),U)for(let K=0;K<h.length;K++){e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,O.__webglColorRenderbuffer[K]);let E=n.get(h[K]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,O.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.TEXTURE_2D,E,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,O.__webglMultisampledFramebuffer)}else if(u.depthBuffer&&u.storeMultisampledDepthBuffer===!1&&l){let h=u.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[h])}}}function xe(u){return Math.min(s.maxSamples,u.samples)}function xt(u){let h=n.get(u);return u.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&h.__useRenderToTexture!==!1}function Te(u){let h=a.render.frame;d.get(u)!==h&&(d.set(u,h),u.update())}function zt(u,h){let v=u.colorSpace,C=u.format,T=u.type;return u.isCompressedTexture===!0||u.isVideoTexture===!0||v!==ar&&v!==hi&&(se.getTransfer(v)===pe?(C!==On||T!==sn)&&Vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Wt("WebGLTextures: Unsupported texture color space:",v)),h}function B(u){return typeof HTMLImageElement<"u"&&u instanceof HTMLImageElement?(c.width=u.naturalWidth||u.width,c.height=u.naturalHeight||u.height):typeof VideoFrame<"u"&&u instanceof VideoFrame?(c.width=u.displayWidth,c.height=u.displayHeight):(c.width=u.width,c.height=u.height),c}this.allocateTextureUnit=Ot,this.resetTextureUnits=it,this.getTextureUnits=ct,this.setTextureUnits=Rt,this.setTexture2D=Mt,this.setTexture2DArray=wt,this.setTexture3D=kt,this.setTextureCube=St,this.rebindTextures=te,this.setupRenderTarget=le,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=xt,this.dispose=$}function uy(i,t){function e(n,s=hi){let r,a=se.getTransfer(s);if(n===sn)return i.UNSIGNED_BYTE;if(n===Lo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Do)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Oc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Fc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nc)return i.BYTE;if(n===Uc)return i.SHORT;if(n===Os)return i.UNSIGNED_SHORT;if(n===Po)return i.INT;if(n===Dn)return i.UNSIGNED_INT;if(n===Nn)return i.FLOAT;if(n===Un)return i.HALF_FLOAT;if(n===Bc)return i.ALPHA;if(n===kc)return i.RGB;if(n===On)return i.RGBA;if(n===si)return i.DEPTH_COMPONENT;if(n===ci)return i.DEPTH_STENCIL;if(n===zc)return i.RED;if(n===No)return i.RED_INTEGER;if(n===Ci)return i.RG;if(n===Uo)return i.RG_INTEGER;if(n===Oo)return i.RGBA_INTEGER;if(n===Or||n===Fr||n===Br||n===kr)if(a===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Or)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Or)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===kr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fo||n===Bo||n===ko||n===zo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Bo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ko)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===zo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Go||n===Vo||n===Ho||n===Wo||n===Xo||n===zr||n===$o)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Go||n===Vo)return a===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ho)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Wo)return r.COMPRESSED_R11_EAC;if(n===Xo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===zr)return r.COMPRESSED_RG11_EAC;if(n===$o)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===qo||n===Yo||n===jo||n===Zo||n===Jo||n===Ko||n===Qo||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===al)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===qo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ko)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===el)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===il)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===al)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ol||n===ll||n===cl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ol)return a===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hl||n===ul||n===Gr||n===dl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===hl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Gr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$i?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var dy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fy=`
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

}`,ph=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new mr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Vn({vertexShader:dy,fragmentShader:fy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Sn(new Er(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mh=class extends Pn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,m=null,f=null,p=null,x=null,S=typeof XRWebGLBinding<"u",_=new ph,g={},M=e.getContextAttributes(),R=null,b=null,I=[],P=[],y=new ft,A=null,X=null,N=new Ze;N.viewport=new be;let z=new Ze;z.viewport=new be;let Y=[N,z],Q=new Ao,L=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let Mt=I[st];return Mt===void 0&&(Mt=new Ts,I[st]=Mt),Mt.getTargetRaySpace()},this.getControllerGrip=function(st){let Mt=I[st];return Mt===void 0&&(Mt=new Ts,I[st]=Mt),Mt.getGripSpace()},this.getHand=function(st){let Mt=I[st];return Mt===void 0&&(Mt=new Ts,I[st]=Mt),Mt.getHandSpace()};function J(st){let Mt=P.indexOf(st.inputSource);if(Mt===-1)return;let wt=I[Mt];wt!==void 0&&(wt.update(st.inputSource,st.frame,c||a),wt.dispatchEvent({type:st.type,data:st.inputSource}))}function j(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",ut);for(let st=0;st<I.length;st++){let Mt=P[st];Mt!==null&&(P[st]=null,I[st].disconnect(Mt))}L=null,$=null,_.reset();for(let st in g)delete g[st];if(t.setRenderTarget(R),p=null,f=null,m=null,s=null,b=null,Ot.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(y.width,y.height,!1),X!==null){let st=X.camera;st.fov=X.fov,st.zoom=X.zoom,st.updateProjectionMatrix(),X=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){r=st,n.isPresenting===!0&&Vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){o=st,n.isPresenting===!0&&Vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(st){c=st},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return m===null&&S&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(st){if(s=st,s!==null){if(R=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",j),s.addEventListener("inputsourceschange",ut),M.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(y),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,kt=null,St=null;M.depth&&(St=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=M.stencil?ci:si,kt=M.stencil?$i:Dn);let Ft={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};m=this.getBinding(),f=m.createProjectionLayer(Ft),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new fn(f.textureWidth,f.textureHeight,{format:On,type:sn,depthTexture:new oi(f.textureWidth,f.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let wt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new fn(p.framebufferWidth,p.framebufferHeight,{format:On,type:sn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ot.setContext(s),Ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ut(st){for(let Mt=0;Mt<st.removed.length;Mt++){let wt=st.removed[Mt],kt=P.indexOf(wt);kt>=0&&(P[kt]=null,I[kt].disconnect(wt))}for(let Mt=0;Mt<st.added.length;Mt++){let wt=st.added[Mt],kt=P.indexOf(wt);if(kt===-1){for(let Ft=0;Ft<I.length;Ft++)if(Ft>=P.length){P.push(wt),kt=Ft;break}else if(P[Ft]===null){P[Ft]=wt,kt=Ft;break}if(kt===-1)break}let St=I[kt];St&&St.connect(wt)}}function et(st,Mt){Mt===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(Mt.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(s===null)return;let Mt=st.near,wt=st.far;_.texture!==null&&(_.depthNear>0&&(Mt=_.depthNear),_.depthFar>0&&(wt=_.depthFar)),Q.near=z.near=N.near=Mt,Q.far=z.far=N.far=wt,(L!==Q.near||$!==Q.far)&&(s.updateRenderState({depthNear:Q.near,depthFar:Q.far}),L=Q.near,$=Q.far),Q.layers.mask=st.layers.mask|6,N.layers.mask=Q.layers.mask&-5,z.layers.mask=Q.layers.mask&-3;let kt=st.parent,St=Q.cameras;et(Q,kt);for(let Ft=0;Ft<St.length;Ft++)et(St[Ft],kt);Q.projectionMatrix.copy(N.projectionMatrix),Q.projectionMatrixInverse.copy(N.projectionMatrixInverse),X===null&&st.isPerspectiveCamera&&(X={camera:st,fov:st.fov,zoom:st.zoom}),it(st,Q,kt)};function it(st,Mt,wt){wt===null?st.matrix.copy(Mt.matrixWorld):(st.matrix.copy(wt.matrixWorld),st.matrix.invert(),st.matrix.multiply(Mt.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(Mt.projectionMatrix),st.projectionMatrixInverse.copy(Mt.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=Ss*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return Q},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(st){l=st,f!==null&&(f.fixedFoveation=st),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=st)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(Q)},this.getCameraTexture=function(st){return g[st]};let ct=null;function Rt(st,Mt){if(d=Mt.getViewerPose(c||a),x=Mt,d!==null){let wt=d.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let kt=!1;wt.length!==Q.cameras.length&&(Q.cameras.length=0,kt=!0);for(let Gt=0;Gt<wt.length;Gt++){let Ht=wt[Gt],Kt=null;if(p!==null)Kt=p.getViewport(Ht);else{let mt=m.getViewSubImage(f,Ht);Kt=mt.viewport,Gt===0&&(t.setRenderTargetTextures(b,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(b))}let at=Y[Gt];at===void 0&&(at=new Ze,at.layers.enable(Gt),at.viewport=new be,Y[Gt]=at),at.matrix.fromArray(Ht.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(Ht.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),Gt===0&&(Q.matrix.copy(at.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale)),kt===!0&&Q.cameras.push(at)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){m=n.getBinding();let Gt=m.getDepthInformation(wt[0]);Gt&&Gt.isValid&&Gt.texture&&_.init(Gt,s.renderState)}if(St&&St.includes("camera-access")&&S){t.state.unbindTexture(),m=n.getBinding();for(let Gt=0;Gt<wt.length;Gt++){let Ht=wt[Gt].camera;if(Ht){let Kt=g[Ht];Kt||(Kt=new mr,g[Ht]=Kt);let at=m.getCameraImage(Ht);Kt.sourceTexture=at}}}}for(let wt=0;wt<I.length;wt++){let kt=P[wt],St=I[wt];kt!==null&&St!==void 0&&St.update(kt,Mt,c||a)}ct&&ct(st,Mt),Mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Mt}),x=null}let Ot=new qd;Ot.setAnimationLoop(Rt),this.setAnimationLoop=function(st){ct=st},this.dispose=function(){}}},py=new ve,sf=new $t;sf.set(-1,0,0,0,1,0,0,0,1);function my(i,t){function e(_,g){_.matrixAutoUpdate===!0&&_.updateMatrix(),g.value.copy(_.matrix)}function n(_,g){g.color.getRGB(_.fogColor.value,Jc(i)),g.isFog?(_.fogNear.value=g.near,_.fogFar.value=g.far):g.isFogExp2&&(_.fogDensity.value=g.density)}function s(_,g,M,R,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(_,g):g.isMeshLambertMaterial?(r(_,g),g.envMap&&(_.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(_,g),m(_,g)):g.isMeshPhongMaterial?(r(_,g),d(_,g),g.envMap&&(_.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(_,g),f(_,g),g.isMeshPhysicalMaterial&&p(_,g,b)):g.isMeshMatcapMaterial?(r(_,g),x(_,g)):g.isMeshDepthMaterial?r(_,g):g.isMeshDistanceMaterial?(r(_,g),S(_,g)):g.isMeshNormalMaterial?r(_,g):g.isLineBasicMaterial?(a(_,g),g.isLineDashedMaterial&&o(_,g)):g.isPointsMaterial?l(_,g,M,R):g.isSpriteMaterial?c(_,g):g.isShadowMaterial?(_.color.value.copy(g.color),_.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(_,g){_.opacity.value=g.opacity,g.color&&_.diffuse.value.copy(g.color),g.emissive&&_.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(_.map.value=g.map,e(g.map,_.mapTransform)),g.alphaMap&&(_.alphaMap.value=g.alphaMap,e(g.alphaMap,_.alphaMapTransform)),g.bumpMap&&(_.bumpMap.value=g.bumpMap,e(g.bumpMap,_.bumpMapTransform),_.bumpScale.value=g.bumpScale,g.side===Ke&&(_.bumpScale.value*=-1)),g.normalMap&&(_.normalMap.value=g.normalMap,e(g.normalMap,_.normalMapTransform),_.normalScale.value.copy(g.normalScale),g.side===Ke&&_.normalScale.value.negate()),g.displacementMap&&(_.displacementMap.value=g.displacementMap,e(g.displacementMap,_.displacementMapTransform),_.displacementScale.value=g.displacementScale,_.displacementBias.value=g.displacementBias),g.emissiveMap&&(_.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,_.emissiveMapTransform)),g.specularMap&&(_.specularMap.value=g.specularMap,e(g.specularMap,_.specularMapTransform)),g.alphaTest>0&&(_.alphaTest.value=g.alphaTest);let M=t.get(g),R=M.envMap,b=M.envMapRotation;R&&(_.envMap.value=R,_.envMapRotation.value.setFromMatrix4(py.makeRotationFromEuler(b)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(sf),_.reflectivity.value=g.reflectivity,_.ior.value=g.ior,_.refractionRatio.value=g.refractionRatio),g.lightMap&&(_.lightMap.value=g.lightMap,_.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,_.lightMapTransform)),g.aoMap&&(_.aoMap.value=g.aoMap,_.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,_.aoMapTransform))}function a(_,g){_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,g.map&&(_.map.value=g.map,e(g.map,_.mapTransform))}function o(_,g){_.dashSize.value=g.dashSize,_.totalSize.value=g.dashSize+g.gapSize,_.scale.value=g.scale}function l(_,g,M,R){_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,_.size.value=g.size*M,_.scale.value=R*.5,g.map&&(_.map.value=g.map,e(g.map,_.uvTransform)),g.alphaMap&&(_.alphaMap.value=g.alphaMap,e(g.alphaMap,_.alphaMapTransform)),g.alphaTest>0&&(_.alphaTest.value=g.alphaTest)}function c(_,g){_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,_.rotation.value=g.rotation,g.map&&(_.map.value=g.map,e(g.map,_.mapTransform)),g.alphaMap&&(_.alphaMap.value=g.alphaMap,e(g.alphaMap,_.alphaMapTransform)),g.alphaTest>0&&(_.alphaTest.value=g.alphaTest)}function d(_,g){_.specular.value.copy(g.specular),_.shininess.value=Math.max(g.shininess,1e-4)}function m(_,g){g.gradientMap&&(_.gradientMap.value=g.gradientMap)}function f(_,g){_.metalness.value=g.metalness,g.metalnessMap&&(_.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,_.metalnessMapTransform)),_.roughness.value=g.roughness,g.roughnessMap&&(_.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,_.roughnessMapTransform)),g.envMap&&(_.envMapIntensity.value=g.envMapIntensity)}function p(_,g,M){_.ior.value=g.ior,g.diffuseRoughness>0&&(_.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),g.sheen>0&&(_.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),_.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(_.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,_.sheenColorMapTransform)),g.sheenRoughnessMap&&(_.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,_.sheenRoughnessMapTransform))),g.clearcoat>0&&(_.clearcoat.value=g.clearcoat,_.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(_.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,_.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(_.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ke&&_.clearcoatNormalScale.value.negate())),g.dispersion>0&&(_.dispersion.value=g.dispersion),g.retroreflectivity>0&&(_.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(_.iridescence.value=g.iridescence,_.iridescenceIOR.value=g.iridescenceIOR,_.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(_.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,_.iridescenceMapTransform)),g.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),g.transmission>0&&(_.transmission.value=g.transmission,_.transmissionSamplerMap.value=M.texture,_.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(_.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,_.transmissionMapTransform)),_.thickness.value=g.thickness,g.thicknessMap&&(_.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=g.attenuationDistance,_.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(_.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(_.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=g.specularIntensity,_.specularColor.value.copy(g.specularColor),g.specularColorMap&&(_.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,_.specularColorMapTransform)),g.specularIntensityMap&&(_.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,_.specularIntensityMapTransform))}function x(_,g){g.matcap&&(_.matcap.value=g.matcap)}function S(_,g){let M=t.get(g).light;_.referencePosition.value.setFromMatrixPosition(M.matrixWorld),_.nearDistance.value=M.shadow.camera.near,_.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function gy(i,t,e,n){let s={},r={};function a(M,R){let b=R.program;n.uniformBlockBinding(M,b,s[M.id])}function o(M,R){let b=s[M.id];b===void 0&&(x(M),b=l(M),s[M.id]=b,M.addEventListener("dispose",_));let I=R.program;n.updateUBOMapping(M,I);let P=t.render.frame;r[M.id]!==P&&(c(M),r[M.id]=P)}function l(M){let R=i.createBuffer(),b=M.__size,I=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,b,I),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function c(M){let R=s[M.id],b=M.uniforms,I=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let P=0,y=b.length;P<y;P++){let A=b[P];if(Array.isArray(A))for(let X=0,N=A.length;X<N;X++)d(A[X],P,X,I);else d(A,P,0,I)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,R,b,I){if(f(M,R,b,I)===!0){let P=M.__offset,y=M.value;if(Array.isArray(y)){let A=0;for(let X=0;X<y.length;X++){let N=y[X],z=S(N,!0);m(N,M.__data,A),A+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else m(y,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,P,M.__data)}}function m(M,R,b){typeof M=="number"||typeof M=="boolean"?R[b]=M:M.isMatrix3?(R[b]=M.elements[0],R[b+1]=M.elements[1],R[b+2]=M.elements[2],R[b+3]=0,R[b+4]=M.elements[3],R[b+5]=M.elements[4],R[b+6]=M.elements[5],R[b+7]=0,R[b+8]=M.elements[6],R[b+9]=M.elements[7],R[b+10]=M.elements[8],R[b+11]=0):ArrayBuffer.isView(M)?R.set(M.subarray(0,R.length-b),b):M.toArray(R,b)}function f(M,R,b,I){let P=M.value,y=R+"_"+b;if(Array.isArray(P)){I[y]===void 0&&(I[y]=[]);let A=I[y],X=!1;for(let N=0;N<P.length;N++)p(P[N],A,N)===!0&&(X=!0);return X}return p(P,I,y)}function p(M,R,b){if(R[b]===void 0)return typeof M=="number"||typeof M=="boolean"?R[b]=M:ArrayBuffer.isView(M)?R[b]=M.slice():R[b]=M.clone(),!0;{let I=R[b];if(typeof M=="number"||typeof M=="boolean"){if(I!==M)return R[b]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(I.equals(M)===!1)return I.copy(M),!0}}return!1}function x(M){let R=M.uniforms,b=0,I=16;for(let y=0,A=R.length;y<A;y++){let X=Array.isArray(R[y])?R[y]:[R[y]];for(let N=0,z=X.length;N<z;N++){let Y=X[N],Q=Array.isArray(Y.value)?Y.value:[Y.value],L=Array.isArray(R[y])||Array.isArray(Y.value),$=b;for(let j=0,ut=Q.length;j<ut;j++){let et=Q[j],it=S(et,L),ct=b%I,Rt=ct%it.boundary,Ot=ct+Rt;b+=Rt,Ot!==0&&I-Ot<it.storage&&(b+=I-Ot),j===0&&($=b),b+=it.storage}let J=Y.type==="int"?Int32Array:Y.type==="uint"?Uint32Array:Float32Array;Y.__data=new J((b-$)/Float32Array.BYTES_PER_ELEMENT),Y.__offset=$}}let P=b%I;return P>0&&(b+=I-P),M.__size=b,M.__cache={},this}function S(M,R){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=16,b.storage=48):M.isMatrix4?(b.boundary=16,b.storage=64):M.isTexture?Vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(b.boundary=16,b.storage=M.byteLength):Vt("WebGLRenderer: Unsupported uniform value type.",M),R===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function _(M){let R=M.target;R.removeEventListener("dispose",_),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function g(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:g}}var _y=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Wn=null;function xy(){return Wn===null&&(Wn=new to(_y,16,16,Ci,Un),Wn.name="DFG_LUT",Wn.minFilter=Je,Wn.magFilter=Je,Wn.wrapS=Gn,Wn.wrapT=Gn,Wn.generateMipmaps=!1,Wn.needsUpdate=!0),Wn}var _l=class{constructor(t={}){let{canvas:e=dd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:f=!1,outputBufferType:p=sn}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let S=p,_=new Set([Oo,Uo,No]),g=new Set([sn,Dn,Os,$i,Lo,Do]),M=new Uint32Array(4),R=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},I=null,P=null,y=[],A=[],X=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,z=!1,Y=null,Q=null,L=null,$=null;this._outputColorSpace=hn;let J=0,j=0,ut=null,et=-1,it=null,ct=new be,Rt=new be,Ot=null,st=new Zt(0),Mt=0,wt=e.width,kt=e.height,St=1,Ft=null,_e=null,Gt=new be(0,0,wt,kt),Ht=new be(0,0,wt,kt),Kt=!1,at=new vi,mt=new eo,gt=!1,At=!1,_t=new ve,Xt=new W,Dt=new be,Qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},te=!1;function le(){return ut===null?St:1}let H=n;function he(w,V){return e.getContext(w,V)}let ee,xe,xt,Te,zt,B,u,h,v,C,T,k,O,U,D,K,E,F,G,rt,nt,lt,dt;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",bt,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",pt,!1),H===null){let V="webgl2";if(H=he(V,w),H===null)throw he(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ct()}catch(w){throw e.removeEventListener("webglcontextlost",bt,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),Wt("WebGLRenderer: "+w.message),w}function Ct(){ee=new C_(H),ee.init(),nt=new uy(H,ee),xe=new x_(H,ee,t,nt),xt=new cy(H,ee),xe.reversedDepthBuffer&&f&&xt.buffers.depth.setReversed(!0),Q=H.createFramebuffer(),L=H.createFramebuffer(),$=H.createFramebuffer(),Te=new L_(H),zt=new jx,B=new hy(H,ee,xt,zt,xe,nt,Te),u=new R_(N),h=new Nm(H),lt=new g_(H,h),v=new I_(H,h,Te,lt),C=new N_(H,v,h,lt,Te),F=new D_(H,xe,B),D=new y_(zt),T=new Yx(N,u,ee,xe,lt,D),k=new my(N,zt),O=new Jx,U=new iy(ee),E=new m_(N,u,xt,C,x,l),K=new ly(N,C,xe),dt=new gy(H,Te,xe,xt),G=new __(H,ee,Te),rt=new P_(H,ee,Te),Te.programs=T.programs,N.capabilities=xe,N.extensions=ee,N.properties=zt,N.renderLists=O,N.shadowMap=K,N.state=xt,N.info=Te}S!==sn&&(X=new O_(S,e.width,e.height,o,s,r));let ht=new mh(N,H);this.xr=ht,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let w=ee.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ee.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return St},this.setPixelRatio=function(w){w!==void 0&&(St=w,this.setSize(wt,kt,!1))},this.getSize=function(w){return w.set(wt,kt)},this.setSize=function(w,V,tt=!0){if(ht.isPresenting){Vt("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=w,kt=V,e.width=Math.floor(w*St),e.height=Math.floor(V*St),tt===!0&&(e.style.width=w+"px",e.style.height=V+"px"),X!==null&&X.setSize(e.width,e.height),this.setViewport(0,0,w,V)},this.getDrawingBufferSize=function(w){return w.set(wt*St,kt*St).floor()},this.setDrawingBufferSize=function(w,V,tt){wt=w,kt=V,St=tt,e.width=Math.floor(w*tt),e.height=Math.floor(V*tt),this.setViewport(0,0,w,V)},this.setEffects=function(w){if(S===sn){Wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let V=0;V<w.length;V++)if(w[V].isOutputPass===!0){Vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}X.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ct)},this.getViewport=function(w){return w.copy(Gt)},this.setViewport=function(w,V,tt,q){w.isVector4?Gt.set(w.x,w.y,w.z,w.w):Gt.set(w,V,tt,q),xt.viewport(ct.copy(Gt).multiplyScalar(le()).round())},this.getScissor=function(w){return w.copy(Ht)},this.setScissor=function(w,V,tt,q){w.isVector4?Ht.set(w.x,w.y,w.z,w.w):Ht.set(w,V,tt,q),xt.scissor(Rt.copy(Ht).multiplyScalar(le()).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(w){xt.setScissorTest(Kt=w)},this.setOpaqueSort=function(w){Ft=w},this.setTransparentSort=function(w){_e=w},this.getClearColor=function(w){return w.copy(E.getClearColor())},this.setClearColor=function(){E.setClearColor(...arguments)},this.getClearAlpha=function(){return E.getClearAlpha()},this.setClearAlpha=function(){E.setClearAlpha(...arguments)},this.clear=function(w=!0,V=!0,tt=!0){let q=0;if(w){let Z=!1;if(ut!==null){let vt=ut.texture.format;Z=_.has(vt)}if(Z){let vt=ut.texture.type,It=g.has(vt),yt=E.getClearColor(),Tt=E.getClearAlpha(),Nt=yt.r,qt=yt.g,ne=yt.b;It?(M[0]=Nt,M[1]=qt,M[2]=ne,M[3]=Tt,H.clearBufferuiv(H.COLOR,0,M)):(R[0]=Nt,R[1]=qt,R[2]=ne,R[3]=Tt,H.clearBufferiv(H.COLOR,0,R))}else q|=H.COLOR_BUFFER_BIT}V&&(q|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),tt&&(q|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&H.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),Y=w},this.dispose=function(){e.removeEventListener("webglcontextlost",bt,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),E.dispose(),O.dispose(),U.dispose(),B.dispose(),zt.dispose(),u.dispose(),C.dispose(),v.dispose(),lt.dispose(),dt.dispose(),T.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",xn),ht.removeEventListener("sessionend",ui),qn.stop()};function bt(w){w.preventDefault(),Xc("WebGLRenderer: Context Lost."),z=!0}function Ut(){Xc("WebGLRenderer: Context Restored."),z=!1;let w=Te.autoReset,V=K.enabled,tt=K.autoUpdate,q=K.needsUpdate,Z=K.type;Ct(),Te.autoReset=w,K.enabled=V,K.autoUpdate=tt,K.needsUpdate=q,K.type=Z}function pt(w){Wt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Yt(w){let V=w.target;V.removeEventListener("dispose",Yt),re(V)}function re(w){Ce(w),zt.remove(w)}function Ce(w){let V=zt.get(w).programs;V!==void 0&&(V.forEach(function(tt){T.releaseProgram(tt)}),w.isShaderMaterial&&T.releaseShaderCache(w))}this.renderBufferDirect=function(w,V,tt,q,Z,vt){V===null&&(V=Qt);let It=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,yt=$f(w,V,tt,q,Z);xt.setMaterial(q,It);let Tt=tt.index,Nt=1;if(q.wireframe===!0){if(Tt=v.getWireframeAttribute(tt),Tt===void 0)return;Nt=2}let qt=tt.drawRange,ne=tt.attributes.position,Pt=qt.start*Nt,ie=(qt.start+qt.count)*Nt;vt!==null&&(Pt=Math.max(Pt,vt.start*Nt),ie=Math.min(ie,(vt.start+vt.count)*Nt)),Tt!==null?(Pt=Math.max(Pt,0),ie=Math.min(ie,Tt.count)):ne!=null&&(Pt=Math.max(Pt,0),ie=Math.min(ie,ne.count));let Ie=ie-Pt;if(Ie<0||Ie===1/0)return;lt.setup(Z,q,yt,tt,Tt);let Me,ye=G;if(Tt!==null&&(Me=h.get(Tt),ye=rt,ye.setIndex(Me)),Z.isMesh)q.wireframe===!0?(xt.setLineWidth(q.wireframeLinewidth*le()),ye.setMode(H.LINES)):ye.setMode(H.TRIANGLES);else if(Z.isLine){let Ge=q.linewidth;Ge===void 0&&(Ge=1),xt.setLineWidth(Ge*le()),Z.isLineSegments?ye.setMode(H.LINES):Z.isLineLoop?ye.setMode(H.LINE_LOOP):ye.setMode(H.LINE_STRIP)}else Z.isPoints?ye.setMode(H.POINTS):Z.isSprite&&ye.setMode(H.TRIANGLES);if(Z.isBatchedMesh)if(ee.get("WEBGL_multi_draw"))ye.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Ge=Z._multiDrawStarts,Lt=Z._multiDrawCounts,Ye=Z._multiDrawCount,ue=Tt?h.get(Tt).bytesPerElement:1,Pi=zt.get(q).currentProgram.getUniforms();for(let Ve=0;Ve<Ye;Ve++)Pi.setValue(H,"_gl_DrawID",Ve),ye.render(Ge[Ve]/ue,Lt[Ve])}else if(Z.isInstancedMesh)ye.renderInstances(Pt,Ie,Z.count);else if(tt.isInstancedBufferGeometry){let Ge=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Lt=Math.min(tt.instanceCount,Ge);ye.renderInstances(Pt,Ie,Lt)}else ye.render(Pt,Ie)};function tn(w,V,tt,q){Y!==null&&w.isNodeMaterial&&Y.setObject(q,w),gt===!0&&D.setState(w,tt,!1),w.transparent===!0&&w.side===bn&&w.forceSinglePass===!1?(w.side=Ke,w.needsUpdate=!0,$s(w,V,q),w.side=Ri,w.needsUpdate=!0,$s(w,V,q),w.side=bn):$s(w,V,q)}this.compile=function(w,V,tt=null){tt===null&&(tt=w),Y!==null&&Y.renderStart(w,V,tt),P=U.get(tt),P.init(V),A.push(P),tt.traverseVisible(function(Z){Z.isLight&&Z.layers.test(V.layers)&&(P.pushLight(Z),Z.castShadow&&P.pushShadow(Z))}),w!==tt&&w.traverseVisible(function(Z){Z.isLight&&Z.layers.test(V.layers)&&(P.pushLight(Z),Z.castShadow&&P.pushShadow(Z))}),P.setupLights(),Y!==null&&Y.updateLights(P.state.lightsArray),At=this.localClippingEnabled,gt=D.init(this.clippingPlanes,At),gt===!0&&D.setGlobalState(this.clippingPlanes,V),Y!==null&&K.render(P.state.shadowsArray,tt,V);let q=new Set;return w.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let vt=Z.material;if(vt)if(Array.isArray(vt))for(let It=0;It<vt.length;It++){let yt=vt[It];tn(yt,tt,V,Z),q.add(yt)}else tn(vt,tt,V,Z),q.add(vt)}),P=A.pop(),Y!==null&&Y.renderEnd(),q},this.compileAsync=function(w,V,tt=null){let q=this.compile(w,V,tt);return new Promise(Z=>{function vt(){if(q.forEach(function(It){let Tt=zt.get(It).currentProgram;(Tt===void 0||Tt.isReady())&&q.delete(It)}),q.size===0){Z(w);return}setTimeout(vt,10)}ee.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let qe=null;function on(w){qe&&qe(w)}function xn(){qn.stop()}function ui(){qn.start()}let qn=new qd;qn.setAnimationLoop(on),typeof self<"u"&&qn.setContext(self),this.setAnimationLoop=function(w){qe=w,ht.setAnimationLoop(w),w===null?qn.stop():qn.start()},ht.addEventListener("sessionstart",xn),ht.addEventListener("sessionend",ui),this.render=function(w,V){if(V!==void 0&&V.isCamera!==!0){Wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;Y!==null&&Y.renderStart(w,V);let tt=ht.enabled===!0&&ht.isPresenting===!0,q=X!==null&&(ut===null||tt)&&X.begin(N,ut);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(X===null||X.isCompositing()===!1)&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(V),V=ht.getCamera()),w.isScene===!0&&w.onBeforeRender(N,w,V,ut),P=U.get(w,A.length),P.init(V),P.state.textureUnits=B.getTextureUnits(),A.push(P),_t.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?mt.setFromArrayCamera(V):at.setFromProjectionMatrix(_t,vn,V.reversedDepth),At=this.localClippingEnabled,gt=D.init(this.clippingPlanes,At),I=O.get(w,y.length),I.init(),y.push(I),this.info.render.frame++,ht.enabled===!0&&ht.isPresenting===!0){let It=N.xr.getDepthSensingMesh();It!==null&&Xs(It,V,-1/0,N.sortObjects)}Xs(w,V,0,N.sortObjects),I.finish(),Y!==null&&Y.updateLights(P.state.lightsArray),N.sortObjects===!0&&I.sort(Ft,_e),te=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,te&&E.addToRenderList(I,w),this.info.autoReset===!0&&this.info.reset(),gt===!0&&D.beginShadows();let Z=P.state.shadowsArray;if(K.render(Z,w,V),gt===!0&&D.endShadows(),(q&&X.hasRenderPass())===!1){let It=I.opaque,yt=I.transmissive;if(P.setupLights(),V.isArrayCamera){let Tt=V.cameras;if(yt.length>0)for(let Nt=0,qt=Tt.length;Nt<qt;Nt++){let ne=Tt[Nt];Rh(It,yt,w,ne)}te&&E.render(w);for(let Nt=0,qt=Tt.length;Nt<qt;Nt++){let ne=Tt[Nt];Qr(I,w,ne,ne.viewport)}}else yt.length>0&&Rh(It,yt,w,V),te&&E.render(w),Qr(I,w,V)}ut!==null&&j===0&&(B.updateMultisampleRenderTarget(ut),B.updateRenderTargetMipmap(ut)),q&&X.end(N),w.isScene===!0&&w.onAfterRender(N,w,V),lt.resetDefaultState(),et=-1,it=null,A.pop(),A.length>0?(P=A[A.length-1],B.setTextureUnits(P.state.textureUnits),gt===!0&&D.setGlobalState(N.clippingPlanes,P.state.camera)):P=null,y.pop(),y.length>0?I=y[y.length-1]:I=null,Y!==null&&Y.renderEnd()};function Xs(w,V,tt,q){if(w.visible===!1)return;if(w.layers.test(V.layers)){if(w.isGroup)tt=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(V);else if(w.isLight)P.pushLight(w),w.castShadow&&P.pushShadow(w);else if(w.isSprite){let It=V.isArrayCamera?mt:at;if(!w.frustumCulled||w.intersectsFrustum(It)){q&&Dt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(_t);let yt=C.update(w),Tt=w.material;Tt.visible&&I.push(w,yt,Tt,tt,Dt.z,null,V)}}else if(w.isMesh||w.isLine||w.isPoints){let It=V.isArrayCamera?mt:at;if(!w.frustumCulled||w.intersectsFrustum(It)){let yt=C.update(w),Tt=w.material;if(q&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Dt.copy(w.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Dt.copy(yt.boundingSphere.center)),Dt.applyMatrix4(w.matrixWorld).applyMatrix4(_t)),Array.isArray(Tt)){let Nt=yt.groups;for(let qt=0,ne=Nt.length;qt<ne;qt++){let Pt=Nt[qt],ie=Tt[Pt.materialIndex];ie&&ie.visible&&I.push(w,yt,ie,tt,Dt.z,Pt,V)}}else Tt.visible&&I.push(w,yt,Tt,tt,Dt.z,null,V)}}}let vt=w.children;for(let It=0,yt=vt.length;It<yt;It++)Xs(vt[It],V,tt,q)}function Qr(w,V,tt,q){let{opaque:Z,transmissive:vt,transparent:It}=w;P.setupLightsView(tt),gt===!0&&D.setGlobalState(N.clippingPlanes,tt),q&&xt.viewport(ct.copy(q)),Z.length>0&&ta(Z,V,tt),vt.length>0&&ta(vt,V,tt),It.length>0&&ta(It,V,tt),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function Rh(w,V,tt,q){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[q.id]===void 0){let Pt=ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[q.id]=new fn(1,1,{generateMipmaps:!0,type:Pt?Un:sn,minFilter:li,samples:Math.max(4,xe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:se.workingColorSpace})}let vt=P.state.transmissionRenderTarget[q.id],It=q.viewport||ct;vt.setSize(It.z*N.transmissionResolutionScale,It.w*N.transmissionResolutionScale);let yt=N.getRenderTarget(),Tt=N.getActiveCubeFace(),Nt=N.getActiveMipmapLevel();N.setRenderTarget(vt),N.getClearColor(st),Mt=N.getClearAlpha(),Mt<1&&N.setClearColor(16777215,.5),N.clear(),te&&E.render(tt);let qt=N.toneMapping;N.toneMapping=Hn;let ne=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),P.setupLightsView(q),gt===!0&&D.setGlobalState(N.clippingPlanes,q),ta(w,tt,q),B.updateMultisampleRenderTarget(vt),B.updateRenderTargetMipmap(vt),ee.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let ie=0,Ie=V.length;ie<Ie;ie++){let Me=V[ie],{object:ye,geometry:Ge,material:Lt,group:Ye}=Me;if(Lt.side===bn&&ye.layers.test(q.layers)){let ue=Lt.side;Lt.side=Ke,Lt.needsUpdate=!0,Ch(ye,tt,q,Ge,Lt,Ye),Lt.side=ue,Lt.needsUpdate=!0,Pt=!0}}Pt===!0&&(B.updateMultisampleRenderTarget(vt),B.updateRenderTargetMipmap(vt))}N.setRenderTarget(yt,Tt,Nt),N.setClearColor(st,Mt),ne!==void 0&&(q.viewport=ne),N.toneMapping=qt}function ta(w,V,tt){let q=V.isScene===!0?V.overrideMaterial:null;for(let Z=0,vt=w.length;Z<vt;Z++){let It=w[Z],{object:yt,geometry:Tt,group:Nt}=It,qt=It.material;qt.allowOverride===!0&&q!==null&&(qt=q),yt.layers.test(tt.layers)&&Ch(yt,V,tt,Tt,qt,Nt)}}function Ch(w,V,tt,q,Z,vt){Y!==null&&Z.isNodeMaterial&&Y.setObject(w,Z),w.onBeforeRender(N,V,tt,q,Z,vt),w.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Z.onBeforeRender(N,V,tt,q,w,vt),Z.transparent===!0&&Z.side===bn&&Z.forceSinglePass===!1?(Z.side=Ke,Z.needsUpdate=!0,N.renderBufferDirect(tt,V,q,Z,w,vt),Z.side=Ri,Z.needsUpdate=!0,N.renderBufferDirect(tt,V,q,Z,w,vt),Z.side=bn):N.renderBufferDirect(tt,V,q,Z,w,vt),w.onAfterRender(N,V,tt,q,Z,vt)}function Ih(w){let V=0;for(let tt of w)tt.texture!==null&&V++;return V}function $s(w,V,tt){V.isScene!==!0&&(V=Qt);let q=zt.get(w),Z=P.state.lights,vt=P.state.shadowsArray,It=Z.state.version,yt=T.getParameters(w,Z.state,vt,V,tt,P.state.lightProbeGridArray),Tt=T.getProgramCacheKey(yt),Nt=q.programs;q.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?V.environment:null,q.fog=V.fog;let qt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;q.envMap=u.get(w.envMap||q.environment,qt),q.envMapRotation=q.environment!==null&&w.envMap===null?V.environmentRotation:w.envMapRotation,Nt===void 0&&(w.addEventListener("dispose",Yt),Nt=new Map,q.programs=Nt,q.programVariants=new Map);let ne=Nt.get(Tt);if(ne!==void 0){if(q.currentProgram===ne&&q.lightsStateVersion===It)return Lh(w,yt),ne}else yt.uniforms=T.getUniforms(w),Y!==null&&w.isNodeMaterial&&Y.build(w,tt,yt),w.onBeforeCompile(yt,N),ne=T.acquireProgram(yt,Tt),Nt.set(Tt,ne),q.uniforms=yt.uniforms;let Pt=q.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Pt.clippingPlanes=D.uniform),Lh(w,yt),q.needsLights=Yf(w),q.lightsStateVersion=It,q.needsLights&&(Pt.ambientLightColor.value=Z.state.ambient,Pt.lightProbe.value=Z.state.probe,Pt.sunLights.value=Z.state.sun,Pt.sunLightShadows.value=Z.state.sunShadow,Pt.directionalLights.value=Z.state.directional,Pt.directionalLightShadows.value=Z.state.directionalShadow,Pt.spotLights.value=Z.state.spot,Pt.spotLightShadows.value=Z.state.spotShadow,Pt.rectAreaLights.value=Z.state.rectArea,Pt.ltc_1.value=Z.state.rectAreaLTC1,Pt.ltc_2.value=Z.state.rectAreaLTC2,Pt.pointLights.value=Z.state.point,Pt.pointLightShadows.value=Z.state.pointShadow,Pt.hemisphereLights.value=Z.state.hemi,Pt.sunShadowMatrix.value=Z.state.sunShadowMatrix,Pt.sunShadowCascade.value=Z.state.sunShadowCascade,Pt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Pt.spotLightMatrix.value=Z.state.spotLightMatrix,Pt.spotLightMap.value=Z.state.spotLightMap,Pt.pointShadowMatrix.value=Z.state.pointShadowMatrix),q.numLightProbeGrids=Ih(P.state.lightProbeGridArray),q.currentProgram=ne,q.uniformsList=null,ne}function Xf(w,V,tt,q,Z){let vt=zt.get(w),It=vt.currentProgram.id+","+q+","+Z,yt=vt.programVariants.get(It);return yt===void 0?(yt=$s(w,V,tt),vt.programVariants.set(It,yt)):(vt.currentProgram=yt,vt.uniformsList=null,vt.outputColorSpace=q,vt.toneMapping=Z),yt}function Ph(w){if(w.uniformsList===null){let V=w.currentProgram.getUniforms();w.uniformsList=Fs.seqWithValue(V.seq,w.uniforms)}return w.uniformsList}function Lh(w,V){let tt=zt.get(w);tt.outputColorSpace=V.outputColorSpace,tt.batching=V.batching,tt.batchingColor=V.batchingColor,tt.instancing=V.instancing,tt.instancingColor=V.instancingColor,tt.instancingMorph=V.instancingMorph,tt.skinning=V.skinning,tt.morphTargets=V.morphTargets,tt.morphNormals=V.morphNormals,tt.morphColors=V.morphColors,tt.morphTargetsCount=V.morphTargetsCount,tt.numClippingPlanes=V.numClippingPlanes,tt.numIntersection=V.numClipIntersection,tt.vertexAlphas=V.vertexAlphas,tt.vertexTangents=V.vertexTangents,tt.toneMapping=V.toneMapping}function $f(w,V,tt,q,Z){V.isScene!==!0&&(V=Qt),B.resetTextureUnits();let vt=V.fog,It=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?V.environment:null,yt=ut===null?N.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:se.workingColorSpace,Tt=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Nt=u.get(q.envMap||It,Tt),qt=q.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,ne=!!tt.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Pt=!!tt.morphAttributes.position,ie=!!tt.morphAttributes.normal,Ie=!!tt.morphAttributes.color,Me=Hn;q.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(Me=N.toneMapping);let ye=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,Ge=ye!==void 0?ye.length:0,Lt=zt.get(q),Ye=P.state.lights;if(gt===!0&&(At===!0||w!==it)){let Ae=w===it&&q.id===et;D.setState(q,w,Ae)}let ue=!1,Pi=!1;q.version===Lt.__version?Lt.needsLights&&Lt.lightsStateVersion!==Ye.state.version||Z.isBatchedMesh&&Lt.batching===!1||!Z.isBatchedMesh&&Lt.batching===!0||Z.isBatchedMesh&&Lt.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Lt.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Lt.instancing===!1||!Z.isInstancedMesh&&Lt.instancing===!0||Z.isSkinnedMesh&&Lt.skinning===!1||!Z.isSkinnedMesh&&Lt.skinning===!0||Z.isInstancedMesh&&Lt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Lt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Lt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Lt.instancingMorph===!1&&Z.morphTexture!==null||Lt.envMap!==Nt||q.fog===!0&&Lt.fog!==vt||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==D.numPlanes||Lt.numIntersection!==D.numIntersection)||Lt.vertexAlphas!==qt||Lt.vertexTangents!==ne||Lt.morphTargets!==Pt||Lt.morphNormals!==ie||Lt.morphColors!==Ie||Lt.morphTargetsCount!==Ge||Lt.numLightProbeGrids!==Ih(P.state.lightProbeGridArray)?ue=!0:(Lt.outputColorSpace!==yt||Lt.toneMapping!==Me)&&(Pi=!0):(ue=!0,Lt.__version=q.version);let Ve=Lt.currentProgram;(ue===!0||Pi===!0)&&(Ve=Pi===!0?Xf(q,V,Z,yt,Me):$s(q,V,Z),Y&&q.isNodeMaterial&&Y.onUpdateProgram(q,Ve,Lt));let ea=!1,di=!1,Li=!1,ce=Ve.getUniforms(),ke=Lt.uniforms;if(xt.useProgram(Ve.program)&&(ea=!0,di=!0,Li=!0),q.id!==et&&(et=q.id,di=!0),ea||it!==w){xt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ce.setValue(H,"projectionMatrix",w.projectionMatrix),ce.setValue(H,"viewMatrix",w.matrixWorldInverse);let Oe=ce.map.cameraPosition;Oe!==void 0&&Oe.setValue(H,Xt.setFromMatrixPosition(w.matrixWorld)),xe.logarithmicDepthBuffer&&ce.setValue(H,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ce.setValue(H,"isOrthographic",w.isOrthographicCamera===!0),it!==w&&(it=w,di=!0,Li=!0)}if(Lt.needsLights&&(Ye.state.sunShadowMap.length>0&&ce.setValue(H,"sunShadowMap",Ye.state.sunShadowMap,B),Ye.state.directionalShadowMap.length>0&&ce.setValue(H,"directionalShadowMap",Ye.state.directionalShadowMap,B),Ye.state.spotShadowMap.length>0&&ce.setValue(H,"spotShadowMap",Ye.state.spotShadowMap,B),Ye.state.pointShadowMap.length>0&&ce.setValue(H,"pointShadowMap",Ye.state.pointShadowMap,B)),Z.isSkinnedMesh){ce.setOptional(H,Z,"bindMatrix"),ce.setOptional(H,Z,"bindMatrixInverse");let Ae=Z.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),ce.setValue(H,"boneTexture",Ae.boneTexture,B))}Z.isBatchedMesh&&(ce.setOptional(H,Z,"batchingTexture"),ce.setValue(H,"batchingTexture",Z._matricesTexture,B),ce.setOptional(H,Z,"batchingIdTexture"),ce.setValue(H,"batchingIdTexture",Z._indirectTexture,B),ce.setOptional(H,Z,"batchingColorTexture"),Z._colorsTexture!==null&&ce.setValue(H,"batchingColorTexture",Z._colorsTexture,B));let wn=tt.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&F.update(Z,tt,Ve),(di||Lt.receiveShadow!==Z.receiveShadow)&&(Lt.receiveShadow=Z.receiveShadow,ce.setValue(H,"receiveShadow",Z.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&V.environment!==null&&(ke.envMapIntensity.value=V.environmentIntensity),ke.dfgLUT!==void 0&&(ke.dfgLUT.value=xy()),di){if(ce.setValue(H,"toneMappingExposure",N.toneMappingExposure),Lt.needsLights&&qf(ke,Li),vt&&q.fog===!0&&k.refreshFogUniforms(ke,vt),k.refreshMaterialUniforms(ke,q,St,kt,P.state.transmissionRenderTarget[w.id]),Lt.needsLights&&Lt.numLightProbeGrids>0){let Ae=b,Oe=0;for(let Yn of P.state.lightProbeGridArray)Yn.texture!==null&&(Ae.textures[Oe]=Yn.texture,Ae.min[Oe]=Yn.boundingBox.min,Ae.max[Oe]=Yn.boundingBox.max,Ae.resolution[Oe]=Yn.resolution,Oe++);for(let Yn in Ae)Ae[Yn].length=Oe;ke.probesSH.value=Ae.textures,ke.probesMin.value=Ae.min,ke.probesMax.value=Ae.max,ke.probesResolution.value=Ae.resolution}Fs.upload(H,Ph(Lt),ke,B)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Fs.upload(H,Ph(Lt),ke,B),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ce.setValue(H,"center",Z.center),ce.setValue(H,"modelViewMatrix",Z.modelViewMatrix),ce.setValue(H,"normalMatrix",Z.normalMatrix),ce.setValue(H,"modelMatrix",Z.matrixWorld),q.uniformsGroups!==void 0){let Ae=q.uniformsGroups;for(let Oe=0,Yn=Ae.length;Oe<Yn;Oe++){let Nh=Ae[Oe];dt.update(Nh,Ve),dt.bind(Nh,Ve)}}return Ve}function qf(w,V){w.ambientLightColor.needsUpdate=V,w.lightProbe.needsUpdate=V,w.sunLights.needsUpdate=V,w.sunLightShadows.needsUpdate=V,w.directionalLights.needsUpdate=V,w.directionalLightShadows.needsUpdate=V,w.pointLights.needsUpdate=V,w.pointLightShadows.needsUpdate=V,w.spotLights.needsUpdate=V,w.spotLightShadows.needsUpdate=V,w.rectAreaLights.needsUpdate=V,w.hemisphereLights.needsUpdate=V}function Yf(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return ut},this.setRenderTargetTextures=function(w,V,tt){let q=zt.get(w);q.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),zt.get(w.texture).__webglTexture=V,zt.get(w.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:tt,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,V){let tt=zt.get(w);tt.__webglFramebuffer=V,tt.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(w,V=0,tt=0){ut=w,J=V,j=tt;let q=null,Z=!1,vt=!1;if(w){let yt=zt.get(w);if(yt.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(H.FRAMEBUFFER,yt.__webglFramebuffer),ct.copy(w.viewport),Rt.copy(w.scissor),Ot=w.scissorTest,xt.viewport(ct),xt.scissor(Rt),xt.setScissorTest(Ot),et=-1;return}else if(yt.__webglFramebuffer===void 0)B.setupRenderTarget(w);else if(yt.__hasExternalTextures)B.rebindTextures(w,zt.get(w.texture).__webglTexture,zt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let qt=w.depthTexture;if(yt.__boundDepthTexture!==qt){if(qt!==null&&zt.has(qt)&&(w.width!==qt.image.width||w.height!==qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");B.setupDepthRenderbuffer(w)}}let Tt=w.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(vt=!0);let Nt=zt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Nt[V])?q=Nt[V][tt]:q=Nt[V],Z=!0):w.samples>0&&B.useMultisampledRTT(w)===!1?q=zt.get(w).__webglMultisampledFramebuffer:Array.isArray(Nt)?q=Nt[tt]:q=Nt,ct.copy(w.viewport),Rt.copy(w.scissor),Ot=w.scissorTest}else ct.copy(Gt).multiplyScalar(St).floor(),Rt.copy(Ht).multiplyScalar(St).floor(),Ot=Kt;if(tt!==0&&(q=Q),xt.bindFramebuffer(H.FRAMEBUFFER,q)&&xt.drawBuffers(w,q),xt.viewport(ct),xt.scissor(Rt),xt.setScissorTest(Ot),Z){let yt=zt.get(w.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+V,yt.__webglTexture,tt)}else if(vt){let yt=V;for(let Tt=0;Tt<w.textures.length;Tt++){let Nt=zt.get(w.textures[Tt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Tt,Nt.__webglTexture,tt,yt)}}else if(w!==null&&tt!==0){let yt=zt.get(w.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,yt.__webglTexture,tt)}et=-1};function Dh(w){let V=zt.get(w);return(V.__readFormat!==w.format||V.__readType!==w.type)&&(V.__readFormat=w.format,V.__readType=w.type,V.__formatReadable=xe.textureFormatReadable(w.format),V.__typeReadable=xe.textureTypeReadable(w.type)),V}this.readRenderTargetPixels=function(w,V,tt,q,Z,vt,It,yt=0){if(!(w&&w.isWebGLRenderTarget)){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=zt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&It!==void 0&&(Tt=Tt[It],Array.isArray(Tt)&&(Tt=Tt[0])),Tt){xt.bindFramebuffer(H.FRAMEBUFFER,Tt);try{let Nt=w.textures[yt],qt=Nt.format,ne=Nt.type;w.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+yt);let Pt=Dh(Nt);if(Pt.__formatReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pt.__typeReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=w.width-q&&tt>=0&&tt<=w.height-Z&&H.readPixels(V,tt,q,Z,nt.convert(qt),nt.convert(ne),vt)}finally{let Nt=ut!==null?zt.get(ut).__webglFramebuffer:null;xt.bindFramebuffer(H.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(w,V,tt,q,Z,vt,It,yt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=zt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&It!==void 0&&(Tt=Tt[It],Array.isArray(Tt)&&(Tt=Tt[0])),Tt)if(V>=0&&V<=w.width-q&&tt>=0&&tt<=w.height-Z){xt.bindFramebuffer(H.FRAMEBUFFER,Tt);let Nt=w.textures[yt],qt=Nt.format,ne=Nt.type;w.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+yt);let Pt=Dh(Nt);if(Pt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ie=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,ie),H.bufferData(H.PIXEL_PACK_BUFFER,vt.byteLength,H.STREAM_READ),H.readPixels(V,tt,q,Z,nt.convert(qt),nt.convert(ne),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let Ie=ut!==null?zt.get(ut).__webglFramebuffer:null;xt.bindFramebuffer(H.FRAMEBUFFER,Ie);let Me=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await pd(H,Me,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,ie),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,vt),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(ie),H.deleteSync(Me),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,V=null,tt=0){let q=Math.pow(2,-tt),Z=Math.floor(w.image.width*q),vt=Math.floor(w.image.height*q),It=V!==null?V.x:0,yt=V!==null?V.y:0;B.setTexture2D(w,0),H.copyTexSubImage2D(H.TEXTURE_2D,tt,0,0,It,yt,Z,vt),xt.unbindTexture()},this.copyTextureToTexture=function(w,V,tt=null,q=null,Z=0,vt=0){let It,yt,Tt,Nt,qt,ne,Pt,ie,Ie,Me=w.isCompressedTexture?w.mipmaps[vt]:w.image;if(tt!==null)It=tt.max.x-tt.min.x,yt=tt.max.y-tt.min.y,Tt=tt.isBox3?tt.max.z-tt.min.z:1,Nt=tt.min.x,qt=tt.min.y,ne=tt.isBox3?tt.min.z:0;else{let ce=Math.pow(2,-Z);It=Math.floor(Me.width*ce),yt=Math.floor(Me.height*ce),w.isDataArrayTexture?Tt=Me.depth:w.isData3DTexture?Tt=Math.floor(Me.depth*ce):Tt=1,Nt=0,qt=0,ne=0}q!==null?(Pt=q.x,ie=q.y,Ie=q.z):(Pt=0,ie=0,Ie=0);let ye=nt.convert(V.format),Ge=nt.convert(V.type),Lt;V.isData3DTexture?(B.setTexture3D(V,0),Lt=H.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(B.setTexture2DArray(V,0),Lt=H.TEXTURE_2D_ARRAY):(B.setTexture2D(V,0),Lt=H.TEXTURE_2D),xt.activeTexture(H.TEXTURE0),xt.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,V.flipY),xt.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),xt.pixelStorei(H.UNPACK_ALIGNMENT,V.unpackAlignment);let Ye=xt.getParameter(H.UNPACK_ROW_LENGTH),ue=xt.getParameter(H.UNPACK_IMAGE_HEIGHT),Pi=xt.getParameter(H.UNPACK_SKIP_PIXELS),Ve=xt.getParameter(H.UNPACK_SKIP_ROWS),ea=xt.getParameter(H.UNPACK_SKIP_IMAGES);xt.pixelStorei(H.UNPACK_ROW_LENGTH,Me.width),xt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Me.height),xt.pixelStorei(H.UNPACK_SKIP_PIXELS,Nt),xt.pixelStorei(H.UNPACK_SKIP_ROWS,qt),xt.pixelStorei(H.UNPACK_SKIP_IMAGES,ne);let di=w.isDataArrayTexture||w.isData3DTexture,Li=V.isDataArrayTexture||V.isData3DTexture;if(w.isDepthTexture){let ce=zt.get(w),ke=zt.get(V),wn=zt.get(ce.__renderTarget),Ae=zt.get(ke.__renderTarget);xt.bindFramebuffer(H.READ_FRAMEBUFFER,wn.__webglFramebuffer),xt.bindFramebuffer(H.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Oe=0;Oe<Tt;Oe++)di&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,zt.get(w).__webglTexture,Z,ne+Oe),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,zt.get(V).__webglTexture,vt,Ie+Oe)),H.blitFramebuffer(Nt,qt,Nt+It,qt+yt,Pt,ie,Pt+It,ie+yt,H.DEPTH_BUFFER_BIT,H.NEAREST);xt.bindFramebuffer(H.READ_FRAMEBUFFER,null),xt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(Z!==0||w.isRenderTargetTexture||zt.has(w)){let ce=zt.get(w),ke=zt.get(V);xt.bindFramebuffer(H.READ_FRAMEBUFFER,L),xt.bindFramebuffer(H.DRAW_FRAMEBUFFER,$);for(let wn=0;wn<Tt;wn++)di?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ce.__webglTexture,Z,ne+wn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ce.__webglTexture,Z),Li?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ke.__webglTexture,vt,Ie+wn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ke.__webglTexture,vt),Z!==0?H.blitFramebuffer(Nt,qt,Nt+It,qt+yt,Pt,ie,Pt+It,ie+yt,H.COLOR_BUFFER_BIT,H.NEAREST):Li?H.copyTexSubImage3D(Lt,vt,Pt,ie,Ie+wn,Nt,qt,It,yt):H.copyTexSubImage2D(Lt,vt,Pt,ie,Nt,qt,It,yt);xt.bindFramebuffer(H.READ_FRAMEBUFFER,null),xt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Li?w.isDataTexture||w.isData3DTexture?H.texSubImage3D(Lt,vt,Pt,ie,Ie,It,yt,Tt,ye,Ge,Me.data):V.isCompressedArrayTexture?H.compressedTexSubImage3D(Lt,vt,Pt,ie,Ie,It,yt,Tt,ye,Me.data):H.texSubImage3D(Lt,vt,Pt,ie,Ie,It,yt,Tt,ye,Ge,Me):w.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,vt,Pt,ie,It,yt,ye,Ge,Me.data):w.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,vt,Pt,ie,Me.width,Me.height,ye,Me.data):H.texSubImage2D(H.TEXTURE_2D,vt,Pt,ie,It,yt,ye,Ge,Me);xt.pixelStorei(H.UNPACK_ROW_LENGTH,Ye),xt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ue),xt.pixelStorei(H.UNPACK_SKIP_PIXELS,Pi),xt.pixelStorei(H.UNPACK_SKIP_ROWS,Ve),xt.pixelStorei(H.UNPACK_SKIP_IMAGES,ea),vt===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&H.generateMipmap(Lt),xt.unbindTexture()},this.initRenderTarget=function(w){zt.get(w).__webglFramebuffer===void 0&&B.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?B.setTextureCube(w,0):w.isData3DTexture?B.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?B.setTexture2DArray(w,0):B.setTexture2D(w,0),xt.unbindTexture()},this.resetState=function(){J=0,j=0,ut=null,xt.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}};var yy=i=>i.map(t=>{let e=new Gi(t[0].map(n=>new ft(n[0],n[1])));return t.slice(1).forEach(n=>e.holes.push(new Si(n.map(s=>new ft(s[0],s[1]))))),e});function vy(i){let t=i(0,0,0),e=i(1,0,0),n=i(0,1,0),s=i(0,0,1),r=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],a=[n[0]-t[0],n[1]-t[1],n[2]-t[2]],o=[s[0]-t[0],s[1]-t[1],s[2]-t[2]];return Math.sign(r[0]*(a[1]*o[2]-a[2]*o[1])-r[1]*(a[0]*o[2]-a[2]*o[0])+r[2]*(a[0]*o[1]-a[1]*o[0]))}function rf(i,t,e){let n=i.attributes.position,s=new Float32Array(n.count*3);for(let a=0;a<n.count;a++){let o=t(...e(n.getX(a),n.getY(a),n.getZ(a)));s[3*a]=o[0],s[3*a+1]=o[1],s[3*a+2]=o[2]}if(vy(t)<0)for(let a=0;a<s.length;a+=9)for(let o=0;o<3;o++){let l=s[a+3+o];s[a+3+o]=s[a+6+o],s[a+6+o]=l}let r=new nn;return r.setAttribute("position",new Mn(s,3)),r.computeVertexNormals(),i.dispose(),r}function ks(i,t,{ingleteIni:e=!0,ingleteFin:n=!0},s){let r=new Cs(yy(i),{depth:1,bevelEnabled:!1,steps:1,curveSegments:6});return rf(r,s,(a,o,l)=>[a,o,l<.5?e?-o:0:t+(n?o:0)])}function My(i,t,e,n){let s=new Gi(i.map(r=>new ft(r[0],r[1])));if(t&&t.r>0){let r=new Si;r.absarc(t.c[0],t.c[1],t.r,0,Math.PI*2,!0),s.holes.push(r)}return rf(new Cs(s,{depth:e,bevelEnabled:!1,curveSegments:24}),n,(r,a,o)=>[r,a,o])}function gh(i,t,e){let n=[[Di(i,t)]],s=t.brazo;return[ks(n,s,{ingleteIni:!0,ingleteFin:!1},e.a),ks(n,s,{ingleteIni:!0,ingleteFin:!1},e.b)]}function _h(i,t,e){let{espesor:n,holgura:s,ancho:r,pestana:a,taladro:o}=t,l=i.S,c=[ks([[Di(i,t)]],r,{ingleteIni:!1,ingleteFin:!1},e)],d=l+s,m=l+s+n+a,f=Math.min(o/2,a/2-1,r/2-1);return c.push(My([[d,0],[m,0],[m,r],[d,r]],f>.4?{r:f,c:[m-a/2,r/2]}:null,n,(p,x,S)=>e(-n+S,p,x))),c}function $r(i,t=ns){let e=i.ext>0?i.P+t.holgura+t.espesor:i.P;return gh(i,t,{a:(n,s,r)=>[r,s,e-n],b:(n,s,r)=>[-s,-r,e-n]})}function qr(i,t=ns){return _h(i,t,(e,n,s)=>[s,n,e+t.espesor])}function af(i){let t=0;for(let e of i){let n=e.attributes.position.array;for(let s=0;s<n.length;s+=9)t+=(n[s]*(n[s+4]*n[s+8]-n[s+5]*n[s+7])-n[s+1]*(n[s+3]*n[s+8]-n[s+5]*n[s+6])+n[s+2]*(n[s+3]*n[s+7]-n[s+4]*n[s+6]))/6}return t}function Sy(i){let t=[1/0,1/0,1/0],e=[-1/0,-1/0,-1/0];for(let n of i){let s=n.attributes.position.array;for(let r=0;r<s.length;r++)t[r%3]=Math.min(t[r%3],s[r]),e[r%3]=Math.max(e[r%3],s[r])}return{min:t,max:e}}function of(i,t="AISLANTECH"){let e=Sy(i),n=[-e.min[0],-e.min[1],-e.min[2]],s=i.reduce((l,c)=>l+c.attributes.position.count/3,0),r=new ArrayBuffer(84+50*s),a=new DataView(r);for(let l=0;l<Math.min(80,t.length);l++)a.setUint8(l,t.charCodeAt(l)&127);a.setUint32(80,s,!0);let o=84;for(let l of i){let c=l.attributes.position.array;for(let d=0;d<c.length;d+=9){let m=[0,3,6].map(M=>[c[d+M]+n[0],c[d+M+1]+n[1],c[d+M+2]+n[2]]),f=[m[1][0]-m[0][0],m[1][1]-m[0][1],m[1][2]-m[0][2]],p=[m[2][0]-m[0][0],m[2][1]-m[0][1],m[2][2]-m[0][2]],x=f[1]*p[2]-f[2]*p[1],S=f[2]*p[0]-f[0]*p[2],_=f[0]*p[1]-f[1]*p[0],g=Math.hypot(x,S,_)||1;a.setFloat32(o,x/g,!0),a.setFloat32(o+4,S/g,!0),a.setFloat32(o+8,_/g,!0),o+=12;for(let M of m)a.setFloat32(o,M[0],!0),a.setFloat32(o+4,M[1],!0),a.setFloat32(o+8,M[2],!0),o+=12;a.setUint16(o,0,!0),o+=2}}return new Uint8Array(r)}var lf={type:"change"},yh={type:"start"},hf={type:"end"},vl=new yi,cf=new un,by=Math.cos(70*jc.DEG2RAD),Ue=new W,rn=2*Math.PI,de={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},xh=1e-6,Ml=class extends Dr{constructor(t,e=null){super(t,e),this.state=de.NONE,this.target=new W,this.cursor=new W,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ai.ROTATE,MIDDLE:Ai.DOLLY,RIGHT:Ai.PAN},this.touches={ONE:wi.ROTATE,TWO:wi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new W,this._lastQuaternion=new dn,this._lastTargetPosition=new W,this._quat=new dn().setFromUnitVectors(t.up,new W(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ls,this._sphericalDelta=new Ls,this._scale=1,this._panOffset=new W,this._rotateStart=new ft,this._rotateEnd=new ft,this._rotateDelta=new ft,this._panStart=new ft,this._panEnd=new ft,this._panDelta=new ft,this._dollyStart=new ft,this._dollyEnd=new ft,this._dollyDelta=new ft,this._dollyDirection=new W,this._mouse=new ft,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ty.bind(this),this._onPointerDown=Ey.bind(this),this._onPointerUp=Ay.bind(this),this._onContextMenu=Dy.bind(this),this._onMouseWheel=Cy.bind(this),this._onKeyDown=Iy.bind(this),this._onTouchStart=Py.bind(this),this._onTouchMove=Ly.bind(this),this._onMouseDown=wy.bind(this),this._onMouseMove=Ry.bind(this),this._interceptControlDown=Ny.bind(this),this._interceptControlUp=Uy.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=de.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(lf),this.update(),this.state=de.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Ue.copy(e).sub(this.target),Ue.applyQuaternion(this._quat),this._spherical.setFromVector3(Ue),this.autoRotate&&this.state===de.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=rn:n>Math.PI&&(n-=rn),s<-Math.PI?s+=rn:s>Math.PI&&(s-=rn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Ue.setFromSpherical(this._spherical),Ue.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ue),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Ue.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new W(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new W(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Ue.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(vl.origin.copy(this.object.position),vl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(vl.direction))<by?this.object.lookAt(this.target):(cf.setFromNormalAndCoplanarPoint(this.object.up,this.target),vl.intersectPlane(cf,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>xh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>xh||this._lastTargetPosition.distanceToSquared(this.target)>xh?(this.dispatchEvent(lf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?rn/60*this.autoRotateSpeed*t:rn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ue.setFromMatrixColumn(e,0),Ue.multiplyScalar(-t),this._panOffset.add(Ue)}_panUp(t,e){this.screenSpacePanning===!0?Ue.setFromMatrixColumn(e,1):(Ue.setFromMatrixColumn(e,0),Ue.crossVectors(this.object.up,Ue)),Ue.multiplyScalar(t),this._panOffset.add(Ue)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ue.copy(s).sub(this.target);let r=Ue.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(rn*this._rotateDelta.x/e.clientHeight),this._rotateUp(rn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(rn*this._rotateDelta.x/e.clientHeight),this._rotateUp(rn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ft,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Ey(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Ty(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Ay(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(hf),this.state=de.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function wy(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ai.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=de.DOLLY;break;case Ai.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=de.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=de.ROTATE}break;case Ai.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=de.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=de.PAN}break;default:this.state=de.NONE}this.state!==de.NONE&&this.dispatchEvent(yh)}function Ry(i){switch(this.state){case de.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case de.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case de.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Cy(i){this.enabled===!1||this.enableZoom===!1||this.state!==de.NONE||(i.preventDefault(),this.dispatchEvent(yh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(hf))}function Iy(i){this.enabled!==!1&&this._handleKeyDown(i)}function Py(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case wi.ROTATE:if(this.enableRotate===!1){this.state=de.NONE;break}this._handleTouchStartRotate(i),this.state=de.TOUCH_ROTATE;break;case wi.PAN:if(this.enablePan===!1){this.state=de.NONE;break}this._handleTouchStartPan(i),this.state=de.TOUCH_PAN;break;default:this.state=de.NONE}break;case 2:switch(this.touches.TWO){case wi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=de.TOUCH_DOLLY_PAN;break;case wi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=de.TOUCH_DOLLY_ROTATE;break;default:this.state=de.NONE}break;default:this.state=de.NONE}this.state!==de.NONE&&this.dispatchEvent(yh)}function Ly(i){switch(this._trackPointer(i),this.state){case de.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case de.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case de.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case de.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=de.NONE}}function Dy(i){this.enabled!==!1&&i.preventDefault()}function Ny(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Uy(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Oy={ACERO:{color:9279910,roughness:.4,metalness:.55},EPS:{color:15001578,roughness:.95,metalness:0},EPS_G:{color:7041143,roughness:.95,metalness:0},ACC:{color:13208149,roughness:.55,metalness:0},MURO:{color:11902854,roughness:1,metalness:0,transparent:!0,opacity:.18,depthWrite:!1}};function Fy(i,t,e,n=4){let s=(r,a,o,l,c,d,m=!0,f=!0)=>({id:r,nombre:a,L:d,ini:m,fin:f,map:(p,x,S)=>[o[0]+S*l[0]+x*c[0],o[1]+S*l[1]+x*c[1],p]});return Number(n)===3?[s("jambaIzq","Jamba izquierda",[e,0],[0,1],[-1,0],t-e,!1,!0),s("dintel","Dintel",[e,t-e],[1,0],[0,1],i-2*e),s("jambaDer","Jamba derecha",[i-e,t-e],[0,-1],[1,0],t-e,!0,!1)]:[s("jambaIzq","Jamba izquierda",[e,e],[0,1],[-1,0],t-2*e),s("dintel","Dintel",[e,t-e],[1,0],[0,1],i-2*e),s("jambaDer","Jamba derecha",[i-e,t-e],[0,-1],[1,0],t-2*e),s("alfeizar","Alf\xE9izar",[i-e,e],[-1,0],[0,-1],i-2*e)]}var Sl=class{constructor(t,e){this.el=t,this.tip=e,this.renderer=new _l({antialias:!0,preserveDrawingBuffer:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setClearColor(16251130),t.appendChild(this.renderer.domElement),this.scene=new hr,this.camera=new Ze(32,1,1,1e5),this.controls=new Ml(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.12,this.scene.add(new Rr(16777215,9080726,1.6));let n=new Is(16777215,1.5);n.position.set(-1500,2500,-1800),this.scene.add(n);let s=new Is(16777215,.6);s.position.set(1500,800,2e3),this.scene.add(s),this.grupo=new ni,this.scene.add(this.grupo),this.mats=Object.fromEntries(Object.entries(Oy).map(([a,o])=>[a,new Tr({...o,side:bn,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})])),this.matArista=new zi({color:4079166,transparent:!0,opacity:.35}),this.ray=new Pr,this.ptr=new ft,this.renderer.domElement.addEventListener("pointermove",a=>this.hover(a)),this.renderer.domElement.addEventListener("pointerleave",()=>{this.tip&&(this.tip.style.display="none")}),new ResizeObserver(()=>this.redimensionar()).observe(t),this.redimensionar();let r=()=>{this.controls.update(),this.renderer.render(this.scene,this.camera),requestAnimationFrame(r)};r()}redimensionar(){let t=this.el.clientWidth,e=this.el.clientHeight||400;this.renderer.setSize(t,e),this.camera.aspect=t/e,this.camera.updateProjectionMatrix()}limpiar(){this.grupo.traverse(t=>{t.geometry&&t.geometry.dispose()}),this.grupo.clear()}malla(t,e,n,s=!1){let r=new Sn(t,this.mats[e]);if(r.userData.info=n,this.grupo.add(r),s){let a=new As(new gr(t,30),this.matArista);a.raycast=()=>{},this.grupo.add(a)}return r}construir(t,e,{vista:n="esquina",ac:s,muro:r,verMuro:a=!0,transparente:o=!1,grafitado:l=!0,accesorios:c=!0,reencuadrar:d=!1}){this.limpiar();let m=t.perfil,f=t.H,p=l?"EPS_G":"EPS";this.mats.EPS.transparent=this.mats.EPS_G.transparent=o,this.mats.EPS.opacity=this.mats.EPS_G.opacity=o?.45:1,this.mats.EPS.depthWrite=this.mats.EPS_G.depthWrite=!o;let x=(e.relleno===!1?kn(t.funda):t.funda).map(b=>b.map(I=>I.slice(0,-1))),S=[[m.exterior,...m.huecos]];if(n==="escuadra"||n==="fijacion"){let b=n==="escuadra"?$r(t,s):qr(t,s);for(let X of b)this.malla(X,"ACC",n==="escuadra"?"Escuadra \xB7 orientaci\xF3n de impresi\xF3n":"Fijaci\xF3n lateral \xB7 orientaci\xF3n de impresi\xF3n",!0);let I=new Ln().setFromObject(this.grupo),P=I.getCenter(new W),y=I.getSize(new W),A=new Lr(Math.ceil(Math.max(y.x,y.y)*1.6/10)*10,Math.ceil(Math.max(y.x,y.y)*1.6/10),10066329,14540253);A.rotation.x=Math.PI/2,A.position.set(P.x,P.y,-.05),this.grupo.add(A),this.camera.up.set(0,0,1),this.vista=n,(d||this.vistaPrev!==n)&&this.encuadrar(new W(.9,-1.2,.9)),this.vistaPrev=n;return}this.camera.up.set(0,1,0);let _=e.ancho,g=e.alto,M=Fy(_,g,f,e.lados),R=Math.max(220,t.S*4);for(let b of M){let I=b.L,P=b.ini,y=b.fin,A=b.map;if(n==="esquina")if(b.id==="jambaIzq"){let X=Math.max(0,I-R);A=(N,z,Y)=>b.map(N,z,Y+X),I=I-X,P=!1}else if(b.id==="dintel")I=Math.min(I,R),y=!1;else continue;this.malla(ks(S,I,{ingleteIni:P,ingleteFin:y},A),"ACERO",`Premarco \xB7 ${b.nombre}`),this.malla(ks(x,I,{ingleteIni:P,ingleteFin:y},A),p,`Funda de EPS \xB7 ${b.nombre} \xB7 ${Math.round(b.L+(b.ini?t.S:0)+(b.fin?t.S:0))} mm (arista de obra)`,!o)}if(c){for(let b=0;b<M.length;b++){let I=M[b],P=M[(b+1)%M.length];if(!(!I.fin||!P.ini)&&!(n==="esquina"&&!(I.id==="jambaIzq"&&P.id==="dintel")))for(let y of gh(t,s,{a:P.map,b:(A,X,N)=>I.map(A,X,I.L-N)}))this.malla(y,"ACC","Escuadra impresa en 3D",!0)}for(let b of M){if(n==="esquina"&&b.id!=="jambaIzq"&&b.id!=="dintel")continue;let I=b.L+(b.ini?f:0)+(b.fin?f:0),P=la(I,s),y=b.ini?-f:0,A=P===1?[I/2]:Array.from({length:P},(X,N)=>s.aExtremo+N*(I-2*s.aExtremo)/(P-1));for(let X of A){let N=y+X-s.ancho/2;if(!(n==="esquina"&&!(b.id==="dintel"?N<Math.min(b.L,R)-s.ancho:N>b.L-R)))for(let z of _h(t,s,(Y,Q,L)=>b.map(Y,Q,L+N)))this.malla(z,"ACC","Fijaci\xF3n lateral impresa en 3D",!0)}}}if(a&&r){let b=t.e,I=r.retranqueo||0,P=r.espesor,y=250,A=-b,X=_+b,N=Number(e.lados)===3?0:-b,z=g+b,Y=(L,$,J,j,ut)=>{let et=new Mi(J-L,j-$,P);et.translate((L+J)/2,($+j)/2,P/2-I),this.malla(et,"MURO",ut)},Q=n==="esquina"?[A-y,Math.max(N,z-R-60),Math.min(X,A+R+60),z+y]:[A-y,N-y,X+y,z+y];Y(Q[0],z,Q[2],Q[3],`Muro de referencia \xB7 ${P} mm (solo visual)`),Y(Q[0],Q[1],A,z,`Muro de referencia \xB7 ${P} mm (solo visual)`),n!=="esquina"&&(Y(X,Q[1],Q[2],z,"Muro de referencia"),Number(e.lados)!==3&&Y(A,Q[1],X,N,"Muro de referencia"))}(d||this.vistaPrev!==n)&&this.encuadrar(n==="esquina"?new W(.55,-.35,1):new W(.35,-.25,1)),this.vistaPrev=n}encuadrar(t){this.dir=t||this.dir||new W(.55,-.35,1);let e=new Ln;if(this.grupo.children.forEach(a=>{!a.isGridHelper&&a.material!==this.mats.MURO&&e.expandByObject(a)}),e.isEmpty())return;let n=e.getCenter(new W),r=e.getSize(new W).length()/2/Math.sin(this.camera.fov*Math.PI/360)*1.05;this.camera.position.copy(n).add(this.dir.clone().normalize().multiplyScalar(r)),this.camera.near=Math.max(.1,r/100),this.camera.far=r*50,this.camera.updateProjectionMatrix(),this.controls.target.copy(n),this.controls.update()}hover(t){if(!this.tip)return;let e=this.renderer.domElement.getBoundingClientRect();this.ptr.set((t.clientX-e.left)/e.width*2-1,-((t.clientY-e.top)/e.height)*2+1),this.ray.setFromCamera(this.ptr,this.camera);let n=this.ray.intersectObjects(this.grupo.children.filter(s=>s.isMesh),!1)[0];if(!n||!n.object.userData.info){this.tip.style.display="none";return}this.tip.textContent=n.object.userData.info,this.tip.style.display="block",this.tip.style.left=t.clientX+14+"px",this.tip.style.top=t.clientY+12+"px"}};var vh=`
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

`;var Xb=Math.PI/180;function df(i,{res:t=600,ti:e=20,te:n=0,mallado:s=!0}={}){let r=Object.keys(i.materiales),a=1/0,o=-1/0,l=1/0,c=-1/0;i.polys.forEach(f=>f.pts.forEach(p=>{a=Math.min(a,p.x),o=Math.max(o,p.x),l=Math.min(l,p.y),c=Math.max(c,p.y)}));let d=(o-a)*.05,m=(c-l)*.05;return{polygons:i.polys.map(f=>({pts:f.pts,matIdx:r.indexOf(f.comp)})),materials:r.map(f=>({k:i.materiales[f].k,kind:i.materiales[f].kind})),boundaryEdges:i.bordes,bounds:{minX:a-d,maxX:o+d,minY:l-m,maxY:c+m},res:Math.round(t*(i.escalaMalla||1)),te:n,ti:e,emiss:.9,flowDir:"h",dTcav:10,lp:i.lp/1e3,meshCheck:s,RsU:{vent:.13},RsF:{vent:.13}}}var Mh=null;function ky(){return Mh||(Mh=URL.createObjectURL(new Blob([vh+`
self.onmessage = function (e) { const m = e.data; try {
  if (m.modo === 'analizar') { const r = AT_analyze(m.params, pr => self.postMessage({ tipo: 'progreso', valor: pr }));
    self.postMessage({ tipo: 'ok', id: m.id, r }, [r.T.buffer, r.TF.buffer, r.kGrid.buffer]); }
  else if (m.modo === 'verificar') { self.postMessage({ tipo: 'ok', id: m.id, r: AT_runVerification() }); }
} catch (err) { self.postMessage({ tipo: 'error', id: m.id, mensaje: (err && err.message) || String(err) }); } };`],{type:"application/javascript"}))),new Worker(Mh)}var uf=Promise.resolve();function Sh(i,t){let e=()=>new Promise((s,r)=>{let a=ky();a.onmessage=o=>{let l=o.data;if(l.tipo==="progreso"){t&&t(l.valor);return}a.terminate(),l.tipo==="ok"?s(l.r):r(new Error(l.mensaje))},a.onerror=o=>{a.terminate(),r(new Error(o.message||"Error en el c\xE1lculo"))},a.postMessage({modo:"analizar",params:i,id:1})}),n=uf.then(e,e);return uf=n.catch(()=>{}),n}var Yr=(vh.match(/AT_VERSION\s*=\s*'([^']+)'/)||[])[1]||"?";function ff(i,{ti:t,te:e,fRsiMin:n=.7}){return{U:i.U,L2D:i.L2D,fRsi:i.fRsi,tsiMin:i.tsiMin,tsiMinX:i.tsiMinX,tsiMinY:i.tsiMinY,ti:t,te:e,fRsiMin:n,cumpleFRsi:i.fRsi>=n-1e-12,convergido:i.conv.U.ok&&i.conv.F.ok,malla:i.mesh?i.mesh.change:null,res:i.grid?Math.round(Math.max(i.grid.nx,i.grid.ny)):null,version:i.version,fecha:new Date().toISOString()}}var zy=[["\u2014 Sin asignar \u2014",0,"#e0e0e0","unassigned"],["Cavidad aire NO ventilada (\u03BBeq ISO 10077-2)",0,"#ecf0f1","cav_unvent"],["Cavidad aire ligeramente ventilada (2\xB7\u03BBeq)",0,"#d5dbdb","cav_slight"],["Cavidad aire BIEN ventilada (= exterior)",0,"#b3e5fc","cav_vent"],["Aluminio",160,"#95a5a6","solid"],["Acero (Carbono)",50,"#546e7a","solid"],["Acero Inoxidable",17,"#b0bec5","solid"],["Poliamida 25% FV",.3,"#d35400","solid"],["PVC R\xEDgido",.17,"#9b59b6","solid"],["EPDM / Juntas",.25,"#2c3e50","solid"],["Silicona",.35,"#00bcd4","solid"],["Madera Blanda",.13,"#d3a36a","solid"],["Madera Dura",.18,"#8d6e63","solid"],["Tablero OSB",.13,"#c9a227","solid"],["Vidrio S\xF3dico",1,"#81d4fa","solid"],["Ladrillo Macizo (CTE)",.87,"#d84315","solid"],["Aislante XPS (CTE)",.034,"#f1c40f","solid"],["Aislante EPS (CTE)",.039,"#ffee58","solid"],["Poliuretano PUR (CTE)",.028,"#f39c12","solid"],["Lana Mineral MW (CTE)",.035,"#a1887f","solid"]].map(([i,t,e,n])=>({name:i,k:t,color:e,kind:n}));function pf(i){let t=zy.map(s=>({...s})),e=(s,r,a,o)=>{let l=t.findIndex(c=>c.kind===a&&(a!=="solid"||Math.abs(c.k-r)<1e-9&&c.name===s));return l<0&&(t.push({name:s,k:r,color:o,kind:a}),l=t.length-1),l},n=i.map(({nombre:s,modelo:r,ti:a=20,te:o=0})=>{let l={};for(let[_,g]of Object.entries(r.materiales))l[_]=g.kind==="solid"?e(`${g.nombre} (\u03BB ${g.k})`,g.k,"solid",g.color):e(null,0,g.kind);let c=r.polys.map(_=>{let g=0;return _.pts.forEach((M,R)=>{let b=_.pts[(R+1)%_.pts.length];g+=M.x*b.y-b.x*M.y}),{pts:_.pts,signedArea:g/2,area:Math.abs(g/2),matIdx:l[_.comp]}}),d=r.bordes.map(_=>({p1:_.p1,p2:_.p2,type:_.type})),m=d.map(()=>[]);for(let _=0;_<d.length;_++)for(let g=_+1;g<d.length;g++){let M=d[_],R=d[g],b=(I,P)=>Math.hypot(I.x-P.x,I.y-P.y);Math.min(b(M.p1,R.p1),b(M.p1,R.p2),b(M.p2,R.p1),b(M.p2,R.p2))<.2&&(m[_].push(g),m[g].push(_))}let f=1/0,p=-1/0,x=1/0,S=-1/0;return c.forEach(_=>_.pts.forEach(g=>{f=Math.min(f,g.x),p=Math.max(p,g.x),x=Math.min(x,g.y),S=Math.max(S,g.y)})),{name:s,polygons:c,boundaryEdges:d,boundaryAdj:m,minX:f,maxX:p,minY:x,maxY:S,cropRect:null,calcBounds:null,zoomLevel:1,offsetX:0,offsetY:0,baseScale:1,T:null,kGrid:null,TF:null,showThermalMap:!1,showIsotherms:!1,lastU:0,lastFlux:0,lastL2D:0,lastFRsi:0,lastTsiMin:0,lastTsiMinX:null,lastTsiMinY:null,lastAlgo:"FDM \xB7 gradiente conjugado (v2)",results:null,settings:{tol:.1,Lp:r.lp,tExt:o,tInt:a,res:Math.round(600*(r.escalaMalla||1)),emiss:.9,flowDir:"h",dTcav:10,rsVent:.13,fRsiMin:.7,meshCheck:!0,psi:[]}}});return{format:"aislantherm",version:Yr,origen:"Presupuestador caj\xF3n t\xFAnel \xB7 AISLANTECH",materials:t,workspaces:n}}var Gy=50,bh=300,Vy=.13,Hy=.04,bl=i=>(i[0][0]===i[i.length-1][0]&&i[0][1]===i[i.length-1][1]?i.slice(0,-1):i).map(([t,e])=>({x:t,y:e})),Wy=(i,t,e,n)=>[{x:i,y:t},{x:e,y:t},{x:e,y:n},{x:i,y:n}],Ii=(i,t,e,n,s)=>({p1:{x:i,y:t},p2:{x:e,y:n},type:s});function mf(i,t,{mat:e,muro:n,conFunda:s=!0,lambdaAcero:r=Gy}){let{D:a,H:o}=i,l=t.e,c=s?t.P:a,d=s?o+l:o,m=o+l+bh,f=Math.max(0,n.retranqueo||0),p=n.espesor,x=[];if(x.push({pts:Wy(-f,d,p-f,m),comp:"muro",nombre:n.nombre||"Muro"}),s){let g=oa(i,t),M=t.relleno===!1?kn(g.funda):g.funda;for(let R of M)x.push({pts:bl(R[0]),comp:"eps",nombre:"Funda de EPS"});for(let R of g.holguraZona)x.push({pts:bl(R[0]),comp:"holgura",nombre:"Holgura de montaje"})}x.push({pts:bl(i.exterior),comp:"acero",nombre:"Premarco de acero"}),i.huecos.forEach(g=>x.push({pts:bl(g),comp:"tubo",nombre:"C\xE1mara del tubo"}));let S=[Ii(0,0,c,0,3),Ii(0,0,0,d,2),...f>0?[Ii(-f,d,0,d,2)]:[],Ii(-f,d,-f,m,2),Ii(c,0,c,d,1),Ii(c,d,p-f,d,1),Ii(p-f,d,p-f,m,1),Ii(-f,m,p-f,m,3)],_={eps:{nombre:e.nombre,k:e.lambda,kind:"solid",color:"#e4e7ea"},acero:{nombre:"Acero (premarco)",k:r,kind:"solid",color:"#546e7a"},tubo:{nombre:"C\xE1mara del tubo \xB7 aire no ventilado (\u03BBeq)",k:0,kind:"cav_unvent",color:"#ecf0f1"},holgura:{nombre:"Holgura de montaje \xB7 aire no ventilado (\u03BBeq)",k:0,kind:"cav_unvent",color:"#f5f5f5"},muro:{nombre:`${n.nombre||"Muro"} (\u03BB equivalente)`,k:n.lambda,kind:"solid",color:"#c8b49c"}};return s||(delete _.eps,delete _.holgura),s&&!x.some(g=>g.comp==="holgura")&&delete _.holgura,i.huecos.length||delete _.tubo,{polys:x,materiales:_,bordes:S,lp:m,lRef:m,conFunda:s,muro:{...n,Vc:m},escalaMalla:1}}var zs=i=>1/(Vy+i.espesor/1e3/i.lambda+Hy);function gf(i,{res:t=450,ti:e=20,te:n=0}={}){let s=df(i,{res:t,ti:e,te:n,mallado:!1});return s.psiRefs=[{U:zs(i.muro),l_mm:i.lRef}],s}function _f(i,{ti:t,te:e,fRsiMin:n=.7},s){let r=ff(i,{ti:t,te:e,fRsiMin:n}),a=zs(s.muro);return{...r,U:void 0,Umuro:a,psi:Number.isFinite(i.psi)?i.psi:i.L2D-a*s.lRef/1e3,lRef:s.lRef,conFunda:s.conFunda}}function xf(i){let t=pf(i);return t.origen="Presupuestador funda de premarco \xB7 AISLANTECH",t}function Eh(i,t,e,{ti:n,te:s},r=45){let a=i.getContext("2d"),o=i.width,l=i.height,c=e.polys.filter(L=>L.comp!=="muro"),d=1/0,m=-1/0,f=1/0,p=-1/0;c.forEach(L=>L.pts.forEach($=>{d=Math.min(d,$.x),m=Math.max(m,$.x),f=Math.min(f,$.y),p=Math.max(p,$.y)})),d=Math.min(d,-(e.muro.retranqueo||0))-r*.4,m+=r,f-=8,p+=r;let x=Math.min((o-40)/(m-d),(l-90)/(p-f)),S=(o-(m-d)*x)/2-d*x,_=40+(p-f)*x+f*x,g=L=>S+L*x,M=L=>_-L*x;a.fillStyle="#fff",a.fillRect(0,0,o,l),a.save(),a.beginPath(),a.rect(g(d),M(p),(m-d)*x,(p-f)*x),a.clip();let R=t.grid,b=t.TF,I=t.kGrid,P=R.h*x,y=Math.max(0,Math.floor((d-R.x0)/R.h)),A=Math.min(R.nx-1,Math.ceil((m-R.x0)/R.h)),X=Math.max(0,Math.floor((f-R.y0)/R.h)),N=Math.min(R.ny-1,Math.ceil((p-R.y0)/R.h));for(let L=X;L<=N;L++)for(let $=y;$<=A;$++){let J=L*R.nx+$;if(!(I[J]>0))continue;let j=Math.max(0,Math.min(1,(b[J]-s)/(n-s)));a.fillStyle=`hsl(${(1-j)*240},75%,50%)`,a.fillRect(g(R.x0+$*R.h),M(R.y0+(L+1)*R.h),P+.6,P+.6)}a.fillStyle="rgba(160,0,0,0.95)";for(let L=X;L<=N;L++)for(let $=y;$<=A;$++){let J=L*R.nx+$;I[J]>0&&($<R.nx-1&&I[J+1]>0&&(b[J]-13)*(b[J+1]-13)<0&&a.fillRect(g(R.x0+($+1)*R.h)-1,M(R.y0+(L+.5)*R.h)-1,2,2),L<R.ny-1&&I[J+R.nx]>0&&(b[J]-13)*(b[J+R.nx]-13)<0&&a.fillRect(g(R.x0+($+.5)*R.h)-1,M(R.y0+(L+1)*R.h)-1,2,2))}for(let L of e.polys)a.beginPath(),L.pts.forEach(($,J)=>J?a.lineTo(g($.x),M($.y)):a.moveTo(g($.x),M($.y))),a.closePath(),a.strokeStyle=L.comp==="acero"?"rgba(0,0,0,0.85)":"rgba(0,0,0,0.45)",a.lineWidth=L.comp==="acero"?1.2:.8,a.stroke();a.lineWidth=4;for(let L of e.bordes)a.strokeStyle=L.type===2?"#d32f2f":L.type===1?"#1976d2":"#9e9e9e",a.setLineDash(L.type===3?[6,4]:[]),a.beginPath(),a.moveTo(g(L.p1.x),M(L.p1.y)),a.lineTo(g(L.p2.x),M(L.p2.y)),a.stroke();if(a.setLineDash([]),a.restore(),a.font="bold 13px Montserrat, sans-serif",a.fillStyle="#d32f2f",a.textAlign="left",a.fillText("INTERIOR",g(d)+2,26),a.fillStyle="#1976d2",a.textAlign="right",a.fillText("EXTERIOR",g(m)-2,26),a.fillStyle="#666",a.textAlign="center",a.font="11px Open Sans, sans-serif",a.fillText(e.conFunda?"CON FUNDA":"SIN FUNDA",o/2,26),a.fillText("carpinter\xEDa (adiab\xE1tico)",g(Math.min(20,(m+d)/2)),Math.min(l-34,M(f)+14)),a.textAlign="left",t.tsiMinX!==null&&t.tsiMinX!==void 0){let L=g(t.tsiMinX),$=M(t.tsiMinY);a.beginPath(),a.arc(L,$,8,0,7),a.strokeStyle="#fff",a.lineWidth=4,a.stroke(),a.strokeStyle="#d32f2f",a.lineWidth=2,a.stroke();let J=`\u03B8si,min ${t.tsiMin.toFixed(1).replace(".",",")} \xB0C`;a.font="bold 12px Montserrat, sans-serif";let j=a.measureText(J).width,ut=Math.min(L+12,o-j-12);a.fillStyle="rgba(255,255,255,.9)",a.fillRect(ut-4,$+10,j+8,17),a.fillStyle="#d32f2f",a.fillText(J,ut,$+23)}let z=l-16,Y=30,Q=o-60;for(let L=0;L<Q;L++)a.fillStyle=`hsl(${(1-L/Q)*240},75%,50%)`,a.fillRect(Y+L,z,1,8);a.fillStyle="#555",a.font="11px Open Sans, sans-serif",a.fillText(`${s} \xB0C`,Y,z-4),a.textAlign="right",a.fillText(`${n} \xB0C`,Y+Q,z-4),a.textAlign="center",a.fillText("campo de temperaturas (Rsi 0,25) \xB7 rojo: isoterma 13 \xB0C \xB7 vista parcial del muro",o/2,z-4),a.textAlign="left"}var ae=window.AISLANTECH_TARIFAS;if(!ae)throw new Error("Falta config/tarifas.js");var $e=Object.assign({ti:20,te:0,fRsiMin:.7,resolucion:450},ae.termico||{}),En={...ns,...ae.accesorios||{}},El={...Pl,...ae.limites||{}},Tl=ae.muros&&ae.muros.length?ae.muros:[{id:"eq015",nombre:"Muro con aislamiento (\u03BBeq 0,15)",espesor:250,lambda:.15}],ot=i=>document.getElementById(i),Qe=i=>i.toLocaleString("es-ES",{style:"currency",currency:ae.moneda||"EUR"}),Bt=(i,t=0)=>i.toLocaleString("es-ES",{minimumFractionDigits:t,maximumFractionDigits:t}),Ee=(i,t)=>i==null||!isFinite(i)?"\u2014":Bt(i,t),fe=i=>String(i??"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Mf=new URLSearchParams(location.search).get("modo")==="interno",Sf="aislantech.presupuestador.premarco.v1",bf="aislantech.presupuestador.premarco.perfiles",Th="aislantech.presupuestador.premarco.muro",Xy="aislantech.aislantherm.importar",$y="../Aislantherm%20v2.html?importar=presupuestador",Ef=()=>new Date().toLocaleDateString("es-ES"),ji={leer:(i,t)=>{try{return JSON.parse(localStorage.getItem(i))??t}catch{return t}},escribir:(i,t)=>{try{return localStorage.setItem(i,JSON.stringify(t)),!0}catch{return!1}}},Tf=["perfil","ladoInt","ladoCarp","unidades","P","e","holgura","relleno","material","ancho","alto","lados","cantidad","referencia"],qy=["relleno"],Yy=["perfil","ladoInt","ladoCarp","unidades","material","referencia"],Hs=()=>({...ae.porDefecto,referencia:""}),gn=ji.leer(bf,{}),Tn={...ae.muroPorDefecto||{muro:Tl[0].id,retranqueo:0},...ji.leer(Th,{})},me=jy()||Hs(),oe=ji.leer(Sf,{}).lineas||[],_n=null,ge=null,an=new Map,Gs=()=>ji.escribir(Sf,{lineas:oe}),Ah=()=>{let i=new Set([me.perfil,...oe.map(t=>t.cfg.perfil)]);for(let t of Object.keys(gn))!i.has(t)&&Object.keys(gn).length>12&&delete gn[t];ji.escribir(bf,gn)||Re("No se pudo guardar el perfil en este navegador (almacenamiento lleno o privado).")},Zi=i=>Fh(i)||gn[i]||null,Ji=()=>({...Tl.find(t=>t.id===Tn.muro)||Tl[0],retranqueo:Math.max(0,Number(Tn.retranqueo)||0)});function jy(){if(!location.hash.slice(1))return null;let i=new URLSearchParams(location.hash.slice(1)),t=Hs();for(let e of Tf)i.has(e)&&(t[e]=qy.includes(e)?i.get(e)==="1":Yy.includes(e)?i.get(e):Number(i.get(e)));return t}function Zy(){let i=new URLSearchParams;for(let t of Tf)i.set(t,typeof me[t]=="boolean"?me[t]?"1":"0":me[t]);history.replaceState(null,"","#"+i.toString())}function Af(i){let t=Zi(i.perfil);if(!t)return{err:["El perfil de esta l\xEDnea no est\xE1 en este navegador: vuelve a subir su DXF o abre el presupuesto (.json) que lo contiene."]};let e;try{e=aa(t,i)}catch(s){return{perfil:t,err:["Perfil no v\xE1lido: "+s.message]}}let n=Gh(e,i);if(n.length)return{perfil:t,po:e,err:n};try{return{perfil:t,po:e,sec:oa(e,i),err:[]}}catch(s){return{perfil:t,po:e,err:[s.message]}}}function Ki(i){let t=Af(i),e=[...t.err,...$h(i,El)];return e.length||!t.sec?{...t,err:e}:{...t,err:e,pre:Xh(t.sec,i,ae,{perfilCatalogo:t.perfil.origen==="catalogo"})}}ot("material").innerHTML=(ae.materiales||[]).map(i=>`<option value="${fe(i.id)}">${fe(i.nombre)} \xB7 \u03BB ${Bt(i.lambda,3)}</option>`).join("");ot("muro").innerHTML=Tl.map(i=>`<option value="${fe(i.id)}">${fe(i.nombre)} \xB7 ${i.espesor} mm</option>`).join("");function wf(){let i=Object.values(gn);ot("perfil").innerHTML=`<optgroup label="Cat\xE1logo">${na.map(t=>`<option value="${t.id}">${fe(t.nombre)}</option>`).join("")}</optgroup>`+(i.length?`<optgroup label="Subidos (DXF)">${i.map(t=>`<option value="${t.id}">${fe(t.nombre)}</option>`).join("")}</optgroup>`:"")}function jr(){wf(),Zi(me.perfil)||(Re("El perfil del enlace no est\xE1 en este navegador: se usa el de cat\xE1logo."),me.perfil=na[0].id);for(let i of["perfil","ladoInt","ladoCarp","unidades","P","e","holgura","material","ancho","alto","cantidad","referencia"])ot(i).value=me[i]??"";ot("relleno").checked=me.relleno!==!1,document.querySelectorAll('input[name="lados"]').forEach(i=>{i.checked=Number(i.value)===Number(me.lados)}),ot("muro").value=Tn.muro,ot("retranqueo").value=Tn.retranqueo}function Jy(){let i=e=>{let n=ot(e).value.trim();return n===""?NaN:Number(n)};me={perfil:ot("perfil").value,ladoInt:ot("ladoInt").value,ladoCarp:ot("ladoCarp").value,unidades:ot("unidades").value,P:i("P"),e:i("e"),holgura:i("holgura"),relleno:ot("relleno").checked,material:ot("material").value,ancho:i("ancho"),alto:i("alto"),lados:Number(document.querySelector('input[name="lados"]:checked').value),cantidad:i("cantidad"),referencia:ot("referencia").value.trim()};let t=i("retranqueo");Tn={muro:ot("muro").value,retranqueo:Number.isFinite(t)&&t>=0&&t<=200?t:Tn.retranqueo},ji.escribir(Th,Tn)}function Rf(){let i=Zi(ot("perfil").value);if(!i)return;let t=i.orientacion||{ladoInt:"L",ladoCarp:"B"};ot("ladoInt").value=t.ladoInt,ot("ladoCarp").value=t.ladoCarp,ot("unidades").value="auto",Cf(!0)}function Cf(i){let t=Zi(ot("perfil").value);if(t)try{let e=aa(t,{ladoInt:ot("ladoInt").value,ladoCarp:ot("ladoCarp").value,unidades:ot("unidades").value});(i||!(Number(ot("P").value)>=e.D))&&(ot("P").value=Math.ceil(e.D)+20)}catch{}}var If=i=>fi(ae,i.material).lambda;function Fn(i,t=!0){let e=Ji();return[i.perfil,i.ladoInt,i.ladoCarp,i.unidades,...t?["F",i.P,i.e,i.holgura,i.relleno!==!1?1:0,If(i)]:["S",i.e],e.espesor,e.lambda,e.retranqueo,$e.ti,$e.te,$e.resolucion,Yr].join("|")}function Pf(i,t){let{po:e}=Af(i),n=fi(ae,i.material);return mf(e,i,{mat:{nombre:n.nombre,lambda:n.lambda},muro:Ji(),conFunda:t})}async function yf(i,t,e){let n=Fn(i,t);if(an.has(n))return an.get(n);let s=Pf(i,t),r=await Sh(gf(s,{res:$e.resolucion,ti:$e.ti,te:$e.te}),e),a={r,modelo:s,resumen:_f(r,$e,s)};for(an.set(n,a);an.size>10;)an.delete(an.keys().next().value);return a}async function Zr(i,t){let e=o=>l=>t&&t({...l,caso:o}),n=await yf(i,!0,e("con funda")),s=await yf(i,!1,e("sin funda")),r=Fn(i),a=!1;for(let o of oe)Fn(o.cfg)===r&&(o.termico={clave:r,con:n.resumen,sin:s.resumen},a=!0);return a&&(Gs(),$n()),{con:n,sin:s}}function Jr(i){let t=Fn(i),e=Fn(i,!1);if(an.has(t)&&an.has(e))return{con:an.get(t).resumen,sin:an.get(e).resumen};let n=oe.find(s=>s.termico&&s.termico.clave===t);return n?n.termico:null}var Ky=i=>i&&i.stage?`${i.caso?i.caso+" \xB7 ":""}${i.stage==="U"?"flujo de calor (Rsi 0,13)":i.stage==="fRsi"?"fRsi (Rsi 0,25)":"malla"} \xB7 iteraci\xF3n ${i.iter??""}`:"Calculando\u2026";async function Qy(){if(!ge)return;let i={...ge.cfg};ot("btnTermico").disabled=!0,ot("termEstado").textContent="Calculando con Aislantherm v2 (con y sin funda)\u2026";try{await Zr(i,t=>{ot("termEstado").textContent=Ky(t)})}catch(t){ot("termEstado").innerHTML=`<span class="ko">Error en el c\xE1lculo: ${fe(t.message)}</span>`}finally{ot("btnTermico").disabled=!1,Vs()}}var Lf=i=>i&&i.sin&&i.con&&i.sin.psi>0?1-i.con.psi/i.sin.psi:null;function Df(i){if(!i)return"";let{con:t,sin:e}=i,n=[];(!t.convergido||!e.convergido)&&n.push('<div class="errbox">C\xE1lculo no convergido: no uses estos valores.</div>');let s=Lf(i);return`${n.join("")}
    <div class="kpi"><div class="kpi-l">\u03A8 con funda</div><div class="kpi-v">${Ee(t.psi,3)} <small>W/(m\xB7K)</small></div><div class="kpi-s">sin funda ${Ee(e.psi,3)}</div></div>
    <div class="kpi ${s>0?"ok":""}"><div class="kpi-l">Reducci\xF3n de \u03A8</div><div class="kpi-v">${s===null?"\u2014":Ee(s*100,0)+" %"}</div><div class="kpi-s">por metro de premarco</div></div>
    <div class="kpi ${t.cumpleFRsi?"ok":"bad"}"><div class="kpi-l">f<sub>Rsi</sub> con funda</div><div class="kpi-v">${Ee(t.fRsi,3)}</div><div class="kpi-s">${t.cumpleFRsi?"\u2714 cumple":"\u2718 no cumple"} \u2265 ${Ee(t.fRsiMin,2)} \xB7 sin funda ${Ee(e.fRsi,3)}</div></div>
    <div class="kpi"><div class="kpi-l">\u03B8<sub>si,min</sub> con funda</div><div class="kpi-v">${Ee(t.tsiMin,1)} <small>\xB0C</small></div><div class="kpi-s">sin funda ${Ee(e.tsiMin,1)} \xB0C \xB7 ${t.ti} / ${t.te} \xB0C</div></div>`}function Vs(){let i=!!ge;if(ot("btnTermico").disabled=!i,!i){ot("termKpis").innerHTML="",ot("campo").hidden=!0,ot("campoSel").hidden=!0,["btnInforme","btnAislantherm","btnProyecto"].forEach(r=>{ot(r).disabled=!0});return}let t=ge.cfg,e=Jr(t);ot("termKpis").innerHTML=Df(e),ot("btnInforme").disabled=!e,ot("btnAislantherm").disabled=ot("btnProyecto").disabled=!1;let n=document.querySelector('input[name="campoVer"]:checked').value,s=an.get(Fn(t,n==="con"));ot("campoSel").hidden=!(an.has(Fn(t))&&an.has(Fn(t,!1))),s&&s.r?(ot("campo").hidden=!1,Eh(ot("campo"),s.r,s.modelo,$e)):ot("campo").hidden=!0,ot("btnTermico").disabled||(ot("termEstado").innerHTML=e?`N\xFAcleo Aislantherm ${fe(e.con.version)} \xB7 encuentro premarco + funda + muro ${fe(Ji().nombre)} \xB7 \u03BB funda ${Bt(If(t),3)} \xB7 \u03A8 referido a U<sub>muro</sub> ${Ee(e.con.Umuro,3)} W/(m\xB2K)`:"Sin calcular para esta configuraci\xF3n. Son dos c\xE1lculos (con y sin funda) de unos segundos cada uno.")}var Nf=new Sl(ot("visor"),ot("tip"));function Uf(i=!1){ge&&Nf.construir(ge.sec,ge.cfg,{vista:ot("vista3d").value,ac:En,muro:Ji(),verMuro:ot("verMuro").checked,transparente:ot("transp").checked,grafitado:ge.cfg.material==="eps_g",accesorios:ot("verAcc").checked,reencuadrar:i})}function An({reencuadrar:i=!1}={}){Jy();let t=Zi(me.perfil);ot("perfilVista").innerHTML=t?qh(t,me):"";let e=Ki(me),n=e.po?[...e.po.avisos]:[];t&&t.ignorado&&Object.keys(t.ignorado).length&&n.push("Entidades del DXF no usadas: "+Object.entries(t.ignorado).map(([a,o])=>`${a} \xD7 ${o}`).join(", ")+(t.ignorado.INSERT?" (descomp\xF3n los bloques antes de exportar).":".")),ot("perfilAvisos").hidden=!n.length,ot("perfilAvisos").innerHTML=n.map(fe).join("<br>"),ot("perfilInfo").innerHTML=e.po?`${fe(t.nombre)} \xB7 <b>${Bt(e.po.D,1)} \xD7 ${Bt(e.po.H,1)} mm</b> (profundidad \xD7 altura de montaje) \xB7 secci\xF3n de acero ${Bt(e.po.areaAcero,1)} mm\xB2${e.po.huecos.length?` \xB7 ${e.po.huecos.length} c\xE1mara(s) cerrada(s)`:""}${t.origen==="dxf"?' \xB7 <span class="badge">DXF del cliente</span> requiere revisi\xF3n t\xE9cnica':""}`:"",ot("fundaNota").innerHTML=e.po?`Recubrimiento exterior = profundidad \u2212 perfil = <b>${Bt(me.P-e.po.D,1)} mm</b> (0 o \u2265 ${El.recExt} mm). Grosor en obra ${El.e[0]}\u2013${El.e[1]} mm. ${e.sec?`Secci\xF3n de EPS ${Bt(e.sec.area,0)} mm\xB2${e.sec.funda.length>1?` en ${e.sec.funda.length} piezas (principal + ${e.sec.funda.length-1} relleno${e.sec.funda.length>2?"s":""})`:""}.`:""}`:"",ot("huecoNota").textContent=Number(me.lados)===3?"Dintel y dos jambas; las jambas llegan al suelo con corte recto. 2 escuadras por hueco.":"Dintel, dos jambas y alf\xE9izar, todo a inglete. 4 escuadras por hueco.";let s=Ji();ot("muroNota").innerHTML=`\u03BB equivalente ${Bt(s.lambda,2)} W/(m\xB7K), U<sub>muro</sub> ${Ee(zs(s),3)} W/(m\xB2K). Muro homog\xE9neo de referencia para comparar con y sin funda; no es el muro real de la obra.`,ot("errores").hidden=!e.err.length,ot("errores").innerHTML=e.err.length?"<b>Revisa:</b><ul>"+e.err.map(a=>`<li>${fe(a)}</li>`).join("")+"</ul>":"",document.body.classList.toggle("invalido",e.err.length>0);for(let a of["btnDxf","btnStlEsc","btnStlFij","btnAnadir"])ot(a).disabled=e.err.length>0;if(e.err.length){ge=null,ot("precioLinea").textContent="",ot("seccion").innerHTML="",vf(null),Vs(),ot("datos").innerHTML="";return}ge={...e,cfg:{...me}};let r=`${me.perfil}|${me.ladoInt}|${me.ladoCarp}|${me.ancho}|${me.alto}|${me.lados}`;r!==An.clave&&(i=!0,An.clave=r),Uf(i),ot("seccion").innerHTML=Nl(e.sec,{accesorios:En,relleno:me.relleno!==!1}),ot("precioLinea").innerHTML=`${t.origen==="dxf"?'<span class="badge">Perfil DXF</span> ':""}Precio de esta l\xEDnea: <b>${Qe(e.pre.unidad)}</b> /hueco \xD7 ${e.pre.cantidad} = <b>${Qe(e.pre.base)}</b> + IVA`,vf(e.pre),tv(e),Vs(),Zy()}var Al=(()=>{let i=new Map;return(t,e)=>{let n=`${e}|${t.P}|${t.S}|${t.ext>0}`;return i.has(n)||i.set(n,af(e==="esc"?$r(t,En):qr(t,En))/1e3*(En.densidad||1.24)),i.get(n)}})();function vf(i){if(!i){ot("planKpis").innerHTML=ot("planBarras").innerHTML=ot("planPiezas").innerHTML="",ot("planResumen").textContent="";return}let t=i.medidas,e=ge.sec;ot("planResumen").textContent=`${t.cantidad} hueco${t.cantidad>1?"s":""}`,ot("planKpis").innerHTML=[[t.barras,`barras de ${Bt(t.barra/1e3,1)} m`],[Bt(t.metros,2),"m de funda colocada"],[Bt(t.plan.aprovechamiento*100,0)+" %","aprovechamiento"],[t.escuadras,`escuadras \xB7 ${Bt(Al(e,"esc"),0)} g/ud`],[t.fijaciones,`fijaciones \xB7 ${Bt(Al(e,"fij"),1)} g/ud`],[t.empalmes,"empalmes"]].map(([r,a])=>`<div class="kpi"><div class="kpi-v">${r}</div><div class="kpi-s">${a}</div></div>`).join("");let n=30,s=t.plan.barras;ot("planBarras").innerHTML=s.slice(0,n).map((r,a)=>`<div class="barra-fila"><span>Barra ${a+1}</span><div class="barra">${r.tramos.map(o=>`<span class="${o.empalme?"empalme":""}" style="width:${(o.L/t.barra*100).toFixed(2)}%" title="${fe(o.etiqueta)} \xB7 ${Bt(o.L)} mm${o.empalme?" (tramo de empalme)":""}">${fe(o.etiqueta)} ${Bt(o.L)}</span>`).join("")}</div></div>`).join("")+(s.length>n?`<p class="note">\u2026 y ${s.length-n} barras m\xE1s.</p>`:"")+`<p class="note">D = dintel, A = alf\xE9izar, J = jamba. ${ae.kerf??3} mm de p\xE9rdida por corte. Longitudes en la arista de obra del inglete. Las piezas m\xE1s largas que la barra se dividen (empalme, en naranja).</p>`,ot("planPiezas").innerHTML="<tr><th>Pieza</th><th>Longitud</th><th>Uds.</th><th>Cortes</th></tr>"+t.piezas.map(r=>`<tr><td>${r.nombre}</td><td>${Bt(r.L)} mm</td><td>${r.n}</td><td>${r.corte}</td></tr>`).join("")}function tv(i){let{po:t,sec:e,pre:n,perfil:s}=i,r=me,a=fi(ae,r.material),o=n.medidas,l=[["Perfil",`${fe(s.nombre)} \xB7 ${Bt(t.D,1)} \xD7 ${Bt(t.H,1)} mm${s.origen==="dxf"?" \xB7 DXF del cliente (requiere revisi\xF3n t\xE9cnica)":" \xB7 cat\xE1logo"}`],["Funda",`profundidad ${Bt(e.P,1)} mm \xB7 grosor en obra ${Bt(e.e,1)} mm \xB7 recubrimiento exterior ${Bt(e.ext,1)} mm \xB7 holgura ${Bt(e.holgura,1)} mm`],["Secci\xF3n de EPS",`${Bt(o.areaSeccion,0)} mm\xB2 \xB7 ${Bt(o.areaSeccion/1e3,3)} m\xB3 por km de barra${e.funda.length>1?` \xB7 ${r.relleno!==!1?`${e.funda.length} piezas (con rellenos)`:"solo la pieza principal"}`:""}`],["Material",`${fe(a.nombre)} \xB7 \u03BB ${Bt(a.lambda,3)} W/(m\xB7K)`],["Hueco",`${Bt(r.ancho)} \xD7 ${Bt(r.alto)} mm (exterior del premarco) \xB7 ${r.lados} lados \xB7 ${o.cantidad} ud.`],["Barras",`${o.barras} \xD7 ${o.barra} mm \xB7 ${Bt(o.volBarras,4)} m\xB3 fabricados \xB7 ${Bt(o.volPiezas,4)} m\xB3 colocados`],["Accesorios impresos",`${o.escuadras} escuadras (brazo ${En.brazo} mm, \u2248 ${Bt(Al(e,"esc"),0)} g) \xB7 ${o.fijaciones} fijaciones laterales (${En.ancho} mm, \u2248 ${Bt(Al(e,"fij"),1)} g) \xB7 banda de ${En.espesor} mm, holgura ${En.holgura} mm`]];Mf&&l.push(["Desglose de coste (interno)",'<table class="t">'+n.lineas.map(c=>`<tr><td>${fe(c.concepto)}</td><td class="r">${Bt(c.cant,c.ud==="barra"||c.ud==="ud"||c.ud==="corte"?0:3)} ${c.ud}</td><td class="r">${Qe(c.precio)}</td><td class="r">${Qe(c.importe)}</td></tr>`).join("")+`<tr><th colspan="3">Coste</th><td class="r">${Qe(n.coste)}</td></tr></table>`]),ot("datos").innerHTML=l.map(([c,d])=>`<tr><th>${c}</th><td>${d}</td></tr>`).join("")}function Of(i){let t=Zi(i.perfil),e=fi(ae,i.material);return`${t&&t.origen==="dxf"?'<span class="badge">Perfil DXF</span> ':""}${fe(t?t.nombre:i.perfil)} \xB7 P ${Bt(i.P,1)} \xB7 e ${Bt(i.e,1)} mm<br>
    <small>Hueco ${Bt(i.ancho)} \xD7 ${Bt(i.alto)} mm \xB7 ${i.lados} lados \xB7 ${fe(e.nombre)}</small>`}function $n(){if(ot("nLineas").textContent=oe.length?`${oe.length} l\xEDnea${oe.length>1?"s":""}`:"",["btnTermTodas","btnDxfTodas","btnAislanthermTodas","btnImprimir","btnExportar","btnVaciar"].forEach(n=>{ot(n).disabled=!oe.length}),!oe.length){ot("lineas").innerHTML='<p class="note">Todav\xEDa no hay l\xEDneas. Configura un hueco y pulsa \xABA\xF1adir al presupuesto\xBB. A\xF1ade una l\xEDnea por cada tipo de hueco de la obra.</p>';return}let i=[],t='<div class="tabla-scroll"><table class="t lineas"><tr><th>#</th><th>Referencia</th><th>Configuraci\xF3n</th><th>T\xE9rmica</th><th class="r">Cant.</th><th class="r">Precio ud.</th><th class="r">Importe</th><th></th></tr>';oe.forEach((n,s)=>{let{pre:r,err:a}=Ki(n.cfg);r&&!a.length&&i.push(r.base);let o=n.termico&&n.termico.clave===Fn(n.cfg)?n.termico:Jr(n.cfg),l=o?`<span class="${o.con.cumpleFRsi?"":"ko"}">\u03A8 ${Ee(o.con.psi,3)} (\u2212${Ee(Lf(o)*100,0)} %)<br>f<sub>Rsi</sub> ${Ee(o.con.fRsi,3)}</span>`:`<button class="btn btn-out btn-xs" data-acc="term" data-i="${s}" type="button"${a.length?" disabled":""}>Calcular</button>`;t+=`<tr class="${_n===s?"editando":""}"><td>${s+1}</td><td>${fe(n.cfg.referencia)||"\u2014"}</td><td>${Of(n.cfg)}${a.length?`<div class="ko">${fe(a.join(" \xB7 "))}</div>`:""}</td>
      <td class="term">${l}</td><td class="r">${n.cfg.cantidad}</td><td class="r">${r?Qe(r.unidad):"\u2014"}</td><td class="r"><b>${r?Qe(r.base):"\u2014"}</b></td>
      <td class="acc"><button class="btn btn-out btn-xs" data-acc="editar" data-i="${s}" type="button">Editar</button><button class="btn btn-out btn-xs" data-acc="dup" data-i="${s}" type="button">Duplicar</button>${r?`<button class="btn btn-out btn-xs" data-acc="dxf" data-i="${s}" type="button">DXF</button>`:""}${o?`<button class="btn btn-out btn-xs" data-acc="informe" data-i="${s}" type="button">Informe</button>`:""}<button class="btn btn-out btn-xs" data-acc="borrar" data-i="${s}" type="button" aria-label="Eliminar l\xEDnea ${s+1}">\u2715</button></td></tr>`});let e=Dl(i,ae);t+=`<tr class="subt"><td colspan="6">Base imponible</td><td class="r">${Qe(e.base)}</td><td></td></tr>
        <tr class="subt"><td colspan="6">IVA ${Bt(ae.iva*100)} %</td><td class="r">${Qe(e.iva)}</td><td></td></tr>
        <tr class="total"><td colspan="6">TOTAL</td><td class="r">${Qe(e.total)}</td><td></td></tr></table></div>`,ot("lineas").innerHTML=t}function ev(){if(!ge)return;let i=Jr(ge.cfg),t={cfg:{...ge.cfg},termico:i?{...i,clave:Fn(ge.cfg)}:null};_n!==null?(oe[_n]={...oe[_n],...t},Re(`L\xEDnea ${_n+1} actualizada`),Ws()):(oe.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),...t}),Re(`L\xEDnea ${oe.length} a\xF1adida al presupuesto`),ot("referencia").value=""),Gs(),Ah(),$n(),An()}function nv(i){_n=i,me={...Hs(),...oe[i].cfg},jr(),ot("modoEdicion").hidden=!1,ot("modoEdicion").innerHTML=`Editando la <b>l\xEDnea ${i+1}</b>${oe[i].cfg.referencia?" \xB7 "+fe(oe[i].cfg.referencia):""}`,ot("btnAnadir").textContent=`Guardar cambios en la l\xEDnea ${i+1}`,ot("btnCancelar").hidden=!1,An({reencuadrar:!0}),$n(),window.scrollTo({top:0,behavior:"smooth"})}function Ws(){_n=null,ot("modoEdicion").hidden=!0,ot("btnAnadir").textContent="A\xF1adir al presupuesto",ot("btnCancelar").hidden=!0,$n()}ot("lineas").addEventListener("click",async i=>{let t=i.target.closest("button[data-acc]");if(!t)return;let e=Number(t.dataset.i),n=oe[e];if(t.dataset.acc==="editar")nv(e);else if(t.dataset.acc==="dup")oe.splice(e+1,0,{...JSON.parse(JSON.stringify(n)),id:Date.now().toString(36)}),Gs(),$n(),Re(`L\xEDnea ${e+1} duplicada`);else if(t.dataset.acc==="borrar"){if(!confirm(`\xBFEliminar la l\xEDnea ${e+1}${n.cfg.referencia?" ("+n.cfg.referencia+")":""}?`))return;oe.splice(e,1),_n===e?Ws():_n!==null&&_n>e&&_n--,Gs(),$n()}else if(t.dataset.acc==="dxf")wh([{cfg:n.cfg,titulo:`L\xEDnea ${e+1}`}]);else if(t.dataset.acc==="term"){t.disabled=!0,t.textContent="\u2026";try{await Zr(n.cfg)}catch(s){Re("Error: "+s.message)}$n(),Vs()}else t.dataset.acc==="informe"&&Wf(n.cfg,`L\xEDnea ${e+1}`)});async function iv(){let i=ot("btnTermTodas");i.disabled=!0;try{for(let t=0;t<oe.length;t++)if(!(Jr(oe[t].cfg)||Ki(oe[t].cfg).err.length)){i.textContent=`Calculando ${t+1}/${oe.length}\u2026`;try{await Zr(oe[t].cfg)}catch(e){Re(`L\xEDnea ${t+1}: ${e.message}`)}}}finally{i.textContent="Calcular t\xE9rmica de todas",i.disabled=!1,$n(),Vs()}}function Kr(i,t,e){let n=document.createElement("a");n.href=URL.createObjectURL(new Blob([t],{type:e})),n.download=i,document.body.appendChild(n),n.click(),setTimeout(()=>{URL.revokeObjectURL(n.href),n.remove()},1e3)}var Ff=i=>(i||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^\w-]+/g,"_").slice(0,30),Bf=(i,t)=>`funda_${Ff(t.perfil.nombre.split(" ")[0])}_P${Math.round(i.P)}_e${Math.round(i.e)}`;function wh(i){let t=i.map(({cfg:n,titulo:s})=>{let r=Ki(n);if(!r.sec)return null;let a=fi(ae,n.material);return{sec:r.sec,banda:Di(r.sec,En),relleno:n.relleno!==!1,lineas:[`AISLANTECH - Funda de EPS para premarco - SECCI\xD3N${s?" - "+s:""}`,`Perfil ${r.perfil.nombre} (${Bt(r.po.D,1)} x ${Bt(r.po.H,1)}) \xB7 P ${Bt(n.P,1)} \xB7 e ${Bt(n.e,1)} \xB7 holgura ${Bt(n.holgura,1)} mm \xB7 ${a.nombre}`,`Hueco ${n.ancho} x ${n.alto} mm \xB7 ${n.lados} lados \xB7 ${n.cantidad} ud.${n.referencia?" \xB7 Ref.: "+n.referencia:""} \xB7 Unidades: mm \xB7 ${Ef()}`],g:r}}).filter(Boolean);if(!t.length)return;let e=t.length===1?`${Bf(i[0].cfg,t[0].g)}${i[0].cfg.referencia?"_"+Ff(i[0].cfg.referencia):""}.dxf`:`presupuesto_funda_premarco_${t.length}_lineas.dxf`;Kr(e,jh(Zh(t)),"application/dxf"),Re(`DXF descargado: ${e}`)}function kf(i){if(!ge)return;let t=i==="esc"?$r(ge.sec,En):qr(ge.sec,En),e=`${i==="esc"?"escuadra":"fijacion"}_${Bf(ge.cfg,ge)}.stl`;Kr(e,of(t,`AISLANTECH ${e}`),"model/stl"),Re(`STL descargado: ${e} (mm, orientaci\xF3n de impresi\xF3n)`)}function zf(i){let t=[];for(let{cfg:n,titulo:s}of i){if(Ki(n).err.length)continue;let r=Zi(n.perfil),a=`${s?s+" \xB7 ":""}${n.referencia?n.referencia+" \xB7 ":""}${r.nombre.split(" ")[0]} P${n.P} e${n.e}`;for(let o of[!0,!1])t.push({nombre:`${a} \xB7 ${o?"con":"sin"} funda`,modelo:Pf(n,o),ti:$e.ti,te:$e.te})}let e=xf(t);return e.workspaces.forEach((n,s)=>{let r=t[s].modelo;Object.assign(n.settings,{res:$e.resolucion,meshCheck:!1,psi:[{U:+zs(r.muro).toFixed(4),l_mm:r.lRef}]})}),e}function Gf(i){let t=JSON.stringify(zf(i));try{localStorage.setItem(Xy,t)}catch{Kr("Aislantherm_v2_funda_premarco.json",t,"application/json"),Re("No se pudo pasar directamente: abre el .json descargado en Aislantherm v2");return}window.open($y,"_blank")}function Vf(i,t){ot("impresion").className="impresion "+t,ot("impresion").innerHTML=i,setTimeout(()=>window.print(),60)}var Hf=i=>`<div class="f-cab"><span class="logo">AISLAN<b>TECH</b></span><div><b>${i}</b><br>${Ef()}</div></div>`;async function Wf(i,t=""){Re("Preparando el informe t\xE9rmico\u2026");let e;try{e=await Zr(i)}catch(c){Re("Error en el c\xE1lculo: "+c.message);return}let n=Ki(i),s={con:e.con.resumen,sin:e.sin.resumen},r=Ji(),a=fi(ae,i.material),o=c=>{let d=document.createElement("canvas");return d.width=1e3,d.height=860,Eh(d,c.r,c.modelo,$e),d.toDataURL("image/png")},l=Object.values(e.con.modelo.materiales);Vf(`${Hf("Informe t\xE9rmico \xB7 funda de EPS para premarco")}
  <h3>${fe(t)}${i.referencia?" \xB7 "+fe(i.referencia):""}</h3>
  <p>Perfil ${fe(n.perfil.nombre)} (${Bt(n.po.D,1)} \xD7 ${Bt(n.po.H,1)} mm${n.perfil.origen==="dxf"?", DXF del cliente: <b>pendiente de revisi\xF3n t\xE9cnica</b>":""}) con funda de ${fe(a.nombre)} de profundidad ${Bt(i.P,1)} mm, grosor en obra ${Bt(i.e,1)} mm y recubrimiento exterior ${Bt(n.sec.ext,1)} mm.</p>
  <div class="kpis imp">${Df(s)}</div>
  <div class="f-g"><div><b>Con funda</b><img src="${o(e.con)}" alt="Campo de temperaturas con funda"></div><div><b>Sin funda</b><img src="${o(e.sin)}" alt="Campo de temperaturas sin funda"></div></div>
  <table class="t comparativa"><tr><th></th><th class="r">L<sup>2D</sup> W/(m\xB7K)</th><th class="r">\u03A8 W/(m\xB7K)</th><th class="r">f<sub>Rsi</sub></th><th class="r">\u03B8<sub>si,min</sub> \xB0C</th></tr>
    <tr><th>Sin funda</th><td class="r">${Ee(s.sin.L2D,4)}</td><td class="r">${Ee(s.sin.psi,4)}</td><td class="r">${Ee(s.sin.fRsi,3)}</td><td class="r">${Ee(s.sin.tsiMin,1)}</td></tr>
    <tr><th>Con funda</th><td class="r">${Ee(s.con.L2D,4)}</td><td class="r">${Ee(s.con.psi,4)}</td><td class="r">${Ee(s.con.fRsi,3)}</td><td class="r">${Ee(s.con.tsiMin,1)}</td></tr></table>
  <h3>Materiales</h3>
  <table class="t">${[...l,...Object.values(e.sin.modelo.materiales).filter(c=>!l.some(d=>d.nombre===c.nombre))].map(c=>`<tr><th>${fe(c.nombre)}</th><td>${c.kind==="solid"?"\u03BB = "+Bt(c.k,3)+" W/(m\xB7K)":"\u03BBeq seg\xFAn ISO 10077-2 (calculada por el n\xFAcleo)"}</td></tr>`).join("")}</table>
  <h3>Condiciones y m\xE9todo</h3>
  <table class="t">
    <tr><th>Temperaturas</th><td>\u03B8i = ${$e.ti} \xB0C \xB7 \u03B8e = ${$e.te} \xB0C</td></tr>
    <tr><th>Encuentro modelado</th><td>Premarco + funda + ${fe(r.nombre)}: muro homog\xE9neo de ${r.espesor} mm, \u03BB ${Bt(r.lambda,2)} (U = ${Ee(zs(r),3)} W/(m\xB2K)), cara interior del premarco retranqueada ${Bt(r.retranqueo)} mm, franja de ${bh} mm desde la cara de obra del premarco con corte adiab\xE1tico. La carpinter\xEDa no se modela: su plano de apoyo es adiab\xE1tico.</td></tr>
    <tr><th>\u03A8</th><td>\u03A8 = L<sup>2D</sup> \u2212 U<sub>muro</sub> \xB7 l, con l = ${Bt(e.con.modelo.lRef,1)} mm (de la cara de la carpinter\xEDa al corte del muro). Valor <b>comparativo</b> con la ventana adiab\xE1tica; no sustituye al \u03A8 de instalaci\xF3n de ISO 10211 / ISO 10077-2 con la carpinter\xEDa real.</td></tr>
    <tr><th>f<sub>Rsi</sub> (ISO 13788)</th><td>Rsi = 0,25 m\xB2K/W en todas las caras interiores \xB7 criterio f<sub>Rsi</sub> \u2265 ${Bt($e.fRsiMin,2)}. Flujo con Rsi 0,13 / Rse 0,04.</td></tr>
    <tr><th>C\xE1lculo</th><td>Diferencias finitas 2D, gradiente conjugado \xB7 resoluci\xF3n ${$e.resolucion} \xB7 convergencia ${s.con.convergido&&s.sin.convergido?"OK":"NO"} \xB7 estudio de malla con el COR-1710 (res 400\u20131200): L<sup>2D</sup> \xB11 %.</td></tr>
    <tr><th>Software</th><td>N\xFAcleo Aislantherm ${fe(Yr)} (el mismo de Aislantherm v2 y del presupuestador del caj\xF3n t\xFAnel).</td></tr>
  </table>
  <p class="note"><b>Alcance.</b> Comparaci\xF3n con y sin funda en un muro de referencia. Para el \u03A8 real de la obra hay que modelar el muro, el aislamiento y la carpinter\xEDa reales (bot\xF3n \xABAbrir en Aislantherm v2\xBB).</p>`,"informe")}function sv(){let i=[],t="";oe.forEach((n,s)=>{let r=Ki(n.cfg);if(!r.pre)return;i.push(r.pre.base);let a=Jr(n.cfg)||(n.termico&&n.termico.clave===Fn(n.cfg)?n.termico:null),o=r.pre.medidas;t+=`<tr><td>${s+1}</td><td class="mini">${Nl(r.sec,{mini:!0,relleno:n.cfg.relleno!==!1})}</td><td><b>${fe(n.cfg.referencia)||"\u2014"}</b><br>${Of(n.cfg)}<br><small>${o.barras} barras \xB7 ${o.escuadras} escuadras \xB7 ${o.fijaciones} fijaciones</small></td>
      <td>${a?`\u03A8 ${Ee(a.con.psi,3)}<br>fRsi ${Ee(a.con.fRsi,3)}`:"\u2014"}</td><td class="r">${n.cfg.cantidad}</td><td class="r">${Qe(r.pre.unidad)}</td><td class="r">${Qe(r.pre.base)}</td></tr>`});let e=Dl(i,ae);Vf(`${Hf("Presupuesto \xB7 funda de EPS para premarco")}
    <table class="t lineas"><tr><th>#</th><th>Secci\xF3n</th><th>Configuraci\xF3n</th><th>T\xE9rmica</th><th class="r">Cant.</th><th class="r">Precio ud.</th><th class="r">Importe</th></tr>${t}
    <tr class="subt"><td colspan="6">Base imponible</td><td class="r">${Qe(e.base)}</td></tr><tr class="subt"><td colspan="6">IVA ${Bt(ae.iva*100)} %</td><td class="r">${Qe(e.iva)}</td></tr>
    <tr class="total"><td colspan="6">TOTAL</td><td class="r">${Qe(e.total)}</td></tr></table>
    <p class="note">${ae.ejemplo?"<b>TARIFA DE EJEMPLO, sin validez comercial.</b> ":""}Precio orientativo sujeto a revisi\xF3n t\xE9cnica. Incluye barras de ${ae.barra||2e3} mm cortadas a inglete, escuadras y fijaciones impresas en 3D. \u03A8 y fRsi: comparaci\xF3n con un muro de referencia (${fe(Ji().nombre)}), c\xE1lculo Aislantherm v2.</p>`,"presupuesto")}function rv(){let i={};for(let t of oe)gn[t.cfg.perfil]&&(i[t.cfg.perfil]=gn[t.cfg.perfil]);Kr(`presupuesto_funda_premarco_${new Date().toISOString().slice(0,10)}.json`,JSON.stringify({formato:"aislantech-presupuesto-premarco",version:1,fecha:new Date().toISOString(),muro:Tn,perfiles:i,lineas:oe},null,1),"application/json")}function av(i){let t=new FileReader;t.onload=()=>{try{let e=JSON.parse(t.result);if(e.formato!=="aislantech-presupuesto-premarco"||!Array.isArray(e.lineas))throw new Error("no es un presupuesto de funda de premarco");let n=e.lineas.filter(s=>s&&s.cfg).map(s=>({id:s.id||Date.now().toString(36),cfg:{...Hs(),...s.cfg},termico:s.termico||null}));if(oe.length&&!confirm(`\xBFSustituir las ${oe.length} l\xEDneas actuales por las ${n.length} del archivo?`))return;Object.assign(gn,e.perfiles||{}),Ah(),e.muro&&(Tn={...Tn,...e.muro},ji.escribir(Th,Tn)),oe=n,Ws(),Gs(),jr(),An(),Re(`${n.length} l\xEDneas cargadas`)}catch(e){Re("Archivo no v\xE1lido: "+e.message)}},t.readAsText(i)}function ov(i){let t=new FileReader;t.onload=()=>{try{let e=Bh(String(t.result),i.name),n=aa(e,{ladoInt:"L",ladoCarp:"B",unidades:"auto"});gn[e.id]=e,Ah(),wf(),ot("perfil").value=e.id,Rf(),An({reencuadrar:!0}),Re(`Perfil cargado: ${e.loops.length} contorno(s), ${Bt(n.D,1)} \xD7 ${Bt(n.H,1)} mm. Comprueba la cara interior (rojo) y la de la carpinter\xEDa (azul).`)}catch(e){Re("No se pudo leer el DXF: "+e.message)}},t.readAsText(i)}function Re(i){let t=ot("toast");t.textContent=i,t.classList.add("on"),clearTimeout(Re._t),Re._t=setTimeout(()=>t.classList.remove("on"),3600)}ot("form").addEventListener("input",i=>{["perfil","fichDxf"].includes(i.target.id)||An()});ot("form").addEventListener("change",i=>{i.target.id!=="fichDxf"&&(i.target.id==="perfil"&&Rf(),["ladoInt","ladoCarp","unidades"].includes(i.target.id)&&Cf(!1),An())});ot("form").addEventListener("submit",i=>i.preventDefault());ot("fichDxf").addEventListener("change",i=>{i.target.files[0]&&ov(i.target.files[0]),i.target.value=""});ot("btnAnadir").addEventListener("click",ev);ot("btnCancelar").addEventListener("click",()=>{Ws(),me=Hs(),jr(),An({reencuadrar:!0})});ot("btnDxf").addEventListener("click",()=>ge&&wh([{cfg:ge.cfg}]));ot("btnStlEsc").addEventListener("click",()=>kf("esc"));ot("btnStlFij").addEventListener("click",()=>kf("fij"));ot("btnTermico").addEventListener("click",Qy);document.querySelectorAll('input[name="campoVer"]').forEach(i=>i.addEventListener("change",Vs));ot("btnInforme").addEventListener("click",()=>ge&&Wf(ge.cfg,_n!==null?`L\xEDnea ${_n+1}`:"Configuraci\xF3n en edici\xF3n"));ot("btnAislantherm").addEventListener("click",()=>ge&&Gf([{cfg:ge.cfg}]));ot("btnProyecto").addEventListener("click",()=>ge&&Kr("Aislantherm_v2_funda_premarco.json",JSON.stringify(zf([{cfg:ge.cfg}])),"application/json"));ot("btnTermTodas").addEventListener("click",iv);ot("btnDxfTodas").addEventListener("click",()=>wh(oe.map((i,t)=>({cfg:i.cfg,titulo:`L\xEDnea ${t+1}`}))));ot("btnAislanthermTodas").addEventListener("click",()=>Gf(oe.map((i,t)=>({cfg:i.cfg,titulo:`L\xEDnea ${t+1}`}))));ot("btnImprimir").addEventListener("click",sv);ot("btnExportar").addEventListener("click",rv);ot("fichImportar").addEventListener("change",i=>{i.target.files[0]&&av(i.target.files[0]),i.target.value=""});ot("btnVaciar").addEventListener("click",()=>{confirm("\xBFVaciar el presupuesto? Se eliminan todas las l\xEDneas.")&&(oe=[],Ws(),Gs(),$n())});for(let i of["vista3d","verAcc","verMuro","transp"])ot(i).addEventListener("change",()=>Uf(i==="vista3d"));ot("btnEncuadrar").addEventListener("click",()=>Nf.encuadrar());ot("btnReiniciar").addEventListener("click",()=>{Ws(),me=Hs(),Tn={...ae.muroPorDefecto||{}},jr(),An({reencuadrar:!0})});ot("btnEnlace").addEventListener("click",async()=>{gn[me.perfil]&&Re("Ojo: el enlace no lleva el DXF subido; quien lo abra ver\xE1 el perfil de cat\xE1logo. Env\xEDa el presupuesto (.json).");try{await navigator.clipboard.writeText(location.href),gn[me.perfil]||Re("Enlace copiado: abre esta misma configuraci\xF3n")}catch{Re("No se pudo copiar; copia la direcci\xF3n de la barra del navegador")}});async function lv(){if(!ae.servidorPrecios)return;let i=new AbortController,t=setTimeout(()=>i.abort(),4e3);try{let e=await fetch(ae.servidorPrecios,{cache:"no-store",signal:i.signal});if(!e.ok)throw new Error("HTTP "+e.status);let n=await e.json();if(n.origen!=="panel")return;let s=a=>typeof a=="number"&&Number.isFinite(a)?a:void 0,r={eps_g:s(n.eps_g_m3),eps:s(n.eps_m3)};for(let a of ae.materiales||[])r[a.id]!==void 0&&(a.precio_m3=r[a.id]);for(let a of["corteBarra","corteInglete","escuadra_ud","fijacion_ud","empalme_ud","fijoLinea","coeficienteVenta","recargoPerfilDXF"])s(n[a])!==void 0&&(ae[a]=n[a]);ae.ejemplo=!1,ae.origenPrecios="Tarifa vigente"+(n.actualizado?` (actualizada el ${new Date(n.actualizado).toLocaleDateString("es-ES")}).`:".")}catch(e){console.warn("Precios del servidor no disponibles; se usa config/tarifas.js:",e.message)}finally{clearTimeout(t)}}Mf&&document.body.classList.add("interno");var cv=(async()=>{await lv(),ot("avisoTarifa").hidden=!ae.ejemplo,ot("origenPrecios").textContent=ae.origenPrecios||"",jr(),An({reencuadrar:!0}),$n()})();window.PRESUPUESTADOR={estado:()=>ge,lineas:()=>oe,actualizar:An,termica:Zr,cache:an,listo:cv,tarifa:ae,perfiles:()=>gn};})();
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
