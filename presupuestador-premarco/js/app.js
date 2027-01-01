(()=>{var kp=Object.create;var bu=Object.defineProperty;var zp=Object.getOwnPropertyDescriptor;var Gp=Object.getOwnPropertyNames;var Vp=Object.getPrototypeOf,Hp=Object.prototype.hasOwnProperty;var $p=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var Wp=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Gp(e))!Hp.call(n,s)&&s!==t&&bu(n,s,{get:()=>e[s],enumerable:!(i=zp(e,s))||i.enumerable});return n};var Su=(n,e,t)=>(t=n!=null?kp(Vp(n)):{},Wp(e||!n||!n.__esModule?bu(t,"default",{value:n,enumerable:!0}):t,n));var sc=$p((nc,ic)=>{(function(n,e){typeof nc=="object"&&typeof ic<"u"?ic.exports=e():typeof define=="function"&&define.amd?define(e):(n=typeof globalThis<"u"?globalThis:n||self,n.polygonClipping=e())})(nc,(function(){"use strict";function n(G,u){var h={label:0,sent:function(){if(w[0]&1)throw w[1];return w[1]},trys:[],ops:[]},v,I,w,V;return V={next:B(0),throw:B(1),return:B(2)},typeof Symbol=="function"&&(V[Symbol.iterator]=function(){return this}),V;function B(O){return function(ie){return U([O,ie])}}function U(O){if(v)throw new TypeError("Generator is already executing.");for(;h;)try{if(v=1,I&&(w=O[0]&2?I.return:O[0]?I.throw||((w=I.return)&&w.call(I),0):I.next)&&!(w=w.call(I,O[1])).done)return w;switch(I=0,w&&(O=[O[0]&2,w.value]),O[0]){case 0:case 1:w=O;break;case 4:return h.label++,{value:O[1],done:!1};case 5:h.label++,I=O[1],O=[0];continue;case 7:O=h.ops.pop(),h.trys.pop();continue;default:if(w=h.trys,!(w=w.length>0&&w[w.length-1])&&(O[0]===6||O[0]===2)){h=0;continue}if(O[0]===3&&(!w||O[1]>w[0]&&O[1]<w[3])){h.label=O[1];break}if(O[0]===6&&h.label<w[1]){h.label=w[1],w=O;break}if(w&&h.label<w[2]){h.label=w[2],h.ops.push(O);break}w[2]&&h.ops.pop(),h.trys.pop();continue}O=u.call(G,h)}catch(ie){O=[6,ie],I=0}finally{v=w=0}if(O[0]&5)throw O[1];return{value:O[0]?O[1]:void 0,done:!0}}}var e=(function(){function G(u,h){this.next=null,this.key=u,this.data=h,this.left=null,this.right=null}return G})();function t(G,u){return G>u?1:G<u?-1:0}function i(G,u,h){for(var v=new e(null,null),I=v,w=v;;){var V=h(G,u.key);if(V<0){if(u.left===null)break;if(h(G,u.left.key)<0){var B=u.left;if(u.left=B.right,B.right=u,u=B,u.left===null)break}w.left=u,w=u,u=u.left}else if(V>0){if(u.right===null)break;if(h(G,u.right.key)>0){var B=u.right;if(u.right=B.left,B.left=u,u=B,u.right===null)break}I.right=u,I=u,u=u.right}else break}return I.right=u.left,w.left=u.right,u.left=v.right,u.right=v.left,u}function s(G,u,h,v){var I=new e(G,u);if(h===null)return I.left=I.right=null,I;h=i(G,h,v);var w=v(G,h.key);return w<0?(I.left=h.left,I.right=h,h.left=null):w>=0&&(I.right=h.right,I.left=h,h.right=null),I}function r(G,u,h){var v=null,I=null;if(u){u=i(G,u,h);var w=h(u.key,G);w===0?(v=u.left,I=u.right):w<0?(I=u.right,u.right=null,v=u):(v=u.left,u.left=null,I=u)}return{left:v,right:I}}function a(G,u,h){return u===null?G:(G===null||(u=i(G.key,u,h),u.left=G),u)}function o(G,u,h,v,I){if(G){v(""+u+(h?"\u2514\u2500\u2500 ":"\u251C\u2500\u2500 ")+I(G)+`
`);var w=u+(h?"    ":"\u2502   ");G.left&&o(G.left,w,!1,v,I),G.right&&o(G.right,w,!0,v,I)}}var l=(function(){function G(u){u===void 0&&(u=t),this._root=null,this._size=0,this._comparator=u}return G.prototype.insert=function(u,h){return this._size++,this._root=s(u,h,this._root,this._comparator)},G.prototype.add=function(u,h){var v=new e(u,h);this._root===null&&(v.left=v.right=null,this._size++,this._root=v);var I=this._comparator,w=i(u,this._root,I),V=I(u,w.key);return V===0?this._root=w:(V<0?(v.left=w.left,v.right=w,w.left=null):V>0&&(v.right=w.right,v.left=w,w.right=null),this._size++,this._root=v),this._root},G.prototype.remove=function(u){this._root=this._remove(u,this._root,this._comparator)},G.prototype._remove=function(u,h,v){var I;if(h===null)return null;h=i(u,h,v);var w=v(u,h.key);return w===0?(h.left===null?I=h.right:(I=i(u,h.left,v),I.right=h.right),this._size--,I):h},G.prototype.pop=function(){var u=this._root;if(u){for(;u.left;)u=u.left;return this._root=i(u.key,this._root,this._comparator),this._root=this._remove(u.key,this._root,this._comparator),{key:u.key,data:u.data}}return null},G.prototype.findStatic=function(u){for(var h=this._root,v=this._comparator;h;){var I=v(u,h.key);if(I===0)return h;I<0?h=h.left:h=h.right}return null},G.prototype.find=function(u){return this._root&&(this._root=i(u,this._root,this._comparator),this._comparator(u,this._root.key)!==0)?null:this._root},G.prototype.contains=function(u){for(var h=this._root,v=this._comparator;h;){var I=v(u,h.key);if(I===0)return!0;I<0?h=h.left:h=h.right}return!1},G.prototype.forEach=function(u,h){for(var v=this._root,I=[],w=!1;!w;)v!==null?(I.push(v),v=v.left):I.length!==0?(v=I.pop(),u.call(h,v),v=v.right):w=!0;return this},G.prototype.range=function(u,h,v,I){for(var w=[],V=this._comparator,B=this._root,U;w.length!==0||B;)if(B)w.push(B),B=B.left;else{if(B=w.pop(),U=V(B.key,h),U>0)break;if(V(B.key,u)>=0&&v.call(I,B))return this;B=B.right}return this},G.prototype.keys=function(){var u=[];return this.forEach(function(h){var v=h.key;return u.push(v)}),u},G.prototype.values=function(){var u=[];return this.forEach(function(h){var v=h.data;return u.push(v)}),u},G.prototype.min=function(){return this._root?this.minNode(this._root).key:null},G.prototype.max=function(){return this._root?this.maxNode(this._root).key:null},G.prototype.minNode=function(u){if(u===void 0&&(u=this._root),u)for(;u.left;)u=u.left;return u},G.prototype.maxNode=function(u){if(u===void 0&&(u=this._root),u)for(;u.right;)u=u.right;return u},G.prototype.at=function(u){for(var h=this._root,v=!1,I=0,w=[];!v;)if(h)w.push(h),h=h.left;else if(w.length>0){if(h=w.pop(),I===u)return h;I++,h=h.right}else v=!0;return null},G.prototype.next=function(u){var h=this._root,v=null;if(u.right){for(v=u.right;v.left;)v=v.left;return v}for(var I=this._comparator;h;){var w=I(u.key,h.key);if(w===0)break;w<0?(v=h,h=h.left):h=h.right}return v},G.prototype.prev=function(u){var h=this._root,v=null;if(u.left!==null){for(v=u.left;v.right;)v=v.right;return v}for(var I=this._comparator;h;){var w=I(u.key,h.key);if(w===0)break;w<0?h=h.left:(v=h,h=h.right)}return v},G.prototype.clear=function(){return this._root=null,this._size=0,this},G.prototype.toList=function(){return f(this._root)},G.prototype.load=function(u,h,v){h===void 0&&(h=[]),v===void 0&&(v=!1);var I=u.length,w=this._comparator;if(v&&_(u,h,0,I-1,w),this._root===null)this._root=c(u,h,0,I),this._size=I;else{var V=m(this.toList(),d(u,h),w);I=this._size+I,this._root=p({head:V},0,I)}return this},G.prototype.isEmpty=function(){return this._root===null},Object.defineProperty(G.prototype,"size",{get:function(){return this._size},enumerable:!0,configurable:!0}),Object.defineProperty(G.prototype,"root",{get:function(){return this._root},enumerable:!0,configurable:!0}),G.prototype.toString=function(u){u===void 0&&(u=function(v){return String(v.key)});var h=[];return o(this._root,"",!0,function(v){return h.push(v)},u),h.join("")},G.prototype.update=function(u,h,v){var I=this._comparator,w=r(u,this._root,I),V=w.left,B=w.right;I(u,h)<0?B=s(h,v,B,I):V=s(h,v,V,I),this._root=a(V,B,I)},G.prototype.split=function(u){return r(u,this._root,this._comparator)},G.prototype[Symbol.iterator]=function(){var u,h,v;return n(this,function(I){switch(I.label){case 0:u=this._root,h=[],v=!1,I.label=1;case 1:return v?[3,6]:u===null?[3,2]:(h.push(u),u=u.left,[3,5]);case 2:return h.length===0?[3,4]:(u=h.pop(),[4,u]);case 3:return I.sent(),u=u.right,[3,5];case 4:v=!0,I.label=5;case 5:return[3,1];case 6:return[2]}})},G})();function c(G,u,h,v){var I=v-h;if(I>0){var w=h+Math.floor(I/2),V=G[w],B=u[w],U=new e(V,B);return U.left=c(G,u,h,w),U.right=c(G,u,w+1,v),U}return null}function d(G,u){for(var h=new e(null,null),v=h,I=0;I<G.length;I++)v=v.next=new e(G[I],u[I]);return v.next=null,h.next}function f(G){for(var u=G,h=[],v=!1,I=new e(null,null),w=I;!v;)u?(h.push(u),u=u.left):h.length>0?(u=w=w.next=h.pop(),u=u.right):v=!0;return w.next=null,I.next}function p(G,u,h){var v=h-u;if(v>0){var I=u+Math.floor(v/2),w=p(G,u,I),V=G.head;return V.left=w,G.head=G.head.next,V.right=p(G,I+1,h),V}return null}function m(G,u,h){for(var v=new e(null,null),I=v,w=G,V=u;w!==null&&V!==null;)h(w.key,V.key)<0?(I.next=w,w=w.next):(I.next=V,V=V.next),I=I.next;return w!==null?I.next=w:V!==null&&(I.next=V),v.next}function _(G,u,h,v,I){if(!(h>=v)){for(var w=G[h+v>>1],V=h-1,B=v+1;;){do V++;while(I(G[V],w)<0);do B--;while(I(G[B],w)>0);if(V>=B)break;var U=G[V];G[V]=G[B],G[B]=U,U=u[V],u[V]=u[B],u[B]=U}_(G,u,h,B,I),_(G,u,B+1,v,I)}}let b=(G,u)=>G.ll.x<=u.x&&u.x<=G.ur.x&&G.ll.y<=u.y&&u.y<=G.ur.y,x=(G,u)=>{if(u.ur.x<G.ll.x||G.ur.x<u.ll.x||u.ur.y<G.ll.y||G.ur.y<u.ll.y)return null;let h=G.ll.x<u.ll.x?u.ll.x:G.ll.x,v=G.ur.x<u.ur.x?G.ur.x:u.ur.x,I=G.ll.y<u.ll.y?u.ll.y:G.ll.y,w=G.ur.y<u.ur.y?G.ur.y:u.ur.y;return{ll:{x:h,y:I},ur:{x:v,y:w}}},g=Number.EPSILON;g===void 0&&(g=Math.pow(2,-52));let M=g*g,T=(G,u)=>{if(-g<G&&G<g&&-g<u&&u<g)return 0;let h=G-u;return h*h<M*G*u?0:G<u?-1:1};class E{constructor(){this.reset()}reset(){this.xRounder=new P,this.yRounder=new P}round(u,h){return{x:this.xRounder.round(u),y:this.yRounder.round(h)}}}class P{constructor(){this.tree=new l,this.round(0)}round(u){let h=this.tree.add(u),v=this.tree.prev(h);if(v!==null&&T(h.key,v.key)===0)return this.tree.remove(u),v.key;let I=this.tree.next(h);return I!==null&&T(h.key,I.key)===0?(this.tree.remove(u),I.key):u}}let R=new E,y=11102230246251565e-32,S=134217729,F=(3+8*y)*y;function D(G,u,h,v,I){let w,V,B,U,O=u[0],ie=v[0],A=0,k=0;ie>O==ie>-O?(w=O,O=u[++A]):(w=ie,ie=v[++k]);let H=0;if(A<G&&k<h)for(ie>O==ie>-O?(V=O+w,B=w-(V-O),O=u[++A]):(V=ie+w,B=w-(V-ie),ie=v[++k]),w=V,B!==0&&(I[H++]=B);A<G&&k<h;)ie>O==ie>-O?(V=w+O,U=V-w,B=w-(V-U)+(O-U),O=u[++A]):(V=w+ie,U=V-w,B=w-(V-U)+(ie-U),ie=v[++k]),w=V,B!==0&&(I[H++]=B);for(;A<G;)V=w+O,U=V-w,B=w-(V-U)+(O-U),O=u[++A],w=V,B!==0&&(I[H++]=B);for(;k<h;)V=w+ie,U=V-w,B=w-(V-U)+(ie-U),ie=v[++k],w=V,B!==0&&(I[H++]=B);return(w!==0||H===0)&&(I[H++]=w),H}function z(G,u){let h=u[0];for(let v=1;v<G;v++)h+=u[v];return h}function Y(G){return new Float64Array(G)}let N=(3+16*y)*y,L=(2+12*y)*y,j=(9+64*y)*y*y,J=Y(4),Z=Y(8),ae=Y(12),X=Y(16),ee=Y(4);function le(G,u,h,v,I,w,V){let B,U,O,ie,A,k,H,ue,ce,fe,ye,Be,me,Le,$e,Ee,nt,dt,Lt=G-I,sn=h-I,Zt=u-w,fn=v-w;Le=Lt*fn,k=S*Lt,H=k-(k-Lt),ue=Lt-H,k=S*fn,ce=k-(k-fn),fe=fn-ce,$e=ue*fe-(Le-H*ce-ue*ce-H*fe),Ee=Zt*sn,k=S*Zt,H=k-(k-Zt),ue=Zt-H,k=S*sn,ce=k-(k-sn),fe=sn-ce,nt=ue*fe-(Ee-H*ce-ue*ce-H*fe),ye=$e-nt,A=$e-ye,J[0]=$e-(ye+A)+(A-nt),Be=Le+ye,A=Be-Le,me=Le-(Be-A)+(ye-A),ye=me-Ee,A=me-ye,J[1]=me-(ye+A)+(A-Ee),dt=Be+ye,A=dt-Be,J[2]=Be-(dt-A)+(ye-A),J[3]=dt;let An=z(4,J),Mi=L*V;if(An>=Mi||-An>=Mi||(A=G-Lt,B=G-(Lt+A)+(A-I),A=h-sn,O=h-(sn+A)+(A-I),A=u-Zt,U=u-(Zt+A)+(A-w),A=v-fn,ie=v-(fn+A)+(A-w),B===0&&U===0&&O===0&&ie===0)||(Mi=j*V+F*Math.abs(An),An+=Lt*ie+fn*B-(Zt*O+sn*U),An>=Mi||-An>=Mi))return An;Le=B*fn,k=S*B,H=k-(k-B),ue=B-H,k=S*fn,ce=k-(k-fn),fe=fn-ce,$e=ue*fe-(Le-H*ce-ue*ce-H*fe),Ee=U*sn,k=S*U,H=k-(k-U),ue=U-H,k=S*sn,ce=k-(k-sn),fe=sn-ce,nt=ue*fe-(Ee-H*ce-ue*ce-H*fe),ye=$e-nt,A=$e-ye,ee[0]=$e-(ye+A)+(A-nt),Be=Le+ye,A=Be-Le,me=Le-(Be-A)+(ye-A),ye=me-Ee,A=me-ye,ee[1]=me-(ye+A)+(A-Ee),dt=Be+ye,A=dt-Be,ee[2]=Be-(dt-A)+(ye-A),ee[3]=dt;let ti=D(4,J,4,ee,Z);Le=Lt*ie,k=S*Lt,H=k-(k-Lt),ue=Lt-H,k=S*ie,ce=k-(k-ie),fe=ie-ce,$e=ue*fe-(Le-H*ce-ue*ce-H*fe),Ee=Zt*O,k=S*Zt,H=k-(k-Zt),ue=Zt-H,k=S*O,ce=k-(k-O),fe=O-ce,nt=ue*fe-(Ee-H*ce-ue*ce-H*fe),ye=$e-nt,A=$e-ye,ee[0]=$e-(ye+A)+(A-nt),Be=Le+ye,A=Be-Le,me=Le-(Be-A)+(ye-A),ye=me-Ee,A=me-ye,ee[1]=me-(ye+A)+(A-Ee),dt=Be+ye,A=dt-Be,ee[2]=Be-(dt-A)+(ye-A),ee[3]=dt;let hr=D(ti,Z,4,ee,ae);Le=B*ie,k=S*B,H=k-(k-B),ue=B-H,k=S*ie,ce=k-(k-ie),fe=ie-ce,$e=ue*fe-(Le-H*ce-ue*ce-H*fe),Ee=U*O,k=S*U,H=k-(k-U),ue=U-H,k=S*O,ce=k-(k-O),fe=O-ce,nt=ue*fe-(Ee-H*ce-ue*ce-H*fe),ye=$e-nt,A=$e-ye,ee[0]=$e-(ye+A)+(A-nt),Be=Le+ye,A=Be-Le,me=Le-(Be-A)+(ye-A),ye=me-Ee,A=me-ye,ee[1]=me-(ye+A)+(A-Ee),dt=Be+ye,A=dt-Be,ee[2]=Be-(dt-A)+(ye-A),ee[3]=dt;let Ea=D(hr,ae,4,ee,X);return X[Ea-1]}function Se(G,u,h,v,I,w){let V=(u-w)*(h-I),B=(G-I)*(v-w),U=V-B,O=Math.abs(V+B);return Math.abs(U)>=N*O?U:-le(G,u,h,v,I,w,O)}let Te=(G,u)=>G.x*u.y-G.y*u.x,se=(G,u)=>G.x*u.x+G.y*u.y,_e=(G,u,h)=>{let v=Se(G.x,G.y,u.x,u.y,h.x,h.y);return v>0?-1:v<0?1:0},he=G=>Math.sqrt(se(G,G)),ge=(G,u,h)=>{let v={x:u.x-G.x,y:u.y-G.y},I={x:h.x-G.x,y:h.y-G.y};return Te(I,v)/he(I)/he(v)},Me=(G,u,h)=>{let v={x:u.x-G.x,y:u.y-G.y},I={x:h.x-G.x,y:h.y-G.y};return se(I,v)/he(I)/he(v)},Ae=(G,u,h)=>u.y===0?null:{x:G.x+u.x/u.y*(h-G.y),y:h},Ze=(G,u,h)=>u.x===0?null:{x:h,y:G.y+u.y/u.x*(h-G.x)},Oe=(G,u,h,v)=>{if(u.x===0)return Ze(h,v,G.x);if(v.x===0)return Ze(G,u,h.x);if(u.y===0)return Ae(h,v,G.y);if(v.y===0)return Ae(G,u,h.y);let I=Te(u,v);if(I==0)return null;let w={x:h.x-G.x,y:h.y-G.y},V=Te(w,u)/I,B=Te(w,v)/I,U=G.x+B*u.x,O=h.x+V*v.x,ie=G.y+B*u.y,A=h.y+V*v.y,k=(U+O)/2,H=(ie+A)/2;return{x:k,y:H}};class Ue{static compare(u,h){let v=Ue.comparePoints(u.point,h.point);return v!==0?v:(u.point!==h.point&&u.link(h),u.isLeft!==h.isLeft?u.isLeft?1:-1:ne.compare(u.segment,h.segment))}static comparePoints(u,h){return u.x<h.x?-1:u.x>h.x?1:u.y<h.y?-1:u.y>h.y?1:0}constructor(u,h){u.events===void 0?u.events=[this]:u.events.push(this),this.point=u,this.isLeft=h}link(u){if(u.point===this.point)throw new Error("Tried to link already linked events");let h=u.point.events;for(let v=0,I=h.length;v<I;v++){let w=h[v];this.point.events.push(w),w.point=this.point}this.checkForConsuming()}checkForConsuming(){let u=this.point.events.length;for(let h=0;h<u;h++){let v=this.point.events[h];if(v.segment.consumedBy===void 0)for(let I=h+1;I<u;I++){let w=this.point.events[I];w.consumedBy===void 0&&v.otherSE.point.events===w.otherSE.point.events&&v.segment.consume(w.segment)}}}getAvailableLinkedEvents(){let u=[];for(let h=0,v=this.point.events.length;h<v;h++){let I=this.point.events[h];I!==this&&!I.segment.ringOut&&I.segment.isInResult()&&u.push(I)}return u}getLeftmostComparator(u){let h=new Map,v=I=>{let w=I.otherSE;h.set(I,{sine:ge(this.point,u.point,w.point),cosine:Me(this.point,u.point,w.point)})};return(I,w)=>{h.has(I)||v(I),h.has(w)||v(w);let{sine:V,cosine:B}=h.get(I),{sine:U,cosine:O}=h.get(w);return V>=0&&U>=0?B<O?1:B>O?-1:0:V<0&&U<0?B<O?-1:B>O?1:0:U<V?-1:U>V?1:0}}}let Ce=0;class ne{static compare(u,h){let v=u.leftSE.point.x,I=h.leftSE.point.x,w=u.rightSE.point.x,V=h.rightSE.point.x;if(V<v)return 1;if(w<I)return-1;let B=u.leftSE.point.y,U=h.leftSE.point.y,O=u.rightSE.point.y,ie=h.rightSE.point.y;if(v<I){if(U<B&&U<O)return 1;if(U>B&&U>O)return-1;let A=u.comparePoint(h.leftSE.point);if(A<0)return 1;if(A>0)return-1;let k=h.comparePoint(u.rightSE.point);return k!==0?k:-1}if(v>I){if(B<U&&B<ie)return-1;if(B>U&&B>ie)return 1;let A=h.comparePoint(u.leftSE.point);if(A!==0)return A;let k=u.comparePoint(h.rightSE.point);return k<0?1:k>0?-1:1}if(B<U)return-1;if(B>U)return 1;if(w<V){let A=h.comparePoint(u.rightSE.point);if(A!==0)return A}if(w>V){let A=u.comparePoint(h.rightSE.point);if(A<0)return 1;if(A>0)return-1}if(w!==V){let A=O-B,k=w-v,H=ie-U,ue=V-I;if(A>k&&H<ue)return 1;if(A<k&&H>ue)return-1}return w>V?1:w<V||O<ie?-1:O>ie?1:u.id<h.id?-1:u.id>h.id?1:0}constructor(u,h,v,I){this.id=++Ce,this.leftSE=u,u.segment=this,u.otherSE=h,this.rightSE=h,h.segment=this,h.otherSE=u,this.rings=v,this.windings=I}static fromRing(u,h,v){let I,w,V,B=Ue.comparePoints(u,h);if(B<0)I=u,w=h,V=1;else if(B>0)I=h,w=u,V=-1;else throw new Error(`Tried to create degenerate segment at [${u.x}, ${u.y}]`);let U=new Ue(I,!0),O=new Ue(w,!1);return new ne(U,O,[v],[V])}replaceRightSE(u){this.rightSE=u,this.rightSE.segment=this,this.rightSE.otherSE=this.leftSE,this.leftSE.otherSE=this.rightSE}bbox(){let u=this.leftSE.point.y,h=this.rightSE.point.y;return{ll:{x:this.leftSE.point.x,y:u<h?u:h},ur:{x:this.rightSE.point.x,y:u>h?u:h}}}vector(){return{x:this.rightSE.point.x-this.leftSE.point.x,y:this.rightSE.point.y-this.leftSE.point.y}}isAnEndpoint(u){return u.x===this.leftSE.point.x&&u.y===this.leftSE.point.y||u.x===this.rightSE.point.x&&u.y===this.rightSE.point.y}comparePoint(u){if(this.isAnEndpoint(u))return 0;let h=this.leftSE.point,v=this.rightSE.point,I=this.vector();if(h.x===v.x)return u.x===h.x?0:u.x<h.x?1:-1;let w=(u.y-h.y)/I.y,V=h.x+w*I.x;if(u.x===V)return 0;let B=(u.x-h.x)/I.x,U=h.y+B*I.y;return u.y===U?0:u.y<U?-1:1}getIntersection(u){let h=this.bbox(),v=u.bbox(),I=x(h,v);if(I===null)return null;let w=this.leftSE.point,V=this.rightSE.point,B=u.leftSE.point,U=u.rightSE.point,O=b(h,B)&&this.comparePoint(B)===0,ie=b(v,w)&&u.comparePoint(w)===0,A=b(h,U)&&this.comparePoint(U)===0,k=b(v,V)&&u.comparePoint(V)===0;if(ie&&O)return k&&!A?V:!k&&A?U:null;if(ie)return A&&w.x===U.x&&w.y===U.y?null:w;if(O)return k&&V.x===B.x&&V.y===B.y?null:B;if(k&&A)return null;if(k)return V;if(A)return U;let H=Oe(w,this.vector(),B,u.vector());return H===null||!b(I,H)?null:R.round(H.x,H.y)}split(u){let h=[],v=u.events!==void 0,I=new Ue(u,!0),w=new Ue(u,!1),V=this.rightSE;this.replaceRightSE(w),h.push(w),h.push(I);let B=new ne(I,V,this.rings.slice(),this.windings.slice());return Ue.comparePoints(B.leftSE.point,B.rightSE.point)>0&&B.swapEvents(),Ue.comparePoints(this.leftSE.point,this.rightSE.point)>0&&this.swapEvents(),v&&(I.checkForConsuming(),w.checkForConsuming()),h}swapEvents(){let u=this.rightSE;this.rightSE=this.leftSE,this.leftSE=u,this.leftSE.isLeft=!0,this.rightSE.isLeft=!1;for(let h=0,v=this.windings.length;h<v;h++)this.windings[h]*=-1}consume(u){let h=this,v=u;for(;h.consumedBy;)h=h.consumedBy;for(;v.consumedBy;)v=v.consumedBy;let I=ne.compare(h,v);if(I!==0){if(I>0){let w=h;h=v,v=w}if(h.prev===v){let w=h;h=v,v=w}for(let w=0,V=v.rings.length;w<V;w++){let B=v.rings[w],U=v.windings[w],O=h.rings.indexOf(B);O===-1?(h.rings.push(B),h.windings.push(U)):h.windings[O]+=U}v.rings=null,v.windings=null,v.consumedBy=h,v.leftSE.consumedBy=h.leftSE,v.rightSE.consumedBy=h.rightSE}}prevInResult(){return this._prevInResult!==void 0?this._prevInResult:(this.prev?this.prev.isInResult()?this._prevInResult=this.prev:this._prevInResult=this.prev.prevInResult():this._prevInResult=null,this._prevInResult)}beforeState(){if(this._beforeState!==void 0)return this._beforeState;if(!this.prev)this._beforeState={rings:[],windings:[],multiPolys:[]};else{let u=this.prev.consumedBy||this.prev;this._beforeState=u.afterState()}return this._beforeState}afterState(){if(this._afterState!==void 0)return this._afterState;let u=this.beforeState();this._afterState={rings:u.rings.slice(0),windings:u.windings.slice(0),multiPolys:[]};let h=this._afterState.rings,v=this._afterState.windings,I=this._afterState.multiPolys;for(let B=0,U=this.rings.length;B<U;B++){let O=this.rings[B],ie=this.windings[B],A=h.indexOf(O);A===-1?(h.push(O),v.push(ie)):v[A]+=ie}let w=[],V=[];for(let B=0,U=h.length;B<U;B++){if(v[B]===0)continue;let O=h[B],ie=O.poly;if(V.indexOf(ie)===-1)if(O.isExterior)w.push(ie);else{V.indexOf(ie)===-1&&V.push(ie);let A=w.indexOf(O.poly);A!==-1&&w.splice(A,1)}}for(let B=0,U=w.length;B<U;B++){let O=w[B].multiPoly;I.indexOf(O)===-1&&I.push(O)}return this._afterState}isInResult(){if(this.consumedBy)return!1;if(this._isInResult!==void 0)return this._isInResult;let u=this.beforeState().multiPolys,h=this.afterState().multiPolys;switch(lt.type){case"union":{let v=u.length===0,I=h.length===0;this._isInResult=v!==I;break}case"intersection":{let v,I;u.length<h.length?(v=u.length,I=h.length):(v=h.length,I=u.length),this._isInResult=I===lt.numMultiPolys&&v<I;break}case"xor":{let v=Math.abs(u.length-h.length);this._isInResult=v%2===1;break}case"difference":{let v=I=>I.length===1&&I[0].isSubject;this._isInResult=v(u)!==v(h);break}default:throw new Error(`Unrecognized operation type found ${lt.type}`)}return this._isInResult}}class re{constructor(u,h,v){if(!Array.isArray(u)||u.length===0)throw new Error("Input geometry is not a valid Polygon or MultiPolygon");if(this.poly=h,this.isExterior=v,this.segments=[],typeof u[0][0]!="number"||typeof u[0][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let I=R.round(u[0][0],u[0][1]);this.bbox={ll:{x:I.x,y:I.y},ur:{x:I.x,y:I.y}};let w=I;for(let V=1,B=u.length;V<B;V++){if(typeof u[V][0]!="number"||typeof u[V][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let U=R.round(u[V][0],u[V][1]);U.x===w.x&&U.y===w.y||(this.segments.push(ne.fromRing(w,U,this)),U.x<this.bbox.ll.x&&(this.bbox.ll.x=U.x),U.y<this.bbox.ll.y&&(this.bbox.ll.y=U.y),U.x>this.bbox.ur.x&&(this.bbox.ur.x=U.x),U.y>this.bbox.ur.y&&(this.bbox.ur.y=U.y),w=U)}(I.x!==w.x||I.y!==w.y)&&this.segments.push(ne.fromRing(w,I,this))}getSweepEvents(){let u=[];for(let h=0,v=this.segments.length;h<v;h++){let I=this.segments[h];u.push(I.leftSE),u.push(I.rightSE)}return u}}class de{constructor(u,h){if(!Array.isArray(u))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");this.exteriorRing=new re(u[0],this,!0),this.bbox={ll:{x:this.exteriorRing.bbox.ll.x,y:this.exteriorRing.bbox.ll.y},ur:{x:this.exteriorRing.bbox.ur.x,y:this.exteriorRing.bbox.ur.y}},this.interiorRings=[];for(let v=1,I=u.length;v<I;v++){let w=new re(u[v],this,!1);w.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=w.bbox.ll.x),w.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=w.bbox.ll.y),w.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=w.bbox.ur.x),w.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=w.bbox.ur.y),this.interiorRings.push(w)}this.multiPoly=h}getSweepEvents(){let u=this.exteriorRing.getSweepEvents();for(let h=0,v=this.interiorRings.length;h<v;h++){let I=this.interiorRings[h].getSweepEvents();for(let w=0,V=I.length;w<V;w++)u.push(I[w])}return u}}class pe{constructor(u,h){if(!Array.isArray(u))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");try{typeof u[0][0][0]=="number"&&(u=[u])}catch{}this.polys=[],this.bbox={ll:{x:Number.POSITIVE_INFINITY,y:Number.POSITIVE_INFINITY},ur:{x:Number.NEGATIVE_INFINITY,y:Number.NEGATIVE_INFINITY}};for(let v=0,I=u.length;v<I;v++){let w=new de(u[v],this);w.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=w.bbox.ll.x),w.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=w.bbox.ll.y),w.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=w.bbox.ur.x),w.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=w.bbox.ur.y),this.polys.push(w)}this.isSubject=h}getSweepEvents(){let u=[];for(let h=0,v=this.polys.length;h<v;h++){let I=this.polys[h].getSweepEvents();for(let w=0,V=I.length;w<V;w++)u.push(I[w])}return u}}class xe{static factory(u){let h=[];for(let v=0,I=u.length;v<I;v++){let w=u[v];if(!w.isInResult()||w.ringOut)continue;let V=null,B=w.leftSE,U=w.rightSE,O=[B],ie=B.point,A=[];for(;V=B,B=U,O.push(B),B.point!==ie;)for(;;){let k=B.getAvailableLinkedEvents();if(k.length===0){let ce=O[0].point,fe=O[O.length-1].point;throw new Error(`Unable to complete output ring starting at [${ce.x}, ${ce.y}]. Last matching segment found ends at [${fe.x}, ${fe.y}].`)}if(k.length===1){U=k[0].otherSE;break}let H=null;for(let ce=0,fe=A.length;ce<fe;ce++)if(A[ce].point===B.point){H=ce;break}if(H!==null){let ce=A.splice(H)[0],fe=O.splice(ce.index);fe.unshift(fe[0].otherSE),h.push(new xe(fe.reverse()));continue}A.push({index:O.length,point:B.point});let ue=B.getLeftmostComparator(V);U=k.sort(ue)[0].otherSE;break}h.push(new xe(O))}return h}constructor(u){this.events=u;for(let h=0,v=u.length;h<v;h++)u[h].segment.ringOut=this;this.poly=null}getGeom(){let u=this.events[0].point,h=[u];for(let O=1,ie=this.events.length-1;O<ie;O++){let A=this.events[O].point,k=this.events[O+1].point;_e(A,u,k)!==0&&(h.push(A),u=A)}if(h.length===1)return null;let v=h[0],I=h[1];_e(v,u,I)===0&&h.shift(),h.push(h[0]);let w=this.isExteriorRing()?1:-1,V=this.isExteriorRing()?0:h.length-1,B=this.isExteriorRing()?h.length:-1,U=[];for(let O=V;O!=B;O+=w)U.push([h[O].x,h[O].y]);return U}isExteriorRing(){if(this._isExteriorRing===void 0){let u=this.enclosingRing();this._isExteriorRing=u?!u.isExteriorRing():!0}return this._isExteriorRing}enclosingRing(){return this._enclosingRing===void 0&&(this._enclosingRing=this._calcEnclosingRing()),this._enclosingRing}_calcEnclosingRing(){let u=this.events[0];for(let I=1,w=this.events.length;I<w;I++){let V=this.events[I];Ue.compare(u,V)>0&&(u=V)}let h=u.segment.prevInResult(),v=h?h.prevInResult():null;for(;;){if(!h)return null;if(!v)return h.ringOut;if(v.ringOut!==h.ringOut)return v.ringOut.enclosingRing()!==h.ringOut?h.ringOut:h.ringOut.enclosingRing();h=v.prevInResult(),v=h?h.prevInResult():null}}}class Fe{constructor(u){this.exteriorRing=u,u.poly=this,this.interiorRings=[]}addInterior(u){this.interiorRings.push(u),u.poly=this}getGeom(){let u=[this.exteriorRing.getGeom()];if(u[0]===null)return null;for(let h=0,v=this.interiorRings.length;h<v;h++){let I=this.interiorRings[h].getGeom();I!==null&&u.push(I)}return u}}class Ie{constructor(u){this.rings=u,this.polys=this._composePolys(u)}getGeom(){let u=[];for(let h=0,v=this.polys.length;h<v;h++){let I=this.polys[h].getGeom();I!==null&&u.push(I)}return u}_composePolys(u){let h=[];for(let v=0,I=u.length;v<I;v++){let w=u[v];if(!w.poly)if(w.isExteriorRing())h.push(new Fe(w));else{let V=w.enclosingRing();V.poly||h.push(new Fe(V)),V.poly.addInterior(w)}}return h}}class qe{constructor(u){let h=arguments.length>1&&arguments[1]!==void 0?arguments[1]:ne.compare;this.queue=u,this.tree=new l(h),this.segments=[]}process(u){let h=u.segment,v=[];if(u.consumedBy)return u.isLeft?this.queue.remove(u.otherSE):this.tree.remove(h),v;let I=u.isLeft?this.tree.add(h):this.tree.find(h);if(!I)throw new Error(`Unable to find segment #${h.id} [${h.leftSE.point.x}, ${h.leftSE.point.y}] -> [${h.rightSE.point.x}, ${h.rightSE.point.y}] in SweepLine tree.`);let w=I,V=I,B,U;for(;B===void 0;)w=this.tree.prev(w),w===null?B=null:w.key.consumedBy===void 0&&(B=w.key);for(;U===void 0;)V=this.tree.next(V),V===null?U=null:V.key.consumedBy===void 0&&(U=V.key);if(u.isLeft){let O=null;if(B){let A=B.getIntersection(h);if(A!==null&&(h.isAnEndpoint(A)||(O=A),!B.isAnEndpoint(A))){let k=this._splitSafely(B,A);for(let H=0,ue=k.length;H<ue;H++)v.push(k[H])}}let ie=null;if(U){let A=U.getIntersection(h);if(A!==null&&(h.isAnEndpoint(A)||(ie=A),!U.isAnEndpoint(A))){let k=this._splitSafely(U,A);for(let H=0,ue=k.length;H<ue;H++)v.push(k[H])}}if(O!==null||ie!==null){let A=null;O===null?A=ie:ie===null?A=O:A=Ue.comparePoints(O,ie)<=0?O:ie,this.queue.remove(h.rightSE),v.push(h.rightSE);let k=h.split(A);for(let H=0,ue=k.length;H<ue;H++)v.push(k[H])}v.length>0?(this.tree.remove(h),v.push(u)):(this.segments.push(h),h.prev=B)}else{if(B&&U){let O=B.getIntersection(U);if(O!==null){if(!B.isAnEndpoint(O)){let ie=this._splitSafely(B,O);for(let A=0,k=ie.length;A<k;A++)v.push(ie[A])}if(!U.isAnEndpoint(O)){let ie=this._splitSafely(U,O);for(let A=0,k=ie.length;A<k;A++)v.push(ie[A])}}}this.tree.remove(h)}return v}_splitSafely(u,h){this.tree.remove(u);let v=u.rightSE;this.queue.remove(v);let I=u.split(h);return I.push(v),u.consumedBy===void 0&&this.tree.add(u),I}}let Ye=typeof process<"u"&&process.env.POLYGON_CLIPPING_MAX_QUEUE_SIZE||1e6,st=typeof process<"u"&&process.env.POLYGON_CLIPPING_MAX_SWEEPLINE_SEGMENTS||1e6;class ${run(u,h,v){lt.type=u,R.reset();let I=[new pe(h,!0)];for(let A=0,k=v.length;A<k;A++)I.push(new pe(v[A],!1));if(lt.numMultiPolys=I.length,lt.type==="difference"){let A=I[0],k=1;for(;k<I.length;)x(I[k].bbox,A.bbox)!==null?k++:I.splice(k,1)}if(lt.type==="intersection")for(let A=0,k=I.length;A<k;A++){let H=I[A];for(let ue=A+1,ce=I.length;ue<ce;ue++)if(x(H.bbox,I[ue].bbox)===null)return[]}let w=new l(Ue.compare);for(let A=0,k=I.length;A<k;A++){let H=I[A].getSweepEvents();for(let ue=0,ce=H.length;ue<ce;ue++)if(w.insert(H[ue]),w.size>Ye)throw new Error("Infinite loop when putting segment endpoints in a priority queue (queue size too big).")}let V=new qe(w),B=w.size,U=w.pop();for(;U;){let A=U.key;if(w.size===B){let H=A.segment;throw new Error(`Unable to pop() ${A.isLeft?"left":"right"} SweepEvent [${A.point.x}, ${A.point.y}] from segment #${H.id} [${H.leftSE.point.x}, ${H.leftSE.point.y}] -> [${H.rightSE.point.x}, ${H.rightSE.point.y}] from queue.`)}if(w.size>Ye)throw new Error("Infinite loop when passing sweep line over endpoints (queue size too big).");if(V.segments.length>st)throw new Error("Infinite loop when passing sweep line over endpoints (too many sweep line segments).");let k=V.process(A);for(let H=0,ue=k.length;H<ue;H++){let ce=k[H];ce.consumedBy===void 0&&w.insert(ce)}B=w.size,U=w.pop()}R.reset();let O=xe.factory(V.segments);return new Ie(O).getGeom()}}let lt=new $;var We={union:function(G){for(var u=arguments.length,h=new Array(u>1?u-1:0),v=1;v<u;v++)h[v-1]=arguments[v];return lt.run("union",G,h)},intersection:function(G){for(var u=arguments.length,h=new Array(u>1?u-1:0),v=1;v<u;v++)h[v-1]=arguments[v];return lt.run("intersection",G,h)},xor:function(G){for(var u=arguments.length,h=new Array(u>1?u-1:0),v=1;v<u;v++)h[v-1]=arguments[v];return lt.run("xor",G,h)},difference:function(G){for(var u=arguments.length,h=new Array(u>1?u-1:0),v=1;v<u;v++)h[v-1]=arguments[v];return lt.run("difference",G,h)}};return We}))});var Xp="aislantech.co2.importar";var ps=n=>Math.round(n*1e4)/1e4;function qp(n){let e=((n.ref||n.perfil||"funda")+(n.metal==="aluminio"?"_alu":"")).replace(/[^A-Za-z0-9_-]+/g,"_").slice(0,40),t=n.metal==="aluminio",i=t?"aluminio":"acero",s={materialId:t?"aluminio_6063_perfil":"acero_perfil",pesoML_Vertical:ps(n.aceroKgM),pesoML_Horizontal:ps(n.aceroKgM),pesoFijo:0},r=ps((n.fijacionesPorM||0)*(n.fijacionG||0)/1e3),a={id:`aislantech_${e}_sin`,nombre:`${n.perfil} (${i}) \xB7 sin funda`,descripcion:`Premarco de ${i} sin funda (importado de Aislantech).`,imagenVertical:"",imagenHorizontal:"",materiales:[s]},o={id:`aislantech_${e}_con`,nombre:`${n.perfil} (${i}) + ${n.nombre||"funda de EPS"}`,descripcion:`Premarco de ${i} con funda de EPS grafitado${n.ref?` (ref. ${n.ref})`:""}, fijaciones impresas en PETG (${n.fijacionesPorM} por metro) y 2 escuadras (premarco de 3 lados; con 4 lados, poner el doble de peso fijo de PETG). Tornillos no incluidos.`,imagenVertical:"",imagenHorizontal:"",materiales:[s,{materialId:"eps_grafitado_35",pesoML_Vertical:ps(n.epsKgM),pesoML_Horizontal:ps(n.epsKgM),pesoFijo:0},{materialId:"petg_impresion_3d",pesoML_Vertical:r,pesoML_Horizontal:r,pesoFijo:ps(2*(n.escuadraG||0)/1e3)}]};return{sistemas:[a,o],seleccionar:o.id,producto:{tipo:"premarco",marco:"3lados"},origen:"Aislantech \xB7 fundas de EPS para premarco",fecha:new Date().toISOString()}}function Eu(n,e){try{localStorage.setItem(Xp,JSON.stringify(qp(n)))}catch{alert("No se ha podido preparar el c\xE1lculo: el navegador no deja guardar datos (modo privado).");return}window.open(`${e}?importar=1`,"_blank","noopener")}var wa=[{id:"cor1710",nombre:"COR-1710 \xB7 35,7 \xD7 18,4 mm",origen:"catalogo",insunits:4,materialPremarco:"acero",orientacion:{ladoInt:"L",ladoCarp:"T"},loops:[{pts:[[34.7,1,0],[34.7,17.4,0],[10.4,17.4,0],[10.4,1,0]],closed:!0},{pts:[[9.4,9.6536,0],[9.4,.5,.414214],[9.9,0,0],[35.2,0,.414214],[35.7,.5,0],[35.7,17.9,.414214],[35.2,18.4,0],[.5,18.4,.414214],[0,17.9,0],[0,15.9,.414214],[.5,15.4,.414214],[1,15.9,0],[1,17.4,0],[9.4,17.4,0],[9.4,10.3464,.57735]],closed:!0}]}],ec=n=>wa.find(e=>e.id===n)||null,tc={1:25.4,2:304.8,4:1,5:10,6:1e3};function jp(n,e,t){let i=4*Math.atan(t),s=e[0]-n[0],r=e[1]-n[1],a=Math.hypot(s,r);if(a<1e-12||Math.abs(t)<1e-9)return[[e[0],e[1]]];let o=a/(2*Math.sin(i/2)),l=o*Math.cos(i/2),c=(n[0]+e[0])/2-r/a*l,d=(n[1]+e[1])/2+s/a*l,f=Math.atan2(n[1]-d,n[0]-c),p=Math.max(2,Math.ceil(Math.abs(i)/(Math.PI/24))),m=Math.abs(o),_=[];for(let b=1;b<=p;b++){let x=f+i*b/p;_.push([c+m*Math.cos(x),d+m*Math.sin(x)])}return _[_.length-1]=[e[0],e[1]],_}function Ra(n){let e=n.pts,t=[[e[0][0],e[0][1]]];for(let r=0;r<e.length&&!(r+1>=e.length&&!n.closed);r++)t.push(...jp(e[r],e[(r+1)%e.length],e[r][2]||0));let i=t[0],s=t[t.length-1];return Math.hypot(i[0]-s[0],i[1]-s[1])<1e-9&&t.pop(),t}function Tu(n){let e=n.length,t=[];for(let i=e-1;i>=0;i--)t.push([n[i][0],n[i][1],i>0?-(n[i-1][2]||0):0]);return t}function Yp(n,e,t,i){let s=n;for(;s<t.length-1&&i>=e[s+1];)s++;let r=[];for(let a=0;a<=n;a++)r.push(t[a+s-n].slice());for(let a=1;a<=n;a++)for(let o=n;o>=a;o--){let l=e[o+1+s-a]-e[o+s-n],c=l?(i-e[o+s-n])/l:0;r[o]=[(1-c)*r[o-1][0]+c*r[o][0],(1-c)*r[o-1][1]+c*r[o][1]]}return r[n]}function Zp(n){let e=n.split(/\r?\n/),t=[];for(let f=0;f+1<e.length;f+=2)t.push([parseInt(e[f].trim(),10),e[f+1].trim()]);let i=null;for(let f=0;f<t.length-1;f++)if(t[f][0]===9&&t[f][1]==="$INSUNITS"){i=parseInt(t[f+1][1],10);break}let s=t.findIndex((f,p)=>f[0]===2&&f[1]==="ENTITIES"&&t[p-1]&&t[p-1][1]==="SECTION");if(s<0)throw new Error("no se encuentra la secci\xF3n ENTITIES (\xBFDXF binario?)");let r=[],a=null;for(s++;s<t.length;s++){let[f,p]=t[s];if(f===0){if(a&&r.push(a),p==="ENDSEC"){a=null;break}a={tipo:p,g:[]}}else a&&a.g.push([f,p])}let o=[],l=[],c={},d=parseFloat;for(let f=0;f<r.length;f++){let p=r[f],m=p.g,_=(b,x=0)=>{let g=m.find(M=>M[0]===b);return g?d(g[1]):x};if(p.tipo==="LWPOLYLINE"){let b=[],x=(_(70)&1)===1;for(let[g,M]of m)g===10?b.push([d(M),0,0]):g===20?b[b.length-1][1]=d(M):g===42&&b.length&&(b[b.length-1][2]=d(M));b.length>1&&(x?o:l).push({pts:b,closed:x})}else if(p.tipo==="POLYLINE"){let b=(_(70)&1)===1,x=[];for(;r[f+1]&&r[f+1].tipo==="VERTEX";){f++;let g=r[f].g,M=T=>{let E=g.find(P=>P[0]===T);return E?d(E[1]):0};x.push([M(10),M(20),M(42)])}r[f+1]&&r[f+1].tipo==="SEQEND"&&f++,x.length>1&&(b?o:l).push({pts:x,closed:b})}else if(p.tipo==="LINE")l.push({pts:[[_(10),_(20),0],[_(11),_(21),0]],closed:!1});else if(p.tipo==="ARC"||p.tipo==="CIRCLE"){let b=_(10),x=_(20),g=_(40),M=p.tipo==="ARC"?_(50)*Math.PI/180:0,T=p.tipo==="ARC"?_(51)*Math.PI/180:2*Math.PI;T<=M&&(T+=2*Math.PI);let E=Math.max(4,Math.ceil((T-M)/(Math.PI/24))),P=[];for(let R=0;R<=E;R++){let y=M+(T-M)*R/E;P.push([b+g*Math.cos(y),x+g*Math.sin(y),0])}p.tipo==="CIRCLE"?(P.pop(),o.push({pts:P,closed:!0})):l.push({pts:P,closed:!1})}else if(p.tipo==="ELLIPSE"){let b=_(10),x=_(20),g=_(11),M=_(21),T=_(40,1),E=_(41,0),P=_(42,2*Math.PI);P<=E&&(P+=2*Math.PI);let R=Math.max(8,Math.ceil((P-E)/(Math.PI/24))),y=[],S=-M*T,F=g*T;for(let D=0;D<=R;D++){let z=E+(P-E)*D/R;y.push([b+g*Math.cos(z)+S*Math.sin(z),x+M*Math.cos(z)+F*Math.sin(z),0])}Math.abs(P-E-2*Math.PI)<1e-6?(y.pop(),o.push({pts:y,closed:!0})):l.push({pts:y,closed:!1})}else if(p.tipo==="SPLINE"){let b=_(71,3),x=[],g=[],M=[];for(let[P,R]of m)P===40?x.push(d(R)):P===10?g.push([d(R),0]):P===20?g[g.length-1][1]=d(R):P===11?M.push([d(R),0]):P===21&&(M[M.length-1][1]=d(R));let T;if(g.length>b&&x.length===g.length+b+1){T=[];let P=x[b],R=x[g.length],y=g.length*8;for(let S=0;S<=y;S++)T.push(Yp(b,x,g,P+(R-P)*S/y))}else T=M.length?M:g;let E=(_(70)&1)===1;T.length>1&&(E?o:l).push({pts:T.map(P=>[P[0],P[1],0]),closed:E})}else["POINT","TEXT","MTEXT","DIMENSION","HATCH","VIEWPORT","ATTRIB","ATTDEF"].includes(p.tipo)||(c[p.tipo]=(c[p.tipo]||0)+1)}if(l.length){let f=1/0,p=1/0,m=-1/0,_=-1/0;l.forEach(M=>M.pts.forEach(T=>{f=Math.min(f,T[0]),p=Math.min(p,T[1]),m=Math.max(m,T[0]),_=Math.max(_,T[1])}));let b=Math.max(m-f,_-p)*1e-5+1e-6,x=(M,T)=>Math.hypot(M[0]-T[0],M[1]-T[1])<=b,g=l.map(M=>M.pts.map(T=>[T[0],T[1],T[2]||0]));for(;g.length;){let M=g.shift(),T=!0;for(;T&&!x(M[0],M[M.length-1]);){T=!1;for(let E=0;E<g.length;E++){let P=g[E],R=M[M.length-1];if(x(R,P[0]))M=M.concat(P.slice(1));else if(x(R,P[P.length-1]))M=M.concat(Tu(P).slice(1));else if(x(M[0],P[P.length-1]))M=P.concat(M.slice(1));else if(x(M[0],P[0]))M=Tu(P).concat(M.slice(1));else continue;g.splice(E,1),T=!0;break}}x(M[0],M[M.length-1])&&M.length>3?(M.pop(),o.push({pts:M,closed:!0})):c["contorno abierto"]=(c["contorno abierto"]||0)+1}}return{loops:o,insunits:i,ignorado:c}}function Au(n,e){let t=Zp(n);if(!t.loops.length)throw new Error("el DXF no tiene contornos cerrados");let i=t.loops.map(a=>({closed:!0,pts:a.pts.map(o=>o.map(l=>Math.round(l*1e5)/1e5))})),s=JSON.stringify(i),r=2166136261;for(let a=0;a<s.length;a++)r^=s.charCodeAt(a),r=Math.imul(r,16777619);return{id:"dxf_"+(r>>>0).toString(36),nombre:(e||"Perfil DXF").replace(/\.dxf$/i,""),origen:"dxf",insunits:t.insunits,loops:i,ignorado:t.ignorado}}var Xt=Su(sc(),1);var Jp={boca:[10,20],prof:[4,10],anguloMax:30},ac={e:[10,80],recExt:10,holgura:[0,2],ladoMin:200,ladoMax:4e3,Pmax:250};var ms={L:[-1,0],R:[1,0],T:[0,1],B:[0,-1]},rc=n=>{let e=0;for(let t=0;t<n.length;t++){let i=n[t],s=n[(t+1)%n.length];e+=i[0]*s[1]-s[0]*i[1]}return e/2},Wn=n=>Math.abs(rc(n)),qi=n=>n.length>1&&n[0][0]===n[n.length-1][0]&&n[0][1]===n[n.length-1][1]?n.slice(0,-1):n,ii=n=>[...n,n[0]];function dr(n,e){let t=!1;for(let i=0,s=e.length-1;i<e.length;s=i++){let r=e[i],a=e[s];r[1]>n[1]!=a[1]>n[1]&&n[0]<(a[0]-r[0])*(n[1]-r[1])/(a[1]-r[1])+r[0]&&(t=!t)}return t}function Kp(n){let e=1/0,t=1/0,i=-1/0,s=-1/0;for(let r of n)for(let a of r)e=Math.min(e,a[0]),t=Math.min(t,a[1]),i=Math.max(i,a[0]),s=Math.max(s,a[1]);return{x0:e,y0:t,x1:i,y1:s}}var Si=n=>n.reduce((e,t)=>e+t.reduce((i,s,r)=>i+(r?-1:1)*Wn(qi(s)),0),0),an=n=>Math.round(n*1e4)/1e4;function Ru(n,e=.01){let t=n.map(s=>[an(s[0]),an(s[1])]).filter((s,r,a)=>r===0||Math.hypot(s[0]-a[r-1][0],s[1]-a[r-1][1])>e);t.length>2&&Math.hypot(t[0][0]-t[t.length-1][0],t[0][1]-t[t.length-1][1])<=e&&t.pop();let i=!0;for(;i&&t.length>3;){i=!1;for(let s=0;s<t.length;s++){let r=t[(s-1+t.length)%t.length],a=t[s],o=t[(s+1)%t.length],l=(a[0]-r[0])*(o[1]-r[1])-(a[1]-r[1])*(o[0]-r[0]);if(Math.abs(l)/(Math.hypot(o[0]-r[0],o[1]-r[1])||1)<e*.2){t.splice(s,1),i=!0;break}}}return t}function Qp(n,e){if(n=Ru(n),!(e>0))return[[ii(n)]];let t=[[ii(n)]],i=8,s=e/Math.cos(Math.PI/i);for(let r=0;r<n.length;r++){let a=n[r],o=n[(r+1)%n.length],l=o[0]-a[0],c=o[1]-a[1],d=Math.hypot(l,c),f=-c/d*e,p=l/d*e;t.push([ii([[a[0]+f,a[1]+p],[o[0]+f,o[1]+p],[o[0]-f,o[1]-p],[a[0]-f,a[1]-p]].map(_=>[an(_[0]),an(_[1])]))]);let m=[];for(let _=0;_<i;_++){let b=2*Math.PI*(_+.5)/i;m.push([an(a[0]+s*Math.cos(b)),an(a[1]+s*Math.sin(b))])}t.push([ii(m)])}try{return Xt.default.union(...t)}catch{let r=t[0];for(let a of t.slice(1))try{r=Xt.default.union(r,a)}catch{}return r}}function wu(n,e){let t=[],s=e/Math.cos(Math.PI/8);for(let r of n){let a=qi(r);for(let o=0;o<a.length;o++){let l=a[o],c=a[(o+1)%a.length],d=c[0]-l[0],f=c[1]-l[1],p=Math.hypot(d,f);if(p<1e-9)continue;let m=-f/p*e,_=d/p*e;t.push([ii([[l[0]+m,l[1]+_],[c[0]+m,c[1]+_],[c[0]-m,c[1]-_],[l[0]-m,l[1]-_]].map(x=>[an(x[0]),an(x[1])]))]);let b=[];for(let x=0;x<8;x++){let g=2*Math.PI*(x+.5)/8;b.push([an(l[0]+s*Math.cos(g)),an(l[1]+s*Math.sin(g))])}t.push([ii(b)])}}return t}function em(n,e){if(!(e>0)||!n.length)return n;let t=d=>Math.round(d*100)/100,i=d=>d.map(f=>f.map(p=>p.map(([m,_])=>[t(m),t(_)]))),s=d=>{let f=[];for(let p of d)try{f=f.length?Xt.default.union(f,i([p])):i([p])}catch{}return f},r=i(n),a=d=>d.map(f=>ii(Ru(qi(f),.05))),o=Xt.default.difference(r,s(wu(a(r.flat()),e)));if(!o.length)return[];let l=Xt.default.intersection(Xt.default.union(o,s(wu(a(o.flat()),e))),r),c=Xt.default.difference(r,l).filter(d=>Si([d])<.6*e*e);return c.length?Xt.default.union(l,...c.map(d=>[d])):l}var gs=new Map;function fr(n,{ladoInt:e="L",ladoCarp:t="B",unidades:i="auto"}={}){let s=`${n.id}|${e}|${t}|${i}`;if(gs.has(s))return gs.get(s);let r=[],a=i==="auto"?tc[n.insunits]||1:Number(i)||1;i==="auto"&&n.origen==="dxf"&&!tc[n.insunits]&&r.push("El DXF no declara unidades: se toma mil\xEDmetros.");let o=n.loops.map(y=>Ra(y).map(S=>[S[0]*a,S[1]*a])).filter(y=>y.length>2&&Wn(y)>1e-6).sort((y,S)=>Wn(S)-Wn(y));if(!o.length)throw new Error("el perfil no tiene contornos cerrados con \xE1rea");let l=o[0],c=o.slice(1).filter(y=>dr(tm(y),l)&&dr(y[0],l)),d=o.length-1-c.length;d>0&&r.push(`Se ignoran ${d} contorno(s) fuera del perfil principal (cotas, textos o piezas sueltas).`);let f=ms[e]||ms.L,p=ms[t]||ms.B;f[0]*p[0]+f[1]*p[1]!==0&&(r.push("La cara interior y la de la carpinter\xEDa deben ser perpendiculares: se toma la carpinter\xEDa abajo (o a la izquierda)."),p=f[0]!==0?ms.B:ms.L);let m=[-f[0],-f[1]],_=[-p[0],-p[1]],b=y=>y.map(S=>[S[0]*m[0]+S[1]*m[1],S[0]*_[0]+S[1]*_[1]]),x=b(l),g=c.map(b),M=Kp([x]),T=y=>y.map(S=>[an(S[0]-M.x0),an(S[1]-M.y0)]);x=T(x),g=g.map(T),rc(x)<0&&x.reverse(),g.forEach(y=>{rc(y)>0&&y.reverse()});let E=an(M.x1-M.x0),P=an(M.y1-M.y0);(E>200||P>200)&&r.push(`El perfil mide ${E.toFixed(1)} \xD7 ${P.toFixed(1)} mm: revisa las unidades del DXF.`),(E<5||P<5)&&r.push(`El perfil mide ${E.toFixed(1)} \xD7 ${P.toFixed(1)} mm: revisa las unidades del DXF (\xBFest\xE1 en metros o pulgadas?).`);let R={exterior:x,huecos:g,D:E,H:P,avisos:r,areaAcero:Wn(x)-g.reduce((y,S)=>y+Wn(S),0)};for(gs.set(s,R);gs.size>20;)gs.delete(gs.keys().next().value);return R}function tm(n){let e=0,t=0;for(let i of n)e+=i[0],t+=i[1];return[e/n.length,t/n.length]}function Cu(n,{P:e,e:t,caraRanura:i="auto",posRanura:s,uInt:r=0},a){let{D:o,H:l}=n,c=l+t,d=a.llave,f=[],p=[],m=a.llaveAncho+2*a.ranuraHolgura,_=Math.max(a.colaFondo||a.llaveAncho,a.llaveAncho)+2*a.ranuraHolgura,b=n.huecos,x=n.exterior,g=ae=>dr(ae,x)&&!b.some(X=>dr(ae,X)),M=ae=>b.some(X=>dr(ae,X)),T=(ae,X)=>{let ee=ae/400,le=[],Se=[];for(let se=0;se<=400;se++){let _e=se*ee;le.push(g(X(_e,.3))),Se.push(le[se]&&M(X(_e,1.8)))}let Te=se=>{let _e=null,he=-1;return se.concat([!1]).forEach((ge,Me)=>{if(ge&&he<0&&(he=Me),!ge&&he>=0){let Ae=(Me-1-he)*ee;(!_e||Ae>_e.L)&&(_e={a:he*ee,b:(Me-1)*ee,L:Ae}),he=-1}}),_e};return Te(Se)||Te(le)},E=e-o-d,P=t-d,R=i;R==="auto"&&(R=E>=a.ligamentoMin?"exterior":"obra");let y=R==="exterior"?T(l,(ae,X)=>[o-X,ae]):T(o,(ae,X)=>[ae,l-X]),S=R==="exterior"?E:P;S<a.ligamentoMin&&f.push(R==="exterior"?`Ranura en la cara exterior: el recubrimiento exterior (${rn(e-o)} mm) deja ${rn(S)} mm de EPS bajo la llave; hacen falta \u2265 ${a.ligamentoMin} mm (recubrimiento \u2265 ${rn(d+a.ligamentoMin)} mm). Usa la cara de obra o sube la profundidad.`:`Ranura en la cara de obra: el grosor (${rn(t)} mm) deja ${rn(S)} mm de EPS bajo la llave; hacen falta \u2265 ${a.ligamentoMin} mm (grosor \u2265 ${rn(d+a.ligamentoMin)} mm).`);let F=Number.isFinite(s)?s:y?(y.a+y.b)/2:(R==="exterior"?l:o)/2;y?(y.L<a.llaveAncho&&p.push(`La cara del perfil donde se atornilla mide ${rn(y.L)} mm, menos que la llave (${a.llaveAncho} mm).`),(F<y.a||F>y.b)&&p.push(`El tornillo (a ${rn(F)} mm) no cae sobre la chapa \xFAtil del perfil (${rn(y.a)}\u2013${rn(y.b)} mm).`)):f.push("No se encuentra chapa del perfil donde atornillar en esa cara.");let D=R==="exterior"?c:e,z=R==="exterior"?0:Math.min(0,Number(r)||0);(F-_/2<z+1||F+_/2>D-1)&&f.push(`La ranura (${rn(_)} mm) no cabe en la cara ${R==="exterior"?"exterior":"de obra"} en la posici\xF3n ${rn(F)} mm.`);let Y=F-m/2,N=F+m/2,L=F-_/2,j=F+_/2,J=R==="exterior"?[[e-d,L],[e,Y],[e+1,Y],[e+1,N],[e,N],[e-d,j]]:[[L,c-d],[j,c-d],[N,c],[N,c+1],[Y,c+1],[Y,c]],Z=Math.ceil(d+Math.max(0,S)+1+6);return{cara:R,centro:F,ancho:_,boca:m,prof:d,lig:S,rect:J,tornillo:Z,errores:f,avisos:p,tramo:y}}var rn=n=>(Math.round(n*10)/10).toString().replace(".",",");function ys(n,e){let t=(Number(n.pylCapas)||0)*(Number(n.pylEspesor)||0),i=t>0?Math.max(0,Number(n.pylSeparacion)||0):0,s=-(Number(n.retranqueo)||0),r=s-i,a=r-t,o=t>0?Math.max(-100,(s<=0?0:e)+(Number(n.pylBorde)||0)):e;return{tp:t,cam:i,xw:s,xc:r,xi:a,vP:o}}function nm(n,e,t){if(!n)return{uInt:0,sube:null,recortes:[]};let i=ys(n,e),s=c=>Math.round(c*10)/10,r=i.xw<=0,a=r?0:Math.min(0,s(i.xi)),o=!r&&i.vP>e+1e-6&&Math.min(i.xw,t)>i.xi+1e-6?[s(i.xi),e,s(Math.min(i.xw,t)),s(i.vP)]:null,l=i.tp>0&&i.vP<e-1e-6?[[s(i.xi),s(i.vP),s(i.xc),e+1]]:[];return{uInt:a,sube:o,recortes:l,...i}}var _s=([n,e,t,i])=>[[[n,e],[t,e],[t,i],[n,i],[n,e]]];function Ca({xw:n,xe:e,uInt:t,P:i,S:s,sube:r=null,vTop:a}){if(!(e>n))return[];let o=[_s([t,0,i,s])];return r&&o.push(_s(r)),Xt.default.difference(_s([n,0,e,a]),...o).filter(l=>Wn(qi(l[0]))>.01)}var xs=new Map;function pr(n,e){let{P:t,e:i,holgura:s=.3}=e,r={...ji,...e.ac||{}},a=e.muro?nm(e.muro,n.H+i,t):{uInt:Math.min(0,Number(e.uInt)||0),sube:null,recortes:[]},o=a.uInt,l=e.ranura===!1?null:Cu(n,{...e,uInt:o},r),c=`${n.D}|${n.H}|${n.exterior.length}|${JSON.stringify(n.exterior[1]||"")}|${t}|${i}|${s}|${o}|${Number(e.eMin)||0}|${JSON.stringify(a.sube)}|${JSON.stringify(a.recortes)}|${l?l.rect.flat().join(","):"-"}`;if(xs.has(c))return xs.get(c);let{D:d,H:f}=n,p=f+i,m=Math.max(0,Number(e.eMin)||0),_=[[[o,0],[t,0],[t,p],[o,p],[o,0]]];a.sube&&(_=Xt.default.union(_,_s(a.sube))[0]);let b=Qp(n.exterior,s),x=l?[[[ii(l.rect)]]]:[],g=a.recortes.map(_s),M=[],T=[];try{M=Xt.default.difference(_,b,...x,...g)}catch(S){throw new Error("no se pudo construir la funda: "+S.message)}try{T=s>0?Xt.default.difference(Xt.default.intersection(_,b),...g):[]}catch{T=[]}let E=M.filter(S=>Wn(qi(S[0]))>.5);if(m>0&&E.length)try{E=em(E,m/2)}catch{}E=E.filter(S=>Wn(qi(S[0]))>.5),E.length>1&&(E=[E.reduce((S,F)=>Si([F])>Si([S])?F:S)]);let P=[];try{P=Xt.default.difference(_,b,...x,...g,...E.length?[E]:[]).filter(S=>Wn(qi(S[0]))>.5)}catch{P=[]}let R=Si(E),y={D:d,H:f,P:t,e:i,S:p,ext:t-d,uInt:o,relleno:-o,sube:a.sube,recortes:a.recortes,eMin:m,holgura:s,funda:E,aire:P,holguraZona:T,area:R,areaAire:Si(P),perfil:n,piezas:E.length,ranura:l,ac:r};for(xs.set(c,y);xs.size>20;)xs.delete(xs.keys().next().value);return y}function Pu(n,e){let{P:t,e:i,holgura:s}=e,r=[],a=ac;if(i>=a.e[0]&&i<=a.e[1]||r.push(`Grosor en la cara de obra entre ${a.e[0]} y ${a.e[1]} mm.`),t>=n.D?t-n.D>1e-6&&t-n.D<a.recExt&&r.push(`Recubrimiento exterior de ${(t-n.D).toFixed(1).replace(".",",")} mm: pieza fr\xE1gil. Usa 0 (sin recubrimiento) o \u2265 ${a.recExt} mm.`):r.push(`La profundidad no puede ser menor que la del perfil (${n.D.toFixed(1).replace(".",",")} mm).`),t<=a.Pmax||r.push(`Profundidad m\xE1xima ${a.Pmax} mm.`),s>=a.holgura[0]&&s<=a.holgura[1]||r.push(`Holgura de montaje entre ${a.holgura[0]} y ${a.holgura[1]} mm.`),e.eMin!==void 0&&!(Number(e.eMin)>=0&&Number(e.eMin)<=20)&&r.push("Espacio m\xEDnimo para rellenar de EPS entre 0 y 20 mm."),e.muro&&i>0){let o=ys(e.muro,n.H+i);if(o.tp>0&&o.vP<n.H+i){let l=0;try{l=Si(Xt.default.intersection([[ii(n.exterior)]],_s([o.xi,o.vP,o.xc,n.H+i+1])))}catch{l=0}l>.01?r.push("La placa de yeso atraviesa el acero del premarco: s\xFAbela o ll\xE9vala hacia el interior."):o.vP<-1e-6&&o.xc>1e-6&&r.push("La placa de yeso solo puede pasar de la cara de la carpinter\xEDa por delante del premarco (hacia el interior).")}}if(!r.length&&e.ranura!==!1){let o={...ji,...e.ac||{}},l=Jp;o.llaveAncho>=l.boca[0]&&o.llaveAncho<=l.boca[1]?o.llave>=l.prof[0]&&o.llave<=l.prof[1]?o.colaFondo>=o.llaveAncho?(o.colaFondo-o.llaveAncho)/2>o.llave*Math.tan(l.anguloMax*Math.PI/180)+1e-9?r.push(`Cola de milano: \xE1ngulo de ${rn(Math.atan((o.colaFondo-o.llaveAncho)/2/o.llave)*180/Math.PI)}\xB0, m\xE1ximo ${l.anguloMax}\xB0 (el labio de EPS ser\xEDa demasiado fino). Fondo m\xE1ximo ${rn(o.llaveAncho+2*o.llave*Math.tan(l.anguloMax*Math.PI/180))} mm.`):r.push(...Cu(n,e,o).errores):r.push("Cola de milano: el fondo no puede ser m\xE1s estrecho que la boca."):r.push(`Cola de milano: profundidad entre ${l.prof[0]} y ${l.prof[1]} mm.`):r.push(`Cola de milano: boca entre ${l.boca[0]} y ${l.boca[1]} mm.`)}return r}var Iu=(n,{separacion:e=500,aExtremo:t=150}={})=>Math.max(2,Math.ceil(Math.max(0,n-2*t)/e)+1);var ji={llave:5,llaveAncho:10,colaFondo:13,cabezaDiam:8.2,avellanadoDiam:8.8,ranuraHolgura:.3,ligamentoMin:6,taladro:4.5,sigma10:100,brazo:60,ancho:60,separacion:500,aExtremo:150,tornilloDiam:4.2};function Lu(n){let e=Math.max(n.colaFondo||n.llaveAncho,n.llaveAncho),t=Math.PI*(n.taladro/2)**2,i=e*n.ancho-t,s=e*n.brazo-t,r=a=>a*(n.sigma10||100)/1e3;return{sigma10:n.sigma10||100,areaFij:i,areaEsc:s,fuerzaFij:r(i),fuerzaEsc:r(s)}}function mr(n){let e=n.ranura;if(!e)return null;let t=n.ac,i=t.llave,s=e.centro-t.llaveAncho/2,r=e.centro+t.llaveAncho/2,a=t.taladro/2,o=Math.max(t.colaFondo||t.llaveAncho,t.llaveAncho),l=e.centro-o/2,c=e.centro+o/2;if(e.cara==="exterior"){let f=n.P-i;return{llave:[[f,l],[n.P,s],[n.P,r],[f,c]],eje:[[n.P+2,e.centro],[n.D-6,e.centro]],taladro:a}}let d=n.S-i;return{llave:[[l,d],[c,d],[r,n.S],[s,n.S]],eje:[[e.centro,n.S+2],[e.centro,n.H-6]],taladro:a}}function Xn(n,e){return(n.materiales||[]).find(t=>t.id===e)||(n.materiales||[])[0]}var si=n=>Math.round(n*100)/100,im=n=>String(Math.round(n*10)/10).replace(".",","),gr=(n,e)=>Math.max(0,Math.floor(n||0))*Math.ceil((e.barra||2e3)/((e.accesorios||{}).separacion||500)),sm=n=>n.reduce((e,t)=>e+t.reduce((i,s)=>{let r=0;for(let a=0;a<s.length;a++){let o=s[a],l=s[(a+1)%s.length];r+=Math.hypot(l[0]-o[0],l[1]-o[1])}return i+r},0),0);function rm(n,e,t){let i=t.barra||2e3,s=t.margenBloque??5,r=Math.max(1,Math.floor(e.barras||1)),a=n.funda,o=Si(a),l=1/0,c=-1/0,d=1/0,f=-1/0;for(let b of a)for(let[x,g]of b[0])l=Math.min(l,x),c=Math.max(c,x),d=Math.min(d,g),f=Math.max(f,g);let p=(c-l+2*s)*(f-d+2*s),m=Math.max(0,Math.floor(e.escuadras||0)),_=Number.isFinite(e.fijaciones)?Math.max(0,Math.floor(e.fijaciones)):gr(r,t);return{cantidad:r,barras:r,barra:i,areaSeccion:o,areaRect:p,volPieza:o*i/1e9,volRetal:Math.max(0,p-o)*i/1e9,corte:sm(a)/1e3,volBarras:o*i*r/1e9,metros:r*i/1e3,escuadras:m,fijaciones:_,tornillos:m*4+_*2,largoTornillo:n.ranura?n.ranura.tornillo:0}}var Du=(n,e)=>si(n*(e.impresion||{}).densidad*(e.impresion||{}).porGramo);function oc(n,e,t,{perfilCatalogo:i=!0,cm3:s=null}={}){let r=rm(n,e,t),a=Xn(t,e.material),o=t.precios,l=[],c=(F,D,z,Y,N=!1)=>{D>0&&l.push({concepto:F,cant:D,ud:z,precio:Y,importe:D*Y,sinMargen:N})},d=t.fundas||{fijoBarra:0,tornilloUd:0},f=r.volPieza*o.precioFigura,p=r.volRetal*o.precioRetal,m=r.corte*o.corteMetro,_=d.fijoBarra||0,b=f+p+m+_;c(`Barras de funda ${a.nombre} \xB7 ${r.barra} mm (secci\xF3n ${Math.round(r.areaSeccion)} mm\xB2)`,r.barras,"barra",b);let x=s?s.escuadra:0,g=s?s.fijacion:0,M=F=>im(F*((t.impresion||{}).densidad||0));c(`Escuadras impresas en 3D (${M(x)} g)`,r.escuadras,"ud",Du(x,t),!0),c(`Fijaciones impresas en 3D (${M(g)} g)`,r.fijaciones,"ud",Du(g,t),!0),c(`Tornillos autotaladrantes${r.largoTornillo?` \xD8${(t.accesorios||{}).tornilloDiam??4.2} \xD7 ${r.largoTornillo} mm`:""}`,r.tornillos,"ud",d.tornilloUd||0),c("Manipulaci\xF3n de la l\xEDnea",1,"ud",o.manipulacionLinea);let T=l.reduce((F,D)=>F+D.importe,0),E=!i&&t.recargoPerfilDXF>0?t.recargoPerfilDXF:0,P=Number.isFinite(d.multiplicador)&&d.multiplicador>0?d.multiplicador:1,R=(1+E)/o.divisor*P,y=l.map(F=>({...F,pvp:F.sinMargen?F.precio:si(F.precio*R)})),S=si(l.reduce((F,D)=>F+(D.sinMargen?D.importe:D.importe*R),0));return{medidas:r,lineas:y,coste:T,recargo:E,desgloseBarra:{pieza:f,retal:p,corte:m,fijo:_},precioBarra:si(b*R),unidad:si(b*R),cantidad:r.barras,base:S,moneda:t.moneda}}function lc(n,e,t="envio2m"){let i=e.precios,s=si(n.reduce((c,d)=>c+d,0)),r=n.length?i.preparacionPedido:0,a=!n.length||t==="taller"?0:t==="envio1m"?i.portes1m:i.portes2m,o=si(s+r+a),l=si(o*e.iva);return{lineas:s,preparacion:r,portes:a,base:o,iva:l,total:si(o+l)}}function Nu(n,e){let t=[],i=(s,r,a)=>Number.isInteger(s)&&s>=r&&s<=a;return i(n.barras,1,e.barrasMax??2e3)||t.push(`Barras: n\xFAmero entero entre 1 y ${e.barrasMax??2e3}.`),n.escuadras===void 0||Number.isNaN(n.escuadras)||i(n.escuadras,0,1e4)||t.push("Escuadras: n\xFAmero entero (0 o m\xE1s)."),n.fijaciones===void 0||Number.isNaN(n.fijaciones)||i(n.fijaciones,0,5e4)||t.push("Fijaciones: n\xFAmero entero (0 o m\xE1s), o vac\xEDo para las sugeridas."),t}var Oi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ui={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},xd=0,Xc=1,_d=2;var na=1,yd=2,Ys=3,Fi=0,en=1,In=2,ss=0,Zs=1,qc=2,jc=3,Yc=4,vd=5;var rs=100,Md=101,bd=102,Sd=103,Ed=104,Td=200,Ad=201,wd=202,Rd=203,Zc=204,Jc=205,Cd=206,Pd=207,Id=208,Ld=209,Dd=210,Nd=211,Od=212,Ud=213,Fd=214,ro=0,ao=1,oo=2,Os=3,lo=4,co=5,ho=6,uo=7,Kc=0,Bd=1,kd=2,Jn=0,Qc=1,eh=2,th=3,nh=4,ih=5,sh=6,rh=7;var ah=300,as=301,Js=302,qo=303,jo=304,fo=1e3,jn=1001,po=1002,Gt=1003,zd=1004;var ia=1005;var Qt=1006,Yo=1007;var xi=1008;var cn=1009,oh=1010,lh=1011,Ks=1012,Zo=1013,kn=1014,zn=1015,Gn=1016,Jo=1017,Ko=1018,os=1020,ch=35902,hh=35899,uh=1021,dh=1022,Vn=1023,fi=1026,_i=1027,fh=1028,Qo=1029,Bi=1030,el=1031;var tl=1033,sa=33776,ra=33777,aa=33778,oa=33779,nl=35840,il=35841,sl=35842,rl=35843,al=36196,ol=37492,ll=37496,cl=37488,hl=37489,la=37490,ul=37491,dl=37808,fl=37809,pl=37810,ml=37811,gl=37812,xl=37813,_l=37814,yl=37815,vl=37816,Ml=37817,bl=37818,Sl=37819,El=37820,Tl=37821,Al=36492,wl=36494,Rl=36495,Cl=36283,Pl=36284,ca=36285,Il=36286;var wr=2300,mo=2301,io=2302,Nc=2303,Oc=2400,Uc=2401,Fc=2402;var Gd=3200;var Ll=0,Vd=1,yi="",gn="srgb",Rr="srgb-linear",Cr="linear",_t="srgb";var so=7680;var Hd=519,$d=512,Wd=513,Xd=514,ph=515,qd=516,jd=517,mh=518,gh=519,Yd=35044;var xh="300 es",Rn=2e3,Us=2001;function am(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function om(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Pr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Zd(){let n=Pr("canvas");return n.style.display="block",n}var Ou={},Fs=null;function _h(...n){let e="THREE."+n.shift();Fs?Fs("log",e,...n):console.log(e,...n)}function Jd(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Xe(...n){n=Jd(n);let e="THREE."+n.shift();if(Fs)Fs("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function je(...n){n=Jd(n);let e="THREE."+n.shift();if(Fs)Fs("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Sr(...n){let e=n.join(" ");e in Ou||(Ou[e]=!0,Xe(...n))}function Kd(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Qd={[ro]:ro,[oo]:ho,[lo]:lo,[Os]:co,[ao]:ao,[ho]:oo,[uo]:uo,[co]:Os},Fn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Uu=1234567,Ds=Math.PI/180,Bs=180/Math.PI;function ls(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(qt[n&255]+qt[n>>8&255]+qt[n>>16&255]+qt[n>>24&255]+"-"+qt[e&255]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[t&63|128]+qt[t>>8&255]+"-"+qt[t>>16&255]+qt[t>>24&255]+qt[i&255]+qt[i>>8&255]+qt[i>>16&255]+qt[i>>24&255]).toLowerCase()}function rt(n,e,t){return Math.max(e,Math.min(t,n))}function yh(n,e){return(n%e+e)%e}function lm(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function cm(n,e,t){return n!==e?(t-n)/(e-n):0}function Er(n,e,t){return(1-t)*n+t*e}function hm(n,e,t,i){return Er(n,e,1-Math.exp(-t*i))}function um(n,e=1){return e-Math.abs(yh(n,e*2)-e)}function dm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function fm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function pm(n,e){return n+Math.floor(Math.random()*(e-n+1))}function mm(n,e){return n+Math.random()*(e-n)}function gm(n){return n*(.5-Math.random())}function xm(n){n!==void 0&&(Uu=n);let e=Uu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function _m(n){return n*Ds}function ym(n){return n*Bs}function vm(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Mm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function vh(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function bm(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),d=a((e+i)/2),f=r((e-i)/2),p=a((e-i)/2),m=r((i-e)/2),_=a((i-e)/2);switch(s){case"XYX":n.set(o*d,l*f,l*p,o*c);break;case"YZY":n.set(l*p,o*d,l*f,o*c);break;case"ZXZ":n.set(l*f,l*p,o*d,o*c);break;case"XZX":n.set(o*d,l*_,l*m,o*c);break;case"YXY":n.set(l*m,o*d,l*_,o*c);break;case"ZYZ":n.set(l*_,l*m,o*d,o*c);break;default:Xe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Mh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ef(n,e){if(e.constructor===Float32Array)return n;let t=Mh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function tf(n,e){if(e.constructor===Float32Array)return n;let t=Mh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var bh={DEG2RAD:Ds,RAD2DEG:Bs,generateUUID:ls,clamp:rt,euclideanModulo:yh,mapLinear:lm,inverseLerp:cm,lerp:Er,damp:hm,pingpong:um,smoothstep:dm,smootherstep:fm,randInt:pm,randFloat:mm,randFloatSpread:gm,seededRandom:xm,degToRad:_m,radToDeg:ym,isPowerOfTwo:vm,ceilPowerOfTwo:Mm,floorPowerOfTwo:vh,setQuaternionFromProperEuler:bm,normalize:tf,denormalize:ef},Rh=class Rh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Rh.prototype.isVector2=!0;var be=Rh,_n=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],d=i[s+2],f=i[s+3],p=r[a+0],m=r[a+1],_=r[a+2],b=r[a+3];if(f!==b||l!==p||c!==m||d!==_){let x=l*p+c*m+d*_+f*b;x<0&&(p=-p,m=-m,_=-_,b=-b,x=-x);let g=1-o;if(x<.9995){let M=Math.acos(x),T=Math.sin(M);g=Math.sin(g*M)/T,o=Math.sin(o*M)/T,l=l*g+p*o,c=c*g+m*o,d=d*g+_*o,f=f*g+b*o}else{l=l*g+p*o,c=c*g+m*o,d=d*g+_*o,f=f*g+b*o;let M=1/Math.sqrt(l*l+c*c+d*d+f*f);l*=M,c*=M,d*=M,f*=M}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],d=i[s+3],f=r[a],p=r[a+1],m=r[a+2],_=r[a+3];return e[t]=o*_+d*f+l*m-c*p,e[t+1]=l*_+d*p+c*f-o*m,e[t+2]=c*_+d*m+o*p-l*f,e[t+3]=d*_-o*f-l*p-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),d=o(s/2),f=o(r/2),p=l(i/2),m=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=p*d*f+c*m*_,this._y=c*m*f-p*d*_,this._z=c*d*_+p*m*f,this._w=c*d*f-p*m*_;break;case"YXZ":this._x=p*d*f+c*m*_,this._y=c*m*f-p*d*_,this._z=c*d*_-p*m*f,this._w=c*d*f+p*m*_;break;case"ZXY":this._x=p*d*f-c*m*_,this._y=c*m*f+p*d*_,this._z=c*d*_+p*m*f,this._w=c*d*f-p*m*_;break;case"ZYX":this._x=p*d*f-c*m*_,this._y=c*m*f+p*d*_,this._z=c*d*_-p*m*f,this._w=c*d*f+p*m*_;break;case"YZX":this._x=p*d*f+c*m*_,this._y=c*m*f+p*d*_,this._z=c*d*_-p*m*f,this._w=c*d*f-p*m*_;break;case"XZY":this._x=p*d*f-c*m*_,this._y=c*m*f-p*d*_,this._z=c*d*_+p*m*f,this._w=c*d*f+p*m*_;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],d=t[6],f=t[10],p=i+o+f;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(d-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(i>o&&i>f){let m=2*Math.sqrt(1+i-o-f);this._w=(d-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>f){let m=2*Math.sqrt(1+o-i-f);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+d)/m}else{let m=2*Math.sqrt(1+f-i-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+d)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=i*d+a*o+s*c-r*l,this._y=s*d+a*l+r*o-i*c,this._z=r*d+a*c+i*l-s*o,this._w=a*d-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,t=Math.sin(t*c)/d,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ch=class Ch{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),d=2*(o*t-r*s),f=2*(r*i-a*t);return this.x=t+l*c+a*f-o*d,this.y=i+l*d+o*c-r*f,this.z=s+l*f+r*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return cc.copy(this).projectOnVector(e),this.sub(cc)}reflect(e){return this.sub(cc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ch.prototype.isVector3=!0;var q=Ch,cc=new q,Fu=new _n,Ph=class Ph{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=l,d[6]=i,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],d=i[4],f=i[7],p=i[2],m=i[5],_=i[8],b=s[0],x=s[3],g=s[6],M=s[1],T=s[4],E=s[7],P=s[2],R=s[5],y=s[8];return r[0]=a*b+o*M+l*P,r[3]=a*x+o*T+l*R,r[6]=a*g+o*E+l*y,r[1]=c*b+d*M+f*P,r[4]=c*x+d*T+f*R,r[7]=c*g+d*E+f*y,r[2]=p*b+m*M+_*P,r[5]=p*x+m*T+_*R,r[8]=p*g+m*E+_*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*a*d-t*o*c-i*r*d+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],f=d*a-o*c,p=o*l-d*r,m=c*r-a*l,_=t*f+i*p+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/_;return e[0]=f*b,e[1]=(s*c-d*i)*b,e[2]=(o*i-s*a)*b,e[3]=p*b,e[4]=(d*t-s*l)*b,e[5]=(s*r-o*t)*b,e[6]=m*b,e[7]=(i*l-c*t)*b,e[8]=(a*t-i*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Sr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hc.makeScale(e,t)),this}rotate(e){return Sr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hc.makeRotation(-e)),this}translate(e,t){return Sr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ph.prototype.isMatrix3=!0;var Je=Ph,hc=new Je,Bu=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ku=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sm(){let n={enabled:!0,workingColorSpace:Rr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_t&&(s.r=di(s.r),s.g=di(s.g),s.b=di(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_t&&(s.r=Ns(s.r),s.g=Ns(s.g),s.b=Ns(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===yi?Cr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Rr]:{primaries:e,whitePoint:i,transfer:Cr,toXYZ:Bu,fromXYZ:ku,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:gn},outputColorSpaceConfig:{drawingBufferColorSpace:gn}},[gn]:{primaries:e,whitePoint:i,transfer:_t,toXYZ:Bu,fromXYZ:ku,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:gn}}}),n}var ut=Sm();function di(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ns(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var vs,go=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{vs===void 0&&(vs=Pr("canvas")),vs.width=e.width,vs.height=e.height;let s=vs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=vs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Pr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=di(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(di(t[i]/255)*255):t[i]=di(t[i]);return{data:t,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Em=0,ks=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=ls(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(uc(s[a].image)):r.push(uc(s[a]))}else r=uc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function uc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?go.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}var Tm=0,dc=new q,on=class n extends Fn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=jn,s=jn,r=Qt,a=xi,o=Vn,l=cn,c=n.DEFAULT_ANISOTROPY,d=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=ls(),this.name="",this.source=new ks(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(dc).x}get height(){return this.source.getSize(dc).y}get depth(){return this.source.getSize(dc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Xe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ah)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fo:e.x=e.x-Math.floor(e.x);break;case jn:e.x=e.x<0?0:1;break;case po:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fo:e.y=e.y-Math.floor(e.y);break;case jn:e.y=e.y<0?0:1;break;case po:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=ah;on.DEFAULT_ANISOTROPY=1;var Ih=class Ih{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],d=l[4],f=l[8],p=l[1],m=l[5],_=l[9],b=l[2],x=l[6],g=l[10];if(Math.abs(d-p)<.01&&Math.abs(f-b)<.01&&Math.abs(_-x)<.01){if(Math.abs(d+p)<.1&&Math.abs(f+b)<.1&&Math.abs(_+x)<.1&&Math.abs(c+m+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,E=(m+1)/2,P=(g+1)/2,R=(d+p)/4,y=(f+b)/4,S=(_+x)/4;return T>E&&T>P?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=R/i,r=y/i):E>P?E<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),i=R/s,r=S/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=y/r,s=S/r),this.set(i,s,r,t),this}let M=Math.sqrt((x-_)*(x-_)+(f-b)*(f-b)+(p-d)*(p-d));return Math.abs(M)<.001&&(M=1),this.x=(x-_)/M,this.y=(f-b)/M,this.z=(p-d)/M,this.w=Math.acos((c+m+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ih.prototype.isVector4=!0;var At=Ih,xo=class extends Fn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new on({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ks(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends xo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ir=class extends on{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var _o=class extends on{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Xo=class Xo{constructor(e,t,i,s,r,a,o,l,c,d,f,p,m,_,b,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,d,f,p,m,_,b,x)}set(e,t,i,s,r,a,o,l,c,d,f,p,m,_,b,x){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=d,g[10]=f,g[14]=p,g[3]=m,g[7]=_,g[11]=b,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xo().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Ms.setFromMatrixColumn(e,0).length(),r=1/Ms.setFromMatrixColumn(e,1).length(),a=1/Ms.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let p=a*d,m=a*f,_=o*d,b=o*f;t[0]=l*d,t[4]=-l*f,t[8]=c,t[1]=m+_*c,t[5]=p-b*c,t[9]=-o*l,t[2]=b-p*c,t[6]=_+m*c,t[10]=a*l}else if(e.order==="YXZ"){let p=l*d,m=l*f,_=c*d,b=c*f;t[0]=p+b*o,t[4]=_*o-m,t[8]=a*c,t[1]=a*f,t[5]=a*d,t[9]=-o,t[2]=m*o-_,t[6]=b+p*o,t[10]=a*l}else if(e.order==="ZXY"){let p=l*d,m=l*f,_=c*d,b=c*f;t[0]=p-b*o,t[4]=-a*f,t[8]=_+m*o,t[1]=m+_*o,t[5]=a*d,t[9]=b-p*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let p=a*d,m=a*f,_=o*d,b=o*f;t[0]=l*d,t[4]=_*c-m,t[8]=p*c+b,t[1]=l*f,t[5]=b*c+p,t[9]=m*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let p=a*l,m=a*c,_=o*l,b=o*c;t[0]=l*d,t[4]=b-p*f,t[8]=_*f+m,t[1]=f,t[5]=a*d,t[9]=-o*d,t[2]=-c*d,t[6]=m*f+_,t[10]=p-b*f}else if(e.order==="XZY"){let p=a*l,m=a*c,_=o*l,b=o*c;t[0]=l*d,t[4]=-f,t[8]=c*d,t[1]=p*f+b,t[5]=a*d,t[9]=m*f-_,t[2]=_*f-m,t[6]=o*d,t[10]=b*f+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Am,e,wm)}lookAt(e,t,i){let s=this.elements;return pn.subVectors(e,t),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),Ei.crossVectors(i,pn),Ei.lengthSq()===0&&(Math.abs(i.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),Ei.crossVectors(i,pn)),Ei.normalize(),Pa.crossVectors(pn,Ei),s[0]=Ei.x,s[4]=Pa.x,s[8]=pn.x,s[1]=Ei.y,s[5]=Pa.y,s[9]=pn.y,s[2]=Ei.z,s[6]=Pa.z,s[10]=pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],d=i[1],f=i[5],p=i[9],m=i[13],_=i[2],b=i[6],x=i[10],g=i[14],M=i[3],T=i[7],E=i[11],P=i[15],R=s[0],y=s[4],S=s[8],F=s[12],D=s[1],z=s[5],Y=s[9],N=s[13],L=s[2],j=s[6],J=s[10],Z=s[14],ae=s[3],X=s[7],ee=s[11],le=s[15];return r[0]=a*R+o*D+l*L+c*ae,r[4]=a*y+o*z+l*j+c*X,r[8]=a*S+o*Y+l*J+c*ee,r[12]=a*F+o*N+l*Z+c*le,r[1]=d*R+f*D+p*L+m*ae,r[5]=d*y+f*z+p*j+m*X,r[9]=d*S+f*Y+p*J+m*ee,r[13]=d*F+f*N+p*Z+m*le,r[2]=_*R+b*D+x*L+g*ae,r[6]=_*y+b*z+x*j+g*X,r[10]=_*S+b*Y+x*J+g*ee,r[14]=_*F+b*N+x*Z+g*le,r[3]=M*R+T*D+E*L+P*ae,r[7]=M*y+T*z+E*j+P*X,r[11]=M*S+T*Y+E*J+P*ee,r[15]=M*F+T*N+E*Z+P*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],f=e[6],p=e[10],m=e[14],_=e[3],b=e[7],x=e[11],g=e[15],M=l*m-c*p,T=o*m-c*f,E=o*p-l*f,P=a*m-c*d,R=a*p-l*d,y=a*f-o*d;return t*(b*M-x*T+g*E)-i*(_*M-x*P+g*R)+s*(_*T-b*P+g*y)-r*(_*E-b*R+x*y)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],d=e[10];return t*(a*d-o*c)-i*(r*d-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],f=e[9],p=e[10],m=e[11],_=e[12],b=e[13],x=e[14],g=e[15],M=t*o-i*a,T=t*l-s*a,E=t*c-r*a,P=i*l-s*o,R=i*c-r*o,y=s*c-r*l,S=d*b-f*_,F=d*x-p*_,D=d*g-m*_,z=f*x-p*b,Y=f*g-m*b,N=p*g-m*x,L=M*N-T*Y+E*z+P*D-R*F+y*S;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let j=1/L;return e[0]=(o*N-l*Y+c*z)*j,e[1]=(s*Y-i*N-r*z)*j,e[2]=(b*y-x*R+g*P)*j,e[3]=(p*R-f*y-m*P)*j,e[4]=(l*D-a*N-c*F)*j,e[5]=(t*N-s*D+r*F)*j,e[6]=(x*E-_*y-g*T)*j,e[7]=(d*y-p*E+m*T)*j,e[8]=(a*Y-o*D+c*S)*j,e[9]=(i*D-t*Y-r*S)*j,e[10]=(_*R-b*E+g*M)*j,e[11]=(f*E-d*R-m*M)*j,e[12]=(o*F-a*z-l*S)*j,e[13]=(t*z-i*F+s*S)*j,e[14]=(b*T-_*P-x*M)*j,e[15]=(d*P-f*T+p*M)*j,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,d=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+i,d*l-s*a,0,c*l-s*o,d*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,d=a+a,f=o+o,p=r*c,m=r*d,_=r*f,b=a*d,x=a*f,g=o*f,M=l*c,T=l*d,E=l*f,P=i.x,R=i.y,y=i.z;return s[0]=(1-(b+g))*P,s[1]=(m+E)*P,s[2]=(_-T)*P,s[3]=0,s[4]=(m-E)*R,s[5]=(1-(p+g))*R,s[6]=(x+M)*R,s[7]=0,s[8]=(_+T)*y,s[9]=(x-M)*y,s[10]=(1-(p+b))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Ms.set(s[0],s[1],s[2]).length(),o=Ms.set(s[4],s[5],s[6]).length(),l=Ms.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Nn.copy(this);let c=1/a,d=1/o,f=1/l;return Nn.elements[0]*=c,Nn.elements[1]*=c,Nn.elements[2]*=c,Nn.elements[4]*=d,Nn.elements[5]*=d,Nn.elements[6]*=d,Nn.elements[8]*=f,Nn.elements[9]*=f,Nn.elements[10]*=f,t.setFromRotationMatrix(Nn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Rn,l=!1){let c=this.elements,d=2*r/(t-e),f=2*r/(i-s),p=(t+e)/(t-e),m=(i+s)/(i-s),_,b;if(l)_=r/(a-r),b=a*r/(a-r);else if(o===Rn)_=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===Us)_=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Rn,l=!1){let c=this.elements,d=2/(t-e),f=2/(i-s),p=-(t+e)/(t-e),m=-(i+s)/(i-s),_,b;if(l)_=1/(a-r),b=a/(a-r);else if(o===Rn)_=-2/(a-r),b=-(a+r)/(a-r);else if(o===Us)_=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=f,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=_,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Xo.prototype.isMatrix4=!0;var bt=Xo,Ms=new q,Nn=new bt,Am=new q(0,0,0),wm=new q(1,1,1),Ei=new q,Pa=new q,pn=new q,zu=new bt,Gu=new _n,pi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],d=s[9],f=s[2],p=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-rt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,m),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return zu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gu.setFromEuler(this),this.setFromQuaternion(Gu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pi.DEFAULT_ORDER="XYZ";var zs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Rm=0,Vu=new q,bs=new _n,ri=new bt,Ia=new q,xr=new q,Cm=new q,Pm=new _n,Hu=new q(1,0,0),$u=new q(0,1,0),Wu=new q(0,0,1),Xu={type:"added"},Im={type:"removed"},Ss={type:"childadded",child:null},fc={type:"childremoved",child:null},Ht=class n extends Fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new q,t=new pi,i=new _n,s=new q(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new bt},normalMatrix:{value:new Je}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return bs.setFromAxisAngle(e,t),this.quaternion.multiply(bs),this}rotateOnWorldAxis(e,t){return bs.setFromAxisAngle(e,t),this.quaternion.premultiply(bs),this}rotateX(e){return this.rotateOnAxis(Hu,e)}rotateY(e){return this.rotateOnAxis($u,e)}rotateZ(e){return this.rotateOnAxis(Wu,e)}translateOnAxis(e,t){return Vu.copy(e).applyQuaternion(this.quaternion),this.position.add(Vu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hu,e)}translateY(e){return this.translateOnAxis($u,e)}translateZ(e){return this.translateOnAxis(Wu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ia.copy(e):Ia.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(xr,Ia,this.up):ri.lookAt(Ia,xr,this.up),this.quaternion.setFromRotationMatrix(ri),s&&(ri.extractRotation(s.matrixWorld),bs.setFromRotationMatrix(ri),this.quaternion.premultiply(bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xu),Ss.child=e,this.dispatchEvent(Ss),Ss.child=null):je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Im),fc.child=e,this.dispatchEvent(fc),fc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xu),Ss.child=e,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,e,Cm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,Pm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),f=a(e.shapes),p=a(e.skeletons),m=a(e.animations),_=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),f.length>0&&(i.shapes=f),p.length>0&&(i.skeletons=p),m.length>0&&(i.animations=m),_.length>0&&(i.nodes=_)}return i.object=s,i;function a(o){let l=[];for(let c in o){let d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ht.DEFAULT_UP=new q(0,1,0);Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ui=class extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lm={type:"move"},Gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ui,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ui,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ui,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let b of e.hand.values()){let x=t.getJointPose(b,i),g=this._getHandJoint(c,b);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}let d=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=d.position.distanceTo(f.position),m=.02,_=.005;c.inputState.pinching&&p>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Lm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ui;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},nf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},La={h:0,s:0,l:0};function pc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var at=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=i,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ut.workingColorSpace){if(e=yh(e,1),t=rt(t,0,1),i=rt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=pc(a,r,e+1/3),this.g=pc(a,r,e),this.b=pc(a,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=gn){function i(r){r!==void 0&&parseFloat(r)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gn){let i=nf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=di(e.r),this.g=di(e.g),this.b=di(e.b),this}copyLinearToSRGB(e){return this.r=Ns(e.r),this.g=Ns(e.g),this.b=Ns(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gn){return ut.workingToColorSpace(jt.copy(this),e),Math.round(rt(jt.r*255,0,255))*65536+Math.round(rt(jt.g*255,0,255))*256+Math.round(rt(jt.b*255,0,255))}getHexString(e=gn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(jt.copy(this),t);let i=jt.r,s=jt.g,r=jt.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,d=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=d<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=gn){ut.workingToColorSpace(jt.copy(this),e);let t=jt.r,i=jt.g,s=jt.b;return e!==gn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ti),this.setHSL(Ti.h+e,Ti.s+t,Ti.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ti),e.getHSL(La);let i=Er(Ti.h,La.h,t),s=Er(Ti.s,La.s,t),r=Er(Ti.l,La.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jt=new at;at.NAMES=nf;var Lr=class extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},On=new q,ai=new q,mc=new q,oi=new q,Es=new q,Ts=new q,qu=new q,gc=new q,xc=new q,_c=new q,yc=new At,vc=new At,Mc=new At,hi=class n{constructor(e=new q,t=new q,i=new q){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),On.subVectors(e,t),s.cross(On);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){On.subVectors(s,t),ai.subVectors(i,t),mc.subVectors(e,t);let a=On.dot(On),o=On.dot(ai),l=On.dot(mc),c=ai.dot(ai),d=ai.dot(mc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let p=1/f,m=(c*l-o*d)*p,_=(a*d-o*l)*p;return r.set(1-m-_,_,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,oi.x),l.addScaledVector(a,oi.y),l.addScaledVector(o,oi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return yc.setScalar(0),vc.setScalar(0),Mc.setScalar(0),yc.fromBufferAttribute(e,t),vc.fromBufferAttribute(e,i),Mc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(yc,r.x),a.addScaledVector(vc,r.y),a.addScaledVector(Mc,r.z),a}static isFrontFacing(e,t,i,s){return On.subVectors(i,t),ai.subVectors(e,t),On.cross(ai).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return On.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),On.cross(ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Es.subVectors(s,i),Ts.subVectors(r,i),gc.subVectors(e,i);let l=Es.dot(gc),c=Ts.dot(gc);if(l<=0&&c<=0)return t.copy(i);xc.subVectors(e,s);let d=Es.dot(xc),f=Ts.dot(xc);if(d>=0&&f<=d)return t.copy(s);let p=l*f-d*c;if(p<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),t.copy(i).addScaledVector(Es,a);_c.subVectors(e,r);let m=Es.dot(_c),_=Ts.dot(_c);if(_>=0&&m<=_)return t.copy(r);let b=m*c-l*_;if(b<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(i).addScaledVector(Ts,o);let x=d*_-m*f;if(x<=0&&f-d>=0&&m-_>=0)return qu.subVectors(r,s),o=(f-d)/(f-d+(m-_)),t.copy(s).addScaledVector(qu,o);let g=1/(x+b+p);return a=b*g,o=p*g,t.copy(i).addScaledVector(Es,a).addScaledVector(Ts,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Bn=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Un):Un.fromBufferAttribute(r,a),Un.applyMatrix4(e.matrixWorld),this.expandByPoint(Un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Da.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Da.copy(i.boundingBox)),Da.applyMatrix4(e.matrixWorld),this.union(Da)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Un),Un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_r),Na.subVectors(this.max,_r),As.subVectors(e.a,_r),ws.subVectors(e.b,_r),Rs.subVectors(e.c,_r),Ai.subVectors(ws,As),wi.subVectors(Rs,ws),Yi.subVectors(As,Rs);let t=[0,-Ai.z,Ai.y,0,-wi.z,wi.y,0,-Yi.z,Yi.y,Ai.z,0,-Ai.x,wi.z,0,-wi.x,Yi.z,0,-Yi.x,-Ai.y,Ai.x,0,-wi.y,wi.x,0,-Yi.y,Yi.x,0];return!bc(t,As,ws,Rs,Na)||(t=[1,0,0,0,1,0,0,0,1],!bc(t,As,ws,Rs,Na))?!1:(Oa.crossVectors(Ai,wi),t=[Oa.x,Oa.y,Oa.z],bc(t,As,ws,Rs,Na))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},li=[new q,new q,new q,new q,new q,new q,new q,new q],Un=new q,Da=new Bn,As=new q,ws=new q,Rs=new q,Ai=new q,wi=new q,Yi=new q,_r=new q,Na=new q,Oa=new q,Zi=new q;function bc(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Zi.fromArray(n,r);let o=s.x*Math.abs(Zi.x)+s.y*Math.abs(Zi.y)+s.z*Math.abs(Zi.z),l=e.dot(Zi),c=t.dot(Zi),d=i.dot(Zi);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var Nt=new q,Ua=new be,Dm=0,Cn=class extends Fn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Yd,this.updateRanges=[],this.gpuType=zn,this.version=0,this._normalizationScale=e!==void 0?Mh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ua.fromBufferAttribute(this,t),Ua.applyMatrix3(e),this.setXY(t,Ua.x,Ua.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ef(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):tf(e,this.array)}};var Dr=class extends Cn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Nr=class extends Cn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ot=class extends Cn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Nm=new Bn,yr=new q,Sc=new q,es=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Nm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yr.subVectors(e,this.center);let t=yr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(yr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yr.copy(e.center).add(Sc)),this.expandByPoint(yr.copy(e.center).sub(Sc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Om=0,wn=new bt,Ec=new Ht,Cs=new q,mn=new Bn,vr=new Bn,zt=new q,ln=class n extends Fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(am(e)?Nr:Dr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Je().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,i){return wn.makeTranslation(e,t,i),this.applyMatrix4(wn),this}scale(e,t,i){return wn.makeScale(e,t,i),this.applyMatrix4(wn),this}lookAt(e){return Ec.lookAt(e),Ec.updateMatrix(),this.applyMatrix4(Ec.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cs).negate(),this.translate(Cs.x,Cs.y,Cs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ot(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(zt.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(zt),zt.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(zt)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new es);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){let i=this.boundingSphere.center;if(mn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];vr.setFromBufferAttribute(o),this.morphTargetsRelative?(zt.addVectors(mn.min,vr.min),mn.expandByPoint(zt),zt.addVectors(mn.max,vr.max),mn.expandByPoint(zt)):(mn.expandByPoint(vr.min),mn.expandByPoint(vr.max))}mn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)zt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(zt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)zt.fromBufferAttribute(o,c),l&&(Cs.fromBufferAttribute(e,c),zt.add(Cs)),s=Math.max(s,i.distanceToSquared(zt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Cn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let F=0;F<i.count;F++)o[F]=new q,l[F]=new q;let d=new q,f=new q,p=new q,m=new be,_=new be,b=new be,x=new q,g=new q;function M(F,D,z){c[F]=c[D]=c[z]=1,d.fromBufferAttribute(i,F),f.fromBufferAttribute(i,D),p.fromBufferAttribute(i,z),m.fromBufferAttribute(r,F),_.fromBufferAttribute(r,D),b.fromBufferAttribute(r,z),f.sub(d),p.sub(d),_.sub(m),b.sub(m);let Y=1/(_.x*b.y-b.x*_.y);isFinite(Y)&&(x.copy(f).multiplyScalar(b.y).addScaledVector(p,-_.y).multiplyScalar(Y),g.copy(p).multiplyScalar(_.x).addScaledVector(f,-b.x).multiplyScalar(Y),o[F].add(x),o[D].add(x),o[z].add(x),l[F].add(g),l[D].add(g),l[z].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let F=0,D=T.length;F<D;++F){let z=T[F],Y=z.start,N=z.count;for(let L=Y,j=Y+N;L<j;L+=3)M(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let E=new q,P=new q,R=new q,y=new q;function S(F){R.fromBufferAttribute(s,F),y.copy(R);let D=o[F];E.copy(D),E.sub(R.multiplyScalar(R.dot(D))).normalize(),P.crossVectors(y,D);let Y=P.dot(l[F])<0?-1:1;a.setXYZW(F,E.x,E.y,E.z,Y)}for(let F=0,D=i.count;F<D;++F)c[F]&&S(F);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Cn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,m=i.count;p<m;p++)i.setXYZ(p,0,0,0);let s=new q,r=new q,a=new q,o=new q,l=new q,c=new q,d=new q,f=new q;if(e)for(let p=0,m=e.count;p<m;p+=3){let _=e.getX(p+0),b=e.getX(p+1),x=e.getX(p+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,x),d.subVectors(a,r),f.subVectors(s,r),d.cross(f),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,x),o.add(d),l.add(d),c.add(d),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(b,l.x,l.y,l.z),i.setXYZ(x,c.x,c.y,c.z)}else for(let p=0,m=t.count;p<m;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),d.subVectors(a,r),f.subVectors(s,r),d.cross(f),i.setXYZ(p+0,d.x,d.y,d.z),i.setXYZ(p+1,d.x,d.y,d.z),i.setXYZ(p+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)zt.fromBufferAttribute(e,t),zt.normalize(),e.setXYZ(t,zt.x,zt.y,zt.z)}toNonIndexed(){function e(o,l){let c=o.array,d=o.itemSize,f=o.normalized,p=new c.constructor(l.length*d),m=0,_=0;for(let b=0,x=l.length;b<x;b++){o.isInterleavedBufferAttribute?m=l[b]*o.data.stride+o.offset:m=l[b]*d;for(let g=0;g<d;g++)p[_++]=c[m++]}return new Cn(p,d,f)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let d=0,f=c.length;d<f;d++){let p=c[d],m=e(p,i);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let f=0,p=c.length;f<p;f++){let m=c[f];d.push(m.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(t))}let r=e.morphAttributes;for(let c in r){let d=[],f=r[c];for(let p=0,m=f.length;p<m;p++)d.push(f[p].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,d=a.length;c<d;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Tc=new q,Um=new q,Fm=new Je,xn=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Tc.subVectors(i,t).cross(Um.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Tc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Fm.getNormalMatrix(e),s=this.coplanarPoint(Tc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Bm=0,mi=class extends Fn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=ls(),this.name="",this.type="Material",this.blending=Zs,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zc,this.blendDst=Jc,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new at(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=so,this.stencilZFail=so,this.stencilZPass=so,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new at().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new xn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new be().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ci=new q,Ac=new q,Fa=new q,Ba=new q,Ci=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ci.copy(this.origin).addScaledVector(this.direction,t),ci.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ac.copy(e).add(t).multiplyScalar(.5),Fa.copy(t).sub(e).normalize(),Ba.copy(this.origin).sub(Ac);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Fa),o=Ba.dot(this.direction),l=-Ba.dot(Fa),c=Ba.lengthSq(),d=Math.abs(1-a*a),f,p,m,_;if(d>0)if(f=a*l-o,p=a*o-l,_=r*d,f>=0)if(p>=-_)if(p<=_){let b=1/d;f*=b,p*=b,m=f*(f+a*p+2*o)+p*(a*f+p+2*l)+c}else p=r,f=Math.max(0,-(a*p+o)),m=-f*f+p*(p+2*l)+c;else p=-r,f=Math.max(0,-(a*p+o)),m=-f*f+p*(p+2*l)+c;else p<=-_?(f=Math.max(0,-(-a*r+o)),p=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+p*(p+2*l)+c):p<=_?(f=0,p=Math.min(Math.max(-r,-l),r),m=p*(p+2*l)+c):(f=Math.max(0,-(a*r+o)),p=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+p*(p+2*l)+c);else p=a>0?-r:r,f=Math.max(0,-(a*p+o)),m=-f*f+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ac).addScaledVector(Fa,p),m}intersectSphere(e,t){if(e.radius<0)return null;ci.subVectors(e.center,this.origin);let i=ci.dot(this.direction),s=ci.dot(ci)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(i=(e.min.x-p.x)*c,s=(e.max.x-p.x)*c):(i=(e.max.x-p.x)*c,s=(e.min.x-p.x)*c),d>=0?(r=(e.min.y-p.y)*d,a=(e.max.y-p.y)*d):(r=(e.max.y-p.y)*d,a=(e.min.y-p.y)*d),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-p.z)*f,l=(e.max.z-p.z)*f):(o=(e.max.z-p.z)*f,l=(e.min.z-p.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ci)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,f=e.x-a.x,p=e.y-a.y,m=e.z-a.z,_=t.x-a.x,b=t.y-a.y,x=t.z-a.z,g=i.x-a.x,M=i.y-a.y,T=i.z-a.z,E=Math.abs(l),P=Math.abs(c),R=Math.abs(d),y,S,F,D,z,Y,N,L,j,J,Z,ae;if(E>=P&&E>=R?(F=l,Y=f,j=_,ae=g,l>=0?(y=c,S=d,D=p,z=m,N=b,L=x,J=M,Z=T):(y=d,S=c,D=m,z=p,N=x,L=b,J=T,Z=M)):P>=R?(F=c,Y=p,j=b,ae=M,c>=0?(y=d,S=l,D=m,z=f,N=x,L=_,J=T,Z=g):(y=l,S=d,D=f,z=m,N=_,L=x,J=g,Z=T)):(F=d,Y=m,j=x,ae=T,d>=0?(y=l,S=c,D=f,z=p,N=_,L=b,J=g,Z=M):(y=c,S=l,D=p,z=f,N=b,L=_,J=M,Z=g)),F===0)return null;let X=y/F,ee=S/F,le=1/F,Se=D-X*Y,Te=z-ee*Y,se=N-X*j,_e=L-ee*j,he=J-X*ae,ge=Z-ee*ae,Me=he*_e-ge*se,Ae=Se*ge-Te*he,Ze=se*Te-_e*Se;if(s){if(Me<0||Ae<0||Ze<0)return null}else if((Me<0||Ae<0||Ze<0)&&(Me>0||Ae>0||Ze>0))return null;let Oe=Me+Ae+Ze;if(Oe===0)return null;let Ue=le*(Me*Y+Ae*j+Ze*ae);return(Oe>0?Ue<0:Ue>0)?null:this.at(Ue/Oe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yo=class extends mi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new at(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=Kc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ju=new bt,Ji=new Ci,ka=new es,Yu=new q,za=new q,Ga=new q,Va=new q,wc=new q,Ha=new q,Zu=new q,$a=new q,Pn=class extends Ht{constructor(e=new ln,t=new yo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ha.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let d=o[l],f=r[l];d!==0&&(wc.fromBufferAttribute(f,e),a?Ha.addScaledVector(wc,d):Ha.addScaledVector(wc.sub(t),d))}t.add(Ha)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ka.copy(i.boundingSphere),ka.applyMatrix4(r),Ji.copy(e.ray).recast(e.near),!(ka.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(ka,Yu)===null||Ji.origin.distanceToSquared(Yu)>(e.far-e.near)**2))&&(ju.copy(r).invert(),Ji.copy(e.ray).applyMatrix4(ju),!(i.boundingBox!==null&&Ji.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ji)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,f=r.attributes.normal,p=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,b=p.length;_<b;_++){let x=p[_],g=a[x.materialIndex],M=Math.max(x.start,m.start),T=Math.min(o.count,Math.min(x.start+x.count,m.start+m.count));for(let E=M,P=T;E<P;E+=3){let R=o.getX(E),y=o.getX(E+1),S=o.getX(E+2);s=Wa(this,g,e,i,c,d,f,R,y,S),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let _=Math.max(0,m.start),b=Math.min(o.count,m.start+m.count);for(let x=_,g=b;x<g;x+=3){let M=o.getX(x),T=o.getX(x+1),E=o.getX(x+2);s=Wa(this,a,e,i,c,d,f,M,T,E),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,b=p.length;_<b;_++){let x=p[_],g=a[x.materialIndex],M=Math.max(x.start,m.start),T=Math.min(l.count,Math.min(x.start+x.count,m.start+m.count));for(let E=M,P=T;E<P;E+=3){let R=E,y=E+1,S=E+2;s=Wa(this,g,e,i,c,d,f,R,y,S),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let _=Math.max(0,m.start),b=Math.min(l.count,m.start+m.count);for(let x=_,g=b;x<g;x+=3){let M=x,T=x+1,E=x+2;s=Wa(this,a,e,i,c,d,f,M,T,E),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function km(n,e,t,i,s,r,a,o){let l;if(e.side===en?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Fi,o),l===null)return null;$a.copy(o),$a.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo($a);return c<t.near||c>t.far?null:{distance:c,point:$a.clone(),object:n}}function Wa(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,za),n.getVertexPosition(l,Ga),n.getVertexPosition(c,Va);let d=km(n,e,t,i,za,Ga,Va,Zu);if(d){let f=new q;hi.getBarycoord(Zu,za,Ga,Va,f),s&&(d.uv=hi.getInterpolatedAttribute(s,o,l,c,f,new be)),r&&(d.uv1=hi.getInterpolatedAttribute(r,o,l,c,f,new be)),a&&(d.normal=hi.getInterpolatedAttribute(a,o,l,c,f,new q),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new q,materialIndex:0};hi.getNormal(za,Ga,Va,p.normal),d.face=p,d.barycoord=f}return d}var vo=class extends on{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Gt,d=Gt,f,p){super(null,a,o,l,c,d,s,r,f,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ki=new es,zm=new be(.5,.5),Xa=new q,Pi=class{constructor(e=new xn,t=new xn,i=new xn,s=new xn,r=new xn,a=new xn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Rn,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],d=r[4],f=r[5],p=r[6],m=r[7],_=r[8],b=r[9],x=r[10],g=r[11],M=r[12],T=r[13],E=r[14],P=r[15];if(s[0].setComponents(c-a,m-d,g-_,P-M).normalize(),s[1].setComponents(c+a,m+d,g+_,P+M).normalize(),s[2].setComponents(c+o,m+f,g+b,P+T).normalize(),s[3].setComponents(c-o,m-f,g-b,P-T).normalize(),i)s[4].setComponents(l,p,x,E).normalize(),s[5].setComponents(c-l,m-p,g-x,P-E).normalize();else if(s[4].setComponents(c-l,m-p,g-x,P-E).normalize(),t===Rn)s[5].setComponents(c+l,m+p,g+x,P+E).normalize();else if(t===Us)s[5].setComponents(l,p,x,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(e){Ki.center.set(0,0,0);let t=zm.distanceTo(e.center);return Ki.radius=.7071067811865476+t,Ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Xa.x=s.normal.x>0?e.max.x:e.min.x,Xa.y=s.normal.y>0?e.max.y:e.min.y,Xa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Xa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ju=new bt,Mo=class n{constructor(){this.coordinateSystem=Rn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Ju.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Pi),i[s].setFromProjectionMatrix(Ju,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Pi),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var ts=class extends mi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new at(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},bo=new q,So=new q,Ku=new bt,Mr=new Ci,qa=new es,Rc=new q,Qu=new q,Eo=class extends Ht{constructor(e=new ln,t=new ts){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)bo.fromBufferAttribute(t,s-1),So.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=bo.distanceTo(So);e.setAttribute("lineDistance",new Ot(i,1))}else Xe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),qa.copy(i.boundingSphere),qa.applyMatrix4(s),qa.radius+=r,e.ray.intersectsSphere(qa)===!1)return;Ku.copy(s).invert(),Mr.copy(e.ray).applyMatrix4(Ku);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,d=i.index,p=i.attributes.position;if(d!==null){let m=Math.max(0,a.start),_=Math.min(d.count,a.start+a.count);for(let b=m,x=_-1;b<x;b+=c){let g=d.getX(b),M=d.getX(b+1),T=ja(this,e,Mr,l,g,M,b);T&&t.push(T)}if(this.isLineLoop){let b=d.getX(_-1),x=d.getX(m),g=ja(this,e,Mr,l,b,x,_-1);g&&t.push(g)}}else{let m=Math.max(0,a.start),_=Math.min(p.count,a.start+a.count);for(let b=m,x=_-1;b<x;b+=c){let g=ja(this,e,Mr,l,b,b+1,b);g&&t.push(g)}if(this.isLineLoop){let b=ja(this,e,Mr,l,_-1,m,_-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ja(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(bo.fromBufferAttribute(o,s),So.fromBufferAttribute(o,r),t.distanceSqToSegment(bo,So,Rc,Qu)>i)return;Rc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Rc);if(!(c<e.near||c>e.far))return{distance:c,point:Qu.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var ed=new q,td=new q,Vs=class extends Eo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)ed.fromBufferAttribute(t,s),td.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+ed.distanceTo(td);e.setAttribute("lineDistance",new Ot(i,1))}else Xe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Or=class extends on{constructor(e=[],t=as,i,s,r,a,o,l,c,d){super(e,t,i,s,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var gi=class extends on{constructor(e,t,i=kn,s,r,a,o=Gt,l=Gt,c,d=fi,f=1){if(d!==fi&&d!==_i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:f};super(p,s,r,a,o,l,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ks(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ur=class extends gi{constructor(e,t=kn,i=as,s,r,a=Gt,o=Gt,l,c=fi){let d={width:e,height:e,depth:1},f=[d,d,d,d,d,d];super(e,e,t,i,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Fr=class extends on{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Yn=class n extends ln{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],d=[],f=[],p=0,m=0;_("z","y","x",-1,-1,i,t,e,a,r,0),_("z","y","x",1,-1,i,t,-e,a,r,1),_("x","z","y",1,1,e,i,t,s,a,2),_("x","z","y",1,-1,e,i,-t,s,a,3),_("x","y","z",1,-1,e,t,i,s,r,4),_("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ot(c,3)),this.setAttribute("normal",new Ot(d,3)),this.setAttribute("uv",new Ot(f,2));function _(b,x,g,M,T,E,P,R,y,S,F){let D=E/y,z=P/S,Y=E/2,N=P/2,L=R/2,j=y+1,J=S+1,Z=0,ae=0,X=new q;for(let ee=0;ee<J;ee++){let le=ee*z-N;for(let Se=0;Se<j;Se++){let Te=Se*D-Y;X[b]=Te*M,X[x]=le*T,X[g]=L,c.push(X.x,X.y,X.z),X[b]=0,X[x]=0,X[g]=R>0?1:-1,d.push(X.x,X.y,X.z),f.push(Se/y),f.push(1-ee/S),Z+=1}}for(let ee=0;ee<S;ee++)for(let le=0;le<y;le++){let Se=p+le+j*ee,Te=p+le+j*(ee+1),se=p+(le+1)+j*(ee+1),_e=p+(le+1)+j*ee;l.push(Se,Te,_e),l.push(Te,se,_e),ae+=6}o.addGroup(m,ae,F),m+=ae,p+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ya=new q,Za=new q,Cc=new q,Ja=new hi,Br=class extends ln{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Ds*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],d=["a","b","c"],f=new Array(3),p=new Map,m=[];for(let _=0;_<l;_+=3){a?(c[0]=a.getX(_),c[1]=a.getX(_+1),c[2]=a.getX(_+2)):(c[0]=_,c[1]=_+1,c[2]=_+2);let{a:b,b:x,c:g}=Ja;if(b.fromBufferAttribute(o,c[0]),x.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),Ja.getNormal(Cc),f[0]=`${Math.round(b.x*s)},${Math.round(b.y*s)},${Math.round(b.z*s)}`,f[1]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,f[2]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let M=0;M<3;M++){let T=(M+1)%3,E=f[M],P=f[T],R=Ja[d[M]],y=Ja[d[T]],S=`${E}_${P}`,F=`${P}_${E}`,D=p.get(F);D?(Cc.dot(D.normal)<=r&&(m.push(R.x,R.y,R.z),m.push(y.x,y.y,y.z)),p.set(F,null)):p.has(S)||p.set(S,{index0:c[M],index1:c[T],normal:Cc.clone()})}}for(let _ of p.values())if(_){let{index0:b,index1:x}=_;Ya.fromBufferAttribute(o,b),Za.fromBufferAttribute(o,x),m.push(Ya.x,Ya.y,Ya.z),m.push(Za.x,Za.y,Za.z)}this.setAttribute("position",new Ot(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let d=i[s],p=i[s+1]-d,m=(a-d)/p;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new be:new q);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new q,s=[],r=[],a=[],o=new q,l=new bt;for(let m=0;m<=e;m++){let _=m/e;s[m]=this.getTangentAt(_,new q)}r[0]=new q,a[0]=new q;let c=Number.MAX_VALUE,d=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);d<=c&&(c=d,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),p<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(rt(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,_))}a[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(rt(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(m=-m);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],m*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Hs=class extends vn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new be){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let d=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=l-this.aX,m=c-this.aY;l=p*d-m*f+this.aX,c=p*f+m*d+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},To=class extends Hs{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Sh(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,d,f){let p=(a-r)/c-(o-r)/(c+d)+(o-a)/d,m=(o-a)/d-(l-a)/(d+f)+(l-o)/f;p*=d,m*=d,s(a,o,p,m)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var nd=new q,id=new q,Pc=new Sh,Ic=new Sh,Lc=new Sh,Ao=class extends vn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new q){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,d;this.closed||o>0?c=s[(o-1)%r]:(id.subVectors(s[0],s[1]).add(s[0]),c=id);let f=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?d=s[(o+2)%r]:(nd.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=nd),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(f),m),b=Math.pow(f.distanceToSquared(p),m),x=Math.pow(p.distanceToSquared(d),m);b<1e-4&&(b=1),_<1e-4&&(_=b),x<1e-4&&(x=b),Pc.initNonuniformCatmullRom(c.x,f.x,p.x,d.x,_,b,x),Ic.initNonuniformCatmullRom(c.y,f.y,p.y,d.y,_,b,x),Lc.initNonuniformCatmullRom(c.z,f.z,p.z,d.z,_,b,x)}else this.curveType==="catmullrom"&&(Pc.initCatmullRom(c.x,f.x,p.x,d.x,this.tension),Ic.initCatmullRom(c.y,f.y,p.y,d.y,this.tension),Lc.initCatmullRom(c.z,f.z,p.z,d.z,this.tension));return i.set(Pc.calc(l),Ic.calc(l),Lc.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new q().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function sd(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function Gm(n,e){let t=1-n;return t*t*e}function Vm(n,e){return 2*(1-n)*n*e}function Hm(n,e){return n*n*e}function Tr(n,e,t,i){return Gm(n,e)+Vm(n,t)+Hm(n,i)}function $m(n,e){let t=1-n;return t*t*t*e}function Wm(n,e){let t=1-n;return 3*t*t*n*e}function Xm(n,e){return 3*(1-n)*n*n*e}function qm(n,e){return n*n*n*e}function Ar(n,e,t,i,s){return $m(n,e)+Wm(n,t)+Xm(n,i)+qm(n,s)}var kr=class extends vn{constructor(e=new be,t=new be,i=new be,s=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new be){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ar(e,s.x,r.x,a.x,o.x),Ar(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wo=class extends vn{constructor(e=new q,t=new q,i=new q,s=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new q){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ar(e,s.x,r.x,a.x,o.x),Ar(e,s.y,r.y,a.y,o.y),Ar(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},zr=class extends vn{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ro=class extends vn{constructor(e=new q,t=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new q){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gr=class extends vn{constructor(e=new be,t=new be,i=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new be){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Tr(e,s.x,r.x,a.x),Tr(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Co=class extends vn{constructor(e=new q,t=new q,i=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new q){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Tr(e,s.x,r.x,a.x),Tr(e,s.y,r.y,a.y),Tr(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vr=class extends vn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],d=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(sd(o,l.x,c.x,d.x,f.x),sd(o,l.y,c.y,d.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new be().fromArray(s))}return this}},Bc=Object.freeze({__proto__:null,ArcCurve:To,CatmullRomCurve3:Ao,CubicBezierCurve:kr,CubicBezierCurve3:wo,EllipseCurve:Hs,LineCurve:zr,LineCurve3:Ro,QuadraticBezierCurve:Gr,QuadraticBezierCurve3:Co,SplineCurve:Vr}),Po=class extends vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let d=l[c];i&&i.equals(d)||(t.push(d),i=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Bc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ii=class extends Po{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new zr(this.currentPoint.clone(),new be(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Gr(this.currentPoint.clone(),new be(e,t),new be(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new kr(this.currentPoint.clone(),new be(e,t),new be(i,s),new be(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Vr(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+c,t+d,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new Hs(e,t,i,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ns=class extends Ii{constructor(e){super(e),this.uuid=ls(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Ii().fromJSON(s))}return this}};function jm(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=sf(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Qm(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let d=o,f=l;for(let p=t;p<s;p+=t){let m=n[p],_=n[p+1];m<o&&(o=m),_<l&&(l=_),m>d&&(d=m),_>f&&(f=_)}c=Math.max(d-o,f-l),c=c!==0?32767/c:0}return Hr(r,a,t,o,l,c,0),a}function sf(n,e,t,i,s){let r;if(s===hg(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=rd(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=rd(a/i|0,n[a],n[a+1],r);return r&&$s(r,r.next)&&(Wr(r),r=r.next),r}function is(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&($s(t,t.next)||Ct(t.prev,t,t.next)===0)){if(Wr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Hr(n,e,t,i,s,r,a){if(!n)return;!a&&r&&sg(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Zm(n,i,s,r):Ym(n)){e.push(l.i,n.i,c.i),Wr(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Jm(is(n),e),Hr(n,e,t,i,s,r,2)):a===2&&Km(n,e,t,i,s,r):Hr(is(n),e,t,i,s,r,1);break}}}function Ym(n){let e=n.prev,t=n,i=n.next;if(Ct(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,d=Math.min(s,r,a),f=Math.min(o,l,c),p=Math.max(s,r,a),m=Math.max(o,l,c),_=i.next;for(;_!==e;){if(_.x>=d&&_.x<=p&&_.y>=f&&_.y<=m&&br(s,o,r,l,a,c,_.x,_.y)&&Ct(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Zm(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Ct(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,d=s.y,f=r.y,p=a.y,m=Math.min(o,l,c),_=Math.min(d,f,p),b=Math.max(o,l,c),x=Math.max(d,f,p),g=kc(m,_,e,t,i),M=kc(b,x,e,t,i),T=n.prevZ,E=n.nextZ;for(;T&&T.z>=g&&E&&E.z<=M;){if(T.x>=m&&T.x<=b&&T.y>=_&&T.y<=x&&T!==s&&T!==a&&br(o,d,l,f,c,p,T.x,T.y)&&Ct(T.prev,T,T.next)>=0||(T=T.prevZ,E.x>=m&&E.x<=b&&E.y>=_&&E.y<=x&&E!==s&&E!==a&&br(o,d,l,f,c,p,E.x,E.y)&&Ct(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;T&&T.z>=g;){if(T.x>=m&&T.x<=b&&T.y>=_&&T.y<=x&&T!==s&&T!==a&&br(o,d,l,f,c,p,T.x,T.y)&&Ct(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;E&&E.z<=M;){if(E.x>=m&&E.x<=b&&E.y>=_&&E.y<=x&&E!==s&&E!==a&&br(o,d,l,f,c,p,E.x,E.y)&&Ct(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function Jm(n,e){let t=n;do{let i=t.prev,s=t.next.next;!$s(i,s)&&af(i,t,t.next,s)&&$r(i,s)&&$r(s,i)&&(e.push(i.i,t.i,s.i),Wr(t),Wr(t.next),t=n=s),t=t.next}while(t!==n);return is(t)}function Km(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&og(a,o)){let l=of(a,o);a=is(a,a.next),l=is(l,l.next),Hr(a,e,t,i,s,r,0),Hr(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Qm(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=sf(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(ag(c))}s.sort(eg);for(let r=0;r<s.length;r++)t=tg(s[r],t);return t}function eg(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function tg(n,e){let t=ng(n,e);if(!t)return e;let i=of(t,n);return is(i,i.next),is(t,t.next)}function ng(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if($s(n,t))return t;do{if($s(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,d=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&rf(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let f=Math.abs(s-t.y)/(i-t.x);$r(t,n)&&(f<d||f===d&&(t.x>a.x||t.x===a.x&&ig(a,t)))&&(a=t,d=f)}t=t.next}while(t!==o);return a}function ig(n,e){return Ct(n.prev,n,e.prev)<0&&Ct(e.next,n,n.next)<0}function sg(n,e,t,i){let s=n;do s.z===0&&(s.z=kc(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,rg(s)}function rg(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function kc(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function ag(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function rf(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function br(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&rf(n,e,t,i,s,r,a,o)}function og(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!lg(n,e)&&($r(n,e)&&$r(e,n)&&cg(n,e)&&(Ct(n.prev,n,e.prev)||Ct(n,e.prev,e))||$s(n,e)&&Ct(n.prev,n,n.next)>0&&Ct(e.prev,e,e.next)>0)}function Ct(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function $s(n,e){return n.x===e.x&&n.y===e.y}function af(n,e,t,i){let s=Qa(Ct(n,e,t)),r=Qa(Ct(n,e,i)),a=Qa(Ct(t,i,n)),o=Qa(Ct(t,i,e));return!!(s!==r&&a!==o||s===0&&Ka(n,t,e)||r===0&&Ka(n,i,e)||a===0&&Ka(t,n,i)||o===0&&Ka(t,e,i))}function Ka(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Qa(n){return n>0?1:n<0?-1:0}function lg(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&af(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function $r(n,e){return Ct(n.prev,n,n.next)<0?Ct(n,e,n.next)>=0&&Ct(n,n.prev,e)>=0:Ct(n,e,n.prev)<0||Ct(n,n.next,e)<0}function cg(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function of(n,e){let t=zc(n.i,n.x,n.y),i=zc(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function rd(n,e,t,i){let s=zc(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Wr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function zc(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function hg(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Gc=class{static triangulate(e,t,i=2){return jm(e,t,i)}},Qi=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];ad(e),od(i,e);let a=e.length;t.forEach(ad);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,od(i,t[l]);let o=Gc.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function ad(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function od(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Ws=class n extends ln{constructor(e=new ns([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Ot(s,3)),this.setAttribute("uv",new Ot(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:m-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:ug,T,E=!1,P,R,y,S;if(g){T=g.getSpacedPoints(d),E=!0,p=!1;let ne=g.isCatmullRomCurve3?g.closed:!1;P=g.computeFrenetFrames(d,ne),R=new q,y=new q,S=new q}p||(x=0,m=0,_=0,b=0);let F=o.extractPoints(c),D=F.shape,z=F.holes;if(!Qi.isClockWise(D)){D=D.reverse();for(let ne=0,re=z.length;ne<re;ne++){let de=z[ne];Qi.isClockWise(de)&&(z[ne]=de.reverse())}}function N(ne){let de=10000000000000001e-36,pe=ne[0];for(let xe=1;xe<=ne.length;xe++){let Fe=xe%ne.length,Ie=ne[Fe],qe=Ie.x-pe.x,Ye=Ie.y-pe.y,st=qe*qe+Ye*Ye,$=Math.max(Math.abs(Ie.x),Math.abs(Ie.y),Math.abs(pe.x),Math.abs(pe.y)),lt=de*$*$;if(st<=lt){ne.splice(Fe,1),xe--;continue}pe=Ie}}N(D),z.forEach(N);let L=z.length,j=D;for(let ne=0;ne<L;ne++){let re=z[ne];D=D.concat(re)}function J(ne,re,de){return re||je("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(re,de)}let Z=D.length;function ae(ne,re,de){let pe,xe,Fe,Ie=ne.x-re.x,qe=ne.y-re.y,Ye=de.x-ne.x,st=de.y-ne.y,$=Ie*Ie+qe*qe,lt=Ie*st-qe*Ye;if(Math.abs(lt)>Number.EPSILON){let tt=Math.sqrt($),vt=Math.sqrt(Ye*Ye+st*st),we=re.x-qe/tt,wt=re.y+Ie/tt,We=de.x-st/vt,G=de.y+Ye/vt,u=((We-we)*st-(G-wt)*Ye)/(Ie*st-qe*Ye);pe=we+Ie*u-ne.x,xe=wt+qe*u-ne.y;let h=pe*pe+xe*xe;if(h<=2)return new be(pe,xe);Fe=Math.sqrt(h/2)}else{let tt=!1;Ie>Number.EPSILON?Ye>Number.EPSILON&&(tt=!0):Ie<-Number.EPSILON?Ye<-Number.EPSILON&&(tt=!0):Math.sign(qe)===Math.sign(st)&&(tt=!0),tt?(pe=-qe,xe=Ie,Fe=Math.sqrt($)):(pe=Ie,xe=qe,Fe=Math.sqrt($/2))}return new be(pe/Fe,xe/Fe)}let X=[];for(let ne=0,re=j.length,de=re-1,pe=ne+1;ne<re;ne++,de++,pe++)de===re&&(de=0),pe===re&&(pe=0),X[ne]=ae(j[ne],j[de],j[pe]);let ee=[],le,Se=X.concat();for(let ne=0,re=L;ne<re;ne++){let de=z[ne];le=[];for(let pe=0,xe=de.length,Fe=xe-1,Ie=pe+1;pe<xe;pe++,Fe++,Ie++)Fe===xe&&(Fe=0),Ie===xe&&(Ie=0),le[pe]=ae(de[pe],de[Fe],de[Ie]);ee.push(le),Se=Se.concat(le)}let Te;if(x===0)Te=Qi.triangulateShape(j,z);else{let ne=[],re=[];for(let de=0;de<x;de++){let pe=de/x,xe=m*Math.cos(pe*Math.PI/2),Fe=_*Math.sin(pe*Math.PI/2)+b;for(let Ie=0,qe=j.length;Ie<qe;Ie++){let Ye=J(j[Ie],X[Ie],Fe);Ae(Ye.x,Ye.y,-xe),pe===0&&ne.push(Ye)}for(let Ie=0,qe=L;Ie<qe;Ie++){let Ye=z[Ie];le=ee[Ie];let st=[];for(let $=0,lt=Ye.length;$<lt;$++){let tt=J(Ye[$],le[$],Fe);Ae(tt.x,tt.y,-xe),pe===0&&st.push(tt)}pe===0&&re.push(st)}}Te=Qi.triangulateShape(ne,re)}let se=Te.length,_e=_+b;for(let ne=0;ne<Z;ne++){let re=p?J(D[ne],Se[ne],_e):D[ne];E?(y.copy(P.normals[0]).multiplyScalar(re.x),R.copy(P.binormals[0]).multiplyScalar(re.y),S.copy(T[0]).add(y).add(R),Ae(S.x,S.y,S.z)):Ae(re.x,re.y,0)}for(let ne=1;ne<=d;ne++)for(let re=0;re<Z;re++){let de=p?J(D[re],Se[re],_e):D[re];E?(y.copy(P.normals[ne]).multiplyScalar(de.x),R.copy(P.binormals[ne]).multiplyScalar(de.y),S.copy(T[ne]).add(y).add(R),Ae(S.x,S.y,S.z)):Ae(de.x,de.y,f/d*ne)}for(let ne=x-1;ne>=0;ne--){let re=ne/x,de=m*Math.cos(re*Math.PI/2),pe=_*Math.sin(re*Math.PI/2)+b;for(let xe=0,Fe=j.length;xe<Fe;xe++){let Ie=J(j[xe],X[xe],pe);Ae(Ie.x,Ie.y,f+de)}for(let xe=0,Fe=z.length;xe<Fe;xe++){let Ie=z[xe];le=ee[xe];for(let qe=0,Ye=Ie.length;qe<Ye;qe++){let st=J(Ie[qe],le[qe],pe);E?Ae(st.x,st.y+T[d-1].y,T[d-1].x+de):Ae(st.x,st.y,f+de)}}}he(),ge();function he(){let ne=s.length/3;if(p){let re=0,de=Z*re;for(let pe=0;pe<se;pe++){let xe=Te[pe];Ze(xe[2]+de,xe[1]+de,xe[0]+de)}re=d+x*2,de=Z*re;for(let pe=0;pe<se;pe++){let xe=Te[pe];Ze(xe[0]+de,xe[1]+de,xe[2]+de)}}else{for(let re=0;re<se;re++){let de=Te[re];Ze(de[2],de[1],de[0])}for(let re=0;re<se;re++){let de=Te[re];Ze(de[0]+Z*d,de[1]+Z*d,de[2]+Z*d)}}i.addGroup(ne,s.length/3-ne,0)}function ge(){let ne=s.length/3,re=0;Me(j,re),re+=j.length;for(let de=0,pe=z.length;de<pe;de++){let xe=z[de];Me(xe,re),re+=xe.length}i.addGroup(ne,s.length/3-ne,1)}function Me(ne,re){let de=ne.length;for(;--de>=0;){let pe=de,xe=de-1;xe<0&&(xe=ne.length-1);for(let Fe=0,Ie=d+x*2;Fe<Ie;Fe++){let qe=Z*Fe,Ye=Z*(Fe+1),st=re+pe+qe,$=re+xe+qe,lt=re+xe+Ye,tt=re+pe+Ye;Oe(st,$,lt,tt)}}}function Ae(ne,re,de){l.push(ne),l.push(re),l.push(de)}function Ze(ne,re,de){Ue(ne),Ue(re),Ue(de);let pe=s.length/3,xe=M.generateTopUV(i,s,pe-3,pe-2,pe-1);Ce(xe[0]),Ce(xe[1]),Ce(xe[2])}function Oe(ne,re,de,pe){Ue(ne),Ue(re),Ue(pe),Ue(re),Ue(de),Ue(pe);let xe=s.length/3,Fe=M.generateSideWallUV(i,s,xe-6,xe-3,xe-2,xe-1);Ce(Fe[0]),Ce(Fe[1]),Ce(Fe[3]),Ce(Fe[1]),Ce(Fe[2]),Ce(Fe[3])}function Ue(ne){s.push(l[ne*3+0]),s.push(l[ne*3+1]),s.push(l[ne*3+2])}function Ce(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return dg(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Bc[s.type]().fromJSON(s)),new n(i,e.options)}},ug={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],d=e[s*3+1];return[new be(r,a),new be(o,l),new be(c,d)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],d=e[i*3+1],f=e[i*3+2],p=e[s*3],m=e[s*3+1],_=e[s*3+2],b=e[r*3],x=e[r*3+1],g=e[r*3+2];return Math.abs(o-d)<Math.abs(a-c)?[new be(a,1-l),new be(c,1-f),new be(p,1-_),new be(b,1-g)]:[new be(o,1-l),new be(d,1-f),new be(m,1-_),new be(x,1-g)]}};function dg(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Xr=class n extends ln{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,d=l+1,f=e/o,p=t/l,m=[],_=[],b=[],x=[];for(let g=0;g<d;g++){let M=g*p-a;for(let T=0;T<c;T++){let E=T*f-r;_.push(E,-M,0),b.push(0,0,1),x.push(T/o),x.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<o;M++){let T=M+c*g,E=M+c*(g+1),P=M+1+c*(g+1),R=M+1+c*g;m.push(T,E,R),m.push(E,P,R)}this.setIndex(m),this.setAttribute("position",new Ot(_,3)),this.setAttribute("normal",new Ot(b,3)),this.setAttribute("uv",new Ot(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};function cs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(ld(s))s.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(ld(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Yt(n){let e={};for(let t=0;t<n.length;t++){let i=cs(n[t]);for(let s in i)e[s]=i[s]}return e}function ld(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function fg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Eh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var lf={clone:cs,merge:Yt},pg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zn=class extends mi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pg,this.fragmentShader=mg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cs(e.uniforms),this.uniformsGroups=fg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new at().setHex(s.value);break;case"v2":this.uniforms[i].value=new be().fromArray(s.value);break;case"v3":this.uniforms[i].value=new q().fromArray(s.value);break;case"v4":this.uniforms[i].value=new At().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Je().fromArray(s.value);break;case"m4":this.uniforms[i].value=new bt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Io=class extends Zn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},qr=class extends mi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new at(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new at(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ll,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Lo=class extends mi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Do=class extends mi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ps(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function eo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Li=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},No=class extends Li{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oc,endingEnd:Oc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Uc:r=e,o=2*t-i;break;case Fc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Uc:a=e,l=2*i-t;break;case Fc:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,d=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,m=this._weightNext,_=(i-t)/(s-t),b=_*_,x=b*_,g=-p*x+2*p*b-p*_,M=(1+p)*x+(-1.5-2*p)*b+(-.5+p)*_+1,T=(-1-m)*x+(1.5+m)*b+.5*_,E=m*x-m*b;for(let P=0;P!==o;++P)r[P]=g*a[d+P]+M*a[c+P]+T*a[l+P]+E*a[f+P];return r}},Oo=class extends Li{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=(i-t)/(s-t),f=1-d;for(let p=0;p!==o;++p)r[p]=a[c+p]*f+a[l+p]*d;return r}},Uo=class extends Li{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Fo=class extends Li{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this.inTangents,f=this.outTangents;if(!d||!f){let _=(i-t)/(s-t),b=1-_;for(let x=0;x!==o;++x)r[x]=a[c+x]*b+a[l+x]*_;return r}let p=o*2,m=e-1;for(let _=0;_!==o;++_){let b=a[c+_],x=a[l+_],g=m*p+_*2,M=f[g],T=f[g+1],E=e*p+_*2,P=d[E],R=d[E+1],y=xg(i,t,M,P,s);r[_]=cf(y,b,T,R,x)}return r}};function cf(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function gg(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function xg(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=cf(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=gg(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Mn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ps(t,this.TimeBufferType),this.values=Ps(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ps(e.times,Array),values:Ps(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),eo(e.settings)&&(i.settings={inTangents:Ps(e.settings.inTangents,Array),outTangents:Ps(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Uo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new No(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Fo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case wr:t=this.InterpolantFactoryMethodDiscrete;break;case mo:t=this.InterpolantFactoryMethodLinear;break;case io:t=this.InterpolantFactoryMethodSmooth;break;case Nc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Xe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wr;case this.InterpolantFactoryMethodLinear:return mo;case this.InterpolantFactoryMethodSmooth:return io;case this.InterpolantFactoryMethodBezier:return Nc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;eo(this.settings)&&(cd(this.settings.inTangents,e),cd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;eo(this.settings)&&(hd(this.settings.inTangents,e),hd(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(je("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){je("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){je("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&om(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){je("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===io,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],d=e[o+1];if(c!==d&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*i,p=f-i,m=f+i;for(let _=0;_!==i;++_){let b=t[f+_];if(b!==t[p+_]||b!==t[m+_]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*i,p=a*i;for(let m=0;m!==i;++m)t[p+m]=t[f+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,eo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function cd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function hd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Mn.prototype.ValueTypeName="";Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=mo;var Di=class extends Mn{constructor(e,t,i){super(e,t,i)}};Di.prototype.ValueTypeName="bool";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=wr;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var Bo=class extends Mn{constructor(e,t,i,s){super(e,t,i,s)}};Bo.prototype.ValueTypeName="color";var ko=class extends Mn{constructor(e,t,i,s){super(e,t,i,s)}};ko.prototype.ValueTypeName="number";var zo=class extends Li{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let d=c+o;c!==d;c+=4)_n.slerpFlat(r,0,a,c-o,a,c,l);return r}},jr=class extends Mn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new zo(this.times,this.values,this.getValueSize(),e)}};jr.prototype.ValueTypeName="quaternion";jr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ni=class extends Mn{constructor(e,t,i){super(e,t,i)}};Ni.prototype.ValueTypeName="string";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=wr;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Go=class extends Mn{constructor(e,t,i,s){super(e,t,i,s)}};Go.prototype.ValueTypeName="vector";var Vo=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,f){return c.push(d,f),this},this.removeHandler=function(d){let f=c.indexOf(d);return f!==-1&&c.splice(f,2),this},this.getHandler=function(d){for(let f=0,p=c.length;f<p;f+=2){let m=c[f],_=c[f+1];if(m.global&&(m.lastIndex=0),m.test(d))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},hf=new Vo,Ho=class{constructor(e){this.manager=e!==void 0?e:hf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ho.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yr=class extends Ht{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new at(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Zr=class extends Yr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new at(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Dc=new bt,ud=new q,dd=new q,$o=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=cn,this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pi,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ud.setFromMatrixPosition(e.matrixWorld),t.position.copy(ud),dd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(dd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Dc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Dc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Us||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Dc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},to=new q,no=new _n,qn=new q,Jr=class extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=Rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(to,no,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(to,no,qn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(to,no,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(to,no,qn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ri=new q,fd=new be,pd=new be,Kt=class extends Jr{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Bs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ds*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bs*2*Math.atan(Math.tan(Ds*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z)}getViewSize(e,t){return this.getViewBounds(e,fd,pd),t.subVectors(pd,fd)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ds*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Kr=class extends Jr{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Vc=class extends $o{constructor(){super(new Kr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xs=class extends Yr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.shadow=new Vc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Is=-90,Ls=1,qs=class extends Ht{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Kt(Is,Ls,e,t);s.layers=this.layers,this.add(s);let r=new Kt(Is,Ls,e,t);r.layers=this.layers,this.add(r);let a=new Kt(Is,Ls,e,t);a.layers=this.layers,this.add(a);let o=new Kt(Is,Ls,e,t);o.layers=this.layers,this.add(o);let l=new Kt(Is,Ls,e,t);l.layers=this.layers,this.add(l);let c=new Kt(Is,Ls,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Rn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Us)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,d]=this.children,f=e.getRenderTarget(),p=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let b=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=b,e.setRenderTarget(i,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(f,p,m),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},Wo=class extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Th="\\[\\]\\.:\\/",_g=new RegExp("["+Th+"]","g"),Ah="[^"+Th+"]",yg="[^"+Th.replace("\\.","")+"]",vg=/((?:WC+[\/:])*)/.source.replace("WC",Ah),Mg=/(WCOD+)?/.source.replace("WCOD",yg),bg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ah),Sg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ah),Eg=new RegExp("^"+vg+Mg+bg+Sg+"$"),Tg=["material","materials","bones","map"],Hc=class{constructor(e,t,i){let s=i||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Et=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(_g,"")}static parseTrackName(e){let t=Eg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Tg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Xe("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;je("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=Hc;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var SM=new Float32Array(1);var md=new bt,Qr=class{constructor(e,t,i=0,s=1/0){this.ray=new Ci(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new zs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):je("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return md.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(md),this}intersectObject(e,t=!0,i=[]){return $c(e,this,i,t),i.sort(gd),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)$c(e[s],this,i,t);return i.sort(gd),i}};function gd(n,e){return n.distance-e.distance}function $c(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)$c(r[a],e,t,!0)}}var js=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=rt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(rt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Lh=class Lh{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Lh.prototype.isMatrix2=!0;var Wc=Lh;var ea=class extends Vs{constructor(e=10,t=10,i=4473924,s=8947848){i=new at(i),s=new at(s);let r=t/2,a=e/t,o=e/2,l=[],c=[];for(let p=0,m=0,_=-o;p<=t;p++,_+=a){l.push(-o,0,_,o,0,_),l.push(_,0,-o,_,0,o);let b=p===r?i:s;b.toArray(c,m),m+=3,b.toArray(c,m),m+=3,b.toArray(c,m),m+=3,b.toArray(c,m),m+=3}let d=new ln;d.setAttribute("position",new Ot(l,3)),d.setAttribute("color",new Ot(c,3));let f=new ts({vertexColors:!0,toneMapped:!1});super(d,f),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var ta=class extends Fn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function wh(n,e,t,i){let s=Ag(i);switch(t){case uh:return n*e;case fh:return n*e/s.components*s.byteLength;case Qo:return n*e/s.components*s.byteLength;case Bi:return n*e*2/s.components*s.byteLength;case el:return n*e*2/s.components*s.byteLength;case dh:return n*e*3/s.components*s.byteLength;case Vn:return n*e*4/s.components*s.byteLength;case tl:return n*e*4/s.components*s.byteLength;case sa:case ra:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case aa:case oa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case il:case rl:return Math.max(n,16)*Math.max(e,8)/4;case nl:case sl:return Math.max(n,8)*Math.max(e,8)/2;case al:case ol:case cl:case hl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ll:case la:case ul:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case dl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case fl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case pl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ml:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case gl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case xl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case _l:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case yl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case vl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case bl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Sl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case El:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Tl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Al:case wl:case Rl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Cl:case Pl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ca:case Il:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ag(n){switch(n){case cn:case oh:return{byteLength:1,components:1};case Ks:case lh:case Gn:return{byteLength:2,components:1};case Jo:case Ko:return{byteLength:2,components:4};case kn:case Zo:case zn:return{byteLength:4,components:1};case ch:case hh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Lf(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Rg(n){let e=new WeakMap;function t(o,l){let c=o.array,d=o.usage,f=c.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,c,d),o.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){let d=l.array,f=l.updateRanges;if(n.bindBuffer(c,o),f.length===0)n.bufferSubData(c,0,d);else{f.sort((m,_)=>m.start-_.start);let p=0;for(let m=1;m<f.length;m++){let _=f[p],b=f[m];b.start<=_.start+_.count+1?_.count=Math.max(_.count,b.start+b.count-_.start):(++p,f[p]=b)}f.length=p+1;for(let m=0,_=f.length;m<_;m++){let b=f[m];n.bufferSubData(c,b.start*d.BYTES_PER_ELEMENT,d,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Cg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pg=`#ifdef USE_ALPHAHASH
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
#endif`,Ig=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ng=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Og=`#ifdef USE_AOMAP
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
#endif`,Ug=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fg=`#ifdef USE_BATCHING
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
#endif`,Bg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vg=`#ifdef USE_IRIDESCENCE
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
#endif`,Hg=`#ifdef USE_BUMPMAP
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
#endif`,$g=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Jg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Kg=`#define PI 3.141592653589793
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
} // validated`,Qg=`vec3 transformedNormal = objectNormal;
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
#endif`,e0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,t0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,n0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,i0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,s0="gl_FragColor = linearToOutputTexel( gl_FragColor );",r0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,a0=`#ifdef USE_ENVMAP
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
#endif`,o0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,l0=`#ifdef USE_ENVMAP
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
#endif`,c0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,h0=`#ifdef USE_ENVMAP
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
#endif`,u0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,d0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,f0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,p0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,m0=`#ifdef USE_GRADIENTMAP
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
}`,g0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,x0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,y0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,v0=`#ifdef USE_ENVMAP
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
#endif`,M0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,b0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,S0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,E0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,T0=`PhysicalMaterial material;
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
#endif`,A0=`uniform sampler2D dfgLUT;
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
}`,w0=`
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
#endif`,R0=`#if defined( RE_IndirectDiffuse )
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
#endif`,C0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,P0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,I0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,L0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,O0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,U0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,F0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,B0=`#if defined( USE_POINTS_UV )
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
#endif`,k0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,z0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,G0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,V0=`#if defined( USE_MORPHCOLORS )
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
#endif`,H0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$0=`#ifdef USE_MORPHTARGETS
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
#endif`,W0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,X0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,q0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,j0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,J0=`#ifdef USE_NORMALMAP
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
#endif`,K0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Q0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ex=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ix=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ax=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ox=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ux=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fx=`float getShadowMask() {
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
}`,px=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mx=`#ifdef USE_SKINNING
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
#endif`,gx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xx=`#ifdef USE_SKINNING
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
#endif`,_x=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bx=`#ifdef USE_TRANSMISSION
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
#endif`,Sx=`#ifdef USE_TRANSMISSION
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
#endif`,Ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cx=`uniform sampler2D t2D;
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
}`,Px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ix=`uniform float backgroundBlurriness;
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
}`,Lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nx=`#include <common>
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
}`,Ox=`#if DEPTH_PACKING == 3200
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
}`,Ux=`#define DISTANCE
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
}`,Fx=`#define DISTANCE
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
}`,Bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zx=`uniform float scale;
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
}`,Gx=`uniform vec3 diffuse;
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
}`,Vx=`#include <common>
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
}`,Hx=`uniform vec3 diffuse;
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
}`,$x=`#define LAMBERT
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
}`,Wx=`#define LAMBERT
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
}`,Xx=`#define MATCAP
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
}`,qx=`#define MATCAP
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
}`,jx=`#define NORMAL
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
}`,Yx=`#define NORMAL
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
}`,Zx=`#define PHONG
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
}`,Jx=`#define PHONG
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
}`,Kx=`#define STANDARD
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
}`,Qx=`#define STANDARD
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
}`,e_=`#define TOON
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
}`,t_=`#define TOON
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
}`,n_=`uniform float size;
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
}`,i_=`uniform vec3 diffuse;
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
}`,s_=`#include <common>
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
}`,r_=`uniform vec3 color;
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
}`,a_=`uniform float rotation;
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
}`,o_=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:Cg,alphahash_pars_fragment:Pg,alphamap_fragment:Ig,alphamap_pars_fragment:Lg,alphatest_fragment:Dg,alphatest_pars_fragment:Ng,aomap_fragment:Og,aomap_pars_fragment:Ug,batching_pars_vertex:Fg,batching_vertex:Bg,begin_vertex:kg,beginnormal_vertex:zg,bsdfs:Gg,iridescence_fragment:Vg,bumpmap_pars_fragment:Hg,clipping_planes_fragment:$g,clipping_planes_pars_fragment:Wg,clipping_planes_pars_vertex:Xg,clipping_planes_vertex:qg,color_fragment:jg,color_pars_fragment:Yg,color_pars_vertex:Zg,color_vertex:Jg,common:Kg,defaultnormal_vertex:Qg,displacementmap_pars_vertex:e0,displacementmap_vertex:t0,emissivemap_fragment:n0,emissivemap_pars_fragment:i0,colorspace_fragment:s0,colorspace_pars_fragment:r0,envmap_fragment:a0,envmap_common_pars_fragment:o0,envmap_pars_fragment:l0,envmap_pars_vertex:c0,envmap_physical_pars_fragment:v0,envmap_vertex:h0,fog_vertex:u0,fog_pars_vertex:d0,fog_fragment:f0,fog_pars_fragment:p0,gradientmap_pars_fragment:m0,lightmap_pars_fragment:g0,lights_lambert_fragment:x0,lights_lambert_pars_fragment:_0,lights_pars_begin:y0,lights_toon_fragment:M0,lights_toon_pars_fragment:b0,lights_phong_fragment:S0,lights_phong_pars_fragment:E0,lights_physical_fragment:T0,lights_physical_pars_fragment:A0,lights_fragment_begin:w0,lights_fragment_maps:R0,lights_fragment_end:C0,lightprobes_pars_fragment:P0,logdepthbuf_fragment:I0,logdepthbuf_pars_fragment:L0,logdepthbuf_pars_vertex:D0,logdepthbuf_vertex:N0,map_fragment:O0,map_pars_fragment:U0,map_particle_fragment:F0,map_particle_pars_fragment:B0,metalnessmap_fragment:k0,metalnessmap_pars_fragment:z0,morphinstance_vertex:G0,morphcolor_vertex:V0,morphnormal_vertex:H0,morphtarget_pars_vertex:$0,morphtarget_vertex:W0,normal_fragment_begin:X0,normal_fragment_maps:q0,normal_pars_fragment:j0,normal_pars_vertex:Y0,normal_vertex:Z0,normalmap_pars_fragment:J0,clearcoat_normal_fragment_begin:K0,clearcoat_normal_fragment_maps:Q0,clearcoat_pars_fragment:ex,iridescence_pars_fragment:tx,opaque_fragment:nx,packing:ix,premultiplied_alpha_fragment:sx,project_vertex:rx,dithering_fragment:ax,dithering_pars_fragment:ox,roughnessmap_fragment:lx,roughnessmap_pars_fragment:cx,shadowmap_pars_fragment:hx,shadowmap_pars_vertex:ux,shadowmap_vertex:dx,shadowmask_pars_fragment:fx,skinbase_vertex:px,skinning_pars_vertex:mx,skinning_vertex:gx,skinnormal_vertex:xx,specularmap_fragment:_x,specularmap_pars_fragment:yx,tonemapping_fragment:vx,tonemapping_pars_fragment:Mx,transmission_fragment:bx,transmission_pars_fragment:Sx,uv_pars_fragment:Ex,uv_pars_vertex:Tx,uv_vertex:Ax,worldpos_vertex:wx,background_vert:Rx,background_frag:Cx,backgroundCube_vert:Px,backgroundCube_frag:Ix,cube_vert:Lx,cube_frag:Dx,depth_vert:Nx,depth_frag:Ox,distance_vert:Ux,distance_frag:Fx,equirect_vert:Bx,equirect_frag:kx,linedashed_vert:zx,linedashed_frag:Gx,meshbasic_vert:Vx,meshbasic_frag:Hx,meshlambert_vert:$x,meshlambert_frag:Wx,meshmatcap_vert:Xx,meshmatcap_frag:qx,meshnormal_vert:jx,meshnormal_frag:Yx,meshphong_vert:Zx,meshphong_frag:Jx,meshphysical_vert:Kx,meshphysical_frag:Qx,meshtoon_vert:e_,meshtoon_frag:t_,points_vert:n_,points_frag:i_,shadow_vert:s_,shadow_frag:r_,sprite_vert:a_,sprite_frag:o_},De={common:{diffuse:{value:new at(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new at(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new at(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new at(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Qn={basic:{uniforms:Yt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:Yt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new at(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:Yt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new at(0)},specular:{value:new at(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:Yt([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new at(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:Yt([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new at(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:Yt([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:Yt([De.points,De.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:Yt([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:Yt([De.common,De.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:Yt([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:Yt([De.sprite,De.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:Yt([De.common,De.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:Yt([De.lights,De.fog,{color:{value:new at(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};Qn.physical={uniforms:Yt([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new at(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new at(0)},specularColor:{value:new at(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var Dl={r:0,b:0,g:0},l_=new bt,Df=new Je;Df.set(-1,0,0,0,1,0,0,0,1);function c_(n,e,t,i,s,r){let a=new at(0),o=s===!0?0:1,l,c,d=null,f=0,p=null;function m(M){let T=M.isScene===!0?M.background:null;if(T&&T.isTexture){let E=M.backgroundBlurriness>0;T=e.get(T,E)}return T}function _(M){let T=!1,E=m(M);E===null?x(a,o):E&&E.isColor&&(x(E,1),T=!0);let P=n.xr.getEnvironmentBlendMode();P==="additive"?t.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(M,T){let E=m(T);E&&E.isCubeTexture?(c===void 0&&(c=new Pn(new Yn(1,1,1),new Zn({name:"BackgroundCubeMaterial",uniforms:cs(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(P,R,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=E,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(l_.makeRotationFromEuler(T.backgroundRotation)).transpose(),E.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Df),c.material.toneMapped=ut.getTransfer(E.colorSpace)!==_t,(d!==E||f!==E.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,d=E,f=E.version,p=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new Pn(new Xr(2,2),new Zn({name:"BackgroundMaterial",uniforms:cs(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=ut.getTransfer(E.colorSpace)!==_t,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(d!==E||f!==E.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,d=E,f=E.version,p=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function x(M,T){M.getRGB(Dl,Eh(n)),t.buffers.color.setClear(Dl.r,Dl.g,Dl.b,T,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,T=1){a.set(M),o=T,x(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,x(a,o)},render:_,addToRenderList:b,dispose:g}}function h_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,a=!1;function o(z,Y,N,L,j){let J=!1,Z=f(z,L,N,Y);r!==Z&&(r=Z,c(r.object)),J=m(z,L,N,j),J&&_(z,L,N,j),j!==null&&e.update(j,n.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,E(z,Y,N,L),j!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function l(){return n.createVertexArray()}function c(z){return n.bindVertexArray(z)}function d(z){return n.deleteVertexArray(z)}function f(z,Y,N,L){let j=L.wireframe===!0,J=i[Y.id];J===void 0&&(J={},i[Y.id]=J);let Z=z.isInstancedMesh===!0?z.id:0,ae=J[Z];ae===void 0&&(ae={},J[Z]=ae);let X=ae[N.id];X===void 0&&(X={},ae[N.id]=X);let ee=X[j];return ee===void 0&&(ee=p(l()),X[j]=ee),ee}function p(z){let Y=[],N=[],L=[];for(let j=0;j<t;j++)Y[j]=0,N[j]=0,L[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:N,attributeDivisors:L,object:z,attributes:{},index:null}}function m(z,Y,N,L){let j=r.attributes,J=Y.attributes,Z=0,ae=N.getAttributes();for(let X in ae)if(ae[X].location>=0){let le=j[X],Se=J[X];if(Se===void 0&&(X==="instanceMatrix"&&z.instanceMatrix&&(Se=z.instanceMatrix),X==="instanceColor"&&z.instanceColor&&(Se=z.instanceColor)),le===void 0||le.attribute!==Se||Se&&le.data!==Se.data)return!0;Z++}return r.attributesNum!==Z||r.index!==L}function _(z,Y,N,L){let j={},J=Y.attributes,Z=0,ae=N.getAttributes();for(let X in ae)if(ae[X].location>=0){let le=J[X];le===void 0&&(X==="instanceMatrix"&&z.instanceMatrix&&(le=z.instanceMatrix),X==="instanceColor"&&z.instanceColor&&(le=z.instanceColor));let Se={};Se.attribute=le,le&&le.data&&(Se.data=le.data),j[X]=Se,Z++}r.attributes=j,r.attributesNum=Z,r.index=L}function b(){let z=r.newAttributes;for(let Y=0,N=z.length;Y<N;Y++)z[Y]=0}function x(z){g(z,0)}function g(z,Y){let N=r.newAttributes,L=r.enabledAttributes,j=r.attributeDivisors;N[z]=1,L[z]===0&&(n.enableVertexAttribArray(z),L[z]=1),j[z]!==Y&&(n.vertexAttribDivisor(z,Y),j[z]=Y)}function M(){let z=r.newAttributes,Y=r.enabledAttributes;for(let N=0,L=Y.length;N<L;N++)Y[N]!==z[N]&&(n.disableVertexAttribArray(N),Y[N]=0)}function T(z,Y,N,L,j,J,Z){Z===!0?n.vertexAttribIPointer(z,Y,N,j,J):n.vertexAttribPointer(z,Y,N,L,j,J)}function E(z,Y,N,L){b();let j=L.attributes,J=N.getAttributes(),Z=Y.defaultAttributeValues;for(let ae in J){let X=J[ae];if(X.location>=0){let ee=j[ae];if(ee===void 0&&(ae==="instanceMatrix"&&z.instanceMatrix&&(ee=z.instanceMatrix),ae==="instanceColor"&&z.instanceColor&&(ee=z.instanceColor)),ee!==void 0){let le=ee.normalized,Se=ee.itemSize,Te=e.get(ee);if(Te===void 0)continue;let se=Te.buffer,_e=Te.type,he=Te.bytesPerElement,ge=_e===n.INT||_e===n.UNSIGNED_INT||ee.gpuType===Zo;if(ee.isInterleavedBufferAttribute){let Me=ee.data,Ae=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,Ze=ee.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let Oe=0;Oe<X.locationSize;Oe++)g(X.location+Oe,Me.meshPerAttribute);z.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let Oe=0;Oe<X.locationSize;Oe++)x(X.location+Oe);n.bindBuffer(n.ARRAY_BUFFER,se);for(let Oe=0;Oe<X.locationSize;Oe++)T(X.location+Oe,Se/X.locationSize,_e,le,Ae*he,(Ze+Se/X.locationSize*Oe)*he,ge)}else{if(ee.isInstancedBufferAttribute){for(let Me=0;Me<X.locationSize;Me++)g(X.location+Me,ee.meshPerAttribute);z.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Me=0;Me<X.locationSize;Me++)x(X.location+Me);n.bindBuffer(n.ARRAY_BUFFER,se);for(let Me=0;Me<X.locationSize;Me++)T(X.location+Me,Se/X.locationSize,_e,le,Se*he,Se/X.locationSize*Me*he,ge)}}else if(Z!==void 0){let le=Z[ae];if(le!==void 0)switch(le.length){case 2:n.vertexAttrib2fv(X.location,le);break;case 3:n.vertexAttrib3fv(X.location,le);break;case 4:n.vertexAttrib4fv(X.location,le);break;default:n.vertexAttrib1fv(X.location,le)}}}}M()}function P(){F();for(let z in i){let Y=i[z];for(let N in Y){let L=Y[N];for(let j in L){let J=L[j];for(let Z in J)d(J[Z].object),delete J[Z];delete L[j]}}delete i[z]}}function R(z){if(i[z.id]===void 0)return;let Y=i[z.id];for(let N in Y){let L=Y[N];for(let j in L){let J=L[j];for(let Z in J)d(J[Z].object),delete J[Z];delete L[j]}}delete i[z.id]}function y(z){for(let Y in i){let N=i[Y];for(let L in N){let j=N[L];if(j[z.id]===void 0)continue;let J=j[z.id];for(let Z in J)d(J[Z].object),delete J[Z];delete j[z.id]}}}function S(z){for(let Y in i){let N=i[Y],L=z.isInstancedMesh===!0?z.id:0,j=N[L];if(j!==void 0){for(let J in j){let Z=j[J];for(let ae in Z)d(Z[ae].object),delete Z[ae];delete j[J]}delete N[L],Object.keys(N).length===0&&delete i[Y]}}}function F(){D(),a=!0,r!==s&&(r=s,c(r.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:D,dispose:P,releaseStatesOfGeometry:R,releaseStatesOfObject:S,releaseStatesOfProgram:y,initAttributes:b,enableAttribute:x,disableUnusedAttributes:M}}function u_(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,d){d!==0&&(n.drawArraysInstanced(i,l,c,d),t.update(c,i,d))}function o(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,d);let p=0;for(let m=0;m<d;m++)p+=c[m];t.update(p,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function d_(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==Vn&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let S=y===Gn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==cn&&y!==zn&&!S&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",d=l(c);d!==c&&(Xe("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=n.getParameter(n.MAX_SAMPLES),R=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:_,maxTextureSize:b,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:E,maxSamples:P,samples:R}}function f_(n){let e=this,t=null,i=0,s=!1,r=!1,a=new xn,o=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let m=f.length!==0||p||i!==0||s;return s=p,i=f.length,m},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){t=d(f,p,0)},this.setState=function(f,p,m){let _=f.clippingPlanes,b=f.clipIntersection,x=f.clipShadows,g=n.get(f);if(!s||_===null||_.length===0||r&&!x)r?d(null):c();else{let M=r?0:i,T=M*4,E=g.clippingState||null;l.value=E,E=d(_,p,T,m);for(let P=0;P!==T;++P)E[P]=t[P];g.clippingState=E,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(f,p,m,_){let b=f!==null?f.length:0,x=null;if(b!==0){if(x=l.value,_!==!0||x===null){let g=m+b*4,M=p.matrixWorldInverse;o.getNormalMatrix(M),(x===null||x.length<g)&&(x=new Float32Array(g));for(let T=0,E=m;T!==b;++T,E+=4)a.copy(f[T]).applyMatrix4(M,o),a.normal.toArray(x,E),x[E+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,x}}var da=class extends yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Or(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Yn(5,5,5),r=new Zn({name:"CubemapFromEquirect",uniforms:cs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:en,blending:ss});r.uniforms.tEquirect.value=t;let a=new Pn(s,r),o=t.minFilter;return t.minFilter===xi&&(t.minFilter=Qt),new qs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},uf=256,p_=3,m_=20,Nf=256,Of=16,g_=3,x_=new q,__=new at,Ol=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new qs(1,10,null),this._boxMesh=new Pn(new Yn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=x_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,p=l.autoClearColor,m=l.autoClearDepth,_=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(__));let x=new qs(i,s,d);return x.position.copy(o),x.update(l,e),l.autoClear=f,l.autoClearColor=p,l.autoClearDepth=m,l.autoClearStencil=_,e.background=b,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ff(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(uf,vh(e))}_fromTexture(e,t){e.mapping===as||e.mapping===Js?this._setSize(e.image.length===0?uf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=df(e,!1,!1),i=Math.log2(e)-p_;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=df(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===as||e.mapping===Js?(this._cubemapMaterial===null&&(this._cubemapMaterial=pf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ff()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=y_(),this._integrationMaterial=v_());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Of);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-g_)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Nf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=M_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function df(n,e,t){return new da(n,{minFilter:xi,generateMipmaps:e,type:Gn,colorSpace:Rr,depthBuffer:t})}function fa(n,e,t){return new Zn({name:n,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:t,side:en,blending:ss,depthTest:!1,depthWrite:!1})}function y_(){return fa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Nf}u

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
	`)}function v_(){return fa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Of}},`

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
	`)}function M_(){return fa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${m_}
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
	`)}function ff(){return fa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function pf(){return fa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function b_(n){let e=new WeakMap,t=new WeakMap,i=null;function s(p,m=!1){return p==null?null:m?a(p):r(p)}function r(p){if(p&&p.isTexture){let m=p.mapping;if(m===qo||m===jo)if(e.has(p)){let _=e.get(p).texture;return o(_,p.mapping)}else{let _=p.image;if(_&&_.height>0){let b=new da(_.height);return b.fromEquirectangularTexture(n,p),e.set(p,b),p.addEventListener("dispose",c),o(b.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let m=p.mapping,_=m===qo||m===jo,b=m===as||m===Js;if(_||b){let x=t.get(p),g=x!==void 0?x.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==g)return i===null&&(i=new Ol(n)),x=_?i.fromEquirectangular(p,x):i.fromCubemap(p,x),x.texture.pmremVersion=p.pmremVersion,t.set(p,x),x.texture;if(x!==void 0)return x.texture;{let M=p.image;return _&&M&&M.height>0||b&&M&&l(M)?(i===null&&(i=new Ol(n)),x=_?i.fromEquirectangular(p):i.fromCubemap(p),x.texture.pmremVersion=p.pmremVersion,t.set(p,x),p.addEventListener("dispose",d),x.texture):null}}}return p}function o(p,m){return m===qo?p.mapping=as:m===jo&&(p.mapping=Js),p}function l(p){let m=0,_=6;for(let b=0;b<_;b++)p[b]!==void 0&&m++;return m===_}function c(p){let m=p.target;m.removeEventListener("dispose",c);let _=e.get(m);_!==void 0&&(e.delete(m),_.dispose())}function d(p){let m=p.target;m.removeEventListener("dispose",d);let _=t.get(m);_!==void 0&&(t.delete(m),_.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function S_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Sr("WebGLRenderer: "+i+" extension not supported."),s}}}function E_(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(let x in _.attributes)e.remove(_.attributes[x]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let b=r.get(_);b&&(e.remove(b),r.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function d(_){let b=_.attributes;for(let x in b)e.update(b[x],n.ARRAY_BUFFER)}function f(_){let b=_.index,x=_.attributes.position,g=0;if(x===void 0)return;let M=b!==null?b.array.length:x.array.length/3-1,T=x.count>=65535?Nr:Dr,E=new T(Math.ceil(M/3)*6,1),P=E.array;if(b!==null){let y=b.array;g=b.version;for(let S=0,F=0;S<M;S+=3){let D=y[S+0],z=y[S+1],Y=y[S+2];P[F++]=D,P[F++]=z,P[F++]=z,P[F++]=Y,P[F++]=Y,P[F++]=D}}else{g=x.version;for(let y=0,S=0;y<M;y+=3){let F=y+0,D=y+1,z=y+2;P[S++]=F,P[S++]=D,P[S++]=D,P[S++]=z,P[S++]=z,P[S++]=F}}E.version=g;let R=r.get(_);R&&e.remove(R),r.set(_,E)}function p(_){let b=r.get(_);if(b){let x=_.index;x!==null&&b.version<x.version&&f(_)}else f(_);return r.get(_)}function m(){for(let _ in s){let b=s[_].deref();b!==void 0&&l(b)}}return{get:c,update:d,getWireframeAttribute:p,dispose:m}}function T_(n,e,t){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){n.drawElements(i,p,r,f*a),t.update(p,i,1)}function c(f,p,m){m!==0&&(n.drawElementsInstanced(i,p,r,f*a,m),t.update(p,i,m))}function d(f,p,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,f,0,m);let b=0;for(let x=0;x<m;x++)b+=p[x];t.update(b,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function A_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:je("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function w_(n,e,t){let i=new WeakMap,s=new At;function r(a,o,l){let c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=d!==void 0?d.length:0,p=i.get(o);if(p===void 0||p.count!==f){let F=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",F)};p!==void 0&&p.texture.dispose();let m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],T=0;m===!0&&(T=1),_===!0&&(T=2),b===!0&&(T=3);let E=o.attributes.position.count*T,P=1;E>e.maxTextureSize&&(P=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let R=new Float32Array(E*P*4*f),y=new Ir(R,E,P,f);y.type=zn,y.needsUpdate=!0;let S=T*4;for(let D=0;D<f;D++){let z=x[D],Y=g[D],N=M[D],L=E*P*4*D;for(let j=0;j<z.count;j++){let J=j*S;m===!0&&(s.fromBufferAttribute(z,j),R[L+J+0]=s.x,R[L+J+1]=s.y,R[L+J+2]=s.z,R[L+J+3]=0),_===!0&&(s.fromBufferAttribute(Y,j),R[L+J+4]=s.x,R[L+J+5]=s.y,R[L+J+6]=s.z,R[L+J+7]=0),b===!0&&(s.fromBufferAttribute(N,j),R[L+J+8]=s.x,R[L+J+9]=s.y,R[L+J+10]=s.z,R[L+J+11]=N.itemSize===4?s.w:1)}}p={count:f,texture:y,size:new be(E,P)},i.set(o,p),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let m=0;for(let b=0;b<c.length;b++)m+=c[b];let _=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function R_(n,e,t,i,s){let r=new WeakMap;function a(c){let d=s.render.frame,f=c.geometry,p=e.get(c,f);if(r.get(p)!==d&&(e.update(p),r.set(p,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==d&&(m.update(),r.set(m,d))}return p}function o(){r=new WeakMap}function l(c){let d=c.target;d.removeEventListener("dispose",l),i.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}var C_={[Qc]:"LINEAR_TONE_MAPPING",[eh]:"REINHARD_TONE_MAPPING",[th]:"CINEON_TONE_MAPPING",[nh]:"ACES_FILMIC_TONE_MAPPING",[sh]:"AGX_TONE_MAPPING",[rh]:"NEUTRAL_TONE_MAPPING",[ih]:"CUSTOM_TONE_MAPPING"};function P_(n,e,t,i,s,r){let a=new yn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,d=new ln;d.setAttribute("position",new Ot([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Ot([0,2,0,0,2,0],2));let f=new Io({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new Pn(d,f),m=new Kr(-1,1,1,-1,0,1),_=null,b=null,x=!1,g,M=null,T=[],E=!1;this.setSize=function(P,R){a.setSize(P,R),o!==null&&o.setSize(P,R),l!==null&&l.setSize(P,R);for(let y=0;y<T.length;y++){let S=T[y];S.setSize&&S.setSize(P,R)}},this.setEffects=function(P){T=P,E=T.length>0&&T[0].isRenderPass===!0;let R=a.width,y=a.height;T.length>0&&o===null&&(o=new yn(R,y,{type:Gn,depthBuffer:!1,stencilBuffer:!1}),l=new yn(R,y,{type:Gn,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&T.some(F=>F.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new gi(R,y),r===!0&&(c.format=_i,c.type=os)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let F=0;F<T.length;F++){let D=T[F];D.setSize&&D.setSize(R,y),S&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(P,R){if(x||P.toneMapping===Jn&&T.length===0)return!1;if(M=R,R!==null){let y=R.width,S=R.height;(a.width!==y||a.height!==S)&&this.setSize(y,S)}return E===!1&&P.setRenderTarget(a),g=P.toneMapping,P.toneMapping=Jn,!0},this.hasRenderPass=function(){return E},this.end=function(P,R){P.toneMapping=g,x=!0;let y=a,S=o;for(let F=0;F<T.length;F++){let D=T[F];D.enabled!==!1&&(D.render(P,S,y,R),D.needsSwap!==!1&&(y=S,S=S===o?l:o))}if(_!==P.outputColorSpace||b!==P.toneMapping){_=P.outputColorSpace,b=P.toneMapping,f.defines={},ut.getTransfer(_)===_t&&(f.defines.SRGB_TRANSFER="");let F=C_[b];F&&(f.defines[F]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=y.texture,P.setRenderTarget(M),P.render(p,m),M=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),d.dispose(),f.dispose()}}var Uf=new on,Ff=new gi(1,1),Bf=new Ur(1),kf=new Ir,zf=new _o,Gf=new Or,mf=[],gf=[],xf=new Float32Array(16),_f=new Float32Array(9),yf=new Float32Array(4);function er(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=mf[s];if(r===void 0&&(r=new Float32Array(s),mf[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Ut(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ft(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Fl(n,e){let t=gf[e];t===void 0&&(t=new Int32Array(e),gf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function I_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function L_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;n.uniform2fv(this.addr,e),Ft(t,e)}}function D_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ut(t,e))return;n.uniform3fv(this.addr,e),Ft(t,e)}}function N_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;n.uniform4fv(this.addr,e),Ft(t,e)}}function O_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ut(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,i))return;yf.set(i),n.uniformMatrix2fv(this.addr,!1,yf),Ft(t,i)}}function U_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ut(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,i))return;_f.set(i),n.uniformMatrix3fv(this.addr,!1,_f),Ft(t,i)}}function F_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ut(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,i))return;xf.set(i),n.uniformMatrix4fv(this.addr,!1,xf),Ft(t,i)}}function B_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function k_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;n.uniform2iv(this.addr,e),Ft(t,e)}}function z_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;n.uniform3iv(this.addr,e),Ft(t,e)}}function G_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;n.uniform4iv(this.addr,e),Ft(t,e)}}function V_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function H_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;n.uniform2uiv(this.addr,e),Ft(t,e)}}function $_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;n.uniform3uiv(this.addr,e),Ft(t,e)}}function W_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;n.uniform4uiv(this.addr,e),Ft(t,e)}}function Bl(n){return n.version===0&&(n.compareFunction=gh,n.needsUpdate=!0),n}function X_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Bl(Ff):r=Uf,t.setTexture2D(e||r,s)}function q_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||zf,s)}function j_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Bl(Bf):r=Gf,t.setTextureCube(e||r,s)}function Y_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||kf,s)}function Z_(n){switch(n){case 5126:return I_;case 35664:return L_;case 35665:return D_;case 35666:return N_;case 35674:return O_;case 35675:return U_;case 35676:return F_;case 5124:case 35670:return B_;case 35667:case 35671:return k_;case 35668:case 35672:return z_;case 35669:case 35673:return G_;case 5125:return V_;case 36294:return H_;case 36295:return $_;case 36296:return W_;case 35678:case 36198:case 36298:case 36306:case 35682:return X_;case 35679:case 36299:case 36307:return q_;case 35680:case 36300:case 36308:case 36293:return j_;case 36289:case 36303:case 36311:case 36292:return Y_}}function J_(n,e){n.uniform1fv(this.addr,e)}function K_(n,e){let t=er(e,this.size,2);n.uniform2fv(this.addr,t)}function Q_(n,e){let t=er(e,this.size,3);n.uniform3fv(this.addr,t)}function ey(n,e){let t=er(e,this.size,4);n.uniform4fv(this.addr,t)}function ty(n,e){let t=er(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function ny(n,e){let t=er(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function iy(n,e){let t=er(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function sy(n,e){n.uniform1iv(this.addr,e)}function ry(n,e){n.uniform2iv(this.addr,e)}function ay(n,e){n.uniform3iv(this.addr,e)}function oy(n,e){n.uniform4iv(this.addr,e)}function ly(n,e){n.uniform1uiv(this.addr,e)}function cy(n,e){n.uniform2uiv(this.addr,e)}function hy(n,e){n.uniform3uiv(this.addr,e)}function uy(n,e){n.uniform4uiv(this.addr,e)}function dy(n,e,t){let i=this.cache,s=e.length,r=Fl(t,s);Ut(i,r)||(n.uniform1iv(this.addr,r),Ft(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Bl(Ff):a=Uf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function fy(n,e,t){let i=this.cache,s=e.length,r=Fl(t,s);Ut(i,r)||(n.uniform1iv(this.addr,r),Ft(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||zf,r[a])}function py(n,e,t){let i=this.cache,s=e.length,r=Fl(t,s);Ut(i,r)||(n.uniform1iv(this.addr,r),Ft(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Bl(Bf):a=Gf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function my(n,e,t){let i=this.cache,s=e.length,r=Fl(t,s);Ut(i,r)||(n.uniform1iv(this.addr,r),Ft(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||kf,r[a])}function gy(n){switch(n){case 5126:return J_;case 35664:return K_;case 35665:return Q_;case 35666:return ey;case 35674:return ty;case 35675:return ny;case 35676:return iy;case 5124:case 35670:return sy;case 35667:case 35671:return ry;case 35668:case 35672:return ay;case 35669:case 35673:return oy;case 5125:return ly;case 36294:return cy;case 36295:return hy;case 36296:return uy;case 35678:case 36198:case 36298:case 36306:case 35682:return dy;case 35679:case 36299:case 36307:return fy;case 35680:case 36300:case 36308:case 36293:return py;case 36289:case 36303:case 36311:case 36292:return my}}var Oh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Z_(t.type)}},Uh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gy(t.type)}},Fh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Dh=/(\w+)(\])?(\[|\.)?/g;function vf(n,e){n.seq.push(e),n.map[e.id]=e}function xy(n,e,t){let i=n.name,s=i.length;for(Dh.lastIndex=0;;){let r=Dh.exec(i),a=Dh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){vf(t,c===void 0?new Oh(o,n,e):new Uh(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new Fh(o),vf(t,f)),t=f}}}var Qs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);xy(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Mf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var _y=37297,yy=0;function vy(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var bf=new Je;function My(n){ut._getMatrix(bf,ut.workingColorSpace,n);let e=`mat3( ${bf.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(n)){case Cr:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Sf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+vy(n.getShaderSource(e),o)}else return r}function by(n,e){let t=My(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Sy={[Qc]:"Linear",[eh]:"Reinhard",[th]:"Cineon",[nh]:"ACESFilmic",[sh]:"AgX",[rh]:"Neutral",[ih]:"Custom"};function Ey(n,e){let t=Sy[e];return t===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Nl=new q;function Ty(){ut.getLuminanceCoefficients(Nl);let n=Nl.x.toFixed(4),e=Nl.y.toFixed(4),t=Nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ay(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ua).join(`
`)}function wy(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Ry(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ua(n){return n!==""}function Ef(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Tf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Cy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bh(n){return n.replace(Cy,Py)}function Py(n,e){let t=ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Bh(t)}var Iy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Af(n){return n.replace(Iy,Ly)}function Ly(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var Dy={[na]:"SHADOWMAP_TYPE_PCF",[Ys]:"SHADOWMAP_TYPE_VSM"};function Ny(n){return Dy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Oy={[Js]:"ENVMAP_MODE_REFRACTION"};function Uy(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Oy[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Fy={[Kc]:"ENVMAP_BLENDING_MULTIPLY",[Bd]:"ENVMAP_BLENDING_MIX",[kd]:"ENVMAP_BLENDING_ADD"};function By(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Fy[n.combine]||"ENVMAP_BLENDING_NONE"}function ky(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Ny(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=Uy(t),f=By(t),p=Ay(t),m=wy(r),_=s.createProgram(),b,x,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ua).join(`
`),b.length>0&&(b+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ua).join(`
`),x.length>0&&(x+=`
`)):(b=[wf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ua).join(`
`),x=[wf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Jn?"#define TONE_MAPPING":"",t.toneMapping!==Jn?ot.tonemapping_pars_fragment:"",t.toneMapping!==Jn?Ey("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,by("linearToOutputTexel",t.outputColorSpace),Ty(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ua).join(`
`)),a=Bh(a),a=Ef(a,t),a=Tf(a,t),o=Bh(o),o=Ef(o,t),o=Tf(o,t),a=Af(a),o=Af(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,b=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,x=["#define varying in",t.glslVersion===xh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let M=g+b+a,T=g+x+o,E=Mf(s,s.VERTEX_SHADER,M),P=Mf(s,s.FRAGMENT_SHADER,T);s.attachShader(_,E),s.attachShader(_,P),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(D){if(n.debug.checkShaderErrors){let z=s.getProgramInfoLog(_)||"",Y=s.getShaderInfoLog(E)||"",N=s.getShaderInfoLog(P)||"",L=z.trim(),j=Y.trim(),J=N.trim(),Z=!0,ae=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,E,P);else{let X=Sf(s,E,"vertex"),ee=Sf(s,P,"fragment");je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+L+`
`+X+`
`+ee)}else L!==""?Xe("WebGLProgram: Program Info Log:",L):(j===""||J==="")&&(ae=!1);ae&&(D.diagnostics={runnable:Z,programLog:L,vertexShader:{log:j,prefix:b},fragmentShader:{log:J,prefix:x}})}s.deleteShader(E),s.deleteShader(P),y=new Qs(s,_),S=Ry(s,_)}let y;this.getUniforms=function(){return y===void 0&&R(this),y};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(_,_y)),F},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=yy++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=P,this}var zy=0,kh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new zh(e),t.set(e,i)),i}},zh=class{constructor(e){this.id=zy++,this.code=e,this.usedTimes=0}};function Gy(n){return n===Bi||n===la||n===ca}function Vy(n,e,t,i,s,r){let a=new zs,o=new kh,l=new Set,c=[],d=new Map,f=i.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(y){return l.add(y),y===0?"uv":`uv${y}`}function _(y,S,F,D,z,Y){let N=D.fog,L=z.geometry,j=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?D.environment:null,J=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,Z=e.get(y.envMap||j,J),ae=p[y.type],X=i.precision;y.precision!==null&&(X=i.getMaxPrecision(y.precision),X!==y.precision&&Xe("WebGLProgram.getParameters:",y.precision,"not supported, using",X,"instead."));let ee=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,le=ee!==void 0?ee.length:0,Se=0;L.morphAttributes.position!==void 0&&(Se=1),L.morphAttributes.normal!==void 0&&(Se=2),L.morphAttributes.color!==void 0&&(Se=3);let Te,se,_e,he;if(ae){let Ee=Qn[ae];Te=Ee.vertexShader,se=Ee.fragmentShader}else{Te=y.vertexShader,se=y.fragmentShader;let Ee=o.getVertexShaderStage(y),nt=o.getFragmentShaderStage(y);o.update(y,Ee,nt),_e=Ee.id,he=nt.id}let ge=n.getRenderTarget(),Me=n.state.buffers.depth.getReversed(),Ae=z.isInstancedMesh===!0,Ze=z.isBatchedMesh===!0,Oe=!!y.map,Ue=!!y.matcap,Ce=!!Z,ne=Ce&&Z.isPMREMTexture===!0,re=!!y.aoMap,de=!!y.lightMap,pe=!!y.bumpMap&&y.wireframe===!1,xe=!!y.normalMap,Fe=!!y.displacementMap,Ie=!!y.emissiveMap,qe=!!y.metalnessMap,Ye=!!y.roughnessMap,st=y.anisotropy>0,$=y.clearcoat>0,lt=y.diffuseRoughness>0,tt=y.dispersion>0,vt=y.retroreflectivity>0,we=y.iridescence>0,wt=y.sheen>0,We=y.transmission>0,G=st&&!!y.anisotropyMap,u=$&&!!y.clearcoatMap,h=$&&!!y.clearcoatNormalMap,v=$&&!!y.clearcoatRoughnessMap,I=lt&&!!y.diffuseRoughnessMap,w=we&&!!y.iridescenceMap,V=we&&!!y.iridescenceThicknessMap,B=wt&&!!y.sheenColorMap,U=wt&&!!y.sheenRoughnessMap,O=!!y.specularMap,ie=!!y.specularColorMap,A=!!y.specularIntensityMap,k=We&&!!y.transmissionMap,H=We&&!!y.thicknessMap,ue=!!y.gradientMap,ce=!!y.alphaMap,fe=y.alphaTest>0,ye=!!y.alphaHash,Be=!!y.extensions,me=Jn;y.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&(me=n.toneMapping);let Le=ne?Z.isCompressedCubeTexture?Z.image[0].mipmaps:Z.mipmaps:null,$e={shaderID:ae,shaderType:y.type,shaderName:y.name,vertexShader:Te,fragmentShader:se,defines:y.defines,customVertexShaderID:_e,customFragmentShaderID:he,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:X,batching:Ze,batchingColor:Ze&&z._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&z.instanceColor!==null,instancingMorph:Ae&&z.morphTexture!==null,outputColorSpace:ge===null?n.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Oe,matcap:Ue,envMap:Ce,envMapMode:Ce&&Z.mapping,envMapPMREM:ne,envMapMaxLod:ne?Le.length-1:null,envMapSize:ne?Le[0].width:null,aoMap:re,lightMap:de,bumpMap:pe,normalMap:xe,displacementMap:Fe,emissiveMap:Ie,normalMapObjectSpace:xe&&y.normalMapType===Vd,normalMapTangentSpace:xe&&y.normalMapType===Ll,packedNormalMap:xe&&y.normalMapType===Ll&&Gy(y.normalMap.format),metalnessMap:qe,roughnessMap:Ye,anisotropy:st,anisotropyMap:G,clearcoat:$,clearcoatMap:u,clearcoatNormalMap:h,clearcoatRoughnessMap:v,diffuseRoughness:lt,diffuseRoughnessMap:I,dispersion:tt,retroreflection:vt,iridescence:we,iridescenceMap:w,iridescenceThicknessMap:V,sheen:wt,sheenColorMap:B,sheenRoughnessMap:U,specularMap:O,specularColorMap:ie,specularIntensityMap:A,transmission:We,transmissionMap:k,thicknessMap:H,gradientMap:ue,opaque:y.transparent===!1&&y.blending===Zs&&y.alphaToCoverage===!1,alphaMap:ce,alphaTest:fe,alphaHash:ye,combine:y.combine,mapUv:Oe&&m(y.map.channel),aoMapUv:re&&m(y.aoMap.channel),lightMapUv:de&&m(y.lightMap.channel),bumpMapUv:pe&&m(y.bumpMap.channel),normalMapUv:xe&&m(y.normalMap.channel),displacementMapUv:Fe&&m(y.displacementMap.channel),emissiveMapUv:Ie&&m(y.emissiveMap.channel),metalnessMapUv:qe&&m(y.metalnessMap.channel),roughnessMapUv:Ye&&m(y.roughnessMap.channel),anisotropyMapUv:G&&m(y.anisotropyMap.channel),clearcoatMapUv:u&&m(y.clearcoatMap.channel),clearcoatNormalMapUv:h&&m(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:v&&m(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:I&&m(y.diffuseRoughnessMap.channel),iridescenceMapUv:w&&m(y.iridescenceMap.channel),iridescenceThicknessMapUv:V&&m(y.iridescenceThicknessMap.channel),sheenColorMapUv:B&&m(y.sheenColorMap.channel),sheenRoughnessMapUv:U&&m(y.sheenRoughnessMap.channel),specularMapUv:O&&m(y.specularMap.channel),specularColorMapUv:ie&&m(y.specularColorMap.channel),specularIntensityMapUv:A&&m(y.specularIntensityMap.channel),transmissionMapUv:k&&m(y.transmissionMap.channel),thicknessMapUv:H&&m(y.thicknessMap.channel),alphaMapUv:ce&&m(y.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(xe||st),vertexNormals:!!L.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!L.attributes.uv&&(Oe||ce),fog:!!N,useFog:y.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||L.attributes.normal===void 0&&xe===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Me,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:Se,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:Y.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:me,decodeVideoTexture:Oe&&y.map.isVideoTexture===!0&&ut.getTransfer(y.map.colorSpace)===_t,decodeVideoTextureEmissive:Ie&&y.emissiveMap.isVideoTexture===!0&&ut.getTransfer(y.emissiveMap.colorSpace)===_t,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===In,flipSided:y.side===en,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Be&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&y.extensions.multiDraw===!0||Ze)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return $e.vertexUv1s=l.has(1),$e.vertexUv2s=l.has(2),$e.vertexUv3s=l.has(3),l.clear(),$e}function b(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let F in y.defines)S.push(F),S.push(y.defines[F]);return y.isRawShaderMaterial===!1&&(x(S,y),g(S,y),S.push(n.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function x(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapPMREM),y.push(S.envMapMaxLod),y.push(S.envMapSize),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.diffuseRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.numSunLights),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numSunLightShadows),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.numLightProbeGrids),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function g(y,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function M(y){let S=p[y.type],F;if(S){let D=Qn[S];F=lf.clone(D.uniforms)}else F=y.uniforms;return F}function T(y,S){let F=d.get(S);return F!==void 0?++F.usedTimes:(F=new ky(n,S,y,s),c.push(F),d.set(S,F)),F}function E(y){if(--y.usedTimes===0){let S=c.indexOf(y);c[S]=c[c.length-1],c.pop(),d.delete(y.cacheKey),y.destroy()}}function P(y){o.remove(y)}function R(){o.dispose()}return{getParameters:_,getProgramCacheKey:b,getUniforms:M,acquireProgram:T,releaseProgram:E,releaseShaderCache:P,programs:c,dispose:R}}function Hy(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function $y(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Rf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Cf(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(p){let m=0;return p.isInstancedMesh&&(m+=2),p.isSkinnedMesh&&(m+=1),m}function o(p,m,_,b,x,g){let M=n[e];return M===void 0?(M={id:p.id,object:p,geometry:m,material:_,materialVariant:a(p),groupOrder:b,renderOrder:p.renderOrder,z:x,group:g},n[e]=M):(M.id=p.id,M.object=p,M.geometry=m,M.material=_,M.materialVariant=a(p),M.groupOrder=b,M.renderOrder=p.renderOrder,M.z=x,M.group=g),e++,M}function l(p,m,_,b,x,g,M){M.reversedDepth===!0&&(x=-x);let T=o(p,m,_,b,x,g);_.transmission>0?i.push(T):_.transparent===!0?s.push(T):t.push(T)}function c(p,m,_,b,x,g){let M=o(p,m,_,b,x,g);_.transmission>0?i.unshift(M):_.transparent===!0?s.unshift(M):t.unshift(M)}function d(p,m){t.length>1&&t.sort(p||$y),i.length>1&&i.sort(m||Rf),s.length>1&&s.sort(m||Rf)}function f(){for(let p=e,m=n.length;p<m;p++){let _=n[p];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:d}}function Wy(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Cf,n.set(i,[a])):s>=r.length?(a=new Cf,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Xy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new q,color:new at};break;case"SpotLight":t={position:new q,direction:new q,color:new at,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new at,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new at,groundColor:new at};break;case"RectAreaLight":t={color:new at,position:new q,halfWidth:new q,halfHeight:new q};break}return n[e.id]=t,t}}}function qy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var jy=0;function Yy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Zy(n){let e=new Xy,t=qy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new q);let s=new q,r=new bt,a=new bt;function o(c){let d=0,f=0,p=0;for(let Y=0;Y<9;Y++)i.probe[Y].set(0,0,0);let m=0,_=0,b=0,x=0,g=0,M=0,T=0,E=0,P=0,R=0,y=0,S=0,F=0,D=0;c.sort(Yy);for(let Y=0,N=c.length;Y<N;Y++){let L=c[Y],j=L.color,J=L.intensity,Z=L.distance,ae=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Bi?ae=L.shadow.map.texture:ae=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)d+=j.r*J,f+=j.g*J,p+=j.b*J;else if(L.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(L.sh.coefficients[X],J);D++}else if(L.isSunLight){let X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let ee=L.shadow,le=t.get(L);le.shadowIntensity=ee.intensity,le.shadowBias=ee.bias,le.shadowNormalBias=ee.normalBias,le.shadowRadius=ee.radius,le.shadowMapSize.copy(ee.mapSize).multiply(ee.getFrameExtents()),i.sunShadow[_]=le,i.sunShadowMap[_]=ae;let Se=ee.getViewportCount();for(let Te=0;Te<Se;Te++)i.sunShadowMatrix[b+Te]=ee.getMatrix(Te),i.sunShadowCascade[b+Te]=ee._cascadeData[Te];b+=Se,_++}i.sun[m]=X,m++}else if(L.isDirectionalLight){let X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let ee=L.shadow,le=t.get(L);le.shadowIntensity=ee.intensity,le.shadowBias=ee.bias,le.shadowNormalBias=ee.normalBias,le.shadowRadius=ee.radius,le.shadowMapSize=ee.mapSize,i.directionalShadow[x]=le,i.directionalShadowMap[x]=ae,i.directionalShadowMatrix[x]=L.shadow.matrix,P++}i.directional[x]=X,x++}else if(L.isSpotLight){let X=e.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(j).multiplyScalar(J),X.distance=Z,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,i.spot[M]=X;let ee=L.shadow;if(L.map&&(i.spotLightMap[S]=L.map,S++,ee.updateMatrices(L),L.castShadow&&F++),i.spotLightMatrix[M]=ee.matrix,L.castShadow){let le=t.get(L);le.shadowIntensity=ee.intensity,le.shadowBias=ee.bias,le.shadowNormalBias=ee.normalBias,le.shadowRadius=ee.radius,le.shadowMapSize=ee.mapSize,i.spotShadow[M]=le,i.spotShadowMap[M]=ae,y++}M++}else if(L.isRectAreaLight){let X=e.get(L);X.color.copy(j).multiplyScalar(J),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),i.rectArea[T]=X,T++}else if(L.isPointLight){let X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),X.distance=L.distance,X.decay=L.decay,L.castShadow){let ee=L.shadow,le=t.get(L);le.shadowIntensity=ee.intensity,le.shadowBias=ee.bias,le.shadowNormalBias=ee.normalBias,le.shadowRadius=ee.radius,le.shadowMapSize=ee.mapSize,le.shadowCameraNear=ee.camera.near,le.shadowCameraFar=ee.camera.far,i.pointShadow[g]=le,i.pointShadowMap[g]=ae,i.pointShadowMatrix[g]=L.shadow.matrix,R++}i.point[g]=X,g++}else if(L.isHemisphereLight){let X=e.get(L);X.skyColor.copy(L.color).multiplyScalar(J),X.groundColor.copy(L.groundColor).multiplyScalar(J),i.hemi[E]=X,E++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=De.LTC_FLOAT_1,i.rectAreaLTC2=De.LTC_FLOAT_2):(i.rectAreaLTC1=De.LTC_HALF_1,i.rectAreaLTC2=De.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=f,i.ambient[2]=p;let z=i.hash;(z.sunLength!==m||z.directionalLength!==x||z.pointLength!==g||z.spotLength!==M||z.rectAreaLength!==T||z.hemiLength!==E||z.numSunShadows!==_||z.numDirectionalShadows!==P||z.numPointShadows!==R||z.numSpotShadows!==y||z.numSpotMaps!==S||z.numLightProbes!==D)&&(i.sun.length=m,i.directional.length=x,i.spot.length=M,i.rectArea.length=T,i.point.length=g,i.hemi.length=E,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=P,i.directionalShadowMap.length=P,i.directionalShadowMatrix.length=P,i.pointShadow.length=R,i.pointShadowMap.length=R,i.pointShadowMatrix.length=R,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+S-F,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=F,i.numLightProbes=D,z.sunLength=m,z.directionalLength=x,z.pointLength=g,z.spotLength=M,z.rectAreaLength=T,z.hemiLength=E,z.numSunShadows=_,z.numDirectionalShadows=P,z.numPointShadows=R,z.numSpotShadows=y,z.numSpotMaps=S,z.numLightProbes=D,i.version=jy++)}function l(c,d){let f=0,p=0,m=0,_=0,b=0,x=0,g=d.matrixWorldInverse;for(let M=0,T=c.length;M<T;M++){let E=c[M];if(E.isSunLight){let P=i.sun[f];P.direction.setFromMatrixPosition(E.matrixWorld),P.direction.transformDirection(g),f++}else if(E.isDirectionalLight){let P=i.directional[p];P.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(g),p++}else if(E.isSpotLight){let P=i.spot[_];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(g),P.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(g),_++}else if(E.isRectAreaLight){let P=i.rectArea[b];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(g),a.identity(),r.copy(E.matrixWorld),r.premultiply(g),a.extractRotation(r),P.halfWidth.set(E.width*.5,0,0),P.halfHeight.set(0,E.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),b++}else if(E.isPointLight){let P=i.point[m];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(g),m++}else if(E.isHemisphereLight){let P=i.hemi[x];P.direction.setFromMatrixPosition(E.matrixWorld),P.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:i}}function Pf(n){let e=new Zy(n),t=[],i=[],s=[];function r(f){d.camera=f,t.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){i.push(f)}function l(){e.setup(t),s.sort((f,p)=>f.priority-p.priority||f.id-p.id)}function c(f){e.setupView(t,f)}let d={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Jy(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Pf(n),e.set(s,[o])):r>=a.length?(o=new Pf(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Ky=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qy=`uniform sampler2D shadow_pass;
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
}`,ev=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],tv=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],If=new bt,ha=new q,Nh=new q;function nv(n,e,t){let i=new Pi,s=new be,r=new be,a=new At,o=new Lo,l=new Do,c={},d=t.maxTextureSize,f={[Fi]:en,[en]:Fi,[In]:In},p=new Zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:Ky,fragmentShader:Qy}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let _=new ln;_.setAttribute("position",new Cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Pn(_,p),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=na;let g=this.type;this.render=function(R,y,S){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||R.length===0)return;this.type===yd&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=na);let F=n.getRenderTarget(),D=n.getActiveCubeFace(),z=n.getActiveMipmapLevel(),Y=n.state;Y.setBlending(ss),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let N=g!==this.type;N&&y.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(j=>j.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,j=R.length;L<j;L++){let J=R[L],Z=J.shadow;if(Z===void 0){Xe("WebGLShadowMap:",J,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let ae=Z.getFrameExtents();s.multiply(ae),r.copy(Z.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/ae.x),s.x=r.x*ae.x,Z.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/ae.y),s.y=r.y*ae.y,Z.mapSize.y=r.y));let X=n.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=X,Z.map===null||N===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===Ys){if(J.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new yn(s.x,s.y,{format:Bi,type:Gn,minFilter:Qt,magFilter:Qt,generateMipmaps:!1}),Z.map.texture.name=J.name+".shadowMap",Z.map.depthTexture=new gi(s.x,s.y,zn),Z.map.depthTexture.name=J.name+".shadowMapDepth",Z.map.depthTexture.format=fi,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=Gt,Z.map.depthTexture.magFilter=Gt}else J.isPointLight?(Z.map=new da(s.x),Z.map.depthTexture=new Ur(s.x,kn)):(Z.map=new yn(s.x,s.y),Z.map.depthTexture=new gi(s.x,s.y,kn)),Z.map.depthTexture.name=J.name+".shadowMap",Z.map.depthTexture.format=fi,this.type===na?(Z.map.depthTexture.compareFunction=X?mh:ph,Z.map.depthTexture.minFilter=Qt,Z.map.depthTexture.magFilter=Qt):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=Gt,Z.map.depthTexture.magFilter=Gt);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==s.x||Z.map.height!==s.y)&&Z.map.setSize(s.x,s.y);let ee=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();J.isPointLight!==!0&&Z.updateMatrices(J,S);let le=(Z.camera.layers.mask&4294967294)!==0?Z.camera.layers:S.layers;for(let Se=0;Se<ee;Se++){let Te=Z.getCamera(Se);if(J.isPointLight){let se=Z.camera,_e=Z.matrix,he=J.distance||se.far;he!==se.far&&(se.far=he,se.updateProjectionMatrix()),ha.setFromMatrixPosition(J.matrixWorld),se.position.copy(ha),Nh.copy(se.position),Nh.add(ev[Se]),se.up.copy(tv[Se]),se.lookAt(Nh),se.updateMatrixWorld(),_e.makeTranslation(-ha.x,-ha.y,-ha.z),If.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(If,se.coordinateSystem,se.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)n.setRenderTarget(Z.map,Se),n.clear();else{Se===0&&(n.setRenderTarget(Z.map),n.clear());let se=Z.getViewport(Se);a.set(r.x*se.x,r.y*se.y,r.x*se.z,r.y*se.w),Y.viewport(a)}i=Z.getFrustum(Se),E(y,S,Te,J,le,this.type)}Z.isPointLightShadow!==!0&&this.type===Ys&&M(Z,S),Z.needsUpdate=!1}g=this.type,x.needsUpdate=!1,n.setRenderTarget(F,D,z)};function M(R,y){let S=e.update(b);p.defines.VSM_SAMPLES!==R.blurSamples&&(p.defines.VSM_SAMPLES=R.blurSamples,m.defines.VSM_SAMPLES=R.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),R.mapPass===null?R.mapPass=new yn(s.x,s.y,{format:Bi,type:Gn}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),p.uniforms.shadow_pass.value=R.map.depthTexture,p.uniforms.resolution.value.set(R.map.width,R.map.height),p.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(y,null,S,p,b,null),m.uniforms.shadow_pass.value=R.mapPass.texture,m.uniforms.resolution.value.set(R.map.width,R.map.height),m.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(y,null,S,m,b,null)}function T(R,y,S,F){let D=null,z=S.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(z!==void 0)D=z;else if(D=S.isPointLight===!0?l:o,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let Y=D.uuid,N=y.uuid,L=c[Y];L===void 0&&(L={},c[Y]=L);let j=L[N];j===void 0&&(j=D.clone(),L[N]=j,y.addEventListener("dispose",P)),D=j}if(D.visible=y.visible,D.wireframe=y.wireframe,F===Ys?D.side=y.shadowSide!==null?y.shadowSide:y.side:D.side=y.shadowSide!==null?y.shadowSide:f[y.side],D.alphaMap=y.alphaMap,D.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,D.map=y.map,D.clipShadows=y.clipShadows,D.clippingPlanes=y.clippingPlanes,D.clipIntersection=y.clipIntersection,D.displacementMap=y.displacementMap,D.displacementScale=y.displacementScale,D.displacementBias=y.displacementBias,D.wireframeLinewidth=y.wireframeLinewidth,D.linewidth=y.linewidth,S.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let Y=n.properties.get(D);Y.light=S}return D}function E(R,y,S,F,D,z){if(R.visible===!1)return;if(R.layers.test(D)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&z===Ys)&&(!R.frustumCulled||R.intersectsFrustum(i))){R.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,R.matrixWorld);let L=e.update(R),j=R.material;if(Array.isArray(j)){let J=L.groups;for(let Z=0,ae=J.length;Z<ae;Z++){let X=J[Z],ee=j[X.materialIndex];if(ee&&ee.visible){let le=T(R,ee,F,z);R.onBeforeShadow(n,R,y,S,L,le,X),n.renderBufferDirect(S,null,L,le,R,X),R.onAfterShadow(n,R,y,S,L,le,X)}}}else if(j.visible){let J=T(R,j,F,z);R.onBeforeShadow(n,R,y,S,L,J,null),n.renderBufferDirect(S,null,L,J,R,null),R.onAfterShadow(n,R,y,S,L,J,null)}}let N=R.children;for(let L=0,j=N.length;L<j;L++)E(N[L],y,S,F,D,z)}function P(R){R.target.removeEventListener("dispose",P);for(let S in c){let F=c[S],D=R.target.uuid;D in F&&(F[D].dispose(),delete F[D])}}}function iv(n,e){function t(){let A=!1,k=new At,H=null,ue=new At(0,0,0,0);return{setMask:function(ce){H!==ce&&!A&&(n.colorMask(ce,ce,ce,ce),H=ce)},setLocked:function(ce){A=ce},setClear:function(ce,fe,ye,Be,me){me===!0&&(ce*=Be,fe*=Be,ye*=Be),k.set(ce,fe,ye,Be),ue.equals(k)===!1&&(n.clearColor(ce,fe,ye,Be),ue.copy(k))},reset:function(){A=!1,H=null,ue.set(-1,0,0,0)}}}function i(){let A=!1,k=!1,H=null,ue=null,ce=null;return{setReversed:function(fe){if(k!==fe){let ye=e.get("EXT_clip_control");fe?ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.ZERO_TO_ONE_EXT):ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.NEGATIVE_ONE_TO_ONE_EXT),k=fe;let Be=ce;ce=null,this.setClear(Be)}},getReversed:function(){return k},setTest:function(fe){fe?Me(n.DEPTH_TEST):Ae(n.DEPTH_TEST)},setMask:function(fe){H!==fe&&!A&&(n.depthMask(fe),H=fe)},setFunc:function(fe){if(k&&(fe=Qd[fe]),ue!==fe){switch(fe){case ro:n.depthFunc(n.NEVER);break;case ao:n.depthFunc(n.ALWAYS);break;case oo:n.depthFunc(n.LESS);break;case Os:n.depthFunc(n.LEQUAL);break;case lo:n.depthFunc(n.EQUAL);break;case co:n.depthFunc(n.GEQUAL);break;case ho:n.depthFunc(n.GREATER);break;case uo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ue=fe}},setLocked:function(fe){A=fe},setClear:function(fe){ce!==fe&&(ce=fe,k&&(fe=1-fe),n.clearDepth(fe))},reset:function(){A=!1,H=null,ue=null,ce=null,k=!1}}}function s(){let A=!1,k=null,H=null,ue=null,ce=null,fe=null,ye=null,Be=null,me=null;return{setTest:function(Le){A||(Le?Me(n.STENCIL_TEST):Ae(n.STENCIL_TEST))},setMask:function(Le){k!==Le&&!A&&(n.stencilMask(Le),k=Le)},setFunc:function(Le,$e,Ee){(H!==Le||ue!==$e||ce!==Ee)&&(n.stencilFunc(Le,$e,Ee),H=Le,ue=$e,ce=Ee)},setOp:function(Le,$e,Ee){(fe!==Le||ye!==$e||Be!==Ee)&&(n.stencilOp(Le,$e,Ee),fe=Le,ye=$e,Be=Ee)},setLocked:function(Le){A=Le},setClear:function(Le){me!==Le&&(n.clearStencil(Le),me=Le)},reset:function(){A=!1,k=null,H=null,ue=null,ce=null,fe=null,ye=null,Be=null,me=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,d={},f={},p={},m=new WeakMap,_=[],b=null,x=!1,g=null,M=null,T=null,E=null,P=null,R=null,y=null,S=new at(0,0,0),F=0,D=!1,z=null,Y=null,N=null,L=null,j=null,J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,ae=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(X)[1]),Z=ae>=1):X.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),Z=ae>=2);let ee=null,le={},Se=n.getParameter(n.SCISSOR_BOX),Te=n.getParameter(n.VIEWPORT),se=new At().fromArray(Se),_e=new At().fromArray(Te);function he(A,k,H,ue){let ce=new Uint8Array(4),fe=n.createTexture();n.bindTexture(A,fe),n.texParameteri(A,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(A,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ye=0;ye<H;ye++)A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY?n.texImage3D(k,0,n.RGBA,1,1,ue,0,n.RGBA,n.UNSIGNED_BYTE,ce):n.texImage2D(k+ye,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ce);return fe}let ge={};ge[n.TEXTURE_2D]=he(n.TEXTURE_2D,n.TEXTURE_2D,1),ge[n.TEXTURE_CUBE_MAP]=he(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[n.TEXTURE_2D_ARRAY]=he(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ge[n.TEXTURE_3D]=he(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Me(n.DEPTH_TEST),a.setFunc(Os),pe(!1),xe(Xc),Me(n.CULL_FACE),re(ss);function Me(A){d[A]!==!0&&(n.enable(A),d[A]=!0)}function Ae(A){d[A]!==!1&&(n.disable(A),d[A]=!1)}function Ze(A,k){return p[A]!==k?(n.bindFramebuffer(A,k),p[A]=k,A===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=k),A===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=k),!0):!1}function Oe(A,k){let H=_,ue=!1;if(A){H=m.get(k),H===void 0&&(H=[],m.set(k,H));let ce=A.textures;if(H.length!==ce.length||H[0]!==n.COLOR_ATTACHMENT0){for(let fe=0,ye=ce.length;fe<ye;fe++)H[fe]=n.COLOR_ATTACHMENT0+fe;H.length=ce.length,ue=!0}}else H[0]!==n.BACK&&(H[0]=n.BACK,ue=!0);ue&&n.drawBuffers(H)}function Ue(A){return b!==A?(n.useProgram(A),b=A,!0):!1}let Ce={[rs]:n.FUNC_ADD,[Md]:n.FUNC_SUBTRACT,[bd]:n.FUNC_REVERSE_SUBTRACT};Ce[Sd]=n.MIN,Ce[Ed]=n.MAX;let ne={[Td]:n.ZERO,[Ad]:n.ONE,[wd]:n.SRC_COLOR,[Zc]:n.SRC_ALPHA,[Dd]:n.SRC_ALPHA_SATURATE,[Id]:n.DST_COLOR,[Cd]:n.DST_ALPHA,[Rd]:n.ONE_MINUS_SRC_COLOR,[Jc]:n.ONE_MINUS_SRC_ALPHA,[Ld]:n.ONE_MINUS_DST_COLOR,[Pd]:n.ONE_MINUS_DST_ALPHA,[Nd]:n.CONSTANT_COLOR,[Od]:n.ONE_MINUS_CONSTANT_COLOR,[Ud]:n.CONSTANT_ALPHA,[Fd]:n.ONE_MINUS_CONSTANT_ALPHA};function re(A,k,H,ue,ce,fe,ye,Be,me,Le){if(A===ss){x===!0&&(Ae(n.BLEND),x=!1);return}if(x===!1&&(Me(n.BLEND),x=!0),A!==vd){if(A!==g||Le!==D){if((M!==rs||P!==rs)&&(n.blendEquation(n.FUNC_ADD),M=rs,P=rs),Le)switch(A){case Zs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qc:n.blendFunc(n.ONE,n.ONE);break;case jc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Yc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:je("WebGLState: Invalid blending: ",A);break}else switch(A){case Zs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case jc:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yc:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",A);break}T=null,E=null,R=null,y=null,S.set(0,0,0),F=0,g=A,D=Le}return}ce=ce||k,fe=fe||H,ye=ye||ue,(k!==M||ce!==P)&&(n.blendEquationSeparate(Ce[k],Ce[ce]),M=k,P=ce),(H!==T||ue!==E||fe!==R||ye!==y)&&(n.blendFuncSeparate(ne[H],ne[ue],ne[fe],ne[ye]),T=H,E=ue,R=fe,y=ye),(Be.equals(S)===!1||me!==F)&&(n.blendColor(Be.r,Be.g,Be.b,me),S.copy(Be),F=me),g=A,D=!1}function de(A,k){A.side===In?Ae(n.CULL_FACE):Me(n.CULL_FACE);let H=A.side===en;k&&(H=!H),pe(H),A.blending===Zs&&A.transparent===!1?re(ss):re(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),a.setFunc(A.depthFunc),a.setTest(A.depthTest),a.setMask(A.depthWrite),r.setMask(A.colorWrite);let ue=A.stencilWrite;o.setTest(ue),ue&&(o.setMask(A.stencilWriteMask),o.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),o.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),Ie(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?Me(n.SAMPLE_ALPHA_TO_COVERAGE):Ae(n.SAMPLE_ALPHA_TO_COVERAGE)}function pe(A){z!==A&&(A?n.frontFace(n.CW):n.frontFace(n.CCW),z=A)}function xe(A){A!==xd?(Me(n.CULL_FACE),A!==Y&&(A===Xc?n.cullFace(n.BACK):A===_d?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ae(n.CULL_FACE),Y=A}function Fe(A){A!==N&&(Z&&n.lineWidth(A),N=A)}function Ie(A,k,H){A?(Me(n.POLYGON_OFFSET_FILL),(L!==k||j!==H)&&(L=k,j=H,a.getReversed()&&(k=-k,H=-H),n.polygonOffset(k,H))):Ae(n.POLYGON_OFFSET_FILL)}function qe(A){A?Me(n.SCISSOR_TEST):Ae(n.SCISSOR_TEST)}function Ye(A){A===void 0&&(A=n.TEXTURE0+J-1),ee!==A&&(n.activeTexture(A),ee=A)}function st(A,k,H){H===void 0&&(ee===null?H=n.TEXTURE0+J-1:H=ee);let ue=le[H];ue===void 0&&(ue={type:void 0,texture:void 0},le[H]=ue),(ue.type!==A||ue.texture!==k)&&(ee!==H&&(n.activeTexture(H),ee=H),n.bindTexture(A,k||ge[A]),ue.type=A,ue.texture=k)}function $(){let A=le[ee];A!==void 0&&A.type!==void 0&&(n.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function lt(){try{n.compressedTexImage2D(...arguments)}catch(A){je("WebGLState:",A)}}function tt(){try{n.compressedTexImage3D(...arguments)}catch(A){je("WebGLState:",A)}}function vt(){try{n.texSubImage2D(...arguments)}catch(A){je("WebGLState:",A)}}function we(){try{n.texSubImage3D(...arguments)}catch(A){je("WebGLState:",A)}}function wt(){try{n.compressedTexSubImage2D(...arguments)}catch(A){je("WebGLState:",A)}}function We(){try{n.compressedTexSubImage3D(...arguments)}catch(A){je("WebGLState:",A)}}function G(){try{n.texStorage2D(...arguments)}catch(A){je("WebGLState:",A)}}function u(){try{n.texStorage3D(...arguments)}catch(A){je("WebGLState:",A)}}function h(){try{n.texImage2D(...arguments)}catch(A){je("WebGLState:",A)}}function v(){try{n.texImage3D(...arguments)}catch(A){je("WebGLState:",A)}}function I(A){return f[A]!==void 0?f[A]:n.getParameter(A)}function w(A,k){f[A]!==k&&(n.pixelStorei(A,k),f[A]=k)}function V(A){se.equals(A)===!1&&(n.scissor(A.x,A.y,A.z,A.w),se.copy(A))}function B(A){_e.equals(A)===!1&&(n.viewport(A.x,A.y,A.z,A.w),_e.copy(A))}function U(A,k){let H=c.get(k);H===void 0&&(H=new WeakMap,c.set(k,H));let ue=H.get(A);ue===void 0&&(ue=n.getUniformBlockIndex(k,A.name),n.uniformBlockBinding(k,ue,ue),H.set(A,ue))}function O(A,k,H){let ce=c.get(k).get(A);l[ce]!==H&&(n.bindBufferBase(n.UNIFORM_BUFFER,ce,H),l[ce]=H)}function ie(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},f={},ee=null,le={},p={},l={},m=new WeakMap,_=[],b=null,x=!1,g=null,M=null,T=null,E=null,P=null,R=null,y=null,S=new at(0,0,0),F=0,D=!1,z=null,Y=null,N=null,L=null,j=null,se.set(0,0,n.canvas.width,n.canvas.height),_e.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Me,disable:Ae,bindFramebuffer:Ze,drawBuffers:Oe,useProgram:Ue,setBlending:re,setMaterial:de,setFlipSided:pe,setCullFace:xe,setLineWidth:Fe,setPolygonOffset:Ie,setScissorTest:qe,activeTexture:Ye,bindTexture:st,unbindTexture:$,compressedTexImage2D:lt,compressedTexImage3D:tt,texImage2D:h,texImage3D:v,pixelStorei:w,getParameter:I,updateUBOMapping:U,uniformBlockBinding:O,texStorage2D:G,texStorage3D:u,texSubImage2D:vt,texSubImage3D:we,compressedTexSubImage2D:wt,compressedTexSubImage3D:We,scissor:V,viewport:B,reset:ie}}function sv(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new be,d=new WeakMap,f=new Set,p,m=new WeakMap,_=new Set,b=new FinalizationRegistry(u=>_.delete(u)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(u,h){return x?new OffscreenCanvas(u,h):Pr("canvas")}function M(u,h,v){let I=1,w=G(u);if((w.width>v||w.height>v)&&(I=v/Math.max(w.width,w.height)),I<1)if(typeof HTMLImageElement<"u"&&u instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&u instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&u instanceof ImageBitmap||typeof VideoFrame<"u"&&u instanceof VideoFrame){let V=Math.floor(I*w.width),B=Math.floor(I*w.height);p===void 0&&(p=g(V,B));let U=h?g(V,B):p;return U.width=V,U.height=B,U.getContext("2d").drawImage(u,0,0,V,B),Xe("WebGLRenderer: Texture has been resized from ("+w.width+"x"+w.height+") to ("+V+"x"+B+")."),U}else return"data"in u&&Xe("WebGLRenderer: Image in DataTexture is too big ("+w.width+"x"+w.height+")."),u;return u}function T(u){return u.generateMipmaps}function E(u){n.generateMipmap(u)}function P(u){return u.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:u.isWebGL3DRenderTarget?n.TEXTURE_3D:u.isWebGLArrayRenderTarget||u.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function R(u,h,v,I,w,V=!1){if(u!==null){if(n[u]!==void 0)return n[u];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+u+"'")}let B;I&&(B=e.get("EXT_texture_norm16"),B||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let U=h;if(h===n.RED&&(v===n.FLOAT&&(U=n.R32F),v===n.HALF_FLOAT&&(U=n.R16F),v===n.UNSIGNED_BYTE&&(U=n.R8),v===n.UNSIGNED_SHORT&&B&&(U=B.R16_EXT),v===n.SHORT&&B&&(U=B.R16_SNORM_EXT)),h===n.RED_INTEGER&&(v===n.UNSIGNED_BYTE&&(U=n.R8UI),v===n.UNSIGNED_SHORT&&(U=n.R16UI),v===n.UNSIGNED_INT&&(U=n.R32UI),v===n.BYTE&&(U=n.R8I),v===n.SHORT&&(U=n.R16I),v===n.INT&&(U=n.R32I)),h===n.RG&&(v===n.FLOAT&&(U=n.RG32F),v===n.HALF_FLOAT&&(U=n.RG16F),v===n.UNSIGNED_BYTE&&(U=n.RG8),v===n.UNSIGNED_SHORT&&B&&(U=B.RG16_EXT),v===n.SHORT&&B&&(U=B.RG16_SNORM_EXT)),h===n.RG_INTEGER&&(v===n.UNSIGNED_BYTE&&(U=n.RG8UI),v===n.UNSIGNED_SHORT&&(U=n.RG16UI),v===n.UNSIGNED_INT&&(U=n.RG32UI),v===n.BYTE&&(U=n.RG8I),v===n.SHORT&&(U=n.RG16I),v===n.INT&&(U=n.RG32I)),h===n.RGB_INTEGER&&(v===n.UNSIGNED_BYTE&&(U=n.RGB8UI),v===n.UNSIGNED_SHORT&&(U=n.RGB16UI),v===n.UNSIGNED_INT&&(U=n.RGB32UI),v===n.BYTE&&(U=n.RGB8I),v===n.SHORT&&(U=n.RGB16I),v===n.INT&&(U=n.RGB32I)),h===n.RGBA_INTEGER&&(v===n.UNSIGNED_BYTE&&(U=n.RGBA8UI),v===n.UNSIGNED_SHORT&&(U=n.RGBA16UI),v===n.UNSIGNED_INT&&(U=n.RGBA32UI),v===n.BYTE&&(U=n.RGBA8I),v===n.SHORT&&(U=n.RGBA16I),v===n.INT&&(U=n.RGBA32I)),h===n.RGB&&(v===n.UNSIGNED_SHORT&&B&&(U=B.RGB16_EXT),v===n.SHORT&&B&&(U=B.RGB16_SNORM_EXT),v===n.UNSIGNED_INT_5_9_9_9_REV&&(U=n.RGB9_E5),v===n.UNSIGNED_INT_10F_11F_11F_REV&&(U=n.R11F_G11F_B10F)),h===n.RGBA){let O=V?Cr:ut.getTransfer(w);v===n.FLOAT&&(U=n.RGBA32F),v===n.HALF_FLOAT&&(U=n.RGBA16F),v===n.UNSIGNED_BYTE&&(U=O===_t?n.SRGB8_ALPHA8:n.RGBA8),v===n.UNSIGNED_SHORT&&B&&(U=B.RGBA16_EXT),v===n.SHORT&&B&&(U=B.RGBA16_SNORM_EXT),v===n.UNSIGNED_SHORT_4_4_4_4&&(U=n.RGBA4),v===n.UNSIGNED_SHORT_5_5_5_1&&(U=n.RGB5_A1)}return(U===n.R16F||U===n.R32F||U===n.RG16F||U===n.RG32F||U===n.RGBA16F||U===n.RGBA32F)&&e.get("EXT_color_buffer_float"),U}function y(u,h){let v;return u?h===null||h===kn||h===os?v=n.DEPTH24_STENCIL8:h===zn?v=n.DEPTH32F_STENCIL8:h===Ks&&(v=n.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):h===null||h===kn||h===os?v=n.DEPTH_COMPONENT24:h===zn?v=n.DEPTH_COMPONENT32F:h===Ks&&(v=n.DEPTH_COMPONENT16),v}function S(u,h){return T(u)===!0||u.isFramebufferTexture&&u.minFilter!==Gt&&u.minFilter!==Qt?Math.log2(Math.max(h.width,h.height))+1:u.mipmaps.length>0?u.mipmaps.length:u.isCompressedTexture&&Array.isArray(u.image)?h.mipmaps.length:1}function F(u){let h=new WeakRef(u);i.get(u).__ref=h,_.add(h),b.register(u,h,h)}function D(u){let h=i.get(u).__ref;h!==void 0&&(_.delete(h),b.unregister(h))}function z(u){N(u.target)}function Y(u){L(u.target)}function N(u){u.removeEventListener("dispose",z),D(u),J(u),u.isVideoTexture&&d.delete(u),u.isHTMLTexture&&f.delete(u)}function L(u){u.removeEventListener("dispose",Y),D(u),ae(u)}function j(){for(let u of _){let h=u.deref();h!==void 0&&(h.isRenderTarget===!0?L(h):N(h))}_.clear(),f.clear()}function J(u){let h=i.get(u);if(h.__webglInit===void 0)return;let v=u.source,I=m.get(v);if(I){let w=I[h.__cacheKey];w.usedTimes--,w.usedTimes===0&&Z(u),Object.keys(I).length===0&&m.delete(v)}i.remove(u)}function Z(u){let h=i.get(u);n.deleteTexture(h.__webglTexture);let v=u.source,I=m.get(v);delete I[h.__cacheKey],a.memory.textures--}function ae(u){let h=i.get(u);h.__depthDisposeCallback&&h.__depthDisposeCallback();let v=u.depthTexture;if(v&&v.renderTarget===u&&N(v),u.isWebGLCubeRenderTarget)for(let w=0;w<6;w++){if(Array.isArray(h.__webglFramebuffer[w]))for(let V=0;V<h.__webglFramebuffer[w].length;V++)n.deleteFramebuffer(h.__webglFramebuffer[w][V]);else n.deleteFramebuffer(h.__webglFramebuffer[w]);h.__webglDepthbuffer&&n.deleteRenderbuffer(h.__webglDepthbuffer[w])}else{if(Array.isArray(h.__webglFramebuffer))for(let w=0;w<h.__webglFramebuffer.length;w++)n.deleteFramebuffer(h.__webglFramebuffer[w]);else n.deleteFramebuffer(h.__webglFramebuffer);if(h.__webglDepthbuffer&&n.deleteRenderbuffer(h.__webglDepthbuffer),h.__webglMultisampledFramebuffer&&n.deleteFramebuffer(h.__webglMultisampledFramebuffer),h.__webglColorRenderbuffer)for(let w=0;w<h.__webglColorRenderbuffer.length;w++)h.__webglColorRenderbuffer[w]&&n.deleteRenderbuffer(h.__webglColorRenderbuffer[w]);h.__webglDepthRenderbuffer&&n.deleteRenderbuffer(h.__webglDepthRenderbuffer)}let I=u.textures;for(let w=0,V=I.length;w<V;w++){let B=i.get(I[w]);B.__webglTexture&&(n.deleteTexture(B.__webglTexture),a.memory.textures--),i.remove(I[w])}i.remove(u)}let X=0;function ee(){X=0}function le(){return X}function Se(u){X=u}function Te(){let u=X;return u>=s.maxTextures&&Xe("WebGLTextures: Trying to use "+(u+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,u}function se(u){let h=[];return h.push(u.wrapS),h.push(u.wrapT),h.push(u.wrapR||0),h.push(u.magFilter),h.push(u.minFilter),h.push(u.anisotropy),h.push(u.internalFormat),h.push(u.format),h.push(u.type),h.push(u.generateMipmaps),h.push(u.mipmapsAutoUpdate),h.push(u.premultiplyAlpha),h.push(u.flipY),h.push(u.unpackAlignment),h.push(u.colorSpace),h.join()}function _e(u,h){let v=i.get(u);if(u.isVideoTexture&&wt(u),u.isRenderTargetTexture===!1&&u.isExternalTexture!==!0&&u.version>0&&v.__version!==u.version){let I=u.image;if(I===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(I.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{de(v,u,h);return}}else u.isExternalTexture&&(v.__webglTexture=u.sourceTexture?u.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,v.__webglTexture,n.TEXTURE0+h)}function he(u,h){let v=i.get(u);if(u.isRenderTargetTexture===!1&&u.version>0&&v.__version!==u.version){de(v,u,h);return}else u.isExternalTexture&&(v.__webglTexture=u.sourceTexture?u.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,v.__webglTexture,n.TEXTURE0+h)}function ge(u,h){let v=i.get(u);if(u.isRenderTargetTexture===!1&&u.version>0&&v.__version!==u.version){de(v,u,h);return}t.bindTexture(n.TEXTURE_3D,v.__webglTexture,n.TEXTURE0+h)}function Me(u,h){let v=i.get(u);if(u.version>0&&v.__version!==u.version){pe(v,u,h);return}t.bindTexture(n.TEXTURE_CUBE_MAP,v.__webglTexture,n.TEXTURE0+h)}let Ae={[fo]:n.REPEAT,[jn]:n.CLAMP_TO_EDGE,[po]:n.MIRRORED_REPEAT},Ze={[Gt]:n.NEAREST,[zd]:n.NEAREST_MIPMAP_NEAREST,[ia]:n.NEAREST_MIPMAP_LINEAR,[Qt]:n.LINEAR,[Yo]:n.LINEAR_MIPMAP_NEAREST,[xi]:n.LINEAR_MIPMAP_LINEAR},Oe={[$d]:n.NEVER,[gh]:n.ALWAYS,[Wd]:n.LESS,[ph]:n.LEQUAL,[Xd]:n.EQUAL,[mh]:n.GEQUAL,[qd]:n.GREATER,[jd]:n.NOTEQUAL};function Ue(u,h){if(h.type===zn&&e.has("OES_texture_float_linear")===!1&&(h.magFilter===Qt||h.magFilter===Yo||h.magFilter===ia||h.magFilter===xi||h.minFilter===Qt||h.minFilter===Yo||h.minFilter===ia||h.minFilter===xi)&&Xe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(u,n.TEXTURE_WRAP_S,Ae[h.wrapS]),n.texParameteri(u,n.TEXTURE_WRAP_T,Ae[h.wrapT]),(u===n.TEXTURE_3D||u===n.TEXTURE_2D_ARRAY)&&n.texParameteri(u,n.TEXTURE_WRAP_R,Ae[h.wrapR]),n.texParameteri(u,n.TEXTURE_MAG_FILTER,Ze[h.magFilter]),n.texParameteri(u,n.TEXTURE_MIN_FILTER,Ze[h.minFilter]),h.compareFunction&&(n.texParameteri(u,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(u,n.TEXTURE_COMPARE_FUNC,Oe[h.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(h.magFilter===Gt||h.minFilter!==ia&&h.minFilter!==xi||h.type===zn&&e.has("OES_texture_float_linear")===!1)return;if(h.anisotropy>1||i.get(h).__currentAnisotropy){let v=e.get("EXT_texture_filter_anisotropic");n.texParameterf(u,v.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(h.anisotropy,s.getMaxAnisotropy())),i.get(h).__currentAnisotropy=h.anisotropy}}}function Ce(u,h){let v=!1;u.__webglInit===void 0&&(u.__webglInit=!0,h.addEventListener("dispose",z),F(h));let I=h.source,w=m.get(I);w===void 0&&(w={},m.set(I,w));let V=se(h);if(V!==u.__cacheKey){w[V]===void 0&&(w[V]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,v=!0),w[V].usedTimes++;let B=w[u.__cacheKey];B!==void 0&&(w[u.__cacheKey].usedTimes--,B.usedTimes===0&&Z(h)),u.__cacheKey=V,u.__webglTexture=w[V].texture}return v}function ne(u,h,v){return Math.floor(Math.floor(u/v)/h)}function re(u,h,v,I){let V=u.updateRanges;if(V.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,h.width,h.height,v,I,h.data);else{V.sort((A,k)=>A.start-k.start);let B=0;for(let A=1;A<V.length;A++){let k=V[B],H=V[A],ue=k.start+k.count,ce=ne(H.start,h.width,4),fe=ne(k.start,h.width,4);H.start<=ue+1&&ce===fe&&ne(H.start+H.count-1,h.width,4)===ce?k.count=Math.max(k.count,H.start+H.count-k.start):(++B,V[B]=H)}V.length=B+1;let U=t.getParameter(n.UNPACK_ROW_LENGTH),O=t.getParameter(n.UNPACK_SKIP_PIXELS),ie=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,h.width);for(let A=0,k=V.length;A<k;A++){let H=V[A],ue=Math.floor(H.start/4),ce=Math.ceil(H.count/4),fe=ue%h.width,ye=Math.floor(ue/h.width),Be=ce,me=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(n.UNPACK_SKIP_ROWS,ye),t.texSubImage2D(n.TEXTURE_2D,0,fe,ye,Be,me,v,I,h.data)}u.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,U),t.pixelStorei(n.UNPACK_SKIP_PIXELS,O),t.pixelStorei(n.UNPACK_SKIP_ROWS,ie)}}function de(u,h,v){let I=n.TEXTURE_2D;(h.isDataArrayTexture||h.isCompressedArrayTexture)&&(I=n.TEXTURE_2D_ARRAY),h.isData3DTexture&&(I=n.TEXTURE_3D);let w=Ce(u,h),V=h.source;t.bindTexture(I,u.__webglTexture,n.TEXTURE0+v);let B=i.get(V);if(V.version!==B.__version||w===!0){if(t.activeTexture(n.TEXTURE0+v),(typeof ImageBitmap<"u"&&h.image instanceof ImageBitmap)===!1){let me=ut.getPrimaries(ut.workingColorSpace),Le=h.colorSpace===yi?null:ut.getPrimaries(h.colorSpace),$e=h.colorSpace===yi||me===Le?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,h.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e)}t.pixelStorei(n.UNPACK_ALIGNMENT,h.unpackAlignment);let O=M(h.image,!1,s.maxTextureSize);O=We(h,O);let ie=r.convert(h.format,h.colorSpace),A=r.convert(h.type),k=R(h.internalFormat,ie,A,h.normalized,h.colorSpace,h.isVideoTexture);Ue(I,h);let H,ue=h.mipmaps,ce=h.isVideoTexture!==!0,fe=B.__version===void 0||w===!0,ye=V.dataReady,Be=S(h,O);if(h.isDepthTexture)k=y(h.format===_i,h.type),fe&&(ce?t.texStorage2D(n.TEXTURE_2D,1,k,O.width,O.height):t.texImage2D(n.TEXTURE_2D,0,k,O.width,O.height,0,ie,A,null));else if(h.isDataTexture)if(ue.length>0){ce&&fe&&t.texStorage2D(n.TEXTURE_2D,Be,k,ue[0].width,ue[0].height);for(let me=0,Le=ue.length;me<Le;me++)H=ue[me],ce?ye&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,H.width,H.height,ie,A,H.data):t.texImage2D(n.TEXTURE_2D,me,k,H.width,H.height,0,ie,A,H.data);h.generateMipmaps=!1}else ce?(fe&&t.texStorage2D(n.TEXTURE_2D,Be,k,O.width,O.height),ye&&re(h,O,ie,A)):t.texImage2D(n.TEXTURE_2D,0,k,O.width,O.height,0,ie,A,O.data);else if(h.isCompressedTexture)if(h.isCompressedArrayTexture){ce&&fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,k,ue[0].width,ue[0].height,O.depth);for(let me=0,Le=ue.length;me<Le;me++)if(H=ue[me],h.format!==Vn)if(ie!==null)if(ce){if(ye)if(h.layerUpdates.size>0){let $e=wh(H.width,H.height,h.format,h.type);for(let Ee of h.layerUpdates){let nt=H.data.subarray(Ee*$e/H.data.BYTES_PER_ELEMENT,(Ee+1)*$e/H.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,Ee,H.width,H.height,1,ie,nt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,0,H.width,H.height,O.depth,ie,H.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,me,k,H.width,H.height,O.depth,0,H.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?ye&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,0,H.width,H.height,O.depth,ie,A,H.data):t.texImage3D(n.TEXTURE_2D_ARRAY,me,k,H.width,H.height,O.depth,0,ie,A,H.data);h.layerUpdates.size>0&&h.clearLayerUpdates()}else{ce&&fe&&t.texStorage2D(n.TEXTURE_2D,Be,k,ue[0].width,ue[0].height);for(let me=0,Le=ue.length;me<Le;me++)H=ue[me],h.format!==Vn?ie!==null?ce?ye&&t.compressedTexSubImage2D(n.TEXTURE_2D,me,0,0,H.width,H.height,ie,H.data):t.compressedTexImage2D(n.TEXTURE_2D,me,k,H.width,H.height,0,H.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?ye&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,H.width,H.height,ie,A,H.data):t.texImage2D(n.TEXTURE_2D,me,k,H.width,H.height,0,ie,A,H.data)}else if(h.isDataArrayTexture)if(ce){if(fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,k,O.width,O.height,O.depth),ye)if(h.layerUpdates.size>0){let me=wh(O.width,O.height,h.format,h.type);for(let Le of h.layerUpdates){let $e=O.data.subarray(Le*me/O.data.BYTES_PER_ELEMENT,(Le+1)*me/O.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Le,O.width,O.height,1,ie,A,$e)}h.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,O.width,O.height,O.depth,ie,A,O.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,k,O.width,O.height,O.depth,0,ie,A,O.data);else if(h.isData3DTexture)ce?(fe&&t.texStorage3D(n.TEXTURE_3D,Be,k,O.width,O.height,O.depth),ye&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,O.width,O.height,O.depth,ie,A,O.data)):t.texImage3D(n.TEXTURE_3D,0,k,O.width,O.height,O.depth,0,ie,A,O.data);else if(h.isFramebufferTexture){if(fe)if(ce)t.texStorage2D(n.TEXTURE_2D,Be,k,O.width,O.height);else{let me=O.width,Le=O.height;for(let $e=0;$e<Be;$e++)t.texImage2D(n.TEXTURE_2D,$e,k,me,Le,0,ie,A,null),me>>=1,Le>>=1}}else if(h.isHTMLTexture){if("texElementImage2D"in n){let me=n.canvas;if(me.hasAttribute("layoutsubtree")||me.setAttribute("layoutsubtree","true"),O.parentNode!==me){me.appendChild(O),f.add(h),me.onpaint=Le=>{let $e=Le.changedElements;for(let Ee of f)$e.includes(Ee.image)&&(Ee.needsUpdate=!0)},me.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,O);else{let $e=n.RGBA,Ee=n.RGBA,nt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,$e,Ee,nt,O)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ue.length>0){if(ce&&fe){let me=G(ue[0]);t.texStorage2D(n.TEXTURE_2D,Be,k,me.width,me.height)}for(let me=0,Le=ue.length;me<Le;me++)H=ue[me],ce?ye&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,ie,A,H):t.texImage2D(n.TEXTURE_2D,me,k,ie,A,H);h.generateMipmaps=!1}else if(ce){if(fe){let me=G(O);t.texStorage2D(n.TEXTURE_2D,Be,k,me.width,me.height)}ye&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ie,A,O)}else t.texImage2D(n.TEXTURE_2D,0,k,ie,A,O);T(h)&&h.mipmapsAutoUpdate===!0&&E(I),B.__version=V.version,h.onUpdate&&h.onUpdate(h)}u.__version=h.version}function pe(u,h,v){if(h.image.length!==6)return;let I=Ce(u,h),w=h.source;t.bindTexture(n.TEXTURE_CUBE_MAP,u.__webglTexture,n.TEXTURE0+v);let V=i.get(w);if(w.version!==V.__version||I===!0){t.activeTexture(n.TEXTURE0+v);let B=ut.getPrimaries(ut.workingColorSpace),U=h.colorSpace===yi?null:ut.getPrimaries(h.colorSpace),O=h.colorSpace===yi||B===U?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,h.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,h.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,h.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,O);let ie=h.isCompressedTexture||h.image[0].isCompressedTexture,A=h.image[0]&&h.image[0].isDataTexture,k=[];for(let Ee=0;Ee<6;Ee++)!ie&&!A?k[Ee]=M(h.image[Ee],!0,s.maxCubemapSize):k[Ee]=A?h.image[Ee].image:h.image[Ee],k[Ee]=We(h,k[Ee]);let H=k[0],ue=r.convert(h.format,h.colorSpace),ce=r.convert(h.type),fe=R(h.internalFormat,ue,ce,h.normalized,h.colorSpace),ye=h.isVideoTexture!==!0,Be=V.__version===void 0||I===!0,me=w.dataReady,Le=S(h,H);Ue(n.TEXTURE_CUBE_MAP,h);let $e;if(h.isDepthTexture){if(fe=y(h.format===_i,h.type),Be)if(ye)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,fe,H.width,H.height);else for(let Ee=0;Ee<6;Ee++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,fe,H.width,H.height,0,ue,ce,null)}else if(ie){ye&&Be&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Le,fe,H.width,H.height);for(let Ee=0;Ee<6;Ee++){$e=k[Ee].mipmaps;for(let nt=0;nt<$e.length;nt++){let dt=$e[nt];h.format!==Vn?ue!==null?ye?me&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt,0,0,dt.width,dt.height,ue,dt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt,fe,dt.width,dt.height,0,dt.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ye?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt,0,0,dt.width,dt.height,ue,ce,dt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt,fe,dt.width,dt.height,0,ue,ce,dt.data)}}}else{if($e=h.mipmaps,ye&&Be){$e.length>0&&Le++;let Ee=G(k[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Le,fe,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(A){ye?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,k[Ee].width,k[Ee].height,ue,ce,k[Ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,fe,k[Ee].width,k[Ee].height,0,ue,ce,k[Ee].data);for(let nt=0;nt<$e.length;nt++){let Lt=$e[nt].image[Ee].image;ye?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt+1,0,0,Lt.width,Lt.height,ue,ce,Lt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt+1,fe,Lt.width,Lt.height,0,ue,ce,Lt.data)}}else{ye?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,ue,ce,k[Ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,fe,ue,ce,k[Ee]);for(let nt=0;nt<$e.length;nt++){let dt=$e[nt];ye?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt+1,0,0,ue,ce,dt.image[Ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,nt+1,fe,ue,ce,dt.image[Ee])}}}T(h)&&h.mipmapsAutoUpdate===!0&&E(n.TEXTURE_CUBE_MAP),V.__version=w.version,h.onUpdate&&h.onUpdate(h)}u.__version=h.version}function xe(u,h,v,I,w,V){let B=r.convert(v.format,v.colorSpace),U=r.convert(v.type),O=R(v.internalFormat,B,U,v.normalized,v.colorSpace),ie=i.get(h),A=i.get(v);if(A.__renderTarget=h,!ie.__hasExternalTextures){let k=Math.max(1,h.width>>V),H=Math.max(1,h.height>>V);w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY?t.texImage3D(w,V,O,k,H,h.depth,0,B,U,null):t.texImage2D(w,V,O,k,H,0,B,U,null)}t.bindFramebuffer(n.FRAMEBUFFER,u),we(h)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,I,w,A.__webglTexture,0,vt(h)):(w===n.TEXTURE_2D||w>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&w<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,I,w,A.__webglTexture,V),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Fe(u,h,v){if(n.bindRenderbuffer(n.RENDERBUFFER,u),h.depthBuffer){let I=h.depthTexture,w=I&&I.isDepthTexture?I.type:null,V=y(h.stencilBuffer,w),B=h.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;we(h)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,vt(h),V,h.width,h.height):v?n.renderbufferStorageMultisample(n.RENDERBUFFER,vt(h),V,h.width,h.height):n.renderbufferStorage(n.RENDERBUFFER,V,h.width,h.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,B,n.RENDERBUFFER,u)}else{let I=h.textures;for(let w=0;w<I.length;w++){let V=I[w],B=r.convert(V.format,V.colorSpace),U=r.convert(V.type),O=R(V.internalFormat,B,U,V.normalized,V.colorSpace);we(h)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,vt(h),O,h.width,h.height):v?n.renderbufferStorageMultisample(n.RENDERBUFFER,vt(h),O,h.width,h.height):n.renderbufferStorage(n.RENDERBUFFER,O,h.width,h.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ie(u,h,v){let I=h.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,u),!(h.depthTexture&&h.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let w=i.get(h.depthTexture);w.__renderTarget=h;let V=I?h.depthTexture.image[0]:h.depthTexture.image;(!w.__webglTexture||V.width!==h.width||V.height!==h.height)&&(V.width=h.width,V.height=h.height,h.depthTexture.needsUpdate=!0),I?Me(h.depthTexture,0):_e(h.depthTexture,0);let B=w.__webglTexture,U=vt(h),O=I?n.TEXTURE_CUBE_MAP_POSITIVE_X+v:n.TEXTURE_2D,ie=h.depthTexture.format===_i?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(h.depthTexture.format===fi)we(h)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,O,B,0,U):n.framebufferTexture2D(n.FRAMEBUFFER,ie,O,B,0);else if(h.depthTexture.format===_i)we(h)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,O,B,0,U):n.framebufferTexture2D(n.FRAMEBUFFER,ie,O,B,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qe(u){let h=i.get(u),v=u.isWebGLCubeRenderTarget===!0;if(h.__boundDepthTexture!==u.depthTexture){let I=u.depthTexture;if(h.__depthDisposeCallback&&h.__depthDisposeCallback(),I){let w=()=>{delete h.__boundDepthTexture,delete h.__depthDisposeCallback,I.removeEventListener("dispose",w)};I.addEventListener("dispose",w),h.__depthDisposeCallback=w}h.__boundDepthTexture=I}if(u.depthTexture&&!h.__autoAllocateDepthBuffer)if(v)for(let I=0;I<6;I++)Ie(h.__webglFramebuffer[I],u,I);else u.texture.mipmaps.length>0?Ie(h.__webglFramebuffer[0],u,0):Ie(h.__webglFramebuffer,u,0);else if(v){h.__webglDepthbuffer=[];for(let I=0;I<6;I++)if(t.bindFramebuffer(n.FRAMEBUFFER,h.__webglFramebuffer[I]),h.__webglDepthbuffer[I]===void 0)h.__webglDepthbuffer[I]=n.createRenderbuffer(),Fe(h.__webglDepthbuffer[I],u,!1);else{let w=u.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,V=h.__webglDepthbuffer[I];n.bindRenderbuffer(n.RENDERBUFFER,V),n.framebufferRenderbuffer(n.FRAMEBUFFER,w,n.RENDERBUFFER,V)}}else if(u.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,h.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,h.__webglFramebuffer),h.__webglDepthbuffer===void 0)h.__webglDepthbuffer=n.createRenderbuffer(),Fe(h.__webglDepthbuffer,u,!1);else{let w=u.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,V=h.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,V),n.framebufferRenderbuffer(n.FRAMEBUFFER,w,n.RENDERBUFFER,V)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ye(u,h,v){let I=i.get(u);h!==void 0&&xe(I.__webglFramebuffer,u,u.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),v!==void 0&&qe(u)}function st(u){let h=u.texture,v=i.get(u),I=i.get(h);u.addEventListener("dispose",Y),F(u);let w=u.textures,V=u.isWebGLCubeRenderTarget===!0,B=w.length>1;if(B||(I.__webglTexture===void 0&&(I.__webglTexture=n.createTexture()),I.__version=h.version,a.memory.textures++),V){v.__webglFramebuffer=[];for(let U=0;U<6;U++)if(h.mipmaps.length>0){v.__webglFramebuffer[U]=[];for(let O=0;O<h.mipmaps.length;O++)v.__webglFramebuffer[U][O]=n.createFramebuffer()}else v.__webglFramebuffer[U]=n.createFramebuffer()}else{if(h.mipmaps.length>0){v.__webglFramebuffer=[];for(let U=0;U<h.mipmaps.length;U++)v.__webglFramebuffer[U]=n.createFramebuffer()}else v.__webglFramebuffer=n.createFramebuffer();if(B)for(let U=0,O=w.length;U<O;U++){let ie=i.get(w[U]);ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture(),a.memory.textures++)}if(u.samples>0&&we(u)===!1){v.__webglMultisampledFramebuffer=n.createFramebuffer(),v.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,v.__webglMultisampledFramebuffer);for(let U=0;U<w.length;U++){let O=w[U];v.__webglColorRenderbuffer[U]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,v.__webglColorRenderbuffer[U]);let ie=r.convert(O.format,O.colorSpace),A=r.convert(O.type),k=R(O.internalFormat,ie,A,O.normalized,O.colorSpace,u.isXRRenderTarget===!0),H=vt(u);n.renderbufferStorageMultisample(n.RENDERBUFFER,H,k,u.width,u.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+U,n.RENDERBUFFER,v.__webglColorRenderbuffer[U])}n.bindRenderbuffer(n.RENDERBUFFER,null),u.depthBuffer&&(v.__webglDepthRenderbuffer=n.createRenderbuffer(),Fe(v.__webglDepthRenderbuffer,u,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(V){t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture),Ue(n.TEXTURE_CUBE_MAP,h);for(let U=0;U<6;U++)if(h.mipmaps.length>0)for(let O=0;O<h.mipmaps.length;O++)xe(v.__webglFramebuffer[U][O],u,h,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+U,O);else xe(v.__webglFramebuffer[U],u,h,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+U,0);T(h)?E(n.TEXTURE_CUBE_MAP):h.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,h.mipmaps.length-1),t.unbindTexture()}else if(B){for(let U=0,O=w.length;U<O;U++){let ie=w[U],A=i.get(ie),k=n.TEXTURE_2D;(u.isWebGL3DRenderTarget||u.isWebGLArrayRenderTarget)&&(k=u.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(k,A.__webglTexture),Ue(k,ie),xe(v.__webglFramebuffer,u,ie,n.COLOR_ATTACHMENT0+U,k,0),T(ie)&&E(k)}t.unbindTexture()}else{let U=n.TEXTURE_2D;if((u.isWebGL3DRenderTarget||u.isWebGLArrayRenderTarget)&&(U=u.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(U,I.__webglTexture),Ue(U,h),h.mipmaps.length>0)for(let O=0;O<h.mipmaps.length;O++)xe(v.__webglFramebuffer[O],u,h,n.COLOR_ATTACHMENT0,U,O);else xe(v.__webglFramebuffer,u,h,n.COLOR_ATTACHMENT0,U,0);T(h)?E(U):h.mipmaps.length>0&&n.texParameteri(U,n.TEXTURE_MAX_LEVEL,h.mipmaps.length-1),t.unbindTexture()}u.depthBuffer&&qe(u)}function $(u){let h=u.textures;for(let v=0,I=h.length;v<I;v++){let w=h[v];if(T(w)&&w.mipmapsAutoUpdate===!0){let V=P(u),B=i.get(w).__webglTexture;t.bindTexture(V,B),E(V),t.unbindTexture()}}}let lt=[];function tt(u){if(u.samples>0){if(we(u)===!1){let h=u.textures,v=u.width,I=u.height,w=n.COLOR_BUFFER_BIT,V=u.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,B=i.get(u),U=h.length>1;if(U)for(let ie=0;ie<h.length;ie++)t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,B.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,B.__webglMultisampledFramebuffer),u.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,B.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,B.__webglFramebuffer);for(let ie=0;ie<h.length;ie++){if(u.resolveDepthBuffer&&(u.depthBuffer&&(w|=n.DEPTH_BUFFER_BIT),u.stencilBuffer&&u.resolveStencilBuffer&&(w|=n.STENCIL_BUFFER_BIT)),U){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,B.__webglColorRenderbuffer[ie]);let A=i.get(h[ie]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,A,0)}n.blitFramebuffer(0,0,v,I,0,0,v,I,w,n.NEAREST),l===!0&&(lt.length=0,lt.push(n.COLOR_ATTACHMENT0+ie),u.depthBuffer&&u.storeMultisampledDepthBuffer===!1&&lt.push(V),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,lt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),U)for(let ie=0;ie<h.length;ie++){t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.RENDERBUFFER,B.__webglColorRenderbuffer[ie]);let A=i.get(h[ie]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,B.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.TEXTURE_2D,A,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,B.__webglMultisampledFramebuffer)}else if(u.depthBuffer&&u.storeMultisampledDepthBuffer===!1&&l){let h=u.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[h])}}}function vt(u){return Math.min(s.maxSamples,u.samples)}function we(u){let h=i.get(u);return u.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&h.__useRenderToTexture!==!1}function wt(u){let h=a.render.frame;d.get(u)!==h&&(d.set(u,h),u.update())}function We(u,h){let v=u.colorSpace,I=u.format,w=u.type;return u.isCompressedTexture===!0||u.isVideoTexture===!0||v!==Rr&&v!==yi&&(ut.getTransfer(v)===_t?(I!==Vn||w!==cn)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):je("WebGLTextures: Unsupported texture color space:",v)),h}function G(u){return typeof HTMLImageElement<"u"&&u instanceof HTMLImageElement?(c.width=u.naturalWidth||u.width,c.height=u.naturalHeight||u.height):typeof VideoFrame<"u"&&u instanceof VideoFrame?(c.width=u.displayWidth,c.height=u.displayHeight):(c.width=u.width,c.height=u.height),c}this.allocateTextureUnit=Te,this.resetTextureUnits=ee,this.getTextureUnits=le,this.setTextureUnits=Se,this.setTexture2D=_e,this.setTexture2DArray=he,this.setTexture3D=ge,this.setTextureCube=Me,this.rebindTextures=Ye,this.setupRenderTarget=st,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=we,this.dispose=j}function rv(n,e){function t(i,s=yi){let r,a=ut.getTransfer(s);if(i===cn)return n.UNSIGNED_BYTE;if(i===Jo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ko)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ch)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===hh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===oh)return n.BYTE;if(i===lh)return n.SHORT;if(i===Ks)return n.UNSIGNED_SHORT;if(i===Zo)return n.INT;if(i===kn)return n.UNSIGNED_INT;if(i===zn)return n.FLOAT;if(i===Gn)return n.HALF_FLOAT;if(i===uh)return n.ALPHA;if(i===dh)return n.RGB;if(i===Vn)return n.RGBA;if(i===fi)return n.DEPTH_COMPONENT;if(i===_i)return n.DEPTH_STENCIL;if(i===fh)return n.RED;if(i===Qo)return n.RED_INTEGER;if(i===Bi)return n.RG;if(i===el)return n.RG_INTEGER;if(i===tl)return n.RGBA_INTEGER;if(i===sa||i===ra||i===aa||i===oa)if(a===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===oa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===nl||i===il||i===sl||i===rl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===nl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===il)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===sl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===rl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===al||i===ol||i===ll||i===cl||i===hl||i===la||i===ul)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===al||i===ol)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ll)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===cl)return r.COMPRESSED_R11_EAC;if(i===hl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===la)return r.COMPRESSED_RG11_EAC;if(i===ul)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===dl||i===fl||i===pl||i===ml||i===gl||i===xl||i===_l||i===yl||i===vl||i===Ml||i===bl||i===Sl||i===El||i===Tl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===dl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===fl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===pl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ml)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===gl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===xl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===_l)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===yl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===vl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ml)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===bl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Sl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===El)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Tl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Al||i===wl||i===Rl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Al)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Rl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Cl||i===Pl||i===ca||i===Il)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Cl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Pl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ca)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Il)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===os?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var av=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ov=`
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

}`,Gh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Fr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Zn({vertexShader:av,fragmentShader:ov,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pn(new Xr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vh=class extends Fn{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,f=null,p=null,m=null,_=null,b=typeof XRWebGLBinding<"u",x=new Gh,g={},M=t.getContextAttributes(),T=null,E=null,P=[],R=[],y=new be,S=null,F=null,D=new Kt;D.viewport=new At;let z=new Kt;z.viewport=new At;let Y=[D,z],N=new Wo,L=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let _e=P[se];return _e===void 0&&(_e=new Gs,P[se]=_e),_e.getTargetRaySpace()},this.getControllerGrip=function(se){let _e=P[se];return _e===void 0&&(_e=new Gs,P[se]=_e),_e.getGripSpace()},this.getHand=function(se){let _e=P[se];return _e===void 0&&(_e=new Gs,P[se]=_e),_e.getHandSpace()};function J(se){let _e=R.indexOf(se.inputSource);if(_e===-1)return;let he=P[_e];he!==void 0&&(he.update(se.inputSource,se.frame,c||a),he.dispatchEvent({type:se.type,data:se.inputSource}))}function Z(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",ae);for(let se=0;se<P.length;se++){let _e=R[se];_e!==null&&(R[se]=null,P[se].disconnect(_e))}L=null,j=null,x.reset();for(let se in g)delete g[se];if(e.setRenderTarget(T),m=null,p=null,f=null,s=null,E=null,Te.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(y.width,y.height,!1),F!==null){let se=F.camera;se.fov=F.fov,se.zoom=F.zoom,se.updateProjectionMatrix(),F=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(se){r=se,i.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){o=se,i.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(se){c=se},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(se){if(s=se,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",ae),M.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(y),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,ge=null,Me=null;M.depth&&(Me=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=M.stencil?_i:fi,ge=M.stencil?os:kn);let Ae={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(Ae),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),E=new yn(p.textureWidth,p.textureHeight,{format:Vn,type:cn,depthTexture:new gi(p.textureWidth,p.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let he={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,he),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),E=new yn(m.framebufferWidth,m.framebufferHeight,{format:Vn,type:cn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Te.setContext(s),Te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ae(se){for(let _e=0;_e<se.removed.length;_e++){let he=se.removed[_e],ge=R.indexOf(he);ge>=0&&(R[ge]=null,P[ge].disconnect(he))}for(let _e=0;_e<se.added.length;_e++){let he=se.added[_e],ge=R.indexOf(he);if(ge===-1){for(let Ae=0;Ae<P.length;Ae++)if(Ae>=R.length){R.push(he),ge=Ae;break}else if(R[Ae]===null){R[Ae]=he,ge=Ae;break}if(ge===-1)break}let Me=P[ge];Me&&Me.connect(he)}}function X(se,_e){_e===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(_e.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(s===null)return;let _e=se.near,he=se.far;x.texture!==null&&(x.depthNear>0&&(_e=x.depthNear),x.depthFar>0&&(he=x.depthFar)),N.near=z.near=D.near=_e,N.far=z.far=D.far=he,(L!==N.near||j!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),L=N.near,j=N.far),N.layers.mask=se.layers.mask|6,D.layers.mask=N.layers.mask&-5,z.layers.mask=N.layers.mask&-3;let ge=se.parent,Me=N.cameras;X(N,ge);for(let Ae=0;Ae<Me.length;Ae++)X(Me[Ae],ge);N.projectionMatrix.copy(D.projectionMatrix),N.projectionMatrixInverse.copy(D.projectionMatrixInverse),F===null&&se.isPerspectiveCamera&&(F={camera:se,fov:se.fov,zoom:se.zoom}),ee(se,N,ge)};function ee(se,_e,he){he===null?se.matrix.copy(_e.matrixWorld):(se.matrix.copy(he.matrixWorld),se.matrix.invert(),se.matrix.multiply(_e.matrixWorld)),se.matrix.decompose(se.position,se.quaternion,se.scale),se.updateMatrixWorld(!0),se.projectionMatrix.copy(_e.projectionMatrix),se.projectionMatrixInverse.copy(_e.projectionMatrixInverse),se.isPerspectiveCamera&&(se.fov=Bs*2*Math.atan(1/se.projectionMatrix.elements[5]),se.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(se){l=se,p!==null&&(p.fixedFoveation=se),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=se)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(N)},this.getCameraTexture=function(se){return g[se]};let le=null;function Se(se,_e){if(d=_e.getViewerPose(c||a),_=_e,d!==null){let he=d.views;m!==null&&(e.setRenderTargetFramebuffer(E,m.framebuffer),e.setRenderTarget(E));let ge=!1;he.length!==N.cameras.length&&(N.cameras.length=0,ge=!0);for(let Oe=0;Oe<he.length;Oe++){let Ue=he[Oe],Ce=null;if(m!==null)Ce=m.getViewport(Ue);else{let re=f.getViewSubImage(p,Ue);Ce=re.viewport,Oe===0&&(e.setRenderTargetTextures(E,re.colorTexture,re.depthStencilTexture),e.setRenderTarget(E))}let ne=Y[Oe];ne===void 0&&(ne=new Kt,ne.layers.enable(Oe),ne.viewport=new At,Y[Oe]=ne),ne.matrix.fromArray(Ue.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Ue.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),Oe===0&&(N.matrix.copy(ne.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),ge===!0&&N.cameras.push(ne)}let Me=s.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){f=i.getBinding();let Oe=f.getDepthInformation(he[0]);Oe&&Oe.isValid&&Oe.texture&&x.init(Oe,s.renderState)}if(Me&&Me.includes("camera-access")&&b){e.state.unbindTexture(),f=i.getBinding();for(let Oe=0;Oe<he.length;Oe++){let Ue=he[Oe].camera;if(Ue){let Ce=g[Ue];Ce||(Ce=new Fr,g[Ue]=Ce);let ne=f.getCameraImage(Ue);Ce.sourceTexture=ne}}}}for(let he=0;he<P.length;he++){let ge=R[he],Me=P[he];ge!==null&&Me!==void 0&&Me.update(ge,_e,c||a)}le&&le(se,_e),_e.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:_e}),_=null}let Te=new Lf;Te.setAnimationLoop(Se),this.setAnimationLoop=function(se){le=se},this.dispose=function(){}}},lv=new bt,Vf=new Je;Vf.set(-1,0,0,0,1,0,0,0,1);function cv(n,e){function t(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function i(x,g){g.color.getRGB(x.fogColor.value,Eh(n)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function s(x,g,M,T,E){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(x,g):g.isMeshLambertMaterial?(r(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(x,g),f(x,g)):g.isMeshPhongMaterial?(r(x,g),d(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(x,g),p(x,g),g.isMeshPhysicalMaterial&&m(x,g,E)):g.isMeshMatcapMaterial?(r(x,g),_(x,g)):g.isMeshDepthMaterial?r(x,g):g.isMeshDistanceMaterial?(r(x,g),b(x,g)):g.isMeshNormalMaterial?r(x,g):g.isLineBasicMaterial?(a(x,g),g.isLineDashedMaterial&&o(x,g)):g.isPointsMaterial?l(x,g,M,T):g.isSpriteMaterial?c(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,t(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,t(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===en&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,t(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===en&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,t(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,t(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);let M=e.get(g),T=M.envMap,E=M.envMapRotation;T&&(x.envMap.value=T,x.envMapRotation.value.setFromMatrix4(lv.makeRotationFromEuler(E)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Vf),x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,x.aoMapTransform))}function a(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,t(g.map,x.mapTransform))}function o(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function l(x,g,M,T){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*M,x.scale.value=T*.5,g.map&&(x.map.value=g.map,t(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function c(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,t(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,t(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function d(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function f(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function p(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function m(x,g,M){x.ior.value=g.ior,g.diffuseRoughness>0&&(x.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===en&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.retroreflectivity>0&&(x.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=M.texture,x.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,x.specularIntensityMapTransform))}function _(x,g){g.matcap&&(x.matcap.value=g.matcap)}function b(x,g){let M=e.get(g).light;x.referencePosition.value.setFromMatrixPosition(M.matrixWorld),x.nearDistance.value=M.shadow.camera.near,x.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function hv(n,e,t,i){let s={},r={};function a(M,T){let E=T.program;i.uniformBlockBinding(M,E,s[M.id])}function o(M,T){let E=s[M.id];E===void 0&&(_(M),E=l(M),s[M.id]=E,M.addEventListener("dispose",x));let P=T.program;i.updateUBOMapping(M,P);let R=e.render.frame;r[M.id]!==R&&(c(M),r[M.id]=R)}function l(M){let T=n.createBuffer(),E=M.__size,P=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,E,P),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function c(M){let T=s[M.id],E=M.uniforms,P=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let R=0,y=E.length;R<y;R++){let S=E[R];if(Array.isArray(S))for(let F=0,D=S.length;F<D;F++)d(S[F],R,F,P);else d(S,R,0,P)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(M,T,E,P){if(p(M,T,E,P)===!0){let R=M.__offset,y=M.value;if(Array.isArray(y)){let S=0;for(let F=0;F<y.length;F++){let D=y[F],z=b(D,!0);f(D,M.__data,S),S+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else f(y,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,R,M.__data)}}function f(M,T,E){typeof M=="number"||typeof M=="boolean"?T[E]=M:M.isMatrix3?(T[E]=M.elements[0],T[E+1]=M.elements[1],T[E+2]=M.elements[2],T[E+3]=0,T[E+4]=M.elements[3],T[E+5]=M.elements[4],T[E+6]=M.elements[5],T[E+7]=0,T[E+8]=M.elements[6],T[E+9]=M.elements[7],T[E+10]=M.elements[8],T[E+11]=0):ArrayBuffer.isView(M)?T.set(M.subarray(0,T.length-E),E):M.toArray(T,E)}function p(M,T,E,P){let R=M.value,y=T+"_"+E;if(Array.isArray(R)){P[y]===void 0&&(P[y]=[]);let S=P[y],F=!1;for(let D=0;D<R.length;D++)m(R[D],S,D)===!0&&(F=!0);return F}return m(R,P,y)}function m(M,T,E){if(T[E]===void 0)return typeof M=="number"||typeof M=="boolean"?T[E]=M:ArrayBuffer.isView(M)?T[E]=M.slice():T[E]=M.clone(),!0;{let P=T[E];if(typeof M=="number"||typeof M=="boolean"){if(P!==M)return T[E]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(P.equals(M)===!1)return P.copy(M),!0}}return!1}function _(M){let T=M.uniforms,E=0,P=16;for(let y=0,S=T.length;y<S;y++){let F=Array.isArray(T[y])?T[y]:[T[y]];for(let D=0,z=F.length;D<z;D++){let Y=F[D],N=Array.isArray(Y.value)?Y.value:[Y.value],L=Array.isArray(T[y])||Array.isArray(Y.value),j=E;for(let Z=0,ae=N.length;Z<ae;Z++){let X=N[Z],ee=b(X,L),le=E%P,Se=le%ee.boundary,Te=le+Se;E+=Se,Te!==0&&P-Te<ee.storage&&(E+=P-Te),Z===0&&(j=E),E+=ee.storage}let J=Y.type==="int"?Int32Array:Y.type==="uint"?Uint32Array:Float32Array;Y.__data=new J((E-j)/Float32Array.BYTES_PER_ELEMENT),Y.__offset=j}}let R=E%P;return R>0&&(E+=P-R),M.__size=E,M.__cache={},this}function b(M,T){let E={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(E.boundary=4,E.storage=4):M.isVector2?(E.boundary=8,E.storage=8):M.isVector3||M.isColor?(E.boundary=16,E.storage=12):M.isVector4?(E.boundary=16,E.storage=16):M.isMatrix3?(E.boundary=16,E.storage=48):M.isMatrix4?(E.boundary=16,E.storage=64):M.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(E.boundary=16,E.storage=M.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",M),T===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function x(M){let T=M.target;T.removeEventListener("dispose",x),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:g}}var uv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Kn=null;function dv(){return Kn===null&&(Kn=new vo(uv,16,16,Bi,Gn),Kn.name="DFG_LUT",Kn.minFilter=Qt,Kn.magFilter=Qt,Kn.wrapS=jn,Kn.wrapT=jn,Kn.generateMipmaps=!1,Kn.needsUpdate=!0),Kn}var Ul=class{constructor(e={}){let{canvas:t=Zd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:m=cn}=e;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=a;let b=m,x=new Set([tl,el,Qo]),g=new Set([cn,kn,Ks,os,Jo,Ko]),M=new Uint32Array(4),T=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]},P=null,R=null,y=[],S=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,z=!1,Y=null,N=null,L=null,j=null;this._outputColorSpace=gn;let J=0,Z=0,ae=null,X=-1,ee=null,le=new At,Se=new At,Te=null,se=new at(0),_e=0,he=t.width,ge=t.height,Me=1,Ae=null,Ze=null,Oe=new At(0,0,he,ge),Ue=new At(0,0,he,ge),Ce=!1,ne=new Pi,re=new Mo,de=!1,pe=!1,xe=new bt,Fe=new q,Ie=new At,qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ye=!1;function st(){return ae===null?Me:1}let $=i;function lt(C,W){return t.getContext(C,W)}let tt,vt,we,wt,We,G,u,h,v,I,w,V,B,U,O,ie,A,k,H,ue,ce,fe,ye;try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Le,!1),t.addEventListener("webglcontextrestored",$e,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),$===null){let W="webgl2";if($=lt(W,C),$===null)throw lt(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Be()}catch(C){throw t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),je("WebGLRenderer: "+C.message),C}function Be(){tt=new S_($),tt.init(),ce=new rv($,tt),vt=new d_($,tt,e,ce),we=new iv($,tt),vt.reversedDepthBuffer&&p&&we.buffers.depth.setReversed(!0),N=$.createFramebuffer(),L=$.createFramebuffer(),j=$.createFramebuffer(),wt=new A_($),We=new Hy,G=new sv($,tt,we,We,vt,ce,wt),u=new b_(D),h=new Rg($),fe=new h_($,h),v=new E_($,h,wt,fe),I=new R_($,v,h,fe,wt),k=new w_($,vt,G),O=new f_(We),w=new Vy(D,u,tt,vt,fe,O),V=new cv(D,We),B=new Wy,U=new Jy(tt),A=new c_(D,u,we,I,_,l),ie=new nv(D,I,vt),ye=new hv($,wt,vt,we),H=new u_($,tt,wt),ue=new T_($,tt,wt),wt.programs=w.programs,D.capabilities=vt,D.extensions=tt,D.properties=We,D.renderLists=B,D.shadowMap=ie,D.state=we,D.info=wt}b!==cn&&(F=new P_(b,t.width,t.height,o,s,r));let me=new Vh(D,$);this.xr=me,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let C=tt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=tt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(C){C!==void 0&&(Me=C,this.setSize(he,ge,!1))},this.getSize=function(C){return C.set(he,ge)},this.setSize=function(C,W,oe=!0){if(me.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}he=C,ge=W,t.width=Math.floor(C*Me),t.height=Math.floor(W*Me),oe===!0&&(t.style.width=C+"px",t.style.height=W+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,C,W)},this.getDrawingBufferSize=function(C){return C.set(he*Me,ge*Me).floor()},this.setDrawingBufferSize=function(C,W,oe){he=C,ge=W,Me=oe,t.width=Math.floor(C*oe),t.height=Math.floor(W*oe),this.setViewport(0,0,C,W)},this.setEffects=function(C){if(b===cn){je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let W=0;W<C.length;W++)if(C[W].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(le)},this.getViewport=function(C){return C.copy(Oe)},this.setViewport=function(C,W,oe,Q){C.isVector4?Oe.set(C.x,C.y,C.z,C.w):Oe.set(C,W,oe,Q),we.viewport(le.copy(Oe).multiplyScalar(st()).round())},this.getScissor=function(C){return C.copy(Ue)},this.setScissor=function(C,W,oe,Q){C.isVector4?Ue.set(C.x,C.y,C.z,C.w):Ue.set(C,W,oe,Q),we.scissor(Se.copy(Ue).multiplyScalar(st()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(C){we.setScissorTest(Ce=C)},this.setOpaqueSort=function(C){Ae=C},this.setTransparentSort=function(C){Ze=C},this.getClearColor=function(C){return C.copy(A.getClearColor())},this.setClearColor=function(){A.setClearColor(...arguments)},this.getClearAlpha=function(){return A.getClearAlpha()},this.setClearAlpha=function(){A.setClearAlpha(...arguments)},this.clear=function(C=!0,W=!0,oe=!0){let Q=0;if(C){let te=!1;if(ae!==null){let Pe=ae.texture.format;te=x.has(Pe)}if(te){let Pe=ae.texture.type,ke=g.has(Pe),Re=A.getClearColor(),Ne=A.getClearAlpha(),He=Re.r,Ke=Re.g,ct=Re.b;ke?(M[0]=He,M[1]=Ke,M[2]=ct,M[3]=Ne,$.clearBufferuiv($.COLOR,0,M)):(T[0]=He,T[1]=Ke,T[2]=ct,T[3]=Ne,$.clearBufferiv($.COLOR,0,T))}else Q|=$.COLOR_BUFFER_BIT}W&&(Q|=$.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),oe&&(Q|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&$.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),Y=C},this.dispose=function(){t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),A.dispose(),B.dispose(),U.dispose(),G.dispose(),We.dispose(),u.dispose(),I.dispose(),v.dispose(),fe.dispose(),ye.dispose(),w.dispose(),me.dispose(),me.removeEventListener("sessionstart",An),me.removeEventListener("sessionend",Mi),ti.stop()};function Le(C){C.preventDefault(),_h("WebGLRenderer: Context Lost."),z=!0}function $e(){_h("WebGLRenderer: Context Restored."),z=!1;let C=wt.autoReset,W=ie.enabled,oe=ie.autoUpdate,Q=ie.needsUpdate,te=ie.type;Be(),wt.autoReset=C,ie.enabled=W,ie.autoUpdate=oe,ie.needsUpdate=Q,ie.type=te}function Ee(C){je("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function nt(C){let W=C.target;W.removeEventListener("dispose",nt),dt(W)}function dt(C){Lt(C),We.remove(C)}function Lt(C){let W=We.get(C).programs;W!==void 0&&(W.forEach(function(oe){w.releaseProgram(oe)}),C.isShaderMaterial&&w.releaseShaderCache(C))}this.renderBufferDirect=function(C,W,oe,Q,te,Pe){W===null&&(W=qe);let ke=te.isMesh&&te.matrixWorld.determinantAffine()<0,Re=Up(C,W,oe,Q,te);we.setMaterial(Q,ke);let Ne=oe.index,He=1;if(Q.wireframe===!0){if(Ne=v.getWireframeAttribute(oe),Ne===void 0)return;He=2}let Ke=oe.drawRange,ct=oe.attributes.position,ze=Ke.start*He,ht=(Ke.start+Ke.count)*He;Pe!==null&&(ze=Math.max(ze,Pe.start*He),ht=Math.min(ht,(Pe.start+Pe.count)*He)),Ne!==null?(ze=Math.max(ze,0),ht=Math.min(ht,Ne.count)):ct!=null&&(ze=Math.max(ze,0),ht=Math.min(ht,ct.count));let Dt=ht-ze;if(Dt<0||Dt===1/0)return;fe.setup(te,Q,Re,oe,Ne);let St,Mt=H;if(Ne!==null&&(St=h.get(Ne),Mt=ue,Mt.setIndex(St)),te.isMesh)Q.wireframe===!0?(we.setLineWidth(Q.wireframeLinewidth*st()),Mt.setMode($.LINES)):Mt.setMode($.TRIANGLES);else if(te.isLine){let $t=Q.linewidth;$t===void 0&&($t=1),we.setLineWidth($t*st()),te.isLineSegments?Mt.setMode($.LINES):te.isLineLoop?Mt.setMode($.LINE_LOOP):Mt.setMode($.LINE_STRIP)}else te.isPoints?Mt.setMode($.POINTS):te.isSprite&&Mt.setMode($.TRIANGLES);if(te.isBatchedMesh)if(tt.get("WEBGL_multi_draw"))Mt.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let $t=te._multiDrawStarts,Ge=te._multiDrawCounts,Jt=te._multiDrawCount,gt=Ne?h.get(Ne).bytesPerElement:1,Wi=We.get(Q).currentProgram.getUniforms();for(let Wt=0;Wt<Jt;Wt++)Wi.setValue($,"_gl_DrawID",Wt),Mt.render($t[Wt]/gt,Ge[Wt])}else if(te.isInstancedMesh)Mt.renderInstances(ze,Dt,te.count);else if(oe.isInstancedBufferGeometry){let $t=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,Ge=Math.min(oe.instanceCount,$t);Mt.renderInstances(ze,Dt,Ge)}else Mt.render(ze,Dt)};function sn(C,W,oe,Q){Y!==null&&C.isNodeMaterial&&Y.setObject(Q,C),de===!0&&O.setState(C,oe,!1),C.transparent===!0&&C.side===In&&C.forceSinglePass===!1?(C.side=en,C.needsUpdate=!0,ur(C,W,Q),C.side=Fi,C.needsUpdate=!0,ur(C,W,Q),C.side=In):ur(C,W,Q)}this.compile=function(C,W,oe=null){oe===null&&(oe=C),Y!==null&&Y.renderStart(C,W,oe),R=U.get(oe),R.init(W),S.push(R),oe.traverseVisible(function(te){te.isLight&&te.layers.test(W.layers)&&(R.pushLight(te),te.castShadow&&R.pushShadow(te))}),C!==oe&&C.traverseVisible(function(te){te.isLight&&te.layers.test(W.layers)&&(R.pushLight(te),te.castShadow&&R.pushShadow(te))}),R.setupLights(),Y!==null&&Y.updateLights(R.state.lightsArray),pe=this.localClippingEnabled,de=O.init(this.clippingPlanes,pe),de===!0&&O.setGlobalState(this.clippingPlanes,W),Y!==null&&ie.render(R.state.shadowsArray,oe,W);let Q=new Set;return C.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let Pe=te.material;if(Pe)if(Array.isArray(Pe))for(let ke=0;ke<Pe.length;ke++){let Re=Pe[ke];sn(Re,oe,W,te),Q.add(Re)}else sn(Pe,oe,W,te),Q.add(Pe)}),R=S.pop(),Y!==null&&Y.renderEnd(),Q},this.compileAsync=function(C,W,oe=null){let Q=this.compile(C,W,oe);return new Promise(te=>{function Pe(){if(Q.forEach(function(ke){let Ne=We.get(ke).currentProgram;(Ne===void 0||Ne.isReady())&&Q.delete(ke)}),Q.size===0){te(C);return}setTimeout(Pe,10)}tt.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let Zt=null;function fn(C){Zt&&Zt(C)}function An(){ti.stop()}function Mi(){ti.start()}let ti=new Lf;ti.setAnimationLoop(fn),typeof self<"u"&&ti.setContext(self),this.setAnimationLoop=function(C){Zt=C,me.setAnimationLoop(C),C===null?ti.stop():ti.start()},me.addEventListener("sessionstart",An),me.addEventListener("sessionend",Mi),this.render=function(C,W){if(W!==void 0&&W.isCamera!==!0){je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;Y!==null&&Y.renderStart(C,W);let oe=me.enabled===!0&&me.isPresenting===!0,Q=F!==null&&(ae===null||oe)&&F.begin(D,ae);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(me.cameraAutoUpdate===!0&&me.updateCamera(W),W=me.getCamera()),C.isScene===!0&&C.onBeforeRender(D,C,W,ae),R=U.get(C,S.length),R.init(W),R.state.textureUnits=G.getTextureUnits(),S.push(R),xe.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?re.setFromArrayCamera(W):ne.setFromProjectionMatrix(xe,Rn,W.reversedDepth),pe=this.localClippingEnabled,de=O.init(this.clippingPlanes,pe),P=B.get(C,y.length),P.init(),y.push(P),this.info.render.frame++,me.enabled===!0&&me.isPresenting===!0){let ke=D.xr.getDepthSensingMesh();ke!==null&&hr(ke,W,-1/0,D.sortObjects)}hr(C,W,0,D.sortObjects),P.finish(),Y!==null&&Y.updateLights(R.state.lightsArray),D.sortObjects===!0&&P.sort(Ae,Ze),Ye=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,Ye&&A.addToRenderList(P,C),this.info.autoReset===!0&&this.info.reset(),de===!0&&O.beginShadows();let te=R.state.shadowsArray;if(ie.render(te,C,W),de===!0&&O.endShadows(),(Q&&F.hasRenderPass())===!1){let ke=P.opaque,Re=P.transmissive;if(R.setupLights(),W.isArrayCamera){let Ne=W.cameras;if(Re.length>0)for(let He=0,Ke=Ne.length;He<Ke;He++){let ct=Ne[He];mu(ke,Re,C,ct)}Ye&&A.render(C);for(let He=0,Ke=Ne.length;He<Ke;He++){let ct=Ne[He];Ea(P,C,ct,ct.viewport)}}else Re.length>0&&mu(ke,Re,C,W),Ye&&A.render(C),Ea(P,C,W)}ae!==null&&Z===0&&(G.updateMultisampleRenderTarget(ae),G.updateRenderTargetMipmap(ae)),Q&&F.end(D),C.isScene===!0&&C.onAfterRender(D,C,W),fe.resetDefaultState(),X=-1,ee=null,S.pop(),S.length>0?(R=S[S.length-1],G.setTextureUnits(R.state.textureUnits),de===!0&&O.setGlobalState(D.clippingPlanes,R.state.camera)):R=null,y.pop(),y.length>0?P=y[y.length-1]:P=null,Y!==null&&Y.renderEnd()};function hr(C,W,oe,Q){if(C.visible===!1)return;if(C.layers.test(W.layers)){if(C.isGroup)oe=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(W);else if(C.isLight)R.pushLight(C),C.castShadow&&R.pushShadow(C);else if(C.isSprite){let ke=W.isArrayCamera?re:ne;if(!C.frustumCulled||C.intersectsFrustum(ke)){Q&&Ie.setFromMatrixPosition(C.matrixWorld).applyMatrix4(xe);let Re=I.update(C),Ne=C.material;Ne.visible&&P.push(C,Re,Ne,oe,Ie.z,null,W)}}else if(C.isMesh||C.isLine||C.isPoints){let ke=W.isArrayCamera?re:ne;if(!C.frustumCulled||C.intersectsFrustum(ke)){let Re=I.update(C),Ne=C.material;if(Q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ie.copy(C.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),Ie.copy(Re.boundingSphere.center)),Ie.applyMatrix4(C.matrixWorld).applyMatrix4(xe)),Array.isArray(Ne)){let He=Re.groups;for(let Ke=0,ct=He.length;Ke<ct;Ke++){let ze=He[Ke],ht=Ne[ze.materialIndex];ht&&ht.visible&&P.push(C,Re,ht,oe,Ie.z,ze,W)}}else Ne.visible&&P.push(C,Re,Ne,oe,Ie.z,null,W)}}}let Pe=C.children;for(let ke=0,Re=Pe.length;ke<Re;ke++)hr(Pe[ke],W,oe,Q)}function Ea(C,W,oe,Q){let{opaque:te,transmissive:Pe,transparent:ke}=C;R.setupLightsView(oe),de===!0&&O.setGlobalState(D.clippingPlanes,oe),Q&&we.viewport(le.copy(Q)),te.length>0&&Ta(te,W,oe),Pe.length>0&&Ta(Pe,W,oe),ke.length>0&&Ta(ke,W,oe),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function mu(C,W,oe,Q){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[Q.id]===void 0){let ze=tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[Q.id]=new yn(1,1,{generateMipmaps:!0,type:ze?Gn:cn,minFilter:xi,samples:Math.max(4,vt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let Pe=R.state.transmissionRenderTarget[Q.id],ke=Q.viewport||le;Pe.setSize(ke.z*D.transmissionResolutionScale,ke.w*D.transmissionResolutionScale);let Re=D.getRenderTarget(),Ne=D.getActiveCubeFace(),He=D.getActiveMipmapLevel();D.setRenderTarget(Pe),D.getClearColor(se),_e=D.getClearAlpha(),_e<1&&D.setClearColor(16777215,.5),D.clear(),Ye&&A.render(oe);let Ke=D.toneMapping;D.toneMapping=Jn;let ct=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),R.setupLightsView(Q),de===!0&&O.setGlobalState(D.clippingPlanes,Q),Ta(C,oe,Q),G.updateMultisampleRenderTarget(Pe),G.updateRenderTargetMipmap(Pe),tt.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let ht=0,Dt=W.length;ht<Dt;ht++){let St=W[ht],{object:Mt,geometry:$t,material:Ge,group:Jt}=St;if(Ge.side===In&&Mt.layers.test(Q.layers)){let gt=Ge.side;Ge.side=en,Ge.needsUpdate=!0,gu(Mt,oe,Q,$t,Ge,Jt),Ge.side=gt,Ge.needsUpdate=!0,ze=!0}}ze===!0&&(G.updateMultisampleRenderTarget(Pe),G.updateRenderTargetMipmap(Pe))}D.setRenderTarget(Re,Ne,He),D.setClearColor(se,_e),ct!==void 0&&(Q.viewport=ct),D.toneMapping=Ke}function Ta(C,W,oe){let Q=W.isScene===!0?W.overrideMaterial:null;for(let te=0,Pe=C.length;te<Pe;te++){let ke=C[te],{object:Re,geometry:Ne,group:He}=ke,Ke=ke.material;Ke.allowOverride===!0&&Q!==null&&(Ke=Q),Re.layers.test(oe.layers)&&gu(Re,W,oe,Ne,Ke,He)}}function gu(C,W,oe,Q,te,Pe){Y!==null&&te.isNodeMaterial&&Y.setObject(C,te),C.onBeforeRender(D,W,oe,Q,te,Pe),C.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),te.onBeforeRender(D,W,oe,Q,C,Pe),te.transparent===!0&&te.side===In&&te.forceSinglePass===!1?(te.side=en,te.needsUpdate=!0,D.renderBufferDirect(oe,W,Q,te,C,Pe),te.side=Fi,te.needsUpdate=!0,D.renderBufferDirect(oe,W,Q,te,C,Pe),te.side=In):D.renderBufferDirect(oe,W,Q,te,C,Pe),C.onAfterRender(D,W,oe,Q,te,Pe)}function xu(C){let W=0;for(let oe of C)oe.texture!==null&&W++;return W}function ur(C,W,oe){W.isScene!==!0&&(W=qe);let Q=We.get(C),te=R.state.lights,Pe=R.state.shadowsArray,ke=te.state.version,Re=w.getParameters(C,te.state,Pe,W,oe,R.state.lightProbeGridArray),Ne=w.getProgramCacheKey(Re),He=Q.programs;Q.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?W.environment:null,Q.fog=W.fog;let Ke=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;Q.envMap=u.get(C.envMap||Q.environment,Ke),Q.envMapRotation=Q.environment!==null&&C.envMap===null?W.environmentRotation:C.envMapRotation,He===void 0&&(C.addEventListener("dispose",nt),He=new Map,Q.programs=He,Q.programVariants=new Map);let ct=He.get(Ne);if(ct!==void 0){if(Q.currentProgram===ct&&Q.lightsStateVersion===ke)return yu(C,Re),ct}else Re.uniforms=w.getUniforms(C),Y!==null&&C.isNodeMaterial&&Y.build(C,oe,Re),C.onBeforeCompile(Re,D),ct=w.acquireProgram(Re,Ne),He.set(Ne,ct),Q.uniforms=Re.uniforms;let ze=Q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ze.clippingPlanes=O.uniform),yu(C,Re),Q.needsLights=Bp(C),Q.lightsStateVersion=ke,Q.needsLights&&(ze.ambientLightColor.value=te.state.ambient,ze.lightProbe.value=te.state.probe,ze.sunLights.value=te.state.sun,ze.sunLightShadows.value=te.state.sunShadow,ze.directionalLights.value=te.state.directional,ze.directionalLightShadows.value=te.state.directionalShadow,ze.spotLights.value=te.state.spot,ze.spotLightShadows.value=te.state.spotShadow,ze.rectAreaLights.value=te.state.rectArea,ze.ltc_1.value=te.state.rectAreaLTC1,ze.ltc_2.value=te.state.rectAreaLTC2,ze.pointLights.value=te.state.point,ze.pointLightShadows.value=te.state.pointShadow,ze.hemisphereLights.value=te.state.hemi,ze.sunShadowMatrix.value=te.state.sunShadowMatrix,ze.sunShadowCascade.value=te.state.sunShadowCascade,ze.directionalShadowMatrix.value=te.state.directionalShadowMatrix,ze.spotLightMatrix.value=te.state.spotLightMatrix,ze.spotLightMap.value=te.state.spotLightMap,ze.pointShadowMatrix.value=te.state.pointShadowMatrix),Q.numLightProbeGrids=xu(R.state.lightProbeGridArray),Q.currentProgram=ct,Q.uniformsList=null,ct}function Op(C,W,oe,Q,te){let Pe=We.get(C),ke=Pe.currentProgram.id+","+Q+","+te,Re=Pe.programVariants.get(ke);return Re===void 0?(Re=ur(C,W,oe),Pe.programVariants.set(ke,Re)):(Pe.currentProgram=Re,Pe.uniformsList=null,Pe.outputColorSpace=Q,Pe.toneMapping=te),Re}function _u(C){if(C.uniformsList===null){let W=C.currentProgram.getUniforms();C.uniformsList=Qs.seqWithValue(W.seq,C.uniforms)}return C.uniformsList}function yu(C,W){let oe=We.get(C);oe.outputColorSpace=W.outputColorSpace,oe.batching=W.batching,oe.batchingColor=W.batchingColor,oe.instancing=W.instancing,oe.instancingColor=W.instancingColor,oe.instancingMorph=W.instancingMorph,oe.skinning=W.skinning,oe.morphTargets=W.morphTargets,oe.morphNormals=W.morphNormals,oe.morphColors=W.morphColors,oe.morphTargetsCount=W.morphTargetsCount,oe.numClippingPlanes=W.numClippingPlanes,oe.numIntersection=W.numClipIntersection,oe.vertexAlphas=W.vertexAlphas,oe.vertexTangents=W.vertexTangents,oe.toneMapping=W.toneMapping}function Up(C,W,oe,Q,te){W.isScene!==!0&&(W=qe),G.resetTextureUnits();let Pe=W.fog,ke=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?W.environment:null,Re=ae===null?D.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:ut.workingColorSpace,Ne=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,He=u.get(Q.envMap||ke,Ne),Ke=Q.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,ct=!!oe.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),ze=!!oe.morphAttributes.position,ht=!!oe.morphAttributes.normal,Dt=!!oe.morphAttributes.color,St=Jn;Q.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(St=D.toneMapping);let Mt=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,$t=Mt!==void 0?Mt.length:0,Ge=We.get(Q),Jt=R.state.lights;if(de===!0&&(pe===!0||C!==ee)){let Rt=C===ee&&Q.id===X;O.setState(Q,C,Rt)}let gt=!1,Wi=!1;Q.version===Ge.__version?Ge.needsLights&&Ge.lightsStateVersion!==Jt.state.version||te.isBatchedMesh&&Ge.batching===!1||!te.isBatchedMesh&&Ge.batching===!0||te.isBatchedMesh&&Ge.batchingColor===!0&&te._colorsTexture===null||te.isBatchedMesh&&Ge.batchingColor===!1&&te._colorsTexture!==null||te.isInstancedMesh&&Ge.instancing===!1||!te.isInstancedMesh&&Ge.instancing===!0||te.isSkinnedMesh&&Ge.skinning===!1||!te.isSkinnedMesh&&Ge.skinning===!0||te.isInstancedMesh&&Ge.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&Ge.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&Ge.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&Ge.instancingMorph===!1&&te.morphTexture!==null||Ge.envMap!==He||Q.fog===!0&&Ge.fog!==Pe||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==O.numPlanes||Ge.numIntersection!==O.numIntersection)||Ge.vertexAlphas!==Ke||Ge.vertexTangents!==ct||Ge.morphTargets!==ze||Ge.morphNormals!==ht||Ge.morphColors!==Dt||Ge.morphTargetsCount!==$t||Ge.numLightProbeGrids!==xu(R.state.lightProbeGridArray)?gt=!0:(Ge.outputColorSpace!==Re||Ge.toneMapping!==St)&&(Wi=!0):(gt=!0,Ge.__version=Q.version);let Wt=Ge.currentProgram;(gt===!0||Wi===!0)&&(Wt=Wi===!0?Op(Q,W,te,Re,St):ur(Q,W,te),Y&&Q.isNodeMaterial&&Y.onUpdateProgram(Q,Wt,Ge));let Aa=!1,bi=!1,Xi=!1,pt=Wt.getUniforms(),Vt=Ge.uniforms;if(we.useProgram(Wt.program)&&(Aa=!0,bi=!0,Xi=!0),Q.id!==X&&(X=Q.id,bi=!0),Aa||ee!==C){we.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),pt.setValue($,"projectionMatrix",C.projectionMatrix),pt.setValue($,"viewMatrix",C.matrixWorldInverse);let kt=pt.map.cameraPosition;kt!==void 0&&kt.setValue($,Fe.setFromMatrixPosition(C.matrixWorld)),vt.logarithmicDepthBuffer&&pt.setValue($,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&pt.setValue($,"isOrthographic",C.isOrthographicCamera===!0),ee!==C&&(ee=C,bi=!0,Xi=!0)}if(Ge.needsLights&&(Jt.state.sunShadowMap.length>0&&pt.setValue($,"sunShadowMap",Jt.state.sunShadowMap,G),Jt.state.directionalShadowMap.length>0&&pt.setValue($,"directionalShadowMap",Jt.state.directionalShadowMap,G),Jt.state.spotShadowMap.length>0&&pt.setValue($,"spotShadowMap",Jt.state.spotShadowMap,G),Jt.state.pointShadowMap.length>0&&pt.setValue($,"pointShadowMap",Jt.state.pointShadowMap,G)),te.isSkinnedMesh){pt.setOptional($,te,"bindMatrix"),pt.setOptional($,te,"bindMatrixInverse");let Rt=te.skeleton;Rt&&(Rt.boneTexture===null&&Rt.computeBoneTexture(),pt.setValue($,"boneTexture",Rt.boneTexture,G))}te.isBatchedMesh&&(pt.setOptional($,te,"batchingTexture"),pt.setValue($,"batchingTexture",te._matricesTexture,G),pt.setOptional($,te,"batchingIdTexture"),pt.setValue($,"batchingIdTexture",te._indirectTexture,G),pt.setOptional($,te,"batchingColorTexture"),te._colorsTexture!==null&&pt.setValue($,"batchingColorTexture",te._colorsTexture,G));let Dn=oe.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&k.update(te,oe,Wt),(bi||Ge.receiveShadow!==te.receiveShadow)&&(Ge.receiveShadow=te.receiveShadow,pt.setValue($,"receiveShadow",te.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&W.environment!==null&&(Vt.envMapIntensity.value=W.environmentIntensity),Vt.dfgLUT!==void 0&&(Vt.dfgLUT.value=dv()),bi){if(pt.setValue($,"toneMappingExposure",D.toneMappingExposure),Ge.needsLights&&Fp(Vt,Xi),Pe&&Q.fog===!0&&V.refreshFogUniforms(Vt,Pe),V.refreshMaterialUniforms(Vt,Q,Me,ge,R.state.transmissionRenderTarget[C.id]),Ge.needsLights&&Ge.numLightProbeGrids>0){let Rt=E,kt=0;for(let ni of R.state.lightProbeGridArray)ni.texture!==null&&(Rt.textures[kt]=ni.texture,Rt.min[kt]=ni.boundingBox.min,Rt.max[kt]=ni.boundingBox.max,Rt.resolution[kt]=ni.resolution,kt++);for(let ni in Rt)Rt[ni].length=kt;Vt.probesSH.value=Rt.textures,Vt.probesMin.value=Rt.min,Vt.probesMax.value=Rt.max,Vt.probesResolution.value=Rt.resolution}Qs.upload($,_u(Ge),Vt,G)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Qs.upload($,_u(Ge),Vt,G),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&pt.setValue($,"center",te.center),pt.setValue($,"modelViewMatrix",te.modelViewMatrix),pt.setValue($,"normalMatrix",te.normalMatrix),pt.setValue($,"modelMatrix",te.matrixWorld),Q.uniformsGroups!==void 0){let Rt=Q.uniformsGroups;for(let kt=0,ni=Rt.length;kt<ni;kt++){let Mu=Rt[kt];ye.update(Mu,Wt),ye.bind(Mu,Wt)}}return Wt}function Fp(C,W){C.ambientLightColor.needsUpdate=W,C.lightProbe.needsUpdate=W,C.sunLights.needsUpdate=W,C.sunLightShadows.needsUpdate=W,C.directionalLights.needsUpdate=W,C.directionalLightShadows.needsUpdate=W,C.pointLights.needsUpdate=W,C.pointLightShadows.needsUpdate=W,C.spotLights.needsUpdate=W,C.spotLightShadows.needsUpdate=W,C.rectAreaLights.needsUpdate=W,C.hemisphereLights.needsUpdate=W}function Bp(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return ae},this.setRenderTargetTextures=function(C,W,oe){let Q=We.get(C);Q.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),We.get(C.texture).__webglTexture=W,We.get(C.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:oe,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,W){let oe=We.get(C);oe.__webglFramebuffer=W,oe.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(C,W=0,oe=0){ae=C,J=W,Z=oe;let Q=null,te=!1,Pe=!1;if(C){let Re=We.get(C);if(Re.__useDefaultFramebuffer!==void 0){we.bindFramebuffer($.FRAMEBUFFER,Re.__webglFramebuffer),le.copy(C.viewport),Se.copy(C.scissor),Te=C.scissorTest,we.viewport(le),we.scissor(Se),we.setScissorTest(Te),X=-1;return}else if(Re.__webglFramebuffer===void 0)G.setupRenderTarget(C);else if(Re.__hasExternalTextures)G.rebindTextures(C,We.get(C.texture).__webglTexture,We.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Ke=C.depthTexture;if(Re.__boundDepthTexture!==Ke){if(Ke!==null&&We.has(Ke)&&(C.width!==Ke.image.width||C.height!==Ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");G.setupDepthRenderbuffer(C)}}let Ne=C.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(Pe=!0);let He=We.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(He[W])?Q=He[W][oe]:Q=He[W],te=!0):C.samples>0&&G.useMultisampledRTT(C)===!1?Q=We.get(C).__webglMultisampledFramebuffer:Array.isArray(He)?Q=He[oe]:Q=He,le.copy(C.viewport),Se.copy(C.scissor),Te=C.scissorTest}else le.copy(Oe).multiplyScalar(Me).floor(),Se.copy(Ue).multiplyScalar(Me).floor(),Te=Ce;if(oe!==0&&(Q=N),we.bindFramebuffer($.FRAMEBUFFER,Q)&&we.drawBuffers(C,Q),we.viewport(le),we.scissor(Se),we.setScissorTest(Te),te){let Re=We.get(C.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+W,Re.__webglTexture,oe)}else if(Pe){let Re=W;for(let Ne=0;Ne<C.textures.length;Ne++){let He=We.get(C.textures[Ne]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+Ne,He.__webglTexture,oe,Re)}}else if(C!==null&&oe!==0){let Re=We.get(C.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Re.__webglTexture,oe)}X=-1};function vu(C){let W=We.get(C);return(W.__readFormat!==C.format||W.__readType!==C.type)&&(W.__readFormat=C.format,W.__readType=C.type,W.__formatReadable=vt.textureFormatReadable(C.format),W.__typeReadable=vt.textureTypeReadable(C.type)),W}this.readRenderTargetPixels=function(C,W,oe,Q,te,Pe,ke,Re=0){if(!(C&&C.isWebGLRenderTarget)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=We.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ke!==void 0&&(Ne=Ne[ke],Array.isArray(Ne)&&(Ne=Ne[0])),Ne){we.bindFramebuffer($.FRAMEBUFFER,Ne);try{let He=C.textures[Re],Ke=He.format,ct=He.type;C.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Re);let ze=vu(He);if(ze.__formatReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ze.__typeReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=C.width-Q&&oe>=0&&oe<=C.height-te&&$.readPixels(W,oe,Q,te,ce.convert(Ke),ce.convert(ct),Pe)}finally{let He=ae!==null?We.get(ae).__webglFramebuffer:null;we.bindFramebuffer($.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(C,W,oe,Q,te,Pe,ke,Re=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=We.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ke!==void 0&&(Ne=Ne[ke],Array.isArray(Ne)&&(Ne=Ne[0])),Ne)if(W>=0&&W<=C.width-Q&&oe>=0&&oe<=C.height-te){we.bindFramebuffer($.FRAMEBUFFER,Ne);let He=C.textures[Re],Ke=He.format,ct=He.type;C.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Re);let ze=vu(He);if(ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ht=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,ht),$.bufferData($.PIXEL_PACK_BUFFER,Pe.byteLength,$.STREAM_READ),$.readPixels(W,oe,Q,te,ce.convert(Ke),ce.convert(ct),0),$.bindBuffer($.PIXEL_PACK_BUFFER,null);let Dt=ae!==null?We.get(ae).__webglFramebuffer:null;we.bindFramebuffer($.FRAMEBUFFER,Dt);let St=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await Kd($,St,4),$.bindBuffer($.PIXEL_PACK_BUFFER,ht),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,Pe),$.bindBuffer($.PIXEL_PACK_BUFFER,null),$.deleteBuffer(ht),$.deleteSync(St),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,W=null,oe=0){let Q=Math.pow(2,-oe),te=Math.floor(C.image.width*Q),Pe=Math.floor(C.image.height*Q),ke=W!==null?W.x:0,Re=W!==null?W.y:0;G.setTexture2D(C,0),$.copyTexSubImage2D($.TEXTURE_2D,oe,0,0,ke,Re,te,Pe),we.unbindTexture()},this.copyTextureToTexture=function(C,W,oe=null,Q=null,te=0,Pe=0){let ke,Re,Ne,He,Ke,ct,ze,ht,Dt,St=C.isCompressedTexture?C.mipmaps[Pe]:C.image;if(oe!==null)ke=oe.max.x-oe.min.x,Re=oe.max.y-oe.min.y,Ne=oe.isBox3?oe.max.z-oe.min.z:1,He=oe.min.x,Ke=oe.min.y,ct=oe.isBox3?oe.min.z:0;else{let pt=Math.pow(2,-te);ke=Math.floor(St.width*pt),Re=Math.floor(St.height*pt),C.isDataArrayTexture?Ne=St.depth:C.isData3DTexture?Ne=Math.floor(St.depth*pt):Ne=1,He=0,Ke=0,ct=0}Q!==null?(ze=Q.x,ht=Q.y,Dt=Q.z):(ze=0,ht=0,Dt=0);let Mt=ce.convert(W.format),$t=ce.convert(W.type),Ge;W.isData3DTexture?(G.setTexture3D(W,0),Ge=$.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(G.setTexture2DArray(W,0),Ge=$.TEXTURE_2D_ARRAY):(G.setTexture2D(W,0),Ge=$.TEXTURE_2D),we.activeTexture($.TEXTURE0),we.pixelStorei($.UNPACK_FLIP_Y_WEBGL,W.flipY),we.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),we.pixelStorei($.UNPACK_ALIGNMENT,W.unpackAlignment);let Jt=we.getParameter($.UNPACK_ROW_LENGTH),gt=we.getParameter($.UNPACK_IMAGE_HEIGHT),Wi=we.getParameter($.UNPACK_SKIP_PIXELS),Wt=we.getParameter($.UNPACK_SKIP_ROWS),Aa=we.getParameter($.UNPACK_SKIP_IMAGES);we.pixelStorei($.UNPACK_ROW_LENGTH,St.width),we.pixelStorei($.UNPACK_IMAGE_HEIGHT,St.height),we.pixelStorei($.UNPACK_SKIP_PIXELS,He),we.pixelStorei($.UNPACK_SKIP_ROWS,Ke),we.pixelStorei($.UNPACK_SKIP_IMAGES,ct);let bi=C.isDataArrayTexture||C.isData3DTexture,Xi=W.isDataArrayTexture||W.isData3DTexture;if(C.isDepthTexture){let pt=We.get(C),Vt=We.get(W),Dn=We.get(pt.__renderTarget),Rt=We.get(Vt.__renderTarget);we.bindFramebuffer($.READ_FRAMEBUFFER,Dn.__webglFramebuffer),we.bindFramebuffer($.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let kt=0;kt<Ne;kt++)bi&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,We.get(C).__webglTexture,te,ct+kt),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,We.get(W).__webglTexture,Pe,Dt+kt)),$.blitFramebuffer(He,Ke,He+ke,Ke+Re,ze,ht,ze+ke,ht+Re,$.DEPTH_BUFFER_BIT,$.NEAREST);we.bindFramebuffer($.READ_FRAMEBUFFER,null),we.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(te!==0||C.isRenderTargetTexture||We.has(C)){let pt=We.get(C),Vt=We.get(W);we.bindFramebuffer($.READ_FRAMEBUFFER,L),we.bindFramebuffer($.DRAW_FRAMEBUFFER,j);for(let Dn=0;Dn<Ne;Dn++)bi?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,pt.__webglTexture,te,ct+Dn):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,pt.__webglTexture,te),Xi?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Vt.__webglTexture,Pe,Dt+Dn):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Vt.__webglTexture,Pe),te!==0?$.blitFramebuffer(He,Ke,He+ke,Ke+Re,ze,ht,ze+ke,ht+Re,$.COLOR_BUFFER_BIT,$.NEAREST):Xi?$.copyTexSubImage3D(Ge,Pe,ze,ht,Dt+Dn,He,Ke,ke,Re):$.copyTexSubImage2D(Ge,Pe,ze,ht,He,Ke,ke,Re);we.bindFramebuffer($.READ_FRAMEBUFFER,null),we.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else Xi?C.isDataTexture||C.isData3DTexture?$.texSubImage3D(Ge,Pe,ze,ht,Dt,ke,Re,Ne,Mt,$t,St.data):W.isCompressedArrayTexture?$.compressedTexSubImage3D(Ge,Pe,ze,ht,Dt,ke,Re,Ne,Mt,St.data):$.texSubImage3D(Ge,Pe,ze,ht,Dt,ke,Re,Ne,Mt,$t,St):C.isDataTexture?$.texSubImage2D($.TEXTURE_2D,Pe,ze,ht,ke,Re,Mt,$t,St.data):C.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,Pe,ze,ht,St.width,St.height,Mt,St.data):$.texSubImage2D($.TEXTURE_2D,Pe,ze,ht,ke,Re,Mt,$t,St);we.pixelStorei($.UNPACK_ROW_LENGTH,Jt),we.pixelStorei($.UNPACK_IMAGE_HEIGHT,gt),we.pixelStorei($.UNPACK_SKIP_PIXELS,Wi),we.pixelStorei($.UNPACK_SKIP_ROWS,Wt),we.pixelStorei($.UNPACK_SKIP_IMAGES,Aa),Pe===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&$.generateMipmap(Ge),we.unbindTexture()},this.initRenderTarget=function(C){We.get(C).__webglFramebuffer===void 0&&G.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?G.setTextureCube(C,0):C.isData3DTexture?G.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?G.setTexture2DArray(C,0):G.setTexture2D(C,0),we.unbindTexture()},this.resetState=function(){J=0,Z=0,ae=null,we.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};var fv=n=>n.map(e=>{let t=new ns(e[0].map(i=>new be(i[0],i[1])));return e.slice(1).forEach(i=>t.holes.push(new Ii(i.map(s=>new be(s[0],s[1]))))),t});function pv(n){let e=n(0,0,0),t=n(1,0,0),i=n(0,1,0),s=n(0,0,1),r=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],a=[i[0]-e[0],i[1]-e[1],i[2]-e[2]],o=[s[0]-e[0],s[1]-e[1],s[2]-e[2]];return Math.sign(r[0]*(a[1]*o[2]-a[2]*o[1])-r[1]*(a[0]*o[2]-a[2]*o[0])+r[2]*(a[0]*o[1]-a[1]*o[0]))}function $f(n,e,t,i=1){let s=n.attributes.position,r=new Float32Array(s.count*3);for(let o=0;o<s.count;o++){let l=e(...t(s.getX(o),s.getY(o),s.getZ(o)));r[3*o]=l[0],r[3*o+1]=l[1],r[3*o+2]=l[2]}if(pv(e)*i<0)for(let o=0;o<r.length;o+=9)for(let l=0;l<3;l++){let c=r[o+3+l];r[o+3+l]=r[o+6+l],r[o+6+l]=c}let a=new ln;return a.setAttribute("position",new Cn(r,3)),a.computeVertexNormals(),n.dispose(),a}function $h(n,e,{ingleteIni:t=!0,ingleteFin:i=!0},s){let r=new Ws(fv(n),{depth:1,bevelEnabled:!1,steps:1,curveSegments:6});return $f(r,s,(a,o,l)=>[a,o,l<.5?t?-o:0:e+(i?o:0)])}function Wh(n){let e=n.taladro/2,t=Math.max(e+.2,Math.min((n.avellanadoDiam||8.8)/2,n.llaveAncho/2-.6));return{rA:t,hA:Math.min(t-e,n.llave-1)}}function mv(n,e,t){let i=n.ranura;return i.cara==="exterior"?[n.P-t,i.centro+e]:[i.centro+e,n.S-t]}function Hh(n,e,t,i,s,r,a=!0){let o=n.ranura.cara==="exterior"?-1:1,l=e.llaveAncho/2,c=e.llave,d=e.taladro/2,f=a?Math.max(e.colaFondo||e.llaveAncho,e.llaveAncho)/2:l,{rA:p,hA:m}=Wh(e),_=new ns([new be(-l,0),new be(l,0),new be(l,t),new be(-l,t)]);for(let M of i){let T=new Ii;T.absarc(0,M,p,0,Math.PI*2,!0),_.holes.push(T)}let b=(M,T)=>Math.abs(Math.abs(M)-l)<1e-6?Math.sign(M)*(l+(f-l)*T/c):M,x=(M,T)=>i.find(E=>Math.abs(Math.hypot(M,T-E)-p)<.001);return[$f(new Ws(_,{depth:1,bevelEnabled:!1,steps:2,curveSegments:20}),r,(M,T,E)=>{let P=E<.25?0:E<.75?m:c,R=E>.25?x(M,T):void 0;if(R!==void 0){let F=d/p;M*=F,T=R+(T-R)*F}let[y,S]=mv(n,b(M,P),P);return[y,S,s&&T<1e-6?-S:T]},o)]}function Xh(n,e,t){let i=e.brazo,s=[Math.min(15,i/3),i-10];return[...Hh(n,e,i,s,!0,t.a,!0),...Hh(n,e,i,s,!0,t.b,!1)]}function qh(n,e,t){return Hh(n,e,e.ancho,[e.ancho/4,e.ancho*3/4],!1,t)}var Hf={a:(n,e,t)=>[t,e,n],b:(n,e,t)=>[-e,-t,n]};function tr(n,e=n.ac||ji){let t=n.ranura.centro-Math.max(e.colaFondo||e.llaveAncho,e.llaveAncho)/2,i=n.ranura.cara==="exterior"?([s,r,a])=>[s,r,n.P-a]:([s,r,a])=>[s,r,a-t];return Xh(n,e,{a:(s,r,a)=>i(Hf.a(s,r,a)),b:(s,r,a)=>i(Hf.b(s,r,a))})}var gv=n=>n.ranura.cara==="exterior"?([e,t,i])=>[e,t,n.P-i]:([e,t,i])=>[e,i,n.S-t];function nr(n,e=n.ac||ji){let t=gv(n);return qh(n,e,(i,s,r)=>t([r,s,i]))}function kl(n){let e=0;for(let t of n){let i=t.attributes.position.array;for(let s=0;s<i.length;s+=9)e+=(i[s]*(i[s+4]*i[s+8]-i[s+5]*i[s+7])-i[s+1]*(i[s+3]*i[s+8]-i[s+5]*i[s+6])+i[s+2]*(i[s+3]*i[s+7]-i[s+4]*i[s+6]))/6}return e}function xv(n){let e=[1/0,1/0,1/0],t=[-1/0,-1/0,-1/0];for(let i of n){let s=i.attributes.position.array;for(let r=0;r<s.length;r++)e[r%3]=Math.min(e[r%3],s[r]),t[r%3]=Math.max(t[r%3],s[r])}return{min:e,max:t}}function Wf(n,e="AISLANTECH"){let t=xv(n),i=[-t.min[0],-t.min[1],-t.min[2]],s=n.reduce((l,c)=>l+c.attributes.position.count/3,0),r=new ArrayBuffer(84+50*s),a=new DataView(r);for(let l=0;l<Math.min(80,e.length);l++)a.setUint8(l,e.charCodeAt(l)&127);a.setUint32(80,s,!0);let o=84;for(let l of n){let c=l.attributes.position.array;for(let d=0;d<c.length;d+=9){let f=[0,3,6].map(M=>[c[d+M]+i[0],c[d+M+1]+i[1],c[d+M+2]+i[2]]),p=[f[1][0]-f[0][0],f[1][1]-f[0][1],f[1][2]-f[0][2]],m=[f[2][0]-f[0][0],f[2][1]-f[0][1],f[2][2]-f[0][2]],_=p[1]*m[2]-p[2]*m[1],b=p[2]*m[0]-p[0]*m[2],x=p[0]*m[1]-p[1]*m[0],g=Math.hypot(_,b,x)||1;a.setFloat32(o,_/g,!0),a.setFloat32(o+4,b/g,!0),a.setFloat32(o+8,x/g,!0),o+=12;for(let M of f)a.setFloat32(o,M[0],!0),a.setFloat32(o+4,M[1],!0),a.setFloat32(o+8,M[2],!0),o+=12;a.setUint16(o,0,!0),o+=2}}return new Uint8Array(r)}var hn=n=>Math.abs(n-Math.round(n))<.05?String(Math.round(n)):n.toFixed(1).replace(".",","),ki=(n,e)=>"M"+n.map(([t,i])=>`${t.toFixed(3)},${e(i).toFixed(3)}`).join("L")+"Z";function Xf(n,e,t,i,s,r,a,o,l,c){if(!(t>i))return"";let d=Math.atan2(e[1],e[0])*180/Math.PI,f=y=>y.toFixed(3),p=i/2,m=i*.34,_=i<=3.5?1.1:i<=4.2?1.4:1.6,b=(s-i)/2,x=o.rA,g=o.hA,M=t-1.6*i,T=[],E=[];for(let y=b+.6*_,S=0;y<M;y+=_/2,S++){let F=S%2?m:p;T.push([y,-F]),E.push([y+_/4,F])}let P=[[0,-s/2],[b,-p],...T,[M,-m],[t-.55*i,-.22*i],[t,0],[t-.55*i,.22*i],[M,m],...E.reverse(),[b,p],[0,s/2]],R=`<g transform="translate(${f(n[0])} ${f(n[1])}) rotate(${f(d)})"><title>${c}</title>`;return R+=`<path d="M0,${f(-x)}L${f(g)},${f(-a)}L${f(r)},${f(-a)}L${f(r)},${f(a)}L${f(g)},${f(a)}L0,${f(x)}Z" fill="#f4f6f8" stroke="#9aa3ab" stroke-width="${f(.1*l)}"/>`,R+=`<path d="M${P.map(([y,S])=>f(y)+","+f(S)).join("L")}Z" fill="url(#gTornillo)" stroke="#5f5012" stroke-width="${f(.1*l)}" stroke-linejoin="round"/>`,R+=`<line x1="${f(b+.3*i)}" y1="0" x2="${f(M)}" y2="0" stroke="#fff6c8" stroke-width="${f(.16*i)}" opacity=".5" stroke-linecap="round"/>`,R+=`<path d="M0,${f(-.22*i)}L${f(.45*b+.2)},0L0,${f(.22*i)}Z" fill="#5f5012" opacity=".75"/>`,R+"</g>"}function _v({CA:n,uf0:e,uf1:t,xi:i,vP:s,Y:r,k:a,sec:o}){let{g:l,hf:c,df:d}=n,f=-l,p=-l-c,m=Ce=>Ce.toFixed(3),_=1.6,b=28,x=(Ce,ne,re,de,pe="")=>`<rect x="${m(Ce)}" y="${m(r(ne))}" width="${m(re)}" height="${m(de)}" ${pe}/>`,g=(Ce,ne,re,de,pe)=>x(e+Ce,f-re,ne-Ce,de-re,pe),M=`fill="url(#gAlu)" stroke="#6b757e" stroke-width="${m(.22*a)}"`,T=`fill="#fbfcfd" stroke="#9aa3ab" stroke-width="${m(.15*a)}"`,E=`fill="#3d4145" stroke="#222" stroke-width="${m(.12*a)}"`,P='rx=".8" fill="#1d1f21"',R='<g opacity=".6" pointer-events="none"><title>Carpinter\xEDa de ejemplo: aluminio con rotura de puente t\xE9rmico, marco de 70 mm</title>',y=b+7,S=c-1,F=[...Array(9)].map((Ce,ne)=>[e+8+ne*52/8,f-S+(ne%2?1.4:-1.4)]);R+=`<path d="M${m(e+8)},${m(r(f-y))}L${m(e+60)},${m(r(f-y))}L${F.reverse().map(([Ce,ne])=>m(Ce)+","+m(r(ne))).join("L")}Z" fill="url(#gAlu)" stroke="#6b757e" stroke-width="${m(.22*a)}" opacity=".7"/>`,R+=g(8+_,31,y+_,S-2,T)+g(41,60-_,y+_,S-2,T)+g(31,41,y+3,y+6,E)+g(31,41,S-8,S-5,E),R+=`<text x="${m(e+34)}" y="${m(r(f-S)-1.5*a)}" text-anchor="middle" style="font:600 ${m(2.3*a)}px Arial,sans-serif" fill="#555">hoja</text>`,R+=g(0,30,0,b,M)+g(0,2.2,b,c-6,M)+g(23,30,b,b+4,M),R+=g(_,13.4,_,b-_,T)+g(15,30-_,_,b-_,T),R+=g(30,46,1.2,4.2,E)+g(30,46,b-4.2,b-1.2,E),R+=g(46,70,0,b,M)+g(67.8,70,b,b+14,M),R+=g(46+_,70-_,_,b-_,T),R+=g(2.2,5,c-12,c-8,P)+g(65,67.8,b+9,b+13,P)+g(24,27,b+4,b+7,P),R+=`<text x="${m(e+38)}" y="${m(r(f-b/2)+1)}" text-anchor="middle" style="font:600 ${m(2.2*a)}px Arial,sans-serif" fill="#555">RPT</text>`,R+=`<text x="${m(e+58)}" y="${m(r(p)+4.2*a)}" text-anchor="middle" style="font:600 ${m(2.6*a)}px Arial,sans-serif" fill="#555">carpinter\xEDa de aluminio (ejemplo)</text>`,R+="</g>";let D=f-30,z=Math.max(s,0)+25;R+=`<g opacity=".8" pointer-events="none"><title>Tapajuntas interior</title>${x(i-6,z,6,z-D,`rx="1" fill="url(#gPvc)" stroke="#7d868e" stroke-width="${m(.25*a)}"`)}</g>`,R+=`<text x="${m(i-8)}" y="${m(r((D+z)/2))}" transform="rotate(-90 ${m(i-8)} ${m(r((D+z)/2))})" text-anchor="middle" style="font:600 ${m(2.4*a)}px Arial,sans-serif" fill="#666">tapajuntas</text>`;let Y=o.ranura?o.ranura.centro:-99,N=o.perfil,L=(Ce,ne,re)=>{let de=!1;for(let pe=0,xe=Ce.length-1;pe<Ce.length;xe=pe++){let[Fe,Ie]=Ce[pe],[qe,Ye]=Ce[xe];Ie>re!=Ye>re&&ne<(qe-Fe)*(re-Ie)/(Ye-Ie)+Fe&&(de=!de)}return de},j=Ce=>L(N.exterior,Ce,.5)&&!N.huecos.some(ne=>L(ne,Ce,.5)),J=Ce=>{let ne=Ce-e;return ne>=11.5&&ne<=18.5||ne>=57.5&&ne<=58.5},Z=[];for(let Ce=1;Ce<=o.D-1;Ce+=.5)J(Ce)&&j(Ce)&&j(Ce-2.5)&&j(Ce+2.5)&&Z.push(Ce);Z.sort((Ce,ne)=>Math.min(Math.abs(ne-Y),14)-Math.min(Math.abs(Ce-Y),14)||Math.abs(Ce-o.D/2)-Math.abs(ne-o.D/2));let ae=Z[0]??Math.min(Math.max(e+15,1),o.D-1),X=7.5,ee=15.4,le=21.8,Se=19.5,Te=16.3,se=l-X,_e=f+X+se,he=f-b+.5,ge=_e-he,Me=14.5,Ae=`<g pointer-events="none"><title>Distanciador Aislantech (PETG-CF): placa en la cara del marco, casquillo y husillo de ${Math.round(ge)} mm regulado ${String(se).replace(".",",")} mm hasta el premarco</title>`;Ae+=x(ae-Me/2,f-b+_,Me,_,`fill="#fff" stroke="#9aa3ab" stroke-dasharray="1 .7" stroke-width="${m(.12*a)}"`),Ae+=x(ae-le/2,f+X,le,Se,`fill="url(#gPetg)" stroke="#111" stroke-width="${m(.15*a)}"`),Ae+=x(ae-ee/2,f+X,ee,X,`fill="none" stroke="#8d969e" stroke-dasharray=".8 .5" stroke-width="${m(.12*a)}"`),Ae+=x(ae-Te/2,_e,Te,ge,`fill="#4a5057" stroke="#111" stroke-width="${m(.15*a)}"`),Ae+=`<path d="${[...Array(Math.floor(ge/2))].map((Ce,ne)=>`M${m(ae-Te/2)},${m(r(_e-ne*2-1))}L${m(ae+Te/2)},${m(r(_e-ne*2-2))}`).join("")}" stroke="#8d969e" stroke-width="${m(.12*a)}"/>`,Ae+=x(ae-5,he+5,10,5,'fill="#2a2e33"'),Ae+=`<path d="${[...Array(6)].map((Ce,ne)=>`M${m(ae-le/2+ne*4)},${m(r(f+X))}l${m(-4)},${m(4)}`).join("")}" stroke="#fff" stroke-width=".25" opacity=".35"/>`,Ae+="</g>";let Ze=he+5,Oe=Math.min((o.H||18)-2,6),Ue=Oe-Ze;return Ae+=Xf([ae,r(Ze)],[0,-1],Ue,5.5,10,_e-Ze,3,{rA:5,hA:2.2},a,`Tornillo a obra \xD85,5 \xD7 ${Math.round(Ue/5)*5} mm a trav\xE9s del husillo`),R+Ae}function pa(n,{accesorios:e=null,relleno:t=!0,mini:i=!1,muro:s=null,editable:r=!1,leyenda:a=!r&&!i,eps:o="EPS grafitado",metal:l="Premarco met\xE1lico",carpinteria:c=!r&&!i,mejora:d=null}={}){let{P:f,S:p,D:m,H:_,e:b}=n,x=n.perfil,g=0,M=s&&Number(s.retranqueo)||0,T=s?(Number(s.pylCapas)||0)*(Number(s.pylEspesor)||0):0,E=s?ys(s,p):{cam:0,vP:p},P=E.cam,R=E.vP,y=-M,S=y-P,F=S-T,D=s?s.espesor-M:f,z=Math.min(0,...n.funda.flatMap(re=>re[0].map(de=>de[0]))),Y=f+g,N=Math.max(Y,p)/100,L=s?26*N:0,j=p+g+L,J=14*N,Z=30*N,ae=c?{g:10,hf:64,df:70}:null,X=ae&&s?F:0,ee=X+(ae?ae.df:0),le=ae?ae.g+ae.hf+2:0,Se=Math.min(-Z,F-18*N,z-18*N,ae?X-14*N:0),Te=Math.max(Y+Z,s?Math.min(D,Y+3*Z)+4*N:0,ae?ee+10*N:0),se=a?(c?19:12)*N:0,_e=[Se,-J-6*N,Te-Se,j+2*J+18*N+se+le],he=re=>j-re,ge=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${_e.map(re=>re.toFixed(2)).join(" ")}" class="svg-seccion svg-funda${r?" editable":""}" role="img" aria-label="Secci\xF3n de la funda" data-ht="${j}">`;if(ge+=`<defs><pattern id="tramaObra" width="${3*N}" height="${3*N}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="${3*N}" stroke="#c8b49c" stroke-width="${.6*N}"/></pattern><pattern id="perlasEps" width="6" height="5.2" patternUnits="userSpaceOnUse"><rect width="6" height="5.2" fill="#d9dde1"/><circle cx="1.5" cy="1.3" r="1.45" fill="#dee2e6" stroke="#d2d7dc" stroke-width=".12"/><circle cx="4.5" cy="3.9" r="1.45" fill="#dee2e6" stroke="#d2d7dc" stroke-width=".12"/><circle cx="4.5" cy="-1.3" r="1.45" fill="#dee2e6" stroke="#d2d7dc" stroke-width=".12"/><circle cx="1.5" cy="6.5" r="1.45" fill="#dee2e6" stroke="#d2d7dc" stroke-width=".12"/><circle cx="-1.5" cy="3.9" r="1.45" fill="#dee2e6" stroke="#d2d7dc" stroke-width=".12"/><circle cx="7.5" cy="1.3" r="1.45" fill="#dee2e6" stroke="#d2d7dc" stroke-width=".12"/></pattern><pattern id="rayadoClaro" width="1.6" height="1.6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="1.6" stroke="#fff" stroke-width=".22" opacity=".45"/></pattern><pattern id="rayadoOscuro" width="1.6" height="1.6" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><line x1="0" y1="0" x2="0" y2="1.6" stroke="#1f2428" stroke-width=".2" opacity=".5"/></pattern><linearGradient id="gMetal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9aa6b1"/><stop offset=".45" stop-color="#6f7b86"/><stop offset="1" stop-color="#4f5961"/></linearGradient><linearGradient id="gPetg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a5057"/><stop offset="1" stop-color="#25292d"/></linearGradient><linearGradient id="gTornillo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8f7a22"/><stop offset=".35" stop-color="#f3dd79"/><stop offset=".6" stop-color="#d8bd4a"/><stop offset="1" stop-color="#7d6a1c"/></linearGradient><linearGradient id="gPvc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dfe4e8"/></linearGradient><linearGradient id="gAlu" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e9edf0"/><stop offset="1" stop-color="#b9c1c8"/></linearGradient><linearGradient id="gCarp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfd3d6"/><stop offset="1" stop-color="#9aa0a6"/></linearGradient></defs>`,s){let re=Math.min(D,Te-2*N),de=Ca({xw:y,xe:re,uInt:n.uInt||0,P:f,S:p,sube:n.sube,vTop:p+L});ge+=`<g ${r?'data-drag="muro" class="arrastre"':""}><path d="${de.map(xe=>xe.map(Fe=>ki(Fe.slice(0,-1),he)).join("")).join("")}" fill="url(#tramaObra)" fill-rule="evenodd" stroke="#a38b6d" stroke-width="${.2*N}"><title>Muro (${s.espesor} mm) con el encaje del premarco${r?" \xB7 arrastra para mover el premarco respecto al muro":""}</title></path>`,ge+="</g>";let pe=Math.min(y<=0?Math.max(0,R):Math.max(p,R),p+L);P>0&&(ge+=`<rect x="${S}" y="${he(p+L)}" width="${P}" height="${p+L-pe}" fill="#fafafa" stroke="#bdbdbd" stroke-dasharray="${N} ${.6*N}" stroke-width="${.15*N}"><title>C\xE1mara del trasdosado ${hn(P)} mm (aire)</title></rect>`),T>0&&(ge+=`<g ${r?'data-drag="pyl" class="arrastre"':""}><rect x="${F}" y="${he(p+L)}" width="${T}" height="${Math.max(.5*N,p+L-Math.min(R,p+L-.5*N))}" fill="#eadfc6" stroke="#7d7462" stroke-width="${.25*N}"><title>Placa de yeso ${s.pylCapas} \xD7 ${String(s.pylEspesor).replace(".",",")} mm${r?" \xB7 arrastra: \u2190\u2192 separaci\xF3n al muro, \u2191\u2193 borde de la placa":""}</title></rect>`+(s.pylCapas>1?`<line x1="${F+T/2}" y1="${he(p+L)}" x2="${F+T/2}" y2="${he(Math.min(R,p+L))}" stroke="#9e9e9e" stroke-width="${.12*N}"/>`:"")+"</g>")}else ge+=`<rect x="${-Z*.6}" y="${he(j)-J}" width="${Y+Z*1.2}" height="${J-2*N}" fill="url(#tramaObra)"><title>Obra (muro)</title></rect>`;ae||(ge+=`<rect x="0" y="${he(0)+1.5*N}" width="${Math.min(f,m)*.9}" height="${5*N}" rx="${.6*N}" fill="url(#gCarp)" stroke="#8a9096" stroke-width="${.12*N}" opacity=".8"><title>Carpinter\xEDa (apoya en esta cara)</title></rect>`);let Me=n.funda;for(let re of Me)ge+=`<path d="${re.map(de=>ki(de.slice(0,-1),he)).join("")}" fill="${t?"url(#perlasEps)":"#e4e7ea"}" fill-rule="evenodd" stroke="#3a3f44" stroke-width="${.25*N}" stroke-linejoin="round"><title>Funda de EPS (una sola pieza)</title></path>`;for(let re of n.aire||[])ge+=`<path d="${re.map(de=>ki(de.slice(0,-1),he)).join("")}" fill="#e3f2fd" fill-rule="evenodd" stroke="#64b5f6" stroke-dasharray="${.8*N} ${.5*N}" stroke-width="${.15*N}"><title>Aire: hueco sin EPS (m\xE1s estrecho que ${hn(n.eMin)} mm o separado de la pieza)</title></path>`;ge+=`<path ${r?'data-drag="premarco" class="arrastre"':""} d="${[x.exterior,...x.huecos].map(re=>ki(re,he)).join("")}" fill="url(#gMetal)" fill-rule="evenodd" stroke="#2b3035" stroke-width="${.18*N}" stroke-linejoin="round"><title>Premarco met\xE1lico${r?" \xB7 arrastra para moverlo respecto al muro":""}</title></path>`;let Ae=!!e&&!i;Ae&&(ge+=`<path d="${[x.exterior,...x.huecos].map(re=>ki(re,he)).join("")}" fill="url(#rayadoOscuro)" fill-rule="evenodd" pointer-events="none"/>`),r&&(ge+=`<rect data-drag="premarco" class="arrastre" x="0" y="${he(_)}" width="${m}" height="${_}" fill="transparent" pointer-events="all"><title>Premarco met\xE1lico \xB7 arrastra para moverlo respecto al muro</title></rect>`);let Ze=e?mr(n):null;if(Ze){let[re,de]=Ze.eje;ge+=`<path ${r?'data-drag="ranura" class="arrastre"':""} d="${ki(Ze.llave,he)}" fill="url(#gPetg)" stroke="#111" stroke-width="${.15*N}" stroke-linejoin="round"><title>Llave en cola de milano (PETG con fibra de carbono)${r?" \xB7 arrastra para mover la ranura":""}</title></path>`,Ae&&(ge+=`<path d="${ki(Ze.llave,he)}" fill="url(#rayadoClaro)" pointer-events="none"/>`);let pe=de[0]-re[0],xe=de[1]-re[1],Fe=Math.hypot(pe,xe),Ie=pe/Fe,qe=xe/Fe,Ye=Number(n.ac.tornilloDiam)||4.2,st=Wh(n.ac),$=Math.min(n.ac.cabezaDiam||2*Ye,2*st.rA-.6),lt=n.ranura.cara==="exterior"?n.P-n.D:n.S-n.H;ge+=Xf([re[0]+2*Ie,he(re[1]+2*qe)],[Ie,-qe],Number(n.ranura.tornillo)||Fe,Ye,$,lt,Ze.taladro,st,N,`Tornillo autotaladrante de cabeza avellanada \xD8${Ye} \xD7 ${n.ranura.tornillo} mm, enrasado con la llave`)}ae&&(ge+=_v({CA:ae,uf0:X,uf1:ee,xi:s?F:X,vP:s?R:0,Y:he,k:N,sec:n}));let Oe=3.2*N,Ue=1.6*N,Ce=(re,de,pe,xe)=>`<g class="cota"><line x1="${re}" y1="${pe}" x2="${de}" y2="${pe}"/><line x1="${re}" y1="${pe-Ue}" x2="${re}" y2="${pe+Ue}"/><line x1="${de}" y1="${pe-Ue}" x2="${de}" y2="${pe+Ue}"/><text x="${(re+de)/2}" y="${pe-.8*N}" text-anchor="middle" style="font-size:${Oe}px">${xe}</text></g>`,ne=(re,de,pe,xe)=>`<g class="cota"><line x1="${pe}" y1="${re}" x2="${pe}" y2="${de}"/><line x1="${pe-Ue}" y1="${re}" x2="${pe+Ue}" y2="${re}"/><line x1="${pe-Ue}" y1="${de}" x2="${pe+Ue}" y2="${de}"/><text x="${pe+1.2*N}" y="${(re+de)/2+Oe/3}" style="font-size:${Oe}px">${xe}</text></g>`;if(!i){ge+=Ce(0,f,he(0)+le+11*N,"P "+hn(f)),ge+=Ce(0,m,he(0)+le+17*N,"perfil "+hn(m)),n.ext>0&&(ge+=Ce(m,f,he(0)+le+17*N,hn(n.ext))),ge+=ne(he(p),he(0),Y+6*N,hn(p)),ge+=ne(he(p),he(_),Math.min(0,n.uInt||0)-6*N,"e "+hn(b)),ge+=ne(he(_),he(0),Math.min(0,n.uInt||0)-6*N,hn(_));let re=n.ranura;re&&(ge+=re.cara==="exterior"?ne(he(re.centro+re.ancho/2),he(re.centro-re.ancho/2),Y+14*N,hn(re.ancho)+"\xD7"+hn(re.prof)):Ce(re.centro-re.ancho/2,re.centro+re.ancho/2,he(p)-(e?12:8)*N,"ranura "+hn(re.ancho)+"\xD7"+hn(re.prof)))}if(r){let re=(de,pe,xe,Fe,Ie,qe)=>`<rect data-drag="${Ie}" class="arrastre tirador" x="${de}" y="${pe}" width="${xe}" height="${Fe}" rx="${.8*N}" fill="#1976d2" opacity=".55"><title>${qe}</title></rect>`;ge+=re(f-.9*N,he(p*.62),1.8*N,p*.24,"P","Arrastra para cambiar la profundidad P"),ge+=re(f*.62,he(p)-.9*N,f*.24,1.8*N,"e","Arrastra para cambiar el grosor en la cara de obra e")}if(s&&!i&&Math.abs(M)>.05&&!(z<0)){let re=he(p)+4*N;ge+=`<g class="cota"><line x1="${y}" y1="${re}" x2="0" y2="${re}"/><text x="${Math.min(y,0)-1*N}" y="${re+Oe/3}" text-anchor="end" style="font-size:${Oe}px">${M>0?"+":"\u2212"}${hn(Math.abs(M))}</text></g>`}if(!i&&z<0&&(ge+=Ce(z,0,he(0)+le+11*N,"relleno "+hn(-z))),a&&Ze&&(ge+=`<text x="${Y/2}" y="${he(j)-(s?6.5*N:J+6.5*N)}" style="font:italic 600 ${2.8*N}px Arial,sans-serif" text-anchor="middle" fill="#555">Secci\xF3n por el eje del tornillo</text>`),d&&d.sin>0&&d.con>=0){let re=Math.round((1-d.con/d.sin)*100),de=qe=>qe.toFixed(3).replace(".",","),pe=70*N,xe=13*N,Fe=Te-pe-3*N,Ie=-J-5*N;ge+=`<g><rect x="${Fe}" y="${Ie}" width="${pe}" height="${xe}" rx="${1.5*N}" fill="#fffbe6" stroke="#EDD00E" stroke-width="${.5*N}"/><text x="${Fe+3*N}" y="${Ie+6.2*N}" style="font:800 ${5*N}px Arial,sans-serif" fill="#2e7d32">\u2212${re} %</text><text x="${Fe+22*N}" y="${Ie+5*N}" style="font:700 ${2.6*N}px Arial,sans-serif" fill="#3a3a3a">de puente t\xE9rmico con la funda</text><text x="${Fe+22*N}" y="${Ie+8.6*N}" style="font:${2.4*N}px Arial,sans-serif" fill="#555">\u03A8 sin funda ${de(d.sin)} \u2192 con funda ${de(d.con)}</text><text x="${Fe+22*N}" y="${Ie+11.6*N}" style="font:${2.1*N}px Arial,sans-serif" fill="#777">W/(m\xB7K) \xB7 c\xE1lculo Aislantherm v2</text></g>`}if(a){let re=he(0)+le+24*N,de=2.9*N,pe=[["url(#perlasEps)","#3a3f44",o],["url(#gMetal)","#2b3035",l],...Ze?[["url(#gPetg)","#111","Llave PETG-CF"],["url(#gTornillo)","#6d5a12",`Tornillo \xD8${String(n.ac.tornilloDiam).replace(".",",")} \xD7 ${n.ranura.tornillo}`]]:[],...s?[["url(#tramaObra)","#a38b6d","Muro"]]:[]];ae&&pe.push(["url(#gAlu)","#6b757e","Carpinter\xEDa de aluminio (ejemplo)"],["url(#gPetg)","#111","Distanciador PETG-CF"],["url(#gTornillo)","#6d5a12","Tornillo \xD85,5 a obra"]);let xe=pe.length>5?Math.ceil(pe.length/2):pe.length,Fe=(Te-Se-8*N)/xe;pe.forEach(([Ie,qe,Ye],st)=>{let $=st%xe,lt=re+Math.floor(st/xe)*6.5*N,tt=Se+4*N+$*Fe;ge+=`<rect x="${tt}" y="${lt-de}" width="${4*N}" height="${de*1.1}" rx="${.4*N}" fill="${Ie}" stroke="${qe}" stroke-width="${.15*N}"/><text x="${tt+5.2*N}" y="${lt-.15*de}" style="font:600 ${de}px Arial,sans-serif" fill="#444">${Ye}</text>`})}return ge+=`<text x="${Se+4*N}" y="${he(p/2)}" class="t-lado int" style="font-size:${3.4*N}px" transform="rotate(-90 ${Se+6*N} ${he(p/2)})" text-anchor="middle">INTERIOR</text>`,ge+=`<text x="${Te-4*N}" y="${he(p/2)}" class="t-lado ext" style="font-size:${3.4*N}px" transform="rotate(90 ${Te-6*N} ${he(p/2)})" text-anchor="middle">EXTERIOR</text>`,ge+=`<text x="${s?(y+Math.min(D,Te))/2:Y/2}" y="${he(j)-(s?1.5*N:J+1.5*N)}" style="font:700 ${3*N}px Arial,sans-serif;letter-spacing:.08em" text-anchor="middle" fill="#8d6e63">${s?"MURO":"OBRA"}</text>`,ae||(ge+=`<text x="${Math.min(f,m)*.45}" y="${he(0)+5.4*N}" style="font:${2.6*N}px Arial,sans-serif" text-anchor="middle" fill="#555">carpinter\xEDa</text>`),ge+"</svg>"}function qf(n,{ladoInt:e="L",ladoCarp:t="B"}={}){let i=n.loops.map(Ra),s=1/0,r=1/0,a=-1/0,o=-1/0;i.forEach(b=>b.forEach(([x,g])=>{s=Math.min(s,x),r=Math.min(r,g),a=Math.max(a,x),o=Math.max(o,g)}));let l=a-s,c=o-r,d=Math.max(l,c)/100,f=12*d,p=b=>o-b+r,m=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${(s-f).toFixed(3)} ${(r-f).toFixed(3)} ${(l+2*f).toFixed(3)} ${(c+2*f).toFixed(3)}" class="svg-perfil" role="img" aria-label="Perfil del DXF">`;m+=`<path d="${i.map(b=>ki(b,p)).join("")}" fill="#6f7b86" fill-rule="evenodd" stroke="#222" stroke-width="${.2*d}"/>`;let _=(b,x,g)=>{let M=4*d,T={L:[s-M,r,s-M,o],R:[a+M,r,a+M,o],T:[s,r-M,a,r-M],B:[s,o+M,a,o+M]}[b];if(!T)return"";let[E,P,R,y]=T,S=(E+R)/2,F=(P+y)/2,D=b==="L"||b==="R"?b==="L"?-90:90:0,z={L:[-3*d,0],R:[3*d,0],T:[0,-2.4*d],B:[0,4.6*d]}[b];return`<line x1="${E}" y1="${P}" x2="${R}" y2="${y}" stroke="${x}" stroke-width="${1.6*d}" stroke-linecap="round"/><text x="${S+z[0]}" y="${F+z[1]}" fill="${x}" style="font-size:${3.6*d}px" font-weight="700" text-anchor="middle" transform="rotate(${D} ${S+z[0]} ${F+z[1]})">${g}</text>`};return m+=_(e,"#d32f2f","INTERIOR")+_(t,"#1976d2","CARPINTER\xCDA"),m+"</svg>"}var jf=[["FUNDA_EPS",3],["PERFIL_ACERO",8],["ACCESORIO_LLAVE",30],["EJE_TORNILLO",1],["COTAS",2],["TEXTO",7]],tn=n=>(Math.abs(n)<1e-9?0:n).toFixed(4),jh=class{constructor(){this.e=[],this.ox=0,this.min=[1/0,1/0],this.max=[-1/0,-1/0]}ext(e,t){this.min=[Math.min(this.min[0],e),Math.min(this.min[1],t)],this.max=[Math.max(this.max[0],e),Math.max(this.max[1],t)]}polilinea(e,t,i=!0){this.e.push("0","POLYLINE","8",e,"66","1","10","0.0","20","0.0","30","0.0","70",i?"1":"0");for(let s of t){let r=s[0]+this.ox,a=s[1];this.ext(r,a),this.e.push("0","VERTEX","8",e,"10",tn(r),"20",tn(a),"30","0.0"),s[2]&&this.e.push("42",s[2].toFixed(6))}this.e.push("0","SEQEND","8",e)}linea(e,t,i,s,r){t+=this.ox,s+=this.ox,this.ext(t,i),this.ext(s,r),this.e.push("0","LINE","8",e,"10",tn(t),"20",tn(i),"30","0.0","11",tn(s),"21",tn(r),"31","0.0")}texto(e,t,i,s,r,a=!1,o=0){t+=this.ox,this.ext(t,i),this.e.push("0","TEXT","8",e,"10",tn(t),"20",tn(i),"30","0.0","40",tn(s),"1",r.replace(/[\r\n]+/g," ")),o&&this.e.push("50",o.toFixed(3)),a&&this.e.push("72","1","11",tn(t),"21",tn(i),"31","0.0")}cota(e,t,i,s,r,a=2.5){r==="h"?(this.linea("COTAS",e[0],e[1],e[0],i),this.linea("COTAS",t[0],t[1],t[0],i),this.linea("COTAS",e[0],i,t[0],i),this.texto("COTAS",(e[0]+t[0])/2,i+1,a,s,!0)):(this.linea("COTAS",e[0],e[1],i,e[1]),this.linea("COTAS",t[0],t[1],i,t[1]),this.linea("COTAS",i,e[1],i,t[1]),this.texto("COTAS",i+1.5,(e[1]+t[1])/2,a,s))}documento(){let e=["0","SECTION","2","HEADER","9","$ACADVER","1","AC1009","9","$INSUNITS","70","4","9","$EXTMIN","10",tn(this.min[0]),"20",tn(this.min[1]),"9","$EXTMAX","10",tn(this.max[0]),"20",tn(this.max[1]),"0","ENDSEC","0","SECTION","2","TABLES","0","TABLE","2","LAYER","70",String(jf.length)];for(let[t,i]of jf)e.push("0","LAYER","2",t,"70","0","62",String(i),"6","CONTINUOUS");return e.push("0","ENDTAB","0","ENDSEC","0","SECTION","2","ENTITIES"),[...e,...this.e,"0","ENDSEC","0","EOF"].join(`\r
`)+`\r
`}};function Yh(n){let e=new Uint8Array(n.length);for(let t=0;t<n.length;t++){let i=n.charCodeAt(t);e[t]=i<256?i:63}return e}var zl=n=>Math.abs(n-Math.round(n))<.05?String(Math.round(n)):n.toFixed(1).replace(".",",");function Zh(n){let e=new jh,t=0;for(let i of n)e.ox=t,yv(e,i),t+=i.sec.P+160;return e.documento()}function yv(n,{sec:e,llave:t,lineas:i=[]}){let s=e.perfil,r=e.funda;for(let f of r)for(let p of f)n.polilinea("FUNDA_EPS",p.slice(0,-1));n.polilinea("PERFIL_ACERO",s.exterior),s.huecos.forEach(f=>n.polilinea("PERFIL_ACERO",f)),t&&(n.polilinea("ACCESORIO_LLAVE",t.llave),n.linea("EJE_TORNILLO",...t.eje[0],...t.eje[1]));let{P:a,S:o,D:l,H:c,e:d}=e;n.cota([0,0],[a,0],-8,`P ${zl(a)}`,"h"),n.cota([0,0],[l,0],-16,`perfil ${zl(l)}`,"h"),n.cota([a,0],[a,o],a+10,zl(o),"v"),n.cota([0,c],[0,o],-10,`e ${zl(d)}`,"v"),n.texto("TEXTO",-4,o/2,3,"INTERIOR",!0,90),n.texto("TEXTO",a+22,o/2,3,"EXTERIOR",!0,90),n.texto("TEXTO",a/2,o+6,3,"OBRA",!0),n.texto("TEXTO",l/2,-24,2.5,"cara de la carpinter\xEDa (v = 0)",!0),i.forEach((f,p)=>n.texto("TEXTO",0,-34-p*5,2.5,f))}var Yf={type:"change"},Kh={type:"start"},Jf={type:"end"},Gl=new Ci,Zf=new xn,vv=Math.cos(70*bh.DEG2RAD),Bt=new q,un=2*Math.PI,xt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Jh=1e-6,Vl=class extends ta{constructor(e,t=null){super(e,t),this.state=xt.NONE,this.target=new q,this.cursor=new q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Oi.ROTATE,MIDDLE:Oi.DOLLY,RIGHT:Oi.PAN},this.touches={ONE:Ui.ROTATE,TWO:Ui.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new q,this._lastQuaternion=new _n,this._lastTargetPosition=new q,this._quat=new _n().setFromUnitVectors(e.up,new q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new js,this._sphericalDelta=new js,this._scale=1,this._panOffset=new q,this._rotateStart=new be,this._rotateEnd=new be,this._rotateDelta=new be,this._panStart=new be,this._panEnd=new be,this._panDelta=new be,this._dollyStart=new be,this._dollyEnd=new be,this._dollyDelta=new be,this._dollyDirection=new q,this._mouse=new be,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=bv.bind(this),this._onPointerDown=Mv.bind(this),this._onPointerUp=Sv.bind(this),this._onContextMenu=Pv.bind(this),this._onMouseWheel=Av.bind(this),this._onKeyDown=wv.bind(this),this._onTouchStart=Rv.bind(this),this._onTouchMove=Cv.bind(this),this._onMouseDown=Ev.bind(this),this._onMouseMove=Tv.bind(this),this._interceptControlDown=Iv.bind(this),this._interceptControlUp=Lv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=xt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Yf),this.update(),this.state=xt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Bt.copy(t).sub(this.target),Bt.applyQuaternion(this._quat),this._spherical.setFromVector3(Bt),this.autoRotate&&this.state===xt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=un:i>Math.PI&&(i-=un),s<-Math.PI?s+=un:s>Math.PI&&(s-=un),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Bt.setFromSpherical(this._spherical),Bt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Bt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Bt.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new q(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new q(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Bt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Gl.origin.copy(this.object.position),Gl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Gl.direction))<vv?this.object.lookAt(this.target):(Zf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Gl.intersectPlane(Zf,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Jh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Jh||this._lastTargetPosition.distanceToSquared(this.target)>Jh?(this.dispatchEvent(Yf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?un/60*this.autoRotateSpeed*e:un/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Bt.setFromMatrixColumn(t,0),Bt.multiplyScalar(-e),this._panOffset.add(Bt)}_panUp(e,t){this.screenSpacePanning===!0?Bt.setFromMatrixColumn(t,1):(Bt.setFromMatrixColumn(t,0),Bt.crossVectors(this.object.up,Bt)),Bt.multiplyScalar(e),this._panOffset.add(Bt)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Bt.copy(s).sub(this.target);let r=Bt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(un*this._rotateDelta.x/t.clientHeight),this._rotateUp(un*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(un*this._rotateDelta.x/t.clientHeight),this._rotateUp(un*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new be,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function Mv(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function bv(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Sv(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Jf),this.state=xt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Ev(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Oi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=xt.DOLLY;break;case Oi.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=xt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=xt.ROTATE}break;case Oi.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=xt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=xt.PAN}break;default:this.state=xt.NONE}this.state!==xt.NONE&&this.dispatchEvent(Kh)}function Tv(n){switch(this.state){case xt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case xt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case xt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Av(n){this.enabled===!1||this.enableZoom===!1||this.state!==xt.NONE||(n.preventDefault(),this.dispatchEvent(Kh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Jf))}function wv(n){this.enabled!==!1&&this._handleKeyDown(n)}function Rv(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Ui.ROTATE:if(this.enableRotate===!1){this.state=xt.NONE;break}this._handleTouchStartRotate(n),this.state=xt.TOUCH_ROTATE;break;case Ui.PAN:if(this.enablePan===!1){this.state=xt.NONE;break}this._handleTouchStartPan(n),this.state=xt.TOUCH_PAN;break;default:this.state=xt.NONE}break;case 2:switch(this.touches.TWO){case Ui.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=xt.TOUCH_DOLLY_PAN;break;case Ui.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=xt.TOUCH_DOLLY_ROTATE;break;default:this.state=xt.NONE}break;default:this.state=xt.NONE}this.state!==xt.NONE&&this.dispatchEvent(Kh)}function Cv(n){switch(this._trackPointer(n),this.state){case xt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case xt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case xt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case xt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=xt.NONE}}function Pv(n){this.enabled!==!1&&n.preventDefault()}function Iv(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Lv(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Dv={ACERO:{color:9279910,roughness:.4,metalness:.55},EPS:{color:15001578,roughness:.95,metalness:0},EPS_G:{color:7041143,roughness:.95,metalness:0},ACC:{color:13208149,roughness:.55,metalness:0},MURO:{color:11902854,roughness:1,metalness:0,transparent:!0,opacity:.18,depthWrite:!1},PYL:{color:15854816,roughness:1,metalness:0,transparent:!0,opacity:.55,depthWrite:!1}};function Nv(n,e,t,i=4,s="funda"){let r=(l,c,d,f,p,m,_=!0,b=!0)=>({id:l,nombre:c,L:m,ini:_,fin:b,map:(x,g,M)=>[d[0]+M*f[0]+g*p[0],d[1]+M*f[1]+g*p[1],x]}),a=Number(i)===3,o=a?[r("jambaIzq","Jamba izquierda",[t,0],[0,1],[-1,0],e-t,!1,!0),r("dintel","Dintel",[t,e-t],[1,0],[0,1],n-2*t),r("jambaDer","Jamba derecha",[n-t,e-t],[0,-1],[1,0],e-t,!0,!1)]:[r("jambaIzq","Jamba izquierda",[t,t],[0,1],[-1,0],e-2*t),r("dintel","Dintel",[t,e-t],[1,0],[0,1],n-2*t),r("jambaDer","Jamba derecha",[n-t,e-t],[0,-1],[1,0],e-2*t),r("alfeizar","Alf\xE9izar",[n-t,t],[-1,0],[0,-1],n-2*t)];for(let l of o)l.funda={L:l.L,ini:l.ini,fin:l.fin,map:l.map};if(s==="cajon"){let l=o[0],c=o[2],d=o[1];d.funda=null,l.funda={L:l.L+t,ini:l.ini,fin:!1,map:l.map};let f=a?0:t;c.funda={L:e-f,ini:!1,fin:c.fin,map:(p,m,_)=>[n-t+m,e-_,p]}}return o}var Hl=class{constructor(e,t){this.el=e,this.tip=t,this.renderer=new Ul({antialias:!0,preserveDrawingBuffer:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setClearColor(16251130),e.appendChild(this.renderer.domElement),this.scene=new Lr,this.camera=new Kt(32,1,1,1e5),this.controls=new Vl(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.12,this.scene.add(new Zr(16777215,9080726,1.6));let i=new Xs(16777215,1.5);i.position.set(-1500,2500,-1800),this.scene.add(i);let s=new Xs(16777215,.6);s.position.set(1500,800,2e3),this.scene.add(s),this.grupo=new ui,this.scene.add(this.grupo),this.mats=Object.fromEntries(Object.entries(Dv).map(([a,o])=>[a,new qr({...o,side:In,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})])),this.matArista=new ts({color:4079166,transparent:!0,opacity:.35}),this.ray=new Qr,this.ptr=new be,this.renderer.domElement.addEventListener("pointermove",a=>this.hover(a)),this.renderer.domElement.addEventListener("pointerleave",()=>{this.tip&&(this.tip.style.display="none")}),new ResizeObserver(()=>this.redimensionar()).observe(e),this.redimensionar();let r=()=>{this.controls.update(),this.renderer.render(this.scene,this.camera),requestAnimationFrame(r)};r()}redimensionar(){let e=this.el.clientWidth,t=this.el.clientHeight||400;this.renderer.setSize(e,t),this.camera.aspect=e/t,this.camera.updateProjectionMatrix()}limpiar(){this.grupo.traverse(e=>{e.geometry&&e.geometry.dispose()}),this.grupo.clear()}malla(e,t,i,s=!1){let r=new Pn(e,this.mats[t]);if(r.userData.info=i,this.grupo.add(r),s){let a=new Vs(new Br(e,30),this.matArista);a.raycast=()=>{},this.grupo.add(a)}return r}construir(e,t,{vista:i="esquina",ac:s,muro:r,verMuro:a=!0,transparente:o=!1,grafitado:l=!0,accesorios:c=!0,reencuadrar:d=!1}){this.limpiar();let f=e.perfil,p=e.H,m=l?"EPS_G":"EPS";this.mats.EPS.transparent=this.mats.EPS_G.transparent=o,this.mats.EPS.opacity=this.mats.EPS_G.opacity=o?.45:1,this.mats.EPS.depthWrite=this.mats.EPS_G.depthWrite=!o;let _=e.funda.map(P=>P.map(R=>R.slice(0,-1))),b=[[f.exterior,...f.huecos]];if(i==="escuadra"||i==="fijacion"){let P=i==="escuadra"?tr(e,s):nr(e,s);for(let D of P)this.malla(D,"ACC",i==="escuadra"?"Escuadra \xB7 orientaci\xF3n de impresi\xF3n":"Fijaci\xF3n lateral \xB7 orientaci\xF3n de impresi\xF3n",!0);let R=new Bn().setFromObject(this.grupo),y=R.getCenter(new q),S=R.getSize(new q),F=new ea(Math.ceil(Math.max(S.x,S.y)*1.6/10)*10,Math.ceil(Math.max(S.x,S.y)*1.6/10),10066329,14540253);F.rotation.x=Math.PI/2,F.position.set(y.x,y.y,-.05),this.grupo.add(F),this.camera.up.set(0,0,1),this.vista=i,(d||this.vistaPrev!==i)&&this.encuadrar(new q(.9,-1.2,.9)),this.vistaPrev=i;return}this.camera.up.set(0,1,0);let x=t.ancho,g=t.alto,M=Nv(x,g,p,t.lados,t.remate),T=Math.max(220,e.S*4),E=(P,R)=>{if(i!=="esquina")return R;if(P.id==="jambaIzq"){let y=Math.max(0,P.L-T);return{L:R.L-y,ini:!1,fin:R.fin,map:(S,F,D)=>R.map(S,F,D+y),w0:y}}return P.id==="dintel"?{...R,L:Math.min(R.L,T),fin:!1}:null};for(let P of M){let R=E(P,P),y=P.funda&&E(P,P.funda);R&&this.malla($h(b,R.L,{ingleteIni:R.ini,ingleteFin:R.fin},R.map),"ACERO",`Premarco \xB7 ${P.nombre}`),y&&this.malla($h(_,y.L,{ingleteIni:y.ini,ingleteFin:y.fin},y.map),m,`Funda de EPS \xB7 ${P.nombre} \xB7 ${Math.round(P.funda.L+(P.funda.ini?e.S:0)+(P.funda.fin?e.S:0))} mm (arista de obra)`,!o)}if(c&&e.ranura){for(let P=0;P<M.length;P++){let R=M[P].funda,y=M[(P+1)%M.length].funda;if(!(!R||!y||!R.fin||!y.ini)&&!(i==="esquina"&&!(M[P].id==="jambaIzq"&&M[(P+1)%M.length].id==="dintel")))for(let S of Xh(e,s,{a:y.map,b:(F,D,z)=>R.map(F,D,R.L-z)}))this.malla(S,"ACC","Escuadra impresa en 3D",!0)}for(let P of M){let R=P.funda;if(!R||i==="esquina"&&P.id!=="jambaIzq"&&P.id!=="dintel")continue;let y=R.L+(R.ini?p:0)+(R.fin?p:0),S=Iu(y,s),F=R.ini?-p:0,D=S===1?[y/2]:Array.from({length:S},(z,Y)=>s.aExtremo+Y*(y-2*s.aExtremo)/(S-1));for(let z of D){let Y=F+z-s.ancho/2;if(!(i==="esquina"&&!(P.id==="dintel"?Y<Math.min(R.L,T)-s.ancho:Y>R.L-T)))for(let N of qh(e,s,(L,j,J)=>R.map(L,j,J+Y)))this.malla(N,"ACC","Fijaci\xF3n lateral impresa en 3D",!0)}}}if(a&&r){let P=e.e,R=r.retranqueo||0,y=r.espesor,S=250,F=-P,D=x+P,z=Number(t.lados)===3?0:-P,Y=g+P,N=(Number(r.pylCapas)||0)*(Number(r.pylEspesor)||0),L=N>0?Math.max(0,Number(r.pylSeparacion)||0):0,j=N>0?(R>=0?e.S:0)-(Number(r.pylBorde)||0):0,J=(he,ge,Me,Ae,Ze,Oe)=>{let Ue=new Yn(Me-he,Ae-ge,y);if(Ue.translate((he+Me)/2,(ge+Ae)/2,y/2-R),this.malla(Ue,"MURO",Ze),Oe==="arriba"?ge-=j:Oe==="izq"?Me+=j:Oe==="der"?he-=j:Oe==="abajo"&&(Ae+=j),N>0){let Ce=new Yn(Me-he,Ae-ge,N);Ce.translate((he+Me)/2,(ge+Ae)/2,-R-L-N/2),this.malla(Ce,"PYL",`Placa de yeso ${r.pylCapas} \xD7 ${r.pylEspesor} mm`)}},Z=i==="esquina"?[F-S,Math.max(z,Y-T-60),Math.min(D,F+T+60),Y+S]:[F-S,z-S,D+S,Y+S],ae=-R,X=y-R,ee=Number(e.uInt)||0,le=e.P,Se=(he,ge,Me,Ae)=>{if(Me-he>1e-6&&Ae-ge>1e-6){for(let[Ze,Oe]of[[ae,Math.min(ee,X)],[Math.max(le,ae),X]])if(Oe-Ze>1e-6){let Ue=new Yn(Me-he,Ae-ge,Oe-Ze);Ue.translate((he+Me)/2,(ge+Ae)/2,(Ze+Oe)/2),this.malla(Ue,"MURO","Muro \xB7 encaje del premarco")}}},Te=e.H,se=Number(t.lados)===3,_e=se?Z[1]:Te;Se(Math.max(F,Z[0]),g-Te,Math.min(D,Z[2]),Y),Se(F,_e,Te,g-Te),i!=="esquina"&&(Se(x-Te,_e,D,g-Te),se||Se(F,z,D,Te)),J(Z[0],Y,Z[2],Z[3],`Muro de referencia \xB7 ${y} mm (solo visual)`,"arriba"),J(Z[0],Z[1],F,Y,`Muro de referencia \xB7 ${y} mm (solo visual)`,"izq"),i!=="esquina"&&(J(D,Z[1],Z[2],Y,"Muro de referencia","der"),Number(t.lados)!==3&&J(F,Z[1],D,z,"Muro de referencia","abajo"))}(d||this.vistaPrev!==i)&&this.encuadrar(i==="esquina"?new q(.55,-.35,1):new q(.35,-.25,1)),this.vistaPrev=i}encuadrar(e){this.dir=e||this.dir||new q(.55,-.35,1);let t=new Bn;if(this.grupo.children.forEach(a=>{!a.isGridHelper&&a.material!==this.mats.MURO&&t.expandByObject(a)}),t.isEmpty())return;let i=t.getCenter(new q),r=t.getSize(new q).length()/2/Math.sin(this.camera.fov*Math.PI/360)*1.05;this.camera.position.copy(i).add(this.dir.clone().normalize().multiplyScalar(r)),this.camera.near=Math.max(.1,r/100),this.camera.far=r*50,this.camera.updateProjectionMatrix(),this.controls.target.copy(i),this.controls.update()}hover(e){if(!this.tip)return;let t=this.renderer.domElement.getBoundingClientRect();this.ptr.set((e.clientX-t.left)/t.width*2-1,-((e.clientY-t.top)/t.height)*2+1),this.ray.setFromCamera(this.ptr,this.camera);let i=this.ray.intersectObjects(this.grupo.children.filter(s=>s.isMesh),!1)[0];if(!i||!i.object.userData.info){this.tip.style.display="none";return}this.tip.textContent=i.object.userData.info,this.tip.style.display="block",this.tip.style.left=e.clientX+14+"px",this.tip.style.top=e.clientY+12+"px"}};var Qh=`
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

`;var oE=Math.PI/180;function Qf(n,{res:e=600,ti:t=20,te:i=0,mallado:s=!0}={}){let r=Object.keys(n.materiales),a=1/0,o=-1/0,l=1/0,c=-1/0;n.polys.forEach(p=>p.pts.forEach(m=>{a=Math.min(a,m.x),o=Math.max(o,m.x),l=Math.min(l,m.y),c=Math.max(c,m.y)}));let d=(o-a)*.05,f=(c-l)*.05;return{polygons:n.polys.map(p=>({pts:p.pts,matIdx:r.indexOf(p.comp)})),materials:r.map(p=>({k:n.materiales[p].k,kind:n.materiales[p].kind})),boundaryEdges:n.bordes,bounds:{minX:a-d,maxX:o+d,minY:l-f,maxY:c+f},res:Math.round(e*(n.escalaMalla||1)),te:i,ti:t,emiss:.9,flowDir:"h",dTcav:10,lp:n.lp/1e3,meshCheck:s,RsU:{vent:.13},RsF:{vent:.13}}}var eu=null;function Uv(){return eu||(eu=URL.createObjectURL(new Blob([Qh+`
self.onmessage = function (e) { const m = e.data; try {
  if (m.modo === 'analizar') { const r = AT_analyze(m.params, pr => self.postMessage({ tipo: 'progreso', valor: pr }));
    self.postMessage({ tipo: 'ok', id: m.id, r }, [r.T.buffer, r.TF.buffer, r.kGrid.buffer]); }
  else if (m.modo === 'verificar') { self.postMessage({ tipo: 'ok', id: m.id, r: AT_runVerification() }); }
} catch (err) { self.postMessage({ tipo: 'error', id: m.id, mensaje: (err && err.message) || String(err) }); } };`],{type:"application/javascript"}))),new Worker(eu)}var Kf=Promise.resolve();function tu(n,e){let t=()=>new Promise((s,r)=>{let a=Uv();a.onmessage=o=>{let l=o.data;if(l.tipo==="progreso"){e&&e(l.valor);return}a.terminate(),l.tipo==="ok"?s(l.r):r(new Error(l.mensaje))},a.onerror=o=>{a.terminate(),r(new Error(o.message||"Error en el c\xE1lculo"))},a.postMessage({modo:"analizar",params:n,id:1})}),i=Kf.then(t,t);return Kf=i.catch(()=>{}),i}var ma=(Qh.match(/AT_VERSION\s*=\s*'([^']+)'/)||[])[1]||"?";function ep(n,{ti:e,te:t,fRsiMin:i=.7}){return{U:n.U,L2D:n.L2D,fRsi:n.fRsi,tsiMin:n.tsiMin,tsiMinX:n.tsiMinX,tsiMinY:n.tsiMinY,ti:e,te:t,fRsiMin:i,cumpleFRsi:n.fRsi>=i-1e-12,convergido:n.conv.U.ok&&n.conv.F.ok,malla:n.mesh?n.mesh.change:null,res:n.grid?Math.round(Math.max(n.grid.nx,n.grid.ny)):null,version:n.version,fecha:new Date().toISOString()}}var Fv=[["\u2014 Sin asignar \u2014",0,"#e0e0e0","unassigned"],["Cavidad aire NO ventilada (\u03BBeq ISO 10077-2)",0,"#ecf0f1","cav_unvent"],["Cavidad aire ligeramente ventilada (2\xB7\u03BBeq)",0,"#d5dbdb","cav_slight"],["Cavidad aire BIEN ventilada (= exterior)",0,"#b3e5fc","cav_vent"],["Aluminio",160,"#95a5a6","solid"],["Acero (Carbono)",50,"#546e7a","solid"],["Acero Inoxidable",17,"#b0bec5","solid"],["Poliamida 25% FV",.3,"#d35400","solid"],["PVC R\xEDgido",.17,"#9b59b6","solid"],["EPDM / Juntas",.25,"#2c3e50","solid"],["Silicona",.35,"#00bcd4","solid"],["Madera Blanda",.13,"#d3a36a","solid"],["Madera Dura",.18,"#8d6e63","solid"],["Tablero OSB",.13,"#c9a227","solid"],["Vidrio S\xF3dico",1,"#81d4fa","solid"],["Ladrillo Macizo (CTE)",.87,"#d84315","solid"],["Aislante XPS (CTE)",.034,"#f1c40f","solid"],["Aislante EPS (CTE)",.039,"#ffee58","solid"],["Poliuretano PUR (CTE)",.028,"#f39c12","solid"],["Lana Mineral MW (CTE)",.035,"#a1887f","solid"]].map(([n,e,t,i])=>({name:n,k:e,color:t,kind:i}));function tp(n){let e=Fv.map(s=>({...s})),t=(s,r,a,o)=>{let l=e.findIndex(c=>c.kind===a&&(a!=="solid"||Math.abs(c.k-r)<1e-9&&c.name===s));return l<0&&(e.push({name:s,k:r,color:o,kind:a}),l=e.length-1),l},i=n.map(({nombre:s,modelo:r,ti:a=20,te:o=0})=>{let l={};for(let[x,g]of Object.entries(r.materiales))l[x]=g.kind==="solid"?t(`${g.nombre} (\u03BB ${g.k})`,g.k,"solid",g.color):t(null,0,g.kind);let c=r.polys.map(x=>{let g=0;return x.pts.forEach((M,T)=>{let E=x.pts[(T+1)%x.pts.length];g+=M.x*E.y-E.x*M.y}),{pts:x.pts,signedArea:g/2,area:Math.abs(g/2),matIdx:l[x.comp]}}),d=r.bordes.map(x=>({p1:x.p1,p2:x.p2,type:x.type})),f=d.map(()=>[]);for(let x=0;x<d.length;x++)for(let g=x+1;g<d.length;g++){let M=d[x],T=d[g],E=(P,R)=>Math.hypot(P.x-R.x,P.y-R.y);Math.min(E(M.p1,T.p1),E(M.p1,T.p2),E(M.p2,T.p1),E(M.p2,T.p2))<.2&&(f[x].push(g),f[g].push(x))}let p=1/0,m=-1/0,_=1/0,b=-1/0;return c.forEach(x=>x.pts.forEach(g=>{p=Math.min(p,g.x),m=Math.max(m,g.x),_=Math.min(_,g.y),b=Math.max(b,g.y)})),{name:s,polygons:c,boundaryEdges:d,boundaryAdj:f,minX:p,maxX:m,minY:_,maxY:b,cropRect:null,calcBounds:null,zoomLevel:1,offsetX:0,offsetY:0,baseScale:1,T:null,kGrid:null,TF:null,showThermalMap:!1,showIsotherms:!1,lastU:0,lastFlux:0,lastL2D:0,lastFRsi:0,lastTsiMin:0,lastTsiMinX:null,lastTsiMinY:null,lastAlgo:"FDM \xB7 gradiente conjugado (v2)",results:null,settings:{tol:.1,Lp:r.lp,tExt:o,tInt:a,res:Math.round(600*(r.escalaMalla||1)),emiss:.9,flowDir:"h",dTcav:10,rsVent:.13,fRsiMin:.7,meshCheck:!0,psi:[]}}});return{format:"aislantherm",version:ma,origen:"Presupuestador caj\xF3n t\xFAnel \xB7 AISLANTECH",materials:e,workspaces:i}}var nu=Su(sc(),1);var Bv=50,iu=300,kv=.13,zv=.04,hs=n=>(n[0][0]===n[n.length-1][0]&&n[0][1]===n[n.length-1][1]?n.slice(0,-1):n).map(([e,t])=>({x:e,y:t})),np=(n,e,t,i)=>[{x:n,y:e},{x:t,y:e},{x:t,y:i},{x:n,y:i}],zi=(n,e,t,i,s)=>({p1:{x:n,y:e},p2:{x:t,y:i},type:s}),ip=.25,$l=n=>(Number(n.pylCapas)||0)*(Number(n.pylEspesor)||0),ga=n=>$l(n)>0?Math.max(0,Number(n.pylSeparacion)||0):0,Gv=n=>-(Number(n.retranqueo)||0)-ga(n)-$l(n),sp=n=>(Number(n.retranqueo)||0)>=0?0:Math.min(0,Math.round(Gv(n)*10)/10);function Vv(n){let e=[[0,0],[5,.11],[7,.13],[10,.15],[15,.17],[25,.18]];if(n>=25)return .18;for(let t=1;t<e.length;t++)if(n<=e[t][0])return e[t-1][1]+(e[t][1]-e[t-1][1])*(n-e[t-1][0])/(e[t][0]-e[t-1][0]);return .18}function rp(n,e,{mat:t,muro:i,conFunda:s=!0,lambdaAcero:r=Bv,nombreMetal:a="Acero"}){let{D:o,H:l}=n,c=e.e,d=s?e.P:o,f=s?l+c:l,p=l+c+iu,m=Number(i.retranqueo)||0,_=i.espesor,b=$l(i),x=ys(i,f),g=x.cam,M=x.xw,T=x.xc,E=x.xi,P=_-m,R=!s&&T>0&&E<o?Math.max(x.vP,l):T>0?Math.max(x.vP,0):x.vP,y=[],S=s?pr(n,{...e,muro:i}):null,F=M<=0,D=Ca({xw:M,xe:P,uInt:S?S.uInt:0,P:d,S:f,sube:S?S.sube:null,vTop:p});for(let X of D)y.push({pts:hs(X[0]),comp:"muro",nombre:i.nombre||"Muro"});let z=Math.max(F?0:f,R);if(g>0&&p>z&&y.push({pts:np(T,z,M,p),comp:"camara",nombre:`C\xE1mara del trasdosado ${String(g).replace(".",",")} mm`}),b>0&&y.push({pts:np(E,R,T,p),comp:"pyl",nombre:`Placa de yeso ${i.pylCapas} \xD7 ${String(i.pylEspesor).replace(".",",")} mm`}),!s&&F){let X=[];try{X=nu.default.difference([[[0,0],[o,0],[o,l],[0,l],[0,0]]],[[...n.exterior.map(ee=>[ee[0],ee[1]]),[n.exterior[0][0],n.exterior[0][1]]]])}catch{X=[]}for(let ee of X)Math.abs(ee[0].reduce((le,Se,Te,se)=>le+(Te?se[Te-1][0]*Se[1]-Se[0]*se[Te-1][1]:0),0))/2>.5&&y.push({pts:hs(ee[0]),comp:"aire",nombre:"Hueco del perfil dentro del encaje \xB7 aire"})}if(s){for(let X of S.funda)y.push({pts:hs(X[0]),comp:"eps",nombre:"Funda de EPS"});for(let X of S.aire)y.push({pts:hs(X[0]),comp:"aire",nombre:`Hueco de aire (< ${String(S.eMin).replace(".",",")} mm o fuera de la pieza)`});for(let X of S.holguraZona)y.push({pts:hs(X[0]),comp:"holgura",nombre:"Holgura de montaje"})}y.push({pts:hs(n.exterior),comp:"acero",nombre:`Premarco (${a.toLowerCase()})`}),n.huecos.forEach(X=>y.push({pts:hs(X),comp:"tubo",nombre:"C\xE1mara del tubo"}));let Y=(X,ee,le,Se)=>Math.abs(ee-X)>1e-9?[zi(Math.min(X,ee),le,Math.max(X,ee),le,Se)]:[],N=Math.max(0,E)+1e-6,L=[],j=nu.default.union(...y.map(X=>[[...X.pts.map(ee=>[ee.x,ee.y]),[X.pts[0].x,X.pts[0].y]]])).map(X=>X[0]);for(let X of j)for(let ee=0;ee<X.length-1;ee++){let[le,Se]=X[ee],[Te,se]=X[ee+1];if(!(Math.max(le,Te)>N||Math.abs(Se-p)<1e-6&&Math.abs(se-p)<1e-6)){if(Math.abs(Se)<1e-6&&Math.abs(se)<1e-6){let _e=Math.min(le,Te),he=Math.min(Math.max(le,Te),0);he-_e>1e-6&&L.push(zi(_e,0,he,0,2));continue}Math.hypot(Te-le,se-Se)>1e-6&&L.push(zi(le,Se,Te,se,2))}}let J=Math.min(E,M),Z=[zi(0,0,d,0,3),...L,...P>d+1e-6?[...Y(d,P,0,1),zi(P,0,P,p,1)]:[zi(d,0,d,f,1),...Y(d,P,f,1),zi(P,f,P,p,1)],zi(J,p,P,p,3)],ae={eps:{nombre:t.nombre,k:t.lambda,kind:"solid",color:"#e4e7ea"},acero:{nombre:`${a} (premarco)`,k:r,kind:"solid",color:"#546e7a"},tubo:{nombre:"C\xE1mara del tubo \xB7 aire no ventilado (\u03BBeq)",k:0,kind:"cav_unvent",color:"#ecf0f1"},holgura:{nombre:"Holgura de montaje \xB7 aire no ventilado (\u03BBeq)",k:0,kind:"cav_unvent",color:"#f5f5f5"},muro:{nombre:`${i.nombre||"Muro"} (\u03BB equivalente)`,k:i.lambda,kind:"solid",color:"#c8b49c"},pyl:{nombre:"Placa de yeso laminado",k:ip,kind:"solid",color:"#f3efe6"},camara:{nombre:"C\xE1mara del trasdosado \xB7 aire no ventilado (\u03BBeq)",k:0,kind:"cav_unvent",color:"#fafafa"},aire:{nombre:"Huecos de aire sin EPS \xB7 aire no ventilado (\u03BBeq)",k:0,kind:"cav_unvent",color:"#f3f8fc"}};return y.some(X=>X.comp==="aire")||delete ae.aire,g>0||delete ae.camara,s||(delete ae.eps,delete ae.holgura),s&&!y.some(X=>X.comp==="holgura")&&delete ae.holgura,n.huecos.length||delete ae.tubo,b>0||delete ae.pyl,{polys:y,materiales:ae,bordes:Z,lp:p,lRef:p,conFunda:s,muro:{...i,Vc:p},escalaMalla:1}}var ir=n=>1/(kv+n.espesor/1e3/n.lambda+$l(n)/1e3/ip+Vv(ga(n))+zv);function ap(n,{res:e=450,ti:t=20,te:i=0}={}){let s=Qf(n,{res:e,ti:t,te:i,mallado:!1});return s.psiRefs=[{U:ir(n.muro),l_mm:n.lRef}],s}function op(n,{ti:e,te:t,fRsiMin:i=.7},s){let r=ep(n,{ti:e,te:t,fRsiMin:i}),a=ir(s.muro);return{...r,U:void 0,Umuro:a,psi:Number.isFinite(n.psi)?n.psi:n.L2D-a*s.lRef/1e3,lRef:s.lRef,conFunda:s.conFunda}}function lp(n){let e=tp(n);return e.origen="Presupuestador funda de premarco \xB7 AISLANTECH",e}function Wl(n,e,t,{ti:i,te:s},r=45){let a=n.getContext("2d"),o=n.width,l=n.height,c=t.polys.filter(L=>L.comp!=="muro"&&L.comp!=="pyl"&&L.comp!=="camara"),d=1/0,f=-1/0,p=1/0,m=-1/0;c.forEach(L=>L.pts.forEach(j=>{d=Math.min(d,j.x),f=Math.max(f,j.x),p=Math.min(p,j.y),m=Math.max(m,j.y)})),d=Math.min(d,-(t.muro.retranqueo||0))-r*.4,f+=r,p-=8,m+=r;let _=Math.min((o-40)/(f-d),(l-90)/(m-p)),b=(o-(f-d)*_)/2-d*_,x=40+(m-p)*_+p*_,g=L=>b+L*_,M=L=>x-L*_;a.fillStyle="#fff",a.fillRect(0,0,o,l),a.save(),a.beginPath(),a.rect(g(d),M(m),(f-d)*_,(m-p)*_),a.clip();let T=e.grid,E=e.TF,P=e.kGrid,R=T.h*_,y=Math.max(0,Math.floor((d-T.x0)/T.h)),S=Math.min(T.nx-1,Math.ceil((f-T.x0)/T.h)),F=Math.max(0,Math.floor((p-T.y0)/T.h)),D=Math.min(T.ny-1,Math.ceil((m-T.y0)/T.h));for(let L=F;L<=D;L++)for(let j=y;j<=S;j++){let J=L*T.nx+j;if(!(P[J]>0))continue;let Z=Math.max(0,Math.min(1,(E[J]-s)/(i-s)));a.fillStyle=`hsl(${(1-Z)*240},75%,50%)`,a.fillRect(g(T.x0+j*T.h),M(T.y0+(L+1)*T.h),R+.6,R+.6)}a.fillStyle="rgba(160,0,0,0.95)";for(let L=F;L<=D;L++)for(let j=y;j<=S;j++){let J=L*T.nx+j;P[J]>0&&(j<T.nx-1&&P[J+1]>0&&(E[J]-13)*(E[J+1]-13)<0&&a.fillRect(g(T.x0+(j+1)*T.h)-1,M(T.y0+(L+.5)*T.h)-1,2,2),L<T.ny-1&&P[J+T.nx]>0&&(E[J]-13)*(E[J+T.nx]-13)<0&&a.fillRect(g(T.x0+(j+.5)*T.h)-1,M(T.y0+(L+1)*T.h)-1,2,2))}for(let L of t.polys)a.beginPath(),L.pts.forEach((j,J)=>J?a.lineTo(g(j.x),M(j.y)):a.moveTo(g(j.x),M(j.y))),a.closePath(),a.strokeStyle=L.comp==="acero"?"rgba(0,0,0,0.85)":"rgba(0,0,0,0.45)",a.lineWidth=L.comp==="acero"?1.2:.8,a.stroke();a.lineWidth=4;for(let L of t.bordes)a.strokeStyle=L.type===2?"#d32f2f":L.type===1?"#1976d2":"#9e9e9e",a.setLineDash(L.type===3?[6,4]:[]),a.beginPath(),a.moveTo(g(L.p1.x),M(L.p1.y)),a.lineTo(g(L.p2.x),M(L.p2.y)),a.stroke();if(a.setLineDash([]),a.restore(),a.font="bold 13px Montserrat, sans-serif",a.fillStyle="#d32f2f",a.textAlign="left",a.fillText("INTERIOR",g(d)+2,26),a.fillStyle="#1976d2",a.textAlign="right",a.fillText("EXTERIOR",g(f)-2,26),a.fillStyle="#666",a.textAlign="center",a.font="11px Open Sans, sans-serif",a.fillText(t.conFunda?"CON FUNDA":"SIN FUNDA",o/2,26),a.fillText("carpinter\xEDa (adiab\xE1tico)",g(Math.min(20,(f+d)/2)),Math.min(l-34,M(p)+14)),a.textAlign="left",e.tsiMinX!==null&&e.tsiMinX!==void 0){let L=g(e.tsiMinX),j=M(e.tsiMinY);a.beginPath(),a.arc(L,j,8,0,7),a.strokeStyle="#fff",a.lineWidth=4,a.stroke(),a.strokeStyle="#d32f2f",a.lineWidth=2,a.stroke();let J=`\u03B8si,min ${e.tsiMin.toFixed(1).replace(".",",")} \xB0C`;a.font="bold 12px Montserrat, sans-serif";let Z=a.measureText(J).width,ae=Math.min(L+12,o-Z-12);a.fillStyle="rgba(255,255,255,.9)",a.fillRect(ae-4,j+10,Z+8,17),a.fillStyle="#d32f2f",a.fillText(J,ae,j+23)}let z=l-16,Y=30,N=o-60;for(let L=0;L<N;L++)a.fillStyle=`hsl(${(1-L/N)*240},75%,50%)`,a.fillRect(Y+L,z,1,8);a.fillStyle="#555",a.font="11px Open Sans, sans-serif",a.fillText(`${s} \xB0C`,Y,z-4),a.textAlign="right",a.fillText(`${i} \xB0C`,Y+N,z-4),a.textAlign="center",a.fillText("campo de temperaturas (Rsi 0,25) \xB7 rojo: isoterma 13 \xB0C \xB7 vista parcial del muro",o/2,z-4),a.textAlign="left"}var Ve=window.AISLANTECH_TARIFAS;if(!Ve)throw new Error("Falta config/tarifas.js");var Vi=Ve.materialesPremarco||{acero:{nombre:"Acero al carbono",lambda:50,densidad:7850,co2:"acero_perfil"}},Pt=Object.assign({ti:20,te:0,fRsiMin:.7,resolucion:450},Ve.termico||{}),Gi={...ji,...Ve.accesorios||{}},rr=null,su=!1,up={ancho:1e3,alto:1e3,lados:4,remate:"funda"},Ln={...ac,...Ve.limites||{}},Jl=Ve.muros&&Ve.muros.length?Ve.muros:[{id:"eq015",nombre:"Muro con aislamiento (\u03BBeq 0,15)",espesor:250,lambda:.15}],K=n=>document.getElementById(n),mt=n=>n.toLocaleString("es-ES",{style:"currency",currency:Ve.moneda||"EUR"}),ve=(n,e=0)=>n.toLocaleString("es-ES",{minimumFractionDigits:e,maximumFractionDigits:e}),yt=(n,e)=>n==null||!isFinite(n)?"\u2014":ve(n,e),Qe=n=>String(n??"").replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),ru=!0,au="aislantech.presupuestador.premarco.v1",dp="aislantech.presupuestador.premarco.perfiles",ou="aislantech.presupuestador.premarco.muro",Hv="aislantech.aislantherm.importar",$v="../Aislantherm%20v2.html?importar=presupuestador",lu=()=>new Date().toLocaleDateString("es-ES"),ei={leer:(n,e)=>{try{return JSON.parse(localStorage.getItem(n))??e}catch{return e}},escribir:(n,e)=>{try{return localStorage.setItem(n,JSON.stringify(e)),!0}catch{return!1}}},fp=["perfil","ladoInt","ladoCarp","unidades","P","e","holgura","eMin","caraRanura","posRanura","colaBoca","colaFondo","colaProf","material","matPremarco","barras","escuadras","fijaciones","referencia"],Wv=[],Xv=["perfil","ladoInt","ladoCarp","unidades","material","matPremarco","referencia","caraRanura"],fs=()=>({...Ve.porDefecto,referencia:""}),Sn=ei.leer(dp,{}),Tt={...Ve.muroPorDefecto||{muro:Jl[0].id,retranqueo:0},...ei.leer(ou,{})},pp="aislantech.premarco.orientacion-cor1710",qv=n=>n&&n.perfil==="cor1710"&&n.ladoCarp==="B"&&!ei.leer(pp,!1)?{...n,ladoCarp:"T"}:n,it=jv()||fs(),ft=(ei.leer(au,{}).lineas||[]).map(n=>({...n,cfg:qv({...fs(),...n.cfg})}));ei.escribir(pp,!0);var En=null,et=null,us=null,dn=new Map,ds=()=>ei.escribir(au,{lineas:ft,entrega:ya()}),Kl={envio2m:"Portes \xB7 barras enteras de 2 m",envio1m:"Portes \xB7 cortado en trozos de 1 m",taller:"Recogida en taller (sin portes)"},ya=()=>(document.getElementById("entrega")||{}).value||"envio2m",cu=()=>{let n=new Set([it.perfil,...ft.map(e=>e.cfg.perfil)]);for(let e of Object.keys(Sn))!n.has(e)&&Object.keys(Sn).length>12&&delete Sn[e];ei.escribir(dp,Sn)||It("No se pudo guardar el perfil en este navegador (almacenamiento lleno o privado).")},Hi=n=>ec(n)||Sn[n]||null,Tn=()=>({...Jl.find(e=>e.id===Tt.muro)||Jl[0],retranqueo:Number(Tt.retranqueo)||0,pylCapas:Number(Tt.pylCapas)||0,pylEspesor:Number(Tt.pylEspesor)||12.5,pylSeparacion:Math.max(0,Number(Tt.pylSeparacion)||0),pylBorde:Number(Tt.pylBorde)||0}),mp=n=>n.retranqueo>0?`retranqueado ${ve(n.retranqueo,1)} mm hacia el exterior`:n.retranqueo<0?`sobresale ${ve(-n.retranqueo,1)} mm hacia el interior`:"enrasado con la cara del muro",Ql=n=>n.pylCapas?`${n.pylCapas} \xD7 ${ve(n.pylEspesor,1)} mm`:"sin placa";function jv(){if(!location.hash.slice(1))return null;let n=new URLSearchParams(location.hash.slice(1)),e=fs();for(let t of fp)n.has(t)&&(e[t]=Wv.includes(t)?n.get(t)==="1":Xv.includes(t)?n.get(t):Number(n.get(t)));return e}function Yv(){let n=new URLSearchParams;for(let e of fp)n.set(e,typeof it[e]=="boolean"?it[e]?"1":"0":it[e]);history.replaceState(null,"","#"+n.toString())}var Zv=n=>({...Gi,...Number.isFinite(n.colaBoca)?{llaveAncho:n.colaBoca}:{},...Number.isFinite(n.colaFondo)?{colaFondo:n.colaFondo}:{},...Number.isFinite(n.colaProf)?{llave:n.colaProf}:{}}),jl=n=>({...n,muro:Tn(),ac:Zv(n),ranura:n.caraRanura!=="no",caraRanura:n.caraRanura==="no"?"auto":n.caraRanura||"auto",posRanura:Number.isFinite(n.posRanura)?n.posRanura:void 0});function gp(n){let e=Hi(n.perfil);if(!e)return{err:["El perfil de esta l\xEDnea no est\xE1 en este navegador: vuelve a subir su DXF o abre el presupuesto (.json) que lo contiene."]};let t;try{t=fr(e,n)}catch(s){return{perfil:e,err:["Perfil no v\xE1lido: "+s.message]}}let i=Pu(t,jl(n));if(i.length){let s=null;try{s=pr(t,jl(n))}catch{s=null}return{perfil:e,po:t,err:i,boceto:s}}try{return{perfil:e,po:t,sec:pr(t,jl(n)),err:[]}}catch(s){return{perfil:e,po:t,err:[s.message]}}}var sr=new Map;function Yl(n){let e=JSON.stringify([n.ranura&&n.ranura.rect,n.ac,n.P,n.S]);if(!sr.has(e)){let t={escuadra:0,fijacion:0};try{t={escuadra:kl(tr(n,n.ac))/1e3,fijacion:kl(nr(n,n.ac))/1e3}}catch{}for(sr.set(e,t);sr.size>30;)sr.delete(sr.keys().next().value)}return sr.get(e)}function $i(n){let e=gp(n),t=[...e.err,...Nu(n,Ln)];return t.length||!e.sec?{...e,err:t}:{...e,err:t,pre:oc(e.sec,n,Ve,{perfilCatalogo:e.perfil.origen==="catalogo",cm3:Yl(e.sec)})}}K("matPremarco").innerHTML=Object.entries(Vi).map(([n,e])=>`<option value="${Qe(n)}">${Qe(e.nombre)} \xB7 \u03BB ${ve(e.lambda,0)}</option>`).join("");K("material").innerHTML=(Ve.materiales||[]).map(n=>`<option value="${Qe(n.id)}">${Qe(n.nombre)} \xB7 \u03BB ${ve(n.lambda,3)}</option>`).join("");K("muro").innerHTML=Jl.map(n=>`<option value="${Qe(n.id)}">${Qe(n.nombre)} \xB7 ${n.espesor} mm</option>`).join("");function xp(){let n=Object.values(Sn);K("perfil").innerHTML=`<optgroup label="Cat\xE1logo">${wa.map(e=>`<option value="${e.id}">${Qe(e.nombre)}</option>`).join("")}</optgroup>`+(n.length?`<optgroup label="Subidos (DXF)">${n.map(e=>`<option value="${e.id}">${Qe(e.nombre)}</option>`).join("")}</optgroup>`:"")}function Ma(){xp(),Hi(it.perfil)||(It("El perfil del enlace no est\xE1 en este navegador: se usa el de cat\xE1logo."),it.perfil=wa[0].id),Vi[it.matPremarco]||(it.matPremarco=(Hi(it.perfil)||{}).materialPremarco||"acero");for(let n of["perfil","ladoInt","ladoCarp","unidades","P","e","holgura","eMin","caraRanura","posRanura","colaBoca","colaFondo","colaProf","material","matPremarco","barras","escuadras","fijaciones","referencia"])K(n).value=it[n]??"";K("muro").value=Tt.muro,K("retranqueo").value=Tt.retranqueo,K("pylCapas").value=String(Tt.pylCapas||0),K("pylEspesor").value=String(Tt.pylEspesor||12.5),K("pylSeparacion").value=Tt.pylSeparacion||0,K("pylBorde").value=Tt.pylBorde||0}function Jv(){let n=s=>{let r=K(s).value.trim();return r===""?NaN:Number(r)};it={perfil:K("perfil").value,ladoInt:K("ladoInt").value,ladoCarp:K("ladoCarp").value,unidades:K("unidades").value,P:n("P"),e:n("e"),holgura:n("holgura"),eMin:n("eMin"),caraRanura:K("caraRanura").value,posRanura:n("posRanura"),colaBoca:n("colaBoca"),colaFondo:n("colaFondo"),colaProf:n("colaProf"),material:K("material").value,matPremarco:Vi[K("matPremarco").value]?K("matPremarco").value:"acero",barras:n("barras"),escuadras:n("escuadras"),fijaciones:n("fijaciones"),referencia:K("referencia").value.trim()};let e=n("retranqueo"),t=n("pylSeparacion"),i=n("pylBorde");Tt={muro:K("muro").value,retranqueo:Number.isFinite(e)&&e>=-60&&e<=200?e:Tt.retranqueo,pylCapas:Number(K("pylCapas").value)||0,pylEspesor:Number(K("pylEspesor").value)||12.5,pylSeparacion:Number.isFinite(t)&&t>=0&&t<=150?t:Tt.pylSeparacion||0,pylBorde:Number.isFinite(i)&&i>=-400&&i<=150?i:Tt.pylBorde||0},ei.escribir(ou,Tt)}function _p(){let n=Hi(K("perfil").value);if(!n)return;let e=n.orientacion||{ladoInt:"L",ladoCarp:"B"};K("ladoInt").value=e.ladoInt,K("ladoCarp").value=e.ladoCarp,K("unidades").value="auto",n.materialPremarco&&Vi[n.materialPremarco]&&(K("matPremarco").value=n.materialPremarco),yp(!0)}function yp(n){let e=Hi(K("perfil").value);if(e)try{let t=fr(e,{ladoInt:K("ladoInt").value,ladoCarp:K("ladoCarp").value,unidades:K("unidades").value});(n||!(Number(K("P").value)>=t.D))&&(K("P").value=Math.ceil(t.D)+20)}catch{}}var vp=n=>Xn(Ve,n.material).lambda,vi=n=>Vi[n.matPremarco]||Vi.acero;function Hn(n,e=!0){let t=Tn();return[n.perfil,n.ladoInt,n.ladoCarp,n.unidades,vi(n).lambda,...e?["F",n.P,n.e,n.holgura,n.eMin??"",n.caraRanura||"auto",n.posRanura??"",n.colaBoca??"",n.colaFondo??"",n.colaProf??"",vp(n)]:["S",n.e],t.espesor,t.lambda,t.retranqueo,t.pylCapas,t.pylCapas?t.pylEspesor:0,ga(t),t.pylCapas?t.pylBorde:0,Pt.ti,Pt.te,Pt.resolucion,ma].join("|")}function Mp(n,e){let{po:t}=gp(n),i=Xn(Ve,n.material),s=vi(n);return rp(t,jl(n),{mat:{nombre:i.nombre,lambda:i.lambda},muro:Tn(),conFunda:e,lambdaAcero:s.lambda,nombreMetal:s.nombre})}async function cp(n,e,t){let i=Hn(n,e);if(dn.has(i))return dn.get(i);let s=Mp(n,e),r=await tu(ap(s,{res:Pt.resolucion,ti:Pt.ti,te:Pt.te}),t),a={r,modelo:s,resumen:op(r,Pt,s)};for(dn.set(i,a);dn.size>10;)dn.delete(dn.keys().next().value);return a}async function lr(n,e){let t=o=>l=>e&&e({...l,caso:o}),i=await cp(n,!0,t("con funda")),s=await cp(n,!1,t("sin funda")),r=Hn(n),a=!1;for(let o of ft)Hn(o.cfg)===r&&(o.termico={clave:r,con:i.resumen,sin:s.resumen},a=!0);return a&&(ds(),$n()),{con:i,sin:s}}function ba(n){let e=Hn(n),t=Hn(n,!1);if(dn.has(e)&&dn.has(t))return{con:dn.get(e).resumen,sin:dn.get(t).resumen};let i=ft.find(s=>s.termico&&s.termico.clave===e);return i?i.termico:null}var bp=n=>n&&n.stage?`${n.caso?n.caso+" \xB7 ":""}${n.stage==="U"?"flujo de calor (Rsi 0,13)":n.stage==="fRsi"?"fRsi (Rsi 0,25)":"malla"} \xB7 iteraci\xF3n ${n.iter??""}`:"Calculando\u2026";async function Kv(){if(!et)return;let n={...et.cfg};K("btnTermico").disabled=!0,K("termEstado").textContent="Calculando con Aislantherm v2 (con y sin funda)\u2026";try{await lr(n,e=>{K("termEstado").textContent=bp(e)})}catch(e){K("termEstado").innerHTML=`<span class="ko">Error en el c\xE1lculo: ${Qe(e.message)}</span>`}finally{K("btnTermico").disabled=!1,ar()}}var hu=n=>n&&n.sin&&n.con&&n.sin.psi>0?1-n.con.psi/n.sin.psi:null;function Sp(n){if(!n)return"";let{con:e,sin:t}=n,i=[];(!e.convergido||!t.convergido)&&i.push('<div class="errbox">C\xE1lculo no convergido: no uses estos valores.</div>');let s=hu(n);return`${i.join("")}
    <div class="kpi"><div class="kpi-l">\u03A8 con funda</div><div class="kpi-v">${yt(e.psi,3)} <small>W/(m\xB7K)</small></div><div class="kpi-s">sin funda ${yt(t.psi,3)}</div></div>
    <div class="kpi ${s>0?"ok":""}"><div class="kpi-l">Reducci\xF3n de \u03A8</div><div class="kpi-v">${s===null?"\u2014":yt(s*100,0)+" %"}</div><div class="kpi-s">por metro de premarco</div></div>
    <div class="kpi ${e.cumpleFRsi?"ok":"bad"}"><div class="kpi-l">f<sub>Rsi</sub> con funda</div><div class="kpi-v">${yt(e.fRsi,3)}</div><div class="kpi-s">${e.cumpleFRsi?"\u2714 cumple":"\u2718 no cumple"} \u2265 ${yt(e.fRsiMin,2)} \xB7 sin funda ${yt(t.fRsi,3)}</div></div>
    <div class="kpi"><div class="kpi-l">\u03B8<sub>si,min</sub> con funda</div><div class="kpi-v">${yt(e.tsiMin,1)} <small>\xB0C</small></div><div class="kpi-s">sin funda ${yt(t.tsiMin,1)} \xB0C \xB7 ${e.ti} / ${e.te} \xB0C</div></div>`}function ar(){let n=!!et;if(K("btnTermico").disabled=!n,!n){K("termKpis").innerHTML="",K("campo").hidden=!0,K("campoSel").hidden=!0,["btnInforme","btnAislantherm","btnProyecto"].forEach(r=>{K(r).disabled=!0});return}let e=et.cfg,t=ba(e);K("termKpis").innerHTML=Sp(t),K("btnInforme").disabled=!t,K("btnAislantherm").disabled=K("btnProyecto").disabled=K("btnCO2").disabled=!1;let i=document.querySelector('input[name="campoVer"]:checked').value,s=dn.get(Hn(e,i==="con"));K("campoSel").hidden=!(dn.has(Hn(e))&&dn.has(Hn(e,!1))),s&&s.r?(K("campo").hidden=!1,Wl(K("campo"),s.r,s.modelo,Pt)):K("campo").hidden=!0,K("btnTermico").disabled||(K("termEstado").innerHTML=t?`N\xFAcleo Aislantherm ${Qe(t.con.version)} \xB7 encuentro premarco + funda + muro ${Qe(Tn().nombre)} \xB7 \u03BB funda ${ve(vp(e),3)} \xB7 \u03A8 referido a U<sub>muro</sub> ${yt(t.con.Umuro,3)} W/(m\xB2K)`:"Sin calcular para esta configuraci\xF3n. Son dos c\xE1lculos (con y sin funda) de unos segundos cada uno.")}var bn=new Hl(K("visor"),K("tip"));function uu(n=!1){et&&bn.construir(et.sec,{...et.cfg,...up},{vista:K("vista3d").value,ac:et.sec.ac,muro:Tn(),verMuro:K("verMuro").checked,transparente:K("transp").checked,grafitado:et.cfg.material==="eps_g",accesorios:K("verAcc").checked,reencuadrar:n})}function nn({reencuadrar:n=!1}={}){Jv();let e=Hi(it.perfil);K("perfilVista").innerHTML=e?qf(e,it):"";let t=$i(it),i=t.po?[...t.po.avisos]:[];e&&e.ignorado&&Object.keys(e.ignorado).length&&i.push("Entidades del DXF no usadas: "+Object.entries(e.ignorado).map(([o,l])=>`${o} \xD7 ${l}`).join(", ")+(e.ignorado.INSERT?" (descomp\xF3n los bloques antes de exportar).":".")),K("perfilAvisos").hidden=!i.length,K("perfilAvisos").innerHTML=i.map(Qe).join("<br>"),K("perfilInfo").innerHTML=t.po?`${Qe(e.nombre)} \xB7 <b>${ve(t.po.D,1)} \xD7 ${ve(t.po.H,1)} mm</b> (profundidad \xD7 altura de montaje) \xB7 ${Qe(vi(it).nombre.toLowerCase())}, secci\xF3n ${ve(t.po.areaAcero,1)} mm\xB2 (${ve(t.po.areaAcero*vi(it).densidad/1e6,2)} kg/m)${t.po.huecos.length?` \xB7 ${t.po.huecos.length} c\xE1mara(s) cerrada(s)`:""}${e.origen==="dxf"?' \xB7 <span class="badge">DXF del cliente</span> requiere revisi\xF3n t\xE9cnica':""}`:"",K("fundaNota").innerHTML=t.po?`Recubrimiento exterior = profundidad \u2212 perfil = <b>${ve(it.P-t.po.D,1)} mm</b> (0 o \u2265 ${Ln.recExt} mm). Grosor en obra ${Ln.e[0]}\u2013${Ln.e[1]} mm. ${t.sec?`Secci\xF3n de EPS ${ve(t.sec.area,0)} mm\xB2, una sola pieza${t.sec.areaAire>.5?` \xB7 ${ve(t.sec.areaAire,0)} mm\xB2 quedan de aire (huecos de menos de ${ve(t.sec.eMin,1)} mm o separados de la pieza)`:""}.`:""}`:"";let s=t.sec&&t.sec.ranura;K("ranuraNota").innerHTML=s?`Ranura ${ve(s.ancho,1)} \xD7 ${ve(s.prof,1)} mm en la cara <b>${s.cara==="exterior"?"exterior":"de obra"}</b>, eje a ${ve(s.centro,1)} mm (${s.cara==="exterior"?"desde la carpinter\xEDa":"desde la cara interior"}) \xB7 EPS bajo la llave ${ve(s.lig,1)} mm \xB7 tornillo \xD8${Gi.tornilloDiam} \xD7 ${s.tornillo} mm`+(()=>{let o=Lu(t.sec.ac);return`<br>Apriete: cada fijaci\xF3n comprime el EPS con ${ve(o.areaFij/100,1)} cm\xB2 y admite \u2248 <b>${ve(o.fuerzaFij,0)} N</b> antes de deformarlo un 10 % (\u03C310 ${o.sigma10} kPa); cada brazo de escuadra, ${ve(o.areaEsc/100,1)} cm\xB2 y \u2248 ${ve(o.fuerzaEsc,0)} N. La llave no hace tope en el acero: aprieta con limitador de par y solo hasta asentar la llave.`})()+(s.avisos.length?`<br><span style="color:#b3261e">${s.avisos.map(Qe).join("<br>")}</span>`:""):it.caraRanura==="no"?"Sin ranura: escuadras y fijaciones no se pueden colocar (solo para pegar la funda).":"",["btnStlEsc","btnStlFij"].forEach(o=>{K(o)&&(K(o).disabled=!s)}),K("pedidoNota").innerHTML=Number.isInteger(it.barras)&&it.barras>0?`${it.barras} barra${it.barras>1?"s":""} = ${ve(it.barras*(Ve.barra||2e3)/1e3,1)} m de funda. Fijaciones sugeridas: ${gr(it.barras,Ve)} (una cada ${Gi.separacion} mm); deja el campo vac\xEDo para usarlas. Escuadras: una por esquina a inglete.`:"",K("fijaciones").placeholder=Number.isInteger(it.barras)?`${gr(it.barras,Ve)}`:"";let r=Tn();{let o=r.pylCapas*r.pylEspesor||0,l=ga(r),c=sp(r);K("pylSeparacion").disabled=K("pylBorde").disabled=!r.pylCapas,K("muroNota").innerHTML=`Premarco ${mp(r)} \xB7 cara acabada ${r.pylCapas?`con placa ${Ql(r)}${l?` a ${ve(l,1)} mm del muro (c\xE1mara de aire)`:" pegada al muro"}${r.retranqueo>=0?r.pylBorde<0?`, sobresaliendo ${ve(-r.pylBorde,1)} mm del hueco`:r.pylBorde>0?`, qued\xE1ndose ${ve(r.pylBorde,1)} mm antes del hueco`:", hasta el hueco":r.pylBorde<0?`, bajando ${ve(-r.pylBorde,1)} mm por delante de la funda`:r.pylBorde>0?`, qued\xE1ndose ${ve(r.pylBorde,1)} mm antes de la funda (lo rellena el EPS)`:""}`:"sin placa"}. El muro llega hasta la cara de la carpinter\xEDa, enrasado con el premarco, con el encaje del premarco y la funda.`+(r.retranqueo>=0?` ${r.retranqueo>0?`El muro rodea el premarco con ${ve(r.retranqueo,1)} mm por el interior`:"La cara interior del muro coincide con la del premarco"}: la funda no lleva relleno.`:"")+(c<0?` <b>La funda rellena ${ve(-c,1)} mm de EPS</b> entre la cara acabada y el premarco.`:r.retranqueo+l+o<0?` El premarco sobresale ${ve(-(r.retranqueo+l+o),1)} mm de la cara acabada.`:" Premarco enrasado con la cara acabada.")+` En la secci\xF3n puedes arrastrar el premarco, el muro y la placa.<br>\u03BB equivalente ${ve(r.lambda,2)} W/(m\xB7K), U<sub>muro</sub> ${yt(ir(r),3)} W/(m\xB2K). Muro homog\xE9neo de referencia para comparar con y sin funda; no es el muro real de la obra.`}K("errores").hidden=!t.err.length,K("errores").innerHTML=t.err.length?"<b>Revisa:</b><ul>"+t.err.map(o=>`<li>${Qe(o)}</li>`).join("")+"</ul>":"",document.body.classList.toggle("invalido",t.err.length>0);for(let o of["btnDxf","btnStlEsc","btnStlFij","btnAnadir"])K(o).disabled=t.err.length>0||o.startsWith("btnStl")&&!(t.sec&&t.sec.ranura);if(t.err.length){et=null,K("precioLinea").textContent="",hp(null),ar(),K("datos").innerHTML="";let o=t.sec||t.boceto;o&&t.po?(us={sec:o,po:t.po,cfg:{...it}},K("seccion").innerHTML=`<div class="seccion-aviso">No v\xE1lido: ${Qe(t.err.join(" \xB7 "))}</div>`+pa(o,{accesorios:o.ac,muro:Tn(),editable:!0})):rr||(us=null,K("seccion").innerHTML="");return}et={...t,cfg:{...it}},us={sec:t.sec,po:t.po,cfg:et.cfg},hM();let a=`${it.perfil}|${it.ladoInt}|${it.ladoCarp}`;a!==nn.clave&&(n=!0,nn.clave=a),uu(n),K("seccion").innerHTML=pa(t.sec,{accesorios:t.sec.ac,muro:Tn(),editable:!0}),K("precioLinea").innerHTML=`${e.origen==="dxf"?'<span class="badge">Perfil DXF</span> ':""}Barra de ${ve((Ve.barra||2e3)/1e3,0)} m: <b>${mt(t.pre.precioBarra)}</b> + IVA \xB7 Esta l\xEDnea (${t.pre.medidas.barras} barras${t.pre.medidas.escuadras||t.pre.medidas.fijaciones?" + accesorios":""}): <b>${mt(t.pre.base)}</b> + IVA`,hp(t.pre),Qv(t),ar(),Yv()}var or=(()=>{let n=new Map;return(e,t)=>{let i=`${t}|${e.P}|${e.S}|${e.ext>0}|${e.ranura?e.ranura.cara+e.ranura.lig:""}|${e.ac.llave}|${e.ac.llaveAncho}|${e.ac.colaFondo}`;return n.has(i)||n.set(i,kl(t==="esc"?tr(e,e.ac):nr(e,e.ac))/1e3*(Gi.densidad||1.24)),n.get(i)}})();function hp(n){if(!n){K("planKpis").innerHTML=K("planTabla").innerHTML="",K("planResumen").textContent="";return}let e=n.medidas,t=et.sec;K("planResumen").textContent=`${e.barras} barra${e.barras>1?"s":""} de ${ve(e.barra/1e3,0)} m`,K("planKpis").innerHTML=[[mt(n.precioBarra),`por barra de ${ve(e.barra/1e3,0)} m + IVA`],[ve(e.metros,1),"m de funda"],[ve(e.volBarras,3),"m\xB3 de EPS"],[e.escuadras,`escuadras \xB7 ${ve(or(t,"esc"),0)} g/ud`],[e.fijaciones,`fijaciones \xB7 ${ve(or(t,"fij"),1)} g/ud`],[e.tornillos,`tornillos${e.largoTornillo?` \xD8${Gi.tornilloDiam} \xD7 ${e.largoTornillo}`:""}`]].map(([i,s])=>`<div class="kpi"><div class="kpi-v">${i}</div><div class="kpi-s">${s}</div></div>`).join(""),K("planTabla").innerHTML='<tr><th>Concepto</th><th class="r">Cant.</th><th class="r">Precio ud.</th><th class="r">Importe</th></tr>'+n.lineas.map(i=>`<tr><td>${Qe(i.concepto)}</td><td class="r">${ve(i.cant)}</td><td class="r">${mt(i.pvp)}</td><td class="r">${mt(i.pvp*i.cant)}</td></tr>`).join("")+`<tr><th colspan="3">Base imponible</th><td class="r"><b>${mt(n.base)}</b></td></tr>`}function Qv(n){let{po:e,sec:t,pre:i,perfil:s}=n,r=it,a=Xn(Ve,r.material),o=i.medidas,l=[["Perfil",`${Qe(s.nombre)} \xB7 ${ve(e.D,1)} \xD7 ${ve(e.H,1)} mm${s.origen==="dxf"?" \xB7 DXF del cliente (requiere revisi\xF3n t\xE9cnica)":" \xB7 cat\xE1logo"}`],["Funda",`profundidad ${ve(t.P,1)} mm \xB7 grosor en obra ${ve(t.e,1)} mm \xB7 recubrimiento exterior ${ve(t.ext,1)} mm \xB7 holgura ${ve(t.holgura,1)} mm`],["Secci\xF3n de EPS",`${ve(o.areaSeccion,0)} mm\xB2 \xB7 ${ve(o.areaSeccion/1e3,3)} m\xB3 por km de barra${t.areaAire>.5?` \xB7 ${ve(t.areaAire,0)} mm\xB2 de aire sin EPS`:""}`],["Material",`${Qe(a.nombre)} \xB7 \u03BB ${ve(a.lambda,3)} W/(m\xB7K)`],["Barras",`${o.barras} \xD7 ${o.barra} mm \xB7 ${ve(o.metros,1)} m \xB7 ${ve(o.volBarras,4)} m\xB3 de EPS \xB7 ${mt(i.precioBarra)} por barra + IVA`],["Accesorios impresos",`${o.escuadras} escuadras (brazo ${Gi.brazo} mm, \u2248 ${ve(or(t,"esc"),0)} g) \xB7 ${o.fijaciones} fijaciones laterales (${Gi.ancho} mm, \u2248 ${ve(or(t,"fij"),1)} g) \xB7 llave en cola de milano ${t.ac.llaveAncho} \u2192 ${t.ac.colaFondo} \xD7 ${t.ac.llave} mm \xB7 ${o.tornillos} tornillos${o.largoTornillo?` \xD8${Gi.tornilloDiam} \xD7 ${o.largoTornillo} mm`:""}`]];if(ru){let c=i.desgloseBarra;l.push(["Coste de la barra (interno)",`pieza ${mt(c.pieza)} + retal ${mt(c.retal)} + corte ${mt(c.corte)} + fijo por barra ${mt(c.fijo)} = ${mt(c.pieza+c.retal+c.corte+c.fijo)} \xF7 ${ve(Ve.precios.divisor,2)}${(Ve.fundas||{}).multiplicador&&Ve.fundas.multiplicador!==1?` \xD7 ${ve(Ve.fundas.multiplicador,2)}`:""} = ${mt(i.precioBarra)}`])}ru&&l.push(["Desglose de coste (interno)",'<table class="t">'+i.lineas.map(c=>`<tr><td>${Qe(c.concepto)}</td><td class="r">${ve(c.cant,c.ud==="barra"||c.ud==="ud"||c.ud==="corte"?0:3)} ${c.ud}</td><td class="r">${mt(c.precio)}</td><td class="r">${mt(c.importe)}</td></tr>`).join("")+`<tr><th colspan="3">Coste</th><td class="r">${mt(i.coste)}</td></tr></table>`]),K("datos").innerHTML=l.map(([c,d])=>`<tr><th>${c}</th><td>${d}</td></tr>`).join("")}function Ep(n){let e=Hi(n.perfil),t=Xn(Ve,n.material);return`${e&&e.origen==="dxf"?'<span class="badge">Perfil DXF</span> ':""}${Qe(e?e.nombre:n.perfil)} \xB7 P ${ve(n.P,1)} \xB7 e ${ve(n.e,1)} mm<br>
    <small>${n.barras} barras de ${ve((Ve.barra||2e3)/1e3,0)} m${n.escuadras?` \xB7 ${n.escuadras} escuadras`:""} \xB7 ${Number.isFinite(n.fijaciones)?n.fijaciones:gr(n.barras,Ve)} fijaciones \xB7 ${Qe(t.nombre)}</small>`}function $n(){if(K("nLineas").textContent=ft.length?`${ft.length} l\xEDnea${ft.length>1?"s":""}`:"",["btnTermTodas","btnDxfTodas","btnAislanthermTodas","btnImprimir","btnExportar","btnVaciar"].forEach(i=>{K(i).disabled=!ft.length}),!ft.length){K("lineas").innerHTML='<p class="note">Todav\xEDa no hay l\xEDneas. Configura la funda y el n\xFAmero de barras y pulsa \xABA\xF1adir al presupuesto\xBB. A\xF1ade una l\xEDnea por cada secci\xF3n distinta.</p>';return}let n=[],e='<div class="tabla-scroll"><table class="t lineas"><tr><th>#</th><th>Referencia</th><th>Configuraci\xF3n</th><th>T\xE9rmica</th><th class="r">Barras</th><th class="r">\u20AC/barra</th><th class="r">Importe</th><th></th></tr>';ft.forEach((i,s)=>{let{pre:r,err:a}=$i(i.cfg);r&&!a.length&&n.push(r.base);let o=i.termico&&i.termico.clave===Hn(i.cfg)?i.termico:ba(i.cfg),l=o?`<span class="${o.con.cumpleFRsi?"":"ko"}">\u03A8 ${yt(o.con.psi,3)} (\u2212${yt(hu(o)*100,0)} %)<br>f<sub>Rsi</sub> ${yt(o.con.fRsi,3)}</span>`:`<button class="btn btn-out btn-xs" data-acc="term" data-i="${s}" type="button"${a.length?" disabled":""}>Calcular</button>`;e+=`<tr class="${En===s?"editando":""}"><td>${s+1}</td><td>${Qe(i.cfg.referencia)||"\u2014"}</td><td>${Ep(i.cfg)}${a.length?`<div class="ko">${Qe(a.join(" \xB7 "))}</div>`:""}</td>
      <td class="term">${l}</td><td class="r">${i.cfg.barras}</td><td class="r">${r?mt(r.precioBarra):"\u2014"}</td><td class="r"><b>${r?mt(r.base):"\u2014"}</b></td>
      <td class="acc"><button class="btn btn-out btn-xs" data-acc="editar" data-i="${s}" type="button">Editar</button><button class="btn btn-out btn-xs" data-acc="dup" data-i="${s}" type="button">Duplicar</button>${r?`<button class="btn btn-out btn-xs" data-acc="dxf" data-i="${s}" type="button">DXF</button>`:""}${o?`<button class="btn btn-out btn-xs" data-acc="informe" data-i="${s}" type="button">Informe</button>`:""}<button class="btn btn-out btn-xs" data-acc="borrar" data-i="${s}" type="button" aria-label="Eliminar l\xEDnea ${s+1}">\u2715</button></td></tr>`});let t=lc(n,Ve,ya());e+=`<tr class="subt"><td colspan="6">Preparaci\xF3n de pedido</td><td class="r">${mt(t.preparacion)}</td><td></td></tr>
        <tr class="subt"><td colspan="6">${Qe(Kl[ya()])}</td><td class="r">${mt(t.portes)}</td><td></td></tr>
        <tr class="subt"><td colspan="6">Base imponible</td><td class="r">${mt(t.base)}</td><td></td></tr>
        <tr class="subt"><td colspan="6">IVA ${ve(Ve.iva*100)} %</td><td class="r">${mt(t.iva)}</td><td></td></tr>
        <tr class="total"><td colspan="6">TOTAL</td><td class="r">${mt(t.total)}</td><td></td></tr></table></div>`,K("lineas").innerHTML=e}function eM(){if(!et)return;let n=ba(et.cfg),e={cfg:{...et.cfg},termico:n?{...n,clave:Hn(et.cfg)}:null};En!==null?(ft[En]={...ft[En],...e},It(`L\xEDnea ${En+1} actualizada`),cr()):(ft.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),...e}),It(`L\xEDnea ${ft.length} a\xF1adida al presupuesto`),K("referencia").value=""),ds(),cu(),$n(),nn()}function tM(n){En=n,it={...fs(),...ft[n].cfg},Ma(),K("modoEdicion").hidden=!1,K("modoEdicion").innerHTML=`Editando la <b>l\xEDnea ${n+1}</b>${ft[n].cfg.referencia?" \xB7 "+Qe(ft[n].cfg.referencia):""}`,K("btnAnadir").textContent=`Guardar cambios en la l\xEDnea ${n+1}`,K("btnCancelar").hidden=!1,nn({reencuadrar:!0}),$n(),window.scrollTo({top:0,behavior:"smooth"})}function cr(){En=null,K("modoEdicion").hidden=!0,K("btnAnadir").textContent="A\xF1adir al presupuesto",K("btnCancelar").hidden=!0,$n()}K("lineas").addEventListener("click",async n=>{let e=n.target.closest("button[data-acc]");if(!e)return;let t=Number(e.dataset.i),i=ft[t];if(e.dataset.acc==="editar")tM(t);else if(e.dataset.acc==="dup")ft.splice(t+1,0,{...JSON.parse(JSON.stringify(i)),id:Date.now().toString(36)}),ds(),$n(),It(`L\xEDnea ${t+1} duplicada`);else if(e.dataset.acc==="borrar"){if(!confirm(`\xBFEliminar la l\xEDnea ${t+1}${i.cfg.referencia?" ("+i.cfg.referencia+")":""}?`))return;ft.splice(t,1),En===t?cr():En!==null&&En>t&&En--,ds(),$n()}else if(e.dataset.acc==="dxf")du([{cfg:i.cfg,titulo:`L\xEDnea ${t+1}`}]);else if(e.dataset.acc==="term"){e.disabled=!0,e.textContent="\u2026";try{await lr(i.cfg)}catch(s){It("Error: "+s.message)}$n(),ar()}else e.dataset.acc==="informe"&&Lp(i.cfg,`L\xEDnea ${t+1}`)});async function nM(){let n=K("btnTermTodas");n.disabled=!0;try{for(let e=0;e<ft.length;e++)if(!(ba(ft[e].cfg)||$i(ft[e].cfg).err.length)){n.textContent=`Calculando ${e+1}/${ft.length}\u2026`;try{await lr(ft[e].cfg)}catch(t){It(`L\xEDnea ${e+1}: ${t.message}`)}}}finally{n.textContent="Calcular t\xE9rmica de todas",n.disabled=!1,$n(),ar()}}function Sa(n,e,t){let i=document.createElement("a");i.href=URL.createObjectURL(new Blob([e],{type:t})),i.download=n,document.body.appendChild(i),i.click(),setTimeout(()=>{URL.revokeObjectURL(i.href),i.remove()},1e3)}var Tp=n=>(n||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^\w-]+/g,"_").slice(0,30),Ap=(n,e)=>`funda_${Tp(e.perfil.nombre.split(" ")[0])}_P${Math.round(n.P)}_e${Math.round(n.e)}`;function du(n){let e=n.map(({cfg:i,titulo:s})=>{let r=$i(i);if(!r.sec)return null;let a=Xn(Ve,i.material);return{sec:r.sec,llave:mr(r.sec),lineas:[`AISLANTECH - Funda de EPS para premarco - SECCI\xD3N${s?" - "+s:""}`,`Perfil ${r.perfil.nombre} (${ve(r.po.D,1)} x ${ve(r.po.H,1)}) \xB7 P ${ve(i.P,1)} \xB7 e ${ve(i.e,1)} \xB7 holgura ${ve(i.holgura,1)} mm \xB7 ${a.nombre}`,`${i.barras} barras de ${(Ve.barra||2e3)/1e3} m${i.referencia?" \xB7 Ref.: "+i.referencia:""} \xB7 Unidades: mm \xB7 ${lu()}`],g:r}}).filter(Boolean);if(!e.length)return;let t=e.length===1?`${Ap(n[0].cfg,e[0].g)}${n[0].cfg.referencia?"_"+Tp(n[0].cfg.referencia):""}.dxf`:`presupuesto_funda_premarco_${e.length}_lineas.dxf`;Sa(t,Yh(Zh(e)),"application/dxf"),It(`DXF descargado: ${t}`)}function wp(n){if(!et)return;let e=n==="esc"?tr(et.sec,et.sec.ac):nr(et.sec,et.sec.ac),t=`${n==="esc"?"escuadra":"fijacion"}_${Ap(et.cfg,et)}.stl`;Sa(t,Wf(e,`AISLANTECH ${t}`),"model/stl"),It(`STL descargado: ${t} (mm, orientaci\xF3n de impresi\xF3n)`)}function Rp(n){let e=[];for(let{cfg:i,titulo:s}of n){if($i(i).err.length)continue;let r=Hi(i.perfil),a=`${s?s+" \xB7 ":""}${i.referencia?i.referencia+" \xB7 ":""}${r.nombre.split(" ")[0]} P${i.P} e${i.e}`;for(let o of[!0,!1])e.push({nombre:`${a} \xB7 ${o?"con":"sin"} funda`,modelo:Mp(i,o),ti:Pt.ti,te:Pt.te})}let t=lp(e);return t.workspaces.forEach((i,s)=>{let r=e[s].modelo;Object.assign(i.settings,{res:Pt.resolucion,meshCheck:!1,psi:[{U:+ir(r.muro).toFixed(4),l_mm:r.lRef}]})}),t}function Cp(n){let e=JSON.stringify(Rp(n));try{localStorage.setItem(Hv,e)}catch{Sa("Aislantherm_v2_funda_premarco.json",e,"application/json"),It("No se pudo pasar directamente: abre el .json descargado en Aislantherm v2");return}window.open($v,"_blank")}function Pp(n,e){K("impresion").className="impresion "+e,K("impresion").innerHTML=n,setTimeout(()=>window.print(),60)}var Ip=n=>`<div class="f-cab"><span class="logo">AISLAN<b>TECH</b></span><div><b>${n}</b><br>${lu()}</div></div>`;async function Lp(n,e=""){It("Preparando el informe t\xE9rmico\u2026");let t;try{t=await lr(n)}catch(c){It("Error en el c\xE1lculo: "+c.message);return}let i=$i(n),s={con:t.con.resumen,sin:t.sin.resumen},r=Tn(),a=Xn(Ve,n.material),o=c=>{let d=document.createElement("canvas");return d.width=1e3,d.height=860,Wl(d,c.r,c.modelo,Pt),d.toDataURL("image/png")},l=Object.values(t.con.modelo.materiales);Pp(`${Ip("Informe t\xE9rmico \xB7 funda de EPS para premarco")}
  <h3>${Qe(e)}${n.referencia?" \xB7 "+Qe(n.referencia):""}</h3>
  <p>Perfil ${Qe(i.perfil.nombre)} (${ve(i.po.D,1)} \xD7 ${ve(i.po.H,1)} mm${i.perfil.origen==="dxf"?", DXF del cliente: <b>pendiente de revisi\xF3n t\xE9cnica</b>":""}) con funda de ${Qe(a.nombre)} de profundidad ${ve(n.P,1)} mm, grosor en obra ${ve(n.e,1)} mm y recubrimiento exterior ${ve(i.sec.ext,1)} mm.</p>
  <div class="kpis imp">${Sp(s)}</div>
  <div class="f-g"><div><b>Con funda</b><img src="${o(t.con)}" alt="Campo de temperaturas con funda"></div><div><b>Sin funda</b><img src="${o(t.sin)}" alt="Campo de temperaturas sin funda"></div></div>
  <table class="t comparativa"><tr><th></th><th class="r">L<sup>2D</sup> W/(m\xB7K)</th><th class="r">\u03A8 W/(m\xB7K)</th><th class="r">f<sub>Rsi</sub></th><th class="r">\u03B8<sub>si,min</sub> \xB0C</th></tr>
    <tr><th>Sin funda</th><td class="r">${yt(s.sin.L2D,4)}</td><td class="r">${yt(s.sin.psi,4)}</td><td class="r">${yt(s.sin.fRsi,3)}</td><td class="r">${yt(s.sin.tsiMin,1)}</td></tr>
    <tr><th>Con funda</th><td class="r">${yt(s.con.L2D,4)}</td><td class="r">${yt(s.con.psi,4)}</td><td class="r">${yt(s.con.fRsi,3)}</td><td class="r">${yt(s.con.tsiMin,1)}</td></tr></table>
  <h3>Materiales</h3>
  <table class="t">${[...l,...Object.values(t.sin.modelo.materiales).filter(c=>!l.some(d=>d.nombre===c.nombre))].map(c=>`<tr><th>${Qe(c.nombre)}</th><td>${c.kind==="solid"?"\u03BB = "+ve(c.k,3)+" W/(m\xB7K)":"\u03BBeq seg\xFAn ISO 10077-2 (calculada por el n\xFAcleo)"}</td></tr>`).join("")}</table>
  <h3>Condiciones y m\xE9todo</h3>
  <table class="t">
    <tr><th>Temperaturas</th><td>\u03B8i = ${Pt.ti} \xB0C \xB7 \u03B8e = ${Pt.te} \xB0C</td></tr>
    <tr><th>Encuentro modelado</th><td>Premarco + funda + ${Qe(r.nombre)}: muro homog\xE9neo de ${r.espesor} mm, \u03BB ${ve(r.lambda,2)} (U = ${yt(ir(r),3)} W/(m\xB2K)), premarco ${mp(r)}, placa de yeso ${Ql(r)} (\u03BB 0,25), franja de ${iu} mm desde la cara de obra del premarco con corte adiab\xE1tico. La carpinter\xEDa no se modela: su plano de apoyo es adiab\xE1tico.</td></tr>
    <tr><th>\u03A8</th><td>\u03A8 = L<sup>2D</sup> \u2212 U<sub>muro</sub> \xB7 l, con l = ${ve(t.con.modelo.lRef,1)} mm (de la cara de la carpinter\xEDa al corte del muro). Valor <b>comparativo</b> con la ventana adiab\xE1tica; no sustituye al \u03A8 de instalaci\xF3n de ISO 10211 / ISO 10077-2 con la carpinter\xEDa real.</td></tr>
    <tr><th>f<sub>Rsi</sub> (ISO 13788)</th><td>Rsi = 0,25 m\xB2K/W en todas las caras interiores \xB7 criterio f<sub>Rsi</sub> \u2265 ${ve(Pt.fRsiMin,2)}. Flujo con Rsi 0,13 / Rse 0,04.</td></tr>
    <tr><th>C\xE1lculo</th><td>Diferencias finitas 2D, gradiente conjugado \xB7 resoluci\xF3n ${Pt.resolucion} \xB7 convergencia ${s.con.convergido&&s.sin.convergido?"OK":"NO"} \xB7 estudio de malla con el COR-1710 (res 400\u20131200): L<sup>2D</sup> \xB11 %.</td></tr>
    <tr><th>Software</th><td>N\xFAcleo Aislantherm ${Qe(ma)} (el mismo de Aislantherm v2 y del presupuestador del caj\xF3n t\xFAnel).</td></tr>
  </table>
  <p class="note"><b>Alcance.</b> Comparaci\xF3n con y sin funda en un muro de referencia. Para el \u03A8 real de la obra hay que modelar el muro, el aislamiento y la carpinter\xEDa reales (bot\xF3n \xABAbrir en Aislantherm v2\xBB).</p>`,"informe")}function iM(){let n=[],e="";ft.forEach((i,s)=>{let r=$i(i.cfg);if(!r.pre)return;n.push(r.pre.base);let a=ba(i.cfg)||(i.termico&&i.termico.clave===Hn(i.cfg)?i.termico:null),o=r.pre.medidas;e+=`<tr><td>${s+1}</td><td class="mini">${pa(r.sec,{mini:!0})}</td><td><b>${Qe(i.cfg.referencia)||"\u2014"}</b><br>${Ep(i.cfg)}<br><small>${o.barras} barras \xB7 ${o.escuadras} escuadras \xB7 ${o.fijaciones} fijaciones</small></td>
      <td>${a?`\u03A8 ${yt(a.con.psi,3)}<br>fRsi ${yt(a.con.fRsi,3)}`:"\u2014"}</td><td class="r">${i.cfg.barras}</td><td class="r">${mt(r.pre.precioBarra)}</td><td class="r">${mt(r.pre.base)}</td></tr>`});let t=lc(n,Ve,ya());Pp(`${Ip("Presupuesto \xB7 funda de EPS para premarco")}
    <table class="t lineas"><tr><th>#</th><th>Secci\xF3n</th><th>Configuraci\xF3n</th><th>T\xE9rmica</th><th class="r">Barras</th><th class="r">\u20AC/barra</th><th class="r">Importe</th></tr>${e}
    <tr class="subt"><td colspan="6">Preparaci\xF3n de pedido</td><td class="r">${mt(t.preparacion)}</td></tr><tr class="subt"><td colspan="6">${Qe(Kl[ya()])}</td><td class="r">${mt(t.portes)}</td></tr>
    <tr class="subt"><td colspan="6">Base imponible</td><td class="r">${mt(t.base)}</td></tr><tr class="subt"><td colspan="6">IVA ${ve(Ve.iva*100)} %</td><td class="r">${mt(t.iva)}</td></tr>
    <tr class="total"><td colspan="6">TOTAL</td><td class="r">${mt(t.total)}</td></tr></table>
    <p class="note">${Ve.ejemplo?"<b>TARIFA DE EJEMPLO, sin validez comercial.</b> ":""}Precio orientativo sujeto a revisi\xF3n t\xE9cnica. Barras de funda de ${Ve.barra||2e3} mm sin cortar (el corte a inglete en obra no est\xE1 incluido), con los mismos criterios de precio que el EPS grafitado a medida; escuadras, fijaciones y tornillos seg\xFAn la cantidad de cada l\xEDnea. \u03A8 y fRsi: comparaci\xF3n con un muro de referencia (${Qe(Tn().nombre)}), c\xE1lculo Aislantherm v2.</p>`,"presupuesto")}function sM(){let n={};for(let e of ft)Sn[e.cfg.perfil]&&(n[e.cfg.perfil]=Sn[e.cfg.perfil]);Sa(`presupuesto_funda_premarco_${new Date().toISOString().slice(0,10)}.json`,JSON.stringify({formato:"aislantech-presupuesto-premarco",version:1,fecha:new Date().toISOString(),muro:Tt,perfiles:n,lineas:ft},null,1),"application/json")}function rM(n){let e=new FileReader;e.onload=()=>{try{let t=JSON.parse(e.result);if(t.formato!=="aislantech-presupuesto-premarco"||!Array.isArray(t.lineas))throw new Error("no es un presupuesto de funda de premarco");let i=t.lineas.filter(s=>s&&s.cfg).map(s=>({id:s.id||Date.now().toString(36),cfg:{...fs(),...s.cfg},termico:s.termico||null}));if(ft.length&&!confirm(`\xBFSustituir las ${ft.length} l\xEDneas actuales por las ${i.length} del archivo?`))return;Object.assign(Sn,t.perfiles||{}),cu(),t.muro&&(Tt={...Tt,...t.muro},ei.escribir(ou,Tt)),ft=i,cr(),ds(),Ma(),nn(),It(`${i.length} l\xEDneas cargadas`)}catch(t){It("Archivo no v\xE1lido: "+t.message)}},e.readAsText(n)}function aM(n){let e=new FileReader;e.onload=()=>{try{let t=Au(String(e.result),n.name),i=fr(t,{ladoInt:"L",ladoCarp:"B",unidades:"auto"});Sn[t.id]=t,cu(),xp(),K("perfil").value=t.id,_p(),nn({reencuadrar:!0}),It(`Perfil cargado: ${t.loops.length} contorno(s), ${ve(i.D,1)} \xD7 ${ve(i.H,1)} mm. Comprueba la cara interior (rojo) y la de la carpinter\xEDa (azul).`)}catch(t){It("No se pudo leer el DXF: "+t.message)}},e.readAsText(n)}function It(n){let e=K("toast");e.textContent=n,e.classList.add("on"),clearTimeout(It._t),It._t=setTimeout(()=>e.classList.remove("on"),3600)}var Xl=n=>Math.round(n*2)/2,xa=n=>Math.round(n*10)/10;K("seccion").addEventListener("pointerdown",n=>{let e=n.target.closest("[data-drag]");if(!e||!us)return;let t=e.ownerSVGElement||e.closest("svg"),i=t.getScreenCTM();if(!i)return;let s=us.sec.ranura;rr={tipo:e.dataset.drag,x0:n.clientX,y0:n.clientY,mm:1/i.a,off0:Number(Tt.retranqueo)||0,sep0:Number(Tt.pylSeparacion)||0,borde0:Number(Tt.pylBorde)||0,P0:it.P,e0:it.e,c0:s?s.centro:0,cara:s?s.cara:null,D:us.po.D,H:us.po.H,wr:s?s.ancho:0},document.body.classList.add("arrastrando"),n.preventDefault()});window.addEventListener("pointermove",n=>{if(!rr)return;let e=rr,t=(n.clientX-e.x0)*e.mm,i=-(n.clientY-e.y0)*e.mm;if(e.tipo==="premarco")K("retranqueo").value=Math.min(200,Math.max(-60,xa(e.off0+t)));else if(e.tipo==="muro")K("retranqueo").value=Math.min(200,Math.max(-60,xa(e.off0-t)));else if(e.tipo==="pyl")K("pylSeparacion").value=Math.min(150,Math.max(0,xa(e.sep0-t))),K("pylBorde").value=Math.min(150,Math.max(-(e.H+it.e+100),xa(e.borde0+i)));else if(e.tipo==="P"){let s=Xl(e.P0+t),r=s-e.D;r<Ln.recExt&&(s=r<Ln.recExt/2?Math.ceil(e.D*10)/10:Xl(e.D+Ln.recExt+.25)),K("P").value=Math.min(Ln.Pmax,s)}else if(e.tipo==="e")K("e").value=Math.min(Ln.e[1],Math.max(Ln.e[0],Xl(e.e0+i)));else if(e.tipo==="ranura"){let s=e.cara==="exterior"?e.H+it.e:it.P,r=Xl(e.c0+(e.cara==="exterior"?i:t));K("posRanura").value=Math.min(s-e.wr/2-1,Math.max(e.wr/2+1,r))}su||(su=!0,requestAnimationFrame(()=>{su=!1,nn()}))});var ql=.5;function oM(n,e,t){let i=r=>Number(K(r).value)||0,s=(r,a,o,l)=>{K(r).value=xa(Math.min(l,Math.max(o,a)))};if(n==="premarco")e&&s("retranqueo",i("retranqueo")+ql*e,-60,200),t&&s("e",i("e")-ql*t,Ln.e[0],Ln.e[1]);else{if(!(Number(K("pylCapas").value)>0))return;e&&s("pylSeparacion",i("pylSeparacion")-ql*e,0,150),t&&s("pylBorde",i("pylBorde")+ql*t,-400,150)}nn()}var _a=null,Dp=()=>{clearTimeout(_a),clearInterval(_a),_a=null};K("mover").addEventListener("pointerdown",n=>{let e=n.target.closest("[data-mov]");if(!e)return;n.preventDefault();let t=()=>oM(e.dataset.mov,Number(e.dataset.dx),Number(e.dataset.dy));t(),Dp(),_a=setTimeout(()=>{_a=setInterval(t,70)},400)});for(let n of["pointerup","pointerleave","pointercancel"])K("mover").addEventListener(n,Dp);window.addEventListener("pointerup",()=>{rr&&(rr=null,document.body.classList.remove("arrastrando"),nn())});K("form").addEventListener("input",n=>{["perfil","fichDxf"].includes(n.target.id)||nn()});K("form").addEventListener("change",n=>{n.target.id!=="fichDxf"&&(n.target.id==="perfil"&&_p(),["ladoInt","ladoCarp","unidades"].includes(n.target.id)&&yp(!1),nn())});K("form").addEventListener("submit",n=>n.preventDefault());K("fichDxf").addEventListener("change",n=>{n.target.files[0]&&aM(n.target.files[0]),n.target.value=""});K("btnAnadir").addEventListener("click",eM);K("btnCancelar").addEventListener("click",()=>{cr(),it=fs(),Ma(),nn({reencuadrar:!0})});K("btnDxf").addEventListener("click",()=>et&&du([{cfg:et.cfg}]));K("btnStlEsc").addEventListener("click",()=>wp("esc"));K("btnStlFij").addEventListener("click",()=>wp("fij"));K("btnTermico").addEventListener("click",Kv);document.querySelectorAll('input[name="campoVer"]').forEach(n=>n.addEventListener("change",ar));K("btnInforme").addEventListener("click",()=>et&&Lp(et.cfg,En!==null?`L\xEDnea ${En+1}`:"Configuraci\xF3n en edici\xF3n"));K("btnAislantherm").addEventListener("click",()=>et&&Cp([{cfg:et.cfg}]));K("btnCO2").addEventListener("click",()=>et&&Eu(Np(et,et.cfg),"../Calculadora%20de%20CO2.html"));K("btnProyecto").addEventListener("click",()=>et&&Sa("Aislantherm_v2_funda_premarco.json",JSON.stringify(Rp([{cfg:et.cfg}])),"application/json"));K("btnTermTodas").addEventListener("click",nM);K("btnDxfTodas").addEventListener("click",()=>du(ft.map((n,e)=>({cfg:n.cfg,titulo:`L\xEDnea ${e+1}`}))));K("btnAislanthermTodas").addEventListener("click",()=>Cp(ft.map((n,e)=>({cfg:n.cfg,titulo:`L\xEDnea ${e+1}`}))));K("btnImprimir").addEventListener("click",iM);K("btnExportar").addEventListener("click",sM);K("fichImportar").addEventListener("change",n=>{n.target.files[0]&&rM(n.target.files[0]),n.target.value=""});K("btnVaciar").addEventListener("click",()=>{confirm("\xBFVaciar el presupuesto? Se eliminan todas las l\xEDneas.")&&(ft=[],cr(),ds(),$n())});for(let n of["vista3d","verAcc","verMuro","transp"])K(n).addEventListener("change",()=>uu(n==="vista3d"));K("btnEncuadrar").addEventListener("click",()=>bn.encuadrar());K("btnReiniciar").addEventListener("click",()=>{cr(),it=fs(),Tt={...Ve.muroPorDefecto||{}},Ma(),nn({reencuadrar:!0})});K("btnEnlace").addEventListener("click",async()=>{Sn[it.perfil]&&It("Ojo: el enlace no lleva el DXF subido; quien lo abra ver\xE1 el perfil de cat\xE1logo. Env\xEDa el presupuesto (.json).");try{await navigator.clipboard.writeText(location.href),Sn[it.perfil]||It("Enlace copiado: abre esta misma configuraci\xF3n")}catch{It("No se pudo copiar; copia la direcci\xF3n de la barra del navegador")}});var va=String(Ve.servidorPrecios||"").replace(/\/api\/precios\/?$/,""),lM="<style>.cota line{stroke:#1976d2;stroke-width:.6}.cota text,.t-diam{font:600 9px Arial,sans-serif;fill:#1976d2}.t-lado{font:800 10px Arial,sans-serif}.t-lado.int{fill:#d32f2f}.t-lado.ext{fill:#1976d2}</style>",Zl=n=>new Promise((e,t)=>n.toBlob(i=>i?e(i):t(new Error("imagen vac\xEDa")),"image/png"));function cM(n,e=1400){let t=(n.match(/viewBox="([^"]+)"/)||[])[1],[,,i,s]=t?t.split(/\s+/).map(Number):[0,0,4,3],r=Math.round(e*s/i),a=n.replace(/<svg /,`<svg width="${e}" height="${r}" `).replace(/(<svg[^>]*>)/,`$1${lM}`);return new Promise((o,l)=>{let c=new Image;c.onload=()=>{let d=document.createElement("canvas");d.width=e,d.height=r;let f=d.getContext("2d");f.fillStyle="#fff",f.fillRect(0,0,e,r),f.drawImage(c,0,0,e,r),Zl(d).then(o,l)},c.onerror=()=>l(new Error("no se pudo convertir la secci\xF3n a imagen")),c.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(a)})}var fu=n=>`FP-${String(n.perfil||"perfil").replace(/^dxf[-_]?/i,"").replace(/[^A-Za-z0-9]+/g,"").toUpperCase().slice(0,12)}-${Math.round(n.P)}-${Math.round(n.e)}`;function hM(){et&&(K("ventaRef").placeholder=fu(et.cfg),K("ventaNombre").placeholder=`Funda para premarco ${et.perfil.nombre.split(" \xB7 ")[0]} \xB7 P ${ve(et.cfg.P,1)} \xB7 e ${ve(et.cfg.e,1)} mm`)}function Np(n,e){let t=n.sec,i=Xn(Ve,e.material),s=(Ve.accesorios||{}).separacion||500;return{ref:K("ventaRef").value.trim()||fu(e),nombre:`funda P ${ve(e.P,1)} \xB7 e ${ve(e.e,1)} mm`,perfil:n.perfil.nombre.split(" \xB7 ")[0],metal:Vi.aluminio===vi(e)?"aluminio":"acero",aceroKgM:(n.po.areaAcero||0)*vi(e).densidad/1e6,epsKgM:t.area*(i.densidad||30)/1e6,escuadraG:or(t,"esc"),fijacionG:or(t,"fij"),fijacionesPorM:1e3/s}}async function uM(n,e,t){let i=e.sec,s=Xn(Ve,n.material),r=Tn(),a=oc(i,n,Ve,{perfilCatalogo:e.perfil.origen==="catalogo",cm3:Yl(i)}),o=1/0,l=-1/0,c=1/0,d=-1/0;for(let x of i.funda)for(let[g,M]of x[0])o=Math.min(o,g),l=Math.max(l,g),c=Math.min(c,M),d=Math.max(d,M);let f={con:t.con.resumen,sin:t.sin.resumen},p=hu(f),m=Ve.barra||2e3,_=Math.ceil(m/((Ve.accesorios||{}).separacion||500)),b=[["Premarco",`${/×/.test(e.perfil.nombre)?e.perfil.nombre:`${e.perfil.nombre} (${ve(e.po.D,1)} \xD7 ${ve(e.po.H,1)} mm)`} \xB7 ${vi(n).nombre.toLowerCase()}`],["Profundidad de la funda (P)",`${ve(n.P,1)} mm`],["Grosor en la cara de obra (e)",`${ve(n.e,1)} mm`],["Secci\xF3n envolvente",`${ve(l-o,1)} \xD7 ${ve(d-c,1)} mm`],["Secci\xF3n de EPS",`${ve(i.area,0)} mm\xB2`],["Material",`${s.nombre} \xB7 \u03BB ${ve(s.lambda,3)} W/(m\xB7K)`],["Barra",`${ve(m,0)} mm \xB7 ${ve(i.area*m/1e6*(s.densidad||30),0)} g aprox.`],...i.ranura?[["Encaje",`ranura en cola de milano en la cara ${i.ranura.cara==="exterior"?"exterior":"de obra"}, para escuadras y fijaciones impresas en 3D`]]:[],["Fijaciones recomendadas",`${_} por barra (una cada ${(Ve.accesorios||{}).separacion||500} mm) \xB7 escuadras: una por esquina`],["\u03A8 con funda",`${yt(f.con.psi,3)} W/(m\xB7K)`],["\u03A8 sin funda",`${yt(f.sin.psi,3)} W/(m\xB7K)`],...p!==null?[["Reducci\xF3n del puente t\xE9rmico",`${yt(p*100,0)} %`]]:[],["fRsi con funda",`${yt(f.con.fRsi,3)}${f.con.cumpleFRsi?" (cumple \u2265 "+yt(f.con.fRsiMin,2)+")":""} \xB7 sin funda ${yt(f.sin.fRsi,3)}`],["C\xE1lculo t\xE9rmico",`Aislantherm v2 (2D), ${Pt.ti} / ${Pt.te} \xB0C, muro de referencia de ${r.espesor} mm (\u03BB ${ve(r.lambda,2)})${r.pylCapas?`, placa ${Ql(r)}`:""}. Valores comparativos.`]];return{ref:K("ventaRef").value.trim()||fu(n),nombre:K("ventaNombre").value.trim()||K("ventaNombre").placeholder,descripcion:K("ventaDesc").value.trim(),perfil:e.perfil.nombre,material:s.nombre,materialPremarco:vi(n)===Vi.aluminio?"aluminio":"acero",medidas:{volPieza:a.medidas.volPieza,volRetal:a.medidas.volRetal,corte:a.medidas.corte,areaSeccion:i.area,ancho:l-o,alto:d-c},accesorios:{escuadraCm3:Yl(i).escuadra,fijacionCm3:Yl(i).fijacion},datos:b,fijacionesPorBarra:_,co2:Np(e,n),termico:{ti:Pt.ti,te:Pt.te,fRsiMin:f.con.fRsiMin,con:{psi:f.con.psi,fRsi:f.con.fRsi,tsiMin:f.con.tsiMin,L2D:f.con.L2D},sin:{psi:f.sin.psi,fRsi:f.sin.fRsi,tsiMin:f.sin.tsiMin,L2D:f.sin.L2D},reduccion:p,Umuro:f.con.Umuro,muro:`muro de ${r.espesor} mm (\u03BB ${ve(r.lambda,2)} W/(m\xB7K))${r.pylCapas?`, placa ${Ql(r)}`:""}`,metodo:`Aislantherm v2 \xB7 c\xE1lculo 2D por diferencias finitas \xB7 malla ${f.con.res||"\u2014"} \xB7 ${f.con.convergido?"convergido":"sin converger"}`}}}async function dM(){let n=K("ventaEstado");if(!et){n.innerHTML='<span class="ko">Corrige la l\xEDnea en edici\xF3n antes de ponerla a la venta.</span>';return}if(!va){n.innerHTML='<span class="ko">Falta servidorPrecios en config/tarifas.js.</span>';return}let e=K("ventaClave").value;if(!e){n.innerHTML='<span class="ko">Escribe la contrase\xF1a del panel de precios.</span>',K("ventaClave").focus();return}let t={...et.cfg},i=$i(t);K("btnVender").disabled=!0;try{n.textContent="Calculando con Aislantherm v2 (con y sin funda)\u2026";let s=await lr(t,p=>{n.textContent=bp(p)});n.textContent="Preparando im\xE1genes y datos\u2026";let r=await uM(t,i,s),a=[await cM(pa(i.sec,{accesorios:i.sec.ac,muro:Tn(),editable:!1,mejora:{sin:s.sin.resumen.psi,con:s.con.resumen.psi},eps:t.material==="eps_g"?"EPS grafitado":"EPS",metal:"Premarco de "+vi(t).nombre.split(" ")[0].toLowerCase()}))];bn.construir(i.sec,{...t,...up},{vista:"esquina",ac:i.sec.ac,muro:Tn(),verMuro:!1,transparente:!1,grafitado:t.material==="eps_g",accesorios:!0,reencuadrar:!0}),await new Promise(p=>requestAnimationFrame(p));try{bn.renderer.render(bn.scene,bn.camera),a.push(await Zl(bn.renderer.domElement))}catch{}try{let p=bn.camera.position.constructor;bn.encuadrar(new p(-.85,.95,.55)),bn.renderer.render(bn.scene,bn.camera),a.push(await Zl(bn.renderer.domElement))}catch{}uu(!0);let o=document.createElement("canvas");o.width=1e3,o.height=860,Wl(o,s.con.r,s.con.modelo,Pt),a.push(await Zl(o));let l=Zh([{sec:i.sec,llave:mr(i.sec),lineas:[`AISLANTECH - Funda de EPS para premarco - Ref. ${r.ref}`,`${r.nombre} \xB7 ${i.perfil.nombre} \xB7 P ${ve(t.P,1)} \xB7 e ${ve(t.e,1)} \xB7 holgura ${ve(t.holgura,1)} mm`,`Barra de ${(Ve.barra||2e3)/1e3} m \xB7 Unidades: mm \xB7 ${lu()}`]}]),c=new FormData;c.append("password",e),c.append("funda",JSON.stringify(r)),a.forEach((p,m)=>c.append("imagen",p,`${r.ref}_${m}.png`)),c.append("dxf",new Blob([Yh(l)],{type:"application/dxf"}),`${r.ref}.dxf`),n.textContent="Publicando\u2026";let d=await fetch(va+"/api/admin/fundas",{method:"POST",body:c}),f=await d.json().catch(()=>({}));if(!d.ok||!f.ok)throw new Error(f.error||`error del servidor (${d.status})`);n.innerHTML=`<span class="ok">\u2714 ${f.nueva?"Puesta a la venta":"Actualizada"}: ${Qe(f.funda.ref)} \xB7 ${mt(f.funda.precios.barra)} la barra de 2 m + IVA.</span> <a href="../fundas-premarco/#${encodeURIComponent(f.funda.ref)}" target="_blank" rel="noopener">Ver en la tienda</a>`,pu()}catch(s){n.innerHTML=`<span class="ko">No se ha publicado: ${Qe(s.message)}</span>`}finally{K("btnVender").disabled=!1}}async function pu(){if(va)try{let e=await(await fetch(va+"/api/fundas",{cache:"no-store"})).json();K("ventaLista").innerHTML=e.fundas.length?`<table class="t mt-s"><tr><th>Referencia</th><th>Nombre</th><th class="r">Barra 2 m</th><th></th></tr>${e.fundas.map(t=>`<tr><td>${Qe(t.ref)}</td><td>${Qe(t.nombre)}</td><td class="r">${mt(t.precios.barra)}</td><td class="r"><button class="btn btn-out btn-sm" type="button" data-retirar="${Qe(t.ref)}">Retirar</button></td></tr>`).join("")}</table>`:'<p class="note">No hay fundas a la venta.</p>'}catch{K("ventaLista").innerHTML='<p class="note">No se ha podido leer el cat\xE1logo de la tienda.</p>'}}K("btnVender").addEventListener("click",dM);K("ventaLista").addEventListener("click",async n=>{let e=n.target.closest("[data-retirar]");if(!e)return;let t=e.dataset.retirar,i=K("ventaClave").value;if(!i){K("ventaEstado").innerHTML='<span class="ko">Escribe la contrase\xF1a del panel para retirar una referencia.</span>';return}if(confirm(`\xBFRetirar ${t} de la tienda?`)){try{let s=await fetch(va+"/api/admin/fundas/retirar",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:i,ref:t})}),r=await s.json().catch(()=>({}));if(!s.ok)throw new Error(r.error||`error ${s.status}`);K("ventaEstado").innerHTML=`<span class="ok">\u2714 ${Qe(t)} retirada de la tienda.</span>`}catch(s){K("ventaEstado").innerHTML=`<span class="ko">No se ha retirado: ${Qe(s.message)}</span>`}pu()}});async function fM(){if(!Ve.servidorPrecios)return;let n=new AbortController,e=setTimeout(()=>n.abort(),4e3);try{let t=await fetch(Ve.servidorPrecios,{cache:"no-store",signal:n.signal});if(!t.ok)throw new Error("HTTP "+t.status);let i=await t.json();if(i.origen!=="panel")return;let s=r=>typeof r=="number"&&Number.isFinite(r)?r:void 0;for(let r of Object.keys(Ve.precios))s(i[r])!==void 0&&(Ve.precios[r]=i[r]);if(!(Ve.precios.divisor>0))throw new Error("divisor no v\xE1lido");Ve.ejemplo=!1,Ve.origenPrecios="Tarifa vigente"+(i.actualizado?` (actualizada el ${new Date(i.actualizado).toLocaleDateString("es-ES")}).`:".")}catch(t){console.warn("Precios del servidor no disponibles; se usa config/tarifas.js:",t.message)}finally{clearTimeout(e)}if(Ve.servidorPreciosFundas)try{let i=await(await fetch(Ve.servidorPreciosFundas,{cache:"no-store"})).json();Number.isFinite(i.fijoBarra)&&Number.isFinite(i.tornilloUd)&&(Ve.fundas={fijoBarra:i.fijoBarra,tornilloUd:i.tornilloUd,multiplicador:Number.isFinite(i.multiplicador)&&i.multiplicador>0?i.multiplicador:1})}catch(t){console.warn("Precios de fundas no disponibles; se usa config/tarifas.js:",t.message)}if(Ve.servidorPreciosImpresion)try{let i=await(await fetch(Ve.servidorPreciosImpresion,{cache:"no-store"})).json();i.porGramo>0&&i.densidad>0&&(Ve.impresion={porGramo:i.porGramo,densidad:i.densidad})}catch(t){console.warn("Precio por gramo no disponible; se usa config/tarifas.js:",t.message)}}ru&&document.body.classList.add("interno");var pM=(async()=>{await fM(),pu();{let e=ei.leer(au,{}).entrega;Kl[e]&&(K("entrega").value=e)}K("entrega").addEventListener("change",()=>{ds(),$n()}),(()=>{let e=Ve.precios;[["envio2m",e.portes2m],["envio1m",e.portes1m],["taller",0]].forEach(([t,i])=>{K("entrega").querySelector(`option[value="${t}"]`).textContent=`${Kl[t]} \u2013 ${mt(i)}`})})(),K("avisoTarifa").hidden=!Ve.ejemplo,K("origenPrecios").textContent=Ve.origenPrecios||"",Ma(),nn({reencuadrar:!0}),$n()})();window.PRESUPUESTADOR={estado:()=>et,lineas:()=>ft,actualizar:nn,termica:lr,cache:dn,listo:pM,tarifa:Ve,perfiles:()=>Sn};})();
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
