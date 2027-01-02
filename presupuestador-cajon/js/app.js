(()=>{var ng=Object.create;var zd=Object.defineProperty;var ig=Object.getOwnPropertyDescriptor;var sg=Object.getOwnPropertyNames;var rg=Object.getPrototypeOf,ag=Object.prototype.hasOwnProperty;var og=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var lg=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of sg(e))!ag.call(n,s)&&s!==t&&zd(n,s,{get:()=>e[s],enumerable:!(i=ig(e,s))||i.enumerable});return n};var cg=(n,e,t)=>(t=n!=null?ng(rg(n)):{},lg(e||!n||!n.__esModule?zd(t,"default",{value:n,enumerable:!0}):t,n));var Hd=og((ih,sh)=>{(function(n,e){typeof ih=="object"&&typeof sh<"u"?sh.exports=e():typeof define=="function"&&define.amd?define(e):(n=typeof globalThis<"u"?globalThis:n||self,n.polygonClipping=e())})(ih,(function(){"use strict";function n($,d){var u={label:0,sent:function(){if(T[0]&1)throw T[1];return T[1]},trys:[],ops:[]},S,P,T,F;return F={next:k(0),throw:k(1),return:k(2)},typeof Symbol=="function"&&(F[Symbol.iterator]=function(){return this}),F;function k(O){return function(ee){return z([O,ee])}}function z(O){if(S)throw new TypeError("Generator is already executing.");for(;u;)try{if(S=1,P&&(T=O[0]&2?P.return:O[0]?P.throw||((T=P.return)&&T.call(P),0):P.next)&&!(T=T.call(P,O[1])).done)return T;switch(P=0,T&&(O=[O[0]&2,T.value]),O[0]){case 0:case 1:T=O;break;case 4:return u.label++,{value:O[1],done:!1};case 5:u.label++,P=O[1],O=[0];continue;case 7:O=u.ops.pop(),u.trys.pop();continue;default:if(T=u.trys,!(T=T.length>0&&T[T.length-1])&&(O[0]===6||O[0]===2)){u=0;continue}if(O[0]===3&&(!T||O[1]>T[0]&&O[1]<T[3])){u.label=O[1];break}if(O[0]===6&&u.label<T[1]){u.label=T[1],T=O;break}if(T&&u.label<T[2]){u.label=T[2],u.ops.push(O);break}T[2]&&u.ops.pop(),u.trys.pop();continue}O=d.call($,u)}catch(ee){O=[6,ee],P=0}finally{S=T=0}if(O[0]&5)throw O[1];return{value:O[0]?O[1]:void 0,done:!0}}}var e=(function(){function $(d,u){this.next=null,this.key=d,this.data=u,this.left=null,this.right=null}return $})();function t($,d){return $>d?1:$<d?-1:0}function i($,d,u){for(var S=new e(null,null),P=S,T=S;;){var F=u($,d.key);if(F<0){if(d.left===null)break;if(u($,d.left.key)<0){var k=d.left;if(d.left=k.right,k.right=d,d=k,d.left===null)break}T.left=d,T=d,d=d.left}else if(F>0){if(d.right===null)break;if(u($,d.right.key)>0){var k=d.right;if(d.right=k.left,k.left=d,d=k,d.right===null)break}P.right=d,P=d,d=d.right}else break}return P.right=d.left,T.left=d.right,d.left=S.right,d.right=S.left,d}function s($,d,u,S){var P=new e($,d);if(u===null)return P.left=P.right=null,P;u=i($,u,S);var T=S($,u.key);return T<0?(P.left=u.left,P.right=u,u.left=null):T>=0&&(P.right=u.right,P.left=u,u.right=null),P}function r($,d,u){var S=null,P=null;if(d){d=i($,d,u);var T=u(d.key,$);T===0?(S=d.left,P=d.right):T<0?(P=d.right,d.right=null,S=d):(S=d.left,d.left=null,P=d)}return{left:S,right:P}}function a($,d,u){return d===null?$:($===null||(d=i($.key,d,u),d.left=$),d)}function o($,d,u,S,P){if($){S(""+d+(u?"\u2514\u2500\u2500 ":"\u251C\u2500\u2500 ")+P($)+`
`);var T=d+(u?"    ":"\u2502   ");$.left&&o($.left,T,!1,S,P),$.right&&o($.right,T,!0,S,P)}}var l=(function(){function $(d){d===void 0&&(d=t),this._root=null,this._size=0,this._comparator=d}return $.prototype.insert=function(d,u){return this._size++,this._root=s(d,u,this._root,this._comparator)},$.prototype.add=function(d,u){var S=new e(d,u);this._root===null&&(S.left=S.right=null,this._size++,this._root=S);var P=this._comparator,T=i(d,this._root,P),F=P(d,T.key);return F===0?this._root=T:(F<0?(S.left=T.left,S.right=T,T.left=null):F>0&&(S.right=T.right,S.left=T,T.right=null),this._size++,this._root=S),this._root},$.prototype.remove=function(d){this._root=this._remove(d,this._root,this._comparator)},$.prototype._remove=function(d,u,S){var P;if(u===null)return null;u=i(d,u,S);var T=S(d,u.key);return T===0?(u.left===null?P=u.right:(P=i(d,u.left,S),P.right=u.right),this._size--,P):u},$.prototype.pop=function(){var d=this._root;if(d){for(;d.left;)d=d.left;return this._root=i(d.key,this._root,this._comparator),this._root=this._remove(d.key,this._root,this._comparator),{key:d.key,data:d.data}}return null},$.prototype.findStatic=function(d){for(var u=this._root,S=this._comparator;u;){var P=S(d,u.key);if(P===0)return u;P<0?u=u.left:u=u.right}return null},$.prototype.find=function(d){return this._root&&(this._root=i(d,this._root,this._comparator),this._comparator(d,this._root.key)!==0)?null:this._root},$.prototype.contains=function(d){for(var u=this._root,S=this._comparator;u;){var P=S(d,u.key);if(P===0)return!0;P<0?u=u.left:u=u.right}return!1},$.prototype.forEach=function(d,u){for(var S=this._root,P=[],T=!1;!T;)S!==null?(P.push(S),S=S.left):P.length!==0?(S=P.pop(),d.call(u,S),S=S.right):T=!0;return this},$.prototype.range=function(d,u,S,P){for(var T=[],F=this._comparator,k=this._root,z;T.length!==0||k;)if(k)T.push(k),k=k.left;else{if(k=T.pop(),z=F(k.key,u),z>0)break;if(F(k.key,d)>=0&&S.call(P,k))return this;k=k.right}return this},$.prototype.keys=function(){var d=[];return this.forEach(function(u){var S=u.key;return d.push(S)}),d},$.prototype.values=function(){var d=[];return this.forEach(function(u){var S=u.data;return d.push(S)}),d},$.prototype.min=function(){return this._root?this.minNode(this._root).key:null},$.prototype.max=function(){return this._root?this.maxNode(this._root).key:null},$.prototype.minNode=function(d){if(d===void 0&&(d=this._root),d)for(;d.left;)d=d.left;return d},$.prototype.maxNode=function(d){if(d===void 0&&(d=this._root),d)for(;d.right;)d=d.right;return d},$.prototype.at=function(d){for(var u=this._root,S=!1,P=0,T=[];!S;)if(u)T.push(u),u=u.left;else if(T.length>0){if(u=T.pop(),P===d)return u;P++,u=u.right}else S=!0;return null},$.prototype.next=function(d){var u=this._root,S=null;if(d.right){for(S=d.right;S.left;)S=S.left;return S}for(var P=this._comparator;u;){var T=P(d.key,u.key);if(T===0)break;T<0?(S=u,u=u.left):u=u.right}return S},$.prototype.prev=function(d){var u=this._root,S=null;if(d.left!==null){for(S=d.left;S.right;)S=S.right;return S}for(var P=this._comparator;u;){var T=P(d.key,u.key);if(T===0)break;T<0?u=u.left:(S=u,u=u.right)}return S},$.prototype.clear=function(){return this._root=null,this._size=0,this},$.prototype.toList=function(){return p(this._root)},$.prototype.load=function(d,u,S){u===void 0&&(u=[]),S===void 0&&(S=!1);var P=d.length,T=this._comparator;if(S&&_(d,u,0,P-1,T),this._root===null)this._root=c(d,u,0,P),this._size=P;else{var F=g(this.toList(),h(d,u),T);P=this._size+P,this._root=f({head:F},0,P)}return this},$.prototype.isEmpty=function(){return this._root===null},Object.defineProperty($.prototype,"size",{get:function(){return this._size},enumerable:!0,configurable:!0}),Object.defineProperty($.prototype,"root",{get:function(){return this._root},enumerable:!0,configurable:!0}),$.prototype.toString=function(d){d===void 0&&(d=function(S){return String(S.key)});var u=[];return o(this._root,"",!0,function(S){return u.push(S)},d),u.join("")},$.prototype.update=function(d,u,S){var P=this._comparator,T=r(d,this._root,P),F=T.left,k=T.right;P(d,u)<0?k=s(u,S,k,P):F=s(u,S,F,P),this._root=a(F,k,P)},$.prototype.split=function(d){return r(d,this._root,this._comparator)},$.prototype[Symbol.iterator]=function(){var d,u,S;return n(this,function(P){switch(P.label){case 0:d=this._root,u=[],S=!1,P.label=1;case 1:return S?[3,6]:d===null?[3,2]:(u.push(d),d=d.left,[3,5]);case 2:return u.length===0?[3,4]:(d=u.pop(),[4,d]);case 3:return P.sent(),d=d.right,[3,5];case 4:S=!0,P.label=5;case 5:return[3,1];case 6:return[2]}})},$})();function c($,d,u,S){var P=S-u;if(P>0){var T=u+Math.floor(P/2),F=$[T],k=d[T],z=new e(F,k);return z.left=c($,d,u,T),z.right=c($,d,T+1,S),z}return null}function h($,d){for(var u=new e(null,null),S=u,P=0;P<$.length;P++)S=S.next=new e($[P],d[P]);return S.next=null,u.next}function p($){for(var d=$,u=[],S=!1,P=new e(null,null),T=P;!S;)d?(u.push(d),d=d.left):u.length>0?(d=T=T.next=u.pop(),d=d.right):S=!0;return T.next=null,P.next}function f($,d,u){var S=u-d;if(S>0){var P=d+Math.floor(S/2),T=f($,d,P),F=$.head;return F.left=T,$.head=$.head.next,F.right=f($,P+1,u),F}return null}function g($,d,u){for(var S=new e(null,null),P=S,T=$,F=d;T!==null&&F!==null;)u(T.key,F.key)<0?(P.next=T,T=T.next):(P.next=F,F=F.next),P=P.next;return T!==null?P.next=T:F!==null&&(P.next=F),S.next}function _($,d,u,S,P){if(!(u>=S)){for(var T=$[u+S>>1],F=u-1,k=S+1;;){do F++;while(P($[F],T)<0);do k--;while(P($[k],T)>0);if(F>=k)break;var z=$[F];$[F]=$[k],$[k]=z,z=d[F],d[F]=d[k],d[k]=z}_($,d,u,k,P),_($,d,k+1,S,P)}}let v=($,d)=>$.ll.x<=d.x&&d.x<=$.ur.x&&$.ll.y<=d.y&&d.y<=$.ur.y,x=($,d)=>{if(d.ur.x<$.ll.x||$.ur.x<d.ll.x||d.ur.y<$.ll.y||$.ur.y<d.ll.y)return null;let u=$.ll.x<d.ll.x?d.ll.x:$.ll.x,S=$.ur.x<d.ur.x?$.ur.x:d.ur.x,P=$.ll.y<d.ll.y?d.ll.y:$.ll.y,T=$.ur.y<d.ur.y?$.ur.y:d.ur.y;return{ll:{x:u,y:P},ur:{x:S,y:T}}},m=Number.EPSILON;m===void 0&&(m=Math.pow(2,-52));let b=m*m,A=($,d)=>{if(-m<$&&$<m&&-m<d&&d<m)return 0;let u=$-d;return u*u<b*$*d?0:$<d?-1:1};class E{constructor(){this.reset()}reset(){this.xRounder=new w,this.yRounder=new w}round(d,u){return{x:this.xRounder.round(d),y:this.yRounder.round(u)}}}class w{constructor(){this.tree=new l,this.round(0)}round(d){let u=this.tree.add(d),S=this.tree.prev(u);if(S!==null&&A(u.key,S.key)===0)return this.tree.remove(d),S.key;let P=this.tree.next(u);return P!==null&&A(u.key,P.key)===0?(this.tree.remove(d),P.key):d}}let C=new E,y=11102230246251565e-32,M=134217729,L=(3+8*y)*y;function N($,d,u,S,P){let T,F,k,z,O=d[0],ee=S[0],R=0,G=0;ee>O==ee>-O?(T=O,O=d[++R]):(T=ee,ee=S[++G]);let W=0;if(R<$&&G<u)for(ee>O==ee>-O?(F=O+T,k=T-(F-O),O=d[++R]):(F=ee+T,k=T-(F-ee),ee=S[++G]),T=F,k!==0&&(P[W++]=k);R<$&&G<u;)ee>O==ee>-O?(F=T+O,z=F-T,k=T-(F-z)+(O-z),O=d[++R]):(F=T+ee,z=F-T,k=T-(F-z)+(ee-z),ee=S[++G]),T=F,k!==0&&(P[W++]=k);for(;R<$;)F=T+O,z=F-T,k=T-(F-z)+(O-z),O=d[++R],T=F,k!==0&&(P[W++]=k);for(;G<u;)F=T+ee,z=F-T,k=T-(F-z)+(ee-z),ee=S[++G],T=F,k!==0&&(P[W++]=k);return(T!==0||W===0)&&(P[W++]=T),W}function H($,d){let u=d[0];for(let S=1;S<$;S++)u+=d[S];return u}function V($){return new Float64Array($)}let j=(3+16*y)*y,U=(2+12*y)*y,Z=(9+64*y)*y*y,Y=V(4),J=V(8),ue=V(12),K=V(16),ie=V(4);function ce($,d,u,S,P,T,F){let k,z,O,ee,R,G,W,he,ne,oe,ve,He,fe,Le,ke,xe,$e,Qe,St=$-P,Rt=u-P,Ct=d-T,Ot=S-T;Le=St*Ot,G=M*St,W=G-(G-St),he=St-W,G=M*Ot,ne=G-(G-Ot),oe=Ot-ne,ke=he*oe-(Le-W*ne-he*ne-W*oe),xe=Ct*Rt,G=M*Ct,W=G-(G-Ct),he=Ct-W,G=M*Rt,ne=G-(G-Rt),oe=Rt-ne,$e=he*oe-(xe-W*ne-he*ne-W*oe),ve=ke-$e,R=ke-ve,Y[0]=ke-(ve+R)+(R-$e),He=Le+ve,R=He-Le,fe=Le-(He-R)+(ve-R),ve=fe-xe,R=fe-ve,Y[1]=fe-(ve+R)+(R-xe),Qe=He+ve,R=Qe-He,Y[2]=He-(Qe-R)+(ve-R),Y[3]=Qe;let It=H(4,Y),oi=U*F;if(It>=oi||-It>=oi||(R=$-St,k=$-(St+R)+(R-P),R=u-Rt,O=u-(Rt+R)+(R-P),R=d-Ct,z=d-(Ct+R)+(R-T),R=S-Ot,ee=S-(Ot+R)+(R-T),k===0&&z===0&&O===0&&ee===0)||(oi=Z*F+L*Math.abs(It),It+=St*ee+Ot*k-(Ct*O+Rt*z),It>=oi||-It>=oi))return It;Le=k*Ot,G=M*k,W=G-(G-k),he=k-W,G=M*Ot,ne=G-(G-Ot),oe=Ot-ne,ke=he*oe-(Le-W*ne-he*ne-W*oe),xe=z*Rt,G=M*z,W=G-(G-z),he=z-W,G=M*Rt,ne=G-(G-Rt),oe=Rt-ne,$e=he*oe-(xe-W*ne-he*ne-W*oe),ve=ke-$e,R=ke-ve,ie[0]=ke-(ve+R)+(R-$e),He=Le+ve,R=He-Le,fe=Le-(He-R)+(ve-R),ve=fe-xe,R=fe-ve,ie[1]=fe-(ve+R)+(R-xe),Qe=He+ve,R=Qe-He,ie[2]=He-(Qe-R)+(ve-R),ie[3]=Qe;let Sn=N(4,Y,4,ie,J);Le=St*ee,G=M*St,W=G-(G-St),he=St-W,G=M*ee,ne=G-(G-ee),oe=ee-ne,ke=he*oe-(Le-W*ne-he*ne-W*oe),xe=Ct*O,G=M*Ct,W=G-(G-Ct),he=Ct-W,G=M*O,ne=G-(G-O),oe=O-ne,$e=he*oe-(xe-W*ne-he*ne-W*oe),ve=ke-$e,R=ke-ve,ie[0]=ke-(ve+R)+(R-$e),He=Le+ve,R=He-Le,fe=Le-(He-R)+(ve-R),ve=fe-xe,R=fe-ve,ie[1]=fe-(ve+R)+(R-xe),Qe=He+ve,R=Qe-He,ie[2]=He-(Qe-R)+(ve-R),ie[3]=Qe;let fs=N(Sn,J,4,ie,ue);Le=k*ee,G=M*k,W=G-(G-k),he=k-W,G=M*ee,ne=G-(G-ee),oe=ee-ne,ke=he*oe-(Le-W*ne-he*ne-W*oe),xe=z*O,G=M*z,W=G-(G-z),he=z-W,G=M*O,ne=G-(G-O),oe=O-ne,$e=he*oe-(xe-W*ne-he*ne-W*oe),ve=ke-$e,R=ke-ve,ie[0]=ke-(ve+R)+(R-$e),He=Le+ve,R=He-Le,fe=Le-(He-R)+(ve-R),ve=fe-xe,R=fe-ve,ie[1]=fe-(ve+R)+(R-xe),Qe=He+ve,R=Qe-He,ie[2]=He-(Qe-R)+(ve-R),ie[3]=Qe;let Ys=N(fs,ue,4,ie,K);return K[Ys-1]}function Ie($,d,u,S,P,T){let F=(d-T)*(u-P),k=($-P)*(S-T),z=F-k,O=Math.abs(F+k);return Math.abs(z)>=j*O?z:-ce($,d,u,S,P,T,O)}let Ge=($,d)=>$.x*d.y-$.y*d.x,ae=($,d)=>$.x*d.x+$.y*d.y,Ae=($,d,u)=>{let S=Ie($.x,$.y,d.x,d.y,u.x,u.y);return S>0?-1:S<0?1:0},we=$=>Math.sqrt(ae($,$)),Ne=($,d,u)=>{let S={x:d.x-$.x,y:d.y-$.y},P={x:u.x-$.x,y:u.y-$.y};return Ge(P,S)/we(P)/we(S)},Me=($,d,u)=>{let S={x:d.x-$.x,y:d.y-$.y},P={x:u.x-$.x,y:u.y-$.y};return ae(P,S)/we(P)/we(S)},Ve=($,d,u)=>d.y===0?null:{x:$.x+d.x/d.y*(u-$.y),y:u},ct=($,d,u)=>d.x===0?null:{x:u,y:$.y+d.y/d.x*(u-$.x)},Fe=($,d,u,S)=>{if(d.x===0)return ct(u,S,$.x);if(S.x===0)return ct($,d,u.x);if(d.y===0)return Ve(u,S,$.y);if(S.y===0)return Ve($,d,u.y);let P=Ge(d,S);if(P==0)return null;let T={x:u.x-$.x,y:u.y-$.y},F=Ge(T,d)/P,k=Ge(T,S)/P,z=$.x+k*d.x,O=u.x+F*S.x,ee=$.y+k*d.y,R=u.y+F*S.y,G=(z+O)/2,W=(ee+R)/2;return{x:G,y:W}};class Re{static compare(d,u){let S=Re.comparePoints(d.point,u.point);return S!==0?S:(d.point!==u.point&&d.link(u),d.isLeft!==u.isLeft?d.isLeft?1:-1:le.compare(d.segment,u.segment))}static comparePoints(d,u){return d.x<u.x?-1:d.x>u.x?1:d.y<u.y?-1:d.y>u.y?1:0}constructor(d,u){d.events===void 0?d.events=[this]:d.events.push(this),this.point=d,this.isLeft=u}link(d){if(d.point===this.point)throw new Error("Tried to link already linked events");let u=d.point.events;for(let S=0,P=u.length;S<P;S++){let T=u[S];this.point.events.push(T),T.point=this.point}this.checkForConsuming()}checkForConsuming(){let d=this.point.events.length;for(let u=0;u<d;u++){let S=this.point.events[u];if(S.segment.consumedBy===void 0)for(let P=u+1;P<d;P++){let T=this.point.events[P];T.consumedBy===void 0&&S.otherSE.point.events===T.otherSE.point.events&&S.segment.consume(T.segment)}}}getAvailableLinkedEvents(){let d=[];for(let u=0,S=this.point.events.length;u<S;u++){let P=this.point.events[u];P!==this&&!P.segment.ringOut&&P.segment.isInResult()&&d.push(P)}return d}getLeftmostComparator(d){let u=new Map,S=P=>{let T=P.otherSE;u.set(P,{sine:Ne(this.point,d.point,T.point),cosine:Me(this.point,d.point,T.point)})};return(P,T)=>{u.has(P)||S(P),u.has(T)||S(T);let{sine:F,cosine:k}=u.get(P),{sine:z,cosine:O}=u.get(T);return F>=0&&z>=0?k<O?1:k>O?-1:0:F<0&&z<0?k<O?-1:k>O?1:0:z<F?-1:z>F?1:0}}}let je=0;class le{static compare(d,u){let S=d.leftSE.point.x,P=u.leftSE.point.x,T=d.rightSE.point.x,F=u.rightSE.point.x;if(F<S)return 1;if(T<P)return-1;let k=d.leftSE.point.y,z=u.leftSE.point.y,O=d.rightSE.point.y,ee=u.rightSE.point.y;if(S<P){if(z<k&&z<O)return 1;if(z>k&&z>O)return-1;let R=d.comparePoint(u.leftSE.point);if(R<0)return 1;if(R>0)return-1;let G=u.comparePoint(d.rightSE.point);return G!==0?G:-1}if(S>P){if(k<z&&k<ee)return-1;if(k>z&&k>ee)return 1;let R=u.comparePoint(d.leftSE.point);if(R!==0)return R;let G=d.comparePoint(u.rightSE.point);return G<0?1:G>0?-1:1}if(k<z)return-1;if(k>z)return 1;if(T<F){let R=u.comparePoint(d.rightSE.point);if(R!==0)return R}if(T>F){let R=d.comparePoint(u.rightSE.point);if(R<0)return 1;if(R>0)return-1}if(T!==F){let R=O-k,G=T-S,W=ee-z,he=F-P;if(R>G&&W<he)return 1;if(R<G&&W>he)return-1}return T>F?1:T<F||O<ee?-1:O>ee?1:d.id<u.id?-1:d.id>u.id?1:0}constructor(d,u,S,P){this.id=++je,this.leftSE=d,d.segment=this,d.otherSE=u,this.rightSE=u,u.segment=this,u.otherSE=d,this.rings=S,this.windings=P}static fromRing(d,u,S){let P,T,F,k=Re.comparePoints(d,u);if(k<0)P=d,T=u,F=1;else if(k>0)P=u,T=d,F=-1;else throw new Error(`Tried to create degenerate segment at [${d.x}, ${d.y}]`);let z=new Re(P,!0),O=new Re(T,!1);return new le(z,O,[S],[F])}replaceRightSE(d){this.rightSE=d,this.rightSE.segment=this,this.rightSE.otherSE=this.leftSE,this.leftSE.otherSE=this.rightSE}bbox(){let d=this.leftSE.point.y,u=this.rightSE.point.y;return{ll:{x:this.leftSE.point.x,y:d<u?d:u},ur:{x:this.rightSE.point.x,y:d>u?d:u}}}vector(){return{x:this.rightSE.point.x-this.leftSE.point.x,y:this.rightSE.point.y-this.leftSE.point.y}}isAnEndpoint(d){return d.x===this.leftSE.point.x&&d.y===this.leftSE.point.y||d.x===this.rightSE.point.x&&d.y===this.rightSE.point.y}comparePoint(d){if(this.isAnEndpoint(d))return 0;let u=this.leftSE.point,S=this.rightSE.point,P=this.vector();if(u.x===S.x)return d.x===u.x?0:d.x<u.x?1:-1;let T=(d.y-u.y)/P.y,F=u.x+T*P.x;if(d.x===F)return 0;let k=(d.x-u.x)/P.x,z=u.y+k*P.y;return d.y===z?0:d.y<z?-1:1}getIntersection(d){let u=this.bbox(),S=d.bbox(),P=x(u,S);if(P===null)return null;let T=this.leftSE.point,F=this.rightSE.point,k=d.leftSE.point,z=d.rightSE.point,O=v(u,k)&&this.comparePoint(k)===0,ee=v(S,T)&&d.comparePoint(T)===0,R=v(u,z)&&this.comparePoint(z)===0,G=v(S,F)&&d.comparePoint(F)===0;if(ee&&O)return G&&!R?F:!G&&R?z:null;if(ee)return R&&T.x===z.x&&T.y===z.y?null:T;if(O)return G&&F.x===k.x&&F.y===k.y?null:k;if(G&&R)return null;if(G)return F;if(R)return z;let W=Fe(T,this.vector(),k,d.vector());return W===null||!v(P,W)?null:C.round(W.x,W.y)}split(d){let u=[],S=d.events!==void 0,P=new Re(d,!0),T=new Re(d,!1),F=this.rightSE;this.replaceRightSE(T),u.push(T),u.push(P);let k=new le(P,F,this.rings.slice(),this.windings.slice());return Re.comparePoints(k.leftSE.point,k.rightSE.point)>0&&k.swapEvents(),Re.comparePoints(this.leftSE.point,this.rightSE.point)>0&&this.swapEvents(),S&&(P.checkForConsuming(),T.checkForConsuming()),u}swapEvents(){let d=this.rightSE;this.rightSE=this.leftSE,this.leftSE=d,this.leftSE.isLeft=!0,this.rightSE.isLeft=!1;for(let u=0,S=this.windings.length;u<S;u++)this.windings[u]*=-1}consume(d){let u=this,S=d;for(;u.consumedBy;)u=u.consumedBy;for(;S.consumedBy;)S=S.consumedBy;let P=le.compare(u,S);if(P!==0){if(P>0){let T=u;u=S,S=T}if(u.prev===S){let T=u;u=S,S=T}for(let T=0,F=S.rings.length;T<F;T++){let k=S.rings[T],z=S.windings[T],O=u.rings.indexOf(k);O===-1?(u.rings.push(k),u.windings.push(z)):u.windings[O]+=z}S.rings=null,S.windings=null,S.consumedBy=u,S.leftSE.consumedBy=u.leftSE,S.rightSE.consumedBy=u.rightSE}}prevInResult(){return this._prevInResult!==void 0?this._prevInResult:(this.prev?this.prev.isInResult()?this._prevInResult=this.prev:this._prevInResult=this.prev.prevInResult():this._prevInResult=null,this._prevInResult)}beforeState(){if(this._beforeState!==void 0)return this._beforeState;if(!this.prev)this._beforeState={rings:[],windings:[],multiPolys:[]};else{let d=this.prev.consumedBy||this.prev;this._beforeState=d.afterState()}return this._beforeState}afterState(){if(this._afterState!==void 0)return this._afterState;let d=this.beforeState();this._afterState={rings:d.rings.slice(0),windings:d.windings.slice(0),multiPolys:[]};let u=this._afterState.rings,S=this._afterState.windings,P=this._afterState.multiPolys;for(let k=0,z=this.rings.length;k<z;k++){let O=this.rings[k],ee=this.windings[k],R=u.indexOf(O);R===-1?(u.push(O),S.push(ee)):S[R]+=ee}let T=[],F=[];for(let k=0,z=u.length;k<z;k++){if(S[k]===0)continue;let O=u[k],ee=O.poly;if(F.indexOf(ee)===-1)if(O.isExterior)T.push(ee);else{F.indexOf(ee)===-1&&F.push(ee);let R=T.indexOf(O.poly);R!==-1&&T.splice(R,1)}}for(let k=0,z=T.length;k<z;k++){let O=T[k].multiPoly;P.indexOf(O)===-1&&P.push(O)}return this._afterState}isInResult(){if(this.consumedBy)return!1;if(this._isInResult!==void 0)return this._isInResult;let d=this.beforeState().multiPolys,u=this.afterState().multiPolys;switch(ze.type){case"union":{let S=d.length===0,P=u.length===0;this._isInResult=S!==P;break}case"intersection":{let S,P;d.length<u.length?(S=d.length,P=u.length):(S=u.length,P=d.length),this._isInResult=P===ze.numMultiPolys&&S<P;break}case"xor":{let S=Math.abs(d.length-u.length);this._isInResult=S%2===1;break}case"difference":{let S=P=>P.length===1&&P[0].isSubject;this._isInResult=S(d)!==S(u);break}default:throw new Error(`Unrecognized operation type found ${ze.type}`)}return this._isInResult}}class be{constructor(d,u,S){if(!Array.isArray(d)||d.length===0)throw new Error("Input geometry is not a valid Polygon or MultiPolygon");if(this.poly=u,this.isExterior=S,this.segments=[],typeof d[0][0]!="number"||typeof d[0][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let P=C.round(d[0][0],d[0][1]);this.bbox={ll:{x:P.x,y:P.y},ur:{x:P.x,y:P.y}};let T=P;for(let F=1,k=d.length;F<k;F++){if(typeof d[F][0]!="number"||typeof d[F][1]!="number")throw new Error("Input geometry is not a valid Polygon or MultiPolygon");let z=C.round(d[F][0],d[F][1]);z.x===T.x&&z.y===T.y||(this.segments.push(le.fromRing(T,z,this)),z.x<this.bbox.ll.x&&(this.bbox.ll.x=z.x),z.y<this.bbox.ll.y&&(this.bbox.ll.y=z.y),z.x>this.bbox.ur.x&&(this.bbox.ur.x=z.x),z.y>this.bbox.ur.y&&(this.bbox.ur.y=z.y),T=z)}(P.x!==T.x||P.y!==T.y)&&this.segments.push(le.fromRing(T,P,this))}getSweepEvents(){let d=[];for(let u=0,S=this.segments.length;u<S;u++){let P=this.segments[u];d.push(P.leftSE),d.push(P.rightSE)}return d}}class de{constructor(d,u){if(!Array.isArray(d))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");this.exteriorRing=new be(d[0],this,!0),this.bbox={ll:{x:this.exteriorRing.bbox.ll.x,y:this.exteriorRing.bbox.ll.y},ur:{x:this.exteriorRing.bbox.ur.x,y:this.exteriorRing.bbox.ur.y}},this.interiorRings=[];for(let S=1,P=d.length;S<P;S++){let T=new be(d[S],this,!1);T.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=T.bbox.ll.x),T.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=T.bbox.ll.y),T.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=T.bbox.ur.x),T.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=T.bbox.ur.y),this.interiorRings.push(T)}this.multiPoly=u}getSweepEvents(){let d=this.exteriorRing.getSweepEvents();for(let u=0,S=this.interiorRings.length;u<S;u++){let P=this.interiorRings[u].getSweepEvents();for(let T=0,F=P.length;T<F;T++)d.push(P[T])}return d}}class _e{constructor(d,u){if(!Array.isArray(d))throw new Error("Input geometry is not a valid Polygon or MultiPolygon");try{typeof d[0][0][0]=="number"&&(d=[d])}catch{}this.polys=[],this.bbox={ll:{x:Number.POSITIVE_INFINITY,y:Number.POSITIVE_INFINITY},ur:{x:Number.NEGATIVE_INFINITY,y:Number.NEGATIVE_INFINITY}};for(let S=0,P=d.length;S<P;S++){let T=new de(d[S],this);T.bbox.ll.x<this.bbox.ll.x&&(this.bbox.ll.x=T.bbox.ll.x),T.bbox.ll.y<this.bbox.ll.y&&(this.bbox.ll.y=T.bbox.ll.y),T.bbox.ur.x>this.bbox.ur.x&&(this.bbox.ur.x=T.bbox.ur.x),T.bbox.ur.y>this.bbox.ur.y&&(this.bbox.ur.y=T.bbox.ur.y),this.polys.push(T)}this.isSubject=u}getSweepEvents(){let d=[];for(let u=0,S=this.polys.length;u<S;u++){let P=this.polys[u].getSweepEvents();for(let T=0,F=P.length;T<F;T++)d.push(P[T])}return d}}class pe{static factory(d){let u=[];for(let S=0,P=d.length;S<P;S++){let T=d[S];if(!T.isInResult()||T.ringOut)continue;let F=null,k=T.leftSE,z=T.rightSE,O=[k],ee=k.point,R=[];for(;F=k,k=z,O.push(k),k.point!==ee;)for(;;){let G=k.getAvailableLinkedEvents();if(G.length===0){let ne=O[0].point,oe=O[O.length-1].point;throw new Error(`Unable to complete output ring starting at [${ne.x}, ${ne.y}]. Last matching segment found ends at [${oe.x}, ${oe.y}].`)}if(G.length===1){z=G[0].otherSE;break}let W=null;for(let ne=0,oe=R.length;ne<oe;ne++)if(R[ne].point===k.point){W=ne;break}if(W!==null){let ne=R.splice(W)[0],oe=O.splice(ne.index);oe.unshift(oe[0].otherSE),u.push(new pe(oe.reverse()));continue}R.push({index:O.length,point:k.point});let he=k.getLeftmostComparator(F);z=G.sort(he)[0].otherSE;break}u.push(new pe(O))}return u}constructor(d){this.events=d;for(let u=0,S=d.length;u<S;u++)d[u].segment.ringOut=this;this.poly=null}getGeom(){let d=this.events[0].point,u=[d];for(let O=1,ee=this.events.length-1;O<ee;O++){let R=this.events[O].point,G=this.events[O+1].point;Ae(R,d,G)!==0&&(u.push(R),d=R)}if(u.length===1)return null;let S=u[0],P=u[1];Ae(S,d,P)===0&&u.shift(),u.push(u[0]);let T=this.isExteriorRing()?1:-1,F=this.isExteriorRing()?0:u.length-1,k=this.isExteriorRing()?u.length:-1,z=[];for(let O=F;O!=k;O+=T)z.push([u[O].x,u[O].y]);return z}isExteriorRing(){if(this._isExteriorRing===void 0){let d=this.enclosingRing();this._isExteriorRing=d?!d.isExteriorRing():!0}return this._isExteriorRing}enclosingRing(){return this._enclosingRing===void 0&&(this._enclosingRing=this._calcEnclosingRing()),this._enclosingRing}_calcEnclosingRing(){let d=this.events[0];for(let P=1,T=this.events.length;P<T;P++){let F=this.events[P];Re.compare(d,F)>0&&(d=F)}let u=d.segment.prevInResult(),S=u?u.prevInResult():null;for(;;){if(!u)return null;if(!S)return u.ringOut;if(S.ringOut!==u.ringOut)return S.ringOut.enclosingRing()!==u.ringOut?u.ringOut:u.ringOut.enclosingRing();u=S.prevInResult(),S=u?u.prevInResult():null}}}class me{constructor(d){this.exteriorRing=d,d.poly=this,this.interiorRings=[]}addInterior(d){this.interiorRings.push(d),d.poly=this}getGeom(){let d=[this.exteriorRing.getGeom()];if(d[0]===null)return null;for(let u=0,S=this.interiorRings.length;u<S;u++){let P=this.interiorRings[u].getGeom();P!==null&&d.push(P)}return d}}class Be{constructor(d){this.rings=d,this.polys=this._composePolys(d)}getGeom(){let d=[];for(let u=0,S=this.polys.length;u<S;u++){let P=this.polys[u].getGeom();P!==null&&d.push(P)}return d}_composePolys(d){let u=[];for(let S=0,P=d.length;S<P;S++){let T=d[S];if(!T.poly)if(T.isExteriorRing())u.push(new me(T));else{let F=T.enclosingRing();F.poly||u.push(new me(F)),F.poly.addInterior(T)}}return u}}class ot{constructor(d){let u=arguments.length>1&&arguments[1]!==void 0?arguments[1]:le.compare;this.queue=d,this.tree=new l(u),this.segments=[]}process(d){let u=d.segment,S=[];if(d.consumedBy)return d.isLeft?this.queue.remove(d.otherSE):this.tree.remove(u),S;let P=d.isLeft?this.tree.add(u):this.tree.find(u);if(!P)throw new Error(`Unable to find segment #${u.id} [${u.leftSE.point.x}, ${u.leftSE.point.y}] -> [${u.rightSE.point.x}, ${u.rightSE.point.y}] in SweepLine tree.`);let T=P,F=P,k,z;for(;k===void 0;)T=this.tree.prev(T),T===null?k=null:T.key.consumedBy===void 0&&(k=T.key);for(;z===void 0;)F=this.tree.next(F),F===null?z=null:F.key.consumedBy===void 0&&(z=F.key);if(d.isLeft){let O=null;if(k){let R=k.getIntersection(u);if(R!==null&&(u.isAnEndpoint(R)||(O=R),!k.isAnEndpoint(R))){let G=this._splitSafely(k,R);for(let W=0,he=G.length;W<he;W++)S.push(G[W])}}let ee=null;if(z){let R=z.getIntersection(u);if(R!==null&&(u.isAnEndpoint(R)||(ee=R),!z.isAnEndpoint(R))){let G=this._splitSafely(z,R);for(let W=0,he=G.length;W<he;W++)S.push(G[W])}}if(O!==null||ee!==null){let R=null;O===null?R=ee:ee===null?R=O:R=Re.comparePoints(O,ee)<=0?O:ee,this.queue.remove(u.rightSE),S.push(u.rightSE);let G=u.split(R);for(let W=0,he=G.length;W<he;W++)S.push(G[W])}S.length>0?(this.tree.remove(u),S.push(d)):(this.segments.push(u),u.prev=k)}else{if(k&&z){let O=k.getIntersection(z);if(O!==null){if(!k.isAnEndpoint(O)){let ee=this._splitSafely(k,O);for(let R=0,G=ee.length;R<G;R++)S.push(ee[R])}if(!z.isAnEndpoint(O)){let ee=this._splitSafely(z,O);for(let R=0,G=ee.length;R<G;R++)S.push(ee[R])}}}this.tree.remove(u)}return S}_splitSafely(d,u){this.tree.remove(d);let S=d.rightSE;this.queue.remove(S);let P=d.split(u);return P.push(S),d.consumedBy===void 0&&this.tree.add(d),P}}let st=typeof process<"u"&&process.env.POLYGON_CLIPPING_MAX_QUEUE_SIZE||1e6,mt=typeof process<"u"&&process.env.POLYGON_CLIPPING_MAX_SWEEPLINE_SEGMENTS||1e6;class D{run(d,u,S){ze.type=d,C.reset();let P=[new _e(u,!0)];for(let R=0,G=S.length;R<G;R++)P.push(new _e(S[R],!1));if(ze.numMultiPolys=P.length,ze.type==="difference"){let R=P[0],G=1;for(;G<P.length;)x(P[G].bbox,R.bbox)!==null?G++:P.splice(G,1)}if(ze.type==="intersection")for(let R=0,G=P.length;R<G;R++){let W=P[R];for(let he=R+1,ne=P.length;he<ne;he++)if(x(W.bbox,P[he].bbox)===null)return[]}let T=new l(Re.compare);for(let R=0,G=P.length;R<G;R++){let W=P[R].getSweepEvents();for(let he=0,ne=W.length;he<ne;he++)if(T.insert(W[he]),T.size>st)throw new Error("Infinite loop when putting segment endpoints in a priority queue (queue size too big).")}let F=new ot(T),k=T.size,z=T.pop();for(;z;){let R=z.key;if(T.size===k){let W=R.segment;throw new Error(`Unable to pop() ${R.isLeft?"left":"right"} SweepEvent [${R.point.x}, ${R.point.y}] from segment #${W.id} [${W.leftSE.point.x}, ${W.leftSE.point.y}] -> [${W.rightSE.point.x}, ${W.rightSE.point.y}] from queue.`)}if(T.size>st)throw new Error("Infinite loop when passing sweep line over endpoints (queue size too big).");if(F.segments.length>mt)throw new Error("Infinite loop when passing sweep line over endpoints (too many sweep line segments).");let G=F.process(R);for(let W=0,he=G.length;W<he;W++){let ne=G[W];ne.consumedBy===void 0&&T.insert(ne)}k=T.size,z=T.pop()}C.reset();let O=pe.factory(F.segments);return new Be(O).getGeom()}}let ze=new D;var Oe={union:function($){for(var d=arguments.length,u=new Array(d>1?d-1:0),S=1;S<d;S++)u[S-1]=arguments[S];return ze.run("union",$,u)},intersection:function($){for(var d=arguments.length,u=new Array(d>1?d-1:0),S=1;S<d;S++)u[S-1]=arguments[S];return ze.run("intersection",$,u)},xor:function($){for(var d=arguments.length,u=new Array(d>1?d-1:0),S=1;S<d;S++)u[S-1]=arguments[S];return ze.run("xor",$,u)},difference:function($){for(var d=arguments.length,u=new Array(d>1?d-1:0),S=1;S<d;S++)u[S-1]=arguments[S];return ze.run("difference",$,u)}};return Oe}))});var oo=[{id:"cor1710",nombre:"COR-1710 \xB7 35,7 \xD7 18,4 mm",origen:"catalogo",insunits:4,materialPremarco:"acero",orientacion:{ladoInt:"L",ladoCarp:"T"},loops:[{pts:[[34.7,1,0],[34.7,17.4,0],[10.4,17.4,0],[10.4,1,0]],closed:!0},{pts:[[9.4,9.6536,0],[9.4,.5,.414214],[9.9,0,0],[35.2,0,.414214],[35.7,.5,0],[35.7,17.9,.414214],[35.2,18.4,0],[.5,18.4,.414214],[0,17.9,0],[0,15.9,.414214],[.5,15.4,.414214],[1,15.9,0],[1,17.4,0],[9.4,17.4,0],[9.4,10.3464,.57735]],closed:!0}]}],kd=n=>oo.find(e=>e.id===n)||null,th={1:25.4,2:304.8,4:1,5:10,6:1e3};function hg(n,e,t){let i=4*Math.atan(t),s=e[0]-n[0],r=e[1]-n[1],a=Math.hypot(s,r);if(a<1e-12||Math.abs(t)<1e-9)return[[e[0],e[1]]];let o=a/(2*Math.sin(i/2)),l=o*Math.cos(i/2),c=(n[0]+e[0])/2-r/a*l,h=(n[1]+e[1])/2+s/a*l,p=Math.atan2(n[1]-h,n[0]-c),f=Math.max(2,Math.ceil(Math.abs(i)/(Math.PI/24))),g=Math.abs(o),_=[];for(let v=1;v<=f;v++){let x=p+i*v/f;_.push([c+g*Math.cos(x),h+g*Math.sin(x)])}return _[_.length-1]=[e[0],e[1]],_}function $d(n){let e=n.pts,t=[[e[0][0],e[0][1]]];for(let r=0;r<e.length&&!(r+1>=e.length&&!n.closed);r++)t.push(...hg(e[r],e[(r+1)%e.length],e[r][2]||0));let i=t[0],s=t[t.length-1];return Math.hypot(i[0]-s[0],i[1]-s[1])<1e-9&&t.pop(),t}var ht={e:15,saliente:30,rebaje:35,centroMin:30,guia:15},Js={ext:"Por fuera, alejada de la ventana",int:"Por dentro, junto a la ventana"},In=n=>n&&n.salida==="int"?"int":"ext";function Pn(n,e){let{a:t,b:i}=n,s=ht.rebaje,r=ht.saliente,a=i-t-2*s,o=a>=ht.centroMin;return{cabe:o,centro:o?a:0,ancho:i-t,largo:e+(o?r:0),x0:t+s,x1:i-s,pts:o?[[t,-e],[i,-e],[i,0],[i-s,0],[i-s,r],[t+s,r],[t+s,0],[t,0]]:[[t,-e],[i,-e],[i,0],[t,0]]}}var Vd=(n,e)=>[e.apoyoIzq,e.apoyoDer].reduce((t,i)=>{let s=Pn(n,i);return t+s.ancho*s.largo/1e6},0);function Vi(n){let{cy:e,D:t}=n.rollo;return Pn(n,0).cabe?Math.min(t,2*(e-ht.e)):t}var nh=n=>Vi(n)<n.rollo.D-1e-6,Gd=(n,e)=>e==="int"?n.a+ht.guia:n.b-ht.guia;var ug=cg(Hd(),1);var Ks={L:[-1,0],R:[1,0],T:[0,1],B:[0,-1]},rh=n=>{let e=0;for(let t=0;t<n.length;t++){let i=n[t],s=n[(t+1)%n.length];e+=i[0]*s[1]-s[0]*i[1]}return e/2},Vr=n=>Math.abs(rh(n));function Wd(n,e){let t=!1;for(let i=0,s=e.length-1;i<e.length;s=i++){let r=e[i],a=e[s];r[1]>n[1]!=a[1]>n[1]&&n[0]<(a[0]-r[0])*(n[1]-r[1])/(a[1]-r[1])+r[0]&&(t=!t)}return t}function dg(n){let e=1/0,t=1/0,i=-1/0,s=-1/0;for(let r of n)for(let a of r)e=Math.min(e,a[0]),t=Math.min(t,a[1]),i=Math.max(i,a[0]),s=Math.max(s,a[1]);return{x0:e,y0:t,x1:i,y1:s}}var lo=n=>Math.round(n*1e4)/1e4;var Qs=new Map;function jd(n,{ladoInt:e="L",ladoCarp:t="B",unidades:i="auto"}={}){let s=`${n.id}|${e}|${t}|${i}`;if(Qs.has(s))return Qs.get(s);let r=[],a=i==="auto"?th[n.insunits]||1:Number(i)||1;i==="auto"&&n.origen==="dxf"&&!th[n.insunits]&&r.push("El DXF no declara unidades: se toma mil\xEDmetros.");let o=n.loops.map(y=>$d(y).map(M=>[M[0]*a,M[1]*a])).filter(y=>y.length>2&&Vr(y)>1e-6).sort((y,M)=>Vr(M)-Vr(y));if(!o.length)throw new Error("el perfil no tiene contornos cerrados con \xE1rea");let l=o[0],c=o.slice(1).filter(y=>Wd(fg(y),l)&&Wd(y[0],l)),h=o.length-1-c.length;h>0&&r.push(`Se ignoran ${h} contorno(s) fuera del perfil principal (cotas, textos o piezas sueltas).`);let p=Ks[e]||Ks.L,f=Ks[t]||Ks.B;p[0]*f[0]+p[1]*f[1]!==0&&(r.push("La cara interior y la de la carpinter\xEDa deben ser perpendiculares: se toma la carpinter\xEDa abajo (o a la izquierda)."),f=p[0]!==0?Ks.B:Ks.L);let g=[-p[0],-p[1]],_=[-f[0],-f[1]],v=y=>y.map(M=>[M[0]*g[0]+M[1]*g[1],M[0]*_[0]+M[1]*_[1]]),x=v(l),m=c.map(v),b=dg([x]),A=y=>y.map(M=>[lo(M[0]-b.x0),lo(M[1]-b.y0)]);x=A(x),m=m.map(A),rh(x)<0&&x.reverse(),m.forEach(y=>{rh(y)>0&&y.reverse()});let E=lo(b.x1-b.x0),w=lo(b.y1-b.y0);(E>200||w>200)&&r.push(`El perfil mide ${E.toFixed(1)} \xD7 ${w.toFixed(1)} mm: revisa las unidades del DXF.`),(E<5||w<5)&&r.push(`El perfil mide ${E.toFixed(1)} \xD7 ${w.toFixed(1)} mm: revisa las unidades del DXF (\xBFest\xE1 en metros o pulgadas?).`);let C={exterior:x,huecos:m,D:E,H:w,avisos:r,areaAcero:Vr(x)-m.reduce((y,M)=>y+Vr(M),0)};for(Qs.set(s,C);Qs.size>20;)Qs.delete(Qs.keys().next().value);return C}function fg(n){let e=0,t=0;for(let i of n)e+=i[0],t+=i[1];return[e/n.length,t/n.length]}var ho=230,Hi=n=>Number.isFinite(n)?n:ho,xs={P:[210,250,270],L:[25,35,45],testero:[15,9]},pg=[{P:210,L:35},{P:210,L:45}],gs={holgura:.5,ligamento:6},Yd=()=>null;function Zd(n){Yd=n}function Jd(n){if(!n)return null;let e=kd(n)||Yd(n);if(!e)return null;let t=jd(e,e.orientacion||{});return{id:n,nombre:e.nombre,po:t,xP:t.D+gs.holgura,yP:t.H+gs.holgura}}var mg=n=>(Math.round(n*10)/10).toString().replace(".",",");function oh({premarco:n,L:e,lamina:t=0}){if(!n)return[];let i;try{i=Jd(n)}catch(a){return["Premarco no v\xE1lido: "+a.message]}if(!i)return["El premarco de esta l\xEDnea no est\xE1 en este navegador: s\xFAbelo en el presupuestador de fundas de premarco o elige otro."];let s=Number(t)||0;return e+9-s-i.xP>=gs.ligamento?[]:[`Premarco ${i.nombre} (${mg(i.po.D)} mm de fondo): no cabe bajo la pared interior. Hacen falta \u2265 ${gs.ligamento} mm de EPS entre el alojamiento y la c\xE1mara del rollo; usa una pared interior \u2265 ${Math.ceil(i.xP+gs.ligamento+s-9)} mm${s?" o una l\xE1mina m\xE1s fina":""}.`]}var Mn=Math.PI/180,on={lado:25,e:.5,pliegue:5},ut={y1:11.9226,y2:10.7679,prof:10,rLabio:3,rFondo:1,holgura:.5},jt=class{constructor(e,t){this.segs=[],this.x=e,this.y=t,this.x0=e,this.y0=t}L(e,t){return Math.hypot(e-this.x,t-this.y)>1e-9&&this.segs.push({t:"L",x0:this.x,y0:this.y,x1:e,y1:t}),this.x=e,this.y=t,this}A(e,t,i,s,r){let a=Math.atan2(this.y-t,this.x-e);if(Math.abs(Math.hypot(this.x-e,this.y-t)-i)>1e-6)throw new Error("Arco: el punto inicial no est\xE1 sobre la circunferencia");return this.segs.push({t:"A",cx:e,cy:t,r:i,a0:a,a1:s,ccw:r}),this.x=e+i*Math.cos(s),this.y=t+i*Math.sin(s),this}S(e){for(let t of e){let i=Kd(t);Math.hypot(i[0]-this.x,i[1]-this.y)>1e-6&&this.L(i[0],i[1]),this.segs.push(t);let s=Qd(t);this.x=s[0],this.y=s[1]}return this}cerrar(){return this.L(this.x0,this.y0),this.segs}};function Kd(n){return n.t==="L"?[n.x0,n.y0]:[n.cx+n.r*Math.cos(n.a0),n.cy+n.r*Math.sin(n.a0)]}function Qd(n){return n.t==="L"?[n.x1,n.y1]:[n.cx+n.r*Math.cos(n.a1),n.cy+n.r*Math.sin(n.a1)]}function uo(n){let e=2*Math.PI;if(n.ccw){let i=(n.a1-n.a0)%e;return i<=1e-12&&(i+=e),i}let t=(n.a0-n.a1)%e;return t<=1e-12&&(t+=e),-t}function co(n,e,t){let i=a=>a.t==="L"?{t:"L",x0:2*e-a.x0,y0:a.y0,x1:2*e-a.x1,y1:a.y1}:{t:"A",cx:2*e-a.cx,cy:a.cy,r:a.r,a0:Math.PI-a.a0,a1:Math.PI-a.a1,ccw:!a.ccw},s=a=>a.t==="L"?{t:"L",x0:a.x1,y0:a.y1,x1:a.x0,y1:a.y0}:{...a,a0:a.a1,a1:a.a0,ccw:!a.ccw},r=n.map(i);return t?r.reverse().map(s):r}function Gi(n,e,t,i){return new jt(n,e).L(t,e).L(t,i).L(n,i).cerrar()}var qd={estandar:{nombre:"Est\xE1ndar",ext:15,sup:22,tapa:40},grande:{nombre:"Gran formato",ext:27,sup:33,tapa:60}},er=n=>n?qd.grande:qd.estandar;function _s(n,e){return!pg.some(t=>t.P===n&&t.L===e)}function ef({P:n,L:e,H:t=Hi(n)}){return xs.P.includes(n)&&xs.L.includes(e)&&t===Hi(n)&&_s(n,e)}var fo={P:[180,280],L:[20,100],H:[200,280]},Gr={P:[280,380],L:[20,100],H:[280,380]},Hr=(n,e,t=!1)=>{let[i,s]=(t?Gr:fo).H,r=er(t),a=Number.isFinite(e)?n-e-r.ext+r.sup+ht.e:0;return Number.isFinite(n)?Math.min(s,Math.max(i,n,a)):NaN},Xd=2;function lh({P:n,L:e,H:t=Hi(n),lamina:i=0,grande:s=!1}){let r=[],a=s?Gr:fo,o=er(s);for(let[g,_,v]of[["P",n,"Profundidad"],["L",e,"Pared interior"],["H",t,"Altura"]])(!Number.isFinite(_)||_<a[g][0]||_>a[g][1])&&r.push(`${v}: entre ${a[g][0]} y ${a[g][1]} mm`);if(r.length)return r;let l=(n-e-o.ext)/2,c=e+9,h=e+l,p=t-o.sup-l;if(l<50)r.push(`C\xE1mara del rollo demasiado peque\xF1a: \xD8 ${2*l} mm (m\xEDnimo 100 mm). Aumenta la profundidad o reduce la pared interior.`);else{let g=Math.hypot(c-h,20-p);if(g<=l+1)r.push("La c\xE1mara del rollo invade el arranque de las paredes: aumenta la altura o reduce el \xD8 de la c\xE1mara.");else{let _=Math.atan2(20-p,c-h)-Math.acos(l/g);p+l*Math.sin(_)<=21&&r.push("Geometr\xEDa no v\xE1lida: la cara de la pared no sube hacia la c\xE1mara. Aumenta la altura.")}}let f=Number(i)||0;return f>0&&c-f-24<Xd&&r.push(`L\xE1mina ac\xFAstica de ${f} mm: con pared interior de ${e} mm no queda EPS junto al perfil T. Usa una pared interior \u2265 ${15+f+Xd} mm o una l\xE1mina m\xE1s fina.`),r}var ch=[3,4,5],gg=4,po=["paredInt","tapa","perfilTInt","laminaAcustica"],Wi={claves:["recSup","recInt","recExt"],min:10,max:200},ah=n=>Number.isFinite(Number(n))&&Number(n)>0?Number(n):0;function li({P:n,L:e,H:t=Hi(n),lamina:i=0,recSup:s=0,recInt:r=0,recExt:a=0,premarco:o="",grande:l=!1}){l=!!l;let c=er(l),h=[...lh({P:n,L:e,H:t,lamina:i,grande:l}),...oh({premarco:o,L:e,lamina:i})],p=ch.includes(Number(i))?Number(i):0;if(h.length)throw new Error(h.join(" \xB7 "));let f=e+9,g=n-c.ext-9,_=(n-e-c.ext)/2,v=e+_,x=t-c.sup-_,m=t-c.tapa/2,b=t-c.tapa,A=o?Jd(o):null,E=A?A.xP:0,w=A?A.yP:0,C=f,y=20,M=C-v,L=y-x,N=Math.hypot(M,L),H=Math.atan2(L,M)-Math.acos(_/N),V=Math.acos((f-v)/_),j=new jt(f,20);j.L(v+_*Math.cos(H),x+_*Math.sin(H)),j.A(v,x,_,V,!1),j.L(f,m-ut.y1);let U=j.segs.length;j.A(f-ut.rLabio,m-ut.y1,ut.rLabio,120*Mn,!0),j.L(f-9+ut.rFondo*Math.cos(-60*Mn),m-ut.y2+ut.rFondo*Math.sin(-60*Mn)),j.A(f-9,m-ut.y2,ut.rFondo,-180*Mn,!1),j.L(f-ut.prof,m+ut.y2),j.A(f-9,m+ut.y2,ut.rFondo,60*Mn,!1),j.L(f-ut.rLabio+ut.rLabio*Math.cos(240*Mn),m+ut.y1+ut.rLabio*Math.sin(240*Mn)),j.A(f-ut.rLabio,m+ut.y1,ut.rLabio,0,!0);let Z=j.segs,Y=Z.slice(U),J=ut.holgura,ue=ut.rLabio+J,K=ut.rFondo-J,ie=new jt(f+J,m+ut.y1);ie.A(f-ut.rLabio,m+ut.y1,ue,240*Mn,!1),ie.L(f-9+K*Math.cos(60*Mn),m+ut.y2+K*Math.sin(60*Mn)),ie.A(f-9,m+ut.y2,K,180*Mn,!0),ie.L(f-9-K,m-ut.y2),ie.A(f-9,m-ut.y2,K,300*Mn,!0),ie.L(f-ut.rLabio+ue*Math.cos(120*Mn),m-ut.y1+ue*Math.sin(120*Mn)),ie.A(f-ut.rLabio,m-ut.y1,ue,0,!1);let ce=ie.segs,Ie=d=>{let u=[[0,0],[24,0],[24,1],[13.3,1],[13.3,28.1],[15.65,28.1],[15.65,39.5],[8.35,39.5],[8.35,28.1],[10.7,28.1],[10.7,1],[0,1]].map(([P,T])=>[d(P),T]),S=new jt(...u[0]);return u.slice(1).forEach(P=>S.L(...P)),S.cerrar()},Ge=d=>[[10.7,1],[10.7,28.1],[8.35,28.1],[8.35,39.5],[15.65,39.5],[15.65,28.1],[13.3,28.1],[13.3,1]].map(([u,S])=>[d(u),S]),ae=null,Ae=null,we=0,Ne=b+gg;if(p>0){let d=Math.cos(H-Math.PI/2),u=Math.sin(H-Math.PI/2),S=[v+(_+p)*Math.cos(H),x+(_+p)*Math.sin(H)],P=(f-p-S[0])/d,T=[f-p,S[1]+P*u],F=Math.acos((f-p-v)/(_+p)),k=x+(_+p)*Math.sin(F),z=x+_*Math.sin(V);if(!(T[1]>0&&T[1]<S[1]&&k<b&&z<b&&Ne<m-ut.y1-1))throw new Error("L\xE1mina ac\xFAstica: geometr\xEDa no v\xE1lida para esta secci\xF3n");ae=new jt(f-p,0).L(f,0).L(f,20).L(v+_*Math.cos(H),x+_*Math.sin(H)).A(v,x,_,V,!1).L(f,Ne).L(f-p,Ne).L(f-p,k).A(v,x,_+p,H,!0).L(...T).cerrar(),we=20+Math.hypot(v+_*Math.cos(H)-f,x+_*Math.sin(H)-20)+_*Math.abs(uo({t:"A",a0:H,a1:V,ccw:!1}))+(Ne-z),Ae=new jt(f-p,0).L(...T).L(...S).A(v,x,_+p,F,!1).L(f-p,Ne).L(f,Ne).L(f,m-ut.y1).segs}let Me=new jt(0,t-40.5);A?Me.L(0,w).L(E,w).L(E,0):(Me.L(0,1),Ge(d=>d).forEach(d=>Me.L(...d)),Me.L(24,1).L(24,0)),p>0?Me.S(Ae).S(Y):Me.L(f,0).L(f,20).S(Z),Me.L(f,t).L(9.5,t).L(9.5,t-40.5);let Ve=Me.cerrar(),ct=co(Z,v,!0),Fe=new jt(n,1).L(n,t-30).L(n-1,t-30).L(n-1,t-1).L(g,t-1).L(g,m+ut.y1).S(ct);g<n-24-1e-9?Fe.L(g,0).L(n-24,0).L(n-24,1):Fe.L(g,1),Ge(d=>n-d).reverse().forEach(d=>Fe.L(...d));let Re=Fe.cerrar(),je=Math.sqrt(_*_-(b-x)**2),le=new jt(f+J,b).L(v-je,b);le.A(v,x,_,Math.atan2(b-x,je),!1),le.L(g-J,b).L(g-J,m-ut.y1).S(co(ce,v,!0)).L(g-J,t-1).L(g-6,t-1).L(g-6,t).L(f+J,t).L(f+J,m+ut.y1).S(ce);let be=le.cerrar(),{lado:de,e:_e,pliegue:pe}=on,me=new jt(n-de,t).L(n,t).L(n,t-de).L(n-2*_e,t-de).L(n-2*_e,t-de+pe).L(n-_e,t-de+pe).L(n-_e,t-_e).L(n-de+pe,t-_e).L(n-de+pe,t-2*_e).L(n-de,t-2*_e).cerrar(),Be=new jt(E,0).L(f,0).L(f,ht.e).L(g,ht.e).L(g,20).S(co(Z,v,!1)).L(g,t).L(9.5,t).L(9.5,t-40.5).L(0,t-40.5);A&&Be.L(0,w).L(E,w);let ot=Be.cerrar(),st=[{id:"paredInt",nombre:"Pared interior",material:"EPS",capa:"EPS_PARED_INTERIOR",contorno:Ve},{id:"paredExt",nombre:"Pared exterior",material:"EPS",capa:"EPS_PARED_EXTERIOR",contorno:Re},{id:"tapa",nombre:"Tapa superior",material:"EPS",capa:"EPS_TAPA",contorno:be},{id:"inserto",nombre:"Inserto superior OSB 9 \xD7 40",material:"OSB",capa:"OSB_INSERTO",contorno:Gi(0,t-40,9,t)},...A?[]:[{id:"perfilTInt",nombre:"Perfil T acero galvanizado 0,5 mm \xB7 lado interior",material:"ACERO",capa:"ACERO_PERFIL_T",contorno:Ie(d=>d),islas:[Gi(9,28.75,15,38.85)],alojamiento:!0}],{id:"perfilTExt",nombre:"Perfil T acero galvanizado 0,5 mm \xB7 lado exterior",material:"ACERO",capa:"ACERO_PERFIL_T",contorno:Ie(d=>n-d),islas:[Gi(n-15,28.75,n-9,38.85)],alojamiento:!0},...ae?[{id:"laminaAcustica",nombre:`L\xE1mina ac\xFAstica de alta densidad ${p} mm`,material:"ACUSTICA",capa:"LAMINA_ACUSTICA",contorno:ae,espesor:p}]:[],{id:"angulo",nombre:`\xC1ngulo de refuerzo ${on.lado} \xD7 ${on.lado} acero galvanizado ${on.e} mm`,material:"ACERO",capa:"ACERO_ANGULO",contorno:me}],mt=d=>{let u=new jt(...d[0]);return d.slice(1).forEach(S=>u.L(...S)),u.cerrar()};A&&st.push({id:"premarco",nombre:`Premarco ${A.nombre} (de obra, no se suministra)`,material:"ACERO",capa:"PREMARCO",deObra:!0,sinBorde:!0,islasAire:!0,contorno:mt(A.po.exterior),islas:A.po.huecos.map(mt)});let D=Math.atan2(b-x,je),ge=new jt(f,0).L(g,0).L(g,20).L(2*v-(v+_*Math.cos(H)),x+_*Math.sin(H)).A(v,x,_,Math.PI-V,!0).L(g,b).L(v+je,b).A(v,x,_,Math.PI-D,!0).L(f,b).L(f,x+_*Math.sin(V)).A(v,x,_,H,!0).L(f,20).cerrar(),Ke=d=>new jt(f,b).L(f,m-ut.y1).S(Y).L(f,d).L(f+J,d).L(f+J,m+ut.y1).S(ce).L(f+J,b).cerrar(),Se=[Ke(t),co(Ke(t-1),v,!0),Gi(g-6,t-1,n-de,t),new jt(n-de+pe,t-_e).L(n-_e,t-_e).L(n-_e,t-de+pe).L(n-2*_e,t-de+pe).L(n-2*_e,t-2*_e).L(n-de+pe,t-2*_e).cerrar(),Gi(n-1,t-30,n,t-de),Gi(9,t-40.5,9.5,t),Gi(0,t-40.5,9,t-40),...A?[Gi(0,0,E,w)]:[]],qe={sup:ah(s),int:ah(r),ext:ah(a)},Oe=t+qe.sup;if(qe.sup||qe.int||qe.ext){let d=[];for(let T of[...st.filter(F=>!F.sinBorde).flatMap(F=>[F.contorno,...F.islas||[]]),ge,...Se])for(let F of T)d.push(Kd(F),Qd(F));let u=(T,F,k,z)=>[...new Set(d.filter(O=>Math.abs(O[T]-F)<1e-9).map(O=>O[1-T]).filter(O=>O>k+1e-9&&O<z-1e-9))].sort((O,ee)=>O-ee),S=[];if(qe.sup){let T=new jt(0,t);u(1,t,0,n).forEach(F=>T.L(F,t)),S.push({id:"recSup",nombre:`Recrecido superior \xB7 taco EPS grafitado ${qe.sup} mm`,material:"NEOPOR",capa:"EPS_RECRECIDO",recrecido:"sup",espesor:qe.sup,contorno:T.L(n,t).L(n,Oe).L(0,Oe).cerrar()})}let P=T=>{let F=u(0,T,0,Oe);return qe.sup&&!F.includes(t)&&F.push(t),F.sort((k,z)=>k-z)};if(qe.int){let T=new jt(-qe.int,0).L(0,0);P(0).forEach(F=>T.L(0,F)),S.push({id:"recInt",nombre:`Recrecido interior \xB7 taco EPS grafitado ${qe.int} mm`,material:"NEOPOR",capa:"EPS_RECRECIDO",recrecido:"int",espesor:qe.int,contorno:T.L(0,Oe).L(-qe.int,Oe).cerrar()})}if(qe.ext){let T=new jt(n,0).L(n+qe.ext,0).L(n+qe.ext,Oe).L(n,Oe);P(n).reverse().forEach(F=>T.L(n,F)),S.push({id:"recExt",nombre:`Recrecido exterior \xB7 taco EPS grafitado ${qe.ext} mm`,material:"NEOPOR",capa:"EPS_RECRECIDO",recrecido:"ext",espesor:qe.ext,contorno:T.cerrar()})}st.push(...S)}let $={x0:qe.int?-qe.int:0,x1:n+qe.ext,y0:0,y1:Oe,ancho:n+qe.int+qe.ext,alto:Oe};return{P:n,L:e,H:t,a:f,b:g,rollo:{cx:v,cy:x,r:_,D:2*_},piezas:st,testero:ot,abertura:{x0:f,x1:g},aire:{camara:ge,holguras:Se},lamina:{espesor:p,desarrollo:we,yMax:p?Ne:0},rec:qe,envolvente:$,grande:l,formato:c,ext:c.ext,yTapa:b,catalogo:!l&&ef({P:n,L:e,H:t}),premarco:A?{id:A.id,nombre:A.nombre,D:A.po.D,H:A.po.H,xP:E,yP:w}:null}}function ln(n,e=.5){let t=[];for(let i of n){if(i.t==="L"){t.push([i.x0,i.y0]);continue}let s=uo(i),r=Math.max(2,Math.ceil(Math.abs(s)*i.r/e));for(let a=0;a<r;a++){let o=i.a0+s*a/r;t.push([i.cx+i.r*Math.cos(o),i.cy+i.r*Math.sin(o)])}}return t}function tr(n){let e=0;for(let t=0;t<n.length;t++){let[i,s]=n[t],[r,a]=n[(t+1)%n.length];e+=i*a-r*s}return e/2}function mo(n,e=.2){return Math.abs(tr(ln(n.contorno,e)))}var hh=[12.5,15],uh=[1,2],go={estandar:{nombre:"Placa de yeso laminado est\xE1ndar (tipo A)",corto:"est\xE1ndar",lambda:.25,masa:{12.5:8.6,15:10.5}},acustica:{nombre:"Placa de yeso ac\xFAstica de alta densidad",corto:"ac\xFAstica alta densidad",lambda:.27,masa:{12.5:12.8,15:15.5}}},xg=n=>String(n).replace(".",",");function Zn(n,e={}){if(!n||!n.pyl)return null;let t={...go};for(let[l,c]of Object.entries(e||{}))t[l]={...t[l]||{},...c,masa:{...(t[l]||{}).masa||{},...(c||{}).masa||{}}};let i=t[n.pylTipo]?n.pylTipo:"estandar",s=t[i],r=hh.includes(Number(n.pylEspesor))?Number(n.pylEspesor):12.5,a=uh.includes(Number(n.pylCapas))?Number(n.pylCapas):1,o=(s.masa||{})[r]??0;return{tipo:i,capas:a,espesor:r,lambda:s.lambda,nombre:s.nombre,masa:a*o,masaPlaca:o,espesorTotal:a*r,texto:`${a===2?"2 \xD7 ":""}${xg(r)} mm ${s.corto||s.nombre}`,clave:`${i}:${a}x${r}:${s.lambda}`}}var tf=[["EPS_PARED_INTERIOR",1,"CONTINUOUS"],["EPS_PARED_EXTERIOR",5,"CONTINUOUS"],["EPS_TAPA",3,"CONTINUOUS"],["OSB_INSERTO",30,"CONTINUOUS"],["ACERO_PERFIL_T",6,"CONTINUOUS"],["ACERO_ANGULO",6,"CONTINUOUS"],["PREMARCO",9,"CONTINUOUS"],["LAMINA_ACUSTICA",14,"CONTINUOUS"],["EPS_RECRECIDO",8,"CONTINUOUS"],["CORTE_TESTERO",30,"CONTINUOUS"],["CORTE_APOYO",34,"CONTINUOUS"],["PYL_OBRA",8,"CONTINUOUS"],["EJE_ROLLO",4,"DASHED"],["COTAS",2,"CONTINUOUS"],["TEXTO",7,"CONTINUOUS"]],zt=n=>(Math.abs(n)<1e-9?0:n).toFixed(4),nf=n=>{let e=n*180/Math.PI%360;return e<0&&(e+=360),e},xo=class{constructor(){this.e=[],this.min=[1/0,1/0],this.max=[-1/0,-1/0],this.ox=0}ext(e,t){this.min=[Math.min(this.min[0],e),Math.min(this.min[1],t)],this.max=[Math.max(this.max[0],e),Math.max(this.max[1],t)]}linea(e,t,i,s,r){t+=this.ox,s+=this.ox,this.ext(t,i),this.ext(s,r),this.e.push("0","LINE","8",e,"10",zt(t),"20",zt(i),"30","0.0","11",zt(s),"21",zt(r),"31","0.0")}arco(e,t,i,s,r,a){t+=this.ox,this.ext(t-s,i-s),this.ext(t+s,i+s),this.e.push("0","ARC","8",e,"10",zt(t),"20",zt(i),"30","0.0","40",zt(s),"50",nf(r).toFixed(6),"51",nf(a).toFixed(6))}circulo(e,t,i,s){t+=this.ox,this.ext(t-s,i-s),this.ext(t+s,i+s),this.e.push("0","CIRCLE","8",e,"10",zt(t),"20",zt(i),"30","0.0","40",zt(s))}texto(e,t,i,s,r,a=!1,o=0){t+=this.ox,this.ext(t,i);let l=["0","TEXT","8",e,"10",zt(t),"20",zt(i),"30","0.0","40",zt(s),"1",r];o&&l.push("50",o.toFixed(3)),a&&l.push("72","1","11",zt(t),"21",zt(i),"31","0.0"),this.e.push(...l)}contorno(e,t){for(let i of t)i.t==="L"?this.linea(e,i.x0,i.y0,i.x1,i.y1):uo(i)>0?this.arco(e,i.cx,i.cy,i.r,i.a0,i.a1):this.arco(e,i.cx,i.cy,i.r,i.a1,i.a0)}cota(e,t,i,s,r,a=3.5){let o="COTAS";if(r==="h"){let c=i,[h,p]=e,[f,g]=t;this.linea(o,h,p,h,c+Math.sign(c-p)*2),this.linea(o,f,g,f,c+Math.sign(c-g)*2),this.linea(o,h,c,f,c),this.linea(o,h-2/2,c-2/2,h+2/2,c+2/2),this.linea(o,f-2/2,c-2/2,f+2/2,c+2/2),this.texto(o,(h+f)/2,c+1.5,a,s,!0)}else{let c=i,[h,p]=e,[f,g]=t;this.linea(o,h,p,c+Math.sign(c-h)*2,p),this.linea(o,f,g,c+Math.sign(c-f)*2,g),this.linea(o,c,p,c,g),this.linea(o,c-2/2,p-2/2,c+2/2,p+2/2),this.linea(o,c-2/2,g-2/2,c+2/2,g+2/2),this.texto(o,c-1.5,(p+g)/2,a,s,!0,90)}}documento(){let t=this.min.map(a=>a-5),i=this.max.map(a=>a+5),s=["0","SECTION","2","HEADER","9","$ACADVER","1","AC1009","9","$DWGCODEPAGE","3","ANSI_1252","9","$INSBASE","10","0.0","20","0.0","30","0.0","9","$EXTMIN","10",zt(t[0]),"20",zt(t[1]),"30","0.0","9","$EXTMAX","10",zt(i[0]),"20",zt(i[1]),"30","0.0","9","$LIMMIN","10",zt(t[0]),"20",zt(t[1]),"9","$LIMMAX","10",zt(i[0]),"20",zt(i[1]),"9","$LTSCALE","40","5.0","0","ENDSEC"],r=["0","SECTION","2","TABLES","0","TABLE","2","LTYPE","70","2","0","LTYPE","2","CONTINUOUS","70","0","3","Solid line","72","65","73","0","40","0.0","0","LTYPE","2","DASHED","70","0","3","__ __ __","72","65","73","2","40","0.75","49","0.5","49","-0.25","0","ENDTAB","0","TABLE","2","LAYER","70",String(tf.length+1),"0","LAYER","2","0","70","0","62","7","6","CONTINUOUS",...tf.flatMap(([a,o,l])=>["0","LAYER","2",a,"70","0","62",String(o),"6",l]),"0","ENDTAB","0","TABLE","2","STYLE","70","1","0","STYLE","2","STANDARD","70","0","40","0.0","41","1.0","50","0.0","71","0","42","2.5","3","txt","4","","0","ENDTAB","0","ENDSEC"];return[...s,...r,"0","SECTION","2","ENTITIES",...this.e,"0","ENDSEC","0","EOF"].join(`\r
`)+`\r
`}};function sf(n){let e=new Uint8Array(n.length);for(let t=0;t<n.length;t++){let i=n.charCodeAt(t);e[t]=i<256?i:63}return e}function rf(n,e,t={}){let i=new xo;return af(i,n,e,t),i.documento()}function dh(n,e={}){let t=new xo,i=0;for(let{sec:s,cfg:r,titulo:a}of n){let o=s.envolvente||{x0:0,x1:s.P};t.ox=i+20-o.x0;let l=af(t,s,r,{...e,titulo:a});i=t.ox+Math.max(l+80,o.x1+330)}return t.documento()}function af(n,e,t,{cotas:i=!0,pyl:s=!0,titulo:r=""}={}){for(let m of e.piezas){n.contorno(m.capa,m.contorno);for(let b of m.islas||[])n.contorno(m.capa,b)}let a=s?Zn(t,t.catalogoPlacas):null,o=e.envolvente||{x0:0,x1:e.P,y1:e.H},l=e.rec||{},c=o.y1;if(a){for(let m=0;m<a.capas;m++){let b=o.x0-m*a.espesor,A=o.x0-(m+1)*a.espesor;n.linea("PYL_OBRA",b,0,A,0),n.linea("PYL_OBRA",A,0,A,c),n.linea("PYL_OBRA",A,c,b,c)}n.texto("TEXTO",o.x0-a.espesorTotal/2,c/2,3,`PYL ${a.texto} (obra, solo c\xE1lculo)`,!0,90)}let{cx:h,cy:p,r:f}=e.rollo;if(n.circulo("EJE_ROLLO",h,p,f),n.linea("EJE_ROLLO",h-6,p,h+6,p),n.linea("EJE_ROLLO",h,p-6,h,p+6),n.texto("TEXTO",h,p-14,4,`\xD8 c\xE1mara rollo ${Nt(2*f)}`,!0),i){let{P:m,H:b,L:A}=e;n.cota([0,0],[m,0],-22,`${Nt(m)}`,"h"),n.cota([o.x1,0],[o.x1,b],o.x1+22,`${Nt(b)}`,"v"),(l.sup||l.int||l.ext)&&(n.cota([o.x0,0],[o.x1,0],-34,`total ${Nt(o.x1-o.x0)}`,"h"),n.cota([o.x1,0],[o.x1,c],o.x1+36,`total ${Nt(c)}`,"v"),l.sup&&n.cota([o.x1,b],[o.x1,c],o.x1+22,`${Nt(l.sup)}`,"v",3)),n.cota([0,p],[A,p],p+16,`${Nt(A)}`,"h",3);let E=e.ext??15;n.cota([m-E,p],[m,p],p+16,Nt(E),"h",3),n.cota([e.a,0],[e.b,0],-10,`abertura ${Nt(e.b-e.a)}`,"h",3)}n.texto("TEXTO",o.x0+2,c+10,5,"INTERIOR"),n.texto("TEXTO",o.x1-28,c+10,5,"EXTERIOR");let g=t.ancho+t.apoyoIzq+t.apoyoDer,_=[`AISLANTECH - Caj\xF3n t\xFAnel a medida - SECCI\xD3N TRANSVERSAL${r?" - "+r:""}`,`Profundidad ${e.P} mm \xB7 Pared interior ${e.L} mm \xB7 Altura ${e.H} mm \xB7 \xD8 c\xE1mara ${Nt(2*f)} mm`,`Longitud ${g} mm (hueco ${t.ancho} + apoyos ${t.apoyoIzq} / ${t.apoyoDer}) \xB7 Testeros OSB ${t.testero} mm`,`${t.referencia?"Ref.: "+t.referencia+" \xB7 ":""}Unidades: mm \xB7 Escala 1:1 \xB7 ${t.fecha||""}`];(l.sup||l.int||l.ext)&&_.splice(3,0,`Recrecidos EPS grafitado: superior ${l.sup||0} \xB7 interior ${l.int||0} \xB7 exterior ${l.ext||0} mm \xB7 secci\xF3n total ${Nt(o.x1-o.x0)} \xD7 ${Nt(c)} mm`),e.lamina&&e.lamina.espesor&&_.splice(3,0,`L\xE1mina ac\xFAstica de alta densidad ${e.lamina.espesor} mm en la cara de la pared interior (lado del rollo)`),e.grande&&_.push(`GRAN FORMATO - tapa ${Nt(e.formato.tapa)} mm (m\xEDn. ${Nt(e.formato.sup)} sobre el rollo) y pared exterior m\xEDn. ${Nt(e.ext)} mm`);let v=Pn(e,0);_.push(`Apoyos laterales: 2 x OSB ${ht.e} mm, ancho ${Nt(v.ancho)}${v.cabe?` \xB7 saliente central ${Nt(v.centro)} x ${ht.saliente} \xB7 rebajes ${ht.rebaje}`:" \xB7 SIN SALIENTE, no cabe"} \xB7 persiana ${Js[In(t)].toLowerCase()}`),e.catalogo||_.push("CONFIGURACI\xD3N PERSONALIZADA - pendiente de revisi\xF3n t\xE9cnica");let x=l.sup||l.int||l.ext?-46:-40;return _.forEach((m,b)=>n.texto("TEXTO",o.x0,x-b*7,4,m)),_g(n,e,t,o.x1+110,i)}function _g(n,e,t,i,s){let r="CORTE_TESTERO",a="CORTE_APOYO",{b:o,H:l}=e,c=(g,_)=>g.map(v=>v.t==="L"?{...v,x0:v.x0+_,x1:v.x1+_}:{...v,cx:v.cx+_});n.contorno(r,c(e.testero,i)),n.texto("TEXTO",i,l+10,5,`TESTERO \xB7 OSB ${t.testero} mm \xB7 2 uds. por caj\xF3n`),s&&(n.cota([i,0],[i+o,0],-22,Nt(o),"h"),n.cota([i,0],[i,l],i-16,Nt(l),"v"),n.cota([i+o,0],[i+o,ht.e],i+o+12,Nt(ht.e),"v",3));let h=i+o+90,p=t.apoyoIzq===t.apoyoDer?[["2 uds. por caj\xF3n",t.apoyoIzq]]:[["izquierdo \xB7 1 ud. por caj\xF3n",t.apoyoIzq],["derecho \xB7 1 ud. por caj\xF3n",t.apoyoDer]],f=0;for(let[g,_]of p){let v=Pn(e,_),x=v.pts.map(([A,E])=>[h+A-e.a,f+_+E]),m=f+v.largo,b=ht.rebaje;x.forEach((A,E)=>{let w=x[(E+1)%x.length];n.linea(a,A[0],A[1],w[0],w[1])}),n.texto("TEXTO",h,m+22,5,`APOYO ${g} \xB7 OSB ${ht.e} mm`),s&&(n.cota([h,f],[h+v.ancho,f],f-14,Nt(v.ancho),"h"),n.cota([h+v.ancho,f],[h+v.ancho,m],h+v.ancho+16,Nt(v.largo),"v"),v.cabe&&(n.cota([h,f],[h,f+_],h-12,Nt(_),"v",3),n.cota([h,f+_],[h+b,f+_],m+8,Nt(b),"h",3),n.cota([h+b,m],[h+v.ancho-b,m],m+8,Nt(v.centro),"h",3),n.cota([h+v.ancho-b,f+_],[h+v.ancho,f+_],m+8,Nt(b),"h",3))),f=m+60}return h+(e.b-e.a)+20}function Nt(n){return Number.isInteger(n)?String(n):n.toFixed(1).replace(".",",")}var yg="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz_$";function un(){let n=new Uint8Array(16);globalThis.crypto.getRandomValues(n),n[6]=n[6]&15|64,n[8]=n[8]&63|128;let e=0n;for(let i of n)e=e<<8n|BigInt(i);let t="";for(let i=0;i<22;i++)t=yg[Number(e&63n)]+t,e>>=6n;return t}function Vt(n){if(n==null)return"$";let e="";for(let t of String(n)){let i=t.codePointAt(0);t==="'"?e+="''":t==="\\"?e+="\\\\":i>=32&&i<=126?e+=t:i<=65535?e+="\\X2\\"+i.toString(16).toUpperCase().padStart(4,"0")+"\\X0\\":e+="\\X4\\"+i.toString(16).toUpperCase().padStart(8,"0")+"\\X0\\"}return`'${e}'`}function Mt(n){if(!Number.isFinite(n))throw new Error("IFC: n\xFAmero no v\xE1lido");let e=(Math.abs(n)<1e-9?0:n).toPrecision(12).replace(/0+$/,"").replace(/\.$/,".");return!e.includes(".")&&!e.includes("e")&&(e+="."),e.replace("e","E").replace(/\.E/,".E")}var fh=class{constructor(){this.l=[]}add(e){return this.l.push(e),`#${this.l.length}`}texto(e){return["ISO-10303-21;","HEADER;",...e,"ENDSEC;","DATA;",...this.l.map((t,i)=>`#${i+1}=${t};`),"ENDSEC;","END-ISO-10303-21;",""].join(`
`)}},vg={EPS:[.894,.906,.918],OSB:[.788,.635,.153],ACERO:[.663,.702,.741],ACUSTICA:[.365,.251,.216],NEOPOR:[.655,.678,.706]},bg={EPS:".INSULATION.",OSB:".USERDEFINED.",ACERO:".USERDEFINED.",ACUSTICA:".USERDEFINED.",NEOPOR:".INSULATION."},Sg={EPS:"$",OSB:"'Tablero OSB'",ACERO:"'Pieza de acero galvanizado'",ACUSTICA:"'L\xE1mina ac\xFAstica'",NEOPOR:"'Recrecido'"};function of(n,e={}){let t=new fh,i=e.lambdaFijos||{OSB:.13,ACERO:50},s=e.fecha||new Date,r=Math.floor(s.getTime()/1e3),a=(D,ze,ge)=>t.add(`IFCCARTESIANPOINT((${Mt(D)},${Mt(ze)},${Mt(ge)}))`),o=(D,ze)=>t.add(`IFCCARTESIANPOINT((${Mt(D)},${Mt(ze)}))`),l=(D,ze,ge)=>t.add(`IFCDIRECTION((${Mt(D)},${Mt(ze)},${Mt(ge)}))`),c=a(0,0,0),h=l(0,0,1),p=l(1,0,0),f=l(0,-1,0),g=(D=c,ze="$",ge="$")=>t.add(`IFCAXIS2PLACEMENT3D(${D},${ze},${ge})`),_=t.add("IFCORGANIZATION($,'AISLANTECH',$,$,$)"),v=t.add(`IFCPERSON($,${Vt("Presupuestador web")},$,$,$,$,$,$)`),x=t.add(`IFCPERSONANDORGANIZATION(${v},${_},$)`),m=t.add(`IFCAPPLICATION(${_},'2',${Vt("Presupuestador caj\xF3n t\xFAnel AISLANTECH")},'aislantech-cajon')`),b=t.add(`IFCOWNERHISTORY(${x},${m},$,.ADDED.,${r},$,$,${r})`),A=t.add("IFCSIUNIT(*,.LENGTHUNIT.,.MILLI.,.METRE.)"),E=t.add("IFCSIUNIT(*,.AREAUNIT.,$,.SQUARE_METRE.)"),w=t.add("IFCSIUNIT(*,.VOLUMEUNIT.,$,.CUBIC_METRE.)"),C=t.add("IFCSIUNIT(*,.PLANEANGLEUNIT.,$,.RADIAN.)"),y=t.add("IFCSIUNIT(*,.MASSUNIT.,.KILO.,.GRAM.)"),M=t.add("IFCSIUNIT(*,.THERMODYNAMICTEMPERATUREUNIT.,$,.DEGREE_CELSIUS.)"),L=t.add("IFCSIUNIT(*,.POWERUNIT.,$,.WATT.)"),N=t.add("IFCSIUNIT(*,.LENGTHUNIT.,$,.METRE.)"),H=t.add("IFCSIUNIT(*,.THERMODYNAMICTEMPERATUREUNIT.,$,.KELVIN.)"),V=(D,ze)=>t.add(`IFCDERIVEDUNITELEMENT(${D},${ze})`),j=t.add(`IFCDERIVEDUNIT((${V(L,1)},${V(N,-1)},${V(H,-1)}),.THERMALCONDUCTANCEUNIT.,$)`),U=t.add(`IFCDERIVEDUNIT((${V(L,1)},${V(N,-2)},${V(H,-1)}),.THERMALTRANSMITTANCEUNIT.,$)`),Z=t.add("IFCSIUNIT(*,.PRESSUREUNIT.,$,.PASCAL.)"),Y=t.add("IFCSIUNIT(*,.TIMEUNIT.,$,.SECOND.)"),J=t.add(`IFCDERIVEDUNIT((${V(N,1)},${V(Y,-1)}),.LINEARVELOCITYUNIT.,$)`),ue=t.add("IFCMONETARYUNIT('EUR')"),K=t.add(`IFCUNITASSIGNMENT((${[A,E,w,C,y,M,j,U,Z,Y,J,ue].join(",")}))`),ie=t.add(`IFCGEOMETRICREPRESENTATIONCONTEXT($,'Model',3,1.E-05,${g()},$)`),ce=t.add(`IFCGEOMETRICREPRESENTATIONSUBCONTEXT('Body','Model',*,*,*,*,${ie},$,.MODEL_VIEW.,$)`),Ie=t.add(`IFCPROJECT('${un()}',${b},${Vt(e.nombreProyecto||"Presupuesto caj\xF3n t\xFAnel")},${Vt("Generado por el presupuestador de caj\xF3n t\xFAnel a medida de AISLANTECH")},$,$,$,(${ie}),${K})`),Ge=t.add(`IFCLOCALPLACEMENT($,${g()})`),ae=t.add(`IFCSITE('${un()}',${b},'Emplazamiento',$,$,${Ge},$,$,.ELEMENT.,$,$,$,$,$)`),Ae=t.add(`IFCLOCALPLACEMENT(${Ge},${g()})`),we=t.add(`IFCBUILDING('${un()}',${b},'Edificio',$,$,${Ae},$,$,.ELEMENT.,$,$,$)`),Ne=t.add(`IFCLOCALPLACEMENT(${Ae},${g()})`),Me=t.add(`IFCBUILDINGSTOREY('${un()}',${b},'Planta',$,$,${Ne},$,$,.ELEMENT.,0.)`);t.add(`IFCRELAGGREGATES('${un()}',${b},$,$,${Ie},(${ae}))`),t.add(`IFCRELAGGREGATES('${un()}',${b},$,$,${ae},(${we}))`),t.add(`IFCRELAGGREGATES('${un()}',${b},$,$,${we},(${Me}))`);let Ve=new Map,ct=new Map,Fe=(D,ze,ge,Ke,Se)=>{let qe=`${D}|${ze}|${ge}`;if(Ve.has(qe))return Ve.get(qe);let Oe=t.add(`IFCMATERIAL(${Vt(ze)},$,${Vt(Ke)})`),$=[`IFCPROPERTYSINGLEVALUE('ThermalConductivity',$,IFCTHERMALCONDUCTIVITYMEASURE(${Mt(ge)}),$)`].map(u=>t.add(u));t.add(`IFCMATERIALPROPERTIES('Pset_MaterialThermal',$,(${$.join(",")}),${Oe})`),Se&&t.add(`IFCMATERIALPROPERTIES('Pset_MaterialCommon',$,(${t.add(`IFCPROPERTYSINGLEVALUE('MassDensity',$,IFCMASSDENSITYMEASURE(${Mt(Se)}),$)`)}),${Oe})`);let d={m:Oe,piezas:[],clave:D};return Ve.set(qe,d),d},Re=D=>{if(ct.has(D))return ct.get(D);let[ze,ge,Ke]=vg[D]||[.7,.7,.7],Se=t.add(`IFCSURFACESTYLE(${Vt(D)},.BOTH.,(${t.add(`IFCSURFACESTYLESHADING(${t.add(`IFCCOLOURRGB($,${Mt(ze)},${Mt(ge)},${Mt(Ke)})`)},0.)`)}))`);return ct.set(D,Se),Se},je=D=>{let ge=ln(D,.5).map(([Ke,Se])=>o(Ke,Se));return ge.push(ge[0]),t.add(`IFCPOLYLINE((${ge.join(",")}))`)},le=D=>t.add(`IFCPOLYLINE((${[...D,D[0]].map(([ze,ge])=>o(ze,ge)).join(",")}))`),be=(D,ze,ge,Ke)=>t.add(`IFCPOLYLINE((${[o(D,ze),o(ge,ze),o(ge,Ke),o(D,Ke),o(D,ze)].join(",")}))`),de=(D,ze,ge)=>t.add(`IFCEXTRUDEDAREASOLID(${D},${g(a(0,ge,0),f,p)},${l(0,0,1)},${Mt(ge-ze)})`),_e=(D,ze,ge)=>ze&&ze.length?t.add(`IFCARBITRARYPROFILEDEFWITHVOIDS(.AREA.,${Vt(ge)},${je(D)},(${ze.map(je).join(",")}))`):t.add(`IFCARBITRARYCLOSEDPROFILEDEF(.AREA.,${Vt(ge)},${je(D)})`),pe=(D,ze)=>{for(let ge of D)t.add(`IFCSTYLEDITEM(${ge},(${Re(ze)}),$)`);return t.add(`IFCPRODUCTDEFINITIONSHAPE($,$,(${t.add(`IFCSHAPEREPRESENTATION(${ce},'Body','SweptSolid',(${D.join(",")}))`)}))`)},me=(D,ze,ge)=>t.add(`IFCPROPERTYSINGLEVALUE(${Vt(D)},${ge?Vt(ge):"$"},${ze},$)`),Be=(D,ze,ge)=>{let Ke=t.add(`IFCPROPERTYSET('${un()}',${b},${Vt(D)},$,(${ge.join(",")}))`);t.add(`IFCRELDEFINESBYPROPERTIES('${un()}',${b},$,$,(${ze.join(",")}),${Ke})`)},ot=[],st=0;n.forEach((D,ze)=>{let{sec:ge,cfg:Ke,pre:Se,termico:qe}=D,Oe=Ke.ancho+Ke.apoyoIzq+Ke.apoyoDer,$=Ke.testero,d=0,u=Oe,S=["Caj\xF3n t\xFAnel",D.titulo,Ke.referencia].filter(Boolean).join(" \xB7 "),P=t.add(`IFCLOCALPLACEMENT(${Ne},${g(a(st,0,0))})`),T=ge.envolvente||{x0:0,x1:ge.P,y1:ge.H},F=ge.rec||{},k=!!(F.sup||F.int||F.ext);st+=T.x1-T.x0+600;let z=`P ${ge.P} \xD7 H ${ge.H} \xD7 L ${Oe} mm \xB7 pared interior ${ge.L} mm \xB7 \xD8 c\xE1mara ${+ge.rollo.D.toFixed(1)} mm${k?` \xB7 recrecidos sup. ${F.sup||0} / int. ${F.int||0} / ext. ${F.ext||0} mm (total ${T.x1-T.x0} \xD7 ${T.y1})`:""}`,O=t.add(`IFCELEMENTASSEMBLY('${un()}',${b},${Vt(S)},${Vt(z)},${Vt("Caj\xF3n t\xFAnel de persiana")},${P},$,${Vt(Ke.referencia||null)},.FACTORY.,.USERDEFINED.)`);ot.push(O);let ee=[],R=($e,Qe,St,Rt,Ct=null)=>{let Ot=t.add(`IFCLOCALPLACEMENT(${P},${g()})`),It=t.add(`IFCBUILDINGELEMENTPART('${un()}',${b},${Vt($e)},${Vt(Ct)},${Sg[Qe]},${Ot},${pe(Rt,Qe)},$,${bg[Qe]})`);return ee.push(It),St.piezas.push(It),It},G=D.lamina||{};for(let $e of ge.piezas){let Qe=po.includes($e.id),St=[de(_e($e.contorno,$e.islas,$e.nombre),Qe?d+$:d,Qe?u-$:u)],Rt;if($e.material==="EPS")Rt=Fe("EPS",D.matEPS.nombre,D.matEPS.lambda,"Aislamiento",D.matEPS.densidad);else if($e.material==="NEOPOR"){let Ct=D.matRec||D.matEPS;Rt=Fe("NEOPOR",Ct.nombre,Ct.lambda,"Aislamiento",Ct.densidad)}else $e.material==="OSB"?Rt=Fe("OSB","Tablero OSB",i.OSB,"Madera"):$e.material==="ACUSTICA"?Rt=Fe("ACUSTICA",`${G.nombre||"L\xE1mina ac\xFAstica de alta densidad"} (\u03BB provisional)`,G.lambda??.25,"Ac\xFAstico"):Rt=Fe("ACERO","Acero galvanizado",i.ACERO,"Acero",7850);if($e.id==="angulo"){let{lado:Ct,e:Ot}=on,It=ge.P,oi=ge.H,Sn=(fs,Ys,ro,Zs)=>t.add(`IFCEXTRUDEDAREASOLID(${t.add(`IFCARBITRARYCLOSEDPROFILEDEF(.AREA.,$,${be(fs,Ys,ro,Zs)})`)},${g()},${h},${Mt(oi)})`);St.push(Sn(It,d,It+Ot,d+Ct),Sn(It-Ct,d-Ot,It+Ot,d),Sn(It,u-Ct,It+Ot,u),Sn(It-Ct,u,It+Ot,u+Ot))}R($e.nombre,$e.material,Rt,St,$e.alojamiento?"Geometr\xEDa del alojamiento del perfil; la chapa de 0,5 mm va plegada dentro":null)}let W=Fe("OSB","Tablero OSB",i.OSB,"Madera"),he=()=>t.add(`IFCARBITRARYCLOSEDPROFILEDEF(.AREA.,'Testero',${je(ge.testero)})`);R(`Testero izquierdo OSB ${$} mm`,"OSB",W,[de(he(),d,d+$)]),R(`Testero derecho OSB ${$} mm`,"OSB",W,[de(he(),u-$,u)]),[["izquierdo",d+Ke.apoyoIzq,1,Ke.apoyoIzq],["derecho",u-Ke.apoyoDer,-1,Ke.apoyoDer]].forEach(([$e,Qe,St,Rt])=>{let Ct=Pn(ge,Rt).pts.map(([Ot,It])=>[Ot,Qe+St*It]);St<0&&Ct.reverse(),R(`Apoyo ${$e} OSB ${ht.e} mm`,"OSB",W,[t.add(`IFCEXTRUDEDAREASOLID(${t.add(`IFCARBITRARYCLOSEDPROFILEDEF(.AREA.,'Apoyo',${le(Ct)})`)},${g()},${h},${Mt(ht.e)})`)])}),t.add(`IFCRELAGGREGATES('${un()}',${b},$,$,${O},(${ee.join(",")}))`);let ne=$e=>`IFCPOSITIVELENGTHMEASURE(${Mt($e)})`,oe=$e=>`IFCLABEL(${Vt($e)})`,ve=$e=>`IFCTEXT(${Vt($e)})`,He=[me("Fabricante",oe("AISLANTECH")),me("Producto",oe("Caj\xF3n t\xFAnel a medida")),me("Referencia",oe(Ke.referencia||"\u2014")),me("TipoSeccion",oe(ge.catalogo?"Cat\xE1logo":`${ge.grande?"Gran formato":"Personalizada"} (requiere revisi\xF3n t\xE9cnica)`)),me("Profundidad",ne(ge.P)),me("Altura",ne(ge.H)),me("ParedInterior",ne(ge.L),"Espesor m\xEDnimo de la pared interior frente al rollo"),me("ParedExterior",ne(ge.ext??15),"Espesor m\xEDnimo de la pared exterior frente al rollo"),me("Serie",oe(ge.grande?"Gran formato (pared exterior \xD7 1,8 y tapa \xD7 1,5)":"Est\xE1ndar")),me("EspesorTapa",ne(ge.formato?ge.formato.tapa:40)),me("Longitud",ne(Oe)),me("AnchoHueco",ne(Ke.ancho)),me("ApoyoIzquierdo",ne(Ke.apoyoIzq)),me("ApoyoDerecho",ne(Ke.apoyoDer)),me("DiametroCamaraRollo",ne(ge.rollo.D)),me("AberturaInferior",ne(ge.b-ge.a)),me("Testeros",oe(`2 \xD7 OSB ${$} mm`)),me("MaterialAislante",oe(D.matEPS.nombre)),me("LambdaAislante",`IFCTHERMALCONDUCTIVITYMEASURE(${Mt(D.matEPS.lambda)})`),me("ApoyosLaterales",oe(`2 \xD7 OSB ${ht.e} mm con saliente de ${ht.saliente} mm`)),me("SalidaPersiana",oe(Js[In(Ke)])),me("PerfilesT",oe("2 \xD7 perfil T de acero galvanizado plegado 0,5 mm")),me("AnguloRefuerzo",oe(`${on.lado} \xD7 ${on.lado} mm acero galvanizado ${on.e} mm con pliegues de ${on.pliegue} mm`)),me("LaminaAcustica",oe(ge.lamina&&ge.lamina.espesor?`${G.nombre||"L\xE1mina ac\xFAstica de alta densidad"} ${ge.lamina.espesor} mm (cara del rollo, pared interior)`:"Sin l\xE1mina")),me("Recrecidos",oe(k?`${(D.matRec||D.matEPS).nombre}: superior ${F.sup||0} \xB7 interior ${F.int||0} \xB7 exterior ${F.ext||0} mm`:"Sin recrecidos"),"Tacos pegados al caj\xF3n en toda su longitud"),...k?[me("AnchoTotalSeccion",ne(T.x1-T.x0),"Profundidad con recrecidos"),me("AltoTotalSeccion",ne(T.y1),"Altura con recrecido superior")]:[],me("PlacaYesoEnCalculo",`IFCBOOLEAN(${D.placa?".T.":".F."})`,"Placa de yeso de obra considerada solo en el c\xE1lculo; no se suministra"),...D.placa?[me("PlacaYeso",oe(`${D.placa.texto} \xB7 ${D.placa.masa} kg/m\xB2 \xB7 \u03BB ${D.placa.lambda}`),"Obra; no forma parte del suministro")]:[],me("Cantidad",`IFCCOUNTMEASURE(${Math.max(1,Math.floor(Ke.cantidad||1))})`)];Se&&He.push(me("PrecioUnitarioSinIVA",`IFCMONETARYMEASURE(${Mt(Se.unidad)})`,"Orientativo, sujeto a revisi\xF3n t\xE9cnica")),Be("Pset_AislantechCajonTunel",[O],He);let fe=e.condiciones||{},Le=qe?[me("ThermalTransmittance",`IFCTHERMALTRANSMITTANCEMEASURE(${Mt(+qe.U.toFixed(3))})`,"Usb del caj\xF3n aislado (EN ISO 10077-2)"),me("L2D",`IFCREAL(${Mt(+qe.L2D.toFixed(4))})`,"Coeficiente de acoplamiento t\xE9rmico 2D, W/(m\xB7K)"),me("fRsi",`IFCPOSITIVERATIOMEASURE(${Mt(+qe.fRsi.toFixed(3))})`,`EN ISO 13788 \xB7 Rsi 0,25 \xB7 criterio \u2265 ${qe.fRsiMin??fe.fRsiMin??.7}`),me("CumpleFRsi",`IFCBOOLEAN(${qe.cumpleFRsi?".T.":".F."})`),me("TsiMin",`IFCTHERMODYNAMICTEMPERATUREMEASURE(${Mt(+qe.tsiMin.toFixed(2))})`,`\u03B8i ${qe.ti} \xB0C / \u03B8e ${qe.te} \xB0C`),me("Metodo",ve(`Diferencias finitas 2D, n\xFAcleo Aislantherm ${qe.version||e.nucleo||""}; caj\xF3n aislado, base y coronaci\xF3n adiab\xE1ticas`))]:[me("Estado",oe("Sin calcular"),"Calcula la t\xE9rmica en el presupuestador antes de exportar")];Be("Pset_AislantechCajonTermico",[O],Le);let ke=D.persiana;if(ke){let $e=Rt=>`IFCBOOLEAN(${Rt?".T.":".F."})`,Qe=ke.viento,St=[me("AltoHueco",ne(ke.alto)),me("SistemaLama",oe(ke.sistema)),me("DiametroEje",ne(ke.eje)),me("DiametroRollo",ne(+ke.D.toFixed(1)),"Persiana subida, \u221A(eje\xB2 + k \xB7 alto); estimaci\xF3n"),me("RolloCabeEnCamara",$e(ke.cabe)),me("Estado",oe({ok:"Cumple",panos:`Necesita ${Qe&&Qe.panos} pa\xF1os`,consultar:"Fuera de la tabla ensayada: consultar","no-cabe":"El rollo no cabe en la c\xE1mara"}[ke.estado]))];Qe&&St.push(me("ZonaEolica",oe(Qe.zona),"CTE DB-SE-AE, Anejo D, Figura D.1"),me("VelocidadBasica",`IFCLINEARVELOCITYMEASURE(${Mt(Qe.vb)})`),me("GradoAspereza",oe(Qe.entorno)),me("AlturaReferencia",ne(Qe.altura*1e3),"Altura del hueco m\xE1s alto de la obra"),me("PresionViento",`IFCPRESSUREMEASURE(${Mt(Math.round(Qe.pa))})`,`p = \xBD\xB71,25\xB7vb\xB2\xB7ce\xB7Cp, Cp ${D.cp??.18}`),me("ClaseVientoRequerida",oe(Qe.clase||"< V2"),"UNE-EN 13659"),...Qe.fuera?[]:[me("AnchoMaximoPano",ne(Math.round(Qe.anchoMax))),me("NumeroPanos",`IFCCOUNTMEASURE(${Qe.panos})`)]),ke.estado!=="ok"&&ke.alternativa&&St.push(me("SistemaAlternativo",oe(`${ke.alternativa.sistema} \xB7 eje \xD8 ${ke.alternativa.eje}`))),Be("Pset_AislantechPersiana",[O],St)}let xe=Se&&Se.medidas;if(xe){let $e=[t.add(`IFCQUANTITYLENGTH('Longitud',$,$,${Mt(Oe)},$)`),t.add(`IFCQUANTITYVOLUME('VolumenAislante',$,$,${Mt(xe.volEPS)},$)`),t.add(`IFCQUANTITYAREA('SuperficieTesteros',$,$,${Mt(xe.m2Testeros)},$)`),t.add(`IFCQUANTITYLENGTH('LongitudPerfilesT',$,$,${Mt(xe.mlPerfiles*1e3)},$)`),t.add(`IFCQUANTITYLENGTH('LongitudAngulo',$,$,${Mt(xe.mlAngulo*1e3)},$)`)];xe.m2Lamina>0&&$e.push(t.add(`IFCQUANTITYAREA('SuperficieLaminaAcustica',$,$,${Mt(xe.m2Lamina)},$)`)),xe.volRecrecido>0&&$e.push(t.add(`IFCQUANTITYVOLUME('VolumenRecrecidos',$,$,${Mt(xe.volRecrecido)},$)`));let Qe=t.add(`IFCELEMENTQUANTITY('${un()}',${b},'Qto_AislantechCajonTunel',$,$,(${$e.join(",")}))`);t.add(`IFCRELDEFINESBYPROPERTIES('${un()}',${b},$,$,(${O}),${Qe})`)}}),t.add(`IFCRELCONTAINEDINSPATIALSTRUCTURE('${un()}',${b},$,$,(${ot.join(",")}),${Me})`);for(let{m:D,piezas:ze}of Ve.values())ze.length&&t.add(`IFCRELASSOCIATESMATERIAL('${un()}',${b},$,$,(${ze.join(",")}),${D})`);let mt=s.toISOString().slice(0,19);return t.texto(["FILE_DESCRIPTION(('ViewDefinition [ReferenceView_V1.2]'),'2;1');",`FILE_NAME(${Vt(e.nombreArchivo||"cajon_tunel.ifc")},'${mt}',(''),('AISLANTECH'),'Presupuestador cajon tunel','Presupuestador cajon tunel AISLANTECH','');`,"FILE_SCHEMA(('IFC4'));"])}function En(n,e){return(n.materiales||[]).find(t=>t.id===e)||(n.materiales||[])[0]}function vs(n){return En(n,(n.recrecido||{}).material||"eps_g")}function ph(n,e){let t=e.ancho+e.apoyoIzq+e.apoyoDer,i=e.testero,s={};for(let c of n.piezas)s[c.id]=mo(c);let r=n.piezas.filter(c=>c.recrecido),a=Math.abs(tr(ln(n.testero,.2))),o=t-2*i,l=c=>c/1e9;return{longitud:t,volEPS:l(s.paredExt*t+(s.paredInt+s.tapa)*o),mlInserto:t/1e3,nPerfiles:n.piezas.some(c=>c.id==="perfilTInt")?2:1,mlPerfiles:(t+(n.piezas.some(c=>c.id==="perfilTInt")?o:0))/1e3,mlAngulo:(t+2*n.H)/1e3,m2Testeros:2*a/1e6,m2Apoyos:Vd(n,e),volRecrecido:l(r.reduce((c,h)=>c+s[h.id],0)*t),mlRecrecido:r.length*t/1e3,m2Lamina:n.lamina&&n.lamina.espesor?n.lamina.desarrollo*o/1e6:0,areaSeccion:{...s,testero:a}}}function _o(n,e,t){let i=ph(n,e),s=En(t,e.material),r=Math.max(1,Math.floor(e.cantidad||1)),a=[],o=(b,A,E,w)=>a.push({concepto:b,cant:A,ud:E,precio:w,importe:A*w});if(o(`${s.nombre} (paredes y tapa)`,i.volEPS,"m\xB3",s.precio_m3??t.eps_m3),o("Inserto OSB 9 \xD7 40 mm",i.mlInserto,"m",t.osbInserto_ml),o(`Perfiles T acero galvanizado 0,5 mm (${i.nPerfiles} ud${i.nPerfiles>1?"s":""}.)`,i.mlPerfiles,"m",t.perfilT_ml??t.pvcPerfil_ml),o(`\xC1ngulo de refuerzo ${on.lado} \xD7 ${on.lado} acero galvanizado`,i.mlAngulo,"m",t.angulo_ml??0),o(`Testeros OSB ${e.testero} mm (2 uds.)`,i.m2Testeros,"m\xB2",t.testero_m2[e.testero]),o(`Apoyos laterales OSB ${ht.e} mm (2 uds.)`,i.m2Apoyos,"m\xB2",t.testero_m2[15]),o("Corte CNC y montaje",i.longitud/1e3,"m",t.manoObra_ml),o("Preparaci\xF3n de pedido",1,"ud",t.fijoUnidad),i.m2Lamina>0){let b=t.laminaAcustica||{},A=n.lamina.espesor;o(`${b.nombre||"L\xE1mina ac\xFAstica de alta densidad"} ${A} mm`,i.m2Lamina,"m\xB2",(b.precio_m2||{})[A]??0)}if(i.volRecrecido>0){let b=vs(t),A=n.rec,E=[A.sup&&`sup. ${A.sup}`,A.int&&`int. ${A.int}`,A.ext&&`ext. ${A.ext}`].filter(Boolean).join(" \xB7 ");o(`Recrecidos ${b.nombre} (${E} mm)`,i.volRecrecido,"m\xB3",b.precio_m3??t.eps_m3),o("Corte y pegado de recrecidos",i.mlRecrecido,"m",t.recrecido_ml??0)}let l=a.reduce((b,A)=>b+A.importe,0),c=!n.catalogo&&t.recargoPersonalizada>0?t.recargoPersonalizada:0,h=ys(l*t.coeficienteVenta*(1+c)),p=Math.max(0,Math.min(6,Math.floor(Number(e.nCartelas)||0))),f=t.flecha||{},g=n.H+(n.rec&&n.rec.sup||0)+20>(f.cartelaAltaDesde??300),_=g&&typeof f.cartelaAlta_ud=="number"&&typeof f.cartela_ud=="number"?f.cartelaAlta_ud:f.cartela_ud,v=typeof _=="number"&&_>=0,x={alta:g,porCajon:p,total:p*r,unidad:v?_:null,importe:v?ys(p*r*_):0,pendiente:p>0&&!v},m=ys(h*r+x.importe);return{medidas:i,lineas:a,coste:l,recargo:c,unidad:h,cantidad:r,base:m,cartelas:x,moneda:t.moneda}}function lf(n,e){let t=a=>typeof a=="number"&&Number.isFinite(a)?a:void 0,i={eps_g:t(e.eps_g_m3),eps:t(e.eps_m3)};n.materiales=(n.materiales||[]).map(a=>i[a.id]!==void 0?{...a,precio_m3:i[a.id]}:a);for(let a of["osbInserto_ml","perfilT_ml","angulo_ml","manoObra_ml","fijoUnidad","recrecido_ml","coeficienteVenta","recargoPersonalizada","envioBarcelonaMinimo"])t(e[a])!==void 0&&(n[a]=e[a]);n.testero_m2={...n.testero_m2,...t(e.testero15_m2)!==void 0?{15:e.testero15_m2}:{},...t(e.testero9_m2)!==void 0?{9:e.testero9_m2}:{}};let s=n.laminaAcustica||(n.laminaAcustica={precio_m2:{}}),r={};for(let a of[3,4,5])t(e[`lamina${a}_m2`])!==void 0&&(r[a]=e[`lamina${a}_m2`]);return s.precio_m2={...s.precio_m2||{},...r},n}var mh={barcelona:"Env\xEDo gratuito a la provincia de Barcelona",taller:"Recogida en taller (Caldes d'Estrac)",consultar:"Transporte a consultar"};var Mg=2e3,gh=n=>n.envioBarcelonaMinimo??Mg,xh=n=>/^08\d{3}$/.test(String(n??"").trim());function _h(n,e,t,i){if(!mh[n])return"Modo de entrega no v\xE1lido.";if(n!=="barcelona")return"";let s=gh(i);return e<s?`El env\xEDo gratuito a la provincia de Barcelona es para pedidos desde ${s.toLocaleString("es-ES")} \u20AC sin IVA.`:t!==void 0&&!xh(t)?"El env\xEDo gratuito es solo para la provincia de Barcelona (c\xF3digos postales 08xxx).":""}function cf(n,e,t){let s=ys(n.reduce((r,a)=>r+a,0));return{subtotal:s,portes:0,...yo([s,0],e)}}function yo(n,e){let t=ys(n.reduce((s,r)=>s+r,0)),i=ys(t*e.iva);return{base:t,iva:i,total:ys(t+i)}}var ys=n=>Math.round(n*100)/100;function vo(n,e){let t=[],i=(o,l,c,h)=>{(!Number.isFinite(o)||o<c||o>h)&&t.push(`${l}: entre ${c} y ${h} mm`)};i(n.ancho,"Ancho del hueco",e.anchoMin,e.anchoMax),i(n.apoyoIzq,"Apoyo izquierdo",e.apoyoMin,e.apoyoMax),i(n.apoyoDer,"Apoyo derecho",e.apoyoMin,e.apoyoMax);let s=n.ancho+n.apoyoIzq+n.apoyoDer;Number.isFinite(s)&&s>e.longitudMax&&t.push(`Longitud total ${s} mm: supera el m\xE1ximo de fabricaci\xF3n (${e.longitudMax} mm)`);let r=e.recrecidoMin??Wi.min,a=e.recrecidoMax??Wi.max;for(let[o,l]of[["recSup","Recrecido superior"],["recInt","Recrecido interior"],["recExt","Recrecido exterior"]]){let c=n[o]??0;c===0||Number.isFinite(c)&&c>=r&&c<=a||t.push(`${l}: 0 (sin recrecido) o entre ${r} y ${a} mm`)}return n.personalizada?t.push(...lh(n)):_s(n.P,n.L)||t.push(`Profundidad ${n.P} mm con pared interior ${n.L} mm: combinaci\xF3n no disponible en cat\xE1logo`),t.push(...oh(n)),n.cantidad>=1&&n.cantidad<=e.cantidadMax||t.push(`Cantidad: entre 1 y ${e.cantidadMax}`),t}var Eg="aislantech.co2.importar",bo=7850,bs={epsGrafitado:"eps_grafitado",epsBlanco:"eps_blanco",osb:"osb_panel",acero:"acero_galvanizado_chapa",lamina:"lamina_acustica_alta_densidad"},hf=n=>/grafit/i.test(n.nombre||"")||n.id==="eps_g"?bs.epsGrafitado:bs.epsBlanco,uf=n=>Math.round(n*1e4)/1e4,Ag=1;function df(n){return n?(Math.abs(tr(ln(n.contorno,.2)))-(n.islas||[]).reduce((t,i)=>t+Math.abs(tr(ln(i,.2))),0))*on.e/Ag:0}function ff(n,e,t){let i=ph(n,e),s=i.areaSeccion,r=i.longitud/1e3,a=(i.longitud-2*e.testero)/1e3,o=n.H/1e3,l=t.acustica||{},c=m=>m&&m.densidad>0?m.densidad:l.densidadEPS||20,h=l.densidadOSB||600,p=(t.laminaAcustica||{}).densidad||1600,f=En(t,e.material),g=vs(t),_=m=>n.piezas.find(b=>b.id===m),v=[],x=(m,b,A,E,w)=>{(A>0||E>0)&&v.push({materialId:m,nombre:b,kgM:A,kgFijo:E,kg:A*r+E,densidad:w})};return x(hf(f),`${f.nombre} (paredes y tapa)`,i.volEPS*c(f)/r,0,c(f)),x(hf(g),`${g.nombre} (recrecidos)`,i.volRecrecido*c(g)/r,0,c(g)),x(bs.osb,"OSB (inserto, testeros y apoyos)",(s.inserto||0)/1e6*h,(i.m2Testeros*e.testero+i.m2Apoyos*ht.e)/1e3*h,h),x(bs.acero,"Acero galvanizado (perfiles T y \xE1ngulo)",(df(_("perfilTInt"))*a+df(_("perfilTExt"))*r+(s.angulo||0)*r)/1e6*bo/r,(s.angulo||0)*2*o/1e6*bo,bo),x(bs.lamina,`L\xE1mina ac\xFAstica ${e.lamina||0} mm`,i.m2Lamina*(e.lamina||0)/1e3*p/r,0,p),{longitud:i.longitud,filas:v,total:v.reduce((m,b)=>m+b.kg,0)}}function pf(n,e,t){let i=ff(n,e,t),s=`P${n.P}_L${n.L}_H${n.H}_${i.longitud}mm`,r=String(e.referencia||"").trim(),a=`aislantech_cajon_${s}${e.lamina?`_lam${e.lamina}`:""}${r?"_"+r:""}`.replace(/[^A-Za-z0-9_-]+/g,"_").slice(0,80),o=`Caj\xF3n t\xFAnel ${n.P} \xD7 ${n.H} \xD7 ${i.longitud} mm${e.lamina?` \xB7 l\xE1mina ${e.lamina} mm`:""}${r?` \xB7 ${r}`:""}`,l=`Caj\xF3n t\xFAnel de Aislantech (pared interior ${n.L} mm, longitud ${i.longitud} mm con apoyos). Masas de la geometr\xEDa del presupuestador: EPS ${i.filas[0].densidad} kg/m\xB3, OSB ${i.filas.find(h=>h.materialId===bs.osb).densidad} kg/m\xB3, acero ${bo} kg/m\xB3${e.lamina?`, l\xE1mina ${i.filas.find(h=>h.materialId===bs.lamina).densidad} kg/m\xB3 (orientativa)`:""}. Sin placa de yeso (de obra), cola, tornillos ni embalaje.`;return{sistemas:[{id:a,nombre:o,descripcion:l.slice(0,400),imagenVertical:"",imagenHorizontal:"",materiales:i.filas.map(h=>({materialId:h.materialId,pesoML_Vertical:0,pesoML_Horizontal:uf(h.kgM),pesoFijo:uf(h.kgFijo)}))}],seleccionar:a,producto:{tipo:"cajon",anchoCajon:i.longitud/1e3},origen:"Aislantech \xB7 presupuestador de caj\xF3n t\xFAnel",fecha:new Date().toISOString()}}function mf(n,e){try{localStorage.setItem(Eg,JSON.stringify(n))}catch{alert("No se ha podido preparar el c\xE1lculo: el navegador no deja guardar datos (modo privado).");return}window.open(`${e}?importar=1`,"_blank","noopener")}var Tg={eps_grafitado:3.5,eps_blanco:3.5,osb_panel:.418,acero_galvanizado_chapa:2.7,lamina_acustica_alta_densidad:1.51};function So(n,e,t){let i=ff(n,e,t),s=i.filas.map(r=>({...r,co2:r.kg*(Tg[r.materialId]??NaN)}));return{kg:i.total,co2:s.reduce((r,a)=>r+a.co2,0),filas:s}}var wg={densidadEPS:20,densidadOSB:600,pyl_kg_m2:8.6,densidadLamina:1600,A0:10,masaMinimaFiable:5},gf=n=>Math.max(0,n<=150?16.6*Math.log10(n)+5:36.5*Math.log10(n)-38.5);function nr(n,e,t={}){let i={...wg,...t},s=n.H,r=n.yTapa??s-40,a=n.piezas.find(w=>w.id==="paredInt"),o=mo(a)/s,l=n.rec&&n.rec.int||0,c=(i.densidadRecrecido??i.densidadEPS)*l/1e3,h=i.densidadEPS*o/1e3+c,p=e.pyl?i.masaPlaca??i.pyl_kg_m2:0,f=n.lamina&&n.lamina.espesor||0,g=i.densidadLamina*f/1e3,_=h+g+p,v=h+i.densidadOSB*9/1e3+p,x=(f&&n.lamina.yMax?n.lamina.yMax:r)/s,m=gf(_),b=gf(v),A=-10*Math.log10(x*10**(-m/10)+(1-x)*10**(-b/10)),E=s*(e.ancho+e.apoyoIzq+e.apoyoDer)/1e6;return{RA:A,rInf:m,rSup:b,mInf:_,mSup:v,S:E,Dne:A+10*Math.log10(i.A0/E),fiable:_>=i.masaMinimaFiable,lamina:f,pyl:!!e.pyl,mPyl:p,mRec:c}}var xf="Valor orientativo, calculado por inferencia: ley de masa emp\xEDrica del DB-HR (RA = 16,6\xB7log m + 5) sobre la pared interior del caj\xF3n y normalizaci\xF3n a 10 m\xB2 para elementos peque\xF1os. No es un ensayo: no sustituye al Dn,e,w (C; Ctr) medido seg\xFAn UNE-EN ISO 10140-2 y UNE-EN ISO 717-1, ni sirve para justificar el DB-HR, que pide el Dn,e,Atr de ensayo. No tiene en cuenta rendijas, juntas, testeros, transmisiones por la obra ni la rigidez del EPS. En la pr\xE1ctica, la estanqueidad de las juntas suele decidir el aislamiento real.";function yh(n,e){let t=En(e,n.material).densidad,i=Zn(n,e.placasYeso||{}),s=e.laminaAcustica||{},r=vs(e);return{...e.acustica||{},...s.densidad?{densidadLamina:s.densidad}:{},...t>0?{densidadEPS:t}:{},...i?{masaPlaca:i.masa}:{},...r.densidad>0?{densidadRecrecido:r.densidad}:{}}}function _f(n,e,t){let i=null,s=null;try{let r=nr(n,e,yh(e,t));i={Dne:r.Dne,RA:r.RA,fiable:r.fiable,mInf:r.mInf,lamina:r.lamina,pyl:r.pyl}}catch{i=null}try{let r=So(n,e,t);s=Number.isFinite(r.co2)?r:null}catch{s=null}return{acustica:i,co2:s}}var Cg={EPS:"#e4e7ea",OSB:"#d8b43a",ACERO:"#6f7b86",ACUSTICA:"#5d4037",NEOPOR:"#b0b6bd"},ji=n=>(Number.isInteger(n)?n:+n.toFixed(1)).toString().replace(".",",");function Mo(n,e,t){let i=Zn(e,t),s=i?i.espesorTotal:0,{P:r,H:a}=n,o=n.envolvente||{x0:0,x1:r,y1:a},l=n.rec||{},c=!!(l.sup||l.int||l.ext),h=42,p=i?s+2:0,f=c?22:0,g=o.y1,_=[o.x0-h-p,-h,o.x1-o.x0+2*h+p+f,g+2*h+8+f],v=y=>g-y,x=y=>"M"+ln(y,.4).map(([M,L])=>`${M.toFixed(2)},${v(L).toFixed(2)}`).join("L")+"Z",m=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${_.join(" ")}" class="svg-seccion" role="img" aria-label="Secci\xF3n transversal del caj\xF3n">`;if(m+='<defs><pattern id="tramaPyl" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="4" stroke="#bbb" stroke-width="1"/></pattern></defs>',i)for(let y=0;y<i.capas;y++)m+=`<rect x="${o.x0-(y+1)*i.espesor}" y="0" width="${i.espesor}" height="${g}" fill="url(#tramaPyl)" stroke="#999" stroke-width=".5"><title>Placa de yeso ${i.texto} (obra; solo c\xE1lculo, no se suministra)</title></rect>`;let{cx:b,cy:A,r:E}=n.rollo;for(let y of n.piezas){m+=`<path d="${x(y.contorno)}" fill="${Cg[y.material]}" stroke="#333" stroke-width=".45"><title>${y.nombre} (${y.material})</title></path>`;for(let M of y.islas||[])m+=`<path d="${x(M)}" fill="none" stroke="#333" stroke-width=".3"/>`}m+=`<circle cx="${b}" cy="${v(A)}" r="${E}" fill="none" stroke="#1976d2" stroke-width=".5" stroke-dasharray="4 2"/>`,m+=`<text x="${b}" y="${v(A)+4}" class="t-diam" text-anchor="middle">\xD8 ${ji(2*E)}</text>`;let w=(y,M,L,N)=>`<g class="cota"><line x1="${y}" y1="${L}" x2="${M}" y2="${L}"/><line x1="${y}" y1="${L-4}" x2="${y}" y2="${L+4}"/><line x1="${M}" y1="${L-4}" x2="${M}" y2="${L+4}"/><text x="${(y+M)/2}" y="${L-3}" text-anchor="middle">${N}</text></g>`,C=(y,M,L,N)=>`<g class="cota"><line x1="${L}" y1="${y}" x2="${L}" y2="${M}"/><line x1="${L-4}" y1="${y}" x2="${L+4}" y2="${y}"/><line x1="${L-4}" y1="${M}" x2="${L+4}" y2="${M}"/><text x="${L+5}" y="${(y+M)/2}" transform="rotate(90 ${L+5} ${(y+M)/2})" text-anchor="middle">${N}</text></g>`;return m+=w(0,r,v(0)+26,ji(r)),m+=C(v(a),v(0),o.x1+18,ji(a)),c&&(m+=w(o.x0,o.x1,v(0)+46,"total "+ji(o.x1-o.x0)),m+=C(v(g),v(0),o.x1+40,"total "+ji(g)),l.sup&&(m+=C(v(g),v(a),o.x1+18,ji(l.sup)))),m+=w(0,n.L,v(A)-8,ji(n.L)),m+=w(n.a,n.b,v(0)+12,"abertura "+ji(n.b-n.a)),m+=`<text x="${o.x0}" y="${-h+16}" class="t-lado int">INTERIOR</text><text x="${o.x1}" y="${-h+16}" text-anchor="end" class="t-lado ext">EXTERIOR</text>`,m+"</svg>"}var vh=n=>{try{return decodeURIComponent(n.replace(/\+/g," "))}catch{return n}};function Eo(n,e="lineas"){let t=String(n||"").replace(/^[#?]/,"");for(let i of t.split("&")){let s=i.indexOf("=");if(s>0&&i.slice(0,s)===e)return i.slice(s+1)}return null}function yf(n){if(n==null)return[];let e=String(n).trim();return!e.includes(":")&&/%3A/i.test(e)&&(e=vh(e)),e.split(";").map(t=>t.trim()).filter(Boolean).slice(0,51).map(t=>{let i=new URLSearchParams;for(let s of t.split(",")){let r=s.indexOf(":");r>0&&i.set(vh(s.slice(0,r)).trim(),vh(s.slice(r+1)).trim())}return i})}var ss={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},rs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},np=0,su=1,ip=2;var La=1,sp=2,Pr=3,as=0,bn=1,jn=2,Ps=0,Lr=1,ru=2,au=3,ou=4,rp=5;var Ls=100,ap=101,op=102,lp=103,cp=104,hp=200,up=201,dp=202,fp=203,lu=204,cu=205,pp=206,mp=207,gp=208,xp=209,_p=210,yp=211,vp=212,bp=213,Sp=214,el=0,tl=1,nl=2,_r=3,il=4,sl=5,rl=6,al=7,hu=0,Mp=1,Ep=2,pi=0,uu=1,du=2,fu=3,pu=4,mu=5,gu=6,xu=7;var _u=300,Ns=301,Nr=302,zl=303,kl=304,ol=1e3,hi=1001,ll=1002,nn=1003,Ap=1004;var Na=1005;var yn=1006,$l=1007;var Oi=1008;var wn=1009,yu=1010,vu=1011,Dr=1012,Vl=1013,ni=1014,ii=1015,si=1016,Gl=1017,Hl=1018,Ds=1020,bu=35902,Su=35899,Mu=1021,Eu=1022,ri=1023,Pi=1026,Ui=1027,Au=1028,Wl=1029,os=1030,jl=1031;var ql=1033,Da=33776,Oa=33777,Ua=33778,Fa=33779,Xl=35840,Yl=35841,Zl=35842,Jl=35843,Kl=36196,Ql=37492,ec=37496,tc=37488,nc=37489,Ba=37490,ic=37491,sc=37808,rc=37809,ac=37810,oc=37811,lc=37812,cc=37813,hc=37814,uc=37815,dc=37816,fc=37817,pc=37818,mc=37819,gc=37820,xc=37821,_c=36492,yc=36494,vc=36495,bc=36283,Sc=36284,za=36285,Mc=36286;var ta=2300,cl=2301,Ko=2302,jh=2303,qh=2400,Xh=2401,Yh=2402;var Tp=3200;var Ec=0,wp=1,Fi="",Dn="srgb",na="srgb-linear",ia="linear",Tt="srgb";var Qo=7680;var Cp=519,Rp=512,Ip=513,Pp=514,Tu=515,Lp=516,Np=517,wu=518,Cu=519,Dp=35044;var Ru="300 es",$n=2e3,yr=2001;function Rg(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ig(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function sa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Op(){let n=sa("canvas");return n.style.display="block",n}var vf={},vr=null;function Iu(...n){let e="THREE."+n.shift();vr?vr("log",e,...n):console.log(e,...n)}function Up(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function nt(...n){n=Up(n);let e="THREE."+n.shift();if(vr)vr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function it(...n){n=Up(n);let e="THREE."+n.shift();if(vr)vr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Jr(...n){let e=n.join(" ");e in vf||(vf[e]=!0,nt(...n))}function Fp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Bp={[el]:el,[nl]:rl,[il]:il,[_r]:sl,[tl]:tl,[rl]:nl,[al]:al,[sl]:_r},ei=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bf=1234567,gr=Math.PI/180,br=180/Math.PI;function Os(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]).toLowerCase()}function dt(n,e,t){return Math.max(e,Math.min(t,n))}function Pu(n,e){return(n%e+e)%e}function Pg(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Lg(n,e,t){return n!==e?(t-n)/(e-n):0}function Kr(n,e,t){return(1-t)*n+t*e}function Ng(n,e,t,i){return Kr(n,e,1-Math.exp(-t*i))}function Dg(n,e=1){return e-Math.abs(Pu(n,e*2)-e)}function Og(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Ug(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Fg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Bg(n,e){return n+Math.random()*(e-n)}function zg(n){return n*(.5-Math.random())}function kg(n){n!==void 0&&(bf=n);let e=bf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function $g(n){return n*gr}function Vg(n){return n*br}function Gg(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Hg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Lu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Wg(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),p=r((e-i)/2),f=a((e-i)/2),g=r((i-e)/2),_=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*p,l*f,o*c);break;case"YZY":n.set(l*f,o*h,l*p,o*c);break;case"ZXZ":n.set(l*p,l*f,o*h,o*c);break;case"XZX":n.set(o*h,l*_,l*g,o*c);break;case"YXY":n.set(l*g,o*h,l*_,o*c);break;case"ZYZ":n.set(l*_,l*g,o*h,o*c);break;default:nt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Nu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function zp(n,e){if(e.constructor===Float32Array)return n;let t=Nu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function kp(n,e){if(e.constructor===Float32Array)return n;let t=Nu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Us={DEG2RAD:gr,RAD2DEG:br,generateUUID:Os,clamp:dt,euclideanModulo:Pu,mapLinear:Pg,inverseLerp:Lg,lerp:Kr,damp:Ng,pingpong:Dg,smoothstep:Og,smootherstep:Ug,randInt:Fg,randFloat:Bg,randFloatSpread:zg,seededRandom:kg,degToRad:$g,radToDeg:Vg,isPowerOfTwo:Gg,ceilPowerOfTwo:Hg,floorPowerOfTwo:Lu,setQuaternionFromProperEuler:Wg,normalize:kp,denormalize:zp},zu=class zu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};zu.prototype.isVector2=!0;var ye=zu,On=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],p=i[s+3],f=r[a+0],g=r[a+1],_=r[a+2],v=r[a+3];if(p!==v||l!==f||c!==g||h!==_){let x=l*f+c*g+h*_+p*v;x<0&&(f=-f,g=-g,_=-_,v=-v,x=-x);let m=1-o;if(x<.9995){let b=Math.acos(x),A=Math.sin(b);m=Math.sin(m*b)/A,o=Math.sin(o*b)/A,l=l*m+f*o,c=c*m+g*o,h=h*m+_*o,p=p*m+v*o}else{l=l*m+f*o,c=c*m+g*o,h=h*m+_*o,p=p*m+v*o;let b=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=b,c*=b,h*=b,p*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],p=r[a],f=r[a+1],g=r[a+2],_=r[a+3];return e[t]=o*_+h*p+l*g-c*f,e[t+1]=l*_+h*f+c*p-o*g,e[t+2]=c*_+h*g+o*f-l*p,e[t+3]=h*_-o*p-l*f-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),p=o(r/2),f=l(i/2),g=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=f*h*p+c*g*_,this._y=c*g*p-f*h*_,this._z=c*h*_+f*g*p,this._w=c*h*p-f*g*_;break;case"YXZ":this._x=f*h*p+c*g*_,this._y=c*g*p-f*h*_,this._z=c*h*_-f*g*p,this._w=c*h*p+f*g*_;break;case"ZXY":this._x=f*h*p-c*g*_,this._y=c*g*p+f*h*_,this._z=c*h*_+f*g*p,this._w=c*h*p-f*g*_;break;case"ZYX":this._x=f*h*p-c*g*_,this._y=c*g*p+f*h*_,this._z=c*h*_-f*g*p,this._w=c*h*p+f*g*_;break;case"YZX":this._x=f*h*p+c*g*_,this._y=c*g*p+f*h*_,this._z=c*h*_-f*g*p,this._w=c*h*p-f*g*_;break;case"XZY":this._x=f*h*p-c*g*_,this._y=c*g*p-f*h*_,this._z=c*h*_+f*g*p,this._w=c*h*p+f*g*_;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],p=t[10],f=i+o+p;if(f>0){let g=.5/Math.sqrt(f+1);this._w=.25/g,this._x=(h-l)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(i>o&&i>p){let g=2*Math.sqrt(1+i-o-p);this._w=(h-l)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(o>p){let g=2*Math.sqrt(1+o-i-p);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(l+h)/g}else{let g=2*Math.sqrt(1+p-i-o);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(l+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ku=class ku{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),p=2*(r*i-a*t);return this.x=t+l*c+a*p-o*h,this.y=i+l*h+o*c-r*p,this.z=s+l*p+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return bh.copy(this).projectOnVector(e),this.sub(bh)}reflect(e){return this.sub(bh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ku.prototype.isVector3=!0;var X=ku,bh=new X,Sf=new On,$u=class $u{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],p=i[7],f=i[2],g=i[5],_=i[8],v=s[0],x=s[3],m=s[6],b=s[1],A=s[4],E=s[7],w=s[2],C=s[5],y=s[8];return r[0]=a*v+o*b+l*w,r[3]=a*x+o*A+l*C,r[6]=a*m+o*E+l*y,r[1]=c*v+h*b+p*w,r[4]=c*x+h*A+p*C,r[7]=c*m+h*E+p*y,r[2]=f*v+g*b+_*w,r[5]=f*x+g*A+_*C,r[8]=f*m+g*E+_*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=h*a-o*c,f=o*l-h*r,g=c*r-a*l,_=t*p+i*f+s*g;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/_;return e[0]=p*v,e[1]=(s*c-h*i)*v,e[2]=(o*i-s*a)*v,e[3]=f*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=g*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Jr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sh.makeScale(e,t)),this}rotate(e){return Jr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sh.makeRotation(-e)),this}translate(e,t){return Jr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};$u.prototype.isMatrix3=!0;var rt=$u,Sh=new rt,Mf=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ef=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jg(){let n={enabled:!0,workingColorSpace:na,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Tt&&(s.r=Ii(s.r),s.g=Ii(s.g),s.b=Ii(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Tt&&(s.r=xr(s.r),s.g=xr(s.g),s.b=xr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fi?ia:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[na]:{primaries:e,whitePoint:i,transfer:ia,toXYZ:Mf,fromXYZ:Ef,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Dn},outputColorSpaceConfig:{drawingBufferColorSpace:Dn}},[Dn]:{primaries:e,whitePoint:i,transfer:Tt,toXYZ:Mf,fromXYZ:Ef,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Dn}}}),n}var yt=jg();function Ii(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function xr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ir,hl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ir===void 0&&(ir=sa("canvas")),ir.width=e.width,ir.height=e.height;let s=ir.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ir}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=sa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ii(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ii(t[i]/255)*255):t[i]=Ii(t[i]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},qg=0,Sr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=Os(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Mh(s[a].image)):r.push(Mh(s[a]))}else r=Mh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Mh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?hl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}var Xg=0,Eh=new X,An=class n extends ei{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=hi,s=hi,r=yn,a=Oi,o=ri,l=wn,c=n.DEFAULT_ANISOTROPY,h=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xg++}),this.uuid=Os(),this.name="",this.source=new Sr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Eh).x}get height(){return this.source.getSize(Eh).y}get depth(){return this.source.getSize(Eh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_u)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ol:e.x=e.x-Math.floor(e.x);break;case hi:e.x=e.x<0?0:1;break;case ll:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ol:e.y=e.y-Math.floor(e.y);break;case hi:e.y=e.y<0?0:1;break;case ll:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=_u;An.DEFAULT_ANISOTROPY=1;var Vu=class Vu{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],p=l[8],f=l[1],g=l[5],_=l[9],v=l[2],x=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(p-v)<.01&&Math.abs(_-x)<.01){if(Math.abs(h+f)<.1&&Math.abs(p+v)<.1&&Math.abs(_+x)<.1&&Math.abs(c+g+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,E=(g+1)/2,w=(m+1)/2,C=(h+f)/4,y=(p+v)/4,M=(_+x)/4;return A>E&&A>w?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=C/i,r=y/i):E>w?E<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),i=C/s,r=M/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=y/r,s=M/r),this.set(i,s,r,t),this}let b=Math.sqrt((x-_)*(x-_)+(p-v)*(p-v)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(x-_)/b,this.y=(p-v)/b,this.z=(f-h)/b,this.w=Math.acos((c+g+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Vu.prototype.isVector4=!0;var Ut=Vu,ul=class extends ei{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ut(0,0,e,t),this.scissorTest=!1,this.viewport=new Ut(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new An({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:yn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Sr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Un=class extends ul{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ra=class extends An{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var dl=class extends An{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Bl=class Bl{constructor(e,t,i,s,r,a,o,l,c,h,p,f,g,_,v,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,p,f,g,_,v,x)}set(e,t,i,s,r,a,o,l,c,h,p,f,g,_,v,x){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=p,m[14]=f,m[3]=g,m[7]=_,m[11]=v,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Bl().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/sr.setFromMatrixColumn(e,0).length(),r=1/sr.setFromMatrixColumn(e,1).length(),a=1/sr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let f=a*h,g=a*p,_=o*h,v=o*p;t[0]=l*h,t[4]=-l*p,t[8]=c,t[1]=g+_*c,t[5]=f-v*c,t[9]=-o*l,t[2]=v-f*c,t[6]=_+g*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,g=l*p,_=c*h,v=c*p;t[0]=f+v*o,t[4]=_*o-g,t[8]=a*c,t[1]=a*p,t[5]=a*h,t[9]=-o,t[2]=g*o-_,t[6]=v+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,g=l*p,_=c*h,v=c*p;t[0]=f-v*o,t[4]=-a*p,t[8]=_+g*o,t[1]=g+_*o,t[5]=a*h,t[9]=v-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,g=a*p,_=o*h,v=o*p;t[0]=l*h,t[4]=_*c-g,t[8]=f*c+v,t[1]=l*p,t[5]=v*c+f,t[9]=g*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,g=a*c,_=o*l,v=o*c;t[0]=l*h,t[4]=v-f*p,t[8]=_*p+g,t[1]=p,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=g*p+_,t[10]=f-v*p}else if(e.order==="XZY"){let f=a*l,g=a*c,_=o*l,v=o*c;t[0]=l*h,t[4]=-p,t[8]=c*h,t[1]=f*p+v,t[5]=a*h,t[9]=g*p-_,t[2]=_*p-g,t[6]=o*h,t[10]=v*p+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Yg,e,Zg)}lookAt(e,t,i){let s=this.elements;return Ln.subVectors(e,t),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),qi.crossVectors(i,Ln),qi.lengthSq()===0&&(Math.abs(i.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),qi.crossVectors(i,Ln)),qi.normalize(),Ao.crossVectors(Ln,qi),s[0]=qi.x,s[4]=Ao.x,s[8]=Ln.x,s[1]=qi.y,s[5]=Ao.y,s[9]=Ln.y,s[2]=qi.z,s[6]=Ao.z,s[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],p=i[5],f=i[9],g=i[13],_=i[2],v=i[6],x=i[10],m=i[14],b=i[3],A=i[7],E=i[11],w=i[15],C=s[0],y=s[4],M=s[8],L=s[12],N=s[1],H=s[5],V=s[9],j=s[13],U=s[2],Z=s[6],Y=s[10],J=s[14],ue=s[3],K=s[7],ie=s[11],ce=s[15];return r[0]=a*C+o*N+l*U+c*ue,r[4]=a*y+o*H+l*Z+c*K,r[8]=a*M+o*V+l*Y+c*ie,r[12]=a*L+o*j+l*J+c*ce,r[1]=h*C+p*N+f*U+g*ue,r[5]=h*y+p*H+f*Z+g*K,r[9]=h*M+p*V+f*Y+g*ie,r[13]=h*L+p*j+f*J+g*ce,r[2]=_*C+v*N+x*U+m*ue,r[6]=_*y+v*H+x*Z+m*K,r[10]=_*M+v*V+x*Y+m*ie,r[14]=_*L+v*j+x*J+m*ce,r[3]=b*C+A*N+E*U+w*ue,r[7]=b*y+A*H+E*Z+w*K,r[11]=b*M+A*V+E*Y+w*ie,r[15]=b*L+A*j+E*J+w*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],p=e[6],f=e[10],g=e[14],_=e[3],v=e[7],x=e[11],m=e[15],b=l*g-c*f,A=o*g-c*p,E=o*f-l*p,w=a*g-c*h,C=a*f-l*h,y=a*p-o*h;return t*(v*b-x*A+m*E)-i*(_*b-x*w+m*C)+s*(_*A-v*w+m*y)-r*(_*E-v*C+x*y)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=e[9],f=e[10],g=e[11],_=e[12],v=e[13],x=e[14],m=e[15],b=t*o-i*a,A=t*l-s*a,E=t*c-r*a,w=i*l-s*o,C=i*c-r*o,y=s*c-r*l,M=h*v-p*_,L=h*x-f*_,N=h*m-g*_,H=p*x-f*v,V=p*m-g*v,j=f*m-g*x,U=b*j-A*V+E*H+w*N-C*L+y*M;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/U;return e[0]=(o*j-l*V+c*H)*Z,e[1]=(s*V-i*j-r*H)*Z,e[2]=(v*y-x*C+m*w)*Z,e[3]=(f*C-p*y-g*w)*Z,e[4]=(l*N-a*j-c*L)*Z,e[5]=(t*j-s*N+r*L)*Z,e[6]=(x*E-_*y-m*A)*Z,e[7]=(h*y-f*E+g*A)*Z,e[8]=(a*V-o*N+c*M)*Z,e[9]=(i*N-t*V-r*M)*Z,e[10]=(_*C-v*E+m*b)*Z,e[11]=(p*E-h*C-g*b)*Z,e[12]=(o*L-a*H-l*M)*Z,e[13]=(t*H-i*L+s*M)*Z,e[14]=(v*A-_*w-x*b)*Z,e[15]=(h*w-p*A+f*b)*Z,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,p=o+o,f=r*c,g=r*h,_=r*p,v=a*h,x=a*p,m=o*p,b=l*c,A=l*h,E=l*p,w=i.x,C=i.y,y=i.z;return s[0]=(1-(v+m))*w,s[1]=(g+E)*w,s[2]=(_-A)*w,s[3]=0,s[4]=(g-E)*C,s[5]=(1-(f+m))*C,s[6]=(x+b)*C,s[7]=0,s[8]=(_+A)*y,s[9]=(x-b)*y,s[10]=(1-(f+v))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=sr.set(s[0],s[1],s[2]).length(),o=sr.set(s[4],s[5],s[6]).length(),l=sr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Jn.copy(this);let c=1/a,h=1/o,p=1/l;return Jn.elements[0]*=c,Jn.elements[1]*=c,Jn.elements[2]*=c,Jn.elements[4]*=h,Jn.elements[5]*=h,Jn.elements[6]*=h,Jn.elements[8]*=p,Jn.elements[9]*=p,Jn.elements[10]*=p,t.setFromRotationMatrix(Jn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=$n,l=!1){let c=this.elements,h=2*r/(t-e),p=2*r/(i-s),f=(t+e)/(t-e),g=(i+s)/(i-s),_,v;if(l)_=r/(a-r),v=a*r/(a-r);else if(o===$n)_=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===yr)_=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=p,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=$n,l=!1){let c=this.elements,h=2/(t-e),p=2/(i-s),f=-(t+e)/(t-e),g=-(i+s)/(i-s),_,v;if(l)_=1/(a-r),v=a/(a-r);else if(o===$n)_=-2/(a-r),v=-(a+r)/(a-r);else if(o===yr)_=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=p,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Bl.prototype.isMatrix4=!0;var wt=Bl,sr=new X,Jn=new wt,Yg=new X(0,0,0),Zg=new X(1,1,1),qi=new X,Ao=new X,Ln=new X,Af=new wt,Tf=new On,Li=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],p=s[2],f=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-dt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Af.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Af,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tf.setFromEuler(this),this.setFromQuaternion(Tf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Li.DEFAULT_ORDER="XYZ";var Mr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Jg=0,wf=new X,rr=new On,Mi=new wt,To=new X,Wr=new X,Kg=new X,Qg=new On,Cf=new X(1,0,0),Rf=new X(0,1,0),If=new X(0,0,1),Pf={type:"added"},ex={type:"removed"},ar={type:"childadded",child:null},Ah={type:"childremoved",child:null},Zt=class n extends ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jg++}),this.uuid=Os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new X,t=new Li,i=new On,s=new X(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new wt},normalMatrix:{value:new rt}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return rr.setFromAxisAngle(e,t),this.quaternion.multiply(rr),this}rotateOnWorldAxis(e,t){return rr.setFromAxisAngle(e,t),this.quaternion.premultiply(rr),this}rotateX(e){return this.rotateOnAxis(Cf,e)}rotateY(e){return this.rotateOnAxis(Rf,e)}rotateZ(e){return this.rotateOnAxis(If,e)}translateOnAxis(e,t){return wf.copy(e).applyQuaternion(this.quaternion),this.position.add(wf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cf,e)}translateY(e){return this.translateOnAxis(Rf,e)}translateZ(e){return this.translateOnAxis(If,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?To.copy(e):To.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(Wr,To,this.up):Mi.lookAt(To,Wr,this.up),this.quaternion.setFromRotationMatrix(Mi),s&&(Mi.extractRotation(s.matrixWorld),rr.setFromRotationMatrix(Mi),this.quaternion.premultiply(rr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(it("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pf),ar.child=e,this.dispatchEvent(ar),ar.child=null):it("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ex),Ah.child=e,this.dispatchEvent(Ah),Ah.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pf),ar.child=e,this.dispatchEvent(ar),ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,e,Kg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,Qg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),p=a(e.shapes),f=a(e.skeletons),g=a(e.animations),_=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),p.length>0&&(i.shapes=p),f.length>0&&(i.skeletons=f),g.length>0&&(i.animations=g),_.length>0&&(i.nodes=_)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Zt.DEFAULT_UP=new X(0,1,0);Zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ri=class extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},tx={type:"move"},Er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ri,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ri,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ri,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let x=t.getJointPose(v,i),m=this._getHandJoint(c,v);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],f=h.position.distanceTo(p.position),g=.02,_=.005;c.inputState.pinching&&f>g+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=g-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ri;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},$p={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},wo={h:0,s:0,l:0};function Th(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ft=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=yt.workingColorSpace){return this.r=e,this.g=t,this.b=i,yt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=yt.workingColorSpace){if(e=Pu(e,1),t=dt(t,0,1),i=dt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Th(a,r,e+1/3),this.g=Th(a,r,e),this.b=Th(a,r,e-1/3)}return yt.colorSpaceToWorking(this,s),this}setStyle(e,t=Dn){function i(r){r!==void 0&&parseFloat(r)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dn){let i=$p[e.toLowerCase()];return i!==void 0?this.setHex(i,t):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ii(e.r),this.g=Ii(e.g),this.b=Ii(e.b),this}copyLinearToSRGB(e){return this.r=xr(e.r),this.g=xr(e.g),this.b=xr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dn){return yt.workingToColorSpace(fn.copy(this),e),Math.round(dt(fn.r*255,0,255))*65536+Math.round(dt(fn.g*255,0,255))*256+Math.round(dt(fn.b*255,0,255))}getHexString(e=Dn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(fn.copy(this),t);let i=fn.r,s=fn.g,r=fn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=h<=.5?p/(a+o):p/(2-a-o),a){case i:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-i)/p+2;break;case r:l=(i-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=Dn){yt.workingToColorSpace(fn.copy(this),e);let t=fn.r,i=fn.g,s=fn.b;return e!==Dn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Xi),this.setHSL(Xi.h+e,Xi.s+t,Xi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Xi),e.getHSL(wo);let i=Kr(Xi.h,wo.h,t),s=Kr(Xi.s,wo.s,t),r=Kr(Xi.l,wo.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new ft;ft.NAMES=$p;var aa=class extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Li,this.environmentIntensity=1,this.environmentRotation=new Li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Kn=new X,Ei=new X,wh=new X,Ai=new X,or=new X,lr=new X,Lf=new X,Ch=new X,Rh=new X,Ih=new X,Ph=new Ut,Lh=new Ut,Nh=new Ut,Ci=class n{constructor(e=new X,t=new X,i=new X){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Kn.subVectors(e,t),s.cross(Kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Kn.subVectors(s,t),Ei.subVectors(i,t),wh.subVectors(e,t);let a=Kn.dot(Kn),o=Kn.dot(Ei),l=Kn.dot(wh),c=Ei.dot(Ei),h=Ei.dot(wh),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let f=1/p,g=(c*l-o*h)*f,_=(a*h-o*l)*f;return r.set(1-g-_,_,g)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ai.x),l.addScaledVector(a,Ai.y),l.addScaledVector(o,Ai.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Ph.setScalar(0),Lh.setScalar(0),Nh.setScalar(0),Ph.fromBufferAttribute(e,t),Lh.fromBufferAttribute(e,i),Nh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ph,r.x),a.addScaledVector(Lh,r.y),a.addScaledVector(Nh,r.z),a}static isFrontFacing(e,t,i,s){return Kn.subVectors(i,t),Ei.subVectors(e,t),Kn.cross(Ei).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kn.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),Kn.cross(Ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;or.subVectors(s,i),lr.subVectors(r,i),Ch.subVectors(e,i);let l=or.dot(Ch),c=lr.dot(Ch);if(l<=0&&c<=0)return t.copy(i);Rh.subVectors(e,s);let h=or.dot(Rh),p=lr.dot(Rh);if(h>=0&&p<=h)return t.copy(s);let f=l*p-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(or,a);Ih.subVectors(e,r);let g=or.dot(Ih),_=lr.dot(Ih);if(_>=0&&g<=_)return t.copy(r);let v=g*c-l*_;if(v<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(i).addScaledVector(lr,o);let x=h*_-g*p;if(x<=0&&p-h>=0&&g-_>=0)return Lf.subVectors(r,s),o=(p-h)/(p-h+(g-_)),t.copy(s).addScaledVector(Lf,o);let m=1/(x+v+f);return a=v*m,o=f*m,t.copy(i).addScaledVector(or,a).addScaledVector(lr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Gn=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Qn):Qn.fromBufferAttribute(r,a),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Co.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Co.copy(i.boundingBox)),Co.applyMatrix4(e.matrixWorld),this.union(Co)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(jr),Ro.subVectors(this.max,jr),cr.subVectors(e.a,jr),hr.subVectors(e.b,jr),ur.subVectors(e.c,jr),Yi.subVectors(hr,cr),Zi.subVectors(ur,hr),Ss.subVectors(cr,ur);let t=[0,-Yi.z,Yi.y,0,-Zi.z,Zi.y,0,-Ss.z,Ss.y,Yi.z,0,-Yi.x,Zi.z,0,-Zi.x,Ss.z,0,-Ss.x,-Yi.y,Yi.x,0,-Zi.y,Zi.x,0,-Ss.y,Ss.x,0];return!Dh(t,cr,hr,ur,Ro)||(t=[1,0,0,0,1,0,0,0,1],!Dh(t,cr,hr,ur,Ro))?!1:(Io.crossVectors(Yi,Zi),t=[Io.x,Io.y,Io.z],Dh(t,cr,hr,ur,Ro))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ti=[new X,new X,new X,new X,new X,new X,new X,new X],Qn=new X,Co=new Gn,cr=new X,hr=new X,ur=new X,Yi=new X,Zi=new X,Ss=new X,jr=new X,Ro=new X,Io=new X,Ms=new X;function Dh(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ms.fromArray(n,r);let o=s.x*Math.abs(Ms.x)+s.y*Math.abs(Ms.y)+s.z*Math.abs(Ms.z),l=e.dot(Ms),c=t.dot(Ms),h=i.dot(Ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var qt=new X,Po=new ye,nx=0,Vn=class extends ei{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Dp,this.updateRanges=[],this.gpuType=ii,this.version=0,this._normalizationScale=e!==void 0?Nu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Po.fromBufferAttribute(this,t),Po.applyMatrix3(e),this.setXY(t,Po.x,Po.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):zp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):kp(e,this.array)}};var oa=class extends Vn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var la=class extends Vn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var $t=class extends Vn{constructor(e,t,i){super(new Float32Array(e),t,i)}},ix=new Gn,qr=new X,Oh=new X,Ts=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):ix.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qr.subVectors(e,this.center);let t=qr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(qr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Oh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qr.copy(e.center).add(Oh)),this.expandByPoint(qr.copy(e.center).sub(Oh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},sx=0,kn=new wt,Uh=new Zt,dr=new X,Nn=new Gn,Xr=new Gn,tn=new X,vn=class n extends ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sx++}),this.uuid=Os(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rg(e)?la:oa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new rt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return kn.makeRotationFromQuaternion(e),this.applyMatrix4(kn),this}rotateX(e){return kn.makeRotationX(e),this.applyMatrix4(kn),this}rotateY(e){return kn.makeRotationY(e),this.applyMatrix4(kn),this}rotateZ(e){return kn.makeRotationZ(e),this.applyMatrix4(kn),this}translate(e,t,i){return kn.makeTranslation(e,t,i),this.applyMatrix4(kn),this}scale(e,t,i){return kn.makeScale(e,t,i),this.applyMatrix4(kn),this}lookAt(e){return Uh.lookAt(e),Uh.updateMatrix(),this.applyMatrix4(Uh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dr).negate(),this.translate(dr.x,dr.y,dr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $t(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&it('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ts);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){let i=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Xr.setFromBufferAttribute(o),this.morphTargetsRelative?(tn.addVectors(Nn.min,Xr.min),Nn.expandByPoint(tn),tn.addVectors(Nn.max,Xr.max),Nn.expandByPoint(tn)):(Nn.expandByPoint(Xr.min),Nn.expandByPoint(Xr.max))}Nn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)tn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(tn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)tn.fromBufferAttribute(o,c),l&&(dr.fromBufferAttribute(e,c),tn.add(dr)),s=Math.max(s,i.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&it('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){it("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Vn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new X,l[L]=new X;let h=new X,p=new X,f=new X,g=new ye,_=new ye,v=new ye,x=new X,m=new X;function b(L,N,H){c[L]=c[N]=c[H]=1,h.fromBufferAttribute(i,L),p.fromBufferAttribute(i,N),f.fromBufferAttribute(i,H),g.fromBufferAttribute(r,L),_.fromBufferAttribute(r,N),v.fromBufferAttribute(r,H),p.sub(h),f.sub(h),_.sub(g),v.sub(g);let V=1/(_.x*v.y-v.x*_.y);isFinite(V)&&(x.copy(p).multiplyScalar(v.y).addScaledVector(f,-_.y).multiplyScalar(V),m.copy(f).multiplyScalar(_.x).addScaledVector(p,-v.x).multiplyScalar(V),o[L].add(x),o[N].add(x),o[H].add(x),l[L].add(m),l[N].add(m),l[H].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let L=0,N=A.length;L<N;++L){let H=A[L],V=H.start,j=H.count;for(let U=V,Z=V+j;U<Z;U+=3)b(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let E=new X,w=new X,C=new X,y=new X;function M(L){C.fromBufferAttribute(s,L),y.copy(C);let N=o[L];E.copy(N),E.sub(C.multiplyScalar(C.dot(N))).normalize(),w.crossVectors(y,N);let V=w.dot(l[L])<0?-1:1;a.setXYZW(L,E.x,E.y,E.z,V)}for(let L=0,N=i.count;L<N;++L)c[L]&&M(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Vn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,g=i.count;f<g;f++)i.setXYZ(f,0,0,0);let s=new X,r=new X,a=new X,o=new X,l=new X,c=new X,h=new X,p=new X;if(e)for(let f=0,g=e.count;f<g;f+=3){let _=e.getX(f+0),v=e.getX(f+1),x=e.getX(f+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,x),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,x),o.add(h),l.add(h),c.add(h),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(x,c.x,c.y,c.z)}else for(let f=0,g=t.count;f<g;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)tn.fromBufferAttribute(e,t),tn.normalize(),e.setXYZ(t,tn.x,tn.y,tn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,p=o.normalized,f=new c.constructor(l.length*h),g=0,_=0;for(let v=0,x=l.length;v<x;v++){o.isInterleavedBufferAttribute?g=l[v]*o.data.stride+o.offset:g=l[v]*h;for(let m=0;m<h;m++)f[_++]=c[g++]}return new Vn(f,h,p)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,p=c.length;h<p;h++){let f=c[h],g=e(f,i);l.push(g)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,f=c.length;p<f;p++){let g=c[p];h.push(g.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],p=r[c];for(let f=0,g=p.length;f<g;f++)h.push(p[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Fh=new X,rx=new X,ax=new rt,xn=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Fh.subVectors(i,t).cross(rx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Fh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||ax.getNormalMatrix(e),s=this.coplanarPoint(Fh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ox=0,Ni=class extends ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ox++}),this.uuid=Os(),this.name="",this.type="Material",this.blending=Lr,this.side=as,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lu,this.blendDst=cu,this.blendEquation=Ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ft(0,0,0),this.blendAlpha=0,this.depthFunc=_r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qo,this.stencilZFail=Qo,this.stencilZPass=Qo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ft().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new xn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ye().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ye().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var wi=new X,Bh=new X,Lo=new X,No=new X,Ki=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wi.copy(this.origin).addScaledVector(this.direction,t),wi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Bh.copy(e).add(t).multiplyScalar(.5),Lo.copy(t).sub(e).normalize(),No.copy(this.origin).sub(Bh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Lo),o=No.dot(this.direction),l=-No.dot(Lo),c=No.lengthSq(),h=Math.abs(1-a*a),p,f,g,_;if(h>0)if(p=a*l-o,f=a*o-l,_=r*h,p>=0)if(f>=-_)if(f<=_){let v=1/h;p*=v,f*=v,g=p*(p+a*f+2*o)+f*(a*p+f+2*l)+c}else f=r,p=Math.max(0,-(a*f+o)),g=-p*p+f*(f+2*l)+c;else f=-r,p=Math.max(0,-(a*f+o)),g=-p*p+f*(f+2*l)+c;else f<=-_?(p=Math.max(0,-(-a*r+o)),f=p>0?-r:Math.min(Math.max(-r,-l),r),g=-p*p+f*(f+2*l)+c):f<=_?(p=0,f=Math.min(Math.max(-r,-l),r),g=f*(f+2*l)+c):(p=Math.max(0,-(a*r+o)),f=p>0?r:Math.min(Math.max(-r,-l),r),g=-p*p+f*(f+2*l)+c);else f=a>0?-r:r,p=Math.max(0,-(a*f+o)),g=-p*p+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Bh).addScaledVector(Lo,f),g}intersectSphere(e,t){if(e.radius<0)return null;wi.subVectors(e.center,this.origin);let i=wi.dot(this.direction),s=wi.dot(wi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-f.z)*p,l=(e.max.z-f.z)*p):(o=(e.max.z-f.z)*p,l=(e.min.z-f.z)*p),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,wi)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,p=e.x-a.x,f=e.y-a.y,g=e.z-a.z,_=t.x-a.x,v=t.y-a.y,x=t.z-a.z,m=i.x-a.x,b=i.y-a.y,A=i.z-a.z,E=Math.abs(l),w=Math.abs(c),C=Math.abs(h),y,M,L,N,H,V,j,U,Z,Y,J,ue;if(E>=w&&E>=C?(L=l,V=p,Z=_,ue=m,l>=0?(y=c,M=h,N=f,H=g,j=v,U=x,Y=b,J=A):(y=h,M=c,N=g,H=f,j=x,U=v,Y=A,J=b)):w>=C?(L=c,V=f,Z=v,ue=b,c>=0?(y=h,M=l,N=g,H=p,j=x,U=_,Y=A,J=m):(y=l,M=h,N=p,H=g,j=_,U=x,Y=m,J=A)):(L=h,V=g,Z=x,ue=A,h>=0?(y=l,M=c,N=p,H=f,j=_,U=v,Y=m,J=b):(y=c,M=l,N=f,H=p,j=v,U=_,Y=b,J=m)),L===0)return null;let K=y/L,ie=M/L,ce=1/L,Ie=N-K*V,Ge=H-ie*V,ae=j-K*Z,Ae=U-ie*Z,we=Y-K*ue,Ne=J-ie*ue,Me=we*Ae-Ne*ae,Ve=Ie*Ne-Ge*we,ct=ae*Ge-Ae*Ie;if(s){if(Me<0||Ve<0||ct<0)return null}else if((Me<0||Ve<0||ct<0)&&(Me>0||Ve>0||ct>0))return null;let Fe=Me+Ve+ct;if(Fe===0)return null;let Re=ce*(Me*V+Ve*Z+ct*ue);return(Fe>0?Re<0:Re>0)?null:this.at(Re/Fe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ar=class extends Ni{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=hu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Nf=new wt,Es=new Ki,Do=new Ts,Df=new X,Oo=new X,Uo=new X,Fo=new X,zh=new X,Bo=new X,Of=new X,zo=new X,Tn=class extends Zt{constructor(e=new vn,t=new Ar){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Bo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],p=r[l];h!==0&&(zh.fromBufferAttribute(p,e),a?Bo.addScaledVector(zh,h):Bo.addScaledVector(zh.sub(t),h))}t.add(Bo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Do.copy(i.boundingSphere),Do.applyMatrix4(r),Es.copy(e.ray).recast(e.near),!(Do.containsPoint(Es.origin)===!1&&(Es.intersectSphere(Do,Df)===null||Es.origin.distanceToSquared(Df)>(e.far-e.near)**2))&&(Nf.copy(r).invert(),Es.copy(e.ray).applyMatrix4(Nf),!(i.boundingBox!==null&&Es.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Es)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,f=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,v=f.length;_<v;_++){let x=f[_],m=a[x.materialIndex],b=Math.max(x.start,g.start),A=Math.min(o.count,Math.min(x.start+x.count,g.start+g.count));for(let E=b,w=A;E<w;E+=3){let C=o.getX(E),y=o.getX(E+1),M=o.getX(E+2);s=ko(this,m,e,i,c,h,p,C,y,M),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let _=Math.max(0,g.start),v=Math.min(o.count,g.start+g.count);for(let x=_,m=v;x<m;x+=3){let b=o.getX(x),A=o.getX(x+1),E=o.getX(x+2);s=ko(this,a,e,i,c,h,p,b,A,E),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,v=f.length;_<v;_++){let x=f[_],m=a[x.materialIndex],b=Math.max(x.start,g.start),A=Math.min(l.count,Math.min(x.start+x.count,g.start+g.count));for(let E=b,w=A;E<w;E+=3){let C=E,y=E+1,M=E+2;s=ko(this,m,e,i,c,h,p,C,y,M),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let _=Math.max(0,g.start),v=Math.min(l.count,g.start+g.count);for(let x=_,m=v;x<m;x+=3){let b=x,A=x+1,E=x+2;s=ko(this,a,e,i,c,h,p,b,A,E),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function lx(n,e,t,i,s,r,a,o){let l;if(e.side===bn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===as,o),l===null)return null;zo.copy(o),zo.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(zo);return c<t.near||c>t.far?null:{distance:c,point:zo.clone(),object:n}}function ko(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Oo),n.getVertexPosition(l,Uo),n.getVertexPosition(c,Fo);let h=lx(n,e,t,i,Oo,Uo,Fo,Of);if(h){let p=new X;Ci.getBarycoord(Of,Oo,Uo,Fo,p),s&&(h.uv=Ci.getInterpolatedAttribute(s,o,l,c,p,new ye)),r&&(h.uv1=Ci.getInterpolatedAttribute(r,o,l,c,p,new ye)),a&&(h.normal=Ci.getInterpolatedAttribute(a,o,l,c,p,new X),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new X,materialIndex:0};Ci.getNormal(Oo,Uo,Fo,f.normal),h.face=f,h.barycoord=p}return h}var fl=class extends An{constructor(e=null,t=1,i=1,s,r,a,o,l,c=nn,h=nn,p,f){super(null,a,o,l,c,h,s,r,p,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var As=new Ts,cx=new ye(.5,.5),$o=new X,Qi=class{constructor(e=new xn,t=new xn,i=new xn,s=new xn,r=new xn,a=new xn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=$n,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],p=r[5],f=r[6],g=r[7],_=r[8],v=r[9],x=r[10],m=r[11],b=r[12],A=r[13],E=r[14],w=r[15];if(s[0].setComponents(c-a,g-h,m-_,w-b).normalize(),s[1].setComponents(c+a,g+h,m+_,w+b).normalize(),s[2].setComponents(c+o,g+p,m+v,w+A).normalize(),s[3].setComponents(c-o,g-p,m-v,w-A).normalize(),i)s[4].setComponents(l,f,x,E).normalize(),s[5].setComponents(c-l,g-f,m-x,w-E).normalize();else if(s[4].setComponents(c-l,g-f,m-x,w-E).normalize(),t===$n)s[5].setComponents(c+l,g+f,m+x,w+E).normalize();else if(t===yr)s[5].setComponents(l,f,x,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),As.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),As.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(As)}intersectsSprite(e){As.center.set(0,0,0);let t=cx.distanceTo(e.center);return As.radius=.7071067811865476+t,As.applyMatrix4(e.matrixWorld),this.intersectsSphere(As)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if($o.x=s.normal.x>0?e.max.x:e.min.x,$o.y=s.normal.y>0?e.max.y:e.min.y,$o.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint($o)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Uf=new wt,pl=class n{constructor(){this.coordinateSystem=$n,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Uf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Qi),i[s].setFromProjectionMatrix(Uf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Qi),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Tr=class extends Ni{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ml=new X,gl=new X,Ff=new wt,Yr=new Ki,Vo=new Ts,kh=new X,Bf=new X,ws=class extends Zt{constructor(e=new vn,t=new Tr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)ml.fromBufferAttribute(t,s-1),gl.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=ml.distanceTo(gl);e.setAttribute("lineDistance",new $t(i,1))}else nt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Vo.copy(i.boundingSphere),Vo.applyMatrix4(s),Vo.radius+=r,e.ray.intersectsSphere(Vo)===!1)return;Ff.copy(s).invert(),Yr.copy(e.ray).applyMatrix4(Ff);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let g=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let v=g,x=_-1;v<x;v+=c){let m=h.getX(v),b=h.getX(v+1),A=Go(this,e,Yr,l,m,b,v);A&&t.push(A)}if(this.isLineLoop){let v=h.getX(_-1),x=h.getX(g),m=Go(this,e,Yr,l,v,x,_-1);m&&t.push(m)}}else{let g=Math.max(0,a.start),_=Math.min(f.count,a.start+a.count);for(let v=g,x=_-1;v<x;v+=c){let m=Go(this,e,Yr,l,v,v+1,v);m&&t.push(m)}if(this.isLineLoop){let v=Go(this,e,Yr,l,_-1,g,_-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Go(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(ml.fromBufferAttribute(o,s),gl.fromBufferAttribute(o,r),t.distanceSqToSegment(ml,gl,kh,Bf)>i)return;kh.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(kh);if(!(c<e.near||c>e.far))return{distance:c,point:Bf.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var zf=new X,kf=new X,Cs=class extends ws{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)zf.fromBufferAttribute(t,s),kf.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+zf.distanceTo(kf);e.setAttribute("lineDistance",new $t(i,1))}else nt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ca=class extends ws{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}};var ha=class extends An{constructor(e=[],t=Ns,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Di=class extends An{constructor(e,t,i=ni,s,r,a,o=nn,l=nn,c,h=Pi,p=1){if(h!==Pi&&h!==Ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:p};super(f,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Sr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ua=class extends Di{constructor(e,t=ni,i=Ns,s,r,a=nn,o=nn,l,c=Pi){let h={width:e,height:e,depth:1},p=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},da=class extends An{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},es=class n extends vn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],p=[],f=0,g=0;_("z","y","x",-1,-1,i,t,e,a,r,0),_("z","y","x",1,-1,i,t,-e,a,r,1),_("x","z","y",1,1,e,i,t,s,a,2),_("x","z","y",1,-1,e,i,-t,s,a,3),_("x","y","z",1,-1,e,t,i,s,r,4),_("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(p,2));function _(v,x,m,b,A,E,w,C,y,M,L){let N=E/y,H=w/M,V=E/2,j=w/2,U=C/2,Z=y+1,Y=M+1,J=0,ue=0,K=new X;for(let ie=0;ie<Y;ie++){let ce=ie*H-j;for(let Ie=0;Ie<Z;Ie++){let Ge=Ie*N-V;K[v]=Ge*b,K[x]=ce*A,K[m]=U,c.push(K.x,K.y,K.z),K[v]=0,K[x]=0,K[m]=C>0?1:-1,h.push(K.x,K.y,K.z),p.push(Ie/y),p.push(1-ie/M),J+=1}}for(let ie=0;ie<M;ie++)for(let ce=0;ce<y;ce++){let Ie=f+ce+Z*ie,Ge=f+ce+Z*(ie+1),ae=f+(ce+1)+Z*(ie+1),Ae=f+(ce+1)+Z*ie;l.push(Ie,Ge,Ae),l.push(Ge,ae,Ae),ue+=6}o.addGroup(g,ue,L),g+=ue,f+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var di=class n extends vn{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],p=[],f=[],g=[],_=0,v=[],x=i/2,m=0;b(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new $t(p,3)),this.setAttribute("normal",new $t(f,3)),this.setAttribute("uv",new $t(g,2));function b(){let E=new X,w=new X,C=0,y=(t-e)/i;for(let M=0;M<=r;M++){let L=[],N=M/r,H=N*(t-e)+e;for(let V=0;V<=s;V++){let j=V/s,U=j*l+o,Z=Math.sin(U),Y=Math.cos(U);w.x=H*Z,w.y=-N*i+x,w.z=H*Y,p.push(w.x,w.y,w.z),E.set(Z,y,Y).normalize(),f.push(E.x,E.y,E.z),g.push(j,1-N),L.push(_++)}v.push(L)}for(let M=0;M<s;M++)for(let L=0;L<r;L++){let N=v[L][M],H=v[L+1][M],V=v[L+1][M+1],j=v[L][M+1];(e>0||L!==0)&&(h.push(N,H,j),C+=3),(t>0||L!==r-1)&&(h.push(H,V,j),C+=3)}c.addGroup(m,C,0),m+=C}function A(E){let w=_,C=new ye,y=new X,M=0,L=E===!0?e:t,N=E===!0?1:-1;for(let V=1;V<=s;V++)p.push(0,x*N,0),f.push(0,N,0),g.push(.5,.5),_++;let H=_;for(let V=0;V<=s;V++){let U=V/s*l+o,Z=Math.cos(U),Y=Math.sin(U);y.x=L*Y,y.y=x*N,y.z=L*Z,p.push(y.x,y.y,y.z),f.push(0,N,0),C.x=Z*.5+.5,C.y=Y*.5*N+.5,g.push(C.x,C.y),_++}for(let V=0;V<s;V++){let j=w+V,U=H+V;E===!0?h.push(U,U+1,j):h.push(U+1,U,j),M+=3}c.addGroup(m,M,E===!0?1:2),m+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},fa=class n extends di{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ho=new X,Wo=new X,$h=new X,jo=new Ci,Rs=class extends vn{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(gr*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],p=new Array(3),f=new Map,g=[];for(let _=0;_<l;_+=3){a?(c[0]=a.getX(_),c[1]=a.getX(_+1),c[2]=a.getX(_+2)):(c[0]=_,c[1]=_+1,c[2]=_+2);let{a:v,b:x,c:m}=jo;if(v.fromBufferAttribute(o,c[0]),x.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),jo.getNormal($h),p[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,p[1]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,p[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(p[0]===p[1]||p[1]===p[2]||p[2]===p[0]))for(let b=0;b<3;b++){let A=(b+1)%3,E=p[b],w=p[A],C=jo[h[b]],y=jo[h[A]],M=`${E}_${w}`,L=`${w}_${E}`,N=f.get(L);N?($h.dot(N.normal)<=r&&(g.push(C.x,C.y,C.z),g.push(y.x,y.y,y.z)),f.set(L,null)):f.has(M)||f.set(M,{index0:c[b],index1:c[A],normal:$h.clone()})}}for(let _ of f.values())if(_){let{index0:v,index1:x}=_;Ho.fromBufferAttribute(o,v),Wo.fromBufferAttribute(o,x),g.push(Ho.x,Ho.y,Ho.z),g.push(Wo.x,Wo.y,Wo.z)}this.setAttribute("position",new $t(g,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){nt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],f=i[s+1]-h,g=(a-h)/f;return(s+g)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ye:new X);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new X,s=[],r=[],a=[],o=new X,l=new wt;for(let g=0;g<=e;g++){let _=g/e;s[g]=this.getTangentAt(_,new X)}r[0]=new X,a[0]=new X;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),p=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),p<=c&&(c=p,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let g=1;g<=e;g++){if(r[g]=r[g-1].clone(),a[g]=a[g-1].clone(),o.crossVectors(s[g-1],s[g]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(dt(s[g-1].dot(s[g]),-1,1));r[g].applyMatrix4(l.makeRotationAxis(o,_))}a[g].crossVectors(s[g],r[g])}if(t===!0){let g=Math.acos(dt(r[0].dot(r[e]),-1,1));g/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(g=-g);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],g*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},wr=class extends Fn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ye){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),f=l-this.aX,g=c-this.aY;l=f*h-g*p+this.aX,c=f*p+g*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},xl=class extends wr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Du(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,p){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,g=(o-a)/h-(l-a)/(h+p)+(l-o)/p;f*=h,g*=h,s(a,o,f,g)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var $f=new X,Vf=new X,Vh=new Du,Gh=new Du,Hh=new Du,_l=class extends Fn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new X){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Vf.subVectors(s[0],s[1]).add(s[0]),c=Vf);let p=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:($f.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=$f),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(p),g),v=Math.pow(p.distanceToSquared(f),g),x=Math.pow(f.distanceToSquared(h),g);v<1e-4&&(v=1),_<1e-4&&(_=v),x<1e-4&&(x=v),Vh.initNonuniformCatmullRom(c.x,p.x,f.x,h.x,_,v,x),Gh.initNonuniformCatmullRom(c.y,p.y,f.y,h.y,_,v,x),Hh.initNonuniformCatmullRom(c.z,p.z,f.z,h.z,_,v,x)}else this.curveType==="catmullrom"&&(Vh.initCatmullRom(c.x,p.x,f.x,h.x,this.tension),Gh.initCatmullRom(c.y,p.y,f.y,h.y,this.tension),Hh.initCatmullRom(c.z,p.z,f.z,h.z,this.tension));return i.set(Vh.calc(l),Gh.calc(l),Hh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new X().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Gf(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function hx(n,e){let t=1-n;return t*t*e}function ux(n,e){return 2*(1-n)*n*e}function dx(n,e){return n*n*e}function Qr(n,e,t,i){return hx(n,e)+ux(n,t)+dx(n,i)}function fx(n,e){let t=1-n;return t*t*t*e}function px(n,e){let t=1-n;return 3*t*t*n*e}function mx(n,e){return 3*(1-n)*n*n*e}function gx(n,e){return n*n*n*e}function ea(n,e,t,i,s){return fx(n,e)+px(n,t)+mx(n,i)+gx(n,s)}var pa=class extends Fn{constructor(e=new ye,t=new ye,i=new ye,s=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ye){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ea(e,s.x,r.x,a.x,o.x),ea(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},yl=class extends Fn{constructor(e=new X,t=new X,i=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new X){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ea(e,s.x,r.x,a.x,o.x),ea(e,s.y,r.y,a.y,o.y),ea(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ma=class extends Fn{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vl=class extends Fn{constructor(e=new X,t=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new X){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new X){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ga=class extends Fn{constructor(e=new ye,t=new ye,i=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ye){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Qr(e,s.x,r.x,a.x),Qr(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bl=class extends Fn{constructor(e=new X,t=new X,i=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new X){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Qr(e,s.x,r.x,a.x),Qr(e,s.y,r.y,a.y),Qr(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xa=class extends Fn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return i.set(Gf(o,l.x,c.x,h.x,p.x),Gf(o,l.y,c.y,h.y,p.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ye().fromArray(s))}return this}},Zh=Object.freeze({__proto__:null,ArcCurve:xl,CatmullRomCurve3:_l,CubicBezierCurve:pa,CubicBezierCurve3:yl,EllipseCurve:wr,LineCurve:ma,LineCurve3:vl,QuadraticBezierCurve:ga,QuadraticBezierCurve3:bl,SplineCurve:xa}),Sl=class extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zh[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Zh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Hn=class extends Sl{constructor(e){super(),this.type="Path",this.currentPoint=new ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ma(this.currentPoint.clone(),new ye(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new ga(this.currentPoint.clone(),new ye(e,t),new ye(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new pa(this.currentPoint.clone(),new ye(e,t),new ye(i,s),new ye(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new xa(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new wr(e,t,i,s,r,a,o,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Wn=class extends Hn{constructor(e){super(e),this.uuid=Os(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Hn().fromJSON(s))}return this}};function xx(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Vp(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Sx(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let h=o,p=l;for(let f=t;f<s;f+=t){let g=n[f],_=n[f+1];g<o&&(o=g),_<l&&(l=_),g>h&&(h=g),_>p&&(p=_)}c=Math.max(h-o,p-l),c=c!==0?32767/c:0}return _a(r,a,t,o,l,c,0),a}function Vp(n,e,t,i,s){let r;if(s===Nx(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Hf(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Hf(a/i|0,n[a],n[a+1],r);return r&&Cr(r,r.next)&&(va(r),r=r.next),r}function Is(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Cr(t,t.next)||kt(t.prev,t,t.next)===0)){if(va(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function _a(n,e,t,i,s,r,a){if(!n)return;!a&&r&&wx(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?yx(n,i,s,r):_x(n)){e.push(l.i,n.i,c.i),va(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=vx(Is(n),e),_a(n,e,t,i,s,r,2)):a===2&&bx(n,e,t,i,s,r):_a(Is(n),e,t,i,s,r,1);break}}}function _x(n){let e=n.prev,t=n,i=n.next;if(kt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(s,r,a),p=Math.min(o,l,c),f=Math.max(s,r,a),g=Math.max(o,l,c),_=i.next;for(;_!==e;){if(_.x>=h&&_.x<=f&&_.y>=p&&_.y<=g&&Zr(s,o,r,l,a,c,_.x,_.y)&&kt(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function yx(n,e,t,i){let s=n.prev,r=n,a=n.next;if(kt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,p=r.y,f=a.y,g=Math.min(o,l,c),_=Math.min(h,p,f),v=Math.max(o,l,c),x=Math.max(h,p,f),m=Jh(g,_,e,t,i),b=Jh(v,x,e,t,i),A=n.prevZ,E=n.nextZ;for(;A&&A.z>=m&&E&&E.z<=b;){if(A.x>=g&&A.x<=v&&A.y>=_&&A.y<=x&&A!==s&&A!==a&&Zr(o,h,l,p,c,f,A.x,A.y)&&kt(A.prev,A,A.next)>=0||(A=A.prevZ,E.x>=g&&E.x<=v&&E.y>=_&&E.y<=x&&E!==s&&E!==a&&Zr(o,h,l,p,c,f,E.x,E.y)&&kt(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;A&&A.z>=m;){if(A.x>=g&&A.x<=v&&A.y>=_&&A.y<=x&&A!==s&&A!==a&&Zr(o,h,l,p,c,f,A.x,A.y)&&kt(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;E&&E.z<=b;){if(E.x>=g&&E.x<=v&&E.y>=_&&E.y<=x&&E!==s&&E!==a&&Zr(o,h,l,p,c,f,E.x,E.y)&&kt(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function vx(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Cr(i,s)&&Hp(i,t,t.next,s)&&ya(i,s)&&ya(s,i)&&(e.push(i.i,t.i,s.i),va(t),va(t.next),t=n=s),t=t.next}while(t!==n);return Is(t)}function bx(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ix(a,o)){let l=Wp(a,o);a=Is(a,a.next),l=Is(l,l.next),_a(a,e,t,i,s,r,0),_a(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Sx(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=Vp(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Rx(c))}s.sort(Mx);for(let r=0;r<s.length;r++)t=Ex(s[r],t);return t}function Mx(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Ex(n,e){let t=Ax(n,e);if(!t)return e;let i=Wp(t,n);return Is(i,i.next),Is(t,t.next)}function Ax(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(Cr(n,t))return t;do{if(Cr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let p=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=i&&p>r&&(r=p,a=t.x<t.next.x?t:t.next,p===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Gp(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let p=Math.abs(s-t.y)/(i-t.x);ya(t,n)&&(p<h||p===h&&(t.x>a.x||t.x===a.x&&Tx(a,t)))&&(a=t,h=p)}t=t.next}while(t!==o);return a}function Tx(n,e){return kt(n.prev,n,e.prev)<0&&kt(e.next,n,n.next)<0}function wx(n,e,t,i){let s=n;do s.z===0&&(s.z=Jh(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Cx(s)}function Cx(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Jh(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Rx(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Gp(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Zr(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&Gp(n,e,t,i,s,r,a,o)}function Ix(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Px(n,e)&&(ya(n,e)&&ya(e,n)&&Lx(n,e)&&(kt(n.prev,n,e.prev)||kt(n,e.prev,e))||Cr(n,e)&&kt(n.prev,n,n.next)>0&&kt(e.prev,e,e.next)>0)}function kt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Cr(n,e){return n.x===e.x&&n.y===e.y}function Hp(n,e,t,i){let s=Xo(kt(n,e,t)),r=Xo(kt(n,e,i)),a=Xo(kt(t,i,n)),o=Xo(kt(t,i,e));return!!(s!==r&&a!==o||s===0&&qo(n,t,e)||r===0&&qo(n,i,e)||a===0&&qo(t,n,i)||o===0&&qo(t,e,i))}function qo(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Xo(n){return n>0?1:n<0?-1:0}function Px(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Hp(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function ya(n,e){return kt(n.prev,n,n.next)<0?kt(n,e,n.next)>=0&&kt(n,n.prev,e)>=0:kt(n,e,n.prev)<0||kt(n,n.next,e)<0}function Lx(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Wp(n,e){let t=Kh(n.i,n.x,n.y),i=Kh(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Hf(n,e,t,i){let s=Kh(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function va(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Kh(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Nx(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Qh=class{static triangulate(e,t,i=2){return xx(e,t,i)}},ui=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Wf(e),jf(i,e);let a=e.length;t.forEach(Wf);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,jf(i,t[l]);let o=Qh.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Wf(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function jf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var ti=class n extends vn{constructor(e=new Wn([new ye(.5,.5),new ye(-.5,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new $t(s,3)),this.setAttribute("uv",new $t(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,g=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:g-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:Dx,A,E=!1,w,C,y,M;if(m){A=m.getSpacedPoints(h),E=!0,f=!1;let le=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(h,le),C=new X,y=new X,M=new X}f||(x=0,g=0,_=0,v=0);let L=o.extractPoints(c),N=L.shape,H=L.holes;if(!ui.isClockWise(N)){N=N.reverse();for(let le=0,be=H.length;le<be;le++){let de=H[le];ui.isClockWise(de)&&(H[le]=de.reverse())}}function j(le){let de=10000000000000001e-36,_e=le[0];for(let pe=1;pe<=le.length;pe++){let me=pe%le.length,Be=le[me],ot=Be.x-_e.x,st=Be.y-_e.y,mt=ot*ot+st*st,D=Math.max(Math.abs(Be.x),Math.abs(Be.y),Math.abs(_e.x),Math.abs(_e.y)),ze=de*D*D;if(mt<=ze){le.splice(me,1),pe--;continue}_e=Be}}j(N),H.forEach(j);let U=H.length,Z=N;for(let le=0;le<U;le++){let be=H[le];N=N.concat(be)}function Y(le,be,de){return be||it("ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(be,de)}let J=N.length;function ue(le,be,de){let _e,pe,me,Be=le.x-be.x,ot=le.y-be.y,st=de.x-le.x,mt=de.y-le.y,D=Be*Be+ot*ot,ze=Be*mt-ot*st;if(Math.abs(ze)>Number.EPSILON){let ge=Math.sqrt(D),Ke=Math.sqrt(st*st+mt*mt),Se=be.x-ot/ge,qe=be.y+Be/ge,Oe=de.x-mt/Ke,$=de.y+st/Ke,d=((Oe-Se)*mt-($-qe)*st)/(Be*mt-ot*st);_e=Se+Be*d-le.x,pe=qe+ot*d-le.y;let u=_e*_e+pe*pe;if(u<=2)return new ye(_e,pe);me=Math.sqrt(u/2)}else{let ge=!1;Be>Number.EPSILON?st>Number.EPSILON&&(ge=!0):Be<-Number.EPSILON?st<-Number.EPSILON&&(ge=!0):Math.sign(ot)===Math.sign(mt)&&(ge=!0),ge?(_e=-ot,pe=Be,me=Math.sqrt(D)):(_e=Be,pe=ot,me=Math.sqrt(D/2))}return new ye(_e/me,pe/me)}let K=[];for(let le=0,be=Z.length,de=be-1,_e=le+1;le<be;le++,de++,_e++)de===be&&(de=0),_e===be&&(_e=0),K[le]=ue(Z[le],Z[de],Z[_e]);let ie=[],ce,Ie=K.concat();for(let le=0,be=U;le<be;le++){let de=H[le];ce=[];for(let _e=0,pe=de.length,me=pe-1,Be=_e+1;_e<pe;_e++,me++,Be++)me===pe&&(me=0),Be===pe&&(Be=0),ce[_e]=ue(de[_e],de[me],de[Be]);ie.push(ce),Ie=Ie.concat(ce)}let Ge;if(x===0)Ge=ui.triangulateShape(Z,H);else{let le=[],be=[];for(let de=0;de<x;de++){let _e=de/x,pe=g*Math.cos(_e*Math.PI/2),me=_*Math.sin(_e*Math.PI/2)+v;for(let Be=0,ot=Z.length;Be<ot;Be++){let st=Y(Z[Be],K[Be],me);Ve(st.x,st.y,-pe),_e===0&&le.push(st)}for(let Be=0,ot=U;Be<ot;Be++){let st=H[Be];ce=ie[Be];let mt=[];for(let D=0,ze=st.length;D<ze;D++){let ge=Y(st[D],ce[D],me);Ve(ge.x,ge.y,-pe),_e===0&&mt.push(ge)}_e===0&&be.push(mt)}}Ge=ui.triangulateShape(le,be)}let ae=Ge.length,Ae=_+v;for(let le=0;le<J;le++){let be=f?Y(N[le],Ie[le],Ae):N[le];E?(y.copy(w.normals[0]).multiplyScalar(be.x),C.copy(w.binormals[0]).multiplyScalar(be.y),M.copy(A[0]).add(y).add(C),Ve(M.x,M.y,M.z)):Ve(be.x,be.y,0)}for(let le=1;le<=h;le++)for(let be=0;be<J;be++){let de=f?Y(N[be],Ie[be],Ae):N[be];E?(y.copy(w.normals[le]).multiplyScalar(de.x),C.copy(w.binormals[le]).multiplyScalar(de.y),M.copy(A[le]).add(y).add(C),Ve(M.x,M.y,M.z)):Ve(de.x,de.y,p/h*le)}for(let le=x-1;le>=0;le--){let be=le/x,de=g*Math.cos(be*Math.PI/2),_e=_*Math.sin(be*Math.PI/2)+v;for(let pe=0,me=Z.length;pe<me;pe++){let Be=Y(Z[pe],K[pe],_e);Ve(Be.x,Be.y,p+de)}for(let pe=0,me=H.length;pe<me;pe++){let Be=H[pe];ce=ie[pe];for(let ot=0,st=Be.length;ot<st;ot++){let mt=Y(Be[ot],ce[ot],_e);E?Ve(mt.x,mt.y+A[h-1].y,A[h-1].x+de):Ve(mt.x,mt.y,p+de)}}}we(),Ne();function we(){let le=s.length/3;if(f){let be=0,de=J*be;for(let _e=0;_e<ae;_e++){let pe=Ge[_e];ct(pe[2]+de,pe[1]+de,pe[0]+de)}be=h+x*2,de=J*be;for(let _e=0;_e<ae;_e++){let pe=Ge[_e];ct(pe[0]+de,pe[1]+de,pe[2]+de)}}else{for(let be=0;be<ae;be++){let de=Ge[be];ct(de[2],de[1],de[0])}for(let be=0;be<ae;be++){let de=Ge[be];ct(de[0]+J*h,de[1]+J*h,de[2]+J*h)}}i.addGroup(le,s.length/3-le,0)}function Ne(){let le=s.length/3,be=0;Me(Z,be),be+=Z.length;for(let de=0,_e=H.length;de<_e;de++){let pe=H[de];Me(pe,be),be+=pe.length}i.addGroup(le,s.length/3-le,1)}function Me(le,be){let de=le.length;for(;--de>=0;){let _e=de,pe=de-1;pe<0&&(pe=le.length-1);for(let me=0,Be=h+x*2;me<Be;me++){let ot=J*me,st=J*(me+1),mt=be+_e+ot,D=be+pe+ot,ze=be+pe+st,ge=be+_e+st;Fe(mt,D,ze,ge)}}}function Ve(le,be,de){l.push(le),l.push(be),l.push(de)}function ct(le,be,de){Re(le),Re(be),Re(de);let _e=s.length/3,pe=b.generateTopUV(i,s,_e-3,_e-2,_e-1);je(pe[0]),je(pe[1]),je(pe[2])}function Fe(le,be,de,_e){Re(le),Re(be),Re(_e),Re(be),Re(de),Re(_e);let pe=s.length/3,me=b.generateSideWallUV(i,s,pe-6,pe-3,pe-2,pe-1);je(me[0]),je(me[1]),je(me[3]),je(me[1]),je(me[2]),je(me[3])}function Re(le){s.push(l[le*3+0]),s.push(l[le*3+1]),s.push(l[le*3+2])}function je(le){r.push(le.x),r.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Ox(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Zh[s.type]().fromJSON(s)),new n(i,e.options)}},Dx={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new ye(r,a),new ye(o,l),new ye(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],p=e[i*3+2],f=e[s*3],g=e[s*3+1],_=e[s*3+2],v=e[r*3],x=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ye(a,1-l),new ye(c,1-p),new ye(f,1-_),new ye(v,1-m)]:[new ye(o,1-l),new ye(h,1-p),new ye(g,1-_),new ye(x,1-m)]}};function Ox(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ba=class n extends vn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,p=e/o,f=t/l,g=[],_=[],v=[],x=[];for(let m=0;m<h;m++){let b=m*f-a;for(let A=0;A<c;A++){let E=A*p-r;_.push(E,-b,0),v.push(0,0,1),x.push(A/o),x.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<o;b++){let A=b+c*m,E=b+c*(m+1),w=b+1+c*(m+1),C=b+1+c*m;g.push(A,E,C),g.push(E,w,C)}this.setIndex(g),this.setAttribute("position",new $t(_,3)),this.setAttribute("normal",new $t(v,3)),this.setAttribute("uv",new $t(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Sa=class n extends vn{constructor(e=new Wn([new ye(0,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new $t(s,3)),this.setAttribute("normal",new $t(r,3)),this.setAttribute("uv",new $t(a,2));function c(h){let p=s.length/3,f=h.extractPoints(t),g=f.shape,_=f.holes;ui.isClockWise(g)===!1&&(g=g.reverse());for(let x=0,m=_.length;x<m;x++){let b=_[x];ui.isClockWise(b)===!0&&(_[x]=b.reverse())}let v=ui.triangulateShape(g,_);for(let x=0,m=_.length;x<m;x++){let b=_[x];g=g.concat(b)}for(let x=0,m=g.length;x<m;x++){let b=g[x];s.push(b.x,b.y,0),r.push(0,0,1),a.push(b.x,b.y)}for(let x=0,m=v.length;x<m;x++){let b=v[x],A=b[0]+p,E=b[1]+p,w=b[2]+p;i.push(A,E,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Ux(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};function Ux(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}function Fs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(qf(s))s.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(qf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function pn(n){let e={};for(let t=0;t<n.length;t++){let i=Fs(n[t]);for(let s in i)e[s]=i[s]}return e}function qf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Fx(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ou(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}var jp={clone:Fs,merge:pn},Bx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fi=class extends Ni{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bx,this.fragmentShader=zx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fs(e.uniforms),this.uniformsGroups=Fx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new ft().setHex(s.value);break;case"v2":this.uniforms[i].value=new ye().fromArray(s.value);break;case"v3":this.uniforms[i].value=new X().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ut().fromArray(s.value);break;case"m3":this.uniforms[i].value=new rt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new wt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ml=class extends fi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ma=class extends Ni{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ec,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var El=class extends Ni{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Al=class extends Ni{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function fr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Yo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ts=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Tl=class extends ts{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qh,endingEnd:qh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Xh:r=e,o=2*t-i;break;case Yh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Xh:a=e,l=2*i-t;break;case Yh:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,g=this._weightNext,_=(i-t)/(s-t),v=_*_,x=v*_,m=-f*x+2*f*v-f*_,b=(1+f)*x+(-1.5-2*f)*v+(-.5+f)*_+1,A=(-1-g)*x+(1.5+g)*v+.5*_,E=g*x-g*v;for(let w=0;w!==o;++w)r[w]=m*a[h+w]+b*a[c+w]+A*a[l+w]+E*a[p+w];return r}},wl=class extends ts{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),p=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*p+a[l+f]*h;return r}},Cl=class extends ts{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Rl=class extends ts{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,p=this.outTangents;if(!h||!p){let _=(i-t)/(s-t),v=1-_;for(let x=0;x!==o;++x)r[x]=a[c+x]*v+a[l+x]*_;return r}let f=o*2,g=e-1;for(let _=0;_!==o;++_){let v=a[c+_],x=a[l+_],m=g*f+_*2,b=p[m],A=p[m+1],E=e*f+_*2,w=h[E],C=h[E+1],y=$x(i,t,b,w,s);r[_]=qp(y,v,A,C,x)}return r}};function qp(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function kx(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function $x(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=qp(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=kx(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Bn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=fr(t,this.TimeBufferType),this.values=fr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:fr(e.times,Array),values:fr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Yo(e.settings)&&(i.settings={inTangents:fr(e.settings.inTangents,Array),outTangents:fr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Rl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ta:t=this.InterpolantFactoryMethodDiscrete;break;case cl:t=this.InterpolantFactoryMethodLinear;break;case Ko:t=this.InterpolantFactoryMethodSmooth;break;case jh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return nt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ta;case this.InterpolantFactoryMethodLinear:return cl;case this.InterpolantFactoryMethodSmooth:return Ko;case this.InterpolantFactoryMethodBezier:return jh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Yo(this.settings)&&(Xf(this.settings.inTangents,e),Xf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Yo(this.settings)&&(Yf(this.settings.inTangents,e),Yf(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(it("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(it("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){it("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){it("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Ig(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){it("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ko,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let p=o*i,f=p-i,g=p+i;for(let _=0;_!==i;++_){let v=t[p+_];if(v!==t[f+_]||v!==t[g+_]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let p=o*i,f=a*i;for(let g=0;g!==i;++g)t[f+g]=t[p+g]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Yo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Xf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Yf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=cl;var ns=class extends Bn{constructor(e,t,i){super(e,t,i)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=ta;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Il=class extends Bn{constructor(e,t,i,s){super(e,t,i,s)}};Il.prototype.ValueTypeName="color";var Pl=class extends Bn{constructor(e,t,i,s){super(e,t,i,s)}};Pl.prototype.ValueTypeName="number";var Ll=class extends ts{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)On.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ea=class extends Bn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Ll(this.times,this.values,this.getValueSize(),e)}};Ea.prototype.ValueTypeName="quaternion";Ea.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends Bn{constructor(e,t,i){super(e,t,i)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=ta;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Nl=class extends Bn{constructor(e,t,i,s){super(e,t,i,s)}};Nl.prototype.ValueTypeName="vector";var Dl=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,f=c.length;p<f;p+=2){let g=c[p],_=c[p+1];if(g.global&&(g.lastIndex=0),g.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Xp=new Dl,Ol=class{constructor(e){this.manager=e!==void 0?e:Xp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ol.DEFAULT_MATERIAL_NAME="__DEFAULT";var Aa=class extends Zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ft(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ta=class extends Aa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ft(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Wh=new wt,Zf=new X,Jf=new X,Ul=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.mapType=wn,this.map=null,this.mapPass=null,this.matrix=new wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qi,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new Ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Zf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zf),Jf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Jf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Wh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Wh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===yr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Wh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Zo=new X,Jo=new On,ci=new X,wa=class extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=$n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Zo,Jo,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zo,Jo,ci.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Zo,Jo,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zo,Jo,ci.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ji=new X,Kf=new ye,Qf=new ye,_n=class extends wa{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=br*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(gr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return br*2*Math.atan(Math.tan(gr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z)}getViewSize(e,t){return this.getViewBounds(e,Kf,Qf),t.subVectors(Qf,Kf)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(gr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ca=class extends wa{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},eu=class extends Ul{constructor(){super(new Ca(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ra=class extends Aa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new eu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var pr=-90,mr=1,Rr=class extends Zt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _n(pr,mr,e,t);s.layers=this.layers,this.add(s);let r=new _n(pr,mr,e,t);r.layers=this.layers,this.add(r);let a=new _n(pr,mr,e,t);a.layers=this.layers,this.add(a);let o=new _n(pr,mr,e,t);o.layers=this.layers,this.add(o);let l=new _n(pr,mr,e,t);l.layers=this.layers,this.add(l);let c=new _n(pr,mr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===$n)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===yr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,p=e.getRenderTarget(),f=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(p,f,g),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},Fl=class extends _n{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Uu="\\[\\]\\.:\\/",Vx=new RegExp("["+Uu+"]","g"),Fu="[^"+Uu+"]",Gx="[^"+Uu.replace("\\.","")+"]",Hx=/((?:WC+[\/:])*)/.source.replace("WC",Fu),Wx=/(WCOD+)?/.source.replace("WCOD",Gx),jx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fu),qx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fu),Xx=new RegExp("^"+Hx+Wx+jx+qx+"$"),Yx=["material","materials","bones","map"],tu=class{constructor(e,t,i){let s=i||Dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Dt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Vx,"")}static parseTrackName(e){let t=Xx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Yx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){it("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){it("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){it("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){it("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){it("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;it("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=tu;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Q1=new Float32Array(1);var ep=new wt,Ia=class{constructor(e,t,i=0,s=1/0){this.ray=new Ki(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Mr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):it("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ep.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ep),this}intersectObject(e,t=!0,i=[]){return nu(e,this,i,t),i.sort(tp),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)nu(e[s],this,i,t);return i.sort(tp),i}};function tp(n,e){return n.distance-e.distance}function nu(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)nu(r[a],e,t,!0)}}var Ir=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=dt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(dt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Gu=class Gu{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Gu.prototype.isMatrix2=!0;var iu=Gu;var Pa=class extends ei{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Bu(n,e,t,i){let s=Zx(i);switch(t){case Mu:return n*e;case Au:return n*e/s.components*s.byteLength;case Wl:return n*e/s.components*s.byteLength;case os:return n*e*2/s.components*s.byteLength;case jl:return n*e*2/s.components*s.byteLength;case Eu:return n*e*3/s.components*s.byteLength;case ri:return n*e*4/s.components*s.byteLength;case ql:return n*e*4/s.components*s.byteLength;case Da:case Oa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ua:case Fa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Yl:case Jl:return Math.max(n,16)*Math.max(e,8)/4;case Xl:case Zl:return Math.max(n,8)*Math.max(e,8)/2;case Kl:case Ql:case tc:case nc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ec:case Ba:case ic:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case sc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case rc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ac:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case oc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case lc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case cc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case hc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case uc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case dc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case fc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case pc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case mc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case gc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case xc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case _c:case yc:case vc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case bc:case Sc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case za:case Mc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Zx(n){switch(n){case wn:case yu:return{byteLength:1,components:1};case Dr:case vu:case si:return{byteLength:2,components:1};case Gl:case Hl:return{byteLength:2,components:4};case ni:case Vl:case ii:return{byteLength:4,components:1};case bu:case Su:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function gm(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Kx(n){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,p=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),o.onUploadCallback();let g;if(c instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)g=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?g=n.HALF_FLOAT:g=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=n.SHORT;else if(c instanceof Uint32Array)g=n.UNSIGNED_INT;else if(c instanceof Int32Array)g=n.INT;else if(c instanceof Int8Array)g=n.BYTE;else if(c instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,l,c){let h=l.array,p=l.updateRanges;if(n.bindBuffer(c,o),p.length===0)n.bufferSubData(c,0,h);else{p.sort((g,_)=>g.start-_.start);let f=0;for(let g=1;g<p.length;g++){let _=p[f],v=p[g];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++f,p[f]=v)}p.length=f+1;for(let g=0,_=p.length;g<_;g++){let v=p[g];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Qx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,e_=`#ifdef USE_ALPHAHASH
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
#endif`,t_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,n_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,i_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,s_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,r_=`#ifdef USE_AOMAP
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
#endif`,a_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,o_=`#ifdef USE_BATCHING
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
#endif`,l_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,c_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,h_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,u_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,d_=`#ifdef USE_IRIDESCENCE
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
#endif`,f_=`#ifdef USE_BUMPMAP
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
#endif`,p_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,m_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,g_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,x_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,__=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,y_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,v_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,b_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,S_=`#define PI 3.141592653589793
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
} // validated`,M_=`vec3 transformedNormal = objectNormal;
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
#endif`,E_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,A_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,T_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,w_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,C_="gl_FragColor = linearToOutputTexel( gl_FragColor );",R_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,I_=`#ifdef USE_ENVMAP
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
#endif`,P_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,L_=`#ifdef USE_ENVMAP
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
#endif`,N_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,D_=`#ifdef USE_ENVMAP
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
#endif`,O_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,U_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,F_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,B_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,z_=`#ifdef USE_GRADIENTMAP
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
}`,k_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,V_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,G_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,H_=`#ifdef USE_ENVMAP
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
#endif`,W_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,j_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,q_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,X_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Y_=`PhysicalMaterial material;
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
#endif`,Z_=`uniform sampler2D dfgLUT;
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
}`,J_=`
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
#endif`,K_=`#if defined( RE_IndirectDiffuse )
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
#endif`,Q_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ey=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ty=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ny=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ry=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ay=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,oy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ly=`#if defined( USE_POINTS_UV )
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
#endif`,cy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,uy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dy=`#if defined( USE_MORPHCOLORS )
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
#endif`,fy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,py=`#ifdef USE_MORPHTARGETS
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
#endif`,my=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_y=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,by=`#ifdef USE_NORMALMAP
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
#endif`,Sy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,My=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ey=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ay=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ty=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ry=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Iy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Py=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ly=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ny=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Oy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Uy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fy=`float getShadowMask() {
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
}`,By=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zy=`#ifdef USE_SKINNING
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
#endif`,ky=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$y=`#ifdef USE_SKINNING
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
#endif`,Vy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jy=`#ifdef USE_TRANSMISSION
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
#endif`,qy=`#ifdef USE_TRANSMISSION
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
#endif`,Xy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ky=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qy=`uniform sampler2D t2D;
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
}`,ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tv=`uniform float backgroundBlurriness;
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
}`,nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sv=`#include <common>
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
}`,rv=`#if DEPTH_PACKING == 3200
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
}`,av=`#define DISTANCE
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
}`,ov=`#define DISTANCE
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
}`,lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hv=`uniform float scale;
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
}`,uv=`uniform vec3 diffuse;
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
}`,dv=`#include <common>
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
}`,fv=`uniform vec3 diffuse;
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
}`,pv=`#define LAMBERT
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
}`,mv=`#define LAMBERT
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
}`,gv=`#define MATCAP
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
}`,xv=`#define MATCAP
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
}`,_v=`#define NORMAL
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
}`,yv=`#define NORMAL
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
}`,vv=`#define PHONG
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
}`,bv=`#define PHONG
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
}`,Sv=`#define STANDARD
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
}`,Mv=`#define STANDARD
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
}`,Ev=`#define TOON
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
}`,Av=`#define TOON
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
}`,Tv=`uniform float size;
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
}`,wv=`uniform vec3 diffuse;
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
}`,Cv=`#include <common>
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
}`,Rv=`uniform vec3 color;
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
}`,Iv=`uniform float rotation;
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
}`,Pv=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:Qx,alphahash_pars_fragment:e_,alphamap_fragment:t_,alphamap_pars_fragment:n_,alphatest_fragment:i_,alphatest_pars_fragment:s_,aomap_fragment:r_,aomap_pars_fragment:a_,batching_pars_vertex:o_,batching_vertex:l_,begin_vertex:c_,beginnormal_vertex:h_,bsdfs:u_,iridescence_fragment:d_,bumpmap_pars_fragment:f_,clipping_planes_fragment:p_,clipping_planes_pars_fragment:m_,clipping_planes_pars_vertex:g_,clipping_planes_vertex:x_,color_fragment:__,color_pars_fragment:y_,color_pars_vertex:v_,color_vertex:b_,common:S_,defaultnormal_vertex:M_,displacementmap_pars_vertex:E_,displacementmap_vertex:A_,emissivemap_fragment:T_,emissivemap_pars_fragment:w_,colorspace_fragment:C_,colorspace_pars_fragment:R_,envmap_fragment:I_,envmap_common_pars_fragment:P_,envmap_pars_fragment:L_,envmap_pars_vertex:N_,envmap_physical_pars_fragment:H_,envmap_vertex:D_,fog_vertex:O_,fog_pars_vertex:U_,fog_fragment:F_,fog_pars_fragment:B_,gradientmap_pars_fragment:z_,lightmap_pars_fragment:k_,lights_lambert_fragment:$_,lights_lambert_pars_fragment:V_,lights_pars_begin:G_,lights_toon_fragment:W_,lights_toon_pars_fragment:j_,lights_phong_fragment:q_,lights_phong_pars_fragment:X_,lights_physical_fragment:Y_,lights_physical_pars_fragment:Z_,lights_fragment_begin:J_,lights_fragment_maps:K_,lights_fragment_end:Q_,lightprobes_pars_fragment:ey,logdepthbuf_fragment:ty,logdepthbuf_pars_fragment:ny,logdepthbuf_pars_vertex:iy,logdepthbuf_vertex:sy,map_fragment:ry,map_pars_fragment:ay,map_particle_fragment:oy,map_particle_pars_fragment:ly,metalnessmap_fragment:cy,metalnessmap_pars_fragment:hy,morphinstance_vertex:uy,morphcolor_vertex:dy,morphnormal_vertex:fy,morphtarget_pars_vertex:py,morphtarget_vertex:my,normal_fragment_begin:gy,normal_fragment_maps:xy,normal_pars_fragment:_y,normal_pars_vertex:yy,normal_vertex:vy,normalmap_pars_fragment:by,clearcoat_normal_fragment_begin:Sy,clearcoat_normal_fragment_maps:My,clearcoat_pars_fragment:Ey,iridescence_pars_fragment:Ay,opaque_fragment:Ty,packing:wy,premultiplied_alpha_fragment:Cy,project_vertex:Ry,dithering_fragment:Iy,dithering_pars_fragment:Py,roughnessmap_fragment:Ly,roughnessmap_pars_fragment:Ny,shadowmap_pars_fragment:Dy,shadowmap_pars_vertex:Oy,shadowmap_vertex:Uy,shadowmask_pars_fragment:Fy,skinbase_vertex:By,skinning_pars_vertex:zy,skinning_vertex:ky,skinnormal_vertex:$y,specularmap_fragment:Vy,specularmap_pars_fragment:Gy,tonemapping_fragment:Hy,tonemapping_pars_fragment:Wy,transmission_fragment:jy,transmission_pars_fragment:qy,uv_pars_fragment:Xy,uv_pars_vertex:Yy,uv_vertex:Zy,worldpos_vertex:Jy,background_vert:Ky,background_frag:Qy,backgroundCube_vert:ev,backgroundCube_frag:tv,cube_vert:nv,cube_frag:iv,depth_vert:sv,depth_frag:rv,distance_vert:av,distance_frag:ov,equirect_vert:lv,equirect_frag:cv,linedashed_vert:hv,linedashed_frag:uv,meshbasic_vert:dv,meshbasic_frag:fv,meshlambert_vert:pv,meshlambert_frag:mv,meshmatcap_vert:gv,meshmatcap_frag:xv,meshnormal_vert:_v,meshnormal_frag:yv,meshphong_vert:vv,meshphong_frag:bv,meshphysical_vert:Sv,meshphysical_frag:Mv,meshtoon_vert:Ev,meshtoon_frag:Av,points_vert:Tv,points_frag:wv,shadow_vert:Cv,shadow_frag:Rv,sprite_vert:Iv,sprite_frag:Pv},De={common:{diffuse:{value:new ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new ft(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},gi={basic:{uniforms:pn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:pn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new ft(0)},envMapIntensity:{value:1}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:pn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new ft(0)},specular:{value:new ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:pn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:pn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new ft(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:pn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:pn([De.points,De.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:pn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:pn([De.common,De.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:pn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:pn([De.sprite,De.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distance:{uniforms:pn([De.common,De.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distance_vert,fragmentShader:pt.distance_frag},shadow:{uniforms:pn([De.lights,De.fog,{color:{value:new ft(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};gi.physical={uniforms:pn([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new ft(0)},specularColor:{value:new ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};var Ac={r:0,b:0,g:0},Lv=new wt,xm=new rt;xm.set(-1,0,0,0,1,0,0,0,1);function Nv(n,e,t,i,s,r){let a=new ft(0),o=s===!0?0:1,l,c,h=null,p=0,f=null;function g(b){let A=b.isScene===!0?b.background:null;if(A&&A.isTexture){let E=b.backgroundBlurriness>0;A=e.get(A,E)}return A}function _(b){let A=!1,E=g(b);E===null?x(a,o):E&&E.isColor&&(x(E,1),A=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(b,A){let E=g(A);E&&E.isCubeTexture?(c===void 0&&(c=new Tn(new es(1,1,1),new fi({name:"BackgroundCubeMaterial",uniforms:Fs(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,C,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=E,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Lv.makeRotationFromEuler(A.backgroundRotation)).transpose(),E.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(xm),c.material.toneMapped=yt.getTransfer(E.colorSpace)!==Tt,(h!==E||p!==E.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=E,p=E.version,f=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new Tn(new ba(2,2),new fi({name:"BackgroundMaterial",uniforms:Fs(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:as,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=yt.getTransfer(E.colorSpace)!==Tt,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||p!==E.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=E,p=E.version,f=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function x(b,A){b.getRGB(Ac,Ou(n)),t.buffers.color.setClear(Ac.r,Ac.g,Ac.b,A,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,A=1){a.set(b),o=A,x(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,x(a,o)},render:_,addToRenderList:v,dispose:m}}function Dv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(H,V,j,U,Z){let Y=!1,J=p(H,U,j,V);r!==J&&(r=J,c(r.object)),Y=g(H,U,j,Z),Y&&_(H,U,j,Z),Z!==null&&e.update(Z,n.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,E(H,V,j,U),Z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function l(){return n.createVertexArray()}function c(H){return n.bindVertexArray(H)}function h(H){return n.deleteVertexArray(H)}function p(H,V,j,U){let Z=U.wireframe===!0,Y=i[V.id];Y===void 0&&(Y={},i[V.id]=Y);let J=H.isInstancedMesh===!0?H.id:0,ue=Y[J];ue===void 0&&(ue={},Y[J]=ue);let K=ue[j.id];K===void 0&&(K={},ue[j.id]=K);let ie=K[Z];return ie===void 0&&(ie=f(l()),K[Z]=ie),ie}function f(H){let V=[],j=[],U=[];for(let Z=0;Z<t;Z++)V[Z]=0,j[Z]=0,U[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:j,attributeDivisors:U,object:H,attributes:{},index:null}}function g(H,V,j,U){let Z=r.attributes,Y=V.attributes,J=0,ue=j.getAttributes();for(let K in ue)if(ue[K].location>=0){let ce=Z[K],Ie=Y[K];if(Ie===void 0&&(K==="instanceMatrix"&&H.instanceMatrix&&(Ie=H.instanceMatrix),K==="instanceColor"&&H.instanceColor&&(Ie=H.instanceColor)),ce===void 0||ce.attribute!==Ie||Ie&&ce.data!==Ie.data)return!0;J++}return r.attributesNum!==J||r.index!==U}function _(H,V,j,U){let Z={},Y=V.attributes,J=0,ue=j.getAttributes();for(let K in ue)if(ue[K].location>=0){let ce=Y[K];ce===void 0&&(K==="instanceMatrix"&&H.instanceMatrix&&(ce=H.instanceMatrix),K==="instanceColor"&&H.instanceColor&&(ce=H.instanceColor));let Ie={};Ie.attribute=ce,ce&&ce.data&&(Ie.data=ce.data),Z[K]=Ie,J++}r.attributes=Z,r.attributesNum=J,r.index=U}function v(){let H=r.newAttributes;for(let V=0,j=H.length;V<j;V++)H[V]=0}function x(H){m(H,0)}function m(H,V){let j=r.newAttributes,U=r.enabledAttributes,Z=r.attributeDivisors;j[H]=1,U[H]===0&&(n.enableVertexAttribArray(H),U[H]=1),Z[H]!==V&&(n.vertexAttribDivisor(H,V),Z[H]=V)}function b(){let H=r.newAttributes,V=r.enabledAttributes;for(let j=0,U=V.length;j<U;j++)V[j]!==H[j]&&(n.disableVertexAttribArray(j),V[j]=0)}function A(H,V,j,U,Z,Y,J){J===!0?n.vertexAttribIPointer(H,V,j,Z,Y):n.vertexAttribPointer(H,V,j,U,Z,Y)}function E(H,V,j,U){v();let Z=U.attributes,Y=j.getAttributes(),J=V.defaultAttributeValues;for(let ue in Y){let K=Y[ue];if(K.location>=0){let ie=Z[ue];if(ie===void 0&&(ue==="instanceMatrix"&&H.instanceMatrix&&(ie=H.instanceMatrix),ue==="instanceColor"&&H.instanceColor&&(ie=H.instanceColor)),ie!==void 0){let ce=ie.normalized,Ie=ie.itemSize,Ge=e.get(ie);if(Ge===void 0)continue;let ae=Ge.buffer,Ae=Ge.type,we=Ge.bytesPerElement,Ne=Ae===n.INT||Ae===n.UNSIGNED_INT||ie.gpuType===Vl;if(ie.isInterleavedBufferAttribute){let Me=ie.data,Ve=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,ct=ie.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let Fe=0;Fe<K.locationSize;Fe++)m(K.location+Fe,Me.meshPerAttribute);H.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let Fe=0;Fe<K.locationSize;Fe++)x(K.location+Fe);n.bindBuffer(n.ARRAY_BUFFER,ae);for(let Fe=0;Fe<K.locationSize;Fe++)A(K.location+Fe,Ie/K.locationSize,Ae,ce,Ve*we,(ct+Ie/K.locationSize*Fe)*we,Ne)}else{if(ie.isInstancedBufferAttribute){for(let Me=0;Me<K.locationSize;Me++)m(K.location+Me,ie.meshPerAttribute);H.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Me=0;Me<K.locationSize;Me++)x(K.location+Me);n.bindBuffer(n.ARRAY_BUFFER,ae);for(let Me=0;Me<K.locationSize;Me++)A(K.location+Me,Ie/K.locationSize,Ae,ce,Ie*we,Ie/K.locationSize*Me*we,Ne)}}else if(J!==void 0){let ce=J[ue];if(ce!==void 0)switch(ce.length){case 2:n.vertexAttrib2fv(K.location,ce);break;case 3:n.vertexAttrib3fv(K.location,ce);break;case 4:n.vertexAttrib4fv(K.location,ce);break;default:n.vertexAttrib1fv(K.location,ce)}}}}b()}function w(){L();for(let H in i){let V=i[H];for(let j in V){let U=V[j];for(let Z in U){let Y=U[Z];for(let J in Y)h(Y[J].object),delete Y[J];delete U[Z]}}delete i[H]}}function C(H){if(i[H.id]===void 0)return;let V=i[H.id];for(let j in V){let U=V[j];for(let Z in U){let Y=U[Z];for(let J in Y)h(Y[J].object),delete Y[J];delete U[Z]}}delete i[H.id]}function y(H){for(let V in i){let j=i[V];for(let U in j){let Z=j[U];if(Z[H.id]===void 0)continue;let Y=Z[H.id];for(let J in Y)h(Y[J].object),delete Y[J];delete Z[H.id]}}}function M(H){for(let V in i){let j=i[V],U=H.isInstancedMesh===!0?H.id:0,Z=j[U];if(Z!==void 0){for(let Y in Z){let J=Z[Y];for(let ue in J)h(J[ue].object),delete J[ue];delete Z[Y]}delete j[U],Object.keys(j).length===0&&delete i[V]}}}function L(){N(),a=!0,r!==s&&(r=s,c(r.object))}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:N,dispose:w,releaseStatesOfGeometry:C,releaseStatesOfObject:M,releaseStatesOfProgram:y,initAttributes:v,enableAttribute:x,disableUnusedAttributes:b}}function Ov(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let g=0;g<h;g++)f+=c[g];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Uv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==ri&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let M=y===si&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==wn&&y!==ii&&!M&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(nt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),C=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:g,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:b,maxVaryings:A,maxFragmentUniforms:E,maxSamples:w,samples:C}}function Fv(n){let e=this,t=null,i=0,s=!1,r=!1,a=new xn,o=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let g=p.length!==0||f||i!==0||s;return s=f,i=p.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,f){t=h(p,f,0)},this.setState=function(p,f,g){let _=p.clippingPlanes,v=p.clipIntersection,x=p.clipShadows,m=n.get(p);if(!s||_===null||_.length===0||r&&!x)r?h(null):c();else{let b=r?0:i,A=b*4,E=m.clippingState||null;l.value=E,E=h(_,f,A,g);for(let w=0;w!==A;++w)E[w]=t[w];m.clippingState=E,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(p,f,g,_){let v=p!==null?p.length:0,x=null;if(v!==0){if(x=l.value,_!==!0||x===null){let m=g+v*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(x===null||x.length<m)&&(x=new Float32Array(m));for(let A=0,E=g;A!==v;++A,E+=4)a.copy(p[A]).applyMatrix4(b,o),a.normal.toArray(x,E),x[E+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,x}}var Va=class extends Un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ha(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new es(5,5,5),r=new fi({name:"CubemapFromEquirect",uniforms:Fs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:bn,blending:Ps});r.uniforms.tEquirect.value=t;let a=new Tn(s,r),o=t.minFilter;return t.minFilter===Oi&&(t.minFilter=yn),new Rr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Yp=256,Bv=3,zv=20,_m=256,ym=16,kv=3,$v=new X,Vv=new ft,wc=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Rr(1,10,null),this._boxMesh=new Tn(new es(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=$v}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,f=l.autoClearColor,g=l.autoClearDepth,_=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(Vv));let x=new Rr(i,s,h);return x.position.copy(o),x.update(l,e),l.autoClear=p,l.autoClearColor=f,l.autoClearDepth=g,l.autoClearStencil=_,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Yp,Lu(e))}_fromTexture(e,t){e.mapping===Ns||e.mapping===Nr?this._setSize(e.image.length===0?Yp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Zp(e,!1,!1),i=Math.log2(e)-Bv;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Zp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ns||e.mapping===Nr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kp()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Gv(),this._integrationMaterial=Hv());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ym);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-kv)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(_m*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Wv());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function Zp(n,e,t){return new Va(n,{minFilter:Oi,generateMipmaps:e,type:si,colorSpace:na,depthBuffer:t})}function Ga(n,e,t){return new fi({name:n,uniforms:e,vertexShader:pt.cube_vert,fragmentShader:t,side:bn,blending:Ps,depthTest:!1,depthWrite:!1})}function Gv(){return Ga("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_m}u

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
	`)}function Hv(){return Ga("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ym}},`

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
	`)}function Wv(){return Ga("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${zv}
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
	`)}function Jp(){return Ga("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Kp(){return Ga("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function jv(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,g=!1){return f==null?null:g?a(f):r(f)}function r(f){if(f&&f.isTexture){let g=f.mapping;if(g===zl||g===kl)if(e.has(f)){let _=e.get(f).texture;return o(_,f.mapping)}else{let _=f.image;if(_&&_.height>0){let v=new Va(_.height);return v.fromEquirectangularTexture(n,f),e.set(f,v),f.addEventListener("dispose",c),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let g=f.mapping,_=g===zl||g===kl,v=g===Ns||g===Nr;if(_||v){let x=t.get(f),m=x!==void 0?x.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new wc(n)),x=_?i.fromEquirectangular(f,x):i.fromCubemap(f,x),x.texture.pmremVersion=f.pmremVersion,t.set(f,x),x.texture;if(x!==void 0)return x.texture;{let b=f.image;return _&&b&&b.height>0||v&&b&&l(b)?(i===null&&(i=new wc(n)),x=_?i.fromEquirectangular(f):i.fromCubemap(f),x.texture.pmremVersion=f.pmremVersion,t.set(f,x),f.addEventListener("dispose",h),x.texture):null}}}return f}function o(f,g){return g===zl?f.mapping=Ns:g===kl&&(f.mapping=Nr),f}function l(f){let g=0,_=6;for(let v=0;v<_;v++)f[v]!==void 0&&g++;return g===_}function c(f){let g=f.target;g.removeEventListener("dispose",c);let _=e.get(g);_!==void 0&&(e.delete(g),_.dispose())}function h(f){let g=f.target;g.removeEventListener("dispose",h);let _=t.get(g);_!==void 0&&(t.delete(g),_.dispose())}function p(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function qv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Jr("WebGLRenderer: "+i+" extension not supported."),s}}}function Xv(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(let x in _.attributes)e.remove(_.attributes[x]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let v=r.get(_);v&&(e.remove(v),r.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function h(_){let v=_.attributes;for(let x in v)e.update(v[x],n.ARRAY_BUFFER)}function p(_){let v=_.index,x=_.attributes.position,m=0;if(x===void 0)return;let b=v!==null?v.array.length:x.array.length/3-1,A=x.count>=65535?la:oa,E=new A(Math.ceil(b/3)*6,1),w=E.array;if(v!==null){let y=v.array;m=v.version;for(let M=0,L=0;M<b;M+=3){let N=y[M+0],H=y[M+1],V=y[M+2];w[L++]=N,w[L++]=H,w[L++]=H,w[L++]=V,w[L++]=V,w[L++]=N}}else{m=x.version;for(let y=0,M=0;y<b;y+=3){let L=y+0,N=y+1,H=y+2;w[M++]=L,w[M++]=N,w[M++]=N,w[M++]=H,w[M++]=H,w[M++]=L}}E.version=m;let C=r.get(_);C&&e.remove(C),r.set(_,E)}function f(_){let v=r.get(_);if(v){let x=_.index;x!==null&&v.version<x.version&&p(_)}else p(_);return r.get(_)}function g(){for(let _ in s){let v=s[_].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:f,dispose:g}}function Yv(n,e,t){let i;function s(p){i=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,f){n.drawElements(i,f,r,p*a),t.update(f,i,1)}function c(p,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,p*a,g),t.update(f,i,g))}function h(p,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,p,0,g);let v=0;for(let x=0;x<g;x++)v+=f[x];t.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Zv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:it("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Jv(n,e,t){let i=new WeakMap,s=new Ut;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==p){let L=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",L)};f!==void 0&&f.texture.dispose();let g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],A=0;g===!0&&(A=1),_===!0&&(A=2),v===!0&&(A=3);let E=o.attributes.position.count*A,w=1;E>e.maxTextureSize&&(w=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let C=new Float32Array(E*w*4*p),y=new ra(C,E,w,p);y.type=ii,y.needsUpdate=!0;let M=A*4;for(let N=0;N<p;N++){let H=x[N],V=m[N],j=b[N],U=E*w*4*N;for(let Z=0;Z<H.count;Z++){let Y=Z*M;g===!0&&(s.fromBufferAttribute(H,Z),C[U+Y+0]=s.x,C[U+Y+1]=s.y,C[U+Y+2]=s.z,C[U+Y+3]=0),_===!0&&(s.fromBufferAttribute(V,Z),C[U+Y+4]=s.x,C[U+Y+5]=s.y,C[U+Y+6]=s.z,C[U+Y+7]=0),v===!0&&(s.fromBufferAttribute(j,Z),C[U+Y+8]=s.x,C[U+Y+9]=s.y,C[U+Y+10]=s.z,C[U+Y+11]=j.itemSize===4?s.w:1)}}f={count:p,texture:y,size:new ye(E,w)},i.set(o,f),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let g=0;for(let v=0;v<c.length;v++)g+=c[v];let _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Kv(n,e,t,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,p=c.geometry,f=e.get(c,p);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==h&&(g.update(),r.set(g,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Qv={[uu]:"LINEAR_TONE_MAPPING",[du]:"REINHARD_TONE_MAPPING",[fu]:"CINEON_TONE_MAPPING",[pu]:"ACES_FILMIC_TONE_MAPPING",[gu]:"AGX_TONE_MAPPING",[xu]:"NEUTRAL_TONE_MAPPING",[mu]:"CUSTOM_TONE_MAPPING"};function eb(n,e,t,i,s,r){let a=new Un(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new vn;h.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new $t([0,2,0,0,2,0],2));let p=new Ml({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Tn(h,p),g=new Ca(-1,1,1,-1,0,1),_=null,v=null,x=!1,m,b=null,A=[],E=!1;this.setSize=function(w,C){a.setSize(w,C),o!==null&&o.setSize(w,C),l!==null&&l.setSize(w,C);for(let y=0;y<A.length;y++){let M=A[y];M.setSize&&M.setSize(w,C)}},this.setEffects=function(w){A=w,E=A.length>0&&A[0].isRenderPass===!0;let C=a.width,y=a.height;A.length>0&&o===null&&(o=new Un(C,y,{type:si,depthBuffer:!1,stencilBuffer:!1}),l=new Un(C,y,{type:si,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&A.some(L=>L.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new Di(C,y),r===!0&&(c.format=Ui,c.type=Ds)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let L=0;L<A.length;L++){let N=A[L];N.setSize&&N.setSize(C,y),M&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(w,C){if(x||w.toneMapping===pi&&A.length===0)return!1;if(b=C,C!==null){let y=C.width,M=C.height;(a.width!==y||a.height!==M)&&this.setSize(y,M)}return E===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=pi,!0},this.hasRenderPass=function(){return E},this.end=function(w,C){w.toneMapping=m,x=!0;let y=a,M=o;for(let L=0;L<A.length;L++){let N=A[L];N.enabled!==!1&&(N.render(w,M,y,C),N.needsSwap!==!1&&(y=M,M=M===o?l:o))}if(_!==w.outputColorSpace||v!==w.toneMapping){_=w.outputColorSpace,v=w.toneMapping,p.defines={},yt.getTransfer(_)===Tt&&(p.defines.SRGB_TRANSFER="");let L=Qv[v];L&&(p.defines[L]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=y.texture,w.setRenderTarget(b),w.render(f,g),b=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),p.dispose()}}var vm=new An,bm=new Di(1,1),Sm=new ua(1),Mm=new ra,Em=new dl,Am=new ha,Qp=[],em=[],tm=new Float32Array(16),nm=new Float32Array(9),im=new Float32Array(4);function Ur(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Qp[s];if(r===void 0&&(r=new Float32Array(s),Qp[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Jt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Kt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Rc(n,e){let t=em[e];t===void 0&&(t=new Int32Array(e),em[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function tb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function nb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2fv(this.addr,e),Kt(t,e)}}function ib(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;n.uniform3fv(this.addr,e),Kt(t,e)}}function sb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4fv(this.addr,e),Kt(t,e)}}function rb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if(Jt(t,i))return;im.set(i),n.uniformMatrix2fv(this.addr,!1,im),Kt(t,i)}}function ab(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if(Jt(t,i))return;nm.set(i),n.uniformMatrix3fv(this.addr,!1,nm),Kt(t,i)}}function ob(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if(Jt(t,i))return;tm.set(i),n.uniformMatrix4fv(this.addr,!1,tm),Kt(t,i)}}function lb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function cb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2iv(this.addr,e),Kt(t,e)}}function hb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;n.uniform3iv(this.addr,e),Kt(t,e)}}function ub(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4iv(this.addr,e),Kt(t,e)}}function db(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function fb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2uiv(this.addr,e),Kt(t,e)}}function pb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;n.uniform3uiv(this.addr,e),Kt(t,e)}}function mb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4uiv(this.addr,e),Kt(t,e)}}function Ic(n){return n.version===0&&(n.compareFunction=Cu,n.needsUpdate=!0),n}function gb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Ic(bm):r=vm,t.setTexture2D(e||r,s)}function xb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Em,s)}function _b(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Ic(Sm):r=Am,t.setTextureCube(e||r,s)}function yb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Mm,s)}function vb(n){switch(n){case 5126:return tb;case 35664:return nb;case 35665:return ib;case 35666:return sb;case 35674:return rb;case 35675:return ab;case 35676:return ob;case 5124:case 35670:return lb;case 35667:case 35671:return cb;case 35668:case 35672:return hb;case 35669:case 35673:return ub;case 5125:return db;case 36294:return fb;case 36295:return pb;case 36296:return mb;case 35678:case 36198:case 36298:case 36306:case 35682:return gb;case 35679:case 36299:case 36307:return xb;case 35680:case 36300:case 36308:case 36293:return _b;case 36289:case 36303:case 36311:case 36292:return yb}}function bb(n,e){n.uniform1fv(this.addr,e)}function Sb(n,e){let t=Ur(e,this.size,2);n.uniform2fv(this.addr,t)}function Mb(n,e){let t=Ur(e,this.size,3);n.uniform3fv(this.addr,t)}function Eb(n,e){let t=Ur(e,this.size,4);n.uniform4fv(this.addr,t)}function Ab(n,e){let t=Ur(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Tb(n,e){let t=Ur(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function wb(n,e){let t=Ur(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Cb(n,e){n.uniform1iv(this.addr,e)}function Rb(n,e){n.uniform2iv(this.addr,e)}function Ib(n,e){n.uniform3iv(this.addr,e)}function Pb(n,e){n.uniform4iv(this.addr,e)}function Lb(n,e){n.uniform1uiv(this.addr,e)}function Nb(n,e){n.uniform2uiv(this.addr,e)}function Db(n,e){n.uniform3uiv(this.addr,e)}function Ob(n,e){n.uniform4uiv(this.addr,e)}function Ub(n,e,t){let i=this.cache,s=e.length,r=Rc(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),Kt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Ic(bm):a=vm;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Fb(n,e,t){let i=this.cache,s=e.length,r=Rc(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),Kt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Em,r[a])}function Bb(n,e,t){let i=this.cache,s=e.length,r=Rc(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),Kt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Ic(Sm):a=Am;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function zb(n,e,t){let i=this.cache,s=e.length,r=Rc(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),Kt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Mm,r[a])}function kb(n){switch(n){case 5126:return bb;case 35664:return Sb;case 35665:return Mb;case 35666:return Eb;case 35674:return Ab;case 35675:return Tb;case 35676:return wb;case 5124:case 35670:return Cb;case 35667:case 35671:return Rb;case 35668:case 35672:return Ib;case 35669:case 35673:return Pb;case 5125:return Lb;case 36294:return Nb;case 36295:return Db;case 36296:return Ob;case 35678:case 36198:case 36298:case 36306:case 35682:return Ub;case 35679:case 36299:case 36307:return Fb;case 35680:case 36300:case 36308:case 36293:return Bb;case 36289:case 36303:case 36311:case 36292:return zb}}var ju=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=vb(t.type)}},qu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=kb(t.type)}},Xu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Hu=/(\w+)(\])?(\[|\.)?/g;function sm(n,e){n.seq.push(e),n.map[e.id]=e}function $b(n,e,t){let i=n.name,s=i.length;for(Hu.lastIndex=0;;){let r=Hu.exec(i),a=Hu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){sm(t,c===void 0?new ju(o,n,e):new qu(o,n,e));break}else{let p=t.map[o];p===void 0&&(p=new Xu(o),sm(t,p)),t=p}}}var Or=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);$b(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function rm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Vb=37297,Gb=0;function Hb(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var am=new rt;function Wb(n){yt._getMatrix(am,yt.workingColorSpace,n);let e=`mat3( ${am.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(n)){case ia:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function om(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Hb(n.getShaderSource(e),o)}else return r}function jb(n,e){let t=Wb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var qb={[uu]:"Linear",[du]:"Reinhard",[fu]:"Cineon",[pu]:"ACESFilmic",[gu]:"AgX",[xu]:"Neutral",[mu]:"Custom"};function Xb(n,e){let t=qb[e];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Tc=new X;function Yb(){yt.getLuminanceCoefficients(Tc);let n=Tc.x.toFixed(4),e=Tc.y.toFixed(4),t=Tc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($a).join(`
`)}function Jb(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Kb(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function $a(n){return n!==""}function lm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function cm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Qb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yu(n){return n.replace(Qb,eS)}function eS(n,e){let t=pt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Yu(t)}var tS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hm(n){return n.replace(tS,nS)}function nS(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function um(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var iS={[La]:"SHADOWMAP_TYPE_PCF",[Pr]:"SHADOWMAP_TYPE_VSM"};function sS(n){return iS[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var rS={[Nr]:"ENVMAP_MODE_REFRACTION"};function aS(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":rS[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var oS={[hu]:"ENVMAP_BLENDING_MULTIPLY",[Mp]:"ENVMAP_BLENDING_MIX",[Ep]:"ENVMAP_BLENDING_ADD"};function lS(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":oS[n.combine]||"ENVMAP_BLENDING_NONE"}function cS(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=sS(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=aS(t),p=lS(t),f=Zb(t),g=Jb(r),_=s.createProgram(),v,x,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter($a).join(`
`),v.length>0&&(v+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter($a).join(`
`),x.length>0&&(x+=`
`)):(v=[um(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($a).join(`
`),x=[um(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==pi?"#define TONE_MAPPING":"",t.toneMapping!==pi?pt.tonemapping_pars_fragment:"",t.toneMapping!==pi?Xb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,jb("linearToOutputTexel",t.outputColorSpace),Yb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($a).join(`
`)),a=Yu(a),a=lm(a,t),a=cm(a,t),o=Yu(o),o=lm(o,t),o=cm(o,t),a=hm(a),o=hm(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,x=["#define varying in",t.glslVersion===Ru?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ru?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let b=m+v+a,A=m+x+o,E=rm(s,s.VERTEX_SHADER,b),w=rm(s,s.FRAGMENT_SHADER,A);s.attachShader(_,E),s.attachShader(_,w),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(N){if(n.debug.checkShaderErrors){let H=s.getProgramInfoLog(_)||"",V=s.getShaderInfoLog(E)||"",j=s.getShaderInfoLog(w)||"",U=H.trim(),Z=V.trim(),Y=j.trim(),J=!0,ue=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(J=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,E,w);else{let K=om(s,E,"vertex"),ie=om(s,w,"fragment");it("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+U+`
`+K+`
`+ie)}else U!==""?nt("WebGLProgram: Program Info Log:",U):(Z===""||Y==="")&&(ue=!1);ue&&(N.diagnostics={runnable:J,programLog:U,vertexShader:{log:Z,prefix:v},fragmentShader:{log:Y,prefix:x}})}s.deleteShader(E),s.deleteShader(w),y=new Or(s,_),M=Kb(s,_)}let y;this.getUniforms=function(){return y===void 0&&C(this),y};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(_,Vb)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Gb++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=w,this}var hS=0,Zu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ju(e),t.set(e,i)),i}},Ju=class{constructor(e){this.id=hS++,this.code=e,this.usedTimes=0}};function uS(n){return n===os||n===Ba||n===za}function dS(n,e,t,i,s,r){let a=new Mr,o=new Zu,l=new Set,c=[],h=new Map,p=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return l.add(y),y===0?"uv":`uv${y}`}function _(y,M,L,N,H,V){let j=N.fog,U=H.geometry,Z=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?N.environment:null,Y=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,J=e.get(y.envMap||Z,Y),ue=f[y.type],K=i.precision;y.precision!==null&&(K=i.getMaxPrecision(y.precision),K!==y.precision&&nt("WebGLProgram.getParameters:",y.precision,"not supported, using",K,"instead."));let ie=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ce=ie!==void 0?ie.length:0,Ie=0;U.morphAttributes.position!==void 0&&(Ie=1),U.morphAttributes.normal!==void 0&&(Ie=2),U.morphAttributes.color!==void 0&&(Ie=3);let Ge,ae,Ae,we;if(ue){let xe=gi[ue];Ge=xe.vertexShader,ae=xe.fragmentShader}else{Ge=y.vertexShader,ae=y.fragmentShader;let xe=o.getVertexShaderStage(y),$e=o.getFragmentShaderStage(y);o.update(y,xe,$e),Ae=xe.id,we=$e.id}let Ne=n.getRenderTarget(),Me=n.state.buffers.depth.getReversed(),Ve=H.isInstancedMesh===!0,ct=H.isBatchedMesh===!0,Fe=!!y.map,Re=!!y.matcap,je=!!J,le=je&&J.isPMREMTexture===!0,be=!!y.aoMap,de=!!y.lightMap,_e=!!y.bumpMap&&y.wireframe===!1,pe=!!y.normalMap,me=!!y.displacementMap,Be=!!y.emissiveMap,ot=!!y.metalnessMap,st=!!y.roughnessMap,mt=y.anisotropy>0,D=y.clearcoat>0,ze=y.diffuseRoughness>0,ge=y.dispersion>0,Ke=y.retroreflectivity>0,Se=y.iridescence>0,qe=y.sheen>0,Oe=y.transmission>0,$=mt&&!!y.anisotropyMap,d=D&&!!y.clearcoatMap,u=D&&!!y.clearcoatNormalMap,S=D&&!!y.clearcoatRoughnessMap,P=ze&&!!y.diffuseRoughnessMap,T=Se&&!!y.iridescenceMap,F=Se&&!!y.iridescenceThicknessMap,k=qe&&!!y.sheenColorMap,z=qe&&!!y.sheenRoughnessMap,O=!!y.specularMap,ee=!!y.specularColorMap,R=!!y.specularIntensityMap,G=Oe&&!!y.transmissionMap,W=Oe&&!!y.thicknessMap,he=!!y.gradientMap,ne=!!y.alphaMap,oe=y.alphaTest>0,ve=!!y.alphaHash,He=!!y.extensions,fe=pi;y.toneMapped&&(Ne===null||Ne.isXRRenderTarget===!0)&&(fe=n.toneMapping);let Le=le?J.isCompressedCubeTexture?J.image[0].mipmaps:J.mipmaps:null,ke={shaderID:ue,shaderType:y.type,shaderName:y.name,vertexShader:Ge,fragmentShader:ae,defines:y.defines,customVertexShaderID:Ae,customFragmentShaderID:we,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:K,batching:ct,batchingColor:ct&&H._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&H.instanceColor!==null,instancingMorph:Ve&&H.morphTexture!==null,outputColorSpace:Ne===null?n.outputColorSpace:Ne.isXRRenderTarget===!0?Ne.texture.colorSpace:yt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Fe,matcap:Re,envMap:je,envMapMode:je&&J.mapping,envMapPMREM:le,envMapMaxLod:le?Le.length-1:null,envMapSize:le?Le[0].width:null,aoMap:be,lightMap:de,bumpMap:_e,normalMap:pe,displacementMap:me,emissiveMap:Be,normalMapObjectSpace:pe&&y.normalMapType===wp,normalMapTangentSpace:pe&&y.normalMapType===Ec,packedNormalMap:pe&&y.normalMapType===Ec&&uS(y.normalMap.format),metalnessMap:ot,roughnessMap:st,anisotropy:mt,anisotropyMap:$,clearcoat:D,clearcoatMap:d,clearcoatNormalMap:u,clearcoatRoughnessMap:S,diffuseRoughness:ze,diffuseRoughnessMap:P,dispersion:ge,retroreflection:Ke,iridescence:Se,iridescenceMap:T,iridescenceThicknessMap:F,sheen:qe,sheenColorMap:k,sheenRoughnessMap:z,specularMap:O,specularColorMap:ee,specularIntensityMap:R,transmission:Oe,transmissionMap:G,thicknessMap:W,gradientMap:he,opaque:y.transparent===!1&&y.blending===Lr&&y.alphaToCoverage===!1,alphaMap:ne,alphaTest:oe,alphaHash:ve,combine:y.combine,mapUv:Fe&&g(y.map.channel),aoMapUv:be&&g(y.aoMap.channel),lightMapUv:de&&g(y.lightMap.channel),bumpMapUv:_e&&g(y.bumpMap.channel),normalMapUv:pe&&g(y.normalMap.channel),displacementMapUv:me&&g(y.displacementMap.channel),emissiveMapUv:Be&&g(y.emissiveMap.channel),metalnessMapUv:ot&&g(y.metalnessMap.channel),roughnessMapUv:st&&g(y.roughnessMap.channel),anisotropyMapUv:$&&g(y.anisotropyMap.channel),clearcoatMapUv:d&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:u&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:S&&g(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:P&&g(y.diffuseRoughnessMap.channel),iridescenceMapUv:T&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:F&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:k&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:z&&g(y.sheenRoughnessMap.channel),specularMapUv:O&&g(y.specularMap.channel),specularColorMapUv:ee&&g(y.specularColorMap.channel),specularIntensityMapUv:R&&g(y.specularIntensityMap.channel),transmissionMapUv:G&&g(y.transmissionMap.channel),thicknessMapUv:W&&g(y.thicknessMap.channel),alphaMapUv:ne&&g(y.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(pe||mt),vertexNormals:!!U.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!U.attributes.uv&&(Fe||ne),fog:!!j,useFog:y.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||U.attributes.normal===void 0&&pe===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Me,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:Ie,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:V.filter(xe=>xe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:fe,decodeVideoTexture:Fe&&y.map.isVideoTexture===!0&&yt.getTransfer(y.map.colorSpace)===Tt,decodeVideoTextureEmissive:Be&&y.emissiveMap.isVideoTexture===!0&&yt.getTransfer(y.emissiveMap.colorSpace)===Tt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===jn,flipSided:y.side===bn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:He&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&y.extensions.multiDraw===!0||ct)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ke.vertexUv1s=l.has(1),ke.vertexUv2s=l.has(2),ke.vertexUv3s=l.has(3),l.clear(),ke}function v(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let L in y.defines)M.push(L),M.push(y.defines[L]);return y.isRawShaderMaterial===!1&&(x(M,y),m(M,y),M.push(n.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function x(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapPMREM),y.push(M.envMapMaxLod),y.push(M.envMapSize),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.diffuseRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.numSunLights),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numSunLightShadows),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.numLightProbeGrids),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function m(y,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function b(y){let M=f[y.type],L;if(M){let N=gi[M];L=jp.clone(N.uniforms)}else L=y.uniforms;return L}function A(y,M){let L=h.get(M);return L!==void 0?++L.usedTimes:(L=new cS(n,M,y,s),c.push(L),h.set(M,L)),L}function E(y){if(--y.usedTimes===0){let M=c.indexOf(y);c[M]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function w(y){o.remove(y)}function C(){o.dispose()}return{getParameters:_,getProgramCacheKey:v,getUniforms:b,acquireProgram:A,releaseProgram:E,releaseShaderCache:w,programs:c,dispose:C}}function fS(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function pS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function dm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function fm(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f){let g=0;return f.isInstancedMesh&&(g+=2),f.isSkinnedMesh&&(g+=1),g}function o(f,g,_,v,x,m){let b=n[e];return b===void 0?(b={id:f.id,object:f,geometry:g,material:_,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:x,group:m},n[e]=b):(b.id=f.id,b.object=f,b.geometry=g,b.material=_,b.materialVariant=a(f),b.groupOrder=v,b.renderOrder=f.renderOrder,b.z=x,b.group=m),e++,b}function l(f,g,_,v,x,m,b){b.reversedDepth===!0&&(x=-x);let A=o(f,g,_,v,x,m);_.transmission>0?i.push(A):_.transparent===!0?s.push(A):t.push(A)}function c(f,g,_,v,x,m){let b=o(f,g,_,v,x,m);_.transmission>0?i.unshift(b):_.transparent===!0?s.unshift(b):t.unshift(b)}function h(f,g){t.length>1&&t.sort(f||pS),i.length>1&&i.sort(g||dm),s.length>1&&s.sort(g||dm)}function p(){for(let f=e,g=n.length;f<g;f++){let _=n[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:p,sort:h}}function mS(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new fm,n.set(i,[a])):s>=r.length?(a=new fm,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function gS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new X,color:new ft};break;case"SpotLight":t={position:new X,direction:new X,color:new ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new ft,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new ft,groundColor:new ft};break;case"RectAreaLight":t={color:new ft,position:new X,halfWidth:new X,halfHeight:new X};break}return n[e.id]=t,t}}}function xS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var _S=0;function yS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function vS(n){let e=new gS,t=xS(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new X);let s=new X,r=new wt,a=new wt;function o(c){let h=0,p=0,f=0;for(let V=0;V<9;V++)i.probe[V].set(0,0,0);let g=0,_=0,v=0,x=0,m=0,b=0,A=0,E=0,w=0,C=0,y=0,M=0,L=0,N=0;c.sort(yS);for(let V=0,j=c.length;V<j;V++){let U=c[V],Z=U.color,Y=U.intensity,J=U.distance,ue=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===os?ue=U.shadow.map.texture:ue=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=Z.r*Y,p+=Z.g*Y,f+=Z.b*Y;else if(U.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(U.sh.coefficients[K],Y);N++}else if(U.isSunLight){let K=e.get(U);if(K.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let ie=U.shadow,ce=t.get(U);ce.shadowIntensity=ie.intensity,ce.shadowBias=ie.bias,ce.shadowNormalBias=ie.normalBias,ce.shadowRadius=ie.radius,ce.shadowMapSize.copy(ie.mapSize).multiply(ie.getFrameExtents()),i.sunShadow[_]=ce,i.sunShadowMap[_]=ue;let Ie=ie.getViewportCount();for(let Ge=0;Ge<Ie;Ge++)i.sunShadowMatrix[v+Ge]=ie.getMatrix(Ge),i.sunShadowCascade[v+Ge]=ie._cascadeData[Ge];v+=Ie,_++}i.sun[g]=K,g++}else if(U.isDirectionalLight){let K=e.get(U);if(K.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let ie=U.shadow,ce=t.get(U);ce.shadowIntensity=ie.intensity,ce.shadowBias=ie.bias,ce.shadowNormalBias=ie.normalBias,ce.shadowRadius=ie.radius,ce.shadowMapSize=ie.mapSize,i.directionalShadow[x]=ce,i.directionalShadowMap[x]=ue,i.directionalShadowMatrix[x]=U.shadow.matrix,w++}i.directional[x]=K,x++}else if(U.isSpotLight){let K=e.get(U);K.position.setFromMatrixPosition(U.matrixWorld),K.color.copy(Z).multiplyScalar(Y),K.distance=J,K.coneCos=Math.cos(U.angle),K.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),K.decay=U.decay,i.spot[b]=K;let ie=U.shadow;if(U.map&&(i.spotLightMap[M]=U.map,M++,ie.updateMatrices(U),U.castShadow&&L++),i.spotLightMatrix[b]=ie.matrix,U.castShadow){let ce=t.get(U);ce.shadowIntensity=ie.intensity,ce.shadowBias=ie.bias,ce.shadowNormalBias=ie.normalBias,ce.shadowRadius=ie.radius,ce.shadowMapSize=ie.mapSize,i.spotShadow[b]=ce,i.spotShadowMap[b]=ue,y++}b++}else if(U.isRectAreaLight){let K=e.get(U);K.color.copy(Z).multiplyScalar(Y),K.halfWidth.set(U.width*.5,0,0),K.halfHeight.set(0,U.height*.5,0),i.rectArea[A]=K,A++}else if(U.isPointLight){let K=e.get(U);if(K.color.copy(U.color).multiplyScalar(U.intensity),K.distance=U.distance,K.decay=U.decay,U.castShadow){let ie=U.shadow,ce=t.get(U);ce.shadowIntensity=ie.intensity,ce.shadowBias=ie.bias,ce.shadowNormalBias=ie.normalBias,ce.shadowRadius=ie.radius,ce.shadowMapSize=ie.mapSize,ce.shadowCameraNear=ie.camera.near,ce.shadowCameraFar=ie.camera.far,i.pointShadow[m]=ce,i.pointShadowMap[m]=ue,i.pointShadowMatrix[m]=U.shadow.matrix,C++}i.point[m]=K,m++}else if(U.isHemisphereLight){let K=e.get(U);K.skyColor.copy(U.color).multiplyScalar(Y),K.groundColor.copy(U.groundColor).multiplyScalar(Y),i.hemi[E]=K,E++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=De.LTC_FLOAT_1,i.rectAreaLTC2=De.LTC_FLOAT_2):(i.rectAreaLTC1=De.LTC_HALF_1,i.rectAreaLTC2=De.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=p,i.ambient[2]=f;let H=i.hash;(H.sunLength!==g||H.directionalLength!==x||H.pointLength!==m||H.spotLength!==b||H.rectAreaLength!==A||H.hemiLength!==E||H.numSunShadows!==_||H.numDirectionalShadows!==w||H.numPointShadows!==C||H.numSpotShadows!==y||H.numSpotMaps!==M||H.numLightProbes!==N)&&(i.sun.length=g,i.directional.length=x,i.spot.length=b,i.rectArea.length=A,i.point.length=m,i.hemi.length=E,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=C,i.pointShadowMap.length=C,i.pointShadowMatrix.length=C,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+M-L,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=N,H.sunLength=g,H.directionalLength=x,H.pointLength=m,H.spotLength=b,H.rectAreaLength=A,H.hemiLength=E,H.numSunShadows=_,H.numDirectionalShadows=w,H.numPointShadows=C,H.numSpotShadows=y,H.numSpotMaps=M,H.numLightProbes=N,i.version=_S++)}function l(c,h){let p=0,f=0,g=0,_=0,v=0,x=0,m=h.matrixWorldInverse;for(let b=0,A=c.length;b<A;b++){let E=c[b];if(E.isSunLight){let w=i.sun[p];w.direction.setFromMatrixPosition(E.matrixWorld),w.direction.transformDirection(m),p++}else if(E.isDirectionalLight){let w=i.directional[f];w.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),f++}else if(E.isSpotLight){let w=i.spot[_];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),_++}else if(E.isRectAreaLight){let w=i.rectArea[v];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(E.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(E.width*.5,0,0),w.halfHeight.set(0,E.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),v++}else if(E.isPointLight){let w=i.point[g];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(m),g++}else if(E.isHemisphereLight){let w=i.hemi[x];w.direction.setFromMatrixPosition(E.matrixWorld),w.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:i}}function pm(n){let e=new vS(n),t=[],i=[],s=[];function r(p){h.camera=p,t.length=0,i.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):t.push(p)}function o(p){i.push(p)}function l(){e.setup(t),s.sort((p,f)=>p.priority-f.priority||p.id-f.id)}function c(p){e.setupView(t,p)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function bS(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new pm(n),e.set(s,[o])):r>=a.length?(o=new pm(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var SS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,MS=`uniform sampler2D shadow_pass;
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
}`,ES=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],AS=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],mm=new wt,ka=new X,Wu=new X;function TS(n,e,t){let i=new Qi,s=new ye,r=new ye,a=new Ut,o=new El,l=new Al,c={},h=t.maxTextureSize,p={[as]:bn,[bn]:as,[jn]:jn},f=new fi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:SS,fragmentShader:MS}),g=f.clone();g.defines.HORIZONTAL_PASS=1;let _=new vn;_.setAttribute("position",new Vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Tn(_,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=La;let m=this.type;this.render=function(C,y,M){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||C.length===0)return;this.type===sp&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=La);let L=n.getRenderTarget(),N=n.getActiveCubeFace(),H=n.getActiveMipmapLevel(),V=n.state;V.setBlending(Ps),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let j=m!==this.type;j&&y.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(Z=>Z.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,Z=C.length;U<Z;U++){let Y=C[U],J=Y.shadow;if(J===void 0){nt("WebGLShadowMap:",Y,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let ue=J.getFrameExtents();s.multiply(ue),r.copy(J.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ue.x),s.x=r.x*ue.x,J.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ue.y),s.y=r.y*ue.y,J.mapSize.y=r.y));let K=n.state.buffers.depth.getReversed();if(J.camera._reversedDepth=K,J.map===null||j===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===Pr){if(Y.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new Un(s.x,s.y,{format:os,type:si,minFilter:yn,magFilter:yn,generateMipmaps:!1}),J.map.texture.name=Y.name+".shadowMap",J.map.depthTexture=new Di(s.x,s.y,ii),J.map.depthTexture.name=Y.name+".shadowMapDepth",J.map.depthTexture.format=Pi,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=nn,J.map.depthTexture.magFilter=nn}else Y.isPointLight?(J.map=new Va(s.x),J.map.depthTexture=new ua(s.x,ni)):(J.map=new Un(s.x,s.y),J.map.depthTexture=new Di(s.x,s.y,ni)),J.map.depthTexture.name=Y.name+".shadowMap",J.map.depthTexture.format=Pi,this.type===La?(J.map.depthTexture.compareFunction=K?wu:Tu,J.map.depthTexture.minFilter=yn,J.map.depthTexture.magFilter=yn):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=nn,J.map.depthTexture.magFilter=nn);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==s.x||J.map.height!==s.y)&&J.map.setSize(s.x,s.y);let ie=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();Y.isPointLight!==!0&&J.updateMatrices(Y,M);let ce=(J.camera.layers.mask&4294967294)!==0?J.camera.layers:M.layers;for(let Ie=0;Ie<ie;Ie++){let Ge=J.getCamera(Ie);if(Y.isPointLight){let ae=J.camera,Ae=J.matrix,we=Y.distance||ae.far;we!==ae.far&&(ae.far=we,ae.updateProjectionMatrix()),ka.setFromMatrixPosition(Y.matrixWorld),ae.position.copy(ka),Wu.copy(ae.position),Wu.add(ES[Ie]),ae.up.copy(AS[Ie]),ae.lookAt(Wu),ae.updateMatrixWorld(),Ae.makeTranslation(-ka.x,-ka.y,-ka.z),mm.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),J._frustum.setFromProjectionMatrix(mm,ae.coordinateSystem,ae.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)n.setRenderTarget(J.map,Ie),n.clear();else{Ie===0&&(n.setRenderTarget(J.map),n.clear());let ae=J.getViewport(Ie);a.set(r.x*ae.x,r.y*ae.y,r.x*ae.z,r.y*ae.w),V.viewport(a)}i=J.getFrustum(Ie),E(y,M,Ge,Y,ce,this.type)}J.isPointLightShadow!==!0&&this.type===Pr&&b(J,M),J.needsUpdate=!1}m=this.type,x.needsUpdate=!1,n.setRenderTarget(L,N,H)};function b(C,y){let M=e.update(v);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,g.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,g.needsUpdate=!0),C.mapPass===null?C.mapPass=new Un(s.x,s.y,{format:os,type:si}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),f.uniforms.shadow_pass.value=C.map.depthTexture,f.uniforms.resolution.value.set(C.map.width,C.map.height),f.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(y,null,M,f,v,null),g.uniforms.shadow_pass.value=C.mapPass.texture,g.uniforms.resolution.value.set(C.map.width,C.map.height),g.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(y,null,M,g,v,null)}function A(C,y,M,L){let N=null,H=M.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(H!==void 0)N=H;else if(N=M.isPointLight===!0?l:o,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let V=N.uuid,j=y.uuid,U=c[V];U===void 0&&(U={},c[V]=U);let Z=U[j];Z===void 0&&(Z=N.clone(),U[j]=Z,y.addEventListener("dispose",w)),N=Z}if(N.visible=y.visible,N.wireframe=y.wireframe,L===Pr?N.side=y.shadowSide!==null?y.shadowSide:y.side:N.side=y.shadowSide!==null?y.shadowSide:p[y.side],N.alphaMap=y.alphaMap,N.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,N.map=y.map,N.clipShadows=y.clipShadows,N.clippingPlanes=y.clippingPlanes,N.clipIntersection=y.clipIntersection,N.displacementMap=y.displacementMap,N.displacementScale=y.displacementScale,N.displacementBias=y.displacementBias,N.wireframeLinewidth=y.wireframeLinewidth,N.linewidth=y.linewidth,M.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let V=n.properties.get(N);V.light=M}return N}function E(C,y,M,L,N,H){if(C.visible===!1)return;if(C.layers.test(N)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&H===Pr)&&(!C.frustumCulled||C.intersectsFrustum(i))){C.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,C.matrixWorld);let U=e.update(C),Z=C.material;if(Array.isArray(Z)){let Y=U.groups;for(let J=0,ue=Y.length;J<ue;J++){let K=Y[J],ie=Z[K.materialIndex];if(ie&&ie.visible){let ce=A(C,ie,L,H);C.onBeforeShadow(n,C,y,M,U,ce,K),n.renderBufferDirect(M,null,U,ce,C,K),C.onAfterShadow(n,C,y,M,U,ce,K)}}}else if(Z.visible){let Y=A(C,Z,L,H);C.onBeforeShadow(n,C,y,M,U,Y,null),n.renderBufferDirect(M,null,U,Y,C,null),C.onAfterShadow(n,C,y,M,U,Y,null)}}let j=C.children;for(let U=0,Z=j.length;U<Z;U++)E(j[U],y,M,L,N,H)}function w(C){C.target.removeEventListener("dispose",w);for(let M in c){let L=c[M],N=C.target.uuid;N in L&&(L[N].dispose(),delete L[N])}}}function wS(n,e){function t(){let R=!1,G=new Ut,W=null,he=new Ut(0,0,0,0);return{setMask:function(ne){W!==ne&&!R&&(n.colorMask(ne,ne,ne,ne),W=ne)},setLocked:function(ne){R=ne},setClear:function(ne,oe,ve,He,fe){fe===!0&&(ne*=He,oe*=He,ve*=He),G.set(ne,oe,ve,He),he.equals(G)===!1&&(n.clearColor(ne,oe,ve,He),he.copy(G))},reset:function(){R=!1,W=null,he.set(-1,0,0,0)}}}function i(){let R=!1,G=!1,W=null,he=null,ne=null;return{setReversed:function(oe){if(G!==oe){let ve=e.get("EXT_clip_control");oe?ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.ZERO_TO_ONE_EXT):ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.NEGATIVE_ONE_TO_ONE_EXT),G=oe;let He=ne;ne=null,this.setClear(He)}},getReversed:function(){return G},setTest:function(oe){oe?Me(n.DEPTH_TEST):Ve(n.DEPTH_TEST)},setMask:function(oe){W!==oe&&!R&&(n.depthMask(oe),W=oe)},setFunc:function(oe){if(G&&(oe=Bp[oe]),he!==oe){switch(oe){case el:n.depthFunc(n.NEVER);break;case tl:n.depthFunc(n.ALWAYS);break;case nl:n.depthFunc(n.LESS);break;case _r:n.depthFunc(n.LEQUAL);break;case il:n.depthFunc(n.EQUAL);break;case sl:n.depthFunc(n.GEQUAL);break;case rl:n.depthFunc(n.GREATER);break;case al:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}he=oe}},setLocked:function(oe){R=oe},setClear:function(oe){ne!==oe&&(ne=oe,G&&(oe=1-oe),n.clearDepth(oe))},reset:function(){R=!1,W=null,he=null,ne=null,G=!1}}}function s(){let R=!1,G=null,W=null,he=null,ne=null,oe=null,ve=null,He=null,fe=null;return{setTest:function(Le){R||(Le?Me(n.STENCIL_TEST):Ve(n.STENCIL_TEST))},setMask:function(Le){G!==Le&&!R&&(n.stencilMask(Le),G=Le)},setFunc:function(Le,ke,xe){(W!==Le||he!==ke||ne!==xe)&&(n.stencilFunc(Le,ke,xe),W=Le,he=ke,ne=xe)},setOp:function(Le,ke,xe){(oe!==Le||ve!==ke||He!==xe)&&(n.stencilOp(Le,ke,xe),oe=Le,ve=ke,He=xe)},setLocked:function(Le){R=Le},setClear:function(Le){fe!==Le&&(n.clearStencil(Le),fe=Le)},reset:function(){R=!1,G=null,W=null,he=null,ne=null,oe=null,ve=null,He=null,fe=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,h={},p={},f={},g=new WeakMap,_=[],v=null,x=!1,m=null,b=null,A=null,E=null,w=null,C=null,y=null,M=new ft(0,0,0),L=0,N=!1,H=null,V=null,j=null,U=null,Z=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,ue=0,K=n.getParameter(n.VERSION);K.indexOf("WebGL")!==-1?(ue=parseFloat(/^WebGL (\d)/.exec(K)[1]),J=ue>=1):K.indexOf("OpenGL ES")!==-1&&(ue=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),J=ue>=2);let ie=null,ce={},Ie=n.getParameter(n.SCISSOR_BOX),Ge=n.getParameter(n.VIEWPORT),ae=new Ut().fromArray(Ie),Ae=new Ut().fromArray(Ge);function we(R,G,W,he){let ne=new Uint8Array(4),oe=n.createTexture();n.bindTexture(R,oe),n.texParameteri(R,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(R,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ve=0;ve<W;ve++)R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY?n.texImage3D(G,0,n.RGBA,1,1,he,0,n.RGBA,n.UNSIGNED_BYTE,ne):n.texImage2D(G+ve,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ne);return oe}let Ne={};Ne[n.TEXTURE_2D]=we(n.TEXTURE_2D,n.TEXTURE_2D,1),Ne[n.TEXTURE_CUBE_MAP]=we(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ne[n.TEXTURE_2D_ARRAY]=we(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ne[n.TEXTURE_3D]=we(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Me(n.DEPTH_TEST),a.setFunc(_r),_e(!1),pe(su),Me(n.CULL_FACE),be(Ps);function Me(R){h[R]!==!0&&(n.enable(R),h[R]=!0)}function Ve(R){h[R]!==!1&&(n.disable(R),h[R]=!1)}function ct(R,G){return f[R]!==G?(n.bindFramebuffer(R,G),f[R]=G,R===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=G),R===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=G),!0):!1}function Fe(R,G){let W=_,he=!1;if(R){W=g.get(G),W===void 0&&(W=[],g.set(G,W));let ne=R.textures;if(W.length!==ne.length||W[0]!==n.COLOR_ATTACHMENT0){for(let oe=0,ve=ne.length;oe<ve;oe++)W[oe]=n.COLOR_ATTACHMENT0+oe;W.length=ne.length,he=!0}}else W[0]!==n.BACK&&(W[0]=n.BACK,he=!0);he&&n.drawBuffers(W)}function Re(R){return v!==R?(n.useProgram(R),v=R,!0):!1}let je={[Ls]:n.FUNC_ADD,[ap]:n.FUNC_SUBTRACT,[op]:n.FUNC_REVERSE_SUBTRACT};je[lp]=n.MIN,je[cp]=n.MAX;let le={[hp]:n.ZERO,[up]:n.ONE,[dp]:n.SRC_COLOR,[lu]:n.SRC_ALPHA,[_p]:n.SRC_ALPHA_SATURATE,[gp]:n.DST_COLOR,[pp]:n.DST_ALPHA,[fp]:n.ONE_MINUS_SRC_COLOR,[cu]:n.ONE_MINUS_SRC_ALPHA,[xp]:n.ONE_MINUS_DST_COLOR,[mp]:n.ONE_MINUS_DST_ALPHA,[yp]:n.CONSTANT_COLOR,[vp]:n.ONE_MINUS_CONSTANT_COLOR,[bp]:n.CONSTANT_ALPHA,[Sp]:n.ONE_MINUS_CONSTANT_ALPHA};function be(R,G,W,he,ne,oe,ve,He,fe,Le){if(R===Ps){x===!0&&(Ve(n.BLEND),x=!1);return}if(x===!1&&(Me(n.BLEND),x=!0),R!==rp){if(R!==m||Le!==N){if((b!==Ls||w!==Ls)&&(n.blendEquation(n.FUNC_ADD),b=Ls,w=Ls),Le)switch(R){case Lr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ru:n.blendFunc(n.ONE,n.ONE);break;case au:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ou:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:it("WebGLState: Invalid blending: ",R);break}else switch(R){case Lr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ru:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case au:it("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ou:it("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:it("WebGLState: Invalid blending: ",R);break}A=null,E=null,C=null,y=null,M.set(0,0,0),L=0,m=R,N=Le}return}ne=ne||G,oe=oe||W,ve=ve||he,(G!==b||ne!==w)&&(n.blendEquationSeparate(je[G],je[ne]),b=G,w=ne),(W!==A||he!==E||oe!==C||ve!==y)&&(n.blendFuncSeparate(le[W],le[he],le[oe],le[ve]),A=W,E=he,C=oe,y=ve),(He.equals(M)===!1||fe!==L)&&(n.blendColor(He.r,He.g,He.b,fe),M.copy(He),L=fe),m=R,N=!1}function de(R,G){R.side===jn?Ve(n.CULL_FACE):Me(n.CULL_FACE);let W=R.side===bn;G&&(W=!W),_e(W),R.blending===Lr&&R.transparent===!1?be(Ps):be(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let he=R.stencilWrite;o.setTest(he),he&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),Be(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?Me(n.SAMPLE_ALPHA_TO_COVERAGE):Ve(n.SAMPLE_ALPHA_TO_COVERAGE)}function _e(R){H!==R&&(R?n.frontFace(n.CW):n.frontFace(n.CCW),H=R)}function pe(R){R!==np?(Me(n.CULL_FACE),R!==V&&(R===su?n.cullFace(n.BACK):R===ip?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ve(n.CULL_FACE),V=R}function me(R){R!==j&&(J&&n.lineWidth(R),j=R)}function Be(R,G,W){R?(Me(n.POLYGON_OFFSET_FILL),(U!==G||Z!==W)&&(U=G,Z=W,a.getReversed()&&(G=-G,W=-W),n.polygonOffset(G,W))):Ve(n.POLYGON_OFFSET_FILL)}function ot(R){R?Me(n.SCISSOR_TEST):Ve(n.SCISSOR_TEST)}function st(R){R===void 0&&(R=n.TEXTURE0+Y-1),ie!==R&&(n.activeTexture(R),ie=R)}function mt(R,G,W){W===void 0&&(ie===null?W=n.TEXTURE0+Y-1:W=ie);let he=ce[W];he===void 0&&(he={type:void 0,texture:void 0},ce[W]=he),(he.type!==R||he.texture!==G)&&(ie!==W&&(n.activeTexture(W),ie=W),n.bindTexture(R,G||Ne[R]),he.type=R,he.texture=G)}function D(){let R=ce[ie];R!==void 0&&R.type!==void 0&&(n.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function ze(){try{n.compressedTexImage2D(...arguments)}catch(R){it("WebGLState:",R)}}function ge(){try{n.compressedTexImage3D(...arguments)}catch(R){it("WebGLState:",R)}}function Ke(){try{n.texSubImage2D(...arguments)}catch(R){it("WebGLState:",R)}}function Se(){try{n.texSubImage3D(...arguments)}catch(R){it("WebGLState:",R)}}function qe(){try{n.compressedTexSubImage2D(...arguments)}catch(R){it("WebGLState:",R)}}function Oe(){try{n.compressedTexSubImage3D(...arguments)}catch(R){it("WebGLState:",R)}}function $(){try{n.texStorage2D(...arguments)}catch(R){it("WebGLState:",R)}}function d(){try{n.texStorage3D(...arguments)}catch(R){it("WebGLState:",R)}}function u(){try{n.texImage2D(...arguments)}catch(R){it("WebGLState:",R)}}function S(){try{n.texImage3D(...arguments)}catch(R){it("WebGLState:",R)}}function P(R){return p[R]!==void 0?p[R]:n.getParameter(R)}function T(R,G){p[R]!==G&&(n.pixelStorei(R,G),p[R]=G)}function F(R){ae.equals(R)===!1&&(n.scissor(R.x,R.y,R.z,R.w),ae.copy(R))}function k(R){Ae.equals(R)===!1&&(n.viewport(R.x,R.y,R.z,R.w),Ae.copy(R))}function z(R,G){let W=c.get(G);W===void 0&&(W=new WeakMap,c.set(G,W));let he=W.get(R);he===void 0&&(he=n.getUniformBlockIndex(G,R.name),n.uniformBlockBinding(G,he,he),W.set(R,he))}function O(R,G,W){let ne=c.get(G).get(R);l[ne]!==W&&(n.bindBufferBase(n.UNIFORM_BUFFER,ne,W),l[ne]=W)}function ee(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},p={},ie=null,ce={},f={},l={},g=new WeakMap,_=[],v=null,x=!1,m=null,b=null,A=null,E=null,w=null,C=null,y=null,M=new ft(0,0,0),L=0,N=!1,H=null,V=null,j=null,U=null,Z=null,ae.set(0,0,n.canvas.width,n.canvas.height),Ae.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Me,disable:Ve,bindFramebuffer:ct,drawBuffers:Fe,useProgram:Re,setBlending:be,setMaterial:de,setFlipSided:_e,setCullFace:pe,setLineWidth:me,setPolygonOffset:Be,setScissorTest:ot,activeTexture:st,bindTexture:mt,unbindTexture:D,compressedTexImage2D:ze,compressedTexImage3D:ge,texImage2D:u,texImage3D:S,pixelStorei:T,getParameter:P,updateUBOMapping:z,uniformBlockBinding:O,texStorage2D:$,texStorage3D:d,texSubImage2D:Ke,texSubImage3D:Se,compressedTexSubImage2D:qe,compressedTexSubImage3D:Oe,scissor:F,viewport:k,reset:ee}}function CS(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ye,h=new WeakMap,p=new Set,f,g=new WeakMap,_=new Set,v=new FinalizationRegistry(d=>_.delete(d)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(d,u){return x?new OffscreenCanvas(d,u):sa("canvas")}function b(d,u,S){let P=1,T=$(d);if((T.width>S||T.height>S)&&(P=S/Math.max(T.width,T.height)),P<1)if(typeof HTMLImageElement<"u"&&d instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&d instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&d instanceof ImageBitmap||typeof VideoFrame<"u"&&d instanceof VideoFrame){let F=Math.floor(P*T.width),k=Math.floor(P*T.height);f===void 0&&(f=m(F,k));let z=u?m(F,k):f;return z.width=F,z.height=k,z.getContext("2d").drawImage(d,0,0,F,k),nt("WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+F+"x"+k+")."),z}else return"data"in d&&nt("WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),d;return d}function A(d){return d.generateMipmaps}function E(d){n.generateMipmap(d)}function w(d){return d.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:d.isWebGL3DRenderTarget?n.TEXTURE_3D:d.isWebGLArrayRenderTarget||d.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function C(d,u,S,P,T,F=!1){if(d!==null){if(n[d]!==void 0)return n[d];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+d+"'")}let k;P&&(k=e.get("EXT_texture_norm16"),k||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let z=u;if(u===n.RED&&(S===n.FLOAT&&(z=n.R32F),S===n.HALF_FLOAT&&(z=n.R16F),S===n.UNSIGNED_BYTE&&(z=n.R8),S===n.UNSIGNED_SHORT&&k&&(z=k.R16_EXT),S===n.SHORT&&k&&(z=k.R16_SNORM_EXT)),u===n.RED_INTEGER&&(S===n.UNSIGNED_BYTE&&(z=n.R8UI),S===n.UNSIGNED_SHORT&&(z=n.R16UI),S===n.UNSIGNED_INT&&(z=n.R32UI),S===n.BYTE&&(z=n.R8I),S===n.SHORT&&(z=n.R16I),S===n.INT&&(z=n.R32I)),u===n.RG&&(S===n.FLOAT&&(z=n.RG32F),S===n.HALF_FLOAT&&(z=n.RG16F),S===n.UNSIGNED_BYTE&&(z=n.RG8),S===n.UNSIGNED_SHORT&&k&&(z=k.RG16_EXT),S===n.SHORT&&k&&(z=k.RG16_SNORM_EXT)),u===n.RG_INTEGER&&(S===n.UNSIGNED_BYTE&&(z=n.RG8UI),S===n.UNSIGNED_SHORT&&(z=n.RG16UI),S===n.UNSIGNED_INT&&(z=n.RG32UI),S===n.BYTE&&(z=n.RG8I),S===n.SHORT&&(z=n.RG16I),S===n.INT&&(z=n.RG32I)),u===n.RGB_INTEGER&&(S===n.UNSIGNED_BYTE&&(z=n.RGB8UI),S===n.UNSIGNED_SHORT&&(z=n.RGB16UI),S===n.UNSIGNED_INT&&(z=n.RGB32UI),S===n.BYTE&&(z=n.RGB8I),S===n.SHORT&&(z=n.RGB16I),S===n.INT&&(z=n.RGB32I)),u===n.RGBA_INTEGER&&(S===n.UNSIGNED_BYTE&&(z=n.RGBA8UI),S===n.UNSIGNED_SHORT&&(z=n.RGBA16UI),S===n.UNSIGNED_INT&&(z=n.RGBA32UI),S===n.BYTE&&(z=n.RGBA8I),S===n.SHORT&&(z=n.RGBA16I),S===n.INT&&(z=n.RGBA32I)),u===n.RGB&&(S===n.UNSIGNED_SHORT&&k&&(z=k.RGB16_EXT),S===n.SHORT&&k&&(z=k.RGB16_SNORM_EXT),S===n.UNSIGNED_INT_5_9_9_9_REV&&(z=n.RGB9_E5),S===n.UNSIGNED_INT_10F_11F_11F_REV&&(z=n.R11F_G11F_B10F)),u===n.RGBA){let O=F?ia:yt.getTransfer(T);S===n.FLOAT&&(z=n.RGBA32F),S===n.HALF_FLOAT&&(z=n.RGBA16F),S===n.UNSIGNED_BYTE&&(z=O===Tt?n.SRGB8_ALPHA8:n.RGBA8),S===n.UNSIGNED_SHORT&&k&&(z=k.RGBA16_EXT),S===n.SHORT&&k&&(z=k.RGBA16_SNORM_EXT),S===n.UNSIGNED_SHORT_4_4_4_4&&(z=n.RGBA4),S===n.UNSIGNED_SHORT_5_5_5_1&&(z=n.RGB5_A1)}return(z===n.R16F||z===n.R32F||z===n.RG16F||z===n.RG32F||z===n.RGBA16F||z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),z}function y(d,u){let S;return d?u===null||u===ni||u===Ds?S=n.DEPTH24_STENCIL8:u===ii?S=n.DEPTH32F_STENCIL8:u===Dr&&(S=n.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):u===null||u===ni||u===Ds?S=n.DEPTH_COMPONENT24:u===ii?S=n.DEPTH_COMPONENT32F:u===Dr&&(S=n.DEPTH_COMPONENT16),S}function M(d,u){return A(d)===!0||d.isFramebufferTexture&&d.minFilter!==nn&&d.minFilter!==yn?Math.log2(Math.max(u.width,u.height))+1:d.mipmaps.length>0?d.mipmaps.length:d.isCompressedTexture&&Array.isArray(d.image)?u.mipmaps.length:1}function L(d){let u=new WeakRef(d);i.get(d).__ref=u,_.add(u),v.register(d,u,u)}function N(d){let u=i.get(d).__ref;u!==void 0&&(_.delete(u),v.unregister(u))}function H(d){j(d.target)}function V(d){U(d.target)}function j(d){d.removeEventListener("dispose",H),N(d),Y(d),d.isVideoTexture&&h.delete(d),d.isHTMLTexture&&p.delete(d)}function U(d){d.removeEventListener("dispose",V),N(d),ue(d)}function Z(){for(let d of _){let u=d.deref();u!==void 0&&(u.isRenderTarget===!0?U(u):j(u))}_.clear(),p.clear()}function Y(d){let u=i.get(d);if(u.__webglInit===void 0)return;let S=d.source,P=g.get(S);if(P){let T=P[u.__cacheKey];T.usedTimes--,T.usedTimes===0&&J(d),Object.keys(P).length===0&&g.delete(S)}i.remove(d)}function J(d){let u=i.get(d);n.deleteTexture(u.__webglTexture);let S=d.source,P=g.get(S);delete P[u.__cacheKey],a.memory.textures--}function ue(d){let u=i.get(d);u.__depthDisposeCallback&&u.__depthDisposeCallback();let S=d.depthTexture;if(S&&S.renderTarget===d&&j(S),d.isWebGLCubeRenderTarget)for(let T=0;T<6;T++){if(Array.isArray(u.__webglFramebuffer[T]))for(let F=0;F<u.__webglFramebuffer[T].length;F++)n.deleteFramebuffer(u.__webglFramebuffer[T][F]);else n.deleteFramebuffer(u.__webglFramebuffer[T]);u.__webglDepthbuffer&&n.deleteRenderbuffer(u.__webglDepthbuffer[T])}else{if(Array.isArray(u.__webglFramebuffer))for(let T=0;T<u.__webglFramebuffer.length;T++)n.deleteFramebuffer(u.__webglFramebuffer[T]);else n.deleteFramebuffer(u.__webglFramebuffer);if(u.__webglDepthbuffer&&n.deleteRenderbuffer(u.__webglDepthbuffer),u.__webglMultisampledFramebuffer&&n.deleteFramebuffer(u.__webglMultisampledFramebuffer),u.__webglColorRenderbuffer)for(let T=0;T<u.__webglColorRenderbuffer.length;T++)u.__webglColorRenderbuffer[T]&&n.deleteRenderbuffer(u.__webglColorRenderbuffer[T]);u.__webglDepthRenderbuffer&&n.deleteRenderbuffer(u.__webglDepthRenderbuffer)}let P=d.textures;for(let T=0,F=P.length;T<F;T++){let k=i.get(P[T]);k.__webglTexture&&(n.deleteTexture(k.__webglTexture),a.memory.textures--),i.remove(P[T])}i.remove(d)}let K=0;function ie(){K=0}function ce(){return K}function Ie(d){K=d}function Ge(){let d=K;return d>=s.maxTextures&&nt("WebGLTextures: Trying to use "+(d+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,d}function ae(d){let u=[];return u.push(d.wrapS),u.push(d.wrapT),u.push(d.wrapR||0),u.push(d.magFilter),u.push(d.minFilter),u.push(d.anisotropy),u.push(d.internalFormat),u.push(d.format),u.push(d.type),u.push(d.generateMipmaps),u.push(d.mipmapsAutoUpdate),u.push(d.premultiplyAlpha),u.push(d.flipY),u.push(d.unpackAlignment),u.push(d.colorSpace),u.join()}function Ae(d,u){let S=i.get(d);if(d.isVideoTexture&&qe(d),d.isRenderTargetTexture===!1&&d.isExternalTexture!==!0&&d.version>0&&S.__version!==d.version){let P=d.image;if(P===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(P.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{de(S,d,u);return}}else d.isExternalTexture&&(S.__webglTexture=d.sourceTexture?d.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,S.__webglTexture,n.TEXTURE0+u)}function we(d,u){let S=i.get(d);if(d.isRenderTargetTexture===!1&&d.version>0&&S.__version!==d.version){de(S,d,u);return}else d.isExternalTexture&&(S.__webglTexture=d.sourceTexture?d.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,S.__webglTexture,n.TEXTURE0+u)}function Ne(d,u){let S=i.get(d);if(d.isRenderTargetTexture===!1&&d.version>0&&S.__version!==d.version){de(S,d,u);return}t.bindTexture(n.TEXTURE_3D,S.__webglTexture,n.TEXTURE0+u)}function Me(d,u){let S=i.get(d);if(d.version>0&&S.__version!==d.version){_e(S,d,u);return}t.bindTexture(n.TEXTURE_CUBE_MAP,S.__webglTexture,n.TEXTURE0+u)}let Ve={[ol]:n.REPEAT,[hi]:n.CLAMP_TO_EDGE,[ll]:n.MIRRORED_REPEAT},ct={[nn]:n.NEAREST,[Ap]:n.NEAREST_MIPMAP_NEAREST,[Na]:n.NEAREST_MIPMAP_LINEAR,[yn]:n.LINEAR,[$l]:n.LINEAR_MIPMAP_NEAREST,[Oi]:n.LINEAR_MIPMAP_LINEAR},Fe={[Rp]:n.NEVER,[Cu]:n.ALWAYS,[Ip]:n.LESS,[Tu]:n.LEQUAL,[Pp]:n.EQUAL,[wu]:n.GEQUAL,[Lp]:n.GREATER,[Np]:n.NOTEQUAL};function Re(d,u){if(u.type===ii&&e.has("OES_texture_float_linear")===!1&&(u.magFilter===yn||u.magFilter===$l||u.magFilter===Na||u.magFilter===Oi||u.minFilter===yn||u.minFilter===$l||u.minFilter===Na||u.minFilter===Oi)&&nt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(d,n.TEXTURE_WRAP_S,Ve[u.wrapS]),n.texParameteri(d,n.TEXTURE_WRAP_T,Ve[u.wrapT]),(d===n.TEXTURE_3D||d===n.TEXTURE_2D_ARRAY)&&n.texParameteri(d,n.TEXTURE_WRAP_R,Ve[u.wrapR]),n.texParameteri(d,n.TEXTURE_MAG_FILTER,ct[u.magFilter]),n.texParameteri(d,n.TEXTURE_MIN_FILTER,ct[u.minFilter]),u.compareFunction&&(n.texParameteri(d,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(d,n.TEXTURE_COMPARE_FUNC,Fe[u.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(u.magFilter===nn||u.minFilter!==Na&&u.minFilter!==Oi||u.type===ii&&e.has("OES_texture_float_linear")===!1)return;if(u.anisotropy>1||i.get(u).__currentAnisotropy){let S=e.get("EXT_texture_filter_anisotropic");n.texParameterf(d,S.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(u.anisotropy,s.getMaxAnisotropy())),i.get(u).__currentAnisotropy=u.anisotropy}}}function je(d,u){let S=!1;d.__webglInit===void 0&&(d.__webglInit=!0,u.addEventListener("dispose",H),L(u));let P=u.source,T=g.get(P);T===void 0&&(T={},g.set(P,T));let F=ae(u);if(F!==d.__cacheKey){T[F]===void 0&&(T[F]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,S=!0),T[F].usedTimes++;let k=T[d.__cacheKey];k!==void 0&&(T[d.__cacheKey].usedTimes--,k.usedTimes===0&&J(u)),d.__cacheKey=F,d.__webglTexture=T[F].texture}return S}function le(d,u,S){return Math.floor(Math.floor(d/S)/u)}function be(d,u,S,P){let F=d.updateRanges;if(F.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,u.width,u.height,S,P,u.data);else{F.sort((R,G)=>R.start-G.start);let k=0;for(let R=1;R<F.length;R++){let G=F[k],W=F[R],he=G.start+G.count,ne=le(W.start,u.width,4),oe=le(G.start,u.width,4);W.start<=he+1&&ne===oe&&le(W.start+W.count-1,u.width,4)===ne?G.count=Math.max(G.count,W.start+W.count-G.start):(++k,F[k]=W)}F.length=k+1;let z=t.getParameter(n.UNPACK_ROW_LENGTH),O=t.getParameter(n.UNPACK_SKIP_PIXELS),ee=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,u.width);for(let R=0,G=F.length;R<G;R++){let W=F[R],he=Math.floor(W.start/4),ne=Math.ceil(W.count/4),oe=he%u.width,ve=Math.floor(he/u.width),He=ne,fe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(n.UNPACK_SKIP_ROWS,ve),t.texSubImage2D(n.TEXTURE_2D,0,oe,ve,He,fe,S,P,u.data)}d.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,z),t.pixelStorei(n.UNPACK_SKIP_PIXELS,O),t.pixelStorei(n.UNPACK_SKIP_ROWS,ee)}}function de(d,u,S){let P=n.TEXTURE_2D;(u.isDataArrayTexture||u.isCompressedArrayTexture)&&(P=n.TEXTURE_2D_ARRAY),u.isData3DTexture&&(P=n.TEXTURE_3D);let T=je(d,u),F=u.source;t.bindTexture(P,d.__webglTexture,n.TEXTURE0+S);let k=i.get(F);if(F.version!==k.__version||T===!0){if(t.activeTexture(n.TEXTURE0+S),(typeof ImageBitmap<"u"&&u.image instanceof ImageBitmap)===!1){let fe=yt.getPrimaries(yt.workingColorSpace),Le=u.colorSpace===Fi?null:yt.getPrimaries(u.colorSpace),ke=u.colorSpace===Fi||fe===Le?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,u.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,u.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke)}t.pixelStorei(n.UNPACK_ALIGNMENT,u.unpackAlignment);let O=b(u.image,!1,s.maxTextureSize);O=Oe(u,O);let ee=r.convert(u.format,u.colorSpace),R=r.convert(u.type),G=C(u.internalFormat,ee,R,u.normalized,u.colorSpace,u.isVideoTexture);Re(P,u);let W,he=u.mipmaps,ne=u.isVideoTexture!==!0,oe=k.__version===void 0||T===!0,ve=F.dataReady,He=M(u,O);if(u.isDepthTexture)G=y(u.format===Ui,u.type),oe&&(ne?t.texStorage2D(n.TEXTURE_2D,1,G,O.width,O.height):t.texImage2D(n.TEXTURE_2D,0,G,O.width,O.height,0,ee,R,null));else if(u.isDataTexture)if(he.length>0){ne&&oe&&t.texStorage2D(n.TEXTURE_2D,He,G,he[0].width,he[0].height);for(let fe=0,Le=he.length;fe<Le;fe++)W=he[fe],ne?ve&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,W.width,W.height,ee,R,W.data):t.texImage2D(n.TEXTURE_2D,fe,G,W.width,W.height,0,ee,R,W.data);u.generateMipmaps=!1}else ne?(oe&&t.texStorage2D(n.TEXTURE_2D,He,G,O.width,O.height),ve&&be(u,O,ee,R)):t.texImage2D(n.TEXTURE_2D,0,G,O.width,O.height,0,ee,R,O.data);else if(u.isCompressedTexture)if(u.isCompressedArrayTexture){ne&&oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,He,G,he[0].width,he[0].height,O.depth);for(let fe=0,Le=he.length;fe<Le;fe++)if(W=he[fe],u.format!==ri)if(ee!==null)if(ne){if(ve)if(u.layerUpdates.size>0){let ke=Bu(W.width,W.height,u.format,u.type);for(let xe of u.layerUpdates){let $e=W.data.subarray(xe*ke/W.data.BYTES_PER_ELEMENT,(xe+1)*ke/W.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,xe,W.width,W.height,1,ee,$e)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,W.width,W.height,O.depth,ee,W.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,fe,G,W.width,W.height,O.depth,0,W.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?ve&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,W.width,W.height,O.depth,ee,R,W.data):t.texImage3D(n.TEXTURE_2D_ARRAY,fe,G,W.width,W.height,O.depth,0,ee,R,W.data);u.layerUpdates.size>0&&u.clearLayerUpdates()}else{ne&&oe&&t.texStorage2D(n.TEXTURE_2D,He,G,he[0].width,he[0].height);for(let fe=0,Le=he.length;fe<Le;fe++)W=he[fe],u.format!==ri?ee!==null?ne?ve&&t.compressedTexSubImage2D(n.TEXTURE_2D,fe,0,0,W.width,W.height,ee,W.data):t.compressedTexImage2D(n.TEXTURE_2D,fe,G,W.width,W.height,0,W.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?ve&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,W.width,W.height,ee,R,W.data):t.texImage2D(n.TEXTURE_2D,fe,G,W.width,W.height,0,ee,R,W.data)}else if(u.isDataArrayTexture)if(ne){if(oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,He,G,O.width,O.height,O.depth),ve)if(u.layerUpdates.size>0){let fe=Bu(O.width,O.height,u.format,u.type);for(let Le of u.layerUpdates){let ke=O.data.subarray(Le*fe/O.data.BYTES_PER_ELEMENT,(Le+1)*fe/O.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Le,O.width,O.height,1,ee,R,ke)}u.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,O.width,O.height,O.depth,ee,R,O.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,G,O.width,O.height,O.depth,0,ee,R,O.data);else if(u.isData3DTexture)ne?(oe&&t.texStorage3D(n.TEXTURE_3D,He,G,O.width,O.height,O.depth),ve&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,O.width,O.height,O.depth,ee,R,O.data)):t.texImage3D(n.TEXTURE_3D,0,G,O.width,O.height,O.depth,0,ee,R,O.data);else if(u.isFramebufferTexture){if(oe)if(ne)t.texStorage2D(n.TEXTURE_2D,He,G,O.width,O.height);else{let fe=O.width,Le=O.height;for(let ke=0;ke<He;ke++)t.texImage2D(n.TEXTURE_2D,ke,G,fe,Le,0,ee,R,null),fe>>=1,Le>>=1}}else if(u.isHTMLTexture){if("texElementImage2D"in n){let fe=n.canvas;if(fe.hasAttribute("layoutsubtree")||fe.setAttribute("layoutsubtree","true"),O.parentNode!==fe){fe.appendChild(O),p.add(u),fe.onpaint=Le=>{let ke=Le.changedElements;for(let xe of p)ke.includes(xe.image)&&(xe.needsUpdate=!0)},fe.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,O);else{let ke=n.RGBA,xe=n.RGBA,$e=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ke,xe,$e,O)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(he.length>0){if(ne&&oe){let fe=$(he[0]);t.texStorage2D(n.TEXTURE_2D,He,G,fe.width,fe.height)}for(let fe=0,Le=he.length;fe<Le;fe++)W=he[fe],ne?ve&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,ee,R,W):t.texImage2D(n.TEXTURE_2D,fe,G,ee,R,W);u.generateMipmaps=!1}else if(ne){if(oe){let fe=$(O);t.texStorage2D(n.TEXTURE_2D,He,G,fe.width,fe.height)}ve&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ee,R,O)}else t.texImage2D(n.TEXTURE_2D,0,G,ee,R,O);A(u)&&u.mipmapsAutoUpdate===!0&&E(P),k.__version=F.version,u.onUpdate&&u.onUpdate(u)}d.__version=u.version}function _e(d,u,S){if(u.image.length!==6)return;let P=je(d,u),T=u.source;t.bindTexture(n.TEXTURE_CUBE_MAP,d.__webglTexture,n.TEXTURE0+S);let F=i.get(T);if(T.version!==F.__version||P===!0){t.activeTexture(n.TEXTURE0+S);let k=yt.getPrimaries(yt.workingColorSpace),z=u.colorSpace===Fi?null:yt.getPrimaries(u.colorSpace),O=u.colorSpace===Fi||k===z?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,u.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,u.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,u.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,O);let ee=u.isCompressedTexture||u.image[0].isCompressedTexture,R=u.image[0]&&u.image[0].isDataTexture,G=[];for(let xe=0;xe<6;xe++)!ee&&!R?G[xe]=b(u.image[xe],!0,s.maxCubemapSize):G[xe]=R?u.image[xe].image:u.image[xe],G[xe]=Oe(u,G[xe]);let W=G[0],he=r.convert(u.format,u.colorSpace),ne=r.convert(u.type),oe=C(u.internalFormat,he,ne,u.normalized,u.colorSpace),ve=u.isVideoTexture!==!0,He=F.__version===void 0||P===!0,fe=T.dataReady,Le=M(u,W);Re(n.TEXTURE_CUBE_MAP,u);let ke;if(u.isDepthTexture){if(oe=y(u.format===Ui,u.type),He)if(ve)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,oe,W.width,W.height);else for(let xe=0;xe<6;xe++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,oe,W.width,W.height,0,he,ne,null)}else if(ee){ve&&He&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Le,oe,W.width,W.height);for(let xe=0;xe<6;xe++){ke=G[xe].mipmaps;for(let $e=0;$e<ke.length;$e++){let Qe=ke[$e];u.format!==ri?he!==null?ve?fe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,$e,0,0,Qe.width,Qe.height,he,Qe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,$e,oe,Qe.width,Qe.height,0,Qe.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ve?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,$e,0,0,Qe.width,Qe.height,he,ne,Qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,$e,oe,Qe.width,Qe.height,0,he,ne,Qe.data)}}}else{if(ke=u.mipmaps,ve&&He){ke.length>0&&Le++;let xe=$(G[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Le,oe,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(R){ve?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,G[xe].width,G[xe].height,he,ne,G[xe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,oe,G[xe].width,G[xe].height,0,he,ne,G[xe].data);for(let $e=0;$e<ke.length;$e++){let St=ke[$e].image[xe].image;ve?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,$e+1,0,0,St.width,St.height,he,ne,St.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,$e+1,oe,St.width,St.height,0,he,ne,St.data)}}else{ve?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,he,ne,G[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,oe,he,ne,G[xe]);for(let $e=0;$e<ke.length;$e++){let Qe=ke[$e];ve?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,$e+1,0,0,he,ne,Qe.image[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,$e+1,oe,he,ne,Qe.image[xe])}}}A(u)&&u.mipmapsAutoUpdate===!0&&E(n.TEXTURE_CUBE_MAP),F.__version=T.version,u.onUpdate&&u.onUpdate(u)}d.__version=u.version}function pe(d,u,S,P,T,F){let k=r.convert(S.format,S.colorSpace),z=r.convert(S.type),O=C(S.internalFormat,k,z,S.normalized,S.colorSpace),ee=i.get(u),R=i.get(S);if(R.__renderTarget=u,!ee.__hasExternalTextures){let G=Math.max(1,u.width>>F),W=Math.max(1,u.height>>F);T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY?t.texImage3D(T,F,O,G,W,u.depth,0,k,z,null):t.texImage2D(T,F,O,G,W,0,k,z,null)}t.bindFramebuffer(n.FRAMEBUFFER,d),Se(u)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,P,T,R.__webglTexture,0,Ke(u)):(T===n.TEXTURE_2D||T>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&T<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,P,T,R.__webglTexture,F),t.bindFramebuffer(n.FRAMEBUFFER,null)}function me(d,u,S){if(n.bindRenderbuffer(n.RENDERBUFFER,d),u.depthBuffer){let P=u.depthTexture,T=P&&P.isDepthTexture?P.type:null,F=y(u.stencilBuffer,T),k=u.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Se(u)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ke(u),F,u.width,u.height):S?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ke(u),F,u.width,u.height):n.renderbufferStorage(n.RENDERBUFFER,F,u.width,u.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,k,n.RENDERBUFFER,d)}else{let P=u.textures;for(let T=0;T<P.length;T++){let F=P[T],k=r.convert(F.format,F.colorSpace),z=r.convert(F.type),O=C(F.internalFormat,k,z,F.normalized,F.colorSpace);Se(u)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ke(u),O,u.width,u.height):S?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ke(u),O,u.width,u.height):n.renderbufferStorage(n.RENDERBUFFER,O,u.width,u.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Be(d,u,S){let P=u.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,d),!(u.depthTexture&&u.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let T=i.get(u.depthTexture);T.__renderTarget=u;let F=P?u.depthTexture.image[0]:u.depthTexture.image;(!T.__webglTexture||F.width!==u.width||F.height!==u.height)&&(F.width=u.width,F.height=u.height,u.depthTexture.needsUpdate=!0),P?Me(u.depthTexture,0):Ae(u.depthTexture,0);let k=T.__webglTexture,z=Ke(u),O=P?n.TEXTURE_CUBE_MAP_POSITIVE_X+S:n.TEXTURE_2D,ee=u.depthTexture.format===Ui?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(u.depthTexture.format===Pi)Se(u)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,O,k,0,z):n.framebufferTexture2D(n.FRAMEBUFFER,ee,O,k,0);else if(u.depthTexture.format===Ui)Se(u)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,O,k,0,z):n.framebufferTexture2D(n.FRAMEBUFFER,ee,O,k,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ot(d){let u=i.get(d),S=d.isWebGLCubeRenderTarget===!0;if(u.__boundDepthTexture!==d.depthTexture){let P=d.depthTexture;if(u.__depthDisposeCallback&&u.__depthDisposeCallback(),P){let T=()=>{delete u.__boundDepthTexture,delete u.__depthDisposeCallback,P.removeEventListener("dispose",T)};P.addEventListener("dispose",T),u.__depthDisposeCallback=T}u.__boundDepthTexture=P}if(d.depthTexture&&!u.__autoAllocateDepthBuffer)if(S)for(let P=0;P<6;P++)Be(u.__webglFramebuffer[P],d,P);else d.texture.mipmaps.length>0?Be(u.__webglFramebuffer[0],d,0):Be(u.__webglFramebuffer,d,0);else if(S){u.__webglDepthbuffer=[];for(let P=0;P<6;P++)if(t.bindFramebuffer(n.FRAMEBUFFER,u.__webglFramebuffer[P]),u.__webglDepthbuffer[P]===void 0)u.__webglDepthbuffer[P]=n.createRenderbuffer(),me(u.__webglDepthbuffer[P],d,!1);else{let T=d.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,F=u.__webglDepthbuffer[P];n.bindRenderbuffer(n.RENDERBUFFER,F),n.framebufferRenderbuffer(n.FRAMEBUFFER,T,n.RENDERBUFFER,F)}}else if(d.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,u.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,u.__webglFramebuffer),u.__webglDepthbuffer===void 0)u.__webglDepthbuffer=n.createRenderbuffer(),me(u.__webglDepthbuffer,d,!1);else{let T=d.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,F=u.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,F),n.framebufferRenderbuffer(n.FRAMEBUFFER,T,n.RENDERBUFFER,F)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function st(d,u,S){let P=i.get(d);u!==void 0&&pe(P.__webglFramebuffer,d,d.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),S!==void 0&&ot(d)}function mt(d){let u=d.texture,S=i.get(d),P=i.get(u);d.addEventListener("dispose",V),L(d);let T=d.textures,F=d.isWebGLCubeRenderTarget===!0,k=T.length>1;if(k||(P.__webglTexture===void 0&&(P.__webglTexture=n.createTexture()),P.__version=u.version,a.memory.textures++),F){S.__webglFramebuffer=[];for(let z=0;z<6;z++)if(u.mipmaps.length>0){S.__webglFramebuffer[z]=[];for(let O=0;O<u.mipmaps.length;O++)S.__webglFramebuffer[z][O]=n.createFramebuffer()}else S.__webglFramebuffer[z]=n.createFramebuffer()}else{if(u.mipmaps.length>0){S.__webglFramebuffer=[];for(let z=0;z<u.mipmaps.length;z++)S.__webglFramebuffer[z]=n.createFramebuffer()}else S.__webglFramebuffer=n.createFramebuffer();if(k)for(let z=0,O=T.length;z<O;z++){let ee=i.get(T[z]);ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture(),a.memory.textures++)}if(d.samples>0&&Se(d)===!1){S.__webglMultisampledFramebuffer=n.createFramebuffer(),S.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,S.__webglMultisampledFramebuffer);for(let z=0;z<T.length;z++){let O=T[z];S.__webglColorRenderbuffer[z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,S.__webglColorRenderbuffer[z]);let ee=r.convert(O.format,O.colorSpace),R=r.convert(O.type),G=C(O.internalFormat,ee,R,O.normalized,O.colorSpace,d.isXRRenderTarget===!0),W=Ke(d);n.renderbufferStorageMultisample(n.RENDERBUFFER,W,G,d.width,d.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+z,n.RENDERBUFFER,S.__webglColorRenderbuffer[z])}n.bindRenderbuffer(n.RENDERBUFFER,null),d.depthBuffer&&(S.__webglDepthRenderbuffer=n.createRenderbuffer(),me(S.__webglDepthRenderbuffer,d,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(F){t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture),Re(n.TEXTURE_CUBE_MAP,u);for(let z=0;z<6;z++)if(u.mipmaps.length>0)for(let O=0;O<u.mipmaps.length;O++)pe(S.__webglFramebuffer[z][O],d,u,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+z,O);else pe(S.__webglFramebuffer[z],d,u,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+z,0);A(u)?E(n.TEXTURE_CUBE_MAP):u.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,u.mipmaps.length-1),t.unbindTexture()}else if(k){for(let z=0,O=T.length;z<O;z++){let ee=T[z],R=i.get(ee),G=n.TEXTURE_2D;(d.isWebGL3DRenderTarget||d.isWebGLArrayRenderTarget)&&(G=d.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(G,R.__webglTexture),Re(G,ee),pe(S.__webglFramebuffer,d,ee,n.COLOR_ATTACHMENT0+z,G,0),A(ee)&&E(G)}t.unbindTexture()}else{let z=n.TEXTURE_2D;if((d.isWebGL3DRenderTarget||d.isWebGLArrayRenderTarget)&&(z=d.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(z,P.__webglTexture),Re(z,u),u.mipmaps.length>0)for(let O=0;O<u.mipmaps.length;O++)pe(S.__webglFramebuffer[O],d,u,n.COLOR_ATTACHMENT0,z,O);else pe(S.__webglFramebuffer,d,u,n.COLOR_ATTACHMENT0,z,0);A(u)?E(z):u.mipmaps.length>0&&n.texParameteri(z,n.TEXTURE_MAX_LEVEL,u.mipmaps.length-1),t.unbindTexture()}d.depthBuffer&&ot(d)}function D(d){let u=d.textures;for(let S=0,P=u.length;S<P;S++){let T=u[S];if(A(T)&&T.mipmapsAutoUpdate===!0){let F=w(d),k=i.get(T).__webglTexture;t.bindTexture(F,k),E(F),t.unbindTexture()}}}let ze=[];function ge(d){if(d.samples>0){if(Se(d)===!1){let u=d.textures,S=d.width,P=d.height,T=n.COLOR_BUFFER_BIT,F=d.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,k=i.get(d),z=u.length>1;if(z)for(let ee=0;ee<u.length;ee++)t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,k.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,k.__webglMultisampledFramebuffer),d.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,k.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,k.__webglFramebuffer);for(let ee=0;ee<u.length;ee++){if(d.resolveDepthBuffer&&(d.depthBuffer&&(T|=n.DEPTH_BUFFER_BIT),d.stencilBuffer&&d.resolveStencilBuffer&&(T|=n.STENCIL_BUFFER_BIT)),z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,k.__webglColorRenderbuffer[ee]);let R=i.get(u[ee]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,R,0)}n.blitFramebuffer(0,0,S,P,0,0,S,P,T,n.NEAREST),l===!0&&(ze.length=0,ze.push(n.COLOR_ATTACHMENT0+ee),d.depthBuffer&&d.storeMultisampledDepthBuffer===!1&&ze.push(F),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ze))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),z)for(let ee=0;ee<u.length;ee++){t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,k.__webglColorRenderbuffer[ee]);let R=i.get(u[ee]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,k.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.TEXTURE_2D,R,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,k.__webglMultisampledFramebuffer)}else if(d.depthBuffer&&d.storeMultisampledDepthBuffer===!1&&l){let u=d.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[u])}}}function Ke(d){return Math.min(s.maxSamples,d.samples)}function Se(d){let u=i.get(d);return d.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&u.__useRenderToTexture!==!1}function qe(d){let u=a.render.frame;h.get(d)!==u&&(h.set(d,u),d.update())}function Oe(d,u){let S=d.colorSpace,P=d.format,T=d.type;return d.isCompressedTexture===!0||d.isVideoTexture===!0||S!==na&&S!==Fi&&(yt.getTransfer(S)===Tt?(P!==ri||T!==wn)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):it("WebGLTextures: Unsupported texture color space:",S)),u}function $(d){return typeof HTMLImageElement<"u"&&d instanceof HTMLImageElement?(c.width=d.naturalWidth||d.width,c.height=d.naturalHeight||d.height):typeof VideoFrame<"u"&&d instanceof VideoFrame?(c.width=d.displayWidth,c.height=d.displayHeight):(c.width=d.width,c.height=d.height),c}this.allocateTextureUnit=Ge,this.resetTextureUnits=ie,this.getTextureUnits=ce,this.setTextureUnits=Ie,this.setTexture2D=Ae,this.setTexture2DArray=we,this.setTexture3D=Ne,this.setTextureCube=Me,this.rebindTextures=st,this.setupRenderTarget=mt,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=ot,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=Se,this.dispose=Z}function RS(n,e){function t(i,s=Fi){let r,a=yt.getTransfer(s);if(i===wn)return n.UNSIGNED_BYTE;if(i===Gl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Hl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===bu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Su)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===yu)return n.BYTE;if(i===vu)return n.SHORT;if(i===Dr)return n.UNSIGNED_SHORT;if(i===Vl)return n.INT;if(i===ni)return n.UNSIGNED_INT;if(i===ii)return n.FLOAT;if(i===si)return n.HALF_FLOAT;if(i===Mu)return n.ALPHA;if(i===Eu)return n.RGB;if(i===ri)return n.RGBA;if(i===Pi)return n.DEPTH_COMPONENT;if(i===Ui)return n.DEPTH_STENCIL;if(i===Au)return n.RED;if(i===Wl)return n.RED_INTEGER;if(i===os)return n.RG;if(i===jl)return n.RG_INTEGER;if(i===ql)return n.RGBA_INTEGER;if(i===Da||i===Oa||i===Ua||i===Fa)if(a===Tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Da)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Da)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Oa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Xl||i===Yl||i===Zl||i===Jl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Xl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Zl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Jl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Kl||i===Ql||i===ec||i===tc||i===nc||i===Ba||i===ic)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Kl||i===Ql)return a===Tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ec)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===tc)return r.COMPRESSED_R11_EAC;if(i===nc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ba)return r.COMPRESSED_RG11_EAC;if(i===ic)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===sc||i===rc||i===ac||i===oc||i===lc||i===cc||i===hc||i===uc||i===dc||i===fc||i===pc||i===mc||i===gc||i===xc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===sc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===rc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ac)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===oc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===lc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===cc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===hc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===uc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===dc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===fc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===pc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===mc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===gc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===xc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===_c||i===yc||i===vc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===_c)return a===Tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===yc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===vc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===bc||i===Sc||i===za||i===Mc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===bc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Sc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===za)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Mc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ds?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var IS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,PS=`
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

}`,Ku=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new da(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new fi({vertexShader:IS,fragmentShader:PS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Tn(new ba(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qu=class extends ei{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,p=null,f=null,g=null,_=null,v=typeof XRWebGLBinding<"u",x=new Ku,m={},b=t.getContextAttributes(),A=null,E=null,w=[],C=[],y=new ye,M=null,L=null,N=new _n;N.viewport=new Ut;let H=new _n;H.viewport=new Ut;let V=[N,H],j=new Fl,U=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let Ae=w[ae];return Ae===void 0&&(Ae=new Er,w[ae]=Ae),Ae.getTargetRaySpace()},this.getControllerGrip=function(ae){let Ae=w[ae];return Ae===void 0&&(Ae=new Er,w[ae]=Ae),Ae.getGripSpace()},this.getHand=function(ae){let Ae=w[ae];return Ae===void 0&&(Ae=new Er,w[ae]=Ae),Ae.getHandSpace()};function Y(ae){let Ae=C.indexOf(ae.inputSource);if(Ae===-1)return;let we=w[Ae];we!==void 0&&(we.update(ae.inputSource,ae.frame,c||a),we.dispatchEvent({type:ae.type,data:ae.inputSource}))}function J(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",ue);for(let ae=0;ae<w.length;ae++){let Ae=C[ae];Ae!==null&&(C[ae]=null,w[ae].disconnect(Ae))}U=null,Z=null,x.reset();for(let ae in m)delete m[ae];if(e.setRenderTarget(A),g=null,f=null,p=null,s=null,E=null,Ge.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(y.width,y.height,!1),L!==null){let ae=L.camera;ae.fov=L.fov,ae.zoom=L.zoom,ae.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ae){r=ae,i.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){o=ae,i.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ae){c=ae},this.getBaseLayer=function(){return f!==null?f:g},this.getBinding=function(){return p===null&&v&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(ae){if(s=ae,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",J),s.addEventListener("inputsourceschange",ue),b.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(y),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Ne=null,Me=null;b.depth&&(Me=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=b.stencil?Ui:Pi,Ne=b.stencil?Ds:ni);let Ve={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};p=this.getBinding(),f=p.createProjectionLayer(Ve),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),E=new Un(f.textureWidth,f.textureHeight,{format:ri,type:wn,depthTexture:new Di(f.textureWidth,f.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let we={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,we),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),E=new Un(g.framebufferWidth,g.framebufferHeight,{format:ri,type:wn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ge.setContext(s),Ge.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ue(ae){for(let Ae=0;Ae<ae.removed.length;Ae++){let we=ae.removed[Ae],Ne=C.indexOf(we);Ne>=0&&(C[Ne]=null,w[Ne].disconnect(we))}for(let Ae=0;Ae<ae.added.length;Ae++){let we=ae.added[Ae],Ne=C.indexOf(we);if(Ne===-1){for(let Ve=0;Ve<w.length;Ve++)if(Ve>=C.length){C.push(we),Ne=Ve;break}else if(C[Ve]===null){C[Ve]=we,Ne=Ve;break}if(Ne===-1)break}let Me=w[Ne];Me&&Me.connect(we)}}function K(ae,Ae){Ae===null?ae.matrixWorld.copy(ae.matrix):ae.matrixWorld.multiplyMatrices(Ae.matrixWorld,ae.matrix),ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(s===null)return;let Ae=ae.near,we=ae.far;x.texture!==null&&(x.depthNear>0&&(Ae=x.depthNear),x.depthFar>0&&(we=x.depthFar)),j.near=H.near=N.near=Ae,j.far=H.far=N.far=we,(U!==j.near||Z!==j.far)&&(s.updateRenderState({depthNear:j.near,depthFar:j.far}),U=j.near,Z=j.far),j.layers.mask=ae.layers.mask|6,N.layers.mask=j.layers.mask&-5,H.layers.mask=j.layers.mask&-3;let Ne=ae.parent,Me=j.cameras;K(j,Ne);for(let Ve=0;Ve<Me.length;Ve++)K(Me[Ve],Ne);j.projectionMatrix.copy(N.projectionMatrix),j.projectionMatrixInverse.copy(N.projectionMatrixInverse),L===null&&ae.isPerspectiveCamera&&(L={camera:ae,fov:ae.fov,zoom:ae.zoom}),ie(ae,j,Ne)};function ie(ae,Ae,we){we===null?ae.matrix.copy(Ae.matrixWorld):(ae.matrix.copy(we.matrixWorld),ae.matrix.invert(),ae.matrix.multiply(Ae.matrixWorld)),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.updateMatrixWorld(!0),ae.projectionMatrix.copy(Ae.projectionMatrix),ae.projectionMatrixInverse.copy(Ae.projectionMatrixInverse),ae.isPerspectiveCamera&&(ae.fov=br*2*Math.atan(1/ae.projectionMatrix.elements[5]),ae.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(!(f===null&&g===null))return l},this.setFoveation=function(ae){l=ae,f!==null&&(f.fixedFoveation=ae),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=ae)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(j)},this.getCameraTexture=function(ae){return m[ae]};let ce=null;function Ie(ae,Ae){if(h=Ae.getViewerPose(c||a),_=Ae,h!==null){let we=h.views;g!==null&&(e.setRenderTargetFramebuffer(E,g.framebuffer),e.setRenderTarget(E));let Ne=!1;we.length!==j.cameras.length&&(j.cameras.length=0,Ne=!0);for(let Fe=0;Fe<we.length;Fe++){let Re=we[Fe],je=null;if(g!==null)je=g.getViewport(Re);else{let be=p.getViewSubImage(f,Re);je=be.viewport,Fe===0&&(e.setRenderTargetTextures(E,be.colorTexture,be.depthStencilTexture),e.setRenderTarget(E))}let le=V[Fe];le===void 0&&(le=new _n,le.layers.enable(Fe),le.viewport=new Ut,V[Fe]=le),le.matrix.fromArray(Re.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(Re.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(je.x,je.y,je.width,je.height),Fe===0&&(j.matrix.copy(le.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),Ne===!0&&j.cameras.push(le)}let Me=s.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){p=i.getBinding();let Fe=p.getDepthInformation(we[0]);Fe&&Fe.isValid&&Fe.texture&&x.init(Fe,s.renderState)}if(Me&&Me.includes("camera-access")&&v){e.state.unbindTexture(),p=i.getBinding();for(let Fe=0;Fe<we.length;Fe++){let Re=we[Fe].camera;if(Re){let je=m[Re];je||(je=new da,m[Re]=je);let le=p.getCameraImage(Re);je.sourceTexture=le}}}}for(let we=0;we<w.length;we++){let Ne=C[we],Me=w[we];Ne!==null&&Me!==void 0&&Me.update(Ne,Ae,c||a)}ce&&ce(ae,Ae),Ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Ae}),_=null}let Ge=new gm;Ge.setAnimationLoop(Ie),this.setAnimationLoop=function(ae){ce=ae},this.dispose=function(){}}},LS=new wt,Tm=new rt;Tm.set(-1,0,0,0,1,0,0,0,1);function NS(n,e){function t(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function i(x,m){m.color.getRGB(x.fogColor.value,Ou(n)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,b,A,E){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(x,m):m.isMeshLambertMaterial?(r(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(x,m),p(x,m)):m.isMeshPhongMaterial?(r(x,m),h(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(x,m),f(x,m),m.isMeshPhysicalMaterial&&g(x,m,E)):m.isMeshMatcapMaterial?(r(x,m),_(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),v(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(a(x,m),m.isLineDashedMaterial&&o(x,m)):m.isPointsMaterial?l(x,m,b,A):m.isSpriteMaterial?c(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,t(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===bn&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,t(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===bn&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,t(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,t(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let b=e.get(m),A=b.envMap,E=b.envMapRotation;A&&(x.envMap.value=A,x.envMapRotation.value.setFromMatrix4(LS.makeRotationFromEuler(E)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Tm),x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,x.aoMapTransform))}function a(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform))}function o(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function l(x,m,b,A){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*b,x.scale.value=A*.5,m.map&&(x.map.value=m.map,t(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function c(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function h(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function p(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function f(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function g(x,m,b){x.ior.value=m.ior,m.diffuseRoughness>0&&(x.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===bn&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.retroreflectivity>0&&(x.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=b.texture,x.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,x.specularIntensityMapTransform))}function _(x,m){m.matcap&&(x.matcap.value=m.matcap)}function v(x,m){let b=e.get(m).light;x.referencePosition.value.setFromMatrixPosition(b.matrixWorld),x.nearDistance.value=b.shadow.camera.near,x.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function DS(n,e,t,i){let s={},r={};function a(b,A){let E=A.program;i.uniformBlockBinding(b,E,s[b.id])}function o(b,A){let E=s[b.id];E===void 0&&(_(b),E=l(b),s[b.id]=E,b.addEventListener("dispose",x));let w=A.program;i.updateUBOMapping(b,w);let C=e.render.frame;r[b.id]!==C&&(c(b),r[b.id]=C)}function l(b){let A=n.createBuffer(),E=b.__size,w=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,E,w),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function c(b){let A=s[b.id],E=b.uniforms,w=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let C=0,y=E.length;C<y;C++){let M=E[C];if(Array.isArray(M))for(let L=0,N=M.length;L<N;L++)h(M[L],C,L,w);else h(M,C,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(b,A,E,w){if(f(b,A,E,w)===!0){let C=b.__offset,y=b.value;if(Array.isArray(y)){let M=0;for(let L=0;L<y.length;L++){let N=y[L],H=v(N,!0);p(N,b.__data,M),M+=H.storage/Float32Array.BYTES_PER_ELEMENT}}else p(y,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,C,b.__data)}}function p(b,A,E){typeof b=="number"||typeof b=="boolean"?A[E]=b:b.isMatrix3?(A[E]=b.elements[0],A[E+1]=b.elements[1],A[E+2]=b.elements[2],A[E+3]=0,A[E+4]=b.elements[3],A[E+5]=b.elements[4],A[E+6]=b.elements[5],A[E+7]=0,A[E+8]=b.elements[6],A[E+9]=b.elements[7],A[E+10]=b.elements[8],A[E+11]=0):ArrayBuffer.isView(b)?A.set(b.subarray(0,A.length-E),E):b.toArray(A,E)}function f(b,A,E,w){let C=b.value,y=A+"_"+E;if(Array.isArray(C)){w[y]===void 0&&(w[y]=[]);let M=w[y],L=!1;for(let N=0;N<C.length;N++)g(C[N],M,N)===!0&&(L=!0);return L}return g(C,w,y)}function g(b,A,E){if(A[E]===void 0)return typeof b=="number"||typeof b=="boolean"?A[E]=b:ArrayBuffer.isView(b)?A[E]=b.slice():A[E]=b.clone(),!0;{let w=A[E];if(typeof b=="number"||typeof b=="boolean"){if(w!==b)return A[E]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(w.equals(b)===!1)return w.copy(b),!0}}return!1}function _(b){let A=b.uniforms,E=0,w=16;for(let y=0,M=A.length;y<M;y++){let L=Array.isArray(A[y])?A[y]:[A[y]];for(let N=0,H=L.length;N<H;N++){let V=L[N],j=Array.isArray(V.value)?V.value:[V.value],U=Array.isArray(A[y])||Array.isArray(V.value),Z=E;for(let J=0,ue=j.length;J<ue;J++){let K=j[J],ie=v(K,U),ce=E%w,Ie=ce%ie.boundary,Ge=ce+Ie;E+=Ie,Ge!==0&&w-Ge<ie.storage&&(E+=w-Ge),J===0&&(Z=E),E+=ie.storage}let Y=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new Y((E-Z)/Float32Array.BYTES_PER_ELEMENT),V.__offset=Z}}let C=E%w;return C>0&&(E+=w-C),b.__size=E,b.__cache={},this}function v(b,A){let E={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(E.boundary=4,E.storage=4):b.isVector2?(E.boundary=8,E.storage=8):b.isVector3||b.isColor?(E.boundary=16,E.storage=12):b.isVector4?(E.boundary=16,E.storage=16):b.isMatrix3?(E.boundary=16,E.storage=48):b.isMatrix4?(E.boundary=16,E.storage=64):b.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(E.boundary=16,E.storage=b.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",b),A===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function x(b){let A=b.target;A.removeEventListener("dispose",x),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function m(){for(let b in s)n.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:m}}var OS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),mi=null;function US(){return mi===null&&(mi=new fl(OS,16,16,os,si),mi.name="DFG_LUT",mi.minFilter=yn,mi.magFilter=yn,mi.wrapS=hi,mi.wrapT=hi,mi.generateMipmaps=!1,mi.needsUpdate=!0),mi}var Cc=class{constructor(e={}){let{canvas:t=Op(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:f=!1,outputBufferType:g=wn}=e;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=a;let v=g,x=new Set([ql,jl,Wl]),m=new Set([wn,ni,Dr,Ds,Gl,Hl]),b=new Uint32Array(4),A=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]},w=null,C=null,y=[],M=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,H=!1,V=null,j=null,U=null,Z=null;this._outputColorSpace=Dn;let Y=0,J=0,ue=null,K=-1,ie=null,ce=new Ut,Ie=new Ut,Ge=null,ae=new ft(0),Ae=0,we=t.width,Ne=t.height,Me=1,Ve=null,ct=null,Fe=new Ut(0,0,we,Ne),Re=new Ut(0,0,we,Ne),je=!1,le=new Qi,be=new pl,de=!1,_e=!1,pe=new wt,me=new X,Be=new Ut,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function mt(){return ue===null?Me:1}let D=i;function ze(I,q){return t.getContext(I,q)}let ge,Ke,Se,qe,Oe,$,d,u,S,P,T,F,k,z,O,ee,R,G,W,he,ne,oe,ve;try{let I={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Le,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",xe,!1),D===null){let q="webgl2";if(D=ze(q,I),D===null)throw ze(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}He()}catch(I){throw t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),it("WebGLRenderer: "+I.message),I}function He(){ge=new qv(D),ge.init(),ne=new RS(D,ge),Ke=new Uv(D,ge,e,ne),Se=new wS(D,ge),Ke.reversedDepthBuffer&&f&&Se.buffers.depth.setReversed(!0),j=D.createFramebuffer(),U=D.createFramebuffer(),Z=D.createFramebuffer(),qe=new Zv(D),Oe=new fS,$=new CS(D,ge,Se,Oe,Ke,ne,qe),d=new jv(N),u=new Kx(D),oe=new Dv(D,u),S=new Xv(D,u,qe,oe),P=new Kv(D,S,u,oe,qe),G=new Jv(D,Ke,$),O=new Fv(Oe),T=new dS(N,d,ge,Ke,oe,O),F=new NS(N,Oe),k=new mS,z=new bS(ge),R=new Nv(N,d,Se,P,_,l),ee=new TS(N,P,Ke),ve=new DS(D,qe,Ke,Se),W=new Ov(D,ge,qe),he=new Yv(D,ge,qe),qe.programs=T.programs,N.capabilities=Ke,N.extensions=ge,N.properties=Oe,N.renderLists=k,N.shadowMap=ee,N.state=Se,N.info=qe}v!==wn&&(L=new eb(v,t.width,t.height,o,s,r));let fe=new Qu(N,D);this.xr=fe,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let I=ge.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=ge.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(I){I!==void 0&&(Me=I,this.setSize(we,Ne,!1))},this.getSize=function(I){return I.set(we,Ne)},this.setSize=function(I,q,se=!0){if(fe.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}we=I,Ne=q,t.width=Math.floor(I*Me),t.height=Math.floor(q*Me),se===!0&&(t.style.width=I+"px",t.style.height=q+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,I,q)},this.getDrawingBufferSize=function(I){return I.set(we*Me,Ne*Me).floor()},this.setDrawingBufferSize=function(I,q,se){we=I,Ne=q,Me=se,t.width=Math.floor(I*se),t.height=Math.floor(q*se),this.setViewport(0,0,I,q)},this.setEffects=function(I){if(v===wn){it("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let q=0;q<I.length;q++)if(I[q].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(ce)},this.getViewport=function(I){return I.copy(Fe)},this.setViewport=function(I,q,se,Q){I.isVector4?Fe.set(I.x,I.y,I.z,I.w):Fe.set(I,q,se,Q),Se.viewport(ce.copy(Fe).multiplyScalar(mt()).round())},this.getScissor=function(I){return I.copy(Re)},this.setScissor=function(I,q,se,Q){I.isVector4?Re.set(I.x,I.y,I.z,I.w):Re.set(I,q,se,Q),Se.scissor(Ie.copy(Re).multiplyScalar(mt()).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(I){Se.setScissorTest(je=I)},this.setOpaqueSort=function(I){Ve=I},this.setTransparentSort=function(I){ct=I},this.getClearColor=function(I){return I.copy(R.getClearColor())},this.setClearColor=function(){R.setClearColor(...arguments)},this.getClearAlpha=function(){return R.getClearAlpha()},this.setClearAlpha=function(){R.setClearAlpha(...arguments)},this.clear=function(I=!0,q=!0,se=!0){let Q=0;if(I){let te=!1;if(ue!==null){let Ce=ue.texture.format;te=x.has(Ce)}if(te){let Ce=ue.texture.type,We=m.has(Ce),Te=R.getClearColor(),Ue=R.getClearAlpha(),Je=Te.r,lt=Te.g,xt=Te.b;We?(b[0]=Je,b[1]=lt,b[2]=xt,b[3]=Ue,D.clearBufferuiv(D.COLOR,0,b)):(A[0]=Je,A[1]=lt,A[2]=xt,A[3]=Ue,D.clearBufferiv(D.COLOR,0,A))}else Q|=D.COLOR_BUFFER_BIT}q&&(Q|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&(Q|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&D.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),V=I},this.dispose=function(){t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),R.dispose(),k.dispose(),z.dispose(),$.dispose(),Oe.dispose(),d.dispose(),P.dispose(),S.dispose(),oe.dispose(),ve.dispose(),T.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",It),fe.removeEventListener("sessionend",oi),Sn.stop()};function Le(I){I.preventDefault(),Iu("WebGLRenderer: Context Lost."),H=!0}function ke(){Iu("WebGLRenderer: Context Restored."),H=!1;let I=qe.autoReset,q=ee.enabled,se=ee.autoUpdate,Q=ee.needsUpdate,te=ee.type;He(),qe.autoReset=I,ee.enabled=q,ee.autoUpdate=se,ee.needsUpdate=Q,ee.type=te}function xe(I){it("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function $e(I){let q=I.target;q.removeEventListener("dispose",$e),Qe(q)}function Qe(I){St(I),Oe.remove(I)}function St(I){let q=Oe.get(I).programs;q!==void 0&&(q.forEach(function(se){T.releaseProgram(se)}),I.isShaderMaterial&&T.releaseShaderCache(I))}this.renderBufferDirect=function(I,q,se,Q,te,Ce){q===null&&(q=ot);let We=te.isMesh&&te.matrixWorld.determinantAffine()<0,Te=Q0(I,q,se,Q,te);Se.setMaterial(Q,We);let Ue=se.index,Je=1;if(Q.wireframe===!0){if(Ue=S.getWireframeAttribute(se),Ue===void 0)return;Je=2}let lt=se.drawRange,xt=se.attributes.position,Xe=lt.start*Je,_t=(lt.start+lt.count)*Je;Ce!==null&&(Xe=Math.max(Xe,Ce.start*Je),_t=Math.min(_t,(Ce.start+Ce.count)*Je)),Ue!==null?(Xe=Math.max(Xe,0),_t=Math.min(_t,Ue.count)):xt!=null&&(Xe=Math.max(Xe,0),_t=Math.min(_t,xt.count));let Wt=_t-Xe;if(Wt<0||Wt===1/0)return;oe.setup(te,Q,Te,se,Ue);let Lt,Pt=W;if(Ue!==null&&(Lt=u.get(Ue),Pt=he,Pt.setIndex(Lt)),te.isMesh)Q.wireframe===!0?(Se.setLineWidth(Q.wireframeLinewidth*mt()),Pt.setMode(D.LINES)):Pt.setMode(D.TRIANGLES);else if(te.isLine){let cn=Q.linewidth;cn===void 0&&(cn=1),Se.setLineWidth(cn*mt()),te.isLineSegments?Pt.setMode(D.LINES):te.isLineLoop?Pt.setMode(D.LINE_LOOP):Pt.setMode(D.LINE_STRIP)}else te.isPoints?Pt.setMode(D.POINTS):te.isSprite&&Pt.setMode(D.TRIANGLES);if(te.isBatchedMesh)if(ge.get("WEBGL_multi_draw"))Pt.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let cn=te._multiDrawStarts,Ye=te._multiDrawCounts,gn=te._multiDrawCount,Et=Ue?u.get(Ue).bytesPerElement:1,ps=Oe.get(Q).currentProgram.getUniforms();for(let hn=0;hn<gn;hn++)ps.setValue(D,"_gl_DrawID",hn),Pt.render(cn[hn]/Et,Ye[hn])}else if(te.isInstancedMesh)Pt.renderInstances(Xe,Wt,te.count);else if(se.isInstancedBufferGeometry){let cn=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Ye=Math.min(se.instanceCount,cn);Pt.renderInstances(Xe,Wt,Ye)}else Pt.render(Xe,Wt)};function Rt(I,q,se,Q){V!==null&&I.isNodeMaterial&&V.setObject(Q,I),de===!0&&O.setState(I,se,!1),I.transparent===!0&&I.side===jn&&I.forceSinglePass===!1?(I.side=bn,I.needsUpdate=!0,$r(I,q,Q),I.side=as,I.needsUpdate=!0,$r(I,q,Q),I.side=jn):$r(I,q,Q)}this.compile=function(I,q,se=null){se===null&&(se=I),V!==null&&V.renderStart(I,q,se),C=z.get(se),C.init(q),M.push(C),se.traverseVisible(function(te){te.isLight&&te.layers.test(q.layers)&&(C.pushLight(te),te.castShadow&&C.pushShadow(te))}),I!==se&&I.traverseVisible(function(te){te.isLight&&te.layers.test(q.layers)&&(C.pushLight(te),te.castShadow&&C.pushShadow(te))}),C.setupLights(),V!==null&&V.updateLights(C.state.lightsArray),_e=this.localClippingEnabled,de=O.init(this.clippingPlanes,_e),de===!0&&O.setGlobalState(this.clippingPlanes,q),V!==null&&ee.render(C.state.shadowsArray,se,q);let Q=new Set;return I.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let Ce=te.material;if(Ce)if(Array.isArray(Ce))for(let We=0;We<Ce.length;We++){let Te=Ce[We];Rt(Te,se,q,te),Q.add(Te)}else Rt(Ce,se,q,te),Q.add(Ce)}),C=M.pop(),V!==null&&V.renderEnd(),Q},this.compileAsync=function(I,q,se=null){let Q=this.compile(I,q,se);return new Promise(te=>{function Ce(){if(Q.forEach(function(We){let Ue=Oe.get(We).currentProgram;(Ue===void 0||Ue.isReady())&&Q.delete(We)}),Q.size===0){te(I);return}setTimeout(Ce,10)}ge.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let Ct=null;function Ot(I){Ct&&Ct(I)}function It(){Sn.stop()}function oi(){Sn.start()}let Sn=new gm;Sn.setAnimationLoop(Ot),typeof self<"u"&&Sn.setContext(self),this.setAnimationLoop=function(I){Ct=I,fe.setAnimationLoop(I),I===null?Sn.stop():Sn.start()},fe.addEventListener("sessionstart",It),fe.addEventListener("sessionend",oi),this.render=function(I,q){if(q!==void 0&&q.isCamera!==!0){it("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;V!==null&&V.renderStart(I,q);let se=fe.enabled===!0&&fe.isPresenting===!0,Q=L!==null&&(ue===null||se)&&L.begin(N,ue);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(q),q=fe.getCamera()),I.isScene===!0&&I.onBeforeRender(N,I,q,ue),C=z.get(I,M.length),C.init(q),C.state.textureUnits=$.getTextureUnits(),M.push(C),pe.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?be.setFromArrayCamera(q):le.setFromProjectionMatrix(pe,$n,q.reversedDepth),_e=this.localClippingEnabled,de=O.init(this.clippingPlanes,_e),w=k.get(I,y.length),w.init(),y.push(w),this.info.render.frame++,fe.enabled===!0&&fe.isPresenting===!0){let We=N.xr.getDepthSensingMesh();We!==null&&fs(We,q,-1/0,N.sortObjects)}fs(I,q,0,N.sortObjects),w.finish(),V!==null&&V.updateLights(C.state.lightsArray),N.sortObjects===!0&&w.sort(Ve,ct),st=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,st&&R.addToRenderList(w,I),this.info.autoReset===!0&&this.info.reset(),de===!0&&O.beginShadows();let te=C.state.shadowsArray;if(ee.render(te,I,q),de===!0&&O.endShadows(),(Q&&L.hasRenderPass())===!1){let We=w.opaque,Te=w.transmissive;if(C.setupLights(),q.isArrayCamera){let Ue=q.cameras;if(Te.length>0)for(let Je=0,lt=Ue.length;Je<lt;Je++){let xt=Ue[Je];ro(We,Te,I,xt)}st&&R.render(I);for(let Je=0,lt=Ue.length;Je<lt;Je++){let xt=Ue[Je];Ys(w,I,xt,xt.viewport)}}else Te.length>0&&ro(We,Te,I,q),st&&R.render(I),Ys(w,I,q)}ue!==null&&J===0&&($.updateMultisampleRenderTarget(ue),$.updateRenderTargetMipmap(ue)),Q&&L.end(N),I.isScene===!0&&I.onAfterRender(N,I,q),oe.resetDefaultState(),K=-1,ie=null,M.pop(),M.length>0?(C=M[M.length-1],$.setTextureUnits(C.state.textureUnits),de===!0&&O.setGlobalState(N.clippingPlanes,C.state.camera)):C=null,y.pop(),y.length>0?w=y[y.length-1]:w=null,V!==null&&V.renderEnd()};function fs(I,q,se,Q){if(I.visible===!1)return;if(I.layers.test(q.layers)){if(I.isGroup)se=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(q);else if(I.isLight)C.pushLight(I),I.castShadow&&C.pushShadow(I);else if(I.isSprite){let We=q.isArrayCamera?be:le;if(!I.frustumCulled||I.intersectsFrustum(We)){Q&&Be.setFromMatrixPosition(I.matrixWorld).applyMatrix4(pe);let Te=P.update(I),Ue=I.material;Ue.visible&&w.push(I,Te,Ue,se,Be.z,null,q)}}else if(I.isMesh||I.isLine||I.isPoints){let We=q.isArrayCamera?be:le;if(!I.frustumCulled||I.intersectsFrustum(We)){let Te=P.update(I),Ue=I.material;if(Q&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Be.copy(I.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),Be.copy(Te.boundingSphere.center)),Be.applyMatrix4(I.matrixWorld).applyMatrix4(pe)),Array.isArray(Ue)){let Je=Te.groups;for(let lt=0,xt=Je.length;lt<xt;lt++){let Xe=Je[lt],_t=Ue[Xe.materialIndex];_t&&_t.visible&&w.push(I,Te,_t,se,Be.z,Xe,q)}}else Ue.visible&&w.push(I,Te,Ue,se,Be.z,null,q)}}}let Ce=I.children;for(let We=0,Te=Ce.length;We<Te;We++)fs(Ce[We],q,se,Q)}function Ys(I,q,se,Q){let{opaque:te,transmissive:Ce,transparent:We}=I;C.setupLightsView(se),de===!0&&O.setGlobalState(N.clippingPlanes,se),Q&&Se.viewport(ce.copy(Q)),te.length>0&&Zs(te,q,se),Ce.length>0&&Zs(Ce,q,se),We.length>0&&Zs(We,q,se),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function ro(I,q,se,Q){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[Q.id]===void 0){let Xe=ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[Q.id]=new Un(1,1,{generateMipmaps:!0,type:Xe?si:wn,minFilter:Oi,samples:Math.max(4,Ke.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:yt.workingColorSpace})}let Ce=C.state.transmissionRenderTarget[Q.id],We=Q.viewport||ce;Ce.setSize(We.z*N.transmissionResolutionScale,We.w*N.transmissionResolutionScale);let Te=N.getRenderTarget(),Ue=N.getActiveCubeFace(),Je=N.getActiveMipmapLevel();N.setRenderTarget(Ce),N.getClearColor(ae),Ae=N.getClearAlpha(),Ae<1&&N.setClearColor(16777215,.5),N.clear(),st&&R.render(se);let lt=N.toneMapping;N.toneMapping=pi;let xt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),C.setupLightsView(Q),de===!0&&O.setGlobalState(N.clippingPlanes,Q),Zs(I,se,Q),$.updateMultisampleRenderTarget(Ce),$.updateRenderTargetMipmap(Ce),ge.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let _t=0,Wt=q.length;_t<Wt;_t++){let Lt=q[_t],{object:Pt,geometry:cn,material:Ye,group:gn}=Lt;if(Ye.side===jn&&Pt.layers.test(Q.layers)){let Et=Ye.side;Ye.side=bn,Ye.needsUpdate=!0,Nd(Pt,se,Q,cn,Ye,gn),Ye.side=Et,Ye.needsUpdate=!0,Xe=!0}}Xe===!0&&($.updateMultisampleRenderTarget(Ce),$.updateRenderTargetMipmap(Ce))}N.setRenderTarget(Te,Ue,Je),N.setClearColor(ae,Ae),xt!==void 0&&(Q.viewport=xt),N.toneMapping=lt}function Zs(I,q,se){let Q=q.isScene===!0?q.overrideMaterial:null;for(let te=0,Ce=I.length;te<Ce;te++){let We=I[te],{object:Te,geometry:Ue,group:Je}=We,lt=We.material;lt.allowOverride===!0&&Q!==null&&(lt=Q),Te.layers.test(se.layers)&&Nd(Te,q,se,Ue,lt,Je)}}function Nd(I,q,se,Q,te,Ce){V!==null&&te.isNodeMaterial&&V.setObject(I,te),I.onBeforeRender(N,q,se,Q,te,Ce),I.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),te.onBeforeRender(N,q,se,Q,I,Ce),te.transparent===!0&&te.side===jn&&te.forceSinglePass===!1?(te.side=bn,te.needsUpdate=!0,N.renderBufferDirect(se,q,Q,te,I,Ce),te.side=as,te.needsUpdate=!0,N.renderBufferDirect(se,q,Q,te,I,Ce),te.side=jn):N.renderBufferDirect(se,q,Q,te,I,Ce),I.onAfterRender(N,q,se,Q,te,Ce)}function Dd(I){let q=0;for(let se of I)se.texture!==null&&q++;return q}function $r(I,q,se){q.isScene!==!0&&(q=ot);let Q=Oe.get(I),te=C.state.lights,Ce=C.state.shadowsArray,We=te.state.version,Te=T.getParameters(I,te.state,Ce,q,se,C.state.lightProbeGridArray),Ue=T.getProgramCacheKey(Te),Je=Q.programs;Q.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?q.environment:null,Q.fog=q.fog;let lt=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;Q.envMap=d.get(I.envMap||Q.environment,lt),Q.envMapRotation=Q.environment!==null&&I.envMap===null?q.environmentRotation:I.envMapRotation,Je===void 0&&(I.addEventListener("dispose",$e),Je=new Map,Q.programs=Je,Q.programVariants=new Map);let xt=Je.get(Ue);if(xt!==void 0){if(Q.currentProgram===xt&&Q.lightsStateVersion===We)return Ud(I,Te),xt}else Te.uniforms=T.getUniforms(I),V!==null&&I.isNodeMaterial&&V.build(I,se,Te),I.onBeforeCompile(Te,N),xt=T.acquireProgram(Te,Ue),Je.set(Ue,xt),Q.uniforms=Te.uniforms;let Xe=Q.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Xe.clippingPlanes=O.uniform),Ud(I,Te),Q.needsLights=tg(I),Q.lightsStateVersion=We,Q.needsLights&&(Xe.ambientLightColor.value=te.state.ambient,Xe.lightProbe.value=te.state.probe,Xe.sunLights.value=te.state.sun,Xe.sunLightShadows.value=te.state.sunShadow,Xe.directionalLights.value=te.state.directional,Xe.directionalLightShadows.value=te.state.directionalShadow,Xe.spotLights.value=te.state.spot,Xe.spotLightShadows.value=te.state.spotShadow,Xe.rectAreaLights.value=te.state.rectArea,Xe.ltc_1.value=te.state.rectAreaLTC1,Xe.ltc_2.value=te.state.rectAreaLTC2,Xe.pointLights.value=te.state.point,Xe.pointLightShadows.value=te.state.pointShadow,Xe.hemisphereLights.value=te.state.hemi,Xe.sunShadowMatrix.value=te.state.sunShadowMatrix,Xe.sunShadowCascade.value=te.state.sunShadowCascade,Xe.directionalShadowMatrix.value=te.state.directionalShadowMatrix,Xe.spotLightMatrix.value=te.state.spotLightMatrix,Xe.spotLightMap.value=te.state.spotLightMap,Xe.pointShadowMatrix.value=te.state.pointShadowMatrix),Q.numLightProbeGrids=Dd(C.state.lightProbeGridArray),Q.currentProgram=xt,Q.uniformsList=null,xt}function K0(I,q,se,Q,te){let Ce=Oe.get(I),We=Ce.currentProgram.id+","+Q+","+te,Te=Ce.programVariants.get(We);return Te===void 0?(Te=$r(I,q,se),Ce.programVariants.set(We,Te)):(Ce.currentProgram=Te,Ce.uniformsList=null,Ce.outputColorSpace=Q,Ce.toneMapping=te),Te}function Od(I){if(I.uniformsList===null){let q=I.currentProgram.getUniforms();I.uniformsList=Or.seqWithValue(q.seq,I.uniforms)}return I.uniformsList}function Ud(I,q){let se=Oe.get(I);se.outputColorSpace=q.outputColorSpace,se.batching=q.batching,se.batchingColor=q.batchingColor,se.instancing=q.instancing,se.instancingColor=q.instancingColor,se.instancingMorph=q.instancingMorph,se.skinning=q.skinning,se.morphTargets=q.morphTargets,se.morphNormals=q.morphNormals,se.morphColors=q.morphColors,se.morphTargetsCount=q.morphTargetsCount,se.numClippingPlanes=q.numClippingPlanes,se.numIntersection=q.numClipIntersection,se.vertexAlphas=q.vertexAlphas,se.vertexTangents=q.vertexTangents,se.toneMapping=q.toneMapping}function Q0(I,q,se,Q,te){q.isScene!==!0&&(q=ot),$.resetTextureUnits();let Ce=q.fog,We=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?q.environment:null,Te=ue===null?N.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:yt.workingColorSpace,Ue=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Je=d.get(Q.envMap||We,Ue),lt=Q.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,xt=!!se.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Xe=!!se.morphAttributes.position,_t=!!se.morphAttributes.normal,Wt=!!se.morphAttributes.color,Lt=pi;Q.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(Lt=N.toneMapping);let Pt=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,cn=Pt!==void 0?Pt.length:0,Ye=Oe.get(Q),gn=C.state.lights;if(de===!0&&(_e===!0||I!==ie)){let Bt=I===ie&&Q.id===K;O.setState(Q,I,Bt)}let Et=!1,ps=!1;Q.version===Ye.__version?Ye.needsLights&&Ye.lightsStateVersion!==gn.state.version||te.isBatchedMesh&&Ye.batching===!1||!te.isBatchedMesh&&Ye.batching===!0||te.isBatchedMesh&&Ye.batchingColor===!0&&te._colorsTexture===null||te.isBatchedMesh&&Ye.batchingColor===!1&&te._colorsTexture!==null||te.isInstancedMesh&&Ye.instancing===!1||!te.isInstancedMesh&&Ye.instancing===!0||te.isSkinnedMesh&&Ye.skinning===!1||!te.isSkinnedMesh&&Ye.skinning===!0||te.isInstancedMesh&&Ye.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&Ye.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&Ye.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&Ye.instancingMorph===!1&&te.morphTexture!==null||Ye.envMap!==Je||Q.fog===!0&&Ye.fog!==Ce||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==O.numPlanes||Ye.numIntersection!==O.numIntersection)||Ye.vertexAlphas!==lt||Ye.vertexTangents!==xt||Ye.morphTargets!==Xe||Ye.morphNormals!==_t||Ye.morphColors!==Wt||Ye.morphTargetsCount!==cn||Ye.numLightProbeGrids!==Dd(C.state.lightProbeGridArray)?Et=!0:(Ye.outputColorSpace!==Te||Ye.toneMapping!==Lt)&&(ps=!0):(Et=!0,Ye.__version=Q.version);let hn=Ye.currentProgram;(Et===!0||ps===!0)&&(hn=ps===!0?K0(Q,q,te,Te,Lt):$r(Q,q,te),V&&Q.isNodeMaterial&&V.onUpdateProgram(Q,hn,Ye));let ao=!1,$i=!1,ms=!1,bt=hn.getUniforms(),an=Ye.uniforms;if(Se.useProgram(hn.program)&&(ao=!0,$i=!0,ms=!0),Q.id!==K&&(K=Q.id,$i=!0),ao||ie!==I){Se.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),bt.setValue(D,"projectionMatrix",I.projectionMatrix),bt.setValue(D,"viewMatrix",I.matrixWorldInverse);let en=bt.map.cameraPosition;en!==void 0&&en.setValue(D,me.setFromMatrixPosition(I.matrixWorld)),Ke.logarithmicDepthBuffer&&bt.setValue(D,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&bt.setValue(D,"isOrthographic",I.isOrthographicCamera===!0),ie!==I&&(ie=I,$i=!0,ms=!0)}if(Ye.needsLights&&(gn.state.sunShadowMap.length>0&&bt.setValue(D,"sunShadowMap",gn.state.sunShadowMap,$),gn.state.directionalShadowMap.length>0&&bt.setValue(D,"directionalShadowMap",gn.state.directionalShadowMap,$),gn.state.spotShadowMap.length>0&&bt.setValue(D,"spotShadowMap",gn.state.spotShadowMap,$),gn.state.pointShadowMap.length>0&&bt.setValue(D,"pointShadowMap",gn.state.pointShadowMap,$)),te.isSkinnedMesh){bt.setOptional(D,te,"bindMatrix"),bt.setOptional(D,te,"bindMatrixInverse");let Bt=te.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),bt.setValue(D,"boneTexture",Bt.boneTexture,$))}te.isBatchedMesh&&(bt.setOptional(D,te,"batchingTexture"),bt.setValue(D,"batchingTexture",te._matricesTexture,$),bt.setOptional(D,te,"batchingIdTexture"),bt.setValue(D,"batchingIdTexture",te._indirectTexture,$),bt.setOptional(D,te,"batchingColorTexture"),te._colorsTexture!==null&&bt.setValue(D,"batchingColorTexture",te._colorsTexture,$));let Yn=se.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&G.update(te,se,hn),($i||Ye.receiveShadow!==te.receiveShadow)&&(Ye.receiveShadow=te.receiveShadow,bt.setValue(D,"receiveShadow",te.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&q.environment!==null&&(an.envMapIntensity.value=q.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=US()),$i){if(bt.setValue(D,"toneMappingExposure",N.toneMappingExposure),Ye.needsLights&&eg(an,ms),Ce&&Q.fog===!0&&F.refreshFogUniforms(an,Ce),F.refreshMaterialUniforms(an,Q,Me,Ne,C.state.transmissionRenderTarget[I.id]),Ye.needsLights&&Ye.numLightProbeGrids>0){let Bt=E,en=0;for(let Si of C.state.lightProbeGridArray)Si.texture!==null&&(Bt.textures[en]=Si.texture,Bt.min[en]=Si.boundingBox.min,Bt.max[en]=Si.boundingBox.max,Bt.resolution[en]=Si.resolution,en++);for(let Si in Bt)Bt[Si].length=en;an.probesSH.value=Bt.textures,an.probesMin.value=Bt.min,an.probesMax.value=Bt.max,an.probesResolution.value=Bt.resolution}Or.upload(D,Od(Ye),an,$)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Or.upload(D,Od(Ye),an,$),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&bt.setValue(D,"center",te.center),bt.setValue(D,"modelViewMatrix",te.modelViewMatrix),bt.setValue(D,"normalMatrix",te.normalMatrix),bt.setValue(D,"modelMatrix",te.matrixWorld),Q.uniformsGroups!==void 0){let Bt=Q.uniformsGroups;for(let en=0,Si=Bt.length;en<Si;en++){let Bd=Bt[en];ve.update(Bd,hn),ve.bind(Bd,hn)}}return hn}function eg(I,q){I.ambientLightColor.needsUpdate=q,I.lightProbe.needsUpdate=q,I.sunLights.needsUpdate=q,I.sunLightShadows.needsUpdate=q,I.directionalLights.needsUpdate=q,I.directionalLightShadows.needsUpdate=q,I.pointLights.needsUpdate=q,I.pointLightShadows.needsUpdate=q,I.spotLights.needsUpdate=q,I.spotLightShadows.needsUpdate=q,I.rectAreaLights.needsUpdate=q,I.hemisphereLights.needsUpdate=q}function tg(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return ue},this.setRenderTargetTextures=function(I,q,se){let Q=Oe.get(I);Q.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Oe.get(I.texture).__webglTexture=q,Oe.get(I.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:se,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,q){let se=Oe.get(I);se.__webglFramebuffer=q,se.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(I,q=0,se=0){ue=I,Y=q,J=se;let Q=null,te=!1,Ce=!1;if(I){let Te=Oe.get(I);if(Te.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(D.FRAMEBUFFER,Te.__webglFramebuffer),ce.copy(I.viewport),Ie.copy(I.scissor),Ge=I.scissorTest,Se.viewport(ce),Se.scissor(Ie),Se.setScissorTest(Ge),K=-1;return}else if(Te.__webglFramebuffer===void 0)$.setupRenderTarget(I);else if(Te.__hasExternalTextures)$.rebindTextures(I,Oe.get(I.texture).__webglTexture,Oe.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let lt=I.depthTexture;if(Te.__boundDepthTexture!==lt){if(lt!==null&&Oe.has(lt)&&(I.width!==lt.image.width||I.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$.setupDepthRenderbuffer(I)}}let Ue=I.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Ce=!0);let Je=Oe.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Je[q])?Q=Je[q][se]:Q=Je[q],te=!0):I.samples>0&&$.useMultisampledRTT(I)===!1?Q=Oe.get(I).__webglMultisampledFramebuffer:Array.isArray(Je)?Q=Je[se]:Q=Je,ce.copy(I.viewport),Ie.copy(I.scissor),Ge=I.scissorTest}else ce.copy(Fe).multiplyScalar(Me).floor(),Ie.copy(Re).multiplyScalar(Me).floor(),Ge=je;if(se!==0&&(Q=j),Se.bindFramebuffer(D.FRAMEBUFFER,Q)&&Se.drawBuffers(I,Q),Se.viewport(ce),Se.scissor(Ie),Se.setScissorTest(Ge),te){let Te=Oe.get(I.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+q,Te.__webglTexture,se)}else if(Ce){let Te=q;for(let Ue=0;Ue<I.textures.length;Ue++){let Je=Oe.get(I.textures[Ue]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ue,Je.__webglTexture,se,Te)}}else if(I!==null&&se!==0){let Te=Oe.get(I.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Te.__webglTexture,se)}K=-1};function Fd(I){let q=Oe.get(I);return(q.__readFormat!==I.format||q.__readType!==I.type)&&(q.__readFormat=I.format,q.__readType=I.type,q.__formatReadable=Ke.textureFormatReadable(I.format),q.__typeReadable=Ke.textureTypeReadable(I.type)),q}this.readRenderTargetPixels=function(I,q,se,Q,te,Ce,We,Te=0){if(!(I&&I.isWebGLRenderTarget)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=Oe.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&We!==void 0&&(Ue=Ue[We],Array.isArray(Ue)&&(Ue=Ue[0])),Ue){Se.bindFramebuffer(D.FRAMEBUFFER,Ue);try{let Je=I.textures[Te],lt=Je.format,xt=Je.type;I.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Te);let Xe=Fd(Je);if(Xe.__formatReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xe.__typeReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=I.width-Q&&se>=0&&se<=I.height-te&&D.readPixels(q,se,Q,te,ne.convert(lt),ne.convert(xt),Ce)}finally{let Je=ue!==null?Oe.get(ue).__webglFramebuffer:null;Se.bindFramebuffer(D.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(I,q,se,Q,te,Ce,We,Te=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=Oe.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&We!==void 0&&(Ue=Ue[We],Array.isArray(Ue)&&(Ue=Ue[0])),Ue)if(q>=0&&q<=I.width-Q&&se>=0&&se<=I.height-te){Se.bindFramebuffer(D.FRAMEBUFFER,Ue);let Je=I.textures[Te],lt=Je.format,xt=Je.type;I.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Te);let Xe=Fd(Je);if(Xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _t=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,_t),D.bufferData(D.PIXEL_PACK_BUFFER,Ce.byteLength,D.STREAM_READ),D.readPixels(q,se,Q,te,ne.convert(lt),ne.convert(xt),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);let Wt=ue!==null?Oe.get(ue).__webglFramebuffer:null;Se.bindFramebuffer(D.FRAMEBUFFER,Wt);let Lt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Fp(D,Lt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,_t),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Ce),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(_t),D.deleteSync(Lt),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,q=null,se=0){let Q=Math.pow(2,-se),te=Math.floor(I.image.width*Q),Ce=Math.floor(I.image.height*Q),We=q!==null?q.x:0,Te=q!==null?q.y:0;$.setTexture2D(I,0),D.copyTexSubImage2D(D.TEXTURE_2D,se,0,0,We,Te,te,Ce),Se.unbindTexture()},this.copyTextureToTexture=function(I,q,se=null,Q=null,te=0,Ce=0){let We,Te,Ue,Je,lt,xt,Xe,_t,Wt,Lt=I.isCompressedTexture?I.mipmaps[Ce]:I.image;if(se!==null)We=se.max.x-se.min.x,Te=se.max.y-se.min.y,Ue=se.isBox3?se.max.z-se.min.z:1,Je=se.min.x,lt=se.min.y,xt=se.isBox3?se.min.z:0;else{let bt=Math.pow(2,-te);We=Math.floor(Lt.width*bt),Te=Math.floor(Lt.height*bt),I.isDataArrayTexture?Ue=Lt.depth:I.isData3DTexture?Ue=Math.floor(Lt.depth*bt):Ue=1,Je=0,lt=0,xt=0}Q!==null?(Xe=Q.x,_t=Q.y,Wt=Q.z):(Xe=0,_t=0,Wt=0);let Pt=ne.convert(q.format),cn=ne.convert(q.type),Ye;q.isData3DTexture?($.setTexture3D(q,0),Ye=D.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?($.setTexture2DArray(q,0),Ye=D.TEXTURE_2D_ARRAY):($.setTexture2D(q,0),Ye=D.TEXTURE_2D),Se.activeTexture(D.TEXTURE0),Se.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,q.flipY),Se.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),Se.pixelStorei(D.UNPACK_ALIGNMENT,q.unpackAlignment);let gn=Se.getParameter(D.UNPACK_ROW_LENGTH),Et=Se.getParameter(D.UNPACK_IMAGE_HEIGHT),ps=Se.getParameter(D.UNPACK_SKIP_PIXELS),hn=Se.getParameter(D.UNPACK_SKIP_ROWS),ao=Se.getParameter(D.UNPACK_SKIP_IMAGES);Se.pixelStorei(D.UNPACK_ROW_LENGTH,Lt.width),Se.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Lt.height),Se.pixelStorei(D.UNPACK_SKIP_PIXELS,Je),Se.pixelStorei(D.UNPACK_SKIP_ROWS,lt),Se.pixelStorei(D.UNPACK_SKIP_IMAGES,xt);let $i=I.isDataArrayTexture||I.isData3DTexture,ms=q.isDataArrayTexture||q.isData3DTexture;if(I.isDepthTexture){let bt=Oe.get(I),an=Oe.get(q),Yn=Oe.get(bt.__renderTarget),Bt=Oe.get(an.__renderTarget);Se.bindFramebuffer(D.READ_FRAMEBUFFER,Yn.__webglFramebuffer),Se.bindFramebuffer(D.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let en=0;en<Ue;en++)$i&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Oe.get(I).__webglTexture,te,xt+en),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Oe.get(q).__webglTexture,Ce,Wt+en)),D.blitFramebuffer(Je,lt,Je+We,lt+Te,Xe,_t,Xe+We,_t+Te,D.DEPTH_BUFFER_BIT,D.NEAREST);Se.bindFramebuffer(D.READ_FRAMEBUFFER,null),Se.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(te!==0||I.isRenderTargetTexture||Oe.has(I)){let bt=Oe.get(I),an=Oe.get(q);Se.bindFramebuffer(D.READ_FRAMEBUFFER,U),Se.bindFramebuffer(D.DRAW_FRAMEBUFFER,Z);for(let Yn=0;Yn<Ue;Yn++)$i?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,bt.__webglTexture,te,xt+Yn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,bt.__webglTexture,te),ms?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,an.__webglTexture,Ce,Wt+Yn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,an.__webglTexture,Ce),te!==0?D.blitFramebuffer(Je,lt,Je+We,lt+Te,Xe,_t,Xe+We,_t+Te,D.COLOR_BUFFER_BIT,D.NEAREST):ms?D.copyTexSubImage3D(Ye,Ce,Xe,_t,Wt+Yn,Je,lt,We,Te):D.copyTexSubImage2D(Ye,Ce,Xe,_t,Je,lt,We,Te);Se.bindFramebuffer(D.READ_FRAMEBUFFER,null),Se.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ms?I.isDataTexture||I.isData3DTexture?D.texSubImage3D(Ye,Ce,Xe,_t,Wt,We,Te,Ue,Pt,cn,Lt.data):q.isCompressedArrayTexture?D.compressedTexSubImage3D(Ye,Ce,Xe,_t,Wt,We,Te,Ue,Pt,Lt.data):D.texSubImage3D(Ye,Ce,Xe,_t,Wt,We,Te,Ue,Pt,cn,Lt):I.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Ce,Xe,_t,We,Te,Pt,cn,Lt.data):I.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Ce,Xe,_t,Lt.width,Lt.height,Pt,Lt.data):D.texSubImage2D(D.TEXTURE_2D,Ce,Xe,_t,We,Te,Pt,cn,Lt);Se.pixelStorei(D.UNPACK_ROW_LENGTH,gn),Se.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Et),Se.pixelStorei(D.UNPACK_SKIP_PIXELS,ps),Se.pixelStorei(D.UNPACK_SKIP_ROWS,hn),Se.pixelStorei(D.UNPACK_SKIP_IMAGES,ao),Ce===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&D.generateMipmap(Ye),Se.unbindTexture()},this.initRenderTarget=function(I){Oe.get(I).__webglFramebuffer===void 0&&$.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?$.setTextureCube(I,0):I.isData3DTexture?$.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?$.setTexture2DArray(I,0):$.setTexture2D(I,0),Se.unbindTexture()},this.resetState=function(){Y=0,J=0,ue=null,Se.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}};var wm={type:"change"},td={type:"start"},Rm={type:"end"},Pc=new Ki,Cm=new xn,FS=Math.cos(70*Us.DEG2RAD),Qt=new X,Cn=2*Math.PI,At={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ed=1e-6,Lc=class extends Pa{constructor(e,t=null){super(e,t),this.state=At.NONE,this.target=new X,this.cursor=new X,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ss.ROTATE,MIDDLE:ss.DOLLY,RIGHT:ss.PAN},this.touches={ONE:rs.ROTATE,TWO:rs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new X,this._lastQuaternion=new On,this._lastTargetPosition=new X,this._quat=new On().setFromUnitVectors(e.up,new X(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ir,this._sphericalDelta=new Ir,this._scale=1,this._panOffset=new X,this._rotateStart=new ye,this._rotateEnd=new ye,this._rotateDelta=new ye,this._panStart=new ye,this._panEnd=new ye,this._panDelta=new ye,this._dollyStart=new ye,this._dollyEnd=new ye,this._dollyDelta=new ye,this._dollyDirection=new X,this._mouse=new ye,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=zS.bind(this),this._onPointerDown=BS.bind(this),this._onPointerUp=kS.bind(this),this._onContextMenu=qS.bind(this),this._onMouseWheel=GS.bind(this),this._onKeyDown=HS.bind(this),this._onTouchStart=WS.bind(this),this._onTouchMove=jS.bind(this),this._onMouseDown=$S.bind(this),this._onMouseMove=VS.bind(this),this._interceptControlDown=XS.bind(this),this._interceptControlUp=YS.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=At.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(wm),this.update(),this.state=At.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Qt.copy(t).sub(this.target),Qt.applyQuaternion(this._quat),this._spherical.setFromVector3(Qt),this.autoRotate&&this.state===At.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Cn:i>Math.PI&&(i-=Cn),s<-Math.PI?s+=Cn:s>Math.PI&&(s-=Cn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Qt.setFromSpherical(this._spherical),Qt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Qt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Qt.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new X(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new X(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Qt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Pc.origin.copy(this.object.position),Pc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Pc.direction))<FS?this.object.lookAt(this.target):(Cm.setFromNormalAndCoplanarPoint(this.object.up,this.target),Pc.intersectPlane(Cm,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ed||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ed||this._lastTargetPosition.distanceToSquared(this.target)>ed?(this.dispatchEvent(wm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Cn/60*this.autoRotateSpeed*e:Cn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Qt.setFromMatrixColumn(t,0),Qt.multiplyScalar(-e),this._panOffset.add(Qt)}_panUp(e,t){this.screenSpacePanning===!0?Qt.setFromMatrixColumn(t,1):(Qt.setFromMatrixColumn(t,0),Qt.crossVectors(this.object.up,Qt)),Qt.multiplyScalar(e),this._panOffset.add(Qt)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Qt.copy(s).sub(this.target);let r=Qt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Cn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Cn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Cn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Cn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ye,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function BS(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function zS(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function kS(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Rm),this.state=At.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function $S(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ss.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=At.DOLLY;break;case ss.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=At.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=At.ROTATE}break;case ss.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=At.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=At.PAN}break;default:this.state=At.NONE}this.state!==At.NONE&&this.dispatchEvent(td)}function VS(n){switch(this.state){case At.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case At.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case At.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function GS(n){this.enabled===!1||this.enableZoom===!1||this.state!==At.NONE||(n.preventDefault(),this.dispatchEvent(td),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Rm))}function HS(n){this.enabled!==!1&&this._handleKeyDown(n)}function WS(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case rs.ROTATE:if(this.enableRotate===!1){this.state=At.NONE;break}this._handleTouchStartRotate(n),this.state=At.TOUCH_ROTATE;break;case rs.PAN:if(this.enablePan===!1){this.state=At.NONE;break}this._handleTouchStartPan(n),this.state=At.TOUCH_PAN;break;default:this.state=At.NONE}break;case 2:switch(this.touches.TWO){case rs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=At.TOUCH_DOLLY_PAN;break;case rs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=At.TOUCH_DOLLY_ROTATE;break;default:this.state=At.NONE}break;default:this.state=At.NONE}this.state!==At.NONE&&this.dispatchEvent(td)}function jS(n){switch(this._trackPointer(n),this.state){case At.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case At.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case At.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case At.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=At.NONE}}function qS(n){this.enabled!==!1&&n.preventDefault()}function XS(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function YS(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Nc=class extends Zt{constructor(e=document.createElement("div")){super(),this.isCSS2DObject=!0,this.element=e,this.element.style.position="absolute",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.center=new ye(.5,.5),this.rotation2D=0,this.addEventListener("removed",function(){this.traverse(function(t){t.element&&t.element instanceof t.element.ownerDocument.defaultView.Element&&t.element.parentNode!==null&&t.element.remove()})})}copy(e,t){return super.copy(e,t),this.element=e.element.cloneNode(!0),this.center=e.center,this.rotation2D=e.rotation2D,this}},Fr=new X,Im=new wt,Pm=new wt,Lm=new X,Nm=new X,Dc=class{constructor(e={}){let t=this,i,s,r,a,o={objects:new WeakMap},l=e.element!==void 0?e.element:document.createElement("div");l.style.overflow="hidden",this.domElement=l,this.sortObjects=!0,this.getSize=function(){return{width:i,height:s}},this.render=function(_,v){_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),v.parent===null&&v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),Im.copy(v.matrixWorldInverse),Pm.multiplyMatrices(v.projectionMatrix,Im),h(_,_,v),this.sortObjects&&g(_)},this.setSize=function(_,v){i=_,s=v,r=i/2,a=s/2,l.style.width=_+"px",l.style.height=v+"px"};function c(_){_.isCSS2DObject&&(_.element.style.display="none");for(let v=0,x=_.children.length;v<x;v++)c(_.children[v])}function h(_,v,x){if(_.visible===!1){c(_);return}if(_.isCSS2DObject){Fr.setFromMatrixPosition(_.matrixWorld),Fr.applyMatrix4(Pm);let m=Fr.z>=-1&&Fr.z<=1&&_.layers.test(x.layers)===!0,b=_.element;if(b.style.display=m===!0?"":"none",m===!0){_.onBeforeRender(t,v,x);let E=100*_.center.x,w=100*_.center.y;b.style.transformOrigin=`${E}% ${w}%`;let C=-_.rotation2D,y=Fr.x*r+r,M=-Fr.y*a+a;b.style.transform=`translate(${-E}%, ${-w}%) translate(${y}px, ${M}px) rotate(${C}rad)`,b.parentNode!==l&&l.appendChild(b),_.onAfterRender(t,v,x)}let A={distanceToCameraSquared:p(x,_)};o.objects.set(_,A)}for(let m=0,b=_.children.length;m<b;m++)h(_.children[m],v,x)}function p(_,v){return Lm.setFromMatrixPosition(_.matrixWorld),Nm.setFromMatrixPosition(v.matrixWorld),Lm.distanceToSquared(Nm)}function f(_){let v=[];return _.traverseVisible(function(x){x.isCSS2DObject&&v.push(x)}),v}function g(_){let v=f(_).sort(function(m,b){if(m.renderOrder!==b.renderOrder)return b.renderOrder-m.renderOrder;let A=o.objects.get(m).distanceToCameraSquared,E=o.objects.get(b).distanceToCameraSquared;return A-E}),x=v.length;for(let m=0,b=v.length;m<b;m++)v[m].element.style.zIndex=x-m}}};var nd={on:!1,zona:"C",entorno:"IV",altura:10,sistema:"CONF-39-A",eje:60},Bi={alto:[300,4e3],altura:[1,200]},Om={I:"I \xB7 borde del mar o de un lago",II:"II \xB7 terreno rural llano sin obst\xE1culos",III:"III \xB7 zona rural con algunos obst\xE1culos",IV:"IV \xB7 zona urbana, industrial o forestal",V:"V \xB7 centro de ciudad con edificios en altura"};function Bs(){let n=globalThis.AISLANTECH_VIENTO;if(!n||!n.SISTEMAS)throw new Error("Falta datos/persianas-viento.js");return n}function Um(n,e,t=Bs()){let i=t.CTE_PARAMS[e];if(!i)return 1;let s=i.k*Math.log(Math.max(n,i.Z)/i.L);return Math.max(s*(s+7*i.k),1)}var ZS=(n,e,t,i=Bs())=>.5*1.25*n*n*Um(e,t,i)*i.CP_PERSIANA;function JS(n,e=Bs()){for(let[t,i]of e.CLASES)if(n>=i)return t;return null}function KS(n,e,t){let i=n.viento,s=Object.keys(i).map(Number).sort((h,p)=>h-p),r=h=>i[h][t]||0;if(s.length===1)return{ancho:r(s[0]),fuera:e>s[0]};let a=s[0],o=s[s.length-1],l=r(a),c=r(o);return e<=a?{ancho:l,fuera:!1}:e>o?{ancho:null,fuera:!0}:{ancho:l+(c-l)*(e-a)/(o-a),fuera:!1}}var Oc=(n,e,t)=>Math.sqrt(t*t+e*n);function Fm(n,e=Bs()){let t=e.SISTEMAS[n];return t?{nombre:n,alto:t.cobertura,espesor:t.k*Math.PI/4,k:t.k}:null}var zs=n=>Number.isFinite(n)&&n>=Bi.alto[0]&&n<=Bi.alto[1];function Dm(n,e,t,i,s,r,a,o){let l=Oc(s,n.k,t),c={sistema:e,eje:t,ancho:i,alto:s,D:l,camara:r,cabe:l<=r};if(a.on){let h=o.VB_ZONA[a.zona],p=ZS(h,a.altura,a.entorno,o),f=JS(p,o),g=f||"V2",{ancho:_,fuera:v}=KS(n,s,g);c.viento={zona:a.zona,vb:h,entorno:a.entorno,altura:a.altura,ce:Um(a.altura,a.entorno,o),pa:p,clase:f,claseCalc:g,anchoMax:_,fuera:v,panos:v?null:Math.ceil(i/_)}}return c.estado=c.cabe?c.viento?c.viento.fuera?"consultar":c.viento.panos>1?"panos":"ok":"ok":"no-cabe",c}function Bm({ancho:n,alto:e},t,i,s=Bs()){let r=s.SISTEMAS[i.sistema];if(!r||!zs(e)||!(n>0)||!(t>0))return null;let a=Dm(r,i.sistema,i.eje,n,e,t,i,s);if(a.estado!=="ok")for(let o of[i.eje,...s.EJES.filter(l=>l!==i.eje)]){let l=Object.entries(s.SISTEMAS).map(([c,h])=>Dm(h,c,o,n,e,t,i,s)).filter(c=>c.estado==="ok");if(l.length){l.sort((c,h)=>c.D-h.D||c.sistema.localeCompare(h.sistema)),a.alternativa={sistema:l[0].sistema,eje:o,D:l[0].D};break}}return a}var zm={on:!0,alto:1200,cierre:.5};function Uc(n){let e=Fm(n.sistema)||{nombre:"lama",alto:39,espesor:10*Math.PI/4,k:10},t=n.eje||60;return{D:Oc(n.alto*(1-n.cierre),e.k,t),Dmax:Oc(n.alto,e.k,t),lama:e}}var QS="#1976d2",eM="#eb6834",tM="#d32f2f",id="#333",Fc="#666",nM="#e6e8eb",xi=(n,e=1)=>n.toLocaleString("es-ES",{minimumFractionDigits:e,maximumFractionDigits:e}),ks=[[.87,.93,.99],[.62,.78,.97],[.32,.61,.93],[.14,.44,.8],[.06,.29,.59],[.04,.2,.43]];function rd(n){let e=Math.min(1,Math.max(0,n))*(ks.length-1),t=Math.min(ks.length-2,Math.floor(e)),i=e-t;return ks[t].map((s,r)=>s+(ks[t+1][r]-s)*i)}var sd=n=>`rgb(${n.map(e=>Math.round(e*255)).join(",")})`,km=`linear-gradient(90deg,${ks.map(sd).join(",")})`;function Ha(n,e,t){let i=n.u[e],s=n.X.length,r=[];for(let a=0;a<=n.nz;a++){let o=0;for(let l=0;l<s;l++)o=Math.max(o,-i[2*(a*s+l)+t]);r.push(o)}return r}var iM=n=>{let e=10**Math.floor(Math.log10(n)),t=n/e;return(t<=1?1:t<=2?2:t<=2.5?2.5:t<=5?5:10)*e};function ad(n,e){let t=Math.max(280,n.clientWidth||520),i=232,s=40,r=14,a=16,o=46,l=[e.sin&&{n:e.nombreSin,v:e.sin,c:eM},{n:e.nombreCon,v:e.con,c:QS}].filter(Boolean),c=Math.max(e.lim,...l.flatMap(w=>w.v))*1.12,h=iM(c/4),p=Math.ceil(c/h)*h,f=h<1?h<.1?2:1:h%1?1:0,g=w=>s+(t-s-r)*w/e.luz,_=w=>a+(i-a-o)*w/p,v=w=>e.luz*w/(e.con.length-1),x="";for(let w=0;w<=p+1e-9;w+=h)x+=`<line x1="${s}" x2="${t-r}" y1="${_(w)}" y2="${_(w)}" stroke="${nM}"/><text x="${s-6}" y="${_(w)+4}" text-anchor="end">${xi(w,f)}</text>`;let m=e.luz>2200?1e3:500;for(let w=0;w<=e.luz;w+=m)x+=`<text x="${g(w)}" y="${i-o+16}" text-anchor="middle">${xi(w,0)}</text>`;for(let w of e.marcas)x+=w.tipo==="cartela"?`<rect x="${g(w.z)-5}" y="${a-9}" width="10" height="9" fill="${id}"/>`:`<path d="M${g(w.z)} ${a-9}v9" stroke="${id}" stroke-width="3"/>`;for(let w of l){let C=w.v.map((y,M)=>`${g(v(M)).toFixed(1)},${_(y).toFixed(1)}`);x+=`<polygon points="${s},${_(0)} ${C.join(" ")} ${t-r},${_(0)}" fill="${w.c}" opacity=".1"/><polyline points="${C.join(" ")}" fill="none" stroke="${w.c}" stroke-width="2" stroke-linejoin="round"/>`}x+=`<line x1="${s}" x2="${t-r}" y1="${_(e.lim)}" y2="${_(e.lim)}" stroke="${Fc}" stroke-width="1.5" stroke-dasharray="6 4"/><text x="${t-r}" y="${_(e.lim)+14}" text-anchor="end" class="gl-lim">Admisible ${xi(e.lim)} mm</text>`,x+=`<text x="${(s+t-r)/2}" y="${i-o+34}" text-anchor="middle">Posici\xF3n a lo largo del caj\xF3n (mm)</text><g class="gl-cruz" visibility="hidden"><line y1="${a}" y2="${i-o}" stroke="${Fc}"/>${l.map(w=>`<circle r="4.5" fill="${w.c}" stroke="#fff" stroke-width="2"/>`).join("")}</g>`,n.innerHTML=`<h3>${e.titulo}</h3><div class="gl-ley">${l.map(w=>`<span><i style="background:${w.c}"></i>${w.n}: <b>${xi(Math.max(...w.v))} mm</b></span>`).join("")}${e.leyenda||""}</div><svg viewBox="0 0 ${t} ${i}" width="100%" role="img" aria-label="${e.titulo}">${x}</svg>`;let b=n.querySelector("svg"),A=b.querySelector(".gl-cruz"),E=e.tip;b.addEventListener("pointermove",w=>{let C=b.getBoundingClientRect(),y=Math.min(e.con.length-1,Math.max(0,Math.round(((w.clientX-C.left)*t/C.width-s)/(t-s-r)*(e.con.length-1))));A.setAttribute("visibility","visible"),A.querySelector("line").setAttribute("x1",g(v(y))),A.querySelector("line").setAttribute("x2",g(v(y))),A.querySelectorAll("circle").forEach((M,L)=>{M.setAttribute("cx",g(v(y))),M.setAttribute("cy",_(l[L].v[y]))}),E.textContent=`A ${xi(v(y),0)} mm \xB7 `+l.map(M=>`${M.n}: ${xi(M.v[y],2)} mm`).join(" \xB7 "),E.style.display="block",E.style.left=Math.min(w.clientX+14,innerWidth-260)+"px",E.style.top=w.clientY+14+"px"}),b.addEventListener("pointerleave",()=>{A.setAttribute("visibility","hidden"),E.style.display="none"})}function $m(n,e){n.innerHTML="<h3>Cu\xE1nto se aprovecha cada l\xEDmite</h3>"+e.map(t=>{let i=t.valor/t.max*100,s=i>100.05;return`<div class="uso" title="${xi(t.valor,t.d)} de ${xi(t.max,t.d)} ${t.unidad}"><span>${t.nombre}</span><div class="uso-p"><i style="width:${Math.min(100,Math.max(i,.6))}%;${s?`background:${tM}`:""}"></i></div><b>${s?"\u2718 ":""}${xi(i,0)} %</b></div>`}).join("")}function od(n,e,t,i){let s=n.clientWidth;if(!s)return;let r=Math.round(s*.92),a=window.devicePixelRatio||1,o=w=>Math.hypot(t[3*w],t[3*w+1]),l=0;for(let w of e.celdas)for(let C of w.n)l=Math.max(l,o(C));let c=[1,2,5,10,20,50,100,200].filter(w=>w*l<=34).pop()||1;n.style.height=r+"px",n.width=s*a,n.height=r*a;let h=n.getContext("2d");h.scale(a,a);let p=e.x0||0,f=Math.min((s-24)/(p+e.P+e.e+50),(r-92)/(e.H+44)),g=(s-f*(p+e.P+e.e+40))/2+f*(40+p),_=w=>g+f*w,v=w=>34+f*(e.H+6-w),x=(w,C)=>{h.beginPath(),w.forEach((y,M)=>h[M?"lineTo":"moveTo"](_(e.X[y]+C*t[3*y]),v(e.Y[y]+C*t[3*y+1]))),h.closePath(),h.fill(),h.stroke()};h.lineWidth=.7,h.fillStyle=h.strokeStyle="#e3e5e8";for(let w of e.celdas)x(w.n,0);for(let w of e.celdas)h.fillStyle=h.strokeStyle=w.c===1?"#b07a2a":w.c===2?"#1d1d1d":sd(rd(l?w.n.reduce((C,y)=>C+o(y),0)/4/l:0)),x(w.n,c);h.fillStyle=id,h.font='600 13px "Open Sans",sans-serif',h.fillText(i,10,19),h.textAlign="right",h.font='12px "Open Sans",sans-serif',h.fillStyle=Fc,h.fillText(`dibujada \xD7${c}`,s-10,19);let m=Math.min(160,s-150),b=(s-m)/2,A=r-30,E=h.createLinearGradient(b,0,b+m,0);ks.forEach((w,C)=>E.addColorStop(C/(ks.length-1),sd(w))),h.fillStyle=E,h.fillRect(b,A,m,8),h.fillStyle=Fc,h.fillText("0",b-6,A+9),h.textAlign="left",h.fillText(`${xi(l,l<1?2:1)} mm`,b+m+6,A+9),h.textAlign="left",h.fillText("\u2190 vivienda",10,r-8),h.textAlign="right",h.fillText("calle \u2192",s-10,r-8)}var Vm=`// Motor de c\xE1lculo de la flecha del caj\xF3n t\xFAnel (unidades internas: N, mm, MPa).
// Secci\xF3n 2D en elementos finitos \xD7 serie de senos a lo largo del caj\xF3n (m\xE9todo semianal\xEDtico).
// Los testeros sujetan la secci\xF3n en su plano en los dos extremos; todas las piezas trabajan pegadas.
// x = 0 es la cara de la vivienda, x = P la de la calle; y = 0 es la cara inferior.
(function (g) {
  const FORMATOS = {
    estandar: { ext: 15, sup: 22, tapa: 40, P: [180, 280], L: [20, 100], H: [200, 280] },
    grande: { ext: 27, sup: 33, tapa: 60, P: [280, 380], L: [20, 100], H: [280, 380] },
  };
  const VACIO = 0, EPS = 1, OSB = 2, ANGULO = 3, PERFIL_T = 4, REVOCO = 5, PIE = 6, PLACA = 7;
  const NU_REV = 0.2, E_ACERO = 210000, E_OSB = 3500;
  const RHO = { EPS: 32, OSB: 600, ACERO: 7850, REVOCO: 1800 };
  // El dibujo reserva 1 mm para el perfil T; la chapa real es de 0,5 mm.
  const CHAPA_T = 0.5;

  function geometria({ P, L, H, grande, revoco, placa, lamina = 0, rec = {} }) {
    const rs = rec.sup || 0, ri = rec.int || 0, re = rec.ext || 0;
    const f = FORMATOS[grande ? 'grande' : 'estandar'];
    for (const [k, n] of [['P', 'Profundidad'], ['L', 'Pared interior'], ['H', 'Altura']]) {
      const v = { P, L, H }[k];
      if (!(v >= f[k][0] && v <= f[k][1])) throw new Error(\`\${n}: entre \${f[k][0]} y \${f[k][1]} mm.\`);
    }
    const r = (P - L - f.ext) / 2, S = L + r, cy = H - f.sup - r, a = L + 9, b = P - f.ext - 9, M = H - f.tapa;
    const d = Math.hypot(a - S, 20 - cy);
    if (r < 50) throw new Error('C\xE1mara del rollo menor de 100 mm: aumenta la profundidad o reduce la pared interior.');
    if (d <= r + 1) throw new Error('La c\xE1mara invade el arranque de las paredes: aumenta la altura.');
    const G = Math.atan2(20 - cy, a - S) - Math.acos(r / d);
    const tx = S + r * Math.cos(G), ty = cy + r * Math.sin(G);   // punto de tangencia pared-c\xE1mara
    if (ty <= 21) throw new Error('Geometr\xEDa no v\xE1lida: aumenta la altura.');
    const enCamara = (x, y) => {
      if ((x - S) ** 2 + (y - cy) ** 2 < r * r) return true;   // el rollo entra en la tapa: m\xEDnimo f.sup de EPS
      if (y >= M) return false;
      if (x > a && x < b) return true;
      if (y > 20 && y < ty) { const c = a + (tx - a) * (y - 20) / (ty - 20); return x > c && x < 2 * S - c; }
      return false;
    };
    // L\xE1mina ac\xFAstica en la cara del rollo de la pared interior: quita ese EPS y no se cuenta su rigidez (su peso va en revInt)
    const enLamina = (x, y) => lamina > 0 && x < S && y < M && (enCamara(x + lamina, y) || (y > ty && (x - S) ** 2 + (y - cy) ** 2 < (r + lamina) ** 2));
    const enT = (u, y) => {
      if (y < 1) return u < 24 ? 1 : 0;
      if (u > 10.7 && u < 13.3 && y < 28.1) return 1;
      if (u > 8.35 && u < 15.65 && y > 28.1 && y < 39.5) return u > 9 && u < 15 && y > 28.75 && y < 38.85 ? 2 : 1;
      return 0;
    };
    const mat = (x, y) => {
      if (x > P + re) return REVOCO;
      if (x < 0 || x > P || y > H) return EPS;   // recrecidos: tacos de EPS pegados por fuera del caj\xF3n
      const u = P - x, v = H - y;
      if ((v < 0.5 && u < 25) || (u < 0.5 && v < 25) || (u < 1 && v > 20 && v < 25) || (v < 1 && u > 20 && u < 25)) return ANGULO;
      const t = enT(x, y) || enT(u, y);
      if (t) return t === 1 ? PERFIL_T : VACIO;
      if (x < 9 && v < 40) return OSB;
      return enCamara(x, y) || enLamina(x, y) ? VACIO : EPS;
    };
    return { P, L, H, rs, ri, re, eRev: revoco ? revoco.e : 0, ePla: placa ? placa.e : 0, r, S, cy, a, b, M, mat, D: 2 * r };
  }

  function rejilla(cortes, h) {
    const c = [...new Set(cortes)].sort((p, q) => p - q), s = [c[0]];
    for (const v of c.slice(1)) if (v - s[s.length - 1] > 0.6) s.push(v);
    s[s.length - 1] = c[c.length - 1];
    const o = [s[0]];
    for (let i = 1; i < s.length; i++) {
      const n = Math.ceil((s[i] - s[i - 1]) / h - 1e-9);
      for (let j = 1; j <= n; j++) o.push(s[i - 1] + (s[i] - s[i - 1]) * j / n);
    }
    return o;
  }

  function malla(geo, h) {
    const { P, H, a, b, M } = geo, t = [8.35, 10.7, 13.3, 15.65, 24], ct = geo.cortes;
    const xs = rejilla(ct ? ct.x : [0, ...t, a, b, ...t.map(v => P - v), P - 1, P], h);
    const ys = rejilla(ct ? ct.y : [0, 1, 20, 28.1, 39.5, M, H - 25, H - 1, H], h);
    const tramo = (o, x0, e, s) => { const n = Math.ceil(e / Math.max(h, 12)); for (let i = 1; i <= n; i++) s > 0 ? o.push(x0 + e * i / n) : o.unshift(x0 - e * i / n); };   // recrecidos, con malla m\xE1s gruesa
    if (geo.ri) tramo(xs, 0, geo.ri, -1); if (geo.re) tramo(xs, P, geo.re, 1); if (geo.rs) tramo(ys, H, geo.rs, 1);
    if (geo.eRev > 0) { const n = Math.max(2, Math.ceil(geo.eRev / h)); for (let i = 1; i <= n; i++) xs.push(P + (geo.re || 0) + geo.eRev * i / n); }   // capa adherida a la cara exterior
    const xPla = -(geo.ri || 0) - 1e-6; if (geo.ePla > 0) { const n = Math.max(2, Math.ceil(geo.ePla / 8)); for (let i = 1; i <= n; i++) xs.unshift(-(geo.ri || 0) - geo.ePla * i / n); }   // placa de yeso adherida a la cara interior
    const nx = xs.length - 1, ny = ys.length - 1, celdas = [], id = new Int32Array((nx + 1) * (ny + 1)).fill(-1);
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const hx = xs[i + 1] - xs[i], hy = ys[j + 1] - ys[j], mx = Math.ceil(hx / 0.25), my = Math.ceil(hy / 0.25), f = [0, 0, 0, 0, 0, 0, 0, 0], pla = geo.ePla > 0 && xs[i] < xPla;
      if (pla) f[PLACA] = mx * my; else for (let q = 0; q < my; q++) for (let p = 0; p < mx; p++) f[geo.mat(xs[i] + hx * (p + .5) / mx, ys[j] + hy * (q + .5) / my)]++;
      for (let k = 0; k < 8; k++) f[k] /= mx * my;
      f[PERFIL_T] *= CHAPA_T; f[ANGULO] += f[PIE] * (geo.pie || 0);   // pie: acero equivalente de un perfil hueco
      if (f[EPS] + f[OSB] + f[ANGULO] + f[PERFIL_T] + f[REVOCO] + f[PLACA] < 0.02) continue;
      const n = [j * (nx + 1) + i, j * (nx + 1) + i + 1, (j + 1) * (nx + 1) + i + 1, (j + 1) * (nx + 1) + i];
      n.forEach(k => { id[k] = 1; });
      celdas.push({ n, hx, hy, eps: f[EPS], osb: f[OSB], acero: f[ANGULO] + f[PERFIL_T], revoco: f[REVOCO], placa: f[PLACA] });
    }
    const X = [], Y = [];
    for (let k = 0; k < id.length; k++) if (id[k] === 1) { id[k] = X.length; X.push(xs[k % (nx + 1)]); Y.push(ys[Math.floor(k / (nx + 1))]); }
    for (const c of celdas) c.n = c.n.map(k => id[k]);
    // Estribos: barras que solo trabajan a lo largo, entre nodos seguidos de la rejilla. ea: E\xB7A / separaci\xF3n (N/mm)
    const barras = [], N = new Map(X.map((x, i) => [x.toFixed(4) + '|' + Y[i].toFixed(4), i]));
    for (const e of geo.estribos || []) {
      const v = e.x !== undefined, eje = (v ? xs : ys).reduce((p, q) => (Math.abs(q - (v ? e.x : e.y)) < Math.abs(p - (v ? e.x : e.y)) ? q : p)), l = (v ? ys : xs).filter(q => q >= e.de - 1e-6 && q <= e.a + 1e-6);
      for (let i = 1; i < l.length; i++) { const n = [l[i - 1], l[i]].map(q => N.get(v ? eje.toFixed(4) + '|' + q.toFixed(4) : q.toFixed(4) + '|' + eje.toFixed(4))); if (n[0] !== undefined && n[1] !== undefined) barras.push([3 * n[0] + (v ? 1 : 0), 3 * n[1] + (v ? 1 : 0), e.ea / (l[i] - l[i - 1])]); }
    }
    return { X, Y, celdas, barras, nn: X.length, Erev: 0, Epla: 0 };
  }

  // Rigidez de una celda por unidad de E. Desplazamientos: u, v ~ sen(kz); w ~ cos(kz).
  function rigidez(hx, hy, k, nu) {
    const lam = nu / ((1 + nu) * (1 - 2 * nu)), mu = 1 / (2 * (1 + nu)), K = new Float64Array(144), gp = [.5 - .5 / Math.sqrt(3), .5 + .5 / Math.sqrt(3)];
    for (const s of gp) for (const t of gp) {
      const N = [(1 - s) * (1 - t), s * (1 - t), s * t, (1 - s) * t];
      const dx = [-(1 - t), 1 - t, t, -t].map(v => v / hx), dy = [-(1 - s), -s, s, 1 - s].map(v => v / hy);
      const B = Array.from({ length: 6 }, () => new Float64Array(12));
      for (let i = 0; i < 4; i++) {
        B[0][3 * i] = dx[i]; B[1][3 * i + 1] = dy[i]; B[2][3 * i + 2] = -k * N[i];
        B[3][3 * i] = dy[i]; B[3][3 * i + 1] = dx[i];
        B[4][3 * i + 1] = k * N[i]; B[4][3 * i + 2] = dy[i];
        B[5][3 * i] = k * N[i]; B[5][3 * i + 2] = dx[i];
      }
      const w = hx * hy / 4;
      for (let p = 0; p < 12; p++) for (let q = 0; q < 12; q++) {
        let v = lam * (B[0][p] + B[1][p] + B[2][p]) * (B[0][q] + B[1][q] + B[2][q]);
        for (let m = 0; m < 3; m++) v += 2 * mu * B[m][p] * B[m][q] + mu * B[m + 3][p] * B[m + 3][q];
        K[12 * p + q] += v * w;
      }
    }
    return K;
  }

  // Matriz sim\xE9trica en perfil (envolvente) por filas, Cholesky y sustituci\xF3n. La usa tambi\xE9n cartela.js.
  function perfil(N, grupos) {   // grupos: listas de grados de libertad acoplados
    const ini = new Int32Array(N), pos = new Int32Array(N + 1);
    for (let i = 0; i < N; i++) ini[i] = i;
    for (const q of grupos) { let mn = N; for (const i of q) if (i < mn) mn = i; for (const i of q) if (mn < ini[i]) ini[i] = mn; }
    for (let i = 0; i < N; i++) pos[i + 1] = pos[i] + i - ini[i] + 1;
    return { N, ini, pos, A: new Float64Array(pos[N]) };
  }
  const sumar = (K, i, j, v) => { if (j <= i) K.A[K.pos[i] + j - K.ini[i]] += v; };
  function factorizar({ N, ini, pos, A }, desde = 0) {   // las filas anteriores a \xABdesde\xBB ya vienen factorizadas
    for (let i = desde; i < N; i++) {
      const pi = pos[i] - ini[i];
      for (let j = ini[i]; j <= i; j++) {
        const pj = pos[j] - ini[j]; let s = A[pi + j];
        for (let q = Math.max(ini[i], ini[j]); q < j; q++) s -= A[pi + q] * A[pj + q];
        if (j < i) A[pi + j] = s / A[pj + j];
        else { if (!(s > 0)) throw new Error('El modelo no es estable con estos datos.'); A[pi + i] = Math.sqrt(s); }
      }
    }
  }
  function sustituir({ N, ini, pos, A }, F) {
    const u = Float64Array.from(F);
    for (let i = 0; i < N; i++) { const pi = pos[i] - ini[i]; let s = u[i]; for (let q = ini[i]; q < i; q++) s -= A[pi + q] * u[q]; u[i] = s / A[pi + i]; }
    for (let i = N - 1; i >= 0; i--) { const pi = pos[i] - ini[i], v = u[i] /= A[pi + i]; for (let q = ini[i]; q < i; q++) u[q] -= A[pi + q] * v; }
    return u;
  }

  function resolver(m, k, Eeps, Eosb, cargas, vigas = []) {
    const M = perfil(3 * m.nn, m.celdas.map(c => c.n.flatMap(n => [3 * n, 3 * n + 1, 3 * n + 2]))), cache = new Map();
    const Ke = (hx, hy, nu) => { const q = hx.toFixed(5) + '|' + hy.toFixed(5) + '|' + nu; let v = cache.get(q); if (!v) cache.set(q, v = rigidez(hx, hy, k, nu)); return v; };
    for (const c of m.celdas) {
      const K1 = Ke(c.hx, c.hy, .1), K2 = Ke(c.hx, c.hy, .3), e1 = Eeps * c.eps, e2 = Eosb * c.osb + E_ACERO * c.acero;
      if (c.revoco || c.placa) { const K3 = Ke(c.hx, c.hy, NU_REV); for (let p = 0; p < 12; p++) for (let q = 0; q < 12; q++) sumar(M, 3 * c.n[p / 3 | 0] + p % 3, 3 * c.n[q / 3 | 0] + q % 3, (c.placa ? m.Epla : m.Erev) * K3[12 * p + q]); continue; }
      for (let p = 0; p < 12; p++) for (let q = 0; q < 12; q++) sumar(M, 3 * c.n[p / 3 | 0] + p % 3, 3 * c.n[q / 3 | 0] + q % 3, e1 * K1[12 * p + q] + e2 * K2[12 * p + q]);
    }
    for (const v of vigas) sumar(M, v.gdl, v.gdl, (v.EI || 0) * k ** 4 + (v.K || 0));   // viga: EI\xB7k\u2074 por arm\xF3nico; muelle continuo: K (N/mm por mm de caj\xF3n)
    for (const [i, j, q] of m.barras) { sumar(M, i, i, q); sumar(M, j, j, q); sumar(M, Math.max(i, j), Math.min(i, j), -q); }
    factorizar(M);
    return cargas.map(F => sustituir(M, F));
  }

  // Arm\xF3nico n de una carga uniforme, y de la trapecial que deja una ventana (rampa c en cada extremo, m\xE1ximo 1).
  const uniforme = n => 4 / (n * Math.PI);
  const trapecio = (c, luz) => n => 4 * luz / (n * n * Math.PI ** 2 * c) * Math.sin(n * Math.PI * c / luz);

  // Arm\xF3nicos impares hasta nmax. Los sistemas ya resueltos se reutilizan (memo) entre llamadas con el mismo modelo.
  const impares = nmax => { const a = []; for (let n = 1; n <= nmax; n += 2) a.push(n); return a; };
  function armonicos(memo, clave, m, luz, Eeps, cargas, vigas, nmax) {
    return impares(nmax).map(n => { const q = clave + n; let v = memo.get(q); if (!v) memo.set(q, v = resolver(m, n * Math.PI / luz, Eeps, E_OSB, cargas, vigas)); return v; });
  }
  // Campo en la secci\xF3n z a partir de las amplitudes por arm\xF3nico. ez: deformaci\xF3n longitudinal.
  function enSeccion(m, luz, amp, z) {
    const u = new Float64Array(3 * m.nn); u.ez = new Float64Array(m.nn);
    amp.forEach((a, h) => {
      const k = (2 * h + 1) * Math.PI / luz, f = Math.sin(k * z), c = Math.cos(k * z);
      for (let i = 0; i < m.nn; i++) { u[3 * i] += f * a[3 * i]; u[3 * i + 1] += f * a[3 * i + 1]; u[3 * i + 2] += c * a[3 * i + 2]; u.ez[i] -= f * k * a[3 * i + 2]; }
    });
    return u;
  }

  // Reparte sobre una cara (x = x0) una fuerza total por metro lineal de caj\xF3n (N/mm), uniforme en altura.
  // Tracci\xF3n principal m\xE1xima en las dos caras del revoco (o de la placa, con capa = 'placa' y su E), en una secci\xF3n (tensi\xF3n plana). us: campos que se suman.
  function traccionRevoco(m, us, capa = 'revoco', E = m.Erev) {
    let max = 0;
    for (const c of m.celdas) if (c[capa]) for (const [p, q] of [[0, 3], [1, 2]]) {
      let ey = 0, ez = 0;
      for (const u of us) { ey += (u[3 * c.n[q] + 1] - u[3 * c.n[p] + 1]) / c.hy; ez += (u.ez[c.n[p]] + u.ez[c.n[q]]) / 2; }
      const f = E / (1 - NU_REV ** 2); max = Math.max(max, f * (ey + NU_REV * ez), f * (ez + NU_REV * ey));
    }
    return max;
  }
  function enCara(m, F, x0, H, total, d) {
    for (const c of m.celdas) for (const [p, q] of [[0, 3], [1, 2]])
      if (Math.abs(m.X[c.n[p]] - x0) < 1e-6 && Math.abs(m.X[c.n[q]] - x0) < 1e-6)
        for (const n of [c.n[p], c.n[q]]) F[3 * n + d] += total * c.hy / H / 2;
  }
  function enTapa(m, F, H, P, total) {
    for (const c of m.celdas) if (Math.abs(m.Y[c.n[3]] - H) < 1e-6) for (const n of [c.n[2], c.n[3]]) F[3 * n + 1] -= total * c.hx / P / 2;
  }
  const maximo = (u, d, s) => { let i = 0; for (let k = 0; k < u.length / 3; k++) if (s * u[3 * k + d] > s * u[3 * i + d]) i = k; return { nodo: i, valor: Math.max(0, s * u[3 * i + d]) }; };

  // Caj\xF3n con apoyos puntuales el\xE1sticos y sim\xE9tricos (m\xE9todo de las fuerzas): cartelas frente al viento, cintas frente al peso.
  // sol[h]: respuesta del arm\xF3nico h a [...cargas, ...una fuerza unidad por apoyo distinto]. caso: [[\xEDndice de carga, reparto(n), factor]].
  // nudos: nodos con apoyo; d: 0 horizontal, 1 vertical; k: rigidez de cada apoyo (N/mm); ancho: longitud de caj\xF3n que sujeta (mm).
  // soloHacia: -1 = el apoyo solo sujeta los desplazamientos negativos (una cinta no empuja). R > 0: fuerza contra el movimiento negativo.
  function conApoyos(m, luz, sol, caso, { nudos, desde, zs, d, k, ancho, soloHacia }) {
    const NN = 3 * m.nn, w = n => { const t = n * Math.PI * ancho / 2 / luz; return t ? Math.sin(t) / t : 1; }, sn = (n, z) => Math.sin(n * Math.PI * z / luz);
    const amp = sol.map((s, h) => { const u = new Float64Array(NN); for (const [i, forma, fac] of caso) { const f = forma(2 * h + 1) * fac, v = s[i]; for (let q = 0; q < NN; q++) u[q] += f * v[q]; } return u; });
    let ap = nudos.flatMap((v, a) => zs.map(z => ({ v, a, z }))), R = [];
    const todos = ap;
    while (ap.length) {
      const C = ap.map((p, i) => ap.map((q, j) => (i === j ? 1 / k : 0) + sol.reduce((s, x, h) => s + x[desde + q.a][3 * p.v + d] * 2 / luz * w(2 * h + 1) ** 2 * sn(2 * h + 1, p.z) * sn(2 * h + 1, q.z), 0)));
      R = gauss(C, ap.map(p => -amp.reduce((s, x, h) => s + x[3 * p.v + d] * w(2 * h + 1) * sn(2 * h + 1, p.z), 0)));
      if (!soloHacia || R.every(v => v >= -1e-9)) break;
      ap = ap.filter((_, i) => R[i] >= -1e-9); R = [];   // la cinta floja se quita y se repite
    }
    sol.forEach((x, h) => ap.forEach((q, j) => { const n = 2 * h + 1, f = R[j] * 2 / luz * w(n) * sn(n, q.z), s = x[desde + q.a]; for (let i = 0; i < NN; i++) amp[h][i] += f * s[i]; }));
    return { amp, apoyos: todos.map(p => ({ nudo: p.v, z: p.z, R: ap.includes(p) ? R[ap.indexOf(p)] : 0 })) };
  }
  // Recorre medio caj\xF3n (es sim\xE9trico) y se queda con la secci\xF3n de mayor flecha en la direcci\xF3n d, sentido s.
  const ESTACIONES = 24;
  function peorSeccion(m, luz, amp, d, s) {
    let mejor = null; const linea = [];
    for (let t = 1; t <= ESTACIONES; t++) {
      const z = luz * t / (2 * ESTACIONES), u = enSeccion(m, luz, amp, z), x = maximo(u, d, s);
      linea.push([z, x.valor]); if (!mejor || x.valor > mejor.valor + 1e-9) mejor = { ...x, z, u };
    }
    return { ...mejor, linea };
  }
  // Cartelas equidistantes; cintas centradas, cada \xABpaso\xBB y sin que el tramo del extremo pase de \xE9l.
  const posiciones = (luz, n) => Array.from({ length: n }, (_, j) => luz * (j + 1) / (n + 1));
  const posicionesCintas = (luz, paso) => { const n = Math.max(0, Math.ceil(luz / paso - 1e-9) - 1); return Array.from({ length: n }, (_, j) => luz / 2 + (j - (n - 1) / 2) * paso); };
  function gauss(A, b) {
    const n = b.length;
    for (let i = 0; i < n; i++) for (let r = i + 1; r < n; r++) { const f = A[r][i] / A[i][i]; for (let c = i; c < n; c++) A[r][c] -= f * A[i][c]; b[r] -= f * b[i]; }
    for (let i = n - 1; i >= 0; i--) { for (let c = i + 1; c < n; c++) b[i] -= A[i][c] * b[c]; b[i] /= A[i][i]; }
    return b;
  }

  // Contorno de la secci\xF3n (aristas de una sola celda) y sus desplazamientos u, v en secciones a lo largo de todo el caj\xF3n, para dibujar.
  function superficie(m, luz, casos) {
    const ar = new Map();
    for (const c of m.celdas) if (c.eps + c.osb + c.acero + c.revoco + c.placa > 0.4) c.n.forEach((a, i) => { const b = c.n[(i + 1) % 4], q = Math.min(a, b) + '|' + Math.max(a, b); ar.has(q) ? ar.set(q, null) : ar.set(q, [a, b, c.revoco || c.placa ? 3 : c.acero > 0.2 ? 2 : c.osb > 0.5 ? 1 : 0]); });
    const lados = [...ar.values()].filter(Boolean), id = new Map(), nudo = n => { if (!id.has(n)) id.set(n, id.size); return id.get(n); }, seg = lados.map(([a, b, c]) => [nudo(a), nudo(b), c]), ns = [...id.keys()], nz = 40;
    const u = Object.fromEntries(Object.entries(casos).map(([k, amp]) => {
      const f = new Float32Array(2 * ns.length * (nz + 1));
      for (let t = 0; t <= nz; t++) amp.forEach((a, h) => { const s = Math.sin((2 * h + 1) * Math.PI * t / nz); ns.forEach((n, i) => { f[2 * (t * ns.length + i)] += s * a[3 * n]; f[2 * (t * ns.length + i) + 1] += s * a[3 * n + 1]; }); });
      return [k, f];
    }));
    return { X: ns.map(n => m.X[n]), Y: ns.map(n => m.Y[n]), seg, nz, luz, u };
  }

  // Tubo rectangular: B horizontal (resiste el viento), A alto, e espesor (mm). EI en kN\xB7m\xB2, kg por metro. Sin radios de esquina.
  function propiedadesTubo({ B, A, e }) {
    const I = (b, h) => (b * h ** 3 - (b - 2 * e) * (h - 2 * e) ** 3) / 12;
    return { EIh: E_ACERO * I(A, B) / 1e9, EIv: E_ACERO * I(B, A) / 1e9, kg: (A * B - (A - 2 * e) * (B - 2 * e)) * RHO.ACERO / 1e6 };
  }
  // Holgura entre el tubo, apoyado en la esquina inferior exterior de la c\xE1mara, y el rollo de di\xE1metro m\xE1ximo (mm)
  const holguraTubo = (geo, { B, A }) => Math.hypot(Math.max(0, geo.b - B - geo.S, geo.S - geo.b), geo.cy - A) - geo.r;

  /** datos: P, L, H, grande, luz (mm); Eeps (MPa); fluencia (\u03C6);
   *  revExt, revInt (kg/m\xB2); extra (kg/m); viento (Pa, presi\xF3n neta hacia la vivienda);
   *  altoVentana (mm, 0 = la ventana no carga en el caj\xF3n); EImarco (kN\xB7m\xB2, rigidez del marco superior y premarco);
   *  tubo: { B, A, e } (mm), tubo de acero continuo en el borde inferior de la pared exterior, fijado en los dos extremos;
   *  cartelas: { N, donde: 'interior' | 'exterior' | 'ambas', ancho (mm), k (N/mm, de CartelaForjado) }; reparto: 'peor' | 'exterior' | 'interior' | 'repartido' (parteExt % en la exterior, resto en la interior);
   *  cintas: { zs (mm desde el extremo), donde: 'interior' | 'exterior' | 'ambas', k (N/mm), ancho (mm) }, cintas met\xE1licas de los perfiles T al forjado: solo a tracci\xF3n, solo frente al peso;
   *  memo: Map que reutiliza sistemas entre llamadas que solo cambian en cartelas y cintas; campo: true a\xF1ade la superficie deformada;
   *  estribos: [{ x | y, de, a, ea }], barras transversales repartidas (ea = E\xB7A / separaci\xF3n, N/mm);
   *  geo: otra secci\xF3n (v\xE9ase validacion/cajones-comerciales), en vez de la del caj\xF3n de Aislantech;
   *  espuma: { E (MPa), e (mm) }, relleno continuo adherido a toda la tapa y al forjado; solo cuenta frente al viento;
   *  lamina (mm): l\xE1mina ac\xFAstica en la pared interior; rec: { sup, int, ext } (mm), recrecidos de EPS pegados en toda su cara;
   *  placa: { e (mm), E (MPa), fluencia }, placa de yeso adherida a la cara interior, continua y sujeta solo en los testeros; su peso va en revInt
   *  revoco: { e (mm), E (MPa) }, capa adherida a la cara exterior, sujeta solo en los testeros */
  function calcular(o) {
    const memo = o.memo || new Map(), geo = { ...(o.geo || geometria(o)), ...(o.estribos ? { estribos: o.estribos } : {}) }, m = malla(geo, o.h || 3), g0 = 9.81, Ht = o.H + (geo.rs || 0), ri = geo.ri || 0, ancho = o.P + ri + (geo.re || 0), cara = o.P + (geo.re || 0) + geo.eRev;
    m.Erev = o.revoco ? o.revoco.E : 0; const Epla = m.Epla = o.placa ? o.placa.E : 0, caraInt = -ri - geo.ePla;
    const peso = new Float64Array(3 * m.nn), vExt = new Float64Array(3 * m.nn), vInt = new Float64Array(3 * m.nn);
    let pp = 0, pr = 0;
    for (const c of m.celdas) {
      const w = (RHO.EPS * c.eps + RHO.OSB * c.osb + RHO.ACERO * c.acero + RHO.REVOCO * c.revoco) * 1e-9 * g0 * c.hx * c.hy;
      if (c.revoco) pr += w; else pp += w; for (const n of c.n) peso[3 * n + 1] -= w / 4;
    }
    const kgm = { propio: pp * 1000 / g0, exterior: pr * 1000 / g0 + o.revExt * Ht / 1000, interior: o.revInt * Ht / 1000, extra: o.extra };
    const tubo = o.tubo ? propiedadesTubo(o.tubo) : { EIh: 0, EIv: 0, kg: 0 };
    enCara(m, peso, cara, Ht, -o.revExt * Ht / 1000 * g0 / 1000, 1);
    enCara(m, peso, caraInt, Ht, -kgm.interior * g0 / 1000, 1);
    enTapa(m, peso, Ht, ancho, kgm.extra * g0 / 1000);
    const q = o.viento * 1e-6 * Ht;   // N/mm de caj\xF3n
    enCara(m, vExt, cara, Ht, -q, 0);
    enCara(m, vInt, caraInt, Ht, -q, 0);     // la presi\xF3n de la c\xE1mara empuja la pared interior hacia la vivienda
    // Ventana: su marco se fija al perfil T interior (base de la pared interior) y le pasa la banda superior de su viento.
    const cerca = x => { let v = 0; for (let i = 0; i < m.nn; i++) if (Math.hypot(m.X[i] - x, m.Y[i]) < Math.hypot(m.X[v] - x, m.Y[v])) v = i; return v; };
    const nv = cerca(12), nx = cerca(o.P - 12);
    const vVen = new Float64Array(3 * m.nn), c = o.altoVentana > 0 ? Math.min(o.altoVentana, o.luz) / 2 : o.luz / 2;
    const linea = o.altoVentana > 0 ? o.viento * 1e-6 * c : 0;   // N/mm en el centro
    vVen[3 * nv] = -linea;
    const vigas = [[nv, o.EImarco], [nx, tubo.EIh]].filter(v => v[1] > 0).map(([n, EI]) => ({ gdl: 3 * n, EI: EI * 1e9 }));   // kN\xB7m\xB2 \u2192 N\xB7mm\xB2
    peso[3 * nx + 1] -= tubo.kg * g0 / 1000;
    const vigasV = tubo.EIv > 0 ? [{ gdl: 3 * nx + 1, EI: tubo.EIv * 1e9 }] : [];
    if (o.espuma) {   // por nodo de la tapa: normal E/e y cortante E/(2,6\xB7e), por el ancho que le toca
      const Kn = o.espuma.E / o.espuma.e, anchos = new Map();
      for (const c of m.celdas) if (Math.abs(m.Y[c.n[3]] - Ht) < 1e-6) for (const n of [c.n[2], c.n[3]]) anchos.set(n, (anchos.get(n) || 0) + c.hx / 2);
      for (const [n, a] of anchos) for (const d of [0, 1, 2]) vigas.push({ gdl: 3 * n + d, K: a * (d === 1 ? Kn : Kn / 2.6) });
    }
    const tr = trapecio(c, o.luz), N = o.cartelas ? o.cartelas.N : 0, NMAX = o.nmax || (o.cartelas && o.cartelas.nmax) || 15, unidad = (v, d) => { const F = new Float64Array(3 * m.nn); F[3 * v + d] = 1; return F; };
    // Viento: cargas exterior, interior, ventana y fuerza unidad en cada perfil T
    const pe = (o.parteExt ?? 50) / 100, cv = [vExt, vInt, vVen, unidad(nv, 0), unidad(nx, 0)];
    const viento = (n, vg, tag) => {
      m.Epla = Epla;
      const sol = armonicos(memo, 'v' + tag, m, o.luz, o.Eeps, cv, vg, n ? NMAX : 5), donde = n ? o.cartelas.donde : '';
      const nudos = !n ? [] : donde === 'interior' ? [nv] : donde === 'exterior' ? [nx] : [nv, nx];
      const ap = { nudos, desde: donde === 'exterior' ? 4 : 3, zs: n ? posiciones(o.luz, n) : [], d: 0, k: n && o.cartelas.k, ancho: n && o.cartelas.ancho };
      return [[1, 0], [0, 1], [pe, 1 - pe]].map(([a, b]) => {
        const { amp, apoyos } = conApoyos(m, o.luz, sol, [[0, uniforme, a], [1, uniforme, b], [2, tr, 1]], ap), x = peorSeccion(m, o.luz, amp, 0, -1);
        let borde = 0; for (let t = 1; t <= ESTACIONES; t++) borde = Math.max(borde, -amp.reduce((s, q, h) => s + q[3 * nv] * Math.sin((2 * h + 1) * Math.PI * t / (2 * ESTACIONES)), 0));
        return { ...x, amp, borde, R: apoyos.map(p => p.R), apoyos };
      });
    };
    const [ex, inn, mix] = viento(N, vigas, N ? 'c' : 's');
    // Peso: cintas con el m\xF3dulo inicial y con el de larga duraci\xF3n
    const ci = o.cintas && o.cintas.zs.length ? o.cintas : null, nc = ci ? { interior: [nv], exterior: [nx], ambas: [nv, nx] }[ci.donde] : [];
    const caida = (E, tag, con) => {
      m.Epla = tag === 'l' && o.placa ? Epla / (1 + (o.placa.fluencia || 0)) : Epla;
      const sol = armonicos(memo, 'p' + tag, m, o.luz, E, [peso, unidad(nv, 1), unidad(nx, 1)], vigasV, ci ? NMAX : 5);
      const { amp, apoyos } = conApoyos(m, o.luz, con ? sol : sol.slice(0, 3), [[0, uniforme, 1]], { nudos: con ? nc : [], desde: con && ci.donde === 'exterior' ? 2 : 1, zs: con ? ci.zs : [], d: 1, k: ci && ci.k, ancho: ci && ci.ancho, soloHacia: -1 });
      return { ...peorSeccion(m, o.luz, amp, 1, -1), amp, apoyos };
    };
    const Elarga = o.Eeps / (1 + o.fluencia), ini = caida(o.Eeps, 'i', !!ci), fin1 = o.fluencia > 0 ? caida(Elarga, 'l', !!ci) : ini, sin1 = ci ? caida(Elarga, o.fluencia > 0 ? 'l' : 'i', false) : fin1;
    const ab = { inicial: ini, final: fin1, sinCintas: sin1, u: fin1.u, cintas: fin1.apoyos.map((p, i) => ({ z: p.z, cara: p.nudo === nv ? 'interior' : 'exterior', R: Math.max(p.R, ini.apoyos[i].R) })) };
    const rige = o.reparto === 'peor' ? (ex.valor >= inn.valor ? 'exterior' : 'interior') : o.reparto, fin = { exterior: ex, interior: inn, repartido: mix }[rige];
    const traccionMax = (casos, ...capa) => { let t = 0; for (let i = 1; i <= ESTACIONES; i++) { const z = o.luz * i / (2 * ESTACIONES), g1 = enSeccion(m, o.luz, ini.amp, z); for (const c of casos) t = Math.max(t, traccionRevoco(m, [g1, enSeccion(m, o.luz, c.amp, z)], ...capa)); } return t; };
    const usados = o.reparto === 'peor' || o.reparto === 'repartido' ? [ex, inn] : [fin];   // cartelas y revoco: siempre con los extremos
    return { geo, malla: m, kgm, total: kgm.propio + kgm.exterior + kgm.interior + kgm.extra + tubo.kg, abajo: ab,
      dentro: { linea, bordeInterior: fin.borde, reaccion: Math.max(0, ...usados.flatMap(c => c.R).map(Math.abs)), exterior: ex, interior: inn, repartido: mix, rige, final: fin, u: fin.u },
      revoco: { traccion: geo.eRev ? traccionMax(usados) : 0 }, placa: { traccion: geo.ePla ? traccionMax(usados, 'placa', Epla) : 0 },
      ...(o.campo ? { campo: superficie(m, o.luz, { viento: fin.amp, peso: fin1.amp, pesoSin: sin1.amp, ...(N ? { vientoSin: viento(0, vigas.filter(v => v.EI), 's')[rige === 'exterior' ? 0 : rige === 'interior' ? 1 : 2].amp } : {}) }) } : {}) };
  }

  // Presi\xF3n din\xE1mica del CTE DB-SE-AE, Anejo D (mismos par\xE1metros que la herramienta de viento de la web).
  const CTE = { I: [.156, .003, 1], II: [.17, .01, 1], III: [.19, .05, 2], IV: [.22, .3, 5], V: [.24, 1, 10] }, VB = { A: 26, B: 27, C: 29 };
  function presionViento(zona, entorno, altura, cp) {
    const [k, L, Z] = CTE[entorno], F = k * Math.log(Math.max(altura, Z) / L), ce = F * (F + 7 * k), qb = 0.5 * 1.25 * VB[zona] ** 2;
    return { qb, ce, presion: qb * ce * cp };
  }
  g.FlechaCajon = { propiedadesTubo, holguraTubo, algebra: { perfil, sumar, factorizar, sustituir, rejilla }, calcular, trapecio, presionViento, posiciones, posicionesCintas, FORMATOS };
})(typeof globalThis !== 'undefined' ? globalThis : window);
// Cartela en U de chapa plegada, colgada del forjado con dos anclajes (N, mm, MPa). Requiere solver.js.
// Media pieza por simetr\xEDa, hexaedros con modos incompatibles (una capa por chapa) y contacto unilateral con el forjado.
// x: a lo largo del caj\xF3n; y: fondo (alma en y = 0); z: hacia abajo desde el forjado.
(function (g) {
  const E = 210000, NU = .3, { perfil, sumar, factorizar, sustituir, rejilla } = g.FlechaCajon.algebra;
  const lam = E * NU / ((1 + NU) * (1 - 2 * NU)), mu = E / (2 * (1 + NU));
  const SG = [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]];
  // Matriz de deformaciones 6\xD733: 24 grados nodales y 9 internos (1 \u2212 \u03BE\xB2)
  function matB(h, p) {
    const B = Array.from({ length: 6 }, () => new Float64Array(33));
    const pon = (c, d) => { B[0][c] = d[0]; B[1][c + 1] = d[1]; B[2][c + 2] = d[2]; B[3][c] = d[1]; B[3][c + 1] = d[0]; B[4][c + 1] = d[2]; B[4][c + 2] = d[1]; B[5][c] = d[2]; B[5][c + 2] = d[0]; };
    SG.forEach((s, i) => { const f = s.map((v, a) => 1 + v * p[a]); pon(3 * i, [s[0] * f[1] * f[2] / 4 / h[0], f[0] * s[1] * f[2] / 4 / h[1], f[0] * f[1] * s[2] / 4 / h[2]]); });
    for (let a = 0; a < 3; a++) { const d = [0, 0, 0]; d[a] = -4 * p[a] / h[a]; pon(24 + 3 * a, d); }
    return B;
  }
  function elemento(h) {
    const K = Array.from({ length: 33 }, () => new Float64Array(33)), q = 1 / Math.sqrt(3), w = h[0] * h[1] * h[2] / 8;
    for (const s of SG) {
      const B = matB(h, s.map(v => v * q));
      for (let i = 0; i < 33; i++) { const t = lam * (B[0][i] + B[1][i] + B[2][i]); for (let j = 0; j < 33; j++) { let v = t * (B[0][j] + B[1][j] + B[2][j]); for (let m = 0; m < 3; m++) v += 2 * mu * B[m][i] * B[m][j] + mu * B[m + 3][i] * B[m + 3][j]; K[i][j] += v * w; } }
    }
    for (let p = 32; p >= 24; p--) for (let i = 0; i < p; i++) { const f = K[i][p] / K[p][p]; K[i].f = K[i].f || []; for (let j = 0; j < p; j++) K[i][j] -= f * K[p][j]; }
    return K;   // las filas 24-32 permiten recuperar los modos internos
  }

  // Anclaje M8: arandela de 16 mm y taladro de 9 mm. El pliegue ocupa el espesor m\xE1s un radio interior igual al espesor.
  const ARANDELA = 16, fondoMinimo = t => 2 * t + ARANDELA;

  /** Opciones solo para validar: empotrada (placa fija entera), ranuras, esquinas (carga junto a las alas).
   *  b ancho, d fondo, sep separaci\xF3n entre anclajes, t espesor, h altura desde el forjado hasta el perfil T.
   *  Devuelve, por newton aplicado en el extremo inferior: k (N/mm), tension (MPa/N) y anclaje (N/N por anclaje). */
  function calcular({ b, d, t, h, sep = b / 2, paso = 8, empotrada = false, ranuras = true, esquinas = false }) {
    if (b < 70 || t < 1.5 || t > 8) throw new Error('Cartela: ancho m\xEDnimo 70 mm y espesor entre 1,5 y 8 mm.');
    if (d < fondoMinimo(t)) throw new Error(\`Con \${d.toLocaleString('es-ES')} mm de fondo no cabe la arandela del M8 (16 mm) junto al pliegue: hacen falta \${fondoMinimo(t)} mm con chapa de \${t.toLocaleString('es-ES')} mm.\`);
    const bx = sep / 2, by = (t + d) / 2, ar = ARANDELA / 2, ran = 4;       // anclaje centrado en el fondo libre, media arandela y media ranura
    const xs = rejilla([0, ran, bx - ar, bx + ar, b / 2 - t, b / 2], paso), ys = rejilla([0, t, by - ar, by - ran, by + ran, by + ar, d], paso);
    const rz = [[.12, .35], [.58, .81]].map(v => v.map(q => q * h)), zs = rejilla([0, t, ...rz.flat(), h - 10, h], 2 * paso);
    const nx = xs.length, ny = ys.length, id = new Int32Array(nx * ny * zs.length).fill(-1), el = [], cen = (a, i) => (a[i] + a[i + 1]) / 2;
    for (let k = 0; k < zs.length - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
      const x = cen(xs, i), y = cen(ys, j), z = cen(zs, k), placa = z < t, alma = y < t, ala = x > b / 2 - t;
      if (!placa && !alma && !ala) continue;
      const enRan = ranuras && !placa && rz.some(v => z > v[0] && z < v[1]);
      if (enRan && ((alma && x < ran) || (ala && !alma && Math.abs(y - by) < ran))) continue;
      // Bajo la placa van las pesta\xF1as de las alas (40 % del ancho cada una): dos chapas sueltas = rigidez doble
      const doble = placa && x > b * .1 && x < b / 2 - t && y > t;
      const n = [[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0], [0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]].map(v => ((k + v[2]) * ny + j + v[1]) * nx + i + v[0]);
      n.forEach(q => { id[q] = 0; });
      el.push({ n, h: [xs[i + 1] - xs[i], ys[j + 1] - ys[j], zs[k + 1] - zs[k]], c: doble ? 2 : 1, eje: placa ? 2 : alma ? 1 : 0, arandela: placa && Math.abs(x - bx) < ar && Math.abs(y - by) < ar });
    }
    // Numeraci\xF3n de abajo arriba: al cambiar el contacto solo se rehace el final de la factorizaci\xF3n
    const X = []; for (let k = zs.length - 1; k >= 0; k--) for (let q = k * nx * ny; q < (k + 1) * nx * ny; q++) if (id[q] === 0) { id[q] = X.length; X.push([xs[q % nx], ys[Math.floor(q / nx) % ny], zs[Math.floor(q / nx / ny)]]); }
    for (const e of el) e.n = e.n.map(q => id[q]);
    const N = 3 * X.length, cache = new Map(), Ke = v => { const q = v.map(a => a.toFixed(4)).join(); let K = cache.get(q); if (!K) cache.set(q, K = elemento(v)); return K; };
    const PEN = 1e9, base = perfil(N, el.map(e => e.n.flatMap(n => [3 * n, 3 * n + 1, 3 * n + 2])));
    for (const e of el) { const K = Ke(e.h), gd = e.n.flatMap(n => [3 * n, 3 * n + 1, 3 * n + 2]); for (let p = 0; p < 24; p++) for (let q = 0; q < 24; q++) sumar(base, gd[p], gd[q], e.c * K[p][q]); }
    const techo = [];
    X.forEach((p, n) => {
      if (p[0] < 1e-6) sumar(base, 3 * n, 3 * n, PEN);
      const fijo = empotrada ? p[2] <= t + 1e-6 : p[2] <= t + 1e-6 && Math.abs(p[0] - bx) <= ar + 1e-6 && Math.abs(p[1] - by) <= ar + 1e-6;
      if (fijo) for (let a = 0; a < 3; a++) sumar(base, 3 * n + a, 3 * n + a, PEN);
      else if (p[2] < 1e-6) techo.push(n);
    });
    const arriba = 3 * X.findIndex(p => p[2] < t + 1e-6), previo = { ...base, A: Float64Array.from(base.A) };
    factorizar(previo);
    // Carga unitaria repartida en los 10 mm inferiores del alma
    const F0 = new Float64Array(N); let tot = 0;
    for (const e of el) if (e.eje === 1 && X[e.n[0]][2] >= h - 10 - 1e-6 && (!esquinas || X[e.n[1]][0] > b / 2 - 1e-6)) { const a = e.h[0] * e.h[2]; tot += a; for (const n of e.n) F0[3 * n + 1] += a / 8; }
    const uno = signo => {
      const F = F0.map(v => signo * v * .5 / tot); let act = new Set(), u;
      for (let it = 0; it < 15; it++) {
        const K = { ...base, A: Float64Array.from(previo.A) }; K.A.set(base.A.subarray(base.pos[arriba]), base.pos[arriba]); for (const n of act) sumar(K, 3 * n + 2, 3 * n + 2, PEN);
        factorizar(K, arriba); u = sustituir(K, F);
        const sig = new Set(techo.filter(n => u[3 * n + 2] < 0));   // hacia arriba choca con el forjado; si tira, se suelta
        if (sig.size === act.size && [...sig].every(n => act.has(n))) break; act = sig;
      }
      const flecha = 2 * u.reduce((s, v, i) => s + v * F[i], 0);
      // Tensi\xF3n de comparaci\xF3n: media de cada componente en un radio de 8 mm. El pico puntual junto a la arandela
      // es una singularidad del modelo (crece sin l\xEDmite al afinar la malla) y no sirve para comprobar la chapa.
      const pts = [];
      for (const e of el) if (!e.arandela) {
        const K = Ke(e.h), q = new Float64Array(33); e.n.forEach((n, i) => { for (let a = 0; a < 3; a++) q[3 * i + a] = u[3 * n + a]; });
        for (let p = 24; p < 33; p++) { let s = 0; for (let j = 0; j < p; j++) s += K[p][j] * q[j]; q[p] = -s / K[p][p]; }
        const c = X[e.n[0]].map((v, a) => v + e.h[a] / 2), area = e.h[0] * e.h[1] * e.h[2] / e.h[e.eje];
        for (const cara of [-1, 1]) {
          const pt = [0, 0, 0]; pt[e.eje] = cara; const ep = matB(e.h, pt).map(f => f.reduce((s, v, i) => s + v * q[i], 0)), tr = lam * (ep[0] + ep[1] + ep[2]);
          pts.push({ c, area, eje: e.eje, cara, s: ep.map((v, i) => i < 3 ? tr + 2 * mu * v : mu * v) });
        }
      }
      let sigma = 0, donde = null;
      for (const p of pts) {
        const m = [0, 0, 0, 0, 0, 0]; let A = 0;
        for (const o of pts) if (o.eje === p.eje && o.cara === p.cara && Math.hypot(o.c[0] - p.c[0], o.c[1] - p.c[1], o.c[2] - p.c[2]) <= 8) { A += o.area; for (let i = 0; i < 6; i++) m[i] += o.s[i] * o.area; }
        const [sx, sy, sz, a, b2, c] = m.map(v => v / A), vm = Math.sqrt(.5 * ((sx - sy) ** 2 + (sy - sz) ** 2 + (sz - sx) ** 2) + 3 * (a * a + b2 * b2 + c * c));
        if (vm > sigma) { sigma = vm; donde = p.c.map(v => Math.round(v)); }
      }
      return { k: 1 / flecha, tension: sigma, donde, anclaje: [...act].reduce((s, n) => s - PEN * u[3 * n + 2], 0) };
    };
    // El empuje puede apretar el alma contra el forjado o despegarla: se toma lo peor de cada sentido
    const r = [uno(1), uno(-1)], peor = r[0].tension > r[1].tension ? r[0] : r[1];
    return { k: Math.min(r[0].k, r[1].k), tension: peor.tension, donde: peor.donde, anclaje: Math.max(r[0].anclaje, r[1].anclaje), sentidos: r };
  }
  /** Resistencia de c\xE1lculo a tracci\xF3n de cada M8 de la pareja (kN), hormig\xF3n fisurado C20/25, EN 1992-4.
   *  hef empotramiento, c distancia al canto del forjado, s separaci\xF3n (mm); Nrkp extracci\xF3n caracter\xEDstica de la ETA (kN).
   *  Cono de hormig\xF3n con kcr = 7,7 y reparto igual entre los dos anclajes. No aplica reducci\xF3n por armado denso. */
  function anclaje({ hef, c, s, Nrkp }) {
    const ccr = 1.5 * hef, cc = Math.min(c, ccr), n0 = 7.7 * Math.sqrt(20) * hef ** 1.5 / 1000;
    const cono = n0 * (cc + ccr) / (2 * ccr) * (2 * ccr + Math.min(s, 2 * ccr)) / (2 * ccr) * (.7 + .3 * cc / ccr) / 2;
    return { extraccion: Nrkp / 1.5, cono: cono / 1.5, Nrd: Math.min(Nrkp, cono) / 1.5 };
  }
  g.CartelaForjado = { calcular, fondoMinimo, anclaje };
})(typeof globalThis !== 'undefined' ? globalThis : window);
`;var rM={cp:.8,parteExt:50,limite:500,limiteViento:200,cartela_ud:null,revocoE:5e3,revocoResistencia:.4,placa:{E:{estandar:1e3,acustica:1500},resistencia:{estandar:.5,acustica:.75},fluencia:3},marcos:{alu60:{nombre:"Aluminio, serie de 60 mm",EI:9},alu70:{nombre:"Aluminio, serie de 70 mm",EI:12},alu85:{nombre:"Aluminio, serie de 85 mm",EI:18},pvc:{nombre:"PVC con refuerzo de acero",EI:5},nd:{nombre:"No lo s\xE9 (no se cuenta)",EI:0}}},Bc=(n,e)=>e.placa.resistencia[n.tipo]??e.placa.resistencia.estandar,cd=n=>({...rM,...n.flecha||{}}),_i={revoco:[0,40],inercia:[1,500],cartelasMax:6},ls={aluminio:{nombre:"Aluminio",E:70},acero:{nombre:"Acero (refuerzo del PVC)",E:210},madera:{nombre:"Madera",E:11}},Wa=n=>n.inercia>=_i.inercia[0]&&n.inercia<=_i.inercia[1];function ja(n,e){return n.marco==="propio"?Wa(n)?(ls[n.inerciaMat]||ls.madera).E*n.inercia/100:0:(e[n.marco]||e.nd).EI}var vt={ancho:110,espesor:4,tapa:5,saliente:20,sep:70,k:350,anclaje:7.5,empuje:950,altoMax:300,fondoMin:30,m10:{hef:100,c:100,Nrkp:15.6},ref:{d:40,h:250,k:1652.04,tension:.11106,anclaje:5.3599},espuma:{E:.1,e:20}},zi={material:"poliamida con 30 % de fibra de vidrio",alto:80,ancho:98,respaldo:12,base:14,regula:30,coliso:[10.75,49.25],anchoColiso:8.5,ejeM8:45,sepAlma:72,sepMarco:25,nervios:[[-2.5,2.5],[22,26],[-26,-22],[46,49],[-49,-46]]},qa={paso:800,donde:"ambas",k:500,ancho:30},zc=n=>(n.cintas||[]).length*(n.carasCinta||1),kc=110;function cs(n){return n.premarco?"no se calcula sobre premarco met\xE1lico":n.material!=="eps_g"?"solo se calcula con EPS grafitado de 32 kg/m\xB3":n.alto>=300&&n.alto<=4e3?n.revoco>=_i.revoco[0]&&n.revoco<=_i.revoco[1]?"":`revoco: entre ${_i.revoco[0]} y ${_i.revoco[1]} mm`:"indica el alto del hueco"}function Hm(n,e,t){let i=cd(t),s=Zn(n,t.placasYeso||{}),r=n.lamina?(t.laminaAcustica||{}).densidad||1600:0,a={sup:n.recSup||0,int:n.recInt||0,ext:n.recExt||0};return{ancho:n.ancho,viento:{zona:e.zona,entorno:e.entorno,altura:e.altura,cp:i.cp},limite:i.limite,limiteViento:i.limiteViento,resistencia:i.revocoResistencia,...s?{resistenciaPlaca:Bc(s,i)}:{},cartelas:n.cartelas==="auto"?"auto":Number(n.cartelas)||0,cartela:vt,cintas:{...qa,...i.cintas||{}},maxCartelas:_i.cartelasMax,modelo:{P:n.P,L:n.L,H:n.H,grande:!!n.grande,luz:n.ancho+n.apoyoIzq+n.apoyoDer-n.testero,Eeps:8.4,fluencia:7,revExt:0,revInt:(s?s.masa:0)+r*(n.lamina||0)/1e3,...s?{placa:{e:s.espesorTotal,E:i.placa.E[s.tipo]??i.placa.E.estandar,fluencia:i.placa.fluencia}}:{},...n.lamina?{lamina:n.lamina}:{},...a.sup||a.int||a.ext?{rec:a}:{},extra:0,h:4,reparto:"repartido",parteExt:i.parteExt,altoVentana:n.alto,EImarco:ja(n,i.marcos),revoco:n.revoco>0?{e:n.revoco,E:i.revocoE}:null}}}function Wm(n,e,t){let i=n.ancho/n.limite,s=n.ancho/n.limiteViento,r=n.cartela,a=n.modelo.L-r.tapa,o=n.modelo.rec||{},l=n.modelo.H+(o.sup||0)+r.saliente,c=e.presionViento(n.viento.zona,n.viento.entorno,n.viento.altura,n.viento.cp).presion,h=a>=Math.max(r.fondoMin,t.fondoMinimo(r.espesor)),p=h?Math.min(n.maxCartelas,Math.floor(n.ancho*.8/r.ancho)):0,f=null,g=null,_=new Map,v=n.cintas.paso>0?e.posicionesCintas(n.modelo.luz,n.cintas.paso):[],x=(y,M)=>{if(y&&!f){let j=t.calcular({b:r.ancho,d:a,t:r.espesor,h:l,sep:r.sep}),U=r.ref;f={k:r.k*j.k/U.k,anclaje:r.anclaje*j.anclaje/U.anclaje,empuje:r.empuje*Math.min(1,r.altoMax/l)},g=t.anclaje({...r.m10,s:r.sep})}let L=e.calcular({...n.modelo,viento:c,memo:_,campo:M,nmax:11,cintas:{...n.cintas,zs:v},espuma:y?r.espuma:null,cartelas:y?{N:y,donde:"interior",ancho:r.ancho,k:f.k,nmax:11}:null}),N=1.5*L.dentro.reaccion,H=y?N*f.anclaje/1e3:0,V={N:y,lim:i,limViento:s,presion:c,dentro:L.dentro.final.valor,exterior:L.dentro.exterior.valor,interior:L.dentro.interior.valor,abajo:L.abajo.final.valor,inicial:L.abajo.inicial.valor,abajoSin:L.abajo.sinCintas.valor,cintas:v,carasCinta:n.cintas.donde==="ambas"?2:1,tiroCinta:Math.max(0,...L.abajo.cintas.map(j=>j.R)),luz:n.modelo.luz,zCartelas:e.posiciones(n.modelo.luz,y),revoco:L.revoco.traccion,placa:L.placa.traccion,empuje:y?N:0,empujeMax:y?f.empuje:0,traccion:H,Nrd:y?g.Nrd:0,fondo:a,alto:l};return V.motivos=[],V.dentro>s&&V.motivos.push("viento"),V.abajo>i&&V.motivos.push("peso"),y&&(N>V.empujeMax||H>g.Nrd)&&V.motivos.push("cartela"),n.modelo.revoco&&V.revoco>n.resistencia&&V.motivos.push("revoco"),n.modelo.placa&&V.placa>n.resistenciaPlaca&&V.motivos.push("placa"),{x:V,r:L}},m;if(n.cartelas==="auto"){let y=n.modelo.rec?Math.min(p,Wm({...n,modelo:{...n.modelo,rec:void 0}},e,t).resumen.N):0;for(let M=y;M<=p;M++){let L=x(M);if(m&&!m.x.motivos.includes("cartela")&&m.x.dentro-L.x.dentro<.02*L.x.dentro||(m=L,!L.x.motivos.some(N=>N!=="peso")))break}}else m=x(Math.min(n.cartelas,p)),n.cartelas>p&&m.x.motivos.push("caben");!h&&m.x.motivos.length&&m.x.motivos.push("pared"),m.x.cumple=!m.x.motivos.length;let b=x(m.x.N,!0).r.campo,A=m.r.malla,E=m.r.geo,w=A.celdas.filter(y=>y.eps+y.osb+y.acero+y.revoco+y.placa>.4),C={X:Array.from(A.X),Y:Array.from(A.Y),u:Array.from(m.r.dentro.u),uPeso:Array.from(m.r.abajo.u),campo:b,P:E.P+E.re,H:E.H+E.rs,x0:E.ri+E.ePla,e:E.eRev,celdas:w.map(y=>({n:Array.from(y.n),c:y.revoco?3:y.acero>.2?2:y.osb>.5?1:0}))};return{resumen:m.x,dibujo:C}}var ld=null,Gm=Promise.resolve();function jm(n){let e=()=>new Promise((i,s)=>{ld||(ld=URL.createObjectURL(new Blob([`${Vm}
const resolver=${Wm.toString()};
onmessage=e=>{try{postMessage({r:resolver(e.data,FlechaCajon,CartelaForjado)})}catch(er){postMessage({mensaje:er.message})}};`],{type:"text/javascript"})));let r=new Worker(ld);r.onmessage=a=>{r.terminate(),a.data.r?i(a.data.r):s(new Error(a.data.mensaje))},r.onerror=a=>{r.terminate(),s(new Error(a.message||"error en el c\xE1lculo"))},r.postMessage(n)}),t=Gm.then(e,e);return Gm=t.catch(()=>{}),t}function qm(n,e){let t={viento:"la flecha por viento supera el l\xEDmite",peso:"la flecha hacia abajo supera el l\xEDmite aun con las cintas fijadas",cartela:(n.dentro<=n.limViento?"la flecha por viento cumple, pero ":"")+[n.empuje>n.empujeMax&&`cada cartela recibir\xEDa ${Math.round(n.empuje)} N y se admiten ${Math.round(n.empujeMax)}`,n.traccion>n.Nrd&&`cada anclaje tirar\xEDa ${n.traccion.toFixed(1).replace(".",",")} kN y se admiten ${n.Nrd.toFixed(1).replace(".",",")}`].filter(Boolean).join("; ")+". Pon m\xE1s cartelas",revoco:"el revoco se fisurar\xEDa",placa:"la placa de yeso se fisurar\xEDa",caben:"no caben tantas cartelas",pared:`en la pared de ${e} mm la cartela no es viable (m\xEDnimo ${vt.fondoMin+vt.tapa} mm)`};return n.motivos.map(i=>t[i]).join("; ")}var hs=n=>n?`${n} cartela${n>1?"s":""}`:"sin cartelas";var Xa=(n,e,t,i)=>new Wn([[n,e],[t,e],[t,i],[n,i]].map(s=>new ye(...s)));function $c(n,e,t,i){let s=new Hn,r=i/2;return s.moveTo(n+r,e+r),s.lineTo(n+r,t-r),s.absarc(n,t-r,r,0,Math.PI,!1),s.lineTo(n-r,e+r),s.absarc(n,e+r,r,Math.PI,2*Math.PI,!1),s}function Vc({L:n,tapa:e,y1:t,alto:i,baja:s}){let r=vt.espesor,a=vt.ancho/2,o=t-i,l=o-s,c=n-r,h=(n+e-r)/2,p=zi,f=[],g=(V,j,U,Z)=>f.push({grupo:V,mat:j,info:U,geo:Z}),_=(V,j,U)=>{let Z=new ti(V,{depth:U-j,bevelEnabled:!1,curveSegments:10});return Z.rotateY(Math.PI/2),Z.translate(j,0,0),Z},v=(V,j,U)=>{let Z=new ti(V,{depth:U-j,bevelEnabled:!1,curveSegments:10});return Z.translate(0,0,j),Z},x=(V,j,U)=>{let Z=new ti(V,{depth:U-j,bevelEnabled:!1,curveSegments:16});return Z.rotateX(Math.PI/2),Z.translate(0,U,0),Z},m=(V,j,U,Z,Y,J="y",ue=20)=>{let K=new di(V,V,Y-j,ue);return J==="x"?(K.rotateZ(Math.PI/2),K.translate((j+Y)/2,U,Z)):J==="z"?(K.rotateX(Math.PI/2),K.translate(Z,U,(j+Y)/2)):K.translate(U,(j+Y)/2,Z),K},b=`Cartela \xB7 acero ${r} mm en U, con doble pliegue arriba`,A=Xa(-a,o,a,t);A.holes.push($c(0,o+.65*i,o+.88*i,8));for(let V of[-1,1])A.holes.push($c(V*p.sepAlma/2,o+p.coliso[0],o+p.coliso[1],p.anchoColiso));g("cartela","CARTELA",b,_(A,c,n));for(let V of[-1,1]){let j=Xa(e,o,c,t);j.holes.push($c(h,o+.65*i,o+.88*i,8),$c(h,o+.19*i,o+.42*i,8)),g("cartela","CARTELA",b,v(j,V>0?a-r:-a,V>0?a:r-a))}let E=Xa(e,r-a,c,a-r);for(let V of[-1,1]){let j=new Hn;j.absarc(h,V*vt.sep/2,6,0,2*Math.PI,!1),E.holes.push(j)}g("cartela","CARTELA",`${b} \xB7 contra el forjado`,x(E,t-2*r,t));for(let V of[-1,1]){let j=V*vt.sep/2,U=`Anclaje M10 al forjado, ${vt.m10.hef} mm de empotramiento`;g("anclaje","ACERO",U,m(5,t-2*r-14,h,j,t+vt.m10.hef)),g("anclaje","ACERO",U,m(8.5,t-2*r-10,h,j,t-2*r-2,"y",6)),g("anclaje","ACERO",U,m(10,t-2*r-2,h,j,t-2*r))}let w=`Pieza regulable de pl\xE1stico r\xEDgido (${p.material}) \xB7 sube y baja ${p.regula} mm`,C=e+2,y=p.ancho/2,M=l+p.alto,L=l+p.ejeM8,N=Xa(-y,l,y,M);for(let V of[-1,1]){let j=new Hn;j.absarc(V*p.sepAlma/2,L,p.anchoColiso/2,0,2*Math.PI,!1),N.holes.push(j)}g("pieza","PLASTICO",w,_(N,c-p.respaldo,c));let H=Xa(C,-y,c-p.respaldo,y);for(let V of[-1,1]){let j=new Hn;j.absarc(h,V*p.sepMarco/2,3.25,0,2*Math.PI,!1),H.holes.push(j)}g("pieza","PLASTICO",w,x(H,l,l+p.base));for(let[V,j]of p.nervios)g("pieza","PLASTICO",w,v(new Wn([[C,l+p.base],[c-p.respaldo,l+p.base],[c-p.respaldo,M],[C,l+p.base+6]].map(U=>new ye(...U))),V,j));for(let V of[-1,1]){let j=V*p.sepAlma/2,U="Tornillo M8 de regulaci\xF3n, por el coliso del alma",Z=V*p.sepMarco/2,Y="Tornillo de 5,5 mm a la carpinter\xEDa";g("m8","ACERO",U,m(4,c-p.respaldo-10,L,j,n+2,"x")),g("m8","ACERO",U,m(8.5,n,L,j,n+4,"x")),g("m8","ACERO",U,m(10,c-p.respaldo-1.6,L,j,c-p.respaldo,"x")),g("m8","ACERO",U,m(7.5,c-p.respaldo-8,L,j,c-p.respaldo-1.6,"x",6)),g("marco","ACERO",Y,m(2.75,l-25,h,Z,l+p.base+1)),g("marco","ACERO",Y,m(5.5,l+p.base,h,Z,l+p.base+3.5))}return{piezas:f,y0:o,yB:l,xe:h,yM:L}}var Pe={WebGLRenderer:Cc,Scene:aa,PerspectiveCamera:_n,HemisphereLight:Ta,DirectionalLight:Ra,Group:Ri,MeshStandardMaterial:Ma,MeshBasicMaterial:Ar,LineBasicMaterial:Tr,DoubleSide:jn,Raycaster:Ia,Vector2:ye,Vector3:X,Shape:Wn,Path:Hn,ExtrudeGeometry:ti,ShapeGeometry:Sa,Mesh:Tn,LineSegments:Cs,EdgesGeometry:Rs,BoxGeometry:es,BufferGeometry:vn,Line:ws,LineLoop:ca,Box3:Gn,MathUtils:Us,Plane:xn,Color:ft,CylinderGeometry:di,ConeGeometry:fa,BufferAttribute:Vn},hd={EPS:{color:15001578,roughness:.92,metalness:0},OSB:{color:13214247,roughness:.8,metalness:0},ACERO:{color:11121597,roughness:.35,metalness:.6},ACUSTICA:{color:6111287,roughness:.7,metalness:0},NEOPOR:{color:10988980,roughness:.95,metalness:0},PYL:{color:16777215,roughness:.95,metalness:0,transparent:!0,opacity:.55},MURO:{color:11902854,roughness:1,metalness:0,transparent:!0,opacity:.3,depthWrite:!1},FORJADO:{color:10133670,roughness:1,metalness:0,transparent:!0,opacity:.28,depthWrite:!1},MARCO:{color:5988712,roughness:.5,metalness:.2},VIDRIO:{color:10474479,roughness:.05,metalness:0,transparent:!0,opacity:.28,depthWrite:!1},LAMA:{color:14014941,roughness:.5,metalness:.25},LAMA_KO:{color:15037299,roughness:.5,metalness:.1},CARTELA:{color:14246443,roughness:.55,metalness:.1},ESPUMA:{color:15123292,roughness:1,metalness:0},REVOCO:{color:13879476,roughness:1,metalness:0},PLASTICO:{color:3108275,roughness:.6,metalness:0},CINTA:{color:1668818,roughness:.4,metalness:.4},TACO:{color:8226189,roughness:.95,metalness:0,transparent:!0,opacity:.22,depthWrite:!1},GUIA:{color:9080983,roughness:.4,metalness:.5},MADERA:{color:13209422,roughness:.8,metalness:0},TAPA:{color:5093036,roughness:.8,metalness:0,transparent:!0,opacity:.45,depthWrite:!1}},aM={EPS:"EPS",OSB:"Tablero OSB",ACERO:"Acero galvanizado 0,5 mm",ACUSTICA:"L\xE1mina ac\xFAstica de alta densidad",NEOPOR:"EPS grafitado (recrecido)",PYL:"Placa de yeso laminado (obra, solo c\xE1lculo)",PLASTICO:"Pl\xE1stico r\xEDgido",MURO:"Muro (referencia, solo 3D)",FORJADO:"Forjado (referencia, solo 3D)",MARCO:"Carpinter\xEDa",VIDRIO:"Vidrio",LAMA:"Persiana",LAMA_KO:"Persiana",GUIA:"Gu\xEDa",MADERA:"Tablero OSB",TAPA:"Tapa de registro"},Gc={e:15,canto:40};function Hc(n,e){let{cx:t,cy:i,r:s}=n.rollo,{P:r,L:a,H:o}=n,l=o+(n.rec&&n.rec.sup||0),c=Math.min(o-Gc.canto,i+s-2),h=Math.asin(Math.max(0,Math.min(1,(c-i)/s))),p=[[e,0],[a,0]];for(let f=0;f<=40;f++){let g=Math.PI+(h-Math.PI)*f/40;p.push([t+s*Math.cos(g),i+s*Math.sin(g)])}return{yb:c,pts:[...p,[r-1,c],...l>o?[[r-1,l],[e,l]]:[[r-1,o-1],[r-26,o-1],[r-26,o],[e,o]]]}}var oM=(n,e)=>Xm(n.map(([t,i])=>[-i,t]),-e).map(([t,i])=>[i,-t]);function Xm(n,e){let t=[];return n.forEach((i,s)=>{let r=n[(s+1)%n.length],a=i[0]>=e,o=r[0]>=e;a&&t.push(i),a!==o&&t.push([e,i[1]+(r[1]-i[1])*(e-i[0])/(r[0]-i[0])])}),t}var Br=class{constructor(e,t){this.el=e,this.tip=t,this.renderer=new Pe.WebGLRenderer({antialias:!0,preserveDrawingBuffer:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setClearColor(16251130),this.renderer.localClippingEnabled=!0,this.plano=new Pe.Plane(new Pe.Vector3(0,0,1),0),e.appendChild(this.renderer.domElement),this.etq=new Dc,this.etq.domElement.className="etiquetas3d",e.appendChild(this.etq.domElement),this.scene=new Pe.Scene,this.camera=new Pe.PerspectiveCamera(32,1,1,1e5),this.controls=new Lc(this.camera,this.etq.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.12,this.scene.add(new Pe.HemisphereLight(16777215,9080726,1.6));let i=new Pe.DirectionalLight(16777215,1.6);i.position.set(-1500,2500,1800),this.scene.add(i);let s=new Pe.DirectionalLight(16777215,.5);s.position.set(1500,800,-2e3),this.scene.add(s),this.grupo=new Pe.Group,this.scene.add(this.grupo),this.mats=Object.fromEntries(Object.entries(hd).map(([a,o])=>[a,new Pe.MeshStandardMaterial({...o,side:Pe.DoubleSide,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})])),this.matArista=new Pe.LineBasicMaterial({color:4079166,transparent:!0,opacity:.55}),this.matCorteBorde=new Pe.LineBasicMaterial({color:1118481}),this.matsCorte=Object.fromEntries(Object.entries(hd).map(([a,o])=>[a,new Pe.MeshBasicMaterial({color:new Pe.Color(o.color).multiplyScalar(a==="EPS"||a==="NEOPOR"?.86:.9),side:Pe.DoubleSide,transparent:!!o.transparent,opacity:o.opacity??1})])),this.matCota=new Pe.LineBasicMaterial({color:1668818}),this.ray=new Pe.Raycaster,this.ptr=new Pe.Vector2,this.etq.domElement.addEventListener("pointermove",a=>this.hover(a)),this.etq.domElement.addEventListener("pointerleave",()=>{this.tip&&(this.tip.style.display="none")}),new ResizeObserver(()=>this.redimensionar()).observe(e),this.redimensionar(),this.visible=!0,window.IntersectionObserver&&new IntersectionObserver(a=>{this.visible=a[a.length-1].isIntersecting}).observe(e);let r=a=>{this._raf=requestAnimationFrame(r),this.visible&&(this.animar(a),this.controls.update(),this.renderer.render(this.scene,this.camera),this.etq.render(this.scene,this.camera))};r(0)}redimensionar(){let e=this.el.clientWidth,t=this.el.clientHeight||400;this.renderer.setSize(e,t),this.etq.setSize(e,t),this.camera.aspect=e/t,this.camera.updateProjectionMatrix()}limpiar(){this.sim=null,this.grupo.traverse(e=>{e.geometry&&e.geometry.dispose(),e.element&&e.element.remove()}),this.grupo.clear()}extruir(e,t,i,s,r,a){let o=a?e:ln(e,.6),l=new Pe.Shape(o.map(([p,f])=>new Pe.Vector2(p,f))),c=new Pe.ExtrudeGeometry(l,{depth:i-t,bevelEnabled:!1,curveSegments:1});c.translate(0,0,t);let h=new Pe.Mesh(c,this.mats[s]);if(h.userData={info:r,mat:s,cajon:!0},this.grupo.add(h),!["MURO","FORJADO","PYL","TACO"].includes(s)){let p=new Pe.LineSegments(new Pe.EdgesGeometry(c,25),this.matArista);p.userData={arista:h},this.grupo.add(p)}return h}caraCorte(e,t,i,s,r=[],a){let o=(a?e:ln(e,.4)).map(([f,g])=>new Pe.Vector2(f,g)),l=new Pe.Shape(o),c=new Pe.ShapeGeometry(l);c.translate(0,0,t);let h=new Pe.Mesh(c,this.matsCorte[i]);h.userData={info:"Secci\xF3n \xB7 "+s,mat:i},this.grupo.add(h);let p=new Pe.BufferGeometry().setFromPoints(o.map(f=>new Pe.Vector3(f.x,f.y,t-.2)));this.grupo.add(new Pe.LineLoop(p,this.matCorteBorde));for(let f of r){let g=new Pe.BufferGeometry().setFromPoints(ln(f,.4).map(([_,v])=>new Pe.Vector3(_,v,t-.2)));this.grupo.add(new Pe.LineLoop(g,this.matCorteBorde))}}caja(e,t,i,s,r,a,o,l){let c=new Pe.BoxGeometry(s-e,r-t,a-i);c.translate((e+s)/2,(t+r)/2,(i+a)/2);let h=new Pe.Mesh(c,this.mats[o]);return h.userData={info:l,mat:o,cajon:o==="PYL"},this.grupo.add(h),h}etiqueta(e,t,i,s,r=""){let a=document.createElement("div");a.className="etq3d "+r,a.textContent=e;let o=new Nc(a);return o.position.set(t,i,s),this.grupo.add(o),o}cota(e,t,i,s=[0,0,0]){let r=new Pe.BufferGeometry().setFromPoints([new Pe.Vector3(...e),new Pe.Vector3(...t)]);this.grupo.add(new Pe.Line(r,this.matCota));for(let o of[e,t]){let l=new Pe.BufferGeometry().setFromPoints([new Pe.Vector3(o[0]-12,o[1],o[2]),new Pe.Vector3(o[0]+12,o[1],o[2])]);this.grupo.add(new Pe.Line(l,this.matCota))}let a=e.map((o,l)=>(o+t[l])/2+s[l]);this.etiqueta(i,...a,"cota")}construir(e,t,i){this.limpiar();let s=t.ancho+t.apoyoIzq+t.apoyoDer,r=t.testero,a=-s/2,o=s/2,l=!!i.corte,c=l?Math.min(o-r-1,Math.max(a+r+1,a+s*i.posCorte)):a-1;this.plano.constant=-c,this.zc=l?c:-1/0;let h=l?[this.plano]:[];for(let Y of[...Object.values(this.mats),this.matArista])Y.clippingPlanes=h,Y.needsUpdate=!0;this.mats.PYL.opacity=i.fijaciones?.2:hd.PYL.opacity,this.mats.NEOPOR.transparent=!!i.fijaciones,this.mats.NEOPOR.opacity=i.fijaciones?.3:1,this.mats.NEOPOR.depthWrite=!i.fijaciones;let p=i.fijaciones,f=Y=>a+r/2+Y,g=p?p.cartelas.map(Y=>[f(Y)-70,f(Y)+70]):[],_=p?Hc(e,p.tapa):null;for(let Y of e.piezas){let J=po.includes(Y.id),ue=J?a+r:a,K=J?o-r:o,ie=`${Y.nombre} \xB7 ${aM[Y.material]}`,ce=ln(Y.contorno,.6),Ie=ce.map(Re=>Re[0]),Ge=ce.map(Re=>Re[1]),ae=Math.min(...Ie),Ae=Math.max(...Ie),we=Math.min(...Ge),Ne=Math.max(...Ge),Me=Y.recrecido&&Y.recrecido!=="sup",Ve=g.length&&!Me&&ae<e.L-1,ct=g.length&&!Me&&Ae>e.L+15&&Ne>_.yb&&Y.material!=="ACERO",Fe=(Re,je,le,be)=>{this.extruir(Re,je,le,Y.material,ie,be).userData.sim=!0};if(!Ve&&!ct)Fe(Y.contorno,ue,K);else{let Re=Ve?Ae>e.L+15?Xm(ce,e.L):null:ce,je=ct&&!Ve&&we<_.yb-1?oM(ce,_.yb):Ve||ct?null:ce,le=Gc.e,be=[],de=ue;for(let[_e,pe]of g)be.push([Y.contorno,de,_e,!1],[je,_e,_e+le,!0],[Re,_e+le,pe-le,!0],[je,pe-le,pe,!0]),de=pe;be.push([Y.contorno,de,K,!1]);for(let[_e,pe,me,Be]of be)!_e||me<=pe||(Fe(_e,pe,me,Be),l&&c>=pe&&c<me&&this.caraCorte(_e,c,Y.material,Y.nombre,Be?[]:Y.islas,Be));continue}l&&this.caraCorte(Y.contorno,c,Y.material,Y.nombre,Y.islas)}let{lado:v,e:x}=on,m=e.P,b=`\xC1ngulo de refuerzo ${v} \xD7 ${v} \xB7 Acero galvanizado ${x} mm (arista vertical)`;this.caja(m,0,a,m+x,e.H,a+v,"ACERO",b),this.caja(m-v,0,a-x,m+x,e.H,a,"ACERO",b),this.caja(m,0,o-v,m+x,e.H,o,"ACERO",b),this.caja(m-v,0,o,m+x,e.H,o+x,"ACERO",b),this.extruir(e.testero,a,a+r,"OSB",`Testero izquierdo \xB7 OSB ${r} mm`),this.extruir(e.testero,o-r,o,"OSB",`Testero derecho \xB7 OSB ${r} mm`),this.apoyos(e,t,a,o,r,l?c:null,!!i.tapa);let A=e.envolvente||{x0:0,x1:e.P,y1:e.H},E=A.y1,w=i.placa,C=w?w.espesorTotal:0;if(w)for(let Y=0;Y<w.capas;Y++)this.caja(A.x0-(Y+1)*w.espesor,0,a,A.x0-Y*w.espesor,E,o,"PYL",`Placa de yeso ${Y+1}/${w.capas}: ${w.espesor} mm ${w.tipo==="acustica"?"ac\xFAstica alta densidad":"est\xE1ndar"} (obra, solo c\xE1lculo)`);this.tPyl=C-A.x0;let y=i.obra||{},M=!!i.muro,L=y.muro>0?y.muro:300,N=y.holgura>=0?y.holgura:20,H=y.canto>0?y.canto:250,V=E+N;if(M){let Y=i.ventana,J=Y&&Y.on?Y.alto:320,ue=220,K=-this.tPyl||0,ie=K+L,ce=`Muro ${L} mm`;this.caja(K,-J,a-ue,ie,0,a+t.apoyoIzq,"MURO",`Jamba izquierda \xB7 ${ce}`),this.caja(K,-J,o-t.apoyoDer,ie,0,o+ue,"MURO",`Jamba derecha \xB7 ${ce}`),this.caja(K,0,a-ue,ie,V,a,"MURO",`${ce} \xB7 lateral izquierdo`),this.caja(K,0,o,ie,V,o+ue,"MURO",`${ce} \xB7 lateral derecho`),this.caja(K-350,V,a-ue,ie,V+H,o+ue,"FORJADO",`Forjado \xB7 canto ${H} mm, a ${N} mm sobre el caj\xF3n`),Y&&Y.on&&this.caja(K,-J-150,a-ue,ie,-J,o+ue,"MURO",`Antepecho \xB7 ${ce}`)}p&&this.fijaciones(e,p,f,V,l?c:null,L-this.tPyl),this.infoVentana=i.ventana&&i.ventana.on?this.ventana(e,t,i.ventana,a,o,r):null;let j=A.x0-30,U=(M?V+H:E)+45;this.cota([j,U,a+t.apoyoIzq],[j,U,o-t.apoyoDer],`Hueco ${t.ancho}`),this.cota([j,U+70,a],[j,U+70,o],`Longitud ${s}`),t.apoyoIzq>0&&this.cota([j,U,a],[j,U,a+t.apoyoIzq],`Apoyo izq. ${t.apoyoIzq}`,[0,28,0]),t.apoyoDer>0&&this.cota([j,U,o-t.apoyoDer],[j,U,o],`Apoyo der. ${t.apoyoDer}`,[0,28,0]);let Z=l?(c+o)/2:0;this.etiqueta("INTERIOR",A.x0-40,E/2,Z,"lado int"),this.etiqueta("EXTERIOR",A.x1+40,E/2,Z,"lado ext"),l&&this.etiqueta(`Secci\xF3n \xB7 \xD8 c\xE1mara ${e.rollo.D} mm`,e.rollo.cx,e.rollo.cy,c-1,"diam"),this.lt=s,this.sec=e,(!this._encuadrado||i.reencuadrar)&&(this.encuadrar(),this._encuadrado=!0)}fijaciones(e,t,i,s,r,a){let o=e.L,l=e.H+(e.rec&&e.rec.sup||0),c=t.tapa,h=s,p=(...x)=>{let m=this.caja(...x);return m.userData.fija=!0,m};for(let x of t.cartelas){let m=i(x),{piezas:b,y0:A}=Vc({L:o,tapa:c,y1:h,alto:l+20,baja:Math.max(0,s-l-20)});for(let C of b){C.geo.translate(0,0,m);let y=new Pe.Mesh(C.geo,this.mats[C.mat]);if(y.userData={info:C.info,mat:C.mat,fija:!0},this.grupo.add(y),r!==null&&C.grupo!=="anclaje"&&C.grupo!=="m8"&&C.grupo!=="marco"){C.geo.computeBoundingBox();let M=C.geo.boundingBox;r>M.min.z&&r<M.max.z&&this.caraCorte([[M.min.x,M.min.y],[M.max.x,M.min.y],[M.max.x,M.max.y],[M.min.x,M.max.y]],r,C.mat,C.info,[],!0)}}for(let C of[[c,A+80,m-51,o-t.espesor,h-2*t.espesor,m+51,"TACO","Taco en T de EPS grafitado \xB7 relleno"],[0,0,m-70,c,l,m+70,"TACO",`Taco en T de EPS grafitado \xB7 cabeza de ${c} mm`]])p(...C),r!==null&&r>C[2]&&r<C[5]&&this.caraCorte([[C[0],C[1]],[C[3],C[1]],[C[3],C[4]],[C[0],C[4]]],r,C[6],C[7],[],!0);let E="Escuadra de OSB 15 mm, atornillada a la cartela \xB7 su brazo va calzado contra el forjado",w=Hc(e,c).pts;for(let C of[m-70,m+55])this.extruir(w,C,C+Gc.e,"OSB",E,!0).userData.fija=!0,r!==null&&r>C&&r<C+Gc.e&&this.caraCorte(w,r,"OSB",E,[],!0)}let f="Cinta met\xE1lica de la T al forjado \xB7 sujeta el peso",g=e.P,_=a-g>=30,v=(x,m,b,A)=>{let E=new Pe.CylinderGeometry(6,6,4,6);A&&E.rotateZ(Math.PI/2),E.translate(x,m,b);let w=new Pe.Mesh(E,this.mats.ACERO);w.userData={info:"Fijaci\xF3n de la cinta al forjado",mat:"ACERO",fija:!0},this.grupo.add(w)};for(let x of t.cintas){let m=i(x),b=m-12,A=m+12;p(-1.5,-1.5,b,24,0,A,"CINTA",f),p(-1.5,0,b,0,s,A,"CINTA",f),p(-55,s-1.5,b,0,s,A,"CINTA",f),v(-32,s-3.5,m)}for(let x of t.cintasExt||[]){let m=i(x),b=m-12,A=m+12,E=Math.min(55,a-g);p(g-24,-1.5,b,g+1.5,0,A,"CINTA",f),p(g,0,b,g+1.5,s,A,"CINTA",f),_?(p(g,s-1.5,b,g+E,s,A,"CINTA",f),v(g+E-15,s-3.5,m)):(p(Math.min(g,a),s-1.5,b,Math.max(g,a)+1.5,s,A,"CINTA",f),p(a,s,b,a+1.5,s+70,A,"CINTA",f),v(a+3.5,s+45,m,!0))}}simular(e){if(this.sim){for(let C of this.sim.propios)this.grupo.remove(C),C.geometry.dispose();this.sim=null}for(let C of this.grupo.children){let y=C.userData.arista?C.userData.arista.userData:C.userData;y.oculto&&(C.visible=!0,C.userData.arista||(y.quitar=!0))}for(let C of this.grupo.children)C.userData.quitar&&(delete C.userData.quitar,delete C.userData.oculto);if(!e)return null;for(let C of this.grupo.children){let y=C.userData.arista?C.userData.arista.userData:C.userData;(y.sim||["PYL","MARCO","VIDRIO","LAMA","LAMA_KO","GUIA","TACO","TAPA"].includes(y.mat)||y.mat==="ACERO"&&!y.fija||e.sin&&y.fija&&/cinta/i.test(y.info)===(e.caso==="peso"))&&(C.visible=!1,C.userData.arista||(y.oculto=!0))}let t=e.campo,i=t.X.length,s=t.u[e.sin?e.caso+"Sin":e.caso],r=new Float32Array(3*i*(t.nz+1)),a=new Float32Array(r.length),o=[],l=-this.lt/2+e.testero/2,c=0;for(let C=0;C<i*(t.nz+1);C++)c=Math.max(c,Math.hypot(s[2*C],s[2*C+1]));for(let C=0;C<=t.nz;C++)for(let y=0;y<i;y++){let M=C*i+y,L=new Pe.Color().setRGB(...rd(c?Math.hypot(s[2*M],s[2*M+1])/c:0),"srgb");r.set([t.X[y],t.Y[y],l+t.luz*C/t.nz],3*M),a.set([L.r,L.g,L.b],3*M)}for(let C=0;C<t.nz;C++)for(let[y,M]of t.seg){let L=C*i+y,N=C*i+M;o.push(L,N,N+i,L,N+i,L+i)}let h=new Pe.BufferGeometry;h.setAttribute("position",new Pe.BufferAttribute(r.slice(),3)),h.setAttribute("color",new Pe.BufferAttribute(a,3)),h.setIndex(o),this.matSim||(this.matSim=new Pe.MeshStandardMaterial({vertexColors:!0,roughness:.75,metalness:0,side:Pe.DoubleSide,flatShading:!0}));let p=new Pe.Mesh(h,this.matSim);p.userData={info:"Caj\xF3n deformado",mat:"EPS"},p.frustumCulled=!1;let f=[],g=new Pe.CylinderGeometry(3.5,3.5,60,10),_=new Pe.ConeGeometry(10,24,14);g.translate(0,54,0),_.translate(0,12,0);let v=this.matFlecha||(this.matFlecha=new Pe.MeshStandardMaterial({color:4079166,roughness:.6})),x=this.sec.envolvente,m=x?x.x1:this.sec.P,b=x?x.y1:this.sec.H,A=Math.max(3,Math.round(t.luz/450));for(let C=0;C<A;C++)for(let y of e.caso==="viento"?[.25,.75]:[0])for(let M of[g,_]){let L=new Pe.Mesh(M.clone(),v);L.userData={info:e.caso==="viento"?"Viento":"Peso",mat:"EPS"};let N=l+t.luz*(C+.5)/A;e.caso==="viento"?(L.rotation.z=-Math.PI/2,L.position.set(m+45,b*y,N)):L.position.set(m/2,-115,N),L.userData.x=L.position.x,L.userData.y=L.position.y,f.push(L)}let E=[p,...f];for(let C of E)this.grupo.add(C);let w=[1,2,5,10,20,50,100,200,500].filter(C=>C*c<=60).pop()||1;return this.sim={propios:E,flechas:f,malla:p,base:r,u:s,escala:w,caso:e.caso,quieto:window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches,pintado:!1},{max:c,escala:w}}animar(e){let t=this.sim;if(!t||t.quieto&&t.pintado)return;let i=t.quieto?1:.5-.5*Math.cos((e||0)/1e3*(t.caso==="viento"?2.4:1.6)),s=t.malla.geometry.attributes.position,r=i*t.escala;for(let a=0;a<s.count;a++)s.array[3*a]=t.base[3*a]+r*t.u[2*a],s.array[3*a+1]=t.base[3*a+1]+r*t.u[2*a+1];s.needsUpdate=!0,t.pintado=!0;for(let a of t.flechas)t.caso==="viento"?a.position.x=a.userData.x+30*(1-i):a.position.y=a.userData.y+30*(1-i)}apoyos(e,t,i,s,r,a,o){let l=ht.e,c=`Apoyo lateral \xB7 tablero OSB ${l} mm \xB7 saliente de ${ht.saliente} mm para atornillar la tapa de registro, con dos pasos para la persiana`,h=i+t.apoyoIzq,p=s-t.apoyoDer;for(let[_,v,x]of[[h,1,t.apoyoIzq],[p,-1,t.apoyoDer]]){let m=Pn(e,x),b=new Pe.ExtrudeGeometry(new Pe.Shape(m.pts.map(([w,C])=>new Pe.Vector2(w,_+v*C))),{depth:l,bevelEnabled:!1});b.rotateX(Math.PI/2),b.translate(0,l,0);let A=new Pe.Mesh(b,this.mats.MADERA);A.userData={info:c,mat:"MADERA",cajon:!0},this.grupo.add(A);let E=new Pe.LineSegments(new Pe.EdgesGeometry(b,25),this.matArista);if(E.userData={arista:A},this.grupo.add(E),a!==null){let w=v*(a-_),[C,y]=w<0?[e.a,e.b]:[m.x0,m.x1];w>-x&&w<(m.cabe?ht.saliente:0)&&this.caraCorte([[C,0],[y,0],[y,l],[C,l]],a,"MADERA",c,[],!0)}}if(!o||!Pn(e,0).cabe)return;let[f,g]=In(t)==="int"?[e.a+ht.rebaje,e.b]:[e.a,e.b-ht.rebaje];this.caja(f,-10,h+1,g,0,p-1,"TAPA","Tapa de registro, atornillada a los apoyos de madera (referencia: no se suministra)")}ventana(e,t,i,s,r,a){let o=i.alto,l=s+t.apoyoIzq,c=r-t.apoyoDer,h=60,p=e.a,f=e.a-Math.min(70,e.a+(this.tPyl||0)),g=(f+p)/2,_=[[f,-h,l,p,0,c,"Carpinter\xEDa \xB7 travesa\xF1o superior"],[f,-o,l,p,-o+h,c,"Carpinter\xEDa \xB7 travesa\xF1o inferior"],[f,-o+h,l,p,-h,l+h,"Carpinter\xEDa \xB7 montante"],[f,-o+h,c-h,p,-h,c,"Carpinter\xEDa \xB7 montante"]],v=c-l>1300,x=(l+c)/2;v&&_.push([f,-o+h,x-40,p,-h,x+40,"Carpinter\xEDa \xB7 montante central"]);for(let[Re,je,le,be,de,_e,pe]of _)this.caja(Re,je,le,be,de,_e,"MARCO",`${pe} (referencia, solo 3D)`).userData.cajon=!0;let m=v?[[l+h,x-40],[x+40,c-h]]:[[l+h,c-h]];for(let[Re,je]of m)this.caja(g-12,-o+h,Re,g+12,-h,je,"VIDRIO","Acristalamiento (referencia, solo 3D)");let{D:b,lama:A}=Uc(i),E=A.espesor,w=Gd(e,In(t)),C=In(t)==="int";this.caja(w-11,-o,l,w+11,0,l+30,"GUIA","Gu\xEDa de persiana (referencia)"),this.caja(w-11,-o,c-30,w+11,0,c,"GUIA","Gu\xEDa de persiana (referencia)");let y=o*i.cierre,M=l+12,L=c-12;for(let Re=0;Re>-y+.5;Re-=A.alto){let je=Math.max(-y,Re-A.alto+1.5);this.caja(w-E/2,je,M,w+E/2,Re,L,"LAMA",`Persiana \xB7 lama ${A.nombre} (referencia)`)}let{cx:N,cy:H,r:V}=e.rollo,j=b/2,U=Vi(e)/2,Z=j<=U,Y=L-M,J=new Pe.CylinderGeometry(Math.min(j,V+15),Math.min(j,V+15),Y,48);J.rotateX(Math.PI/2),J.translate(N,H,(M+L)/2);let ue=new Pe.CylinderGeometry(i.eje/2||30,i.eje/2||30,r-s-2*a-10,32);ue.rotateX(Math.PI/2),ue.translate(N,H,(s+r)/2);let K=new Pe.Mesh(ue,this.mats.GUIA);K.userData={info:`Eje de la persiana \xD8 ${i.eje||60} mm (referencia)`,mat:"GUIA"},this.grupo.add(K);let ie=new Pe.Mesh(J,this.mats[Z?"LAMA":"LAMA_KO"]);ie.userData={info:`Persiana enrollada \xB7 \xD8 estimado ${Math.round(b)} mm${Z?"":` \xB7 NO CABE: m\xE1ximo \xD8 ${Math.round(2*U)} mm`}`,mat:"LAMA"},this.grupo.add(ie);let ce=Math.min(j,V),Ie=w-N,Ge=-H,ae=Math.hypot(Ie,Ge),Ae=Math.atan2(Ge,Ie),we=Math.acos(Math.min(1,ce/ae)),Ne=[Ae+we,Ae-we].map(Re=>[N+ce*Math.cos(Re),H+ce*Math.sin(Re)]).sort((Re,je)=>C?Re[0]-je[0]:je[0]-Re[0])[0],Me=Math.hypot(Ne[0]-w,Ne[1]),Ve=Math.atan2(Ne[1],Ne[0]-w),ct=new Pe.BoxGeometry(Me,E,L-M);ct.rotateZ(Ve),ct.translate((w+Ne[0])/2,Ne[1]/2,(M+L)/2);let Fe=new Pe.Mesh(ct,this.mats.LAMA);return Fe.userData={info:"Persiana \xB7 pa\xF1o hasta el rollo (referencia)",mat:"LAMA"},this.grupo.add(Fe),{D:b,cabe:Z}}encuadrar(){let e=new Pe.Box3;this.grupo.children.forEach(a=>{a.isMesh&&a.userData.cajon&&e.expandByObject(a)});let t=e.getCenter(new Pe.Vector3),s=e.getSize(new Pe.Vector3).length()/2/Math.sin(Pe.MathUtils.degToRad(this.camera.fov/2))*.78,r=new Pe.Vector3(-.9,.62,-1.05).normalize();this.camera.position.copy(t).addScaledVector(r,s),this.camera.near=s/100,this.camera.far=s*20,this.camera.updateProjectionMatrix(),this.controls.target.copy(t),this.controls.update()}encuadrarCorte(){if(!this.sec||!Number.isFinite(this.zc))return this.encuadrar();let e=this.sec.envolvente||{x0:0,x1:this.sec.P,y1:this.sec.H},t=new Pe.Vector3((e.x0+e.x1)/2,e.y1/2,this.zc),i=Math.max(e.x1-e.x0,e.y1)*5.2;this.camera.position.copy(t).addScaledVector(new Pe.Vector3(-.42,.32,-1).normalize(),i),this.camera.near=i/100,this.camera.far=i*40,this.camera.updateProjectionMatrix(),this.controls.target.copy(t),this.controls.update()}hover(e){if(!this.tip)return;let t=this.etq.domElement.getBoundingClientRect();this.ptr.set((e.clientX-t.left)/t.width*2-1,-((e.clientY-t.top)/t.height)*2+1),this.ray.setFromCamera(this.ptr,this.camera);let i=this.ray.intersectObjects(this.grupo.children.filter(s=>s.isMesh),!1).find(s=>s.object.visible&&s.point.z>=this.zc-.5);i&&i.object.userData.info?(this.tip.textContent=i.object.userData.info,this.tip.style.display="block",this.tip.style.left=e.clientX+14+"px",this.tip.style.top=e.clientY+12+"px"):this.tip.style.display="none"}captura(){return this.renderer.render(this.scene,this.camera),this.renderer.domElement.toDataURL("image/png")}};var lM={anclaje:[0,-75,0],cartela:[0,0,0],pieza:[-95,-30,0],m8:[-165,-30,0],marco:[-95,75,0],escuadra:[0,0,75],forjado:[0,75,0],carpinteria:[0,-75,0]},Wc=class extends Br{detalle(e,{hueco:t=30,despiece:i=!1}={}){this.limpiar(),this.zc=-1/0;for(let v of[...Object.values(this.mats),this.matArista])v.clippingPlanes=[];this.mats.FORJADO.opacity=.35,this.mats.EPS.transparent=!0,this.mats.EPS.opacity=.3,this.mats.EPS.depthWrite=!1;let s=e.H+(e.rec&&e.rec.sup||0),r=s+t,a=s+vt.saliente,o=vt.tapa,l=e.L,c=Vc({L:l,tapa:o,y1:r,alto:a,baja:t-vt.saliente}),h=v=>i?lM[v]:[0,0,0],p=(v,x,m,b,A=!0)=>{v.translate(...b);let E=new Tn(v,this.mats[x]);if(E.userData={info:m,mat:x},this.grupo.add(E),A){let w=new Cs(new Rs(v,25),this.matArista);w.userData={arista:E},this.grupo.add(w)}};for(let v of c.piezas)p(v.geo,v.mat,v.info,h(v.grupo));for(let v of[-1,1]){let x=Hc(e,o).pts,m=new ti(new Wn(x.map(A=>new ye(...A))),{depth:15,bevelEnabled:!1});m.translate(0,0,v>0?vt.ancho/2:-vt.ancho/2-15);let b=h("escuadra");p(m,"OSB","Escuadra de OSB 15 mm, atornillada a la cartela por los colisos laterales",[b[0],b[1],v*b[2]]);for(let A of[.305,.765]){let E=new di(6,6,4,6);E.rotateX(Math.PI/2),E.translate(c.xe,c.y0+A*a,v*(vt.ancho/2-vt.espesor-2)),p(E,"ACERO","Tornillo M6 a la escuadra de OSB",[0,0,0])}}let f=(v,x,m,b,A,E,w,C,y)=>this.cajaEn(v,x,m,b,A,E,w,C,h(y));f(-40,r,-115,l+75,r+150,115,"FORJADO","Forjado de hormig\xF3n macizo, 150 mm o m\xE1s","forjado");let g=Math.max(-20,c.xe-35);if(f(g,c.yB-60,-115,g+70,c.yB,115,"MARCO","Carpinter\xEDa \xB7 travesa\xF1o superior","carpinteria"),!i)for(let[v,x]of[[-115,-vt.ancho/2-15],[vt.ancho/2+15,115]])f(0,0,v,l,s,x,"EPS","Pared interior del caj\xF3n","cartela");let _=(v,x,m,b,A,E)=>{let w=h(E),C=this.etiqueta(v,m+w[0],b+w[1],A+w[2],"num");return C.element.title=x,C};_("1","Anclajes M10",c.xe,r+60,vt.sep/2,"anclaje"),_("2","Cartela",o,c.y0+.6*a,-vt.ancho/2,"cartela"),_("3","Escuadra de OSB",e.P*.55,s-20,-vt.ancho/2-15,"escuadra").position.z=-vt.ancho/2-15-h("escuadra")[2],_("4","Pieza regulable",o,c.yB+8,-zi.ancho/2+10,"pieza"),_("5","Tornillos M8",l-22,c.yM+4,zi.sepAlma/2,"m8"),_("6","Carpinter\xEDa",g,c.yB-30,-80,"carpinteria"),this.sec=e,this.encuadrarDetalle(i)}cajaEn(e,t,i,s,r,a,o,l,c){let h=this.caja(e+c[0],t+c[1],i+c[2],s+c[0],r+c[1],a+c[2],o,l);return h.userData.cajon=!1,h}encuadrarDetalle(e){let t=new Gn;this.grupo.children.forEach(a=>{a.isMesh&&t.expandByObject(a)});let i=t.getCenter(new X),s=t.getSize(new X).length()/2,r=s/Math.sin(Us.degToRad(this.camera.fov/2))*(e?.8:.74)*Math.max(1,1.1/(this.camera.aspect||1));this.camera.position.copy(i).addScaledVector(new X(-1,e?.3:.1,-.7).normalize(),r),this.camera.near=r/100,this.camera.far=r*20,this.camera.updateProjectionMatrix(),this.controls.target.copy(i),this.controls.update()}};var cM=n=>String(n).replace(".",","),hM=[["paso-1","Apoya el caj\xF3n sobre las jambas","Comprueba que las jambas est\xE1n limpias, a nivel y a la misma altura. Coloca el caj\xF3n con los apoyos de madera de sus extremos sobre ellas, con la pared interior hacia la vivienda, y niv\xE9lalo. Si lleva cartelas, deja entre 20 y 50 mm hasta el forjado."],["paso-2","Fija las cintas al forjado",`El caj\xF3n trae una cinta met\xE1lica cada ${qa.paso} mm en la T interior y otra en la exterior. F\xEDjalas todas al forjado, tensas: son las que evitan que el caj\xF3n baje.`],["paso-3","Calza las escuadras y rellena de espuma","Calza el extremo de cada escuadra de OSB contra el forjado con un taco r\xEDgido. Rellena de espuma de poliuretano r\xEDgida todo el hueco entre el caj\xF3n y el forjado, sin zonas vac\xEDas. Deja libre el sitio de cada cartela."],["paso-4","Fija la cartela al forjado",`Sube la cartela por los colisos hasta que quede pegada al forjado. Ponla con dos anclajes M10, separados ${vt.sep} mm y empotrados ${vt.m10.hef} mm, en hormig\xF3n macizo de 150 mm o m\xE1s. Despu\xE9s aprieta los tornillos que la unen a las escuadras.`],["paso-5","Ajusta la pieza de pl\xE1stico y atornilla la carpinter\xEDa",`Con la carpinter\xEDa colocada bajo el caj\xF3n, afloja los dos M8 de la pieza de pl\xE1stico y b\xE1jala hasta que apoye entera en el marco. Regula ${zi.regula} mm. Aprieta los M8 y atorn\xEDllala al marco con sus dos tornillos.`],["paso-6","Tapa la cartela y pon la placa de yeso",`Pega el taco en T de EPS grafitado: su cabeza de ${cM(vt.tapa)} mm debe cubrir todo el acero y el OSB, a ras de la pared. Encima va la placa de yeso, pegada en toda la superficie del caj\xF3n si la has contado en el c\xE1lculo.`],["paso-7","Aplica el revoco exterior con malla","Reviste la cara de la calle con el revoco y su malla de refuerzo, tambi\xE9n sobre el encuentro del caj\xF3n con el muro y el forjado. Fija y tensa antes las cintas exteriores, porque quedan tapadas."],["paso-8","Monta la persiana y la tapa de registro",`Coloca la persiana y sus gu\xEDas en el lado elegido, dentro o fuera. Atornilla la tapa de registro a los salientes de ${ht.saliente} mm de los apoyos de madera.`]],ud=()=>`<ol class="pasos-guia">${hM.map(([n,e,t],i)=>`<li><img src="images/montaje/${n}.webp" width="900" height="640" loading="lazy" alt="Ilustraci\xF3n 3D del paso ${i+1}: ${e.toLowerCase()}"><h4><span>${i+1}</span>${e}</h4><p>${t}</p></li>`).join("")}</ol>
  <p class="note">Los pasos 4 y 5 solo hacen falta si tu caj\xF3n lleva cartelas; en el 3 y el 6, omite lo que se refiere a ellas. El n\xFAmero de cartelas y de cintas est\xE1 en \xABComportamiento mec\xE1nico\xBB. La cartela y su pieza de pl\xE1stico est\xE1n calculadas, pero no ensayadas: un t\xE9cnico debe confirmar las fijaciones antes de ejecutar la obra.</p>`;var uM=[35,45,60,80],dM=[0,.05,.1],fM=[[.0208,.0199,.0186],[.0242,.0234,.0219],[.0279,.0272,.0257],[.0312,.0305,.0291]],pM=[[.536,.713,.76],[.539,.721,.768],[.543,.727,.777],[.55,.734,.784]];function Ym(n,e){let t=Math.min(n[n.length-1],Math.max(n[0],e)),i=0;for(;i<n.length-2&&t>n[i+1];)i++;return[i,(t-n[i])/(n[i+1]-n[i])]}function Zm(n,e,t){let[i,s]=Ym(uM,e),[r,a]=Ym(dM,t);return(n[i][r]*(1-a)+n[i][r+1]*a)*(1-s)+(n[i+1][r]*(1-a)+n[i+1][r+1]*a)*s}function Jm(n,{L:e,H:t,ancho:i,N:s,pl:r,rec:a={},lambdaRec:o=.031}){if(!n||!(s>0))return null;let l=(r?r.espesorTotal/1e3/r.lambda:0)+(a.int||0)/1e3/o,c=t+(a.sup||0),h=Zm(fM,e,l)*(c+8.75)/238.75,p=Math.min(n.fRsi,Zm(pM,e,l));return{N:s,chi:h,U:n.U+s*h/(i*c*1e-6),fRsi:p,cumple:p>=n.fRsiMin-1e-12,fRsiMin:n.fRsiMin}}var dd=`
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

`;var gM=12.5,jc={OSB:.13,ACERO:50,PYL:.25},xM=25,pd={cav_vent:"Bien ventilada (= exterior, Rs 0,13)",cav_slight:"Ligeramente ventilada (2\xB7\u03BBeq)",cav_unvent:"No ventilada (\u03BBeq)"},_M=.25;function Qm(n,{mat:e,pyl:t,placa:i,camara:s="cav_vent",lamina:r={},recrecido:a=null}){let o=i||(t?{espesorTotal:gM,lambda:jc.PYL,texto:"12,5 mm est\xE1ndar"}:null),l=b=>ln(b,.5).map(([A,E])=>({x:A,y:E})),c=[];for(let b of n.piezas){let A=b.material==="EPS"?"eps":b.alojamiento?"acero_t":b.material.toLowerCase();c.push({pts:l(b.contorno),comp:A,nombre:b.nombre,sinBorde:b.sinBorde});for(let E of b.islas||[])c.push({pts:l(E),comp:b.alojamiento||b.islasAire?"holgura":A,nombre:b.nombre,sinBorde:b.sinBorde})}c.push({pts:l(n.aire.camara),comp:"camara",nombre:"C\xE1mara del rollo"}),n.aire.holguras.forEach(b=>c.push({pts:l(b),comp:"holgura",nombre:"Holgura de junta"}));let h=n.envolvente||{x0:0,y1:n.H},p=h.x0,f=h.y1;if(o){let b=o.espesorTotal,A=[...new Set(c.flatMap(E=>E.pts).filter(E=>Math.abs(E.x-p)<1e-9&&E.y>1e-9&&E.y<f-1e-9).map(E=>E.y))].sort((E,w)=>E-w);c.push({pts:[{x:p-b,y:0},{x:p,y:0},...A.map(E=>({x:p,y:E})),{x:p,y:f},{x:p-b,y:f}],comp:"pyl",nombre:`Placa de yeso laminado ${o.texto}`})}let g=a||e,_={eps:{nombre:e.nombre,k:e.lambda,kind:"solid",color:"#e4e7ea"},osb:{nombre:"Tablero OSB",k:jc.OSB,kind:"solid",color:"#c9a227"},acero:{nombre:"Acero galvanizado \xB7 \xE1ngulo 0,5 mm",k:jc.ACERO,kind:"solid",color:"#7f8c8d"},acero_t:{nombre:"Perfil T acero galvanizado 0,5 mm (\u03BB equivalente en alojamiento de 1 mm)",k:xM,kind:"solid",color:"#566573"},acustica:{nombre:`${r.nombre||"L\xE1mina ac\xFAstica de alta densidad"}`,k:r.lambda??_M,kind:"solid",color:"#5d4037"},neopor:{nombre:`${g.nombre} \xB7 recrecidos`,k:g.lambda,kind:"solid",color:"#b0b6bd"},pyl:{nombre:`Placa de yeso laminado${o?" "+o.texto:""}`,k:o?o.lambda:jc.PYL,kind:"solid",color:"#eceff1"},camara:{nombre:"C\xE1mara del rollo \xB7 "+pd[s],k:0,kind:s,color:"#b3e5fc"},holgura:{nombre:"Holguras de junta \xB7 aire no ventilado (\u03BBeq)",k:0,kind:"cav_unvent",color:"#ecf0f1"}};n.piezas.some(b=>b.material==="ACUSTICA")||delete _.acustica,n.piezas.some(b=>b.material==="NEOPOR")||delete _.neopor;let v=o?o.espesorTotal:0,x=n.envolvente||{ancho:n.P,alto:n.H},m=Math.max(x.ancho+v,x.alto)/Math.min(Math.max(n.P+v,n.H),300);return{polys:c,materiales:_,bordes:yM(c),lp:f,escalaMalla:m}}function yM(n){let e=new Map,t=r=>Math.round(r*1e3);for(let r of n)r.sinBorde||r.pts.forEach((a,o)=>{let l=r.pts[(o+1)%r.pts.length],c=`${t(a.x)},${t(a.y)}|${t(l.x)},${t(l.y)}`,h=`${t(l.x)},${t(l.y)}|${t(a.x)},${t(a.y)}`;e.has(h)?e.get(h).n++:e.has(c)?e.get(c).n++:e.set(c,{p1:a,p2:l,n:1})});let i=1/0,s=-1/0;return n.forEach(r=>r.pts.forEach(a=>{i=Math.min(i,a.x),s=Math.max(s,a.x)})),[...e.values()].filter(r=>r.n===1).map(r=>{let a=3;return Math.abs(r.p1.x-i)<.001&&Math.abs(r.p2.x-i)<.001?a=2:Math.abs(r.p1.x-s)<.001&&Math.abs(r.p2.x-s)<.001&&(a=1),{p1:r.p1,p2:r.p2,type:a}})}function e0(n,{res:e=600,ti:t=20,te:i=0,mallado:s=!0}={}){let r=Object.keys(n.materiales),a=1/0,o=-1/0,l=1/0,c=-1/0;n.polys.forEach(f=>f.pts.forEach(g=>{a=Math.min(a,g.x),o=Math.max(o,g.x),l=Math.min(l,g.y),c=Math.max(c,g.y)}));let h=(o-a)*.05,p=(c-l)*.05;return{polygons:n.polys.map(f=>({pts:f.pts,matIdx:r.indexOf(f.comp)})),materials:r.map(f=>({k:n.materiales[f].k,kind:n.materiales[f].kind})),boundaryEdges:n.bordes,bounds:{minX:a-h,maxX:o+h,minY:l-p,maxY:c+p},res:Math.round(e*(n.escalaMalla||1)),te:i,ti:t,emiss:.9,flowDir:"h",dTcav:10,lp:n.lp/1e3,meshCheck:s,RsU:{vent:.13},RsF:{vent:.13}}}var fd=null;function vM(){return fd||(fd=URL.createObjectURL(new Blob([dd+`
self.onmessage = function (e) { const m = e.data; try {
  if (m.modo === 'analizar') { const r = AT_analyze(m.params, pr => self.postMessage({ tipo: 'progreso', valor: pr }));
    self.postMessage({ tipo: 'ok', id: m.id, r }, [r.T.buffer, r.TF.buffer, r.kGrid.buffer]); }
  else if (m.modo === 'verificar') { self.postMessage({ tipo: 'ok', id: m.id, r: AT_runVerification() }); }
} catch (err) { self.postMessage({ tipo: 'error', id: m.id, mensaje: (err && err.message) || String(err) }); } };`],{type:"application/javascript"}))),new Worker(fd)}var Km=Promise.resolve();function t0(n,e){let t=()=>new Promise((s,r)=>{let a=vM();a.onmessage=o=>{let l=o.data;if(l.tipo==="progreso"){e&&e(l.valor);return}a.terminate(),l.tipo==="ok"?s(l.r):r(new Error(l.mensaje))},a.onerror=o=>{a.terminate(),r(new Error(o.message||"Error en el c\xE1lculo"))},a.postMessage({modo:"analizar",params:n,id:1})}),i=Km.then(t,t);return Km=i.catch(()=>{}),i}var qc=(dd.match(/AT_VERSION\s*=\s*'([^']+)'/)||[])[1]||"?";function n0(n,{ti:e,te:t,fRsiMin:i=.7}){return{U:n.U,L2D:n.L2D,fRsi:n.fRsi,tsiMin:n.tsiMin,tsiMinX:n.tsiMinX,tsiMinY:n.tsiMinY,ti:e,te:t,fRsiMin:i,cumpleFRsi:n.fRsi>=i-1e-12,convergido:n.conv.U.ok&&n.conv.F.ok,malla:n.mesh?n.mesh.change:null,res:n.grid?Math.round(Math.max(n.grid.nx,n.grid.ny)):null,version:n.version,fecha:new Date().toISOString()}}function md(n,e,t,{ti:i,te:s}){let r=n.getContext("2d"),a=n.width,o=n.height,l=1/0,c=-1/0,h=1/0,p=-1/0;t.polys.forEach(M=>M.pts.forEach(L=>{l=Math.min(l,L.x),c=Math.max(c,L.x),h=Math.min(h,L.y),p=Math.max(p,L.y)}));let f=Math.min((a-60)/(c-l),(o-70)/(p-h)),g=(a-(c-l)*f)/2-l*f,_=(o+(p-h)*f)/2+h*f-10,v=M=>g+M*f,x=M=>_-M*f;r.fillStyle="#fff",r.fillRect(0,0,a,o);let m=e.grid,b=e.TF,A=e.kGrid,E=m.h*f;for(let M=0;M<m.ny;M++)for(let L=0;L<m.nx;L++){let N=M*m.nx+L;if(!(A[N]>0))continue;let H=Math.max(0,Math.min(1,(b[N]-s)/(i-s)));r.fillStyle=`hsl(${(1-H)*240},75%,50%)`,r.fillRect(v(m.x0+L*m.h),x(m.y0+(M+1)*m.h),E+.6,E+.6)}r.fillStyle="rgba(160,0,0,0.95)";for(let M=0;M<m.ny;M++)for(let L=0;L<m.nx;L++){let N=M*m.nx+L;A[N]>0&&(L<m.nx-1&&A[N+1]>0&&(b[N]-13)*(b[N+1]-13)<0&&r.fillRect(v(m.x0+(L+1)*m.h)-1,x(m.y0+(M+.5)*m.h)-1,2,2),M<m.ny-1&&A[N+m.nx]>0&&(b[N]-13)*(b[N+m.nx]-13)<0&&r.fillRect(v(m.x0+(L+.5)*m.h)-1,x(m.y0+(M+1)*m.h)-1,2,2))}for(let M of t.polys)r.beginPath(),M.pts.forEach((L,N)=>N?r.lineTo(v(L.x),x(L.y)):r.moveTo(v(L.x),x(L.y))),r.closePath(),M.comp==="camara"&&t.materiales.camara.kind==="cav_vent"&&(r.fillStyle="rgba(179,229,252,0.55)",r.fill()),r.strokeStyle="rgba(0,0,0,0.5)",r.lineWidth=.7,r.stroke();r.lineWidth=4;for(let M of t.bordes)M.type!==3&&(r.strokeStyle=M.type===2?"#d32f2f":"#1976d2",r.beginPath(),r.moveTo(v(M.p1.x),x(M.p1.y)),r.lineTo(v(M.p2.x),x(M.p2.y)),r.stroke());if(r.font="bold 13px Montserrat, sans-serif",r.fillStyle="#d32f2f",r.textAlign="left",r.fillText("INTERIOR",v(l),x(h)+22),r.fillStyle="#1976d2",r.textAlign="right",r.fillText("EXTERIOR",v(c),x(h)+22),r.textAlign="left",e.tsiMinX!==null&&e.tsiMinX!==void 0){let M=v(e.tsiMinX),L=x(e.tsiMinY);r.beginPath(),r.arc(M,L,8,0,7),r.strokeStyle="#fff",r.lineWidth=4,r.stroke(),r.strokeStyle="#d32f2f",r.lineWidth=2,r.stroke();let N=`\u03B8si,min ${e.tsiMin.toFixed(1).replace(".",",")} \xB0C`;r.font="bold 12px Montserrat, sans-serif";let H=r.measureText(N).width;r.fillStyle="rgba(255,255,255,.88)",r.fillRect(M+10,L-20,H+8,17),r.fillStyle="#d32f2f",r.fillText(N,M+14,L-7)}let w=o-16,C=30,y=a-60;for(let M=0;M<y;M++)r.fillStyle=`hsl(${(1-M/y)*240},75%,50%)`,r.fillRect(C+M,w,1,8);r.fillStyle="#555",r.font="11px Open Sans, sans-serif",r.fillText(`${s} \xB0C`,C,w-3),r.textAlign="right",r.fillText(`${i} \xB0C`,C+y,w-3),r.textAlign="center",r.fillText("campo de temperaturas (Rsi 0,25) \xB7 l\xEDnea roja: isoterma 13 \xB0C",a/2,w-3),r.textAlign="left"}var bM=[["\u2014 Sin asignar \u2014",0,"#e0e0e0","unassigned"],["Cavidad aire NO ventilada (\u03BBeq ISO 10077-2)",0,"#ecf0f1","cav_unvent"],["Cavidad aire ligeramente ventilada (2\xB7\u03BBeq)",0,"#d5dbdb","cav_slight"],["Cavidad aire BIEN ventilada (= exterior)",0,"#b3e5fc","cav_vent"],["Aluminio",160,"#95a5a6","solid"],["Acero (Carbono)",50,"#546e7a","solid"],["Acero Inoxidable",17,"#b0bec5","solid"],["Poliamida 25% FV",.3,"#d35400","solid"],["PVC R\xEDgido",.17,"#9b59b6","solid"],["EPDM / Juntas",.25,"#2c3e50","solid"],["Silicona",.35,"#00bcd4","solid"],["Madera Blanda",.13,"#d3a36a","solid"],["Madera Dura",.18,"#8d6e63","solid"],["Tablero OSB",.13,"#c9a227","solid"],["Vidrio S\xF3dico",1,"#81d4fa","solid"],["Ladrillo Macizo (CTE)",.87,"#d84315","solid"],["Aislante XPS (CTE)",.034,"#f1c40f","solid"],["Aislante EPS (CTE)",.039,"#ffee58","solid"],["Poliuretano PUR (CTE)",.028,"#f39c12","solid"],["Lana Mineral MW (CTE)",.035,"#a1887f","solid"]].map(([n,e,t,i])=>({name:n,k:e,color:t,kind:i}));function i0(n){let e=bM.map(s=>({...s})),t=(s,r,a,o)=>{let l=e.findIndex(c=>c.kind===a&&(a!=="solid"||Math.abs(c.k-r)<1e-9&&c.name===s));return l<0&&(e.push({name:s,k:r,color:o,kind:a}),l=e.length-1),l},i=n.map(({nombre:s,modelo:r,ti:a=20,te:o=0})=>{let l={};for(let[x,m]of Object.entries(r.materiales))l[x]=m.kind==="solid"?t(`${m.nombre} (\u03BB ${m.k})`,m.k,"solid",m.color):t(null,0,m.kind);let c=r.polys.map(x=>{let m=0;return x.pts.forEach((b,A)=>{let E=x.pts[(A+1)%x.pts.length];m+=b.x*E.y-E.x*b.y}),{pts:x.pts,signedArea:m/2,area:Math.abs(m/2),matIdx:l[x.comp]}}),h=r.bordes.map(x=>({p1:x.p1,p2:x.p2,type:x.type})),p=h.map(()=>[]);for(let x=0;x<h.length;x++)for(let m=x+1;m<h.length;m++){let b=h[x],A=h[m],E=(w,C)=>Math.hypot(w.x-C.x,w.y-C.y);Math.min(E(b.p1,A.p1),E(b.p1,A.p2),E(b.p2,A.p1),E(b.p2,A.p2))<.2&&(p[x].push(m),p[m].push(x))}let f=1/0,g=-1/0,_=1/0,v=-1/0;return c.forEach(x=>x.pts.forEach(m=>{f=Math.min(f,m.x),g=Math.max(g,m.x),_=Math.min(_,m.y),v=Math.max(v,m.y)})),{name:s,polygons:c,boundaryEdges:h,boundaryAdj:p,minX:f,maxX:g,minY:_,maxY:v,cropRect:null,calcBounds:null,zoomLevel:1,offsetX:0,offsetY:0,baseScale:1,T:null,kGrid:null,TF:null,showThermalMap:!1,showIsotherms:!1,lastU:0,lastFlux:0,lastL2D:0,lastFRsi:0,lastTsiMin:0,lastTsiMinX:null,lastTsiMinY:null,lastAlgo:"FDM \xB7 gradiente conjugado (v2)",results:null,settings:{tol:.1,Lp:r.lp,tExt:o,tInt:a,res:Math.round(600*(r.escalaMalla||1)),emiss:.9,flowDir:"h",dTcav:10,rsVent:.13,fRsiMin:.7,meshCheck:!0,psi:[]}}});return{format:"aislantherm",version:qc,origen:"Presupuestador caj\xF3n t\xFAnel \xB7 AISLANTECH",materials:e,workspaces:i}}var et=window.AISLANTECH_TARIFAS;if(!et)throw new Error("Falta config/tarifas.js");var Xt=Object.assign({ti:20,te:0,fRsiMin:.7,resolucion:600},et.termico||{}),B=n=>document.getElementById(n),Ft=n=>n.toLocaleString("es-ES",{style:"currency",currency:et.moneda||"EUR"}),re=(n,e=0)=>n.toLocaleString("es-ES",{minimumFractionDigits:e,maximumFractionDigits:e}),sn=(n,e)=>n==null||!isFinite(n)?"\u2014":re(n,e),at=n=>String(n??"").replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),SM=new URLSearchParams(location.search).get("modo")==="interno",c0="aislantech.presupuestador.cajon.v2",MM="aislantech.aislantherm.importar",EM="../Aislantherm%20v2.html?importar=presupuestador",h0=()=>new Date().toLocaleDateString("es-ES"),u0=["ancho","alto","apoyoIzq","apoyoDer","personalizada","grande","P","L","H","testero","material","camara","cantidad","pyl","pylCapas","pylEspesor","pylTipo","lamina","premarco","recSup","recInt","recExt","marco","inercia","inerciaMat","revoco","cartelas","salida","referencia"],AM=["personalizada","grande","pyl"],TM=["referencia","material","camara","pylTipo","premarco","marco","inerciaMat","cartelas","salida"],js=()=>({alto:1200,lamina:0,premarco:"",recSup:0,recInt:0,recExt:0,pylCapas:1,pylEspesor:12.5,pylTipo:"estandar",marco:"alu60",inercia:0,inerciaMat:"aluminio",revoco:15,cartelas:"auto",salida:"ext",...et.porDefecto,H:et.porDefecto.H||ho,referencia:""}),Ja=et.laminaAcustica={nombre:"L\xE1mina ac\xFAstica de alta densidad",lambda:.25,precio_m2:{},...et.laminaAcustica||{}},d0=n=>n&&!n.personalizada&&!n.grande&&Number.isFinite(n.P)?{...n,H:Hi(n.P)}:n,Zc=0,f0=n=>{let e=d0(n.cfg);return!e||e.H===(n.cfg.H??e.H)?n:(Zc++,{...n,cfg:e,termico:null,flecha:null})},Ee=CM()||js(),tt=[],Rn=null,Ze=null,ai=new Map;try{let n=JSON.parse(localStorage.getItem(c0));n&&Array.isArray(n.lineas)&&(tt=n.lineas.map(f0))}catch{}var ki=()=>{try{localStorage.setItem(c0,JSON.stringify({lineas:tt}))}catch{}},p0="aislantech.presupuestador.cajon.obra",Ya={muro:300,holgura:20,canto:250,...et.obra||{}};try{Object.assign(Ya,JSON.parse(localStorage.getItem(p0))||{})}catch{}var m0="aislantech.presupuestador.cajon.ventana",vi={...zm,...et.ventana||{}};try{Object.assign(vi,JSON.parse(localStorage.getItem(m0))||{})}catch{}var wM=()=>{try{localStorage.setItem(m0,JSON.stringify(vi))}catch{}},rn=Bs(),g0="aislantech.presupuestador.cajon.persiana";function Ka(n){let e={...nd,...et.persiana||{}},t={...e,...n};return t.on=!!t.on,rn.SISTEMAS[t.sistema]||(t.sistema=e.sistema),t.eje=Number(t.eje),rn.EJES.includes(t.eje)||(t.eje=e.eje),rn.VB_ZONA[t.zona]||(t.zona=e.zona),rn.CTE_PARAMS[t.entorno]||(t.entorno=e.entorno),t.altura=Number(t.altura),t.altura>=Bi.altura[0]&&t.altura<=Bi.altura[1]||(t.altura=e.altura),t}var gt={...nd};try{gt=Ka(JSON.parse(localStorage.getItem(g0))||{})}catch{gt=Ka({})}var _d=()=>{try{localStorage.setItem(g0,JSON.stringify(gt))}catch{}},Kc=(n,e)=>Bm({ancho:n.ancho,alto:n.alto},Vi(e),gt,rn),yd=n=>({...vi,alto:zs(n.alto)?n.alto:vi.alto,sistema:gt.sistema,eje:gt.eje});function x0(n){let e=js();for(let t of u0)n.has(t)&&(e[t]=AM.includes(t)?["1","true","si","s\xED"].includes(n.get(t).trim().toLowerCase()):TM.includes(t)?n.get(t):Number(n.get(t)));if(e.grande&&(e.personalizada=!0),e.personalizada&&!n.has("H")){let t=Hr(Number(e.P),Number(e.L),!!e.grande);Number.isFinite(t)&&(e.H=t)}return d0(e)}function CM(){return!location.hash.slice(1)||Eo(location.hash)!==null?null:x0(new URLSearchParams(location.hash.slice(1)))}function _0(){let n=Eo(location.hash);if(n===null)return;let e=new URLSearchParams(location.hash.slice(1)),t=yf(n);history.replaceState(null,"",location.pathname+location.search);let i=[],s=[];if(t.slice(0,50).forEach((r,a)=>{let o=x0(r),l=r.has("ancho")?vo(o,et.limites):["falta el ancho del hueco"];l.length?s.push(`l\xEDnea ${a+1}: ${l[0]}`):i.push({id:Date.now().toString(36)+a.toString(36)+Math.random().toString(36).slice(2,5),cfg:o,termico:null,flecha:null})}),t.length>50&&s.push(`solo se cargan las ${50} primeras l\xEDneas`),!i.length){Ht(`El enlace no trae ninguna l\xEDnea v\xE1lida${s.length?` (${s[0]})`:""}`,8e3);return}tt.length&&!confirm(`Este enlace trae un presupuesto de ${i.length} l\xEDnea${i.length>1?"s":""}. \xBFSustituye a las ${tt.length} que ya tienes?`)||(["zona","entorno","altura"].some(r=>e.has(r))&&(gt=Ka({...gt,...e.has("zona")&&{zona:e.get("zona").toUpperCase()},...e.has("entorno")&&{entorno:e.get("entorno").toUpperCase()},...e.has("altura")&&{altura:e.get("altura")}}),_d(),Ed()),tt=i,Ee={...i[0].cfg},to(),Xs(),ki(),Ht(`${i.length} l\xEDnea${i.length>1?"s":""} cargada${i.length>1?"s":""} desde el enlace: rev\xEDsalas antes de hacer el pedido.${s.length?` No se han cargado: ${s.join("; ")}.`:""}`,s.length?1e4:6e3))}function RM(){let n=new URLSearchParams;for(let e of u0)n.set(e,typeof Ee[e]=="boolean"?Ee[e]?"1":"0":Ee[e]);history.replaceState(null,"","#"+n.toString())}function Qc(n,e,t,i){B(n).innerHTML=t.map(s=>`<label class="opt"><input type="radio" name="${e}" value="${s}"><span>${i(s)}</span></label>`).join("")}Qc("optP","P",xs.P,n=>`<b>${n} mm</b><small>${Hi(n)} mm de alto</small>`);Qc("optL","L",xs.L,n=>`<b>${n} mm</b><small class="diam"></small>`);Qc("optSalida","salida",["ext","int"],n=>`<b>${n==="ext"?"Por fuera":"Por dentro"}</b><small>${n==="ext"?"alejada de la ventana":"junto a la ventana"}</small>`);Qc("optT","testero",xs.testero,n=>`<b>OSB ${n} mm</b><small>${n===15?"est\xE1ndar":"reducido"}</small>`);B("material").innerHTML=(et.materiales||[]).map(n=>`<option value="${at(n.id)}">${at(n.nombre)} \xB7 \u03BB ${re(n.lambda,3)}</option>`).join("");var IM=n=>(oo.find(e=>e.id===n)||eh()[n]||{nombre:n}).nombre,PM="aislantech.presupuestador.premarco.perfiles",eh=()=>{try{return JSON.parse(localStorage.getItem(PM)||"{}")||{}}catch{return{}}};Zd(n=>eh()[n]||null);function y0(){let n=Object.values(eh());B("premarco").innerHTML=`<option value="">Sin premarco (perfil T interior)</option><optgroup label="Cat\xE1logo">${oo.map(e=>`<option value="${e.id}">${at(e.nombre)}</option>`).join("")}</optgroup>`+(n.length?`<optgroup label="Subidos en el presupuestador de fundas">${n.map(e=>`<option value="${at(e.id)}">${at(e.nombre)}</option>`).join("")}</optgroup>`:"")}y0();B("lamina").innerHTML='<option value="0">Sin l\xE1mina</option>'+ch.map(n=>`<option value="${n}">${n} mm</option>`).join("");var us=et.placasYeso||{},Yt=n=>Zn(n,us);B("pylCapas").innerHTML=uh.map(n=>`<option value="${n}">${n===1?"1 placa":"2 placas"}</option>`).join("");B("pylEspesor").innerHTML=hh.map(n=>`<option value="${n}">${String(n).replace(".",",")} mm</option>`).join("");B("pylTipo").innerHTML=Object.keys({...go,...us}).map(n=>{let e=Zn({pyl:!0,pylTipo:n},us),t=(us[n]||go[n]||{}).corto||e.nombre;return`<option value="${n}" title="${at(e.nombre)}">${at(t.charAt(0).toUpperCase()+t.slice(1))} \xB7 \u03BB ${re(e.lambda,2)}</option>`}).join("");B("camara").innerHTML=Object.entries(pd).map(([n,e])=>`<option value="${n}">${e}</option>`).join("");function LM(n){let e=n?Gr:fo,t=er(n),i=s=>re(s,Number.isInteger(s)?0:1);return`Profundidad ${e.P[0]}\u2013${e.P[1]} mm \xB7 pared interior ${e.L[0]}\u2013${e.L[1]} mm \xB7 altura ${e.H[0]}\u2013${e.H[1]} mm. C\xE1mara del rollo \xD8 = profundidad \u2212 pared interior \u2212 ${i(t.ext)} mm (m\xEDnimo 100 mm).`+(n?` Gran formato: tapa de ${t.tapa} mm (${t.sup} mm como m\xEDnimo sobre el rollo) y pared exterior de ${i(t.ext)} mm como m\xEDnimo frente al rollo, 1,5 veces las del est\xE1ndar.`:" Para m\xE1s medida, usa los recrecidos o el gran formato.")}var vd=n=>n.grande?"Gran formato":"Personalizada",s0=[et.limites.recrecidoMin??Wi.min,et.limites.recrecidoMax??Wi.max],zn=vs(et),qs=n=>!!(n.recSup||n.recInt||n.recExt),bd=n=>[n.recSup&&`sup. ${re(n.recSup)}`,n.recInt&&`int. ${re(n.recInt)}`,n.recExt&&`ext. ${re(n.recExt)}`].filter(Boolean).join(" \xB7 "),mn=cd(et);B("marco").innerHTML=Object.entries(mn.marcos).map(([n,e])=>`<option value="${at(n)}">${at(e.nombre)}</option>`).join("")+'<option value="propio">Introducir su inercia</option>';B("inerciaMat").innerHTML=Object.entries(ls).map(([n,e])=>`<option value="${n}">${e.nombre}</option>`).join("");B("cartelas").innerHTML='<option value="auto">Las necesarias</option><option value="0">Ninguna</option>'+Array.from({length:_i.cartelasMax},(n,e)=>`<option>${e+1}</option>`).join("");function to(){for(let n of["ancho","apoyoIzq","apoyoDer","cantidad","referencia","material","camara"])B(n).value=Ee[n]??"";B("alto").value=Number.isFinite(Ee.alto)&&Ee.alto>0?Ee.alto:"",B("pyl").checked=!!Ee.pyl,B("pylCapas").value=String(Ee.pylCapas||1),B("pylEspesor").value=String(Ee.pylEspesor||12.5),B("pylTipo").value=Ee.pylTipo||"estandar",q0(),B("lamina").value=String(Ee.lamina||0),B("marco").value=mn.marcos[Ee.marco]||Ee.marco==="propio"?Ee.marco:"nd",B("inercia").value=Ee.inercia>0?Ee.inercia:"",B("inerciaMat").value=ls[Ee.inerciaMat]?Ee.inerciaMat:"aluminio",B("revoco").value=Number.isFinite(Ee.revoco)?Ee.revoco:"",B("cartelas").value=String(Ee.cartelas??"auto"),y0(),B("premarco").value=Ee.premarco||"";for(let n of Wi.claves)B(n).value=Ee[n]>0?Ee[n]:"";document.querySelector(`input[name="tipoSec"][value="${Ee.grande?"gran":Ee.personalizada?"per":"cat"}"]`).checked=!0,B("Pp").value=Ee.P,B("Lp").value=Ee.L,B("Hp").value=Ee.H,Hs=!!Ee.personalizada&&Ee.H!==Hr(Ee.P,Ee.L,!!Ee.grande);for(let n of["P","L","testero"])document.querySelectorAll(`input[name="${n}"]`).forEach(e=>{e.checked=Number(e.value)===Ee[n]});document.querySelector(`input[name="salida"][value="${In(Ee)}"]`).checked=!0,v0()}function v0(){Ws();let n=document.querySelector('input[name="tipoSec"]:checked').value,e=n!=="cat";B("secCatalogo").hidden=e,B("secPersonal").hidden=!e,B("limitesPer").textContent=LM(n==="gran")}function NM(){let n=s=>{let r=B(s).value.trim();return r===""?NaN:Number(r)},e=document.querySelector('input[name="tipoSec"]:checked').value,t=e!=="cat",i=s=>Number(document.querySelector(`input[name="${s}"]:checked`)?.value);Ee={ancho:n("ancho"),alto:n("alto"),apoyoIzq:n("apoyoIzq"),apoyoDer:n("apoyoDer"),cantidad:n("cantidad"),referencia:B("referencia").value.trim(),pyl:B("pyl").checked,pylCapas:Number(B("pylCapas").value)||1,pylEspesor:Number(B("pylEspesor").value)||12.5,pylTipo:B("pylTipo").value||"estandar",lamina:Number(B("lamina").value)||0,premarco:B("premarco").value||"",material:B("material").value,camara:B("camara").value,marco:B("marco").value,inercia:n("inercia")||0,inerciaMat:B("inerciaMat").value,revoco:n("revoco"),cartelas:B("cartelas").value,salida:document.querySelector('input[name="salida"]:checked')?.value||"ext",personalizada:t,grande:e==="gran",testero:i("testero"),P:t?n("Pp"):i("P"),L:t?n("Lp"):i("L"),H:t?n("Hp"):Hi(i("P"))};for(let s of Wi.claves){let r=n(s);Ee[s]=Number.isNaN(r)?0:r}}var b0=n=>En(et,n.material).lambda,Gs=n=>[n.P,n.L,n.H,...n.grande?["G"]:[],...qs(n)?[`r${n.recSup||0}/${n.recInt||0}/${n.recExt||0}/${zn.lambda}`]:[],b0(n),Yt(n)?Yt(n).clave:0,n.lamina||0,n.lamina?Ja.lambda:"",n.premarco||"",n.camara,Xt.ti,Xt.te,Xt.resolucion].join("|");function S0(n){let e=En(et,n.material);return Qm(li(n),{mat:{nombre:e.nombre,lambda:e.lambda},pyl:n.pyl,placa:Yt(n),camara:n.camara,lamina:Ja,recrecido:{nombre:zn.nombre,lambda:zn.lambda}})}async function no(n,e){let t=Gs(n);if(ai.has(t)&&ai.get(t).r)return ai.get(t);let i=S0(n),s=await t0(e0(i,{res:Xt.resolucion,ti:Xt.ti,te:Xt.te,mallado:!0}),e),r={r:s,modelo:i,resumen:n0(s,{ti:Xt.ti,te:Xt.te,fRsiMin:Xt.fRsiMin})};for(ai.set(t,r);ai.size>8;)ai.delete(ai.keys().next().value);let a=!1;for(let o of tt)Gs(o.cfg)===t&&(o.termico={...r.resumen,clave:t},a=!0);return a&&(ki(),Xn()),r}function zr(n){let e=Gs(n);if(ai.has(e))return ai.get(e).resumen;let t=tt.find(i=>i.termico&&Gs(i.cfg)===e);return t?t.termico:null}var DM=n=>n&&n.stage?`${n.stage==="U"?"C\xE1lculo de U":n.stage==="fRsi"?"C\xE1lculo de fRsi":"Comprobaci\xF3n de malla"} \xB7 iteraci\xF3n ${n.iter??""}`:"Calculando\u2026";async function OM(){if(!Ze)return;let n={...Ze.cfg};B("btnTermico").disabled=!0,B("termEstado").textContent="Calculando con Aislantherm v2\u2026";try{await no(n,e=>{B("termEstado").textContent=DM(e)})}catch(e){B("termEstado").innerHTML=`<span class="ko">Error en el c\xE1lculo: ${at(e.message)}</span>`}finally{B("btnTermico").disabled=!1,Qa()}}var M0=(n,e)=>{let t=e&&kr(n);return t?Jm(e,{L:n.L,H:n.H,ancho:n.ancho,N:t.N,pl:Yt(n),rec:{sup:n.recSup,int:n.recInt},lambdaRec:zn.lambda}):null},E0=(n,e)=>{let t=M0(n,e);return t?`<br><small class="${t.cumple?"":"ko"}">con cartelas: U ${sn(t.U,3)}, f<sub>Rsi</sub> ${sn(t.fRsi,2)}</small>`:""};function UM(n){return n?`
    <div class="kpi"><div class="kpi-l">U con ${hs(n.N)}</div><div class="kpi-v">${sn(n.U,3)} <small>W/(m\xB2K)</small></div><div class="kpi-s">\u03C7 ${sn(n.chi,3)} W/K cada una</div></div>
    <div class="kpi ${n.cumple?"ok":"bad"}"><div class="kpi-l">f<sub>Rsi</sub> en la cartela</div><div class="kpi-v">${sn(n.fRsi,2)}</div><div class="kpi-s">${n.cumple?"\u2714 cumple":"\u2718 riesgo de condensaci\xF3n:"} \u2265 ${sn(n.fRsiMin,2)}</div></div>`:""}function A0(n){if(!n)return"";let e=[];return n.convergido||e.push('<div class="errbox">C\xE1lculo no convergido: no uses estos valores.</div>'),n.malla!==null&&n.malla>=.01&&e.push(`<div class="warn">Malla: L2D var\xEDa ${sn(n.malla*100,2)} % (criterio &lt; 1 %).</div>`),`${e.join("")}
    <div class="kpi"><div class="kpi-l">U<sub>sb</sub></div><div class="kpi-v">${sn(n.U,3)} <small>W/(m\xB2K)</small></div></div>
    <div class="kpi ${n.cumpleFRsi?"ok":"bad"}"><div class="kpi-l">f<sub>Rsi</sub></div><div class="kpi-v">${sn(n.fRsi,3)}</div><div class="kpi-s">${n.cumpleFRsi?"\u2714 cumple":"\u2718 no cumple"} \u2265 ${sn(n.fRsiMin,2)}</div></div>
    <div class="kpi"><div class="kpi-l">\u03B8<sub>si,min</sub></div><div class="kpi-v">${sn(n.tsiMin,1)} <small>\xB0C</small></div><div class="kpi-s">${n.ti} / ${n.te} \xB0C</div></div>`}function Qa(){let n=!!Ze;if(B("btnTermico").disabled=!n,!n){B("termKpis").innerHTML="",B("campo").hidden=!0,["btnInforme","btnAislantherm","btnProyecto"].forEach(s=>{B(s).disabled=!0});return}let e=Ze.cfg,t=ai.get(Gs(e)),i=zr(e);B("termKpis").innerHTML=A0(i)+UM(M0(e,i)),B("btnInforme").disabled=!i,B("btnAislantherm").disabled=B("btnProyecto").disabled=!1,t&&t.r?(B("campo").hidden=!1,md(B("campo"),t.r,t.modelo,Xt)):B("campo").hidden=!0,B("btnTermico").disabled||(B("termEstado").innerHTML=i?`Calculado con el n\xFAcleo Aislantherm ${at(i.version)} \xB7 malla ${i.malla!==null?sn(i.malla*100,2)+" %":"\u2014"} \xB7 \u03BB ${re(b0(e),3)} (${at(En(et,e.material).nombre)})`:"Sin calcular para esta configuraci\xF3n. Tarda unos segundos.")}var bi=new Br(B("visor"),B("tip")),T0=new Wc(B("visorCartela"),B("tip")),r0="";function w0(n){let e=n.L-vt.tapa>=vt.fondoMin,t=document.querySelector("input[name=vistaCartela]:checked").value==="despiece",i=[n.P,n.L,n.H,n.rec&&n.rec.sup,n.grande,t].join();B("detalleCartela").hidden=!e,B("detalleNo").hidden=e,!(!e||i===r0)&&(r0=i,T0.detalle(n,{despiece:t}))}function Gt({reencuadrar:n=!1}={}){if(NM(),JM(),!Ee.personalizada&&Number.isFinite(Ee.P)&&Number.isFinite(Ee.L)&&!_s(Ee.P,Ee.L)){let l=xs.L.find(c=>_s(Ee.P,c));document.querySelectorAll('input[name="L"]').forEach(c=>{c.checked=Number(c.value)===l}),Ht(`Con profundidad ${Ee.P} mm solo est\xE1 disponible la pared interior de ${l} mm`),Ee.L=l}document.querySelectorAll('input[name="L"]').forEach(l=>{let c=Number(l.value),h=_s(Ee.P,c);l.disabled=!h,l.closest(".opt").classList.toggle("off",!h),l.closest(".opt").querySelector(".diam").textContent=h?`\xD8 c\xE1mara ${Ee.P-c-15} mm`:"no disponible"});let e=vo(Ee,et.limites),t=Ee.ancho+Ee.apoyoIzq+Ee.apoyoDer;B("longitudTotal").innerHTML=Number.isFinite(t)?`Longitud total del caj\xF3n: <b>${re(t)} mm</b> (hueco + apoyos)`:"",B("diamCamara").textContent=Number.isFinite(Ee.P-Ee.L)?`\xD8 c\xE1mara del rollo: ${re(Ee.P-Ee.L-er(Ee.grande).ext,1)} mm \xB7 altura ${re(Ee.H)} mm`:"";let i=Ee.P+(Ee.recInt||0)+(Ee.recExt||0),s=Ee.H+(Ee.recSup||0);if(B("recNota").textContent=`Primero el superior (ancho = profundidad del caj\xF3n); despu\xE9s interior y exterior, de la base a la coronaci\xF3n del superior. Espesor de ${s0[0]} a ${s0[1]} mm, en ${zn.nombre} (\u03BB ${re(zn.lambda,3)}).`+(qs(Ee)&&Number.isFinite(i+s)?` Secci\xF3n total: ${re(i)} \xD7 ${re(s)} mm.`:""),B("premarcoNota").textContent=Ee.premarco?`El caj\xF3n apoya en el dintel del premarco, que queda alojado en la base de la pared interior (holgura ${re(gs.holgura,1)} mm). Sustituye al perfil T interior. Las jambas del premarco llevan la funda de EPS (presupuestador de fundas, remate superior \xABcaj\xF3n t\xFAnel\xBB).`:"",B("errores").hidden=!e.length,B("errores").innerHTML=e.length?"<b>Revisa:</b><ul>"+e.map(l=>`<li>${at(l)}</li>`).join("")+"</ul>":"",document.body.classList.toggle("invalido",e.length>0),B("btnDxf").disabled=B("btnIfc").disabled=B("btnCO2").disabled=B("btnAnadir").disabled=e.length>0,e.length){Ze=null,B("precioLinea").textContent="",B("acustica").innerHTML="",B("persianaRes").innerHTML="",Qa(),o0();return}let r=li(Ee),a=_o(r,Sd(Ee),et);Ze={sec:r,pre:a,cfg:{...Ee}};let o=`${a.medidas.longitud}|${r.envolvente.ancho}|${r.envolvente.alto}`;o!==Gt.clave&&(n=!0,Gt.clave=o),bi.construir(r,Ee,{placa:Yt(Ee),muro:B("muro").checked,tapa:B("tapaReg").checked,fijaciones:BM(Ee),obra:Ya,ventana:yd(Ee),reencuadrar:n,corte:B("corte").checked,posCorte:B("posCorte").value/100}),Md(),w0(r),n&&B("corte").checked&&bi.encuadrarCorte(),e1(r),n1(r),B("seccion").innerHTML=Mo(r,Ee,us),B("precioLinea").innerHTML=`${r.catalogo?"":`<span class="badge">${vd(Ee)}</span> `}Precio de esta l\xEDnea: <b>${Ft(a.unidad)}</b> /ud \xD7 ${a.cantidad}${GM(a)} = <b>${Ft(a.base)}</b> + IVA${VM(a)}`,a1(r,a),Qa(),o0(),zM(),RM()}var qn=new Map,Xc=new Map,FM=()=>({zona:gt.zona,entorno:gt.entorno,altura:gt.altura}),ds=n=>({...js(),...n}),yi=n=>JSON.stringify(Hm(ds(n),FM(),et));function io(n){let e=yi(n),t=qn.get(e);if(t)return t.error?t:t.resumen;let i=tt.find(s=>s.flecha&&s.flecha.clave===e);return i?i.flecha:null}var kr=n=>{let e=cs(ds(n))?null:io(n);return e&&!e.error?{...e,clave:yi(n)}:null},BM=n=>{let e=B("fijaciones").checked?kr(n):null;return e&&e.zCartelas?{cartelas:e.zCartelas,cintas:U0(e),cintasExt:e.carasCinta===2?e.cintas:[],fondo:e.fondo,tapa:vt.tapa,espesor:vt.espesor}:null},C0=n=>!cs(ds(n))&&!io(n),Sd=n=>{let e=kr(n);return{...n,nCartelas:e?e.N:0}};async function R0(n){let e=yi(n);if(!qn.has(e))for(Xc.has(e)||Xc.set(e,jm(JSON.parse(e)).then(t=>{qn.set(e,t)},t=>{qn.set(e,{error:t.message})}).finally(()=>Xc.delete(e))),await Xc.get(e);qn.size>25;)qn.delete(qn.keys().next().value)}var a0;function zM(){clearTimeout(a0),!(!Ze||cs(ds(Ze.cfg))||qn.has(yi(Ze.cfg)))&&(a0=setTimeout(async()=>{if(!Ze)return;let n=yi(Ze.cfg);await R0(Ze.cfg),Ze&&yi(Ze.cfg)===n&&Gt()},500))}var Yc=!1;async function kM(){if(Yc)return;Yc=!0;let n=!1;try{for(let t;t=tt.find(i=>C0(i.cfg));){let i=yi(t.cfg);await R0(t.cfg);let s=qn.get(i);s&&s.resumen&&(t.flecha={...s.resumen,clave:i}),n=!0}let e=n;for(let t of tt){let i=kr(t.cfg);JSON.stringify(i)!==JSON.stringify(t.flecha||null)&&(t.flecha=i,e=!0)}Yc=!1,e&&(ki(),Xn())}finally{Yc=!1}}function I0(n){let e=cs(ds(n));if(e)return`no calculada: ${at(e)}`;let t=io(n);return t?t.error?`no calculada: ${at(t.error)}`:`hacia la vivienda ${re(t.dentro,1)} mm de ${re(t.limViento??t.lim,1)} \xB7 hacia abajo ${re(t.abajo,1)} mm de ${re(t.lim,1)} \xB7 ${hs(t.N)}${t.cintas&&t.cintas.length?` \xB7 ${D0(zc(t))}`:""} \xB7 ${t.cumple?"cumple":'<b class="ko">pendiente de revisi\xF3n t\xE9cnica</b>'}`:"calculando\u2026"}function $M(n){let e=cs(ds(n))?null:io(n);return`<div class="fle-chip ${!e||e.error?"":e.cumple?"ok":"ko"}">Flecha: ${I0(n)}</div>`}var VM=n=>n.cartelas.porCajon&&n.cartelas.pendiente?`<br>${hs(n.cartelas.total)} al forjado: <b>precio aparte, a consultar</b>`:"",P0=n=>hs(n.total)+(n.alta?n.total>1?" altas":" alta":""),GM=n=>n.cartelas.porCajon&&!n.cartelas.pendiente?` + ${P0(n.cartelas)} \xD7 ${Ft(n.cartelas.unidad)}`:"",L0=n=>n.cartelas.porCajon?`<br><small>${n.cartelas.pendiente?`+ ${hs(n.cartelas.total)}, a consultar`:`+ ${P0(n.cartelas)} \xD7 ${Ft(n.cartelas.unidad)}`}</small>`:"";function HM(n){let e=n.reduce((i,s)=>i+(s.pre&&s.pre.cartelas.pendiente?s.pre.cartelas.total:0),0),t=tt.map((i,s)=>{let r=kr(i.cfg);return r&&!r.cumple?s+1:0}).filter(Boolean);return[e&&`El importe no incluye ${hs(e)} al forjado: te enviamos su precio aparte.`,t.length&&`Pendiente de revisi\xF3n t\xE9cnica por flecha: l\xEDnea${t.length>1?"s":""} ${t.join(", ")}.`].filter(Boolean).join(" ")}var N0=()=>`Flecha del caj\xF3n: estimaci\xF3n por c\xE1lculo, sin contrastar con ensayo; no es una garant\xEDa. Viento sobre el caj\xF3n con C<sub>p</sub> ${re(mn.cp,2)}, ${re(mn.parteExt)} % en la pared exterior y ${re(100-mn.parteExt)} % en la interior. Es distinto del C<sub>p</sub> ${re(rn.CP_PERSIANA,2)} de la persiana, que sirve para elegir su clase seg\xFAn UNE-EN 13659. Admisible: ancho / ${re(mn.limiteViento)} por viento y ancho / ${re(mn.limite)} hacia abajo. La placa de yeso interior, si la hay, cuenta con su peso, su tipo y su grosor total, pegada en toda la cara del caj\xF3n y sin juntas abiertas; si va con pelladas sueltas o sobre perfiles propios, desm\xE1rcala. Supone el revoco sin fisurar y adherido, la rigidez del marco estimada, o la que resulta de la inercia que indiques, y forjado de hormig\xF3n macizo. Hacia abajo cuenta con todas las cintas de las dos T fijadas al forjado y tensas. Con cartelas, cuenta con el hueco superior relleno de espuma y las escuadras calzadas. Hay que confirmarlo antes de ejecutar la obra.`,D0=n=>`${n} cinta${n>1?"s":""}`,WM=n=>`<div class="note mt-s"><b>Fija las ${D0(n)} al forjado</b>, tensas, antes de la espuma y del revoco. Van atornilladas a las dos T, ${n/2} en la interior y ${n/2} en la exterior, cada ${re(qa.paso)} mm. Si en la interior coinciden con una cartela, despl\xE1zalas ${re(kc)} mm. Una cinta floja no sujeta: la flecha crece lo que mida la holgura.</div>`,jM=n=>`<div class="note mt-s"><b>Montaje obligatorio de las cartelas</b><ol>
  <li>Calza el extremo de cada escuadra de OSB contra el forjado con un taco r\xEDgido.</li>
  <li>Rellena de espuma de poliuretano r\xEDgida (compresi\xF3n de 20 kPa o m\xE1s) todo el hueco entre el caj\xF3n y el forjado, sin zonas vac\xEDas. Deja libre solo el sitio de la cartela.</li>
  <li>Sube la cartela por los colisos hasta pegarla al forjado, fija los dos M10, separados 70 mm y con 100 mm de empotramiento, y aprieta los tornillos a las escuadras.</li>
  <li>Afloja los dos M8 de la pieza de pl\xE1stico, b\xE1jala hasta que apoye entera en la carpinter\xEDa (regula ${zi.regula} mm), aprieta los M8 y atorn\xEDllala a la carpinter\xEDa con sus dos tornillos. La espuma no sustituye a esta pieza.</li>
  <li>Pega al final el taco en T de EPS grafitado. Su cabeza de 5 mm debe tapar todo el acero y el OSB, a ras de la pared, sin huecos; despu\xE9s va la placa de yeso.</li>${n.recSup?`
  <li>Recrecido superior: d\xE9jale un paso de 140 mm en cada cartela. La cartela y las escuadras suben por \xE9l hasta el forjado.</li>`:""}${n.recInt?`
  <li>Recrecido interior: deja sin pegar un tramo de 140 mm delante de cada cartela y col\xF3calo al final. Fija tambi\xE9n antes las cintas interiores.</li>`:""}${n.recExt?`
  <li>Recrecido exterior: fija las cintas exteriores antes de pegarlo.</li>`:""}${n.lamina?`
  <li>L\xE1mina ac\xFAstica: se interrumpe 140 mm en cada cartela. Sella las juntas con masilla ac\xFAstica.</li>`:""}</ol></div>`,qM=n=>Wa(n)?`marco con inercia de ${re(n.inercia,1)} cm\u2074 (${(ls[n.inerciaMat]||ls.madera).nombre.toLowerCase()})`:"marco sin inercia v\xE1lida: no se cuenta";function XM(n){if(B("marcoPropio").hidden=n.marco!=="propio",n.marco!=="propio")return;let[e,t]=_i.inercia,i=["alu60","alu70","alu85"].map(s=>mn.marcos[s]&&re(mn.marcos[s].EI/ls.aluminio.E*100)).filter(Boolean);B("inerciaNota").classList.toggle("ko",!Wa(n)),B("inerciaNota").textContent=Wa(n)?`Rigidez que se usa: ${re(ja(n,mn.marcos),1)} kN\xB7m\xB2. Como referencia, las series de 60, 70 y 85 mm de la lista equivalen a ${i.join(", ")} cm\u2074 de aluminio.`:`Escribe un valor entre ${e} y ${t} cm\u2074. Mientras tanto, se calcula sin contar el marco.`}function o0(){Ze&&XM(Ze.cfg),B("flechaNota").innerHTML=N0();let n=B("flecha"),e=Ze&&cs(ds(Ze.cfg)),t=Ze&&!e?io(Ze.cfg):null;if(B("flechaDetalle").hidden=!t||!!t.error,!Ze){n.innerHTML="";return}if(e||!t||t.error){n.innerHTML=`<p class="note">${e?`Flecha no calculada: ${at(e)}.`:t?`Flecha no calculada: ${at(t.error)}.`:"Calculando la flecha\u2026"}</p>`;return}let i=(o,l,c,h)=>`<div class="kpi ${h}"><div class="kpi-l">${o}</div><div class="kpi-v">${l}</div><div class="kpi-s">${c}</div></div>`,s=o=>`admisible ${re(o,1)} mm`,r=qm(t,re(Ze.cfg.L));n.innerHTML=`<div class="kpis">${i("Hacia la vivienda, por viento",`${re(t.dentro,1)} <small>mm</small>`,s(t.limViento),t.dentro<=t.limViento?"ok":"bad")}${i("Hacia abajo, a largo plazo",`${re(t.abajo,1)} <small>mm</small>`,s(t.lim),t.abajo<=t.lim?"ok":"bad")}${i("Cartelas al forjado",t.N,t.N?`${vt.espesor} mm, dos M10 cada una`:"ninguna","")}${i("Cintas al forjado",zc(t),t.cintas.length?`${t.cintas.length} en cada T, tiro hasta ${re(t.tiroCinta)} N`:"no hacen falta","")}</div>
    <div class="per-res mt-s ${t.cumple?"":"ko"}"><b>${t.cumple?`Cumple ${t.N?"con ":""}${hs(t.N)}${t.N?" al forjado":""}`:"Pendiente de revisi\xF3n t\xE9cnica"}</b>${t.cumple?"":`<br>${at(r.charAt(0).toUpperCase()+r.slice(1))}.`}</div>${t.cintas.length?WM(zc(t)):""}${t.N?jM(Ze.cfg):""}`,B("flechaDatos").innerHTML=[["Rigidez del marco de la ventana",ja(Ze.cfg,mn.marcos)?`${re(ja(Ze.cfg,mn.marcos),1)} kN\xB7m\xB2${Ze.cfg.marco==="propio"?", con la inercia indicada":", estimada"}`:"no se cuenta"],["Presi\xF3n de viento sobre el caj\xF3n",`${re(t.presion)} Pa`],["Si todo el viento fuera a la pared exterior",`${re(t.exterior,1)} mm`],["Si todo el viento fuera a la pared interior",`${re(t.interior,1)} mm`],["Hacia abajo, inicial",`${re(t.inicial,2)} mm`],["Hacia abajo, si no se fijan las cintas",`${re(t.abajoSin,1)} mm`],...Ze.cfg.revoco>0?[["Tracci\xF3n en el revoco",`${re(t.revoco,2)} de ${re(mn.revocoResistencia,1)} MPa`]]:[],...Yt(Ze.cfg)?[["Placa de yeso",`${re(Yt(Ze.cfg).espesorTotal,1)} mm, colabora pegada`],["Tracci\xF3n en la placa de yeso",`${re(t.placa,2)} de ${re(Bc(Yt(Ze.cfg),mn),2)} MPa`]]:[],...t.N?[["Cartela",`${vt.ancho} \xD7 ${re(t.fondo,1)} \xD7 ${re(t.alto)} mm, acero S235`],["Empuje por cartela",`${re(t.empuje)} de ${re(t.empujeMax)} N`],["Tracci\xF3n por anclaje M10",`${re(t.traccion,1)} de ${re(t.Nrd,1)} kN`]]:[]].map(([o,l])=>`<tr><th>${o}</th><td>${l}</td></tr>`).join("");let a=qn.get(yi(Ze.cfg));B("mecanica").hidden=!a,a&&O0(a.dibujo,t)}function O0(n,e){let t=n.campo,i=e.zCartelas.map(a=>({z:a,tipo:"cartela"})),s=U0(e).map(a=>({z:a,tipo:"cinta"})),r=(a,o,l)=>a?`<span><i class="${l}"></i>${o}</span>`:"";ad(B("gViento"),{titulo:"Hacia la vivienda, por viento",con:Ha(t,"viento",0),sin:e.N?Ha(t,"vientoSin",0):null,nombreCon:e.N?"Con cartelas":"Sin cartelas",nombreSin:"Sin cartelas",lim:e.limViento,luz:t.luz,marcas:i,leyenda:r(e.N,"cartela","m-car"),tip:B("tip")}),ad(B("gPeso"),{titulo:"Hacia abajo, a largo plazo",con:Ha(t,"peso",1),sin:s.length?Ha(t,"pesoSin",1):null,nombreCon:s.length?"Con cintas":"Sin cintas",nombreSin:"Sin cintas",lim:e.lim,luz:t.luz,marcas:s,leyenda:r(s.length,"cinta","m-cin"),tip:B("tip")}),$m(B("gUso"),[{nombre:"Flecha por viento",valor:e.dentro,max:e.limViento,unidad:"mm",d:1},{nombre:"Flecha hacia abajo",valor:e.abajo,max:e.lim,unidad:"mm",d:1},...Ze.cfg.revoco>0?[{nombre:"Tracci\xF3n en el revoco",valor:e.revoco,max:mn.revocoResistencia,unidad:"MPa",d:2}]:[],...Yt(Ze.cfg)?[{nombre:"Tracci\xF3n en la placa",valor:e.placa,max:Bc(Yt(Ze.cfg),mn),unidad:"MPa",d:2}]:[],...e.N?[{nombre:"Empuje en la cartela",valor:e.empuje,max:e.empujeMax,unidad:"N",d:0},{nombre:"Tiro del anclaje M10",valor:e.traccion,max:e.Nrd,unidad:"kN",d:1}]:[]]),od(B("secViento"),n,n.u,"Viento"),od(B("secPeso"),n,n.uPeso,"Peso, a largo plazo")}var U0=n=>(n.cintas||[]).map(e=>{let t=n.zCartelas.find(i=>Math.abs(i-e)<kc);return t===void 0?e:t+(t>n.luz/2?1:-1)*kc}),l0;window.addEventListener("resize",()=>{clearTimeout(l0),l0=setTimeout(()=>{let n=Ze&&qn.get(yi(Ze.cfg));n&&n.dibujo&&O0(n.dibujo,n.resumen)},150)});function Md(){let n=Ze&&!cs(ds(Ze.cfg))?qn.get(yi(Ze.cfg)):null,e=!!(n&&n.dibujo),t=document.querySelector("input[name=sim]:checked").value;document.querySelectorAll("input[name=sim]").forEach(a=>{a.value&&(a.disabled=!e)});let i=t==="viento"?e&&n.resumen.N>0:e&&n.resumen.cintas.length>0,s=B("simSin").checked&&i;if(B("simSin").disabled=!i,B("simSinTxt").textContent=t==="peso"?"Ver sin fijar las cintas":"Ver sin cartelas",B("simFila").hidden=!t||!e,!t||!e){bi.simular(null);return}let r=bi.simular({campo:n.dibujo.campo,caso:t,sin:s,testero:Ze.cfg.testero});B("simMax").textContent=`${re(r.max,r.max<1?2:1)} mm`,B("simEsc").textContent=`Movimiento dibujado \xD7${re(r.escala)}`}var YM="../An%C3%A1lisis%20viento%20persianas.html",ZM=Object.keys(rn.SISTEMAS).sort((n,e)=>rn.SISTEMAS[e].tipo.localeCompare(rn.SISTEMAS[n].tipo)||n.localeCompare(e));B("perSistema").innerHTML=["PUR","EX"].map(n=>`<optgroup label="${n==="PUR"?"Conformadas (CONF)":"Extrusionadas (EXTR)"}">${ZM.filter(e=>rn.SISTEMAS[e].tipo===n).map(e=>{let t=rn.SISTEMAS[e];return`<option value="${e}">${e} \xB7 cobertura ${t.cobertura} mm${t.densidad==="AD"?" \xB7 alta densidad":""}</option>`}).join("")}</optgroup>`).join("");B("perEje").innerHTML=rn.EJES.map(n=>`<option value="${n}">\xD8 ${n} mm</option>`).join("");B("vientoZona").innerHTML=Object.entries(rn.VB_ZONA).map(([n,e])=>`<option value="${n}">${n} \xB7 vb ${e} m/s</option>`).join("");B("vientoEntorno").innerHTML=Object.entries(Om).map(([n,e])=>`<option value="${n}">${at(e)}</option>`).join("");function Ed(){B("perSistema").value=gt.sistema,B("perEje").value=String(gt.eje),B("vientoOn").checked=gt.on,B("vientoZona").value=gt.zona,B("vientoEntorno").value=gt.entorno,B("vientoAltura").value=gt.altura,Ad()}function Ad(){B("vientoOpciones").classList.remove("off")}function JM(){let n=JSON.stringify(gt),e=Number(B("vientoAltura").value);gt=Ka({...gt,sistema:B("perSistema").value,eje:B("perEje").value,on:B("vientoOn").checked,zona:B("vientoZona").value,entorno:B("vientoEntorno").value,altura:B("vientoAltura").value.trim()!==""&&e>=Bi.altura[0]&&e<=Bi.altura[1]?e:gt.altura}),Ad(),JSON.stringify(gt)!==n&&(_d(),tt.length&&Xn())}var F0={ok:"ok",panos:"aviso",consultar:"aviso","no-cabe":"ko"};function B0(n){if(!n)return"";let e=n.clase?`clase ${n.clase}`:"por debajo de V2 (se comprueba con V2)";return n.fuera?`${e} \xB7 alto fuera de la tabla ensayada: consultar`:`${e} \xB7 ancho m\xE1x. por pa\xF1o ${re(n.anchoMax)} mm \u2192 ${n.panos===1?"1 pa\xF1o":`${n.panos} pa\xF1os (gu\xEDa intermedia)`}`}var Td=n=>n?`${n.sistema} con eje \xD8 ${n.eje} (rollo \xD8 ${re(n.D)} mm)`:"ning\xFAn sistema de la tabla cumple: consultar";function KM(n){if(!n)return'<div class="per-chip">Persiana: sin alto del hueco</div>';let e=n.viento,t=`${at(n.sistema)} \xD8${n.eje} \xB7 rollo \xD8 ${re(n.D)}/${re(n.camara)} mm${n.cabe?"":" NO CABE"}${e?` \xB7 viento ${e.clase||"< V2"}${e.fuera?": consultar":e.panos>1?`: ${e.panos} pa\xF1os`:""}`:""}`;return`<div class="per-chip ${F0[n.estado]}">Persiana: ${t}${n.estado!=="ok"?` \xB7 alternativa: ${at(Td(n.alternativa))}`:""}</div>`}function QM(n,e){let t=[["Persiana (referencia)",`${at(gt.sistema)} \xB7 eje \xD8 ${gt.eje} mm${zs(e.alto)?` \xB7 alto ${re(e.alto)} mm`:" \xB7 sin alto del hueco"}`]];if(!n)return t;t.push(["Rollo de la persiana subida",`\xD8 \u2248 ${re(n.D)} mm = \u221A(eje\xB2 + k \xB7 alto) \xB7 m\xE1ximo \xD8 ${re(n.camara,1)} mm \xB7 ${n.cabe?"cabe":'<b class="ko">NO CABE</b>'}`]);let i=n.viento;return t.push(["Viento (UNE-EN 13659 \xB7 CTE DB-SE-AE)",i?`zona ${i.zona} (vb ${i.vb} m/s), entorno ${i.entorno}, z ${re(i.altura,1)} m \u2192 p \u2248 ${re(Math.round(i.pa))} Pa \xB7 ${B0(i)}`:"sin comprobar"]),n.estado!=="ok"&&t.push(["Alternativa que cumple",at(Td(n.alternativa))]),t}function e1(n){r1(n);let e=yd(Ee),{D:t,Dmax:i}=Uc(e),s=Vi(n),r=i<=s;B("ventanaFila").classList.toggle("off",!vi.on),B("ventanaCierreTxt").textContent=`${Math.round(vi.cierre*100)} %`,B("rolloInfo").className="obra-info"+(r?"":" ko"),B("rolloInfo").textContent=`${gt.sistema} \xB7 eje \xD8 ${gt.eje} \xB7 alto ${re(e.alto)} mm${zs(Ee.alto)?"":" (sin alto del hueco: valor de simulaci\xF3n)"}: rollo subido \xD8 \u2248 ${re(i)} mm \xB7 m\xE1ximo \xD8 ${re(s,1)} mm${nh(n)?", por el apoyo de madera":""}${r?" \xB7 cabe":" \xB7 NO CABE"} (ahora \xD8 \u2248 ${re(t)} mm).`;let a=Kc(Ee,n),o;if(!a)o=`<p class="note">Indica el alto del hueco (${re(Bi.alto[0])} a ${re(Bi.alto[1])} mm) para comprobar el rollo${gt.on?" y el viento":""} de esta l\xEDnea.</p>`;else{let l=a.viento,c=F0[a.estado],h={ok:"Cumple",panos:`Necesita ${l&&l.panos} pa\xF1os`,consultar:"Consultar al fabricante","no-cabe":"El rollo no cabe"}[a.estado];o=`<div class="per-res ${c}"><b>${h}</b> <small>\xB7 l\xEDnea en edici\xF3n, hueco ${re(a.ancho)} \xD7 ${re(a.alto)} mm</small>
      <ul><li>Rollo subido: \xD8 \u2248 ${re(a.D)} mm (${at(a.sistema)}, eje \xD8 ${a.eje}) \xB7 m\xE1ximo \xD8 ${re(a.camara,1)} mm \xB7 ${a.cabe?"cabe":"<b>no cabe</b>"}</li>
      ${l?`<li>Viento: p \u2248 ${re(Math.round(l.pa))} Pa (vb ${l.vb} m/s \xB7 c<sub>e</sub> ${re(l.ce,2)} \xB7 C<sub>p</sub> ${re(rn.CP_PERSIANA,2)} \xB7 z ${re(l.altura,1)} m) \u2192 ${B0(l)}</li>`:""}
      ${a.estado!=="ok"?`<li>Alternativa: ${at(Td(a.alternativa))}</li>`:""}</ul></div>`}B("persianaRes").innerHTML=o,B("vientoNota").textContent=gt.on?"Zona seg\xFAn el mapa de la Figura D.1 del CTE (por ejemplo, Bilbao, A Coru\xF1a y Barcelona: C; Zaragoza, Murcia y Vigo: B; Madrid, Sevilla y Val\xE8ncia: A). Ancho m\xE1ximo por pa\xF1o seg\xFAn las tablas del sistema.":"Sin marcar la casilla, de la persiana solo se comprueba que el rollo cabe. La zona, el entorno y la altura se usan siempre para la flecha del caj\xF3n."}function t1(){let n=gt;return`<p class="note"><b>Persiana:</b> ${at(n.sistema)}, eje \xD8 ${n.eje} mm; rollo \xD8 = \u221A(eje\xB2 + k \xB7 alto). ${n.on?`<b>Viento</b> (orientativo, no cambia el precio): zona ${n.zona} (vb ${rn.VB_ZONA[n.zona]} m/s), entorno ${n.entorno}, altura del hueco m\xE1s alto ${re(n.altura,1)} m, C<sub>p</sub> ${re(rn.CP_PERSIANA,2)}; clase seg\xFAn UNE-EN 13659 y ancho m\xE1ximo por pa\xF1o seg\xFAn las tablas del sistema. El fabricante de la persiana debe confirmar el sistema.`:"Resistencia al viento no comprobada."}</p>`}document.addEventListener("click",n=>{let e=n.target.closest("#lnkViento");if(!e)return;let i=(tt.length?tt.map((r,a)=>({c:r.cfg,ref:r.cfg.referencia||`L\xEDnea ${a+1}`})):[{c:Ee,ref:Ee.referencia||"Hueco"}]).filter(r=>zs(r.c.alto)&&r.c.ancho>0).map(r=>({ref:r.ref,planta:+(gt.altura/rn.ALTURA_PLANTA).toFixed(3),ancho:r.c.ancho,alto:r.c.alto})),s={zona:gt.on?gt.zona:null,aspereza:gt.entorno,altura:gt.altura,sistema:gt.sistema,eje:gt.eje,huecos:i};e.href=`${YM}#presupuestador=${encodeURIComponent(JSON.stringify(s))}`});B("vientoOn").addEventListener("change",Ad);var xd=(n=Ee)=>yh(n,et),$s=n=>re(Math.round(n));function n1(n){let e=nr(n,Ee,xd()),t;if(!e.fiable)t=`<div class="kpi"><div class="kpi-l">D<sub>n,e,A</sub> estimado</div><div class="kpi-v">no estimable</div></div>
    <p class="note">La pared interior sola pesa \u2248 ${re(e.mInf,1)} kg/m\xB2: por debajo de ${re(5)} kg/m\xB2 la ley de masa no es aplicable. Marca la placa de yeso o a\xF1ade la l\xE1mina ac\xFAstica para obtener una referencia.</p>`;else{let i="";if(!e.lamina)try{let s=li({...Ee,lamina:5}),r=nr(s,Ee,xd());i=` \xB7 con l\xE1mina ac\xFAstica de 5 mm \u2248 ${$s(r.Dne)} dB`}catch{}t=`<div class="kpi"><div class="kpi-l">D<sub>n,e,A</sub> estimado</div><div class="kpi-v">\u2248 ${$s(e.Dne)} <small>dB</small></div><div class="kpi-s">solo referencia</div></div>
    <p class="note">Pared interior: R<sub>A</sub> \u2248 ${$s(e.RA)} dBA (franja inferior ${re(e.mInf,1)} kg/m\xB2 \u2192 ${$s(e.rInf)} dBA; franja superior sin l\xE1mina ${re(e.mSup,1)} kg/m\xB2 \u2192 ${$s(e.rSup)} dBA) \xB7 cara interior ${re(e.S,2)} m\xB2${i}.</p>`}return B("acustica").innerHTML=t+`<div class="warn aviso-ac"><b>Solo como referencia.</b> ${at(xf)}${e.pyl?"":" Sin la placa de yeso el valor es todav\xEDa menos fiable."}</div>`,e}function z0(n,e){let t=_f(n,e,et);return{Dne:t.acustica&&t.acustica.fiable?t.acustica.Dne:null,co2:t.co2?t.co2.co2:NaN}}var k0=n=>`<span title="Dn,e,A estimado por ley de masa: solo referencia">${n.Dne===null?"D<sub>n,e,A</sub> no estimable":`D<sub>n,e,A</sub> \u2248 ${$s(n.Dne)} dB`}</span><br>${Number.isFinite(n.co2)?`${re(n.co2,1)} kg CO\u2082e/ud`:"CO\u2082 \u2014"}`,$0=(n,e)=>n>0?`<p class="note">Huella de producci\xF3n del presupuesto (A1-A3, cuna a puerta): <b>\u2248 ${re(n,0)} kg CO\u2082e</b>${e?"":" (sin las l\xEDneas con error)"}. Factores gen\xE9ricos (EPS 3,50 \xB7 OSB 0,418 \xB7 acero galvanizado 2,70 \xB7 l\xE1mina ac\xFAstica 1,51 kg CO\u2082e/kg); no incluye placa de yeso, cola, tornillos, embalaje ni transporte. Atenuaci\xF3n D<sub>n,e,A</sub>: estimaci\xF3n por ley de masa, solo referencia; no sustituye a un ensayo.</p>`:"";function i1(n,e){let t=Pn(n,0);return`2 \xD7 OSB ${ht.e} mm, ${re(t.ancho,1)} mm de ancho y ${[...new Set([e.apoyoIzq,e.apoyoDer])].map(i=>re(i+t.largo)).join(" / ")} mm de largo \xB7 ${t.cabe?`saliente central de ${re(t.centro,1)} \xD7 ${ht.saliente} mm y dos rebajes de ${ht.rebaje} mm para la persiana`:'<b class="ko">sin saliente: la abertura es demasiado estrecha para los dos rebajes</b>'}`}function s1(n){let e=Hr(n.P,n.L,n.grande);if(!(e>n.H))return"";try{let t=Vi(li({...Ee,H:e}));return` Con ${re(e)} mm de alto admite un rollo de \xD8 ${re(t,1)} mm.`}catch{return""}}function r1(n){let e=Pn(n,0);B("salidaNota").innerHTML=`Dos tableros OSB de ${ht.e} mm, uno en cada extremo, hacen de apoyo sobre las jambas. ${e.cabe?`Su parte central sobresale ${ht.saliente} mm hacia el hueco para atornillar la tapa de registro. La pieza es la misma en las dos opciones.`:"<b>En esta secci\xF3n no caben los dos rebajes y el saliente: consulta con el taller.</b>"}${nh(n)?` <b>El saliente limita el rollo a \xD8 ${re(Vi(n),1)} mm</b>, frente a los ${re(n.rollo.D,1)} mm de la c\xE1mara.${s1(n)}`:""}${In(Ee)==="int"?" Con la persiana por dentro, la tapa queda en el lado de la calle: comprueba que se puede abrir.":""}`}function a1(n,e){let t=e.medidas,i=Ee,s=En(et,i.material),r=[["Tipo",n.catalogo?"Cat\xE1logo":`${vd(i)} \xB7 requiere revisi\xF3n t\xE9cnica`],["Dimensiones (P \xD7 H \xD7 L)",`${re(n.P,1)} \xD7 ${re(n.H,1)} \xD7 ${re(t.longitud)} mm`],["Recrecidos",qs(i)?`${at(zn.nombre)} \u03BB ${re(zn.lambda,3)}: ${bd(i)} mm \xB7 ${re(t.volRecrecido,4)} m\xB3 \xB7 secci\xF3n total ${re(n.envolvente.ancho,1)} \xD7 ${re(n.envolvente.alto,1)} mm`:"sin recrecidos"],["Hueco / apoyos",`${i.ancho} mm \xB7 izq. ${i.apoyoIzq} mm \xB7 der. ${i.apoyoDer} mm`],["Pared interior (m\xEDnimo frente al rollo)",`${re(n.L,1)} mm`],["Pared exterior (m\xEDnimo frente al rollo)",`${re(n.ext,1)} mm`],["Tapa superior",`${re(n.formato.tapa)} mm \xB7 ${re(n.formato.sup)} mm como m\xEDnimo sobre el rollo`],["\xD8 c\xE1mara del rollo",`${re(n.rollo.D,1)} mm`],["Abertura inferior entre paredes",`${re(n.b-n.a,1)} mm`],["Material",`${s.nombre} \xB7 \u03BB ${re(s.lambda,3)} W/(m\xB7K)`],["Testeros",`2 \xD7 OSB ${i.testero} mm`],["Apoyos laterales de madera",i1(n,i)],["Salida de la persiana",Js[In(i)]],["Volumen de EPS",`${re(t.volEPS,4)} m\xB3`],["Premarco",n.premarco?`${at(n.premarco.nombre)} \xB7 ${re(n.premarco.D,1)} \xD7 ${re(n.premarco.H,1)} mm \xB7 alojamiento ${re(n.premarco.xP,1)} \xD7 ${re(n.premarco.yP,1)} mm en la base de la pared interior \xB7 sustituye al perfil T interior \xB7 de obra, no se suministra`:"sin premarco"],["L\xE1mina ac\xFAstica (cara del rollo, pared interior)",i.lamina?`${at(Ja.nombre)} ${i.lamina} mm \xB7 ${re(t.m2Lamina,3)} m\xB2 \xB7 \u03BB ${re(Ja.lambda,3)}`:"sin l\xE1mina"],["Atenuaci\xF3n ac\xFAstica (referencia, no ensayada)",(()=>{let a=nr(n,i,xd(i));return a.fiable?`D<sub>n,e,A</sub> \u2248 ${$s(a.Dne)} dB (estimaci\xF3n por ley de masa)`:"no estimable sin placa de yeso ni l\xE1mina"})()],["Huella de CO\u2082 (A1-A3, por caj\xF3n)",(()=>{try{let a=So(n,i,et);return`\u2248 ${re(a.co2,1)} kg CO\u2082e \xB7 ${re(a.kg,2)} kg de material (${a.filas.map(o=>`${at(o.nombre.split(" (")[0])} ${re(o.kg,2)} kg`).join(" \xB7 ")}). Factores gen\xE9ricos; detalle y fuentes en la Calculadora de CO\u2082`}catch{return"\u2014"}})()],...QM(Kc(i,n),i),["Flecha del caj\xF3n (estimaci\xF3n, sin ensayo)",I0(i)],["Cara interior",Yt(i)?`placa de yeso ${Yt(i).texto} \xB7 ${re(Yt(i).masa,1)} kg/m\xB2 \xB7 \u03BB ${re(Yt(i).lambda,2)} (obra; solo para el c\xE1lculo, no se suministra)`:"sin placa"]];B("datos").innerHTML=r.map(([a,o])=>`<tr><th>${a}</th><td>${o}</td></tr>`).join("")}function V0(n,e){let t=En(et,n.material);return`${n.personalizada?`<span class="badge">${vd(n)}</span> `:""}P ${re(n.P,1)} \xB7 H ${re(n.H,1)} \xB7 pared int. ${re(n.L,1)} mm<br>
    <small>L ${re(n.ancho+n.apoyoIzq+n.apoyoDer)} mm (hueco ${n.ancho}${zs(n.alto)?` \xD7 ${n.alto}`:""} + ${n.apoyoIzq}/${n.apoyoDer}) \xB7 ${at(t.nombre)} \xB7 testeros ${n.testero} mm \xB7 persiana ${In(n)==="int"?"por dentro":"por fuera"}${qs(n)?` \xB7 recrecidos ${bd(n)} mm`:""}${n.lamina?` \xB7 l\xE1mina ac\xFAstica ${n.lamina} mm`:""}${n.premarco?` \xB7 sobre premarco ${at(IM(n.premarco))}`:""}${Yt(n)?` \xB7 PYL ${Yt(n).texto} (c\xE1lculo)`:""}${n.marco==="propio"?` \xB7 ${qM(n)}`:""}</small>${e===void 0?"":KM(e)}${$M(n)}`}function wd(n){try{let e=li(n.cfg);return{sec:e,pre:_o(e,Sd(n.cfg),et),err:vo(n.cfg,et.limites),per:Kc(n.cfg,e)}}catch(e){return{err:[e.message]}}}function Xn(){if(B("nLineas").textContent=tt.length?`${tt.length} l\xEDnea${tt.length>1?"s":""}`:"",["btnTermTodas","btnDxfTodas","btnIfcTodas","btnAislanthermTodas","btnImprimir","btnExportar","btnVaciar"].forEach(r=>{B(r).disabled=!tt.length}),!tt.length){B("lineas").innerHTML='<p class="note">Todav\xEDa no hay l\xEDneas. Configura un caj\xF3n y pulsa \xABA\xF1adir al presupuesto\xBB. Puedes a\xF1adir tantas como ventanas tenga la obra.</p>',eo();return}let n=[],e='<div class="tabla-scroll"><table class="t lineas"><tr><th>#</th><th>Referencia</th><th>Configuraci\xF3n</th><th>T\xE9rmica</th><th title="Atenuaci\xF3n ac\xFAstica estimada (ley de masa, solo referencia) y huella de producci\xF3n A1-A3 por caj\xF3n">Ac\xFAstica \xB7 CO\u2082</th><th class="r">Cant.</th><th class="r">Precio ud.</th><th class="r">Importe</th><th></th></tr>',t=0,i=!0;tt.forEach((r,a)=>{let{sec:o,pre:l,err:c,per:h}=wd(r);l&&!c.length&&n.push(l.base);let p=o&&!c.length?z0(o,r.cfg):null;p&&Number.isFinite(p.co2)?t+=p.co2*r.cfg.cantidad:i=!1;let f=r.termico&&Gs(r.cfg)===r.termico.clave?r.termico:zr(r.cfg)||null,g=f?`<span class="${f.cumpleFRsi?"":"ko"}">U ${sn(f.U,3)}<br>f<sub>Rsi</sub> ${sn(f.fRsi,3)}</span>${E0(r.cfg,f)}`:`<button class="btn btn-out btn-xs" data-acc="term" data-i="${a}" type="button">Calcular</button>`;e+=`<tr class="${Rn===a?"editando":""}"><td>${a+1}</td><td>${at(r.cfg.referencia)||"\u2014"}</td><td>${V0(r.cfg,h)}${c.length?`<div class="ko">${at(c.join(" \xB7 "))}</div>`:""}</td>
      <td class="term">${g}</td><td class="term">${p?k0(p):"\u2014"}</td><td class="r">${r.cfg.cantidad}</td><td class="r">${l?Ft(l.unidad)+L0(l):"\u2014"}</td><td class="r"><b>${l?Ft(l.base):"\u2014"}</b></td>
      <td class="acc"><button class="btn btn-out btn-xs" data-acc="editar" data-i="${a}" type="button">Editar</button><button class="btn btn-out btn-xs" data-acc="dup" data-i="${a}" type="button">Duplicar</button><button class="btn btn-out btn-xs" data-acc="dxf" data-i="${a}" type="button">DXF</button><button class="btn btn-out btn-xs" data-acc="ifc" data-i="${a}" type="button">BIM</button><button class="btn btn-out btn-xs" data-acc="informe" data-i="${a}" type="button">Informe</button><button class="btn btn-out btn-xs del" data-acc="borrar" data-i="${a}" type="button" aria-label="Eliminar l\xEDnea ${a+1}">\u2715</button></td></tr>`});let s=yo(n,et);e+=`<tr class="subt"><td colspan="7">Base imponible</td><td class="r">${Ft(s.base)}</td><td></td></tr>
        <tr class="subt"><td colspan="7">IVA ${re(et.iva*100)} %</td><td class="r">${Ft(s.iva)}</td><td></td></tr>
        <tr class="total"><td colspan="7">TOTAL</td><td class="r">${Ft(s.total)}</td><td></td></tr></table></div>
        ${$0(t,i)}`,B("lineas").innerHTML=e,eo(),kM()}function o1(){if(!Ze)return;let n=zr(Ze.cfg),e={cfg:{...Ze.cfg},termico:n?{...n,clave:Gs(Ze.cfg)}:null,flecha:kr(Ze.cfg)};Rn!==null?(tt[Rn]={...tt[Rn],...e},Ht(`L\xEDnea ${Rn+1} actualizada`),Xs()):(tt.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),...e}),Ht(`L\xEDnea ${tt.length} a\xF1adida al presupuesto`),B("referencia").value=""),ki(),Xn(),Gt()}function l1(n){Rn=n,Ee={...js(),...tt[n].cfg},to(),B("modoEdicion").hidden=!1,B("modoEdicion").innerHTML=`Editando la <b>l\xEDnea ${n+1}</b>${tt[n].cfg.referencia?" \xB7 "+at(tt[n].cfg.referencia):""}`,B("btnAnadir").textContent=`Guardar cambios en la l\xEDnea ${n+1}`,B("btnCancelar").hidden=!1,Gt({reencuadrar:!0}),Xn(),window.scrollTo({top:0,behavior:"smooth"})}function Xs(){Rn=null,B("modoEdicion").hidden=!0,B("btnAnadir").textContent="A\xF1adir al presupuesto",B("btnCancelar").hidden=!0,Xn()}B("lineas").addEventListener("click",async n=>{let e=n.target.closest("button[data-acc]");if(!e)return;let t=Number(e.dataset.i),i=tt[t];if(e.dataset.acc==="editar")l1(t);else if(e.dataset.acc==="dup")tt.splice(t+1,0,{...JSON.parse(JSON.stringify(i)),id:Date.now().toString(36)}),ki(),Xn(),Ht(`L\xEDnea ${t+1} duplicada`);else if(e.dataset.acc==="borrar"){if(!confirm(`\xBFEliminar la l\xEDnea ${t+1}${i.cfg.referencia?" ("+i.cfg.referencia+")":""}?`))return;tt.splice(t,1),Rn===t?Xs():Rn!==null&&Rn>t&&Rn--,ki(),Xn()}else if(e.dataset.acc==="dxf")Cd([{cfg:i.cfg,titulo:`L\xEDnea ${t+1}`}]);else if(e.dataset.acc==="ifc")Rd([{cfg:i.cfg,titulo:`L\xEDnea ${t+1}`}]);else if(e.dataset.acc==="term"){e.disabled=!0,e.textContent="\u2026";try{await no(i.cfg)}catch(s){Ht("Error: "+s.message)}Xn(),Qa()}else e.dataset.acc==="informe"&&W0(i.cfg,`L\xEDnea ${t+1}`)});async function c1(){let n=B("btnTermTodas");n.disabled=!0;try{for(let e=0;e<tt.length;e++)if(!zr(tt[e].cfg)){n.textContent=`Calculando ${e+1}/${tt.length}\u2026`;try{await no(tt[e].cfg)}catch(t){Ht(`L\xEDnea ${e+1}: ${t.message}`)}}}finally{n.textContent="Calcular t\xE9rmica de todas",n.disabled=!1,Xn(),Qa()}}function so(n,e,t){let i=document.createElement("a");i.href=URL.createObjectURL(new Blob([e],{type:t})),i.download=n,document.body.appendChild(i),i.click(),setTimeout(()=>{URL.revokeObjectURL(i.href),i.remove()},1e3)}var Jc=n=>(n||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^\w-]+/g,"_").slice(0,30);function Cd(n){let e=n.map(({cfg:s,titulo:r})=>({sec:li(s),cfg:{...s,fecha:h0(),catalogoPlacas:us},titulo:r})),t,i;if(e.length===1){let{sec:s,cfg:r,titulo:a}=e[0];i=e[0].titulo?dh(e):rf(s,r),t=`cajon_tunel_${s.grande?"GF_":""}P${s.P}_L${s.L}_H${s.H}${qs(r)?`_R${r.recSup||0}-${r.recInt||0}-${r.recExt||0}`:""}_${r.ancho+r.apoyoIzq+r.apoyoDer}mm${r.referencia?"_"+Jc(r.referencia):""}${a?"_"+Jc(a):""}.dxf`}else i=dh(e),t=`presupuesto_cajon_tunel_${e.length}_lineas.dxf`;so(t,sf(i),"application/dxf"),Ht(`DXF descargado: ${t}`)}function Rd(n){let e=n.map(({cfg:a,titulo:o})=>{let l=li(a),c=En(et,a.material);return{sec:l,cfg:a,pre:_o(l,a,et),termico:zr(a),titulo:o,matEPS:{nombre:c.nombre,lambda:c.lambda,densidad:c.densidad},matRec:{nombre:zn.nombre,lambda:zn.lambda,densidad:zn.densidad},lamina:Ja,placa:Yt(a),persiana:Kc(a,l),cp:rn.CP_PERSIANA}}),t=e.filter(a=>!a.termico).length,i=e[0].cfg,s=e[0].sec,r=e.length===1?`cajon_tunel_${s.grande?"GF_":""}P${s.P}_L${s.L}_H${s.H}_${i.ancho+i.apoyoIzq+i.apoyoDer}mm${i.referencia?"_"+Jc(i.referencia):""}${e[0].titulo?"_"+Jc(e[0].titulo):""}.ifc`:`presupuesto_cajon_tunel_${e.length}_lineas.ifc`;so(r,of(e,{nombreArchivo:r,condiciones:Xt,nucleo:qc}),"application/x-step"),Ht(`BIM descargado: ${r}${t?` \xB7 ${t===1&&e.length===1?"sin":t+" sin"} resultados t\xE9rmicos (calcula antes para incluirlos)`:""}`)}function G0(n){return i0(n.map(({cfg:e,titulo:t})=>({nombre:`${t?t+" \xB7 ":""}${e.referencia?e.referencia+" \xB7 ":""}P${e.P} L${e.L} H${e.H}${qs(e)?` \xB7 rec. ${e.recSup||0}/${e.recInt||0}/${e.recExt||0}`:""}`,modelo:S0(e),ti:Xt.ti,te:Xt.te})))}function H0(n){let e=JSON.stringify(G0(n));try{localStorage.setItem(MM,e)}catch{so("Aislantherm_v2_cajon.json",e,"application/json"),Ht("No se pudo pasar directamente: abre el .json descargado en Aislantherm v2");return}window.open(EM,"_blank")}function Id(n,e){B("impresion").className="impresion "+e,B("impresion").innerHTML=n,setTimeout(()=>window.print(),60)}var Pd=n=>`<div class="f-cab"><span class="logo">AISLAN<b>TECH</b></span><div><b>${n}</b><br>${h0()}</div></div>`;async function W0(n,e=""){Ht("Preparando el informe t\xE9rmico\u2026");let t;try{t=await no(n)}catch(h){Ht("Error en el c\xE1lculo: "+h.message);return}let i=t.resumen,s=li(n),r=En(et,n.material),a=document.createElement("canvas");a.width=1100,a.height=900,md(a,t.r,t.modelo,Xt);let o=t.r,l=Object.values(t.modelo.materiales),c=`${Pd("Informe t\xE9rmico \xB7 caj\xF3n t\xFAnel a medida")}
  <h3>${at(e)}${n.referencia?" \xB7 "+at(n.referencia):""}</h3>
  <p>${s.catalogo?"Secci\xF3n de cat\xE1logo":`<b>${s.grande?"Secci\xF3n de gran formato (pared exterior \xD7 1,8 y tapa \xD7 1,5)":"Secci\xF3n personalizada"} (pendiente de revisi\xF3n t\xE9cnica)</b>`}: profundidad ${re(s.P,1)} mm, altura ${re(s.H,1)} mm, pared interior ${re(s.L,1)} mm, \xD8 c\xE1mara del rollo ${re(s.rollo.D,1)} mm. Longitud ${re(n.ancho+n.apoyoIzq+n.apoyoDer)} mm.${qs(n)?` Recrecidos de ${at(zn.nombre)} (\u03BB ${re(zn.lambda,3)}): ${bd(n)} mm; secci\xF3n total ${re(s.envolvente.ancho,1)} \xD7 ${re(s.envolvente.alto,1)} mm.`:""}</p>
  <div class="kpis imp">${A0(i)}<div class="kpi"><div class="kpi-l">L<sup>2D</sup></div><div class="kpi-v">${sn(i.L2D,4)} <small>W/(m\xB7K)</small></div></div></div>
  <div class="f-g"><img src="${a.toDataURL("image/png")}" alt="Campo de temperaturas"><div>${Mo(s,n,us)}</div></div>
  <h3>Materiales</h3>
  <table class="t">${l.map(h=>`<tr><th>${at(h.nombre)}</th><td>${h.kind==="solid"?"\u03BB = "+re(h.k,3)+" W/(m\xB7K)":h.kind==="cav_vent"?"ambiente exterior, Rs = 0,13 m\xB2K/W":h.kind==="cav_slight"?"2 \xB7 \u03BBeq (ISO 10077-2)":"\u03BBeq seg\xFAn ISO 10077-2 (cavidad no ventilada)"}</td></tr>`).join("")}</table>
  <h3>Condiciones y m\xE9todo</h3>
  <table class="t">
    <tr><th>Temperaturas</th><td>\u03B8i = ${Xt.ti} \xB0C \xB7 \u03B8e = ${Xt.te} \xB0C</td></tr>
    <tr><th>U (ISO 10077-2)</th><td>Rsi = 0,13 \xB7 Rse = 0,04 m\xB2K/W \xB7 U = L2D / altura de la cara interior (${re(s.envolvente.alto,1)} mm)</td></tr>
    <tr><th>fRsi (ISO 13788)</th><td>Rsi = 0,25 m\xB2K/W \xB7 criterio fRsi \u2265 ${re(Xt.fRsiMin,2)}</td></tr>
    <tr><th>Contornos</th><td>Cara interior: ${Yt(n)?`placa de yeso ${at(Yt(n).texto)}, \u03BB ${re(Yt(n).lambda,2)}`:"EPS sin placa"} (Rsi) \xB7 cara exterior (Rse) \xB7 base y coronaci\xF3n adiab\xE1ticas (caj\xF3n aislado)</td></tr>
    <tr><th>C\xE1lculo</th><td>Diferencias finitas 2D, gradiente conjugado \xB7 resoluci\xF3n ${i.res||Xt.resolucion} \xB7 convergencia ${i.convergido?"OK":"NO"} (balance U ${o.conv.U.balance.toExponential(1)}) \xB7 independencia de malla \u0394L2D ${i.malla!==null?sn(i.malla*100,2)+" %":"\u2014"} (criterio &lt; 1 %)</td></tr>
    <tr><th>Software</th><td>N\xFAcleo Aislantherm ${at(qc)}. Bater\xEDa de verificaci\xF3n con soluciones exactas (muro multicapa, Laplace 2D, \u03BBeq de cavidades, regiones anidadas): 9/9 casos OK.</td></tr>
  </table>
  <p class="note"><b>Alcance.</b> C\xE1lculo del caj\xF3n aislado, con base y coronaci\xF3n adiab\xE1ticas. No incluye el puente t\xE9rmico de su instalaci\xF3n en obra (muro, dintel, carpinter\xEDa, gu\xEDa). Para \u03A8 y el fRsi en obra hay que modelar el encuentro completo en Aislantherm v2. Los \u03BB son ${et.ejemplo?"orientativos":"los de la tarifa"}: para documentaci\xF3n oficial usa el \u03BBD declarado (DoP) del material.${s.catalogo?"":" La geometr\xEDa personalizada se genera con las reglas del modelo CAD de cat\xE1logo y debe revisarse antes de fabricar."}</p>`;Id(c,"informe")}function h1(){let n=[],e=0,t=!0,i="";tt.forEach((r,a)=>{let{sec:o,pre:l,per:c,err:h}=wd(r);if(!l)return;n.push(l.base);let p=zr(r.cfg),f=h.length?null:z0(o,r.cfg);f&&Number.isFinite(f.co2)?e+=f.co2*r.cfg.cantidad:t=!1,i+=`<tr><td>${a+1}</td><td class="mini">${Mo(o,r.cfg,us)}</td><td><b>${at(r.cfg.referencia)||"\u2014"}</b><br>${V0(r.cfg,c)}</td>
      <td>${p?`U ${sn(p.U,3)}<br>fRsi ${sn(p.fRsi,3)}${E0(r.cfg,p)}`:"\u2014"}</td><td>${f?k0(f):"\u2014"}</td><td class="r">${r.cfg.cantidad}</td><td class="r">${Ft(l.unidad)}${L0(l)}</td><td class="r">${Ft(l.base)}</td></tr>`});let s=yo(n,et);Id(`${Pd("Presupuesto \xB7 caj\xF3n t\xFAnel a medida")}
    <table class="t lineas"><tr><th>#</th><th>Secci\xF3n</th><th>Configuraci\xF3n</th><th>T\xE9rmica</th><th>Ac\xFAstica \xB7 CO\u2082</th><th class="r">Cant.</th><th class="r">Precio ud.</th><th class="r">Importe</th></tr>${i}
    <tr class="subt"><td colspan="7">Base imponible</td><td class="r">${Ft(s.base)}</td></tr><tr class="subt"><td colspan="7">IVA ${re(et.iva*100)} %</td><td class="r">${Ft(s.iva)}</td></tr>
    <tr class="total"><td colspan="7">TOTAL</td><td class="r">${Ft(s.total)}</td></tr></table>
    ${$0(e,t)}
    <p class="note">${et.ejemplo?"<b>TARIFA DE EJEMPLO, sin validez comercial.</b>":`${at(et.origenPrecios||"Tarifa vigente.")} Son los precios que se cobran al hacer el pedido en la web.`} U y fRsi: caj\xF3n aislado, c\xE1lculo Aislantherm v2 (Rsi 0,13 / 0,25; \u03B8i ${Xt.ti} \xB0C, \u03B8e ${Xt.te} \xB0C). Las secciones personalizadas y de gran formato se revisan t\xE9cnicamente antes de fabricar; si una l\xEDnea no se puede fabricar, se devuelve su importe.</p><p class="note">${N0()}</p>${t1()}`,"presupuesto")}function u1(){so(`presupuesto_cajon_tunel_${new Date().toISOString().slice(0,10)}.json`,JSON.stringify({formato:"aislantech-presupuesto-cajon",version:2,fecha:new Date().toISOString(),persiana:gt,lineas:tt},null,1),"application/json")}function d1(n){let e=new FileReader;e.onload=()=>{try{let t=JSON.parse(e.result);if(t.formato!=="aislantech-presupuesto-cajon"||!Array.isArray(t.lineas))throw new Error("no es un presupuesto de caj\xF3n t\xFAnel");let i=t.lineas.filter(s=>s&&s.cfg).map(s=>({id:s.id||Date.now().toString(36),cfg:{...js(),...s.cfg},termico:s.termico||null,flecha:s.flecha||null})).map(f0);if(tt.length&&!confirm(`\xBFSustituir las ${tt.length} l\xEDneas actuales por las ${i.length} del archivo?`))return;tt=i,t.persiana&&(gt=Ka(t.persiana),_d(),Ed()),Xs(),ki(),Gt(),Ht(`${i.length} l\xEDneas cargadas${t.persiana?" (con su persiana y viento)":""}`)}catch(t){Ht("Archivo no v\xE1lido: "+t.message)}},e.readAsText(n)}function Ht(n,e=2800){let t=B("toast");t.textContent=n,t.classList.add("on"),clearTimeout(Ht._t),Ht._t=setTimeout(()=>t.classList.remove("on"),e)}B("guiaMontaje").innerHTML=ud();B("btnMontaje").addEventListener("click",()=>Id(`${Pd("Gu\xEDa de montaje \xB7 caj\xF3n t\xFAnel a medida")}${ud()}`,"guia"));B("montaje").addEventListener("click",n=>{let e=n.target.closest("[data-pulsa]");if(!e)return;let t=B(e.dataset.pulsa);t.disabled?Ht("Calcula primero el comportamiento t\xE9rmico"):t.click()});var Hs=!1;function Ws(){let n=Hr(Number(B("Pp").value)||NaN,Number(B("Lp").value)||NaN,document.querySelector('input[name="tipoSec"]:checked').value==="gran");Hs||(B("Hp").value=Number.isFinite(n)?n:""),B("alturaAuto").innerHTML=Number.isFinite(n)?Hs?`Altura elegida por ti. Para aprovechar todo el rollo se recomiendan ${re(n)} mm. <button type="button" class="enlace" id="btnAlturaAuto">Usar la recomendada</button>`:`Altura recomendada: ${re(n)} mm, para aprovechar todo el rollo. Puedes escribir otra.`:""}for(let n of["Pp","Lp"])B(n).addEventListener("input",Ws);B("Hp").addEventListener("input",()=>{Hs=!0,Ws()});B("Hp").addEventListener("change",()=>{B("Hp").value===""&&(Hs=!1,Ws())});B("alturaAuto").addEventListener("click",n=>{n.target.id==="btnAlturaAuto"&&(Hs=!1,Ws(),Gt())});B("form").addEventListener("input",n=>{n.target.name!=="tipoSec"&&Gt()});B("form").addEventListener("change",n=>{if(n.target.name==="tipoSec"){if(Hs=!1,n.target.value==="per")B("Pp").value=Ee.P,B("Lp").value=Ee.L,Ws();else if(n.target.value==="gran"){let e=Gr,t=(i,s,r)=>i>=e[s][0]&&i<=e[s][1]?i:r;B("Pp").value=t(Ee.P,"P",320),B("Lp").value=Ee.L,Ws()}v0()}Gt()});B("form").addEventListener("submit",n=>n.preventDefault());B("btnAnadir").addEventListener("click",o1);B("btnCancelar").addEventListener("click",()=>{Xs(),Ee=js(),to(),Gt({reencuadrar:!0})});B("btnDxf").addEventListener("click",()=>Ze&&Cd([{cfg:Ze.cfg}]));B("btnIfc").addEventListener("click",()=>Ze&&Rd([{cfg:Ze.cfg}]));B("btnCO2").addEventListener("click",()=>Ze&&mf(pf(Ze.sec,Ze.cfg,et),"../Calculadora%20de%20CO2.html"));B("btnIfcTodas").addEventListener("click",()=>Rd(tt.map((n,e)=>({cfg:n.cfg,titulo:`L\xEDnea ${e+1}`}))));B("btnTermico").addEventListener("click",OM);B("btnInforme").addEventListener("click",()=>Ze&&W0(Ze.cfg,Rn!==null?`L\xEDnea ${Rn+1}`:"Configuraci\xF3n en edici\xF3n"));B("btnAislantherm").addEventListener("click",()=>Ze&&H0([{cfg:Ze.cfg}]));B("btnProyecto").addEventListener("click",()=>Ze&&so("Aislantherm_v2_cajon.json",JSON.stringify(G0([{cfg:Ze.cfg}])),"application/json"));B("btnTermTodas").addEventListener("click",c1);B("btnDxfTodas").addEventListener("click",()=>Cd(tt.map((n,e)=>({cfg:n.cfg,titulo:`L\xEDnea ${e+1}`}))));B("btnAislanthermTodas").addEventListener("click",()=>H0(tt.map((n,e)=>({cfg:n.cfg,titulo:`L\xEDnea ${e+1}`}))));B("btnImprimir").addEventListener("click",h1);B("btnExportar").addEventListener("click",u1);B("fichImportar").addEventListener("change",n=>{n.target.files[0]&&d1(n.target.files[0]),n.target.value=""});B("btnVaciar").addEventListener("click",()=>{confirm("\xBFVaciar el presupuesto? Se eliminan todas las l\xEDneas.")&&(tt=[],Xs(),ki(),Xn())});B("muro").addEventListener("change",()=>Gt());B("corte").addEventListener("change",()=>{B("posCorte").disabled=!B("corte").checked,Gt(),B("corte").checked?bi.encuadrarCorte():bi.encuadrar()});B("posCorte").addEventListener("input",()=>Gt());B("fijaciones").addEventListener("change",()=>Gt());B("tapaReg").addEventListener("change",()=>Gt());B("simRampa").style.background=km;document.querySelectorAll("input[name=sim]").forEach(n=>n.addEventListener("change",()=>{n.value&&B("corte").checked&&B("corte").click(),Md()}));B("simSin").addEventListener("change",Md);document.querySelectorAll("input[name=vistaCartela]").forEach(n=>n.addEventListener("change",e=>{e.stopPropagation(),Ze&&w0(Ze.sec)}));B("btnEncuadrar").addEventListener("click",()=>B("corte").checked?bi.encuadrarCorte():bi.encuadrar());B("btnReiniciar").addEventListener("click",()=>{Xs(),Ee=js(),to(),Gt({reencuadrar:!0})});B("btnEnlace").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(location.href),Ht("Enlace copiado: abre esta misma configuraci\xF3n")}catch{Ht("No se pudo copiar; copia la direcci\xF3n de la barra del navegador")}});var f1={obraMuro:["muro",100,1e3],obraHolgura:["holgura",0,300],obraCanto:["canto",100,600]};for(let[n,[e,t,i]]of Object.entries(f1))B(n).value=Ya[e],B(n).addEventListener("input",()=>{let s=Number(B(n).value);if(!(!Number.isFinite(s)||s<t||s>i)){Ya[e]=s;try{localStorage.setItem(p0,JSON.stringify(Ya))}catch{}Gt()}});B("ventana").checked=vi.on;B("ventanaCierre").value=Math.round(vi.cierre*100);function j0(){vi.on=B("ventana").checked,vi.cierre=Number(B("ventanaCierre").value)/100,wM(),Gt()}B("ventanaCierre").addEventListener("input",j0);B("ventana").addEventListener("change",()=>{j0(),B("corte").checked||bi.encuadrar()});function q0(){B("pylOpciones").classList.toggle("off",!B("pyl").checked);for(let n of["pylCapas","pylEspesor","pylTipo"])B(n).disabled=!B("pyl").checked}B("pyl").addEventListener("change",q0);var X0=()=>B("obraFila").classList.toggle("off",!B("muro").checked);B("muro").addEventListener("change",X0);var p1=(et.servidorPrecios||"").replace(/\/api\/precios-cajon$/,"/api/order-cajon"),m1="2027-01a",Ld="aislantech.presupuestador.cajon.cliente",Y0=["nombre","email","telefono","direccion","cp","facturacion"],Vs=(()=>{try{return JSON.parse(localStorage.getItem(Ld))||{}}catch{return{}}})();for(let n of Y0)B("c_"+n).value=Vs[n]||"",B("c_"+n).addEventListener("input",()=>{Vs[n]=B("c_"+n).value;try{localStorage.setItem(Ld,JSON.stringify(Vs))}catch{}eo()});B("entrega").value=mh[Vs.entrega]?Vs.entrega:"barcelona";B("acepto").addEventListener("change",()=>eo());B("entrega").addEventListener("change",()=>{Vs.entrega=B("entrega").value;try{localStorage.setItem(Ld,JSON.stringify(Vs))}catch{}eo()});function Z0(){let n=tt.map(wd),e=n.every(i=>i.pre&&!i.err.length),t=cf(n.filter(i=>i.pre).map(i=>i.pre.base),et,B("entrega").value);return{calc:n,validas:e,t}}function eo(){let{calc:n,validas:e,t}=Z0(),i=B("entrega").value,s=i==="taller",r=i==="consultar",a=gh(et),o=Math.max(0,a-t.subtotal),l=Ft(a).replace(/,00(?=\s*€)/,"");document.querySelectorAll(".pedido .envio").forEach(f=>f.classList.toggle("off",s)),B("entregaNota").textContent=i==="barcelona"?`Env\xEDo gratuito a la provincia de Barcelona (CP 08xxx) en pedidos desde ${l} sin IVA.`+(o>0&&tt.length?` Te faltan ${Ft(o)}.`:""):s?"Sin portes. Taller: Riera, 3 \xB7 08393 Caldes d'Estrac (Barcelona). Te avisamos cuando est\xE9 listo.":`Fuera de la provincia de Barcelona, o en pedidos por debajo de ${l}: te enviamos el precio del transporte y el pedido se paga cuando lo confirmes.`,B("totalesPedido").innerHTML=`<tr><td>Cajones (${tt.length} l\xEDnea${tt.length===1?"":"s"})</td><td class="r">${Ft(t.subtotal)}</td></tr>
    <tr><td>${s?"Portes (recogida en taller)":r?"Transporte":"Portes (provincia de Barcelona)"}</td><td class="r">${r?"a consultar":Ft(t.portes)}</td></tr>
    <tr><td>Base imponible${r?" (sin transporte)":""}</td><td class="r">${Ft(t.base)}</td></tr><tr><td>IVA ${re(et.iva*100)} %</td><td class="r">${Ft(t.iva)}</td></tr>
    <tr class="total"><td>Total${r?" sin transporte":""}</td><td class="r">${Ft(t.total)}</td></tr>`;let c=tt.length&&e?_h(i,t.subtotal,void 0,et):"",h=HM(n),p=tt.length?e?tt.some(f=>C0(f.cfg))?"Calculando la flecha de las l\xEDneas\u2026":c?c+" Elige recogida en taller o consulta el transporte.":!r&&!et.preciosServidor?"No se han podido cargar los precios vigentes: recarga la p\xE1gina.":"":"Corrige las l\xEDneas marcadas en rojo.":"A\xF1ade al menos un caj\xF3n al presupuesto.";B("btnPedido").textContent=r?"Consultar transporte por email":"Pagar con tarjeta",B("btnPedido").disabled=!!p||Za,Za||(B("msgPedido").className="note"+(p&&tt.length?" ko":""),B("msgPedido").textContent=p||(r?"Se abre tu correo con el resumen del pedido para info@aislantech.es. Te respondemos con el precio del transporte. Plazo de entrega: 2 semanas desde el pago.":"Pago seguro con tarjeta a trav\xE9s de Redsys. Plazo de entrega: 2 semanas desde la confirmaci\xF3n del pago. Te enviamos la confirmaci\xF3n por email."),h&&tt.length&&(B("msgPedido").textContent+=" "+h))}function g1(n,e,t){let i=a=>re(a,Number.isInteger(a)?0:1),r=["Hola, quiero el precio del transporte para este pedido de cajones t\xFAnel:","",...tt.map((a,o)=>{let l=a.cfg,c=l.ancho+l.apoyoIzq+l.apoyoDer;return`${o+1}. ${l.referencia?`\xAB${l.referencia}\xBB `:""}${l.grande?"Gran formato \xB7 ":l.personalizada?"Personalizada \xB7 ":""}P ${i(l.P)} \xD7 H ${i(l.H)} \xB7 pared int. ${i(l.L)} mm \xB7 longitud ${c} mm \xB7 ${l.cantidad} ud \xB7 ${Ft(e[o].pre.base)} sin IVA`}),"",`Cajones: ${Ft(t.subtotal)} sin IVA (${Ft(t.total)} con IVA, sin transporte)`,"",`Entrega en: ${n.direccion}, ${n.cp}`,`Nombre o empresa: ${n.nombre}`,`Tel\xE9fono: ${n.telefono}`,`Email: ${n.email}`,n.facturacion?`Facturaci\xF3n: ${n.facturacion}`:"","","Configuraci\xF3n completa: adjunto el presupuesto guardado (.json) si lo necesit\xE1is."].filter((a,o,l)=>a!==""||l[o-1]!=="");return`mailto:info@aislantech.es?subject=${encodeURIComponent(`Consulta de transporte \xB7 caj\xF3n t\xFAnel \xB7 CP ${n.cp}`)}&body=${encodeURIComponent(r.join(`
`))}`}var Za=!1;B("btnPedido").addEventListener("click",async()=>{if(Za)return;let n=(p,f=!0)=>{B("msgPedido").className="note"+(f?" ko":""),B("msgPedido").textContent=p};if(Rn!==null)return n("Guarda o cancela la l\xEDnea que est\xE1s editando antes de pagar.");let e=Object.fromEntries(Y0.map(p=>[p,String(B("c_"+p).value||"").trim()])),t=B("entrega").value,i=t==="taller";if(!e.nombre||!e.telefono||!i&&!e.direccion)return n(i?"Completa nombre, email y tel\xE9fono.":"Completa nombre, email, tel\xE9fono y direcci\xF3n de entrega.");if(!/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(e.email))return n("El email no es v\xE1lido.");if(!i&&!/^\d{5}$/.test(e.cp))return n("Revisa el c\xF3digo postal (5 cifras).");let{calc:s,validas:r,t:a}=Z0();if(!tt.length||!r)return n("Revisa las l\xEDneas del presupuesto.");if(t==="consultar"){let p=g1(e,s,a);B("msgPedido").className="note",B("msgPedido").innerHTML=`Se abre tu correo con la consulta. Si no se abre, <a id="enlaceConsulta" href="${at(p)}">pulsa aqu\xED</a> o escr\xEDbenos a info@aislantech.es.`,location.href=p;return}if(t==="barcelona"&&!xh(e.cp))return n("El env\xEDo gratuito es solo para la provincia de Barcelona (c\xF3digos postales 08xxx). Para otras provincias, elige \xABconsultar transporte\xBB.");let o=_h(t,a.subtotal,e.cp,et);if(o)return n(o);if(!B("acepto").checked)return n("Debes aceptar las condiciones de contrataci\xF3n.");let l=eh(),c={};for(let p of tt)p.cfg.premarco&&l[p.cfg.premarco]&&(c[p.cfg.premarco]=l[p.cfg.premarco]);let h=new FormData;h.append("items",JSON.stringify(tt.map((p,f)=>({cfg:Sd(p.cfg),base:s[f].pre.base})))),h.append("premarcos",JSON.stringify(c)),h.append("cliente",JSON.stringify({nombre:e.nombre,email:e.email,telefono:e.telefono,direccion:i?"":`${e.direccion}, ${e.cp}`,codigoPostal:i?"":e.cp,facturacion:e.facturacion,aceptaCondiciones:!0,versionCondiciones:m1,fechaAceptacion:new Date().toISOString()})),h.append("entrega",t),h.append("total",a.total.toFixed(2)),Za=!0,B("btnPedido").disabled=!0,n("Preparando el pago seguro\u2026",!1);try{let p=await fetch(p1,{method:"POST",body:h}),f=await p.text();if(!p.ok)throw new Error(f||`Error del servidor (${p.status})`);let g=document.createElement("div");g.hidden=!0,g.innerHTML=f,document.body.appendChild(g);let _=g.querySelector("form");if(!_)throw g.remove(),new Error("respuesta sin formulario de pago");n("Redirigiendo a la pasarela de pago\u2026",!1),_.submit()}catch(p){Za=!1,n("No se ha podido iniciar el pago: "+p.message+" Si el problema contin\xFAa, escr\xEDbenos a info@aislantech.es."),B("btnPedido").disabled=!1}});async function x1(){if(!et.servidorPrecios)return;let n=new AbortController,e=setTimeout(()=>n.abort(),4e3);try{let t=await fetch(et.servidorPrecios,{cache:"no-store",signal:n.signal});if(!t.ok)throw new Error("HTTP "+t.status);let i=await t.json();if(lf(et,i),et.preciosServidor=!0,i.origen!=="panel")return;et.ejemplo=!1,et.origenPrecios="Tarifa vigente"+(i.actualizado?` (actualizada el ${new Date(i.actualizado).toLocaleDateString("es-ES")}).`:".")}catch(t){console.warn("Precios del servidor no disponibles; se usa config/tarifas.js:",t.message)}finally{clearTimeout(e)}}SM&&document.body.classList.add("interno");B("muro").checked=et.porDefecto.muro!==!1;X0();var J0=(async()=>{await x1(),B("avisoTarifa").hidden=!et.ejemplo,B("origenPrecios").textContent=et.origenPrecios||"",to(),Ed(),_0(),Gt({reencuadrar:!0}),Xn(),Zc&&(ki(),Ht(`${Zc===1?"1 l\xEDnea de cat\xE1logo cambia":`${Zc} l\xEDneas de cat\xE1logo cambian`} de altura (ahora igual a la profundidad): revisa su precio`))})();window.addEventListener("hashchange",()=>{Eo(location.hash)!==null&&J0.then(()=>{_0(),Gt({reencuadrar:!0})})});window.PRESUPUESTADOR={estado:()=>Ze,lineas:()=>tt,persiana:()=>gt,actualizar:Gt,termica:no,cache:ai,listo:J0,tarifa:et,visor:bi,visorCartela:T0,seccion:li,ventanaDe:yd};})();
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
